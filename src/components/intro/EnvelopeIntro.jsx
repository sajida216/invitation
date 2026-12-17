import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

/* seal position inside envelope.webp (1002 x 1569) */
const SEAL_X = '49.9%';
const SEAL_Y = '40.5%';
const RATIO = 1002 / 1569;
const SEAL_PX_Y = 40.5; // %
const CORE_Y = '34%'; // the white-hot core of the burst sits a little above the seal

// timeline (seconds after the tap)
const T = {
  goldIn: 0, flap: 1.4, split: 2.2, burst: 1.8, rays: 2.7,
  flash: 5.4, reveal: 7.9, gone: 9.4,
};
const easeOut = [0.22, 1, 0.36, 1];
const easeIO = [0.65, 0, 0.35, 1];

/**
 * The sealed burgundy envelope. Tap → seal turns gold → flap lifts → halves part with fire, smoke & rays
 * → gold flash → cross-fades into the page (`onReveal` starts the hero animation at the right moment).
 */
export default function EnvelopeIntro({ onTap, onBurst, onReveal, onDone }) {
  const [phase, setPhase] = useState('idle'); // idle | opening
  const [split, setSplit] = useState(false);
  const [burst, setBurst] = useState(false);
  const sealRef = useRef(null);
  const timers = useRef([]);
  const opening = phase === 'opening';

  const open = () => {
    if (opening) return;
    setPhase('opening');
    onTap?.(); // starts the music — this click is the user gesture browsers require
    timers.current.push(
      setTimeout(() => setSplit(true), T.split * 1000),
      setTimeout(() => { setBurst(true); onBurst?.(); }, T.burst * 1000),
      setTimeout(onReveal, T.reveal * 1000),
      setTimeout(onDone, T.gone * 1000),
    );
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const stageVars = { '--W': `calc(100dvh * ${RATIO})` };
  const holeMask = split
    ? { WebkitMaskImage: `radial-gradient(circle calc(var(--W) * .15) at ${SEAL_X} ${SEAL_Y}, transparent 98%, #000 100%)`,
        maskImage: `radial-gradient(circle calc(var(--W) * .15) at ${SEAL_X} ${SEAL_Y}, transparent 98%, #000 100%)` }
    : {};
  const img = { backgroundImage: 'url(/img/envelope.webp)', backgroundSize: '100% 100%' };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden bg-[#1c0409]"
      initial={{ opacity: 1 }}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ duration: T.gone - T.reveal - 0.3, delay: T.reveal, ease: 'easeInOut' }}
      style={{ pointerEvents: opening ? 'none' : 'auto' }}
    >
      {/* the portrait stage: covers on phones, centred with dark surround on wide screens */}
      <div className="absolute left-1/2 top-0 h-dvh -translate-x-1/2" style={{ ...stageVars, width: 'var(--W)', minWidth: '100vw' }}>
        <div className="relative mx-auto h-full" style={{ width: 'var(--W)' }}>

          {/* interior of the envelope: warm furnace glow behind the parting halves */}
          <motion.div
            className="absolute inset-0"
            style={{ background: `radial-gradient(70% 55% at ${SEAL_X} ${SEAL_Y}, #b4421f 0%, #6e1425 45%, #210509 100%)` }}
            initial={{ opacity: 0 }} animate={{ opacity: opening ? 1 : 0 }}
            transition={{ duration: 1.2, delay: T.flap, ease: 'easeOut' }}
          />

          {/* ENVELOPE ART */}
          {!opening ? (
            <button
              type="button" aria-label="Tap to open the invitation" onClick={open}
              className="absolute inset-0 cursor-pointer outline-none" style={img}
            />
          ) : (
            <>
              {/* left half */}
              <motion.div className="absolute inset-0" style={{ ...img, ...holeMask, clipPath: `polygon(0 0, ${SEAL_X} ${SEAL_Y}, 50% 100%, 0 100%)` }}
                initial={{ x: 0 }} animate={{ x: '-58%', opacity: [1, 1, 1, 0] }}
                transition={{ x: { duration: 2.0, delay: T.split, ease: easeIO }, opacity: { duration: 4.4, delay: T.split, times: [0, 0.5, 0.8, 1] } }} />
              {/* right half */}
              <motion.div className="absolute inset-0" style={{ ...img, ...holeMask, clipPath: `polygon(100% 0, ${SEAL_X} ${SEAL_Y}, 50% 100%, 100% 100%)` }}
                initial={{ x: 0 }} animate={{ x: '58%', opacity: [1, 1, 1, 0] }}
                transition={{ x: { duration: 2.0, delay: T.split, ease: easeIO }, opacity: { duration: 4.4, delay: T.split, times: [0, 0.5, 0.8, 1] } }} />
              {/* flap lifts up and away */}
              <motion.div className="absolute inset-0 origin-top" style={{ ...img, clipPath: `polygon(0 0, 100% 0, ${SEAL_X} ${SEAL_Y})` }}
                initial={{ y: 0, scaleY: 1, opacity: 1 }}
                animate={{ y: '-38%', scaleY: 0.55, opacity: 0 }}
                transition={{ duration: 1.25, delay: T.flap, ease: [0.5, 0, 0.75, 0.2] }} />
            </>
          )}

          {/* dark floor that appears as the envelope opens */}
          <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
            style={{ background: 'linear-gradient(0deg, #060102 0%, #0b0203 55%, transparent 100%)' }}
            initial={{ opacity: 0 }} animate={{ opacity: opening ? 1 : 0 }} transition={{ duration: 1.2, delay: T.split + 0.1 }} />

          {/* idle hint: ripple + "Tap to open" + ornament */}
          <motion.div className="pointer-events-none absolute left-1/2 top-[78%] flex -translate-x-1/2 flex-col items-center"
            animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.6 }}>
            <div className="relative grid h-24 w-24 place-items-center">
              <span className="absolute inset-0 rounded-full border border-[#e9cf9a]/50" style={{ animation: 'ripple 2.6s ease-out infinite' }} />
              <span className="absolute inset-0 rounded-full border border-[#e9cf9a]/40" style={{ animation: 'ripple 2.6s ease-out 1.3s infinite' }} />
              <span className="absolute inset-3 rounded-full bg-[#f1d9a0]/[.06] ring-1 ring-[#e9cf9a]/25" />
              <motion.span className="relative font-serif text-[17px] italic text-[#f0dcae]"
                animate={{ opacity: [0.75, 1, 0.75] }} transition={{ duration: 2.6, repeat: Infinity }}>
                Tap to open
              </motion.span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-[#e2c488]">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#e2c488]/70" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3.2 3.2M14.8 14.8 18 18M18 6l-3.2 3.2M9.2 14.8 6 18" /><circle cx="12" cy="12" r="1.6" fill="currentColor" />
              </svg>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#e2c488]/70" />
            </div>
          </motion.div>

          {/* GOLD SEAL (sits over the wax in the artwork) */}
          <motion.div ref={sealRef} className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: SEAL_X, top: SEAL_Y, width: '27.4%', aspectRatio: '1' }}
            initial={{ opacity: 0, scale: 1 }}
            animate={opening
              ? { opacity: [0, 1, 1, 1, 0], scale: [1, 1.04, 1.04, 1.1, 1.22], filter: ['blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(2px)', 'blur(14px)'] }
              : { opacity: 0, scale: 1 }}
            transition={{ duration: 5.4, times: [0, 0.14, 0.4, 0.7, 0.9], ease: 'easeInOut' }}>
            <img src="/img/seal-gold.webp" alt="" draggable="false" className="h-full w-full object-contain"
              style={{ filter: 'drop-shadow(0 0 18px rgba(255,190,90,.9)) brightness(1.08) saturate(1.15)' }} />
          </motion.div>

          {/* idle: a soft heartbeat of warm light on the seal */}
          {!opening && (
            <motion.div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: SEAL_X, top: SEAL_Y, width: '40%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(255,196,110,.35), transparent 65%)', mixBlendMode: 'screen' }}
              animate={{ opacity: [0.15, 0.6, 0.15], scale: [0.9, 1.08, 0.9] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }} />
          )}

          {/* halo that grows around the seal while it ignites */}
          <motion.div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left: SEAL_X, top: SEAL_Y, width: '85%', aspectRatio: '1', mixBlendMode: 'screen',
              background: 'radial-gradient(circle, rgba(255,236,176,.8) 0%, rgba(255,205,110,.55) 18%, rgba(255,140,40,.28) 42%, transparent 68%)' }}
            initial={{ opacity: 0, scale: 0.2 }}
            animate={opening ? { opacity: [0, 0.4, 0.6, 0.6, 0.5], scale: [0.2, 0.5, 0.8, 1.2, 1.8] } : {}}
            transition={{ duration: 4.4, delay: 0.5, times: [0, 0.25, 0.5, 0.8, 1], ease: 'easeIn' }} />

          {/* white-hot core above the seal: grows out of the flame, then swallows the screen */}
          <motion.div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left: SEAL_X, top: CORE_Y, width: '48%', aspectRatio: '1', mixBlendMode: 'screen',
              background: 'radial-gradient(circle, rgba(255,253,230,1) 0%, rgba(255,232,150,.9) 20%, rgba(255,165,55,.34) 52%, transparent 72%)' }}
            initial={{ opacity: 0, scale: 0.1 }}
            animate={opening ? { opacity: [0, 0.55, 1, 1, 1], scale: [0.1, 0.45, 0.9, 1.7, 3.6] } : {}}
            transition={{ duration: 3.8, delay: T.rays - 0.2, times: [0, 0.3, 0.55, 0.8, 1], ease: 'easeIn' }} />

          {/* god-rays: wide soft beams + finer streaks, radiating from the core and falling onto the floor */}
          <motion.div className="pointer-events-none absolute" style={{ left: SEAL_X, top: CORE_Y, width: 0, height: 0, mixBlendMode: 'screen' }}
            initial={{ opacity: 0, scale: 0.15 }}
            animate={opening ? { opacity: [0, 0.9, 0.9, 0], scale: [0.15, 1, 1.25, 1.6] } : {}}
            transition={{ duration: 3.6, delay: T.rays, times: [0, 0.3, 0.78, 1], ease: easeOut }}>
            {[{ s: 170, per: 14, w: 2.2, speed: 58, op: 0.5, blur: 2 }, { s: 150, per: 19, w: 5, speed: -83, op: 0.42, blur: 5 }, { s: 140, per: 29, w: 9, speed: 120, op: 0.3, blur: 9 }].map((r, i) => (
              <div key={i} className="absolute left-0 top-0"
                style={{
                  width: `${r.s}dvh`, height: `${r.s}dvh`, transform: 'translate(-50%,-50%)', filter: `blur(${r.blur}px)`,
                  background: `repeating-conic-gradient(from ${i * 7}deg, rgba(255,214,130,${r.op}) 0deg ${r.w}deg, transparent ${r.w}deg ${r.per}deg)`,
                  WebkitMaskImage: 'radial-gradient(circle, #000 0%, rgba(0,0,0,.65) 20%, transparent 56%)',
                  maskImage: 'radial-gradient(circle, #000 0%, rgba(0,0,0,.65) 20%, transparent 56%)',
                  animation: `raysSpin ${Math.abs(r.speed)}s linear infinite ${r.speed < 0 ? 'reverse' : ''}`,
                }} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* FLASH: white-hot bloom → warm gold paper-light that the page fades up out of */}
      <motion.div className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(circle at 50% 34%, #fffce6 0%, #fff3c6 24%, #f6d998 58%, #dcb676 100%)' }}
        initial={{ opacity: 0 }}
        animate={opening ? { opacity: [0, 1, 1, 0.0] } : {}}
        transition={{ duration: 3.6, delay: T.flash - 0.2, times: [0, 0.34, 0.62, 1], ease: 'easeInOut' }} />
      <motion.div className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(75% 60% at 50% 40%, #fff7d8 0%, #f4dfae 50%, #dcbc88 100%)' }}
        initial={{ opacity: 0 }} animate={opening ? { opacity: 1 } : {}}
        transition={{ duration: 1.3, delay: T.flash + 0.8, ease: 'easeInOut' }} />

      <ParticleCanvas mode={burst ? 'burst' : 'idle'} origin={sealRef} />
    </motion.div>
  );
}
