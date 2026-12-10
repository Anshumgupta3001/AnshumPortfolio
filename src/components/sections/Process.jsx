import { useRef } from "react";
import SectionHeader from "../ui/SectionHeader";
import { Body, Title } from "../ui/Text";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { DESKTOP_QUERY } from "../../lib/theme";
import { PROCESS } from "../../data/content";

const pad = (n) => String(n).padStart(2, "0");

export default function Process() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const circles = gsap.utils.toArray(".process-circle");
      const fill = (circle, on) => circle.classList.toggle("is-reached", on);
      const mm = gsap.matchMedia();

      // Desktop: the line draws with scroll and each circle fills as the line reaches it.
      mm.add(DESKTOP_QUERY, () => {
        const line = root.current.querySelector(".process-line-fill");
        const row = root.current.querySelector(".process-row");
        const reachedAt = () => {
          const box = row.getBoundingClientRect();
          return circles.map((c) => {
            const r = c.getBoundingClientRect();
            return (r.left + r.width / 2 - box.left) / box.width;
          });
        };
        let thresholds = reachedAt();
        const onRefresh = () => {
          thresholds = reachedAt();
        };
        ScrollTrigger.addEventListener("refresh", onRefresh);

        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top 75%",
              end: "top 30%",
              scrub: 0.5,
              onUpdate: (self) => circles.forEach((c, i) => fill(c, self.progress >= thresholds[i])),
            },
          }
        );
        return () => {
          ScrollTrigger.removeEventListener("refresh", onRefresh);
          circles.forEach((c) => fill(c, false));
        };
      });

      // Stacked layout: each circle fills as it scrolls into view.
      mm.add("(max-width: 1023px)", () => {
        circles.forEach((c) => {
          ScrollTrigger.create({ trigger: c, start: "top 75%", onEnter: () => fill(c, true), onLeaveBack: () => fill(c, false) });
        });
        return () => circles.forEach((c) => fill(c, false));
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  return (
    <section id="process" ref={root} className="section section--alt">
      <div className="container-x">
        <SectionHeader number={PROCESS.number} label={PROCESS.label} heading={PROCESS.heading} explanation={PROCESS.explanation} />

        <div className="process-row relative">
          {/* Connecting line behind the circles (desktop) */}
          <div className="hidden lg:block absolute left-0 top-[31px] w-full h-[2px] bg-line" aria-hidden="true">
            <div className="process-line-fill w-full h-full bg-orange origin-left" style={{ transform: "scaleX(0)" }} />
          </div>

          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {PROCESS.steps.map((step, i) => (
              <li key={step.title} className="flex lg:block gap-5">
                <span className="process-circle shrink-0 w-16 h-16 rounded-full border-[1.5px] border-ink bg-cream2 text-ink flex items-center justify-center font-display font-bold text-[20px] transition-colors duration-200 [&.is-reached]:bg-orange [&.is-reached]:border-orange">
                  {pad(i + 1)}
                </span>
                <div className="lg:mt-7">
                  <Title className="card-title">{step.title}</Title>
                  <Body className="mt-2.5 max-w-[300px]">{step.desc}</Body>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
