// Dressing room: every hero with every piece of gear. Open the game with ?debug, then
//   await import('/tools/gallery.js'); gallery('sets', 'knight')   // all hats x all armour
//   gallery('weapons') // every weapon in every rarity, resting and swinging     gallery('all') // one line per hero     gallery('folk', '', 3) // everybody in the villages
import * as S from '/src/sprites.js';
const CLS = ['necro', 'knight', 'monk', 'sorc', 'shifter', 'rogue', 'ninja'], ADJ = ['dmg', 'hp', 'armor', 'crit', 'cdr'];
const it = (slot, base, rar = 0, i = 0) => (base < 0 ? null : { slot, base, rar, ...(rar === 3 ? { leg: i % 2 } : { adj: ADJ[i % 5] }) });
window.gallery = (what, cls = 'knight', z = 2.2, atk = 0) => {
  let k = document.getElementById('gallery'); if (!k) { k = document.createElement('canvas'); k.id = 'gallery'; k.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.append(k); }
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
