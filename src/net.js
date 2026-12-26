// Glimmerdeep – the line between players on different computers. Their browsers talk to each other directly (WebRTC); no server of ours is involved.
// To find each other they leave a note on two public message relays (MQTT). What the note says is encrypted with a key made from the room code,
// so the relays see neither the code nor the network addresses in it. Once the line stands, the relays are not needed any more.
const RELAYS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
const ICE = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }]; // tells a browser what its address looks like from outside
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', LEN = 8; // nothing that can be mistaken for something else
const enc = new TextEncoder(), dec = new TextDecoder();
const local = () => /[?&]net=local\b/.test(location.search); // for tests: several tabs of one browser, without any relay

export const makeCode = () => Array.from(crypto.getRandomValues(new Uint32Array(LEN)), (n) => LETTERS[n % LETTERS.length]).join('');
/** What somebody typed or pasted, a whole link included: the code, or '' if it is none. */
export function readCode(s) { s = String(s || ''); const m = s.match(/room=([^&\s]+)/i); s = (m ? m[1] : s).toUpperCase().replace(/[^A-Z0-9]/g, ''); return s.length === LEN && [...s].every((c) => LETTERS.includes(c)) ? s : ''; }
export const showCode = (c) => c.slice(0, 4) + '-' + c.slice(4);

// ------------------------------------------------------------------ the notes
/** From the code: a key, and the place on the relays where the room can be found. */
async function secrets(code) {
  const raw = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode('glimmerdeep-room-1'), iterations: 250000, hash: 'SHA-256' }, raw, 384));
  return { key: await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), topic: 'gd1/' + Array.from(bits.slice(32), (b) => b.toString(16).padStart(2, '0')).join('') };
}
async function seal(key, o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(o)))), out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12); return out; }
async function unseal(key, b) { try { return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)))); } catch { return null; } }

