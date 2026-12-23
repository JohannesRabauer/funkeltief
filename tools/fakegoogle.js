// A pretend Google for testing the backup without an account. Open the game with ?debug, then: await import('/tools/fakegoogle.js')
//   FAKE.next = 'B' chooses the account for the next login that shows the account picker
//   FAKE.fail = 'popup' | 'net' | 401;  FAKE.logins, FAKE.uploads count what happened; the "Drive" survives reloads in localStorage['fake-drive']
const key = (a) => 'fake-drive' + (a === 'A' ? '' : '-' + a), read = (a = 'A') => JSON.parse(localStorage[key(a)] || '[]'), write = (l, a = 'A') => { localStorage[key(a)] = JSON.stringify(l); };
const mail = (a) => (a === 'A' ? 'test@example.com' : `test-${a}@example.com`);
const sum = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(16) + s.length; };
const FAKE = (window.FAKE = { fail: '', next: 'A', logins: 0, of(a) { const f = read(a)[0]; return f && JSON.parse(f.body); }, put(a, d) { const l = read(a); l[0] = { id: 'f1', body: JSON.stringify(d) }; write(l, a); }, uploads: 0, read, get data() { const f = read()[0]; return f && JSON.parse(f.body); }, set data(d) { FAKE.put('A', d); } });
window.FT.clientId = 'test';
window.google = { accounts: { oauth2: {
  hasGrantedAllScopes: () => true,
  initTokenClient: (o) => ({ requestAccessToken: () => setTimeout(() => { FAKE.logins++; if (FAKE.fail === 'popup') o.error_callback({ type: 'popup_closed' }); else if (FAKE.fail === 'pad') o.error_callback({ type: 'popup_failed_to_open' }); else o.callback({ access_token: o.hint ? (o.hint.match(/test-(\w+)@/) || [, 'A'])[1] : FAKE.next, expires_in: '3599' }); }, 50) }),
} } };
const real = window.fetch;
window.fetch = async (url, o = {}) => {
  url = String(url); if (!url.startsWith('https://www.googleapis.com/')) return real(url, o);
  if (FAKE.fail === 'net') throw new TypeError('Failed to fetch');
  const out = (x, status = 200) => new Response(status === 204 ? null : JSON.stringify(x), { status }); if (FAKE.fail === 401) return out({}, 401);
  const who = o.headers.Authorization.slice(7), l = read(who), id = (url.match(/files\/(\w+)/) || [])[1], f = l.find((x) => x.id === id), meta = (x) => ({ id: x.id, md5Checksum: sum(x.body) });
  if (url.includes('/about')) return out({ user: { displayName: 'Test <Spieler>', emailAddress: mail(who), permissionId: 'p' + who } });
  if (url.includes('/upload/')) { FAKE.uploads++; if (o.method === 'PATCH') { f.body = o.body; write(l, who); return out(meta(f)); } const n = { id: 'f' + (l.length + 1), body: o.body.split('\r\n\r\n')[2].split('\r\n--')[0] }; l.push(n); write(l, who); return out(meta(n)); }
  if (o.method === 'DELETE') { write(l.filter((x) => x !== f), who); return out(null, 204); }
  if (id) return out(JSON.parse(f.body));
  return out({ files: l.map(meta) });
};
