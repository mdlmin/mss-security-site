import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/lib/lang";
import { MaskLines, FadeUp, Eyebrow } from "@/components/Reveal";

const IDS = ["experience", "professionals", "support", "one-stop"];

export const WhyUs = () => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section id="why" ref={ref} data-testid="why-us-section" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <figure className="relative aspect-[4/5] overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 82% 100%, 0 100%)" }}>
            <motion.img style={{ y, scale: 1.25 }} src="/img/MEDEVAC-MSS.jpg" alt={t.why.caption} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080a]/90 to-transparent" />
            <figcaption className="absolute bottom-6 start-6 font-mono text-[11px] uppercase tracking-widest text-zinc-200">{t.why.caption}</figcaption>
          </figure>
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>{t.why.eyebrow}</Eyebrow>
          <h2 key={lang} className="mt-6 font-display text-5xl font-black uppercase leading-[0.92] md:text-7xl">
            <MaskLines lines={[t.why.title]} />
          </h2>
          <div data-testid="why-us-grid" className="mt-14 grid grid-cols-1 sm:grid-cols-2">
            {t.why.items.map((it, i) => (
              <FadeUp key={IDS[i]} delay={i * 0.08} data-testid={`why-us-card-${IDS[i]}`}
                className="group border-t border-white/10 py-8 sm:pe-8">
                <span className="font-mono text-xs text-[var(--red)]" dir="ltr">[ 0{i + 1} ]</span>
                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{it.t}</h3>
                <p className="mt-3 text-zinc-300">{it.d}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
