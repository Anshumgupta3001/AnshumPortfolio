import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "../../lib/gsap";
import { EASE_IN } from "../../lib/theme";
import useReducedMotion from "../../hooks/useReducedMotion";
import { useTone } from "./Tone";
import { Body, Label, Title } from "./Text";

const TYPE_SECONDS_PER_CHAR = 0.02;

// Numbered label (typed in) + big heading (word reveal) + explanation, then a
// rule that draws in. Colours follow the surrounding tone.
export default function SectionHeader({ number, label, heading, explanation }) {
  const dark = useTone() === "dark";
  const root = useRef(null);
  const reduced = useReducedMotion();
  const labelText = `(${number}) — ${label}`;

  useGSAP(
    () => {
      if (reduced) return;
      const labelEl = root.current.querySelector(".section-label");
      const h2 = root.current.querySelector(".h2");
      const explain = root.current.querySelector(".explain");
      const rule = root.current.querySelector(".section-rule");
      const scrollTrigger = { trigger: h2, start: "top 88%", once: true };

      // Label types in letter by letter.
      const typed = { count: 0 };
      const labelNode = labelEl.firstChild;
      labelNode.nodeValue = "";
      gsap.to(typed, {
        count: labelText.length,
        duration: labelText.length * TYPE_SECONDS_PER_CHAR,
        ease: "none",
        snap: { count: 1 },
        onUpdate: () => {
          labelNode.nodeValue = labelText.slice(0, typed.count);
        },
        scrollTrigger: { trigger: labelEl, start: "top 88%", once: true },
      });

      // Heading: words rise out of their masks, then the DOM goes back to plain text.
      const split = SplitText.create(h2, { type: "words", mask: "words", wordsClass: "split-word" });
      gsap.from(split.words, {
        yPercent: 100,
        duration: 0.7,
        stagger: 0.03,
        ease: EASE_IN,
        scrollTrigger,
        onComplete: () => split.revert(),
      });

      gsap.from(explain, { y: 20, opacity: 0, duration: 0.5, delay: 0.1, ease: EASE_IN, scrollTrigger: { ...scrollTrigger } });

      gsap.from(rule, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.6,
        ease: EASE_IN,
        scrollTrigger: { trigger: rule, start: "top 92%", once: true },
      });

      return () => {
        labelNode.nodeValue = labelText;
      };
    },
    { scope: root, dependencies: [reduced, labelText], revertOnUpdate: true }
  );

  return (
    <header ref={root} className="mb-12 lg:mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-4 gap-y-6">
        <Label className="section-label lg:col-span-3 lg:pt-4 min-h-[1.7em]" aria-label={labelText}>
          {labelText}
        </Label>
        <div className="lg:col-span-9">
          <Title as="h2" className="h2">
            {heading}
          </Title>
          <Body className="explain">{explanation}</Body>
        </div>
      </div>
      <div className={`section-rule h-px w-full mt-10 lg:mt-14 ${dark ? "bg-cream/15" : "bg-line"}`} />
    </header>
  );
}
