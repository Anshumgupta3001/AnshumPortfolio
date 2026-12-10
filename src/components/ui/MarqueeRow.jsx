// Infinite horizontal marquee, CSS only (@keyframes marquee in index.css).
// Children are rendered twice and the track moves by half its width.
export default function MarqueeRow({ children, duration = 20, reverse = false, className = "", ...rest }) {
  return (
    <div className={`overflow-hidden ${className}`} {...rest}>
      <div
        className={`marquee-track ${reverse ? "marquee-track--reverse" : ""}`}
        style={{ "--marquee-duration": `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
