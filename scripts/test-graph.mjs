// Headless test of the graph build + key queries — runs the same logic as the browser.
// Usage: node scripts/test-graph.mjs

import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import Graph from 'graphology';
import louvain from 'graphology-communities-louvain';
import pagerank from 'graphology-metrics/centrality/pagerank.js';
import { bidirectional } from 'graphology-shortest-path';

import { existsSync } from 'node:fs';
import { seededRandom, seatStars, nameFields, PLATE } from './lib/map-layout.mjs';
const SOURCE = existsSync('data/classified.json')
  ? 'data/classified.json'
  : 'data/classified-100.json';
console.log(`Source: ${SOURCE}`);
const data = JSON.parse(readFileSync(SOURCE, 'utf8'));

let pass = 0;
let fail = 0;
function ok(label, cond, detail = '') {
  if (cond) { console.log(`  ✓ ${label}${detail ? ' — ' + detail : ''}`); pass += 1; }
  else { console.error(`  ✗ ${label}${detail ? ' — ' + detail : ''}`); fail += 1; }
}

console.log('== Dataset sanity ==');
ok('dataset is non-empty', data.repos.length > 0, `${data.repos.length} repos`);
ok('all repos have id', data.repos.every((r) => Number.isFinite(r.id)));
ok('all repos have lifecycle_stage', data.repos.every((r) => typeof r.lifecycle_stage === 'string'));
ok('all repos have health_score 0-100', data.repos.every((r) => r.health_score >= 0 && r.health_score <= 100));
ok('all repos have non-negative stars', data.repos.every((r) => r.stars >= 0));
ok('lifecycle distribution covers Hot/Classic', new Set(data.repos.map((r) => r.lifecycle_stage)).size >= 3);

const stagecount = data.repos.reduce((acc, r) => ((acc[r.lifecycle_stage] = (acc[r.lifecycle_stage] ?? 0) + 1), acc), {});
console.log('  stages:', stagecount);

console.log('\n== Graph construction (k-NN backbone, K=4) ==');
function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter += 1;
  return inter / (a.size + b.size - inter);
}
const g = new Graph({ type: 'undirected', multi: false });
for (const r of data.repos) {
  g.addNode(`repo:${r.id}`, { kind: 'repo', full_name: r.full_name, stars: r.stars });
}
const topicSets = new Map();
const authorSets = new Map();
for (const r of data.repos) {
  topicSets.set(r.id, new Set(r.topics ?? []));
  authorSets.set(r.id, new Set((r.authors_90d ?? []).map((a) => a.login).filter(Boolean)));
}

const K = 4, STRONG = 1.0;
const partnersOf = new Map();
for (const r of data.repos) partnersOf.set(r.id, []);
for (let i = 0; i < data.repos.length; i += 1) {
  for (let j = i + 1; j < data.repos.length; j += 1) {
    const a = data.repos[i];
    const b = data.repos[j];
    let weight = 0;
    const ts = jaccard(topicSets.get(a.id), topicSets.get(b.id));
    if (ts > 0) weight += ts;
    const as = jaccard(authorSets.get(a.id), authorSets.get(b.id));
    if (as > 0) weight += as * 2;
    if (a.primary_language && a.primary_language === b.primary_language) weight += 0.05;
    if (a.full_name.split('/')[0] === b.full_name.split('/')[0]) weight += 0.5;
    if (weight === 0) continue;
    const score = { a, b, weight };
    partnersOf.get(a.id).push(score);
    partnersOf.get(b.id).push(score);
  }
}
const keepKeys = new Set();
const keyFor = (s) => (s.a.id < s.b.id ? `${s.a.id}-${s.b.id}` : `${s.b.id}-${s.a.id}`);
for (const partners of partnersOf.values()) {
  partners.sort((x, y) => y.weight - x.weight);
  for (const s of partners.slice(0, K)) keepKeys.add(keyFor(s));
  for (const s of partners) if (s.weight >= STRONG) keepKeys.add(keyFor(s));
}
const added = new Set();
let edgeCount = 0;
for (const partners of partnersOf.values()) {
  for (const s of partners) {
    const key = keyFor(s);
    if (!keepKeys.has(key) || added.has(key)) continue;
    added.add(key);
    g.addEdge(`repo:${s.a.id}`, `repo:${s.b.id}`, { weight: s.weight });
    edgeCount += 1;
  }
}
// Lifecycle fallback for zero-signal orphans
const stagePivots = new Map();
for (const r of data.repos) {
  const cur = stagePivots.get(r.lifecycle_stage);
  if (!cur || r.stars > cur.stars) stagePivots.set(r.lifecycle_stage, r);
}
for (const r of data.repos) {
  if (g.degree(`repo:${r.id}`) > 0) continue;
  const pivot = stagePivots.get(r.lifecycle_stage);
  if (!pivot || pivot.id === r.id) continue;
  g.addEdge(`repo:${r.id}`, `repo:${pivot.id}`, { weight: 0.05 });
  edgeCount += 1;
}

