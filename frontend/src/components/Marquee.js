import FastMarquee from "react-fast-marquee";
import { useLang } from "@/lib/lang";

export const Marquee = () => {
  const { t, lang } = useLang();
  return (
    <section data-testid="operational-marquee" className="relative overflow-hidden border-b border-white/10 py-10 md:py-14" dir="ltr">
      <FastMarquee key={lang} speed={28} autoFill direction={lang === "ar" ? "right" : "left"}>
        {t.marquee.map((w, i) => (
          <span key={w} className="flex items-center font-display text-6xl font-black uppercase md:text-8xl lg:text-9xl">
            <span className={i % 2 ? "text-outline" : "text-white"}>{w}</span>
            <svg viewBox="0 0 24 28" className="mx-8 h-8 w-8 md:mx-12 md:h-12 md:w-12 fill-[var(--red)]" aria-hidden="true">
              <path d="M12 0 24 4v10c0 7-5 12-12 14C5 26 0 21 0 14V4z" />
            </svg>
          </span>
        ))}
      </FastMarquee>
    </section>
  );
};