const str = (s) => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
export function packet(head, ...parts) { let n = parts.reduce((a, p) => a + p.length, 0); const l = []; do { const q = n % 128; n = Math.floor(n / 128); l.push(n ? q | 128 : q); } while (n); const out = new Uint8Array(1 + l.length + parts.reduce((a, p) => a + p.length, 0)); out[0] = head; out.set(l, 1); let at = 1 + l.length; for (const p of parts) { out.set(p, at); at += p.length; } return out; }
/** Cuts what has arrived into whole packets: [[head, body]…, rest]. */
export function packets(buf) {
  const out = []; let at = 0;
  for (;;) {
    let n = 0, m = 1, i = at + 1, b; if (i >= buf.length) break;
    do { if (i >= buf.length) return [out, buf.slice(at)]; b = buf[i++]; n += (b & 127) * m; m *= 128; } while (b & 128 && m < 3e8);
    if (i + n > buf.length) break; out.push([buf[at], buf.slice(i, i + n)]); at = i + n;
  }
  return [out, buf.slice(at)];
}
/** One relay, as little of MQTT 3.1.1 as is needed to listen in one place and leave notes in others. Comes back by itself when the line drops. */
function relay(url, place, got, state) {
  let ws = null, up = false, off = false, tries = 0, rest = new Uint8Array(0), beat = 0, again = 0;
  const say = (p) => { if (ws && ws.readyState === 1) ws.send(p); };
  function open() {
    if (off) return; rest = new Uint8Array(0);
    try { ws = new WebSocket(url, 'mqtt'); } catch { again = setTimeout(open, 15000); return; }
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => say(packet(0x10, str('MQTT'), [4, 2, 0, 60], str('gd' + makeCode() + makeCode())));
    ws.onmessage = (e) => {
      const a = new Uint8Array(e.data), b = new Uint8Array(rest.length + a.length); b.set(rest); b.set(a, rest.length); let l; [l, rest] = packets(b);
      for (const [h, body] of l) {
        if (h === 0x20) { if (body[1]) return ws.close(); say(packet(0x82, [0, 1], str(place), [0])); }
        else if (h === 0x90) { up = true; tries = 0; state(); }
        else if ((h & 0xf0) === 0x30) { const n = (body[0] << 8) | body[1]; got(body.slice(2 + n + (h & 6 ? 2 : 0))); }
      }
    };
    ws.onclose = () => { up = false; state(); if (!off) again = setTimeout(open, Math.min(30000, 1500 * 2 ** tries++)); };
  }
  open(); beat = setInterval(() => say(packet(0xc0)), 30000);
  return { get up() { return up; }, put: (to, bytes) => { if (up) say(packet(0x30, str(to), bytes)); }, close() { off = true; clearInterval(beat); clearTimeout(again); if (ws) ws.close(); } };
}
/** The same between tabs of one browser. */
function tabs(place, got, state) { const ch = new BroadcastChannel('gd-net'); let up = true; ch.onmessage = (e) => { if (e.data.to === place) got(new Uint8Array(e.data.b)); }; setTimeout(state, 0); return { get up() { return up; }, put: (to, b) => { if (up) ch.postMessage({ to, b }); }, close() { up = false; ch.close(); } }; }
/** Listens at `place` on every relay and hands on each note once. */
async function post(code, sub, got, state = () => {}) {
  const s = await secrets(code), place = s.topic + '/' + sub, seen = new Set();
  const take = async (b) => { if (b.length > 40000) return; const k = b.slice(0, 12).join(); if (seen.has(k)) return; seen.add(k); if (seen.size > 400) seen.clear(); const o = await unseal(s.key, b); if (o && typeof o === 'object') got(o); };
  let was = null; const all = [], tell = () => { const up = all.some((r) => r.up); if (up !== was) { was = up; state(up); } };
  all.push(...(local() ? [tabs(place, take, tell)] : RELAYS.map((u) => relay(u, place, take, tell))));
  return { get up() { return all.some((r) => r.up); }, async put(to, o) { const b = await seal(s.key, o); for (const r of all) r.put(s.topic + '/' + to, b); }, close() { for (const r of all) r.close(); } };
}

// ------------------------------------------------------------------ the line itself
/** Two channels: `send` arrives always and in order, `fast` arrives soon or never. */
function line(id, pc, host) {
  const slow = pc.createDataChannel('s', { negotiated: true, id: 0 }), quick = pc.createDataChannel('q', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 });
  const me = { id, lag: 0, open: false, onopen: null, onmsg: null, onend: null, pc, ended: false };
  let miss = 0, timer = 0;
  const hear = (e) => {
    miss = 0; if (typeof e.data !== 'string' || e.data.length > 400000) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.k === 'p') { if (quick.readyState === 'open') quick.send(JSON.stringify({ k: 'q', t: m.t })); return; }
    if (m.k === 'q') { const l = performance.now() - m.t; if (l >= 0 && l < 20000) me.lag = me.lag ? me.lag * 0.7 + l * 0.3 : l; return; }
    if (me.onmsg) me.onmsg(m);
  };
  const ready = () => { if (me.open || me.ended || slow.readyState !== 'open' || quick.readyState !== 'open') return; me.open = true; timer = setInterval(() => { if (++miss > 10) return me.close(); if (quick.readyState === 'open' && quick.bufferedAmount < 20000) quick.send(JSON.stringify({ k: 'p', t: performance.now() })); }, 1000); if (me.onopen) me.onopen(); };
  for (const c of [slow, quick]) { c.onopen = ready; c.onmessage = hear; c.onclose = () => me.close(); }
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') me.close(); };
  me.send = (o) => { if (slow.readyState === 'open') try { slow.send(JSON.stringify(o)); } catch { me.close(); } };
  me.fast = (o) => { if (quick.readyState === 'open' && quick.bufferedAmount < 40000) try { quick.send(JSON.stringify(o)); } catch { /* the next one will do */ } };
  /** `last`: something to say before the line goes. */
  me.close = (last) => { if (me.ended) return; me.ended = true; clearInterval(timer); if (last) me.sendLast(last); setTimeout(() => pc.close(), last ? 400 : 0); if (me.onend) me.onend(); };
  me.sendLast = (o) => { if (slow.readyState === 'open') try { slow.send(JSON.stringify(o)); } catch { /* gone already */ } };
  return me;
}
const peer = () => new RTCPeerConnection({ iceServers: local() ? [] : ICE });
/** Waits until the browser knows its own addresses, but not for ever. */
const settled = (pc) => new Promise((ok) => { if (pc.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); });