let isolated = 0;
g.forEachNode((n) => { if (g.degree(n) === 0) isolated += 1; });
ok('graph order matches dataset', g.order === data.repos.length, `got ${g.order}`);
ok('graph has edges', edgeCount > 0, `${edgeCount} edges`);
ok('zero isolated nodes (k-NN backbone)', isolated === 0, `${isolated} isolated`);
ok('average degree ≥ K=4', (2 * edgeCount) / g.order >= 4, `avg deg ${((2 * edgeCount) / g.order).toFixed(1)}`);

console.log('\n== Algorithms ==');
let louvainErr = null;
try {
  const detail = louvain.detailed(g, { getEdgeWeight: 'weight' });
  const communities = new Set(Object.values(detail.communities));
  ok('Louvain runs without error', true, `${communities.size} communities`);
} catch (e) { louvainErr = e; ok('Louvain runs', false, e.message); }

try {
  pagerank.assign(g, { getEdgeWeight: 'weight', alpha: 0.85, maxIterations: 100, tolerance: 1e-6 });
  let prSum = 0;
  let prMax = 0;
  g.forEachNode((n, a) => { prSum += a.pagerank ?? 0; if ((a.pagerank ?? 0) > prMax) prMax = a.pagerank; });
  ok('PageRank runs', true, `sum≈${prSum.toFixed(3)} max≈${prMax.toFixed(4)}`);
  ok('PageRank sums to ≈1', Math.abs(prSum - 1) < 0.05, `got ${prSum.toFixed(4)}`);
} catch (e) { ok('PageRank runs', false, e.message); }

try {
  const nodes = g.nodes();
  let pathFound = 0;
  let attempts = 0;
  for (let i = 0; i < 5 && attempts < 20; i += 1) {
    const a = nodes[Math.floor(Math.random() * nodes.length)];
    const b = nodes[Math.floor(Math.random() * nodes.length)];
    if (a === b) { i -= 1; attempts += 1; continue; }
    const route = bidirectional(g, a, b);
    if (route) pathFound += 1;
    attempts += 1;
  }
  ok('shortest-path runs', true, `${pathFound}/${attempts} pairs connected`);
} catch (e) { ok('shortest-path runs', false, e.message); }

console.log('\n== Lifecycle invariants ==');
const abandoned = data.repos.filter((r) => r.lifecycle_stage === 'Abandoned');
// classify.mjs compares fractional days (> 365) but stores the floored int,
// so a repo abandoned at 365.4 days serializes as 365 — compare inclusively.
ok('all Abandoned have days_since_push >= 365', abandoned.every((r) => r.days_since_push >= 365 || r.archived === true));
const classic = data.repos.filter((r) => r.lifecycle_stage === 'Classic');
// Same fractional-vs-serialized mismatch as Abandoned above: the classifier
// tests age at 1095.4 days, the field rounds to 1095 — compare inclusively.
ok('all Classic are >=3y old', classic.every((r) => r.age_days >= 365 * 3), `${classic.length} classic repos`);
const hot = data.repos.filter((r) => r.lifecycle_stage === 'Hot');
ok('all Hot have commits_90d >= 30', hot.every((r) => r.commits_90d >= 30), `${hot.length} hot repos`);

