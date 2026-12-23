// Funkeltief – procedural dungeon generation (pure, testable in Node).
import { ACTS, actOfFloor, isBossFloor, CAMPAIGN_FLOORS, FLOORS_PER_ACT, tierOf } from './data.js';

export function rng32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** tiles: 0 = wall/void, 1 = floor, 2 = floor that is blocked (town furniture) */
export function generate(floor, seed) {
  const rnd = rng32(seed);
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const boss = isBossFloor(floor);
  const W = boss ? 42 : 52, H = W;
  const tiles = new Uint8Array(W * H);
  const rooms = [];
  const overlaps = (r) => rooms.some((o) => r.x < o.x + o.w + 2 && o.x < r.x + r.w + 2 && r.y < o.y + o.h + 2 && o.y < r.y + r.h + 2);
  const add = (r) => { r.cx = r.x + r.w / 2; r.cy = r.y + r.h / 2; rooms.push(r); for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) tiles[y * W + x] = 1; };

  if (boss) add({ x: ri(3, W - 17), y: ri(3, H - 17), w: 13, h: 13, arena: true });
  const want = boss ? 7 : 11 + Math.min(4, Math.floor(tierOf(floor) / 4));
  for (let i = 0; i < 400 && rooms.length < want; i++) {
    const w = ri(5, 9), h = ri(5, 9);
    const r = { x: ri(2, W - w - 3), y: ri(2, H - h - 3), w, h };
    if (!overlaps(r)) add(r);
  }

  // connect with a minimum spanning tree, plus a couple of loops
  const carve = (x, y) => { for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) { const xx = x + dx, yy = y + dy; if (xx > 0 && yy > 0 && xx < W - 1 && yy < H - 1) tiles[yy * W + xx] = 1; } };
  const link = (a, b) => {
    let x = Math.floor(a.cx), y = Math.floor(a.cy);
    const tx = Math.floor(b.cx), ty = Math.floor(b.cy);
    const xFirst = rnd() < 0.5;
    const goX = () => { while (x !== tx) { carve(x, y); x += Math.sign(tx - x); } };
    const goY = () => { while (y !== ty) { carve(x, y); y += Math.sign(ty - y); } };
    if (xFirst) { goX(); goY(); } else { goY(); goX(); }
    carve(x, y);
  };
  const d2 = (a, b) => (a.cx - b.cx) ** 2 + (a.cy - b.cy) ** 2;
  const inTree = [0];
  while (inTree.length < rooms.length) {
    let best = null;
    for (const i of inTree) for (let j = 0; j < rooms.length; j++) {
      if (inTree.includes(j)) continue;
      const d = d2(rooms[i], rooms[j]);
      if (!best || d < best.d) best = { i, j, d };
    }
    link(rooms[best.i], rooms[best.j]);
    inTree.push(best.j);
  }
  for (let k = 0; k < 2 && rooms.length > 3; k++) {
    const a = rooms[ri(0, rooms.length - 1)], b = rooms[ri(0, rooms.length - 1)];
    if (a !== b && !a.arena && !b.arena) link(a, b);
  }

  // distances for picking start and exit
  const bfs = (sx, sy) => {
    const dist = new Int16Array(W * H).fill(-1);
    const q = [sy * W + sx]; dist[q[0]] = 0;
    for (let h = 0; h < q.length; h++) {
      const c = q[h], cx = c % W, cy = (c / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = (cy + dy) * W + cx + dx;
        if (tiles[n] === 1 && dist[n] < 0) { dist[n] = dist[c] + 1; q.push(n); }
      }
    }
    return dist;
  };
  const roomDist = (dist, r) => dist[Math.floor(r.cy) * W + Math.floor(r.cx)];
  let startRoom, exitRoom;
  if (boss) {
    exitRoom = rooms[0];
    const dist = bfs(Math.floor(exitRoom.cx), Math.floor(exitRoom.cy));
    startRoom = rooms.slice(1).reduce((a, b) => (roomDist(dist, b) > roomDist(dist, a) ? b : a));
  } else {
    startRoom = rooms[0];
    const dist = bfs(Math.floor(startRoom.cx), Math.floor(startRoom.cy));
    exitRoom = rooms.slice(1).reduce((a, b) => (roomDist(dist, b) > roomDist(dist, a) ? b : a));
  }
  startRoom.start = true; exitRoom.exit = true;

  // populate
  const act = ACTS[actOfFloor(floor)];
  const fInAct = (floor - 1) % FLOORS_PER_ACT;
  // each floor of an act brings one more kind of creature
  const roster = floor <= CAMPAIGN_FLOORS ? act.mobs.slice(0, 3 + fInAct) : act.mobs;
  const spawns = [], props = [];
  const used = new Set();
  const spot = (r, margin = 1) => {
    for (let i = 0; i < 30; i++) {
      const x = ri(r.x + margin, r.x + r.w - 1 - margin), y = ri(r.y + margin, r.y + r.h - 1 - margin);
      const k = y * W + x;
      if (!used.has(k)) { used.add(k); return { x: x + 0.5, y: y + 0.5 }; }
    }
    return { x: r.cx, y: r.cy };
  };
  used.add(Math.floor(exitRoom.cy) * W + Math.floor(exitRoom.cx));
  const normal = rooms.filter((r) => !r.start && !r.arena);
  for (const r of normal) {
    const n = Math.round((r.w * r.h) / 10) + ri(1, 2) + Math.min(3, Math.floor(tierOf(floor) / 5));
    const main = roster[ri(0, roster.length - 1)];
    for (let i = 0; i < n; i++) {
      const type = rnd() < 0.6 ? main : roster[ri(0, roster.length - 1)];
      spawns.push({ ...spot(r), type });
    }
    if (floor > 1 && rnd() < 0.3) spawns.push({ ...spot(r), type: main, elite: true });
    if (rnd() < 0.4) props.push({ ...spot(r), kind: 'chest' });
    const pots = ri(1, 3);
    for (let i = 0; i < pots; i++) spawns.push({ ...spot(r, 0), type: 'pot' });
  }
  // the middle floor of every act is held by a champion
  if (!boss && (fInAct === 2 || fInAct === 4) && normal.length) { const big = normal.reduce((a, b) => (b.w * b.h > a.w * a.h ? b : a)); spawns.push({ ...spot(big), type: roster[roster.length - 1], elite: true, champ: true }); }
  if (normal.length) {
    const pr = normal[ri(0, normal.length - 1)];
    props.push({ ...spot(pr), kind: 'page' });
    if (rnd() < 0.6) props.push({ ...spot(normal[ri(0, normal.length - 1)]), kind: 'shrine' });
  }
  const out = {
    w: W, h: H, tiles, rooms, floor, boss: null, exit: null, spawns, props,
    start: { x: startRoom.cx, y: startRoom.cy },
  };
  if (boss) out.boss = { x: exitRoom.cx, y: exitRoom.cy, type: act.boss, room: exitRoom };
  else out.exit = { x: Math.floor(exitRoom.cx) + 0.5, y: Math.floor(exitRoom.cy) + 0.5 };
  return out;
}

