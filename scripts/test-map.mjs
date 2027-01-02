// Headless test of what the full-screen map decides: names, marks, today's star,
// search, jobs, the address, and where the phone sheet comes to rest.
// Usage: node scripts/test-map.mjs   (needs public/data/graph.json and jobs.json)

import { readFileSync } from 'node:fs';
import { buildJobs } from './lib/jobs.mjs';
import { buildSky } from './lib/sky.mjs';
import { buildModel, skyNodes, ago, day, mood, starOfDay } from '../src/lab/map/model.js';
import { search } from '../src/lab/map/search.js';
import { readSelection, writeSelection } from '../src/lab/map/selection.js';
import { nextStop } from '../src/lab/map/sheet.js';
import { readPrefs, savePref } from '../src/lab/map/prefs.js';

let pass = 0;
let fail = 0;
function ok(label, cond, detail = '') {
  if (cond) { console.log(`  ✓ ${label}${detail ? ' — ' + detail : ''}`); pass += 1; }
  else { console.error(`  ✗ ${label}${detail ? ' — ' + detail : ''}`); fail += 1; }
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ── a tiny sky ──────────────────────────────────────────────────────────────
const repo = (id, full_name, more = {}) => ({
  id, full_name, val: 4, map: [id * 10, 5, 0], field: 1, description: 'A useful thing for people who build.', topics: [],
  stars: 1000, health_score: 70, bus_factor: 1, days_since_push: 3, age_days: 900, commits_90d: 10, unique_authors_90d: 2,
  lifecycle_stage: 'Mature', primary_language: 'Go', ...more,
});
const nodes = [
  repo(1, 'ann/skills', { stars: 150000, bus_factor: 6, health_score: 90 }),
  repo(2, 'bob/skills', { stars: 500, days_since_push: 10, health_score: 80 }),
  repo(3, 'cat/whisper', { topics: ['speech', 'voice'], age_days: 4000, stars: 40000 }),
  repo(4, 'dan/old-thing', { lifecycle_stage: 'Abandoned', days_since_push: 900, health_score: 5 }),
  repo(5, 'eve/pdf-tool', { description: 'Reads tables out of PDF documents', topics: ['pdf'], days_since_push: null }),
];
const links = [
  { source: 1, target: 2, weight: 0.4, shared_topics: ['skills'], shared_authors: [] },
  { source: 1, target: 3, weight: 0.9, shared_topics: [], shared_authors: ['x', 'y'] },
  { source: { id: 1 }, target: { id: 4 }, weight: 0.1 }, // Topics swaps link ends for objects
];
const jobs = buildJobs({
  guides: [{ slug: 'speech', title: 'Speech — from sound to text' }],
  tasks: [
    { guide: 'speech', section: 'Pick by job', task: 'Turn a recording into text', picks: [{ name: 'whisper', why: 'works offline' }, { name: 'Unknown Cloud', why: 'hosted' }], note: 'Start here' },
    { guide: 'speech', section: 'Est. cost per hour', task: 'One hour of audio', picks: [{ name: 'whisper' }] },
    { guide: 'speech', section: 'Pick by job', task: 'Nobody we know', picks: [{ name: 'Unknown Cloud' }] },
    { guide: 'speech', section: 'Pick by job', task: 'Write a skill', picks: [{ name: 'skills' }] },
  ],
  repos: nodes.map((n) => ({ full_name: n.full_name, guides: n.id === 2 ? ['speech'] : [] })),
});

console.log('== Jobs from the guides ==');
ok('a pick is tied to its project', same(jobs[0].picks[0], { repo: 'cat/whisper', name: 'whisper', why: 'works offline' }));
ok('a pick we do not have keeps its name', jobs[0].picks[1].repo === null && jobs[0].picks[1].name === 'Unknown Cloud');
ok('an ambiguous name means the project that guide covers', jobs.find((j) => j.task === 'Write a skill').picks[0].repo === 'bob/skills');
ok('price tables and rows without any known project are left out', jobs.length === 2, jobs.map((j) => j.task).join(' / '));
ok('every job has a readable address', jobs[0].id === 'speech/turn-a-recording-into-text' && jobs[0].guideTitle === 'Speech');
const marked = buildJobs({ guides: [{ slug: 's', title: 'S' }], repos: [{ full_name: 'a/b', guides: [] }], tasks: [{ guide: 's', section: '', task: 'Best for *analysis* in `code`', picks: [{ name: 'a/b', why: '**fast**, see [docs](https://x.y)' }], note: 'keep 2 * 3 and snake_case' }] })[0];
ok('Markdown signs are gone, everything else stays', marked.task === 'Best for analysis in code' && marked.picks[0].why === 'fast, see docs' && marked.note === 'keep 2 * 3 and snake_case', JSON.stringify([marked.task, marked.picks[0].why, marked.note]));
const twice = buildJobs({ guides: [{ slug: 's', title: 'S' }], repos: [{ full_name: 'a/b', guides: [] }], tasks: [1, 2].map(() => ({ guide: 's', section: '', task: 'Same words', picks: [{ name: 'a/b' }] })) });
ok('two jobs with the same words get different addresses', twice[0].id !== twice[1].id);

console.log('\n== Model ==');
const model = buildModel({ nodes, links, map: { fields: [{ id: 1, name: 'Tools', x: 0, y: 0, r: 50, n: 5 }] }, computed_at: '2026-12-21T13:48:17Z' });
const star = (name) => model.stars.find((s) => s.name === name);
ok('a unique name is shown short, a shared one with its owner', star('cat/whisper').short === 'whisper' && star('ann/skills').short === 'ann/skills');
ok('related projects: closest first, with the reason', same(star('ann/skills').near.map((r) => [model.stars[r.i].name, r.topics.length, r.people]), [['cat/whisper', 0, 2], ['bob/skills', 1, 0], ['dan/old-thing', 0, 0]]));
ok('links work in both directions', star('dan/old-thing').near[0].i === star('ann/skills').i);
model.addJobs(jobs);
ok('emblems follow their rules', same(star('ann/skills').marks, ['sun', 'hands']) && same(star('cat/whisper').marks, ['first', 'ever']) && same(star('dan/old-thing').marks, []), JSON.stringify(model.stars.map((s) => s.marks)));
ok('under 1,000 stars, healthy and changed this month is a hidden gem', star('bob/skills').marks.includes('gem'));
ok('a card can list the jobs a project is picked for', same(model.jobsOf(star('cat/whisper').i).map((j) => [j.job.task, j.rank]), [['Turn a recording into text', 0]]));
ok('the first jobs load does not double up when it comes twice', (model.addJobs(jobs), model.jobsOf(star('cat/whisper').i).length === 1));
{
  const other = buildModel({ nodes, links, map: { fields: [] }, computed_at: '' });
  other.addJobs([...jobs, { id: 'x/lost', guide: 'x', guideTitle: 'X', task: 'Lost', picks: [{ repo: 'gone/away', name: 'away', why: '' }], note: '' }]);
  ok('a job without any project on this map is left out', same(other.jobs.map((j) => j.id), jobs.map((j) => j.id)));
}
ok('abandoned projects are in no collection', model.sets.every((s) => !s.ids.includes(star('dan/old-thing').i)));

console.log('\n== Fast start: the sky first, the details later ==');
{
  const graph = { nodes, links, map: { fields: [{ id: 1, name: 'Tools', x: 0, y: 0, r: 50, n: 5 }] }, computed_at: '2026-12-21T13:48:17Z' };
  const sky = JSON.parse(JSON.stringify(buildSky(graph)));
  const early = buildModel(skyNodes(sky));
  const full = buildModel(graph);
  ok('the sky alone draws the same stars in the same places', same(early.stars.map((s) => [s.i, s.name, s.short, s.at, s.size, s.node.lifecycle_stage]), full.stars.map((s) => [s.i, s.name, s.short, s.at, s.size, s.node.lifecycle_stage])) && same(early.fields, full.fields));
  ok('it says that details are missing', early.detailed === false && full.detailed === true && early.today === null);
  ok('a project can be found by name right away', search(early, 'whisper').stars.length === 1 && search(early, 'pdf tables').stars.length === 0);
  const before = early.stars[0];
  ok('details join the same stars', early.addDetails(graph) === true && early.stars[0] === before && early.detailed === true);
  ok('then it knows all a full model knows', same(early.stars.map((s) => [s.near, s.marks, s.node]), full.stars.map((s) => [s.near, s.marks, s.node])) && same(early.sets, full.sets) && early.today === full.today);
  ok('words from a description are found after that', search(early, 'pdf tables').stars.length === 1);
  const other = buildModel(skyNodes(sky));
  ok('details of another day are refused, so no star gets a wrong name', other.addDetails({ ...graph, computed_at: '2026-12-28T00:00:00Z' }) === false && other.addDetails({ ...graph, nodes: [...nodes].reverse() }) === false && other.detailed === false);
}

console.log('\n== Words ==');
ok('last change', same([0, 1, 12, 90, 800, null].map(ago), ['today', 'yesterday', '12 days ago', '3 months ago', '2 years ago', 'not known']));
ok('a date people can read', day('2026-12-21') === '21 December 2026' && day('') === 'an unknown date');
ok('one word for health', same([90, 60, 40, 10].map(mood), ['Very healthy', 'Healthy', 'Slowing down', 'Quiet']));

console.log("\n== Today's star ==");
const pool = Array.from({ length: 50 }, (_, i) => ({ full_name: `o/r${i}`, health_score: 80, stars: 900, days_since_push: 1, description: 'x'.repeat(30), links: 4 }));
ok('same for everybody on a day, different on others', starOfDay(pool, '2026-12-27') === starOfDay([...pool].reverse(), '2026-12-27') && new Set(['01', '02', '03', '04', '05'].map((d) => starOfDay(pool, `2026-12-${d}`).full_name)).size > 2);
ok('never a weak, small, quiet or undescribed project', starOfDay([{ ...pool[0], health_score: 60 }, { ...pool[1], stars: 100 }, { ...pool[2], days_since_push: 90 }, { ...pool[3], days_since_push: null }, { ...pool[4], description: '' }, { ...pool[5], links: 2 }], '2026-12-27') === null);

console.log('\n== Search ==');
const find = (q) => { const r = search(model, q); return { stars: r.stars.map((i) => model.stars[i].name), jobs: r.jobs.map((j) => j.task) }; };
ok('an exact name comes first', find('whisper').stars[0] === 'cat/whisper');
ok('the start of a name is enough', find('whis').stars[0] === 'cat/whisper');
ok('of two equal names the bigger project comes first', same(find('skills').stars.slice(0, 2), ['ann/skills', 'bob/skills']));
ok('owner/name works', find('bob/skills').stars[0] === 'bob/skills');
ok('typing a project name puts projects first, a question puts jobs first', search(model, 'whisper').lead === 'stars' && search(model, 'whis').lead === 'stars' && search(model, 'recording into text').lead === 'jobs');
ok('words from the description find a project', find('pdf tables').stars[0] === 'eve/pdf-tool');
ok('a job in plain words finds the guide row', find('how do I turn a recording into text').jobs[0] === 'Turn a recording into text');
ok("words from a job's note, reasons or guide find it too", find('speech').jobs.length === 2 && find('works offline').jobs[0] === 'Turn a recording into text');
ok('a job that says it itself comes before one that only mentions it', find('write speech').jobs[0] === 'Write a skill');
ok('nothing typed, nothing found', same(find('   '), { stars: [], jobs: [] }) && same(find('the'), { stars: [], jobs: [] }));
ok('no match says so', same(find('zzzqqq'), { stars: [], jobs: [] }));
ok('short words are taken as they are', same(['js', 's', 'css', 'os'].map((q) => find(q).jobs.length), [0, 0, 0, 0]) && find('recordings').jobs[0] === 'Turn a recording into text', JSON.stringify(['js', 's', 'css', 'os'].map((q) => find(q).jobs)));

console.log('\n== Address ==');
const read = (s) => readSelection(new URLSearchParams(s), model);
ok('?repo opens a project, whatever the case', read('tab=map&repo=CAT/Whisper')?.kind === 'repo' && read('repo=cat/whisper').i === star('cat/whisper').i);
ok('?job and ?set open those', read('job=speech/turn-a-recording-into-text')?.kind === 'job' && read('set=voice')?.kind === 'set');
ok('an unknown address opens the plain map', read('repo=no/body') === null && read('job=x/y') === null && read('set=nope') === null && read('') === null);
const wrote = writeSelection(new URLSearchParams('tab=map&set=voice&a=1'), { kind: 'repo', i: star('cat/whisper').i }, model);
ok('opening one thing replaces the other in the address', wrote.get('repo') === 'cat/whisper' && !wrote.has('set') && wrote.get('tab') === 'map' && wrote.get('a') === '1');
ok('closing cleans the address', !writeSelection(wrote, null, model).has('repo'));
ok('what is written can be read back', ['repo=cat/whisper', 'job=speech/write-a-skill', 'set=voice'].every((s) => { const sel = read(s); return same(read(writeSelection(new URLSearchParams(), sel, model).toString()), sel); }));

console.log('\n== Layers that are remembered ==');
{
  const box = new Map(), store = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
  ok('a phone starts light, a laptop in full quality', same(readPrefs(true, store), { full: false, today: true }) && readPrefs(false, store).full === true);
  savePref('full', true, store); savePref('today', false, store);
  ok('a choice is kept', same(readPrefs(true, store), { full: true, today: false }));
  box.set('astrolab-map', '{broken');
  ok('a broken or blocked store falls back to the defaults', same(readPrefs(true, store), { full: false, today: true }) && same(readPrefs(true, { getItem() { throw new Error('blocked'); } }), { full: false, today: true }));
}

console.log('\n== Phone sheet ==');
const h = { peek: 160, half: 380, full: 690 };
ok('a small pull goes back to where it was', nextStop(h, 'peek', -20, 400) === 'peek');
ok('pulling up opens the next height', nextStop(h, 'peek', -150, 400) === 'half' && nextStop(h, 'half', -200, 400) === 'full');
ok('a quick flick up is enough', nextStop(h, 'peek', -60, 60) === 'half');
ok('pulling down from the lowest height closes it', nextStop(h, 'peek', 110, 400) === null);
ok('a quick flick down closes it', nextStop(h, 'peek', 50, 50) === null);
ok('pulling a full sheet down a little stops at half', nextStop(h, 'full', 260, 600) === 'half');

console.log('\n== The real data ==');
const graph = JSON.parse(readFileSync('public/data/graph.json', 'utf8'));
const realJobs = JSON.parse(readFileSync('public/data/jobs.json', 'utf8'));
const real = buildModel(graph);
real.addJobs(realJobs);
ok('every project is on the map', real.stars.length === graph.nodes.length, `${real.stars.length}`);
ok('jobs from most guides', realJobs.length > 200 && new Set(realJobs.map((j) => j.guide)).size >= 20, `${realJobs.length} jobs, ${new Set(realJobs.map((j) => j.guide)).size} guides`);
ok('job addresses are unique', new Set(realJobs.map((j) => j.id)).size === realJobs.length);
ok('every pick with a project is on the map', realJobs.every((j) => j.picks.every((p) => !p.repo || real.byName.has(p.repo.toLowerCase()))));
ok("today has a star", Number.isInteger(real.today) && real.stars[real.today].node.health_score >= 65, real.stars[real.today]?.name);
ok('every collection has projects', real.sets.every((s) => s.ids.length >= 10), real.sets.map((s) => `${s.name} ${s.ids.length}`).join(', '));
ok('plain questions find a job in the guides', ['transcribe a meeting', 'extract tables from pdf', 'kubernetes dashboard', 'voice agent'].every((q) => search(real, q).jobs.length > 0), ['transcribe a meeting', 'extract tables from pdf', 'voice agent'].map((q) => search(real, q).jobs[0]?.task).join(' / '));
ok('a well-known project whose name contains the word comes first', real.stars[search(real, 'pdf').stars[0]].name === 'Stirling-Tools/Stirling-PDF' && real.stars[search(real, 'whisper').stars[0]].name === 'openai/whisper', search(real, 'pdf').stars.map((i) => real.stars[i].name).join(', '));
ok('"mcp servers" finds a job or a project', ((r) => r.jobs.length + r.stars.length > 0)(search(real, 'mcp server')));
{
  const t0 = performance.now(); for (const q of ['w', 'web', 'web scraper', 'turn speech into text']) search(real, q);
  const ms = (performance.now() - t0) / 4; ok('search is quick enough to run on every key', ms < 60, `${ms.toFixed(1)} ms`);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
