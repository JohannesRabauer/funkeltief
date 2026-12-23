// Path test: do companions, summoned minions and enemies ever get stuck? Open the game with ?debug, then
//   await import('/tools/pathtest.js'); await pathTest({ floors: [1, 12, 21], runs: 2 })
// It plays with the real game loop: the hero walks long routes with company behind, then stands still while every enemy comes.
const FT = window.FT, DT = 1 / 30;
const body = (e) => Math.min(e.r, 0.42) * 0.8;
const free = (x, y) => { const m = FT.G.map, a = Math.floor(x), b = Math.floor(y); return a >= 0 && b >= 0 && a < m.w && b < m.h && m.tiles[b * m.w + a] === 1; };
const inWall = (e) => { const r = body(e); return !(free(e.x - r, e.y - r) && free(e.x + r, e.y - r) && free(e.x - r, e.y + r) && free(e.x + r, e.y + r)); };
function field(x, y) { // steps to (x, y) from everywhere, independent of the game's own code
  const m = FT.G.map, D = new Int16Array(m.w * m.h).fill(-1), q = [Math.floor(y) * m.w + Math.floor(x)]; D[q[0]] = 0;
  for (let h = 0; h < q.length; h++) for (const n of [q[h] - 1, q[h] + 1, q[h] - m.w, q[h] + m.w]) if (m.tiles[n] === 1 && D[n] < 0) { D[n] = D[q[h]] + 1; q.push(n); }
  return D;
}
// in a fight: touching the hero or a companion, or a shooter in range with nothing in between
const line = (a, b) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.2); for (let i = 1; i < n; i++) if (!free(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n)) return false; return true; };
const fighting = (e) => [FT.P, ...FT.G.minions].some((k) => { const d = Math.hypot(k.x - e.x, k.y - e.y); return d < e.r + k.r + 1 || (d <= 6.1 && (e.ai === 'shoot' || e.ai === 'cast' || e.ai === 'charge') && line(e, k)); });
const at = (D, e) => D[Math.floor(e.y) * FT.G.map.w + Math.floor(e.x)];
const breathe = () => new Promise((r) => { const m = new MessageChannel(); m.port1.onmessage = () => r(); m.port2.postMessage(0); });
const quiet = () => { for (const i of ['dialog', 'story', 'modal']) { const d = document.getElementById(i); if (!d.hidden) (i === 'story' ? document.getElementById('storySkip') : i === 'modal' ? document.getElementById('modalClose') : d).click(); } };
const immortal = () => { const P = FT.P; P.hp = P.maxHp; for (const m of FT.G.minions) { m.hp = m.maxHp; m.life = 1e9; } };

