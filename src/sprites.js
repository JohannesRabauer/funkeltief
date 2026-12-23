// Funkeltief – everything is drawn with canvas shapes, no image files.
// All sprites are drawn with the origin at the feet.
import { INK, ACTS } from './data.js';

export const TW = 64, TH = 32, WH = 38, LOW = 10;
export const iso = (x, y) => [(x - y) * 32, (x + y) * 16];
const TAU = Math.PI * 2;

function E(c, x, y, rx, ry, fill, stroke = INK, lw = 2) {
  c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function P(c, pts, fill, stroke = INK, lw = 2, close = true) {
  c.beginPath(); c.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  if (close) c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
}
function RR(c, x, y, w, h, r, fill, stroke = INK, lw = 2) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function star(c, x, y, r, fill, stroke = INK, n = 5, rot = 0) {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath(); c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.5; c.stroke(); }
}
function eyes(c, x, y, gap, grumpy, s = 2.2) {
  E(c, x - gap, y, s, s * 1.15, INK, null); E(c, x + gap, y, s, s * 1.15, INK, null);
  E(c, x - gap + 0.6, y - 0.8, s * 0.35, s * 0.35, '#fff', null); E(c, x + gap + 0.6, y - 0.8, s * 0.35, s * 0.35, '#fff', null);
  if (grumpy) { P(c, [x - gap - 3.5, y - 5.5, x - gap + 2.5, y - 3], null, INK, 2, false); P(c, [x + gap + 3.5, y - 5.5, x + gap - 2.5, y - 3], null, INK, 2, false); }
}
export function shadow(c, r) { E(c, 0, 0, r, r * 0.45, 'rgba(10,10,40,0.28)', null); }
function crown(c, x, y, s = 1) { P(c, [x - 8 * s, y, x - 9 * s, y - 9 * s, x - 4 * s, y - 5 * s, x, y - 11 * s, x + 4 * s, y - 5 * s, x + 9 * s, y - 9 * s, x + 8 * s, y], '#ffd84d'); }

