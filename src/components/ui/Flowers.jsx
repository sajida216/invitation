import { motion } from 'framer-motion';

/** The bouquet from your artwork, with a gentle sway. Position it with className. */
export default function Flowers({ className = '', rotate = 0, flip = false, delay = 0, sway = true }) {
  return (
    <motion.img
      src="/img/flowers.webp"
      alt=""
      draggable="false"
      initial={{ opacity: 0, scale: 0.85, rotate: rotate - 8 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none select-none absolute drop-shadow-[0_10px_14px_rgba(60,5,20,0.35)] ${className}`}
      style={{ scaleX: flip ? -1 : 1, animation: sway ? 'floaty 7s ease-in-out infinite' : undefined }}
    />
  );
}
