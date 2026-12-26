// How hard is it for one, two, three or four? Bots of the right level with fitting gear clear the same floors without any network or picture.
//   node tools/crewtest.mjs [players 1-4] [seed] [difficulty 0-2]   prints per floor: seconds, falls per hero, how often everybody was down
import { pretendBrowser } from '../test/browser.mjs';
const N = Number(process.argv[2]) || 1, seed = Number(process.argv[3]) || 1, DIFF = Number(process.argv[4] ?? 1), br = pretendBrowser(); br.reseed(seed * 7919); console.warn = () => {};
const { boot } = await import('../src/game.js'), D = await import('../src/data.js'); boot(); const FT = globalThis.FT, G = FT.G, ALL = D.CLASS_ORDER, mix = Array.from({ length: N }, (_, i) => ALL[(seed + i * 2) % 7]);
let greet; FT.net.net = { makeCode: () => 'TESTTEST', pulse: () => () => {}, openRoom: async (c, on) => { greet = on; return { close() {} }; } };
FT.newGame(mix[0], 0, DIFF); FT.P.flags.teach = 0; const quiet = () => { for (let i = 0; i < 400 && FT.ui.blocking(); i++) { FT.ui.advance(); FT.ui.close(); } }; quiet(); FT.enterTown(); quiet(); await FT.net.open('A');
for (let i = 1; i < N; i++) { const l = { lag: 0, send() {}, fast() {}, close() {} }; greet(l); l.onmsg({ k: 'hi', v: 1, key: 'k' + i, name: 'B' + i, hero: { id: 'b' + i, cls: mix[i] } }); }
FT.lead.net = { line: { send() {}, fast() {} }, out: [], cbs: new Map(), gone: [], tp: 0, seq: 0, auto: 1 };
const field = (h) => { const m = G.map, W = m.w, from = new Int32Array(W * m.h).fill(-1), s = Math.floor(h.y) * W + Math.floor(h.x), q = [s]; from[s] = s; for (let i = 0; i < q.length; i++) for (const n of [q[i] - 1, q[i] + 1, q[i] - W, q[i] + W]) if (m.tiles[n] === 1 && from[n] < 0) { from[n] = q[i]; q.push(n); } return from; };
function go(h, t, from) { const W = G.map.w, s = Math.floor(h.y) * W + Math.floor(h.x); let c = Math.floor(t.y) * W + Math.floor(t.x); if (from[c] < 0) return false; let x = t.x, y = t.y; if (c !== s) { while (from[c] !== s) c = from[c]; x = (c % W) + 0.5; y = Math.floor(c / W) + 0.5; } const d = Math.hypot(x - h.x, y - h.y) || 1, l = Math.min(d, 0.5); h.net.x = h.x + ((x - h.x) / d) * l; h.net.y = h.y + ((y - h.y) / d) * l; h.net.go = 1; return true; }
function bot(h, n) {
  const k = h.net; k.atk = null; k.heardT = G.t; if (h.dead || h.held > 0) return; const from = field(h); let e = null, bd = 1e9; for (const q of G.enemies) { if (q.dead || q.def.prop || q.skip) continue; const d = Math.hypot(q.x - h.x, q.y - h.y); if (d < bd) { bd = d; e = q; } }
  const fallen = FT.heroes().find((o) => o !== h && o.dead), L = FT.lead; if (fallen && (h.hp > h.maxHp * 0.5 || bd > 5)) { if (Math.hypot(fallen.x - h.x, fallen.y - h.y) > 1) go(h, fallen, from); }
  else if (h !== L && !L.dead && Math.hypot(L.x - h.x, L.y - h.y) > 7) go(h, L, from); else if (e) { const near = D.CLASSES[h.cls].basic.kind === 'melee' ? 1.15 : 4; if (bd > near && !go(h, e, from)) e.skip = 1; }
  if (e) { if (h.aimE !== e) { h.aimE = e; h.aimT = G.t; h.aimHp = e.hp; } else if (e.hp < h.aimHp) { h.aimHp = e.hp; h.aimT = G.t; } else if (G.t - h.aimT > 14 && !e.boss) e.skip = 1; }
  if (e && bd < 7) k.atk = 1; if (e && bd < 5 && n % 8 === 0) FT.as(h, () => { for (let i = 3; i >= 0; i--) FT.cast(i); }); if (h.hp < h.maxHp * 0.4) FT.as(h, FT.usePotion);
  if (h.dodgeCd <= 0 && G.warns.some((w) => !w.friendly && w.t > w.delay * 0.5 && Math.hypot(w.x - h.x, w.y - h.y) < w.r)) { const a = Math.random() * 6.28; k.dx = Math.cos(a); k.dy = Math.sin(a); FT.as(h, FT.dodge); }
}
const out = []; for (const f of [3, 9, 14, 18, 23, 27, 32, 36, 41, 45]) {
  const lv = Math.max(2, Math.round(f <= 18 ? f : 18 + (f - 18) * 0.75)); for (const h of FT.heroes()) { h.level = lv; h.xp = 0; h.potions = 5; h.inv = []; h.points = 0; h.ranks = [0, 1, 2, 3].map((i) => (lv > i * 2 ? Math.min(5, 1 + Math.floor(lv / 5)) : 0)); for (const s of D.SLOTS) h.equip[s] = D.rollItem(Math.random, Math.max(1, f - 1), h.cls, { slot: s, minRar: 1 }); FT.as(h, () => { FT.fillSlots(); FT.recalc(); h.hp = h.maxHp; }); }
  FT.lead.maxFloor = 45; FT.lead.acts = Math.floor((f - 1) / 9); FT.enterFloor(f); quiet(); const total = G.enemies.filter((e) => !e.def.prop).length, t0 = G.t; let falls = 0, wipes = 0, taken = 0, low = 0, n = 0, all = false; const was = new Map(); let bossT = 0;
  while (G.floor === f && G.t - t0 < 420) {
    if (n % 4 === 0) for (const h of FT.heroes()) bot(h, n); n++; const b = G.boss && G.boss.awake && !G.boss.dead; if (b) bossT += 1 / 30; FT.tick(1 / 30); if (n % 15 === 0) { quiet(); FT.net.wake; } if (FT.net.hold) { FT.deeds.wake(); FT.net.hold = false; }
    for (const h of FT.heroes()) { if (h.dead && !was.get(h)) falls++; was.set(h, h.dead); if (h.hp < h.hpWas) taken += (h.hpWas - h.hp) / h.maxHp; h.hpWas = h.hp; if (!h.dead && h.hp < h.maxHp * 0.35) low++; } const w = FT.heroes().every((h) => h.dead); if (w && !all) wipes++; all = w; const left = G.enemies.filter((e) => !e.dead && !e.def.prop); if (left.length <= total * 0.25 && !(G.boss && !G.boss.dead)) break;
  }
  out.push({ f, s: Math.round(G.t - t0), falls: falls / N, hurt: +(taken / N).toFixed(2), low: +(low / n / N).toFixed(3), wipes, boss: Math.round(bossT), left: G.enemies.filter((e) => !e.dead && !e.def.prop).length });
}
console.log(JSON.stringify({ N, seed, mix: mix.join(), out })); process.exit(0);
