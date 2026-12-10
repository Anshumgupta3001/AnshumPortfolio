import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { rafThrottle } from "../../lib/raf";
import { COLORS } from "../../lib/theme";
import useMediaQuery from "../../hooks/useMediaQuery";
import useReducedMotion from "../../hooks/useReducedMotion";
import { CURSOR } from "../../data/content";

const RING = 44;
const RING_STATES = {
  default: { scale: 1, fill: "rgba(255,90,31,0)", border: null }, // border follows the section (ink / cream)
  link: { scale: 1.6, fill: "rgba(255,90,31,0.12)", border: COLORS.orange },
  view: { scale: 96 / RING, fill: COLORS.orange, border: COLORS.orange },
};

// Dot + ring cursor for precise pointers. Only transforms, opacity and colour
// are animated (the ring grows with scale, never width/height).
//   [data-cursor="link"] and plain links/buttons → orange-tinted ring
//   [data-cursor="view"]                         → orange disc with "VIEW"
//   [data-dark] ancestors                        → cream dot/ring instead of ink
export default function Cursor() {
  const dot = useRef(null);
  const follower = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    // Local copies: the refs are already cleared when the cleanup runs.
    const dotEl = dot.current;
    const followerEl = follower.current;
    const ringEl = ring.current;
    const labelEl = label.current;

    gsap.set([dotEl, followerEl], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dotX = gsap.quickTo(dotEl, "x", { duration: 0.1, ease: "power3" });
    const dotY = gsap.quickTo(dotEl, "y", { duration: 0.1, ease: "power3" });
    const ringX = gsap.quickTo(followerEl, "x", { duration: 0.35, ease: "power3" });
    const ringY = gsap.quickTo(followerEl, "y", { duration: 0.35, ease: "power3" });

    let shown = false;
    let mode = "";
    let dark = null;

    const apply = (nextMode, nextDark) => {
      if (nextMode === mode && nextDark === dark) return;
      mode = nextMode;
      dark = nextDark;
      const fg = dark ? COLORS.cream : COLORS.ink;
      const state = RING_STATES[mode];
      gsap.to(ringEl, {
        scale: state.scale,
        backgroundColor: state.fill,
        borderColor: state.border || fg,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(labelEl, { opacity: mode === "view" ? 1 : 0, duration: 0.15, overwrite: "auto" });
      gsap.to(dotEl, { backgroundColor: fg, scale: mode === "view" ? 0 : 1, duration: 0.15, overwrite: "auto" });
    };
    apply("default", false);

    const onMove = rafThrottle((e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      if (!shown) {
        shown = true;
        gsap.to([dotEl, followerEl], { opacity: 1, duration: 0.2 });
      }
    });
    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const marked = target.closest("[data-cursor]");
      const wanted = marked ? marked.dataset.cursor : target.closest("a, button") ? "link" : "default";
      apply(wanted in RING_STATES ? wanted : "default", !!target.closest("[data-dark]"));
    };
    const onLeave = () => {
      shown = false;
      gsap.to([dotEl, followerEl], { opacity: 0, duration: 0.2 });
    };

    // The cursor has to follow the pointer everywhere, so these stay on window/document.
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    root.addEventListener("mouseleave", onLeave);
    return () => {
      onMove.cancel();
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      root.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-custom-cursor");
      gsap.killTweensOf([dotEl, followerEl, ringEl, labelEl]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[300]" aria-hidden="true">
      <div ref={follower} className="absolute top-0 left-0 flex items-center justify-center" style={{ width: RING, height: RING }}>
        <div ref={ring} className="absolute inset-0 rounded-full border-[1.5px] border-ink" />
        <span ref={label} className="relative font-mono text-[12px] tracking-[0.12em] text-white opacity-0">
          {CURSOR.view}
        </span>
      </div>
      <div ref={dot} className="absolute top-0 left-0 w-[10px] h-[10px] rounded-full bg-ink" />
    </div>
  );
}
