// Glimmerdeep – legendary items. Each one changes how its owner fights. First the list, below it what they do.
// `leg` in a saved item is the place in the list of its slot, so new ones may only be added at the end.
// A weapon with leg >= LEGENDS.weapon.length is the special weapon of its class.
const X = (id, col, de, en, dDe, dEn, sDe, sEn) => ({ id, col, de, en, desc: { de: dDe, en: dEn }, say: { de: sDe, en: sEn } });
export const LEGENDS = {
  weapon: [
    X('oath', '#ff6a2a', 'Eidbrecher', 'Oathbreaker', 'Jeder fünfte Angriff wiederholt deine letzte Angriffsfähigkeit, mit Rune und ohne Glut zu kosten.', 'Every fifth attack repeats your last attacking skill, rune and all, for no ember.', 'Er schwor, nie wieder zuzuschlagen. Es hielt vier Hiebe.', 'It swore never to strike again. That lasted four blows.'),
    X('shift', '#7ad8ff', 'Letzte Schicht', 'The Last Shift', 'Wen du besiegst, der steht manchmal als Schatten wieder auf und kämpft zehn Sekunden für dich. Höchstens drei zugleich.', 'Enemies you defeat sometimes get up again as shadows and fight for you for ten seconds. Three at most.', 'Feierabend ist, wenn die Klinge es sagt.', 'You clock off when the blade says so.'),
    X('contra', '#ffe86a', 'Der Querulant', 'The Contrarian', 'Deine Treffer springen auf einen zweiten Gegner über, der gar nichts damit zu tun hatte.', 'Your hits jump to a second enemy who had nothing to do with it.', 'Legt aus Prinzip Widerspruch ein.', 'Files an objection on principle.'),
    X('reason', '#ff5a6e', 'Schlagendes Argument', 'The Closing Argument', 'Volltreffer lösen eine Druckwelle aus, die alle ringsum umwirft.', 'Critical hits set off a shock wave that knocks everyone around off their feet.', 'Bisher hat niemand widersprochen. Jedenfalls nicht lange.', 'So far no one has disagreed. Not for long, anyway.'),
    X('pin', '#e8c08a', 'Oma Gerdas Nudelholz', 'Granny Gerda’s Rolling Pin', 'Der erste Treffer auf einen unverletzten Gegner trifft zweieinhalbmal so hart und lässt ihn fliegen.', 'The first hit on an unhurt enemy lands two and a half times as hard and sends them flying.', 'Riecht nach Mehl. Und nach Einbrecher.', 'Smells of flour. And of burglar.'),
  ],
  hat: [
    X('crown', '#ffcf5a', 'Krone der Hundertjährigen Wache', 'Crown of the Hundred-Year Watch', 'Wer stehen bleibt, sammelt Licht: nach zwei Sekunden 60 % mehr Schaden. Beim Laufen verfliegt es.', 'Stand your ground and gather light: 60% more damage after two seconds. It fades as you walk.', 'Der Vorbesitzer hat sich hundert Jahre lang nicht hingesetzt.', 'Its last owner didn’t sit down for a hundred years.'),
    X('drown', '#4ab0d8', 'Haube des Ertrunkenen', 'The Drowned Man’s Cowl', 'Wirst du getroffen, bricht eiskaltes Wasser aus der Haube: Es friert alle ringsum ein. Alle sechs Sekunden.', 'When you’re hit, icy water bursts from the cowl and freezes everyone around you. Every six seconds.', 'Trocknet nicht. Wir haben alles versucht.', 'Won’t dry. We’ve tried everything.'),
    X('think', '#b78cff', 'Denkmütze', 'Thinking Cap', 'Jede eingesetzte Fähigkeit verkürzt die Abklingzeit der anderen um eine Sekunde.', 'Every skill you use takes a second off the cooldown of the others.', 'Kratzt, sobald man an nichts denkt.', 'Itches whenever you think of nothing.'),
    X('lodger', '#9ad070', 'Hut mit Untermieter', 'Hat with a Lodger', 'Im Hut wohnt jemand, der mit allem wirft, was er findet. Jeder zwanzigste Wurf ist ein Elefant.', 'Somebody lives in this hat and throws whatever they find. Every twentieth throw is an elephant.', 'Er zahlt keine Miete, aber er hilft.', 'They don’t pay rent, but they help.'),
    X('ears', '#ff9ad0', 'Eselsohren des Königs', 'The King’s Donkey Ears', 'Jede vierte Fähigkeit kostet keine Glut und kommt gleich zweimal.', 'Every fourth skill costs no ember and happens twice.', 'Der König hört alles. Meistens doppelt.', 'The king hears everything. Usually twice.'),
  ],
  armor: [
    X('relief', '#ffcf5a', 'Mantel des Abgelösten', 'Mantle of the Relieved', 'Ein tödlicher Treffer tötet dich nicht: Du stehst mit einem Drittel Leben wieder da. Höchstens einmal pro Minute.', 'A deadly hit doesn’t kill you: you’re back on your feet with a third of your health. Once a minute at most.', 'Seine Wache ist vorbei. Deine noch nicht.', 'His watch is over. Yours isn’t.'),
    X('shard', '#dff4ff', 'Scherbenhaut', 'Shardskin', 'Jeder Treffer, den du einsteckst, schleudert Scherben in alle Richtungen.', 'Every hit you take hurls shards in all directions.', 'Umarmungen nur auf eigene Gefahr.', 'Hug at your own risk.'),
    X('burnhole', '#ff7a2a', 'Mantel mit Brandloch', 'Coat with a Burn Hole', 'Beim Laufen hinterlässt du im Kampf eine Spur aus Feuer.', 'In a fight you leave a trail of fire as you run.', 'Das Loch war schon drin. Die Flammen auch.', 'The hole was already there. So were the flames.'),
    X('rates', '#7ee58a', 'Ratenzahlung', 'In Instalments', 'Nur die Hälfte jedes Treffers spürst du sofort, den Rest über vier Sekunden. Jeder besiegte Gegner streicht ihn.', 'You feel only half of each hit at once, the rest over four seconds. Defeat an enemy and it’s cancelled.', 'Das Kleingedruckte hat den Gläubiger gefressen.', 'The small print ate the creditor.'),
    X('hedge', '#c8a06a', 'Igelkostüm', 'Hedgehog Costume', 'Deine Ausweichrolle spießt jeden auf, den sie berührt, und ist schneller wieder bereit.', 'Your dodge roll spikes everyone it touches and is ready again sooner.', 'Gab es nur noch in Größe L.', 'They only had it in large.'),
  ],
  charm: [
    X('fang', '#8fe04a', 'Zahn der Aasmutter', 'The Carrion Mother’s Fang', 'Besiegte Gegner vergiften alle ringsum. Vergiftete erleiden durch dich 20 % mehr Schaden.', 'Defeated enemies poison everyone around them. Poisoned enemies take 20% more damage from you.', 'Sie hat noch 211. Sie vermisst genau diesen.', 'She has 211 more. This is the one she misses.'),
    X('ember', '#ff8a3a', 'Letzte Glut', 'The Last Ember', 'Unter 40 % Leben machst du 50 % mehr Schaden und Fähigkeiten kosten nur die Hälfte.', 'Below 40% health you deal 50% more damage and skills cost half.', 'Brennt am hellsten, wenn keiner mehr hinsieht.', 'Burns brightest when nobody’s looking.'),
    X('hour', '#e0d0a0', 'Sanduhr ohne Sand', 'Hourglass without Sand', 'Trinkst du einen Heiltrank, bleibt für alle Gegner ringsum die Zeit stehen: gut drei Sekunden, bei Wächtern eine.', 'Drink a healing potion and time stops for all enemies around you: a good three seconds, one for guardians.', 'Geht trotzdem vor.', 'Still runs fast.'),
    X('plate', '#ffd84d', 'Klingelbeutel', 'Collection Plate', 'Jede Münze, die du aufhebst, fliegt dem nächsten Gegner an den Kopf. Das Gold behältst du.', 'Every coin you pick up flies at the nearest enemy’s head. You keep the gold.', 'Geben ist seliger. Vor allem mit Schwung.', 'It’s better to give. Especially overarm.'),
    X('compass', '#6ec3ff', 'Kompass der schlechten Entscheidungen', 'Compass of Bad Decisions', 'Im Kampf passiert alle zehn Sekunden irgendetwas. Meistens ist es gut.', 'In a fight, something happens every ten seconds. Usually it’s good.', 'Zeigt nach Norden, wenn er lustig ist.', 'Points north when it feels like it.'),
  ],
};
/** The special weapon of every class. */
export const SIGNATURE = {
  necro: X('union', '#7af0c0', 'Gewerkschaftsausweis', 'The Union Card', 'Fällt einer deiner Diener, explodiert er, und du bekommst 12 Glut.', 'When one of your servants falls, they explode and you get 12 ember.', 'Paragraf 4: Kein Knochen wird umsonst gebrochen.', 'Section 4: no bone shall be broken for free.'),
  knight: X('toll', '#ffd07a', 'Schlagbaum', 'The Toll Gate', 'Jeder dritte Hieb schleudert einen Fächer aus Schilden nach vorn, der durch die Reihen geht.', 'Every third blow hurls a fan of shields forward, right through the ranks.', 'Hier kommt niemand durch. Auch nicht mit Passierschein.', 'Nobody gets through. Not even with a permit.'),
  monk: X('third', '#ffb060', 'Die dritte Hand', 'The Third Hand', 'Zu jedem Schlag kommen zwei Geisterfäuste, die sich ihr Ziel selbst suchen.', 'Every punch brings two ghostly fists that find their own target.', 'Klatscht manchmal, wenn man schläft.', 'Sometimes claps while you’re asleep.'),
  sorc: X('loose', '#9be8ff', 'Wackelkontakt', 'Loose Connection', 'Jede Fähigkeit lässt Blitze auf bis zu vier Gegner in der Nähe überspringen.', 'Every skill sends lightning into up to four nearby enemies.', 'Einfach mal dran wackeln. Nein! Doch nicht.', 'Just give it a wiggle. No! Don’t.'),
  shifter: X('moon', '#c8d0ff', 'Vollmond auf Rezept', 'Full Moon on Prescription', 'In Tiergestalt machst du 25 % mehr Schaden, und jeder besiegte Gegner verlängert sie um eine Sekunde.', 'In animal form you deal 25% more damage, and every enemy you defeat makes it last a second longer.', 'Dreimal täglich vor dem Heulen.', 'Three times daily, before howling.'),
  rogue: X('print', '#ffd84d', 'Das Kleingedruckte', 'The Small Print', 'Jeder Schuss und jeder Wurf kommt zu dritt. Die beiden äußeren machen halben Schaden.', 'Every shot and every throw comes in threes. The outer two do half damage.', 'Wer lesen kann, geht in Deckung.', 'If you can read this, duck.'),
  ninja: X('been', '#b03038', 'Gestern schon erledigt', 'Done Yesterday', 'Wo du ausweichst, bleibt ein Schatten von dir stehen und kämpft vier Sekunden weiter.', 'Where you dodge, a shadow of you stays behind and fights on for four seconds.', 'Der Auftrag war fertig, bevor er kam.', 'The job was done before it came in.'),
};
/** What a legendary item is; nothing for all others. */
export const legendOf = (it) => (!it || it.leg == null ? null : it.slot === 'weapon' && it.leg >= LEGENDS.weapon.length ? SIGNATURE[it.cls] : (LEGENDS[it.slot] || [])[it.leg]) || null;
export const legCount = (slot) => LEGENDS[slot].length + (slot === 'weapon' ? 1 : 0);

