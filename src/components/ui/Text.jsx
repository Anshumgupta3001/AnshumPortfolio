import { useTone } from "./Tone";

// Text that picks its colour from the surrounding tone (see Tone.jsx).
// Pass size and font classes through `className`; never a text colour.
const COLORS = {
  // headings
  title: { light: "text-ink", accent: "text-ink", dark: "text-cream" },
  // descriptions and body copy
  body: { light: "text-muted", accent: "text-ink", dark: "text-creamMuted" },
  // font-mono dates, counts and locations
  meta: { light: "text-faint", accent: "text-ink2", dark: "text-creamFaint" },
  // orange section / category labels
  label: { light: "text-orangeText", accent: "text-ink", dark: "text-orangeLight" },
  // bullet markers and list icons
  marker: { light: "text-orange", accent: "text-ink", dark: "text-orangeLight" },
};

// True when the caller has set its own font size (e.g. "text-[14px]").
const hasSize = (className) => /(^|[\s:])text-\[\d/.test(className);

// `accent` is for big stat numbers: orange on dark tiles, ink elsewhere.
export function Title({ as: Tag = "h3", accent = false, className = "", ...rest }) {
  const tone = useTone();
  const color = accent && tone === "dark" ? "text-orangeLight" : COLORS.title[tone];
  return <Tag className={`${color} ${className}`} {...rest} />;
}

// 16px unless a larger size is passed.
export function Body({ as: Tag = "p", className = "", ...rest }) {
  const size = hasSize(className) ? "" : "text-[16px]";
  return <Tag className={`${COLORS.body[useTone()]} font-sans font-medium leading-[1.65] ${size} ${className}`} {...rest} />;
}

// 13px unless a size (12px or more) is passed.
export function Meta({ as: Tag = "p", className = "", ...rest }) {
  const size = hasSize(className) ? "" : "text-[13px]";
  return <Tag className={`${COLORS.meta[useTone()]} font-mono font-medium ${size} ${className}`} {...rest} />;
}

// 12px uppercase unless a size is passed.
export function Label({ as: Tag = "p", className = "", ...rest }) {
  const size = hasSize(className) ? "" : "text-[12px]";
  return (
    <Tag className={`${COLORS.label[useTone()]} font-mono font-semibold uppercase tracking-[0.18em] ${size} ${className}`} {...rest} />
  );
}

// Bullet marker / list icon wrapper: orange on light, a lighter orange on dark.
export function Marker({ as: Tag = "span", className = "", ...rest }) {
  return <Tag className={`${COLORS.marker[useTone()]} shrink-0 ${className}`} aria-hidden="true" {...rest} />;
}
