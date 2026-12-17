import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Reveal } from '../ui/Reveal';

/** Framed photo with a scroll-linked zoom-in/zoom-out, as in the reference. */
export default function OurMoment() {
  const frame = useRef(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const scale = useTransform(p, [0, 0.45, 1], [1.28, 1.0, 1.12]);
  const y = useTransform(p, [0, 1], ['-4%', '4%']);
  const rot = useTransform(p, [0, 0.5, 1], [-1.2, 0, 1.2]);

  return (
    <section className="px-6 pb-4 pt-24 text-center">
      <Reveal className="flex items-center justify-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
        <h2 className="font-serif text-[clamp(38px,11vw,48px)] font-normal italic leading-[1.15] text-gold">Our<br />Moment</h2>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
      </Reveal>

      <motion.div
        ref={frame}
        className="mx-auto mt-9 w-[76%] rounded-[34px] p-[5px]"
        style={{ rotate: rot, background: 'linear-gradient(145deg,#e9d29a,#b99042 50%,#e6cd92)', boxShadow: '0 30px 50px -22px rgba(90,12,31,.45), 0 6px 18px rgba(120,80,20,.25)' }}
        initial={{ opacity: 0, y: 60, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="overflow-hidden rounded-[29px] border-[3px] border-[#fbf5ea] bg-[#fbf5ea]">
          <div className="aspect-[2/3] overflow-hidden rounded-[24px]">
            <motion.img src="/img/couple.webp" alt="Zain and Maryam" draggable="false"
              className="h-full w-full object-cover" style={{ scale, y }} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
