import { Reveal } from '../ui/Reveal';
import Palace from '../ui/Palace';
import { invitation as inv } from '../../data/invitation';

export default function Closing() {
  return (
    <section className="relative overflow-hidden px-8 pt-28 text-center">
      <Reveal as="p" className="mx-auto max-w-[21rem] font-serif text-[clamp(23px,6.6vw,29px)] italic leading-[1.4] text-wine">{inv.closing}</Reveal>

      <Reveal delay={0.1} className="mx-auto mt-10 flex max-w-[20rem] items-center gap-4">
        <span className="h-px flex-1 bg-gold/40" /><span className="text-[15px] text-gold">♥</span><span className="h-px flex-1 bg-gold/40" />
      </Reveal>

      <Reveal delay={0.15} className="mt-6 font-serif text-[19px] italic text-ink-soft">With love</Reveal>
      <Reveal delay={0.2} className="mt-3 font-script text-[clamp(46px,14vw,62px)] leading-none text-wine">
        {inv.groom} <span className="text-[0.55em] text-gold">&amp;</span> {inv.bride}
      </Reveal>
      <Reveal delay={0.25} className="mt-6 font-sans text-[17px] tracking-[0.32em] text-ink-soft">2026 <span className="tracking-normal">♡</span></Reveal>

      <Reveal delay={0.3} y={50} className="mt-10 -mb-2">
        <Palace className="mx-auto w-full" opacity={0.6} />
      </Reveal>
    </section>
  );
}
