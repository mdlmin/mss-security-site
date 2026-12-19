import asyncio
import logging
import os
import time
from contextlib import suppress
from datetime import datetime, timezone
from html import escape
from pathlib import Path
from typing import Annotated, Optional

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, BeforeValidator, ConfigDict, EmailStr, Field
from pymongo import DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

from emailer import EMAIL_FROM_NAME, send_email  # noqa: E402

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]

INDEXES: dict[str, list[IndexModel]] = {
    "contact_requests": [IndexModel([("created_at", DESCENDING)], name="created_at_desc")],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        return self.model_dump(by_alias=True, exclude={"id"})

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)


class ContactIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    organization: str = Field(default="", max_length=160)
    email: EmailStr
    phone: str = Field(default="", max_length=40)
    country: str = Field(default="", max_length=80)
    service: str = Field(default="", max_length=120)
    message: str = Field(min_length=5, max_length=4000)
    language: str = Field(default="fr", max_length=5)


class ContactRequest(BaseDocument, ContactIn):
    created_at: str
    email_sent: bool = False


app = FastAPI()
api = APIRouter(prefix="/api")
_hits: dict[str, list[float]] = {}


def _rate_limited(ip: str, limit: int = 3, window: int = 600) -> bool:
    now = time.time()
    recent = [t for t in _hits.get(ip, []) if now - t < window]
    _hits[ip] = recent + [now]
    return len(recent) >= limit


def _owner_html(c: ContactIn) -> str:
    rows = [("Nom", c.name), ("Organisation", c.organization), ("Email", c.email), ("Téléphone", c.phone),
            ("Pays", c.country), ("Service", c.service), ("Langue", c.language)]
    trs = "".join(
        f'<tr><td style="padding:6px 12px;color:#888;font-size:13px">{k}</td>'
        f'<td style="padding:6px 12px;color:#111;font-size:14px">{escape(v or "—")}</td></tr>' for k, v in rows)
    return (f'<table role="presentation" width="100%" style="font-family:Arial,sans-serif;background:#f5f5f5">'
            f'<tr><td style="padding:24px"><table role="presentation" width="100%" style="background:#fff;border-top:4px solid #e11d2a">'
            f'<tr><td style="padding:24px"><h2 style="margin:0 0 16px;color:#111">Nouvelle demande de contact</h2>'
            f'<table role="presentation">{trs}</table>'
            f'<p style="margin:20px 0 6px;color:#888;font-size:13px">Message</p>'
            f'<p style="margin:0;color:#111;font-size:14px;white-space:pre-wrap">{escape(c.message)}</p>'
            f'<p style="margin-top:24px;font-size:12px;color:#888">Envoyé par le site {escape(EMAIL_FROM_NAME)}.</p>'
            f'</td></tr></table></td></tr></table>')


@api.get("/")
async def root():
    return {"message": "MSS Security API"}


@api.post("/contact")
async def create_contact(payload: ContactIn, request: Request):
    ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "?").split(",")[0].strip()
    if _rate_limited(ip):
        raise HTTPException(429, "Too many requests, try again later")
    doc = ContactRequest(**payload.model_dump(), created_at=datetime.now(timezone.utc).isoformat())
    res = await db.contact_requests.insert_one(doc.to_mongo())
    doc_id = str(res.inserted_id)
    owner = os.environ.get("OWNER_EMAIL")
    if owner:
        try:
            await send_email(to=[owner], subject=f"Nouvelle demande — {payload.name[:60]}",
                             html=_owner_html(payload), idempotency_key=f"contact-{doc_id}")
            doc.email_sent = True
            await db.contact_requests.update_one({"_id": res.inserted_id}, {"$set": {"email_sent": True}})
        except Exception as exc:
            logger.warning("Contact email not sent for %s: %s", doc_id, exc)
    return {"status": "received", "id": doc_id, "email_sent": doc.email_sent}


app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
