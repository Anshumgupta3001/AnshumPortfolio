import { useRef } from "react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard, { BentoGrid } from "../ui/BentoCard";
import MarqueeRow from "../ui/MarqueeRow";
import Pill from "../ui/Pill";
import { Meta, Title } from "../ui/Text";
import { gsap, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { COLORS } from "../../lib/theme";
import { SKILLS } from "../../data/content";

// Grid spans per group, in order: the first (AI & LLM toolkit) is the
// full-width dark tile, then 7 + 5, three equal tiles, then 7 + 5.
const SPANS = [
  "md:col-span-6 lg:col-span-12",
  "md:col-span-6 lg:col-span-7",
  "md:col-span-6 lg:col-span-5",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-3 lg:col-span-7",
  "md:col-span-3 lg:col-span-5",
];

const ALL_SKILLS = [...new Set(SKILLS.groups.flatMap((g) => g.items))];
const pad = (n) => String(n).padStart(2, "0");
const MARQUEE_TEXT = "font-display font-semibold text-[28px] md:text-[40px] leading-none tracking-[-0.02em] whitespace-nowrap px-5 py-2";

export default function Skills() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.utils.toArray(".skill-tile").forEach((tile) => {
        gsap.from(tile.querySelectorAll(".skill-pill"), {
          scale: 0,
          stagger: 0.02,
          duration: 0.4,
          ease: "back.out(2)",
          scrollTrigger: { trigger: tile, start: "top 88%", once: true },
        });
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  return (
    <section id="skills" ref={root} className="section section--alt overflow-x-clip">
      <div className="container-x">
        <SectionHeader number={SKILLS.number} label={SKILLS.label} heading={SKILLS.heading} explanation={SKILLS.explanation} />

        <BentoGrid>
          {SKILLS.groups.map((group, i) => {
            const dark = i === 0;
            return (
              <BentoCard
                key={group.name}
                variant={dark ? "dark" : "light"}
                className={`skill-tile ${SPANS[i] || SPANS[1]} flex flex-col gap-6`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <Title
                    className={`font-display font-semibold leading-[1.1] tracking-[-0.02em] ${
                      dark ? "text-[28px] md:text-[36px]" : "text-[22px]"
                    }`}
                  >
                    {group.name}
                  </Title>
                  <Meta as="span" className="whitespace-nowrap">
                    {pad(group.items.length)} {SKILLS.countLabel}
                  </Meta>
                </div>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="skill-pill">
                      <Pill>{item}</Pill>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </div>

      {/* Two marquee rows of every skill, running in opposite directions */}
      <div className="mt-16 lg:mt-24 flex flex-col gap-2" aria-hidden="true">
        <MarqueeRow duration={40}>
          {ALL_SKILLS.map((s) => (
            <span key={s} className={`${MARQUEE_TEXT} text-ink`}>
              {s}
            </span>
          ))}
        </MarqueeRow>
        <MarqueeRow duration={40} reverse>
          {ALL_SKILLS.map((s) => (
            <span key={s} className={`${MARQUEE_TEXT} text-transparent`} style={{ WebkitTextStroke: `1px ${COLORS.ink}` }}>
              {s}
            </span>
          ))}
        </MarqueeRow>
      </div>
    </section>
  );
}
