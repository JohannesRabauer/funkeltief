// Funkeltief – game data: acts, classes, skills, enemies, bosses, items.
// Pure data and formulas, no DOM access, so Node can test it.

export const INK = '#1c2444';
export const FLOORS_PER_ACT = 3;
export const CAMPAIGN_FLOORS = 15;

export const ACTS = [
  { id: 'cellar', name: { de: 'Krümelkeller', en: 'Crumb Cellar' },
    pal: { bg: '#17121f', f1: '#c9a37a', f2: '#bd9770', deco: '#a88360', wt: '#8a6850', wl: '#6b4e3b', wr: '#553d2e' },
    mobs: ['dust', 'rat', 'bat', 'spider'], boss: 'ratqueen', light: '#ffd84d' },
  { id: 'grotto', name: { de: 'Pilzgrotte', en: 'Mushroom Grotto' },
    pal: { bg: '#0d1c1c', f1: '#6fb59a', f2: '#64a98f', deco: '#4f937b', wt: '#3f7d74', wl: '#2f615b', wr: '#254d49' },
    mobs: ['hopshroom', 'puffer', 'slime', 'beetle'], boss: 'knollo', light: '#7ee58a' },
  { id: 'mines', name: { de: 'Kristallminen', en: 'Crystal Mines' },
    pal: { bg: '#10122b', f1: '#8f9bd6', f2: '#8490cb', deco: '#b9c3f5', wt: '#5d66a8', wl: '#454c85', wr: '#363c6b' },
    mobs: ['gemling', 'shard', 'crab', 'bat'], boss: 'crab', light: '#ff6b6b' },
  { id: 'library', name: { de: 'Spukbibliothek', en: 'Spooky Library' },
    pal: { bg: '#1a1024', f1: '#b58fc2', f2: '#aa84b8', deco: '#8f6a9e', wt: '#7b4f6b', wl: '#5e3a52', wr: '#4a2d41' },
    mobs: ['book', 'inky', 'ghost', 'dust'], boss: 'kleckso', light: '#5bc8ff' },
  { id: 'castle', name: { de: 'Schlummerschloss', en: 'Slumber Castle' },
    pal: { bg: '#0b0d26', f1: '#7d83c9', f2: '#7379bf', deco: '#f5e08a', wt: '#4b4f96', wl: '#383b75', wr: '#2b2e5e' },
    mobs: ['sheep', 'nightimp', 'cloud', 'pillowknight'], boss: 'king', light: '#b78cff' },
];
export const TOWN_PAL = { bg: '#12243a', f1: '#8fd47a', f2: '#86cc72', deco: '#f7e36b', wt: '#4fa35c', wl: '#3a8548', wr: '#2e6b3a' };

export const actOfFloor = (f) => Math.floor((f - 1) / FLOORS_PER_ACT) % ACTS.length;
export const isBossFloor = (f) => f % FLOORS_PER_ACT === 0;
export const hpScale = (f) => Math.pow(1.15, f - 1);
export const dmgScale = (f) => Math.pow(1.12, f - 1);
export const xpScale = (f) => Math.pow(1.12, f - 1);
export const xpNeed = (lvl) => Math.round(30 * Math.pow(lvl, 1.7));
export const rankMult = (rank) => 1 + 0.2 * (rank - 1);
export const MAX_RANK = 5;

