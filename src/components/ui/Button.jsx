import { useRef } from "react";
import { ArrowRight, Copy, Download } from "lucide-react";
import useMagnetic from "../../hooks/useMagnetic";
import { handleAnchorClick } from "../../lib/lenis";
import { scramble } from "../../lib/scramble";
import { useTone } from "./Tone";

const ICONS = { arrow: ArrowRight, download: Download, copy: Copy };
const SIZES = { md: "", sm: "btn--sm", xl: "btn--xl" };
// Literal class names (Tailwind only keeps classes it can find in the source).
const VARIANTS = { primary: "btn--primary", secondary: "btn--secondary", accent: "btn--accent" };
const ICON_CLASS = { arrow: "btn__icon--arrow", download: "btn__icon--download", copy: "btn__icon--copy" };

// variant: "primary" | "secondary" | "accent"
// In-page links (href="#id") scroll with Lenis. Primary buttons are magnetic.
// A plain-text label scrambles briefly on hover. On dark surfaces the secondary
// button switches to a cream outline so it stays visible.
export default function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  icon = null,
  magnetic = variant === "primary",
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  const label = useRef(null);
  useMagnetic(ref, { strength: 10, duration: 0.4, enabled: magnetic });

  const Icon = icon ? ICONS[icon] : null;
  const tone = useTone();
  const look = variant === "secondary" && tone === "dark" ? "btn--secondary btn--on-dark" : VARIANTS[variant] || VARIANTS.primary;
  const classes = `btn ${look} ${SIZES[size] || ""} ${className}`;
  const onEnter = () => {
    if (typeof children === "string") scramble(label.current);
  };
  const content = (
    <>
      <span ref={label}>{children}</span>
      {Icon && <Icon size={size === "sm" ? 16 : 18} className={`btn__icon ${ICON_CLASS[icon]}`} aria-hidden="true" />}
    </>
  );

  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        data-cursor="link"
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onMouseEnter={onEnter}
        onClick={(e) => {
          handleAnchorClick(e, href);
          onClick?.(e);
        }}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={classes} data-cursor="link" onMouseEnter={onEnter} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
