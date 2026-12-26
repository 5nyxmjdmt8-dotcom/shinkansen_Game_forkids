/** Short synthesized sounds. Speech always uses the recorded clips in speech.ts. */
let context: AudioContext | null = null;

/** Call from a tap: iPad Safari keeps Web Audio suspended until then. */
export function unlockSfx() {
  context ??= new AudioContext();
  if (context.state !== 'running') void context.resume();
}

function tone(freq: number, at: number, length: number, volume: number, type: OscillatorType = 'sine') {
  if (!context || context.state !== 'running') return;
  const start = context.currentTime + at;
  const osc = context.createOscillator();
  const gain = context.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(context.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

export const sfx = {
  tap: () => tone(660, 0, 0.09, 0.07),
  horn: () => {
    tone(370, 0, 0.55, 0.07, 'triangle');
    tone(466, 0, 0.55, 0.06, 'triangle');
  },
  pop: (step = 0) => tone(523 * 2 ** (step / 6), 0, 0.2, 0.12),
  star: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.45, 0.1, 'triangle')),
};
