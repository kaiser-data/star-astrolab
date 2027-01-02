// The flat map: where every project sits, and what the fields are called.
//
// A map is only useful if places stay where they are. So the layout is built from
// scratch once; after that each refresh keeps every known project exactly in place
// and only seats the new ones, next to the projects they are most related to.
// (Clusters are recomputed every week and only about 60% of the projects stay in
// the same one, so positions can't hang on them.)

import { forceSimulation, forceX, forceY, forceCollide } from 'd3-force-3d';

/** Radius of the plate the stars lie on, in map units. */
export const PLATE = 1000;

/** A repeatable stand-in for Math.random. */
export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (v) => Math.round(v * 10) / 10;
const mean = (list, f) => list.reduce((s, x) => s + f(x), 0) / list.length;

/** Drawn size of a star. `val` grows with stars and with how connected a project is. */
export const starSize = (val) => 1.6 + Math.max(0, val - 1) ** 1.35 * 0.42;
const room = (n) => starSize(n.val) * 1.15 + 5; // radius of the spot a star needs
const FIELD_ROOM = 21; // a field of n stars gets a radius of FIELD_ROOM * sqrt(n)

/**
 * @param nodes [{ id, community, val, x, y, z }]  x/y/z: the 3D force layout, used for a first build only
 * @param links [{ source, target, weight }]
 * @param prior last week's result: { seats, fields, scale }, or nothing to build from scratch
 * @returns {{ seats: Map<id, {at: [x, y, height], field}>, fields: [{id, x, y, r, n}], scale }}
 */
export function seatStars(nodes, links, { prior = null } = {}) {
  const base = prior?.seats?.size ? prior : null;
  const { seats, fields, scale } = base ? keepAndAdd(nodes, links, base) : buildPlate(nodes);
  const count = new Map();
  for (const s of seats.values()) count.set(s.field, (count.get(s.field) ?? 0) + 1);
  return {
    seats,
    fields: fields.filter((f) => count.has(f.id))
      .map((f) => ({ id: f.id, x: f.x, y: f.y, r: round(FIELD_ROOM * Math.sqrt(count.get(f.id)) * scale), n: count.get(f.id) })),
    scale,
  };
}

// From scratch: the fields become neighbouring territories, sized by their number of
// stars; inside each, the stars keep the shape of the 3D layout and get pushed apart.
function buildPlate(nodes) {
  const groups = new Map();
  for (const n of nodes) {
    if (!groups.has(n.community)) groups.set(n.community, []);
    groups.get(n.community).push(n);
  }
  const areas = [...groups].map(([id, list]) => {
    const c = ['x', 'y', 'z'].map((k) => mean(list, (n) => n[k]));
    return { id, list, c, r: FIELD_ROOM * Math.sqrt(list.length), x: c[0] * 0.55, y: c[1] * 0.55, tx: c[0] * 0.55, ty: c[1] * 0.55 };
  });
  relax(areas, { pull: 0.05, push: 0.9, rounds: 4, ticks: 400, radius: (a) => a.r * 1.02 });

  const spots = [];
  for (const a of areas) {
    const spread = Math.sqrt(mean(a.list, (n) => (n.x - a.c[0]) ** 2 + (n.y - a.c[1]) ** 2)) || 1;
    for (const n of a.list) {
      const dx = (n.x - a.c[0]) / spread, dy = (n.y - a.c[1]) / spread;
      const k = Math.min(1, 1.55 / (Math.hypot(dx, dy) || 1)) * a.r * 0.6;
      const tx = a.x + dx * k, ty = a.y + dy * k;
      spots.push({ n, field: a.id, tx, ty, x: tx, y: ty, h: Math.max(-40, Math.min(40, (n.z - a.c[2]) * 0.05)) });
    }
  }
  relax(spots, { pull: 0.12, push: 0.8, rounds: 2, ticks: 160, radius: (s) => room(s.n) });

  const cx = mean(spots, (s) => s.x), cy = mean(spots, (s) => s.y);
  const far = spots.map((s) => Math.hypot(s.x - cx, s.y - cy)).sort((p, q) => p - q);
  const scale = PLATE / (far[Math.floor(far.length * 0.995)] || 1);
  const put = (x, y) => [round((x - cx) * scale), round((y - cy) * scale)];
  return {
    seats: new Map(spots.map((s) => [s.n.id, { at: [...put(s.x, s.y), round(s.h)], field: s.field }])),
    fields: areas.map((a) => { const [x, y] = put(a.x, a.y); return { id: a.id, x, y }; }),
    scale,
  };
}

