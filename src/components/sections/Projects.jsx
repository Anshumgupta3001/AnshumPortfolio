import { useRef } from "react";
import { Check } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Pill from "../ui/Pill";
import MarqueeRow from "../ui/MarqueeRow";
import ProjectVisual from "../ui/ProjectVisual";
import { ToneContext } from "../ui/Tone";
import { Body, Label, Marker, Meta, Title } from "../ui/Text";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import useMediaQuery from "../../hooks/useMediaQuery";
import useReducedMotion from "../../hooks/useReducedMotion";
import { DESKTOP_QUERY, EASE_SCRUB } from "../../lib/theme";
import { CONTACT, WORK } from "../../data/content";

const pad = (n) => String(n).padStart(2, "0");
const LINK = "font-sans font-semibold text-[15px] text-cream underline underline-offset-4 decoration-cream/30 hover:decoration-orange hover:text-orange transition-colors duration-200";

function Block({ label, children }) {
  return (
    <div>
      <Meta className="text-[12px] uppercase tracking-[0.18em]">{label}</Meta>
      <Body as="div" className="mt-1.5">
        {children}
      </Body>
    </div>
  );
}

function ProjectCard({ project, horizontal }) {
  const { labels } = WORK;
  const visual = <ProjectVisual project={project} />;
  const visualClass = `work-visual block ${horizontal ? "w-[55%] h-full shrink-0" : "w-full aspect-[4/3]"}`;

  return (
    <article
      className={`work-card bg-tile rounded-[24px] lg:rounded-[32px] overflow-hidden flex ${
        horizontal ? "flex-row shrink-0 w-[72vw] h-[78vh] min-h-[540px]" : "reveal-card flex-col w-full"
      }`}
    >
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="view"
          aria-label={`${project.name} — ${labels.live}`}
          className={visualClass}
        >
          {visual}
        </a>
      ) : (
        <div data-cursor="view" className={visualClass}>
          {visual}
        </div>
      )}

      <div
        className={`work-text flex flex-col gap-4 xl:gap-5 min-w-0 ${
          horizontal ? "w-[45%] justify-center overflow-hidden" : "w-full p-6 md:p-9"
        }`}
        style={horizontal ? { padding: "clamp(24px, 3vw, 48px)" } : undefined}
      >
        <Label>{project.category}</Label>
        <Title
          className="font-display font-bold leading-[1.02] tracking-[-0.03em]"
          style={{ fontSize: horizontal ? "clamp(26px, 2.8vw, 44px)" : "clamp(28px, 7vw, 40px)" }}
        >
          {project.name}
        </Title>
        <Block label={labels.problem}>{project.problem}</Block>
        <Block label={labels.solution}>{project.solution}</Block>
        <Block label={labels.impact}>
          <ul className="flex flex-col gap-1">
            {project.impact.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Marker className="mt-[5px]">
                  <Check size={16} />
                </Marker>
                {item}
              </li>
            ))}
          </ul>
        </Block>
        <ul className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li key={t}>
              <Pill size="sm">{t}</Pill>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" data-cursor="link" className={LINK}>
              {labels.live}
            </a>
          )}
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" data-cursor="link" className={LINK}>
            {labels.code}
          </a>
        </div>
      </div>
    </article>
  );
}

// Desktop column spans for the "More projects" grid (literal class names so
// Tailwind can see them).
const MORE_SPANS = { 4: "lg:col-span-4", 6: "lg:col-span-6", 12: "lg:col-span-12" };

