/** Short synthesized sounds. Speech always uses the recorded clips in speech.ts. */
let context: AudioContext | null = null;
let hiss: AudioBuffer | null = null;

/** Call from a tap: iPad Safari keeps Web Audio suspended until then. */
export function unlockSfx() {
  context ??= new AudioContext();
  if (context.state !== 'running') void context.resume();
}

function envelope(start: number, length: number, volume: number, attack: number) {
  const gain = context!.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  gain.connect(context!.destination);
  return gain;
}

/** A note, sliding to `slide` when given. */
function tone(freq: number, at: number, length: number, volume: number, type: OscillatorType = 'sine', slide = freq) {
  if (context?.state !== 'running') return;
  const start = context.currentTime + at;
  const osc = context.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  osc.frequency.exponentialRampToValueAtTime(slide, start + length);
  osc.connect(envelope(start, length, volume, 0.02));
  osc.start(start);
  osc.stop(start + length + 0.05);
}

/** Filtered noise: wind, water, steam and bangs. */
function noise(from: number, to: number, at: number, length: number, volume: number, attack = 0.03) {
  if (context?.state !== 'running') return;
  if (!hiss) {
    hiss = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const start = context.currentTime + at;
  const source = context.createBufferSource();
  source.buffer = hiss;
  source.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.8;
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + length);
  source.connect(filter).connect(envelope(start, length, volume, attack));
  source.start(start);
  source.stop(start + length + 0.05);
}

const xylophone = (freq: number, at = 0) => {
  tone(freq, at, 0.45, 0.12);
  tone(freq * 4, at, 0.12, 0.03);
};