// ---------------------------------------------------------------- enemies
// ai: chase | shoot | charge | cast | none
export const ENEMIES = {
  dust: { name: { de: 'Staubfluse', en: 'Dust Bunny' }, shape: 'puff', color: '#b9b3c4', r: 0.28, hp: 10, dmg: 3, speed: 3.0, ai: 'chase', xp: 3 },
  rat: { name: { de: 'Kellerratte', en: 'Cellar Rat' }, shape: 'rat', color: '#a98b7a', r: 0.36, hp: 24, dmg: 4, speed: 2.6, ai: 'chase', xp: 6 },
  bat: { name: { de: 'Flattermaus', en: 'Flutterbat' }, shape: 'bat', color: '#8a6fb5', r: 0.3, hp: 15, dmg: 4, speed: 3.5, ai: 'chase', fly: 1, xp: 5 },
  spider: { name: { de: 'Grummelspinne', en: 'Grumble Spider' }, shape: 'spider', color: '#6d5a8c', r: 0.36, hp: 22, dmg: 5, speed: 2.1, ai: 'shoot', pcol: '#e8e8f0', xp: 8 },
  hopshroom: { name: { de: 'Hüpfpilz', en: 'Hop Shroom' }, shape: 'shroom', color: '#e8605a', r: 0.36, hp: 28, dmg: 5, speed: 2.6, ai: 'chase', xp: 7 },
  puffer: { name: { de: 'Sporenpuster', en: 'Spore Puffer' }, shape: 'shroom', color: '#b07be0', r: 0.36, hp: 22, dmg: 5, speed: 1.9, ai: 'shoot', pcol: '#d8a8ff', xp: 8 },
  slime: { name: { de: 'Schleimi', en: 'Slimey' }, shape: 'blob', color: '#7fdc6a', r: 0.42, hp: 32, dmg: 5, speed: 2.1, ai: 'chase', split: 'slimelet', xp: 8 },
  slimelet: { name: { de: 'Schleimchen', en: 'Slimelet' }, shape: 'blob', color: '#a4ec8f', r: 0.26, hp: 9, dmg: 3, speed: 3.0, ai: 'chase', xp: 2 },
  beetle: { name: { de: 'Glühkäfer', en: 'Glow Beetle' }, shape: 'beetle', color: '#f2b53a', r: 0.38, hp: 30, dmg: 7, speed: 2.2, ai: 'charge', xp: 9 },
  gemling: { name: { de: 'Klunkerling', en: 'Gemling' }, shape: 'crystal', color: '#7cc7ff', r: 0.4, hp: 46, dmg: 6, speed: 2.1, ai: 'chase', xp: 9 },
  shard: { name: { de: 'Funkelsplitter', en: 'Glint Shard' }, shape: 'crystal', color: '#ff9ad5', r: 0.32, hp: 22, dmg: 5, speed: 2.2, ai: 'shoot', pcol: '#ffc4e6', xp: 8 },
  crab: { name: { de: 'Zwickkrabbe', en: 'Pinch Crab' }, shape: 'crab', color: '#ff7d5c', r: 0.4, hp: 34, dmg: 7, speed: 2.3, ai: 'charge', xp: 9 },
  book: { name: { de: 'Flatterbuch', en: 'Flapping Book' }, shape: 'book', color: '#c96a5a', r: 0.3, hp: 16, dmg: 4, speed: 3.6, ai: 'chase', fly: 1, xp: 5 },
  inky: { name: { de: 'Tintenklecks', en: 'Ink Blot' }, shape: 'blob', color: '#4a4a7a', r: 0.36, hp: 26, dmg: 5, speed: 2.0, ai: 'shoot', pcol: '#6a6ab0', xp: 8 },
  ghost: { name: { de: 'Spukgespenst', en: 'Spooky Ghost' }, shape: 'ghost', color: '#dfe8ff', r: 0.36, hp: 28, dmg: 8, speed: 2.0, ai: 'cast', fly: 1, xp: 10 },
  sheep: { name: { de: 'Zählschaf', en: 'Counting Sheep' }, shape: 'sheep', color: '#f4f0ff', r: 0.42, hp: 52, dmg: 6, speed: 2.3, ai: 'chase', xp: 10 },
  nightimp: { name: { de: 'Albträumchen', en: 'Little Nightmare' }, shape: 'imp', color: '#8d5ad6', r: 0.3, hp: 24, dmg: 5, speed: 3.7, ai: 'chase', xp: 7 },
  cloud: { name: { de: 'Grummelwolke', en: 'Grumble Cloud' }, shape: 'cloud', color: '#8f96b8', r: 0.4, hp: 30, dmg: 8, speed: 1.9, ai: 'cast', fly: 1, xp: 10 },
  pillowknight: { name: { de: 'Kissenritter', en: 'Pillow Knight' }, shape: 'pillow', color: '#ffb3c8', r: 0.4, hp: 42, dmg: 7, speed: 2.3, ai: 'charge', xp: 10 },
  pot: { name: { de: 'Krug', en: 'Pot' }, shape: 'pot', color: '#c98a52', r: 0.3, hp: 1, dmg: 0, speed: 0, ai: 'none', xp: 0, prop: 1 },
};