console.log('\n== The map: same input, same map; known stars never move ==');
{
  // Three small fields in space, linked inside, with one bridge.
  const rnd = seededRandom(3);
  const star = (i, c) => ({
    id: `repo:${i}`, full_name: `o${c}/r${i}`, community: c, stars: 100 * (i + 1), val: 3 + (i % 7),
    x: c * 400 + rnd() * 90, y: (c % 2) * 300 + rnd() * 90, z: rnd() * 90,
  });
  const stars = Array.from({ length: 90 }, (_, i) => star(i, i % 3));
  const ties = [];
  for (let i = 3; i < 90; i += 1) ties.push({ source: `repo:${i}`, target: `repo:${i - 3}`, weight: 1 });
  ties.push({ source: 'repo:0', target: 'repo:1', weight: 0.1 });

  const first = seatStars(stars, ties);
  const again = seatStars(stars, ties);
  ok('built twice from the same data, the map is identical', first.seats.size === 90 && JSON.stringify([...first.seats]) === JSON.stringify([...again.seats]) && JSON.stringify(first.fields) === JSON.stringify(again.fields));
  ok('every star has a place on the plate', first.seats.size === 90 && [...first.seats.values()].every((s) => s.at.every(Number.isFinite) && Math.hypot(s.at[0], s.at[1]) <= PLATE * 1.05));
  const [fa, fb] = first.fields;
  ok('fields lie side by side, not on top of each other', Math.hypot(fa.x - fb.x, fa.y - fb.y) > (fa.r + fb.r) * 0.9, `${Math.round(Math.hypot(fa.x - fb.x, fa.y - fb.y))} apart, radii ${Math.round(fa.r)} and ${Math.round(fb.r)}`);

  // A week later: one project left, three arrived, the clusters got new numbers.
  const week2 = [...stars.slice(1).map((s) => ({ ...s, community: (s.community + 1) % 3, x: s.x + 500 })), star(90, 1), star(91, 1), star(92, 0)];
  const ties2 = [...ties.filter((l) => l.source !== 'repo:0' && l.target !== 'repo:0'),
    { source: 'repo:90', target: 'repo:4', weight: 1 }, { source: 'repo:91', target: 'repo:90', weight: 1 }];
  const second = seatStars(week2, ties2, { prior: first });
  ok('known stars keep their exact place and field', stars.slice(1).every((s) => second.seats.has(s.id) && JSON.stringify(second.seats.get(s.id)) === JSON.stringify(first.seats.get(s.id))));
  ok('a star that left is gone', second.seats.size === 92 && !second.seats.has('repo:0'));
  const at = (r, id) => r.seats.get(id).at;
  const gap = (r, a, b) => Math.hypot(at(r, a)[0] - at(r, b)[0], at(r, a)[1] - at(r, b)[1]);
  ok('a new star joins the field of its relative, close by', second.seats.get('repo:90').field === first.seats.get('repo:4').field && gap(second, 'repo:90', 'repo:4') < fa.r, `${Math.round(gap(second, 'repo:90', 'repo:4'))} away`);
  ok('a new star that only knows another new star gets a place too', second.seats.get('repo:91').field === second.seats.get('repo:90').field);
  ok('a new star without any link still gets a place', second.seats.get('repo:92')?.at.every(Number.isFinite) === true);
  ok('new stars do not sit on top of others', ['repo:90', 'repo:91', 'repo:92'].every((id) => week2.every((s) => s.id === id || gap(second, id, s.id) >= 1)));
  const third = seatStars(week2, ties2, { prior: second });
  ok('running it again changes nothing', JSON.stringify([...third.seats]) === JSON.stringify([...second.seats]) && JSON.stringify(third.fields) === JSON.stringify(second.fields));

  const seats = new Map([['a/1', 7], ['a/2', 7], ['b/1', 9], ['b/2', 9], ['b/3', 9], ['c/1', 7]]);
  const named = nameFields(seats, [
    { name: 'Alpha', anchors: ['a/1', 'a/2', 'gone/x'] },
    { name: 'Beta', anchors: ['b/1', 'b/2', 'A/1'] },
    { name: 'Lost', anchors: ['gone/y', 'gone/z'] },
  ], { warnFrom: 3 });
  ok('a field is named after the anchors that mostly sit in it', named.names.get(7) === 'Alpha' && named.names.get(9) === 'Beta');
  ok('a name whose anchors are gone is reported, not placed', !([...named.names.values()].includes('Lost')) && named.warnings.some((w) => w.includes('Lost')));
  const split = nameFields(new Map([['a/1', 1], ['a/2', 2], ['a/3', 3]]), [{ name: 'Torn', anchors: ['a/1', 'a/2', 'a/3'] }], { warnFrom: 99 });
  ok('scattered anchors name nothing', split.names.size === 0 && split.warnings.length === 1);
  const large = nameFields(new Map([['a/1', 1], ['a/2', 1], ['a/3', 1]]), [], { warnFrom: 3 });
  ok('a large field without a name prints a warning', large.warnings.length === 1 && large.warnings[0].includes('a/1'));

  const { nameFieldsByTopic } = await import('./lib/map-layout.mjs');
  const own = nameFieldsByTopic([...Array(4)].flatMap(() => [{ field: 1, topics: ['rust', 'machine-learning'] }, { field: 2, topics: ['rust', 'terminal'] }, { field: 3, topics: [] }]));
  ok("somebody else's fields are named after the topic that sets them apart", own.get(1) === 'Machine learning' && own.get(2) === 'Terminal' && !own.has(3));

  const one = louvain(g, { getEdgeWeight: 'weight', rng: seededRandom(1) });
  const two = louvain(g, { getEdgeWeight: 'weight', rng: seededRandom(1) });
  ok('clusters are the same for the same data', JSON.stringify(one) === JSON.stringify(two));
}

