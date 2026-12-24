// Funkeltief – game loop, combat, AI, input and rendering.
import {
  ACTS, TOWN_PAL, CLASSES, ENEMIES, BOSSES, MINIONS, RARITY, INK, CAMPAIGN_FLOORS, MAX_RANK, tierOf, pageOfFloor, isWild, WILDS, WAYS, TOWN2_PAL, zoneName, FLOORS_PER_ACT,
  actOfFloor, isBossFloor, hpScale, dmgScale, xpScale, xpNeed, rankMult,
  rollItem, itemName, itemPrice, potionPrice, bagPrice,
} from './data.js';
import { generate, townMap } from './dungeon.js';
import { FOLLOWERS, MAX_COMPANY, PEOPLE, QUESTS, questDef, rescueOf, TALK } from './quests.js';
import * as TALES from './tales.js';
import { mini, lockGame, fishGame, pigGame } from './mini.js';
import { UPS, PASSIVES, PICK_RANK, PASSIVE_MAX, effSkill } from './tree.js';
import * as S from './sprites.js';
import { sfx, audio, unlockAudio, setMusicKey } from './audio.js';
import * as STORY from './story.js';
import { tr, L, setLang, getLang } from './i18n.js';
import { ui, initUI } from './ui.js';
import { readPads, BTN } from './pads.js';
import { cloud, guest } from './cloud.js';

const KEY = 'funkeltief-save-v1';
const TAU = Math.PI * 2;
const HERO_KEYS = ['id', 'cls', 'level', 'xp', 'gold', 'potions', 'ranks', 'points', 'equip', 'inv', 'maxFloor', 'acts', 'pages', 'flags', 'kills', 'drought', 'sv', 'picks', 'pas', 'urns', 'town', 'comp', 'owned', 'saved', 'q', 'qd', 'bid', 'bounties', 'built', 'time', 'last', 'mates', 'mateCls'];
export const INV_MAX = 24, POTION_MAX = 5;

export const G = {
  mode: 'title', paused: false, t: 0, rt: 0, floor: 0, map: null, tiles: null, explored: null, edge: null, dist: null,
  enemies: [], shots: [], minions: [], pickups: [], props: [], zones: [], warns: [], fx: [], texts: [], sched: [], decals: [], flashes: [], corpses: [], torch: null, streak: 0, streakT: 0,
  boss: null, cam: { x: 0, y: 0 }, trauma: 0, freeze: 0, near: null, lights: 0, zoom: 1, touch: false,
  settings: { sound: true, music: true, shake: true }, flowT: 0, saveT: 0, mapT: 0,
};
export let P = null; // the hero the code is acting for right now; outside of as() always the first player

// ------------------------------------------------------------------ two players
// `lead` owns the saved game. `mate` is the second player: own hero, own bag, but everything about the world is read from and written to the lead.
let lead = null, mate = null;
const SHARED = ['gold', 'maxFloor', 'acts', 'pages', 'flags', 'kills', 'drought', 'urns', 'town', 'comp', 'owned', 'saved', 'q', 'qd', 'bid', 'bounties', 'built', 'time'];
const MATE_KEYS = ['cls', 'level', 'xp', 'potions', 'ranks', 'points', 'equip', 'inv', 'picks', 'pas'];
// A guest is a second player with a hero from their own account: own gold, and nothing about their own story changes while they help out here.
const GUEST_KEYS = [...MATE_KEYS, 'gold'];
function guestRecord() { const h = { ...mate.home }; for (const k of GUEST_KEYS) h[k] = mate[k]; h.time = (mate.home.time || 0) + (lead.time || 0) - mate.t0; h.last = Date.now(); return JSON.parse(JSON.stringify(h)); }
/** Gold that is found or earned: two purses are both filled, a shared one once. */
function earn(n) { P.gold += n; if (mate && mate.guest) other(P).gold += n; }
export const heroes = () => (mate ? [lead, mate] : lead ? [lead] : []);
/** Runs fn with P pointing at hero h. */
export function as(h, fn) { const was = P; P = h; try { return fn(); } finally { if (G.mode === 'play') P = was; } }
const other = (h) => (h === lead ? mate : lead);
/** The nearest hero still on their feet; the lead if nobody is. */
function nearHero(o) { if (!mate) return lead; if (lead.dead !== mate.dead) return lead.dead ? mate : lead; return dist(o, mate) < dist(o, lead) ? mate : lead; }
/** Who a creature is after. It does not change its mind at every step. */
function preyOf(e) { if (!mate) return lead; const h = nearHero(e); if (e.prey && !e.prey.dead && (e.prey === lead || e.prey === mate) && dist(e, e.prey) < dist(e, h) + 1.5) return e.prey; return (e.prey = h); }
// input: `mateDev` is 'kb' or the number of a controller; the first player has everything else
let mateDev = null, padList = [];
const NOKEYS = {};
const kbHero = () => (mate && mateDev === 'kb' ? mate : lead);
const padHero = (i) => (mate && mateDev === i ? mate : lead);
const autoAim = () => G.touch || P.aim === 'pad';

let cvs, ctx, dpr = 1, W = 0, H = 0, lastT = 0;
const keys = {};
const mouse = { x: 0, y: 0, l: false, r: false };
const joy = { on: false, id: -1, ox: 0, oy: 0, x: 0, y: 0 };
export const input = { atk: false };
const rnd = Math.random;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ------------------------------------------------------------------ save
export const SLOT_COUNT = 3;
let slot = 0;
function loadRaw() {
  let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { d = {}; }
  if (!Array.isArray(d.heroes)) d.heroes = [d.hero || null];
  while (d.heroes.length < SLOT_COUNT) d.heroes.push(null);
  delete d.hero;
  return d;
}
function store(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage may be unavailable */ } }
/** The saved heroes for the title screen, and which one was played last. */
export function slots() { const d = loadRaw(); let last = d.heroes[d.slot] ? d.slot : d.heroes.findIndex(Boolean); return { heroes: d.heroes, last }; }
export function deleteSlot(i) { const d = loadRaw(), h = d.heroes[i]; if (h && h.id) (d.gone || (d.gone = {}))[h.id] = Date.now(); d.heroes[i] = null; store(d); cloud.touch(); }
export function save() {
  const data = Object.assign(loadRaw(), { v: 2, lang: getLang(), settings: G.settings });
  if (lead) {
    if (mate && mate.guest) guest.put(guestRecord()); else if (mate) { const m = {}; for (const k of MATE_KEYS) m[k] = mate[k]; (lead.mates || (lead.mates = {}))[mate.cls] = m; lead.mateCls = mate.cls; }
    lead.last = Date.now(); const h = (data.heroes[slot] = {}); for (const k of HERO_KEYS) h[k] = lead[k]; data.slot = slot;
  }
  store(data); cloud.touch();
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
function newHero(cls) {
  return { id: newId(), cls, level: 1, xp: 0, gold: 0, potions: 3, ranks: [1, 0, 0, 0], points: 0, equip: { weapon: null, hat: null, armor: null, charm: null }, inv: [], maxFloor: 0, acts: 0, pages: [], flags: {}, kills: 0, sv: 4, town: 0, comp: [], owned: [], saved: [], q: {}, qd: [], bid: null, bounties: 0, built: [], time: 0, last: 0, picks: [0, 0, 0, 0], pas: [0, 0, 0], urns: 0, drought: 0 };
}
function runtime(h) {
  Object.assign(h, { x: 0, y: 0, r: 0.3, hp: 1, res: 0, face: 1, dirx: 1, diry: 0, cds: [0, 0, 0, 0], basicCd: 0, atk: 0, buffs: [], dash: null, potCd: 0, moving: false, hurtT: 0, dead: false, moveTo: null, s: {} });
  return h;
}
export function recalc() {
  const c = CLASSES[P.cls];
  const s = { dmg: 0, hp: 0, armor: 0, crit: 5, haste: 0, move: 0, cdr: 0, gold: 0, leech: 0 };
  for (const k in P.equip) { const it = P.equip[k]; if (it) for (const a in it.aff) s[a] += it.aff[a]; }
  // passives from the skill tree
  const pvv = {}, ps = PASSIVES[P.cls];
  (P.pas || []).forEach((r, j) => { if (!r) return; for (const k in ps[j].eff) { const v = ps[j].eff[k]; if (k === 'el') pvv.el = { id: v[0], ch: v[1] * r }; else pvv[k] = (pvv[k] || 0) + v * r; } });
  for (const id of P.built || []) { const b = TALES.BUILDS.find((x) => x.id === id); if (b) for (const k in b.eff) pvv[k] = (pvv[k] || 0) + b.eff[k]; } // what the village has built
  P.pv = pvv;
  for (const k of ['armor', 'crit', 'haste', 'move', 'cdr', 'gold']) s[k] += pvv[k] || 0;
  s.cdr = Math.min(50, s.cdr);
  P.s = s;
  P.maxHp = Math.round((c.hp + 14 * (P.level - 1) + s.hp) * (1 + (pvv.hp || 0)));
  P.maxRes = c.res + (pvv.res || 0);
  P.dmg = c.dmg * (1 + 0.08 * (P.level - 1)) * (1 + s.dmg / 100) * (1 + (pvv.dmg || 0));
  if (P.guest) matchLead(c, s);
  P.hp = Math.min(P.hp, P.maxHp);
  if (P === lead && mate && mate.guest) as(mate, () => { const k = P.hp / P.maxHp; recalc(); if (!P.dead) P.hp = Math.max(1, Math.round(P.maxHp * k)); });
}
/** A guest fights about as strongly as the first player, whatever level they come with, so both have something to do. */
function matchLead(c, s) {
  const l = CLASSES[lead.cls], d = P.dmg, h = P.maxHp, wd = c.dmg * (lead.dmg / l.dmg), wh = c.hp + Math.max(0, lead.maxHp - l.hp);
  P.dmg = clamp(d, wd * 0.85, wd * 1.2); P.maxHp = Math.round(clamp(h, wh * 0.85, wh * 1.2)); s.armor = Math.round(clamp(s.armor, lead.s.armor * 0.8, lead.s.armor * 1.5 + 25));
  P.adj = P.dmg > d * 1.02 ? 1 : P.dmg < d * 0.98 ? -1 : 0;
}

// ------------------------------------------------------------------ start / travel
export function newGame(cls, i = 0) {
  slot = i; if (loadRaw().heroes[i]) deleteSlot(i);
  mate = null; lead = P = runtime(newHero(cls));
  recalc(); P.hp = P.maxHp; P.res = P.maxRes;
  G.mode = 'play';
  enterTown(true);
  save();
  ui.story(TALES.INTRO, () => { ui.fade(); ui.banner(tr('town'), tr('town_sub')); });
}
/** Brings heroes from older versions up to date. */
function migrate(h) {
  if (!h.sv) { // saves from the 15-floor campaign: move floors and pages to where they are now
    const f = h.maxFloor || 0, a = Math.floor((f - 1) / 3);
    h.maxFloor = f < 1 ? 0 : f > 15 ? f + 10 : a * 5 + ((f - 1) % 3 === 2 ? 5 : ((f - 1) % 3) + 1);
    h.pages = (h.pages || []).map((i) => (i >= 12 ? 20 + (i - 12) * 2 : Math.floor(i / 3) * 5 + (i % 3 === 2 ? 4 : i % 3)));
    h.sv = 2;
  }
  if (h.sv === 2) { // saves from the 25-floor campaign: the pages keep their numbers, the floors move
    const f = h.maxFloor || 0;
    h.maxFloor = f < 1 ? 0 : f > 25 ? f + 10 : Math.floor((f - 1) / 5) * 7 + [1, 2, 4, 6, 7][(f - 1) % 5];
    h.sv = 3;
  }
  if (h.sv === 3) { // saves from the 35-floor campaign: two floors of open country now come before every depth
    const f = h.maxFloor || 0;
    h.maxFloor = f < 1 ? 0 : f > 35 ? f + 10 : Math.floor((f - 1) / 7) * 9 + ((f - 1) % 7) + 3;
    h.sv = 4;
  }
  return h;
}
export function continueGame(i = 0) {
  slot = i;
  mate = null; lead = P = runtime(Object.assign(newHero('knight'), migrate(loadRaw().heroes[i])));
  recalc(); P.hp = P.maxHp; P.res = P.maxRes;
  G.mode = 'play';
  enterTown();
}
export function toTitle() { save(); cloud.push().catch(() => {}); guest.end(); G.mode = 'title'; P = lead = mate = null; mateDev = null; document.body.classList.remove('duo'); ui.showTitle(); }

/** The second player steps in: with the hero of that class they played before, or a new one at the same level. */
export function join(cls, device, own) {
  if (mate || !lead) return;
  const old = own || (lead.mates || {})[cls];
  mate = runtime(Object.assign(newHero(cls), old || {})); mateDev = device;
  if (own) { mate.guest = true; mate.home = JSON.parse(JSON.stringify(own)); mate.t0 = lead.time || 0; }
  for (const k of SHARED) if (!own || k !== 'gold') Object.defineProperty(mate, k, { configurable: true, enumerable: true, get: () => lead[k], set: (v) => { lead[k] = v; } });
  mate.aim = device === 'kb' ? 'kb' : 'pad'; if (device === 'kb') lead.aim = 'pad';
  as(mate, () => {
    if (!own) while (P.level < lead.level) { P.level++; P.points++; }
    CLASSES[cls].skills.forEach((s, i) => { if (!P.ranks[i] && P.level >= s.unlock) P.ranks[i] = 1; });
    if (!old && lead.maxFloor > 1) for (const slot of ['weapon', 'hat', 'armor', 'charm']) P.equip[slot] = rollItem(rnd, Math.round(tierOf(lead.maxFloor)), cls, { slot, minRar: 1 });
    recalc(); P.hp = P.maxHp; P.res = P.maxRes; beside(P, lead);
    flash(P.x, P.y, 260, '#5ab0ff', 0.7); burst(P.x, P.y, '#9be8ff', 18);
  });
  document.body.classList.add('duo'); ui.dirty = true; sfx('level'); ui.banner(L(CLASSES[cls].name), tr('p2_joined')); save();
}
/** The second player brings a hero of their own: one from their account, or a new one of class cls. */
export function joinGuest(h, cls, device) {
  if (mate || !lead || !guest.in || (h && (!CLASSES[h.cls] || h.id === lead.id))) return sfx('no');
  const own = h ? migrate(JSON.parse(JSON.stringify(h))) : newHero(cls);
  guest.take(own); join(own.cls, device, own); guest.push();
}
export function leave() {
  if (!mate) return;
  save(); const home = mate.guest; if (home) guest.end().then((why) => ui.toast('☁️ ' + tr(why ? 'gu_' + why : 'gu_home')));
  G.minions = G.minions.filter((m) => m.own !== mate); burst(mate.x, mate.y, '#9be8ff', 14);
  for (const o of [...G.shots, ...G.zones, ...G.sched]) if (o.own === mate) o.own = lead;
  mate = null; mateDev = null; document.body.classList.remove('duo');
  if (lead.dead) standUp(lead, 0.4);
  ui.dirty = true; if (!home) ui.toast(tr('p2_left'));
}
/** Both players trade their input devices. */
export function swapControls() {
  if (!mate) return;
  if (mateDev === 'kb') { const p = padList.find((q) => q.i === lastPad) || padList[0]; if (!p) return sfx('no'); mateDev = p.i; } else mateDev = 'kb';
  mate.aim = mateDev === 'kb' ? 'kb' : 'pad'; lead.aim = mateDev === 'kb' ? 'pad' : 'kb';
}
function beside(h, o) { h.x = o.x; h.y = o.y; for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.6, x = o.x + Math.cos(a) * 0.9, y = o.y + Math.sin(a) * 0.9; if (canStand(x, y, 0.3)) { h.x = x; h.y = y; break; } } h.dash = null; h.moveTo = null; }
function standUp(h, part) { h.dead = false; h.downT = 0; h.rev = 0; h.hp = Math.max(1, Math.round(h.maxHp * part)); h.res = h.maxRes; h.burnT = h.poisT = h.chillT = 0; h.hurtT = 0; as(h, () => addBuff('up', 1.6, { invuln: 1 })); }
/** A fallen hero gets up when the other one stays close for a moment, or alone after a while. */
function updateDown(dt) {
  const o = other(P); if (!o || o.dead) return;
  P.downT -= dt;
  if (dist(P, o) < 1.5) P.rev = (P.rev || 0) + dt / 2.2; else P.rev = Math.max(0, (P.rev || 0) - dt * 0.5);
  if (P.rev < 1 && P.downT > 0) return;
  const helped = P.rev >= 1; if (!helped && dist(P, o) > 5) beside(P, o);
  standUp(P, helped ? 0.5 : 0.3); ring(P.x, P.y, 1.8, '#7ee58a', 0.5); flash(P.x, P.y, 220, '#7ee58a', 0.5); sfx('skill'); ui.toast('💚 ' + tr('p2_up'));
}
const spread = (x, y) => Math.max(Math.abs((x[0] - y[0]) * G.zoomBase * 0.62) / (W * 0.72), Math.abs((x[1] - y[1]) * G.zoomBase * 0.62) / (H * 0.56));
/** Both heroes share one screen: nobody walks out of it, and whoever stands still is fetched. */
function leash(h, ox, oy, dt) {
  const o = other(h); if (!o || o.dead || h.dead) return;
  h.still = Math.hypot(h.x - ox, h.y - oy) > 1.2 * dt ? 0 : (h.still || 0) + dt; // really covering ground, not just pushing against a wall
  const at = S.iso(o.x, o.y), now = spread(S.iso(h.x, h.y), at);
  if (now <= 1 || now <= spread(S.iso(ox, oy), at)) { h.pull = 0; return; }
  if (!h.dash) { h.x = ox; h.y = oy; }
  h.pull = (h.pull || 0) + dt;
  if (now > 1.6 || (h.pull > 0.9 && o.still > 0.5 && !o.pull) || h.pull > 3) { h.pull = 0; burst(o.x, o.y, '#9be8ff', 8, false); beside(o, h); burst(o.x, o.y, '#9be8ff', 8, false); }
}
/** Give an item to the other player. */
export function give(item) {
  const o = other(P), i = P.inv.indexOf(item); if (!o || i < 0) return;
  if (o.inv.length >= INV_MAX) { sfx('no'); return ui.toast('🎒 ' + tr('bagfull')); }
  P.inv.splice(i, 1); o.inv.push(item); sfx('item'); save();
}

function loadMap(map, pal) {
  ui.fade();
  G.map = map; G.tiles = S.makeTiles(pal, map.wild ? map.nature : null); G.pal = pal;
  G.explored = new Uint8Array(map.w * map.h);
  G.edge = new Uint8Array(map.w * map.h);
  fields.clear();
  for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) {
    if (map.tiles[y * map.w + x]) continue;
    let e = 0;
    const er = map.wild ? 3 : 1; for (let dy = -er; dy <= er && !e; dy++) for (let dx = -er; dx <= er; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < map.w && yy < map.h && map.tiles[yy * map.w + xx]) { e = 1; break; } }
    const fl = (xx, yy) => xx >= 0 && yy >= 0 && map.tiles[yy * map.w + xx] > 0;
    G.edge[y * map.w + x] = e ? (fl(x - 1, y) || fl(x, y - 1) || fl(x - 1, y - 1) ? 2 : 1) : 0;
  }
  // wall torches: on tall walls that face a floor tile to the south (left face) or east (right face)
  G.torch = new Int8Array(map.w * map.h);
  if (!map.town && !map.wild) for (let y = 0; y < map.h - 1; y++) for (let x = 0; x < map.w - 1; x++) {
    const i = y * map.w + x;
    if (G.edge[i] !== 1) continue;
    const h = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    if (h % 5) continue;
    if (map.tiles[i + map.w] === 1) G.torch[i] = -1; else if (map.tiles[i + 1] === 1) G.torch[i] = 1;
  }
  const along = G.minions.filter((m) => !m.ally && m.hp > 0 && m.life > 0 && heroes().includes(m.own));
  G.enemies = []; G.shots = []; G.minions = along; G.pickups = []; G.zones = []; G.warns = []; G.fx = []; G.texts = []; G.sched = []; G.decals = []; G.flashes = []; G.corpses = []; G.streak = 0;
  G.props = map.props.map((p) => ({ ...p }));
  G.boss = null; G.near = null;
  for (const h of heroes()) {
    if (h.dead) standUp(h, 0.5);
    h.x = map.start.x; h.y = map.start.y; h.dash = null; h.moveTo = null; h.near = null; h.cocoa = 0; h.buffs = h.buffs.filter((b) => !b.form);
  }
  if (mate) beside(mate, lead);
  // whatever a hero has summoned follows through every gate and staircase, in a ring around its master
  along.forEach((m, i) => { const a = i * 2.4 + 0.8, d = 0.9 + (i % 3) * 0.35; m.x = m.own.x + Math.cos(a) * d; m.y = m.own.y + Math.sin(a) * d; if (!canStand(m.x, m.y, m.r)) { m.x = m.own.x; m.y = m.own.y; } m.px = m.x; m.py = m.y; m.back = m.jam = 0; m.cd = 0.4; });
  const [cx, cy] = S.iso(P.x, P.y); G.cam.x = cx; G.cam.y = cy;
  mouse.l = mouse.r = false; input.atk = false;
  reveal();
}
export function enterTown(first) {
  if (P !== lead) return as(lead, () => enterTown(first));
  const back = G.floor && G.floor <= CAMPAIGN_FLOORS ? WAYS[actOfFloor(G.floor)] : null;
  G.floor = 0; G.lights = P.acts;
  if (P.acts < 2) P.town = 0;
  const tm = townMap(P.town || 0, P.acts); tm.town = true;
  // whoever comes home walks in through the gate they left by
  if (back && back.town === (P.town || 0)) tm.start = back.ax === 'x' ? { x: back.x, y: 3.2 } : { x: back.x < 12 ? 3 : tm.w - 3, y: back.y };
  loadMap(tm, P.town ? TOWN2_PAL : TOWN_PAL);
  G.explored.fill(1); countRescued();
  G.props = G.props.filter((p) => (p.act == null || P.acts > p.act) && (p.saved == null || P.saved.includes(p.saved)));
  for (const p of G.props) if (p.kind === 'cart') p.goal = P.acts < 5 && WAYS[P.acts].town !== (P.town || 0);
  spawnHens(); if (!P.town) placeBuilds();
  for (const h of heroes()) { h.hp = h.maxHp; h.res = h.maxRes; } spawnCompany();
  setMusicKey(0);
  // a flame has come home: show what it changes, once
  if (P.acts >= 1 && P.acts <= 4 && !P.town && !P.flags['cut' + P.acts] && !P.flags['oma' + P.acts]) { P.flags['cut' + P.acts] = 1; const n = P.acts; ui.story(TALES.HOMECOMING[n - 1], () => ui.banner(tr('town'), tr('home_sub' + n))); }
  if (P.town && !P.flags.grey) { P.flags.grey = 1; G.sched.push({ own: P, t: 1.2, fn: () => ui.dialog(TALK.grey) }); }
  else if (!P.town && P.acts >= 2 && !P.flags.carter) { P.flags.carter = 1; G.sched.push({ own: P, t: 1.2, fn: () => ui.dialog(TALK.carter) }); }
  if (!first) { ui.banner(tr(P.town ? 'town1' : 'town'), tr(P.town ? 'town1_sub' : 'town_sub')); save(); }
}
export function enterFloor(f) {
  if (P !== lead) return as(lead, () => enterFloor(f));
  G.floor = f;
  P.maxFloor = Math.max(P.maxFloor, f);
  const a = actOfFloor(f), act = ACTS[a];
  const map = generate(f, (Math.random() * 2 ** 31) | 0);
  loadMap(map, map.wild ? WILDS[a].pal : act.pal);
  for (const s of map.spawns) G.enemies.push(mkEnemy(s.type, s.x, s.y, s.elite, s.champ));
  G.props = G.props.filter((p) => p.kind !== 'page' || (pageOfFloor(f) >= 0 && !P.pages.includes(pageOfFloor(f))));
  const story = f <= CAMPAIGN_FLOORS;
  G.props = G.props.filter((p) => { if (p.kind === 'cage') { p.v = a * 2 + p.slot; p.who = 'v' + p.v; return story && !P.saved.includes(p.v); } return p.kind !== 'relic' || (story && P.q['relic' + a] === 0); });
  spawnCompany();
  for (const p of G.props) if (p.kind === 'chest' && f > 1 && rnd() < 0.28) p.cursed = 1;
  if (map.exit) G.props.push({ kind: 'stairs', x: map.exit.x, y: map.exit.y });
  if (map.boss) { G.boss = mkBoss(map.boss.type, map.boss.x, map.boss.y); G.enemies.push(G.boss); }
  setMusicKey([0, 3, 5, -2, -4][a]);
  sfx('stairs');
  const depth = f > CAMPAIGN_FLOORS;
  ui.banner(depth ? tr('depths') : L(zoneName(f)), tr('floor', { n: f }) + (map.boss ? ' · ' + L(BOSSES[act.boss].short) : ''));
  save();
}
export const storyBoss = () => G.floor <= CAMPAIGN_FLOORS && isBossFloor(G.floor) && P.acts === actOfFloor(G.floor);

