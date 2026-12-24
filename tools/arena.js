// Skill gallery. Open the game with ?debug, then
//   await import('/tools/arena.js'); await newHero('necro', 9); arena(3); FT.cast(0); go(0.35)   // go() runs the given time and stops, so an effect can be looked at
window.sl = (ms) => new Promise((r) => setTimeout(r, ms));
window.newHero = async (cls, lv = 12, ranks = [1, 1, 1, 1]) => {
  const $ = (s) => document.querySelector(s); if (FT.P) { FT.toTitle(); await sl(150); }
  $('[data-t=new]').click(); const q = $('[data-t="slot:1"]') || $('[data-t^="slot:"]'); if (q) q.click(); $(`[data-t="pick:${cls}"]`).click(); $('[data-t=start]').click(); await sl(60);
  if (!$('#story').hidden) $('#storySkip').click(); await sl(60); let k = 0; while (!$('#dialog').hidden && k++ < 30) FT.ui.advance();
  FT.G.settings.sound = false; FT.P.level = lv; FT.P.ranks = [...ranks]; FT.recalc(); FT.P.hp = FT.P.maxHp; for (let i = 0; i < 6; i++) FT.P.flags['cut' + i] = 1;
};
/** The roomiest spot of a floor with n enemies in a half circle around the hero, who are hard to kill. */
window.arena = (f = 3, n = 7, tough = 6) => {
  FT.enterFloor(f); const G = FT.G, P = FT.P, near = G.enemies.filter((e) => !e.def.prop && !e.boss).slice(0, n); let best = [P.x, P.y], bs = 0;
  for (let y = 3; y < G.map.h - 3; y++) for (let x = 3; x < G.map.w - 3; x++) { if (!FT.walk(x + 0.5, y + 0.5)) continue; let s = 0; for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) if (FT.walk(x + dx + 0.5, y + dy + 0.5)) s++; if (s > bs) { bs = s; best = [x + 0.5, y + 0.5]; } }
  P.x = best[0]; P.y = best[1]; G.enemies = [];
  near.forEach((e, i) => { const a = i * 0.5 - 1.2, r = 2 + (i % 3) * 0.8; e.x = P.x + Math.cos(a) * r; e.y = P.y + Math.sin(a) * r; e.hx0 = e.x; e.hy0 = e.y; e.awake = true; e.hp = e.maxHp = e.maxHp * tough; if (FT.walk(e.x, e.y)) G.enemies.push(e); });
  P.dirx = 1; P.diry = 0; G.touch = true; P.res = 999; P.cds = [0, 0, 0, 0]; go(0.4);
};
window.go = (t) => { for (let i = 0; i < t * 60; i++) FT.tick(1 / 60); FT.G.freeze = 1e9; };
/** Seconds of play in one go while the hero keeps casting; returns damage dealt per second. */
window.dps = (sec, use, atk = true) => { const G = FT.G, P = FT.P; let done = 0; const was = new Map(G.enemies.map((e) => [e, e.hp])); FT.input.atk = atk; for (let i = 0; i < sec * 60; i++) { P.hp = P.maxHp; if (i % 6 === 0) for (const s of use) if (P.cds[s] <= 0 && P.res > 45) FT.cast(s); FT.tick(1 / 60); } FT.input.atk = false; for (const [e, h] of was) done += h - Math.max(0, e.hp); return Math.round(done / sec / P.dmg * 10) / 10; };
/** One sheet: every skill of the given classes, each stopped at its most violent moment. */
window.sheet = async (classes, times = {}, f = 3, w = 400, h = 300) => {
  const k = document.createElement('canvas'); k.id = 'sheet'; k.width = w * 4; k.height = h * classes.length; k.style.cssText = 'position:fixed;inset:0;z-index:9999;width:100%;height:100%;object-fit:contain;background:#000'; const c = k.getContext('2d'), g = document.querySelector('canvas#game') || document.querySelector('canvas');
  for (let r = 0; r < classes.length; r++) { await newHero(classes[r], 12, [3, 3, 3, 3]); for (let i = 0; i < 4; i++) { arena(f, 7); FT.cast(i); go((times[classes[r]] || [])[i] ?? 0.2); FT.G.texts = []; FT.G.cam.x = (FT.P.x - FT.P.y) * 32; FT.G.cam.y = (FT.P.x + FT.P.y) * 16; FT.paint(); const d = g.width / g.clientWidth; c.drawImage(g, (g.clientWidth / 2 - w / 2) * d, (g.clientHeight / 2 + 5 - h / 2) * d, w * d, h * d, i * w, r * h, w, h); c.fillStyle = '#fff'; c.font = '14px sans-serif'; c.fillText(classes[r] + ' ' + (i + 1), i * w + 8, r * h + 18); } }
  document.getElementById('sheet')?.remove(); document.body.append(k);
};
