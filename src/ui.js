// Funkeltief – HUD, menus, dialogs, title screen. Talks to the game through the api passed to initUI.
import { FLOORS_PER_ACT as FPA, CLASSES, CLASS_ORDER, ACTS, RARITY, SLOTS, SLOT_ICON, AFFIX, MAX_RANK, CAMPAIGN_FLOORS, floorOfPage, zoneName, itemPower, itemPrice, potionPrice, bagPrice, xpNeed } from './data.js';
import * as STORY from './story.js';
import { tr, L, getLang } from './i18n.js';
import { drawPortrait } from './sprites.js';
import { UPS, PASSIVES, PICK_RANK, PASSIVE_MAX } from './tree.js';
import { sfx, unlockAudio } from './audio.js';
import { FOLLOWERS, MAX_COMPANY } from './quests.js';
import { mini } from './mini.js';
import { BUILDS } from './tales.js';
import { paintScene } from './scenes.js';

let A;
const $ = (id) => document.getElementById(id);
let panel = null, dlg = null, st = null, sleeping = null, sel = null, bookTab = 'pages', shopGot = null, pickCls = null, titleView = 'main', pickSlot = 0, sureDel = -1, sceneT = 0, typed = 0;
let claimed = null, toastT = 0, frameN = 0, animT = 0;
const cache = new Map();
function set(el, key, val) { const k = el.id + key; if (cache.get(k) === val) return; cache.set(k, val); if (key === 'text') el.textContent = val; else if (key === 'html') el.innerHTML = val; else if (key === 'hidden') el.hidden = val; else el.style[key] = val; }
const pct = (v) => Math.max(0, Math.min(100, v * 100)).toFixed(1) + '%';

export const ui = {
  dirty: true,
  blocking: () => !!(panel || dlg || st || sleeping || mini.active()),
  toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400); },
  banner(title, sub) { const b = $('banner'); b.children[0].textContent = title; b.children[1].textContent = sub || ''; b.classList.remove('run'); void b.offsetWidth; b.classList.add('run'); },
  loot(item) {
    const P = A.getP(), better = isBetter(item, P);
    const d = document.createElement('div'); d.style.color = RARITY[item.rar].color; d.textContent = (better ? '⬆ ' : '') + SLOT_ICON[item.slot] + ' ' + A.nameOf(item);
    const log = $('lootlog'); log.appendChild(d); while (log.children.length > 6) log.firstChild.remove(); setTimeout(() => d.remove(), 4000);
  },
  dialog(lines, cb) { dlg = { lines, i: 0, cb }; $('dialog').hidden = false; showLine(); },
  story(pages, cb) { st = { pages, i: 0, cb }; $('story').hidden = false; showStory(); },
  /** Everything new comes up out of the dark. */
  fade() { const f = $('fade'); f.classList.remove('run'); void f.offsetWidth; f.classList.add('run'); },
  asleep(cb) { sleeping = cb; $('sleep').hidden = false; $('sleep').innerHTML = `<div class="card small center"><div class="big">💀</div><h2>${tr('asleep')}</h2><p class="quip">${tr('dq' + Math.floor(Math.random() * 8))}</p><p>${tr('asleep_sub')}</p><button class="btn go" data-act="wake">${tr('wake')}</button></div>`; },
  page(idx) { sel = idx; ui.open('page'); },
  open(name) { panel = name; shopGot = null; claimed = null; if (name === 'bag') sel = null; $('modal').hidden = false; render(); sfx('ui'); },
  close() { panel = null; $('modal').hidden = true; ui.dirty = true; },
  escape() { if (mini.active()) return mini.cancel(); if (dlg || st || sleeping) return; if (panel) ui.close(); else ui.open('menu'); },
  advance() { if (mini.active()) mini.tap(); else if (dlg) nextLine(); else if (st) nextStory(); else if (sleeping) wake(); },
  showTitle() { mini.close(); titleView = 'main'; $('hud').hidden = true; $('title').hidden = false; panel = dlg = st = sleeping = null; $('modal').hidden = $('dialog').hidden = $('story').hidden = $('sleep').hidden = true; renderTitle(); },
  hud, minimap,
};

function isBetter(item, P) { const cur = P.equip[item.slot]; return !cur || itemPower(item) > itemPower(cur); }
function wake() { const cb = sleeping; sleeping = null; $('sleep').hidden = true; if (cb) cb(); }