// ------------------------------------------------------------------ map helpers
function walk(x, y) { const m = G.map, tx = Math.floor(x), ty = Math.floor(y); return tx >= 0 && ty >= 0 && tx < m.w && ty < m.h && m.tiles[ty * m.w + tx] === 1; }
function canStand(x, y, r) { return walk(x - r, y - r) && walk(x + r, y - r) && walk(x - r, y + r) && walk(x + r, y + r); }
function moveEnt(e, dx, dy, r) {
  let moved = false;
  if (dx && canStand(e.x + dx, e.y, r)) { e.x += dx; moved = true; }
  if (dy && canStand(e.x, e.y + dy, r)) { e.y += dy; moved = true; }
  return moved;
}
function los(x0, y0, x1, y1) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 0.1); // fine steps: a shot must not count as possible when it would clip a corner
  for (let i = 1; i < n; i++) if (!walk(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n)) return false;
  return true;
}
// Path fields: how many steps every walkable tile is away from one tile. The map never changes, so a field stays valid;
// the last few are kept because many creatures head for the same place.
const fields = new Map(), FIELDS = 96;
function fieldTo(x, y) {
  const m = G.map, s = Math.floor(y) * m.w + Math.floor(x);
  let D = fields.get(s); if (D) { fields.delete(s); fields.set(s, D); return D; }
  if (fields.size >= FIELDS) { const k = fields.keys().next().value; D = fields.get(k); fields.delete(k); } else D = new Int16Array(m.w * m.h);
  D.fill(-1); fields.set(s, D); if (m.tiles[s] !== 1) return D;
  if (queue.length < D.length) queue = new Int32Array(D.length);
  let h = 0, t = 0; queue[t++] = s; D[s] = 0;
  while (h < t) {
    const c = queue[h++], d = D[c] + 1, cx = c % m.w;
    if (cx > 0 && m.tiles[c - 1] === 1 && D[c - 1] < 0) { D[c - 1] = d; queue[t++] = c - 1; }
    if (cx < m.w - 1 && m.tiles[c + 1] === 1 && D[c + 1] < 0) { D[c + 1] = d; queue[t++] = c + 1; }
    if (c >= m.w && m.tiles[c - m.w] === 1 && D[c - m.w] < 0) { D[c - m.w] = d; queue[t++] = c - m.w; }
    if (c < m.w * (m.h - 1) && m.tiles[c + m.w] === 1 && D[c + m.w] < 0) { D[c + m.w] = d; queue[t++] = c + m.w; }
  }
  return D;
}
let queue = new Int32Array(64 * 64);
/** Steps from a creature to a place, -1 if there is no way. */
const stepsTo = (e, x, y) => fieldTo(x, y)[Math.floor(e.y) * G.map.w + Math.floor(e.x)];
/** The one body size used for everything that moves a creature. Mixing sizes leaves it wedged in a wall. */
const bodyR = (e) => Math.min(e.r, 0.42) * 0.8;
/** Is there room for the whole body all the way along this line? */
function clearWay(x0, y0, x1, y1, r) {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.15);
  for (let i = 1; i <= n; i++) if (!canStand(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, r)) return false;
  return true;
}
/** Whatever put it there: a creature that overlaps a wall is moved to the nearest spot where it fits. */
function freeBody(e) {
  const r = bodyR(e); if (canStand(e.x, e.y, r)) return;
  const cx = Math.floor(e.x), cy = Math.floor(e.y), q = r + 0.002; let bx = P.x, by = P.y;
  for (let R = 1, bd = 1e9; R < 9 && bd === 1e9; R++) for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) {
    if (!walk(x + 0.5, y + 0.5)) continue;
    const nx = clamp(e.x, x + q, x + 1 - q), ny = clamp(e.y, y + q, y + 1 - q), d = Math.hypot(nx - e.x, ny - e.y); if (d < bd) { bd = d; bx = nx; by = ny; }
  }
  e.x = bx; e.y = by;
}
/** One step towards a point. Blocked on one side, it slides along the wall with the full step instead of creeping. */
function stepTo(e, tx, ty, len, r) {
  const dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy); if (d < 1e-4) return;
  const l = Math.min(len, d), sx = (dx / d) * l, sy = (dy / d) * l, x = canStand(e.x + sx, e.y, r); if (x) e.x += sx;
  const y = canStand(e.x, e.y + sy, r); if (y) e.y += sy;
  if (!x && Math.abs(dy) > 0.02) { const k = Math.sign(dy) * Math.min(Math.abs(ty - e.y), len - Math.abs(y ? sy : 0)); if (canStand(e.x, e.y + k, r)) e.y += k; }
  else if (!y && Math.abs(dx) > 0.02) { const k = Math.sign(dx) * Math.min(Math.abs(tx - e.x), len - Math.abs(x ? sx : 0)); if (canStand(e.x + k, e.y, r)) e.x += k; }
}
/** Walks to a place around every corner: straight if there is room, otherwise along the path field, cutting corners only where the body fits. */
function nav(e, tx, ty, sp, dt) {
  const r = bodyR(e), m = G.map; let gx = tx, gy = ty;
  if (e.strict > 0) e.strict -= dt;
  if (e.slim > 0) e.slim -= dt; // jammed in a doorway, away from the fight: squeezes past the others for a moment
  if (e.strict > 0 || !clearWay(e.x, e.y, tx, ty, r)) {
    const F = fieldTo(tx, ty); let c = Math.floor(e.y) * m.w + Math.floor(e.x);
    for (let i = 0; i < 9 && F[c] > 0; i++) {
      const want = F[c] - 1; c = F[c - 1] === want ? c - 1 : F[c + 1] === want ? c + 1 : F[c - m.w] === want ? c - m.w : c + m.w;
      const x = (c % m.w) + 0.5, y = Math.floor(c / m.w) + 0.5;
      if (i && (e.strict > 0 || !clearWay(e.x, e.y, x, y, r))) break;
      gx = x; gy = y;
    }
  }
  faceTo(e, gx - e.x, gy - e.y); stepTo(e, gx, gy, sp * dt, r);
  // no headway for a while: go tile by tile through the middle until it is out of there
  if (!(G.t - e.nvT < 0.3)) { e.nvS = G.t; e.nvX = e.x; e.nvY = e.y; e.jam = 0; }
  e.nvT = G.t;
  if (G.t - e.nvS > 0.7) { if (Math.hypot(e.x - e.nvX, e.y - e.nvY) < sp * 0.12) { e.strict = 1.2; e.jam++; if (Math.hypot(tx - e.x, ty - e.y) > 3) e.slim = 1.6; } else e.jam = 0; e.nvS = G.t; e.nvX = e.x; e.nvY = e.y; }
}
function reveal() { for (const h of heroes()) revealAt(h); }
function revealAt(h) {
  const m = G.map, R = m.wild ? 13 : 7, px = Math.floor(h.x), py = Math.floor(h.y);
  for (let y = Math.max(0, py - R); y <= Math.min(m.h - 1, py + R); y++) for (let x = Math.max(0, px - R); x <= Math.min(m.w - 1, px + R); x++) {
    if ((x - px) ** 2 + (y - py) ** 2 <= R * R + 2) G.explored[y * m.w + x] = 1;
  }
}
const seen = (x, y) => G.explored[Math.floor(y) * G.map.w + Math.floor(x)] === 1;

// ------------------------------------------------------------------ fx
function text(x, y, str, color, big) { G.texts.push({ x, y, str: String(str), color, big, t: 0, ox: (rnd() - 0.5) * 20 }); }
function ring(x, y, r, color, dur = 0.35) { G.fx.push({ k: 'ring', x, y, r, color, t: 0, dur }); }
function burst(x, y, color, n = 8, starry = true) {
  for (let i = 0; i < n; i++) { const a = rnd() * TAU, sp = 1 + rnd() * 3; G.fx.push({ k: 'p', x, y, z: 10 + rnd() * 14, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: 40 + rnd() * 60, t: 0, dur: 0.5 + rnd() * 0.3, color, star: starry && i % 2 === 0, size: 2.5 + rnd() * 3 }); }
}
function shake(a) { G.trauma = Math.min(1, G.trauma + a); }
/** A short burst of light at a world position. */
function flash(x, y, r, color, dur = 0.25) { G.flashes.push({ x, y, r, color, t: 0, dur }); }
// what flies out of a creature when it is hit: blood, or whatever it is made of
const GORE = { puff: '#4a4450', blob: null, crystal: null, book: '#c8bc9a', ghost: '#9be8ff', cloud: '#8f96b8', pillow: '#8a8fa0', shroom: '#9ad04a', pot: '#6a5038', skelly: '#e9e2cf' };
function gore(e, n, big) {
  const g = GORE[e.def.shape], col = g === null ? e.def.color : g || '#8a1420', bleeds = g === undefined;
  for (let i = 0; i < n; i++) { const a = rnd() * TAU, sp = 1 + rnd() * 3.5; G.fx.push({ k: 'p', x: e.x, y: e.y, z: 10 + rnd() * 12, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: 30 + rnd() * 70, t: 0, dur: 0.45 + rnd() * 0.3, color: bleeds && i % 3 === 0 ? '#c0202e' : col, size: 2 + rnd() * 2.5 }); }
  if (bleeds && (big || rnd() < 0.35)) decal(e.x + (rnd() - 0.5) * 0.8, e.y + (rnd() - 0.5) * 0.8, big ? 0.34 + rnd() * 0.2 : 0.12 + rnd() * 0.12, '#5a0c14');
  else if (big && g !== 'pot') decal(e.x, e.y, 0.3, col);
}
function decal(x, y, r, color) { if (!walk(x, y)) return; G.decals.push({ x, y, r, color, a: 0.55 + rnd() * 0.2, s: rnd() }); if (G.decals.length > 110) G.decals.shift(); }

