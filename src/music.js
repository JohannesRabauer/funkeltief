// Glimmerdeep – the music. Every place and every guardian has its own piece, played live from the little scores below.
// A score is a row of sixteenth notes: 0-9 and a-e are steps of the scale, '.' is a rest, 'x' a beat. Voices may have different lengths.
const MIN = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10], PHR = [0, 1, 3, 5, 7, 8, 10], LYD = [0, 2, 4, 6, 7, 9, 11], HAR = [0, 2, 3, 5, 7, 8, 11];
export const THEMES = {
  title: { bpm: 58, bar: 16, root: 110, scale: MIN, chords: [0, -4, 3, -2], pad: 0.5, bell: '0...4...7.......|4...2...1.......|2...4...9.......|8...7...4.......', bass: '0...............' },
  town: { bpm: 78, bar: 16, root: 146.8, scale: DOR, chords: [0, -2, 3, 0], pad: 0.22, pluck: '0.2.4.7.4.2.4...', bass: '0.......4.......', bell: '............9.7.|................|7...8...9.....7.|................' },
  town1: { bpm: 70, bar: 16, root: 130.8, scale: MIN, chords: [0, 3, -2, -5], pad: 0.28, pluck: '0..4..7..4..2...', bass: '0.........0.....', bell: '................|....7...6...4...|................|....2...4.......' },
  cellar: { bpm: 52, bar: 16, root: 103.8, scale: MIN, chords: [0, 0, -4, -2], pad: 0.55, bell: '0..............3|......2.........|....5.......1...|2...............', bass: '0...........0...', drip: 0.07 },
  grotto: { bpm: 66, bar: 16, root: 123.5, scale: LYD, chords: [0, 2, 0, -1], pad: 0.34, bell: '0..4..8..6..4...|1..4..9..8..5...', bass: '0.........4.....', bubble: 0.12 },
  mines: { bpm: 90, bar: 16, root: 98, scale: PHR, chords: [0, 0, 1, 0], pad: 0.3, bass: '0..0..0.0..0..1.', clank: 'x.......x...x...|x.......x.x.....', drum: 'x.........x.....', bell: '................|..4...3...1.....|................|..7...5...3.....' },
  library: { bpm: 96, bar: 12, root: 130.8, scale: HAR, chords: [0, 5, 7, 0], pad: 0.26, bass: '0...........', pluck: '....2...4...', bell: '7...6...4...|5.......2...|6...4...1...|2...........' },
  castle: { bpm: 72, bar: 16, root: 87.3, scale: MIN, chords: [0, -4, -2, 0], pad: 0.6, drum: 'x...x.x.x...x...', bass: '0.......0.......', horn: '0.......4...3...|2.......1.......|4.......7...6...|4...............' },
  // the guardians
  boss0: { bpm: 126, bar: 16, root: 103.8, scale: MIN, chords: [0, 0, -4, -2], drive: '0.00.00.0.00.003', drum: 'x...x...x..xx...', snare: '....x.......x...', horn: '0.......3.2.....|0.......5.4.....', pad: 0.2 },
  boss1: { bpm: 112, bar: 16, root: 92.5, scale: PHR, chords: [0, 1, 0, -2], drive: '0..0..0.1..0..0.', drum: 'x.....x.x.....x.', snare: '....x..x....x..x', bell: '7.6.4.6.7.8.7.4.|7.6.4.3.1.......', pad: 0.24 },
  boss2: { bpm: 138, bar: 16, root: 98, scale: PHR, chords: [0, 0, 3, 1], drive: '00.00.00.00.0010', drum: 'x...x...x...x...', snare: '..x...x...x...x.', clank: 'x..x..x.x..x..x.', horn: '7...5...4...1...|0...............', pad: 0.16 },
  boss3: { bpm: 152, bar: 12, root: 110, scale: HAR, chords: [0, 5, -1, 0], drive: '0...4...4...', drum: 'x...........', snare: '....x...x...', bell: '7.8.7.6.4.6.|7...b...9...|8.9.8.6.5.6.|7...........', pad: 0.24 },
  boss4: { bpm: 120, bar: 16, root: 87.3, scale: MIN, chords: [0, -4, 3, -2], drive: '0.000.000.000.00', drum: 'x..xx...x..xx.x.', snare: '....x.......x.xx', horn: '0...2...4.......|7.....6.4.......|5...4...2.......|1.......4.......', pad: 0.42 },
};
const NOTE = '0123456789abcde';
const parts = (t) => (t.p ||= Object.fromEntries(Object.entries(t).filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, v.replace(/\|/g, '')])));

