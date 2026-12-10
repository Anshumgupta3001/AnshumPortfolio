import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import { Body, Marker, Title } from "../ui/Text";
import { gsap } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { FAQ } from "../../data/content";

const INITIAL_OPEN = 0;

// Accordion: one answer open at a time. The open panel animates to its
// natural height, the others to 0.
export default function Faq() {
  const [open, setOpen] = useState(INITIAL_OPEN);
  const panels = useRef([]);
  const shown = useRef(INITIAL_OPEN);
  const reduced = useReducedMotion();
  const id = useId();

  useEffect(() => {
    if (shown.current === open) return;
    shown.current = open;
    panels.current.forEach((panel, i) => {
      if (!panel) return;
      const height = i === open ? "auto" : 0;
      if (reduced) gsap.set(panel, { height });
      else gsap.to(panel, { height, duration: 0.35, ease: "power2.out", overwrite: true });
    });
  }, [open, reduced]);

  return (
    <section id="faq" className="section">
      <div className="container-x">
        <SectionHeader number={FAQ.number} label={FAQ.label} heading={FAQ.heading} explanation={FAQ.explanation} />

        <ul className="lg:ml-[25%] border-t border-line">
          {FAQ.items.map((item, i) => {
            const isOpen = i === open;
            return (
              <li key={item.question} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    data-cursor="link"
                    className="group w-full flex items-center justify-between gap-6 py-6 text-left"
                  >
                    <Title
                      as="span"
                      className="font-display font-semibold text-[20px] leading-[1.25] tracking-[-0.02em] transition-colors duration-200 group-hover:text-orangeText"
                    >
                      {item.question}
                    </Title>
                    <Marker className={`transition-transform duration-[250ms] ${isOpen ? "rotate-180" : ""}`}>
                      <ChevronDown size={22} />
                    </Marker>
                  </button>
                </h3>
                {/* The initial height never changes between renders, so React
                    leaves the inline style to GSAP after mount. */}
                <div
                  ref={(el) => (panels.current[i] = el)}
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  inert={!isOpen}
                  className="overflow-hidden"
                  style={{ height: i === INITIAL_OPEN ? "auto" : 0 }}
                >
                  <Body className="pb-6 max-w-[720px]">{item.answer}</Body>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
