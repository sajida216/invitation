import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Flowers from '../ui/Flowers';
import { Reveal } from '../ui/Reveal';

const KEY = 'invitation:rsvp';
const pill = 'shine w-full rounded-full bg-wine py-[17px] font-sans text-[17px] font-semibold text-[#f6ead0] shadow-[0_12px_22px_-10px_rgba(90,12,31,.7)]';

/** Little burst of gold hearts/sparks when someone says yes. */
function Burst() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2">
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2, d = 80 + (i % 3) * 36;
        return (
          <motion.span key={i} className="absolute text-gold" style={{ fontSize: 10 + (i % 3) * 5 }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
            animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d - 20, opacity: 0, scale: 1.1, rotate: i * 40 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}>{i % 2 ? '♥' : '✦'}</motion.span>
        );
      })}
    </div>
  );
}

export default function Rsvp() {
  const [answer, setAnswer] = useState(null);
  useEffect(() => { try { setAnswer(localStorage.getItem(KEY)); } catch { /* private mode */ } }, []);
  const choose = (v) => { setAnswer(v); try { localStorage.setItem(KEY, v); } catch { /* ignore */ } };
  const reset = () => { setAnswer(null); try { localStorage.removeItem(KEY); } catch { /* ignore */ } };

  return (
    <section id="rsvp" className="relative px-[5.5%] pt-44">
      <Flowers className="-left-[8%] -top-[0%] w-[40%] z-10" rotate={-22} delay={0.2} />
      <motion.div
        className="relative rounded-[42px] bg-paper-deep px-7 pb-8 pt-16 text-center shadow-[0_26px_44px_-24px_rgba(90,12,31,.35)]"
        initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="font-serif text-[clamp(38px,11.5vw,50px)] font-medium italic leading-[1.15] text-wine">Guestbook &amp;<br />RSVP</h2>
        <p className="mt-3 font-serif text-[clamp(20px,5.8vw,24px)] italic text-ink-soft">Will you join us ?</p>

        <div className="relative mt-8 min-h-[150px]">
          <AnimatePresence mode="wait" initial={false}>
            {!answer ? (
              <motion.div key="q" className="flex flex-col gap-3.5"
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4 }}>
                <motion.button type="button" className={pill} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => choose('yes')}>Yes, Definitely</motion.button>
                <motion.button type="button" className={pill} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => choose('no')}>I can't make it</motion.button>
              </motion.div>
            ) : (
              <motion.div key="a" className="relative flex min-h-[150px] flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                {answer === 'yes' && <Burst />}
                <motion.span className="text-[34px] text-gold" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.15 }}>♥</motion.span>
                <p className="mt-2 font-serif text-[clamp(22px,6.2vw,26px)] italic leading-snug text-wine">
                  {answer === 'yes' ? 'Wonderful — we can’t wait to celebrate with you!' : 'We’ll miss you, but thank you for letting us know.'}
                </p>
                <button type="button" onClick={reset} className="mt-4 font-sans text-[14px] text-ink-soft underline underline-offset-4 hover:text-wine">Change my answer</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
