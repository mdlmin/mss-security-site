import { motion } from "framer-motion";
import { Radio, HeartPulse, Users, Vault, ScanSearch, Car, CarFront, ShieldHalf, MapPin, Cctv } from "lucide-react";
import { useLang } from "@/lib/lang";
import { MaskLines, Eyebrow } from "@/components/Reveal";

const CARDS = [
  { id: "command-room", icon: Radio, img: "/img/CONTROL-ROOM.jpg", span: "md:col-span-2 lg:col-span-7 lg:row-span-2", tall: true },
  { id: "medevac", icon: HeartPulse, img: "/img/MEDEVAC-MSS.jpg", span: "lg:col-span-5" },
  { id: "intervention", icon: Users, img: "/img/MIT1480x922.jpg", span: "lg:col-span-5" },
  { id: "cash-in-transit", icon: Vault, span: "lg:col-span-4" },
  { id: "risk-assessment", icon: ScanSearch, span: "lg:col-span-4" },
  { id: "vip-protection", icon: Car, img: "/img/convoy.jpg", span: "lg:col-span-4" },
  { id: "drivers", icon: CarFront, img: "/img/agent.jpg", span: "lg:col-span-3" },
  { id: "anti-blast", icon: ShieldHalf, span: "lg:col-span-3" },
  { id: "geolocation", icon: MapPin, span: "lg:col-span-3" },
  { id: "surveillance", icon: Cctv, img: "/img/cctv.jpg", span: "md:col-span-2 lg:col-span-3" },
];

const Card = ({ c, item, i }) => {
  const Icon = c.icon;
  return (
    <motion.article data-testid={`service-card-${c.id}`}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`bento group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#0c0e12] p-6 md:p-8 ${c.tall ? "min-h-[420px] lg:min-h-[600px]" : "min-h-[260px]"} ${c.span}`}>
      {c.img && (
        <>
          <img src={c.img} alt={item.t} loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale transition-[transform,opacity,filter] duration-[1200ms] ease-out group-hover:scale-105 group-hover:opacity-60 group-hover:grayscale-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/70 to-[#07080a]/10" />
        </>
      )}
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-xs text-zinc-400" dir="ltr">{String(i + 1).padStart(2, "0")} / 10</span>
        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors duration-500 group-hover:border-[var(--red)] group-hover:bg-[var(--red)]">
          <Icon size={18} />
        </span>
      </div>
      <div className="relative">
        <h3 className={`font-display font-extrabold uppercase leading-none ${c.tall ? "text-4xl md:text-6xl" : "text-2xl md:text-3xl"}`}>{item.t}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300">{item.d}</p>
      </div>
      <span className="absolute bottom-0 start-0 h-[2px] w-0 bg-[var(--red)] transition-[width] duration-700 group-hover:w-full" />
    </motion.article>
  );
};

export const Services = () => {
  const { t, lang } = useLang();
  return (
    <section id="services" data-testid="services-section" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
      <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Eyebrow>{t.services.eyebrow}</Eyebrow>
          <h2 key={lang} className="mt-6 font-display text-5xl font-black uppercase leading-[0.92] md:text-7xl">
            <MaskLines lines={[t.services.title]} />
          </h2>
        </div>
        <p className="text-zinc-300 lg:col-span-4">{t.services.sub}</p>
      </div>
      <div data-testid="services-bento-grid" className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        {CARDS.map((c, i) => <Card key={c.id} c={c} item={t.services.items[i]} i={i} />)}
      </div>
    </section>
  );
};
