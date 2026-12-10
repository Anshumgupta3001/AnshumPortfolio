import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard, { BentoGrid } from "../ui/BentoCard";
import Pill from "../ui/Pill";
import { Body, Label, Meta, Title } from "../ui/Text";
import { gsap, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { EASE_IN } from "../../lib/theme";
import { ABOUT, PROFILE, RESUME_FILENAME, RESUME_URL } from "../../data/content";

const IST = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <Meta className="text-[14px] tabular-nums">
      {IST.format(now)} {ABOUT.clockSuffix}
    </Meta>
  );
}

export default function About() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      // Photo: a one-shot clip reveal from the bottom while the image settles from 1.3×.
      const reveal = { duration: 0.8, ease: EASE_IN, scrollTrigger: { trigger: ".about-photo", start: "top 88%", once: true } };
      gsap.fromTo(".about-photo", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ...reveal });
      gsap.fromTo(".about-photo img", { scale: 1.3 }, { scale: 1, ...reveal, scrollTrigger: { ...reveal.scrollTrigger } });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  const [years, startups] = ABOUT.stats;

  return (
    <section id="about" ref={root} className="section">
      <div className="container-x">
        <SectionHeader number={ABOUT.number} label={ABOUT.label} heading={ABOUT.heading} explanation={ABOUT.explanation} />

        <BentoGrid>
          {/* A — intro */}
          <BentoCard tilt className="md:col-span-6 lg:col-span-6 lg:row-span-2 flex flex-col justify-center">
            <Title className="font-display font-semibold text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.02em]">{ABOUT.hello}</Title>
            {ABOUT.paragraphs.map((p) => (
              <Body key={p} className="mt-4">
                {p}
              </Body>
            ))}
            <Body
              as="a"
              href={RESUME_URL}
              download={RESUME_FILENAME}
              target="_blank"
              rel="noopener"
              data-cursor="link"
              className="self-start mt-5 !font-semibold underline underline-offset-4 transition-colors duration-200 hover:text-orange"
            >
              {ABOUT.resumeLink}
            </Body>
          </BentoCard>

          {/* B — photo */}
          <BentoCard tilt className="md:col-span-3 md:row-span-2 lg:col-span-3 lg:row-span-2 !p-0 min-h-[360px] lg:min-h-0">
            <div className="about-photo absolute inset-0 overflow-hidden">
              <img
                src={PROFILE.image}
                alt={PROFILE.name}
                width={PROFILE.imageWidth}
                height={PROFILE.imageHeight}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-[filter] duration-300"
              />
            </div>
            <span className="absolute left-4 bottom-4 bg-card border border-lineHover rounded-full px-3.5 py-1.5 font-sans font-semibold text-[14px] text-ink leading-none">
              {ABOUT.photoChip}
            </span>
          </BentoCard>

          {/* C — years */}
          <BentoCard tilt variant="accent" className="md:col-span-3 lg:col-span-3 flex flex-col justify-between">
            <Title as="p" className="font-display font-extrabold text-[72px] leading-[0.9] tracking-[-0.04em]">
              {years.value}
            </Title>
            <Body className="!font-semibold">{years.label}</Body>
          </BentoCard>

          {/* D — startups */}
          <BentoCard tilt variant="dark" className="md:col-span-3 lg:col-span-3 flex flex-col justify-between">
            <Title as="p" accent className="font-display font-extrabold text-[72px] leading-[0.9] tracking-[-0.04em]">
              {startups.value}
            </Title>
            <Body className="!font-semibold">{startups.label}</Body>
          </BentoCard>

          {/* E — location + live IST clock */}
          <BentoCard tilt variant="tint" className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <MapPin size={24} className="text-orange" aria-hidden="true" />
            <div>
              <Title as="p" className="card-title">
                {PROFILE.location}
              </Title>
              <Clock />
            </div>
          </BentoCard>

          {/* F — currently */}
          <BentoCard tilt variant="dark" className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <Label>{ABOUT.currentlyLabel}</Label>
            <Title as="p" className="font-display font-semibold text-[20px] leading-[1.25] tracking-[-0.02em]">
              {PROFILE.currently}
            </Title>
          </BentoCard>

          {/* G — stack */}
          <BentoCard tilt className="md:col-span-6 lg:col-span-4 flex flex-col justify-between gap-5">
            <Meta className="text-[12px] uppercase tracking-[0.18em]">{ABOUT.stackLabel}</Meta>
            <div className="flex flex-wrap gap-2">
              {ABOUT.stack.map((tech, i) => (
                <span key={tech} className="float-item" style={{ "--float-duration": `${3 + (i % 3)}s`, "--float-delay": `${-(i * 0.7)}s` }}>
                  <Pill>{tech}</Pill>
                </span>
              ))}
            </div>
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  );
}
