// Runs `fn` at most once per animation frame, with the latest arguments.
export function rafThrottle(fn) {
  let frame = 0;
  let lastArgs = [];
  const throttled = (...args) => {
    lastArgs = args;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      fn(...lastArgs);
    });
  };
  throttled.cancel = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  return throttled;
}

// For one-shot tweens: hint the compositor while animating, then clear it.
// Usage: gsap.to(el, { ...willChange(), y: 0 })
export function willChange(props = "transform, opacity") {
  return {
    onStart() {
      this.targets().forEach((t) => t.style && (t.style.willChange = props));
    },
    onComplete() {
      this.targets().forEach((t) => t.style && (t.style.willChange = ""));
    },
  };
}
