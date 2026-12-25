// Two players at once. Open the game with ?debug, start or continue a game, then:
//   await import('/tools/duotest.js'); await duoTest({ cls: 'rogue', floors: [1, 5, 9], solo: false })
// Player 1 is the bot from bot.js, player 2 sits at a pretend controller. Every step is checked against the rules of the shared screen.
import '/tools/bot.js';
import '/tools/pads.js';
const FT = window.FT, G = FT.G;
const rest = () => new Promise((r) => { const m = new MessageChannel(); m.port1.onmessage = () => r(); m.port2.postMessage(0); });
let n = 0;
function mateTick() {
  const m = FT.mate, pad = window.PADS[1]; if (!m) return;
  for (const b of pad.buttons) { b.pressed = false; b.value = 0; }
  if (m.dead || G.paused) { pad.axes = [0, 0, 0, 0]; return; }
  let e = null, bd = 6; for (const q of G.enemies) { if (q.dead || q.def.prop) continue; const d = Math.hypot(q.x - m.x, q.y - m.y); if (d < bd && q.awake) { bd = d; e = q; } }
  const L = FT.P, mine = !e && G.pickups.find((p) => p.own === m && !p.warned && Math.hypot(p.x - m.x, p.y - m.y) < 7), t = e || mine || (Math.hypot(L.x - m.x, L.y - m.y) > 2 ? L : null);
  if (t && (!e || bd > 1.2)) { const dx = t.x - m.x, dy = t.y - m.y, x = dx - dy, y = (dx + dy) / 2, l = Math.hypot(x, y) || 1; pad.axes = [x / l, y / l, 0, 0]; } else pad.axes = [0, 0, 0, 0];
  if (e) window.press(1, 7, true);
  if (n % 5 === 0 && e) window.press(1, [2, 3, 4, 5][(n / 5) % 4], true);
  if (n % 7 === 0 && m.hp < m.maxHp * 0.4) window.press(1, 6, true);
  if (n % 31 === 0 && e) window.press(1, 1, true);
}
window.duoTest = async ({ cls = 'rogue', floors = [1], solo = false, limit = 420 } = {}) => {
  FT.mini.auto = () => true; FT.G.settings.sound = false;
  if (!solo && !FT.mate) FT.join(cls, 1); if (solo && FT.mate) FT.leave();
  const out = (window.duoOut = { floors: [], errors: [], wall: 0, far: 0, nan: 0, down: 0, wiped: 0, steps: 0 });
  for (const f of floors) {
    FT.enterFloor(f); for (const h of FT.heroes()) h.hp = h.maxHp;
    const t0 = G.t, k0 = FT.P.kills; let was = false, dead = false, i = 0;
    while (G.floor === f && G.t - t0 < limit) {
      n++; mateTick();
      try { window.botRun(1 / 15); } catch (e) { if (out.errors.length < 8) out.errors.push(String(e.stack).slice(0, 300)); }
      out.steps++;
      for (const h of FT.heroes()) { if (!(h.x > 0 && h.y > 0 && h.hp >= 0)) out.nan++; else if (!FT.walk(h.x, h.y)) out.wall++; }
      const L = FT.P, m = FT.mate;
      if (m) {
        const sx = Math.abs((L.x - L.y - m.x + m.y) * 32) * G.zoomBase * 0.62, sy = Math.abs((L.x + L.y - m.x - m.y) * 16) * G.zoomBase * 0.62;
        if (!L.dead && !m.dead && (sx > innerWidth * 0.9 || sy > innerHeight * 0.75)) out.far++;
        const one = L.dead !== m.dead; if (one && !was) out.down++; was = one;
      }
      const all = FT.heroes().every((h) => h.dead); if (all && !dead) out.wiped++; dead = all;
      if (++i % 40 === 0) await rest();
    }
    out.floors.push(`${f}: ${Math.round(G.t - t0)}s, ${FT.P.kills - k0} kills${G.floor === f ? ', NOT FINISHED, ' + G.enemies.filter((e) => !e.def.prop).length + ' left, boss ' + (G.boss ? Math.round(100 * G.boss.hp / G.boss.maxHp) + '%' : '-') : ''}`);
  }
  return (out.done = true, out);
};
/** Two heroes of the right level with fitting gear against guardians, with or without their special moves: await duoBoss({ list: [[18, 18], [31, 36]], moves: false }); list holds [level, floor]. */
window.duoBoss = async ({ list, moves = true, cls = 'monk', limit = 300 }) => {
  const D = await import('/src/data.js'), res = (window.R = []), iv = setInterval(() => { const b = G.boss; if (b && !moves) { b.mvN = 9; b.mvCd = 1e9; } }, 5);
  for (const [lv, f] of list) {
    if (!FT.mate) FT.join(cls, 1);
    for (const h of FT.heroes()) { h.level = lv; h.xp = 0; h.cocoa = 0; h.potions = 5; h.inv = []; for (const s of D.SLOTS) h.equip[s] = D.rollItem(Math.random, f - 2, h.cls, { slot: s, minRar: 1 }); FT.as(h, () => FT.recalc()); }
    const r = await window.duoTest({ cls, floors: [f], limit }); res.push([r.floors[0], 'down ' + r.down, 'wiped ' + r.wiped, ...r.errors].join(' | '));
  }
  clearInterval(iv); return res;
};
