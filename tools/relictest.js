// Every legendary item in a small fight. Open the game with ?debug, then
//   await import('/tools/relictest.js'); await relics('knight')   // time until twelve enemies are down in percent of the time without any item
import '/tools/arena.js';
import { LEGENDS, SIGNATURE } from '/src/relics.js';
const FT = window.FT;
export const fight = (floor = 9, n = 12, tough = 3.5) => {
  const G = FT.G, P = FT.P; G.floor = 0; FT.kept.clear(); arena(floor, n, tough); G.freeze = 0; P.potions = 5; P.hp = P.maxHp; P.buffs = []; P.rl = null; P.ranks = [4, 4, 4, 4]; let t = 0, low = 1;
  const alive = () => G.enemies.filter((e) => !e.dead && !e.def.prop && !e.noCount).length;
  while (alive() && t < 60) { FT.input.atk = true; for (let i = 0; i < 4; i++) if (P.cds[i] <= 0 && P.res >= 30) FT.cast(i); if (Math.round(t * 60) % 150 === 0) FT.dodge(); if (P.hp < P.maxHp * 0.45) FT.usePotion(); low = Math.min(low, P.hp / P.maxHp); if (P.dead) break; if (P.hp < P.maxHp * 0.15) P.hp = P.maxHp * 0.5; for (let k = 0; k < 6; k++) { G.freeze = 0; FT.tick(1 / 60); } t += 0.1; for (let k = 0; k < 30 && FT.ui.blocking(); k++) { FT.ui.advance(); FT.ui.close(); } const e = G.enemies.filter((q) => !q.dead && !q.def.prop).sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[0]; if (e && Math.hypot(e.x - P.x, e.y - P.y) > 2.5 && !P.dash && !P.leap) { const d = Math.hypot(e.x - P.x, e.y - P.y); FT.keys.KeyW = 0; const nx = P.x + ((e.x - P.x) / d) * 0.4, ny = P.y + ((e.y - P.y) / d) * 0.4; if (FT.walk(nx, ny)) { P.x = nx; P.y = ny; } } }
  FT.input.atk = false; return t;
};
window.relicsOf = (cls) => [...Object.entries(LEGENDS).flatMap(([slot, l]) => l.map((g, leg) => ({ slot, leg, id: g.id }))), { slot: 'weapon', leg: LEGENDS.weapon.length, id: SIGNATURE[cls].id }];
window.wear = (cls, r) => { FT.P.level = 24; FT.P.xp = 0; FT.P.cocoa = 0; FT.P.inv = []; FT.P.pas = [0, 0, 0]; FT.P.equip = { weapon: null, hat: null, armor: null, charm: null }; if (r) FT.P.equip[r.slot] = { id: 'x' + r.id, slot: r.slot, leg: r.leg, rar: 3, ilvl: 5, base: 0, cls, aff: {} }; FT.recalc(); };
window.relics = async (cls, runs = 4, list) => {
  await newHero(cls, 24, [4, 4, 4, 4]); const out = {};
  const sum = {}, l = [null, ...relicsOf(cls)].filter((r) => !r || !list || list.includes(r.id)); for (let n = 0; n < runs; n++) for (const r of l) { wear(cls, r); sum[r ? r.id : 'none'] = (sum[r ? r.id : 'none'] || 0) + fight(9, 12, 5); await new Promise((q) => setTimeout(q)); }
  for (const k in sum) out[k] = Math.round((sum[k] / sum.none) * 100); out.sec = Math.round(sum.none / runs * 10) / 10; return out;
};