// ------------------------------------------------------------------ buffs / stats
function B(k) { let v = 0; for (const b of P.buffs) if (b[k]) v += b[k]; return v; }
export function curForm() { for (const b of P.buffs) if (b.form) return b.form; return null; }
function addBuff(id, dur, data) { P.buffs = P.buffs.filter((b) => b.id !== id); P.buffs.push({ id, t: dur, dur, ...data }); }
function heal(n) { if (P.dead) return; P.hp = Math.min(P.maxHp, P.hp + n); }
/** The level-up moment: time stops for a beat, a pillar of fire rises through the hero and a shockwave throws everything back. */
function levelUpFx() {
  sfx('level'); P.lvlT = 1.8; G.freeze = Math.max(G.freeze, 0.14); shake(0.45);
  flash(P.x, P.y, 400, '#ffd070', 1.1);
  ring(P.x, P.y, 1.6, '#ffffff', 0.35); ring(P.x, P.y, 3.4, '#ffc040', 0.6); ring(P.x, P.y, 5.2, '#ff7a2a', 0.9);
  for (let i = 0; i < 34; i++) { const a = rnd() * TAU, r = rnd() * 0.9; G.fx.push({ k: 'p', x: P.x + Math.cos(a) * r, y: P.y + Math.sin(a) * r, z: rnd() * 20, vx: 0, vy: 0, vz: 60 + rnd() * 110, t: 0, dur: 0.8 + rnd() * 0.8, color: i % 3 ? '#ffd060' : '#fff4c0', star: i % 4 === 0, size: 2 + rnd() * 3, float: 1, glow: 1 }); }
  burst(P.x, P.y, '#ffb030', 20);
  for (const e of G.enemies) { if (e.dead || e.def.prop) continue; const d = dist(e, P); if (d < 4.2) { const k = ((4.4 - d) * 3) / Math.max(0.3, d); if (!e.boss) { e.kx = (e.x - P.x) * k; e.ky = (e.y - P.y) * k; e.stunT = Math.max(e.stunT, 1.2); } e.flash = 0.2; } }
  if (G.touch && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate([30, 40, 80]);
  ui.banner(tr('lvlup', { n: P.level }), tr('lvlup_sub'));
}
function gainXp(n) { for (const h of heroes()) as(h, () => gainXp1(n)); }
function gainXp1(n) {
  P.xp += Math.round(n);
  while (P.xp >= xpNeed(P.level)) {
    P.xp -= xpNeed(P.level); P.level++; P.points++;
    CLASSES[P.cls].skills.forEach((s, i) => { if (!P.ranks[i] && P.level >= s.unlock) { P.ranks[i] = 1; ui.toast('✨ ' + tr('newskill', { s: L(s.name) })); } });
    recalc(); if (P.dead) { ui.dirty = true; continue; } P.hp = P.maxHp; P.res = P.maxRes;
    levelUpFx();
    ui.dirty = true;
  }
}

// ------------------------------------------------------------------ elements
export const EL = { burn: '#ff7a2a', poison: '#8fe04a', chill: '#9be0ff', curse: '#b78cff', shock: '#ffe86a', bleed: '#e0354a' };
const W_EL = { dmg: 'burn', hp: 'poison', crit: 'shock', haste: 'chill', move: 'chill', cdr: 'curse', leech: 'bleed' };
/** The element a weapon strikes with; plain weapons have none. */
export const weaponEl = (w) => (!w || !w.rar ? null : w.leg != null ? ['burn', 'chill'][w.leg % 2] : W_EL[w.adj] || null);
export const ELITE_MODS = {
  fire: { el: 'burn', col: '#ff7a2a', icon: '🔥' }, frost: { el: 'chill', col: '#9be0ff', icon: '❄️' }, venom: { el: 'poison', col: '#8fe04a', icon: '🧪' },
  storm: { el: 'shock', col: '#ffe86a', icon: '⚡' }, swift: { col: '#ffffff', icon: '💨' }, vamp: { col: '#e0354a', icon: '🩸' },
};
/** A passive value of the hero (filled in by recalc from the skill tree). */
const pv = (k) => (P && P.pv && P.pv[k]) || 0;
function freeze(e, dur) { e.frzT = e.boss ? dur * 0.25 : dur; e.stunT = Math.max(e.stunT, e.frzT); e.chillN = 0; burst(e.x, e.y, '#d8f4ff', 6, false); sfx('freeze'); }
function applyEl(e, el, pow) {
  if (!el || e.dead || e.def.prop) return;
  const sd = 1 + pv('statusDmg');
  switch (el) {
    case 'burn': e.burnT = 3.2; e.burnD = Math.max(e.burnD || 0, pow * 0.3 * sd); break;
    case 'bleed': case 'poison': e.poisT = 5; e.poisN = Math.min(5, (e.poisN || 0) + 1); e.poisD = pow * 0.14 * sd; e.poisC = EL[el]; break;
    case 'chill': e.slowT = Math.max(e.slowT, 2.5); e.chillN = (e.chillN || 0) + 1; e.chillT = 3; if (e.chillN >= 3 && !(e.frzT > 0)) freeze(e, 1.8); break;
    case 'curse': e.curseT = 6; break;
    case 'shock': {
      e.stunT = Math.max(e.stunT, e.boss ? 0.1 : 0.35); flash(e.x, e.y, 110, EL.shock, 0.15);
      let n = 0;
      for (const o of G.enemies) {
        if (o === e || o.dead || o.def.prop || n >= 2 || Math.hypot(o.x - e.x, o.y - e.y) > 3.6) continue;
        n++; G.fx.push({ k: 'bolt', x: e.x, y: e.y, x2: o.x, y2: o.y, color: EL.shock, t: 0, dur: 0.16, seed: rnd() * 99 });
        hitEnemy(o, pow * 0.45 * sd, { dot: true, col: EL.shock, fx: e.x, fy: e.y });
      }
      break; }
  }
}

// ------------------------------------------------------------------ enemies
/** The more people come along, the more the Dark puts up against them. */
const crowd = (k = 0.12) => 1 + k * (P && P.comp ? P.comp.length : 0) + (mate ? k * 5 : 0);
function mkEnemy(type, x, y, elite, champ) {
  const e = mkEnemy0(type, x, y, elite, champ);
  if (elite && !e.def.prop) { const ks = Object.keys(ELITE_MODS); e.mod = ks[Math.floor(rnd() * ks.length)]; if (e.mod === 'swift') e.speed *= 1.35; }
  return e;
}
function mkEnemy0(type, x, y, elite, champ) {
  const d = ENEMIES[type], f = Math.max(1, G.floor);
  const hp = Math.round(d.hp * (d.prop ? 1 : hpScale(f) * crowd()) * (champ ? 10 : elite ? 3.5 : 1));
  return { type, def: d, champ: !!champ, x, y, hx0: x, hy0: y, r: d.r * (champ ? 1.7 : elite ? 1.35 : 1), hp, maxHp: hp, dmg: d.dmg * 2.5 * dmgScale(f) * (champ ? 1.6 : elite ? 1.4 : 1), speed: d.speed * (elite ? 1.1 : 1), ai: d.ai, t: rnd() * 10, cd: 0.6 + rnd(), state: 'idle', st: 0, awake: false, slowT: 0, stunT: 0, flash: 0, kx: 0, ky: 0, face: 1, elite: !!elite };
}
// measured with nine bot campaigns: the first four guardians were too tame, the last one a wall
const BOSS_DMG = [1.3, 1.35, 1.35, 1.25, 0.86];
function mkBoss(type, x, y) {
  const d = BOSSES[type], f = G.floor, a = actOfFloor(f), main = f <= CAMPAIGN_FLOORS;
  const hp = Math.round(d.hp * 6.4 * (main && a === 4 ? 0.88 : 1) * hpScale(f) * crowd(0.06));
  return { type, def: d, boss: true, x, y, r: d.r, hp, maxHp: hp, dmg: d.dmg * 1.9 * dmgScale(f) * (main ? BOSS_DMG[a] : 1), speed: d.speed, ai: 'boss', t: 0, cd: 1, pt: 2, pi: 0, state: 'idle', st: 0, awake: false, slowT: 0, stunT: 0, flash: 0, kx: 0, ky: 0, face: 1 };
}
function faceTo(e, dx, dy) { const s = dx - dy; if (Math.abs(s) > 0.02) e.face = s > 0 ? 1 : -1; }
/** Straight ahead, for backing off. Everything that wants to arrive somewhere uses nav(). */
function steer(e, tx, ty, sp, dt) { faceTo(e, tx - e.x, ty - e.y); stepTo(e, tx, ty, sp * dt, bodyR(e)); }
/** Forgets the hero: back to where it came from, asleep. If that would happen in view, it stays where it is. */
function settle(e, always) {
  e.awake = false; e.state = 'idle'; e.st = 0; e.farT = 0; e.kx = e.ky = 0; e.slam = 0; e.burnT = e.poisT = e.curseT = e.chillT = e.stunT = e.stag = 0; e.poisN = e.chillN = 0;
  if (e.hx0 != null && (always || (dist(e, P) > 14 && Math.hypot(e.hx0 - P.x, e.hy0 - P.y) > 14))) { e.x = e.hx0; e.y = e.hy0; }
}
function hurt(tgt, dmg, src) {
  if (tgt === P) {
    const before = P.hp; hurtPlayer(dmg, src);
    if (src && P.hp < before) {
      if (src.mod === 'vamp' && !src.dead) { const h = Math.round(src.maxHp * 0.08); src.hp = Math.min(src.maxHp, src.hp + h); text(src.x, src.y, '+' + h, '#e0354a'); }
      const th = B('thorns') + pv('thorns'); if (th > 0 && !src.dead && src.def) hitEnemy(src, P.dmg * th, { dot: true, col: '#ffd84d' });
    }
  } else { tgt.hp -= dmg; tgt.flash = 1; }
}
function enemyShot(e, a, speed, dmg, color) {
  G.shots.push({ el: e.def.el || (e.mod && ELITE_MODS[e.mod].el), x: e.x, y: e.y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, r: 0.17, dmg, side: 'e', life: 3.4, color: color || '#ff8a8a', vis: 'orb' });
}
function melee(e, tgt, d, dt) {
  if (e.state === 'wind') {
    e.st -= dt;
    if (e.st <= 0) { e.state = 'idle'; if (dist(e, tgt) < e.r + tgt.r + 0.8) hurt(tgt, e.dmg, e); e.cd = 1.15 + rnd() * 0.4; }
    return true;
  }
  if (d <= e.r + tgt.r + 0.35) { if (e.cd <= 0) { e.state = 'wind'; e.st = 0.3; } return true; }
  return false;
}
function updateEnemy(e, dt) {
  e.t += dt; e.flash = Math.max(0, e.flash - dt * 5);
  e.sq = Math.max(0, (e.sq || 0) - dt * 7);
  if (e.kx || e.ky) {
    const sp = Math.hypot(e.kx, e.ky), ox = e.x, oy = e.y;
    moveEnt(e, e.kx * dt, e.ky * dt, bodyR(e));
    // thrown against a wall: it hurts, and it takes a moment to get up again
    if (sp > 6 && e.slam > 0 && Math.hypot(e.x - ox, e.y - oy) < sp * dt * 0.45) {
      const d = e.slam; e.slam = 0; e.kx = e.ky = 0; e.stunT = Math.max(e.stunT, 0.8); e.sq = 1;
      shake(0.22); sfx('slam'); burst(e.x, e.y, '#b9a98a', 7, false); flash(e.x, e.y, 80, '#ffe9c0', 0.12);
      hitEnemy(e, d, { dot: true, col: '#ffb060' }); if (e.dead) return;
    }
    const k = Math.exp(-7 * dt); e.kx *= k; e.ky *= k; if (Math.abs(e.kx) + Math.abs(e.ky) < 0.15) { e.kx = e.ky = 0; e.slam = 0; }
  }
  if (e.ai === 'none') return;
  freeBody(e);
  // burning, poisoned, chilled, frozen, cursed
  if (e.burnT > 0 || e.poisT > 0) {
    e.dotT = (e.dotT || 0) - dt;
    if (e.dotT <= 0) {
      e.dotT = 0.5;
      if (e.burnT > 0) hitEnemy(e, e.burnD * 0.5, { dot: true, col: EL.burn });
      if (!e.dead && e.poisT > 0) hitEnemy(e, e.poisD * e.poisN * 0.5, { dot: true, col: e.poisC });
      if (e.dead) return;
    }
  }
  if (e.burnT > 0) { e.burnT -= dt; if (rnd() < dt * 10) G.fx.push({ k: 'p', x: e.x + (rnd() - 0.5) * e.r, y: e.y + (rnd() - 0.5) * e.r, z: 8 + rnd() * 20, vx: 0, vy: 0, vz: 40 + rnd() * 30, t: 0, dur: 0.45, color: rnd() < 0.5 ? '#ffb030' : '#ff5a1a', size: 2 + rnd() * 2.5, float: 1, glow: 1 }); }
  if (e.poisT > 0) { e.poisT -= dt; if (e.poisT <= 0) e.poisN = 0; if (rnd() < dt * 5) G.fx.push({ k: 'p', x: e.x + (rnd() - 0.5) * e.r, y: e.y + (rnd() - 0.5) * e.r, z: 10 + rnd() * 16, vx: 0, vy: 0, vz: 16, t: 0, dur: 0.6, color: e.poisC, size: 2 + rnd() * 2, float: 1 }); }
  if (e.curseT > 0) e.curseT -= dt;
  if (e.chillT > 0) { e.chillT -= dt; if (e.chillT <= 0) e.chillN = 0; }
  if (e.frzT > 0) e.frzT -= dt;
  if (e.stag > 0) { e.stag -= dt; if (e.stunT <= 0) return; }
  if (e.stunT > 0) { e.stunT -= dt; return; }
  const slow = e.slowT > 0 ? 0.5 : 1; e.slowT -= dt;
  let tgt = P, d = dist(e, P);
  for (const m of G.minions) { if (m.downT > 0) continue; const dm = dist(e, m) - (m.def.taunt ? 1.5 : 0); if (dm < d - 0.4 && (dist(e, m) < 1.5 || los(e.x, e.y, m.x, m.y))) { d = dm; tgt = m; } }
  if (tgt !== P) d = dist(e, tgt);
  if (P.dead) return;
  if (!e.awake) { if (dist(e, P) < 7 && (e.boss || los(e.x, e.y, P.x, P.y) || dist(e, P) < 3.5)) wake(e); else return; }
  // too far behind for too long: it gives up
  if (!e.boss && !e.wag) { const far = dist(e, P) > 16 || stepsTo(e, P.x, P.y) > 32; e.farT = far ? (e.farT || 0) + dt : 0; if (e.farT > 4) return settle(e); }
  e.cd -= dt;
  if (e.mod === 'storm') { e.mt = (e.mt ?? 2.5) - dt; if (e.mt <= 0) { e.mt = 4.5; for (let i = 0; i < 6; i++) enemyShot(e, e.t + (i * TAU) / 6, 4, e.dmg * 0.6, EL.shock); sfx('shoot'); } }
  if (e.mod === 'swift') e.cd -= dt * 0.5;
  const sp = e.speed * slow;
  const go = () => nav(e, tgt.x, tgt.y, sp, dt), sees = d < 1.5 || los(e.x, e.y, tgt.x, tgt.y);
  switch (e.ai) {
    case 'chase': if (!melee(e, tgt, d, dt)) go(); break;
    case 'shoot': case 'cast':
      e.peek = sees ? (e.peek || 0) - dt : 0.8; // comes all the way round the corner, so it does not block those behind it
      if (d > 6 || !sees || (e.peek > 0 && d > 2.8)) go();
      else if (d < 2.8) steer(e, e.x * 2 - tgt.x, e.y * 2 - tgt.y, sp * 0.7, dt);
      else faceTo(e, tgt.x - e.x, tgt.y - e.y);
      if (d < 7 && sees && e.cd <= 0) {
        if (e.ai === 'shoot') { enemyShot(e, Math.atan2(tgt.y - e.y, tgt.x - e.x), 5, e.dmg, e.def.pcol); e.cd = 2.2 + rnd(); }
        else { G.warns.push({ x: tgt.x, y: tgt.y, r: 1.2, t: 0, delay: 0.95, dmg: e.dmg }); e.cd = 3 + rnd(); }
      }
      break;
    case 'charge':
      if (e.state === 'cwind') { e.st -= dt; if (e.st <= 0) { e.state = 'dash'; e.st = 0.45; e.hitP = false; } break; }
      if (e.state === 'dash') {
        const ok = moveEnt(e, e.dx * 9 * slow * dt, e.dy * 9 * slow * dt, bodyR(e));
        if (!e.hitP && dist(e, tgt) < e.r + tgt.r + 0.25) { hurt(tgt, e.dmg * 1.3, e); e.hitP = true; }
        e.st -= dt; if (e.st <= 0 || !ok) { e.state = 'idle'; e.cd = 2.4 + rnd(); }
        break;
      }
      if (d < 5 && d > 1.4 && e.cd <= 0 && los(e.x, e.y, tgt.x, tgt.y)) { e.state = 'cwind'; e.st = 0.6; e.dx = (tgt.x - e.x) / d; e.dy = (tgt.y - e.y) / d; faceTo(e, e.dx, e.dy); break; }
      if (!melee(e, tgt, d, dt) && (d > 2.2 || !sees)) go();
      break;
    case 'boss': bossAI(e, tgt, d, dt, sp); break;
  }
}
function wake(e) {
  if (e.boss) banter(true);
  e.awake = true;
  if (!e.boss) return;
  sfx('boss'); shake(0.5);
  if (storyBoss() && !P.flags['pre' + e.type]) { P.flags['pre' + e.type] = 1; ui.dialog(STORY.BOSS_PRE[e.type]); }
}
function bossAI(e, tgt, d, dt, sp) {
  const def = e.def;
  if (e.state === 'cwind') { e.st -= dt; if (e.st <= 0) { e.state = 'dash'; e.st = 0.6; e.hitP = false; } return; }
  if (e.state === 'dash') {
    const ok = moveEnt(e, e.dx * 11 * dt, e.dy * 11 * dt, 0.4);
    if (!e.hitP && dist(e, P) < e.r + 0.5) { hurtPlayer(e.dmg * 1.6); e.hitP = true; }
    e.st -= dt; if (e.st <= 0 || !ok) e.state = 'idle';
    return;
  }
  if (!melee(e, tgt, d, dt)) nav(e, tgt.x, tgt.y, sp, dt);
  e.pt -= dt;
  if (e.pt > 0) return;
  e.pt = def.gap * (e.hp < e.maxHp / 2 ? 0.7 : 1);
  const p = def.patterns[e.pi++ % def.patterns.length];
  const aim = Math.atan2(P.y - e.y, P.x - e.x);
  const radial = (n, speed) => { const a0 = rnd() * TAU; for (let i = 0; i < n; i++) enemyShot(e, a0 + (i * TAU) / n, speed, e.dmg * 0.8, def.pcol); sfx('shoot'); };
  switch (p.t) {
    case 'radial': radial(p.n, p.speed); break;
    case 'spread': for (let i = 0; i < p.n; i++) enemyShot(e, aim + (i / (p.n - 1) - 0.5) * p.arc, p.speed, e.dmg * 0.8, def.pcol); sfx('shoot'); break;
    case 'charge': e.state = 'cwind'; e.st = 0.75; e.dx = Math.cos(aim); e.dy = Math.sin(aim); faceTo(e, e.dx, e.dy); break;
    case 'summon': {
      const alive = G.enemies.filter((o) => !o.def.prop && !o.boss).length;
      for (let i = 0; i < p.n && alive + i < 9; i++) {
        const a = rnd() * TAU, x = e.x + Math.cos(a) * 2.2, y = e.y + Math.sin(a) * 2.2;
        if (!canStand(x, y, 0.4)) continue;
        const k = mkEnemy(p.type, x, y); k.awake = true; k.noLoot = true; G.enemies.push(k); burst(x, y, '#b9b3c4', 5, false);
      }
      break; }
    case 'blasts': for (let i = 0; i < p.n; i++) { const a = rnd() * TAU, rr = i ? 1 + rnd() * 2.6 : 0; G.warns.push({ x: P.x + Math.cos(a) * rr, y: P.y + Math.sin(a) * rr, r: p.radius, t: 0, delay: p.delay + i * 0.14, dmg: e.dmg * 1.3 }); } break;
    case 'blink': {
      for (let i = 0; i < 12; i++) { const a = rnd() * TAU, rr = 2.5 + rnd() * 1.5, x = P.x + Math.cos(a) * rr, y = P.y + Math.sin(a) * rr; if (canStand(x, y, 0.5)) { burst(e.x, e.y, def.pcol, 10); e.x = x; e.y = y; burst(x, y, def.pcol, 10); break; } }
      radial(10, 4.5); break; }
  }
}

function hitEnemy(e, dmg, o = {}) {
  if (e.dead) return;
  const direct = !o.dot;
  let crit = false;
  if (direct && !e.def.prop && rnd() * 100 < P.crit) { dmg *= 2 + pv('critDmg'); crit = true; }
  dmg *= 1 + 0.15 * (P.cocoa || 0);
  if (e.curseT > 0) dmg *= 1.3;
  if (e.frzT > 0 && direct) dmg *= 1.3;
  if (direct && e.hp < e.maxHp * 0.35) dmg *= 1 + pv('execute');
  dmg = Math.max(1, Math.round(dmg * (0.9 + rnd() * 0.2)));
  const fx = o.fx ?? P.x, fy = o.fy ?? P.y, dd = Math.hypot(e.x - fx, e.y - fy) || 1, nx = (e.x - fx) / dd, ny = (e.y - fy) / dd;
  // remembered for the corpse: which way the last blow went and how hard it was
  e.hx = nx; e.hy = ny; e.hpow = Math.min(3, (dmg / Math.max(1, e.maxHp)) * 3 + Math.abs(o.knock || 0) + (crit ? 0.6 : 0));
  e.hp -= dmg; e.by = P; e.flash = 1; if (direct) e.sq = 1;
  if (!e.awake) wake(e);
  if (!e.def.prop) {
    text(e.x, e.y, dmg, o.col || (crit ? '#ffe14d' : '#ffffff'), crit);
    if (direct || G.t - (G.dotSfx || 0) > 0.14) { sfx(crit ? 'crit' : direct ? 'hit' : 'tick'); if (!direct) G.dotSfx = G.t; }
    if (P.s.leech && direct) heal(P.s.leech);
    if (direct) {
      // impact: a beat of hitstop, sparks flying on along the blow, a white cross where it landed
      if (G.t - (G.hsT ?? -1) > 0.1) { G.hsT = G.t; G.freeze = Math.max(G.freeze, crit ? 0.07 : 0.03); }
      shake(crit ? 0.2 : 0.05);
      const ang = Math.atan2(ny, nx);
      for (let i = 0; i < (crit ? 8 : 3); i++) { const a2 = ang + (rnd() - 0.5) * 1.3, sp = 3 + rnd() * 6; G.fx.push({ k: 'p', x: e.x, y: e.y, z: 12 + rnd() * 10, vx: Math.cos(a2) * sp, vy: Math.sin(a2) * sp, vz: 20 + rnd() * 50, t: 0, dur: 0.2 + rnd() * 0.16, color: '#fff2c0', size: 1.5 + rnd() * 2, glow: 1 }); }
      G.fx.push({ k: 'hit', x: e.x, y: e.y, a: ang, t: 0, dur: crit ? 0.16 : 0.11, big: crit, z: 14 * (e.r / 0.36) });
    }
    if (crit) {
      flash(e.x, e.y, 90, '#ffe9a0', 0.18);
      const wg = S.itemGlow(P.equip.weapon);
      if (wg || P.cls === 'sorc') G.fx.push({ k: 'bolt', x: P.x, y: P.y, x2: e.x, y2: e.y, color: wg || '#9be8ff', t: 0, dur: 0.14, seed: rnd() * 99 });
    }
    gore(e, crit ? 6 : direct ? 3 : 1);
    if (o.el) applyEl(e, o.el, P.dmg);
    else if (direct) {
      const w = P.equip.weapon, we = weaponEl(w);
      if (we && rnd() < 0.2 + (w.rar === 3 ? 0.15 : 0)) applyEl(e, we, P.dmg);
      const pe = P.pv && P.pv.el; if (pe && rnd() < pe.ch) applyEl(e, pe.id, P.dmg);
    }
    if (e.dead) return;
  }
  // everything recoils a little; a heavy blow sends them stumbling, and into a wall if one is in the way
  if (direct && !e.boss && e.ai !== 'none') {
    const kb = ((o.knock ?? 0.15) * (o.knock > 0 ? 1 + pv('knock') : 1)) / (e.champ ? 2.2 : e.elite ? 1.5 : 1);
    e.kx += nx * kb * 6; e.ky += ny * kb * 6;
    const m = Math.hypot(e.kx, e.ky); if (m > 15) { e.kx *= 15 / m; e.ky *= 15 / m; }
    if (kb >= 0.9) { e.stag = Math.max(e.stag || 0, 0.3 + kb * 0.2); e.slam = dmg * (0.4 + pv('slam')); }
  }
  if (o.slow) e.slowT = Math.max(e.slowT, o.slow);
  if (o.stun) e.stunT = Math.max(e.stunT, e.boss ? o.stun * 0.3 : o.stun);
  if (o.freeze) freeze(e, o.freeze);
  if (e.hp <= 0) kill(e);
}
const STREAKS = [5, 10, 20, 35, 50, 75, 100];
function kill(e) {
  if (e.dead) return;
  e.dead = true;
  gore(e, e.boss ? 46 : e.elite ? 20 : 12, true); ring(e.x, e.y, e.r * 2.2, e.boss ? '#ffffff' : 'rgba(255,255,255,0.5)');
  if (e.boss || e.elite) flash(e.x, e.y, e.boss ? 420 : 160, e.boss ? e.def.pcol : '#ffd84d', e.boss ? 0.8 : 0.3);
  sfx(e.def.prop ? 'break' : 'poof');
  if (e.def.prop) { P.urns = (P.urns || 0) + 1; urnJoke(); if (rnd() < 0.5) dropGold(e.x, e.y, 1); else if (rnd() < 0.12) drop('heart', e.x, e.y); return; }
  P.kills++; qEvent('kill', e.type); if (e.champ) qEvent('champ');
  if (e.elite && rnd() < 0.3) banter();
  G.freeze = Math.max(G.freeze, e.boss ? 0.14 : e.elite ? 0.09 : 0.04); shake(e.elite ? 0.3 : 0.1);
  // what is left of it
  if (e.frzT > 0) { // frozen things shatter
    sfx('shatter'); flash(e.x, e.y, 130, '#d8f4ff', 0.2);
    for (let i = 0; i < 16; i++) { const a = rnd() * TAU, sp = 2 + rnd() * 6; G.fx.push({ k: 'p', x: e.x, y: e.y, z: 6 + rnd() * 20, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: 40 + rnd() * 90, t: 0, dur: 0.5 + rnd() * 0.4, color: i % 2 ? '#d8f4ff' : '#9be0ff', size: 2.5 + rnd() * 3, star: i % 3 === 0 }); }
    for (const o of G.enemies) if (!o.dead && !o.def.prop && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 2) applyEl(o, 'chill', P.dmg);
  } else if (!e.boss) {
    const pw = 2.2 + (e.hpow || 0) * 3.4;
    G.corpses.push({ shape: e.def.shape, color: e.burnT > 0 ? '#3a2a24' : e.def.color, sc: e.r / 0.36, x: e.x, y: e.y, z: e.def.fly ? 9 : 0, vx: (e.hx || 0) * pw + (rnd() - 0.5), vy: (e.hy || 0) * pw + (rnd() - 0.5), vz: 70 + (e.hpow || 0) * 50, rot: 0, vr: (rnd() < 0.5 ? -1 : 1) * (5 + rnd() * 7), t: 0, face: e.face, n: 0 });
    if (G.corpses.length > 36) G.corpses.shift();
  }
  if (e.burnT > 0) for (const o of G.enemies) if (!o.dead && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 1.7) applyEl(o, 'burn', P.dmg);
  if (e.curseT > 0) { // a curse does not die with its bearer
    ring(e.x, e.y, 2.2, EL.curse, 0.4); flash(e.x, e.y, 150, EL.curse, 0.25);
    for (const o of G.enemies) if (!o.dead && !o.def.prop && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 2.2) { o.curseT = 6; hitEnemy(o, e.maxHp * 0.12, { dot: true, col: EL.curse, fx: e.x, fy: e.y }); }
  }
  if (e.mod && ELITE_MODS[e.mod].el && e.mod !== 'storm') G.warns.push({ x: e.x, y: e.y, r: 1.7, t: 0, delay: 1.0, dmg: e.dmg, el: ELITE_MODS[e.mod].el });
  const lk = pv('lifeOnKill'); if (lk) heal(P.maxHp * lk);
  // kill streaks
  G.streak = G.streakT > 0 ? G.streak + 1 : 1; G.streakT = 2.8;
  if (STREAKS.includes(G.streak)) { text(P.x, P.y, tr('streak' + G.streak), '#ff9a3a', true); sfx('streak'); flash(P.x, P.y, 200, '#ff9a3a', 0.4); dropGold(P.x, P.y, G.streak / 4); }
  if (P.kills === 500 || P.kills === 2000) ui.toast('💀 ' + tr('kills' + P.kills));
  const xp = (e.boss ? e.def.xp : e.def.xp * (e.champ ? 14 : e.elite ? 4 : 1)) * xpScale(G.floor);
  if (e.def.split) for (let i = 0; i < 2; i++) { const k = mkEnemy(e.def.split, e.x + (rnd() - 0.5) * 0.6, e.y + (rnd() - 0.5) * 0.6); k.awake = true; if (canStand(k.x, k.y, 0.25)) G.enemies.push(k); }
  if (!e.noLoot) loot(e);
  gainXp(e.noLoot ? xp * 0.4 : xp);
  if (e.boss) bossDown(e);
}
/** Nobody has ever found anything good in an urn. People keep checking. */
function urnJoke() { if (P.urns === 50 || P.urns === 250 || P.urns === 1000) ui.toast('🏺 ' + tr('urns' + P.urns)); }
/** Corpses fly, bounce off walls and the floor, and come to rest on their side. */
function updateCorpses(dt) {
  for (const b of G.corpses) {
    b.t += dt; if (b.rest) continue;
    const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
    if (walk(nx, b.y)) b.x = nx; else { b.vx *= -0.45; b.vr *= -0.6; }
    if (walk(b.x, ny)) b.y = ny; else { b.vy *= -0.45; b.vr *= -0.6; }
    b.z += b.vz * dt; b.vz -= 420 * dt; b.rot += b.vr * dt;
    if (b.z <= 0) {
      b.z = 0;
      if (b.n++ < 1 && b.vz < -90) { b.vz *= -0.32; b.vx *= 0.6; b.vy *= 0.6; b.vr *= 0.5; burst(b.x, b.y, '#8a7a66', 3, false); sfx('thud'); }
      else { b.vz = 0; const f = Math.exp(-8 * dt); b.vx *= f; b.vy *= f; const want = (b.vr < 0 ? -1 : 1) * Math.PI / 2; b.rot += (want - b.rot) * Math.min(1, dt * 14); if (Math.hypot(b.vx, b.vy) < 0.5) { b.rest = 1; b.rot = want; if (rnd() < 0.5) decal(b.x, b.y, 0.2 + rnd() * 0.12, '#5a0c14'); } }
    }
  }
  if (G.corpses.length && G.corpses[0].t > 16) G.corpses.shift();
}
function dropGold(x, y, mult) { drop('gold', x, y, { val: Math.max(1, Math.round((1.5 + rnd() * 3) * (1 + tierOf(G.floor) * 0.2) * mult * (1 + P.s.gold / 100))) }); }
function dropItem(x, y, opts) {
  const it = rollItem(rnd, Math.round(tierOf(G.floor)), heroes()[Math.floor(rnd() * heroes().length)].cls, opts);
  drop('item', x, y, { item: it, color: RARITY[it.rar].color });
}
function loot(e) {
  if (e.boss) { for (let i = 0; i < 3; i++) dropItem(e.x, e.y, { minRar: i ? 1 : 2, luck: 0.4 }); for (let i = 0; i < 6; i++) dropGold(e.x, e.y, 2.5); drop('potion', e.x, e.y); return; }
  if (e.champ) { dropItem(e.x, e.y, { minRar: 2, luck: 0.5 }); dropItem(e.x, e.y, { minRar: 1, luck: 0.3 }); for (let i = 0; i < 4; i++) dropGold(e.x, e.y, 3); drop('potion', e.x, e.y); return; }
  if (e.elite) { dropItem(e.x, e.y, { minRar: 1, luck: 0.3 }); dropGold(e.x, e.y, 3); return; }
  P.drought++;
  if (rnd() < 0.07 || P.drought > 22) { dropItem(e.x, e.y); P.drought = 0; }
  if (rnd() < 0.4) dropGold(e.x, e.y, 1);
  if (rnd() < 0.035) drop('potion', e.x, e.y);
  else if (rnd() < 0.05) drop('heart', e.x, e.y);
}
function drop(kind, x, y, data = {}) {
  let px = x, py = y;
  for (let i = 0; i < 6; i++) { const a = rnd() * TAU, r = 0.3 + rnd() * 0.8; if (walk(x + Math.cos(a) * r, y + Math.sin(a) * r)) { px = x + Math.cos(a) * r; py = y + Math.sin(a) * r; break; } }
  G.pickups.push({ kind, x, y, tx: px, ty: py, z: 0, t: 0, ...data });
}
function bossDown(e) {
  shake(1); G.freeze = 0.12; sfx('win');
  G.enemies.forEach((o) => { if (!o.boss && !o.def.prop && o.awake && !o.dead) { o.noLoot = true; o.hp = 0; } });
  G.shots = G.shots.filter((s) => s.side !== 'e'); G.warns = [];
  const a = actOfFloor(G.floor);
  if (storyBoss()) {
    for (const h of heroes()) if (!h.guest) h.points++; ui.dirty = true; // a guest earns this one in their own story
    G.sched.push({ own: P, t: 1.2, fn: () => ui.dialog(e.type === 'crab' && P.saved.includes(STORY.JOST) ? STORY.BRACK_JOST : STORY.BOSS_POST[e.type], () => { G.props.push({ kind: 'light', x: e.x, y: e.y, color: ACTS[a].light, act: a }); ring(e.x, e.y, 3, ACTS[a].light, 0.8); }) });
  } else {
    G.props.push({ kind: 'stairs', x: Math.floor(e.x) + 0.5, y: Math.floor(e.y) + 0.5 });
    G.props.push({ kind: 'portal', x: G.map.boss.room.cx - 3, y: G.map.boss.room.cy });
  }
}

// ------------------------------------------------------------------ player combat
export function hurtPlayer(dmg, src) {
  if (P.dead || !G.floor || B('invuln') || (P.dash && P.dash.inv)) return;
  dmg *= 100 / (100 + P.s.armor);
  dmg *= 1 - 0.1 * (P.cocoa || 0);
  for (const b of P.buffs) if (b.shield) dmg *= b.shield;
  dmg = Math.max(1, Math.round(dmg));
  P.hp -= dmg; P.hurtT = 0.25;
  text(P.x, P.y, '-' + dmg, '#ff5a5a', false); shake(0.28); sfx('hurt'); G.hurtFlash = 1;
  const el = src && (src.el || (src.mod && ELITE_MODS[src.mod].el) || (src.def && src.def.el));
  if (el === 'burn') { P.burnT = 3; P.burnD = dmg * 0.1; } else if (el === 'poison') { P.poisT = 5; P.poisD = dmg * 0.07; } else if (el === 'chill') P.chillT = 2.5;
  gore({ x: P.x, y: P.y, def: { shape: 'hero' } }, 4);
  if (G.touch && navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(dmg > P.maxHp * 0.15 ? 60 : 25);
  if (P.hp <= 0) {
    if (mate && !other(P).dead) { // the other one is still standing
      P.hp = 0; P.dead = true; P.downT = 20; P.rev = 0; P.buffs = []; P.dash = null; sfx('sleep'); shake(0.5); gore({ x: P.x, y: P.y, def: { shape: 'hero' } }, 14, true);
      ui.toast('💔 ' + tr('p2_down')); return;
    }
    P.hp = 0; P.dead = true; sfx('sleep'); shake(0.8); G.freeze = 0.2; gore({ x: P.x, y: P.y, def: { shape: 'hero' } }, 14, true);
    ui.asleep(() => {
      for (const h of heroes()) { h.dead = false; h.downT = 0; h.hp = h.maxHp; h.res = h.maxRes; h.x = G.map.start.x; h.y = G.map.start.y; h.buffs = []; h.dash = null; h.burnT = h.poisT = h.chillT = 0; }
      if (mate) beside(mate, lead);
      G.shots = []; G.warns = []; G.minions = []; spawnCompany();
      // defiance: every death on the same floor makes the hero a bit stronger, so nobody gets stuck
      for (const h of heroes()) h.cocoa = Math.min(6, (h.cocoa || 0) + 1); ui.toast('🔥 ' + tr('cocoa', { n: P.cocoa })); flash(P.x, P.y, 260, '#ff8a3a', 0.8);
      if (G.boss && !G.boss.dead) { G.boss.hp = G.boss.maxHp; settle(G.boss); G.boss.x = G.map.boss.x; G.boss.y = G.map.boss.y; }
      for (const e of G.enemies) if (!e.boss && !e.def.prop) settle(e, true);
      G.zones = []; P.moveTo = null; mouse.l = mouse.r = false; input.atk = false;
    });
  }
}
function nearestEnemy(range) {
  let best = null, bd = range, pot = null, pd = 2.6;
  for (const e of G.enemies) {
    if (e.dead) continue;
    const d = dist(e, P) - e.r;
    if (e.def.prop) { if (d < pd) { pd = d; pot = e; } continue; }
    if (d < bd && (d < 2 || los(P.x, P.y, e.x, e.y))) { bd = d; best = e; }
  }
  return best || pot;
}
function getAim(range = 8.5) {
  if (P.aim === 'pad' && P.pad && Math.hypot(P.pad.ax, P.pad.ay) > 0.35) { // the right stick aims by hand
    const vx = P.pad.ax + 2 * P.pad.ay, vy = 2 * P.pad.ay - P.pad.ax, a = Math.atan2(vy, vx), d = 6 * Math.min(1, Math.hypot(P.pad.ax, P.pad.ay)); return { a, x: P.x + Math.cos(a) * d, y: P.y + Math.sin(a) * d };
  }
  if (!autoAim()) { const [wx, wy] = toWorld(mouse.x, mouse.y); return { a: Math.atan2(wy - P.y, wx - P.x), x: wx, y: wy }; }
  const e = nearestEnemy(range);
  if (e) return { a: Math.atan2(e.y - P.y, e.x - P.x), x: e.x, y: e.y, e };
  return { a: Math.atan2(P.diry, P.dirx), x: P.x + P.dirx * 4, y: P.y + P.diry * 4 };
}
function faceAim(a) { P.dirx = Math.cos(a); P.diry = Math.sin(a); faceTo(P, P.dirx, P.diry); }
function playerShot(a, o) {
  G.shots.push({ own: P, x: P.x + Math.cos(a) * 0.4, y: P.y + Math.sin(a) * 0.4, vx: Math.cos(a) * o.speed, vy: Math.sin(a) * o.speed, r: o.size || 0.18, dmg: o.dmg, side: 'p', life: (o.range || 9) / o.speed, pierce: o.pierce || 0, explode: o.explode || 0, color: o.color || '#fff', vis: o.vis || 'orb', hit: new Set(), el: o.el, elc: o.elc, stun: o.stun });
}
function meleeHit(a, range, arc, dmg, knock, el) {
  G.fx.push({ k: 'slash', x: P.x, y: P.y, a, range, arc, t: 0, dur: 0.18, color: S.itemGlow(P.equip.weapon) || '#ffffff' });
  let n = 0;
  for (const e of G.enemies) {
    if (e.dead) continue;
    const d = dist(e, P);
    if (d > range + e.r) continue;
    let da = Math.atan2(e.y - P.y, e.x - P.x) - a; da = Math.atan2(Math.sin(da), Math.cos(da));
    if (d < 0.8 + e.r || Math.abs(da) < arc / 2) { hitEnemy(e, dmg, { knock, el }); n++; }
  }
  return n;
}
function novaAt(x, y, r, dmg, o) {
  ring(x, y, r, o.color || '#ffffff', 0.4); flash(x, y, r * 90, o.color || '#ffffff', 0.3); if (o.big) { shake(0.5); burst(x, y, '#ffe14d', 14); }
  let n = 0;
  for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - x, e.y - y) < r + e.r) { if (!e.def.prop) n++; hitEnemy(e, dmg, { knock: o.knock, slow: o.slow, stun: o.stun, el: o.el, freeze: o.freeze, fx: o.knock < 0 ? e.x * 2 - x : x, fy: o.knock < 0 ? e.y * 2 - y : y }); }
  return n;
}
function basicAttack(aim) {
  const c = CLASSES[P.cls], form = curForm();
  const b = form ? c.forms[form].basic : c.basic;
  if (P.basicCd > 0) return;
  P.basicCd = b.rate / (1 + P.s.haste / 100 + B('haste'));
  P.atk = 1; faceAim(aim.a);
  const dmg = P.dmg * (b.mult || 1) * (1 + B('dmg'));
  if (b.type === 'melee') { sfx('swing'); meleeHit(aim.a, b.range, b.arc, dmg, b.knock || 0.25); }
  else { sfx('shoot'); playerShot(aim.a, { speed: b.speed, dmg, range: b.range, vis: b.vis, color: b.color, el: b.el, elc: b.elc }); }
}
/** Skill i as this hero has it: with the chosen specialisation applied. */
export const eff = (i) => effSkill(CLASSES[P.cls].skills[i], P.picks && P.picks[i] ? UPS[P.cls][i][P.picks[i] - 1] : null);
export function cast(i) {
  if (!P || P.dead || G.paused || !G.floor) return;
  const s = eff(i), rank = P.ranks[i];
  if (!rank) { ui.toast('🔒 ' + tr('locked', { n: s.unlock })); sfx('no'); return; }
  if (P.cds[i] > 0) return;
  if (P.res < s.cost) { ui.toast(tr('nores')); sfx('no'); return; }
  if (P.dash) return;
  const aim = getAim(), m = rankMult(rank), dmg = P.dmg * (s.mult || 0) * m * (1 + B('dmg'));
  P.res -= s.cost; P.cds[i] = s.cd * (1 - P.s.cdr / 100); P.atk = 1; faceAim(aim.a); sfx('skill');
  switch (s.type) {
    case 'shot': { const n = s.count || 1; for (let k = 0; k < n; k++) playerShot(aim.a + (n > 1 ? (k / (n - 1) - 0.5) * s.spread : 0), { speed: s.speed, dmg, pierce: s.pierce, size: s.size, explode: s.explode, vis: s.vis, color: s.color, el: s.el, elc: s.elc, stun: s.stun }); break; }
    case 'melee': for (let k = 0; k < (s.hits || 1); k++) G.sched.push({ own: P, t: k * 0.07, fn: () => { if (!P.dead) { P.atk = 1; meleeHit(Math.atan2(P.diry, P.dirx), s.range, s.arc, dmg, 0.15, s.el); } } }); break;
    case 'nova': {
      const n = novaAt(P.x, P.y, s.radius, dmg, s);
      if (s.buff) addBuff(s.id, s.dur, s.buff);
      if (s.drain && n) { heal(P.maxHp * s.drain * n); text(P.x, P.y, '+' + Math.round(P.maxHp * s.drain * n), '#7ee58a'); }
      if (s.after) G.sched.push({ own: P, t: s.after, fn: () => { if (!P.dead) { novaAt(P.x, P.y, s.radius * 1.15, dmg * 0.6, s); sfx('slam'); } } });
      if (s.corpse) { // every corpse nearby bursts
        let k = 0;
        for (const b of G.corpses) {
          if (k >= 8 || b.t >= 99 || Math.hypot(b.x - P.x, b.y - P.y) > s.radius + 2.5) continue;
          k++; b.t = 99; const bx = b.x, by = b.y;
          G.sched.push({ own: P, t: 0.08 * k, fn: () => { novaAt(bx, by, 1.8, dmg * 0.9, { color: '#c8ff9a', el: 'curse', knock: 1 }); gore({ x: bx, y: by, def: { shape: 'x' } }, 14, true); shake(0.2); sfx('poof'); } });
        }
        G.corpses = G.corpses.filter((b) => b.t < 99);
      }
      if (s.cloud) G.zones.push({ own: P, x: P.x, y: P.y, r: s.radius, t: 0, dur: 4, tick: 0, dmg: P.dmg * 0.5 * m, vis: 'vines', el: 'poison' });
      break; }
    case 'dash':
      if (s.trail) G.zones.push({ own: P, x: P.x, y: P.y, r: 2, t: 0, dur: 4, tick: 0, dmg: P.dmg * 0.5 * m, slow: 1, vis: 'marbles', el: 'bleed' });
      P.dash = { dx: Math.cos(aim.a), dy: Math.sin(aim.a), left: s.dist, dmg, knock: s.knock, hit: new Set(), inv: true, stun: s.stun, reset: s.reset ? i : -1, endNova: s.endNova ? { ...s.endNova, dmg: P.dmg * s.endNova.mult * m * (1 + B('dmg')) } : null };
      break;
    case 'buff': addBuff(s.id, s.dur * (1 + 0.06 * (rank - 1)), s.buff); if (s.healPct) heal(P.maxHp * s.healPct); ring(P.x, P.y, 1.4, '#ffe14d'); flash(P.x, P.y, 160, '#ffe14d', 0.35); break;
    case 'heal': heal(P.maxHp * s.heal * m); addBuff(s.id, s.dur, s.buff); burst(P.x, P.y, '#7ee58a', 12); text(P.x, P.y, '+' + Math.round(P.maxHp * s.heal * m), '#7ee58a'); break;
    case 'form': P.buffs = P.buffs.filter((b) => !b.form); addBuff('form', s.dur * (1 + 0.06 * (rank - 1)), { ...CLASSES[P.cls].forms[s.form].buff, form: s.form, dmg: (CLASSES[P.cls].forms[s.form].buff.dmg || 0) + (s.formDmg || 0) }); burst(P.x, P.y, '#ffffff', 14, false); ring(P.x, P.y, 1.6, '#ffffff'); flash(P.x, P.y, 220, '#ffffff', 0.35); shake(0.3); break;
    case 'summon': {
      const max = s.max + (s.minion === 'skelly' ? Math.floor((rank - 1) / 2) : 0);
      for (let k = 0; k < (s.count || 1); k++) {
        const md = MINIONS[s.minion], a = rnd() * TAU;
        let x = P.x + Math.cos(a), y = P.y + Math.sin(a); if (!canStand(x, y, md.r)) { x = P.x; y = P.y; }
        const hp = P.maxHp * md.hp * m * (s.hpMul || 1) * (1 + pv('minion'));
        G.minions.push({ own: P, boom: s.boom, aura: s.aura, type: s.minion, def: md, x, y, r: md.r, hp, maxHp: hp, dmg: P.dmg * s.mult * m * (1 + pv('minion')), life: s.life || 1e9, cd: 0, t: 0, flash: 0, face: 1, atk: 0 });
        burst(x, y, '#ffffff', 6, false);
      }
      const mine = G.minions.filter((q) => q.type === s.minion && q.own === P);
      while (mine.length > max) { const old = mine.shift(); G.minions.splice(G.minions.indexOf(old), 1); }
      break; }
    case 'zone': {
      let x = P.x, y = P.y;
      if (s.range) { const d = Math.min(s.range, Math.hypot(aim.x - P.x, aim.y - P.y)); x = P.x + Math.cos(aim.a) * d; y = P.y + Math.sin(aim.a) * d; }
      if (s.impact) { // one enormous rock
        G.fx.push({ k: 'fall', x, y, t: 0, dur: 0.7, color: '#ff8a3a' }); G.warns.push({ x, y, r: s.radius + 0.6, t: 0, delay: 0.7, dmg: 0, friendly: 1 });
        G.sched.push({ own: P, t: 0.7, fn: () => { novaAt(x, y, s.radius + 0.6, dmg * s.impact, { color: '#ff8a3a', el: 'burn', knock: 1.6, big: 1 }); decal(x, y, 0.8, '#1a1410'); sfx('slam'); } });
        break;
      }
      G.zones.push({ own: P, x, y, r: s.radius, t: 0, dur: s.dur, tick: 0, dmg: dmg * 0.5, slow: s.slow, vis: s.vis, el: s.el, root: s.root });
      break; }
    case 'blink': {
      let d = Math.min(s.range, Math.hypot(aim.x - P.x, aim.y - P.y));
      while (d > 0 && !canStand(P.x + Math.cos(aim.a) * d, P.y + Math.sin(aim.a) * d, P.r)) d -= 0.25;
      burst(P.x, P.y, '#b78cff', 8); flash(P.x, P.y, 120, '#b78cff', 0.25);
      if (s.originNova) novaAt(P.x, P.y, s.originNova.radius, P.dmg * s.originNova.mult * m * (1 + B('dmg')), { ...s.originNova, big: 1 });
      if (s.buff) addBuff(s.id, s.dur, s.buff);
      if (d > 0) { P.x += Math.cos(aim.a) * d; P.y += Math.sin(aim.a) * d; }
      burst(P.x, P.y, '#b78cff', 8); flash(P.x, P.y, 140, '#b78cff', 0.3);
      if (s.nova) novaAt(P.x, P.y, s.nova.radius * (curForm() === 'panda' ? 1.3 : 1), P.dmg * s.nova.mult * m * (1 + B('dmg')), { ...s.nova, big: 1 });
      break; }
  }
}
/** A quick roll out of harm's way. Nothing can hurt you while it lasts. */
export function dodge() {
  if (!P || P.dead || G.paused || !G.floor || P.dash || P.dodgeCd > 0) return;
  let dx = P.dirx, dy = P.diry;
  if (!autoAim() && !(keys.KeyW || keys.KeyA || keys.KeyS || keys.KeyD || keys.ArrowUp || keys.ArrowDown || keys.ArrowLeft || keys.ArrowRight)) { const [wx, wy] = toWorld(mouse.x, mouse.y), d = Math.hypot(wx - P.x, wy - P.y) || 1; dx = (wx - P.x) / d; dy = (wy - P.y) / d; }
  P.dash = { dx, dy, left: 3.2, dmg: 0, hit: new Set(), inv: true, roll: 1 }; P.dodgeCd = 1.5 * (1 - pv('dodge')); faceTo(P, dx, dy); sfx('swing');
}
export function usePotion() {
  if (!P || P.dead || G.paused) return;
  if (P.potions <= 0 || P.potCd > 0 || P.hp >= P.maxHp) { sfx('no'); return; }
  P.potions--; P.potCd = 4; heal(P.maxHp * 0.5); sfx('potion'); burst(P.x, P.y, '#e0354a', 10, false); text(P.x, P.y, '+' + Math.round(P.maxHp * 0.5), '#7ee58a'); flash(P.x, P.y, 120, '#ff4a5a', 0.3);
}