// boss patterns: radial | spread | charge | summon | blasts | blink
export const BOSSES = {
  ratqueen: { name: { de: 'Ratzefatz, die Käsekönigin', en: 'Ratzefatz the Cheese Queen' }, short: { de: 'Ratzefatz', en: 'Ratzefatz' },
    shape: 'rat', color: '#c9a08a', crown: 1, r: 0.9, hp: 620, dmg: 7, speed: 2.4, xp: 90, pcol: '#ffd84d', gap: 3.2,
    patterns: [{ t: 'charge' }, { t: 'spread', n: 5, arc: 0.9, speed: 5.5 }, { t: 'summon', type: 'dust', n: 4 }] },
  knollo: { name: { de: 'Onkel Knollo, der Pilzgärtner', en: 'Uncle Knollo the Mushroom Gardener' }, short: { de: 'Onkel Knollo', en: 'Uncle Knollo' },
    shape: 'shroom', color: '#d9534f', crown: 0, r: 1.0, hp: 700, dmg: 8, speed: 1.6, xp: 110, pcol: '#d8a8ff', gap: 3.0,
    patterns: [{ t: 'radial', n: 12, speed: 4.2 }, { t: 'blasts', n: 4, radius: 1.3, delay: 1.1 }, { t: 'summon', type: 'hopshroom', n: 3 }, { t: 'radial', n: 16, speed: 3.6 }] },
  crab: { name: { de: 'Zwick-Zwack, die Klunkerkrabbe', en: 'Snip-Snap the Gem Crab' }, short: { de: 'Zwick-Zwack', en: 'Snip-Snap' },
    shape: 'crab', color: '#ff6b5c', crown: 0, r: 1.05, hp: 780, dmg: 9, speed: 2.2, xp: 130, pcol: '#9be0ff', gap: 2.8,
    patterns: [{ t: 'charge' }, { t: 'spread', n: 7, arc: 1.3, speed: 6 }, { t: 'blasts', n: 5, radius: 1.3, delay: 1.0 }, { t: 'charge' }, { t: 'summon', type: 'shard', n: 2 }] },
  kleckso: { name: { de: 'Kleckso, der Tintengeist', en: 'Blotto the Ink Ghost' }, short: { de: 'Kleckso', en: 'Blotto' },
    shape: 'ghost', color: '#6a6ab0', crown: 0, r: 0.95, hp: 820, dmg: 9, speed: 2.0, xp: 150, pcol: '#4a4a7a', gap: 2.7, fly: 1,
    patterns: [{ t: 'blink' }, { t: 'radial', n: 14, speed: 4.4 }, { t: 'blasts', n: 6, radius: 1.3, delay: 1.0 }, { t: 'summon', type: 'book', n: 4 }, { t: 'spread', n: 7, arc: 1.2, speed: 6 }] },
  king: { name: { de: 'Grummelkönig Schnarchibald', en: 'Snorebert the Grumble King' }, short: { de: 'Schnarchibald', en: 'Snorebert' },
    shape: 'king', color: '#7f86b8', crown: 1, r: 1.15, hp: 1150, dmg: 10, speed: 2.0, xp: 250, pcol: '#b78cff', gap: 2.6,
    patterns: [{ t: 'radial', n: 16, speed: 4.2 }, { t: 'charge' }, { t: 'blasts', n: 7, radius: 1.4, delay: 1.0 }, { t: 'summon', type: 'nightimp', n: 3 }, { t: 'spread', n: 9, arc: 1.5, speed: 6 }, { t: 'blink' }, { t: 'summon', type: 'sheep', n: 2 }] },
};

