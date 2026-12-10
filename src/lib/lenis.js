import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

let lenis = null;
let tick = null;

// Creates the single Lenis instance and drives it from GSAP's ticker.
export function initLenis() {
  if (lenis) return lenis;
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, smoothWheel: true, syncTouch: false });
  lenis.on("scroll", ScrollTrigger.update);
  tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function destroyLenis() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
  tick = null;
}

export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

// Scrolls to a selector, element or pixel position. Falls back to native
// scrolling when Lenis is off (reduced motion).
export function scrollTo(target, options = {}) {
  const opts = { offset: -90, duration: 1, ...options };
  if (lenis) {
    lenis.scrollTo(target, opts);
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + opts.offset });
}

// onClick handler for in-page links (href="#id").
export function handleAnchorClick(event, href) {
  if (!href || !href.startsWith("#")) return;
  event.preventDefault();
  if (href === "#top") scrollTo(0, { offset: 0 });
  else scrollTo(href);
}