// ------------------------------------------------------------------ update
function updatePlayer(dt) {
  const c = CLASSES[P.cls];
  for (const b of P.buffs) b.t -= dt;
  if (P.buffs.some((b) => b.t <= 0)) { if (P.buffs.some((b) => b.t <= 0 && b.form)) burst(P.x, P.y, '#ffffff', 10, false); P.buffs = P.buffs.filter((b) => b.t > 0); }
  P.crit = P.s.crit + B('crit');
  P.res = Math.min(P.maxRes, P.res + 9 * dt);
  if (!P.dead) P.hp = Math.min(P.maxHp, P.hp + P.maxHp * (0.008 + B('regen') / 100) * dt);
  if (P.burnT > 0 || P.poisT > 0) { P.dotT = (P.dotT || 0) - dt; if (P.dotT <= 0) { P.dotT = 0.5; const d = Math.round(((P.burnT > 0 ? P.burnD : 0) + (P.poisT > 0 ? P.poisD : 0)) * 0.5 + 0.5); if (!P.dead && d > 0) { P.hp = Math.max(1, P.hp - d); text(P.x, P.y, '-' + d, P.burnT > 0 ? EL.burn : EL.poison); } } }
  if (P.burnT > 0) P.burnT -= dt; if (P.poisT > 0) P.poisT -= dt; if (P.chillT > 0) P.chillT -= dt; if (P.dodgeCd > 0) P.dodgeCd -= dt;
  for (let i = 0; i < 4; i++) P.cds[i] = Math.max(0, P.cds[i] - dt);
  P.basicCd -= dt; P.potCd -= dt; P.hurtT -= dt; if (P.lvlT > 0) P.lvlT -= dt; P.atk = Math.max(0, P.atk - dt * 5);
  P.moving = false;
  if (P.dead) return updateDown(dt);
  const wpn = P.equip.weapon;
  if (wpn && wpn.rar >= 2 && !curForm() && rnd() < dt * (wpn.rar === 3 ? 14 : 6)) G.fx.push({ k: 'p', x: P.x + P.face * 0.12 + (rnd() - 0.5) * 0.3, y: P.y - P.face * 0.12 + (rnd() - 0.5) * 0.3, z: 22 + rnd() * 22, vx: 0, vy: 0, vz: 18, t: 0, dur: 0.5, color: S.itemGlow(wpn), size: 1.6 + rnd() * 1.6, star: wpn.rar === 3, glow: 1, float: 1 });
  if (P.dash) {
    const d = P.dash, step = Math.min(d.left, 15 * dt);
    const ok = moveEnt(P, d.dx * step, d.dy * step, P.r);
    d.left -= step; P.moving = true;
    if (rnd() < 0.6) G.fx.push({ k: 'p', x: P.x, y: P.y, z: 8, vx: 0, vy: 0, vz: 10, t: 0, dur: 0.3, color: '#ffffff', size: 4 });
    if (d.dmg > 0) for (const e of G.enemies) if (!e.dead && !d.hit.has(e) && dist(e, P) < 1 + e.r) { d.hit.add(e); hitEnemy(e, d.dmg, { knock: d.knock, stun: d.stun }); if (e.dead && d.reset >= 0) P.cds[d.reset] = 0; }
    if (d.left <= 0 || !ok) { if (d.endNova) novaAt(P.x, P.y, d.endNova.radius, d.endNova.dmg, { ...d.endNova, big: 1 }); P.dash = null; }
    return;
  }
  let mx = 0, my = 0;
  const kb = P === kbHero(), k = kb ? keys : NOKEYS, pad = P.pad;
  if (k.KeyW || k.ArrowUp) my -= 1;
  if (k.KeyS || k.ArrowDown) my += 1;
  if (k.KeyA || k.ArrowLeft) mx -= 1;
  if (k.KeyD || k.ArrowRight) mx += 1;
  // keyboard diagonals follow the corridors; the stick follows the thumb exactly
  let jx = 0, jy = 0;
  if (P === lead && joy.on && Math.hypot(joy.x, joy.y) > 0.18) { jx = joy.x; jy = joy.y; }
  else if (pad && Math.hypot(pad.x, pad.y) > 0.2) { jx = pad.x; jy = pad.y; }
  const speed = c.speed * (1 + P.s.move / 100) * (1 + B('speed')) * (P.chillT > 0 ? 0.65 : 1);
  let wx = 0, wy = 0, attack = false, aim = null;
  if (jx || jy) { wx = jx + 2 * jy; wy = 2 * jy - jx; mx = 1; }
  else if (mx || my) { wx = mx + my; wy = my - mx; }
  if (kb && !autoAim()) {
    const [cx, cy] = toWorld(mouse.x, mouse.y);
    if (mouse.r || keys.KeyF) { attack = true; aim = getAim(); }
    else if (mouse.l) {
      let hov = null, hd = 1;
      for (const e of G.enemies) { if (e.dead) continue; const d = Math.hypot(e.x - cx, e.y - cy) - e.r; if (d < hd) { hd = d; hov = e; } }
      const b = curForm() ? c.forms[curForm()].basic : c.basic;
      if (hov || keys.ShiftLeft || keys.ShiftRight) {
        const tx = hov ? hov.x : cx, ty = hov ? hov.y : cy;
        aim = { a: Math.atan2(ty - P.y, tx - P.x), x: tx, y: ty };
        const reach = (b.type === 'melee' ? b.range : b.range * 0.9) + (hov ? hov.r : 0) - 0.25;
        if (hov && dist(hov, P) > reach && !(mx || my)) { wx = tx - P.x; wy = ty - P.y; } else attack = true;
      } else if (!(mx || my) && Math.hypot(cx - P.x, cy - P.y) > 0.35) { wx = cx - P.x; wy = cy - P.y; }
    }
  } else if ((P === lead && input.atk) || (pad && pad.atk) || k.KeyF) { attack = true; aim = getAim(); }
  if (wx || wy) {
    const d = Math.hypot(wx, wy);
    const slowAtk = attack ? 0.55 : 1;
    moveEnt(P, (wx / d) * speed * slowAtk * dt, (wy / d) * speed * slowAtk * dt, P.r);
    P.moving = true; P.dirx = wx / d; P.diry = wy / d; if (!attack) faceTo(P, wx, wy);
  }
  if (attack && G.floor) basicAttack(aim);
}
/** Followers stand up again after a while; they are too stubborn for anything else. */
function spawnCompany() {
  if (P !== lead) return as(lead, spawnCompany);
  G.minions = G.minions.filter((m) => !m.ally);
  (P.comp || []).forEach((id, i) => {
    const f = FOLLOWERS[id], hp = P.maxHp * f.hp, a = (i / 3) * TAU + 2;
    let x = P.x + Math.cos(a) * 1.1, y = P.y + Math.sin(a) * 1.1; if (!canStand(x, y, 0.25)) { x = P.x; y = P.y; }
    G.minions.push({ own: P, ally: id, f, i, type: 'ally', def: { range: f.range, rate: f.rate, speed: f.speed, shot: f.shot, taunt: f.taunt }, x, y, r: 0.3, hp, maxHp: hp, dmg: P.dmg * f.dmg, life: 1e9, cd: 0, t: rnd() * 9, flash: 0, face: 1, atk: 0, healT: 4, sayT: 0, say: '' });
  });
  G.banterT = 14 + rnd() * 20;
}
function banter(boss) {
  const up = G.minions.filter((m) => m.ally && !(m.downT > 0)); if (!up.length || (!boss && G.minions.some((m) => m.sayT > 0))) return;
  const open = G.map.wild || !G.floor, duo = !boss && rnd() < 0.45 && TALES.DUOS.filter((d) => !(open && d.under) && up.some((m) => m.ally === d.a) && up.some((m) => m.ally === d.b));
  if (duo && duo.length) {
    const d = duo[Math.floor(rnd() * duo.length)], say = (id, o) => { const m = G.minions.find((x) => x.ally === id && !(x.downT > 0)); if (m) { m.say = L(o); m.sayT = 3.4; } };
    say(d.a, d.say); G.sched.push({ own: P, t: 2.6, fn: () => say(d.b, d.reply) }); G.banterT = 34 + rnd() * 40; return;
  }
  const m = up[Math.floor(rnd() * up.length)];
  const lines = m.f.lines.filter((x) => !(open && m.f.under && m.f.under.includes(m.f.lines.indexOf(x))));
  m.say = L(boss ? m.f.boss : lines[Math.floor(rnd() * lines.length)]); m.sayT = 3.6; G.banterT = 30 + rnd() * 40;
}
export function hire(id) {
  const f = FOLLOWERS[id]; if (!f || !canHire(id)) return sfx('no');
  if (!P.owned.includes(id)) { if (P.gold < f.cost) { sfx('no'); return ui.toast(tr('nogold')); } P.gold -= f.cost; P.owned.push(id); }
  if (P.comp.includes(id)) P.comp = P.comp.filter((x) => x !== id);
  else if (P.comp.length >= MAX_COMPANY) { sfx('no'); return ui.toast(tr('comp_full')); }
  else P.comp.push(id);
  sfx('item'); spawnCompany(); save();
}
export const canHire = (id) => { const f = FOLLOWERS[id]; return (f.need == null || P.acts >= f.need) && (!f.quest || P.qd.includes(f.quest)); };

