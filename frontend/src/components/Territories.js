import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/lang";
import { MaskLines, Eyebrow } from "@/components/Reveal";
import { WestAfricaMap, ISO } from "@/components/WestAfricaMap";

const COORDS = [
  ["mauritanie", "18.07° N · 15.96° W", "NKC", "ops"],
  ["niger", "13.51° N · 2.11° E", "NIM", "ops"],
  ["senegal", "14.72° N · 17.47° W", "DKR", "ops"],
  ["mali", "12.64° N · 8.00° W", "BKO", "ops"],
  ["burkina", "12.37° N · 1.53° W", "OUA", "ops"],
  ["guinea", "9.64° N · 13.58° W", "CKY", "ops"],
  ["dubai", "25.12° N · 55.38° E", "DXB", "hq"],
  ["usa", "38.90° N · 77.04° W", "USA", "hq"],
];

const MapPanel = ({ active, setActive, t }) => (
  <div data-testid="country-detail-panel" className="relative overflow-hidden border border-white/10 bg-[#0c0e12] lg:sticky lg:top-28">
    <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
      <span className="flex items-center gap-2"><span className="pulse-dot" />{t.terr.ops} · 6</span>
      <span dir="ltr">W-AFRICA / LIVE</span>
    </div>
    <div className="relative aspect-[673/500] w-full" dir="ltr">
      <WestAfricaMap activeIso={ISO[active]} onSelect={(iso) => setActive(ISO.indexOf(iso))} />
      {active > 5 && (
        <motion.div key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          className="absolute end-4 top-4 flex items-center gap-2 border border-[var(--red)]/60 bg-[#07080a]/80 px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-white backdrop-blur">
          <span className="pulse-dot" />{COORDS[active][2]} <ArrowUpRight size={14} />
        </motion.div>
      )}
    </div>
    <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
      className="flex flex-wrap items-end justify-between gap-3 border-t border-white/10 px-5 py-5" data-testid="country-detail-info">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400" dir="ltr">{COORDS[active][2]} — {COORDS[active][1]}</p>
        <p className="mt-2 font-display text-3xl font-black uppercase md:text-4xl">{t.terr.items[active]}</p>
      </div>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--red)]">{COORDS[active][3] === "hq" ? t.terr.hq : t.terr.ops}</p>
    </motion.div>
  </div>
);

export const Territories = () => {
  const { t, lang } = useLang();
  const [active, setActive] = useState(0);
  return (
    <section id="territories" data-testid="operations-map-container" className="border-y border-white/10 bg-[#0a0b0e]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <Eyebrow>{t.terr.eyebrow}</Eyebrow>
        <h2 key={lang} className="mt-6 max-w-4xl font-display text-5xl font-black uppercase leading-[0.92] md:text-7xl">
          <MaskLines lines={[t.terr.title]} />
        </h2>
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-7">
            <MapPanel active={active} setActive={setActive} t={t} />
          </div>
          <ul className="lg:order-1 lg:col-span-5">
            {COORDS.map(([id, , , kind], i) => (
              <li key={id}>
                <button data-testid={`country-tab-${id}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-4 border-b border-white/10 py-4 text-start md:gap-6">
                  <span className="w-8 font-mono text-xs text-zinc-500" dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 font-display text-3xl font-extrabold uppercase transition-[color,transform] duration-500 md:text-4xl ${active === i ? "translate-x-2 text-[var(--red)] rtl:-translate-x-2" : "text-white"}`}>
                    {t.terr.items[i]}
                  </span>
                  <span className="hidden font-mono text-xs uppercase tracking-widest text-zinc-400 sm:block">{kind === "hq" ? t.terr.hq : t.terr.ops}</span>
                  <ArrowUpRight size={18} className={`transition-[opacity,transform] duration-500 rtl:-scale-x-100 ${active === i ? "opacity-100" : "opacity-30"}`} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
