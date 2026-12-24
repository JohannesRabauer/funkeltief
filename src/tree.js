// Funkeltief – skill trees. Every skill can be raised to rank 10; at rank 5 it takes one of two
// specialisations. Three passives per class take five ranks each. Pure data, testable in Node.
// A specialisation changes the skill it belongs to: set = replace values, mul = multiply, add = add.
export const PICK_RANK = 5;
export const PASSIVE_MAX = 5;
const o = (de, en, dde, den, mod) => ({ name: { de, en }, desc: { de: dde, en: den }, ...mod });
const p = (icon, de, en, dde, den, eff) => ({ icon, name: { de, en }, desc: { de: dde, en: den }, eff });

export const UPS = {
  necro: [
    [o('Knochenschützen', 'Bone Archers', 'Deine Wächter schießen aus der Ferne.', 'Your wardens shoot from a distance.', { set: { minion: 'archer' } }),
      o('Sprengknochen', 'Blast Bones', 'Ein Wächter mehr, und jeder zerplatzt, wenn er fällt.', 'One more warden, and each one bursts when it falls.', { add: { max: 1 }, set: { boom: 1.6 } })],
    [o('Leichenexplosion', 'Corpse Explosion', 'Der Schrei lässt alle Leichen in der Nähe platzen.', 'The scream makes every corpse nearby burst.', { set: { corpse: 1 } }),
      o('Seelenraub', 'Soul Theft', 'Jeder getroffene Gegner heilt dich.', 'Every enemy hit heals you.', { set: { drain: 0.04 } })],
    [o('Splitterspeer', 'Splinter Spear', 'Drei Speere statt einem.', 'Three spears instead of one.', { set: { count: 3, spread: 0.42 }, mul: { mult: 0.7 } }),
      o('Pfählung', 'Impale', 'Der Speer trifft härter und nagelt Gegner fest.', 'The spear hits harder and pins enemies down.', { set: { stun: 1.2 }, mul: { mult: 1.3 } })],
    [o('Zwillingskoloss', 'Twin Colossus', 'Zwei Kolosse, jeder etwas schwächer.', 'Two colossi, each a little weaker.', { set: { max: 2 }, mul: { mult: 0.75 } }),
      o('Seuchenkoloss', 'Plague Colossus', 'Der Koloss vergiftet alles um sich herum und hält mehr aus.', 'The colossus poisons everything around it and takes more punishment.', { set: { aura: 'poison', hpMul: 1.5 } })],
  ],
  knight: [
    [o('Feuerwirbel', 'Fire Whirl', 'Größerer Wirbel, der Gegner in Brand setzt.', 'A wider whirl that sets enemies on fire.', { set: { el: 'burn' }, add: { radius: 0.6 } }),
      o('Sog', 'Undertow', 'Zieht Gegner zu dir heran und trifft härter.', 'Pulls enemies towards you and hits harder.', { set: { knock: -1.3 }, mul: { mult: 1.35 } })],
    [o('Rammbock', 'Battering Ram', 'Wer im Weg steht, wird betäubt.', 'Anyone in the way gets stunned.', { set: { stun: 1.5 } }),
      o('Doppelter Ansturm', 'Double Charge', 'Viel schneller wieder bereit.', 'Much shorter cooldown.', { mul: { cd: 0.55 } })],
    [o('Dornenschild', 'Thorn Shield', 'Wer dich schlägt, bekommt es zurück.', 'Anyone who hits you gets hurt too.', { set: { buff: { shield: 0.3, thorns: 1.2, reflect: 1, burst: { radius: 2.8, mult: 1.4 } } } }),
      o('Bollwerk', 'Bulwark', 'Hält länger und heilt dich.', 'Lasts longer and heals you.', { add: { dur: 3 }, set: { healPct: 0.15 } })],
    [o('Nachbeben', 'Aftershock', 'Ein zweiter Schlag folgt dem ersten.', 'A second blow follows the first.', { set: { after: 0.6 } }),
      o('Gewitter', 'Thunderstorm', 'Größer, und die Blitze springen weiter.', 'Bigger, and the lightning jumps further.', { add: { radius: 0.9 }, mul: { mult: 1.15 } })],
  ],
  monk: [
    [o('Trommelfeuer', 'Drumfire', 'Vier Schläge mehr.', 'Four more blows.', { add: { hits: 4 } }),
      o('Glühende Fäuste', 'Burning Fists', 'Jeder Schlag setzt Gegner in Brand.', 'Every blow sets enemies on fire.', { set: { el: 'burn' } })],
    [o('Kettentritt', 'Chain Kick', 'Tötet der Tritt, ist er sofort wieder bereit.', 'If the kick kills, you can use it again at once.', { set: { reset: 1 } }),
      o('Druckwelle', 'Shockwave', 'Am Ende des Tritts bebt der Boden.', 'The ground shakes where the kick lands.', { set: { endNova: { radius: 2.1, mult: 1.5, knock: 1.2 } } })],
    [o('Kampfrausch', 'Battle Trance', 'Danach schlägst du eine Weile härter zu.', 'Afterwards you hit harder for a while.', { set: { buff: { regen: 4, dmg: 0.3 } } }),
      o('Atemtechnik', 'Breath Control', 'Viel schneller wieder bereit.', 'Much shorter cooldown.', { mul: { cd: 0.6 } })],
    [o('Frostbeben', 'Frost Quake', 'Friert alles im Umkreis ein.', 'Freezes everything around you.', { set: { freeze: 2, color: '#9be0ff' } }),
      o('Erdspalter', 'Earthsplitter', 'Größer, und Gegner fliegen viel weiter.', 'Bigger, and throws enemies much further.', { add: { radius: 1, knock: 1.2 } })],
  ],
  sorc: [
    [o('Dreifachfeuer', 'Triple Fire', 'Drei Feuerbälle statt einem.', 'Three fireballs instead of one.', { set: { count: 3, spread: 0.38 }, mul: { mult: 0.65 } }),
      o('Inferno', 'Inferno', 'Größere Explosion, heißeres Feuer.', 'A bigger explosion, hotter fire.', { add: { explode: 0.9 }, mul: { mult: 1.25 } })],
    [o('Tiefer Frost', 'Deep Frost', 'Friert länger ein und trifft härter.', 'Freezes for longer and hits harder.', { set: { freeze: 2.6 }, mul: { mult: 1.5 } }),
      o('Eisschild', 'Ice Shield', 'Die Nova hüllt dich in einen Schild.', 'The nova wraps you in a shield.', { set: { buff: { shield: 0.5 }, dur: 4 } })],
    [o('Donnerknall', 'Thunder Crack', 'Wo du verschwindest, schlägt ein Blitz ein.', 'Lightning strikes where you vanish.', { set: { originNova: { radius: 2.3, mult: 1.8, el: 'shock', color: '#ffe86a' } } }),
      o('Flimmern', 'Flicker', 'Halbe Kosten, viel schneller bereit.', 'Half the cost and a much shorter cooldown.', { mul: { cd: 0.55, cost: 0.5 } })],
    [o('Dauerregen', 'Downpour', 'Größer und länger.', 'Bigger and longer.', { add: { dur: 2.2, radius: 0.6 } }),
      o('Einschlag', 'Impact', 'Statt vieler Sterne schlägt ein einziger, riesiger ein.', 'One enormous rock.', { set: { impact: 6 } })],
  ],
  shifter: [
    [o('Dickes Fell', 'Thick Hide', 'Die Gestalt hält viel länger.', 'The form lasts much longer.', { add: { dur: 7 } }),
      o('Bärenzorn', 'Bear Rage', 'Als Panda schlägst du noch deutlich härter zu.', 'As a panda you hit much harder.', { set: { formDmg: 0.35 } })],
    [o('Giftdornen', 'Venom Thorns', 'Stärkeres Gift, längere Ranken.', 'Stronger venom, longer vines.', { add: { dur: 2 }, mul: { mult: 1.4 } }),
      o('Wurzelgriff', 'Root Grip', 'Die Ranken halten Gegner zuerst fest.', 'The vines pin enemies in place at first.', { set: { root: 1.6 } })],
    [o('Langer Lauf', 'Long Run', 'Die Gestalt hält viel länger.', 'The form lasts much longer.', { add: { dur: 6 } }),
      o('Raubtier', 'Predator', 'Als Fuchs schlägst du härter zu.', 'As a fox you hit harder.', { set: { formDmg: 0.3 } })],
    [o('Krater', 'Crater', 'Viel größerer Einschlag.', 'A much bigger impact.', { set: { novaAdd: { radius: 1.1, mult: 0.6 } } }),
      o('Sprungkraft', 'Spring Heels', 'Viel schneller wieder bereit.', 'Much shorter cooldown.', { mul: { cd: 0.55 } })],
  ],
  rogue: [
    [o('Bolzenhagel', 'Bolt Storm', 'Neun Bolzen statt fünf.', 'Nine bolts instead of five.', { set: { count: 9, spread: 1.0 } }),
      o('Giftbolzen', 'Venom Bolts', 'Die Bolzen vergiften und durchschlagen Gegner.', 'Bolts pierce and poison enemies.', { set: { el: 'poison', pierce: 2 } })],
    [o('Fußangeln', 'Caltrop Trail', 'Wo du losrollst, bleiben Krähenfüße liegen.', 'You leave caltrops behind where you start your roll.', { set: { trail: 1 } }),
      o('Flinke Füße', 'Quick Feet', 'Fast sofort wieder bereit.', 'Less than half the cooldown.', { mul: { cd: 0.45 } })],
    [o('Brandsatz', 'Firebomb', 'Statt Krähenfüßen brennt der Boden.', 'Sets the ground on fire instead of scattering caltrops.', { set: { el: 'burn', vis: 'stars' }, mul: { mult: 1.5 } }),
      o('Minenfeld', 'Minefield', 'Größer und viel länger.', 'Bigger and much longer.', { add: { radius: 1.2, dur: 3 } })],
    [o('Eiskalt', 'Stone Cold', 'Hält deutlich länger.', 'Lasts much longer.', { add: { dur: 4 } }),
      o('Routine', 'Routine', 'Viel schneller wieder bereit.', 'Much shorter cooldown.', { mul: { cd: 0.6 } })],
  ],
  ninja: [
    [o('Sternenfächer', 'Star Fan', 'Fünf Sterne statt drei.', 'Five stars instead of three.', { set: { count: 5, spread: 0.6 } }),
      o('Giftklingen', 'Venom Blades', 'Die Sterne vergiften und durchschlagen mehr Gegner.', 'Stars poison enemies and pierce more of them.', { set: { el: 'poison' }, add: { pierce: 2 } })],
    [o('Schattenstoß', 'Shadow Strike', 'Größerer, härterer Einschlag.', 'A bigger, harder strike.', { set: { novaAdd: { radius: 1, mult: 0.8 } } }),
      o('Hinterhalt', 'Ambush', 'Nach dem Schritt landest du eine Weile fast nur Volltreffer.', 'For a while after the step, almost every hit is a critical hit.', { set: { buff: { crit: 60 }, dur: 3 } })],
    [o('Giftwolke', 'Poison Cloud', 'Der Rauch bleibt liegen und vergiftet.', 'The smoke lingers and poisons.', { set: { cloud: 1 } }),
      o('Dichter Rauch', 'Thick Smoke', 'Du bleibst länger unverwundbar, und Gegner bleiben länger betäubt.', 'You stay invulnerable for longer, and enemies stay stunned for longer.', { add: { dur: 1.5, stun: 1 } })],
    [o('Drei Schatten', 'Three Shadows', 'Drei Doppelgänger statt zwei.', 'Three doubles instead of two.', { set: { count: 3, max: 3 } }),
      o('Zäher Schatten', 'Stubborn Shadows', 'Die Doppelgänger bleiben länger und treffen härter.', 'They last longer and hit harder.', { set: { life: 18 }, mul: { mult: 1.4 } })],
  ],
};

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

/** The skill as it really is for this hero: base values with the chosen specialisation applied. */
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