// ------------------------------------------------------------------ side quests
const mobName = (m) => ENEMIES[m].name;
export const qdef = (id) => questDef(id, mobName);
/** What hangs on the board of this village: open jobs, running ones, and always one bounty. */
export function boardList() {
  if (!P.bid) { const a = Math.min(P.acts, 4), mobs = ACTS[a].mobs; P.bid = 'b:' + mobs[Math.floor(rnd() * mobs.length)] + ':' + (15 + 5 * Math.floor(rnd() * 4)) + ':' + a; }
  const here = P.town || 0, open = QUESTS.filter((x) => x.town === here && P.acts >= x.act && P.q[x.id] == null && !P.qd.includes(x.id)).map((x) => x.id);
  return { active: Object.keys(P.q), open: P.q[P.bid] == null ? [...open, P.bid] : open };
}
export function qTake(id) { if (P.q[id] != null || !qdef(id)) return; P.q[id] = 0; countRescued(); sfx('item'); if (id === 'hens') spawnHens(); save(); }
/** Whoever is already home counts, no matter when the quest was accepted. */
function countRescued() { for (const id in P.q) { const d = qdef(id); if (d && d.ev === 'rescue') P.q[id] = Math.max(P.q[id], rescueOf(d).filter((i) => P.saved.includes(i)).length); } }
function qEvent(ev, of) {
  for (const id in P.q) {
    const d = qdef(id); if (!d || d.ev !== ev || P.q[id] >= d.n || (d.of != null && d.of !== of) || (ev === 'rescue' && !rescueOf(d).includes(of))) continue;
    P.q[id]++; const n = P.q[id];
    if (n >= d.n) { ui.toast('✅ ' + L(d.title) + ' – ' + tr('q_ready')); sfx('skill'); } else if (d.n <= 6 || n % 5 === 0) ui.toast(d.icon + ' ' + L(d.title) + ' ' + n + ' / ' + d.n);
  }
}
export function qClaim(id) {
  const d = qdef(id); if (!d || !(P.q[id] >= d.n)) return;
  delete P.q[id]; const r = d.rew;
  if (id === P.bid) { P.bid = null; P.bounties++; } else P.qd.push(id);
  earn(r.gold); for (const h of heroes()) { if (r.point && !h.guest) h.points += r.point; if (r.potions) h.potions = Math.max(h.potions, r.potions); }
  if (r.item) { const it = rollItem(rnd, Math.round(tierOf(Math.max(1, P.maxFloor))), P.cls, { minRar: r.item, luck: 0.5 }); P.inv.push(it); ui.loot(it); }
  gainXp(20 * xpScale(Math.max(1, P.maxFloor)) * 3); sfx('win'); ui.dirty = true; save();
  return d;
}
function spawnHens() { if (G.floor || P.town || P.q.hens == null) return; for (let i = P.q.hens; i < 5; i++) { let x, y, k = 0; do { x = 3 + rnd() * 18; y = 5 + rnd() * 12; } while (!canStand(x, y, 0.4) && k++ < 50); G.props.push({ kind: 'hen', x, y, face: 1, t: rnd() * 3, a: rnd() * TAU }); } }
function updateHen(p, d, dt) {
  p.t -= dt; let a = p.a, sp = 0;
  if (d < 2.8) { a = Math.atan2(p.y - P.y, p.x - P.x) + Math.sin(G.t * 5 + p.a) * 0.7; sp = 3.0; } else if (p.t < 0) { p.t = 1 + rnd() * 2; p.a = rnd() * TAU; } else if (p.t < 0.8) sp = 1.1;
  p.run = sp > 0; if (sp) { const ox = p.x, oy = p.y; moveEnt(p, Math.cos(a) * sp * dt, Math.sin(a) * sp * dt, 0.25); if (Math.abs(p.x - ox) > 0.001 || Math.abs(p.y - oy) > 0.001) faceTo(p, p.x - ox, p.y - oy); }
  if (d < 0.75) { p.gone = true; sfx('item'); burst(p.x, p.y, '#efe6d6', 14, false); text(p.x, p.y, tr('cluck'), '#ffffff'); qEvent('hen'); save(); }
}
function openCage(p) {
  lockGame(actOfFloor(G.floor), (ok) => {
    if (ok) {
      p.open = true; const i = p.v; if (!P.saved.includes(i)) P.saved.push(i);
      flash(p.x, p.y, 240, '#ffe9a0', 0.6); burst(p.x, p.y, '#ffe9a0', 16); gainXp(40 * xpScale(G.floor)); dropGold(p.x, p.y, 8); save();
      ui.dialog([{ who: 'v' + i, ...PEOPLE[i].free }], () => { qEvent('rescue', i); ui.toast('🏠 ' + tr('saved_n', { n: P.saved.length, m: PEOPLE.length })); });
    } else if (ok === false) { ui.toast('📎 ' + tr('lock_noise')); ambush(p, 3); }
  });
}
function ambush(p, n, tag) {
  const mobs = ACTS[actOfFloor(G.floor)].mobs;
  for (let i = 0; i < n; i++) for (let k = 0; k < 12; k++) {
    const a = rnd() * TAU, r = 2.4 + rnd() * 2.2, x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r; if (!canStand(x, y, 0.35) || dist({ x, y }, P) < 1.2) continue;
    const e = mkEnemy(mobs[Math.floor(rnd() * Math.min(mobs.length, 4))], x, y, tag === 3 && i === 0); e.awake = true; e.stunT = 0.5; e.wag = tag ? 1 : 0; G.enemies.push(e); burst(x, y, '#b78cff', 5, false); break;
  }
  sfx('boss');
}
function updateWagon(p) {
  if (!p.wave || p.done || G.enemies.some((e) => e.wag && !e.dead)) return;
  if (p.wave < 3) { p.wave++; ui.banner(tr('wave', { n: p.wave }), ''); ambush(p, 4 + p.wave, p.wave); return; }
  p.done = true; sfx('win'); flash(p.x, p.y, 260, '#ffd84d', 0.6); dropItem(p.x + 0.7, p.y + 0.7, { minRar: 1, luck: 0.6 }); for (let i = 0; i < 6; i++) dropGold(p.x, p.y, 2.5); drop('potion', p.x + 0.5, p.y);
  ui.toast('🛒 ' + tr('wagon_done')); qEvent('wagon'); save();
}
function goFishing(p) {
  fishGame((ok) => {
    if (ok == null) return;
    if (!ok) return ui.toast('🎣 ' + tr('fish_lost'));
    const k = rnd();
    if (k < 0.68) { heal(P.maxHp * 0.1); P.gold += 5 + 3 * P.acts; ui.toast('🐟 ' + tr('fish' + Math.floor(rnd() * 5))); qEvent('fish'); }
    else if (k < 0.82) ui.toast('🥾 ' + tr('boot' + Math.floor(rnd() * 3)));
    else if (k < 0.93) { P.potions = Math.min(5, P.potions + 1); ui.toast('🧪 ' + tr('fish_potion')); }
    else { const it = rollItem(rnd, Math.round(tierOf(Math.max(1, P.maxFloor))), P.cls, { minRar: 1, luck: 0.5 }); if (P.inv.length < INV_MAX) { P.inv.push(it); ui.loot(it); } ui.toast('✨ ' + tr('fish_item')); }
    ui.dirty = true; save();
  });
}
function playPig() {
  const stake = 20 + 20 * P.acts; if (P.gold < stake) { sfx('no'); return ui.toast(tr('nogold')); }
  pigGame((won) => { if (won == null) return; if (won) { P.gold += stake; sfx('win'); ui.toast('🎲 ' + tr('pig_won', { n: stake })); qEvent('pig'); } else { P.gold -= stake; sfx('no'); ui.toast('🎲 ' + tr('pig_lost', { n: stake })); } save(); });
}
function updateMinion(m, dt) {
  if (m.ally) {
    m.sayT -= dt;
    if (m.downT > 0) { m.downT -= dt; if (m.downT <= 0) { m.hp = m.maxHp * 0.6; ring(m.x, m.y, 1, '#7ee58a'); } if (dist(m, P) > 11) { m.x = P.x; m.y = P.y; } return; }
    m.hp = Math.min(m.maxHp, m.hp + m.maxHp * 0.02 * dt);
    if (m.f.heals) { m.healT -= dt; if (m.healT <= 0 && P.hp < P.maxHp * 0.65 && !P.dead) { m.healT = 7; heal(P.maxHp * 0.12); ring(P.x, P.y, 1.2, '#7ee58a', 0.5); text(P.x, P.y, '+' + Math.round(P.maxHp * 0.12), '#7ee58a'); } }
    m.mv = Math.hypot(m.x - (m.px ?? m.x), m.y - (m.py ?? m.y)) > 0.004; m.px = m.x; m.py = m.y;
  }
  if (m.aura) { m.at = (m.at || 0) - dt; if (m.at <= 0) { m.at = 1; ring(m.x, m.y, 2.4, EL[m.aura], 0.5); for (const e of G.enemies) if (!e.dead && dist(e, m) < 2.4 + e.r) applyEl(e, m.aura, P.dmg); } }
  m.t += dt; m.life -= dt; m.cd -= dt; m.flash = Math.max(0, m.flash - dt * 5); m.atk = Math.max(0, m.atk - dt * 4);
  if (dist(m, P) > 11 || (m.jam >= 4 && stepsTo(m, P.x, P.y) > 4)) { m.x = P.x; m.y = P.y; m.jam = 0; }
  freeBody(m);
  // never lose the hero over a fight: too far behind, they break off and catch up first
  const way = stepsTo(m, P.x, P.y); if (way > 10 || way < 0) m.back = 1; else if (way < 5) m.back = 0;
  let tgt = null, bd = 7.5; const F = fieldTo(m.x, m.y);
  for (const e of G.enemies) { if (m.back || e.dead || e.def.prop || !e.awake) continue; const d = dist(e, m); if (d >= bd) continue; const w = F[Math.floor(e.y) * G.map.w + Math.floor(e.x)]; if (w >= 0 && w <= 12) { bd = d; tgt = e; } }
  if (tgt) {
    if (bd > m.def.range + tgt.r - 0.3 || (bd > 1.5 && !los(m.x, m.y, tgt.x, tgt.y))) nav(m, tgt.x, tgt.y, m.def.speed, dt);
    else if (m.cd <= 0) { m.cd = m.def.rate; m.atk = 1; faceTo(m, tgt.x - m.x, tgt.y - m.y); if (m.def.shot) { const a = Math.atan2(tgt.y - m.y, tgt.x - m.x); G.shots.push({ own: P, x: m.x, y: m.y, vx: Math.cos(a) * 11, vy: Math.sin(a) * 11, r: 0.16, dmg: m.dmg, side: 'p', life: 0.75, pierce: 0, explode: m.ally ? m.f.explode || 0 : 0, color: m.ally ? m.f.color : '#f4f0e0', vis: m.ally ? m.f.shot : 'bone', el: m.ally ? m.f.el : undefined, elc: 0.35, hit: new Set() }); sfx('shoot'); } else { hitEnemy(tgt, m.dmg, { dot: true, fx: m.x, fy: m.y, knock: 0.2 }); if (m.ally && m.f.el && rnd() < 0.3) applyEl(tgt, m.f.el, m.dmg); } }
  } else if (dist(m, P) > (m.ally ? 1.5 + m.i * 0.6 : 2.2) || way > 5) nav(m, P.x, P.y, m.def.speed * (m.back ? 1.45 : 1.15), dt);
}
function updateShots(dt) {
  for (const s of G.shots) as(mate && s.own === mate ? mate : lead, () => {
    s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
    if (!walk(s.x, s.y)) s.life = -1;
    if (s.side === 'p') {
      for (const e of G.enemies) {
        if (e.dead || s.hit.has(e) || Math.hypot(e.x - s.x, e.y - s.y) > s.r + e.r) continue;
        s.hit.add(e);
        if (s.explode) { s.life = -1; break; }
        hitEnemy(e, s.dmg, { knock: 0.2, fx: s.x - s.vx, fy: s.y - s.vy, stun: s.stun, el: s.el && rnd() < (s.elc ?? 1) ? s.el : undefined });
        if (s.pierce-- <= 0) { s.life = -2; break; }
      }
      if (s.life === -1 && s.explode) { novaAt(s.x - s.vx * dt, s.y - s.vy * dt, s.explode, s.dmg, { color: s.color, el: s.el, knock: 0.9 }); shake(0.25); burst(s.x, s.y, s.color, 12); flash(s.x, s.y, 200, s.color, 0.35); }
      else if (s.life === -1) burst(s.x - s.vx * dt, s.y - s.vy * dt, s.color, 3, false);
    } else {
      const hit = heroes().find((h) => !h.dead && Math.hypot(h.x - s.x, h.y - s.y) < s.r + h.r);
      if (hit) { as(hit, () => hurtPlayer(s.dmg, s)); s.life = -2; }
      else for (const m of G.minions) if (!(m.downT > 0) && Math.hypot(m.x - s.x, m.y - s.y) < s.r + m.r) { m.hp -= s.dmg; m.flash = 1; s.life = -2; break; }
    }
  });
  G.shots = G.shots.filter((s) => s.life > 0);
}
function updateZones(dt) {
  for (const z of G.zones) as(mate && z.own === mate ? mate : lead, () => {
    z.t += dt; z.tick -= dt;
    if (z.vis === 'stars' && rnd() < dt * 14) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * z.r; { const fx = z.x + Math.cos(a) * r, fy = z.y + Math.sin(a) * r; G.fx.push({ k: 'fall', x: fx, y: fy, t: 0, dur: 0.35, color: '#ff8a3a' }); G.sched.push({ own: P, t: 0.33, fn: () => { flash(fx, fy, 90, '#ff8a3a', 0.2); burst(fx, fy, '#ff8a3a', 3, false); } }); } }
    if (z.tick <= 0) { z.tick = 0.5; for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - z.x, e.y - z.y) < z.r + e.r) hitEnemy(e, z.dmg, { dot: true, slow: z.slow ? 0.8 : 0, stun: z.root && !z.rooted ? z.root : 0, knock: 0, el: z.el, col: z.el ? EL[z.el] : undefined, fx: z.x, fy: z.y }); z.rooted = 1; }
  });
  G.zones = G.zones.filter((z) => z.t < z.dur);
  for (const w of G.warns) {
    w.t += dt;
    if (w.t >= w.delay && w.friendly) continue;
    if (w.t >= w.delay) {
      ring(w.x, w.y, w.r, '#ff4a4a', 0.3); burst(w.x, w.y, '#ff6a4a', 8, false); flash(w.x, w.y, w.r * 110, '#ff5a3a', 0.25);
      for (const h of heroes()) if (Math.hypot(h.x - w.x, h.y - w.y) < w.r + 0.1) as(h, () => hurtPlayer(w.dmg, w));
      for (const m of G.minions) if (Math.hypot(m.x - w.x, m.y - w.y) < w.r) { m.hp -= w.dmg; m.flash = 1; }
    }
  }
  G.warns = G.warns.filter((w) => w.t < w.delay);
}
function updatePickups(dt) {
  for (const p of G.pickups) as(taker(p), () => pickup(p, dt));
  G.pickups = G.pickups.filter((p) => !p.got);
}
/** The nearest hero, but healing goes to somebody who can use it. */
function taker(p) {
  if (!mate) return lead;
  const use = p.kind === 'potion' ? (h) => h.potions < POTION_MAX : p.kind === 'heart' ? (h) => h.hp < h.maxHp : null, h = nearHero(p), o = other(h);
  return use && !use(h) && !o.dead && use(o) ? o : h;
}
function pickup(p, dt) {
    p.t += dt;
    if (p.t < 0.35) { const k = p.t / 0.35; p.x += (p.tx - p.x) * Math.min(1, dt * 12); p.y += (p.ty - p.y) * Math.min(1, dt * 12); p.z = Math.sin(k * Math.PI) * 18; return; }
    if (!p.down) { p.down = 1; p.x = p.tx; p.y = p.ty; } // land exactly on the spot that was checked, never in a wall
    p.z = 0;
    const d = dist(p, P);
    const magnet = p.kind === 'gold' || (p.kind === 'heart' && P.hp < P.maxHp) || (p.kind === 'potion' && P.potions < POTION_MAX);
    if (magnet && d < 2.6) { p.x += ((P.x - p.x) / d) * 9 * dt; p.y += ((P.y - p.y) / d) * 9 * dt; }
    if (d > 0.6 || P.dead) return;
    if (p.kind === 'gold') { earn(p.val); sfx('gold'); text(P.x, P.y, '+' + p.val, '#ffd84d'); p.got = 1; }
    else if (p.kind === 'heart') { if (P.hp < P.maxHp) { heal(P.maxHp * 0.2); sfx('potion'); p.got = 1; } }
    else if (p.kind === 'potion') { if (P.potions < POTION_MAX) { P.potions++; sfx('potion'); p.got = 1; ui.toast('🧪 ' + tr('gotpotion')); } }
    else if (p.kind === 'item') {
      // a weapon goes to whoever can wield it, everything else to whoever picks it up; a full bag passes it on
      const o = other(P), room = (h) => h && h.inv.length < INV_MAX, own = o && p.item.slot === 'weapon' && p.item.cls === o.cls && p.item.cls !== P.cls && room(o) ? o : room(P) ? P : room(o) ? o : null;
      if (own) as(own, () => { P.inv.push(p.item); p.got = 1; sfx('item'); ui.loot(p.item, mate ? (P === mate ? 2 : 1) : 0); ui.dirty = true; });
      else if (!p.warned || G.t - p.warned > 3) { p.warned = G.t; ui.toast('🎒 ' + tr('bagfull')); }
    }
}
const USABLE = (p) => p.kind === 'npc' || p.kind === 'well' || p.kind === 'way' || p.kind === 'stairs' || p.kind === 'portal' || p.kind === 'cart' || p.kind === 'board' || p.kind === 'pond' || (p.kind === 'camp' && !p.used) || (p.kind === 'cage' && !p.open) || (p.kind === 'wagon' && !p.wave);
function updateProps(dt) {
  for (const p of G.props) as(nearHero(p), () => touchProp(p, dt));
  if (G.props.some((p) => p.gone)) G.props = G.props.filter((p) => !p.gone);
  for (const h of heroes()) { h.near = null; let nd = 1.7; if (!h.dead) for (const p of G.props) { const d = dist(p, h); if (d < nd && USABLE(p)) { nd = d; h.near = p; } } }
  G.near = lead.near || (mate && mate.near) || null;
}
function touchProp(p, dt) {
    const d = dist(p, P);
    if (p.kind === 'hen') return updateHen(p, d, dt);
    if (p.kind === 'wagon') updateWagon(p);
    if (p.kind === 'herb' && d < 0.9) { p.gone = true; sfx('item'); heal(P.maxHp * 0.1); burst(p.x, p.y, '#8fe04a', 8); qEvent('herb'); }
    if (p.kind === 'relic' && d < 0.9) { p.gone = true; sfx('win'); flash(p.x, p.y, 260, '#ffd070', 0.6); burst(p.x, p.y, '#ffd070', 18); qEvent('relic', actOfFloor(G.floor)); save(); }
    if (p.kind === 'chest' && p.cursed && !p.open && rnd() < 0.06) G.fx.push({ k: 'p', x: p.x + (rnd() - 0.5) * 0.5, y: p.y + (rnd() - 0.5) * 0.5, z: 10 + rnd() * 14, vx: 0, vy: 0, vz: 22, t: 0, dur: 0.8, color: EL.curse, size: 2 + rnd() * 2, float: 1, glow: 1 });
    if (p.kind === 'chest' && p.cursed && !p.open && d < 1) { // of course it was a trap
      const mobs = ACTS[actOfFloor(G.floor)].mobs, n = 5 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) { const a = (i / n) * TAU, ex = p.x + Math.cos(a) * 2.2, ey = p.y + Math.sin(a) * 2.2; if (!canStand(ex, ey, 0.3)) continue; const e = mkEnemy(mobs[Math.floor(rnd() * Math.min(mobs.length, 4))], ex, ey, i === 0); e.awake = true; e.stunT = 0.6; G.enemies.push(e); burst(ex, ey, EL.curse, 6, false); }
      ring(p.x, p.y, 2.6, EL.curse, 0.5); flash(p.x, p.y, 220, EL.curse, 0.5); shake(0.3); sfx('boss'); ui.toast('☠️ ' + tr('trap' + Math.floor(rnd() * 4)));
      dropItem(p.x, p.y, { minRar: 1, luck: 0.5 });
    }
    if (p.kind === 'chest' && !p.open && d < 1) { p.open = true; sfx('chest'); burst(p.x, p.y, '#ffd84d', 12); flash(p.x, p.y, 150, '#ffd84d', 0.4); dropItem(p.x, p.y, { luck: 0.3 }); for (let i = 0; i < 4; i++) dropGold(p.x, p.y, 1.5); if (rnd() < 0.3) drop('potion', p.x, p.y); }
    else if (p.kind === 'page' && d < 0.9) { p.gone = true; P.pages.push(pageOfFloor(G.floor)); sfx('item'); save(); ui.page(pageOfFloor(G.floor)); }
    else if (p.kind === 'shrine' && !p.used && d < 1) {
      p.used = true; sfx('chest'); burst(p.x, p.y, '#f7ffb0', 16); flash(p.x, p.y, 260, '#ffe9a0', 0.6);
      const k = Math.floor(rnd() * 3);
      addBuff('shrine', 45, [{ dmg: 0.4 }, { speed: 0.3 }, { regen: 3 }][k]);
      ui.toast('🏮 ' + tr(['shrine_dmg', 'shrine_speed', 'shrine_regen'][k]));
    } else if (p.kind === 'light' && d < 1) {
      p.gone = true; P.acts = Math.max(P.acts, p.act + 1); G.lights = P.acts; sfx('win'); burst(p.x, p.y, p.color, 30); shake(0.4); flash(p.x, p.y, 500, p.color, 1);
      ui.toast('🔥 ' + tr('gotlight', { s: L(STORY.LIGHTS[p.act]) }));
      save();
      if (p.act === 4) G.sched.push({ own: P, t: 1.5, fn: () => ui.story(TALES.ending(P), () => { lead.town = 0; enterTown(); }) });
      else G.props.push({ kind: 'portal', x: p.x, y: p.y });
    }
}
/** A small story this villager wants to tell. Hedda's briefing always comes first. */
export const taleOf = (id) => (id === 'oma' && !P.flags['oma' + Math.min(P.acts, 5)] ? null : TALES.taleFor(P, id));
/** A campfire: wounds close, and somebody says something they would not say in the tunnels. */
function rest(p) {
  const a = actOfFloor(G.floor), lines = [];
  if (!P.flags['note' + a]) { P.flags['note' + a] = 1; lines.push(TALES.NOTES[a]); }
  const talk = TALES.campFor(P); if (talk) { P.flags['c_' + talk.id] = 1; lines.push(...talk.lines); }
  p.used = true; if (!lines.length) lines.push({ who: 'hero', ...TALES.CAMP_LAST });
  ui.dialog(lines, () => { for (const h of heroes()) { if (h.dead) standUp(h, 1); h.hp = h.maxHp; h.res = h.maxRes; h.potions = Math.max(h.potions, 3); as(h, () => addBuff('rest', 120, { dmg: 0.15, regen: 1 })); } for (const m of G.minions) if (m.ally) { m.hp = m.maxHp; m.downT = 0; } flash(p.x, p.y, 300, '#ffb060', 1); burst(p.x, p.y, '#ffb060', 24); sfx('chest'); ui.toast('🔥 ' + tr('rested')); save(); });
}
export function build(id) {
  const b = TALES.BUILDS.find((x) => x.id === id); if (!b || P.built.includes(id)) return null;
  if (P.gold < b.cost) { sfx('no'); ui.toast(tr('nogold')); return null; }
  P.gold -= b.cost; P.built.push(id); for (const h of heroes()) as(h, recalc); if (!P.town) placeBuilds(); sfx('win'); ui.dirty = true; save(); return b;
}
function placeBuilds() { for (const b of TALES.BUILDS) if (P.built.includes(b.id) && !G.props.some((p) => p.id === b.id)) G.props.push({ kind: 'built', id: b.id, x: b.x, y: b.y }); }
/** Out through one of the gates. Asks only if there is a floor to continue on. */
function takeWay(p) {
  if (p.locked) return ui.toast('🔒 ' + tr('way_locked', { s: L(STORY.LIGHTS[p.way - 1]) }));
  const first = p.way * FLOORS_PER_ACT + 1;
  if (P.maxFloor > first && actOfFloor(P.maxFloor) === p.way && P.acts === p.way) { G.way = p.way; ui.open('way'); } else enterFloor(first);
}
export function interact() {
  const p = P.near;
  if (!p || G.paused || P.dead) return;
  sfx('ui');
  const tale = p.kind === 'npc' && taleOf(p.id);
  if (tale) { P.flags['t_' + tale.id] = 1; ui.dialog(tale.lines, () => { sfx('item'); burst(p.x, p.y, '#ffd890', 12); gainXp(6 * xpScale(Math.max(1, P.maxFloor))); save(); }); return; }
  if (p.kind === 'camp') return rest(p);
  if (p.kind === 'well') { if (P.acts < 5) ui.toast('🕳️ ' + tr('well_deep')); else enterFloor(Math.max(CAMPAIGN_FLOORS + 1, P.maxFloor)); }
  else if (p.kind === 'way') takeWay(p);
  else if (p.kind === 'stairs') enterFloor(G.floor + 1);
  else if (p.kind === 'portal') enterTown();
  else if (p.kind === 'cart') { if (P.acts < 2) ui.toast('🛒 ' + tr('cart_closed')); else { P.town = P.town ? 0 : 1; sfx('stairs'); enterTown(); } }
  else if (p.id === 'mara') { if (!P.flags.mara) { P.flags.mara = 1; ui.dialog(TALK.mara, () => ui.open('shop')); } else ui.open('shop'); }
  else if (p.kind === 'board') ui.open('board');
  else if (p.kind === 'pond') goFishing(p);
  else if (p.kind === 'cage') openCage(p);
  else if (p.kind === 'wagon') { p.wave = 1; ui.banner(tr('wave', { n: 1 }), tr('wagon_go')); ambush(p, 5, 1); }
  else if (p.id === 'brakka') { if (!P.flags.brakka) { P.flags.brakka = 1; ui.dialog(TALK.brakka, () => ui.open('company')); } else ui.open('company'); }
  else if (p.id === 'wirt') { if (!P.flags.wirt) { P.flags.wirt = 1; ui.dialog(TALK.wirt, playPig); } else playPig(); }
  else if (p.saved != null) ui.dialog([{ who: p.id, ...PEOPLE[p.saved].home }]);
  else if (p.id === 'oma') { const st = Math.min(P.acts, 5); ui.dialog(STORY.OMA[st], () => { P.flags['oma' + st] = 1; save(); }); }
  else if (p.id === 'krims') { if (!P.flags.krims) { P.flags.krims = 1; ui.dialog(STORY.KRIMS, () => ui.open('shop')); } else ui.open('shop'); }
  else ui.dialog(STORY.TOWN_BOSS[p.id]);
}
export function promptText() {
  const p = G.near; if (!p) return '';
  if (p.kind === 'well') return '🕳️ ' + tr(P.acts < 5 ? 'p_well0' : 'p_well');
  if (p.kind === 'way') return (p.locked ? '🔒' : WAYS[p.way].icon) + ' ' + L(WAYS[p.way].name) + ': ' + L(WILDS[p.way].name);
  if (p.kind === 'stairs') return '⬇️ ' + tr('p_stairs');
  if (p.kind === 'portal') return '🏠 ' + tr('p_portal');
  if (p.kind === 'cart') return '🛒 ' + tr(P.town ? 'p_cart0' : 'p_cart1');
  if (p.kind === 'board') return '📌 ' + tr('p_board');
  if (p.kind === 'camp') return '🔥 ' + tr('p_camp');
  if (p.kind === 'npc' && taleOf(p.id)) return '✦ ' + L(STORY.NPCS[p.id]) + ' ' + tr('p_tale');
  if (p.kind === 'pond') return '🎣 ' + tr('p_pond');
  if (p.kind === 'cage') return '🔓 ' + tr('p_cage', { s: L(STORY.NPCS[p.who]) });
  if (p.kind === 'wagon') return '🛒 ' + tr('p_wagon');
  if (p.id === 'wirt') return '🎲 ' + tr('p_pig', { n: 20 + 20 * P.acts });
  return '💬 ' + L(STORY.NPCS[p.id]);
}
export function questText() {
  if (!G.floor) {
    const st = Math.min(P.acts, 5);
    if (!P.flags['oma' + st]) return tr(P.town ? 'q_oma1' : 'q_oma');
    if (st >= 5) return tr('q_endless');
    return WAYS[st].town === (P.town || 0) ? L(WAYS[st].to) + ': ' + L(ACTS[st].name) : tr(P.town ? 'q_ride0' : 'q_ride1');
  }
  if (G.props.some((p) => p.kind === 'light')) return tr('q_light');
  if (G.boss && !G.boss.dead) return tr('q_boss', { s: L(G.boss.def.short) });
  if (G.map.boss) return G.props.some((p) => p.kind === 'stairs') ? tr('q_stairs') : tr('q_home');
  return tr('q_stairs');
}