// ---------------------------------------------------------------- tiles
function cv(w, h) { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
export function makeTiles(pal) {
  const floor = [];
  for (let v = 0; v < 4; v++) {
    const k = cv(66, 34), c = k.getContext('2d');
    P(c, [33, 0, 66, 17, 33, 34, 0, 17], v % 2 ? pal.f2 : pal.f1, 'rgba(0,0,30,0.10)', 1);
    if (v === 2) { E(c, 24, 16, 3, 1.6, pal.deco, null); E(c, 40, 21, 2, 1.1, pal.deco, null); }
    if (v === 3) { P(c, [20, 14, 28, 18, 26, 22], null, 'rgba(0,0,30,0.16)', 1, false); E(c, 44, 15, 2.4, 1.3, pal.deco, null); }
    floor.push(k);
  }
  const block = (h) => {
    const wall = cv(66, 34 + h), c = wall.getContext('2d');
    P(c, [0, 17, 33, 34, 33, 34 + h, 0, 17 + h], pal.wl, INK, 1.5);
    P(c, [33, 34, 66, 17, 66, 17 + h, 33, 34 + h], pal.wr, INK, 1.5);
    P(c, [33, 0, 66, 17, 33, 34, 0, 17], pal.wt, INK, 1.5);
    if (h > 20) { P(c, [8, 17 + h * 0.45, 33, 34 + h * 0.45], null, 'rgba(0,0,30,0.18)', 1, false); P(c, [33, 34 + h * 0.45, 58, 17 + h * 0.45 + 4], null, 'rgba(0,0,30,0.18)', 1, false); }
    P(c, [33, 4, 58, 17, 33, 30, 8, 17], null, 'rgba(255,255,255,0.14)', 1.5);
    return wall;
  };
  // tall walls stand behind the floor, low ones in front of it so they never hide the room
  return { floor, wall: block(WH), low: block(LOW) };
}

// ---------------------------------------------------------------- heroes
const SKIN = '#ffd9b8';
const HERO = {
  necro: {
    body: '#7a4fc0', shoe: '#3b2a66',
    pre(c) { E(c, -1, -34, 14, 13, '#5b3a99'); },
    hat(c) { E(c, 0, -46, 4, 3.6, '#fff'); E(c, -1.3, -46.3, 0.9, 0.9, INK, null); E(c, 1.3, -46.3, 0.9, 0.9, INK, null); },
    weapon(c) { P(c, [0, 0, 0, -18], null, INK, 5, false); P(c, [0, 0, 0, -18], null, '#f4f0e0', 2.5, false); E(c, -2, -19, 2.4, 2.4, '#f4f0e0'); E(c, 2, -19, 2.4, 2.4, '#f4f0e0'); },
  },
  knight: {
    body: '#c9ccd6', shoe: '#6b5140',
    pre(c) { P(c, [-8, -24, -15, -4, -2, -6], '#e05a4f'); },
    hat(c) { P(c, [-12, -35, -11, -46, 11, -46, 12, -35], '#9aa3b5'); P(c, [-14, -35, 14, -35], null, INK, 4, false); P(c, [-14, -35, 14, -35], null, '#c3cad8', 2, false); E(c, 0, -47, 3, 2, '#6b7386'); },
    weapon(c) { RR(c, -2.5, -22, 5, 20, 2, '#d9a066'); RR(c, -6, -4, 12, 3.5, 1.5, '#8a5a34'); },
    off(c) { E(c, -11, -15, 7, 7, '#aeb6c6'); E(c, -11, -15, 2, 2, '#6b7386'); },
  },
  monk: {
    body: '#f29a3a', shoe: '#a85e1c',
    pre(c) { P(c, [-10, -36, -18, -32, -17, -38], '#e0443a'); },
    hat(c) { P(c, [-11.5, -38, 11.5, -38], null, INK, 5.5, false); P(c, [-11.5, -38, 11.5, -38], null, '#e0443a', 3, false); },
    weapon(c) { E(c, 0, 0, 5, 5, '#fff'); P(c, [-3, -2, 3, 2], null, '#d0d0d8', 1.5, false); },
    off(c) { E(c, -10, -15, 4.5, 4.5, '#fff'); },
  },
  sorc: {
    body: '#3f7fe0', shoe: '#27407a',
    pre(c) { E(c, -3, -30, 13, 13, '#f7c45a'); },
    hat(c) { P(c, [-12, -40, 2, -62, 12, -40], '#2f62c0'); E(c, 0, -40, 16, 4.5, '#2f62c0'); star(c, 1, -49, 4, '#ffe14d', null); },
    weapon(c, t) { P(c, [0, 0, 0, -17], null, INK, 4.5, false); P(c, [0, 0, 0, -17], null, '#c98a52', 2, false); star(c, 0, -20, 6, '#ffe14d', INK, 5, t * 2); },
  },
  shifter: {
    body: '#58b368', shoe: '#2f6b3a',
    pre(c) { E(c, -9, -43, 4.5, 4.5, '#2f3a4a'); E(c, 9, -43, 4.5, 4.5, '#2f3a4a'); E(c, 0, -34, 13.5, 12.5, '#3f9150'); },
    hat(c) { P(c, [0, -44, 5, -52, 9, -45], '#8fe07a'); },
    weapon(c) { P(c, [0, 4, 0, -20], null, INK, 4.5, false); P(c, [0, 4, 0, -20], null, '#8a5a34', 2, false); E(c, 3, -22, 5, 3, '#8fe07a'); },
  },
  rogue: {
    body: '#3fb8a0', shoe: '#5a3a28',
    pre(c) { P(c, [-9, -38, -20, -30, -16, -24, -8, -30], '#b5532e'); },
    hat(c) { P(c, [-12, -36, -9, -45, 9, -45, 12, -36], '#d9463a'); E(c, 6, -40, 1.4, 1.4, '#fff', null); E(c, -2, -42, 1.4, 1.4, '#fff', null); },
    weapon(c) { P(c, [0, 2, 0, -8, -5, -15], null, INK, 4.5, false); P(c, [0, -8, 5, -15], null, INK, 4.5, false); P(c, [0, 2, 0, -8, -5, -15], null, '#8a5a34', 2, false); P(c, [0, -8, 5, -15], null, '#8a5a34', 2, false); P(c, [-5, -15, 0, -11, 5, -15], null, '#e0443a', 1.5, false); },
  },
  ninja: {
    body: '#3a3f66', shoe: '#22253d', head: '#3a3f66',
    pre(c) { P(c, [-10, -38, -21, -36, -19, -42], '#e0443a'); P(c, [-10, -37, -20, -30, -17, -29], '#e0443a'); },
    hat(c) { RR(c, -8, -37, 17, 7, 3.5, SKIN, INK, 1.5); eyes(c, 2.5, -33.5, 4, false, 1.9); P(c, [-12, -40, 12, -40], null, '#e0443a', 3, false); },
    weapon(c) { RR(c, -1.5, -26, 3.5, 24, 1.5, '#e9d2a8'); RR(c, -4, -3, 8.5, 3, 1.5, '#22253d'); },
  },
};

export function drawHero(c, cls, o) {
  const t = o.t || 0, f = o.face || 1;
  const walk = o.moving ? Math.sin(t * 14) : 0;
  const bob = o.moving ? -Math.abs(walk) * 2 : Math.sin(t * 3) * 0.8;
  if (o.form === 'panda') return panda(c, o, walk, bob);
  if (o.form === 'fox') return fox(c, o, walk, bob);
  const C = HERO[cls];
  shadow(c, 13);
  c.save(); c.scale(f, 1);
  E(c, -5 + walk * 3, -3, 4.5, 3.5, C.shoe); E(c, 5 - walk * 3, -3, 4.5, 3.5, C.shoe);
  c.translate(0, bob);
  C.pre(c, t);
  if (C.off) C.off(c, t);
  E(c, 0, -15, 10.5, 11, C.body);
  P(c, [-9.5, -12, 9.5, -12], null, 'rgba(0,0,30,0.25)', 2, false);
  E(c, 0, -33, 12, 11, C.head || SKIN);
  if (!C.head) { eyes(c, 3, -33, 4.2, false); E(c, -4.5, -29, 2.2, 1.4, 'rgba(255,120,120,0.5)', null); E(c, 9, -29, 2.2, 1.4, 'rgba(255,120,120,0.5)', null); }
  C.hat(c, t);
  const sw = o.atk > 0 ? Math.sin(o.atk * Math.PI) * 1.9 - 0.6 : Math.sin(t * 3) * 0.08;
  c.save(); c.translate(10, -17); c.rotate(sw); C.weapon(c, t); E(c, 0, 0, 3.4, 3.4, C.head ? C.body : SKIN); c.restore();
  c.restore();
}
function panda(c, o, walk, bob) {
  shadow(c, 18);
  c.save(); c.scale(o.face || 1, 1);
  E(c, -8 + walk * 3, -4, 7, 5, '#2f3a4a'); E(c, 8 - walk * 3, -4, 7, 5, '#2f3a4a');
  c.translate(0, bob);
  E(c, 0, -19, 16, 15, '#fff');
  E(c, -14, -20, 5.5, 8, '#2f3a4a');
  E(c, -9, -47, 5.5, 5.5, '#2f3a4a'); E(c, 9, -47, 5.5, 5.5, '#2f3a4a');
  E(c, 0, -38, 14, 12, '#fff');
  E(c, -2.5, -38, 4, 5, '#2f3a4a', null); E(c, 8, -38, 4, 5, '#2f3a4a', null);
  E(c, -2, -38.5, 1.6, 1.6, '#fff', null); E(c, 8.5, -38.5, 1.6, 1.6, '#fff', null);
  E(c, 4, -33, 2.2, 1.6, INK, null);
  const sw = o.atk > 0 ? Math.sin(o.atk * Math.PI) * 1.8 - 0.4 : 0.2;
  c.save(); c.translate(13, -22); c.rotate(sw); E(c, 0, -6, 6, 9, '#2f3a4a'); c.restore();
  c.restore();
}
function fox(c, o, walk, bob) {
  shadow(c, 14);
  c.save(); c.scale(o.face || 1, 1);
  c.translate(0, bob * 0.6);
  P(c, [-10, -12, -24, -22 + walk * 2, -20, -8], '#f2853a'); E(c, -22, -19 + walk * 2, 3.5, 3.5, '#fff');
  E(c, -6 + walk * 3, -3, 3.5, 3.5, '#7a4a2a'); E(c, 7 - walk * 3, -3, 3.5, 3.5, '#7a4a2a');
  E(c, 0, -11, 13, 8.5, '#f2853a');
  P(c, [4, -28, 7, -39, 12, -29], '#f2853a'); P(c, [12, -28, 17, -38, 19, -26], '#f2853a');
  E(c, 12, -21, 10, 8.5, '#f2853a');
  E(c, 15, -17.5, 6, 4, '#fff', null);
  eyes(c, 13, -23, 3.6, false, 1.9);
  E(c, 21, -19 + (o.atk > 0 ? 2 : 0), 1.8, 1.5, INK, null);
  c.restore();
}

// ---------------------------------------------------------------- creatures
const SHAPES = {
  puff(c, col, t, g) {
    for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + t; E(c, Math.cos(a) * 7, -10 + Math.sin(a) * 6, 5, 5, col, INK, 1.5); }
    E(c, 0, -10, 8, 7, col, null); eyes(c, 1, -11, 3.2, g, 1.8);
  },
  rat(c, col, t, g) {
    P(c, [-10, -6, -20, -10 + Math.sin(t * 6) * 3, -24, -4], null, '#e8a0a8', 2.5, false);
    E(c, -2, -9, 12, 9, col);
    E(c, 4, -24, 5, 5, '#f3b8c0'); E(c, 14, -24, 5, 5, '#f3b8c0');
    E(c, 9, -15, 9, 8, col); E(c, 17, -12, 2, 1.8, '#e8707a', INK, 1);
    eyes(c, 10, -17, 3.4, g, 1.8);
  },
  bat(c, col, t, g) {
    const w = Math.sin(t * 18) * 7;
    P(c, [-6, -20, -22, -26 - w, -18, -14, -12, -17], col); P(c, [6, -20, 22, -26 - w, 18, -14, 12, -17], col);
    P(c, [-6, -27, -5, -34, -1, -28], col); P(c, [6, -27, 5, -34, 1, -28], col);
    E(c, 0, -20, 8.5, 8, col); eyes(c, 0.5, -21, 3.2, g, 1.9);
    P(c, [-2, -16, -1, -13.5, 0, -16], '#fff', INK, 1);
  },
  spider(c, col, t, g) {
    for (let i = 0; i < 3; i++) { const k = Math.sin(t * 10 + i) * 2; P(c, [-6, -9, -15 - i * 2, -15 + i * 4 + k, -18 - i, -2 + i], null, INK, 2, false); P(c, [6, -9, 15 + i * 2, -15 + i * 4 - k, 18 + i, -2 + i], null, INK, 2, false); }
    E(c, 0, -10, 10.5, 8.5, col); eyes(c, 0.5, -11, 3.8, g, 2.3);
  },
  shroom(c, col, t, g) {
    const h = Math.abs(Math.sin(t * 5)) * 2;
    E(c, 0, -8 - h, 7.5, 8.5, '#f6ecd6'); eyes(c, 1, -8 - h, 3, g, 1.7);
    c.beginPath(); c.ellipse(0, -15 - h, 14, 11, 0, Math.PI, TAU); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    E(c, -6, -21 - h, 2.6, 2.2, '#fff', null); E(c, 5, -19 - h, 2, 1.8, '#fff', null); E(c, 1, -24 - h, 1.6, 1.4, '#fff', null);
  },
  blob(c, col, t, g) {
    const s = Math.sin(t * 5) * 1.5;
    c.beginPath(); c.ellipse(0, 0, 12 + s, 16 - s, 0, Math.PI, TAU); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    E(c, -5, -10 + s, 2.5, 1.6, 'rgba(255,255,255,0.6)', null); eyes(c, 1, -7, 3.6, g, 2);
  },
  beetle(c, col, t, g) {
    for (let i = -1; i <= 1; i++) P(c, [i * 5, -4, i * 7, 1 + Math.sin(t * 12 + i) * 1.5], null, INK, 2, false);
    E(c, -2, -10, 12, 9, col); P(c, [-2, -19, -2, -2], null, INK, 1.5, false);
    E(c, 10, -10, 6, 6, '#3a3040'); eyes(c, 11, -11, 2.4, g, 1.5);
    P(c, [12, -15, 16, -21], null, INK, 1.5, false); P(c, [9, -15, 10, -22], null, INK, 1.5, false);
  },
  crystal(c, col, t, g) {
    const b = Math.sin(t * 4) * 1;
    P(c, [0, -32 + b, 10, -20, 8, -2, -8, -2, -10, -20], col);
    P(c, [0, -32 + b, 0, -2], null, 'rgba(255,255,255,0.5)', 1.5, false); P(c, [-10, -20, 10, -20], null, 'rgba(255,255,255,0.4)', 1.5, false);
    eyes(c, 0.5, -13, 3.6, g, 1.9);
  },
  crab(c, col, t, g) {
    const k = Math.sin(t * 6) * 0.3;
    for (let i = -1; i <= 1; i += 2) { P(c, [i * 9, -6, i * 16, -1 + k * 4], null, INK, 2, false); P(c, [i * 6, -5, i * 11, 1 - k * 4], null, INK, 2, false); }
    for (let i = -1; i <= 1; i += 2) { c.save(); c.translate(i * 15, -18); c.rotate(i * (0.3 + k)); E(c, 0, 0, 6, 5, col); P(c, [i * 2, -4, i * 9, -7, i * 5, -1], col); c.restore(); }
    E(c, 0, -9, 13, 8, col);
    P(c, [-4, -15, -4, -21], null, INK, 2, false); P(c, [5, -15, 5, -21], null, INK, 2, false);
    E(c, -4, -22, 3, 3, '#fff'); E(c, 5, -22, 3, 3, '#fff'); E(c, -3.5, -22, 1.3, 1.3, INK, null); E(c, 5.5, -22, 1.3, 1.3, INK, null);
    if (g) { P(c, [-8, -27, -2, -25], null, INK, 2, false); P(c, [9, -27, 3, -25], null, INK, 2, false); }
  },
  book(c, col, t, g) {
    const f = Math.sin(t * 16) * 5;
    P(c, [0, -12, -14, -18 - f, -14, -30 - f, 0, -24], '#fbf6e6'); P(c, [0, -12, 14, -18 - f, 14, -30 - f, 0, -24], '#fbf6e6');
    P(c, [0, -11, -15, -16 - f, -15, -19 - f, 0, -13], col); P(c, [0, -11, 15, -16 - f, 15, -19 - f, 0, -13], col);
    eyes(c, 0, -19, 4.5, g, 1.8);
  },
  ghost(c, col, t, g) {
    const w = Math.sin(t * 6) * 1.5;
    c.beginPath(); c.moveTo(-11, -6); c.lineTo(-11, -22); c.arc(0, -22, 11, Math.PI, 0); c.lineTo(11, -6);
    c.lineTo(7, -9 + w); c.lineTo(3.5, -5 - w); c.lineTo(0, -9 + w); c.lineTo(-3.5, -5 - w); c.lineTo(-7, -9 + w); c.closePath();
    c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    eyes(c, 1, -22, 3.8, g, 2.1); E(c, 1, -15, 2, 2.5, INK, null);
  },
  sheep(c, col, t, g) {
    P(c, [-6, -5, -6, 0], null, INK, 3, false); P(c, [5, -5, 5, 0], null, INK, 3, false);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; E(c, -2 + Math.cos(a) * 9, -14 + Math.sin(a) * 6, 6, 6, col, INK, 1.5); }
    E(c, -2, -14, 10, 7, col, null);
    E(c, 11, -15, 6.5, 7, '#4a4458'); eyes(c, 12, -16, 2.6, g, 1.6); E(c, 6, -20, 3, 2, '#4a4458', INK, 1.5);
  },
  imp(c, col, t, g) {
    const w = Math.sin(t * 14) * 4;
    P(c, [-5, -14, -15, -20 - w, -11, -10], '#5a3a99'); P(c, [5, -14, 15, -20 - w, 11, -10], '#5a3a99');
    E(c, 0, -9, 7.5, 8, col);
    P(c, [-7, -25, -9, -33, -3, -28], '#f6ecd6'); P(c, [7, -25, 9, -33, 3, -28], '#f6ecd6');
    E(c, 0, -21, 9, 8, col); eyes(c, 0.5, -21, 3.4, g, 2); P(c, [-3, -16, 0, -14.5, 3, -16], null, INK, 1.5, false);
  },
  cloud(c, col, t, g) {
    const pts = [[-10, -18, 8], [0, -23, 10], [10, -18, 8], [-4, -14, 8], [6, -14, 8]];
    for (const [x, y, r] of pts) E(c, x, y, r, r, col, INK, 2);
    for (const [x, y, r] of pts) E(c, x, y, r - 1.2, r - 1.2, col, null);
    eyes(c, 0.5, -19, 4, g, 2.1);
    if (Math.sin(t * 3) > 0.6) P(c, [0, -8, -3, -3, 1, -3, -2, 3], null, '#ffe14d', 2.5, false);
  },
  pillow(c, col, t, g) {
    const h = Math.abs(Math.sin(t * 6)) * 2;
    RR(c, -12, -24 - h, 24, 22, 7, col);
    for (const [x, y] of [[-12, -24], [12, -24], [-12, -2], [12, -2]]) E(c, x, y - h, 2.5, 2.5, '#fff', INK, 1.5);
    eyes(c, 1, -14 - h, 4, g, 2);
    P(c, [-9, -24 - h, -8, -31 - h, 8, -31 - h, 9, -24 - h], '#9aa3b5');
  },
  pot(c, col) {
    E(c, 0, -9, 10, 10, col); E(c, 0, -19, 6.5, 2.5, '#8a5a34'); P(c, [-9, -11, 9, -11], null, 'rgba(255,255,255,0.35)', 2, false);
  },
  king(c, col, t, g) {
    const b = Math.sin(t * 2.5) * 1;
    P(c, [-13, -2, -11, -22 + b, 11, -22 + b, 13, -2], col);
    star(c, -5, -9, 2.4, '#ffe14d', null); star(c, 5, -14, 2, '#ffe14d', null); star(c, 2, -5, 1.8, '#ffe14d', null);
    E(c, 0, -27 + b, 10, 9, '#dfe2f2');
    E(c, -3, -24 + b, 3, 1.5, 'rgba(90,70,140,0.45)', null); E(c, 5, -24 + b, 3, 1.5, 'rgba(90,70,140,0.45)', null);
    eyes(c, 1, -28 + b, 4, g, 1.8);
    P(c, [-9, -32 + b, -4, -43 + b, 14, -40 + b, 18, -30 + b, 9, -33 + b], '#b78cff'); E(c, 18, -29 + b, 3, 3, '#fff');
  },
  skelly(c, col, t) {
    const w = Math.sin(t * 12) * 2;
    P(c, [-4, -8, -5 + w, 0], null, INK, 4, false); P(c, [4, -8, 5 - w, 0], null, INK, 4, false);
    P(c, [-4, -8, -5 + w, 0], null, '#fff', 2, false); P(c, [4, -8, 5 - w, 0], null, '#fff', 2, false);
    RR(c, -6, -18, 12, 11, 3, '#fff'); P(c, [-4, -14, 4, -14], null, INK, 1.2, false); P(c, [-4, -11, 4, -11], null, INK, 1.2, false);
    E(c, 0, -26, 9, 8.5, '#fff'); E(c, -3, -27, 2.4, 2.8, INK, null); E(c, 4, -27, 2.4, 2.8, INK, null);
    P(c, [-3, -22, 0, -20.5, 4, -22], null, INK, 1.5, false);
  },
  oma(c, col, t) {
    P(c, [-11, -1, -9, -19, 9, -19, 11, -1], '#b78cff'); P(c, [-10, -18, 0, -11, 10, -18], '#f29ac0');
    E(c, 0, -27, 10, 9.5, SKIN); E(c, 0, -37, 6, 5, '#e6e6ee'); E(c, -3, -35, 9, 5, '#e6e6ee', null); P(c, [-10, -30, -9, -35, 0, -37, 9, -35, 10, -30], null, INK, 2, false);
    eyes(c, 1, -27, 4, false, 1.6); E(c, -3, -27, 3.4, 3.4, null, INK, 1.2); E(c, 5, -27, 3.4, 3.4, null, INK, 1.2);
    P(c, [-2, -22, 1, -20.5, 4, -22], null, INK, 1.5, false);
    P(c, [13, -22, 13, -14], null, INK, 2, false); RR(c, 10, -14, 6, 8, 2, '#ffe14d'); E(c, 13, -10, 5 + Math.sin(t * 4), 5 + Math.sin(t * 4), 'rgba(255,225,77,0.3)', null);
  },
  krims(c, col, t) {
    E(c, 0, -11, 12, 11, '#7a5a45'); E(c, 0, -8, 7, 7, '#a98b7a', null);
    E(c, -11, -8, 4, 3, '#f3b8c0'); E(c, 11, -8, 4, 3, '#f3b8c0');
    E(c, 0, -25, 9.5, 8.5, '#7a5a45'); E(c, 4, -22, 3.5, 2.6, '#f3b8c0');
    E(c, -2, -27, 2.6, 2.6, '#dfe8ff', INK, 1.2); E(c, 5, -27, 2.6, 2.6, '#dfe8ff', INK, 1.2); E(c, -2, -27, 0.9, 0.9, INK, null); E(c, 5, -27, 0.9, 0.9, INK, null);
    c.beginPath(); c.ellipse(0, -30, 10, 8, 0, Math.PI, TAU); c.closePath(); c.fillStyle = '#ffd84d'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    E(c, 0, -37, 2.2, 2.2, '#fff');
  },
};
/** Draws an enemy, boss or npc. o: {grumpy, crown, scale} */
export function drawCreature(c, shape, col, t, o = {}) {
  const s = o.scale || 1;
  c.save(); c.scale(s * (o.face || 1), s);
  (SHAPES[shape] || SHAPES.blob)(c, col, t, o.grumpy !== false && shape !== 'pot');
  if (o.crown) crown(c, shape === 'rat' ? 9 : 0, shape === 'rat' ? -24 : shape === 'king' ? -42 : -30, 0.8);
  c.restore();
}
export const NPC_LOOK = {
  oma: ['oma', '#b78cff', 1.05], krims: ['krims', '#7a5a45', 1.0], ratqueen: ['rat', '#c9a08a', 1.5, 1], knollo: ['shroom', '#d9534f', 1.6],
  crab: ['crab', '#ff6b5c', 1.5], kleckso: ['ghost', '#6a6ab0', 1.5], king: ['king', '#7f86b8', 1.6, 1],
};
export function drawNpc(c, id, t) {
  const L = NPC_LOOK[id];
  drawCreature(c, L[0], L[1], id === 'king' ? t * 0.4 : t, { scale: L[2], crown: L[3], grumpy: false });
  if (id === 'king') { c.font = '700 12px sans-serif'; c.fillStyle = '#fff'; c.fillText('z', 26, -58 - (t * 8) % 14); c.fillText('Z', 34, -70 - (t * 8) % 14); }
}