// ------------------------------------------------------------------ dialog + story
function showLine() {
  const ln = dlg.lines[dlg.i];
  $('dlgName').textContent = L(STORY.NPCS[ln.who]);
  $('dlgText').textContent = L(ln);
  $('dialog').dataset.who = ln.who;
  $('dialog').classList.toggle('hero', ln.who === 'hero');
}
function nextLine() { sfx('ui'); if (++dlg.i >= dlg.lines.length) { const cb = dlg.cb; dlg = null; $('dialog').hidden = true; if (cb) cb(); } else showLine(); }
function showStory() {
  const p = st.pages[st.i], prev = st.pages[st.i - 1];
  if (!prev || prev.scene !== p.scene) { sceneT = 0; $('storyArt').classList.remove('in'); void $('storyArt').offsetWidth; $('storyArt').classList.add('in'); }
  typed = 0; $('storyText').innerHTML = '<span></span><i></i>'; typeOn();
  $('storyDots').textContent = st.pages.map((_, i) => (i === st.i ? '●' : '○')).join(' ');
  $('storyNext').textContent = tr(st.i === st.pages.length - 1 ? 'start' : 'next');
  $('storySkip').textContent = tr('skip');
}
// the unread rest is laid out invisibly, so the lines do not jump while typing
function typeOn() { const s = L(st.pages[st.i]), e = $('storyText'); typed = Math.min(s.length, typed); e.children[0].textContent = s.slice(0, Math.floor(typed)); e.children[1].textContent = s.slice(Math.floor(typed)); }
function endStory() { const cb = st.cb; st = null; $('story').hidden = true; if (cb) cb(); }
function nextStory() { const len = L(st.pages[st.i]).length; if (typed < len) { typed = len; return typeOn(); } sfx('ui'); if (++st.i >= st.pages.length) endStory(); else showStory(); }

// ------------------------------------------------------------------ hud
function hud(G, P) {
  frameN++;
  set($('hpFill'), 'height', pct(P.hp / P.maxHp)); set($('resFill'), 'height', pct(P.res / P.maxRes));
  const low = P.hp < P.maxHp * 0.35 ? 'orb hp low' : 'orb hp'; if (cache.get('orbc') !== low) { cache.set('orbc', low); $('orbHp').className = low; } set($('xpFill'), 'width', pct(P.xp / xpNeed(P.level)));
  set($('hpText'), 'text', String(Math.ceil(P.hp)));
  set($('lvl'), 'text', tr('level', { n: P.level })); set($('gold'), 'text', '🪙 ' + P.gold);
  const c = CLASSES[P.cls];
  const btns = $('actions').querySelectorAll('.sk');
  for (let i = 0; i < 4; i++) {
    const s = A.eff(i), b = btns[i], rank = P.ranks[i];
    set(b.children[1], 'height', rank ? pct(P.cds[i] / (s.cd * (1 - P.s.cdr / 100))) : '0%');
    const cls = 'sk' + (!rank ? ' locked' : P.res < s.cost ? ' poor' : '') + (!G.floor ? ' off' : '');
    if (cache.get('skc' + i) !== cls) { cache.set('skc' + i, cls); b.className = cls; }
  }
  set($('potN'), 'text', String(P.potions));
  const dw = P.dodgeCd > 0 ? 'wait' : ''; if (cache.get('dodgec') !== dw) { cache.set('dodgec', dw); $('bDodge').className = dw; }
  const pt = A.promptText();
  set($('prompt'), 'hidden', !pt || ui.blocking()); if (pt) set($('prompt'), 'text', pt);
  const boss = G.boss && !G.boss.dead && G.boss.awake ? G.boss : null;
  set($('bossbar'), 'hidden', !boss);
  if (boss) { set($('bossName'), 'text', L(boss.def.name)); set($('bossFill'), 'width', pct(boss.hp / boss.maxHp)); }
  if (frameN % 12 === 0) {
    set($('placeName'), 'text', !G.floor ? tr(P.town ? 'town1' : 'town') : (G.floor > CAMPAIGN_FLOORS ? tr('depths') : L(zoneName(G.floor))) + ' · ' + tr('floor', { n: G.floor }));
    set($('quest'), 'text', '⭐ ' + A.questText());
    const icons = { form: A.curForm() === 'fox' ? '🦊' : '🐼', shrine: '🔥', rest: '🏕️', lid: '🛡️', luck: '🎯', breath: '🌀', smoke: '💨' };
    set($('buffs'), 'html', P.buffs.map((b) => `<span>${icons[b.id] || '✨'} ${Math.ceil(b.t)}</span>`).join(''));
    set($('bHome'), 'hidden', !G.floor);
  }
  if (ui.dirty || frameN % 90 === 0) {
    ui.dirty = false;
    $('bagDot').hidden = !P.inv.some((it) => isBetter(it, P));
    $('skDot').hidden = !(P.points > 0 || P.ranks.some((r, i) => r >= PICK_RANK && !P.picks[i]));
    drawPortrait($('face'), 'hero', P.cls, 0, P.equip);
    btns.forEach((b, i) => { b.children[0].textContent = c.skills[i].icon; b.title = L(c.skills[i].name); });
  }
}
function minimap(G, P) {
  const cv = $('mini'), c = cv.getContext('2d'), m = G.map;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
  c.translate(cv.width / 2, cv.height / 2); c.scale(2.8, 1.4); c.rotate(Math.PI / 4); c.translate(-P.x, -P.y);
  const R = 30, px = Math.floor(P.x), py = Math.floor(P.y);
  c.fillStyle = 'rgba(200,180,150,0.7)';
  for (let y = Math.max(0, py - R); y <= Math.min(m.h - 1, py + R); y++) for (let x = Math.max(0, px - R); x <= Math.min(m.w - 1, px + R); x++) {
    const i = y * m.w + x; if (G.explored[i] && m.tiles[i]) c.fillRect(x, y, 1.08, 1.08);
  }
  const dot = (x, y, col, s) => { c.fillStyle = col; c.fillRect(x - s / 2, y - s / 2, s, s); };
  for (const p of G.props) if (G.explored[Math.floor(p.y) * m.w + Math.floor(p.x)]) {
    if (p.kind === 'stairs' || p.kind === 'well' || p.kind === 'portal') dot(p.x, p.y, '#ffe14d', 3);
    else if (p.kind === 'light') dot(p.x, p.y, '#ffffff', 3);
    else if (p.kind === 'npc') dot(p.x, p.y, '#7ee58a', 2);
    else if (p.kind === 'chest' && !p.open) dot(p.x, p.y, '#ff9a3d', 2);
    else if (p.kind === 'page') dot(p.x, p.y, '#b78cff', 2);
    else if ((p.kind === 'cage' && !p.open) || p.kind === 'relic' || (p.kind === 'wagon' && !p.done) || p.kind === 'board') dot(p.x, p.y, '#5ad0ff', 2.6);
    else if (p.kind === 'hen' || p.kind === 'herb') dot(p.x, p.y, '#ffffff', 1.4);
  }
  if (G.boss && !G.boss.dead && G.explored[Math.floor(G.boss.y) * m.w + Math.floor(G.boss.x)]) dot(G.boss.x, G.boss.y, '#ff5a6e', 4);
  dot(P.x, P.y, '#000000', 4.4); dot(P.x, P.y, '#ffb040', 2.8);
}

