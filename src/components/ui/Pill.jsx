import { useTone } from "./Tone";

// Pills style themselves from the tone of the surface they sit on.
const TONES = {
  light: "bg-card text-ink border border-lineHover hover:bg-orange hover:text-white hover:border-orange",
  dark: "bg-cream/[0.08] text-cream border border-cream/[0.28] hover:bg-orange hover:text-white hover:border-orange",
  accent: "bg-ink/10 text-ink border border-ink/25 hover:bg-ink hover:text-cream hover:border-ink",
};
// Orange tag pill (Experience): the same on every tone.
const TAG = "bg-orangeSoft text-pillText font-mono text-[12px] px-3 py-[6px]";

const SIZES = {
  md: "font-sans text-[14px] px-[14px] py-[7px]",
  sm: "font-sans text-[12px] px-[11px] py-[6px]", // dense lists (project cards)
};

// variant: "default" (follows the tone) | "tag".  size: "md" | "sm".
export default function Pill({ variant = "default", size = "md", className = "", children }) {
  const tone = useTone();
  const look = variant === "tag" ? TAG : `${TONES[tone] || TONES.light} ${SIZES[size] || SIZES.md} transition-colors duration-150`;
  return (
    <span className={`inline-flex items-center rounded-full font-semibold leading-none whitespace-nowrap cursor-default ${look} ${className}`}>
      {children}
    </span>
  );
}
