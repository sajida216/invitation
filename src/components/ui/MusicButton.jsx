import { motion } from 'framer-motion';

/** Floating sound toggle (top-right of the phone column). */
export default function MusicButton({ muted, started, onToggle, show }) {
  const off = muted || !started;
  return (
    <motion.button
      type="button" onClick={onToggle} aria-label={off ? 'Turn music on' : 'Turn music off'} aria-pressed={!off}
      initial={{ opacity: 0, scale: 0.6 }} animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} transition={{ duration: 0.6, delay: show ? 1.2 : 0 }}
      style={{ pointerEvents: show ? 'auto' : 'none' }}
      className="fixed right-4 top-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-wine/90 text-gold-light shadow-[0_8px_18px_rgba(60,5,20,.35)] backdrop-blur"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" />
        {off ? <path d="m16 9.5 5 5m0-5-5 5" /> : (<><path d="M15.5 9a4 4 0 0 1 0 6" /><path d="M18 6.5a7.5 7.5 0 0 1 0 11" /></>)}
      </svg>
      {!off && <span className="absolute inset-0 rounded-full border border-gold/40" style={{ animation: 'ripple 2.8s ease-out infinite' }} />}
    </motion.button>
  );
}