// ------------------------------------------------------------------ panels
function itemCell(it, P, eq) {
  const up = !eq && isBetter(it, P) ? '<i class="up">⬆</i>' : '';
  return `<button class="it${sel === it.id ? ' sel' : ''}" style="--rc:${RARITY[it.rar].color}" data-act="sel:${it.id}">${SLOT_ICON[it.slot]}${up}</button>`;
}
function findItem(P, id) { return P.inv.find((q) => q.id === id) || SLOTS.map((s) => P.equip[s]).find((q) => q && q.id === id); }
function detail(P) {
  const it = sel && findItem(P, sel);
  if (!it) return `<p class="hint">${tr('bag_hint')}</p>`;
  const eq = P.equip[it.slot] === it, cur = eq ? null : P.equip[it.slot];
  const keys = [...new Set([...Object.keys(it.aff), ...(cur ? Object.keys(cur.aff) : [])])];
  const rows = keys.map((k) => {
    const v = it.aff[k] || 0, d = cur ? v - (cur.aff[k] || 0) : 0;
    const diff = cur && d ? `<em class="${d > 0 ? 'pos' : 'neg'}">${d > 0 ? '+' : ''}${d}</em>` : '';
    return `<li>${v ? '+' + v + AFFIX[k].unit : '–'} ${L(AFFIX[k].name)} ${diff}</li>`;
  }).join('');
  const pw = itemPower(it), pd = cur ? pw - itemPower(cur) : 0;
  return `<div class="detail" style="--rc:${RARITY[it.rar].color}"><h3>${A.nameOf(it)}</h3>
    <p class="sub">${L(RARITY[it.rar].name)} · ${tr('slot_' + it.slot)} · ${tr('floor', { n: it.ilvl })}</p>
    <p class="pw">${tr('power')}: <b>${pw}</b> ${cur && pd ? `<em class="${pd > 0 ? 'pos' : 'neg'}">${pd > 0 ? '⬆ +' : '⬇ '}${pd}</em>` : ''}</p>
    <ul>${rows}</ul>
    <div class="row">${eq ? `<span class="tag">${tr('equipped')}</span>` : `<button class="btn go" data-act="equip">${tr('equip')}</button><button class="btn" data-act="sell">${tr('sell')} +${itemPrice(it)} 🪙</button>`}</div></div>`;
}
const reward = (r) => ['🪙 ' + r.gold, r.point ? '✨ ' + tr('rew_point') : '', r.item ? '🎁 ' + tr('rew_item') : '', r.potions ? '🧪' : ''].filter(Boolean).join(' · ');
function questRow(P, id, board) {
  const d = A.qdef(id), n = P.q[id], on = n != null, ready = on && n >= d.n;
  return `<div class="shoprow qrow${ready ? ' ready' : ''}"><div><b>${d.icon} ${L(d.title)}</b><p>${L(d.text)}</p>${on ? `<span class="rk"><i style="width:${Math.min(100, (n / d.n) * 100)}%"></i><em>${n} / ${d.n}</em></span> ` : ''}<small>${reward(d.rew)}</small></div>${ready ? (board ? `<button class="btn go" data-act="claim|${id}">${tr('q_claim')}</button>` : `<small>${tr('q_toboard')}</small>`) : !on ? `<button class="btn go" data-act="take|${id}">${tr('q_take')}</button>` : ''}</div>`;
}
const PANELS = {
  board(P) {
    const l = A.boardList(), got = claimed ? `<div class="page"><b>${claimed.icon} ${L(claimed.title)}</b><p>${L(claimed.done)}</p></div>` : '';
    const act = l.active.sort((a, b) => (P.q[b] >= A.qdef(b).n) - (P.q[a] >= A.qdef(a).n));
    return [tr(P.town ? 'board1' : 'board0'), `${got}${act.length ? `<h3 class="treeh">${tr('q_active')}</h3>` + act.map((id) => questRow(P, id, true)).join('') : ''}<h3 class="treeh">${tr('q_open')}</h3>${l.open.map((id) => questRow(P, id, true)).join('')}<p class="hint">${tr('q_hint')}</p><h3 class="treeh">${tr('builds')} · 🪙 ${P.gold}</h3><p class="hint">${tr('builds_d')}</p>${BUILDS.map((b) => { const has = P.built.includes(b.id); return `<div class="shoprow${has ? ' ready' : ''}"><div><b>${b.icon} ${L(b.name)}</b><p>${L(has ? b.done : b.text)}</p><p class="perk">${L(b.perk)}</p></div>${has ? '<b class="tick">✓</b>' : `<button class="btn${P.gold >= b.cost ? ' go' : ''}" data-act="build:${b.id}">${b.cost} 🪙</button>`}</div>`; }).join('')}`];
  },
  company(P) {
    const rows = Object.entries(FOLLOWERS).map(([id, f]) => {
      const inn = P.comp.includes(id), own = P.owned.includes(id), can = A.canHire(id);
      const lock = f.quest ? tr('hire_quest', { s: L(A.qdef(f.quest).title) }) : tr('hire_act', { n: f.need });
      return `<div class="shoprow${inn ? ' ready' : ''}${can ? '' : ' dim'}"><div><b>${f.icon} ${L(f.name)}</b><p>${can ? L(f.desc) : '🔒 ' + lock}</p></div>${can ? `<button class="btn${inn ? '' : ' go'}" data-act="hire:${id}">${inn ? tr('hire_out') : own || !f.cost ? tr('hire_in') : f.cost + ' 🪙'}</button>` : ''}</div>`;
    }).join('');
    return [tr('company'), `<p class="points">🪙 <b>${P.gold}</b> · ${tr('comp_n', { n: P.comp.length, m: MAX_COMPANY })}</p>${rows}<p class="hint">${tr('comp_hint')}</p>`];
  },
  bag(P) {
    const eq = SLOTS.map((s) => `<div class="slot"><small>${tr('slot_' + s)}</small>${P.equip[s] ? itemCell(P.equip[s], P, true) : `<span class="it none">${SLOT_ICON[s]}</span>`}</div>`).join('');
    let grid = P.inv.map((it) => itemCell(it, P)).join('');
    for (let i = P.inv.length; i < 24; i++) grid += '<span class="it none"></span>';
    const stats = `<div class="stats"><span>❤️ ${P.maxHp}</span><span>⚔️ ${Math.round(P.dmg)}</span><span>🛡️ ${P.s.armor}</span><span>🎯 ${Math.round(P.s.crit)}%</span><span>🪙 ${P.gold}</span></div>`;
    return [tr('bag'), `<div class="eq">${eq}</div>${stats}<div class="grid">${grid}</div>${detail(P)}${P.inv.some((q) => q.rar === 0) ? `<button class="btn wide" data-act="sellcommon">${tr('sell_common')}</button>` : ''}`];
  },
  skills(P) {
    const c = CLASSES[P.cls];
    const rows = c.skills.map((s0, i) => {
      const s = A.eff(i), r = P.ranks[i], pk = P.picks[i], ups = UPS[P.cls][i];
      const rk = r ? `<span class="rk"><i style="width:${(r / MAX_RANK) * 100}%"></i><em>${r} / ${MAX_RANK}</em></span>` : '🔒 ' + tr('locked', { n: s.unlock });
      const can = P.points > 0 && r > 0 && r < MAX_RANK;
      let up = '';
      if (r >= PICK_RANK && !pk) up = `<div class="ups"><small>${tr('pick_one')}</small>${ups.map((u, n) => `<button class="btn up" data-act="pick:${i}:${n + 1}"><b>${L(u.name)}</b><span>${L(u.desc)}</span></button>`).join('')}</div>`;
      else if (pk) up = `<div class="ups got"><b>◆ ${L(ups[pk - 1].name)}</b> <span>${L(ups[pk - 1].desc)}</span></div>`;
      else if (r) up = `<div class="ups dim"><small>${tr('pick_at', { n: PICK_RANK })}: ${ups.map((u) => L(u.name)).join(' / ')}</small></div>`;
      return `<div class="skrow${r ? '' : ' dim'}"><div class="skic">${s.icon}<small>${i + 1}</small></div><div class="sktx"><b>${L(s.name)}</b> ${rk}<p>${L(s.desc)}</p><small>${tr('cost', { n: s.cost })} · ${tr('cd', { n: s.cd })}</small>${up}</div>${can ? `<button class="btn go plus" data-act="rank:${i}">+</button>` : ''}</div>`;
    }).join('');
    const pas = PASSIVES[P.cls].map((q, j) => {
      const r = P.pas[j], can = P.points > 0 && r < PASSIVE_MAX;
      return `<div class="skrow pas"><div class="skic">${q.icon}</div><div class="sktx"><b>${L(q.name)}</b> <span class="rk"><i style="width:${(r / PASSIVE_MAX) * 100}%"></i><em>${r} / ${PASSIVE_MAX}</em></span><p>${L(q.desc)}</p></div>${can ? `<button class="btn go plus" data-act="pas:${j}">+</button>` : ''}</div>`;
    }).join('');
    const spent = P.ranks.some((r) => r > 1) || P.pas.some((r) => r > 0);
    return [tr('skills'), `<p class="points">${c.icon} ${L(c.name)} · ${tr('level', { n: P.level })} · <b>${tr('points', { n: P.points })}</b></p>${rows}<h3 class="treeh">${tr('passives')}</h3>${pas}<p class="hint">${tr('rank_hint')}</p>${spent ? `<button class="btn wide" data-act="respec"${P.gold < A.respecCost() ? ' disabled' : ''}>${tr('respec', { n: A.respecCost() })}</button>` : ''}`];
  },
  book(P) {
    const tabs = ['quests', 'pages', 'world', 'controls'].map((t) => `<button class="tab${bookTab === t ? ' on' : ''}" data-act="tab:${t}">${tr(t)}</button>`).join('');
    let body = '';
    if (bookTab === 'quests') { const ids = Object.keys(P.q); body = (ids.length ? ids.map((id) => questRow(P, id, false)).join('') : `<p class="hint">${tr('q_none')}</p>`) + `<p class="hint">${tr('q_stats', { n: P.qd.length, b: P.bounties, s: P.saved.length })}</p>`; }
    else if (bookTab === 'pages') body = STORY.PAGES.map((p, i) => (P.pages.includes(i) ? `<div class="page"><b>${i + 1}. ${L(p.t)}</b><p>${L(p)}</p></div>` : `<div class="page dim"><b>${i + 1}. ???</b><p>${tr('page_missing', { n: floorOfPage(i) })}</p></div>`)).join('');
    else if (bookTab === 'world') body = STORY.WORLD.map((p) => `<div class="page"><b>${L(p.t)}</b><p>${L(p)}</p></div>`).join('') + `<p class="hint">${tr('kills', { n: P.kills })}</p>`;
    else body = `<div class="page"><p>🖥️ ${tr('ctrl_pc')}</p></div><div class="page"><p>📱 ${tr('ctrl_touch')}</p></div>`;
    return [tr('book'), `<div class="tabs">${tabs}</div>${body}`];
  },
  page(P) { const p = STORY.PAGES[sel]; return ['📜 ' + tr('page_found'), `<div class="page big"><b>${L(p.t)}</b><p>${L(p)}</p></div><button class="btn go wide" data-act="close">${tr('next')}</button>`]; },
  menu() {
    const S = A.G.settings, tog = (k) => `<div class="setrow"><span>${tr(k)}</span><button class="btn${S[k] ? ' go' : ''}" data-act="toggle:${k}">${tr(S[k] ? 'on' : 'off')}</button></div>`;
    return [tr('menu'), `<div class="setrow"><span>${tr('language')}</span><span><button class="btn${getLang() === 'de' ? ' go' : ''}" data-act="lang:de">Deutsch</button> <button class="btn${getLang() === 'en' ? ' go' : ''}" data-act="lang:en">English</button></span></div>${tog('sound')}${tog('music')}${tog('shake')}
      <div class="setrow"><span>${tr('fullscreen')}</span><button class="btn" data-act="fs">⛶</button></div><button class="btn wide" data-act="title">${tr('totitle')}</button><p class="hint">${tr('credits')}</p>`];
  },
  home() { return ['🏠 ' + tr('home'), `<p>${tr('home_q')}</p><div class="row"><button class="btn go" data-act="home">${tr('yes')}</button><button class="btn" data-act="close">${tr('no')}</button></div>`]; },
  shop(P) {
    const bp = bagPrice(P.level), pp = potionPrice(P.maxFloor);
    const bags = SLOTS.map((s) => `<button class="btn" data-act="bag:${s}">${SLOT_ICON[s]} ${tr('slot_' + s)}</button>`).join('');
    const got = shopGot ? `<div class="got" style="--rc:${RARITY[shopGot.rar].color}">${tr('you_got')} <b>${SLOT_ICON[shopGot.slot]} ${A.nameOf(shopGot)}</b> (${L(RARITY[shopGot.rar].name)}, ${tr('power')} ${itemPower(shopGot)})</div>` : '';
    return [tr('shop'), `<p class="quip">„${tr('krimm' + (Math.floor(P.kills / 7 + P.gold) % 7))}“</p><p class="points">🪙 <b>${P.gold}</b></p>
      <div class="shoprow"><div><b>🧪 ${tr('buy_potion')}</b><p>${tr('buy_potion_d', { n: P.potions, m: 5 })}</p></div><button class="btn go" data-act="potion">${pp} 🪙</button></div>
      <div class="shoprow col"><div><b>📦 ${tr('buy_bag')} – ${bp} 🪙</b><p>${tr('buy_bag_d')}</p></div><div class="row wrap">${bags}</div>${got}</div><p class="hint">${tr('shop_sell')}</p>`];
  },
  well(P) {
    let h = '';
    const cur = P.acts * FPA;
    if (P.acts < 5 && P.maxFloor > cur + 1) h += `<button class="btn go wide" data-act="floor:${P.maxFloor}">▶ ${tr('well_continue', { n: P.maxFloor })}</button>`;
    ACTS.forEach((a, i) => {
      const open = P.acts >= i;
      h += `<button class="btn wide act${open ? '' : ' dim'}" ${open ? `data-act="floor:${i * FPA + 1}"` : 'disabled'} style="--rc:${a.light}"><b>${tr('act', { n: i + 1 })}: ${L(a.name)}</b><small>${open ? tr('floor', { n: i * FPA + 1 }) + (P.acts > i ? ' ⭐' : '') : '🔒 ' + tr('well_locked')}</small></button>`;
    });
    if (P.acts >= 5) h += `<button class="btn go wide" data-act="floor:${Math.max(CAMPAIGN_FLOORS + 1, P.maxFloor)}">🕳️ ${tr('depths')} · ${tr('floor', { n: Math.max(CAMPAIGN_FLOORS + 1, P.maxFloor) })}</button>`;
    return ['🕳️ ' + tr('well'), h];
  },
};
function render() {
  if (!panel) return;
  const [title, body] = PANELS[panel](A.getP());
  $('modalTitle').textContent = title; $('modalBody').innerHTML = body;
}
function act(a) {
  const P = A.getP();
  if (a.startsWith('take|')) A.qTake(a.slice(5)); else if (a.startsWith('claim|')) { claimed = A.qClaim(a.slice(6)) || claimed; $('modalBody').scrollTop = 0; }
  const [cmd, arg, arg2] = a.split(':');
  switch (cmd) {
    case 'close': return ui.close();
    case 'sel': sel = arg; sfx('ui'); break;
    case 'equip': { const it = findItem(P, sel); if (it) A.equip(it); break; }
    case 'sell': { const it = findItem(P, sel); if (it) { A.sell(it); sel = null; } break; }
    case 'sellcommon': A.sellCommon(); sel = null; break;
    case 'rank': A.rankUp(+arg); break;
    case 'hire': A.hire(arg); break;
    case 'build': { const b = A.build(arg); if (b) ui.toast(b.icon + ' ' + L(b.done)); break; }
    case 'pick': A.pick(+arg, +arg2); break;
    case 'pas': A.pasUp(+arg); break;
    case 'respec': A.respec(); break;
    case 'tab': bookTab = arg; sfx('ui'); break;
    case 'lang': A.changeLang(arg); cache.clear(); ui.dirty = true; break;
    case 'toggle': A.setSetting(arg, !A.G.settings[arg]); sfx('ui'); break;
    case 'fs': if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); break;
    case 'title': ui.close(); return A.toTitle();
    case 'potion': A.buyPotion(); break;
    case 'bag': shopGot = A.buyBag(arg) || shopGot; break;
    case 'floor': ui.close(); return A.enterFloor(+arg);
    case 'home': ui.close(); return A.enterTown();
  }
  ui.dirty = true; render();
}

