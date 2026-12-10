import { useRef } from "react";
import { Briefcase, Mail } from "lucide-react";
import Magnetic from "../ui/Magnetic";
import { Body } from "../ui/Text";
import { ToneContext } from "../ui/Tone";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { gsap, useGSAP } from "../../lib/gsap";
import { handleAnchorClick, scrollTo } from "../../lib/lenis";
import { scramble } from "../../lib/scramble";
import useReducedMotion from "../../hooks/useReducedMotion";
import { EASE_IN } from "../../lib/theme";
import { CONTACT_ITEMS, FOOTER, NAV, PROFILE, RESUME_FILENAME, RESUME_URL, UPWORK_URL } from "../../data/content";

const LINK = "font-sans font-semibold text-[14px] text-creamMuted hover:text-orange transition-colors duration-200";
const ICONS = { Mail, Linkedin: LinkedinIcon, Github: GithubIcon, Briefcase };
// Email, LinkedIn and GitHub get an icon button; the phone number stays in Contact.
const SOCIALS = [...CONTACT_ITEMS.filter((item) => ICONS[item.icon]), { icon: "Briefcase", label: FOOTER.upworkLabel, href: UPWORK_URL }];

export default function Footer() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".footer-wordmark", {
        yPercent: 100,
        duration: 0.8,
        ease: EASE_IN,
        scrollTrigger: { trigger: ".footer-wordmark-wrap", start: "top 95%", once: true },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true }
  );

  return (
    <footer ref={root} data-dark className="bg-ink text-cream overflow-hidden border-t border-cream/10">
      <ToneContext.Provider value="dark">
      <div className="container-x py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <Body className="text-[14px]">
          © {new Date().getFullYear()} {PROFILE.name}
        </Body>
        <nav>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  onMouseEnter={(e) => scramble(e.currentTarget)}
                  data-cursor="link"
                  className={`inline-block ${LINK}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME_URL}
                download={RESUME_FILENAME}
                target="_blank"
                rel="noopener"
                onMouseEnter={(e) => scramble(e.currentTarget)}
                data-cursor="link"
                className={`inline-block ${LINK}`}
              >
                {FOOTER.resumeLabel}
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <ul className="flex items-center gap-2">
            {SOCIALS.map((item) => {
              const Icon = ICONS[item.icon];
              const external = item.href.startsWith("http");
              return (
                <li key={item.label}>
                  <Magnetic
                    as="a"
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    data-cursor="link"
                    className="w-11 h-11 rounded-full border border-cream/35 text-creamMuted flex items-center justify-center transition-colors duration-200 hover:bg-orange hover:border-orange hover:text-white"
                  >
                    <Icon size={18} />
                  </Magnetic>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => scrollTo(0, { offset: 0 })}
            data-cursor="link"
            className="font-sans font-semibold text-[14px] text-creamMuted hover:text-orange transition-colors duration-200"
          >
            {FOOTER.backToTop}
          </button>
        </div>
      </div>

      <div className="footer-wordmark-wrap overflow-hidden pt-[2vw]" aria-hidden="true">
        <p className="footer-wordmark font-display font-extrabold text-tile text-center whitespace-nowrap leading-[0.8] tracking-[-0.04em] select-none text-[21vw]">
          {FOOTER.wordmark}
        </p>
      </div>
      </ToneContext.Provider>
    </footer>
  );
}