// ---------------------------------------------------------------- classes
// skill types: shot | melee | nova | blast | dash | buff | summon | form | heal | zone | blink
const sk = (o) => o;
export const CLASSES = {
  necro: {
    name: { de: 'Knochenflüsterin', en: 'Bone Whisperer' }, icon: '💀', color: '#9b6bd6',
    blurb: { de: 'Ruft freundliche Klapperskelette, die für sie kämpfen. Bleibt lieber hinten.', en: 'Calls friendly rattle-skeletons to fight for her. Likes to stay in the back.' },
    hp: 85, res: 110, dmg: 9, speed: 3.5,
    basic: { type: 'shot', rate: 0.48, range: 7.5, speed: 10, vis: 'bone', color: '#f4f0e0' },
    skills: [
      sk({ id: 'buddy', icon: '💀', unlock: 1, cost: 25, cd: 3, type: 'summon', minion: 'skelly', max: 3, mult: 0.7,
        name: { de: 'Klapperfreund', en: 'Rattle Buddy' }, desc: { de: 'Ruft ein Skelett, das für dich kämpft (höchstens 3).', en: 'Summons a skeleton that fights for you (up to 3).' } }),
      sk({ id: 'boo', icon: '👻', unlock: 2, cost: 30, cd: 7, type: 'nova', radius: 3, mult: 1.6, slow: 3,
        name: { de: 'Buh-Welle', en: 'Boo Wave' }, desc: { de: 'Ein lautes „BUH!“ erschreckt und verlangsamt alle um dich herum.', en: 'A loud "BOO!" startles and slows everything around you.' } }),
      sk({ id: 'spear', icon: '🦴', unlock: 5, cost: 22, cd: 2.5, type: 'shot', mult: 2.6, speed: 13, pierce: 9, size: 0.3, vis: 'bone', color: '#fff7d6',
        name: { de: 'Knochenspeer', en: 'Bone Spear' }, desc: { de: 'Ein großer Knochen saust durch alle Gegner hindurch.', en: 'A big bone zooms straight through every enemy.' } }),
      sk({ id: 'giant', icon: '🗿', unlock: 8, cost: 60, cd: 25, type: 'summon', minion: 'bonegiant', max: 1, mult: 1.8,
        name: { de: 'Großer Knochenkumpel', en: 'Big Bone Pal' }, desc: { de: 'Ruft einen riesigen, gemütlichen Knochenriesen.', en: 'Summons a huge, easygoing bone giant.' } }),
    ],
    weapons: [{ de: 'Knochenstab', g: 'm', en: 'Bone Wand' }, { de: 'Klapperrassel', g: 'f', en: 'Rattle' }],
  },
  knight: {
    name: { de: 'Topfritter', en: 'Pot Knight' }, icon: '🛡️', color: '#e05a4f',
    blurb: { de: 'Mutig, stabil und immer mittendrin. Holzschwert und Topfdeckel sind seine Schätze.', en: 'Brave, sturdy and always right in the middle. Wooden sword and pot lid are his treasures.' },
    hp: 130, res: 80, dmg: 12, speed: 3.4,
    basic: { type: 'melee', rate: 0.42, range: 1.7, arc: 2.2 },
    skills: [
      sk({ id: 'spin', icon: '🌀', unlock: 1, cost: 20, cd: 4, type: 'nova', radius: 2.2, mult: 1.8, knock: 1.2,
        name: { de: 'Kreiselhieb', en: 'Spin Slash' }, desc: { de: 'Dreht sich wie ein Kreisel und trifft alle ringsum.', en: 'Spins like a top and hits everyone around.' } }),
      sk({ id: 'rush', icon: '💨', unlock: 2, cost: 20, cd: 6, type: 'dash', dist: 5, mult: 1.6, knock: 1.5,
        name: { de: 'Sturmlauf', en: 'Storm Rush' }, desc: { de: 'Rennt los und schubst alles aus dem Weg.', en: 'Charges ahead and bumps everything out of the way.' } }),
      sk({ id: 'lid', icon: '🛡️', unlock: 5, cost: 25, cd: 14, type: 'buff', dur: 5, buff: { shield: 0.3 },
        name: { de: 'Deckelschild', en: 'Lid Shield' }, desc: { de: 'Hält den Topfdeckel hoch: viel weniger Schaden für kurze Zeit.', en: 'Raises the pot lid: far less damage for a short time.' } }),
      sk({ id: 'gong', icon: '🔔', unlock: 8, cost: 40, cd: 12, type: 'nova', radius: 3.4, mult: 3.2, stun: 2.2, big: 1,
        name: { de: 'Donnertopf', en: 'Thunder Pot' }, desc: { de: 'Haut auf den Topf – DONG! Alle in der Nähe sind kurz benommen.', en: 'Bangs the pot – DONG! Everyone nearby is dazed for a moment.' } }),
    ],
    weapons: [{ de: 'Holzschwert', g: 'n', en: 'Wooden Sword' }, { de: 'Kochlöffel', g: 'm', en: 'Ladle' }],
  },
  monk: {
    name: { de: 'Knuffmönch', en: 'Bop Monk' }, icon: '👊', color: '#f29a3a',
    blurb: { de: 'Braucht keine Waffe. Seine Knuffe sind schnell wie Kolibris.', en: 'Needs no weapon. His bops are as fast as hummingbirds.' },
    hp: 110, res: 90, dmg: 8, speed: 3.9,
    basic: { type: 'melee', rate: 0.26, range: 1.5, arc: 1.8 },
    skills: [
      sk({ id: 'flurry', icon: '👊', unlock: 1, cost: 20, cd: 4, type: 'melee', range: 1.9, arc: 2.0, mult: 0.9, hits: 6,
        name: { de: 'Hundert Knuffe', en: 'Hundred Bops' }, desc: { de: 'Ganz viele Knuffe ganz schnell hintereinander.', en: 'Lots and lots of bops in a blink.' } }),
      sk({ id: 'kick', icon: '🦶', unlock: 2, cost: 18, cd: 5, type: 'dash', dist: 4.5, mult: 2.0, knock: 2,
        name: { de: 'Flugkick', en: 'Flying Kick' }, desc: { de: 'Springt mit dem Fuß voran durch die Gegner.', en: 'Leaps foot-first through the enemies.' } }),
      sk({ id: 'breath', icon: '🍃', unlock: 5, cost: 30, cd: 15, type: 'heal', heal: 0.35, buff: { regen: 4 }, dur: 5,
        name: { de: 'Ruhiger Atem', en: 'Calm Breath' }, desc: { de: 'Tief einatmen … heilt dich sofort und noch ein bisschen danach.', en: 'Deep breath … heals you at once and a little more afterwards.' } }),
      sk({ id: 'quake', icon: '💥', unlock: 8, cost: 40, cd: 11, type: 'nova', radius: 3.2, mult: 3.0, stun: 1.8, knock: 1.5, big: 1,
        name: { de: 'Kissenbeben', en: 'Pillow Quake' }, desc: { de: 'Stampft so fest auf, dass alle umpurzeln.', en: 'Stomps so hard that everyone tumbles over.' } }),
    ],
    weapons: [{ de: 'Wickelbänder', g: 'f', en: 'Hand Wraps' }, { de: 'Knuffhandschuhe', g: 'f', en: 'Bop Gloves' }],
  },
  sorc: {
    name: { de: 'Funkelzauberin', en: 'Sparkle Sorceress' }, icon: '✨', color: '#4aa8ff',
    blurb: { de: 'Feuer, Frost und Sternschnuppen. Sehr stark, aber schnell aus der Puste.', en: 'Fire, frost and shooting stars. Very strong, but easily knocked about.' },
    hp: 75, res: 130, dmg: 10, speed: 3.5,
    basic: { type: 'shot', rate: 0.45, range: 8, speed: 11, vis: 'spark', color: '#9be0ff' },
    skills: [
      sk({ id: 'fire', icon: '🔥', unlock: 1, cost: 22, cd: 2.2, type: 'shot', mult: 2.2, speed: 9, explode: 1.7, size: 0.32, vis: 'fire', color: '#ff8a3a',
        name: { de: 'Glutball', en: 'Ember Ball' }, desc: { de: 'Ein Feuerball, der beim Aufprall „PUFF!“ macht.', en: 'A fireball that goes "POOF!" on impact.' } }),
      sk({ id: 'frost', icon: '❄️', unlock: 2, cost: 28, cd: 8, type: 'nova', radius: 3.2, mult: 1.4, slow: 4, stun: 1, color: '#9be0ff',
        name: { de: 'Frostring', en: 'Frost Ring' }, desc: { de: 'Ein Ring aus Eis lässt Gegner bibbern und langsam werden.', en: 'A ring of ice makes enemies shiver and slow down.' } }),
      sk({ id: 'blink', icon: '🌟', unlock: 5, cost: 20, cd: 5, type: 'blink', range: 6,
        name: { de: 'Zwinkersprung', en: 'Twinkle Hop' }, desc: { de: 'Einmal zwinkern – schon bist du woanders.', en: 'One wink – and you are somewhere else.' } }),
      sk({ id: 'meteor', icon: '🌠', unlock: 8, cost: 50, cd: 12, type: 'zone', range: 7, radius: 2.6, dur: 3.5, mult: 1.1, vis: 'stars',
        name: { de: 'Sternschnuppenregen', en: 'Shooting Star Rain' }, desc: { de: 'Lässt Sternschnuppen auf eine Stelle regnen.', en: 'Rains shooting stars on one spot.' } }),
    ],
    weapons: [{ de: 'Funkelstab', g: 'm', en: 'Sparkle Wand' }, { de: 'Sternenzepter', g: 'n', en: 'Star Scepter' }],
  },
  shifter: {
    name: { de: 'Wandelwicht', en: 'Shiftling' }, icon: '🐼', color: '#58b368',
    blurb: { de: 'Verwandelt sich in einen gemütlichen Panda oder einen flinken Fuchs.', en: 'Turns into a cuddly panda or a speedy fox.' },
    hp: 100, res: 100, dmg: 9, speed: 3.6,
    basic: { type: 'shot', rate: 0.5, range: 7, speed: 10, vis: 'leaf', color: '#8fe07a' },
    forms: {
      panda: { basic: { type: 'melee', rate: 0.55, range: 1.9, arc: 2.6, mult: 2.3, knock: 0.8 }, buff: { shield: 0.5, regen: 2, speed: -0.08 } },
      fox: { basic: { type: 'melee', rate: 0.2, range: 1.5, arc: 1.8, mult: 0.85 }, buff: { speed: 0.5, crit: 25 } },
    },
    skills: [
      sk({ id: 'panda', icon: '🐼', unlock: 1, cost: 30, cd: 16, type: 'form', form: 'panda', dur: 14,
        name: { de: 'Pandagestalt', en: 'Panda Form' }, desc: { de: 'Werde ein großer Panda: dickes Fell, mächtige Tatzen.', en: 'Become a big panda: thick fur, mighty paws.' } }),
      sk({ id: 'vines', icon: '🌿', unlock: 2, cost: 25, cd: 8, type: 'zone', range: 6.5, radius: 2.3, dur: 4, mult: 0.7, slow: 1, vis: 'vines',
        name: { de: 'Rankengriff', en: 'Vine Grip' }, desc: { de: 'Ranken wachsen aus dem Boden und halten Gegner fest.', en: 'Vines sprout from the ground and hold enemies tight.' } }),
      sk({ id: 'fox', icon: '🦊', unlock: 5, cost: 30, cd: 16, type: 'form', form: 'fox', dur: 12,
        name: { de: 'Fuchsgestalt', en: 'Fox Form' }, desc: { de: 'Werde ein Fuchs: superschnell und mit Glückstreffern.', en: 'Become a fox: super fast, with lucky hits.' } }),
      sk({ id: 'flop', icon: '🤸', unlock: 8, cost: 35, cd: 9, type: 'blink', range: 5.5, nova: { radius: 2.6, mult: 2.8, stun: 1.2, knock: 1.2 },
        name: { de: 'Bauchplatscher', en: 'Belly Flop' }, desc: { de: 'Spring hoch und lande mit einem dicken PLATSCH zwischen den Gegnern.', en: 'Jump high and land with a big SPLAT among the enemies.' } }),
    ],
    weapons: [{ de: 'Blätterstab', g: 'm', en: 'Leaf Staff' }, { de: 'Bambusrohr', g: 'n', en: 'Bamboo Stick' }],
  },
  rogue: {
    name: { de: 'Schelmin', en: 'Rascal' }, icon: '🎯', color: '#3fb8a0',
    blurb: { de: 'Trifft mit ihrer Zwille jede Nase. Schnell, frech und nie da, wo man sie sucht.', en: 'Hits every nose with her slingshot. Quick, cheeky and never where you look.' },
    hp: 90, res: 100, dmg: 9, speed: 3.9,
    basic: { type: 'shot', rate: 0.32, range: 8, speed: 13, vis: 'pebble', color: '#d9d2c0' },
    skills: [
      sk({ id: 'fan', icon: '🎯', unlock: 1, cost: 20, cd: 3, type: 'shot', count: 5, spread: 0.7, mult: 1.3, speed: 12, vis: 'pebble', color: '#ffe9a8',
        name: { de: 'Fächerschuss', en: 'Fan Shot' }, desc: { de: 'Fünf Kiesel auf einmal, wie ein Fächer.', en: 'Five pebbles at once, spread like a fan.' } }),
      sk({ id: 'roll', icon: '🤸', unlock: 2, cost: 15, cd: 4, type: 'dash', dist: 4.5, mult: 0,
        name: { de: 'Purzelrolle', en: 'Tumble Roll' }, desc: { de: 'Rollt blitzschnell davon. Dabei kann dich nichts treffen.', en: 'Rolls away in a flash. Nothing can hit you while rolling.' } }),
      sk({ id: 'marbles', icon: '🔮', unlock: 5, cost: 25, cd: 9, type: 'zone', range: 0, radius: 2.6, dur: 5, mult: 0.8, slow: 1, vis: 'marbles',
        name: { de: 'Murmeln streuen', en: 'Scatter Marbles' }, desc: { de: 'Streut Murmeln aus. Wer drauftritt, rutscht und schlittert.', en: 'Scatters marbles. Whoever steps on them slips and slides.' } }),
      sk({ id: 'luck', icon: '🍀', unlock: 8, cost: 40, cd: 18, type: 'buff', dur: 7, buff: { crit: 60, haste: 0.5 },
        name: { de: 'Glückssträhne', en: 'Lucky Streak' }, desc: { de: 'Eine Weile lang klappt einfach alles: schneller schießen, Glückstreffer.', en: 'For a while everything just works: faster shots, lucky hits.' } }),
    ],
    weapons: [{ de: 'Zwille', g: 'f', en: 'Slingshot' }, { de: 'Murmelbeutel', g: 'm', en: 'Marble Pouch' }],
  },
  ninja: {
    name: { de: 'Schattenhüpfer', en: 'Shadow Hopper' }, icon: '🥷', color: '#5a5f8a',
    blurb: { de: 'Leise wie eine Socke auf Teppich. Hüpft durch Schatten und wirft Sterne.', en: 'Quiet as a sock on carpet. Hops through shadows and throws stars.' },
    hp: 95, res: 100, dmg: 10, speed: 4.1,
    basic: { type: 'melee', rate: 0.3, range: 1.6, arc: 2.0 },
    skills: [
      sk({ id: 'stars', icon: '✴️', unlock: 1, cost: 18, cd: 2.5, type: 'shot', count: 3, spread: 0.35, mult: 1.5, speed: 13, pierce: 2, vis: 'star', color: '#dfe8ff',
        name: { de: 'Wurfsterne', en: 'Throwing Stars' }, desc: { de: 'Drei Sterne, die durch Gegner hindurchfliegen.', en: 'Three stars that fly right through enemies.' } }),
      sk({ id: 'hop', icon: '🌑', unlock: 2, cost: 20, cd: 5, type: 'blink', range: 6, nova: { radius: 1.9, mult: 2.0 },
        name: { de: 'Schattensprung', en: 'Shadow Hop' }, desc: { de: 'Verschwindet und taucht mit einem Hieb woanders auf.', en: 'Vanishes and pops up somewhere else with a strike.' } }),
      sk({ id: 'smoke', icon: '💨', unlock: 5, cost: 25, cd: 12, type: 'nova', radius: 3, mult: 0.6, stun: 2.5, buff: { invuln: 1 }, dur: 2, color: '#b8b8c8',
        name: { de: 'Rauchbombe', en: 'Smoke Bomb' }, desc: { de: 'PUFF! Alle husten und sehen nichts. Du bist kurz unverwundbar.', en: 'POOF! Everyone coughs and sees nothing. You cannot be hurt for a moment.' } }),
      sk({ id: 'twins', icon: '👥', unlock: 8, cost: 45, cd: 20, type: 'summon', minion: 'shadow', max: 2, count: 2, mult: 1.0, life: 10,
        name: { de: 'Schattendoppel', en: 'Shadow Twins' }, desc: { de: 'Zwei Schatten-Zwillinge helfen dir eine Weile.', en: 'Two shadow twins help you for a while.' } }),
    ],
    weapons: [{ de: 'Holzkatana', g: 'n', en: 'Wooden Katana' }, { de: 'Wurfsterne', g: 'f', en: 'Throwing Stars' }],
  },
};
export const CLASS_ORDER = ['necro', 'knight', 'monk', 'sorc', 'shifter', 'rogue', 'ninja'];