// Smaller projects, shown as a dark bento grid after the horizontal scroll.
function MoreProjects() {
  const { more } = WORK;
  return (
    <div className="container-x mt-20 lg:mt-28">
      <Title className="h2">{more.heading}</Title>
      <Body className="explain">{more.explanation}</Body>
      <ul className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {more.items.map((item) => (
          <li
            key={item.name}
            // The hover lift uses the CSS `translate` property so it composes
            // with the GSAP reveal, which animates `transform`.
            className={`reveal-card ${MORE_SPANS[item.span] || MORE_SPANS[4]} flex flex-col gap-3 bg-tile rounded-[24px] p-7 border border-cream/[0.08] transition-[translate,border-color] duration-200 hover:border-orange/50 hover:[translate:0_-4px]`}
          >
            <Label>{item.category}</Label>
            <Title as="h4" className="font-display font-semibold text-[22px] leading-[1.15] tracking-[-0.02em]">
              {item.name}
            </Title>
            <Body>{item.desc}</Body>
            <ul className="mt-auto pt-3 flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <li key={t}>
                  <Pill size="sm">{t}</Pill>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Client names in a CSS marquee that pauses on hover.
function ClientStrip() {
  const { clients } = WORK;
  // The list is repeated so one copy is always wider than a large screen.
  const names = [...clients.names, ...clients.names];
  return (
    <div className="mt-20 lg:mt-28">
      <div className="container-x">
        <Label>{clients.label}</Label>
        <Title as="p" className="mt-3 font-sans text-[18px]">
          {clients.line}
        </Title>
        <p className="sr-only">{clients.names.join(", ")}</p>
      </div>
      <MarqueeRow duration={25} className="marquee-pause mt-8" aria-hidden="true">
        {names.map((name, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-display font-bold text-[28px] md:text-[40px] leading-none tracking-[-0.02em]">
            <span className="px-5 md:px-7 py-2 text-creamMuted transition-colors duration-150 hover:text-orange cursor-default">{name}</span>
            <span className="text-orange text-[0.6em]">{clients.separator}</span>
          </span>
        ))}
      </MarqueeRow>
    </div>
  );
}

export default function Projects() {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);
  const counter = useRef(null);
  const bar = useRef(null);
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const reduced = useReducedMotion();
  // Horizontal scroll on desktop only; a plain vertical stack otherwise.
  const horizontal = desktop && !reduced;
  const { projects, alsoBuilt } = WORK;

  useGSAP(
    () => {
      if (!horizontal) return;

      // The tall wrapper provides the scroll distance; its sticky child stays
      // on screen while the track slides sideways. (CSS sticky instead of a
      // ScrollTrigger pin, so no pin-spacer shifts the sections below.)
      const pinEl = pin.current;
      const trackEl = track.current;
      const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);
      const setHeight = () => {
        pinEl.style.height = `${window.innerHeight + distance()}px`;
      };
      setHeight();
      ScrollTrigger.addEventListener("refreshInit", setHeight);

      let shownIndex = 0;
      const progressTo = gsap.quickSetter(bar.current, "scaleX");
      const slide = gsap.to(trackEl, {
        x: () => -distance(),
        ease: "none", // required: other tweens use this one as their containerAnimation
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          // will-change only while the track is actually moving
          onToggle: (self) => {
            trackEl.style.willChange = self.isActive ? "transform" : "";
          },
          onUpdate(self) {
            progressTo(self.progress);
            const index = Math.round(self.progress * (projects.length - 1));
            if (index !== shownIndex) {
              shownIndex = index;
              counter.current.textContent = pad(index + 1);
            }
          },
        },
      });

      gsap.utils.toArray(".work-card", trackEl).forEach((card) => {
        const range = { trigger: card, containerAnimation: slide, scrub: true };
        // The visual drifts sideways as its card crosses the screen…
        gsap.fromTo(
          card.querySelector(".pv-inner"),
          { xPercent: -8 },
          { xPercent: 8, ease: "none", scrollTrigger: { ...range, start: "left right", end: "right left" } }
        );
        // …and grows to full size while the text fades in as the card reaches the centre.
        gsap.fromTo(
          card.querySelector(".work-visual"),
          { scale: 0.9 },
          { scale: 1, ease: EASE_SCRUB, scrollTrigger: { ...range, start: "left right", end: "center center" } }
        );
        gsap.fromTo(
          card.querySelector(".work-text"),
          { opacity: 0 },
          { opacity: 1, ease: EASE_SCRUB, scrollTrigger: { ...range, start: "left 85%", end: "center center" } }
        );
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", setHeight);
        pinEl.style.height = "";
        trackEl.style.willChange = "";
      };
    },
    { scope: root, dependencies: [horizontal], revertOnUpdate: true }
  );

  return (
    // A solid dark section: everything inside reads the "dark" tone.
    <section id="work" ref={root} data-dark className="relative bg-ink text-cream pt-[100px] lg:pt-[160px] pb-[80px] lg:pb-[100px]">
      <ToneContext.Provider value="dark">
      <div className="container-x">
        <SectionHeader number={WORK.number} label={WORK.label} heading={WORK.heading} explanation={WORK.explanation} />
      </div>

      {horizontal ? (
        <div ref={pin} className="relative">
          <div className="sticky top-0 h-screen overflow-hidden flex items-center">
            <div ref={track} className="flex gap-8 px-10 w-max">
              {projects.map((p) => (
                <ProjectCard key={p.number} project={p} horizontal />
              ))}
            </div>

            <div className="absolute left-10 right-10 bottom-6 flex items-center gap-6">
              <div className="flex-1 h-px bg-cream/15">
                <div ref={bar} className="h-full bg-orange origin-left" style={{ transform: "scaleX(0)" }} />
              </div>
              <Meta>
                <Title as="span" ref={counter}>
                  {pad(1)}
                </Title>{" "}
                / {pad(projects.length)}
              </Meta>
            </div>
          </div>
        </div>
      ) : (
        <div className="container-x flex flex-col gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.number} project={p} horizontal={false} />
          ))}
        </div>
      )}

      <MoreProjects />
      <ClientStrip />

      {/* Also built: a slim pill marquee of the Shopify apps */}
      <div className="mt-10 border-y border-cream/10 py-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <Meta className="shrink-0 pl-5 md:pl-10 text-[12px] uppercase tracking-[0.18em]">{alsoBuilt.lead}</Meta>
        <MarqueeRow duration={30} className="flex-1 min-w-0">
          <ul className="flex items-center gap-3 pr-3" aria-label={alsoBuilt.lead}>
            {alsoBuilt.apps.map((app) => (
              <li key={app}>
                <Pill>{app}</Pill>
              </li>
            ))}
          </ul>
        </MarqueeRow>
      </div>
      </ToneContext.Provider>
    </section>
  );
}
