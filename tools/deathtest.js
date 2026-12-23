// Death test: after the hero falls, nobody may still be hunting. Open the game with ?debug, then
//   await import('/tools/deathtest.js'); deathTest([1, 12, 21, 30])
window.deathTest = (floors) => floors.map((f) => {
  const FT = window.FT, G = FT.G, P = FT.P, el = (i) => document.getElementById(i);
  const quiet = () => { if (!el('dialog').hidden) el('dialog').click(); if (!el('story').hidden) el('storySkip').click(); };
  P.comp = ['bertram', 'runa', 'keks']; FT.enterFloor(f); quiet();
  const m = G.map, far = m.tiles.reduce((b, t, i) => { const d = Math.hypot((i % m.w) - m.start.x, Math.floor(i / m.w) - m.start.y); return t === 1 && d > b.d ? { d, i } : b; }, { d: 0, i: 0 }).i;
  P.x = (far % m.w) + 0.5; P.y = Math.floor(far / m.w) + 0.5;
  const mobs = G.enemies.filter((e) => !e.def.prop); mobs.forEach((e) => { e.awake = true; }); P.maxHp = P.hp = 1e7;
  for (let i = 0; i < 300; i++) { P.hp = P.maxHp; FT.tick(1 / 30); quiet(); } // ten seconds of being hunted by the whole floor
  const hunting = G.enemies.filter((e) => e.awake && !e.def.prop).length;
  P.hp = 1; P.potions = 0; P.buffs = []; P.dash = null; for (let i = 0; i < 40 && !P.dead; i++) { P.hurtT = 0; FT.hurtPlayer(1e9); }
  const died = P.dead; FT.ui.advance(); // "get up again"
  const awake = () => G.enemies.filter((e) => e.awake && !e.def.prop), awakeAfter = awake().length;
  for (let i = 0; i < 900; i++) { P.hp = P.maxHp; FT.tick(1 / 30); quiet(); } // half a minute of standing at the start
  return { floor: f, hunting, died, up: !P.dead, awakeAfter, comingLater: awake().length };
});
