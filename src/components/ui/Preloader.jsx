import { useEffect, useRef } from "react";
import { gsap, SplitText, useGSAP } from "../../lib/gsap";
import { EASE_IN, EASE_SCRUB } from "../../lib/theme";
import { PRELOADER } from "../../data/content";

const COUNT_SECONDS = 0.8;
const PANEL_GAP = 0.06;
const WIPE_SECONDS = 0.4; // all three panels, including the gaps between them

// 1.2s in total: the name and a 000 → 100 counter on ink (0.8s), then three
// stacked panels (ink, orange, cream) wipe up 0.06s apart (0.4s).
// onIntro fires as the wipe starts (start the hero intro); onDone fires when
// the preloader can be unmounted.
export default function Preloader({ onIntro, onDone }) {
  const root = useRef(null);
  const counter = useRef(null);
  const callbacks = useRef({ onIntro, onDone });

  useEffect(() => {
    callbacks.current = { onIntro, onDone };
  });

  useGSAP(
    () => {
      const split = SplitText.create(".pre-name", { type: "words", mask: "words" });
      const count = { value: 0 };
      const wipe = { yPercent: -100, duration: WIPE_SECONDS - PANEL_GAP * 2, ease: EASE_SCRUB };

      gsap
        .timeline({ onComplete: () => callbacks.current.onDone?.() })
        .from(split.words, { yPercent: 110, stagger: 0.06, duration: 0.5, ease: EASE_IN }, 0)
        .to(
          count,
          {
            value: 100,
            duration: COUNT_SECONDS,
            ease: "power2.out",
            snap: { value: 1 },
            onUpdate: () => {
              counter.current.textContent = String(count.value).padStart(3, "0");
            },
          },
          0
        )
        .addLabel("wipe", COUNT_SECONDS)
        .call(() => callbacks.current.onIntro?.(), null, "wipe")
        .to(".pre-ink", wipe, "wipe")
        .to(".pre-orange", wipe, `wipe+=${PANEL_GAP}`)
        .to(".pre-cream", wipe, `wipe+=${PANEL_GAP * 2}`);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="fixed inset-0 z-[200]" role="status" aria-label={PRELOADER.name}>
      <div className="pre-cream absolute inset-0 bg-cream" />
      <div className="pre-orange absolute inset-0 bg-orange" />
      <div className="pre-ink absolute inset-0 bg-ink flex items-center justify-center">
        <p
          className="pre-name px-5 font-display font-extrabold text-cream leading-[1.1] tracking-[-0.02em] whitespace-nowrap"
          style={{ fontSize: "clamp(26px, 8vw, 48px)" }}
        >
          {PRELOADER.name}
        </p>
        <span ref={counter} className="absolute right-5 bottom-5 md:right-10 md:bottom-10 font-mono text-[14px] text-orange">
          000
        </span>
      </div>
    </div>
  );
}
