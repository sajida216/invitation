import { motion } from 'framer-motion';
import WaxSeal from '../ui/WaxSeal';
import { invitation as inv } from '../../data/invitation';

const ease = [0.22, 1, 0.36, 1];

/** The little open envelope with the "Save the date" card — built in SVG/CSS so it stays razor sharp. */
export default function MiniEnvelope({ show }) {
  const state = show ? 'show' : 'hide';
  return (
    <motion.div
      className="relative mx-auto w-full"
      style={{ aspectRatio: '332 / 330' }}
      variants={{ hide: { opacity: 0, scale: 0.9, y: 20 }, show: { opacity: 1, scale: 1, y: 0 } }}
      initial="hide" animate={state} transition={{ duration: 1.1, ease }}
    >
      {/* back flap (zig-zag edge) that folds away as the card slides out */}
      <motion.svg viewBox="0 0 332 120" className="absolute left-0 top-[14%] w-full origin-bottom" style={{ height: '36%' }}
        variants={{ hide: { scaleY: 1, opacity: 1 }, show: { scaleY: 0.0, opacity: 0 } }}
        initial="hide" animate={state} transition={{ duration: 1.1, delay: 0.7, ease: 'easeInOut' }} preserveAspectRatio="none">
        <path d="M30 120 L166 6 L302 120 Z" fill="#6c1327" />
        <path d={`M30 120 L166 6 L302 120`} fill="none" stroke="#8a2a3f" strokeWidth="2" strokeDasharray="3 4" />
      </motion.svg>

      {/* envelope body */}
      <svg viewBox="0 0 332 330" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="envL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6a1227" /><stop offset="1" stopColor="#58091b" /></linearGradient>
          <linearGradient id="envR" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a1227" /><stop offset="1" stopColor="#58091b" /></linearGradient>
          <pattern id="scallop" width="7" height="6" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="6" r="3.4" fill="#4e0818" /></pattern>
        </defs>
        {/* ears */}
        <rect x="0" y="112" width="40" height="34" fill="#4e0818" />
        <rect x="0" y="108" width="40" height="8" fill="url(#scallop)" />
        <rect x="292" y="112" width="40" height="34" fill="#4e0818" />
        <rect x="292" y="108" width="40" height="8" fill="url(#scallop)" />
        {/* body with V creases */}
        <rect x="0" y="142" width="332" height="188" fill="#590a1c" />
        <path d="M0 142 L166 246 L0 330 Z" fill="url(#envL)" opacity=".95" />
        <path d="M332 142 L166 246 L332 330 Z" fill="url(#envR)" opacity=".95" />
        <path d="M0 330 L166 232 L332 330 Z" fill="#4a0818" />
        <path d="M0 142 L166 246 L332 142" fill="none" stroke="#2f0510" strokeOpacity=".55" strokeWidth="1.4" />
        <path d="M0 330 L166 232 L332 330" fill="none" stroke="#8a2a40" strokeOpacity=".55" strokeWidth="1" />
      </svg>

      {/* the card — slides up out of the envelope */}
      <motion.div className="absolute left-[11%] top-[-1%] h-[64.5%] w-[79%]"
        variants={{ hide: { y: '34%', opacity: 0 }, show: { y: 0, opacity: 1 } }}
        initial="hide" animate={state} transition={{ duration: 1.5, delay: 0.55, ease }}
        style={{ filter: 'drop-shadow(0 8px 10px rgba(60,5,20,.28))' }}>
        <svg viewBox="0 0 262 214" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cardFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf6ec" /><stop offset="1" stopColor="#f3eadb" /></linearGradient>
          </defs>
          <path d="M0 0 H262 V160 L131 214 L0 160 Z" fill="url(#cardFill)" />
          <path d="M9 9 H253 V153 L131 203 L9 153 Z" fill="none" stroke="#c9a45c" strokeOpacity=".55" strokeWidth=".9" />
        </svg>
        <div className="absolute inset-x-0 top-[13%] flex flex-col items-center text-center">
          <span className="font-sans text-[clamp(8px,2.4vw,11px)] font-medium tracking-[0.32em] text-gold">SAVE THE DATE</span>
          <span className="mt-[3%] whitespace-nowrap font-script text-[clamp(24px,7.6vw,36px)] leading-[1.25] text-wine">
            {inv.groom}<span className="mx-[0.3em] text-[0.72em] text-gold">&amp;</span>{inv.bride}
          </span>
          <span className="mt-[3.5%] font-serif text-[clamp(12px,3.9vw,18px)] italic text-ink-soft">Sunday, 27 December 2026</span>
        </div>
      </motion.div>

      {/* heart seal */}
      <motion.div className="absolute left-1/2 top-[71%] -translate-x-1/2 -translate-y-1/2"
        variants={{ hide: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1 } }}
        initial="hide" animate={state} transition={{ duration: 0.9, delay: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ width: '17%' }}>
        <WaxSeal size="100%" />
      </motion.div>
    </motion.div>
  );
}
