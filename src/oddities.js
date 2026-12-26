// Glimmerdeep – how the stranger skills look: coffins, anvils, drawbridges, frogs with a diploma, teeth without an owner.
import * as S from './sprites.js';
import { pick } from './i18n.js';
const { ell: E, poly: P, glow, INK, iso, shade } = S, TAU = Math.PI * 2;
const RX = 45, RY = 22.5; // one step on the floor, in pixels
/** These lie on the floor, underneath everybody. */
export const FLAT = new Set(['dance', 'honey', 'hatch', 'wire', 'bridge']);
const box = (c, x, y, w, h, col, lw = 1.5) => P(c, [x, y, x + w, y, x + w, y + h, x, y + h], col, INK, lw);

function coffin(c) {
  P(c, [-11, 0, -15, -30, -8, -47, 8, -47, 15, -30, 11, 0], '#4a3222', INK, 2); P(c, [-8, -4, -11, -30, -5, -43, 5, -43, 11, -30, 8, -4], '#6a4a30', '#2c1c12', 1.2);
  P(c, [0, -37, 0, -16], null, '#c8a04a', 3, false); P(c, [-6, -30, 6, -30], null, '#c8a04a', 3, false); for (const y of [-41, -8]) E(c, 0, y, 1.5, 1.5, '#d8b860', null);
}
function anvil(c, col) { P(c, [-15, -13, 9, -13, 16, -9, 6, -6, 5, -1, 10, 5, -10, 5, -5, -1, -6, -6, -13, -8], col, INK, 1.8); P(c, [-13, -11.5, 8, -11.5], null, shade(col, 1.5), 1.6, false); }
function dice(c, val, r, rot) {
  c.save(); c.rotate(rot); P(c, [-r, -r, r, -r, r, r, -r, r], '#f4ecd8', INK, 1.8); P(c, [-r, r, r, r, r * 0.8, r * 0.75, -r * 0.8, r * 0.75], '#cfc4a6', null);
  const d = r * 0.52, pt = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[val];
  for (const [x, y] of pt) E(c, x * d, y * d, r * 0.17, r * 0.17, val === 1 || val === 6 ? '#c0202e' : '#1a1420', null); c.restore();
}
function pot(c, t) { S.shadow(c, 11); E(c, 0, -10, 12, 10, '#5a8a7a', INK, 1.8); P(c, [11, -12, 21, -19, 19, -21, 10, -16], '#4a7a6a', INK, 1.5); P(c, [-11, -15, -19, -14, -18, -6, -10, -6], null, INK, 3, false); E(c, 0, -19, 7, 2.6, '#4a7a6a', INK, 1.4); E(c, 0, -22.5, 2, 2, '#c8a04a', INK, 1); P(c, [-6, -10, 0, -6, 6, -10], null, '#a8d0c0', 1.2, false); }
function steam(c, t, x, y, n = 4, a = 0.4) { for (let i = 0; i < n; i++) { const q = (t * 0.45 + i / n) % 1; E(c, x + Math.sin(t * 2 + i * 2) * 5, y - q * 38, 4 + q * 8, 3 + q * 6, `rgba(235,245,240,${a * (1 - q)})`, null); } }
function frog(c, o, t) {
  const j = Math.abs(Math.sin(o.hop || 0)) * 12, k = o.toad ? 2.1 : 1.15, cr = o.croak != null && o.t - o.croak < 0.35 ? 1 - (o.t - o.croak) / 0.35 : 0, col = o.toad ? '#7a8a3a' : '#5aa84a';
  S.shadow(c, 11 * k); if (o.tongue && o.t - o.tongue.t < 0.22) { const [ax, ay] = iso(o.x, o.y), [bx, by] = iso(o.tongue.x, o.tongue.y); P(c, [0, -10 * k, bx - ax, by - ay - 14], null, INK, 7, false); P(c, [0, -10 * k, bx - ax, by - ay - 14], null, '#ff7a9a', 4.5, false); }
  c.save(); c.translate(0, -j); c.scale(k, k); for (const s of [-1, 1]) { E(c, s * 9, -3, 5, 3.4, shade(col, 0.75), INK, 1.3); E(c, s * 4, 0, 3.4, 1.8, col, INK, 1); }
  E(c, 0, -7, 10, 7.5, col, INK, 1.6); E(c, 0, -4 + cr, 6 + cr * 5, 4 + cr * 4, '#d8e8a8', INK, 1); for (const s of [-1, 1]) { E(c, s * 5, -14, 3.4, 3.6, col, INK, 1.3); E(c, s * 5, -14.4, 1.9, 2.1, '#fff6d0', null); E(c, s * 5, -14.2, 0.9, 1.6, INK, null); }
  if (o.toad) for (const [x, y] of [[-6, -9], [3, -11], [7, -6], [-2, -5]]) E(c, x, y, 1.4, 1.2, '#5a6a24', null);
  else { P(c, [-5, -17.5, 0, -20, 5, -17.5, 0, -15.5], '#1a1a28', INK, 1); P(c, [4, -17.6, 6, -13], null, '#e0b030', 1, false); }
  c.restore();
  if (o.w != null && !o.toad) { c.font = '15px sans-serif'; c.textAlign = 'center'; c.globalAlpha = 0.95; c.fillText(['⚡', '🧊', '🔥', '☀️', '🌈'][o.w], 0, -34 * k - j); c.globalAlpha = 1; }
}
function cloud(c, o, t) {
  const k = o.small ? 0.62 : o.umbrella ? 1.15 : 1, y = -78 + Math.sin(t * 2 + (o.seed || 0)) * 3, dark = Math.min(1, ((o.power || 1) - 1) / 2), col = o.snow ? '#dfeaf4' : shade('#7a84a8', 1 - dark * 0.45);
  c.save(); c.translate(0, y); c.scale(k, k); glow(c, 0, 0, 34, o.snow ? '#dff0ff' : '#9be8ff', 0.25);
  for (const [x, q, r] of [[-15, 3, 10], [14, 3, 10], [-5, -5, 13], [8, -4, 11]]) E(c, x, q, r, r * 0.8, INK, null); for (const [x, q, r] of [[-15, 3, 8.6], [14, 3, 8.6], [-5, -5, 11.4], [8, -4, 9.6]]) E(c, x, q, r, r * 0.78, col, null); E(c, 0, 4, 16, 6, shade(col, 0.82), null);
  if (!o.snow) { P(c, [-8, -3, -3, -1], null, INK, 1.8, false); P(c, [8, -3, 3, -1], null, INK, 1.8, false); E(c, -5, 1, 1.5, 1.8, INK, null); E(c, 5, 1, 1.5, 1.8, INK, null); P(c, [-3, 6, 0, 4.6, 3, 6], null, INK, 1.5, false); } else { E(c, -5, 0, 1.4, 1.6, INK, null); E(c, 5, 0, 1.4, 1.6, INK, null); P(c, [-2.5, 4, 0, 5.2, 2.5, 4], null, INK, 1.3, false); for (let i = 0; i < 5; i++) { const q = (t * 0.8 + i / 5) % 1; E(c, -12 + i * 6, 10 + q * 44, 1.6, 1.6, `rgba(255,255,255,${1 - q})`, null); } }
  if (o.umbrella) { P(c, [-26, 16, -18, 6, 0, 2, 18, 6, 26, 16, 17, 13, 9, 16, 0, 13, -9, 16, -17, 13], '#b0303e', INK, 1.6); P(c, [0, 13, 0, 34, 5, 34], null, INK, 2.4, false); }
  c.restore();
}
function plant(c, o, t) {
  const a = o.a ?? 0, f = Math.cos(a) - Math.sin(a) >= 0 ? 1 : -1, b = o.bite || 0, up = Math.min(1, o.t * 3), hx = f * (6 + b * 20), hy = -46 * up + b * 18 + Math.sin(t * 3) * 2;
  S.shadow(c, 16); for (let i = 0; i < 6; i++) { const q = i * 1.05; P(c, [0, -2, Math.cos(q) * 22, Math.sin(q) * 10 - 6, Math.cos(q + 0.3) * 13, Math.sin(q + 0.3) * 6 - 2], '#3f7a34', INK, 1.3); }
  P(c, [0, -2, -f * 9, -20 * up, hx * 0.5, hy * 0.7, hx, hy], null, INK, 9, false); P(c, [0, -2, -f * 9, -20 * up, hx * 0.5, hy * 0.7, hx, hy], null, '#5a9a40', 6, false);
  c.save(); c.translate(hx, hy); c.scale(f, 1); const o2 = 0.65 * (1 - b) + 0.12; for (const s of [-1, 1]) { c.save(); c.rotate(s * o2); P(c, [-8, 0, 0, s * 12, 17, s * 9, 24, s * 2, 20, 0], '#c03a5a', INK, 1.8); for (let i = 0; i < 4; i++) P(c, [4 + i * 5, 0, 6.5 + i * 5, -s * 4.5, 9 + i * 5, 0], '#fff6e0', INK, 0.7); E(c, 4, s * 7, 2, 1.6, '#f0a0b0', null); c.restore(); } c.restore();
}
/** The things, in three passes: 0 on the floor, 1 between the creatures, 2 above everything. */
export function drawThing(c, o, G, pass) {
  const t = G.t, [x, y] = iso(o.x, o.y), k = o.t / o.dur, out = Math.min(1, (o.dur - o.t) * 3), kind = o.kind;
  if (kind === 'none' || (pass === 0) !== FLAT.has(kind)) return;
  if (pass === 2 && !['bubble', 'globe', 'clock', 'bill', 'say', 'cloud'].includes(kind)) return;
  if (pass === 1 && ['clock', 'bill', 'say', 'cloud', 'bubble'].includes(kind) && kind !== 'bubble') return;
  c.save(); c.translate(x, y);
  const fall = o.falls && o.t < o.falls ? (1 - (o.t / o.falls) ** 2) * 190 : 0;
  switch (kind) {
    case 'dance': c.globalAlpha = 0.85 * out; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const q = 0.84; if (Math.hypot(i, j) * q > o.r - 0.3) continue; const [tx, ty] = iso(i * q, j * q), h = (i * 7 + j * 13 + o.n * 5 + 200) % 4; c.globalAlpha = (h === 0 ? 0.55 : 0.22) * out; P(c, [tx, ty - 12, tx + 24, ty, tx, ty + 12, tx - 24, ty], ['#c9a8ff', '#6a4a9a', '#ff9ae0', '#5ad0d8'][h], 'rgba(255,255,255,0.35)', 1); } c.globalAlpha = 1; for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; c.globalAlpha = (1 - q) * out; c.fillStyle = '#f0dcff'; c.font = '16px serif'; c.fillText(i % 2 ? '♪' : '♫', Math.cos(i * 1.9) * 60, Math.sin(i * 1.9) * 26 - q * 50); } break;
    case 'honey': c.globalAlpha = out; E(c, 0, 0, o.r * RX, o.r * RY, 'rgba(224,150,30,0.75)', '#8a5a14', 2.5); E(c, -o.r * 12, -o.r * 5, o.r * 20, o.r * 7, 'rgba(255,215,110,0.6)', null); for (let i = 0; i < 5; i++) E(c, Math.cos(i * 2.4) * o.r * 26, Math.sin(i * 2.4) * o.r * 12, 3 + Math.sin(t * 3 + i) * 1.5, 2, '#ffe9a0', null); break;
    case 'hatch': { const open = Math.min(1, o.t * 9) * Math.min(1, (o.dur - o.t) * 7), r = o.r; c.scale(1, 1); P(c, [0, -r * RY * 1.25, r * RX * 1.1, 0, 0, r * RY * 1.25, -r * RX * 1.1, 0], '#5a3e26', INK, 2.5); P(c, [0, -r * RY * open, r * RX * 0.9 * open, 0, 0, r * RY * open, -r * RX * 0.9 * open, 0], '#050308', '#8a6a3a', 1.5); break; }
    case 'wire': c.translate(-x, -y); for (const l of o.lines) { const [ax, ay] = iso(l[0], l[1]), [bx, by] = iso(l[2], l[3]), hot = o.el === 'shock'; for (const [px, py] of [[ax, ay], [bx, by]]) { P(c, [px, py, px, py - 17], null, INK, 4, false); P(c, [px, py, px, py - 17], null, '#8a6a4a', 2, false); } c.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(t * 5)); P(c, [ax, ay - 13, bx, by - 13], null, hot ? '#ffe86a' : o.rope ? '#d8b88a' : '#f0f4ff', o.rope ? 3 : 1.6, false); if (hot) S.bolt(c, ax, ay - 13, bx, by - 13, '#ffe86a', Math.floor(t * 20), 1.2); c.globalAlpha = 1; } break;
    case 'bridge': {
      const up = o.up ? Math.sin(Math.min(1, o.t / 0.5) * Math.PI * 0.55) : 1 - Math.min(1, (o.t / 0.3) ** 2), l = o.len * Math.cos(up * 1.5), ca = Math.cos(o.a), sa = Math.sin(o.a), z = Math.sin(up * 1.5) * o.len * 30, w = o.wide; c.globalAlpha = out;
      const at = (d, s) => { const [px, py] = iso(ca * d * (l / o.len) - sa * s, sa * d * (l / o.len) + ca * s); return [px, py - (z * d) / o.len]; };
      if (o.carpet && !up) { P(c, [...at(0, -w), ...at(o.len, -w), ...at(o.len, w), ...at(0, w)], '#5a3e26', INK, 2.5); P(c, [...at(0, -w * 0.62), ...at(o.len, -w * 0.62), ...at(o.len, w * 0.62), ...at(0, w * 0.62)], '#a8202e', '#e0b040', 2.5); break; }
      const n = Math.round(o.len * 2); for (let i = 0; i < n; i++) { const a = (i / n) * o.len, b = ((i + 0.93) / n) * o.len; P(c, [...at(a, -w), ...at(b, -w), ...at(b, w), ...at(a, w)], i % 2 ? '#7a5636' : '#6a4a2e', INK, 1.5); } for (const s of [-0.7, 0.7]) P(c, [...at(0, w * s), ...at(o.len, w * s)], null, '#3a3c48', 3.5, false); break; }
    case 'coffin': if (fall) { E(c, 0, 0, 20 * k + 6, 9 * k + 3, 'rgba(0,0,0,0.45)', null); c.translate(0, -fall); c.scale(o.sc, o.sc); c.rotate(0.12); coffin(c); } break;
    case 'colossus': E(c, 0, 0, 40 * k + 8, 19 * k + 4, 'rgba(0,0,0,0.45)', null); c.translate(0, -fall * 1.5); S.drawCreature(c, 'skelly', '#fff', t * 2, { scale: 2.3, face: 1 }); break;
    case 'plate': E(c, 0, 0, 7, 3.5, 'rgba(0,0,0,0.4)', null); c.translate(0, -fall); c.rotate(o.seed + o.t * 12); P(c, [-8, -6, 7, -7, 9, 5, -6, 8], '#aab2c2', INK, 1.6); break;
    case 'pot': c.translate(0, -fall); if (fall) c.rotate(o.t * 9); if (o.steam) { E(c, 0, 0, o.r * RX, o.r * RY, 'rgba(210,235,215,0.10)', 'rgba(220,240,225,0.45)', 1.5); } pot(c, t); steam(c, t, 0, -24, 4); if (o.steam) for (let i = 0; i < 5; i++) steam(c, t + i, Math.cos(i * 1.26) * o.r * 26, Math.sin(i * 1.26) * o.r * 13, 2, 0.22); break;
    case 'hive': if (o.hat) c.translate(0, -44); else c.translate(0, -fall * 0.6); if (!o.hat) S.shadow(c, 12); for (const [q, w] of [[-3, 9], [-9, 12], [-15, 11], [-21, 8], [-26, 4]]) E(c, 0, q, w, 5, '#d89a3a', INK, 1.5); E(c, 0, -10, 3.4, 3.4, '#2a1a10', null); for (let i = 0; i < 4; i++) E(c, Math.cos(t * 5 + i * 1.7) * 18, -14 + Math.sin(t * 7 + i * 2) * 11, 1.8, 1.5, '#ffd84d', INK, 0.8); break;
    case 'die': { const q = Math.min(1, o.t / 0.5), z = Math.abs(Math.sin(q * Math.PI * 2)) * 46 * (1 - q); S.shadow(c, 12); c.globalAlpha = Math.min(1, (o.dur - o.t) * 4); c.translate(0, -13 - z); dice(c, q < 1 ? 1 + (Math.floor(o.t * 22) % 6) : o.val, o.small ? 8 : 13, q < 1 ? o.t * 13 : 0.12); c.globalAlpha = 1; break; }
    case 'frog': c.globalAlpha = out; frog(c, o, t); break;
    case 'coil': c.globalAlpha = out; S.shadow(c, 10); box(c, -8, -8, 16, 8, '#4a4e60'); for (let i = 0; i < 5; i++) E(c, 0, -11 - i * 5, 7 - i * 0.6, 2.6, '#c8803a', INK, 1.1); E(c, 0, -38, 6, 6, '#dfe8ff', INK, 1.4); glow(c, 0, -38, 20, '#ffe86a', 0.7); for (let i = 0; i < 2; i++) S.bolt(c, 0, -38, Math.cos(t * 9 + i * 3) * 22, -38 + Math.sin(t * 11 + i * 3) * 16, '#ffe86a', Math.floor(t * 24) + i, 1.2); break;
    case 'plant': c.globalAlpha = out; plant(c, o, t); break;
    case 'egg': { const s = 1 + Math.sin(o.t * 30) * 0.08 * k * 3; S.shadow(c, 6); c.scale(s, s); E(c, 0, -7, 5.5, 7.5, '#fff6e0', INK, 1.5); glow(c, 0, -7, 16 * k + 4, '#ff8a3a', 0.6 * k); break; }
    case 'clown': { const q = Math.min(1, o.t * 6), z = (26 + Math.sin(o.t * 18) * 9 * (1 - k)) * q * (o.sc || 1); c.globalAlpha = Math.min(1, (1 - k) * 3); c.scale(o.sc || 1, o.sc || 1); for (let i = 0; i < 6; i++) E(c, Math.sin(i + o.t * 9) * 3, -6 - (i / 6) * z, 7, 2.6, null, '#c0c4d0', 2); c.translate(Math.sin(o.t * 9) * 4, -12 - z); if (o.glove) { E(c, 0, -10, 15, 13, '#c0202e', INK, 2); E(c, -12, -6, 6, 5, '#c0202e', INK, 2); box(c, -7, 1, 14, 7, '#f4ecd8'); } else { E(c, 0, -8, 11, 11, '#f8e0c8', INK, 1.8); for (const s of [-1, 1]) { E(c, s * 11, -12, 5.5, 6, '#ff7a2a', INK, 1.4); P(c, [s * 6, -12, s * 2, -8], null, INK, 1.7, false); P(c, [s * 2, -12, s * 6, -8], null, INK, 1.7, false); } E(c, 0, -6, 3, 3, '#e0202e', INK, 1); P(c, [-6, -2, 0, 2, 6, -2], null, '#c0202e', 2.4, false); P(c, [-7, -17, 0, -32, 7, -17], '#6a4ad0', INK, 1.5); E(c, 0, -32, 2.6, 2.6, '#ffd84d', INK, 1); } c.globalAlpha = 1; break; }
    case 'globe': { const r = o.r, h = r * RX; c.globalAlpha = out; if (pass === 1) { E(c, 0, 0, h, r * RY, 'rgba(225,242,255,0.38)', '#8a5a34', 4); break; } c.beginPath(); c.ellipse(0, -h * 0.42, h, h * 0.86, 0, 0, TAU); c.fillStyle = 'rgba(190,225,255,0.13)'; c.fill(); c.strokeStyle = 'rgba(235,248,255,0.75)'; c.lineWidth = 2.5; c.stroke(); P(c, [-h * 0.62, -h * 0.85, -h * 0.8, -h * 0.5, -h * 0.78, -h * 0.25], null, 'rgba(255,255,255,0.55)', 5, false); for (let i = 0; i < 34; i++) { const q = (t * 0.32 + i * 0.137) % 1, a = i * 2.4 + t * 0.6, rr = Math.sqrt(((i * 17) % 33) / 33) * h * 0.82; E(c, Math.cos(a) * rr, -h * 1.05 + q * h * 1.25, 1.9, 1.9, 'rgba(255,255,255,0.9)', null); } break; }
    case 'bubble': { const r = o.r * RX; c.globalAlpha = 0.8 * out; if (pass === 1) { E(c, 0, 0, r, r / 2, 'rgba(120,180,255,0.16)', '#9be8ff', 2); break; } const q = t * 0.35; P(c, [0, -14, Math.cos(q) * r * 0.5, -14 + Math.sin(q) * r * 0.25], null, '#dff4ff', 3, false); P(c, [0, -14, Math.cos(q * 0.2) * r * 0.32, -14 + Math.sin(q * 0.2) * r * 0.16], null, '#dff4ff', 4, false); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; E(c, Math.cos(a) * r * 0.86, -4 + Math.sin(a) * r * 0.43, 2.6, 2, '#dff4ff', null); } break; }
    case 'clock': { const a = -Math.PI / 2 - k * TAU; c.translate(0, -26); c.globalAlpha = 0.75; E(c, 0, 0, 17, 17, 'rgba(20,30,50,0.6)', '#9be8ff', 2.5); P(c, [0, 0, Math.cos(a) * 13, Math.sin(a) * 13], null, '#ffffff', 2.4, false); P(c, [0, 0, Math.cos(a / 3) * 8, Math.sin(a / 3) * 8], null, '#9be8ff', 2.4, false); c.globalAlpha = 1; break; }
    case 'bill': { c.translate(16, -54 - (o.lift || 0) * 40 + Math.sin(t * 3) * 2); P(c, [-8, -11, 8, -11, 8, 9, 5, 7, 2, 10, -2, 7, -5, 10, -8, 7], '#f0e6cc', INK, 1.4); for (const q of [-7, -3]) P(c, [-5, q, 5, q], null, '#6a5a48', 1.2, false); c.font = '800 9px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#b0202e'; c.fillText(String(Math.max(0, Math.ceil(o.dur - o.t))), 0, 7); break; }
    case 'cloud': c.globalAlpha = out; cloud(c, o, t); break;
    case 'say': {
      c.font = '600 12px "Trebuchet MS","Segoe UI",sans-serif'; c.textAlign = 'center'; const ls = ['']; for (const w of pick(o.say).split(' ')) { const q = ls[ls.length - 1]; if (c.measureText(q + ' ' + w).width > 150 && q) ls.push(w); else ls[ls.length - 1] = q ? q + ' ' + w : w; }
      const w = Math.max(...ls.map((s) => c.measureText(s).width)) + 16, h = ls.length * 15 + 9, top = -66 - h; c.globalAlpha = Math.min(1, (o.dur - o.t) * 2); c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.roundRect(-w / 2, top, w, h, 5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-5, top + h - 1); c.lineTo(0, top + h + 7); c.lineTo(5, top + h - 1); c.fill(); c.fillStyle = '#2a2018'; ls.forEach((s, i) => c.fillText(s, 0, top + 16 + i * 15)); break; }
  }
  c.restore(); c.globalAlpha = 1;
}
function jaw(c, r, t, seed, col) {
  const o = Math.abs(Math.sin(t * 16 + seed)) * r * 0.75; for (const s of [-1, 1]) { P(c, [-r * 1.2, s * o, -r * 1.1, s * (o + r * 0.75), r * 1.1, s * (o + r * 0.75), r * 1.25, s * o], '#c04a5a', INK, 1.3); for (let i = 0; i < 5; i++) box(c, -r * 1.1 + i * r * 0.46, s > 0 ? o - r * 0.42 : -o, r * 0.42, r * 0.42, col, 0.8); }
}
function beast(c, s, t) {
  const f = s.vx - s.vy >= 0 ? 1 : -1, run = t * (s.vis === 'turtle' ? 5 : s.vis === 'elephant' ? 9 : 17) + s.seed; c.translate(0, 14); c.scale(f, 1);
  const leg = (x, y, h, w, col, ph) => { const q = Math.sin(run + ph); P(c, [x, y, x + q * h * 0.55, y + h - Math.max(0, Math.cos(run + ph)) * h * 0.3], null, INK, w + 2, false); P(c, [x, y, x + q * h * 0.55, y + h - Math.max(0, Math.cos(run + ph)) * h * 0.3], null, col, w, false); };
  if (s.vis === 'turtle') { S.shadow(c, 18); for (const [x, p] of [[-10, 0], [9, 2]]) leg(x, -6, 6, 5, '#7a9a4a', p); E(c, 19, -10, 6, 5, '#8aaa58', INK, 1.5); E(c, 21, -11.5, 1.1, 1.3, INK, null); P(c, [-17, -6, -13, -20, 0, -26, 13, -20, 17, -6], '#6a5a34', INK, 2); P(c, [-8, -7, -6, -18, 0, -22, 6, -18, 8, -7], '#8a7a48', INK, 1.2); return; }
  if (s.vis === 'hare') { const h = Math.abs(Math.sin(run * 0.6)) * 9; S.shadow(c, 8); c.translate(0, -h); leg(-5, -4, 5, 2.6, '#b89a78', 0); leg(4, -4, 5, 2.6, '#b89a78', 2.4); E(c, 0, -7, 9, 5.4, '#c8aa86', INK, 1.4); E(c, 9, -12, 4.4, 4, '#c8aa86', INK, 1.4); P(c, [7, -15, 3, -25, 7, -24, 9, -15], '#c8aa86', INK, 1.2); P(c, [10, -15, 9, -26, 13, -24, 12, -15], '#c8aa86', INK, 1.2); E(c, 10.5, -13, 0.9, 1.1, INK, null); E(c, -9, -9, 2.8, 2.6, '#fff', INK, 1); return; }
  if (s.vis === 'elephant') { S.shadow(c, 36); for (const [x, p] of [[-20, 0], [-10, 1.7], [12, 3.1], [21, 4.8]]) leg(x, -20, 19, 10, '#7a7e92', p); E(c, 0, -38, 33, 23, '#8a8ea4', INK, 2.4); E(c, 31, -48, 17, 16, '#8a8ea4', INK, 2.2); P(c, [44, -46, 55, -34, 52, -14 + Math.sin(run) * 5, 47, -14 + Math.sin(run) * 5, 47, -32, 38, -38], '#8a8ea4', INK, 2); P(c, [40, -38, 56, -40, 41, -33], '#fff6e0', INK, 1.4); E(c, 22, -48, 11 + Math.sin(run * 0.5) * 2, 15, '#9a9eb4', INK, 2); E(c, 36, -53, 1.9, 2.4, INK, null); P(c, [-32, -44, -41, -32, -39, -25], null, INK, 3, false); return; }
  S.shadow(c, 14); c.globalAlpha *= 0.92; for (const [x, p] of [[-9, 0], [-4, 1.6], [6, 3], [10, 4.6]]) leg(x, -7, 8, 3.4, '#4a7a58', p); E(c, 0, -13, 16, 9.5, '#6aa87a', INK, 1.7); P(c, [-12, -19, -6, -26, -1, -21, 4, -27, 9, -20], '#3a5a48', INK, 1.3); E(c, 14, -11, 8, 7, '#6aa87a', INK, 1.6); E(c, 21, -9, 3, 3.6, '#a8d8a8', INK, 1.2); P(c, [16, -6, 21, -13, 19, -5], '#fff6e0', INK, 1); E(c, 15, -14, 1.4, 1.4, '#ffe9a0', null); glow(c, 0, -12, 26, '#a8ffb0', 0.3);
}
/** The shots sprites.js does not know. c already stands where the shot is; returns false if it is somebody else's. */
export function drawOdd(c, s, G) {
  const t = G.t, r = s.r * 30, ang = Math.atan2((s.vx + s.vy) * 16, (s.vx - s.vy) * 32);
  switch (s.vis) {
    case 'teeth': c.rotate(Math.sin(t * 9 + s.seed) * 0.2); c.translate(0, -Math.abs(Math.sin(t * 9 + s.seed)) * 9); jaw(c, Math.max(4, r), t, s.seed, s.color); break;
    case 'tooth': c.rotate(t * 5); P(c, [-r, -r * 0.7, -r * 0.4, -r, 0, -r * 0.75, r * 0.4, -r, r, -r * 0.7, r * 0.75, r, r * 0.3, r * 0.25, -r * 0.3, r * 0.25, -r * 0.75, r], '#f4ecd8', INK, 2); break;
    case 'coffin': S.shadow(c, 18); c.translate(0, 8); c.rotate(ang + Math.PI / 2); c.translate(0, 22); coffin(c); break;
    case 'anvil': case 'hot': { if (s.orbit && s.own) { const [ax, ay] = iso(s.own.x - s.x, s.own.y - s.y); for (let i = 1; i < 9; i++) E(c, (ax * i) / 9, ((ay - 8) * i) / 9 + Math.sin((i / 9) * Math.PI) * 6, 3.2, 2.2, null, '#9aa0b0', 1.8); } const k = r / 15; c.scale(k, k); if (s.vis === 'hot') glow(c, 0, -4, 30, '#ff6a2a', 0.8); anvil(c, s.vis === 'hot' ? '#e8683a' : '#6a7082'); break; }
    case 'blade': c.rotate(t * 24); P(c, [-20, -2, 14, -3, 22, 0, 14, 3, -20, 2], '#dfe6f2', INK, 1.5); P(c, [-14, -7, -11, -7, -11, 7, -14, 7], '#a8842e', INK, 1.2); break;
    case 'plate': c.rotate(t * 15 + s.seed); P(c, [-r, -r * 0.7, r * 0.8, -r, r * 1.1, r * 0.5, -r * 0.7, r], s.color, INK, 1.4); break;
    case 'card': c.rotate(ang + (s.orbit ? Math.PI / 2 : t * 13)); box(c, -r * 1.25, -r * 0.85, r * 2.5, r * 1.7, '#fff8ea', 1.3); { const q = s.suit || 0; c.fillStyle = q === 0 || q === 2 ? '#d02038' : '#1a1624'; c.font = `800 ${Math.round(r * 2)}px serif`; c.textAlign = 'center'; c.fillText('♥♠♦♣'[q], 0, r * 0.7); } break;
    case 'crane': { const f = Math.sin(t * 13 + s.seed) * 8; c.rotate(ang); P(c, [-11, 0, 0, -3, 12, 0, 0, 3], '#fff6ea', INK, 1.2); P(c, [-3, 0, -6, -12 - f, 5, 0], '#ffe0d0', INK, 1.1); P(c, [-3, 0, -6, 12 + f, 5, 0], '#ffd0c0', INK, 1.1); P(c, [-11, 0, -16, -4], null, INK, 1.4, false); break; }
    case 'plane': c.rotate(ang); P(c, [-16, -10, 20, 0, -16, 10, -9, 0], '#fff6ea', INK, 1.6); P(c, [-9, 0, 20, 0], null, '#b8a898', 1.4, false); break;
    case 'letter': c.rotate(Math.sin(t * 6 + s.seed) * 0.25); box(c, -10, -7, 20, 14, '#f0e2c4'); P(c, [-10, -7, 0, 2, 10, -7], null, INK, 1.3, false); E(c, 0, 2, 2.8, 2.8, '#c0202e', INK, 0.9); if (Math.floor(t * 9) % 2) glow(c, 0, 0, 14, '#ff6a3a', 0.6); break;
    case 'saw': E(c, 0, 10, r, r * 0.45, 'rgba(0,0,0,0.35)', null); c.scale(1, 0.72); c.rotate(t * 20); S.drawStar(c, 0, 0, r * 1.25, '#c4ccdc', INK, 12, 0); E(c, 0, 0, r * 0.8, r * 0.8, '#dfe6f2', INK, 1.3); E(c, 0, 0, r * 0.22, r * 0.22, INK, null); P(c, [-r * 0.6, 0, -r * 0.3, 0], null, '#8a92a4', 2, false); break;
    case 'snow': E(c, 0, 14, r, r * 0.45, 'rgba(0,0,0,0.3)', null); c.translate(0, 14 - r); c.rotate(t * 5); E(c, 0, 0, r, r, '#eef7ff', '#8ab0cc', 1.8); for (let i = 0; i < 4; i++) P(c, [Math.cos(i * 1.6) * r * 0.75, Math.sin(i * 1.6) * r * 0.75, Math.cos(i * 1.6 + 0.6) * r * 0.65, Math.sin(i * 1.6 + 0.6) * r * 0.65], null, '#b8d8ee', 2, false); break;
    case 'bee': case 'hornet': { const k = s.vis === 'bee' ? 0.75 : 1.35, f = Math.sin(t * 60) * 3; c.scale(k, k); c.translate(0, Math.sin(t * 14 + s.seed) * 4); c.rotate(ang); E(c, -1, -5 - f * 0.3, 4.4, 2.8, 'rgba(230,240,255,0.75)', null); E(c, -1, 5 + f * 0.3, 4.4, 2.8, 'rgba(230,240,255,0.75)', null); E(c, 0, 0, 6.5, 4, '#ffc82a', INK, 1.2); for (const x of [-3, 0.5]) P(c, [x, -3.4, x, 3.4], null, INK, 1.7, false); E(c, 6, 0, 2.6, 2.6, INK, null); break; }
    case 'foxfire': glow(c, 0, 0, r + 13, '#ff9a3a', 0.7); P(c, [-r, r * 0.4, -r * 0.5, -r * 1.2, 0, -r * 2.1 - Math.sin(t * 15 + s.seed) * 4, r * 0.5, -r * 1.2, r, r * 0.4, 0, r], '#ff9a3a', null); E(c, 0, -r * 0.1, r * 0.5, r * 0.7, '#fff0b0', null); break;
    case 'fist': c.rotate(ang); glow(c, -4, 0, 16, '#ffc890', 0.4); E(c, 0, 0, 8, 7, '#e8b48a', INK, 1.6); for (const y of [-4, 0, 4]) P(c, [3, y, 8, y], null, INK, 1.1, false); P(c, [-15, -4, -7, -4], null, 'rgba(255,230,190,0.7)', 2, false); P(c, [-15, 4, -7, 4], null, 'rgba(255,230,190,0.7)', 2, false); break;
    case 'boar': case 'turtle': case 'hare': case 'elephant': beast(c, s, t); break;
    default: return false;
  }
  return true;
}
/** Helpers and decoys that are not skeletons. c stands at their feet. */
export function drawLook(c, m, G) {
  const t = G.t, f = m.face || 1; if (m.flash > 0) c.translate(Math.sin(t * 70) * 2 * m.flash, 0);
  if (m.type === 'tiger') { // folded, not born
    S.shadow(c, 16); c.scale(f, 1); const q = Math.sin((m.t || 0) * 13) * (m.mv ? 1 : 0); for (const [x, p] of [[-12, 1], [-7, -1], [8, -1], [13, 1]]) P(c, [x - 3, -13, x + 3, -13, x + q * p * 6, 0], '#f0d8c0', INK, 1.3); P(c, [-18, -14, -14, -28, 10, -29, 16, -15], '#fff0dc', INK, 1.7); P(c, [-18, -14, 2, -21, 16, -15], '#f0dcc4', INK, 1); for (const x of [-10, -3, 4]) P(c, [x, -28, x + 3, -28, x + 1, -20], '#e8762a', null); P(c, [-17, -25, -28, -34, -24, -38], null, INK, 2.2, false);
    P(c, [9, -28, 14, -40, 18, -35, 24, -40, 28, -28, 19, -17], '#fff0dc', INK, 1.7); P(c, [14, -33, 18, -29, 12, -29], '#e8762a', null); P(c, [15, -28, 18, -26], null, INK, 1.8, false); P(c, [21, -26, 25, -28], null, INK, 1.8, false); P(c, [15, -21, 19, -17, 23, -21, 21, -22, 19, -20, 17, -22], INK, null); return;
  }
  if (m.type === 'fox') { c.globalAlpha *= 0.6; c.scale(0.85, 0.85); S.drawHero(c, 'shifter', { form: 'fox', t: m.t || 0, moving: m.mv, face: f, atk: m.atk > 0 ? 1 - m.atk : 0 }); return; }
  switch (m.look) {
    case 'coffin': S.shadow(c, 15); coffin(c); break;
    case 'jack': { const k = m.sc || 1, w = Math.sin(t * 24) * 1.4 * (m.life < 0.8 ? 2.4 : 1); S.shadow(c, 14 * k); c.scale(k, k); c.rotate(w * 0.02); P(c, [-13, -4, 0, 3, 13, -4, 13, -24, 0, -17, -13, -24], '#b0303e', INK, 1.8); P(c, [-13, -24, 0, -31, 13, -24, 0, -17], '#e0b040', INK, 1.6); S.drawStar(c, -6.5, -11, 5, '#ffd84d', INK, 5, 0); S.drawStar(c, 6.5, -11, 5, '#6ec3ff', INK, 5, 0); const a = t * 9; P(c, [13, -14, 18, -14, 18 + Math.cos(a) * 6, -14 + Math.sin(a) * 6], null, INK, 2.4, false); c.font = '12px serif'; c.fillStyle = '#ffe9a8'; for (let i = 0; i < 2; i++) { const q = (t * 0.8 + i / 2) % 1; c.globalAlpha = 1 - q; c.fillText('♪', -8 + i * 14, -34 - q * 18); } c.globalAlpha = 1; break; }
    case 'doll': S.shadow(c, 11); P(c, [0, 0, 0, -40], null, INK, 4.5, false); P(c, [0, 0, 0, -40], null, '#7a5a38', 2.4, false); P(c, [-17, -26, 17, -26], null, INK, 6, false); P(c, [-17, -26, 17, -26], null, '#d8b84a', 3.6, false); P(c, [-8, -11, -7, -29, 7, -29, 8, -11, 3, -14, 0, -9, -3, -14], '#d8b84a', INK, 1.6); E(c, 0, -37, 8, 8.5, '#e0c468', INK, 1.7); P(c, [-8, -40, 8, -38], null, '#3a3c5a', 4, false); P(c, [-4, -36, -1, -34], null, INK, 1.4, false); P(c, [4, -36, 1, -34], null, INK, 1.4, false); break;
    case 'cutout': c.save(); c.scale(0.96, 1); c.globalCompositeOperation = 'source-over'; S.drawHero(c, m.cls, { t: 0, face: f, gear: m.gear }); c.restore(); P(c, [-3, 0, 10, 5, 7, -14], '#b89a6a', INK, 1.4); P(c, [-15, 2, 15, 2], null, '#b89a6a', 3, false); break;
    case 'hero': if (m.sit) { c.globalAlpha *= 0.95; E(c, 0, 2, 19, 8, 'rgba(255,226,176,0.35)', '#ffe2b0', 1.5); c.beginPath(); c.rect(-60, -110, 120, 106); c.clip(); c.translate(0, 9); S.drawHero(c, m.cls, { t: 0, face: f, gear: m.gear }); } else { c.globalAlpha *= 0.92; S.drawHero(c, m.cls, { t: m.t || 0, moving: m.mv, face: f, gear: m.gear, atk: m.atk > 0 ? 1 - m.atk : 0 }); } break;
    case 'shade': c.globalAlpha *= 0.72; S.shadow(c, 13 * m.sc); S.drawCreature(c, m.shape, '#3a3060', m.t || 0, { scale: m.sc, face: f }); glow(c, 0, -14 * m.sc, 22 * m.sc, '#8a6ae0', 0.35); break;
    default: S.shadow(c, 12); E(c, 0, -14, 10, 14, '#8a8a9a', INK, 1.5);
  }
}