/** Opens a room and waits for guests. onLine(line) for everybody who comes, onState(true/false) when the relays can(not) be reached. */
export async function openRoom(code, onLine, onState) {
  const known = new Map(); let shut = false;
  const box = await post(code, 'h', async (m) => {
    if (shut || m.t !== 'offer' || typeof m.id !== 'string' || !/^[A-Z0-9]{8,20}$/.test(m.id) || typeof m.sdp !== 'string') return;
    const old = known.get(m.id); if (old) { if (old.answer) box.put(m.id, old.answer); return; }
    if ([...known.values()].filter((k) => !k.l.ended).length > 8) return;
    const pc = peer(), l = line(m.id, pc, true), k = { l, answer: null }; known.set(m.id, k); if (known.size > 60) known.delete(known.keys().next().value);
    const late = setTimeout(() => { if (!l.open) l.close(); }, 30000); l.onopen = () => { clearTimeout(late); if (shut) l.close(); else onLine(l); };
    try { await pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); await pc.setLocalDescription(await pc.createAnswer()); await settled(pc); k.answer = { t: 'answer', sdp: pc.localDescription.sdp }; box.put(m.id, k.answer); } catch { l.close(); }
  }, onState);
  return { get up() { return box.up; }, close() { shut = true; box.close(); } };
}
/** Knocks at a room. Resolves to the line, or throws 'relay' (no relay can be reached), 'nobody' (no such room) or 'blocked' (the networks do not let each other through). */
export async function joinRoom(code, patience = 25000, silence = 12000) {
  const id = makeCode() + makeCode(), pc = peer(), l = line(id, pc, false); let answered = false, box = null, t = 0, t2 = 0;
  try {
    return await new Promise((ok, no) => {
      l.onopen = () => ok(l); l.onend = () => no(new Error(answered ? 'blocked' : 'nobody'));
      const over = setTimeout(() => no(new Error(!box || !box.up ? 'relay' : answered ? 'blocked' : 'nobody')), patience); t = over;
      (async () => {
        await pc.setLocalDescription(await pc.createOffer()); const [, b] = await Promise.all([settled(pc), post(code, id, (m) => { if (m.t !== 'answer' || answered || typeof m.sdp !== 'string') return; answered = true; pc.setRemoteDescription({ type: 'answer', sdp: m.sdp }).catch(() => no(new Error('blocked'))); })]);
        box = b; const knock = () => { if (!answered && !l.ended) { if (box.up) { if (!t2) t2 = setTimeout(() => { if (!answered) no(new Error('nobody')); }, silence); box.put('h', { t: 'offer', id, sdp: pc.localDescription.sdp }); } setTimeout(knock, box.up ? 3000 : 250); } }; knock();
      })().catch(() => no(new Error('blocked')));
    });
  } catch (e) { l.onend = null; l.close(); throw e; } finally { clearTimeout(t); clearTimeout(t2); if (box) box.close(); }
}
/** Calls fn about thirty times a second even while the page is in the background, where the browser stops drawing. */
export function pulse(fn) {
  try { const url = URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 33)'], { type: 'text/javascript' })), w = new Worker(url); w.onmessage = fn; URL.revokeObjectURL(url); return () => w.terminate(); } catch { const t = setInterval(fn, 33); return () => clearInterval(t); }
}
