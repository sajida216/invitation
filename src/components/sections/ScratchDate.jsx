import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '../ui/Reveal';
import SparkleBurst from '../ui/SparkleBurst';
import { invitation as inv } from '../../data/invitation';

const REVEAL_AT = 0.4; // fraction scratched away before the foil dissolves on its own

/** Paints the golden glitter foil that covers the date. */
function paintFoil(ctx, w, h) {
  // base: brushed gold
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#f2dc9c'); g.addColorStop(0.22, '#c99a3e'); g.addColorStop(0.45, '#f7e7b0');
  g.addColorStop(0.7, '#b98a30'); g.addColorStop(1, '#efd48a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // soft cloudy highlights
  for (let i = 0; i < 14; i++) {
    const x = Math.random() * w, y = Math.random() * h, r = 40 + Math.random() * 90;
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = Math.random() < 0.5;
    rg.addColorStop(0, light ? 'rgba(255,244,200,.35)' : 'rgba(150,100,20,.22)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
  }
  // glitter: thousands of tiny flecks in assorted golds / whites
  const cols = ['#fff7d6', '#ffe28a', '#f3c453', '#d9a032', '#a8741c', '#ffffff', '#fbe9a8'];
  const n = Math.floor((w * h) / 9);
  for (let i = 0; i < n; i++) {
    const x = Math.random() * w, y = Math.random() * h, s = Math.random() < 0.9 ? 0.6 + Math.random() * 1.3 : 1.6 + Math.random() * 2.2;
    ctx.fillStyle = cols[(Math.random() * cols.length) | 0];
    ctx.globalAlpha = 0.45 + Math.random() * 0.55;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.random() * 3.14);
    ctx.fillRect(-s / 2, -s / 2, s, s * (0.6 + Math.random() * 0.8)); ctx.restore();
  }
  ctx.globalAlpha = 1;
  // a few 4-point sparkles
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * w, y = Math.random() * h, s = 4 + Math.random() * 8;
    ctx.fillStyle = 'rgba(255,252,230,.95)';
    ctx.beginPath(); ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s); ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s); ctx.fill();
  }
  // embossed hint text
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `italic 600 ${Math.min(30, w / 11)}px "Cormorant Garamond", serif`;
  ctx.fillStyle = 'rgba(255,248,215,.8)'; ctx.fillText('Scratch to reveal the date', w / 2 + 1, h / 2 + 1);
  ctx.fillStyle = 'rgba(122,80,14,.75)'; ctx.fillText('Scratch to reveal the date', w / 2, h / 2);
  // rim
  ctx.strokeStyle = 'rgba(255,240,190,.6)'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, w - 2, h - 2);
}

export default function ScratchDate() {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const state = useRef({ drawing: false, last: null, scratched: false, done: false });
  const [revealed, setRevealed] = useState(false);
  const [burst, setBurst] = useState(null);

  const setup = useCallback(() => {
    const cv = canvas.current, box = wrap.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = box.clientWidth, h = box.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    paintFoil(ctx, w, h);
  }, []);

  useEffect(() => {
    // wait for the serif font so the hint text is drawn in it
    (document.fonts?.ready ?? Promise.resolve()).then(setup);
    const ro = new ResizeObserver(() => { if (!state.current.scratched) setup(); });
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [setup]);

  const progress = () => {
    const cv = canvas.current, ctx = cv.getContext('2d');
    const { width: W, height: H } = cv;
    const step = 12, data = ctx.getImageData(0, 0, W, H).data;
    let clear = 0, total = 0;
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) { total++; if (data[(y * W + x) * 4 + 3] < 40) clear++; }
    return clear / total;
  };

  const pos = (e) => { const r = canvas.current.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const scratch = (from, to) => {
    const ctx = canvas.current.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = ctx.fillStyle = '#000'; // opaque brush so each stroke erases fully
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const size = 30 + Math.random() * 8;
    ctx.lineWidth = size;
    ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y); ctx.stroke();
    // ragged edge so the hole looks hand-scratched
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(to.x + (Math.random() - 0.5) * size, to.y + (Math.random() - 0.5) * size, size * (0.25 + Math.random() * 0.25), 0, 6.283); ctx.fill();
    }
  };
  const down = (e) => {
    if (state.current.done) return;
    canvas.current.setPointerCapture(e.pointerId);
    state.current.drawing = true; state.current.scratched = true;
    const p = pos(e); state.current.last = p; scratch(p, p);
  };
  const move = (e) => {
    const s = state.current; if (!s.drawing || s.done) return;
    const p = pos(e); scratch(s.last, p); s.last = p;
  };
  const up = () => {
    const s = state.current; s.drawing = false;
    if (!s.done && progress() > REVEAL_AT) {
      s.done = true; setRevealed(true);
      // golden stars & dots burst out of the box as the foil dissolves
      const b = wrap.current.getBoundingClientRect();
      setBurst({ x: b.left + b.width / 2, y: b.top + b.height / 2, id: Date.now() });
      setTimeout(() => setBurst(null), 5200);
    }
  };

  return (
    <section className="px-6 pb-4 pt-6 text-center">
      <Reveal as="p" className="font-sans text-[12px] font-semibold tracking-[0.34em] text-gold">SAVE THE DATE</Reveal>

      <motion.div
        className="relative mx-auto mt-5 w-full max-w-[340px] rounded-[30px] p-[5px]"
        style={{ background: 'linear-gradient(145deg,#f0dba0,#b98a35 50%,#ecd391)', boxShadow: '0 28px 46px -22px rgba(90,12,31,.45), 0 6px 16px rgba(120,80,20,.25)' }}
        initial={{ opacity: 0, y: 50, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div ref={wrap} className="relative h-[230px] overflow-hidden rounded-[25px] bg-[#fbf6ec]">
          {/* the date underneath */}
          <motion.div className="absolute inset-0 flex select-none flex-col items-center justify-center"
            animate={revealed ? { scale: [1, 1.05, 1] } : {}} transition={{ duration: 0.9, ease: 'easeOut' }}>
            <span className="font-serif text-[clamp(34px,10vw,42px)] font-bold leading-none text-wine">27 December 2026</span>
            <span className="mt-3 font-serif text-[clamp(22px,6.4vw,26px)] italic text-[#6b4a6a]">Sunday</span>
            <span className="mt-2 font-sans text-[15px] tracking-[0.3em] text-ink-soft">10:00 AM</span>
          </motion.div>

          {/* the golden glitter foil */}
          <canvas
            ref={canvas}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            aria-label="Scratch card: scratch the gold foil to reveal the wedding date"
            className="absolute inset-0 h-full w-full cursor-[crosshair] transition-opacity duration-[900ms] ease-out"
            style={{ touchAction: 'none', opacity: revealed ? 0 : 1, pointerEvents: revealed ? 'none' : 'auto' }}
          />
          {/* travelling shimmer over the foil */}
          {!revealed && (
            <div className="pointer-events-none absolute inset-0 mix-blend-overlay"
              style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,.75) 50%, transparent 65%)', backgroundSize: '250% 100%', animation: 'foilSweep 3.4s ease-in-out infinite' }} />
          )}
        </div>
      </motion.div>

      <p className="mt-4 font-serif text-[17px] italic text-ink-soft">
        {revealed ? 'We can’t wait to see you there ♥' : 'Use your finger or mouse to scratch'}
      </p>
      {burst && <SparkleBurst key={burst.id} x={burst.x} y={burst.y} />}
    </section>
  );
}