export const MINIONS = {
  skelly: { hp: 0.45, speed: 3.6, r: 0.3, rate: 0.8, range: 1.2 },
  bonegiant: { hp: 1.6, speed: 2.8, r: 0.55, rate: 1.1, range: 1.7 },
  shadow: { hp: 0.6, speed: 4.4, r: 0.32, rate: 0.4, range: 1.3 },
};

// ---------------------------------------------------------------- items
export const SLOTS = ['weapon', 'hat', 'armor', 'charm'];
export const SLOT_ICON = { weapon: '⚔️', hat: '🎩', armor: '👕', charm: '🍀' };
export const RARITY = [
  { id: 'common', name: { de: 'Gewöhnlich', en: 'Common' }, color: '#e9edf5', w: 60, mult: 1, aff: [0, 0] },
  { id: 'magic', name: { de: 'Magisch', en: 'Magic' }, color: '#6ec3ff', w: 28, mult: 1.25, aff: [1, 2] },
  { id: 'rare', name: { de: 'Selten', en: 'Rare' }, color: '#ffe14d', w: 10, mult: 1.55, aff: [3, 3] },
  { id: 'legend', name: { de: 'Legendär', en: 'Legendary' }, color: '#ff9a3d', w: 2, mult: 2.0, aff: [3, 4] },
];
export const BASES = {
  hat: [{ de: 'Zipfelmütze', g: 'f', en: 'Pointy Cap' }, { de: 'Kochtopf', g: 'm', en: 'Cooking Pot' }, { de: 'Stirnband', g: 'n', en: 'Headband' }, { de: 'Blumenkranz', g: 'm', en: 'Flower Crown' }],
  armor: [{ de: 'Flickenweste', g: 'f', en: 'Patchwork Vest' }, { de: 'Kuschelpulli', g: 'm', en: 'Cozy Sweater' }, { de: 'Regenmantel', g: 'm', en: 'Raincoat' }, { de: 'Kettenhemdchen', g: 'n', en: 'Tiny Chainmail' }],
  charm: [{ de: 'Glücksklee', g: 'm', en: 'Lucky Clover' }, { de: 'Murmel', g: 'f', en: 'Marble' }, { de: 'Muschelkette', g: 'f', en: 'Shell Necklace' }, { de: 'Knopf', g: 'm', en: 'Button' }],
};
export const LEGENDS = {
  weapon: [{ de: 'Omas Nudelholz', en: "Grandma's Rolling Pin" }, { de: 'Sternschnuppenfänger', en: 'Shooting Star Catcher' }],
  hat: [{ de: 'Krone aus Keksteig', en: 'Cookie Dough Crown' }, { de: 'Schlafmütze des Mondes', en: "The Moon's Nightcap" }],
  armor: [{ de: 'Unzerknitterbarer Schlafanzug', en: 'Uncrinkleable Pajamas' }, { de: 'Drachenschuppen-Bademantel', en: 'Dragon-Scale Bathrobe' }],
  charm: [{ de: 'Zahn der Zahnfee', en: "The Tooth Fairy's Tooth" }, { de: 'Ewig warmer Kakao', en: 'Ever-Warm Cocoa' }],
};
// affixes: value(ilvl) and weight for the "power" number
export const AFFIX = {
  dmg: { v: (l) => 3 + 1.2 * l, w: 1, unit: '%', name: { de: 'Schaden', en: 'Damage' }, adj: { de: 'Wuchtig', en: 'Mighty' } },
  hp: { v: (l) => 6 + 3.5 * l, w: 0.3, unit: '', name: { de: 'Leben', en: 'Health' }, adj: { de: 'Kräftig', en: 'Hearty' } },
  armor: { v: (l) => 4 + 2 * l, w: 0.6, unit: '', name: { de: 'Rüstung', en: 'Armor' }, adj: { de: 'Robust', en: 'Sturdy' } },
  crit: { v: (l) => 3 + 0.4 * l, w: 1.5, unit: '%', name: { de: 'Glückstreffer', en: 'Lucky Hit' }, adj: { de: 'Glücklich', en: 'Lucky' } },
  haste: { v: (l) => 3 + 0.5 * l, w: 1.2, unit: '%', name: { de: 'Angriffstempo', en: 'Attack Speed' }, adj: { de: 'Flink', en: 'Swift' } },
  move: { v: (l) => 3 + 0.3 * l, w: 0.8, unit: '%', name: { de: 'Lauftempo', en: 'Move Speed' }, adj: { de: 'Flitzend', en: 'Zippy' } },
  cdr: { v: (l) => 3 + 0.4 * l, w: 1, unit: '%', name: { de: 'Schneller bereit', en: 'Cooldown' }, adj: { de: 'Schlau', en: 'Clever' } },
  gold: { v: (l) => 10 + 2 * l, w: 0.2, unit: '%', name: { de: 'Mehr Gold', en: 'More Gold' }, adj: { de: 'Golden', en: 'Golden' } },
  leech: { v: (l) => 1 + 0.25 * l, w: 3, unit: '', name: { de: 'Leben pro Treffer', en: 'Health per Hit' }, adj: { de: 'Tröstend', en: 'Soothing' } },
};
export const AFFIX_KEYS = Object.keys(AFFIX);
const PRIMARY = { weapon: ['dmg', (l) => 8 + 7 * l], hat: ['hp', (l) => 12 + 7 * l], armor: ['armor', (l) => 8 + 4 * l] };

