import { Component, Suspense, useEffect, useId, useRef, useState } from "react";
import useMediaQuery from "../../hooks/useMediaQuery";
import useReducedMotion from "../../hooks/useReducedMotion";
import { DESKTOP_QUERY, SMALL_SCREEN_QUERY } from "../../lib/theme";

// ── One canvas renders at a time ────────────────────────────────────────────
// Visible frames register here; only the one that became visible most recently
// is told to run its frameloop, the rest are paused.
const visibleIds = [];
const subscribers = new Set();
const currentId = () => visibleIds[visibleIds.length - 1];
function setVisible(id, visible) {
  const at = visibleIds.indexOf(id);
  if (at > -1) visibleIds.splice(at, 1);
  if (visible) visibleIds.push(id);
  subscribers.forEach((notify) => notify());
}

// Low-power devices get the static gradient instead of WebGL.
const lowPowerDevice = () => typeof navigator !== "undefined" && navigator.hardwareConcurrency <= 4;

// If a scene fails (no WebGL…) show the static blob instead of taking the page down.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function StaticBlob() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="scene-fallback" />
    </div>
  );
}

// Wrapper for a lazily imported R3F scene:
// - below 768px or on ≤4 cores it renders a static CSS gradient blob (no WebGL)
// - mounts the scene only once it is near the viewport
// - `active` is true only while this is the single canvas allowed to render;
//   the scene maps it to frameloop "always" / "never"
// - passes `lowPower` below 1024px (dpr 1) and `reduced`
// The caller positions and sizes this element through `className`.
export default function CanvasFrame({ scene: Scene, className = "", ...sceneProps }) {
  const id = useId();
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const small = useMediaQuery(SMALL_SCREEN_QUERY);
  const [weak] = useState(lowPowerDevice);
  const useStatic = small || weak;

  useEffect(() => {
    const el = ref.current;
    if (!el || useStatic || !("IntersectionObserver" in window)) return;

    const sync = () => setActive(currentId() === id);
    subscribers.add(sync);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
        setVisible(id, entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      subscribers.delete(sync);
      setVisible(id, false);
    };
  }, [id, useStatic]);

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true">
      {useStatic ? (
        <StaticBlob />
      ) : (
        <SceneBoundary fallback={<StaticBlob />}>
          <Suspense fallback={<StaticBlob />}>
            {mounted && <Scene active={active} lowPower={!desktop} reduced={reduced} {...sceneProps} />}
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
