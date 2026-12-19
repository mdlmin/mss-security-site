import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/lang";

export const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer data-testid="footer-container" className="relative overflow-hidden border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="flex items-center gap-4" data-testid="footer-logo-brand">
            <img src="/img/mss-logo200_232.png" alt="MSS Security" className="h-14 w-auto" />
            <div>
              <p className="font-display text-2xl font-extrabold uppercase">MSS Security</p>
              <p className="text-sm text-zinc-400">{t.footer.tagline}</p>
            </div>
          </div>
          <div className="space-y-1 text-sm text-zinc-300" dir="ltr">
            <p>C Wing, Office 206, Dubai Silicon Oasis, UAE</p>
            <a data-testid="footer-email-link" href="mailto:info@mss.us" className="link-line">info@mss.us</a>
          </div>
          <button data-testid="footer-back-to-top" onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0))}
            className="btn-ghost group">{t.footer.top}<ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-1" /></button>
        </div>
      </div>
      <p aria-hidden="true" className="select-none text-center font-display font-black uppercase leading-[0.8] text-outline-red text-[34vw] md:text-[28vw] mt-10" dir="ltr">MSS</p>
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-2 border-t border-white/10 px-5 py-6 font-mono text-[11px] uppercase tracking-widest text-zinc-400 md:px-10">
        <span dir="ltr">© {year} MSS Security — Groupe MSS / Phoenix</span>
        <span>{t.footer.rights}</span>
      </div>
    </footer>
  );
};
