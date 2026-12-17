import { useCallback, useEffect, useRef, useState } from 'react';
import { createSynthScore } from '../audio/synthScore';

const KEY = 'invitation:music-muted';

/**
 * Background music. Uses /audio/music.mp3 if you add one, otherwise the built-in generative score.
 * `start()` must be called from a user gesture (the envelope tap) so browsers allow sound.
 */
export function useMusic() {
  const [muted, setMuted] = useState(() => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } });
  const [started, setStarted] = useState(false);
  const synth = useRef(null);
  const audio = useRef(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const start = useCallback(async () => {
    if (started) return;
    setStarted(true);
    if (!synth.current && !audio.current) {
      let file = false;
      try { const r = await fetch('/audio/music.mp3', { method: 'HEAD' }); file = r.ok && (r.headers.get('content-type') || '').startsWith('audio'); } catch { /* none */ }
      if (file) { audio.current = new Audio('/audio/music.mp3'); audio.current.loop = true; audio.current.volume = 0; }
      else synth.current = createSynthScore();
    }
    if (audio.current) {
      audio.current.play().catch(() => {});
      let v = 0; const id = setInterval(() => { v = Math.min(0.8, v + 0.04); audio.current.volume = mutedRef.current ? 0 : v; if (v >= 0.8) clearInterval(id); }, 150);
    } else {
      await synth.current.start();
      if (mutedRef.current) synth.current.setMuted(true);
    }
  }, [started]);

  const swell = useCallback(() => { if (!mutedRef.current) synth.current?.swell(); }, []);

  const toggle = useCallback(() => {
    const next = !mutedRef.current;
    setMuted(next);
    try { localStorage.setItem(KEY, next ? '1' : '0'); } catch { /* ignore */ }
    if (!started) { if (!next) start(); return; }
    if (audio.current) audio.current.volume = next ? 0 : 0.8; else synth.current?.setMuted(next);
  }, [started, start]);

  // save battery: pause when the tab is hidden
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) { synth.current?.suspend(); audio.current?.pause(); }
      else { synth.current?.resume(); if (started) audio.current?.play().catch(() => {}); }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [started]);

  return { muted, started, start, toggle, swell };
}