const WALKS = new Set(['form', 'raise', 'minion', 'dash', 'leap', 'blink', 'buff', 'heal', 'loop', 'tag', 'summon', 'book', 'mole', 'exit', 'wish']);
const JUNK = ['pebble', 'leaf', 'letter', 'tooth', 'plate', 'card', 'snow'];
/** K: the tools of game.js. Every function here works for the hero who is acting (K.P). */
export function relics(K) {
  const { G, rnd, TAU, dist, los, text, ring, burst, flash, sfx, fxp, addBuff, heal, applyEl, hitEnemy, novaAt, playerShot, fire, foes, spawn, curForm, L } = K;
  const has = (id) => !!(K.P && K.P.lg && K.P.lg.has(id));
  const st = () => K.P.rl || (K.P.rl = { cd: {} });
  const ready = (id, wait) => { const s = st(); if ((s.cd[id] || 0) > G.t) return false; s.cd[id] = G.t + wait; return true; };
  const say = (de, en, col) => text(K.P.x, K.P.y, L({ de, en }), col, true);
  const near = (r) => foes(K.P.x, K.P.y, r).filter((e) => e.awake);
  const LUCK = [
    () => { addBuff('compass', 6, { dmg: 0.6 }); say('Mut!', 'Courage!', '#ff8a3a'); },
    () => { addBuff('compass', 6, { haste: 0.6, speed: 0.25 }); say('Eile!', 'Hurry!', '#9be8ff'); },
    () => { addBuff('compass', 6, { rush: 1.2 }); say('Einfälle!', 'Ideas!', '#b78cff'); },
    () => { addBuff('compass', 6, { regen: 5 }); say('Kuchen!', 'Cake!', '#7ee58a'); },
    () => { const P = K.P; novaAt(P.x, P.y, 5, P.dmg * 2.2, { el: 'burn', knock: 1.4, color: '#ff8a3a', big: 1, weight: 0.8 }); say('Falsche Abzweigung!', 'Wrong turn!', '#ff8a3a'); },
    () => { for (const e of near(7)) e.stunT = Math.max(e.stunT, e.boss ? 0.6 : 2.2); say('Pause!', 'Break!', '#e0d0a0'); },
    () => { addBuff('compass', 5, { vuln: 0.3, crit: 40 }); say('Schlechte Idee!', 'Bad idea!', '#ff5a6e'); },
  ];
  return {
    has,
    /** Multiplies every bit of damage the hero deals. */
    dmg(e) {
      const P = K.P; if (!P.lg || !P.lg.size) return 1; let k = 1;
      if (has('crown')) k *= 1 + 0.6 * (st().still || 0);
      if (has('ember') && P.hp < P.maxHp * 0.4) k *= 1.5;
      if (has('fang') && e.poisT > 0) k *= 1.2;
      if (has('moon') && curForm()) k *= 1.25;
      return k;
    },
    /** A blow by the hero's own hand is about to land. Returns what it is multiplied by. */
    first(e, o) { if (!has('pin') || e.hp < e.maxHp || e.def.prop) return 1; o.knock = Math.max(o.knock || 0, 1.7); text(e.x, e.y, 'BONK!', '#ffe2b0', true); sfx('clang'); return 2.5; },
    hit(e, dmg, crit) {
      const P = K.P; if (!P.lg || !P.lg.size || e.def.prop) return;
      if (has('contra') && ready('contra', 0.1)) { const q = foes(e.x, e.y, 4.5).find((f) => f !== e); if (q) { fxp({ k: 'bolt', x: e.x, y: e.y, x2: q.x, y2: q.y, color: '#ffe86a', dur: 0.14, seed: rnd() * 99 }); hitEnemy(q, dmg * 0.5, { dot: true, col: '#ffe86a', fx: e.x, fy: e.y }); } }
      if (crit && has('reason') && ready('reason', 0.6)) novaAt(e.x, e.y, 2, P.dmg * 0.9, { knock: 1.1, color: '#ff8a9a' });
    },
    kill(e) {
      const P = K.P; if (!P.lg || !P.lg.size) return;
      if (has('shift') && !e.boss && rnd() < 0.3 && G.minions.filter((m) => m.own === P && m.sid === 'lastshift').length < 3) { spawn('shade', e.x, e.y, { look: 'shade', shape: e.def.shape, sc: Math.min(1.3, e.r / 0.36), hp: P.maxHp * 0.6, dmg: P.dmg * 0.8, life: 10, sid: 'lastshift' }); sfx('raise'); }
      if (has('fang')) { ring(e.x, e.y, 2.4, '#8fe04a', 0.4); for (const q of foes(e.x, e.y, 2.4)) if (q !== e) { applyEl(q, 'poison', P.dmg); applyEl(q, 'poison', P.dmg); } }
      if (has('rates') && st().debt > 1) { st().debt = 0; text(P.x, P.y, L({ de: 'Erlassen!', en: 'Cancelled!' }), '#7ee58a'); }
      if (has('moon')) { const b = P.buffs.find((q) => q.form); if (b) b.t = Math.min(b.dur + 8, b.t + 1); }
    },
    /** Armour has been counted. Returns what is left of the hit. */
    hurt(dmg) {
      const P = K.P; if (!P.lg || !P.lg.size) return dmg;
      if (has('rates')) { const s = st(); s.debt = (s.debt || 0) + dmg * 0.4; s.pay = s.debt / 4; dmg *= 0.5; }
      if (has('shard') && ready('shard', 0.5)) { sfx('shatter'); for (let i = 0; i < 10; i++) playerShot((i / 10) * TAU + rnd() * 0.3, { speed: 10, dmg: P.dmg * 0.8, range: 5, vis: 'plate', color: '#dff4ff', size: 0.16, knock: 0.3, pierce: 1 }); }
      if (has('drown') && ready('drown', 6)) { sfx('ice'); novaAt(P.x, P.y, 3.4, P.dmg * 1.2, { freeze: 1.7, knock: 0.8, color: '#7ad0f0', big: 1, weight: 0.5 }); }
      return dmg;
    },
    /** The hero would be dead now. True: not today. */
    save() {
      const P = K.P; if (!has('relief') || !ready('relief', 60)) return false;
      P.hp = Math.max(1, Math.round(P.maxHp / 3)); addBuff('relief', 2, { invuln: 1 }); sfx('win'); flash(P.x, P.y, 320, '#ffcf5a', 0.6); novaAt(P.x, P.y, 3.6, P.dmg * 2, { color: '#ffcf5a', knock: 2, stun: 1, big: 1, weight: 1 }); say('Noch nicht!', 'Not yet!', '#ffcf5a'); return true;
    },
    basic(a, dmg, shot) {
      const P = K.P; if (!P.lg || !P.lg.size) return; const s = st(); s.n = (s.n || 0) + 1;
      if (has('oath') && s.n % 5 === 0 && s.last && !P.dash && !P.leap && !(P.held > 0)) { say('Noch mal!', 'Again!', '#ff8a3a'); fire(s.last.s, s.last.i, s.last.m * 0.8, K.getAim()); }
      if (has('toll') && s.n % 3 === 0) { sfx('clang'); for (let q = -2; q <= 2; q++) playerShot(a + q * 0.26, { speed: 12, dmg: P.dmg * 0.65, range: 6, vis: 'plate', color: '#ffd07a', size: 0.22, knock: 0.6, pierce: 3 }); }
      if (has('third')) for (const q of [-0.7, 0.7]) playerShot(a + q, { speed: 12, dmg: dmg * 0.3, range: 6, vis: 'fist', color: '#ffb060', size: 0.2, knock: 0.2, seek: 9, quiet: 1 });
      if (has('print') && shot) for (const q of [-0.24, 0.24]) playerShot(a + q, { ...shot, dmg: dmg * 0.5 });
    },
    /** What the skill costs this time. */
    cost(c) { if (!K.P.lg || !K.P.lg.size) return c; if (has('ears') && (st().casts || 0) % 4 === 3) return 0; return has('ember') && K.P.hp < K.P.maxHp * 0.4 ? Math.ceil(c / 2) : c; },
    cast(s, i, m) {
      const P = K.P; if (!P.lg || !P.lg.size) return; const r = st(); r.casts = (r.casts || 0) + 1;
      if (!WALKS.has(s.type) && !s.stomp && !s.windup) r.last = { s, i, m };
      if (has('think')) for (let q = 0; q < 4; q++) if (q !== i) P.cds[q] = Math.max(0, P.cds[q] - 1);
      if (has('loose')) for (const e of near(7).filter((q) => los(P.x, P.y, q.x, q.y)).slice(0, 4)) { fxp({ k: 'bolt', x: P.x, y: P.y, x2: e.x, y2: e.y, color: '#9be8ff', dur: 0.18, seed: rnd() * 99 }); hitEnemy(e, P.dmg * 0.8, { dot: true, el: 'shock', col: '#9be8ff' }); }
      if (has('ears') && r.casts % 4 === 0) { say('Iah!', 'Hee-haw!', '#ff9ad0'); if (!['form', 'loop', 'raise'].includes(s.type)) G.sched.push({ own: P, t: 0.45, fn: () => { if (!P.dead && !P.dash && !P.leap && !(P.held > 0)) fire(s, i, m, K.getAim()); } }); }
    },
    dodge(x, y) {
      const P = K.P; if (!P.lg || !P.lg.size || !P.dash) return;
      if (has('hedge')) { P.dash.dmg += P.dmg * 1.8; P.dash.knock = Math.max(1.6, P.dash.knock); P.dash.el = 'bleed'; P.dodgeCd *= 0.65; }
      if (has('been')) { const l = G.minions.filter((m) => m.own === P && m.sid === 'been'); if (l.length > 1) l[0].life = 0; spawn('shadow', x, y, { hero: 1, look: 'hero', cls: P.cls, gear: P.equip, hp: P.maxHp * 0.5, dmg: P.dmg * 0.8, life: 4, sid: 'been' }); }
    },
    potion() { if (!has('hour')) return; const P = K.P; ring(P.x, P.y, 9, '#e0d0a0', 0.9); sfx('freeze'); say('Moment mal.', 'Hold on.', '#e0d0a0'); for (const e of foes(P.x, P.y, 9)) e.stunT = Math.max(e.stunT, e.boss ? 1 : 3.2); },
    coin() { if (!has('plate')) return; const P = K.P, e = near(8).find((q) => los(P.x, P.y, q.x, q.y)); if (e) playerShot(Math.atan2(e.y - P.y, e.x - P.x), { speed: 14, dmg: P.dmg * 1.6, range: 9, vis: 'coin', color: '#ffd84d', size: 0.18, knock: 0.5, seek: 6 }); },
    /** One of the hero's servants is gone, by force and not because its time was up. */
    lost(m) { const P = K.P; if (!has('union') || m.ally || m.type === 'decoy') return; novaAt(m.x, m.y, 2.1, P.dmg * 1.5, { knock: 0.8, el: 'curse', color: '#7af0c0' }); P.res = Math.min(P.maxRes, P.res + 12); },
    tick(dt) {
      const P = K.P; if (P.dead || !G.floor || !P.lg || !P.lg.size) return; const s = st();
      if (has('crown')) { const was = s.still || 0; s.still = P.moving || P.dash ? Math.max(0, was - dt * 1.2) : Math.min(1, was + dt / 2); if (was < 1 && s.still >= 1) { ring(P.x, P.y, 1.2, '#ffcf5a', 0.5); flash(P.x, P.y, 160, '#ffcf5a', 0.4); } if (s.still >= 1 && rnd() < dt * 9) { const a = rnd() * TAU; fxp({ k: 'p', x: P.x + Math.cos(a) * 0.5, y: P.y + Math.sin(a) * 0.5, z: 4, vz: 50, dur: 0.7, color: '#ffcf5a', size: 2.4, float: 1, glow: 1 }); } }
      if (s.debt > 0) { const d = Math.min(s.debt, s.pay * dt); s.debt -= d; P.hp = Math.max(1, P.hp - d); if (s.debt < 0.5) s.debt = 0; }
      const fight = () => near(8).length > 0;
      if (has('burnhole') && P.moving && Math.hypot(P.x - (s.fx ?? 1e9), P.y - (s.fy ?? 0)) > 0.8 && fight()) { s.fx = P.x; s.fy = P.y; G.zones.push({ own: P, x: P.x, y: P.y, r: 0.85, t: 0, dur: 3, tick: 0.1, dmg: P.dmg * 0.3, vis: 'flames', el: 'burn' }); }
      if (has('lodger') && ready('lodger', 1.1)) { const e = near(7).find((q) => los(P.x, P.y, q.x, q.y)); if (e) { s.th = (s.th || 0) + 1; const big = s.th % 20 === 0; if (big) say('Törööö!', 'Toot!', '#b8bcd0'); playerShot(Math.atan2(e.y - P.y, e.x - P.x), big ? { speed: 7, dmg: P.dmg * 6, range: 10, vis: 'elephant', color: '#b8bcd0', size: 0.6, explode: 2.4, knock: 2 } : { speed: 11, dmg: P.dmg * 0.75, range: 9, vis: JUNK[Math.floor(rnd() * JUNK.length)], color: '#d8e0c0', size: 0.18, knock: 0.3, seek: 4, suit: 0 }); } }
      if (has('compass') && fight() && ready('compass', 10)) { sfx('ui'); LUCK[Math.floor(rnd() * LUCK.length)](); }
    },
    luck: LUCK,
  };
}
