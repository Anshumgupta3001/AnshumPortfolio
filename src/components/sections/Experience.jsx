import { useEffect, useRef, useState } from "react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard from "../ui/BentoCard";
import Pill from "../ui/Pill";
import { Body, Label, Marker, Meta, Title } from "../ui/Text";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { COLORS, EASE_IN } from "../../lib/theme";
import { EXPERIENCE } from "../../data/content";

const pad = (n) => String(n).padStart(2, "0");
const ACTIVE_AT = "55%"; // viewport line a card must cross to become current

export default function Experience() {
  const root = useRef(null);
  const number = useRef(null);
  const shown = useRef(0);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { roles } = EXPERIENCE;

  useGSAP(
    () => {
      // The sticky column follows whichever card is at the reading line.
      gsap.utils.toArray(".exp-card").forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: `top ${ACTIVE_AT}`,
          end: `bottom ${ACTIVE_AT}`,
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      if (reduced) return;
      gsap.fromTo(
        ".exp-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".exp-list", start: `top ${ACTIVE_AT}`, end: `bottom ${ACTIVE_AT}`, scrub: 0.5 },
        }
      );
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  // The role number flips in when the active role changes.
  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    if (reduced || !number.current) return;
    gsap.fromTo(
      number.current,
      { rotationX: 90, opacity: 0, transformPerspective: 600, transformOrigin: "50% 100%" },
      { rotationX: 0, opacity: 1, duration: 0.4, ease: EASE_IN, overwrite: true }
    );
  }, [active, reduced]);

  return (
    <section id="experience" ref={root} className="section">
      <div className="container-x">
        <SectionHeader
          number={EXPERIENCE.number}
          label={EXPERIENCE.label}
          heading={EXPERIENCE.heading}
          explanation={EXPERIENCE.explanation}
        />

        <div className="lg:flex lg:items-start lg:gap-10">
          {/* Sticky column (desktop): current company, dates and role number */}
          <div className="hidden lg:block lg:sticky lg:top-[140px] lg:w-[40%] shrink-0" aria-hidden="true">
            <div className="grid">
              {roles.map((r, i) => (
                <div
                  key={r.company}
                  className={`col-start-1 row-start-1 transition-opacity duration-200 ${i === active ? "opacity-100" : "opacity-0"}`}
                >
                  <Title
                    as="p"
                    className="font-display font-extrabold leading-[0.95] tracking-[-0.04em]"
                    style={{ fontSize: "clamp(40px, 5vw, 72px)" }}
                  >
                    {r.company}
                  </Title>
                  <Meta className="text-[14px] mt-4">{r.dates}</Meta>
                </div>
              ))}
            </div>
            <p
              ref={number}
              className="font-display font-extrabold text-[160px] leading-none tracking-[-0.04em] mt-6 select-none"
              style={{ color: COLORS.numberFill, WebkitTextStroke: `2px ${COLORS.numberStroke}` }}
            >
              {pad(active + 1)}
            </p>
          </div>

          {/* Progress line between the columns (desktop) */}
          <div className="hidden lg:block self-stretch w-[2px] shrink-0 bg-line">
            <div className="exp-progress w-full h-full bg-orange origin-top" />
          </div>

          {/* Role cards — on mobile a simple list on a left timeline line */}
          <ol className="exp-list flex-1 min-w-0 flex flex-col gap-6 lg:gap-[40vh] border-l border-line pl-5 lg:border-0 lg:pl-0 lg:pb-[20vh]">
            {roles.map((r) => (
              <li key={r.company} className="relative">
                <span className="lg:hidden absolute -left-[25px] top-10 w-[9px] h-[9px] rounded-full bg-orange" aria-hidden="true" />
                <BentoCard className="exp-card !p-6 md:!p-9">
                  <Title className="font-display font-semibold text-[22px] md:text-[26px] leading-[1.15] tracking-[-0.02em]">{r.role}</Title>
                  <Meta className="mt-2">{[r.company, r.location, r.mode].filter(Boolean).join(" · ")}</Meta>
                  <Label className="lg:hidden text-[13px] !normal-case !tracking-normal mt-1">{r.dates}</Label>
                  <Title as="p" className="font-sans font-medium text-[16px] md:text-[17px] leading-[1.65] mt-5">
                    {r.summary}
                  </Title>
                  {r.bullets.length > 0 && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {r.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <Marker>{EXPERIENCE.bulletMarker}</Marker>
                          <Body as="span">{b}</Body>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li key={t}>
                        <Pill variant="tag">{t}</Pill>
                      </li>
                    ))}
                  </ul>
                </BentoCard>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
