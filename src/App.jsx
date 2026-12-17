import { useEffect, useState } from 'react';
import EnvelopeIntro from './components/intro/EnvelopeIntro';
import Hero from './components/sections/Hero';
import ScratchDate from './components/sections/ScratchDate';
import WeddingDetails from './components/sections/WeddingDetails';
import OurMoment from './components/sections/OurMoment';
import WeddingCard from './components/sections/WeddingCard';
import Venue from './components/sections/Venue';
import Quote from './components/sections/Quote';
import Rsvp from './components/sections/Rsvp';
import Closing from './components/sections/Closing';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useMusic } from './hooks/useMusic';
import MusicButton from './components/ui/MusicButton';

export default function App() {
  // ?open skips the envelope (handy for previewing the page itself)
  const skip = new URLSearchParams(window.location.search).has('open');
  const [revealed, setRevealed] = useState(skip); // page starts animating in
  const [introDone, setIntroDone] = useState(skip); // envelope removed from the DOM
  useSmoothScroll(revealed);
  const music = useMusic();

  // the page is locked behind the sealed envelope
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('is-locked', !revealed);
    return () => document.body.classList.remove('is-locked');
  }, [revealed]);

  return (
    <>
      <div className="paper-bg" aria-hidden="true" />
      <main className="mx-auto w-full max-w-[480px] overflow-x-clip pb-16" aria-hidden={!revealed}>
        <Hero revealed={revealed} />
        <ScratchDate />
        <WeddingDetails />
        <OurMoment />
        <WeddingCard />
        <Venue />
        <Quote />
        <Rsvp />
        <Closing />
      </main>
      <MusicButton muted={music.muted} started={music.started} onToggle={music.toggle} show={revealed} />
      {!introDone && <EnvelopeIntro onTap={music.start} onBurst={music.swell} onReveal={() => setRevealed(true)} onDone={() => setIntroDone(true)} />}
    </>
  );
}
