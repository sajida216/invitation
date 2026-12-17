import { motion } from 'framer-motion';
import Flowers from '../ui/Flowers';
import { Reveal } from '../ui/Reveal';
import { DateBlock } from './WeddingDetails';
import Countdown from './Countdown';
import MonthCalendar from './MonthCalendar';
import { googleCalendarUrl } from '../../utils/calendar';
import { invitation as inv } from '../../data/invitation';

export default function WeddingCard() {
  const addToCalendar = () =>
    window.open(googleCalendarUrl({
      title: `${inv.groom} & ${inv.bride} — Wedding`,
      start: inv.date,
      location: `${inv.venueName}, ${inv.venueAddress}`,
      description: `You are invited to the wedding of ${inv.groom} & ${inv.bride}.`,
    }), '_blank', 'noopener,noreferrer');
  const goRsvp = () => document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <section className="relative px-[5.5%] pt-24">
      <motion.div
        className="wine-surface wine-inner-border relative rounded-[38px] px-6 pb-8 pt-24 text-center"
        initial={{ opacity: 0, y: 70, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Flowers className="-left-[9%] -top-[8.5%] w-[48%]" rotate={-4} delay={0.4} />

        <Reveal as="h2" className="font-serif text-[clamp(44px,13vw,58px)] font-medium italic leading-none text-gold-light">{inv.eventName}</Reveal>
        <Reveal delay={0.1} className="mt-3 font-sans text-[17px] text-[#e6d6c3]">{inv.venueName}</Reveal>

        <div className="mt-7"><DateBlock /></div>

        <div className="mx-auto my-8 h-px w-[88%] bg-white/15" />

        <Reveal><Countdown target={inv.date} /></Reveal>

        <Reveal className="mt-8"><MonthCalendar date={inv.date} /></Reveal>

        <Reveal delay={0.05} className="mt-7">
          <button type="button" onClick={addToCalendar}
            className="group inline-flex items-center gap-2.5 font-sans text-[16px] font-medium text-gold-light underline decoration-gold-light/60 underline-offset-[5px] transition hover:decoration-gold-light">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="transition group-hover:-translate-y-0.5">
              <rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M8 3v4M16 3v4M3.5 10h17M12 13.5v4M10 15.5h4" />
            </svg>
            Add to Calendar
          </button>
        </Reveal>

        <Reveal delay={0.1} className="mt-5">
          <motion.button type="button" onClick={goRsvp} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="shine w-full rounded-full bg-paper py-[17px] font-sans text-[17px] font-semibold text-wine shadow-[0_8px_20px_rgba(0,0,0,.25)]">
            Confirm attendance
          </motion.button>
        </Reveal>
      </motion.div>
    </section>
  );
}
