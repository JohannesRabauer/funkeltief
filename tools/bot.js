// Playtest bot. Open the game with ?debug, then load this file from the browser console:
//   await import('/tools/bot.js'); botLive()   // or botRun(120) to fast-forward two minutes
// It walks to enemies, fights, loots, equips better gear, spends points and takes the stairs.
const FT = window.FT;
// same weights as the game's own "power" number
const W8 = { dmg: 1, hp: 0.3, armor: 0.6, crit: 1.5, haste: 1.2, move: 0.8, cdr: 1, gold: 0.2, leech: 3 };
const log = (window.botLog = []);
function nextStep(G, P, tx, ty) {
  const m = G.map, W = m.w, start = Math.floor(P.y) * W + Math.floor(P.x), goal = Math.floor(ty) * W + Math.floor(tx);
  if (start === goal) return [tx, ty];
  const prev = new Int32Array(W * m.h).fill(-1), q = [goal]; prev[goal] = goal;
  for (let h = 0; h < q.length; h++) {
    const c = q[h];
    if (c === start) break;
    for (const n of [c - 1, c + 1, c - W, c + W]) if (m.tiles[n] === 1 && prev[n] < 0) { prev[n] = c; q.push(n); }
  }
  if (prev[start] < 0) return null;
  const n = prev[start];
  return [(n % W) + 0.5, Math.floor(n / W) + 0.5];
}
let lastFloor = -1, minHp = 1, bossT = 0, bossMin = 1, goal = null;
function botTick() {
  const G = FT.G, P = FT.P, k = FT.keys;
  if (!P) return;
  // click through dialogs and overlays
  if (!document.getElementById('dialog').hidden) document.getElementById('dialog').click();
  if (!document.getElementById('story').hidden) document.getElementById('storySkip').click();
  const wake = document.getElementById('sleep').hidden ? null : document.querySelector('#sleep [data-act]'); if (wake) { log.push(`floor ${G.floor}: died at level ${P.level}`); wake.click(); }
  const close = document.getElementById('modal'); if (!close.hidden) document.getElementById('modalClose').click();
  if (G.paused || !G.floor) return;
  minHp = Math.min(minHp, P.hp / P.maxHp);
  if (G.boss && G.boss.awake && !G.boss.dead && !bossT) { bossT = G.t; bossMin = 1; }
  if (bossT) { bossMin = Math.min(bossMin, P.hp / P.maxHp); if (!G.boss || G.boss.dead) { log.push(`  boss on floor ${G.floor} took ${Math.round(G.t - bossT)}s, lowest health ${Math.round(bossMin * 100)}%, potions left ${P.potions}`); bossT = 0; } }
  if (G.floor !== lastFloor) { lastFloor = G.floor; log.push(`floor ${G.floor} at ${Math.round(G.t)}s, level ${P.level}, hp ${P.maxHp}, dmg ${Math.round(P.dmg)}, gold ${P.gold}, potions ${P.potions}, lowest health before: ${Math.round(minHp * 100)}%`); minHp = 1; }
  G.touch = true;
  // gear and skills
  for (const it of [...P.inv]) { const cur = P.equip[it.slot]; const pw = (x) => Object.entries(x.aff).reduce((a, [k, v]) => a + v * (W8[k] || 1), 0); if (!cur || pw(it) > pw(cur)) { document.getElementById('bBag').click(); document.querySelector(`[data-act="sel:${it.id}"]`).click(); document.querySelector('[data-act=equip]').click(); document.getElementById('modalClose').click(); return; } }
  if (P.inv.length > 18) { document.getElementById('bBag').click(); const b = document.querySelector('[data-act=sellcommon]'); if (b) b.click(); const first = document.querySelector('.grid [data-act^=sel]'); if (first) { first.click(); const s = document.querySelector('[data-act=sell]'); if (s) s.click(); } document.getElementById('modalClose').click(); return; }
  if (P.points > 0) { document.getElementById('bSkills').click(); const b = document.querySelector('[data-act^=pick]') || document.querySelector('[data-act^=rank]') || document.querySelector('[data-act^=pas]'); if (b) b.click(); document.getElementById('modalClose').click(); if (!b) P.points = 0; return; }
  if (P.hp < P.maxHp * 0.4) document.getElementById('bPot').dispatchEvent(new PointerEvent('pointerdown'));
  // pick a target and stick with it until it is gone, so two targets can never pull the bot back and forth
  const alive = (e) => e && !e.dead && G.enemies.includes(e);
  let near = null, nd = 1e9;
  for (const e of G.enemies) { if (e.dead || e.def.prop) continue; const d = Math.hypot(e.x - P.x, e.y - P.y); if (d < nd) { nd = d; near = e; } }
  if (near && near.awake && nd < 6) goal = { e: near };
  const stale = !goal || goal.floor !== G.floor || (goal.e ? !alive(goal.e) : goal.p ? !(G.pickups.includes(goal.p) && !goal.p.warned) : goal.o ? (goal.o.open || goal.o.used || !G.props.includes(goal.o)) : true) || G.t - goal.t > 40;
  if (stale) {
    const p = G.pickups.find((p) => p.kind !== 'heart' && p.kind !== 'potion' && !p.warned);
    const o = G.props.find((p) => (p.kind === 'chest' && !p.open) || p.kind === 'page' || p.kind === 'light' || (p.kind === 'shrine' && !p.used));
    goal = near && (near.awake || nd < 5) ? { e: near } : p ? { p } : o ? { o } : near ? { e: near } : null;
    if (goal) { goal.floor = G.floor; goal.t = G.t; }
  } else if (goal.floor == null) { goal.floor = G.floor; goal.t = G.t; }
  let tx, ty, fight = false, best = goal && goal.e, bd = best ? Math.hypot(best.x - P.x, best.y - P.y) : 1e9;
  if (goal) { const g = goal.e || goal.p || goal.o; tx = g.x; ty = g.y; fight = !!goal.e; }
  else { const s = G.props.find((p) => p.kind === 'stairs') || G.props.find((p) => p.kind === 'portal'); if (!s) return; tx = s.x; ty = s.y; if (G.near === s) { document.getElementById('prompt').dispatchEvent(new PointerEvent('pointerdown')); return; } }
  const ranged = false;
  const step = (fight && bd < 1.3) || ranged ? null : nextStep(G, P, tx, ty);
  const dx = step ? step[0] - P.x : 0, dy = step ? step[1] - P.y : 0, sx = dx - dy, sy = dx + dy;
  const len = Math.hypot(dx, dy); FT.joy.on = len > 0.01; if (FT.joy.on) { FT.joy.x = (dx - dy) / 2 / len; FT.joy.y = (dx + dy) / 4 / len; const n = Math.hypot(FT.joy.x, FT.joy.y); FT.joy.x /= n; FT.joy.y /= n; }
  FT.input.atk = fight && bd < 7;
  if (fight && bd < 4) for (let i = 0; i < 4; i++) if (P.ranks[i] && P.res >= 60) FT.cast(i); else if (P.ranks[i] && i === 0) FT.cast(0);
}
// live mode: watch the bot play
window.botLive = () => (window.bot = setInterval(botTick, 60));
// fast-forward mode: simulate the given number of game seconds at once (needs ?debug)
window.botRun = (seconds) => { for (let t = 0; t < seconds; t += 1 / 15) { botTick(); FT.tick(1 / 30); FT.tick(1 / 30); } return log; };
// plays the whole story from a fresh game of the given class and returns the log
window.botCampaign = (cls, maxMinutes = 90) => {
  document.querySelector('[data-t=new]').click(); document.querySelector('[data-t="pick:' + cls + '"]').click(); document.querySelector('[data-t=start]').click();
  document.getElementById('storySkip').click(); FT.enterFloor(1);
  for (let i = 0; i < maxMinutes; i++) { botRun(60); if (!FT.G.floor) { if (FT.P.acts >= 5) break; FT.enterFloor(FT.P.acts * 9 + 1); } }
  return { cls, acts: FT.P.acts, level: FT.P.level, minutes: Math.round(FT.G.t / 60), kills: FT.P.kills, pages: FT.P.pages.length, log };
};
// one-line summary of a whole campaign: lowest health per floor, and per boss "seconds/lowest health"
window.botReport = (cls, maxMinutes = 60) => {
  const r = botCampaign(cls, maxMinutes), P = FT.P;
  const lows = r.log.filter((l) => l.includes('before:')).map((l) => l.match(/before: (\d+)/)[1]);
  const bosses = r.log.filter((l) => l.includes('boss on')).map((l) => l.match(/took (\d+)s, lowest health (\d+)%/).slice(1, 3).join('s/') + '%');
  return JSON.stringify({ cls, acts: r.acts, level: r.level, minutes: r.minutes, pages: r.pages, deaths: r.log.filter((l) => l.includes('died')).length, floorLows: lows.join(','), bosses: bosses.join(' '), gold: P.gold, potions: P.potions, hp: P.maxHp });
};
