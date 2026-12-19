import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowUpRight, Loader2, MapPin, Mail } from "lucide-react";
import { useLang } from "@/lib/lang";
import { MaskLines, FadeUp, Eyebrow } from "@/components/Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { name: "", organization: "", email: "", phone: "", country: "", service: "", message: "" };

const Field = ({ label, id, children }) => (
  <label className="field block" htmlFor={id}>
    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">{label}</span>
    {children}
  </label>
);

export const Contact = () => {
  const { t, lang } = useLang();
  const c = t.contact;
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    try {
      await axios.post(`${API}/contact`, { ...form, language: lang });
      setForm(EMPTY);
      setStatus("ok");
      toast.success(c.ok);
    } catch {
      setStatus("err");
      toast.error(c.err);
    } finally {
      setBusy(false);
    }
  };

  const input = "mt-2 w-full border-0 border-b border-white/20 bg-transparent py-3 text-white outline-none transition-colors duration-300 placeholder:text-zinc-600 focus:border-[var(--red)]";

  return (
    <section id="contact" data-testid="contact-section" className="relative overflow-hidden border-t border-white/10 bg-[#0a0b0e]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 key={lang} className="mt-6 font-display text-5xl font-black uppercase leading-[0.92] md:text-7xl">
            <MaskLines lines={[c.title]} />
          </h2>
          <p className="mt-6 max-w-md text-zinc-300">{c.sub}</p>
          <div className="mt-12 space-y-6">
            <div className="flex gap-4" data-testid="footer-dubai-address">
              <MapPin size={18} className="mt-1 text-[var(--red)]" />
              <div><p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">{c.address}</p>
                <p className="mt-1 text-white" dir="ltr">C Wing, Office 206, Dubai Silicon Oasis, UAE</p></div>
            </div>
            <div className="flex gap-4">
              <Mail size={18} className="mt-1 text-[var(--red)]" />
              <div><p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">{c.mail}</p>
                <a data-testid="contact-email-link" href="mailto:info@mss.us" className="link-line mt-1 inline-block text-white">info@mss.us</a></div>
            </div>
          </div>
        </div>
        <FadeUp className="lg:col-span-7">
          <form onSubmit={submit} data-testid="contact-form-container" className="relative border border-white/10 bg-[#0c0e12] p-6 md:p-10">
            <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <Field label={`${c.name} *`} id="cf-name"><input id="cf-name" required minLength={2} value={form.name} onChange={set("name")} className={input} data-testid="contact-input-name" /></Field>
              <Field label={c.org} id="cf-org"><input id="cf-org" value={form.organization} onChange={set("organization")} className={input} data-testid="contact-input-organization" /></Field>
              <Field label={`${c.email} *`} id="cf-email"><input id="cf-email" type="email" required value={form.email} onChange={set("email")} className={input} data-testid="contact-input-email" dir="ltr" /></Field>
              <Field label={c.phone} id="cf-phone"><input id="cf-phone" type="tel" value={form.phone} onChange={set("phone")} className={input} data-testid="contact-input-phone" dir="ltr" /></Field>
              <Field label={c.country} id="cf-country">
                <select id="cf-country" value={form.country} onChange={set("country")} className={`${input} select-dark`} data-testid="contact-select-country">
                  <option value="">{c.choose}</option>
                  {t.terr.items.map((n) => <option key={n} value={n}>{n}</option>)}
                  <option value={c.other}>{c.other}</option>
                </select>
              </Field>
              <Field label={c.service} id="cf-service">
                <select id="cf-service" value={form.service} onChange={set("service")} className={`${input} select-dark`} data-testid="contact-select-service">
                  <option value="">{c.choose}</option>
                  {t.services.items.map((s) => <option key={s.t} value={s.t}>{s.t}</option>)}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label={`${c.message} *`} id="cf-msg"><textarea id="cf-msg" required minLength={5} rows={4} value={form.message} onChange={set("message")} className={`${input} resize-none`} data-testid="contact-textarea-message" /></Field>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p data-testid="contact-status-feedback" className={`text-sm ${status === "ok" ? "text-emerald-400" : status === "err" ? "text-red-400" : "text-transparent"}`}>
                {status === "ok" ? c.ok : status === "err" ? c.err : "."}
              </p>
              <button type="submit" disabled={busy} data-testid="contact-submit-button" className="btn-red group disabled:opacity-60">
                {busy ? <><Loader2 size={18} className="animate-spin" />{c.sending}</> : <>{c.send}<ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 rtl:-scale-x-100" /></>}
              </button>
            </div>
          </form>
        </FadeUp>
      </div>
    </section>
  );
};