window.pathTest = async ({ floors, runs = 1 }) => {
  const S = { followers: 0, followSec: 0, lostSec: 0, teleports: 0, frozenSec: 0, minionWallSec: 0, enemies: 0, arrived: 0, onTheWay: 0, stuck: 0, enemyWall: 0, examples: [], msPerTick: 0 };
  let ticks = 0, ms = 0; const tick = () => { const a = performance.now(); FT.tick(DT); ms += performance.now() - a; ticks++; };
  for (const f of floors) for (let run = 0; run < runs; run++) {
    const P = FT.P; P.comp = ['bertram', 'runa', 'keks']; FT.enterFloor(f); quiet();
    const G = FT.G, m = G.map, spawns = G.enemies; G.enemies = []; G.props = []; // walk first, alone with the company
    G.minions.push(...[0.3, 0.3, 0.5].map((r, i) => ({ ...G.minions[0], ally: undefined, f: undefined, type: i === 2 ? 'bonegiant' : 'skelly', r, def: { range: 1, rate: 1, speed: 3.6 }, x: P.x, y: P.y })));
    const all = [...G.minions]; S.followers += all.length; const last = all.map((k) => ({ x: k.x, y: k.y, hx: k.x, hy: k.y, still: 0 }));
    const cells = []; for (let i = 0; i < m.tiles.length; i++) if (m.tiles[i] === 1) cells.push(i);
    let goal = null, D = null;
    for (let i = 0; i < 60 / DT; i++) {
      if (!goal || at(D, P) <= 0) { const c = cells[Math.floor(Math.random() * cells.length)]; goal = [(c % m.w) + 0.5, Math.floor(c / m.w) + 0.5]; D = field(...goal); }
      const c = Math.floor(P.y) * m.w + Math.floor(P.x); let n = c; for (const k of [c - 1, c + 1, c - m.w, c + m.w]) if (D[k] >= 0 && D[k] < D[n]) n = k;
      const tx = (n % m.w) + 0.5, ty = Math.floor(n / m.w) + 0.5, d = Math.hypot(tx - P.x, ty - P.y) || 1, st = Math.min(d, 4.2 * DT); P.x += ((tx - P.x) / d) * st; P.y += ((ty - P.y) / d) * st; // the pace of a walking hero
      immortal(); tick(); quiet();
      const away = i % 6 === 0 ? field(P.x, P.y) : null;
      all.forEach((k, j) => {
        const l = last[j]; if (Math.hypot(k.x - l.x, k.y - l.y) > 1.2) S.teleports++; l.x = k.x; l.y = k.y; if (inWall(k)) S.minionWallSec += DT;
        if (!away) return; S.followSec += DT * 6; const far = at(away, k); if (far > 9) S.lostSec += DT * 6;
        const moved = Math.hypot(k.x - l.hx, k.y - l.hy); l.hx = k.x; l.hy = k.y; if (far > 4 && moved < 0.05) S.frozenSec += DT * 6;
      });
    }
    // now everything on the floor within reach comes for a hero who does not move, with the company standing around
    const c = cells[Math.floor(Math.random() * cells.length)]; P.x = (c % m.w) + 0.5; P.y = Math.floor(c / m.w) + 0.5; G.minions = G.minions.slice(0, 1 + (run % 3)); G.minions.forEach((k) => { k.x = P.x; k.y = P.y; k.dmg = 0; });
    const away = field(P.x, P.y); G.enemies = spawns.filter((e) => !e.def.prop && !e.boss && at(away, e) > 3).slice(0, 26); const en = [...G.enemies]; S.enemies += en.length;
    en.forEach((e) => { e.awake = true; e.dmg = 0; e.mod = null; e.hp = e.maxHp = 1e9; }); const mark = new Map();
    for (let i = 0; i < 45 / DT; i++) { immortal(); G.shots = []; G.warns = []; P.atk = 0; for (const e of en) { e.farT = 0; e.awake = true; } tick(); quiet(); if (i === Math.floor(41 / DT)) en.forEach((e) => mark.set(e, [e.x, e.y])); }
    const now = field(P.x, P.y);
    for (const e of en) {
      const left = at(now, e), a = mark.get(e), still = Math.hypot(e.x - a[0], e.y - a[1]) < 0.4, wall = inWall(e); if (wall) S.enemyWall++;
      if ((left >= 0 && left <= 8) || fighting(e)) S.arrived++; else if (!still) S.onTheWay++; else { S.stuck++; if (S.examples.length < 12) S.examples.push(`floor ${f} ${e.type} r${e.r.toFixed(2)} ${left} steps away${wall ? ', in a wall' : ''}, awake ${e.awake}, hero ${Math.hypot(e.x - P.x, e.y - P.y).toFixed(1)}, companion ${Math.min(...G.minions.map((k) => Math.hypot(e.x - k.x, e.y - k.y))).toFixed(1)} line ${line(e, P)}/${G.minions.map((k) => line(e, k))}, neighbours ${en.filter((o) => o !== e && Math.hypot(o.x - e.x, o.y - e.y) < o.r + e.r + 0.15).length}, jam ${e.jam}, state ${e.state}`); }
    }
    await breathe();
  }
  S.msPerTick = +(ms / ticks).toFixed(3); for (const k in S) if (typeof S[k] === 'number') S[k] = +S[k].toFixed(3);
  return S;
};
