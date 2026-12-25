// Glimmerdeep – what a hero can learn: eight skills to choose four from, a rune for each of them (skills.js), and three
// passives of five ranks each. Ranks belong to the four slots, not to the skills, so trying something else costs nothing.
import { CLASSES } from './data.js';
import { EXTRA, RUNES, runeLevel } from './skills.js';
export const PASSIVE_MAX = 5;
const p = (icon, de, en, dde, den, eff) => ({ icon, name: { de, en }, desc: { de: dde, en: den }, eff });

// eff: value per rank. Stats are added to the hero; the rest is read by the combat code.
export const PASSIVES = {
  necro: [
    p('🦴', 'Totenwacht', 'Deathwatch', 'Deine Diener halten mehr aus und treffen härter.', 'Your minions are tougher and hit harder.', { minion: 0.1 }),
    p('☠️', 'Kalte Hand', 'Cold Hand', 'Deine Angriffe verfluchen manchmal. Verfluchte erleiden mehr Schaden.', 'Your attacks sometimes curse enemies. Cursed enemies take more damage.', { el: ['curse', 0.07] }),
    p('🩸', 'Zehrung', 'Leeching', 'Jeder Tod in deiner Nähe heilt dich ein wenig.', 'Every death near you heals you a little.', { lifeOnKill: 0.008 }),
  ],
  knight: [
    p('🛡️', 'Eisenhaut', 'Iron Skin', 'Mehr Rüstung.', 'More armour.', { armor: 7 }),
    p('🔨', 'Schwerer Schlag', 'Heavy Blow', 'Gegner fliegen weiter und prallen härter gegen Wände.', 'Enemies fly further and hit walls harder.', { knock: 0.15, slam: 0.15 }),
    p('🔥', 'Zorn', 'Wrath', 'Mehr Schaden.', 'More damage.', { dmg: 0.04 }),
  ],
  monk: [
    p('💨', 'Schnelle Hände', 'Fast Hands', 'Du greifst schneller an.', 'You attack faster.', { haste: 5 }),
    p('🩸', 'Lebenskraft', 'Vital Force', 'Jeder besiegte Gegner heilt dich.', 'Every enemy you defeat heals you.', { lifeOnKill: 0.01 }),
    p('🎯', 'Präzision', 'Precision', 'Mehr Volltreffer.', 'More critical hits.', { crit: 3 }),
  ],
  sorc: [
    p('🔷', 'Tiefe Glut', 'Deep Ember', 'Mehr Glut für Zauber.', 'More ember for spells.', { res: 12 }),
    p('🧪', 'Elementarmeisterin', 'Elementalist', 'Feuer, Gift und Blitz richten mehr Schaden an.', 'Fire, poison and lightning deal more damage.', { statusDmg: 0.12 }),
    p('⏳', 'Konzentration', 'Focus', 'Fähigkeiten sind schneller wieder bereit.', 'Shorter cooldowns.', { cdr: 3 }),
  ],
  shifter: [
    p('❤️', 'Zähes Leben', 'Hard to Kill', 'Mehr Leben.', 'More health.', { hp: 0.05 }),
    p('🐾', 'Wildlauf', 'Wild Run', 'Du läufst schneller.', 'You move faster.', { move: 3 }),
    p('🧪', 'Giftzahn', 'Venom Fang', 'Deine Angriffe vergiften manchmal.', 'Your attacks sometimes poison enemies.', { el: ['poison', 0.08] }),
  ],
  rogue: [
    p('🎯', 'Scharfes Auge', 'Sharp Eye', 'Mehr Volltreffer.', 'More critical hits.', { crit: 3 }),
    p('💨', 'Schnelle Finger', 'Quick Fingers', 'Du greifst schneller an.', 'You attack faster.', { haste: 4 }),
    p('🪙', 'Lange Finger', 'Sticky Fingers', 'Gegner lassen mehr Gold fallen. Frag nicht, woher.', 'Enemies drop more gold. Don’t ask why.', { gold: 10 }),
  ],
  ninja: [
    p('🎯', 'Schwachstelle', 'Weak Spot', 'Mehr Volltreffer, und sie treffen härter.', 'More critical hits, and they hit harder.', { crit: 2, critDmg: 0.08 }),
    p('🗡️', 'Gnadenstoß', 'Finishing Blow', 'Mehr Schaden gegen angeschlagene Gegner.', 'More damage against wounded enemies.', { execute: 0.07 }),
    p('💨', 'Leichtfuß', 'Lightfoot', 'Du läufst schneller und rollst öfter.', 'You move faster and roll more often.', { move: 3, dodge: 0.06 }),
  ],
};

/** All eight skills of every class, in the order they are learned. */
export const SKILLS = Object.fromEntries(Object.keys(CLASSES).map((c) => [c, [...CLASSES[c].skills, ...EXTRA[c]].sort((a, b) => a.unlock - b.unlock)]));
export const skillOf = (cls, id) => SKILLS[cls].find((s) => s.id === id) || null;
/** The rune a hero of this level really has on a skill; 0 if none. */
export const runeOn = (h, id) => { const n = (h.runes && h.runes[id]) || 0, s = n && skillOf(h.cls, id); return s && h.level >= runeLevel(s, n) ? n : 0; };
/** What turned up on exactly this level: skills, and runes for skills. */
export const newAt = (cls, level) => SKILLS[cls].flatMap((s) => [...(s.unlock === level ? [{ s }] : []), ...RUNES[s.id].flatMap((r, n) => (runeLevel(s, n + 1) === level ? [{ s, r }] : []))]);
/** The skill as it really is: base values with the rune applied. */
export function effSkill(skill, opt) {
  if (!opt) return skill;
  const s = { ...skill };
  if (opt.set) for (const k in opt.set) { if (k === 'novaAdd') { s.nova = { ...s.nova }; for (const n in opt.set.novaAdd) s.nova[n] = (s.nova[n] || 0) + opt.set.novaAdd[n]; } else s[k] = opt.set[k]; }
  if (opt.mul) for (const k in opt.mul) s[k] = (s[k] || 0) * opt.mul[k];
  if (opt.add) for (const k in opt.add) s[k] = (s[k] || 0) + opt.add[k];
  if (s.cd) s.cd = Math.round(s.cd * 10) / 10;
  if (s.cost) s.cost = Math.round(s.cost);
  return s;
}
