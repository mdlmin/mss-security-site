import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useMotionTemplate } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useLang, scrollToId } from "@/lib/lang";
import { MaskLines } from "@/components/Reveal";

const EASE = [0.16, 1, 0.3, 1];

const TiltFrame = ({ caption }) => {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 120, damping: 18 });
  const px = useTransform(mx, (v) => `${v * 100}%`);
  const py = useTransform(my, (v) => `${v * 100}%`);
  const spot = useMotionTemplate`radial-gradient(420px circle at ${px} ${py}, rgba(255,255,255,0.16), transparent 60%)`;
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { mx.set(0.5); my.set(0.5); };

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.figure onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.4, delay: 0.5, ease: EASE }}
        data-testid="hero-tilt-frame"
        className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-900 sm:aspect-[5/6]">
        <motion.img src="/img/MIT1480x922.jpg" alt={caption} initial={{ scale: 1.25 }} animate={{ scale: 1.08 }}
          transition={{ duration: 2.2, delay: 0.5, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover object-[30%_center] grayscale-[35%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-transparent to-transparent" />
        <motion.div className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: spot }} />
        <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        <figcaption style={{ transform: "translateZ(40px)" }} className="absolute bottom-4 start-4 end-4 flex items-end justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-300">
          <span>{caption}</span><span dir="ltr">REC ●</span>
        </figcaption>
      </motion.figure>
    </div>
  );
};

export const Hero = () => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} id="top" data-testid="hero-section" className="relative min-h-[100svh] overflow-hidden pt-[72px]">
      <motion.div style={{ y: yBg }} className="absolute inset-0 -z-10">
        <img src="/img/CONTROL-ROOM.jpg" alt="" className="h-full w-full object-cover opacity-[0.12] grayscale" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(225,29,42,0.18),transparent_55%)]" />
        <div className="absolute inset-0 grid-lines" />
      </motion.div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 pb-16 pt-10 md:px-10 lg:grid-cols-12 lg:gap-8 lg:pt-16">
        <motion.div style={{ y: yText }} className="lg:col-span-7 flex flex-col justify-between">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}
            className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-400 flex items-center gap-3" data-testid="hero-eyebrow">
            <span className="pulse-dot" /> {t.hero.eyebrow}
          </motion.p>
          <h1 key={lang} className="mt-8 font-display font-black uppercase leading-[0.86] tracking-[-0.01em] text-[18vw] sm:text-[15vw] lg:text-[10.5vw] xl:text-[150px]">
            <MaskLines lines={t.hero.lines} onLoad delay={0.35} testId="hero-headline" />
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease: EASE }}
            className="mt-10 max-w-xl">
            <p className="text-base leading-relaxed text-zinc-300 md:text-lg" data-testid="hero-subtitle">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button data-testid="hero-cta-deploy" onClick={() => scrollToId("contact")} className="btn-red group">
                {t.hero.cta1}<ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </button>
              <button data-testid="hero-cta-services" onClick={() => scrollToId("services")} className="btn-ghost group">
                {t.hero.cta2}<ArrowDownRight size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
        <div className="lg:col-span-5 lg:pt-6">
          <TiltFrame caption={t.hero.frame} />
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
        className="border-y border-white/10" data-testid="hero-stats-quickbar">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-4 font-mono text-[11px] uppercase tracking-widest text-zinc-400 md:px-10">
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{t.hero.status}</span>
          <span dir="ltr">25.1185° N · 55.3773° E — DSO</span>
          <span className="hidden md:inline" dir="ltr">2 500+ / 24 · 7 · 365</span>
          <span className="flex items-center gap-2">{t.hero.scroll}<span className="scroll-line" /></span>
        </div>
      </motion.div>
    </section>
  );
};
