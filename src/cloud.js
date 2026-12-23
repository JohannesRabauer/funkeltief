// Funkeltief – optional backup of the saved games in the player's own Google Drive.
// The game asks for one permission only (drive.appdata): a hidden folder that belongs to this game. It cannot see any other file.
// Nothing is loaded from Google before the player opens the backup page or has switched the backup on.
import { merge, choose } from './merge.js';

// public by design: Google only accepts it from the game's own web address
export const CLIENT_ID = '196182038823-gv02bttt1nke5rm2jc68ptoh7h6sjkrg.apps.googleusercontent.com';
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata', KEY = 'funkeltief-cloud', FILE = 'funkeltief-save.json';
const API = 'https://www.googleapis.com/drive/v3', UP = 'https://www.googleapis.com/upload/drive/v3';
const EVERY = 60e3; // at most one upload a minute while playing

let H = null, st = {}, tok = null, script = null, timer = 0, lastUp = 0, busy = null, pend = null;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage may be unavailable */ } };
const tell = () => H && H.changed();

export const cloud = {
  get ready() { return !!(CLIENT_ID || (window.FT && window.FT.clientId)); },
  get on() { return !!st.on && this.ready; },
  get live() { return !!tok && tok.until > Date.now(); },
  get busy() { return !!busy; },
  get who() { return st.name || st.email || ''; },
  get saved() { return st.saved || 0; },
  /** 'newer' = another device has saved in the meantime, 'login' = Google wants to be asked again, 'error' = no connection */
  problem: '',
  synced: false, // this visit has compared both copies
  get questions() { return pend ? pend.m.ask : []; },

  /** hooks: {read() -> {heroes, gone}, write({heroes, gone}), playing(), changed()} */
  init(hooks) { H = hooks; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { st = {}; } if (this.on) this.prepare(); },
  /** Fetches Google's login script early, so the login window opens right on the click. */
  prepare() {
    if (!this.ready) return Promise.reject(new Error('off'));
    if (!script) script = new Promise((ok, no) => {
      if (window.google && window.google.accounts) return ok();
      const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = () => ok(); s.onerror = () => { script = null; no(new Error('net')); }; document.head.append(s);
    });
    script.catch(() => {}); return script;
  },
  /** Compares both copies. Call it from a click: Google may want to open its window. True = done, false = the player has to choose. */
  sync() { return run(async () => {
    await login();
    const f = await find(), remote = f ? await call(`${API}/files/${f.id}?alt=media`) : { heroes: [], gone: {} };
    if (!remote || !Array.isArray(remote.heroes)) throw new Error('format');
    const m = merge(H.read(), remote, st.base);
    pend = { m, f, same: f && !m.ask.length && JSON.stringify([m.heroes, m.gone]) === JSON.stringify([remote.heroes, remote.gone]) };
    if (m.ask.length) return false;
    return finish();
  }); },
  answer(takeRemote) { if (!pend || !pend.m.ask.length) return Promise.resolve(true); choose(pend.m, pend.m.ask[0], takeRemote); if (pend.m.ask.length) { tell(); return Promise.resolve(false); } return run(finish); },
  /** The game has saved on this device: carry it over soon. */
  touch() { if (this.on && this.synced && !timer) timer = setTimeout(() => { timer = 0; this.push().catch(() => {}); }, Math.max(1500, lastUp + EVERY - Date.now())); },
  /** From the menu of a running game: log in again and carry on uploading, as long as no other device was faster. */
  renew() { return run(async () => { await login(); const f = await find(); if (!this.synced) { if (f && f.md5Checksum !== st.md5) { problem('newer'); return false; } this.synced = true; } if (f && f.md5Checksum !== st.md5) { problem('newer'); return false; } await upload(H.read(), f); return true; }); },
  /** Uploads without asking anybody, or leaves it for later. */
  push() {
    if (!this.on || !this.synced || pend) return Promise.resolve(false);
    if (!this.live) { problem('login'); return Promise.resolve(false); }
    return run(async () => {
      const f = await find();
      if (f && f.md5Checksum !== st.md5) { problem('newer'); return false; } // never write over what another device has saved
      await upload(H.read(), f); return true;
    });
  },
  /** Forgets the login on this device. The copy in Drive stays. */
  off() { clearTimeout(timer); timer = 0; tok = null; pend = null; st = { base: st.base }; this.synced = false; this.problem = ''; keep(); tell(); }, // the last common state stays, so logging in again asks nothing it need not ask
  /** Deletes the copy in Drive and forgets the login. */
  erase() { return run(async () => { await login(); for (const f of await list()) await call(`${API}/files/${f.id}`, { method: 'DELETE' }); this.off(); return true; }); },
};

