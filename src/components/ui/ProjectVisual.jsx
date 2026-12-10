// Project visual: a screenshot when project.image is set, otherwise a gradient
// panel with animated grain, the project number and the name.
// The name is ink on light gradients and cream on dark ones, with a soft shadow.
// Fills its parent. `.pv-inner` is wider than the frame so it can be moved
// sideways for parallax without showing gaps.

// Perceived brightness (0–1) of a #RRGGBB colour.
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export default function ProjectVisual({ project }) {
  const [from, to] = project.colors;
  // Dark text on light/orange gradients, cream text on dark ones.
  const light = luminance(from) > 0.2;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="pv-inner absolute inset-y-0 -left-[10%] w-[120%]">
        {project.image ? (
          <img src={project.image} alt={project.name} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <div className="relative w-full h-full" style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}>
            <div className="grain" />
            <span
              className={`absolute -top-[0.12em] right-[12%] font-display font-extrabold leading-none select-none ${
                light ? "text-ink/[0.12]" : "text-white/[0.12]"
              }`}
              style={{ fontSize: "clamp(120px, 17vw, 220px)" }}
              aria-hidden="true"
            >
              {project.number}
            </span>
            <p
              className={`absolute left-[14%] right-[14%] bottom-[9%] font-display font-bold leading-[1.02] tracking-[-0.03em] ${
                light ? "text-ink" : "text-cream"
              }`}
              style={{ fontSize: "clamp(28px, 3.6vw, 56px)", textShadow: "0 2px 12px rgba(0,0,0,0.35)" }}
            >
              {project.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
