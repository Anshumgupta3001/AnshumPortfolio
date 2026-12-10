import { ArrowUpRight } from "lucide-react";
import { lazy, useEffect, useLayoutEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import CanvasFrame from "../three/CanvasFrame";
import { gsap, SplitText, useGSAP } from "../../lib/gsap";
import { rafThrottle } from "../../lib/raf";
import { EASE_IN, EASE_SCRUB } from "../../lib/theme";
import useIsTouch from "../../hooks/useIsTouch";
import useReducedMotion from "../../hooks/useReducedMotion";
import { HERO, PROFILE, ROLES, UPWORK_URL } from "../../data/content";

const HeroScene = lazy(() => import("../three/HeroScene"));

const ROLE_INTERVAL_MS = 2200;
const ROLE_SWAP_SECONDS = 0.4; // out + in
const LETTER_PULL = 6; // px a letter moves toward the cursor
const LETTER_RANGE = 520; // px from the cursor at which the pull fades out
const startsWithVowelSound = (text) => /^[aeiou]/i.test(text);

// `ready` turns true when the preloader starts clearing; the intro plays then.
export default function Hero({ ready }) {
  const root = useRef(null);
  const role = useRef(null);
  const intro = useRef(null);
  const letters = useRef([]);
  const shownRole = useRef(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const reduced = useReducedMotion();
  const touch = useIsTouch();

  useGSAP(
    () => {
      if (reduced) return;

      // The name stays split into characters: the first line reacts to the cursor.
      const split = SplitText.create(".hero-name-line", { type: "chars" });
      letters.current = split.chars.filter((ch) => ch.closest(".hero-first"));

      // Intro, ≤ 1.4s in total.
      intro.current = gsap
        .timeline({ paused: true })
        .from(split.chars, { yPercent: 120, rotate: 8, stagger: 0.02, duration: 0.8, ease: EASE_IN }, 0)
        .from(".hero-fade", { y: 20, opacity: 0, stagger: 0.06, duration: 0.5, ease: EASE_IN }, 0.3);

      // Scroll parallax: the text drifts up and fades as the hero leaves.
      gsap.to(".hero-parallax", {
        y: -80,
        opacity: 0.85,
        ease: EASE_SCRUB,
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      return () => {
        intro.current = null;
        letters.current = [];
      };
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready, reduced]);

  // Each letter of the first name leans toward the cursor and springs back.
  useEffect(() => {
    const el = root.current;
    if (!el || reduced || touch) return;
    let setters = null;

    const onMove = rafThrottle((e) => {
      const chars = letters.current;
      if (!chars.length) return;
      if (!setters) {
        setters = chars.map((ch) => ({
          x: gsap.quickTo(ch, "x", { duration: 0.3, ease: "power3" }),
          y: gsap.quickTo(ch, "y", { duration: 0.3, ease: "power3" }),
        }));
      }
      chars.forEach((ch, i) => {
        const r = ch.getBoundingClientRect();
        // Resting centre = current centre minus the offset already applied.
        const cx = r.left + r.width / 2 - gsap.getProperty(ch, "x");
        const cy = r.top + r.height / 2 - gsap.getProperty(ch, "y");
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = LETTER_PULL * Math.max(0, 1 - dist / LETTER_RANGE);
        setters[i].x((dx / dist) * pull);
        setters[i].y((dy / dist) * pull);
      });
    });
    const onLeave = () => {
      onMove.cancel();
      if (!setters) return;
      setters = null;
      gsap.to(letters.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)", overwrite: "auto" });
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    return () => {
      onMove.cancel();
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, touch]);

  // Rotating role: the current word leaves upward, then the next one rises in.
  useEffect(() => {
    if (reduced || !ready) return;
    const el = role.current;
    const id = setInterval(() => {
      gsap.to(el, {
        yPercent: -100,
        duration: ROLE_SWAP_SECONDS / 2,
        ease: "power2.in",
        onComplete: () => setRoleIndex((i) => (i + 1) % ROLES.length),
      });
    }, ROLE_INTERVAL_MS);
    return () => {
      clearInterval(id);
      gsap.killTweensOf(el);
      gsap.set(el, { yPercent: 0 });
    };
  }, [reduced, ready]);

  useLayoutEffect(() => {
    if (shownRole.current === roleIndex) return;
    shownRole.current = roleIndex;
    gsap.fromTo(role.current, { yPercent: 100 }, { yPercent: 0, duration: ROLE_SWAP_SECONDS / 2, ease: EASE_IN });
  }, [roleIndex]);

  const currentRole = ROLES[roleIndex];

  return (
    <section id="top" ref={root} className="relative min-h-screen pt-[140px] flex flex-col overflow-hidden">
      <CanvasFrame
        scene={HeroScene}
        trigger="#top"
        className="absolute inset-y-0 right-0 w-full lg:w-[55%] opacity-25 md:opacity-40 lg:opacity-100"
      />
      {/* Soft cream gradient between the 3D scene and the text column (tablet and up). */}
      <div
        className="hidden md:block absolute inset-y-0 left-0 w-full lg:w-[72%] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(246,243,238,0.95) 0%, rgba(246,243,238,0.85) 55%, rgba(246,243,238,0) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-x relative z-10 flex-1 flex flex-col justify-center">
        <div className="hero-parallax max-w-[760px] max-md:bg-[rgba(246,243,238,0.88)] max-md:rounded-[20px] max-md:p-5">
          <a
            href={UPWORK_URL}
            target="_blank"
            rel="noopener"
            data-cursor="link"
            className="hero-fade inline-flex items-center gap-2.5 bg-card border border-line rounded-full pl-3.5 pr-3 py-2 font-mono text-[12px] text-ink leading-none transition-colors duration-200 hover:border-orange"
          >
            <span className="pulse-dot" />
            {HERO.chip}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <h1 className="hero-name mt-7" aria-label={PROFILE.name}>
            <span className="block overflow-hidden py-[0.05em] -my-[0.05em]" aria-hidden="true">
              <span className="hero-name-line hero-first block">{PROFILE.firstName}</span>
            </span>
            <span className="block overflow-hidden py-[0.05em] -my-[0.05em]" aria-hidden="true">
              <span className="hero-name-line hero-outline text-outline inline-block">{PROFILE.lastName}</span>
            </span>
          </h1>

          <p
            className="hero-fade mt-7 flex flex-wrap items-baseline gap-x-[0.35em] font-display font-semibold leading-[1.3]"
            style={{ fontSize: "clamp(20px, 5.4vw, 28px)" }}
          >
            <span>{startsWithVowelSound(currentRole) ? HERO.rolePrefix.an : HERO.rolePrefix.a}</span>
            <span className="inline-block overflow-hidden align-bottom">
              <span ref={role} className="inline-block text-orangeText">
                {currentRole}
              </span>
            </span>
          </p>

          <p className="hero-fade mt-5 font-sans font-medium text-ink2 text-[17px] md:text-[19px] leading-[1.65] max-w-[560px]">
            {HERO.explanation}
          </p>

          <div className="hero-fade mt-9 flex flex-col sm:flex-row gap-3">
            <Button variant="primary" href={HERO.primary.href} icon="arrow">
              {HERO.primary.label}
            </Button>
            <Button
              variant="secondary"
              href={HERO.secondary.href}
              download={HERO.secondary.download}
              icon="download"
              target="_blank"
              rel="noopener"
            >
              {HERO.secondary.label}
            </Button>
          </div>
        </div>
      </div>

      <div className="container-x relative z-10 grid grid-cols-3 items-end gap-2 pt-12 pb-8 font-mono text-[12px] text-faint">
        <p className="hero-fade">{HERO.basedIn}</p>
        <div className="hero-fade flex justify-center">
          <span className="scroll-line" aria-hidden="true" />
        </div>
        <p className="hero-fade text-right">{HERO.scroll}</p>
      </div>
    </section>
  );
}