function problem(p) { if (cloud.problem !== p) { cloud.problem = p; tell(); if (p && H.warn) H.warn(p); } }
/** One thing at a time; errors become a state the menu can show. */
function run(fn) {
  const job = (busy || Promise.resolve()).catch(() => {}).then(fn);
  const mine = job.finally(() => { if (busy === mine) busy = null; tell(); }); busy = mine; tell();
  return mine.catch((e) => { if (e.message === 'login') { tok = null; problem('login'); } else problem('error'); throw e; });
}
async function finish() {
  const { m, f, same } = pend; pend = null;
  if (H.playing()) { problem('newer'); return false; } // a running game is never swapped out from under the player
  H.write({ heroes: m.heroes, gone: m.gone });
  if (same) { note(m, f); } else await upload(m, f);
  st.on = true; cloud.synced = true; keep(); return true;
}
function note(d, f) { st.base = {}; for (const h of d.heroes) if (h) st.base[h.id] = h.last || 0; st.md5 = f.md5Checksum; st.saved = Date.now(); keep(); problem(''); }
async function upload(d, f) {
  const data = { v: 1, heroes: d.heroes, gone: d.gone }, body = JSON.stringify(data); lastUp = Date.now(); let r;
  if (f) r = await call(`${UP}/files/${f.id}?uploadType=media&fields=id,md5Checksum`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body });
  else {
    const b = 'funkeltief' + Math.random().toString(36).slice(2);
    r = await call(`${UP}/files?uploadType=multipart&fields=id,md5Checksum`, { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b }, body: `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name: FILE, parents: ['appDataFolder'] })}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--` });
  }
  note(data, r);
}
const list = async () => (await call(`${API}/files?spaces=appDataFolder&orderBy=createdTime&fields=files(id,md5Checksum)&q=${encodeURIComponent(`name='${FILE}'`)}`)).files || [];
const find = async () => (await list())[0] || null;
async function call(url, o = {}) {
  const r = await fetch(url, { ...o, headers: { ...o.headers, Authorization: 'Bearer ' + tok.token }, signal: AbortSignal.timeout(12000) });
  if (r.status === 401) throw new Error('login');
  if (!r.ok) throw new Error('http ' + r.status);
  return r.status === 204 ? null : r.json();
}
async function login() {
  if (cloud.live) return;
  await cloud.prepare();
  const oa = window.google.accounts.oauth2;
  tok = await new Promise((ok, no) => {
    const fail = () => no(new Error('login'));
    oa.initTokenClient({
      client_id: CLIENT_ID || window.FT.clientId, scope: SCOPE, prompt: '', ...(st.email ? { hint: st.email } : {}),
      callback: (r) => (r.access_token && oa.hasGrantedAllScopes(r, SCOPE) ? ok({ token: r.access_token, until: Date.now() + (Number(r.expires_in) - 60) * 1000 }) : fail()),
      error_callback: fail,
    }).requestAccessToken();
  });
  if (!st.email) try { const u = (await call(`${API}/about?fields=user(displayName,emailAddress)`)).user; st.name = u.displayName; st.email = u.emailAddress; } catch { /* only used for display and to skip the account picker */ }
}
