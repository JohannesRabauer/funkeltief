// Glimmerdeep – what the stranger skills do. game.js hands in its tools (K) and calls these by the skill's `type`.
// c = { s: the skill with its rune, i: slot, aim, m: strength of the slot, k: damage per 1.0 of mult, dmg: k * mult }.
// Bosses and champions can't be charmed, thrown or swallowed; every skill hurts them instead, so none is useless against them.
import { INSULTS, JOKES } from './skills.js';

export function powers(K) {
  const { G, rnd, TAU, EL, MINIONS, L, dist, walk, canStand, los, moveEnt, bodyR, freeBody, text, ring, burst, shake, flash, rumble, kick, fxp, dust, debris, spike, mark, crack, gust, impact, sweep, scare, image, along, addBuff, heal, applyEl, freeze, hitEnemy, novaAt, playerShot, nearestEnemy, drop, dropGold, sfx, wake, wave } = K;
  const later = (t, fn) => G.sched.push({ own: K.P, t, fn });
  const thing = (o) => { const q = { own: K.P, t: 0, tick: 0, seed: rnd() * 99, dur: 1, x: K.P.x, y: K.P.y, ...o }; G.things.push(q); return q; };
  const foes = (x, y, r) => G.enemies.filter((e) => !e.dead && !e.def.prop && !K.friend(e) && Math.hypot(e.x - x, e.y - y) < r + e.r).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y));
  const big = (e) => e.boss || e.champ;
  const pct = (h) => K.P.maxHp * h;
  /** A place on the floor where the hero points, no further than range and never inside a wall. */
  const spot = (aim, range) => { const P = K.P; let d = Math.min(range, Math.hypot(aim.x - P.x, aim.y - P.y)); while (d > 0 && !walk(P.x + Math.cos(aim.a) * d, P.y + Math.sin(aim.a) * d)) d -= 0.25; d = Math.max(0, d); return { x: P.x + Math.cos(aim.a) * d, y: P.y + Math.sin(aim.a) * d }; };
  /** The enemy the hero points at, or else the nearest one in view. */
  const target = (aim, range) => { const P = K.P, ok = (e) => dist(e, P) < range + e.r && los(P.x, P.y, e.x, e.y); return foes(aim.x, aim.y, 1.6).find(ok) || foes(P.x, P.y, range).find(ok) || null; };
  const miss = (c) => { if (c.free) return; const P = K.P; P.cds[c.i] = Math.min(P.cds[c.i], 0.6); P.res = Math.min(P.maxRes, P.res + c.s.cost * 0.8); sfx('no'); };
  /** Somebody who helps out for a while. */
  const spawn = (type, x, y, o) => { const md = MINIONS[type]; if (!canStand(x, y, md.r)) { x = K.P.x; y = K.P.y; } const m = { own: K.P, type, def: md, x, y, r: md.r, cd: 0.2, t: rnd() * 9, flash: 0, face: K.P.face, atk: 0, rise: 0.35, dur: 0.35, seed: rnd(), life: 8, dmg: 0, ...o }; m.maxHp = m.hp = m.hp || pct(md.hp); G.minions.push(m); return m; };
  /** Something that stands there and is hated. */
  const decoy = (look, x, y, life, o = {}) => spawn('decoy', x, y, { look, life, hp: pct(1.1), rise: 0, sid: look, ...o });
  const sky = (x, y, dmg, el = 'shock', r = 0) => { fxp({ k: 'sky', x, y, s: rnd() * 90, dur: 0.24, color: EL[el] }); flash(x, y, 170, EL[el], 0.2); shake(0.1); sfx('hit'); if (r) novaAt(x, y, r, dmg, { color: EL[el], el }); };
  const say = (line) => thing({ kind: 'say', dur: 2.4, say: L(line), follow: 1 });
  /** Up into the air, and later down again. */
  const lift = (e, dur, land) => { if (big(e)) return false; if (!e.awake) wake(e); const own = K.P; e.liftT = e.liftD = dur; e.falling = 0; e.sleepT = 0; e.state = 'idle'; e.onLand = (q) => K.as(own, () => land(q)); return true; };
  const crash = (e, dmg, o = {}) => { impact(e.x, e.y, 0.3, { soft: 1 }); const x = e.x, y = e.y; hitEnemy(e, dmg, { knock: 0, stun: 0.7, ...o }); for (const q of foes(x, y, 1)) if (q !== e && !(q.liftT > 0)) hitEnemy(q, dmg * 0.3, { dot: true, fx: x, fy: y }); };
  const yank = (e, x, y, pow) => { const d = Math.hypot(e.x - x, e.y - y); if (big(e) || d < 0.9) return; const q = Math.min(15, Math.max(2, (d - 0.8) * pow)) / d; e.kx = (x - e.x) * q; e.ky = (y - e.y) * q; };
  const beat = (th, dt, every) => { th.tick -= dt; if (th.tick > 0) return false; th.tick += every; return true; };
  const bee = (x, y, dmg, s, o = {}) => { const a = rnd() * TAU; playerShot(a, { x, y, speed: s.big ? 7 : 8.5, dmg, seek: 8, life: 2, vis: s.big ? 'hornet' : 'bee', color: '#ffd84d', size: s.big ? 0.24 : 0.13, el: s.el, elc: s.big ? 0.8 : 0.4, fx: s.fx, knock: s.big ? 0.4 : 0, spec: s, quiet: 1, ...o }); };

  /** What a shot does besides hurting. */
  const HIT = {
    fairy() { const P = K.P; P.res = Math.min(P.maxRes, P.res + 5); if (rnd() < 0.12) dropGold(P.x, P.y, 0.5); },
    tie(e, s) { const n = s.knot; if (!n) return; if (n.x == null) { n.x = e.x; n.y = e.y; } n.all.push(e); for (const q of n.all) if (!q.dead) { yank(q, n.x, n.y, 5.5); G.fx.push({ k: 'bolt', x: n.x, y: n.y, x2: q.x, y2: q.y, color: '#d8b070', t: 0, dur: 0.18, seed: 1 }); } },
    suit(e, s) { const P = K.P, o = s.orbit ? 0.3 : 1; if (s.suit === 0) { heal(pct(0.018 * o)); text(P.x, P.y, '♥', '#ff5a6e'); } else if (s.suit === 1) { if (!e.dead) hitEnemy(e, s.dmg * 0.7, { dot: true, col: '#c8d0ff' }); } else if (s.suit === 2) { if (rnd() < 0.45 * o) dropGold(e.x, e.y, 0.6); } else e.stunT = Math.max(e.stunT, (e.boss ? 0.2 : 0.8) * o); },
    queen(e, s) { if ((e.dead || e.hp <= 0) && s.gen !== 3) for (let i = 0; i < 3; i++) bee(e.x, e.y, s.dmg, s.spec, { gen: (s.gen || 0) + 1 }); },
  };

  const POW = {
    // ------------------------------------------------------------ circling things
    orbit({ s, i, dmg, aim }) {
      const P = K.P; G.shots = G.shots.filter((q) => !(q.orbit && q.own === P && q.sid === s.id)); sfx('swing');
      for (let n = 0; n < s.count; n++) playerShot(0, { speed: 0.01, dmg, life: s.dur, size: s.size || 0.22, vis: s.vis, color: s.color, el: s.el, elc: s.elc ?? 0.5, knock: s.knock, pierce: 999, re: 0.45, guard: s.guard, fx: s.fx, suit: n % 4, sid: s.id, orbit: { a: aim.a + (n / s.count) * TAU, r: s.orad, w: s.ospd, grow: s.ogrow || 0, chain: s.chain } });
      if (s.snap) later(s.dur - 0.05, () => { if (P.dead) return; const a = Math.atan2(P.diry, P.dirx); kick(a, 0.8); playerShot(a, { speed: 14, dmg: (dmg / s.mult) * s.snap, vis: s.vis, size: 0.5, explode: 1.9, color: s.color, knock: 2, ground: 0 }); });
    },
    // ------------------------------------------------------------ bonecaller
    charm(c) {
      const { s, aim, dmg } = c, P = K.P, first = target(aim, 8); if (!first) return miss(c);
      if (s.v === 'voodoo') { const e = first; if (!e.awake) wake(e); e.voodoo = s.dur; e.strings = P; e.stunT = Math.max(e.stunT, big(e) ? 0.5 : s.dur); hitEnemy(e, dmg, { knock: 0 }); sfx('raise'); ring(e.x, e.y, 3.6, s.color, 0.7); return; }
      const l = [first, ...foes(first.x, first.y, 4).filter((e) => e !== first)].slice(0, s.n); sfx('raise');
      for (const e of l) {
        G.fx.push({ k: 'bolt', x: P.x, y: P.y, x2: e.x, y2: e.y, color: s.color, t: 0, dur: 0.3, seed: rnd() * 99 }); if (!e.awake) wake(e);
        if (big(e)) { hitEnemy(e, dmg * (s.v === 'burst' ? 3 : 2.6), { stun: 1 }); if (s.v === 'soak') P.soak = { e, t: s.dur, k: 0.35 }; continue; }
        const dur = s.dur * (e.elite ? 0.6 : 1); e.charmT = dur; e.strings = P; e.puppetD = dmg * 0.85; e.state = 'idle'; e.stunT = 0;
        if (s.v === 'soak') { e.puppetD = 0; P.soak = { e, t: dur, k: 0.65 }; }
        let done = false; const end = () => { if (done) return; done = true; e.charmT = 0; const x = e.x, y = e.y;
          if (s.v === 'burst') { novaAt(x, y, 2.5, dmg * 1.7, { color: s.color, big: 1, knock: 1.4, weight: 0.8 }); }
          if (!e.dead) { e.stag = 0.6; hitEnemy(e, dmg * 2, { stun: 1, knock: 0 }); } };
        if (s.v === 'burst') e.last = end; later(dur, end);
      }
    },
    drop({ s, i, aim, dmg, m }) {
      const P = K.P;
      if (s.v === 'nap') { addBuff(s.id, s.dur, { invuln: 1, regen: (s.heal * 100) / s.dur }); P.held = s.dur; P.box = 'coffin'; later(s.dur, () => { P.box = null; }); sfx('slam'); impact(P.x, P.y, 0.5); return; }
      const at = spot(aim, s.range), n = s.n && s.v === 'row' ? s.n : 1, a = aim.a, fall = 0.42;
      for (let q = 0; q < n; q++) {
        const x = n > 1 ? P.x + Math.cos(a) * (1.6 + q * 1.35) : at.x, y = n > 1 ? P.y + Math.sin(a) * (1.6 + q * 1.35) : at.y; if (!walk(x, y)) break;
        const kind = s.v === 'smash' ? 'colossus' : 'coffin';
        later(q * 0.13, () => thing({ kind, x, y, dur: fall, falls: fall, sc: n > 1 ? 0.7 : 1, end() {
          novaAt(x, y, s.radius, dmg, { stun: s.stun, knock: 1, big: 1, weight: s.v === 'smash' ? 1.4 : n > 1 ? 0.45 : 0.85, color: '#c9a8ff' });
          if (kind === 'colossus') { debris(x, y, 26, 1.5, '#e2d9c2'); for (let j = 0; j < 9; j++) spike(x + Math.cos(j * 0.7) * 1.6, y + Math.sin(j * 0.7) * 1.6, 'bone', 20 + rnd() * 22, 6); }
          else if (s.dur && n === 1) decoy('coffin', x, y, s.dur, { onEnd: (d) => debris(d.x, d.y, 8, 0.8, '#5a4030') });
          if (s.v === 'lodgers') for (let j = 0; j < s.n; j++) spawn('skelly', x + Math.cos(j * 1.6) * 0.7, y + Math.sin(j * 1.6) * 0.7, { hp: pct(0.4) * m, dmg: K.P.dmg * 0.62 * m * (1 + K.pv('minion')), life: s.life, sid: s.id, rage: 3 });
        } }));
      }
      sfx('swing');
    },
    dance({ s, dmg, m }) {
      const P = K.P, c0 = { x: P.x, y: P.y }; sfx('order');
      if (s.corpses) { const l = G.corpses.filter((b) => b.rest && b.t < 90 && Math.hypot(b.x - P.x, b.y - P.y) < 6.5).slice(0, s.corpses); G.corpses = G.corpses.filter((b) => !l.includes(b)); while (l.length < 2) l.push({ x: P.x + (rnd() - 0.5) * 2, y: P.y + (rnd() - 0.5) * 2 }); for (const b of l) spawn('skelly', b.x, b.y, { hp: pct(0.4) * m, dmg: P.dmg * 0.55 * m * (1 + K.pv('minion')), life: s.dur + 8, sid: s.id }); }
      thing({ kind: 'dance', ...c0, r: s.radius, dur: s.dur, n: 0, follow: s.follow, step(dt, th) {
        const on = beat(th, dt, 0.5); if (on) { th.n++; sfx(th.n % 2 ? 'tick' : 'thud'); ring(th.x, th.y, s.radius, '#c9a8ff', 0.35); wave(th.x, th.y, 0.18, s.radius); }
        for (const e of foes(th.x, th.y, s.radius)) {
          if (!e.awake) wake(e); const d = Math.hypot(e.x - th.x, e.y - th.y) || 1;
          if (!e.boss) { const hold = e.champ ? 0.5 : 1; if (hold === 1) { e.stunT = Math.max(e.stunT, 0.12); e.zT = 0.12; e.z = Math.abs(Math.sin(th.t * TAU)) * 9; } moveEnt(e, (-(e.y - th.y) / d) * 2.2 * hold * dt, ((e.x - th.x) / d) * 2.2 * hold * dt, bodyR(e)); if (on && s.pogo && !e.champ) { const a = rnd() * TAU; e.kx = Math.cos(a) * 10; e.ky = Math.sin(a) * 10; e.slam = dmg * 0.8; } }
          if (on) hitEnemy(e, dmg, { dot: true, col: '#c9a8ff', fx: th.x, fy: th.y });
        }
      }, end(th) { if (!s.finale) return; for (const e of foes(th.x, th.y, s.radius + 0.6)) applyEl(e, 'curse', 1); novaAt(th.x, th.y, s.radius + 0.6, dmg * s.finale, { color: '#c9a8ff', big: 1, weight: 1.1, knock: 1.6 }); } });
    },
    hedge({ aim, k, s }) { const P = K.P; for (let q = 1; q < 9; q++) { const x = P.x + Math.cos(aim.a) * q * 1.05, y = P.y + Math.sin(aim.a) * q * 1.05; if (!walk(x, y)) break; later(q * 0.05, () => { for (let j = 0; j < 3; j++) spike(x + (rnd() - 0.5) * 0.7, y + (rnd() - 0.5) * 0.7, 'bone', 18 + rnd() * 20, 5, 5); G.zones.push({ own: K.P, x, y, r: 0.65, t: 0, dur: 5, tick: 0, dmg: k * 0.42, slow: 1, vis: 'bones', el: 'bleed' }); }); } },
    // ------------------------------------------------------------ iron warden
    strip({ s, aim, dmg }) {
      const P = K.P; sfx('clang'); impact(P.x, P.y, 0.5, { soft: 1 }); addBuff(s.id, s.dur, s.buff);
      if (s.v === 'rain') { const at = spot(aim, s.range); for (let n = 0; n < 12; n++) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * s.radius, x = at.x + Math.cos(a) * r, y = at.y + Math.sin(a) * r; later(0.25 + n * 0.08, () => thing({ kind: 'plate', x, y, dur: 0.3, falls: 0.3, end() { if (walk(x, y)) novaAt(x, y, 1, dmg, { knock: 0.3, color: '#cdd4e0' }); debris(x, y, 2, 0.6, '#aab2c2'); sfx('clang'); } })); } return; }
      for (let n = 0; n < s.count; n++) playerShot((n / s.count) * TAU, { speed: s.speed, dmg, vis: 'plate', color: '#cdd4e0', size: 0.24, knock: s.knock, back: s.back, pierce: s.back ? 99 : s.pierce || 1, el: s.el, life: s.back ? 1.6 : 0.8 });
    },
    taunt({ s, dmg }) {
      const P = K.P, l = foes(P.x, P.y, s.radius), joke = s.v === 'joke'; say((joke ? JOKES : INSULTS)[Math.floor(rnd() * (joke ? JOKES : INSULTS).length)]); sfx(joke ? 'order' : 'roar'); ring(P.x, P.y, s.radius, '#ffb060', 0.5); rumble(0.5);
      if (s.v === 'duel') { const e = l.sort((a, b) => b.maxHp - a.maxHp)[0]; if (!e) return; if (!e.awake) wake(e); e.vulnT = s.dur; hitEnemy(e, dmg, { knock: 0 }); addBuff(s.id, s.dur, { dmg: s.solo, shield: 0.85 }); for (const q of l) if (q !== e && !q.boss) { q.fearT = q.elite ? 2 : 4; q.state = 'idle'; } return; }
      for (const e of l) { if (!e.awake) wake(e); e.fearT = 0; e.prey = P; if (joke) { e.stunT = Math.max(e.stunT, big(e) ? 0.4 : 1.6); e.zT = 1.4; text(e.x, e.y, 'HA', '#ffe9a8'); } else { hitEnemy(e, dmg, { dot: true, col: '#ffb060' }); if (s.v === 'weak') e.weakT = s.dur; else if (!big(e)) e.slowT = 0; } }
      if (joke) { const h = pct(Math.min(0.35, s.heal * l.length)); heal(h); if (h) text(P.x, P.y, '+' + Math.round(h), '#7ee58a'); }
      if (s.per && l.length) addBuff(s.id, s.dur, { dmg: Math.min(s.per * 7, s.per * l.length), shield: 0.8, encore: s.encore });
    },
    bridge({ s, aim, dmg, k }) {
      const P = K.P, a = aim.a, x0 = P.x, y0 = P.y, cx = Math.cos(a), cy = Math.sin(a); let len = 1; while (len < s.len && walk(x0 + cx * (len + 0.3), y0 + cy * (len + 0.3))) len += 0.25;
      const each = (n, fn) => { for (let q = 0; q < n; q++) { const d = ((q + 0.6) / n) * len; fn(x0 + cx * d, y0 + cy * d, q); } }, cut = (o) => along(x0, y0, x0 + cx * len, y0 + cy * len, s.wide, (e) => hitEnemy(e, dmg, { fx: x0, fy: y0, ...o }));
      if (s.v === 'gate') { sfx('clang'); each(8, (x, y, q) => later(q * 0.03, () => { for (let j = -1; j < 2; j++) spike(x - cy * j * 0.6, y + cx * j * 0.6, 'iron', 34 + rnd() * 10, 4, 2.6, 0); })); shake(0.4); cut({ stun: s.stun, knock: 0 }); return; }
      const up = s.v === 'toss';
      thing({ kind: 'bridge', a, len, wide: s.wide, dur: up ? 0.5 : 0.3 + (s.v === 'carpet' ? 7 : 0.9), falls: 0.3, up, carpet: s.v === 'carpet', step(dt, th) {
        if (!th.down && th.t >= (up ? 0.05 : 0.3)) { th.down = 1; impact(x0 + cx * len * 0.55, y0 + cy * len * 0.55, 1.05); kick(a, 1); each(3, (x, y) => { dust(x, y, 1, 5); debris(x, y, 5, 0.8, '#6a4a2e'); });
          if (up) along(x0, y0, x0 + cx * len, y0 + cy * len, s.wide, (e) => { if (!lift(e, 0.65, (q) => crash(q, dmg, { stun: 1 }))) return hitEnemy(e, dmg * 1.1, { stun: 0.6 }); const d = dist(e, P) + 2.2; e.fly = { vx: (-cx * d) / 0.65, vy: (-cy * d) / 0.65 }; }); else cut({ stun: s.stun, knock: 0.2 });
          if (s.v === 'moat') each(4, (x, y) => { mark('ice', x, y, 1, 6); G.zones.push({ own: K.P, x, y, r: 1.15, t: 0, dur: 5.5, tick: 0.2, dmg: k * 0.16, slow: 1, vis: 'water', el: 'chill' }); }); }
        if (s.v === 'carpet' && th.down) for (const h of K.heroes()) { const q = Math.max(0, Math.min(len, (h.x - x0) * cx + (h.y - y0) * cy)); if (Math.hypot(h.x - x0 - cx * q, h.y - y0 - cy * q) < s.wide + 0.2) K.as(h, () => addBuff('carpet', 0.4, { dmg: 0.4, regen: 4 })); }
      } }); sfx('swing');
    },
    // ------------------------------------------------------------ fist monk
    tea({ s, aim, dmg, m }) {
      const P = K.P; if (s.v === 'throw') { const at = spot(aim, s.range); thing({ kind: 'pot', ...at, dur: 0.45, falls: 0.45, end(th) { novaAt(th.x, th.y, s.radius, dmg, { el: 'burn', color: '#e8f0d8', knock: 1.2, big: 1, weight: 0.5 }); debris(th.x, th.y, 9, 0.9, '#5a8a7a'); G.zones.push({ own: K.P, x: th.x, y: th.y, r: s.radius * 0.8, t: 0, dur: 2.5, tick: 0.3, dmg: dmg * 0.07, slow: 1, vis: 'steam', el: 'burn' }); } }); return; }
      const guests = s.v === 'guests'; sfx('potion');
      thing({ kind: 'pot', r: s.radius, dur: s.dur, follow: s.v === 'carry', steam: 1, step(dt, th) {
        if (guests) for (const e of foes(th.x, th.y, 5.5)) { if (big(e) || e.sat === th) continue; if (!e.awake) wake(e); const d = Math.hypot(e.x - th.x, e.y - th.y); if (d < 1.5 + e.r) { e.sat = th; e.sleepT = 3.2; e.state = 'idle'; } else { e.stunT = Math.max(e.stunT, 0.1); moveEnt(e, ((th.x - e.x) / d) * 3 * dt, ((th.y - e.y) / d) * 3 * dt, bodyR(e)); } }
        if (!beat(th, dt, 0.5)) return;
        for (const h of K.heroes()) if (!h.dead && Math.hypot(h.x - th.x, h.y - th.y) < s.radius) K.as(h, () => { if (s.heal) heal(h.maxHp * s.heal * 0.5 * (0.75 + m * 0.25)); if (s.v === 'green') addBuff('tea', 0.8, { haste: 0.55, speed: 0.15 }); });
        if (dmg) for (const e of foes(th.x, th.y, s.radius)) hitEnemy(e, dmg, { dot: true, col: '#dff0d0', slow: 0.6, fx: th.x, fy: th.y });
      } });
    },
    pass(c) {
      const { s, aim, dmg } = c, P = K.P; let e = target(aim, s.range), prev = P, bank = 0; if (!e) return miss(c);
      const seen = new Set(), ELS = ['burn', 'poison', 'chill', 'shock']; let n = 0, k = 1; sfx('swing');
      const hop = () => {
        if (e.dead && !seen.size) return; const x = prev.x, y = prev.y; G.fx.push({ k: 'bolt', x, y, x2: e.x, y2: e.y, color: '#ffd9a0', t: 0, dur: 0.2, seed: rnd() * 99 }); fxp({ k: 'gale', x, y, a: Math.atan2(e.y - y, e.x - x), arc: 0.2, r: Math.hypot(e.x - x, e.y - y), s: rnd() * 90, dur: 0.18, color: '#ffe2b0' });
        n++; seen.add(e); const at = { x: e.x, y: e.y }, here = e, d = dmg * k; k += s.step;
        const next = foes(at.x, at.y, 4.6).filter((q) => q !== here), nx = next.find((q) => !seen.has(q)) || (s.step === 0 || s.punch ? next[0] : null), last = n >= s.hops || (!nx && (here.dead || n >= Math.ceil(s.hops / 2)));
        if (s.punch) { bank += d; if (last) { impact(at.x, at.y, 0.7); hitEnemy(here, bank * s.punch, { knock: 1.6, fx: x, fy: y }); } else { here.sq = 1; sfx('tick'); } } else hitEnemy(here, d, { knock: 0.35, fx: x, fy: y, el: s.mix ? ELS[Math.floor(rnd() * 4)] : undefined });
        prev = at; if (last) { if (s.mend) { heal(pct(s.mend * n)); text(P.x, P.y, '+' + Math.round(pct(s.mend * n)), '#7ee58a'); } return; }
        e = nx || here; if (nx || !here.dead) later(0.09, hop);
      }; hop();
    },
    float({ s, dmg }) {
      const P = K.P; sfx('gust'); gust(P.x, P.y, s.radius, 0.7, { spin: 2, color: '#ffe2b0' });
      if (s.v === 'feather') { addBuff(s.id, s.dur, s.buff); novaAt(P.x, P.y, s.radius * 0.7, dmg, { knock: 1.5, color: '#fff6e0' }); return; }
      const x = P.x, y = P.y, l = foes(x, y, s.radius), n = l.filter((e) => !big(e)).length, point = s.v === 'point', k = point ? 1 + 0.22 * n : 1;
      for (const e of l) {
        if (big(e)) { hitEnemy(e, dmg * (s.v === 'ceiling' ? 1.9 : 1), { stun: 1 }); continue; }
        lift(e, s.dur * (0.9 + rnd() * 0.2), (q) => { if (s.v !== 'ceiling') return crash(q, dmg * k); crash(q, dmg); });
        if (s.v === 'ceiling') later(s.dur * 0.45, () => { if (!e.dead) { hitEnemy(e, dmg, { knock: 0 }); dust(e.x, e.y, 0.5, 4); } });
        if (point) { const d = Math.hypot(e.x - x, e.y - y); e.fly = { vx: (x + P.dirx * 1.2 - e.x) / s.dur, vy: (y + P.diry * 1.2 - e.y) / s.dur, d }; }
      }
      if (s.v === 'moon') thing({ kind: 'none', dur: s.dur, step(dt, th) { const on = beat(th, dt, 0.7); for (const e of l) if (!e.dead && e.liftT > 0) { if (on) { const a = rnd() * TAU; e.fly = { vx: Math.cos(a) * 1.8, vy: Math.sin(a) * 1.8 }; const q = l.find((o) => o !== e && !o.dead && o.liftT > 0 && dist(o, e) < 1.6); if (q) { hitEnemy(e, dmg * 0.22, { dot: true }); hitEnemy(q, dmg * 0.22, { dot: true }); sfx('thud'); } } } } });
    },
    spirit({ s, dmg, k }) {
      const P = K.P, x = P.x, y = P.y, f = G.floor; sfx('inhale'); image(P, null, 0.6); flash(x, y, 160, '#ffe2b0', 0.4); addBuff(s.id, s.dur, { ...s.buff, spirit: 1 });
      if (s.v === 'nirvana') { ring(x, y, 2.5, '#fff6e0', 0.6); return; }
      const body = s.v === 'walker' ? spawn('shadow', x, y, { hero: 1, look: 'hero', cls: P.cls, gear: P.equip, hp: pct(0.9), dmg: k * 0.8, life: s.dur, sid: s.id }) : decoy('hero', x, y, s.dur + 0.1, { cls: P.cls, gear: P.equip, sit: 1, sid: s.id });
      if (s.v === 'stay' || s.v === 'walker') return;
      later(s.dur, () => { if (P.dead || G.floor !== f || dist(P, { x, y }) > 26) return; const ox = P.x, oy = P.y; for (let q = 1; q < 6; q++) image({ x: ox + ((x - ox) * q) / 6, y: oy + ((y - oy) * q) / 6 }, null, 0.2 + q * 0.05); along(ox, oy, x, y, 0.9, (e) => hitEnemy(e, dmg, { knock: 0.8 })); P.x = x; P.y = y; body.life = 0; sfx('gust'); shake(0.3); if (s.v === 'ego') novaAt(x, y, 3.2, dmg * 1.2, { color: '#ffd9a0', big: 1, weight: 1.1, knock: 2 }); else novaAt(x, y, 1.8, dmg * 0.6, { color: '#ffe2b0', knock: 1 }); });
    },
    // ------------------------------------------------------------ storm mage
    globe({ s, aim, dmg }) {
      const at = spot(aim, s.range); sfx('ice'); mark('ice', at.x, at.y, s.radius, s.dur + 1);
      thing({ kind: 'globe', ...at, r: s.radius, dur: s.dur, tick: 0.3, step(dt, th) { for (const e of foes(at.x, at.y, s.radius)) { const d = Math.hypot(e.x - at.x, e.y - at.y); if (!e.boss && d > s.radius - 0.35) moveEnt(e, ((at.x - e.x) / d) * 6 * dt, ((at.y - e.y) / d) * 6 * dt, bodyR(e)); } if (beat(th, dt, 0.5)) for (const e of foes(at.x, at.y, s.radius)) hitEnemy(e, dmg, { dot: true, col: EL.chill, el: 'chill', fx: at.x, fy: at.y }); }, end() { burst(at.x, at.y, '#e8f6ff', 18); sfx('shatter'); } });
    },
    cloud({ s, dmg }) {
      const P = K.P; G.things = G.things.filter((q) => !(q.kind === 'cloud' && q.own === P)); sfx('thunder');
      for (let n = 0; n < s.n; n++) thing({ kind: 'cloud', dur: s.dur, tick: 0.3 + n * 0.2, power: 1, small: s.n > 1, snow: s.el === 'chill', umbrella: s.v === 'umbrella', x: P.x - 0.6, y: P.y - 0.6, step(dt, th) {
        const a = G.t * 0.9 + (n / s.n) * TAU, tx = P.x + Math.cos(a) * (s.v === 'umbrella' ? 0.2 : 1.1), ty = P.y + Math.sin(a) * (s.v === 'umbrella' ? 0.2 : 1.1); th.x += (tx - th.x) * Math.min(1, dt * 3); th.y += (ty - th.y) * Math.min(1, dt * 3);
        if (s.v === 'umbrella') sweep(P.x, P.y, 1.7); if (!beat(th, dt, s.rate)) return;
        if (s.v === 'mood' && rnd() < 0.1) { sky(P.x, P.y, 0); P.hp = Math.max(1, P.hp - pct(0.05)); text(P.x, P.y, '-' + Math.round(pct(0.05)), '#ff5a5a'); return; }
        const l = foes(P.x, P.y, s.range).filter((e) => e.awake); if (!l.length) return; const e = l[Math.floor(rnd() * Math.min(3, l.length))];
        if (s.el === 'chill') { G.fx.push({ k: 'bolt', x: th.x, y: th.y, x2: e.x, y2: e.y, color: '#e8f6ff', t: 0, dur: 0.12, seed: rnd() * 99 }); hitEnemy(e, dmg, { dot: true, col: EL.chill, el: 'chill' }); } else { sky(e.x, e.y); hitEnemy(e, dmg * th.power, { dot: true, col: EL.shock, el: rnd() < 0.5 ? 'shock' : undefined }); }
        if (s.v === 'mood') th.power += 0.13;
      } });
    },
    dice({ s, aim, dmg }) {
      const P = K.P, at = spot(aim, s.range), v = []; for (let n = 0; n < s.n; n++) v.push(s.lo + Math.floor(rnd() * (7 - s.lo))); const same = s.v === 'pair' && v[0] === v[1]; sfx('tick');
      v.forEach((val, n) => { const x = at.x + (s.n > 1 ? (rnd() - 0.5) * (s.v === 'five' ? 3.6 : 1.6) : 0), y = at.y + (s.n > 1 ? (rnd() - 0.5) * (s.v === 'five' ? 3.6 : 1.6) : 0);
        thing({ kind: 'die', x: P.x, y: P.y, val, dur: 1, small: s.n > 2, step(dt, th) { const q = Math.min(1, th.t / 0.5); th.x = x * q + (th.x0 ??= P.x) * (1 - q); th.y = y * q + (th.y0 ??= P.y) * (1 - q); if (th.t < 0.62 || th.did) return; th.did = 1;
          const r = walk(x, y) ? s.radius : 0.1, risk = s.v === 'risk', f = (risk ? [0, 0.4, 0.5, 0.6, 0.8, 6.8] : [0.2, 0.75, 1, 1.35, 1.8, 3])[val - 1] * (same ? 3 : 1) * dmg;
          text(x, y, val + (same ? ' ×3' : ''), val === 6 ? '#ffe14d' : '#ffffff', val === 6);
          if (val === 1) { dust(x, y, 0.4, 4); sfx('poof'); if (risk) { P.hp = Math.max(1, P.hp - pct(0.18)); sky(P.x, P.y, 0); text(P.x, P.y, '-' + Math.round(pct(0.18)), '#ff5a5a', true); } else novaAt(x, y, r, f, {}); }
          else if (val === 2) novaAt(x, y, r, f, { el: 'chill', color: EL.chill }); else if (val === 3) novaAt(x, y, r, f, { el: 'burn', color: EL.burn });
          else if (val === 4) { sky(x, y); novaAt(x, y, r, f, { el: 'shock', color: EL.shock }); } else if (val === 5) novaAt(x, y, r * 1.35, f, { knock: 2, big: 1, weight: 0.7, color: '#c9a8ff' });
          else { novaAt(x, y, r * 1.6, f, { knock: 1.6, big: 1, weight: 1.35, color: '#ffe14d', el: 'burn', stun: 0.8 }); mark('scorch', x, y, r, 10); for (let q = 0; q < 2; q++) dropGold(x, y, 0.6); }
        } }); });
    },
    frog({ s, dmg }) {
      const P = K.P; G.things = G.things.filter((q) => !(q.kind === 'frog' && q.own === P)); sfx('raise'); let n = Math.floor(rnd() * 4);
      const bolt = (th, k) => { for (const e of foes(th.x, th.y, 6).slice(0, 2)) { sky(e.x, e.y); hitEnemy(e, dmg * k, { dot: true, col: EL.shock, el: rnd() < 0.4 ? 'shock' : undefined }); } };
      const W = [bolt, (th, k) => { for (const e of foes(th.x, th.y, 6).slice(0, 4)) { fxp({ k: 'fall', x: e.x, y: e.y, dur: 0.25, color: '#d8f4ff' }); hitEnemy(e, dmg * 0.6 * k, { dot: true, col: EL.chill, el: 'chill' }); } sfx('ice'); },
        (th, k) => { for (const e of foes(th.x, th.y, 6).slice(0, 2)) { const x = e.x, y = e.y; fxp({ k: 'fall', x, y, dur: 0.35, color: '#ff8a3a' }); later(0.33, () => { novaAt(x, y, 1.2, dmg * 0.8 * k, { el: 'burn', color: EL.burn }); mark('scorch', x, y, 0.5, 7); }); } },
        (th, k) => { for (const h of K.heroes()) if (!h.dead) K.as(h, () => { heal(h.maxHp * 0.035 * k); text(h.x, h.y, '+' + Math.round(h.maxHp * 0.035 * k), '#ffe98a'); flash(h.x, h.y, 150, '#ffe98a', 0.4); }); }];
      thing({ kind: 'frog', x: P.x + 0.9, y: P.y - 0.5, toad: s.v === 'toad', dur: s.dur, tick: 0.5, hop: 0, step(dt, th) {
        const e = foes(th.x, th.y, 6)[0], goal = s.v === 'toad' && e && dist(e, P) < 7 ? e : P, d = Math.hypot(goal.x - th.x, goal.y - th.y), want = goal === P ? 1.8 : 1.5; if (d > want) { th.hop += dt * 7; const v = Math.min(5, 2 + d) * dt; th.x += ((goal.x - th.x) / d) * v; th.y += ((goal.y - th.y) / d) * v; } else th.hop = 0;
        if (!beat(th, dt, s.rate)) return; th.croak = th.t; sfx('thud');
        if (s.v === 'toad') { const q = foes(th.x, th.y, 2.8)[0]; if (!q) return; if (!q.awake) wake(q); th.tongue = { x: q.x, y: q.y, t: th.t }; if (!big(q) && !q.elite && q.hp < q.maxHp * 0.4) { text(q.x, q.y, 'GULP', '#9ad04a', true); hitEnemy(q, q.hp * 3, { dot: true }); } else hitEnemy(q, dmg * 1.7, { knock: 0.2, fx: th.x, fy: th.y }); return; }
        n = (n + 1) % 4; W[s.v === 'storm' ? 0 : s.v === 'doctor' ? 3 : n](th, s.v === 'doctor' ? 1.25 : 1); th.w = s.v === 'storm' ? 0 : s.v === 'doctor' ? 3 : n;
      }, end(th) { if (s.v === 'rainbow') { th.w = 4; ring(th.x, th.y, 6, '#ffb0e0', 0.8); for (let q = 0; q < 6; q++) later(q * 0.22, () => W[q % 3](th, 2.6)); W[3](th, 5); } burst(th.x, th.y, '#7ad06a', 10); } });
    },
    loop({ s, i, aim, m, k }) {
      const P = K.P; sfx('inhale');
      if (s.v === 'second') { addBuff(s.id, s.dur, { second: 1 }); ring(P.x, P.y, 1.6, '#ffe9a8', 0.6); return; }
      if (s.v === 'fast') { P.hp = Math.max(1, P.hp - pct(0.12)); addBuff(s.id, s.dur, { haste: 0.45, speed: 0.3, rush: 1 }); gust(P.x, P.y, 3, 0.5, { spin: 4 }); return; }
      if (s.v === 'slow') { const at = spot(aim, s.range); thing({ kind: 'bubble', ...at, r: 3.1, dur: s.dur, step(dt) { for (const e of foes(at.x, at.y, 3.1)) e.timeT = 0.15; for (const q of G.shots) if (q.side === 'e' && Math.hypot(q.x - at.x, q.y - at.y) < 3.1) { q.x -= q.vx * dt * 0.75; q.y -= q.vy * dt * 0.75; } } }); return; }
      if (s.v === 'deja') { const l = P.lastCast; if (!l) return miss({ s, i }); for (const t of [0.15, 0.6]) later(t, () => { if (P.dead || P.dash || P.leap || P.held > 0) return; image(P, null, 0.4); K.fire(l.s, l.i, m * s.echo, K.getAim()); }); return; }
      const f = G.floor, at = { x: P.x, y: P.y, hp: P.hp }, rec = (P.loop = { sum: 0 });
      thing({ kind: 'clock', x: at.x, y: at.y, dur: s.dur }); later(s.dur, () => { if (P.loop === rec) P.loop = null; if (P.dead || G.floor !== f || dist(P, at) > 26) return; image(P, null, 0.5); flash(P.x, P.y, 140, '#9be8ff', 0.3); P.dash = P.leap = null; P.x = at.x; P.y = at.y; if (P.hp < at.hp) { text(P.x, P.y, '+' + Math.round(at.hp - P.hp), '#7ee58a'); P.hp = at.hp; } novaAt(P.x, P.y, s.radius, k * 0.6 + Math.min(rec.sum * s.echo, k * 14), { color: '#9be8ff', big: 1, weight: 0.8, knock: 0.6 }); sfx('thunder'); });
    },
    wish({ s, aim, dmg }) {
      const at = spot(aim, 7); fxp({ k: 'fall', ...at, dur: 0.5, color: '#fff2a0' });
      later(0.5, () => { const P = K.P, n = Math.floor(rnd() * 4), rage = n === 3; novaAt(at.x, at.y, s.radius * (rage ? 1.35 : 1), dmg * (rage ? 3 : 1), { color: '#fff2a0', big: 1, weight: rage ? 1.2 : 0.5, knock: 1, el: 'burn' }); burst(at.x, at.y, '#fff2a0', 16); if (n === 0) { heal(pct(0.22)); text(P.x, P.y, '+' + Math.round(pct(0.22)), '#7ee58a', true); } else if (n === 1) { P.res = P.maxRes; text(P.x, P.y, '✨', '#6ec3ff', true); } else if (n === 2) for (let q = 0; q < 4; q++) dropGold(at.x, at.y, 1); });
    },
    coil({ x, y, k, dur }) { thing({ kind: 'coil', x, y, dur, step(dt, th) { if (!beat(th, dt, 0.55)) return; for (const e of foes(x, y, 3.6).slice(0, 2)) { G.fx.push({ k: 'bolt', x, y, x2: e.x, y2: e.y, color: EL.shock, t: 0, dur: 0.16, seed: rnd() * 99 }); hitEnemy(e, k * 0.62, { dot: true, col: EL.shock, stun: 0.15 }); } } }); },
    // ------------------------------------------------------------ shapeshifter
    plant({ s, aim, dmg }) {
      const at = spot(aim, s.range); impact(at.x, at.y, 0.5); sfx('raise'); for (let q = 0; q < 5; q++) spike(at.x + Math.cos(q * 1.3) * 0.7, at.y + Math.sin(q * 1.3) * 0.7, 'root', 20 + rnd() * 20, 5, 1.3);
      thing({ kind: 'plant', ...at, dur: s.dur, bite: 0, step(dt, th) { th.bite = Math.max(0, th.bite - dt * 5); if (!beat(th, dt, s.rate)) return; const e = foes(at.x, at.y, s.radius)[0]; if (!e) { th.tick = 0.1; return; } th.bite = 1; th.a = Math.atan2(e.y - at.y, e.x - at.x); sfx('hit'); hitEnemy(e, dmg, { knock: 0, el: 'poison', fx: e.x * 2 - at.x, fy: e.y * 2 - at.y }); if (!big(e)) yank(e, at.x, at.y, 2.5); } });
    },
    mole({ s, dmg }) {
      const P = K.P, f = G.floor; dust(P.x, P.y, 1, 10); debris(P.x, P.y, 10, 0.9); sfx('raise'); addBuff(s.id, s.dur, { invuln: 1, ghost: 1, speed: 0.35, under: 1 });
      thing({ kind: 'none', dur: s.dur, step(dt, th) { if (P.moving && beat(th, dt, 0.09)) { crack(P.x, P.y, 0.4, { dir: Math.atan2(P.diry, P.dirx) }); debris(P.x, P.y, 2, 0.5); } } });
      later(s.dur, () => { if (P.dead || G.floor !== f) return; novaAt(P.x, P.y, s.radius, dmg, { stun: s.stun, knock: s.knock, big: 1, weight: 1.2, color: '#ffc080' }); for (let q = 0; q < 10; q++) spike(P.x + Math.cos(q * 0.63) * 1.7, P.y + Math.sin(q * 0.63) * 1.7, 'rock', 18 + rnd() * 18, 7, 0.9); for (const e of foes(P.x, P.y, s.radius)) lift(e, 0.45, (q) => { q.stunT = Math.max(q.stunT, 0.4); }); });
    },
    hex(c) {
      const { s, aim, dmg } = c, at = spot(aim, s.range), first = target(aim, s.range), l = s.n === 1 ? (first ? [first] : []) : foes(at.x, at.y, s.radius).slice(0, s.n || 99); if (!l.length) return miss(c); sfx('poof'); ring(at.x, at.y, s.radius, '#ffe9a8', 0.4);
      for (const e of l) {
        if (!e.awake) wake(e); burst(e.x, e.y, '#ffffff', 8, false); const ok = !big(e) || (s.v === 'prize' && !e.boss); if (!ok) { hitEnemy(e, dmg * 2.6, { stun: 0.8 }); continue; }
        const dur = s.dur * (e.champ ? 0.5 : e.elite && s.v !== 'prize' ? 0.6 : 1); e.hexT = dur; e.state = 'idle'; e.stunT = 0; if (dmg) hitEnemy(e, dmg, { dot: true, col: '#ffe9a8' }); if (e.dead) continue;
        if (s.v === 'cock') { e.charmT = dur; e.strings = null; e.puppetD = dmg * 0.9; }
        if (s.v === 'roast') { applyEl(e, 'burn', K.P.dmg); e.last = (q) => { if (q.hexT > 0) { heal(pct(0.05)); text(q.x, q.y, '🍗', '#ffffff', true); } }; }
        if (s.v === 'egg') later(0.5 + rnd() * 0.9, () => { if (e.dead) return; const x = e.x, y = e.y; thing({ kind: 'egg', x, y, dur: 0.8, end() { novaAt(x, y, 1.6, dmg * 1.15, { color: '#fff2c0', knock: 1, big: 1, weight: 0.4 }); } }); });
      }
    },
    hive({ s, aim, dmg }) {
      const P = K.P, hat = s.v === 'hat', at = hat ? { x: P.x, y: P.y } : spot(aim, s.range); sfx('swing');
      if (s.v === 'honey') { thing({ kind: 'hive', ...at, dur: 0.4, falls: 0.4, end() { impact(at.x, at.y, 0.4, { soft: 1, dust: '#e0a83e' }); thing({ kind: 'honey', ...at, r: s.radius, dur: s.dur, step(dt, th) { for (const e of foes(at.x, at.y, s.radius)) { e.slowT = Math.max(e.slowT, 0.4); if (!e.boss) e.timeT = Math.max(e.timeT || 0, 0.08); } if (!beat(th, dt, 0.5)) return; for (const h of K.heroes()) if (!h.dead && Math.hypot(h.x - at.x, h.y - at.y) < s.radius) K.as(h, () => heal(h.maxHp * s.heal * 0.5)); for (const e of foes(at.x, at.y, s.radius)) hitEnemy(e, dmg, { dot: true, col: '#ffd84d' }); } }); } }); return; }
      if (hat) G.things = G.things.filter((q) => !(q.hat && q.own === P));
      thing({ kind: 'hive', ...at, dur: s.dur + (hat ? 0 : 0.4), falls: hat ? 0 : 0.4, hat, follow: hat, tick: hat ? 0.1 : 0.45, step(dt, th) { if (!beat(th, dt, s.rate)) return; if (!foes(th.x, th.y, 7.5).some((e) => e.awake)) return; if (hat && rnd() < 0.05) { P.hp = Math.max(1, P.hp - pct(0.02)); text(P.x, P.y, '-' + Math.round(pct(0.02)), '#ffd84d'); } bee(th.x, th.y, dmg, s); }, end(th) { if (!hat) debris(th.x, th.y, 6, 0.7, '#c8902a'); } });
    },
    herd({ s, aim, dmg }) {
      const P = K.P, n = s.count, a = aim.a; sfx(s.vis === 'elephant' ? 'roar' : 'gust'); shake(0.3); rumble(0.6); kick(a, 0.5);
      for (let q = 0; q < n; q++) { const f = s.fan ? a + (q / n) * s.fan : a, off = s.fan ? 0 : n > 1 ? (q / (n - 1) - 0.5) * s.wide : 0, back = s.fan ? 0 : -0.6 - rnd() * 0.9; let x = P.x - Math.sin(a) * off + Math.cos(a) * back, y = P.y + Math.cos(a) * off + Math.sin(a) * back; if (!walk(x, y)) { x = P.x - Math.sin(a) * off * 0.3; y = P.y + Math.cos(a) * off * 0.3; if (!walk(x, y)) { x = P.x; y = P.y; } } playerShot(f, { x, y, speed: s.speed * (0.92 + rnd() * 0.16), dmg, vis: s.vis, color: s.color, size: s.size, life: s.life, pierce: s.pierce || 99, knock: s.knock, stun: s.stun, bounce: s.bounce, re: s.re, guard: s.guard, beast: 1 }); }
      if (s.ride) { P.dash = { dx: Math.cos(a), dy: Math.sin(a), left: s.ride, dmg, knock: 1.4, hit: new Set(), inv: true, len: s.ride, reset: -1 }; dust(P.x, P.y, 0.8, 8); }
    },
    tongue(c) {
      const { s, aim, dmg } = c, P = K.P, e = target(aim, s.range); if (!e) return miss(c); if (!e.awake) wake(e); sfx('swing');
      const lick = (q) => fxp({ k: 'tongue', x: P.x, y: P.y, x2: q.x, y2: q.y, dur: 0.26, color: '#ff7a9a' }); lick(e);
      if (s.v === 'reverse') { const d = Math.max(0.1, dist(e, P) - e.r - 0.5), a = Math.atan2(e.y - P.y, e.x - P.x); P.dash = { dx: Math.cos(a), dy: Math.sin(a), left: d, dmg: 0, hit: new Set(), inv: true, air: 1, len: d, reset: -1, pounce: () => { novaAt(P.x + Math.cos(a) * 0.6, P.y + Math.sin(a) * 0.6, s.radius, dmg, { knock: 1.4, stun: 0.6, big: 1, weight: 0.7, color: '#ffc080' }); } }; return; }
      if (s.v === 'three') { const l = foes(P.x, P.y, s.range).filter((q) => los(P.x, P.y, q.x, q.y)).reverse().slice(0, s.n); for (const q of l) { if (!q.awake) wake(q); lick(q); yank(q, P.x, P.y, 7.5); hitEnemy(q, dmg, { knock: 0, stun: s.stun }); } return; }
      if (big(e)) { hitEnemy(e, dmg * 1.1, { stun: 0.6 }); if (s.v === 'drool') G.zones.push({ own: P, x: e.x, y: e.y, r: 1.6, t: 0, dur: 4, tick: 0, dmg: dmg * 0.13, slow: 1, vis: 'goo', el: 'poison' }); return; }
      G.enemies = G.enemies.filter((q) => q !== e); const f = G.floor; later(0.16, () => { sfx('potion'); text(P.x, P.y, 'GULP', '#9ad04a', true); });
      later(0.55, () => {
        if (G.floor !== f || P.dead) { e.x = P.x; e.y = P.y; if (G.floor === f) G.enemies.push(e); return; }
        if (s.v === 'digest' && !e.elite && e.hp < dmg * 3.2) { const h = pct(s.heal); heal(h); text(P.x, P.y, '+' + Math.round(h), '#7ee58a', true); e.x = P.x; e.y = P.y; G.enemies.push(e); hitEnemy(e, e.hp * 4, { dot: true }); return; }
        const g = K.getAim(), a = g.a; e.x = P.x + Math.cos(a) * 0.4; e.y = P.y + Math.sin(a) * 0.4; if (!canStand(e.x, e.y, bodyR(e))) freeBody(e); G.enemies.push(e); sfx('shoot'); kick(a, 0.7);
        const d = Math.min(5.5, Math.max(2.5, Math.hypot(g.x - P.x, g.y - P.y))); e.fly = { vx: (Math.cos(a) * d) / 0.4, vy: (Math.sin(a) * d) / 0.4 }; lift(e, 0.4, (q) => { const x = q.x, y = q.y; novaAt(x, y, s.radius, dmg, { color: '#9ad04a', knock: 1.3, big: 1, weight: 0.6 }); if (s.v === 'drool') G.zones.push({ own: K.P, x, y, r: 2, t: 0, dur: 5, tick: 0, dmg: dmg * 0.13, slow: 1, vis: 'goo', el: 'poison' }); });
      });
    },
    // ------------------------------------------------------------ rogue
    leak({ s, k }) { const P = K.P; thing({ kind: 'none', dur: s.dur, lx: 1e9, ly: 0, step(dt, th) { if (Math.hypot(P.x - th.lx, P.y - th.ly) < 0.9) return; th.lx = P.x; th.ly = P.y; G.zones.push({ own: P, x: P.x, y: P.y, r: 0.85, t: 0, dur: 4.5, tick: 0.15, dmg: k * s.mult * 0.55, slow: 1, vis: 'marbles', el: 'bleed', trip: new Set() }); } }); sfx('clang'); },
    cards({ s, i, aim, dmg }) {
      const P = K.P, deck = s.v === 'deck'; sfx('swing');
      if (s.v === 'ace') { P.ace = (P.ace || 0) + 1; if (P.ace % 4 === 0) { kick(aim.a, 0.6); playerShot(aim.a, { speed: 15, dmg: dmg * 5.2, vis: 'card', suit: 1, color: '#ffe14d', size: 0.4, explode: 1.7, knock: 1.6 }); text(P.x, P.y, 'A♠', '#ffe14d', true); return; } }
      for (let n = 0; n < s.count; n++) playerShot(aim.a + (s.count > 1 ? (n / (s.count - (deck ? 0 : 1)) - 0.5) * s.spread : 0) + (deck ? (rnd() - 0.5) * 0.3 : 0), { speed: s.speed * (deck ? 0.6 + rnd() * 0.5 : 1), dmg, vis: 'card', suit: Math.floor(rnd() * 4), fx: 'suit', color: s.color, size: 0.2, knock: 0.2, pierce: 1 });
    },
    box({ s, aim, dmg }) {
      const put = (x, y, size, k, left) => decoy('jack', x, y, s.fuse * (left < 2 ? 0.6 : 1), { sc: size, sid: 'jack', fuse: s.fuse, onEnd(q) {
        novaAt(q.x, q.y, s.radius * (0.55 + size * 0.45), dmg * k, { knock: s.knock, stun: s.stun, big: 1, weight: 0.5 + size * 0.5, color: s.v === 'party' ? '#ff9ae0' : '#ffb060' }); thing({ kind: 'clown', x: q.x, y: q.y, dur: 0.7, sc: size, glove: s.knock > 3 });
        for (let n = 0; n < (s.v === 'party' ? 26 : 8); n++) burst(q.x, q.y, ['#ff5a6e', '#ffd84d', '#6ec3ff', '#7ee58a'][n % 4], 1); if (s.v === 'party') for (let n = 0; n < 4; n++) dropGold(q.x, q.y, 1);
        if (s.v === 'nest' && left > 0) put(q.x, q.y, size * 0.75, k * 0.85, left - 1); } });
      const at = spot(aim, s.range); put(at.x, at.y, 1, 1, s.v === 'nest' ? 2 : 0); sfx('order');
    },
    debt(c) {
      const { s, aim, dmg } = c, first = target(aim, s.range); if (!first) return miss(c);
      const l = s.n > 1 ? foes(first.x, first.y, 3).slice(0, s.n) : [first]; sfx('gold');
      const owe = (e, sum) => {
        const d = (e.debt = { sum, dull: s.dull }), pay = (q, k) => { const v = d.sum * s.rate * k; d.sum = 0; if (v < 1) return; if (q.dead) return v; text(q.x, q.y, '🧾', '#ffffff', true); e.debt = null; hitEnemy(q, v, { dot: true, col: '#ffe14d' }); if (!q.dead) e.debt = d; };
        const th = thing({ kind: 'bill', x: e.x, y: e.y, dur: s.dur, tick: 1, step(dt, t) { t.x = e.x; t.y = e.y; t.lift = e.r; if (e.dead) { t.t = 1e9; return; } if (s.v === 'rates' && beat(t, dt, 1)) pay(e, 1); }, end(t) { if (e.dead) { const rest = d.sum; if (rest < 1) return; if (s.v === 'heir') { const h = foes(t.x, t.y, 5).find((q) => !q.debt); if (h) { G.fx.push({ k: 'bolt', x: t.x, y: t.y, x2: h.x, y2: h.y, color: '#ffe14d', t: 0, dur: 0.3, seed: 3 }); owe(h, rest); } return; } novaAt(t.x, t.y, 2, rest * s.rate * 0.6, { color: '#ffe14d', knock: 0.6 }); return; } pay(e, 1); e.debt = null; sfx('gold'); } });
        return th;
      };
      for (const e of l) { if (!e.awake) wake(e); owe(e, 0); hitEnemy(e, dmg, { knock: 0.1 }); }
    },
    hatch({ s, aim, dmg }) {
      const P = K.P, at = spot(aim, s.range), f = G.floor; sfx('stairs');
      if (s.v === 'exit') { thing({ kind: 'hatch', x: P.x, y: P.y, r: 0.9, dur: 0.8 }); addBuff(s.id, 0.8, { invuln: 1, ghost: 1 }); P.held = 0.8; P.box = 'none'; later(0.5, () => thing({ kind: 'hatch', ...at, r: 1, dur: 0.9 })); later(0.8, () => { P.box = null; if (P.dead || G.floor !== f) return; P.x = at.x; P.y = at.y; if (!canStand(P.x, P.y, P.r)) freeBody(P); novaAt(P.x, P.y, s.radius + 0.3, dmg, { knock: 1.6, stun: 0.8, big: 1, weight: 0.7, color: '#ffc080' }); }); return; }
      thing({ kind: 'hatch', ...at, r: s.radius, dur: s.away + 0.4 }); const l = foes(at.x, at.y, s.radius), gone = [];
      for (const e of l) {
        if (!e.awake) wake(e); if (big(e) || e.wag) { hitEnemy(e, dmg * 1.4, { stun: 1 }); continue; }
        if (s.v === 'finds') { dropGold(e.x, e.y, 1.2); if (rnd() < 0.07) drop('potion', e.x, e.y); }
        if (s.v === 'deep' && !e.elite && e.hp < e.maxHp * 0.45) { hitEnemy(e, e.hp * 4, { dot: true }); continue; } gone.push(e);
      }
      if (!gone.length) return; G.enemies = G.enemies.filter((e) => !gone.includes(e)); const n = gone.length;
      later(s.away, () => { if (G.floor !== f) return; for (const e of gone) { if (s.v === 'pile') { e.x = at.x + (rnd() - 0.5) * 0.3; e.y = at.y + (rnd() - 0.5) * 0.3; } else { const a = rnd() * TAU, r = 1 + rnd() * 1.6; e.x = at.x + Math.cos(a) * r; e.y = at.y + Math.sin(a) * r; } freeBody(e); G.enemies.push(e); e.z = 90; lift(e, 0.28, (q) => crash(q, dmg * (s.v === 'pile' ? 1 + 0.28 * (n - 1) : 1), { stun: 1 })); e.falling = 1; } });
    },
    // ------------------------------------------------------------ shadowrunner
    wire({ s, aim, dmg }) {
      const P = K.P; let x0 = P.x, y0 = P.y; const reach = (x, y, a) => { let d = 0; while (d < s.len && walk(x + Math.cos(a) * (d + 0.2), y + Math.sin(a) * (d + 0.2))) d += 0.2; return d; }; sfx('swing');
      const lines = []; if (s.v === 'web') { const at = spot(aim, s.range); x0 = at.x; y0 = at.y; for (let q = 0; q < 5; q++) { const a = aim.a + (q / 5) * TAU, d = reach(x0, y0, a); lines.push([x0, y0, x0 + Math.cos(a) * d, y0 + Math.sin(a) * d]); } }
      else { const d = Math.min(3, Math.max(1.4, Math.hypot(aim.x - P.x, aim.y - P.y))), at = spot({ ...aim, x: P.x + Math.cos(aim.a) * d, y: P.y + Math.sin(aim.a) * d }, d), b = aim.a + Math.PI / 2, d1 = reach(at.x, at.y, b), d2 = reach(at.x, at.y, b + Math.PI), h = s.len / 2, q1 = Math.min(d1, h + Math.max(0, h - d2)), q2 = Math.min(d2, h + Math.max(0, h - d1)); lines.push([at.x - Math.cos(b) * q2, at.y - Math.sin(b) * q2, at.x + Math.cos(b) * q1, at.y + Math.sin(b) * q1]); }
      const hit = new Map();
      thing({ kind: 'wire', x: x0, y: y0, lines, el: s.el, rope: !s.el, dur: s.dur, step() { if (s.v === 'tight') return; for (const l of lines) along(...l, 0.12, (e) => { if (e.def.prop || G.t - (hit.get(e) ?? -9) < 0.65) return; hit.set(e, G.t); hitEnemy(e, dmg, { knock: s.knock ?? 0.05, stun: s.stun, slow: 0.7, el: s.el, fx: P.x, fy: P.y }); burst(e.x, e.y, '#ffffff', 3, false); }); },
        end() { if (s.v !== 'tight' || P.dead) return; sfx('gust'); const l = lines[0]; const got = new Set(); along(...l, 1.7, (e) => got.add(e)); for (const e of foes(P.x, P.y, s.len * 0.6)) got.add(e); for (const e of got) if (!e.dead && !e.def.prop) { hitEnemy(e, dmg, { knock: 0, stun: 0.7, el: 'bleed' }); yank(e, P.x, P.y, 7.5); G.fx.push({ k: 'bolt', x: P.x, y: P.y, x2: e.x, y2: e.y, color: '#ffffff', t: 0, dur: 0.2, seed: 1 }); } } });
    },
    cut({ s, aim, dmg }) {
      const P = K.P, x0 = P.x, y0 = P.y, all = s.v === 'all';
      const slash = (n) => { const l = all ? foes(P.x, P.y, s.radius).filter((e) => los(P.x, P.y, e.x, e.y)) : []; if (!all) along(x0, y0, end.x, end.y, 1.1, (e) => l.push(e)); sfx('crit'); G.freeze = Math.max(G.freeze, 0.05); shake(0.2); if (!all) fxp({ k: 'cut', x: x0, y: y0, x2: end.x, y2: end.y, dur: 0.3, color: '#ffd0e8' });
        for (const e of l) { fxp({ k: 'claw', x: e.x, y: e.y, a: rnd() * TAU, range: 0.9, arc: 2.6, flip: n % 2 ? 1 : -1, dur: 0.25, color: '#ffb0d8' }); hitEnemy(e, dmg, { knock: 0.1, fx: x0, fy: y0 }); }
        if (s.v === 'petals') for (let q = 0; q < 4; q++) G.zones.push({ own: P, x: x0 + ((end.x - x0) * (q + 0.5)) / 4, y: y0 + ((end.y - y0) * (q + 0.5)) / 4, r: 1.25, t: 0, dur: 5, tick: 0.1, dmg: dmg * 0.17, vis: 'petals', el: 'bleed' }); };
      const end = { x: x0, y: y0 }; for (let n = 0; n < s.n; n++) later(s.delay + n * 0.3, () => { if (!P.dead) slash(n); });
      if (all) { ring(x0, y0, s.radius, '#ffd0e8', 0.6); return; }
      P.dash = { dx: Math.cos(aim.a), dy: Math.sin(aim.a), left: s.dist, dmg: 0, hit: new Set(), inv: true, len: s.dist, reset: -1, track: end };
    },
    tag(c) {
      const { s, aim, dmg } = c, P = K.P, first = target(aim, s.range); if (!first) return miss(c); const seen = new Set(); addBuff(s.id, s.n * 0.17 + 0.15, { invuln: 1 });
      const jump = (n) => { if (P.dead) return; const l = foes(P.x, P.y, s.range), e = n ? l.find((q) => !seen.has(q)) || l[0] : first; if (!e || e.dead) return; seen.add(e); image(P, null, 0.4); const a = Math.atan2(e.y - P.y, e.x - P.x); let d = e.r + 0.7; while (d > 0 && !canStand(e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, P.r)) d -= 0.2; if (canStand(e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, P.r)) { P.x = e.x + Math.cos(a) * d; P.y = e.y + Math.sin(a) * d; } P.dirx = -Math.cos(a); P.diry = -Math.sin(a); P.atk = 1; dust(P.x, P.y, 0.5, 5, '#3a3c52', 0.5); fxp({ k: 'claw', x: e.x, y: e.y, a: a + Math.PI, range: 0.9, arc: 2.6, flip: n % 2 ? 1 : -1, dur: 0.2, color: '#b78cff' }); novaAt(e.x, e.y, 1.1, dmg, { knock: 0.2, color: '#b78cff' }); };
      for (let n = 0; n < s.n; n++) if (n) later(n * 0.17, () => jump(n)); else jump(0);
    },
    pepper({ s, dmg }) { const P = K.P, x = P.x, y = P.y; thing({ kind: 'none', x, y, dur: 3, step(dt, th) { if (!beat(th, dt, 0.75)) return; for (const e of foes(x, y, s.radius)) { text(e.x, e.y, '!', '#ffe9a8'); hitEnemy(e, dmg * 0.55, { dot: true, col: '#ffe9a8' }); if (big(e) || e.dead) continue; const a = rnd() * TAU; e.kx = Math.cos(a) * 12; e.ky = Math.sin(a) * 12; e.slam = dmg * 1.4; e.stag = 0.4; } } }); },
    steal(c) {
      const { s, aim, dmg } = c, P = K.P, near = target(aim, s.range), l = s.v === 'big' ? foes(P.x, P.y, s.range).sort((a, b) => b.maxHp - a.maxHp).slice(0, 1) : near ? [near, ...foes(near.x, near.y, 4).filter((e) => e !== near)].slice(0, s.n) : []; if (!l.length) return miss(c); sfx('inhale');
      l.forEach((e, n) => {
        if (!e.awake) wake(e); fxp({ k: 'gale', x: e.x, y: e.y, a: Math.atan2(P.y - e.y, P.x - e.x), arc: 0.4, r: dist(e, P), s: rnd() * 90, dur: 0.35, color: '#8a7ac0' });
        if (s.v === 'nail') { e.stunT = Math.max(e.stunT, big(e) ? 0.8 : s.dur); e.vulnT = s.dur + 1; hitEnemy(e, dmg, { knock: 0 }); for (let q = 0; q < 3; q++) spike(e.x + 0.3, e.y + 0.3, 'iron', 16, 2, s.dur, 0.2); return; }
        e.weakT = Math.max(e.weakT || 0, s.life || s.dur); if (s.v === 'eat') { heal(pct(s.heal)); text(P.x, P.y, '+' + Math.round(pct(s.heal)), '#7ee58a', true); addBuff(s.id, s.dur, s.buff); return; }
        const sc = Math.min(s.v === 'big' ? 1.7 : 1.15, (e.r / 0.36) * (s.n > 1 ? 0.7 : 1)); spawn('shade', e.x + 0.4, e.y + 0.4, { look: 'shade', shape: e.def.shape, sc, hp: pct(s.n > 1 ? 0.35 : s.v === 'big' ? 1.4 : 0.8), dmg, life: s.life, sid: s.id });
      });
    },
  };
  return { POW, HIT, foes, thing, decoy, spawn, later };
}
