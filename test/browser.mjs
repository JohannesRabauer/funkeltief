// A stand-in for the browser, just big enough to run the real game in Node: nothing is drawn and nothing makes a sound.
// Chance is replaced by a fixed sequence, so every run of the tests is the same.
export function pretendBrowser(url = 'http://localhost/?debug') {
  const any = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'length' ? 0 : k === Symbol.iterator ? [][Symbol.iterator].bind([]) : k === 'then' ? undefined : any()), set: () => true, apply: () => any(), construct: () => any() });
  const ctx = new Proxy({}, { get: (t, k) => (k in t ? t[k] : k === 'measureText' ? () => ({ width: 10 }) : k === 'getImageData' || k === 'createImageData' ? (a, b, w = a, h = b) => ({ data: new Uint8ClampedArray(4 * w * h), width: w, height: h }) : k.toString().startsWith('create') ? any : () => {}), set: (t, k, v) => { t[k] = v; return true; } });
  class El {
    constructor(tag = 'div') { this.tagName = tag.toUpperCase(); this.style = { setProperty() {}, removeProperty() {} }; this.dataset = {}; this.hidden = false; this.cls = new Set(); this.width = 300; this.height = 150; this.kids = []; this.textContent = ''; this.html = ''; this.on = {}; const c = this.cls; this.classList = { add: (...a) => a.forEach((x) => c.add(x)), remove: (...a) => a.forEach((x) => c.delete(x)), contains: (x) => c.has(x), toggle: (x, f = !c.has(x)) => (f ? c.add(x) : c.delete(x), f) }; }
    get innerHTML() { return this.html; } set innerHTML(v) { this.html = String(v); if (/undefined|NaN|\[object/.test(this.html.replace(/<[^>]*>/g, ''))) El.odd.push(this.html.replace(/<[^>]*>/g, ' ').match(/.{0,60}(undefined|NaN|\[object).{0,30}/)[0]); }
    get children() { return new Proxy(this.kids, { get: (t, k) => (/^\d+$/.test(String(k)) ? (t[k] ||= new El()) : t[k]) }); }
    get firstChild() { return this.kids[0] ||= new El(); } get firstElementChild() { return this.firstChild; } get parentNode() { return this.dad ||= new El(); } get parentElement() { return this.parentNode; }
    getContext() { return ctx; } toDataURL() { return 'data:,'; } querySelector(q) { return (this.found ||= {})[q] ||= new El(); } querySelectorAll() { return []; } closest() { return null; } matches() { return false; }
    addEventListener(k, f) { (this.on[k] ||= []).push(f); } removeEventListener() {} append() {} appendChild() {} prepend() {} remove() {} insertAdjacentHTML() {} setAttribute() {} getAttribute() { return null; } removeAttribute() {} focus() {} blur() {} click() {} scrollIntoView() {} setPointerCapture() {}
    getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100 }; } get offsetWidth() { return 100; } get offsetParent() { return null; } get clientWidth() { return 100; }
  }
  El.odd = [];
  const byId = new Map(), doc = new El('document'), u = new URL(url), store = new Map();
  Object.assign(doc, { body: new El('body'), documentElement: new El('html'), head: new El('head'), hidden: false, getElementById: (id) => { if (!byId.has(id)) byId.set(id, new El()); return byId.get(id); }, createElement: (t) => new El(t) });
  const put = (k, v) => Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  put('window', globalThis); put('document', doc); put('location', u); put('innerWidth', 1280); put('innerHeight', 720); put('devicePixelRatio', 1);
  put('localStorage', { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() });
  put('navigator', { getGamepads: () => [], onLine: false, language: 'de' }); put('matchMedia', () => ({ matches: false, addEventListener() {} })); put('addEventListener', () => {}); put('requestAnimationFrame', () => 0); put('cancelAnimationFrame', () => {}); put('Image', El); put('OffscreenCanvas', El);
  let s = 20260101; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { store, odd: El.odd, reseed: (n) => { s = n; } };
}
