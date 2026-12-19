import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useLang } from "@/lib/lang";
import { MaskLines, FadeUp, Eyebrow } from "@/components/Reveal";

const Counter = ({ v, s }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [n, setN] = useState(v);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, v, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setN(Math.round(x)) });
    return () => c.stop();
  }, [inView, v]);
  return <span ref={ref} dir="ltr">{n.toLocaleString("fr-FR")}{s}</span>;
};

export const About = () => {
  const { t, lang } = useLang();
  const keys = ["employees", "experience", "countries", "readiness"];
  return (
    <section id="about" data-testid="about-section" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><Eyebrow>{t.about.eyebrow}</Eyebrow></div>
        <div className="lg:col-span-8">
          <h2 key={lang} className="font-display text-5xl font-black uppercase leading-[0.92] md:text-7xl">
            <MaskLines lines={[t.about.title]} />
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 text-zinc-300 md:grid-cols-2">
            <FadeUp><p className="text-lg leading-relaxed text-white">{t.about.body}</p></FadeUp>
            <FadeUp delay={0.1}><p className="leading-relaxed">{t.about.body2}</p></FadeUp>
          </div>
        </div>
      </div>
      <div className="mt-20 grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
        {t.about.stats.map((st, i) => (
          <FadeUp key={keys[i]} delay={i * 0.08} data-testid={`stat-item-${keys[i]}`}
            className="group relative border-b border-white/10 py-8 pe-4 lg:border-b-0 lg:border-e lg:px-6 last:border-e-0">
            <div className="font-display text-5xl font-black text-white md:text-7xl transition-colors duration-500 group-hover:text-[var(--red)]">
              <Counter v={st.v} s={st.s} />
            </div>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-zinc-400">{st.l}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};
