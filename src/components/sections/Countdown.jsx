import { AnimatePresence, motion } from 'framer-motion';
import { useCountdown } from '../../hooks/useCountdown';

function Tile({ value, label }) {
  const v = String(value);
  return (
    <div className="flex h-[94px] flex-1 flex-col items-center justify-center rounded-[22px] border border-gold/30 bg-white/[0.04]">
      <div className="relative h-[40px] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={v} className="block font-serif text-[34px] font-medium leading-[40px] text-gold-light"
            initial={{ y: '70%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-70%', opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 font-sans text-[13px] text-[#d8c7b7]">{label}</span>
    </div>
  );
}

export default function Countdown({ target }) {
  const { days, hours, minutes, seconds } = useCountdown(target);
  return (
    <div>
      <p className="font-sans text-[17px] font-medium text-[#f6ead0]">Countdown</p>
      <div className="mt-4 flex gap-2.5" role="timer" aria-label="Time until the wedding">
        <Tile value={days} label="Days" />
        <Tile value={hours} label="Hours" />
        <Tile value={minutes} label="Minutes" />
        <Tile value={seconds} label="Seconds" />
      </div>
    </div>
  );
}
