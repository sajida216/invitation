import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/** Inertia scrolling (Lenis). Stays stopped until `enabled` — the page is locked behind the sealed envelope. */
export function useSmoothScroll(enabled) {
  const lenis = useRef(null);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const l = new Lenis({ duration: 1.15, smoothWheel: !reduce, syncTouch: false });
    lenis.current = l;
    l.stop();
    let raf;
    const loop = (t) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); l.destroy(); };
  }, []);
  useEffect(() => {
    if (enabled) lenis.current?.start(); else lenis.current?.stop();
  }, [enabled]);
  return lenis;
}
