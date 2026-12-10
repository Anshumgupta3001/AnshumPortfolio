import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Button from "../ui/Button";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { handleAnchorClick, startScroll, stopScroll } from "../../lib/lenis";
import { scramble } from "../../lib/scramble";
import { EASE_IN, EASE_SCRUB } from "../../lib/theme";
import useReducedMotion from "../../hooks/useReducedMotion";
import { NAV, PROFILE, RESUME_FILENAME, RESUME_URL } from "../../data/content";

// Shared by every résumé link: opens in a new tab and downloads under a fixed name.
const RESUME_LINK = { href: RESUME_URL, download: RESUME_FILENAME, target: "_blank", rel: "noopener" };

const CLIP_CLOSED = "circle(0% at 100% 0%)";
const CLIP_OPEN = "circle(150% at 100% 0%)";

function Logo({ dark = false, onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      data-cursor="link"
      className={`font-display font-extrabold text-[22px] leading-none tracking-[-0.03em] ${dark ? "text-cream" : "text-ink"}`}
    >
      {PROFILE.initials}
      <span className="text-orange">.</span>
    </a>
  );
}

export default function Navbar() {
  const root = useRef(null);
  const bar = useRef(null);
  const overlay = useRef(null);
  const menu = useRef(null);
  const wasOpen = useRef(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const reduced = useReducedMotion();

  // Which section is in the middle of the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      // Mobile menu: the overlay opens as a circle from the top-right corner
      // (a one-shot tween, never scrubbed).
      menu.current = gsap
        .timeline({ paused: true })
        .fromTo(overlay.current, { clipPath: CLIP_CLOSED }, { clipPath: CLIP_OPEN, duration: 0.6, ease: EASE_SCRUB })
        .from(".menu-link", { yPercent: 110, opacity: 0, stagger: 0.04, duration: 0.4, ease: EASE_IN }, 0.2);

      // Hide the bar on scroll down, show it on scroll up.
      if (reduced) return;
      let hidden = false;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const hide = self.direction === 1 && self.scroll() > 120;
          if (hide === hidden) return;
          hidden = hide;
          gsap.to(bar.current, { yPercent: hide ? -150 : 0, duration: 0.25, ease: EASE_IN, overwrite: true });
        },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    const tl = menu.current;
    if (tl) {
      if (reduced) tl.progress(open ? 1 : 0).pause();
      else if (open) tl.play();
      else tl.reverse();
    }
    // Lock page scroll behind the menu.
    document.body.style.overflow = open ? "hidden" : "";
    if (open) stopScroll();
    else startScroll();
  }, [open, reduced]);

  const go = (e, href) => {
    setOpen(false);
    handleAnchorClick(e, href);
  };

  return (
    <div ref={root}>
      {/* The only element on the site that uses backdrop-filter. */}
      <nav
        ref={bar}
        className="fixed top-5 left-0 right-0 z-[70] mx-auto w-[calc(100%-40px)] max-w-[1080px] h-16 rounded-full border border-line flex items-center justify-between pl-6 pr-2.5"
        style={{ background: "rgba(246,243,238,0.78)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
      >
        <Logo onClick={(e) => go(e, "#top")} />

        <ul className="hidden min-[900px]:flex items-center gap-5 min-[1100px]:gap-6">
          {NAV.links.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  onMouseEnter={(e) => scramble(e.currentTarget.querySelector(".nav-label"))}
                  data-cursor="link"
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-2 font-sans font-semibold text-[14px] transition-colors duration-200 hover:text-orange ${
                    isActive ? "text-ink" : "text-ink2"
                  }`}
                >
                  <span className="nav-label">{link.label}</span>
                  <span
                    className={`absolute left-1/2 -bottom-0.5 w-1 h-1 -ml-0.5 rounded-full bg-orange transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          {/* Résumé: full button on wide screens, icon-only where the bar is tight. */}
          <Button variant="secondary" size="sm" icon="download" {...RESUME_LINK} className="hidden min-[1100px]:inline-flex px-[18px]">
            {NAV.resume.label}
          </Button>
          <a
            {...RESUME_LINK}
            aria-label={NAV.resume.menuLabel}
            data-cursor="link"
            className="hidden min-[900px]:max-[1099px]:flex w-11 h-11 rounded-full border border-ink text-ink items-center justify-center transition-colors duration-200 hover:bg-orangeSoft hover:border-orange"
          >
            <Download size={16} aria-hidden="true" />
          </a>
          <Button variant="primary" size="sm" href={NAV.cta.href} className="hidden min-[900px]:inline-flex">
            {NAV.cta.label}
          </Button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={NAV.openMenu}
            aria-expanded={open}
            className="min-[900px]:hidden w-11 h-11 rounded-full bg-ink text-cream flex items-center justify-center transition-colors duration-200 hover:bg-orange hover:text-white"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        ref={overlay}
        data-dark
        inert={!open}
        className="fixed inset-0 z-[80] bg-ink text-cream min-[900px]:hidden flex flex-col"
        style={{ clipPath: CLIP_CLOSED }}
      >
        <div className="flex items-center justify-between h-16 mt-5 mx-5 pl-6 pr-2.5">
          <Logo dark onClick={(e) => go(e, "#top")} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={NAV.closeMenu}
            className="w-11 h-11 rounded-full bg-cream text-ink flex items-center justify-center transition-colors duration-200 hover:bg-orange hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        <ul className="flex-1 flex flex-col justify-center gap-2 px-8 pb-16">
          {NAV.links.map((link) => (
            <li key={link.href} className="overflow-hidden">
              <a
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="menu-link block font-display font-bold text-[40px] leading-[1.15] tracking-[-0.03em] text-cream transition-colors duration-200 hover:text-orange"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="overflow-hidden mt-6">
            <a
              {...RESUME_LINK}
              className="menu-link inline-flex items-center gap-2.5 font-display font-semibold text-[22px] leading-[1.3] text-cream transition-colors duration-200 hover:text-orange"
            >
              {NAV.resume.menuLabel}
              <Download size={18} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
