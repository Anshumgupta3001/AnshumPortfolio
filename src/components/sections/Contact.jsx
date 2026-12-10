import { lazy, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";
import { ToneContext } from "../ui/Tone";
import { Body, Label, Meta, Title } from "../ui/Text";
import CanvasFrame from "../three/CanvasFrame";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { gsap, SplitText, useGSAP } from "../../lib/gsap";
import useReducedMotion from "../../hooks/useReducedMotion";
import { EASE_IN } from "../../lib/theme";
import { CONTACT, CONTACT_ITEMS, CONTACT_SECTION, RESUME_FILENAME, RESUME_URL, UPWORK_URL } from "../../data/content";

const ContactScene = lazy(() => import("../three/ContactScene"));
const ICONS = { Mail, Phone, Linkedin: LinkedinIcon, Github: GithubIcon };
const TOAST_MS = 1600;

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / non-secure contexts
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

export default function Contact() {
  const root = useRef(null);
  const timer = useRef(0);
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => () => clearTimeout(timer.current), []);

  useGSAP(
    () => {
      if (reduced) return;
      const heading = root.current.querySelector(".contact-heading");
      const split = SplitText.create(".contact-line", { type: "words,chars" });
      const scrollTrigger = { trigger: heading, start: "top 88%", once: true };
      gsap.from(split.chars, {
        yPercent: 115,
        stagger: 0.02,
        duration: 0.8,
        ease: EASE_IN,
        scrollTrigger,
        onComplete: () => split.revert(),
      });
      gsap.from(".contact-fade", {
        y: 20,
        opacity: 0,
        stagger: 0.05,
        duration: 0.5,
        delay: 0.1,
        ease: EASE_IN,
        scrollTrigger: { ...scrollTrigger },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  const onCopy = async () => {
    if (!(await copyText(CONTACT.email))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), TOAST_MS);
  };

  return (
    <section id="contact" ref={root} data-dark className="relative min-h-screen bg-ink text-cream overflow-hidden flex items-center py-[100px] lg:py-[160px]">
      <CanvasFrame scene={ContactScene} className="absolute inset-0 opacity-[0.35]" />
      <ToneContext.Provider value="dark">

      {/* The radial ink overlay keeps the text readable over the 3D scene. */}
      <div
        className="container-x relative z-10 flex flex-col items-center text-center"
        style={{ backgroundImage: "radial-gradient(ellipse at center, rgba(20,17,15,0.85) 0%, rgba(20,17,15,0) 70%)" }}
      >
        <Label>
          ({CONTACT_SECTION.number}) — {CONTACT_SECTION.label}
        </Label>

        <Title
          as="h2"
          className="contact-heading mt-8 font-display font-extrabold leading-[0.95] tracking-[-0.04em]"
          style={{ fontSize: "clamp(40px, 10vw, 150px)" }}
          aria-label={CONTACT_SECTION.headingLines.join(" ")}
        >
          {CONTACT_SECTION.headingLines.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.18em] -mb-[0.18em]" aria-hidden="true">
              <span className="contact-line block">{line}</span>
            </span>
          ))}
        </Title>

        <Body className="contact-fade explain !mt-8 mx-auto">{CONTACT_SECTION.explanation}</Body>

        <div className="contact-fade mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button variant="accent" size="xl" icon="copy" onClick={onCopy} aria-label={`${CONTACT_SECTION.copyHint}: ${CONTACT.email}`}>
            {CONTACT.email}
          </Button>
          <Button variant="secondary" href={RESUME_URL} download={RESUME_FILENAME} icon="download" target="_blank" rel="noopener">
            {CONTACT_SECTION.resumeLabel}
          </Button>
          <Button variant="accent" href={UPWORK_URL} icon="arrow" rel="noopener">
            {CONTACT_SECTION.upworkLabel}
          </Button>
        </div>

        <ul className="contact-fade mt-14 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {CONTACT_ITEMS.map((item) => {
            const Icon = ICONS[item.icon] || Mail;
            const external = item.href.startsWith("http");
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  data-cursor="link"
                  className="group flex items-center gap-4 h-full bg-tile rounded-[24px] border border-cream/10 p-5 transition-colors duration-200 hover:border-orange hover:bg-tileHover"
                >
                  <Magnetic className="w-11 h-11 rounded-full bg-cream/10 text-cream flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-orange group-hover:text-white">
                    <Icon size={20} />
                  </Magnetic>
                  <span className="min-w-0 flex-1">
                    <Meta as="span" className="block text-[12px] uppercase tracking-[0.18em]">
                      {item.label}
                    </Meta>
                    <Title as="span" className="block font-sans font-semibold text-[15px] truncate">
                      {item.value}
                    </Title>
                  </span>
                  <Meta as="span" className="shrink-0" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </Meta>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      </ToneContext.Provider>

      {/* Copied toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed left-1/2 bottom-8 z-[95] -translate-x-1/2 bg-cream text-ink font-sans font-semibold text-[14px] rounded-full px-5 py-3 shadow-lg pointer-events-none transition-[opacity,transform] duration-200 ${
          copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        {copied ? CONTACT_SECTION.copied : ""}
      </div>
    </section>
  );
}
