import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

// 3px bar at the top of the page, scrubbed to scroll progress.
export default function ScrollProgress() {
  const bar = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.5 } }
    );
  });

  return (
    <div
      ref={bar}
      className="fixed top-0 left-0 right-0 h-[3px] z-[90] bg-accent-gradient origin-left pointer-events-none"
      style={{ transform: "scaleX(0)" }}
      aria-hidden="true"
    />
  );
}
