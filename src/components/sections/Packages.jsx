import { Clock } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard from "../ui/BentoCard";
import Button from "../ui/Button";
import { Body, Marker, Meta, Title } from "../ui/Text";
import { PACKAGES, UPWORK_URL } from "../../data/content";

// Fixed-scope packages. The "most popular" one is the dark card.
export default function Packages() {
  return (
    <section id="packages" className="section section--alt">
      <div className="container-x">
        <SectionHeader number={PACKAGES.number} label={PACKAGES.label} heading={PACKAGES.heading} explanation={PACKAGES.explanation} />

        <ul className="grid grid-cols-1 min-[900px]:grid-cols-3 gap-5">
          {PACKAGES.items.map((item) => (
            <li key={item.title} className="flex">
              <BentoCard variant={item.popular ? "dark" : "light"} className="w-full flex flex-col gap-5">
                {/* Badge row: the same height on every card so the titles line up */}
                <div className="flex justify-end min-h-[28px]">
                  {item.popular && (
                    <span className="inline-flex items-center rounded-full bg-orange text-ink font-mono font-semibold text-[12px] uppercase tracking-[0.12em] leading-none px-3 py-2">
                      {PACKAGES.popularLabel}
                    </span>
                  )}
                </div>

                <Title className="font-display font-semibold text-[24px] leading-[1.15] tracking-[-0.02em]">{item.title}</Title>

                <div>
                  <p className="flex items-baseline gap-2">
                    <Meta as="span" className="text-[14px]">
                      {PACKAGES.pricePrefix}
                    </Meta>
                    <Title as="span" className="font-display font-extrabold text-[40px] leading-none tracking-[-0.03em]">
                      {item.price}
                    </Title>
                  </p>
                  <Meta className="mt-3 flex items-center gap-2">
                    <Clock size={14} aria-hidden="true" />
                    {item.delivery}
                  </Meta>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <Marker>{PACKAGES.bulletMarker}</Marker>
                      <Body as="span">{bullet}</Body>
                    </li>
                  ))}
                </ul>

                <Button variant={item.popular ? "accent" : "primary"} href={UPWORK_URL} rel="noopener" icon="arrow" className="w-full mt-auto">
                  {PACKAGES.cta}
                </Button>
              </BentoCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
