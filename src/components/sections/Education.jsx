import { Award, BookOpen, GraduationCap } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard, { BentoGrid } from "../ui/BentoCard";
import Pill from "../ui/Pill";
import { Body, Meta, Title } from "../ui/Text";
import { EDUCATION, EDUCATION_SECTION } from "../../data/content";

const ICONS = { GraduationCap, BookOpen, Award };

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeader
          number={EDUCATION_SECTION.number}
          label={EDUCATION_SECTION.label}
          heading={EDUCATION_SECTION.heading}
          explanation={EDUCATION_SECTION.explanation}
        />

        <BentoGrid>
          {EDUCATION.map((item) => {
            const Icon = ICONS[item.icon] || GraduationCap;
            const dark = item.highlight; // the latest degree
            return (
              <BentoCard key={item.degree} variant={dark ? "dark" : "light"} className="md:col-span-3 lg:col-span-6 flex flex-col gap-6 min-h-[220px]">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                      dark ? "bg-orange text-ink" : "bg-orangeSoft text-pillText"
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <Meta as="span">{item.period}</Meta>
                </div>
                <div className="mt-auto">
                  <Pill variant={dark ? "default" : "tag"}>{item.badge}</Pill>
                  <Title className="card-title mt-3">{item.degree}</Title>
                  <Title as="p" className="mt-1.5 font-sans font-semibold text-[16px]">
                    {item.institution}
                  </Title>
                  <Body className="mt-1.5">{item.detail}</Body>
                </div>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
