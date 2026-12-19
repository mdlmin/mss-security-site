import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { LangProvider, useLang } from "@/lib/lang";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Territories } from "@/components/Territories";
import { WhyUs } from "@/components/WhyUs";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const useLenis = () => {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    window.__lenis = lenis;
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
};

const Page = () => {
  const { lang } = useLang();
  useLenis();
  return (
    <div className={`app-root ${lang === "ar" ? "lang-ar" : ""}`} data-testid="landing-page">
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Territories />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-center" />
    </div>
  );
};

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