let itemSeq = 1;
/** Rolls an item. rng: () => [0,1). opts: {slot, minRar, luck (0..1 shifts toward rare)} */
export function rollItem(rng, ilvl, cls, opts = {}) {
  const slot = opts.slot || SLOTS[Math.floor(rng() * SLOTS.length)];
  const weights = RARITY.map((r, i) => (i === 0 ? r.w * (1 - (opts.luck || 0)) : r.w * (1 + 3 * (opts.luck || 0))));
  let roll = rng() * weights.reduce((a, b) => a + b, 0), rar = 0;
  for (let i = 0; i < weights.length; i++) { roll -= weights[i]; if (roll <= 0) { rar = i; break; } }
  rar = Math.max(rar, opts.minRar || 0);
  const R = RARITY[rar];
  const item = { id: Date.now().toString(36) + '-' + (itemSeq++), slot, rar, ilvl, aff: {} };
  const jitter = () => 0.85 + rng() * 0.3;
  if (PRIMARY[slot]) { const [k, f] = PRIMARY[slot]; item.aff[k] = Math.round(f(ilvl) * R.mult * jitter()); }
  let n = R.aff[0] + Math.floor(rng() * (R.aff[1] - R.aff[0] + 1));
  if (slot === 'charm') n += 1;
  const pool = AFFIX_KEYS.filter((k) => !(k in item.aff));
  let first = null;
  for (let i = 0; i < n && pool.length; i++) {
    const k = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    item.aff[k] = Math.max(1, Math.round(AFFIX[k].v(ilvl) * R.mult * jitter()));
    if (!first) first = k;
  }
  const nBase = slot === 'weapon' ? CLASSES[cls].weapons.length : BASES[slot].length;
  item.base = Math.floor(rng() * nBase);
  item.cls = cls;
  if (rar === 3) item.leg = Math.floor(rng() * LEGENDS[slot].length);
  else item.adj = first;
  return item;
}
export function itemName(item, lang) {
  if (item.leg != null) return LEGENDS[item.slot][item.leg][lang];
  const b = item.slot === 'weapon' ? CLASSES[item.cls].weapons[item.base] : BASES[item.slot][item.base];
  const adj = item.adj ? AFFIX[item.adj].adj : { de: 'Schlicht', en: 'Plain' };
  if (lang === 'en') return adj.en + ' ' + b.en;
  return adj.de + { m: 'er', f: 'e', n: 'es' }[b.g] + ' ' + b.de;
}
export function itemPower(item) {
  let p = 0;
  for (const k in item.aff) p += item.aff[k] * AFFIX[k].w;
  return Math.round(p);
}
export const itemPrice = (item) => Math.round((3 + item.ilvl * 1.5) * [1, 2, 4, 8][item.rar]);
export const potionPrice = (maxFloor) => 12 + 4 * Math.max(1, maxFloor);
export const bagPrice = (level) => 50 + 40 * level;