function update(dt) {
  G.t += dt; P.time = (P.time || 0) + dt;
  for (const s of G.sched) { s.t -= dt; if (s.t <= 0) { s.done = 1; as(mate && s.own === mate ? mate : lead, s.fn); } }
  if (G.sched.some((s) => s.done)) G.sched = G.sched.filter((s) => !s.done);
  G.streakT -= dt;
  for (const h of heroes()) as(h, () => { const ox = h.x, oy = h.y; updatePlayer(dt); if (mate) leash(h, ox, oy, dt); });
  G.flowT -= dt; if (G.flowT <= 0) { G.flowT = 0.2; reveal(); }
  for (const e of G.enemies) { if (e.dead) continue; const h = preyOf(e); if (e.awake || dist(e, h) < 12) as(h, () => updateEnemy(e, dt)); }
  // keep enemies from stacking
  const act = G.enemies.filter((e) => e.awake && !e.dead && e.ai !== 'none');
  for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) {
    const a = act[i], b = act[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = (a.r + b.r) * 0.85;
    if (d < min && d > 0.001 && !(a.slim > 0) && !(b.slim > 0)) {
      const p = ((min - d) / d) * 0.5; if (!a.boss) moveEnt(a, -dx * p, -dy * p, bodyR(a)); if (!b.boss) moveEnt(b, dx * p, dy * p, bodyR(b));
      // a body thrown into another one knocks it over too
      const ka = Math.hypot(a.kx, a.ky), kb = Math.hypot(b.kx, b.ky);
      if (ka > 5 && kb < ka * 0.5 && !b.boss) { b.kx += a.kx * 0.55; b.ky += a.ky * 0.55; b.stag = Math.max(b.stag || 0, 0.3); b.sq = 1; a.kx *= 0.6; a.ky *= 0.6; }
      else if (kb > 5 && ka < kb * 0.5 && !a.boss) { a.kx += b.kx * 0.55; a.ky += b.ky * 0.55; a.stag = Math.max(a.stag || 0, 0.3); a.sq = 1; b.kx *= 0.6; b.ky *= 0.6; }
    }
  }
  for (const e of G.enemies) if (!e.dead && e.hp <= 0) as(mate && e.by === mate ? mate : lead, () => kill(e));
  G.enemies = G.enemies.filter((e) => !e.dead);
  for (const m of G.minions) as(mate && (m.own === mate || lead.dead) && !mate.dead ? mate : lead, () => updateMinion(m, dt));
  for (const m of G.minions) if (m.ally && m.hp <= 0) { m.hp = 1; m.downT = 12; burst(m.x, m.y, '#ffffff', 6, false); ui.toast('💫 ' + tr('ally_down', { s: L(m.f.name) })); }
  G.banterT = (G.banterT ?? 20) - dt; if (G.banterT <= 0) banter();
  for (const m of G.minions) if (m.hp <= 0 || m.life <= 0) { burst(m.x, m.y, '#ffffff', 6, false); if (m.boom) { novaAt(m.x, m.y, 1.9, m.dmg * m.boom, { color: '#fff7d6', knock: 1 }); sfx('poof'); } }
  G.minions = G.minions.filter((m) => m.hp > 0 && m.life > 0);
  updateShots(dt); updateZones(dt); updatePickups(dt); updateProps(dt); updateCorpses(dt);
  for (const f of G.fx) { f.t += dt; if (f.k === 'p') { f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; if (!f.float) f.vz -= 220 * dt; if (f.z < 0) { f.z = 0; f.vz *= -0.4; } } }
  G.fx = G.fx.filter((f) => f.t < f.dur);
  for (const f of G.flashes) f.t += dt;
  if (G.flashes.length) G.flashes = G.flashes.filter((f) => f.t < f.dur);
  G.hurtFlash = Math.max(0, (G.hurtFlash || 0) - dt * 2.5);
  for (const t of G.texts) t.t += dt;
  G.texts = G.texts.filter((t) => t.t < 0.9);
  G.saveT += dt; if (G.saveT > 20) { G.saveT = 0; save(); }
}

