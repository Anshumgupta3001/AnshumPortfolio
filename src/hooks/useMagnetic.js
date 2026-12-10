import { useEffect } from "react";
import { gsap } from "../lib/gsap";
import { rafThrottle } from "../lib/raf";
import useIsTouch from "./useIsTouch";
import useReducedMotion from "./useReducedMotion";

// Makes the element follow the cursor by up to `strength` px while hovered.
// Off on touch devices and with reduced motion.
export default function useMagnetic(ref, { strength = 10, duration = 0.4, enabled = true } = {}) {
  const touch = useIsTouch();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || touch || reduced) return;

    const xTo = gsap.quickTo(el, "x", { duration, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration, ease: "power3" });

    const onMove = rafThrottle((e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      xTo(gsap.utils.clamp(-1, 1, dx) * strength);
      yTo(gsap.utils.clamp(-1, 1, dy) * strength);
    });
    const onLeave = () => {
      onMove.cancel();
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      onMove.cancel();
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(el, "x,y");
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [ref, strength, duration, enabled, touch, reduced]);
}
