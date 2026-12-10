// Design tokens. tailwind.config.js imports COLORS, so Tailwind classes and the
// 3D scenes (which need raw hex values) share one source.
export const COLORS = {
  cream: "#F6F3EE", // page background
  cream2: "#EFEAE2", // alternate section background
  card: "#FFFFFF",
  line: "#E6E0D6", // borders
  lineHover: "#D9D0C3", // card hover border, scrollbar thumb
  ink: "#14110F", // text, dark tiles
  ink2: "#2A2521", // dark tile hover
  tile: "#1E1A17", // cards on dark sections
  tileHover: "#241E1A", // contact tile hover (slight lift from tile)
  // Text colours. Each one is at least 4.5:1 against the backgrounds it is used on.
  muted: "#3D3832", // secondary text on light backgrounds
  faint: "#5C554E", // labels / meta on light backgrounds
  orangeText: "#B93A0B", // orange used as text on light backgrounds
  pillText: "#8A2E08", // text inside orangeSoft pills
  creamMuted: "#E6DFD5", // secondary text on dark backgrounds
  creamFaint: "#C9C0B4", // labels / meta on dark backgrounds
  orange: "#FF5A1F", // primary accent (backgrounds, icons, bullet markers)
  orangeLight: "#FF7A45", // orange text and markers on dark backgrounds
  amber: "#FFB23F", // secondary accent
  orangeSoft: "#FFE8DD", // accent tint background
  live: "#22C55E", // availability dot
  numberFill: "#E9E2D8", // big decorative numbers (Experience)
  numberStroke: "#CBBFB0",
  white: "#FFFFFF",
};

export const ACCENT_GRADIENT = `linear-gradient(135deg, ${COLORS.orange} 0%, ${COLORS.amber} 100%)`;

export const DESKTOP_QUERY = "(min-width: 1024px)";
export const SMALL_SCREEN_QUERY = "(max-width: 767px)";

// Motion defaults shared by every section.
export const EASE_IN = "power3.out"; // entrances
export const EASE_SCRUB = "power2.inOut"; // scroll-scrubbed tweens
