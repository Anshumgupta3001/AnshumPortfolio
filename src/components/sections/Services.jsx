import { lazy } from "react";
import { Brain, Cloud, Layers, ShoppingBag, TrendingUp } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import BentoCard, { BentoGrid } from "../ui/BentoCard";
import Pill from "../ui/Pill";
import { Body, Meta, Title } from "../ui/Text";
import CanvasFrame from "../three/CanvasFrame";
import { SERVICES } from "../../data/content";

const AIScene = lazy(() => import("../three/AIScene"));
const ICONS = { Brain, Layers, Cloud, ShoppingBag, TrendingUp };

function IconCircle({ name }) {
  const Icon = ICONS[name] || Layers;
  return (
    <span className="icon-pop shrink-0 w-[52px] h-[52px] rounded-full bg-orange text-ink flex items-center justify-center">
      <Icon size={24} aria-hidden="true" />
    </span>
  );
}

function Top({ item }) {
  return (
    <div className="flex items-center justify-between">
      <IconCircle name={item.icon} />
      <Meta as="span">{item.number}</Meta>
    </div>
  );
}

// Bullets are pills, so they take the tone of the tile they are in.
function Bullets({ item }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {item.bullets.map((b) => (
        <li key={b}>
          <Pill>{b}</Pill>
        </li>
      ))}
    </ul>
  );
}

export default function Services() {
  const [ai, mern, cloud, ...wide] = SERVICES.items;

  return (
    <section id="services" className="section section--alt">
      <div className="container-x">
        <SectionHeader number={SERVICES.number} label={SERVICES.label} heading={SERVICES.heading} explanation={SERVICES.explanation} />

        <BentoGrid>
          {/* 01 — AI & LLM, with the neural-network canvas on the right half */}
          <BentoCard variant="dark" className="md:col-span-6 lg:col-span-7 lg:row-span-2">
            <div className="relative z-10 md:w-1/2 h-full flex flex-col gap-5">
              <Top item={ai} />
              <Title className="card-title md:text-[28px] mt-auto pt-6">{ai.title}</Title>
              <Body>{ai.desc}</Body>
              <Bullets item={ai} />
            </div>
            <CanvasFrame
              scene={AIScene}
              className="relative h-56 mt-6 -mx-7 -mb-7 md:m-0 md:absolute md:inset-y-0 md:right-0 md:w-1/2 md:h-auto"
            />
          </BentoCard>

          {[mern, cloud].map((item) => (
            <BentoCard key={item.title} className="md:col-span-3 lg:col-span-5 flex flex-col gap-4">
              <Top item={item} />
              <Title className="card-title">{item.title}</Title>
              <Body>{item.desc}</Body>
              <Bullets item={item} />
            </BentoCard>
          ))}

          {/* 04, 05 — full-width tiles, each on its own row */}
          {wide.map((item) => (
            <BentoCard key={item.title} className="md:col-span-6 lg:col-span-12 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
              <div className="flex items-center gap-4 lg:w-[30%] shrink-0">
                <IconCircle name={item.icon} />
                <div>
                  <Meta as="span">{item.number}</Meta>
                  <Title className="card-title">{item.title}</Title>
                </div>
              </div>
              <Body className="lg:flex-1">{item.desc}</Body>
              <div className="lg:w-[34%] shrink-0">
                <Bullets item={item} />
              </div>
            </BentoCard>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
