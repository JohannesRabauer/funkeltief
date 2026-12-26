// Dressing room: every hero with every piece of gear. Open the game with ?debug, then
//   await import('/tools/gallery.js'); gallery('sets', 'knight')   // all hats x all armour
//   gallery('weapons') // every weapon in every rarity, resting and swinging     gallery('all') // one line per hero     gallery('folk', '', 3) // everybody in the villages
import * as S from '/src/sprites.js';
const CLS = ['necro', 'knight', 'monk', 'sorc', 'shifter', 'rogue', 'ninja'], ADJ = ['dmg', 'hp', 'armor', 'crit', 'cdr'];
const it = (slot, base, rar = 0, i = 0) => (base < 0 ? null : { slot, base, rar, ...(rar === 3 ? { leg: i % 2 } : { adj: ADJ[i % 5] }) });
window.gallery = (what, cls = 'knight', z = 2.2, atk = 0) => {
  let k = document.getElementById('gallery'); if (!k) { k = document.createElement('canvas'); k.id = 'gallery'; k.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999'; document.body.append(k); }
  k.width = innerWidth; k.height = innerHeight; const c = k.getContext('2d'); c.fillStyle = '#6a6258'; c.fillRect(0, 0, k.width, k.height);
  const put = (col, row, cols, rows, id, o, label) => {
    c.save(); c.translate(((col + 0.5) * k.width) / cols, ((row + 0.92) * k.height) / rows); c.scale(z, z); S.drawHero(c, id, { t: 1.3, face: 1, atk, ...o }); c.restore();
    if (label) { c.fillStyle = '#fff'; c.font = '11px sans-serif'; c.textAlign = 'center'; c.fillText(label, ((col + 0.5) * k.width) / cols, ((row + 0.99) * k.height) / rows); }
  };
  if (what === 'sets') for (let a = -1; a < 4; a++) for (let h = -1; h < 4; h++) put(h + 1, a + 1, 5, 5, cls, { gear: { armor: it('armor', a, a % 4 === 1 ? 2 : 0, a + 1), hat: it('hat', h, h === 2 ? 1 : 0, h + 1), weapon: it('weapon', (a + h + 2) % 2), charm: it('charm', h) } });
  else if (what === 'weapons') CLS.forEach((id, r) => { for (let i = 0; i < 12; i++) put(i, r, 12, 7, id, { atk: i % 3 === 2 ? 0.5 : 0, face: i % 3 === 1 ? -1 : 1, gear: { weapon: it('weapon', i < 6 ? 0 : 1, i % 6 < 3 ? 0 : 3, i) } }); });
  else if (what === 'folk') { const ids = ['oma', 'krims', 'mara', 'brakka', 'wirt', 'v0', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'runa', 'bertram', 'ilse', 'tovin', 'nessa']; ids.forEach((id, i) => { c.save(); c.translate((((i % 5) + 0.5) * k.width) / 5, ((Math.floor(i / 5) + 0.86) * k.height) / 4); c.scale(z, z); S.drawNpc(c, id, 1.3); c.restore(); c.fillStyle = '#fff'; c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillText(id, (((i % 5) + 0.5) * k.width) / 5, ((Math.floor(i / 5) + 0.96) * k.height) / 4); }); }
  else CLS.forEach((id, r) => { for (let i = 0; i < 12; i++) put(i, r, 12, 7, id, { gear: i ? { armor: it('armor', i % 4, i % 4, i), hat: it('hat', (i * 3 + (i >> 2)) % 4, (i + 1) % 4, i), weapon: it('weapon', i % 2, (i + 2) % 4, i), charm: it('charm', i % 4, i % 4, i) } : {} }); });
};
// foes('a' | 'b' | 'boss', zoom): every enemy, guardian and summoned creature.     scenery('way' | 'props' | 'ground' | 'built')     (add ?t=… by calling again with another time)
import { ENEMIES, BOSSES } from '/src/data.js';
const sheet = (list, cols, z, draw) => {
  let k = document.getElementById('gallery'); if (!k) { k = document.createElement('canvas'); k.id = 'gallery'; k.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999'; document.body.append(k); }
  k.width = innerWidth; k.height = innerHeight; const c = k.getContext('2d'), rows = Math.ceil(list.length / cols); c.fillStyle = '#4c4a52'; c.fillRect(0, 0, k.width, k.height); c.lineJoin = c.lineCap = 'round';
  list.forEach((it, i) => { const x = ((i % cols + 0.5) * k.width) / cols, y = ((Math.floor(i / cols) + 0.84) * k.height) / rows; c.save(); c.translate(x, y); c.scale(z, z); draw(c, it); c.restore(); c.fillStyle = '#fff'; c.font = '11px sans-serif'; c.textAlign = 'center'; c.fillText(it.label, x, ((Math.floor(i / cols) + 0.98) * k.height) / rows); });
};
window.foes = (what = 'a', z = 3, t = 1.3) => {
  const all = Object.entries(ENEMIES || {}).map(([label, d]) => ({ label, d })), boss = Object.entries(BOSSES || {}).map(([label, d]) => ({ label, d }));
  const list = what === 'boss' ? [...boss, { label: 'skelly', d: { shape: 'skelly', color: '#fff', r: 0.36 } }] : what === 'a' ? all.slice(0, 15) : all.slice(15);
  sheet(list, what === 'boss' ? 3 : 5, z, (c, { d }) => { const s = what === 'boss' ? 1 : Math.min(1.2, d.r / 0.36); S.shadow(c, 13 * s); S.drawCreature(c, d.shape, d.color, t, { scale: s }); });
};
window.scenery = (what = 'props', z = 2, t = 1.3, pals = []) => {
  if (what === 'ground') return sheet(pals.map((p, i) => ({ label: p.name || String(i), p })), 5, z, (c, { p }) => {
    const T = S.makeTiles(p.pal, p.nature); c.translate(0, -50);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const [a, b] = S.iso(x - 2, y - 2); if (x && y) c.drawImage(T.floor[(x * 3 + y * 5) % 6], a - 33, b - 1); }
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const [a, b] = S.iso(x - 2, y - 2); if (!x || !y) c.drawImage((x + y) % 3 === 1 && T.big ? T.big : T.walls[(x + y * 2) % T.walls.length], a - 33, b - 1 - S.WH); }
    const [a, b] = S.iso(2, 0); c.drawImage(T.low, a - 33, b - 1 - S.LOW); if (T.sprout) { const [q, r] = S.iso(0, 0); c.drawImage(T.sprout, q - 33, r - 1 - S.LOW); }
  });
  const sets = {
    way: [0, 1, 2, 3, 4].map((way) => ({ kind: 'way', way, ax: 'x' })),
    house: [0, 1, 2, 3, 4].map((v) => ({ kind: 'house', v })),
    built: ['beds', 'bench', 'mill', 'bath', 'school', 'x'].map((id) => ({ kind: 'built', id })),
    props: [...['lamp', 'chest', 'page', 'shrine', 'stairs', 'up', 'portal', 'light', 'tree', 'lantern', 'well', 'stall', 'board', 'cart', 'rock', 'brazier', 'camp', 'pond', 'hen', 'herb', 'relic'].map((kind) => ({ kind, x: 1 })), { kind: 'cage', who: 'v3' }, { kind: 'chest', open: 1 }, { kind: 'lamp', lit: 1 }],
  };
  sheet(sets[what].map((p) => ({ label: p.kind + (p.id || p.way || p.v || ''), p })), what === 'props' ? 8 : 3, z, (c, { p }) => S.drawProp(c, p, t, { lights: 3 }));
};
