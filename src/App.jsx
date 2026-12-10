import { useEffect, useState } from "react";
import Cursor from "./components/ui/Cursor";
import Preloader from "./components/ui/Preloader";
import ScrollProgress from "./components/ui/ScrollProgress";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import Marquee from "./components/sections/Marquee";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Packages from "./components/sections/Packages";
import Experience from "./components/sections/Experience";
import DevOps from "./components/sections/DevOps";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Impact from "./components/sections/Impact";
import Process from "./components/sections/Process";
import Education from "./components/sections/Education";
import Faq from "./components/sections/Faq";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap";
import { destroyLenis, initLenis, startScroll, stopScroll } from "./lib/lenis";
import { EASE_IN } from "./lib/theme";
import useIsTouch from "./hooks/useIsTouch";
import useReducedMotion from "./hooks/useReducedMotion";

const SEEN_KEY = "seenPreloader";

// sessionStorage can throw (private mode, blocked storage): treat that as "not seen".
function hasSeenPreloader() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}
function markPreloaderSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* ignore */
  }
}

export default function App() {
  const reduced = useReducedMotion();
  const touch = useIsTouch();
  // The preloader plays once per session, and never with reduced motion.
  const [skipPreloader] = useState(() => reduced || hasSeenPreloader());
  const [introReady, setIntroReady] = useState(skipPreloader);
  const [preloaderDone, setPreloaderDone] = useState(skipPreloader);
  const showPreloader = !reduced && !preloaderDone;

  // Always start at the top so the intro is seen.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  // Smooth scrolling: desktop pointers only, and off with reduced motion.
  useEffect(() => {
    if (reduced || touch) return;
    initLenis();
    return () => destroyLenis();
  }, [reduced, touch]);

  // Scrolling is locked while the preloader is on screen.
  useEffect(() => {
    if (showPreloader) {
      stopScroll();
      document.documentElement.style.overflow = "hidden";
    } else {
      startScroll();
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [showPreloader, reduced, touch]);

  useEffect(() => {
    if (reduced) {
      setIntroReady(true);
      setPreloaderDone(true);
    }
  }, [reduced]);

  // One shared reveal for every bento card, experience card and stacked
  // project card: a single batched ScrollTrigger instead of one per card.
  useGSAP(
    () => {
      if (reduced) return;
      gsap.set(".reveal-card", { opacity: 0, y: 40, scale: 0.96 });
      ScrollTrigger.batch(".reveal-card", {
        start: "top 88%",
        once: true,
        onEnter: (els) => {
          els.forEach((el) => (el.style.willChange = "transform, opacity"));
          gsap.to(els, {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.05,
            duration: 0.6,
            ease: EASE_IN,
            overwrite: true,
            onComplete: () => els.forEach((el) => (el.style.willChange = "")),
          });
        },
      });
    },
    { dependencies: [reduced], revertOnUpdate: true }
  );

  // Layout is re-measured exactly twice: once when the web fonts have loaded
  // and once when the preloader has gone.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
    return () => {
      cancelled = true;
    };
  }, []);

  const onPreloaderDone = () => {
    markPreloaderSeen();
    setPreloaderDone(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <>
      {showPreloader && <Preloader onIntro={() => setIntroReady(true)} onDone={onPreloaderDone} />}
      <Cursor />
      <ScrollProgress />

      <Navbar />
      <main>
        <Hero ready={introReady} />
        <Marquee />
        <About />
        <Services />
        <Packages />
        <Experience />
        <DevOps />
        <Projects />
        <Skills />
        <Impact />
        <Process />
        <Education />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
