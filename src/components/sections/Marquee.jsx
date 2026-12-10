import { useRef } from "react";
import MarqueeRow from "../ui/MarqueeRow";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { MARQUEE, MARQUEE_SEPARATOR } from "../../data/content";

const TEXT = "font-display font-bold leading-none tracking-[-0.02em] whitespace-nowrap";
const MAX_SKEW = 6; // degrees

function Words({ separatorClass }) {
  return MARQUEE.map((word) => (
    <span key={word} className="flex items-center">
      <span className="px-[0.35em]">{word}</span>
      <span className={separatorClass}>{MARQUEE_SEPARATOR}</span>
    </span>
  ));
}

// Two crossed bands: orange behind (+1.5°), ink in front (−2°), running in
// opposite directions on a CSS animation. The pair skews with scroll velocity.
export default function Marquee() {
  const skew = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const skewTo = gsap.quickTo(skew.current, "skewX", { duration: 0.3, ease: "power3" });
      let settle;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          skewTo(gsap.utils.clamp(-MAX_SKEW, MAX_SKEW, self.getVelocity() / -250));
          settle?.kill();
          settle = gsap.delayedCall(0.12, () => skewTo(0));
        },
      });
      return () => settle?.kill();
    },
    { dependencies: [reduced], revertOnUpdate: true }
  );

  return (
    <div className="relative py-14 overflow-x-clip" aria-hidden="true">
      <div ref={skew} className="relative">
        <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[1.5deg] bg-orange py-7">
          <MarqueeRow reverse duration={20}>
            <div className={`flex items-center text-ink ${TEXT}`} style={{ fontSize: "clamp(30px, 6vw, 56px)" }}>
              <Words separatorClass="text-ink" />
            </div>
          </MarqueeRow>
        </div>
        <div className="relative mx-[-5%] -rotate-2 bg-ink py-7">
          <MarqueeRow duration={20}>
            <div className={`flex items-center text-cream ${TEXT}`} style={{ fontSize: "clamp(30px, 6vw, 56px)" }}>
              <Words separatorClass="text-orange" />
            </div>
          </MarqueeRow>
        </div>
      </div>
    </div>
  );
}