// ---------------------------------------------------------------- props
export function drawProp(c, p, t, G) {
  switch (p.kind) {
    case 'chest':
      shadow(c, 15);
      RR(c, -13, -16, 26, 16, 3, '#a8703f'); RR(c, -13, -16, 26, 5, 2, '#ffd84d');
      if (p.open) { P(c, [-13, -16, -10, -28, 10, -28, 13, -16], '#8a5a34'); } else { RR(c, -13, -25, 26, 10, 5, '#c98a52'); E(c, 0, -15, 3, 3.5, '#ffd84d'); }
      break;
    case 'page': {
      const y = -22 + Math.sin(t * 3) * 3;
      E(c, 0, 0, 9, 4, 'rgba(255,225,77,0.35)', null); E(c, 0, y, 16, 16, 'rgba(255,240,170,0.25)', null);
      c.save(); c.translate(0, y); c.rotate(Math.sin(t * 2) * 0.15); RR(c, -8, -10, 16, 20, 2, '#fbf6e6'); for (let i = 0; i < 4; i++) P(c, [-5, -6 + i * 4, 5, -6 + i * 4], null, '#b0a890', 1.2, false); c.restore();
      break; }
    case 'shrine':
      shadow(c, 12); RR(c, -6, -14, 12, 14, 2, '#9aa3b5'); RR(c, -8, -30, 16, 16, 4, p.used ? '#6b7386' : '#ffe14d');
      if (!p.used) { E(c, 0, -22, 14 + Math.sin(t * 4) * 2, 14 + Math.sin(t * 4) * 2, 'rgba(255,225,77,0.28)', null); for (let i = 0; i < 3; i++) { const a = t * 2 + i * 2.1; E(c, Math.cos(a) * 16, -24 + Math.sin(a * 1.3) * 8, 1.8, 1.8, '#f7ffb0', null); } }
      break;
    case 'stairs':
      P(c, [0, -14, 28, 0, 0, 14, -28, 0], '#0d0b1a');
      for (let i = 0; i < 3; i++) P(c, [-18 + i * 7, -3 + i * 3.5, 2 + i * 7, -13 + i * 3.5], null, 'rgba(255,255,255,' + (0.5 - i * 0.14) + ')', 3, false);
      E(c, 0, -30 + Math.sin(t * 4) * 3, 5, 5, null, '#ffe14d', 0); P(c, [0, -36 + Math.sin(t * 4) * 3, 6, -44 + Math.sin(t * 4) * 3, -6, -44 + Math.sin(t * 4) * 3], '#ffe14d');
      break;
    case 'portal':
      E(c, 0, 0, 16, 7, 'rgba(120,220,255,0.35)', null);
      for (let i = 0; i < 3; i++) { c.save(); c.translate(0, -26); c.rotate(t * (1.5 + i) + i); E(c, 0, 0, 15 - i * 4, 22 - i * 5, i === 2 ? 'rgba(200,245,255,0.8)' : null, ['#5bc8ff', '#b78cff', '#fff'][i], 3); c.restore(); }
      break;
    case 'light': {
      const y = -26 + Math.sin(t * 3) * 4, col = p.color || '#ffe14d';
      E(c, 0, 0, 12, 5, 'rgba(255,255,255,0.25)', null); c.globalAlpha = 0.35; E(c, 0, y, 22 + Math.sin(t * 5) * 3, 22 + Math.sin(t * 5) * 3, col, null); c.globalAlpha = 1;
      star(c, 0, y, 13, col, '#fff', 5, t);
      break; }
    case 'tree':
      shadow(c, 16); RR(c, -4, -20, 8, 20, 3, '#8a5a34'); E(c, 0, -34, 18, 17, '#3f9150'); E(c, -7, -40, 6, 5, '#58b368', null); E(c, 6, -30, 2.5, 2.5, '#e0443a', null); E(c, -8, -28, 2.5, 2.5, '#e0443a', null);
      break;
    case 'house': {
      const roof = ['#e05a4f', '#3f7fe0', '#f29a3a', '#b78cff', '#3fb8a0'][p.v % 5];
      P(c, [-64, 0, 0, 32, 0, -18, -64, -50], '#f6ecd6'); P(c, [0, 32, 64, 0, 64, -50, 0, -18], '#e6d8b8');
      P(c, [-70, -46, 0, -11, 0, -62, -34, -96], roof); P(c, [0, -11, 70, -46, 34, -96, 0, -62], roof); P(c, [0, -62, 34, -96, -34, -96], roof);
      P(c, [22, 21, 22, -6, 38, -14, 38, 13], '#8a5a34'); RR(c, -44, -34, 16, 16, 3, '#ffe9a8');
      break; }
    case 'lantern': {
      shadow(c, 18); RR(c, -5, -46, 10, 46, 3, '#6b7386'); RR(c, -15, -82, 30, 38, 8, 'rgba(255,255,255,0.18)'); P(c, [-18, -82, 0, -98, 18, -82], '#6b7386');
      const n = G ? G.lights : 0;
      if (n) E(c, 0, -63, 34 + Math.sin(t * 3) * 3, 34 + Math.sin(t * 3) * 3, 'rgba(255,240,170,0.22)', null);
      for (let i = 0; i < n; i++) { const a = t * 1.5 + (i / Math.max(1, n)) * TAU; star(c, Math.cos(a) * 8, -63 + Math.sin(a) * 10, 5, ACTS[i].light, '#fff', 5, t); }
      break; }
    case 'well':
      shadow(c, 22); E(c, 0, -6, 22, 12, '#9aa3b5'); E(c, 0, -10, 22, 12, '#c3cad8'); E(c, 0, -10, 15, 8, '#10122b');
      E(c, 0, -10, 9 + Math.sin(t * 3) * 2, 5 + Math.sin(t * 3), 'rgba(183,140,255,0.6)', null);
      P(c, [-20, -10, -20, -40], null, INK, 4, false); P(c, [20, -10, 20, -40], null, INK, 4, false); P(c, [-26, -38, 0, -54, 26, -38], '#e05a4f');
      break;
    case 'stall':
      RR(c, -20, -18, 40, 18, 3, '#c98a52'); P(c, [-18, -18, -18, -42], null, INK, 3, false); P(c, [18, -18, 18, -42], null, INK, 3, false);
      for (let i = 0; i < 4; i++) P(c, [-24 + i * 12, -40, -12 + i * 12, -40, -14 + i * 12, -52, -22 + i * 12, -52], i % 2 ? '#fff' : '#e05a4f');
      E(c, -8, -22, 4, 5, '#fff6d6'); E(c, 6, -22, 5, 4, '#b78cff');
      break;
    case 'npc': drawNpc(c, p.id, t); break;
  }
}

