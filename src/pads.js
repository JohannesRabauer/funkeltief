// Glimmerdeep – game controllers. Reads every connected pad once per frame and reports sticks and fresh button presses.
export const BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, BACK: 8, START: 9, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
export const BTN_NAME = ['X', 'Y', 'LB', 'RB']; // the four skills, in order
const state = new Map();
const dead = (v) => (Math.abs(v || 0) < 0.2 ? 0 : v);

/** Every connected pad: {i, x, y, ax, ay, now[], hit(b), used, lock, dir}. `dir` is a menu step from stick or cross, repeating while held. */
export function readPads(dt) {
  const out = [];
  for (const g of (navigator.getGamepads && navigator.getGamepads()) || []) {
    if (!g || g.connected === false) continue;
    let st = state.get(g.index); if (!st) state.set(g.index, (st = { prev: [], rep: 0, last: '', lock: false }));
    const now = Array.from(g.buttons, (b) => !!b && (b.pressed || b.value > 0.4)), prev = st.prev; st.prev = now;
    const [x, y, ax, ay] = [0, 1, 2, 3].map((k) => dead(g.axes[k]));
    if (st.lock && !now.some(Boolean)) st.lock = false;
    // one step per push, then a slow repeat
    const want = now[BTN.UP] || y < -0.6 ? 'up' : now[BTN.DOWN] || y > 0.6 ? 'down' : now[BTN.LEFT] || x < -0.6 ? 'left' : now[BTN.RIGHT] || x > 0.6 ? 'right' : '';
    let dir = '';
    if (want !== st.last) { dir = want; st.rep = 0.38; } else if (want && (st.rep -= dt) <= 0) { dir = want; st.rep = 0.13; }
    st.last = want;
    out.push({ i: g.index, x, y, ax, ay, now, dir, hit: (b) => !!now[b] && !prev[b], used: now.some(Boolean) || Math.hypot(x, y) > 0.35 || Math.hypot(ax, ay) > 0.35, get lock() { return st.lock; }, set lock(v) { st.lock = v; } });
  }
  return out;
}
