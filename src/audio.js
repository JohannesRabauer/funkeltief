// Funkeltief – tiny synthesized sound effects and a gentle generated lullaby.
let ac = null, master = null, musicGain = null;
export const audio = { sound: true, music: true };
let musicTimer = null, step = 0, root = 0;

function ensure() {
  if (ac) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ac = new AC();
  master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination);
  musicGain = ac.createGain(); musicGain.gain.value = 0.16; musicGain.connect(ac.destination);
  return true;
}
export function unlockAudio() { if (ensure() && ac.state === 'suspended') ac.resume(); startMusic(); }

function tone(freq, dur, type = 'sine', vol = 0.3, slide = 0, delay = 0, out = master) {
  const t0 = ac.currentTime + delay;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + dur + 0.02);
}
const last = {};
export function sfx(name) {
  if (!audio.sound || !ensure() || ac.state !== 'running') return;
  const now = ac.currentTime;
  if (last[name] && now - last[name] < 0.045) return;
  last[name] = now;
  switch (name) {
    case 'hit': tone(220 + Math.random() * 60, 0.08, 'square', 0.12, 0.5); break;
    case 'crit': tone(520, 0.1, 'square', 0.16, 0.5); tone(780, 0.12, 'triangle', 0.16, 1.2, 0.03); break;
    case 'shoot': tone(640 + Math.random() * 80, 0.07, 'triangle', 0.1, 0.6); break;
    case 'swing': tone(300, 0.07, 'sawtooth', 0.05, 0.4); break;
    case 'poof': tone(380, 0.14, 'sine', 0.2, 2.2); break;
    case 'hurt': tone(160, 0.16, 'sawtooth', 0.14, 0.6); break;
    case 'gold': tone(1200, 0.06, 'square', 0.07); tone(1600, 0.09, 'square', 0.07, 1, 0.05); break;
    case 'item': tone(660, 0.09, 'triangle', 0.18); tone(880, 0.09, 'triangle', 0.18, 1, 0.08); tone(1320, 0.16, 'triangle', 0.18, 1, 0.16); break;
    case 'potion': tone(420, 0.2, 'sine', 0.2, 1.8); break;
    case 'skill': tone(500, 0.16, 'triangle', 0.16, 1.6); break;
    case 'ui': tone(700, 0.05, 'square', 0.06); break;
    case 'no': tone(180, 0.1, 'square', 0.08); break;
    case 'chest': tone(392, 0.1, 'triangle', 0.2); tone(523, 0.1, 'triangle', 0.2, 1, 0.09); tone(784, 0.2, 'triangle', 0.2, 1, 0.18); break;
    case 'level': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.22, 1, i * 0.1)); break;
    case 'boss': tone(110, 0.5, 'sawtooth', 0.2, 0.7); tone(82, 0.6, 'sawtooth', 0.2, 0.7, 0.15); break;
    case 'win': [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, 0.3, 'triangle', 0.22, 1, i * 0.12)); break;
    case 'sleep': [523, 440, 349, 262].forEach((f, i) => tone(f, 0.3, 'sine', 0.2, 1, i * 0.16)); break;
    case 'stairs': tone(330, 0.12, 'triangle', 0.16, 0.7); tone(247, 0.2, 'triangle', 0.16, 0.7, 0.1); break;
  }
}

// lullaby: pentatonic arpeggio with a soft bass, key depends on the place
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16];
const PATTERN = [0, 2, 4, 5, 4, 2, 3, 1, 0, 3, 5, 6, 5, 3, 2, 1];
export function setMusicKey(k) { root = k; }
function startMusic() {
  if (musicTimer || !ac) return;
  musicTimer = setInterval(() => {
    if (!audio.music || ac.state !== 'running' || document.hidden) return;
    const base = 196 * Math.pow(2, root / 12);
    const n = SCALE[PATTERN[step % PATTERN.length]];
    tone(base * Math.pow(2, n / 12), 0.9, 'sine', 0.5, 1, 0, musicGain);
    if (step % 4 === 0) tone((base / 2) * Math.pow(2, SCALE[(step / 4) % 3 === 1 ? 2 : 0] / 12), 1.6, 'triangle', 0.5, 1, 0, musicGain);
    step++;
  }, 420);
}
