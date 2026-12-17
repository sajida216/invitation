import { motion } from 'framer-motion';
import Palace from '../ui/Palace';
import { Reveal } from '../ui/Reveal';
import { invitation as inv } from '../../data/invitation';

export default function Venue() {
  const href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(inv.mapsQuery)}`;
  return (
    <section className="px-6 pt-28 text-center">
      <Reveal as="h2" className="font-serif text-[clamp(42px,12.5vw,54px)] font-medium italic leading-none text-wine">The venue</Reveal>
      <Reveal delay={0.1} className="mt-6 font-serif text-[clamp(23px,6.6vw,28px)] font-semibold text-wine">{inv.venueName}</Reveal>
      <Reveal delay={0.15} className="mx-auto mt-3 max-w-[20rem] font-sans text-[16.5px] leading-[1.6] text-ink-soft">{inv.venueAddress}</Reveal>

      <motion.div
        className="relative mx-auto mt-9 overflow-hidden rounded-[34px] border border-gold/25 bg-[#fbf6ee] px-5 pb-9 pt-10 shadow-[0_24px_40px_-20px_rgba(90,12,31,.3)]"
        initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Palace className="absolute inset-x-0 bottom-0 w-full" opacity={0.7} />
        <div className="relative flex flex-col items-center">
          <motion.div className="grid h-[72px] w-[72px] place-items-center rounded-full bg-wine text-gold-light shadow-[0_10px_20px_rgba(90,12,31,.35)]"
            animate={{ y: [0, -5, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s-7-6.2-7-11.2A7 7 0 0 1 19 9.8C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.6" r="2.6" />
            </svg>
          </motion.div>
          <motion.a href={href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="shine mt-10 inline-flex items-center gap-5 rounded-full bg-wine px-9 py-[18px] text-left font-sans text-[17px] font-semibold leading-tight text-[#f6ead0] shadow-[0_14px_26px_-8px_rgba(90,12,31,.55)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
              <path d="m21 3-9.5 18-2-7.5L2 11.5 21 3Z" />
            </svg>
            <span>Open in Google<br />Maps</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
