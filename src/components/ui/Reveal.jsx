import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/** Fade + rise + de-blur when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, blur = 6, as = 'div', className = '', duration = 1, once = true, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '0px 0px -12% 0px' }}
      transition={{ duration, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Staggered letter/word reveal for headings. */
export function TextReveal({ text, className = '', delay = 0, by = 'word' }) {
  const parts = by === 'word' ? text.split(' ') : [...text];
  return (
    <span className={className} aria-label={text}>
      {parts.map((p, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '115%', rotate: 3 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.9, delay: delay + i * 0.09, ease }}
          >
            {p}{by === 'word' && i < parts.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