// ------------------------------------------------------------------ title
const played = (s) => { const m = Math.round((s || 0) / 60), h = Math.floor(m / 60); return tr('slot_time', { t: h ? tr('t_h').replace('{h}', h).replace('{m}', m % 60) : tr('t_m', { m }) }); };
const FLAMES = ACTS.map((a) => a.light);
const heroLine = (h) => `${L(CLASSES[h.cls].name)} · ${tr('level', { n: h.level })}`;
const flames = (n) => `<span class="flames">${FLAMES.map((c, i) => `<i style="--f:${c}" class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
function renderTitle() {
  const t = $('title'), { heroes, last } = A.slots(), best = Math.max(0, ...heroes.map((h) => (h ? h.acts : 0)));
  const bg = `<canvas class="bg" data-lights="${best}"></canvas>`;
  const langs = `<div class="langs"><button class="btn small${getLang() === 'de' ? ' go' : ''}" data-t="lang:de">Deutsch</button><button class="btn small${getLang() === 'en' ? ' go' : ''}" data-t="lang:en">English</button></div>`;
  const back = `<button class="btn small backbtn" data-t="back">← ${tr('back')}</button>`;
  t.dataset.view = titleView;
  if (titleView === 'main') {
    const h = heroes[last];
    t.innerHTML = `${bg}${langs}<div class="logo"><h1>${tr('title')}</h1><p>${tr('tagline')}</p></div>
      <nav class="tmenu">${h ? `<button class="btn go big" data-t="continue">${tr('continue')}<small>${heroLine(h)}${h.time ? " · " + played(h.time) : ""}</small></button>` : ''}<button class="btn big${h ? '' : ' go'}" data-t="new">${tr('newgame')}</button>
      <div class="row">${h ? `<button class="btn" data-t="saves">${tr('slots')}</button>` : ''}<button class="btn" data-t="settings">${tr('menu')}</button></div></nav>
      <p class="credits">${tr('credits')}</p>`;
  } else if (titleView === 'saves' || titleView === 'over') {
    const over = titleView === 'over';
    t.innerHTML = `${bg}${langs}<h2 class="choose">${tr('slots')}</h2>${over ? `<p class="warn">${tr('slot_full')}</p>` : ''}<div class="slots">${heroes.map((h, i) => (h
      ? `<div class="save" style="--rc:${CLASSES[h.cls].color}"><canvas width="112" height="112" data-hero="${h.cls}" data-slot="${i}"></canvas><div><small>${tr('slot_n', { n: i + 1 })}</small><b>${heroLine(h)}</b>${flames(h.acts)}<p>${h.acts >= 5 ? tr('slot_done') : tr('act', { n: h.acts + 1 }) + (h.maxFloor ? ' · ' + tr('floor', { n: h.maxFloor }) : '')}${h.time ? ' · ' + played(h.time) : ''}</p></div><div class="sbtn">${over ? `<button class="btn go" data-t="slot:${i}">${tr('slot_over')}</button>` : `<button class="btn go" data-t="load:${i}">${tr('slot_play')}</button><button class="btn small del" data-t="del:${i}">${tr(sureDel === i ? 'slot_sure' : 'slot_del')}</button>`}</div></div>`
      : `<div class="save none"><div><small>${tr('slot_n', { n: i + 1 })}</small><p>${tr('slot_free')}</p></div><div class="sbtn"><button class="btn" data-t="slot:${i}">${tr('newgame')}</button></div></div>`)).join('')}</div>${back}`;
  } else if (titleView === 'settings') {
    const S = A.G.settings;
    t.innerHTML = `${bg}${langs}<h2 class="choose">${tr('menu')}</h2><div class="cinfo sets">${['sound', 'music', 'shake'].map((k) => `<div class="setrow"><span>${tr(k)}</span><button class="btn${S[k] ? ' go' : ''}" data-t="toggle:${k}">${tr(S[k] ? 'on' : 'off')}</button></div>`).join('')}<div class="setrow"><span>${tr('fullscreen')}</span><button class="btn" data-t="fs">⛶</button></div><p class="hint">${tr('ctrl_pc')}</p><p class="hint">${tr('ctrl_touch')}</p></div>${back}`;
  } else {
    const cards = CLASS_ORDER.map((c) => `<button class="ccard${pickCls === c ? ' on' : ''}" data-t="pick:${c}" style="--rc:${CLASSES[c].color}"><canvas width="96" height="96" data-hero="${c}"></canvas><b>${L(CLASSES[c].name)}</b></button>`).join('');
    const c = pickCls && CLASSES[pickCls];
    const info = c ? `<div class="cinfo"><h3>${c.icon} ${L(c.name)}</h3><p>${L(c.blurb)}</p><div class="cskills">${c.skills.map((s) => `<span>${s.icon} ${L(s.name)}</span>`).join('')}</div>${heroes[pickSlot] ? `<p class="warn">⚠️ ${tr('overwrite')}</p>` : ''}<button class="btn go big" data-t="start">${tr('start')}</button></div>` : '';
    t.innerHTML = `${bg}${langs}<h2 class="choose">${tr('choose')}</h2><div class="cards">${cards}</div>${info}${back}`;
  }
}
function titleAct(a) {
  const [cmd, arg] = a.split(':'), { heroes, last } = A.slots();
  unlockAudio(); sfx('ui');
  if (cmd !== 'del') sureDel = -1;
  const pickView = (i) => { pickSlot = i; pickCls = null; titleView = 'pick'; renderTitle(); };
  const go = () => { $('title').hidden = true; $('hud').hidden = false; ui.dirty = true; cache.clear(); };
  switch (cmd) {
    case 'lang': A.changeLang(arg); cache.clear(); return renderTitle();
    case 'new': { const free = heroes.findIndex((h) => !h); if (free >= 0) return pickView(free); titleView = 'over'; return renderTitle(); }
    case 'slot': return pickView(+arg);
    case 'back': titleView = 'main'; return renderTitle();
    case 'saves': case 'settings': titleView = cmd; return renderTitle();
    case 'toggle': A.setSetting(arg, !A.G.settings[arg]); return renderTitle();
    case 'fs': return fullscreen();
    case 'pick': pickCls = arg; renderTitle(); { const b = $('title').querySelector('.cinfo'); if (b) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } return;
    case 'del': if (sureDel !== +arg) { sureDel = +arg; return renderTitle(); } sureDel = -1; A.deleteSlot(+arg); if (!A.slots().heroes.some(Boolean)) titleView = 'main'; return renderTitle();
    case 'continue': go(); return A.continueGame(last);
    case 'load': go(); return A.continueGame(+arg);
    case 'start': if (pickCls) { go(); A.newGame(pickCls, pickSlot); }
  }
}
function fullscreen() { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); }

