import { motion } from 'framer-motion';
import MiniEnvelope from './MiniEnvelope';
import Flowers from '../ui/Flowers';
import { invitation as inv } from '../../data/invitation';

const ease = [0.22, 1, 0.36, 1];

/** Handwriting-style reveal: the word is wiped in from the left while it de-blurs. */
function Script({ children, delay, className }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(-10% 100% -25% -5%)', opacity: 0, filter: 'blur(6px)' }}
      animate={{ clipPath: 'inset(-10% -5% -25% -5%)', opacity: 1, filter: 'blur(0px)' }}
      transition={{ clipPath: { duration: 1.5, delay, ease: [0.45, 0, 0.2, 1] }, opacity: { duration: 0.6, delay }, filter: { duration: 1.2, delay } }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero({ revealed }) {
  return (
    <section id="top" className="relative flex min-h-dvh flex-col items-center px-4 pb-10 pt-5 text-center">
      <motion.p
        className="font-serif text-[clamp(19px,5.4vw,25px)] italic text-wine"
        initial={{ opacity: 0, y: -14 }} animate={revealed ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.1, ease }}
      >
        {inv.intro}
      </motion.p>

      <div className="relative mt-5 w-[72%]">
        <MiniEnvelope show={revealed} />
        {revealed && <Flowers className="-left-[27%] bottom-[-4%] w-[58%]" rotate={-6} delay={1.0} />}
      </div>

      {revealed && (
        <div className="mt-[4vh] flex flex-col items-center">
          <Script delay={1.9} className="font-script text-[clamp(74px,23vw,112px)] leading-[1.02] text-wine">{inv.groom}</Script>
          <motion.span className="-mt-1 font-script text-[clamp(26px,7.5vw,36px)] text-gold"
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 3.0, ease: [0.34, 1.56, 0.64, 1] }}>&amp;</motion.span>
          <Script delay={3.3} className="-mt-3 font-script text-[clamp(84px,26vw,128px)] leading-[1.02] text-wine">{inv.bride}</Script>
        </div>
      )}

      <motion.a
        href="#details"
        onClick={(e) => { e.preventDefault(); document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' }); }}
        className="mt-auto flex flex-col items-center gap-1.5 pt-8 font-sans text-[11px] font-semibold tracking-[0.32em] text-wine"
        initial={{ opacity: 0 }} animate={revealed ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 5 }}
        aria-label="Scroll down"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'chevron 1.8s ease-in-out infinite' }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
        SCROLL
      </motion.a>
    </section>
  );
}