const TOWN = [
  '########################',
  '#......................#',
  '#.T..........T.......T.#',
  '#...HH....HH.....HH....#',
  '#...HH....HH.....HH....#',
  '#......................#',
  '#......................#',
  '#......................#',
  '#.T.........L........T.#',
  '#................S.....#',
  '#......................#',
  '#......................#',
  '#..HH..............HH..#',
  '#..HH..............HH..#',
  '#...........W..........#',
  '#......................#',
  '#......T........T......#',
  '#.T..................T.#',
  '#......................#',
  '########################',
];
export function townMap() {
  const H = TOWN.length, W = TOWN[0].length;
  const tiles = new Uint8Array(W * H);
  const props = [];
  let hi = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = TOWN[y][x];
    tiles[y * W + x] = c === '#' ? 0 : c === '.' ? 1 : 2;
    if (c === 'T') props.push({ kind: 'tree', x: x + 0.5, y: y + 0.5 });
    if (c === 'L') props.push({ kind: 'lantern', x: x + 0.5, y: y + 0.5 });
    if (c === 'W') props.push({ kind: 'well', x: x + 0.5, y: y + 0.5 });
    if (c === 'S') props.push({ kind: 'stall', x: x + 0.5, y: y + 0.5 });
    if (c === 'H' && TOWN[y - 1][x] !== 'H' && TOWN[y][x - 1] !== 'H') props.push({ kind: 'house', x: x + 1, y: y + 1, v: hi++ });
  }
  props.push({ kind: 'npc', id: 'oma', x: 10.5, y: 9.5 });
  props.push({ kind: 'npc', id: 'krims', x: 16.5, y: 10.6 });
  props.push({ kind: 'npc', id: 'ratqueen', x: 7.5, y: 8.5, act: 0 });
  props.push({ kind: 'npc', id: 'knollo', x: 8.5, y: 13.5, act: 1 });
  props.push({ kind: 'npc', id: 'crab', x: 15.5, y: 14.5, act: 2 });
  props.push({ kind: 'npc', id: 'kleckso', x: 15.5, y: 6.5, act: 3 });
  props.push({ kind: 'npc', id: 'king', x: 12.5, y: 5.5, act: 4 });
  return { w: W, h: H, tiles, rooms: [], floor: 0, town: true, spawns: [], props, start: { x: 12.5, y: 11.5 }, exit: null, boss: null };
}
