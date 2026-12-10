// Text scramble: the label runs through random characters, settling left to
// right over `duration` ms. Works on an element that holds a single text node.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/+";
const running = new WeakMap();

const canAnimate = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scramble(el, duration = 300) {
  const node = el?.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE || el.childNodes.length !== 1 || !canAnimate()) return;

  // Restart cleanly if a scramble is already running on this element.
  const previous = running.get(el);
  if (previous) {
    cancelAnimationFrame(previous.frame);
    node.nodeValue = previous.text;
  }

  const text = node.nodeValue;
  // Lock the width so neighbours don't shift while the glyphs change.
  const { display, width } = el.style;
  el.style.display = "inline-block";
  el.style.width = `${el.getBoundingClientRect().width}px`;

  const start = performance.now();
  const state = { frame: 0, text };
  running.set(el, state);

  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    if (progress >= 1) {
      node.nodeValue = text;
      el.style.display = display;
      el.style.width = width;
      running.delete(el);
      return;
    }
    const settled = Math.floor(progress * text.length);
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      out += i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    }
    node.nodeValue = out;
    state.frame = requestAnimationFrame(tick);
  };
  state.frame = requestAnimationFrame(tick);
}
