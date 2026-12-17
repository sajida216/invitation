import { motion } from 'framer-motion';
import WaxSeal from '../ui/WaxSeal';
import { Reveal } from '../ui/Reveal';
import { invitation as inv } from '../../data/invitation';

/** Date block shared by both burgundy cards: "Sunday 10:00 AM  /  27 | December 2026". */
export function DateBlock({ delay = 0 }) {
  return (
    <Reveal delay={delay} className="flex flex-col items-center">
      <div className="flex items-center gap-8 font-sans text-[17px] font-medium text-[#f6ead0]">
        <span>Sunday</span><span>10:00 AM</span>
      </div>
      <div className="mt-4 flex items-center gap-6">
        <span className="font-serif text-[clamp(64px,19vw,84px)] font-normal leading-none text-gold-light">27</span>
        <span className="h-16 w-px bg-gold/40" />
        <span className="flex flex-col text-left">
          <span className="font-serif text-[clamp(26px,7.6vw,32px)] italic text-gold-light">December</span>
          <span className="mt-1 font-sans text-[15px] tracking-[0.34em] text-[#d8c7b7]/80">2026</span>
        </span>
      </div>
    </Reveal>
  );
}

export default function WeddingDetails() {
  return (
    <section id="details" className="px-[5.5%] pt-2">
      <motion.div
        className="wine-surface wine-inner-border relative rounded-[38px] px-7 pb-12 pt-9 text-center"
        initial={{ opacity: 0, y: 70, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Reveal y={-20} className="mx-auto w-fit">
          <WaxSeal size={84} />
        </Reveal>

        <h2 className="mt-3 font-serif text-[clamp(36px,10.5vw,46px)] font-medium italic text-gold-light">
          <Reveal as="span" className="inline-block" delay={0.1}>Wedding details</Reveal>
        </h2>

        <Reveal delay={0.1} className="mt-9 grid grid-cols-2 gap-0 text-center">
          <div className="border-r border-white/15 px-3">
            <p className="font-sans text-[14px] text-[#d8c7b7]/80">Groom's family</p>
            <p className="mt-3 font-serif text-[clamp(18px,5.2vw,22px)] font-semibold leading-snug text-[#f4e7cf]">{inv.groomFamily}</p>
          </div>
          <div className="px-3">
            <p className="font-sans text-[14px] text-[#d8c7b7]/80">Bride's family</p>
            <p className="mt-3 font-serif text-[clamp(18px,5.2vw,22px)] font-semibold leading-snug text-[#f4e7cf]">{inv.brideFamily}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-[19rem]">
          <p className="font-serif text-[clamp(22px,6.4vw,29px)] italic leading-[1.28] text-[#f1e3c8]">{inv.invitationText}</p>
        </Reveal>

        <div className="mt-10 flex flex-col items-center">
          <Reveal className="font-script text-[clamp(50px,15vw,66px)] leading-none text-[#f4e7cf]">{inv.groom}</Reveal>
          <Reveal delay={0.05} className="mt-1 font-sans text-[15px] text-[#d8c7b7]/90">The groom</Reveal>
          <Reveal delay={0.1} className="my-3 font-script text-[30px] text-gold">&amp;</Reveal>
          <Reveal className="font-script text-[clamp(54px,16.5vw,72px)] leading-none text-[#f4e7cf]">{inv.bride}</Reveal>
          <Reveal delay={0.05} className="mt-1 font-sans text-[15px] text-[#d8c7b7]/90">The bride</Reveal>
        </div>

        <div className="mx-auto my-9 h-px w-[88%] bg-white/15" />

        <Reveal><p className="font-sans text-[19px] font-semibold text-[#f6ead0]">{inv.eventName}</p></Reveal>
        <div className="mt-3"><DateBlock /></div>
      </motion.div>
    </section>
  );
}
