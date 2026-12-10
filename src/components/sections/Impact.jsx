import SectionHeader from "../ui/SectionHeader";
import BentoCard, { BentoGrid } from "../ui/BentoCard";
import Odometer from "../ui/Odometer";
import { Body, Title } from "../ui/Text";
import { IMPACT } from "../../data/content";

const VARIANTS = ["light", "dark", "accent"];

export default function Impact() {
  return (
    <section id="impact" className="section">
      <div className="container-x">
        <SectionHeader number={IMPACT.number} label={IMPACT.label} heading={IMPACT.heading} explanation={IMPACT.explanation} />

        <BentoGrid>
          {IMPACT.stats.map((stat, i) => {
            const variant = VARIANTS[i % VARIANTS.length];
            return (
              <BentoCard key={stat.label} variant={variant} className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6 min-h-[180px]">
                <Title as="p" accent>
                  <Odometer
                    value={stat.value}
                    suffix={stat.suffix}
                    className="block font-display font-extrabold leading-[0.9] tracking-[-0.04em] tabular-nums"
                    style={{ fontSize: "clamp(56px, 7vw, 96px)" }}
                  />
                </Title>
                <Body className="!font-semibold">{stat.label}</Body>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
