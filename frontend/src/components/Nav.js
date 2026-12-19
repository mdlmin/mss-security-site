import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLang, scrollToId } from "@/lib/lang";

const LINKS = ["about", "services", "territories", "why", "contact"];
const LANGS = ["fr", "en", "ar"];

const LangSwitch = () => {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full border border-white/10 p-0.5 font-mono text-[11px]" dir="ltr">
      {LANGS.map((l) => (
        <button key={l} data-testid={`language-switcher-${l}`} onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors duration-300 ${lang === l ? "bg-[var(--red)] text-white" : "text-zinc-400 hover:text-white"}`}>
          {l}
        </button>
      ))}
    </div>
  );
};

export const Nav = () => {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      data-testid="navbar-container"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${scrolled || open ? "bg-[#07080a]/80 backdrop-blur-xl border-white/10" : "border-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <button data-testid="brand-logo" onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0)} className="flex items-center gap-3">
          <img src="/img/mss-logo200_232.png" alt="MSS Security" className="h-9 w-auto" />
          <span className="hidden font-display text-xl font-extrabold uppercase tracking-wide sm:inline">MSS<span className="text-[var(--red)]">.</span>Security</span>
        </button>
        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((k) => (
            <button key={k} data-testid={`nav-link-${k}`} onClick={() => go(k)} className="link-line text-sm text-zinc-300 hover:text-white">{t.nav[k]}</button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400 xl:flex">
            <span className="pulse-dot" />{t.nav.live}
          </span>
          <LangSwitch />
          <button data-testid="nav-cta-contact" onClick={() => go("contact")} className="btn-red max-md:!hidden">{t.nav.cta}</button>
          <button data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} className="lg:hidden p-2 text-white" aria-label="menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-white/10 px-5 pb-6 pt-2" data-testid="nav-mobile-menu">
          {LINKS.map((k) => (
            <button key={k} data-testid={`nav-mobile-link-${k}`} onClick={() => go(k)} className="block w-full py-3 text-start font-display text-3xl font-bold uppercase">{t.nav[k]}</button>
          ))}
          <button data-testid="nav-mobile-cta" onClick={() => go("contact")} className="btn-red mt-4 w-full justify-center">{t.nav.cta}</button>
        </div>
      )}
    </motion.header>
  );
};
