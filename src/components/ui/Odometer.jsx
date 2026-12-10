import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { EASE_IN } from "../../lib/theme";
import useReducedMotion from "../../hooks/useReducedMotion";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

// Odometer-style number: each digit is a vertical 0–9 strip that rolls into
// place (yPercent only) when the number scrolls into view.
export default function Odometer({ value, suffix = "", className = "", style }) {
  const root = useRef(null);
  const reduced = useReducedMotion();
  const digits = String(value).split("");

  useGSAP(
    () => {
      const strips = gsap.utils.toArray(".odo-strip", root.current);
      if (reduced) {
        gsap.set(strips, { yPercent: (i) => -10 * Number(digits[i]) });
        return;
      }
      gsap.fromTo(
        strips,
        { yPercent: 0 },
        {
          yPercent: (i) => -10 * Number(digits[i]),
          duration: 1.2,
          stagger: 0.08,
          ease: EASE_IN,
          scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
        }
      );
    },
    { scope: root, dependencies: [reduced, value], revertOnUpdate: true }
  );

  return (
    <span ref={root} className={className} style={style}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true">
        {digits.map((digit, i) => (
          <span key={i} className="odo-digit">
            <span className="odo-strip">
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ))}
        {suffix}
      </span>
    </span>
  );
}