export function initUI(api) {
  A = api;
  const hold = (el, on, off) => { el.addEventListener('pointerdown', (e) => { e.preventDefault(); unlockAudio(); on(e); }); if (off) for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(ev, off); };
  const acts = $('actions');
  for (let i = 3; i >= 0; i--) { const b = document.createElement('button'); b.className = 'sk'; b.dataset.i = i; b.innerHTML = `<span></span><i id="cdv${i}"></i><em>${i + 1}</em>`; acts.prepend(b); }
  acts.querySelectorAll('.sk').forEach((b) => hold(b, () => A.cast(+b.dataset.i)));
  hold($('bPot'), () => A.usePotion());
  hold($('bDodge'), () => A.dodge());
  hold($('bAtk'), () => { A.input.atk = true; $('bAtk').classList.add('down'); }, () => { A.input.atk = false; $('bAtk').classList.remove('down'); });
  hold($('prompt'), () => A.interact());
  $('bBag').onclick = () => ui.open('bag'); $('bSkills').onclick = () => ui.open('skills'); $('bBook').onclick = () => ui.open('book');
  $('bMenu').onclick = () => ui.open('menu'); $('bHome').onclick = () => ui.open('home');
  $('modalClose').onclick = () => ui.close();
  $('modal').addEventListener('click', (e) => { if (e.target === $('modal')) return ui.close(); const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act); });
  $('sleep').addEventListener('click', (e) => { if (e.target.closest('[data-act]')) wake(); });
  $('dialog').addEventListener('click', () => nextLine());
  $('storyNext').onclick = () => nextStory(); $('storySkip').onclick = () => { sfx('ui'); endStory(); };
  $('title').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) titleAct(b.dataset.t); });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  // a short buzz on every button press on phones
  document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && e.target.closest('button') && navigator.vibrate && e.isTrusted) navigator.vibrate(8); }, true);
  // small animated portraits (title parade, class cards, dialog, story)
  let lastA = performance.now();
  setInterval(() => {
    animT += 0.05;
    if (!$('title').hidden) $('title').querySelectorAll('canvas[data-hero]').forEach((cv) => drawPortrait(cv, 'hero', cv.dataset.hero, animT, cv.dataset.slot ? (A.slots().heroes[cv.dataset.slot] || {}).equip : null));
    const P = A.getP(), dt = Math.min(0.2, (performance.now() - lastA) / 1000); lastA = performance.now(); sceneT += dt;
    if (!$('title').hidden) { const bg = $('title').querySelector('.bg'); if (bg) paintScene(bg, 'title', animT * 0.8, { lights: Number(bg.dataset.lights) }); }
    if (dlg && P) drawPortrait($('dlgFace'), $('dialog').dataset.who, P.cls, animT, P.equip);
    if (st && P) { const p = st.pages[st.i]; paintScene($('storyArt'), p.scene, sceneT, { cls: P.cls, gear: P.equip, lights: p.lights, close: p.close }); if (typed < L(p).length) { typed += dt * 48; typeOn(); } }
  }, 50);
}
