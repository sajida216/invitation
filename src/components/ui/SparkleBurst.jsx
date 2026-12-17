import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Little golden stars and dots that burst out of a point (x, y in viewport px), glow, float and fade.
 * Render it with a new `key` each time to replay.
 */
export default function SparkleBurst({ x, y, count = 90 }) {
  const parts = useMemo(
    () => Array.from({ length: count }, (_, i) => {
      const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 230;
      return {
        dx: Math.cos(a) * d * (0.9 + Math.random() * 0.5), dy: Math.sin(a) * d * 0.8 - 30,
        fall: 30 + Math.random() * 110, size: 10 + Math.random() * 20, rot: (Math.random() - 0.5) * 360,
        delay: Math.random() * 0.5, dur: 2.6 + Math.random() * 1.8, star: i % 3 !== 0,
        color: ['#f5b82e', '#ffd24a', '#e8a317', '#ffc93c'][i % 4],
      };
    }),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      <div className="absolute" style={{ left: x, top: y }}>
        {parts.map((p, i) => (
          <motion.span
            key={i}
            className="absolute block leading-none"
            style={{
              fontSize: p.size, color: p.color, marginLeft: -p.size / 2, marginTop: -p.size / 2,
              textShadow: `0 0 ${p.size * 0.6}px rgba(255,225,130,1), 0 0 ${p.size * 1.6}px rgba(255,190,60,.85), 0 1px 1px rgba(150,95,10,.5)`,
              ...(p.star ? null : { width: p.size * 0.6, height: p.size * 0.6, borderRadius: '50%', background: p.color, boxShadow: `0 0 ${p.size * 0.8}px rgba(255,215,100,1), inset 0 0 2px rgba(255,255,255,.8)`, fontSize: 0 }),
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0.2, rotate: 0 }}
            animate={{ x: p.dx, y: [0, p.dy, p.dy + p.fall], opacity: [0, 1, 1, 0],
               scale: [0.2, 1.15, 0.9, 0.4], rotate: p.rot }}
            transition={{ duration: p.dur, delay: p.delay, ease: 'easeOut', times: [0, 0.3, 1] }}
          >
            {p.star ? '✦' : null}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
