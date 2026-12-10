import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { rafThrottle } from "../../lib/raf";
import useIsTouch from "../../hooks/useIsTouch";
import useReducedMotion from "../../hooks/useReducedMotion";
import { ACCENT_GRADIENT, COLORS } from "../../lib/theme";
import { ToneContext } from "./Tone";

const MAX_TILT = 6; // degrees

// 12 / 6 / 1 column grid. Card reveals are handled by one shared
// ScrollTrigger.batch(".reveal-card") in App.jsx.
export function BentoGrid({ className = "", children }) {
  return <div className={`bento ${className}`}>{children}</div>;
}

// Background, border and resting shadow are set inline, so a card's surface can
// never be lost to a missing or overridden class. Hover styles are in index.css.
const LIGHT_SHADOW = "0 1px 2px rgba(20,17,15,0.04), 0 8px 24px -12px rgba(20,17,15,0.08)";
const SURFACES = {
  light: { background: COLORS.card, border: `1px solid ${COLORS.line}`, boxShadow: LIGHT_SHADOW },
  tint: { background: COLORS.orangeSoft, border: `1px solid ${COLORS.line}`, boxShadow: LIGHT_SHADOW },
  dark: { background: COLORS.ink, border: `1px solid ${COLORS.ink2}`, color: COLORS.cream },
  accent: { background: ACCENT_GRADIENT, border: "none", color: COLORS.ink },
};
// Literal class names (Tailwind only keeps classes it can find in the source).
const VARIANT_CLASS = {
  light: "bento-card--light",
  tint: "bento-card--tint",
  dark: "bento-card--dark",
  accent: "bento-card--accent",
};
// Text and pills inside the card read this tone.
const TONES = { light: "light", tint: "light", dark: "dark", accent: "accent" };

// variant: "light" | "dark" | "accent" | "tint".
// Every card gets a cursor spotlight; `tilt` adds 3D tilt on hover.
// Neither runs on touch devices; tilt is also off with reduced motion.
export default function BentoCard({ variant = "light", tilt = false, className = "", style, children, ...rest }) {
  const kind = SURFACES[variant] ? variant : "light";
  const ref = useRef(null);
  const touch = useIsTouch();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || touch) return;
    const tilting = tilt && !reduced;
    let rotX = null;
    let rotY = null;

    const onMove = rafThrottle((e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      if (!tilting) return;
      // quickTo setters are created per hover, so a reveal tween that
      // overwrites this element can never leave stale ones behind.
      if (!rotX) {
        gsap.set(el, { transformPerspective: 1200 });
        rotX = gsap.quickTo(el, "rotationX", { duration: 0.3, ease: "power3" });
        rotY = gsap.quickTo(el, "rotationY", { duration: 0.3, ease: "power3" });
      }
      rotY((x / r.width - 0.5) * 2 * MAX_TILT);
      rotX(-(y / r.height - 0.5) * 2 * MAX_TILT);
    });
    const onLeave = () => {
      onMove.cancel();
      if (!rotX) return;
      rotX = rotY = null;
      gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.3, ease: "power3.out", overwrite: "auto" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      onMove.cancel();
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (tilting) gsap.set(el, { rotationX: 0, rotationY: 0 });
    };
  }, [tilt, touch, reduced]);

  return (
    <div
      ref={ref}
      className={`bento-card ${VARIANT_CLASS[kind]} reveal-card group ${className}`}
      style={{ ...SURFACES[kind], ...style }}
      {...rest}
    >
      <ToneContext.Provider value={TONES[kind]}>{children}</ToneContext.Provider>
    </div>
  );
}