export function drawPickup(c, p, t) {
  const y = -8 - Math.abs(Math.sin(t * 4 + p.x)) * 3 - (p.z || 0);
  E(c, 0, 0, 6, 2.5, 'rgba(10,10,40,0.25)', null);
  if (p.kind === 'gold') { E(c, 0, y, 5.5, 5.5, '#ffd84d'); E(c, -1, y - 1, 2, 2, '#fff6b0', null); }
  else if (p.kind === 'heart') { c.save(); c.translate(0, y); P(c, [0, 5, -7, -2, -4, -7, 0, -4, 4, -7, 7, -2], '#ff5a7a'); c.restore(); }
  else if (p.kind === 'potion') { RR(c, -5, y - 5, 10, 11, 4, '#fff6d6'); RR(c, -2.5, y - 10, 5, 5, 1.5, '#c98a52'); }
  else if (p.kind === 'item') {
    const col = p.color;
    c.globalAlpha = 0.35; P(c, [-5, y, 5, y, 2, y - 70, -2, y - 70], col, null); c.globalAlpha = 1;
    RR(c, -7, y - 7, 14, 13, 4, col); P(c, [-4, y - 7, 0, y - 12, 4, y - 7], null, INK, 2, false); star(c, 0, y - 0.5, 3.5, '#fff', null);
  }
}