export const sfx = {
  tap: () => tone(660, 0, 0.09, 0.07),
  horn: () => {
    tone(370, 0, 0.55, 0.07, 'triangle');
    tone(466, 0, 0.55, 0.06, 'triangle');
  },
  /** Choo-choo! */
  choo: () => {
    for (const at of [0, 0.42]) {
      for (const f of [392, 494, 587]) tone(f, at, at ? 0.7 : 0.3, 0.045, 'triangle');
      noise(1800, 900, at, 0.28, 0.05);
    }
  },
  whoosh: () => noise(300, 2400, 0, 0.9, 0.16, 0.35),
  /** The points switching over to the chosen route. */
  points: () => {
    tone(392, 0, 0.12, 0.1, 'triangle');
    tone(587, 0.1, 0.25, 0.1, 'triangle');
  },
  light: () => {
    tone(1200, 0, 0.05, 0.08, 'square');
    [784, 988, 1319].forEach((f, i) => xylophone(f, 0.06 + i * 0.07));
  },
  splash: () => {
    noise(2600, 500, 0, 0.7, 0.2);
    sfx.bubbles();
  },
  bubbles: () => [420, 560, 480, 700].forEach((f, i) => tone(f, 0.1 + i * 0.11, 0.09, 0.07, 'sine', f * 1.7)),
  note: (step = 0) => xylophone(523 * 2 ** ([0, 4, 7, 12][step % 4] / 12)),
  brake: () => {
    tone(1500, 0, 0.6, 0.025, 'sawtooth', 700);
    noise(900, 300, 0.5, 0.6, 0.12);
  },
  elephant: () => {
    tone(330, 0, 0.35, 0.05, 'sawtooth', 740);
    tone(740, 0.33, 0.6, 0.05, 'sawtooth', 420);
  },
  whale: () => {
    tone(180, 0, 0.8, 0.12, 'sine', 420);
    tone(420, 0.75, 0.8, 0.1, 'sine', 240);
  },
  wind: () => noise(400, 900, 0, 2.2, 0.09, 0.9),
  sizzle: (step = 0) => {
    noise(3000, 4500, 0, 0.35, 0.09);
    tone(300 * 1.3 ** step, 0, 0.3, 0.1, 'triangle', 420 * 1.3 ** step);
  },
  boom: () => {
    tone(160, 0, 0.7, 0.3, 'sine', 45);
    noise(1200, 200, 0, 0.6, 0.3, 0.01);
    [2093, 2637, 3136, 2349].forEach((f, i) => tone(f, 0.05 + i * 0.07, 0.3, 0.05));
  },
  jump: () => {
    tone(260, 0, 0.6, 0.14, 'triangle', 1040);
    noise(400, 3000, 0.1, 1.2, 0.1, 0.5);
  },
  snore: () => {
    noise(180, 320, 0, 0.9, 0.12, 0.5);
    tone(620, 1.1, 0.7, 0.025, 'sine', 380);
  },
  tiptoe: () => [330, 392].forEach((f, i) => tone(f, i * 0.16, 0.12, 0.09, 'triangle')),
  /** Waking up with a friendly yawn. */
  yawn: () => tone(150, 0, 1, 0.12, 'sawtooth', 300),
  /** Countdown beeps, then lift-off. */
  blast: (step = 0) => {
    if (step < 2) return tone([440, 554][step], 0, 0.3, 0.12, 'triangle');
    tone(90, 0, 2.4, 0.22, 'sawtooth', 260);
    noise(200, 2600, 0, 2.8, 0.3, 0.25);
  },
  /** Crunch, crunch. */
  crunch: () => {
    for (const at of [0, 0.13, 0.3]) noise(2400, 900, at, 0.11, 0.28, 0.005);
    tone(150, 0, 0.18, 0.16, 'square', 70);
  },
  pop: () => {
    noise(1800, 500, 0, 0.12, 0.35, 0.003);
    tone(700, 0, 0.1, 0.2, 'square', 160);
    [1047, 1319, 1568].forEach((f, i) => xylophone(f, 0.12 + i * 0.07));
  },
  /** A balloon that is not the one: a rubbery squeak. */
  boing: () => tone(300, 0, 0.3, 0.1, 'triangle', 520),
  /** One puff of breath; the balloon answers a little higher each time. */
  puff: (step = 0) => {
    noise(500, 1100, 0, 0.6, 0.22, 0.12);
    tone(260 * 1.25 ** step, 0.15, 0.5, 0.08, 'sine', 420 * 1.25 ** step);
  },
  moo: () => {
    tone(165, 0, 1.2, 0.09, 'sawtooth', 118);
    tone(330, 0, 1.2, 0.05, 'triangle', 236);
  },
  baa: () => {
    for (let i = 0; i < 9; i++) tone(430 - i * 9, i * 0.085, 0.1, 0.07, 'sawtooth', 390 - i * 9);
  },
  oink: () => {
    for (const at of [0, 0.32]) {
      noise(700, 420, at, 0.22, 0.22, 0.02);
      tone(210, at, 0.2, 0.07, 'sawtooth', 330);
    }
  },
  /** Two couplers locking. */
  clunk: () => {
    noise(1400, 500, 0.35, 0.1, 0.4, 0.003);
    tone(140, 0.35, 0.25, 0.3, 'square', 60);
    [1568, 2093].forEach((f, i) => xylophone(f, 0.5 + i * 0.09));
  },
  /** A heavy push; the engine works a little harder each time. */
  heave: (step = 0) => {
    noise(140, 260, 0, 1.1, 0.4, 0.2);
    tone(80 * 1.15 ** step, 0, 1, 0.16, 'sawtooth', 130 * 1.15 ** step);
  },
  /** A machine says hello. */
  honk: () => [0, 0.2].forEach((at) => { tone(294, at, 0.15, 0.09, 'square'); tone(370, at, 0.15, 0.06, 'square'); }),
  dig: (step = 0) => {
    tone(70 + step * 12, 0, 0.7, 0.16, 'sawtooth', 110 + step * 12);
    noise(500, 180, 0.25, 0.5, 0.4, 0.05);
  },
  dump: () => {
    [0, 0.3, 0.6].forEach((at) => tone(988, at, 0.16, 0.06, 'square'));
    for (let i = 0; i < 9; i++) noise(420 - i * 25, 120, 0.8 + i * 0.12, 0.3, 0.32, 0.01);
  },
  boat: () => {
    tone(140, 0, 1.3, 0.14, 'triangle');
    tone(210, 0, 1.3, 0.07, 'triangle');
  },
  /** Up it goes; the bang comes when it opens. */
  launch: () => {
    tone(300, 0, 0.6, 0.08, 'sine', 1700);
    noise(900, 260, 0.6, 0.9, 0.34, 0.01);
    [1568, 2093, 2637, 2093].forEach((f, i) => tone(f, 0.68 + i * 0.07, 0.35, 0.05));
  },
  show: (step = 0) => {
    if (step < 2) return tone([440, 554][step], 0, 0.3, 0.12, 'triangle');
    for (let i = 0; i < 4; i++) {
      noise(1000, 160, 0.1 + i * 0.4, 0.8, 0.34, 0.01);
      [1568, 2093, 2637].forEach((f, k) => tone(f, 0.15 + i * 0.4 + k * 0.06, 0.3, 0.035));
    }
  },
  water: () => noise(1500, 1100, 0, 0.5, 0.1, 0.1),
  stamp: () => {
    tone(120, 0, 0.3, 0.32, 'sine', 55);
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.12 + i * 0.1, 0.45, 0.1, 'triangle'));
  },
  firework: () => {
    tone(500, 0, 0.25, 0.05, 'sine', 1400);
    noise(900, 300, 0.25, 0.45, 0.18, 0.01);
    [1568, 2093, 2637].forEach((f, i) => tone(f, 0.3 + i * 0.06, 0.3, 0.035));
  },
  clapping: () => {
    for (let i = 0; i < 26; i++) noise(1500, 1300, i * 0.09 + Math.random() * 0.05, 0.05, 0.06, 0.004);
  },
};
