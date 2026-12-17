import { useEffect, useRef } from 'react';

/**
 * Canvas layer for the opening.
 *  idle  – a few twinkling gold motes around the seal
 *  burst – flame tongues, crisp glitter falling from the top,
 *          then soft golden bokeh specks floating in the cream fog.
 */
export default function ParticleCanvas({ mode, origin, className = '' }) {
  const canvas = useRef(null);
  const modeRef = useRef(mode);
  const burstAt = useRef(0);

  useEffect(() => {
    modeRef.current = mode;
    if (mode === 'burst') burstAt.current = performance.now();
  }, [mode]);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, raf, last = performance.now();
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rnd = (a, b) => a + Math.random() * (b - a);
    const motes = [], glitter = [], bokeh = [];
    const seal = () => {
      const r = origin.current?.getBoundingClientRect();
      const c = cv.getBoundingClientRect();
      return r ? { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top, r: r.width / 2 } : { x: w / 2, y: h * 0.4, r: 40 };
    };
    for (let i = 0; i < 26; i++) motes.push({ x: Math.random(), y: rnd(0.2, 0.75), s: rnd(0.8, 2.2), p: rnd(0, 6.28), v: rnd(4, 12), tw: rnd(1.2, 3) });

    let glitAcc = 0, bokAcc = 0, t = 0;
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      const burst = modeRef.current === 'burst';
      const since = burst ? (now - burstAt.current) / 1000 : 0;

      // idle motes
      const moteAlpha = burst ? Math.max(0, 1 - since * 1.4) : 1;
      if (moteAlpha > 0) {
        for (const m of motes) {
          m.y -= (m.v * dt) / h; if (m.y < 0.08) m.y = 0.78;
          const a = (0.5 + 0.5 * Math.sin(t * m.tw + m.p)) * 0.85 * moteAlpha;
          const x = m.x * w + Math.sin(t * 0.6 + m.p) * 10, y = m.y * h;
          const g = ctx.createRadialGradient(x, y, 0, x, y, m.s * 5);
          g.addColorStop(0, `rgba(255,226,160,${a})`); g.addColorStop(1, 'rgba(255,190,90,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, m.s * 5, 0, 6.283); ctx.fill();
        }
      }

      if (burst) {
        const o = seal();
        const stageW = Math.min(w, h * 0.6386);
        const plume = since < 0.15 ? 0 : since < 0.7 ? (since - 0.15) / 0.55 : since < 3.0 ? 1 : Math.max(0, (4.0 - since) / 1.0);

        // ---- flame tongues licking up from the seal
        if (plume > 0) {
          for (let i = 0; i < 4; i++) {
            const fl = 0.6 + 0.4 * Math.sin(t * (9 + i * 2.3) + i * 1.7);
            const px = o.x + Math.sin(t * 5 + i * 2.1) * o.r * 0.28;
            const py = o.y - o.r * (0.7 + i * 0.3);
            const rr = o.r * (0.95 - i * 0.12) * (0.8 + 0.4 * fl);
            ctx.save(); ctx.translate(px, py); ctx.scale(1, 1.25 + fl * 0.35);
            const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rr);
            const a = plume * (0.5 - i * 0.07);
            g.addColorStop(0, `rgba(255,244,200,${a})`); g.addColorStop(0.4, `rgba(255,176,70,${a * 0.7})`); g.addColorStop(1, 'rgba(255,110,20,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rr, 0, 6.283); ctx.fill(); ctx.restore();
          }
        }

        // ---- glitter: crisp tiny sparks, thickest while the plume burns, falling from the top
        const glitRate = since < 0.3 ? 0 : since < 5 ? 150 : 40;
        glitAcc += dt * glitRate;
        while (glitAcc > 1 && glitter.length < 420) {
          glitAcc--;
          const near = Math.random() < 0.35;
          glitter.push({
            x: near ? o.x + rnd(-o.r * 1.6, o.r * 1.6) : o.x + rnd(-stageW / 2, stageW / 2),
            y: near ? o.y + rnd(-o.r * 3, o.r * 0.6) : rnd(0, h * 0.75),
            vx: rnd(-8, 8), vy: near ? -rnd(10, 60) : rnd(4, 26), s: rnd(0.5, 1.5), life: 0, max: rnd(1.4, 3.6), ph: rnd(0, 6.28),
          });
        }
        for (let i = glitter.length - 1; i >= 0; i--) {
          const p = glitter[i]; p.life += dt; if (p.life > p.max) { glitter.splice(i, 1); continue; }
          p.x += (p.vx + Math.sin(p.life * 2 + p.ph) * 6) * dt; p.y += p.vy * dt;
          const a = Math.sin(Math.PI * (p.life / p.max)) * (0.55 + 0.45 * Math.sin(p.life * 16 + p.ph));
          ctx.fillStyle = `rgba(255,${190 + (p.ph * 10) % 50},${100 + (p.ph * 14) % 60},${Math.max(0, a)})`;
          ctx.fillRect(p.x, p.y, p.s * 1.4, p.s * 1.4);
          if (p.s > 1.1) { ctx.fillStyle = `rgba(255,220,150,${Math.max(0, a) * 0.25})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * 3.2, 0, 6.283); ctx.fill(); }
        }

        // ---- soft bokeh specks floating in the cream fog (after the flash begins)
        bokAcc += dt * (since > 2.6 ? 9 : 0);
        while (bokAcc > 1) {
          bokAcc--;
          bokeh.push({ x: o.x + rnd(-stageW / 2, stageW / 2), y: rnd(h * 0.1, h), vy: -rnd(3, 12), vx: rnd(-4, 4), r: rnd(2, 7), life: 0, max: rnd(2.5, 4.5) });
        }
        for (let i = bokeh.length - 1; i >= 0; i--) {
          const p = bokeh[i]; p.life += dt; if (p.life > p.max) { bokeh.splice(i, 1); continue; }
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = Math.sin(Math.PI * (p.life / p.max)) * 0.32;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          g.addColorStop(0, `rgba(255,248,220,${a})`); g.addColorStop(0.6, `rgba(255,226,170,${a * 0.5})`); g.addColorStop(1, 'rgba(255,220,150,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [origin]);

  return <canvas ref={canvas} className={`absolute inset-0 h-full w-full pointer-events-none ${className}`} />;
}
