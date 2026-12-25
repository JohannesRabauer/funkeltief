// Tries out every rune. Open the game with ?debug, then
//   await import('/tools/arena.js'); await import('/tools/runes.js'); await tryRunes('necro')
// One line per skill: damage per cast (in multiples of the hero's own damage) without a rune and with each of the four, against a crowd (c) and against a single tough enemy (s).
const FT = window.FT;
window.tryErrs = [];
/** Damage of one skill alone, cast whenever it is ready, for a few seconds. pack: how many enemies. */
window.tryOne = (id, n, { pack = 7, sec = 12, hit = false, tough = 60 } = {}) => {
  const P = FT.P, G = FT.G; P.load = [id, null, null, null]; P.runes = { [id]: n }; P.buffs = []; P.box = P.soak = P.loop = null; P.held = 0; G.minions = []; G.things = []; G.shots = []; G.zones = []; G.sched = []; P.cds = [0, 0, 0, 0]; P.lastCast = null;
  const s = FT.eff(0), G0 = G; let done = 0, casts = 0; const err = [], lost0 = P.hp; let hurt = 0;
  const en = G0.enemies.slice(0, pack); for (const e of en) e.hp = e.maxHp = 1e7; const x0 = P.x, y0 = P.y;
  for (let i = 0; i < sec * 60; i++) {
    hurt += Math.max(0, P.maxHp - P.hp); P.hp = P.maxHp; P.res = P.maxRes; P.dead = false;
    try { if (i % 6 === 0 && P.cds[0] <= 0 && !(P.held > 0) && !P.dash && !P.leap) { FT.cast(0); casts++; } FT.input.atk = hit; FT.tick(1 / 60); if (i % 20 === 0) FT.paint(); } catch (e) { err.push(e.message + ' ' + ((e.stack || '').split('\n')[1] || '').trim().slice(-60)); if (err.length > 2) break; }
  }
  FT.input.atk = false; for (const e of en) done += 1e7 - e.hp;
  if (err.length) window.tryErrs.push(`${id}/${n}: ${[...new Set(err)].join(' | ')}`);
  return { dps: Math.round((done / sec / P.dmg) * 10) / 10, casts, hurt: Math.round((hurt / sec / P.maxHp) * 100), moved: Math.round(Math.hypot(P.x - x0, P.y - y0)) };
};
window.tryRunes = async (cls, { lv = 30, rank = 5, floor = 20, only } = {}) => {
  const out = [];
  for (const s of FT.SKILLS[cls]) {
    if (only && !only.includes(s.id)) continue; const row = [];
    for (let n = 0; n <= 4; n++) { const r = []; for (const pack of [7, 1]) { await newHero(cls, lv, [rank, 1, 1, 1]); arena(floor, pack, 1); FT.G.freeze = 0; const q = tryOne(s.id, n, { pack }); r.push(q.dps); if (pack === 7) r.hurt = q.hurt; } row.push(`${r.join('/')}~${r.hurt}`); await new Promise((q) => setTimeout(q, 0)); }
    out.push(`${s.id}: ${row.join('  ')}`);
  }
  return out;
};
/** The same with normal attacks in between and ember that runs out: what a skill really adds. Two runs each, the first number is attacking alone. */
window.tryWhole = async (cls, { lv = 30, rank = 5, floor = 20, only, pack = 5, sec = 12 } = {}) => {
  const once = async (id, n) => { let sum = 0; for (let k = 0; k < 2; k++) { await newHero(cls, lv, [rank, 1, 1, 1]); arena(floor, pack, 1); FT.G.freeze = 0; const P = FT.P, G = FT.G; P.load = [id, null, null, null]; P.runes = id ? { [id]: n } : {}; P.res = P.maxRes; const en = [...G.enemies]; for (const e of en) e.hp = e.maxHp = 1e7; FT.input.atk = true;
    for (let i = 0; i < sec * 60; i++) { P.hp = P.maxHp; if (id && i % 6 === 0 && P.cds[0] <= 0) { const s = FT.eff(0); if (P.res >= s.cost) FT.cast(0); } FT.tick(1 / 60); } FT.input.atk = false; for (const e of en) sum += (1e7 - e.hp) / sec / P.dmg; } return Math.round(sum * 5) / 10; };
  const out = ['attack alone: ' + (await once(null, 0))];
  for (const s of FT.SKILLS[cls]) { if (only && !only.includes(s.id)) continue; const row = []; for (let n = 0; n <= 4; n++) { try { row.push(await once(s.id, n)); } catch (e) { row.push('!' + e.message); } await new Promise((q) => setTimeout(q, 0)); } out.push(s.id + ': ' + row.join('  ')); }
  return out;
};
/** Pictures: one row per skill, without a rune and with each of the four, stopped after `at[id]` seconds (a number, or one per column). */
window.runeSheet = async (cls, ids, at = {}, { f = 12, w = 300, h = 230, lv = 30, pack = 7 } = {}) => {
  const k = document.createElement('canvas'); k.width = w * 5; k.height = h * ids.length; k.style.cssText = 'position:fixed;inset:0;z-index:9999;width:100%;height:100%;object-fit:contain;background:#000'; const c = k.getContext('2d'), g = document.querySelector('canvas#game') || document.querySelector('canvas');
  await newHero(cls, lv, [3, 1, 1, 1]);
  for (let r = 0; r < ids.length; r++) for (let n = 0; n < 5; n++) { const id = ids[r], T = at[id] ?? 0.4; FT.P.hp = FT.P.maxHp; arena(f, pack, 60); FT.P.load = [id, null, null, null]; FT.P.runes = { [id]: n }; FT.P.buffs = []; FT.P.box = null; FT.P.held = 0; FT.G.minions = []; FT.G.things = []; FT.G.freeze = 0; FT.P.maxHp = FT.P.hp = 1e7; FT.cast(0); go(Array.isArray(T) ? T[n] : T); FT.G.texts = []; const P = FT.P; FT.G.cam.x = (P.x - P.y) * 32; FT.G.cam.y = (P.x + P.y) * 16; FT.paint(); const d = g.width / g.clientWidth; c.drawImage(g, (g.clientWidth / 2 - w * 0.75) * d, (g.clientHeight / 2 - 20 - h * 0.75) * d, w * 1.5 * d, h * 1.5 * d, n * w, r * h, w, h); c.fillStyle = '#fff'; c.font = '13px sans-serif'; c.fillText(n ? (FT.RUNES[id][n - 1].name.en) : FT.SKILLS[cls].find((q) => q.id === id).name.en, n * w + 6, r * h + 16); }
  document.getElementById('sheet')?.remove(); k.id = 'sheet'; document.body.append(k);
};