console.log('\n== The map in public/data/graph.json ==');
{
  const graph = JSON.parse(readFileSync('public/data/graph.json', 'utf8'));
  const fields = new Map((graph.map?.fields ?? []).map((f) => [f.id, f]));
  ok('every project has a place and a field', graph.nodes.every((n) => n.map?.length === 3 && n.map.every(Number.isFinite) && fields.has(n.field)));
  ok('every project lies on the plate', graph.nodes.every((n) => Math.hypot(n.map?.[0], n.map?.[1]) <= PLATE * 1.15));
  ok('most fields have a name', [...fields.values()].filter((f) => f.name).length >= 20, `${[...fields.values()].filter((f) => f.name).length} of ${fields.size}`);
  ok('field sizes add up', [...fields.values()].reduce((s, f) => s + f.n, 0) === graph.nodes.length);
  const skyText = readFileSync('public/data/sky.json', 'utf8');
  const sky = JSON.parse(skyText);
  ok('sky.json has the same projects in the same order', sky.computed_at === graph.computed_at && JSON.stringify(sky.name) === JSON.stringify(graph.nodes.map((n) => n.full_name)));
  ok('sky.json has the same places', graph.nodes.every((n, i) => Math.abs(sky.x[i] - n.map[0]) <= 0.5 && Math.abs(sky.y[i] - n.map[1]) <= 0.5));
  ok('sky.json stays small enough for a weak phone', gzipSync(skyText).length < 90_000, `${Math.round(gzipSync(skyText).length / 1024)} KB zipped`);
  ok('solved requests are there', graph.nodes.every((n) => Number.isFinite(n.closed_issues)) && graph.nodes.some((n) => n.closed_issues > 0));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail);