/** out: where the sound goes. Returns play(theme, step, at): puts one sixteenth note of the piece at time `at`. */
export function band(ac, out) {
  let buf = null;
  const env = (at, vol, dur, up = 0.01) => { const g = ac.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol, at + up); g.gain.exponentialRampToValueAtTime(0.0001, at + dur); g.connect(out); return g; };
  const osc = (type, f, at, dur, to, det = 0) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, at); o.detune.value = det; o.connect(to); o.start(at); o.stop(at + dur + 0.05); return o; };
  const low = (f, to) => { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = f; q.connect(to); return q; };
  const hiss = (at, dur, vol, type, f) => { if (!buf) { buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), q = ac.createBiquadFilter(); s.buffer = buf; q.type = type; q.frequency.value = f; s.connect(q); q.connect(env(at, vol, dur, 0.002)); s.start(at, Math.random() * 0.5); s.stop(at + dur + 0.02); };
  const V = {
    bell: (f, at) => { const g = env(at, 0.26, 2.2); osc('sine', f * 2, at, 2.2, g); osc('sine', f * 4.02, at, 0.9, env(at, 0.05, 0.9)); },
    pluck: (f, at) => { osc('triangle', f, at, 0.9, low(1800, env(at, 0.3, 0.9, 0.004))); },
    bass: (f, at) => { osc('triangle', f / 2, at, 1.3, env(at, 0.5, 1.3)); },
    drive: (f, at) => { const q = low(520, env(at, 0.34, 0.2, 0.005)); osc('sawtooth', f / 2, at, 0.2, q, -5); osc('sawtooth', f / 2, at, 0.2, q, 6); },
    horn: (f, at) => { const q = low(900, env(at, 0.24, 1.5, 0.08)); osc('sawtooth', f, at, 1.5, q, -7); osc('sawtooth', f, at, 1.5, q, 5); osc('sawtooth', f / 2, at, 1.5, q); },
    drum: (f, at) => { const o = osc('sine', 120, at, 0.3, env(at, 0.7, 0.3, 0.003)); o.frequency.exponentialRampToValueAtTime(42, at + 0.16); },
    snare: (f, at) => hiss(at, 0.14, 0.26, 'bandpass', 1700),
    clank: (f, at) => { osc('square', 840, at, 0.16, env(at, 0.05, 0.16, 0.002)); osc('triangle', 1290, at, 0.3, env(at, 0.09, 0.3, 0.002)); },
  };
  return (t, step, at) => {
    const bar = Math.floor(step / t.bar), k = step % t.bar, chord = t.chords[bar % t.chords.length], len = 15 / t.bpm;
    const freq = (n) => t.root * 2 ** ((chord + t.scale[n % 7] + 12 * Math.floor(n / 7)) / 12);
    if (k === 0 && t.pad) { const d = len * t.bar; for (const n of [0, 2, 4]) { const g = ac.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(t.pad * (n ? 0.3 : 0.5), at + d * 0.4); g.gain.linearRampToValueAtTime(0.0001, at + d * 1.15); g.connect(out); const q = low(460, g); osc('sawtooth', freq(n) / 2, at, d * 1.15, q, -6); osc('sawtooth', freq(n) / 2, at, d * 1.15, q, 5); } }
    const p = parts(t); for (const v in p) { const c = p[v][step % p[v].length]; if (c !== '.' && V[v]) V[v](c === 'x' ? 0 : freq(NOTE.indexOf(c)), at); }
    if (t.drip && Math.random() < t.drip) { const f = 1300 + Math.random() * 900, o = osc('sine', f, at, 0.14, env(at, 0.1, 0.14, 0.003)); o.frequency.exponentialRampToValueAtTime(f * 1.5, at + 0.1); }
    if (t.bubble && Math.random() < t.bubble) { const f = 280 + Math.random() * 260, o = osc('sine', f, at, 0.16, env(at, 0.13, 0.16, 0.01)); o.frequency.exponentialRampToValueAtTime(f * 2.2, at + 0.14); }
  };
}