// ------------------------------------------------------------------ render
const camAt = () => { const x = G.cam.x / 32, y = G.cam.y / 16; return [(x + y) / 2, (y - x) / 2]; };
/** Between both heroes, and further away the further they are apart. */
function moveCamera(dt) {
  const up = heroes().filter((h) => !h.dead), at = (up.length ? up : heroes()).map((h) => S.iso(h.x, h.y));
  const px = at.reduce((a, q) => a + q[0], 0) / at.length, py = at.reduce((a, q) => a + q[1], 0) / at.length;
  let z = G.zoomBase;
  if (mate) { z *= 0.94; if (at.length > 1) z = Math.max(G.zoomBase * 0.62, Math.min(z, (W * 0.72) / (Math.abs(at[0][0] - at[1][0]) + 1), (H * 0.56) / (Math.abs(at[0][1] - at[1][1]) + 1))); }
  G.zoom += (z - G.zoom) * Math.min(1, dt * 4); if (Math.abs(z - G.zoom) < 0.002) G.zoom = z;
  G.cam.x += (px - G.cam.x) * Math.min(1, dt * 9); G.cam.y += (py - G.cam.y) * Math.min(1, dt * 9);
}
function toWorld(sx, sy) {
  const x = (sx - W / 2) / G.zoom + G.cam.x, y = (sy - H / 2 - 20) / G.zoom + G.cam.y;
  return [(x / 32 + y / 16) / 2, (y / 16 - x / 32) / 2];
}
const list = [];
function draw(dt) {
  const c = ctx, m = G.map;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = G.map.wild ? S.shade(S.grim(G.pal.f1, 0.8, 0.8), 0.42) : G.pal.bg; c.fillRect(0, 0, W, H);
  moveCamera(dt);
  const sh = G.settings.shake ? G.trauma * G.trauma * 9 : 0;
  c.translate(W / 2 + Math.sin(G.rt * 51) * sh, H / 2 + 20 + Math.sin(G.rt * 67) * sh);
  c.scale(G.zoom, G.zoom); c.translate(-G.cam.x, -G.cam.y);
  const hw = W / 2 / G.zoom + 70, hh = H / 2 / G.zoom + 90;
  const R = Math.ceil(Math.max(hw / 32, hh / 16) / 2) + 3;
  const [cx, cy] = camAt().map(Math.floor);
  const x0 = Math.max(0, cx - R), x1 = Math.min(m.w - 1, cx + R), y0 = Math.max(0, cy - R), y1 = Math.min(m.h - 1, cy + R);
  list.length = 0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * m.w + x;
    if (!G.explored[i]) continue;
    const sx = (x - y) * 32, sy = (x + y) * 16;
    if (Math.abs(sx - G.cam.x) > hw || Math.abs(sy - G.cam.y) > hh) continue;
    if (m.tiles[i]) { const h = ((x * 73856093) ^ (y * 19349663)) >>> 0; c.drawImage(G.tiles.floor[h % 9 === 0 ? 2 : h % 13 === 0 ? 3 : G.floor && h % 37 === 0 ? 4 : G.floor && !m.wild && h % 43 === 0 ? 5 : (x + y) & 1], sx - 33, sy - 1); if (m.road && m.road.has(i)) S.drawRoad(c, sx, sy, h, P.town); }
    else if (G.edge[i]) list.push({ d: x + y + 1, k: 0, x: sx, y: sy, low: G.edge[i] === 2, torch: G.torch[i] });
  }
  // ground decals
  for (const d of G.decals) { const [dx, dy] = S.iso(d.x, d.y); c.globalAlpha = d.a; S.ell(c, dx, dy, d.r * 44, d.r * 21, d.color, null); S.ell(c, dx + d.r * 30 * (d.s - 0.5), dy + d.r * 16 * (d.s - 0.3), d.r * 15, d.r * 7, d.color, null); c.globalAlpha = 1; }
  for (const z of G.zones) {
    const [zx, zy] = S.iso(z.x, z.y), a = Math.min(1, (z.dur - z.t) * 2) * 0.4;
    c.globalAlpha = a; S.ell(c, zx, zy, z.r * 45, z.r * 22.5, z.vis === 'vines' ? '#2c5a34' : z.vis === 'marbles' ? '#4a5060' : '#ff7a2a', z.vis === 'stars' ? '#ffb060' : 'rgba(255,255,255,0.5)', 2); c.globalAlpha = 1;
    if (z.vis !== 'stars') for (let i = 0; i < 9; i++) { const an = i * 2.4 + (z.vis === 'vines' ? Math.sin(G.t * 2 + i) * 0.2 : 0), rr = z.r * (0.25 + ((i * 37) % 60) / 100); if (z.vis === 'vines') S.poly(c, [zx + Math.cos(an) * rr * 45 - 3, zy + Math.sin(an) * rr * 22, zx + Math.cos(an) * rr * 45 + Math.sin(G.t * 3 + i) * 2, zy + Math.sin(an) * rr * 22 - 11, zx + Math.cos(an) * rr * 45 + 3, zy + Math.sin(an) * rr * 22], '#4a8a3a', S.INK, 1.3); else S.drawStar(c, zx + Math.cos(an) * rr * 45, zy + Math.sin(an) * rr * 22 - 2, 4.5, '#aab2c2', S.INK, 4, i); }
  }
  for (const w of G.warns) {
    const [wx, wy] = S.iso(w.x, w.y), k = w.t / w.delay;
    S.ell(c, wx, wy, w.r * 45, w.r * 22.5, 'rgba(255,60,40,0.2)', '#ff4a3a', 2.5);
    S.ell(c, wx, wy, w.r * 45 * k, w.r * 22.5 * k, 'rgba(255,80,40,0.45)', null);
  }
  for (const f of G.fx) if (f.k === 'ring') { const [fx, fy] = S.iso(f.x, f.y), k = f.t / f.dur; c.globalAlpha = 1 - k; S.ell(c, fx, fy, f.r * 45 * (0.3 + 0.7 * k), f.r * 22.5 * (0.3 + 0.7 * k), null, f.color, 5); c.globalAlpha = 1; }
  for (const p of G.props) if (seen(p.x, p.y)) list.push({ d: p.x + p.y + (p.kind === 'stairs' ? -0.6 : 0), k: 1, o: p });
  for (const e of G.enemies) if (seen(e.x, e.y)) list.push({ d: e.x + e.y, k: 2, o: e });
  for (const mn of G.minions) list.push({ d: mn.x + mn.y, k: 3, o: mn });
  for (const b of G.corpses) if (seen(b.x, b.y)) list.push({ d: b.x + b.y - (b.rest ? 0.8 : 0), k: 7, o: b });
  for (const p of G.pickups) list.push({ d: p.x + p.y, k: 4, o: p });
  for (const s of G.shots) list.push({ d: s.x + s.y, k: 5, o: s });
  for (const h of heroes()) list.push({ d: h.x + h.y, k: 6, o: h });
  list.sort((a, b) => a.d - b.d);
  for (const it of list) {
    if (it.k === 0) {
      if (it.low) c.drawImage(G.tiles.low, it.x - 33, it.y - S.LOW - 1);
      else { c.drawImage(G.tiles.wall, it.x - 33, it.y - S.WH - 1); if (it.torch) { c.save(); c.translate(it.x, it.y + 20); S.drawTorch(c, it.torch, G.t + it.x); c.restore(); } }
      continue;
    }
    if (it.k === 6) { const [px, py] = S.iso(it.o.x, it.o.y); if (mate) playerRing(c, it.o, px, py); as(it.o, () => drawPlayer(c, px, py)); continue; }
    const o = it.o, [sx, sy] = S.iso(o.x, o.y);
    c.save(); c.translate(sx, sy);
    if (it.k === 1) { S.drawProp(c, o, G.t, G); if (o.kind === 'npc' && taleOf(o.id)) S.drawTaleMark(c, G.t + o.x); }
    else if (it.k === 2) drawEnemy(c, o);
    else if (it.k === 3) drawMinion(c, o);
    else if (it.k === 7) drawCorpse(c, o);
    else if (it.k === 4) S.drawPickup(c, o, G.t);
    else { c.translate(0, -16); S.drawShot(c, o, G.t); }
    c.restore();
  }
  // effects on top
  for (const f of G.fx) {
    const k = f.t / f.dur;
    if (f.k === 'p') { const [fx, fy] = S.iso(f.x, f.y); c.globalAlpha = 1 - k; if (f.glow) c.globalCompositeOperation = 'lighter'; if (f.star) S.drawStar(c, fx, fy - f.z, f.size + 1.5, f.color, null); else S.ell(c, fx, fy - f.z, f.size, f.size, f.color, null); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    else if (f.k === 'hit') { const [fx, fy] = S.iso(f.x, f.y), r = (f.big ? 26 : 15) * (0.4 + k * 0.9), ca = Math.cos(f.a), sa = Math.sin(f.a) * 0.5; const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - k; S.poly(c, [fx - ca * r * 1.5, fy - f.z - sa * r * 1.5, fx + ca * r * 1.5, fy - f.z + sa * r * 1.5], null, '#ffffff', f.big ? 4 : 2.5, false); S.poly(c, [fx + sa * r, fy - f.z - ca * r * 0.5, fx - sa * r, fy - f.z + ca * r * 0.5], null, '#fff2c0', f.big ? 3 : 2, false); S.glow(c, fx, fy - f.z, r * 1.2, '#fff2c0', 0.7); c.globalAlpha = 1; c.globalCompositeOperation = op; }
    else if (f.k === 'bolt') { const [ax, ay] = S.iso(f.x, f.y), [bx, by] = S.iso(f.x2, f.y2); c.globalAlpha = 1 - k; S.bolt(c, ax, ay - 22, bx, by - 14, f.color, f.seed, 2); c.globalAlpha = 1; }
    else if (f.k === 'slash') {
      c.globalAlpha = 0.8 * (1 - k); c.beginPath();
      for (let i = 0; i <= 8; i++) { const a = f.a - f.arc / 2 + (f.arc * i) / 8, [ax, ay] = S.iso(f.x + Math.cos(a) * f.range * (0.6 + 0.4 * k), f.y + Math.sin(a) * f.range * (0.6 + 0.4 * k)); c.lineTo(ax, ay - 14); }
      c.globalCompositeOperation = 'lighter'; c.strokeStyle = f.color || '#ffffff'; c.lineWidth = 11 * (1 - k * 0.5); c.lineCap = 'round'; c.stroke(); c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.stroke(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    } else if (f.k === 'fall') { const [fx, fy] = S.iso(f.x, f.y), z = (1 - k) * 160; S.poly(c, [fx + z * 0.3, fy - z - 22, fx, fy - z], null, 'rgba(255,140,50,0.7)', 5, false); S.ell(c, fx, fy - z, 5, 5, f.color, '#ffe9a8', 1.5); }
  }
  lighting(c);
  c.textAlign = 'center';
  for (const t of G.texts) {
    if (t.t < 0) continue;
    const [tx, ty] = S.iso(t.x, t.y), k = t.t / 0.9, pop = t.big ? 1 + Math.max(0, 0.25 - t.t) * 3 : 1;
    c.globalAlpha = k > 0.6 ? 1 - (k - 0.6) / 0.4 : 1;
    c.font = `800 ${Math.round((t.big ? 21 : 14) * pop)}px "Trebuchet MS", "Segoe UI", sans-serif`;
    c.lineWidth = 4; c.strokeStyle = INK; c.strokeText(t.str, tx + t.ox, ty - 46 - k * 34); c.fillStyle = t.color; c.fillText(t.str, tx + t.ox, ty - 46 - k * 34);
  }
  c.globalAlpha = 1;
  G.mapT -= dt; if (G.mapT <= 0) { G.mapT = 0.3; ui.minimap(G, P, mate); }
}
// ------------------------------------------------------------------ lighting
// The scene is drawn fully lit, then covered with darkness that every light source cuts a hole into;
// coloured light is added on top.
let lcv = null, lctx = null;
const LS = 0.5, lights = [];
const L_ = (ix, iy, r, col, a = 1, add = 1) => { lights.push({ x: ix, y: iy, r, col, a, add }); };
function gatherLights() {
  lights.length = 0;
  const hw = W / 2 / G.zoom + 260, hh = H / 2 / G.zoom + 260, near = (x, y) => Math.abs(x - G.cam.x) < hw && Math.abs(y - G.cam.y) < hh;
  const fl = 1 + Math.sin(G.rt * 11) * 0.025 + Math.sin(G.rt * 23) * 0.02;
  const town = !G.floor;
  for (const P of heroes()) {
  const [px, py] = S.iso(P.x, P.y);
  L_(px, py - 22, (town ? 210 : 270) * fl, '#ffb070', 1, mate ? 0.2 : 0.3);
  const wg = S.itemGlow(P.equip.weapon); if (wg && P.equip.weapon.rar >= 2) L_(px + P.face * 24, py - 30, P.equip.weapon.rar === 3 ? 130 : 90, wg, 0.5, 0.45);
  for (const b of P.buffs) if (b.shield && !b.form) L_(px, py - 20, 110, '#9be0ff', 0.5);
  }
  const m = G.map;
  if (!town) {
    const [cx, cy] = camAt().map(Math.floor), R = mate ? 22 : 16;
    for (let y = Math.max(0, cy - R); y <= Math.min(m.h - 1, cy + R); y++) for (let x = Math.max(0, cx - R); x <= Math.min(m.w - 1, cx + R); x++) {
      const i = y * m.w + x, t = G.torch[i];
      if (!t || !G.explored[i]) continue;
      const sx = (x - y) * 32 + t * 19, sy = (x + y) * 16 + 4;
      if (near(sx, sy)) L_(sx, sy, 175 * (1 + Math.sin(G.rt * 9 + i) * 0.05), '#ff9040', 0.85, 0.9);
    }
  }
  for (const p of G.props) {
    if (!seen(p.x, p.y)) continue;
    const [x, y] = S.iso(p.x, p.y); if (!near(x, y)) continue;
    switch (p.kind) {
      case 'portal': L_(x, y - 26, 210 + Math.sin(G.rt * 5) * 10, '#4ab0ff', 1, 1.6); break;
      case 'stairs': L_(x, y, 110, '#8a9aff', 0.6, 0.8); break;
      case 'shrine': if (!p.used) L_(x, y - 16, 150, '#ffd84d', 0.85, 1.2); break;
      case 'camp': L_(x, y - 14, p.used ? 90 : 240 * fl, '#ff9a48', p.used ? 0.4 : 1, 1.2); break;
      case 'page': L_(x, y - 20, 95, '#ffe0a0', 0.7, 0.8); break;
      case 'light': L_(x, y - 30, 260 + Math.sin(G.rt * 6) * 14, p.color, 1, 1.8); break;
      case 'chest': if (!p.open) L_(x, y - 10, 55, '#ffd84d', 0.35, 0.5); break;
      case 'lantern': L_(x, y - 64, 170 + G.lights * 75, '#ffd890', 0.45 + G.lights * 0.11, 0.4 + G.lights * 0.08); break;
      case 'house': L_(x - 33, y - 17, 150, '#ffb040', 0.75, 0.9); break;
      case 'well': L_(x, y - 12, 130, '#8a5aff', 0.7, 1.2); break;
      case 'way': L_(x, y - 34, p.goal ? 210 : 130, p.way === 4 ? '#a8d0ff' : '#ffb060', p.locked ? 0.3 : 0.8, 1); break;
      case 'stall': L_(x, y - 24, 120, '#ffb060', 0.6, 0.6); break;
      case 'npc': if (p.id === 'oma') L_(x + 14, y - 48, 150, '#ffb040', 0.85, 1); else if (p.id === 'krims') L_(x, y - 37, 90, '#ffd84d', 0.6, 0.8); else if (p.id === 'king') L_(x + 22, y - 60, 110, '#b78cff', 0.6, 1); break;
    }
  }
  for (const e of G.enemies) {
    if (e.dead || e.def.prop || !seen(e.x, e.y)) continue;
    const [x, y] = S.iso(e.x, e.y); if (!near(x, y)) continue;
    if (e.boss) L_(x, y - 30, 230, e.def.pcol, e.awake ? 0.85 : 0.5, 1.3);
    else if (e.burnT > 0) L_(x, y - 16, 90, '#ff7a2a', 0.6, 1.1);
    else if (e.elite) L_(x, y - 16, 95, e.mod ? ELITE_MODS[e.mod].col : '#ff7a3a', 0.55, 1);
    else if (e.def.shape === 'puff') L_(x, y - 12, 70, '#ff7a2a', 0.5, 1);
    else if (e.def.shape === 'crystal' || e.def.shape === 'ghost' || e.def.shape === 'cloud') L_(x, y - 18, 75, e.def.shape === 'crystal' ? e.def.color : '#9be8ff', 0.45, 0.9);
    else L_(x, y - 16, 34, '#ffffff', 0.22, 0);
  }
  for (const mn of G.minions) { const [x, y] = S.iso(mn.x, mn.y); L_(x, y - 20, 60, '#7af0c0', 0.4, 0.3); }
  for (const s of G.shots) { const [x, y] = S.iso(s.x, s.y); if (near(x, y)) L_(x, y - 16, s.side === 'p' ? (s.explode ? 120 : 75) : 60, s.color, 0.7, 1.4); }
  for (const p of G.pickups) { const [x, y] = S.iso(p.x, p.y); if (!near(x, y)) continue; if (p.kind === 'item') L_(x, y - 12, 80, p.color, 0.7, 1.2); else if (p.kind === 'gold') L_(x, y - 8, 28, '#ffd84d', 0.35, 0.5); else L_(x, y - 8, 42, '#ff2a4a', 0.5, 0.9); }
  for (const z of G.zones) { const [x, y] = S.iso(z.x, z.y); L_(x, y, z.r * 62, z.vis === 'vines' ? '#5ad06a' : z.vis === 'marbles' ? '#aab2c2' : '#ff7a2a', 0.5, z.vis === 'stars' ? 1.4 : 0.6); }
  for (const w of G.warns) { const [x, y] = S.iso(w.x, w.y); L_(x, y, w.r * 70, '#ff3a2a', 0.3 + 0.4 * (w.t / w.delay), 1.2); }
  for (const f of G.flashes) { const [x, y] = S.iso(f.x, f.y), k = 1 - f.t / f.dur; L_(x, y - 14, f.r * (0.6 + 0.4 * k), f.color, k, 2.2 * k); }
}
function lighting(c) {
  gatherLights();
  const lost = heroes().every((h) => h.dead);
  if (cvs.classList.contains('dead') !== lost) cvs.classList.toggle('dead', lost);
  const lw = Math.ceil(W * LS), lh = Math.ceil(H * LS);
  if (!lcv) { lcv = document.createElement('canvas'); lctx = lcv.getContext('2d'); }
  if (lcv.width !== lw || lcv.height !== lh) { lcv.width = lw; lcv.height = lh; }
  const l = lctx, town = !G.floor;
  const sky = G.map.sky, amb = town ? 0.66 - G.lights * 0.075 : sky ? sky[1] : 0.84;
  l.globalCompositeOperation = 'source-over'; l.clearRect(0, 0, lw, lh);
  l.fillStyle = town ? `rgba(8,10,28,${amb})` : sky ? `rgba(${sky[0]},${amb})` : `rgba(4,3,10,${amb})`; l.fillRect(0, 0, lw, lh);
  if (sky) for (let i = 0; i < 4; i++) { // cloud shadows drifting over the land
    const cw = 900, cx = ((i * 520 + G.rt * 16 - G.cam.x) % 2080 + 2080) % 2080 - 500, cy = ((i * 397 - G.cam.y) % 1300 + 1300) % 1300 - 300, x = cx * LS, y = cy * LS, r = cw * 0.5 * LS;
    const g = l.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${sky[0]},0.26)`); g.addColorStop(0.6, `rgba(${sky[0]},0.16)`); g.addColorStop(1, `rgba(${sky[0]},0)`); l.fillStyle = g; l.fillRect(x - r, y - r, r * 2, r * 2);
  }
  l.globalCompositeOperation = 'destination-out';
  const X = (ix) => (ix - G.cam.x) * G.zoom + W / 2, Y = (iy) => (iy - G.cam.y) * G.zoom + H / 2 + 20;
  for (const q of lights) {
    const x = X(q.x) * LS, y = Y(q.y) * LS, r = q.r * G.zoom * LS;
    const g = l.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(0,0,0,${q.a})`); g.addColorStop(0.45, `rgba(0,0,0,${q.a * 0.62})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    l.fillStyle = g; l.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // vignette
  l.globalCompositeOperation = 'source-over';
  const vg = l.createRadialGradient(lw / 2, lh / 2, Math.min(lw, lh) * 0.35, lw / 2, lh / 2, Math.hypot(lw, lh) * 0.56);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, sky ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.6)'); l.fillStyle = vg; l.fillRect(0, 0, lw, lh);
  c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.drawImage(lcv, 0, 0, W, H);
  c.globalCompositeOperation = 'lighter';
  for (const q of lights) {
    if (!q.add) continue;
    const x = X(q.x), y = Y(q.y), r = q.r * G.zoom * 0.8;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, S.rgba(q.col, Math.min(0.5, 0.2 * q.a * q.add) * (sky ? 0.3 : 1))); g.addColorStop(1, S.rgba(q.col, 0));
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  c.globalCompositeOperation = 'source-over';
  if (sky) { // weather, wrapped around the screen and moving with the ground
    const k = sky[2], n = k === 'rain' ? 70 : k === 'snow' ? 80 : 26, t = G.rt;
    for (let i = 0; i < n; i++) {
      const vx = k === 'rain' ? 60 : k === 'dust' ? 40 : Math.sin(i) * 14 + 10, vy = k === 'rain' ? 620 : k === 'snow' ? 55 + (i % 5) * 14 : -6 - (i % 4) * 3;
      const x = (((i * 197.3 + t * vx + Math.sin(t + i) * 10 - G.cam.x * G.zoom) % W) + W) % W, y = (((i * 131.7 + t * vy - G.cam.y * G.zoom) % H) + H) % H;
      if (k === 'rain') { c.strokeStyle = 'rgba(190,215,240,0.32)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 1.6, y - 15); c.stroke(); }
      else { c.fillStyle = k === 'snow' ? 'rgba(255,255,255,0.75)' : k === 'spore' ? 'rgba(220,150,240,0.55)' : k === 'pollen' ? 'rgba(255,240,170,0.5)' : 'rgba(230,220,200,0.35)'; c.beginPath(); c.arc(x, y, k === 'snow' ? 1.3 + (i % 3) * 0.7 : 1.5, 0, TAU); c.fill(); }
    }
  }
  // danger: the screen edges pulse red when health is low or the hero was just hit
  const low = heroes().every((h) => h.dead) ? 0.8 : Math.max(G.hurtFlash * 0.5, heroes().some((h) => !h.dead && h.hp < h.maxHp * 0.35) ? 0.3 + Math.sin(G.rt * 6) * 0.12 : 0);
  if (low > 0.01) { const rg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.hypot(W, H) * 0.55); rg.addColorStop(0, 'rgba(120,0,10,0)'); rg.addColorStop(1, `rgba(150,0,14,${low})`); c.fillStyle = rg; c.fillRect(0, 0, W, H); }
  c.restore();
}
/** With two players everyone stands on a ring of their colour; for the fallen it shows how far the rescue is. */
function playerRing(c, h, px, py) {
  const col = h === lead ? '#ffb040' : '#5ab0ff';
  c.globalAlpha = 0.75; S.ell(c, px, py, 17, 8, null, col, 2.2); c.globalAlpha = 1;
  if (h.dead) { c.lineWidth = 5; c.strokeStyle = 'rgba(10,8,14,0.7)'; c.beginPath(); c.ellipse(px, py, 34, 17, 0, 0, TAU); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#7ee58a'; c.beginPath(); c.ellipse(px, py, 34, 17, 0, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, Math.max(0.02, h.rev || 0))); c.stroke(); }
}
function drawPlayer(c, px, py) {
  c.save(); c.translate(px, py);
  const form = curForm();
  for (const b of P.buffs) if (b.shield && !b.form) { c.globalAlpha = 0.5; S.ell(c, 0, -20, 24, 30, 'rgba(155,224,255,0.25)', '#9be0ff', 3); c.globalAlpha = 1; }
  if (B('invuln') || P.dead) c.globalAlpha = 0.45;
  if (P.hurtT > 0) c.translate(Math.sin(G.rt * 90) * 2, 0);
  if (P.dead) { c.rotate(Math.PI / 2 * 0.9); c.translate(-14, 4); }
  if (P.chillT > 0) S.ell(c, 0, 0, 17, 8, 'rgba(155,224,255,0.2)', '#9be0ff', 2);
  if (P.poisT > 0) S.ell(c, 0, 0, 19, 9, null, '#8fe04a', 2);
  if (P.burnT > 0) { const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; S.glow(c, 0, -18, 28, '#ff7a2a', 0.5); c.globalCompositeOperation = op; }
  if (P.dash && P.dash.roll) { c.translate(0, -16); c.rotate((1 - P.dash.left / 3.2) * TAU * P.face); c.translate(0, 16); }
  const lv = P.lvlT > 0 ? P.lvlT / 1.8 : 0;
  if (lv > 0) { // pillar of fire behind the hero
    const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter';
    const w = 26 * Math.min(1, lv * 2.2) * (1 + Math.sin(G.rt * 40) * 0.08), g = c.createLinearGradient(-w, 0, w, 0);
    g.addColorStop(0, 'rgba(255,150,40,0)'); g.addColorStop(0.5, 'rgba(255,225,150,' + (0.75 * Math.min(1, lv * 1.6)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,150,40,0)');
    c.fillStyle = g; c.fillRect(-w, -620, w * 2, 626);
    S.ell(c, 0, 0, 34 * (1.6 - lv), 16 * (1.6 - lv), 'rgba(255,190,80,' + (0.45 * lv).toFixed(3) + ')', null);
    c.globalCompositeOperation = op;
    const sc = 1 + Math.sin(Math.min(1, (1 - lv) * 3) * Math.PI) * 0.28; c.scale(sc, sc);
  }
  S.drawHero(c, P.cls, { t: G.t, moving: P.moving, face: P.face, atk: P.atk > 0 ? 1 - P.atk : 0, form, gear: P.equip });
  if (lv > 0) { const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, lv * 1.5) * 0.4; S.glow(c, 0, -22, 40, '#ffc850', 0.8); c.globalAlpha = 1; c.globalCompositeOperation = op; }
  c.restore();
}
function hpBar(c, y, k, w, col) { c.fillStyle = INK; c.fillRect(-w / 2 - 1.5, y - 1.5, w + 3, 7); c.fillStyle = '#3a2540'; c.fillRect(-w / 2, y, w, 4); c.fillStyle = col; c.fillRect(-w / 2, y, w * clamp(k, 0, 1), 4); }
/** A corpse is painted once: the creature without any light in it, grey and cold. */
const corpseArt = new Map();
function corpseSprite(shape, color) {
  const k = shape + color; let v = corpseArt.get(k); if (v) return v;
  if (corpseArt.size > 80) corpseArt.clear();
  v = document.createElement('canvas'); v.width = v.height = 192; const c = v.getContext('2d');
  c.translate(96, 140); c.scale(2, 2); S.drawCreature(c, shape, color, 0, {}); c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, 192, 192); // no colour left
  c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(26,20,24,0.62)'; c.fillRect(0, 0, 192, 192); // and no glow
  // cut the outline back out: the fills above covered the whole square
  const o = document.createElement('canvas'); o.width = o.height = 192; const q = o.getContext('2d'); q.translate(96, 140); q.scale(2, 2); S.drawCreature(q, shape, color, 0, {});
  c.globalCompositeOperation = 'destination-in'; c.drawImage(o, 0, 0);
  corpseArt.set(k, v); return v;
}
function drawCorpse(c, b) {
  const a = Math.min(1, (16 - b.t) / 2); c.globalAlpha = a;
  if (b.rest) S.ell(c, 0, 1, 15 * b.sc, 7 * b.sc, 'rgba(60,8,14,0.55)', null); else S.shadow(c, 10 * b.sc);
  c.globalAlpha = a * (b.rest ? 0.72 : 1);
  c.save(); c.translate(0, -b.z); if (b.rest) c.scale(1, 0.6); // flat on the ground
  c.translate(0, -(b.rest ? 4 : 11) * b.sc); c.rotate(b.rot); c.translate(0, 11 * b.sc); c.scale(b.sc * (b.face || 1) * 0.5, b.sc * 0.5);
  c.drawImage(corpseSprite(b.shape, b.color), -96, -140); c.restore(); c.globalAlpha = 1;
}
function drawEnemy(c, e) {
  const d = e.def, sc = e.r / 0.36, mod = e.mod && ELITE_MODS[e.mod];
  if (e.elite) S.ell(c, 0, 0, e.r * 50, e.r * 24, 'rgba(200,40,40,0.25)', mod ? mod.col : '#ffb84d', 2);
  if (e.curseT > 0) S.ell(c, 0, 0, e.r * 40, e.r * 19, 'rgba(120,60,200,0.25)', EL.curse, 1.5);
  if (d.shape !== 'pot') { S.shadow(c, e.r * 34); if (!e.elite) S.ell(c, 0, 0, e.r * 38, e.r * 18, null, e.awake ? 'rgba(255,84,66,0.75)' : 'rgba(255,150,120,0.3)', 1.6); }
  c.save();
  if (d.fly) c.translate(0, -9 + Math.sin(e.t * 4) * 3);
  if (e.state === 'wind') c.translate(e.face * 6, -3);
  if (e.state === 'cwind') c.translate(Math.sin(G.rt * 70) * 2.5, 0);
  const sq = e.sq || 0; c.scale(1 + sq * 0.26, 1 - sq * 0.2);
  if (sq > 0 && e.hx != null) c.translate((e.hx - e.hy) * sq * 5, 0);
  if (e.stag > 0 && !(e.frzT > 0)) { c.translate(0, -11 * sc); c.rotate(Math.sin(G.rt * 26) * 0.22); c.translate(0, 11 * sc); }
  S.drawCreature(c, d.shape, d.color, e.stunT > 0 ? 0 : e.t, { scale: sc, face: e.face });
  if (e.frzT > 0) { c.globalAlpha = 0.62; S.poly(c, [-13 * sc, 0, -15 * sc, -22 * sc, -6 * sc, -37 * sc, 7 * sc, -38 * sc, 15 * sc, -24 * sc, 13 * sc, 0], '#bfeaff', '#eafaff', 1.5); c.globalAlpha = 0.8; S.poly(c, [-8 * sc, -6 * sc, -4 * sc, -30 * sc], null, '#ffffff', 1.5, false); S.poly(c, [4 * sc, -10 * sc, 8 * sc, -26 * sc], null, '#ffffff', 1, false); c.globalAlpha = 1; }
  if (e.burnT > 0) { const op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; S.glow(c, 0, -14 * sc, 22 * sc, '#ff7a2a', 0.5 + Math.sin(G.rt * 18) * 0.15); c.globalCompositeOperation = op; }
  if (e.poisT > 0) { c.globalAlpha = 0.25; S.ell(c, 0, -13 * sc, 12 * sc, 13 * sc, e.poisC, null); c.globalAlpha = 1; }
  if (e.flash > 0) { c.globalAlpha = e.flash * 0.55; S.ell(c, 0, -13 * sc, 13 * sc, 14 * sc, '#ffffff', null); c.globalAlpha = 1; }
  c.restore();
  const top = -34 * sc - (d.fly ? 9 : 0);
  if (e.state === 'cwind') { c.font = '800 20px sans-serif'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = INK; c.strokeText('!', 0, top - 4); c.fillStyle = '#ff5a6e'; c.fillText('!', 0, top - 4); }
  if (e.stunT > 0) for (let i = 0; i < 3; i++) { const a = G.t * 6 + i * 2.1; S.drawStar(c, Math.cos(a) * 12, top + 4 + Math.sin(a) * 4, 4, '#ffe14d', INK, 4); }
  if (e.slowT > 0) S.ell(c, 0, 0, e.r * 34, e.r * 15, null, '#9be0ff', 2);
  if (!e.boss && !d.prop && e.hp < e.maxHp) hpBar(c, top, e.hp / e.maxHp, e.champ ? 56 : e.elite ? 40 : 28, e.elite ? '#ffd84d' : '#ff6b7a');
  if (e.elite && e.awake) { c.font = (e.champ ? '700 12px' : '700 10px') + ' "Trebuchet MS","Segoe UI",sans-serif'; c.textAlign = 'center'; c.lineWidth = 3; c.strokeStyle = INK; const nm = (e.champ ? '☠ ' : '') + (mod ? mod.icon + ' ' : '') + L(d.name); c.strokeText(nm, 0, top - 6); c.fillStyle = mod ? mod.col : '#ffb84d'; c.fillText(nm, 0, top - 6); }
  if (e.curseT > 0) { c.font = '700 11px sans-serif'; c.textAlign = 'center'; c.fillStyle = EL.curse; c.fillText('☠', 12 * sc, top + 8); }
}
function drawMinion(c, m) {
  if (m.ally) {
    const f = m.f, down = m.downT > 0;
    c.save(); if (down) { c.translate(0, -8); c.rotate(-Math.PI / 2 * m.face); c.translate(0, 14); c.globalAlpha = 0.75; }
    if (f.beast) { S.shadow(c, 10); if (m.atk > 0) c.translate(m.face * 5 * m.atk, 0); S.drawCreature(c, f.beast, f.tint, m.t, { scale: 0.8, face: m.face }); }
    else { c.scale(0.94, 0.94); S.drawHero(c, f.look, { pal: S.palOf(m.ally), t: m.t, moving: !down && m.mv, face: m.face, atk: m.atk > 0 ? 1 - m.atk : 0 }); }
    c.restore();
    if (down) { c.font = '700 14px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#ffe14d'; c.fillText('💫 ' + Math.ceil(m.downT), 0, -26); return; }
    if (m.hp < m.maxHp * 0.98) hpBar(c, -56, m.hp / m.maxHp, 26, '#7ee58a');
    if (m.sayT > 0) {
      c.font = '600 12px "Trebuchet MS","Segoe UI",sans-serif'; c.textAlign = 'center';
      const words = m.say.split(' '), ls = ['']; for (const w of words) { const q = ls[ls.length - 1]; if (c.measureText(q + ' ' + w).width > 150 && q) ls.push(w); else ls[ls.length - 1] = q ? q + ' ' + w : w; }
      const w = Math.max(...ls.map((s) => c.measureText(s).width)) + 16, h = ls.length * 15 + 9, y = -64 - h;
      c.globalAlpha = Math.min(1, m.sayT * 2); c.fillStyle = '#e8dcc0'; c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.roundRect(-w / 2, y, w, h, 5); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-5, y + h - 1); c.lineTo(0, y + h + 7); c.lineTo(5, y + h - 1); c.fill(); c.fillStyle = '#2a2018'; ls.forEach((s, i) => c.fillText(s, 0, y + 16 + i * 15)); c.globalAlpha = 1;
    }
    return;
  }
  if (m.type === 'shadow') { c.globalAlpha = 0.6; S.drawHero(c, 'ninja', { t: m.t, moving: true, face: m.face, atk: m.atk > 0 ? 1 - m.atk : 0 }); c.globalAlpha = 1; }
  else { const sc = m.type === 'bonegiant' ? 1.7 : 0.95; S.shadow(c, 11 * sc); c.save(); c.scale(1 + m.flash * 0.15, 1 - m.flash * 0.1); if (m.atk > 0) c.translate(m.face * 5 * m.atk, 0); S.drawCreature(c, 'skelly', '#fff', m.t, { scale: sc, face: m.face }); c.restore(); if (m.hp < m.maxHp) hpBar(c, -36 * sc, m.hp / m.maxHp, 24, '#7ee58a'); }
}

// ------------------------------------------------------------------ shop / inventory actions
export function equip(item) {
  const i = P.inv.indexOf(item); if (i < 0) return;
  const old = P.equip[item.slot];
  P.inv.splice(i, 1); if (old) P.inv.push(old);
  P.equip[item.slot] = item;
  const k = P.hp / P.maxHp; recalc(); P.hp = Math.max(1, Math.round(P.maxHp * k));
  sfx('item'); save();
}
export function sell(item) { const i = P.inv.indexOf(item); if (i < 0) return; P.inv.splice(i, 1); P.gold += itemPrice(item); sfx('gold'); save(); }
/** Sells several things at once and returns the gold they brought. Only what is really in the backpack counts. */
export function sellMany(ids) {
  const out = P.inv.filter((q) => ids.has(q.id)); if (!out.length) return 0;
  const sum = out.reduce((a, q) => a + itemPrice(q), 0);
  P.inv = P.inv.filter((q) => !ids.has(q.id)); P.gold += sum; sfx('gold'); save(); return sum;
}
export function pick(i, n) { if (P.ranks[i] < PICK_RANK || P.picks[i] || !UPS[P.cls][i][n - 1]) return sfx('no'); P.picks[i] = n; sfx('level'); flash(P.x, P.y, 200, '#ffd070', 0.5); save(); }
export function pasUp(j) { if (P.points <= 0 || P.pas[j] >= PASSIVE_MAX) return sfx('no'); P.points--; P.pas[j]++; const hp = P.hp / P.maxHp; recalc(); P.hp = Math.max(P.hp, Math.round(P.maxHp * hp)); sfx('level'); save(); }
export const respecCost = () => 40 * P.level;
export function respec() {
  const spent = P.ranks.reduce((a, r) => a + Math.max(0, r - 1), 0) + P.pas.reduce((a, r) => a + r, 0);
  if (!spent || P.gold < respecCost()) return sfx('no');
  P.gold -= respecCost(); P.points += spent; P.ranks = P.ranks.map((r) => (r ? 1 : 0)); P.picks = [0, 0, 0, 0]; P.pas = [0, 0, 0]; recalc(); sfx('chest'); save();
}
export function rankUp(i) { if (P.points <= 0 || !P.ranks[i] || P.ranks[i] >= MAX_RANK) return sfx('no'); P.points--; P.ranks[i]++; sfx('level'); save(); }
export function buyPotion() {
  const price = potionPrice(P.maxFloor);
  if (P.potions >= POTION_MAX) return ui.toast(tr('potfull'));
  if (P.gold < price) { sfx('no'); return ui.toast(tr('nogold')); }
  P.gold -= price; P.potions++; sfx('potion'); save();
}
export function buyBag(slot) {
  const price = bagPrice(P.level);
  if (P.inv.length >= INV_MAX) return ui.toast('🎒 ' + tr('bagfull'));
  if (P.gold < price) { sfx('no'); return ui.toast(tr('nogold')); }
  P.gold -= price;
  const it = rollItem(rnd, Math.round(tierOf(P.maxFloor)), P.cls, { slot, luck: 0.6 });
  P.inv.push(it); sfx('chest'); save();
  return it;
}
export function setSetting(k, v) { G.settings[k] = v; audio.sound = G.settings.sound; audio.music = G.settings.music; save(); }
export function changeLang(l) { setLang(l); document.documentElement.lang = l; save(); }
export const nameOf = (item) => itemName(item, getLang());

// ------------------------------------------------------------------ input + boot
function resize() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  W = window.innerWidth; H = window.innerHeight;
  cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
  G.zoom = G.zoomBase = clamp(Math.min(W, H) / 520, 0.72, 1.5);
}
let lastPad = -1;
/** Controllers: menus when one is open, otherwise the hero they belong to. */
function pollPads(dt) {
  const n = padList.length; padList = readPads(dt);
  if (n !== padList.length) ui.padsChanged(padList.length);
  for (const h of heroes()) h.pad = null;
  for (const p of padList) {
    if (p.used) { lastPad = p.i; unlockAudio(); if (!document.body.classList.contains('pad')) document.body.classList.add('pad'); }
    if (G.mode !== 'play' || ui.blocking()) { p.lock = true; ui.pad(p); continue; } // a button that closed a menu must be let go before it does anything else
    const h = padHero(p.i);
    if (p.used && h.aim !== 'pad') { h.aim = 'pad'; setTouch(false); }
    const atk = !p.lock && (p.now[BTN.RT] || (p.now[BTN.A] && !h.near)), old = h.pad;
    if (!old || Math.hypot(p.x, p.y) + Math.hypot(p.ax, p.ay) > Math.hypot(old.x, old.y) + Math.hypot(old.ax, old.ay)) h.pad = { x: p.x, y: p.y, ax: p.ax, ay: p.ay, atk: atk || !!(old && old.atk) }; else old.atk = old.atk || atk;
    if (p.hit(BTN.BACK)) { if (mate) ui.open('bag', h === mate); else ui.open('join', false, p.i); continue; }
    if (p.hit(BTN.START)) { ui.open('menu'); continue; }
    as(h, () => {
      if (p.hit(BTN.A) && h.near) interact();
      else if (p.hit(BTN.B)) dodge();
      else if (p.hit(BTN.LT)) usePotion();
      else if (p.hit(BTN.UP)) ui.open('bag', h === mate); else if (p.hit(BTN.RIGHT)) ui.open('skills', h === mate); else if (p.hit(BTN.DOWN)) ui.open('book'); else if (p.hit(BTN.LEFT) && G.floor) ui.open('home');
      else [BTN.X, BTN.Y, BTN.LB, BTN.RB].forEach((b, i) => { if (p.hit(b)) cast(i); });
    });
  }
}
/** What the second player could play with, given what the first one keeps. */
export const devices = () => [...padList.map((p, n) => ({ id: p.i, n: n + 1 })), ...(padList.length ? [{ id: 'kb' }] : [])];
function setTouch(v) { if (G.touch !== v) { G.touch = v; document.body.classList.toggle('touch', v); } }
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - lastT) / 1000 || 0); lastT = now; G.rt += dt;
  pollPads(dt);
  if (G.mode !== 'play' || !P) return;
  G.paused = ui.blocking();
  if (!G.paused) { if (G.freeze > 0) G.freeze -= dt; else update(dt); }
  G.trauma = Math.max(0, G.trauma - dt * 1.7);
  draw(dt); ui.hud(G, P, mate);
}
export function boot() {
  cvs = document.getElementById('game'); ctx = cvs.getContext('2d');
  const d = loadRaw();
  if (d.settings) Object.assign(G.settings, d.settings);
  audio.sound = G.settings.sound; audio.music = G.settings.music;
  if (d.heroes.some((h) => h && !h.id)) { for (const h of d.heroes) if (h && !h.id) h.id = newId(); store(d); } // saves from before every hero had a number
  setLang(d.lang || 'de'); // German unless the player picked English before
  document.documentElement.lang = getLang();
  resize(); window.addEventListener('resize', resize);
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) setTouch(true);
  initUI({ slots, deleteSlot, build, mini, hire, canHire, boardList, qdef, qTake, qClaim, dodge: () => as(lead, dodge), eff, pick, pasUp, respec, respecCost, G, getP: () => P, getMate: () => mate, as: (second, fn) => as(second && mate ? mate : lead, fn), isMate: () => !!mate && P === mate, join, joinGuest, leave, give, swapControls, devices, mateDev: () => mateDev, newGame, continueGame, toTitle, cast: (i) => as(lead, () => cast(i)), usePotion: () => as(lead, usePotion), interact: () => as(lead.near ? lead : heroes().find((h) => h.near) || lead, interact), promptText, questText, equip, sell, sellMany, rankUp, buyPotion, buyBag, enterFloor, enterTown, setSetting, changeLang, save, nameOf, input, curForm });
  const mouseUsed = () => { document.body.classList.remove('pad'); const h = kbHero(); if (h && (!mate || mateDev !== 'kb' || h === mate)) h.aim = 'kb'; };
  window.addEventListener('gamepaddisconnected', () => { if (mate && !ui.blocking()) { ui.open('menu'); ui.toast('🎮 ' + tr('pad_lost')); } });
  window.addEventListener('keydown', (e) => {
    if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; }
    keys[e.code] = true; unlockAudio();
    if (G.mode !== 'play') return;
    if (e.code === 'Escape') return ui.escape();
    if (ui.blocking()) { if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') { e.preventDefault(); ui.advance(); } return; }
    const h = kbHero(); if (h.aim !== 'kb') h.aim = 'kb';
    as(h, () => {
    if (e.code.startsWith('Digit')) { const n = +e.code.slice(5); if (n >= 1 && n <= 4) cast(n - 1); }
    else if (e.code === 'KeyQ') usePotion();
    else if (e.code === 'KeyE' || e.code === 'Enter') interact();
    else if (e.code === 'KeyI' || e.code === 'KeyB') ui.open('bag', h === mate);
    else if (e.code === 'KeyK') ui.open('skills', h === mate);
    else if (e.code === 'KeyL') ui.open('book');
    else if (e.code === 'Space') { e.preventDefault(); dodge(); }
    });
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
  window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.l = mouse.r = false; joy.on = false; input.atk = false; });
  cvs.addEventListener('contextmenu', (e) => e.preventDefault());
  const joyEl = document.getElementById('joy'), knob = document.getElementById('joyKnob');
  cvs.addEventListener('pointerdown', (e) => {
    unlockAudio();
    if (e.pointerType === 'touch') {
      setTouch(true);
      if (!joy.on) { joy.on = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = joy.y = 0; joyEl.style.left = e.clientX + 'px'; joyEl.style.top = e.clientY + 'px'; joyEl.classList.add('on'); knob.style.transform = 'translate(-50%,-50%)'; }
      return;
    }
    setTouch(false); mouseUsed();
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (e.button === 2) mouse.r = true;
    else if (e.button === 0) {
      const h = kbHero(), n = h && h.near;
      if (n) { const [wx, wy] = toWorld(mouse.x, mouse.y); if (Math.hypot(wx - n.x, wy - n.y) < 1.3) return as(h, interact); }
      mouse.l = true;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      if (joy.on && e.pointerId === joy.id) { const dx = e.clientX - joy.ox, dy = e.clientY - joy.oy, d = Math.hypot(dx, dy), m = 46; const k = d > m ? m / d : 1; joy.x = (dx * k) / m; joy.y = (dy * k) / m; knob.style.transform = `translate(calc(-50% + ${dx * k}px), calc(-50% + ${dy * k}px))`; }
      return;
    }
    if (Math.hypot(e.clientX - mouse.x, e.clientY - mouse.y) > 3) mouseUsed();
    mouse.x = e.clientX; mouse.y = e.clientY;
  });
  const up = (e) => {
    if (e.pointerType === 'touch') { if (e.pointerId === joy.id) { joy.on = false; joy.x = joy.y = 0; joyEl.classList.remove('on'); } return; }
    if (e.button === 2) mouse.r = false; else mouse.l = false;
  };
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  document.addEventListener('visibilitychange', () => { if (document.hidden && P) { save(); cloud.push().catch(() => {}); guest.push(); } });
  // developer hook for testing: open the page with ?debug
  if (location.search.includes('debug')) window.FT = { cloud, guest, joinGuest, save, toTitle, recalc, build, ui, mini, qTake, qClaim, qdef, boardList, hire, dodge, usePotion, G, get P() { return P; }, get mate() { return mate; }, join, leave, as, heroes, interact, pollPads, walk, swapControls, save, enterFloor, enterTown, cast, gainXp, keys, mouse, input, joy, hurtPlayer, tick: (dt) => { pollPads(dt); G.paused = ui.blocking(); if (!G.paused) update(dt); } };
  cloud.init({
    read: () => { const x = loadRaw(); return { heroes: x.heroes, gone: x.gone || {} }; },
    write: (x) => store(Object.assign(loadRaw(), { heroes: x.heroes, gone: x.gone })),
    playing: () => G.mode === 'play', changed: () => ui.cloudChanged(), warn: (p, second) => { if (G.mode === 'play') ui.toast('☁️ ' + (second ? tr('p2') + ': ' + tr(p === 'newer' ? 'gu_newer' : 'cl_' + p) : tr('cl_' + p))); },
  });
  ui.showTitle();
  requestAnimationFrame(frame);
}