function keepAndAdd(nodes, links, prior) {
  const { fields, scale } = prior;
  const seats = new Map(nodes.filter((n) => prior.seats.has(n.id)).map((n) => [n.id, prior.seats.get(n.id)]));
  const fresh = nodes.filter((n) => !seats.has(n.id));
  if (!fresh.length) return { seats: inOrder(nodes, seats), fields, scale };

  const near = new Map(fresh.map((n) => [n.id, []]));
  for (const l of links) {
    near.get(l.source)?.push([l.target, l.weight]);
    near.get(l.target)?.push([l.source, l.weight]);
  }
  // A new star goes to the field it has the strongest ties to, near the stars it knows
  // there. Some only know other new ones, so repeat until nobody finds a place any more.
  let waiting = [...fresh].sort((a, b) => (a.id < b.id ? -1 : 1));
  const goal = new Map();
  const seatOf = (id) => seats.get(id) ?? goal.get(id);
  while (waiting.length) {
    const found = [];
    for (const n of waiting) {
      const ties = near.get(n.id).map(([id, w]) => [seatOf(id), w]).filter(([s]) => s);
      if (!ties.length) continue;
      const pull = new Map();
      for (const [s, w] of ties) pull.set(s.field, (pull.get(s.field) ?? 0) + w);
      const field = [...pull].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0];
      const mine = ties.filter(([s]) => s.field === field);
      const total = mine.reduce((s, [, w]) => s + w, 0) || 1;
      found.push([n.id, { at: [0, 1].map((k) => mine.reduce((s, [q, w]) => s + q.at[k] * w, 0) / total), field }]);
    }
    if (!found.length) break;
    for (const [id, s] of found) goal.set(id, s);
    waiting = waiting.filter((n) => !goal.has(n.id));
  }
  // No tie to anything on the map: the largest field takes it in.
  const home = [...fields].sort((a, b) => b.n - a.n)[0];
  for (const n of waiting) goal.set(n.id, { at: [home.x, home.y], field: home.id });

  const spots = nodes.map((n) => {
    const s = seats.get(n.id);
    if (s) return { n, x: s.at[0], y: s.at[1], tx: s.at[0], ty: s.at[1], fx: s.at[0], fy: s.at[1] };
    const [tx, ty] = goal.get(n.id).at;
    return { n, x: tx, y: ty, tx, ty };
  });
  relax(spots, { pull: 0.05, push: 0.9, rounds: 2, ticks: 200, radius: (s) => room(s.n) * scale });
  for (const s of spots) if (!seats.has(s.n.id)) seats.set(s.n.id, { at: [round(s.x), round(s.y), 0], field: goal.get(s.n.id).field });
  return { seats: inOrder(nodes, seats), fields, scale };
}

const inOrder = (nodes, seats) => new Map(nodes.map((n) => [n.id, seats.get(n.id)]));

// d3's simulation uses its own fixed random numbers, so this is repeatable.
function relax(items, { pull, push, rounds, ticks, radius }) {
  forceSimulation(items, 2)
    .force('x', forceX((d) => d.tx).strength(pull))
    .force('y', forceY((d) => d.ty).strength(pull))
    .force('apart', forceCollide(radius).strength(push).iterations(rounds))
    .stop().tick(ticks);
}

/**
 * Names fields by a few anchor projects each (data/map-fields.json).
 * @param fieldOf Map<full_name, field id>
 * @param defs [{ name, anchors: [full_name] }]
 */
export function nameFields(fieldOf, defs, { warnFrom = 60 } = {}) {
  const byName = new Map([...fieldOf].map(([name, field]) => [name.toLowerCase(), field]));
  const claims = [], warnings = [];
  for (const { name, anchors } of defs) {
    const hits = new Map();
    for (const a of anchors) {
      const field = byName.get(a.toLowerCase());
      if (field !== undefined) hits.set(field, (hits.get(field) ?? 0) + 1);
    }
    const present = [...hits.values()].reduce((s, n) => s + n, 0);
    const [field, count] = [...hits].sort((a, b) => b[1] - a[1])[0] ?? [];
    if (count > present / 2) claims.push({ name, field, share: count / present, count });
    else warnings.push(`"${name}" has no field: ${present ? 'its anchor projects are scattered' : 'none of its anchor projects is on the map'}`);
  }
  const names = new Map();
  for (const c of claims.sort((a, b) => b.count - a.count || b.share - a.share || (a.name < b.name ? -1 : 1))) {
    if (names.has(c.field)) warnings.push(`"${c.name}" has no field: its projects sit in "${names.get(c.field)}"`);
    else names.set(c.field, c.name);
  }
  const members = new Map();
  for (const [name, field] of fieldOf) members.set(field, [...(members.get(field) ?? []), name]);
  for (const [field, list] of members) {
    if (!names.has(field) && list.length >= warnFrom) warnings.push(`field ${field} with ${list.length} projects has no name, e.g. ${list.slice(0, 3).join(', ')}`);
  }
  return { names, warnings };
}

/**
 * Names for a collection nobody has named by hand: the topic that sets a field apart.
 * @param nodes [{ field, topics }]
 * @returns Map<field id, name>, each name used once
 */
export function nameFieldsByTopic(nodes, { least = 3 } = {}) {
  const total = new Map(), inField = new Map();
  for (const { field, topics } of nodes) {
    if (!inField.has(field)) inField.set(field, new Map());
    for (const t of topics ?? []) {
      total.set(t, (total.get(t) ?? 0) + 1);
      inField.get(field).set(t, (inField.get(field).get(t) ?? 0) + 1);
    }
  }
  const claims = [...inField].flatMap(([field, topics]) => [...topics].filter(([, n]) => n >= least)
    .map(([topic, n]) => ({ field, topic, score: (n * n) / total.get(topic) })));
  const names = new Map(), used = new Set();
  for (const { field, topic } of claims.sort((a, b) => b.score - a.score || (a.topic < b.topic ? -1 : 1))) {
    if (names.has(field) || used.has(topic)) continue;
    used.add(topic);
    names.set(field, topic[0].toUpperCase() + topic.slice(1).replaceAll('-', ' '));
  }
  return names;
}
