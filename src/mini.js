// Glimmerdeep – the three mini-games: picking a lock, fishing, and a dice game called Pig.
// Each one opens over the game, pauses it, and reports back through a callback. One button is enough for all of them.
import { tr } from './i18n.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
let cur = null, raf = 0;

export const mini = {
  auto: null, // set by the playtest bot: (kind) => result, skips the game itself
  active: () => !!cur,
  tap: () => { if (cur && cur.tap) cur.tap(); },
  cancel: () => { if (cur) finish(cur.cancelValue); },
  close: () => { cancelAnimationFrame(raf); cur = null; $('minigame').hidden = true; },
};

function finish(v) { const cb = cur.cb; mini.close(); cb(v); }
function open(title, body, game) {
  cur = game; $('minigame').hidden = false;
  $('minigame').innerHTML = `<div class="card small center mg"><h2>${title}</h2>${body}</div>`;
  $('minigame').querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { if (cur) cur[b.dataset.m](); }));
  if (!game.step) return;
  let last = performance.now();
  const loop = (now) => { if (cur !== game) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; game.step(dt); if (cur === game) raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
}
const buttons = (main) => `<div class="row"><button class="btn small" data-m="quit">${tr('mg_leave')}</button><button class="btn go big" data-m="tap">${main}</button></div>`;

/** Three pins, each faster and tighter than the last. cb(true) = open, cb(false) = pick broken, cb(null) = left alone. */
export function lockGame(level, cb) {
  if (mini.auto) return cb(mini.auto('lock'));
  let pin = 0, miss = 0, t = 0, zone = 0.5;
  const width = () => Math.max(0.12, 0.24 - pin * 0.04 - level * 0.01);
  const place = () => {
    zone = 0.1 + Math.random() * (0.8 - width()); t = Math.random() * 2;
    const z = $('mgZone'); z.style.left = zone * 100 + '%'; z.style.width = width() * 100 + '%';
    $('mgState').textContent = '🔩'.repeat(pin) + '▫️'.repeat(3 - pin) + '   ' + '📎'.repeat(3 - miss);
  };
  let pos = 0;
  const g = {
    cb, cancelValue: null, quit: () => finish(null),
    step(dt) { t += dt * (0.75 + pin * 0.25 + level * 0.05); pos = Math.abs(((t % 2) + 2) % 2 - 1); $('mgMark').style.left = pos * 100 + '%'; },
    tap() {
      if (pos >= zone && pos <= zone + width()) { pin++; sfx('ui'); if (pin === 3) { sfx('chest'); return finish(true); } }
      else { miss++; sfx('no'); if (miss === 3) { sfx('break'); return finish(false); } }
      place();
    },
  };
  open('🔓 ' + tr('mg_lock'), `<p>${tr('mg_lock_d')}</p><p id="mgState" class="mgstate"></p><div class="mgbar"><i id="mgZone"></i><b id="mgMark"></b></div>${buttons(tr('mg_lock_b'))}`, g);
  place();
}

/** Wait for the bite, then pull. cb(true) = something is on the hook. */
export function fishGame(cb) {
  if (mini.auto) return cb(mini.auto('fish'));
  let t = 1.4 + Math.random() * 2.8, state = 'wait', nib = 0.6 + Math.random();
  const g = {
    cb, cancelValue: null, quit: () => finish(null),
    step(dt) {
      t -= dt; const f = $('mgFloat');
      if (state === 'wait') {
        nib -= dt; if (nib < 0) { nib = 0.7 + Math.random() * 1.2; f.classList.remove('nib'); void f.offsetWidth; f.classList.add('nib'); }
        if (t <= 0) { state = 'bite'; t = 0.75; f.className = 'bite'; $('mgText').textContent = tr('mg_fish_now'); sfx('thud'); }
      } else if (t <= 0) { sfx('no'); finish(false); }
    },
    tap() { if (state === 'bite') { sfx('item'); finish(true); } else { sfx('no'); finish(false); } },
  };
  open('🎣 ' + tr('mg_fish'), `<div class="mgwater"><span id="mgFloat">🔴</span></div><p id="mgText">${tr('mg_fish_d')}</p>${buttons(tr('mg_fish_b'))}`, g);
}

/** What the innkeeper does: hold at 20 in a round, sooner if that wins, later if he is far behind. */
export const pigHolds = (sum, own, other) => own + sum >= 30 || sum >= (other >= 24 ? 16 : other - own > 10 ? 14 : 10);
/** First to thirty; a one loses the round. cb(true) = the hero won. */
export function pigGame(cb) {
  if (mini.auto) return cb(mini.auto('pig'));
  let me = 0, he = 0, sum = 0, mine = true, die = 0, wait = 0;
  const F = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  const show = (msg) => { $('mgMe').textContent = me; $('mgHe').textContent = he; $('mgDie').textContent = F[die] || '🎲'; $('mgSum').textContent = sum; if (msg) $('mgText').textContent = msg; $('minigame').querySelectorAll('.mgpl button').forEach((b) => { b.disabled = !mine; }); };
  const roll = () => { die = 1 + Math.floor(Math.random() * 6); sfx('ui'); if (die === 1) { sum = 0; return false; } sum += die; return true; };
  const g = {
    cb, cancelValue: null, quit: () => finish(null),
    tap() { if (!mine) return; if (roll()) show(tr('pig_go')); else { mine = false; wait = 1.1; sfx('no'); show(tr('pig_one')); } },
    hold() { if (!mine || !sum) return; me += sum; sum = 0; sfx('gold'); if (me >= 30) return finish(true); mine = false; wait = 0.9; show(tr('pig_his')); },
    step(dt) {
      if (mine) return; wait -= dt; if (wait > 0) return; wait = 0.75;
      if (sum && pigHolds(sum, he, me)) { he += sum; sum = 0; if (he >= 30) return finish(false); mine = true; die = 0; return show(tr('pig_yours')); }
      if (roll()) show(tr('pig_his')); else { mine = true; show(tr('pig_hone')); }
    },
  };
  open('🎲 ' + tr('mg_pig'), `<div class="mgscore"><div><small>${tr('pig_you')}</small><b id="mgMe">0</b></div><div id="mgDie" class="mgdie">🎲</div><div><small>Oswin</small><b id="mgHe">0</b></div></div><p>${tr('pig_round')}: <b id="mgSum">0</b></p><p id="mgText">${tr('pig_go')}</p><div class="row mgpl"><button class="btn big" data-m="hold">${tr('pig_hold')}</button><button class="btn go big" data-m="tap">${tr('pig_roll')}</button></div><button class="btn small" data-m="quit">${tr('mg_leave')}</button>`, g);
  show();
}
