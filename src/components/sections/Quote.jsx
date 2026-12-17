import { Reveal } from '../ui/Reveal';
import Flowers from '../ui/Flowers';
import { invitation as inv } from '../../data/invitation';

export default function Quote() {
  return (
    <section className="relative px-6 pt-28 text-center">
      <Reveal as="p" dir="rtl" lang="ar" className="font-arabic text-[clamp(38px,11vw,46px)] font-bold leading-[1.5] text-wine">{inv.quoteArabic}</Reveal>
      <Reveal delay={0.15} className="mt-3 font-serif text-[clamp(21px,6vw,26px)] italic text-ink-soft">{inv.quoteEnglish}</Reveal>
      <Reveal delay={0.25} className="mt-5 font-sans text-[14px] font-semibold uppercase tracking-[0.28em] text-[#a98a4b]">— {inv.quoteSource}</Reveal>
      <Flowers className="-left-[14%] top-[78%] w-[36%]" rotate={30} delay={0.3} />
    </section>
  );
}
