/**
 * A small generative wedding-style score (no audio files needed):
 * warm evolving pads + a soft plucked arpeggio, through a shimmering delay "reverb".
 * Progression in D major: D – A – Bm – G (I–V–vi–IV), each chord lasting 4 beats at 62 bpm.
 */
const N = (name) => {
  const m = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  const [, n, o] = name.match(/^([A-G]#?)(\d)$/);
  return 440 * 2 ** ((m[n] + (Number(o) + 1) * 12 - 69) / 12);
};
const CHORDS = [
  { pad: ['D3', 'A3', 'D4', 'F#4'], arp: ['D5', 'F#5', 'A5', 'F#5', 'D5', 'A4', 'F#5', 'A5'], bass: 'D2' },
  { pad: ['A2', 'E3', 'A3', 'C#4'], arp: ['E5', 'A5', 'C#6', 'A5', 'E5', 'C#5', 'A5', 'C#6'], bass: 'A1' },
  { pad: ['B2', 'F#3', 'B3', 'D4'], arp: ['D5', 'F#5', 'B5', 'F#5', 'D5', 'B4', 'F#5', 'B5'], bass: 'B1' },
  { pad: ['G2', 'D3', 'G3', 'B3'], arp: ['D5', 'G5', 'B5', 'G5', 'D5', 'B4', 'G5', 'B5'], bass: 'G1' },
];
const BEAT = 60 / 62;

export function createSynthScore() {
  let ctx, master, wet, timer, nextTime = 0, step = 0, running = false;

  const build = () => {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // shimmering reverb-ish bus: two feedback delays with a darkening filter
    wet = ctx.createGain(); wet.gain.value = 0.55; wet.connect(master);
    [[0.37, 0.42], [0.53, 0.38]].forEach(([t, fb]) => {
      const d = ctx.createDelay(1.5); d.delayTime.value = t;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2600;
      const g = ctx.createGain(); g.gain.value = fb;
      wet.connect(d); d.connect(f); f.connect(g); g.connect(d); f.connect(master);
    });
  };

  const env = (g, t, a, peak, hold, r) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + r);
  };

  const pad = (freq, t, dur) => {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = 0.4;
    const g = ctx.createGain(); lp.connect(g); g.connect(master); g.connect(wet);
    env(g, t, 1.8, 0.035, dur - 1.8, 2.8);
    [-7, 0, 7].forEach((c) => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq; o.detune.value = c;
      o.connect(lp); o.start(t); o.stop(t + dur + 3);
    });
  };

  const pluck = (freq, t, vel = 1) => {
    const g = ctx.createGain(); g.connect(master); g.connect(wet);
    env(g, t, 0.006, 0.085 * vel, 0, 1.6);
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2; // bell-ish overtone
    const g2 = ctx.createGain(); g2.gain.value = 0.35; o2.connect(g2); g2.connect(g);
    o.connect(g); o.start(t); o2.start(t); o.stop(t + 1.8); o2.stop(t + 1.8);
  };

  const bass = (freq, t, dur) => {
    const g = ctx.createGain(); g.connect(master);
    env(g, t, 0.4, 0.11, dur - 0.4, 1.4);
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq; o.connect(g); o.start(t); o.stop(t + dur + 1.6);
  };

  const schedule = () => {
    while (nextTime < ctx.currentTime + 1.2) {
      const bar = Math.floor(step / 8) % CHORDS.length, c = CHORDS[bar], i = step % 8;
      if (i === 0) { c.pad.forEach((n) => pad(N(n), nextTime, BEAT * 4)); bass(N(c.bass), nextTime, BEAT * 4); }
      pluck(N(c.arp[i]), nextTime, i % 4 === 0 ? 1 : 0.7 + Math.random() * 0.25);
      nextTime += BEAT / 2; step++;
    }
  };

  return {
    async start() {
      if (running) return;
      if (!ctx) build();
      await ctx.resume();
      running = true; nextTime = ctx.currentTime + 0.1; step = 0;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 4);
      timer = setInterval(schedule, 250); schedule();
    },
    /** warm rising chime — played as the seal ignites */
    swell() {
      if (!ctx) return;
      ['D5', 'A5', 'D6', 'F#6', 'A6'].forEach((n, i) => pluck(N(n), ctx.currentTime + i * 0.12, 1.3));
    },
    setMuted(m) {
      if (!ctx) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(m ? 0 : 0.9, ctx.currentTime + 0.8);
    },
    suspend() { ctx?.suspend(); },
    resume() { if (running) ctx?.resume(); },
  };
}
