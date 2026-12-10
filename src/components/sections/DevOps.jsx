import { useRef } from "react";
import { Check } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard, { BentoGrid } from "../ui/BentoCard";
import Pill from "../ui/Pill";
import Odometer from "../ui/Odometer";
import { Body, Marker, Meta, Title } from "../ui/Text";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { DEVOPS } from "../../data/content";

const LOOP_SECONDS = 3;
const BIG_NUMBER = "font-display font-extrabold text-[64px] md:text-[72px] leading-[0.9] tracking-[-0.04em]";

function CheckList({ items }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Marker className="mt-[5px]">
            <Check size={16} />
          </Marker>
          <Body as="span">{item}</Body>
        </li>
      ))}
    </ul>
  );
}

export default function DevOps() {
  const root = useRef(null);
  const reduced = useReducedMotion();
  const { pipeline, hosting, delivery, security, deployed, primaryCloud } = DEVOPS;
  const steps = pipeline.steps;

  useGSAP(
    () => {
      if (reduced) return;
      const nodes = gsap.utils.toArray(".pipeline-node");
      let lit = -1;
      const light = (index) => {
        if (index === lit) return;
        lit = index;
        nodes.forEach((node, i) => node.classList.toggle("is-lit", i === index));
      };

      // The runner is as wide as the line, so xPercent 0 → 100 carries the dot
      // from the first node to the last (transform only).
      const loop = gsap.fromTo(
        ".pipeline-runner",
        { xPercent: 0 },
        {
          xPercent: 100,
          duration: LOOP_SECONDS,
          ease: "none",
          repeat: -1,
          paused: true,
          onUpdate() {
            light(Math.round(this.progress() * (nodes.length - 1)));
          },
        }
      );

      // Only run while the pipeline is on screen.
      ScrollTrigger.create({
        trigger: ".pipeline",
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      });

      return () => light(-1);
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  return (
    <section id="devops" ref={root} className="section section--alt">
      <div className="container-x">
        <SectionHeader number={DEVOPS.number} label={DEVOPS.label} heading={DEVOPS.heading} explanation={DEVOPS.explanation} />

        <BentoGrid>
          {/* A — animated deployment pipeline */}
          <BentoCard variant="dark" className="md:col-span-6 lg:col-span-7 lg:row-span-2 flex flex-col justify-between gap-10">
            <div className="pipeline relative pt-2">
              {/* Line through the node centres, from the first node to the last */}
              <div className="absolute top-[30px] h-px bg-cream/20" style={{ left: "10%", right: "10%" }} aria-hidden="true">
                <div className="pipeline-runner absolute inset-0">
                  <span className="absolute left-0 top-1/2 w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full bg-orange shadow-[0_0_12px_2px_rgba(255,90,31,0.6)]" />
                </div>
              </div>
              <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
                {steps.map((step, i) => (
                  <li key={step.label} className="flex flex-col items-center text-center gap-3 px-1">
                    <span className="pipeline-node w-11 h-11 rounded-full border border-cream/30 bg-ink text-cream font-mono text-[12px] flex items-center justify-center">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Title as="span" className="font-sans font-semibold text-[12px] md:text-[14px] leading-[1.25]">
                      {step.label}
                      {step.note && (
                        <Meta as="span" className="block text-[12px] mt-1">
                          ({step.note})
                        </Meta>
                      )}
                    </Title>
                  </li>
                ))}
              </ol>
            </div>
            <Title as="p" className="font-display font-semibold text-[20px] md:text-[24px] leading-[1.25] tracking-[-0.02em] max-w-[520px]">
              {pipeline.caption}
            </Title>
          </BentoCard>

          {/* B — hosting */}
          <BentoCard variant="accent" className="md:col-span-3 lg:col-span-5 flex flex-col gap-4">
            <Title className="card-title">{hosting.title}</Title>
            <ul className="flex flex-wrap gap-2">
              {hosting.items.map((item) => (
                <li key={item}>
                  <Pill>{item}</Pill>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* C — delivery */}
          <BentoCard className="md:col-span-3 lg:col-span-5 flex flex-col gap-4">
            <Title className="card-title">{delivery.title}</Title>
            <CheckList items={delivery.items} />
          </BentoCard>

          {/* D — floating tech cloud (CSS keyframes only) */}
          <BentoCard className="md:col-span-6 lg:col-span-12 flex items-center">
            <ul className="w-full flex flex-wrap justify-center gap-x-4 gap-y-5 py-3">
              {DEVOPS.cloud.map((tech, i) => (
                <li
                  key={tech}
                  className="float-item"
                  style={{ "--float-duration": `${3 + ((i * 7) % 5) * 0.5}s`, "--float-delay": `${-((i * 13) % 10) * 0.4}s` }}
                >
                  <Pill className="!font-display !text-[16px] md:!text-[18px] !px-5 !py-2.5">{tech}</Pill>
                </li>
              ))}
            </ul>
          </BentoCard>

          {/* E — apps deployed */}
          <BentoCard variant="tint" className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <Title as="p">
              <Odometer value={deployed.value} suffix={deployed.suffix} className={`block ${BIG_NUMBER}`} />
            </Title>
            <Body className="!font-semibold">{deployed.label}</Body>
          </BentoCard>

          {/* F — primary cloud */}
          <BentoCard variant="dark" className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <Title as="p" accent className={BIG_NUMBER}>
              {primaryCloud.value}
            </Title>
            <Body className="!font-semibold">{primaryCloud.label}</Body>
          </BentoCard>

          {/* G — security */}
          <BentoCard className="md:col-span-6 lg:col-span-4 flex flex-col gap-4">
            <Title className="card-title">{security.title}</Title>
            <CheckList items={security.items} />
          </BentoCard>
        </BentoGrid>
      </div>
    </section>
  );
}