export function drawShot(c, s, t) {
  const r = s.r * 30;
  switch (s.vis) {
    case 'bone': c.rotate(t * 14); P(c, [-r, 0, r, 0], null, INK, 6, false); P(c, [-r, 0, r, 0], null, s.color, 3.5, false); E(c, -r, 0, 2.5, 2.5, s.color, INK, 1); E(c, r, 0, 2.5, 2.5, s.color, INK, 1); break;
    case 'star': star(c, 0, 0, r + 3, s.color, INK, 4, t * 16); break;
    case 'leaf': c.rotate(t * 10); E(c, 0, 0, r + 2, r * 0.5 + 1, s.color, INK, 1.5); break;
    case 'pebble': E(c, 0, 0, r, r, s.color, INK, 1.5); break;
    case 'fire': E(c, 0, 0, r + 5, r + 5, 'rgba(255,180,60,0.35)', null); E(c, 0, 0, r + 1, r + 1, s.color, INK, 1.5); E(c, -1, -1, r * 0.45, r * 0.45, '#ffe9a8', null); break;
    default: E(c, 0, 0, r + 4, r + 4, s.color + '55', null); E(c, 0, 0, r, r, s.color, INK, 1.5); E(c, -1, -1, r * 0.4, r * 0.4, 'rgba(255,255,255,0.8)', null);
  }
}

/** Portrait for dialogs and story pages. */
export function drawPortrait(canvas, who, cls, t = 0) {
  const c = canvas.getContext('2d'), w = canvas.width, h = canvas.height;
  c.clearRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h * 0.86);
  const s = w / 64;
  if (who === 'hero') { c.scale(s * 1.25, s * 1.25); drawHero(c, cls, { t, face: 1 }); }
  else if (who === 'lantern') { c.scale(s * 0.62, s * 0.62); drawProp(c, { kind: 'lantern' }, t, { lights: 0 }); }
  else if (who === 'lights') { c.scale(s * 0.62, s * 0.62); drawProp(c, { kind: 'lantern' }, t, { lights: 5 }); }
  else { const L = NPC_LOOK[who]; c.scale(s * 0.9, s * 0.9); drawCreature(c, L[0], L[1], t, { scale: L[2] * 0.85, crown: L[3], grumpy: who !== 'oma' && who !== 'krims' }); }
  c.restore();
}
export { E as ell, star as drawStar, P as poly };
