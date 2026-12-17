import { motion } from 'framer-motion';
import { monthGrid } from '../../utils/calendar';

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function MonthCalendar({ date }) {
  const cells = monthGrid(date);
  const month = date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  return (
    <div className="rounded-[34px] bg-paper-deep px-5 pb-6 pt-7 text-wine shadow-[inset_0_0_0_1px_rgba(255,255,255,.4)]">
      <h3 className="text-center font-serif text-[clamp(26px,7.4vw,32px)] font-medium italic">{month}</h3>
      <div className="mt-5 grid grid-cols-7 border-b border-wine/15 pb-3 text-center font-sans text-[13px] text-ink-soft">
        {DOW.map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-y-1 text-center font-sans text-[18px]">
        {cells.map((d, i) => (
          <div key={i} className="grid h-[44px] place-items-center">
            {d && (d === date.getDate() ? (
              <motion.span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-wine font-semibold text-paper shadow-[0_6px_14px_rgba(90,12,31,.35)]"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.5 }}>
                {d}
              </motion.span>
            ) : <span>{d}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
