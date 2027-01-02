// Tests for the own-stars path: whose stars are sampled, and the dataset gate.
// Run: npm run test:dataset   (no network)

import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

let pass = 0;
let fail = 0;
function ok(label, cond, detail = '') {
  if (cond) { console.log(`  ✓ ${label}${detail ? ' — ' + detail : ''}`); pass += 1; }
  else { console.error(`  ✗ ${label}${detail ? ' — ' + detail : ''}`); fail += 1; }
}

const ROOT = path.resolve(import.meta.dirname, '..');
const dir = mkdtempSync(path.join(tmpdir(), 'astrolab-dataset-'));
const repos = (n) => Array.from({ length: n }, (_, i) => ({ full_name: `o/r${i}` }));

/** Run check-dataset.mjs on a made-up dataset and made-up snapshots. */
function check(current, snapshots = {}) {
  const snapDir = path.join(dir, 'snapshots');
  rmSync(snapDir, { recursive: true, force: true });
  mkdirSync(snapDir);
  for (const [date, { username, count }] of Object.entries(snapshots)) {
    writeFileSync(path.join(snapDir, `${date}.json`), JSON.stringify({
      date, ...(username && { username }), repos: Object.fromEntries(repos(count).map((r) => [r.full_name, {}])),
    }));
  }
  const file = path.join(dir, 'classified.json');
  writeFileSync(file, JSON.stringify({ generatedAt: '2027-01-04T05:00:00Z', ...current, repos: repos(current.count) }));
  const r = spawnSync(process.execPath, ['scripts/check-dataset.mjs', `--classified=${file}`, `--snapshots=${snapDir}`], { cwd: ROOT, encoding: 'utf8' });
  return { status: r.status, out: r.stderr };
}

console.log('== Dataset gate: the same account ==');
{
  const history = { '2026-12-28': { count: 3472 } }; // old snapshots carry no username
  ok('a normal week passes', check({ username: 'kaiser-data', count: 3480 }, history).status === 0);
  ok('a collapsed dataset is refused', check({ username: 'kaiser-data', count: 96 }, history).status === 1);
  ok('the account name ignores case', check({ username: 'Kaiser-Data', count: 96 }, history).status === 1);
}

console.log('\n== Dataset gate: someone else\'s stars ==');
{
  const shipped = { '2026-12-28': { count: 3472 } };
  const first = check({ username: 'mojombo', count: 35 }, shipped);
  ok('a first run is not compared with the shipped snapshots', first.status === 0, first.out.trim().split('\n')[0]);
  ok('an empty dataset is refused', check({ username: 'mojombo', count: 0 }, shipped).status === 1);
  const own = { ...shipped, '2026-12-29': { username: 'mojombo', count: 200 } };
  ok('a later run is compared with its own history', check({ username: 'mojombo', count: 100 }, own).status === 1);
}

console.log('\n== Whose stars ==');
{
  const { starsUser } = await import('./lib/stars-user.mjs');
  ok('STARS_USER picks the account', starsUser([], { STARS_USER: ' octocat ' }) === 'octocat');
  ok('an argument wins over STARS_USER', starsUser(['mojombo', '--all'], { STARS_USER: 'octocat' }) === 'mojombo');
  ok('an empty STARS_USER falls back to the shipped collection', starsUser(['--all'], { STARS_USER: '' }) === 'kaiser-data');
  ok('the login name in USERNAME is never used', starsUser([], { USERNAME: 'marty' }) === 'kaiser-data');
  const script = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')).scripts['refresh:sample'];
  ok('npm run refresh:sample does not read USERNAME', !/\bUSERNAME\b/.test(script), script);
}

console.log('\n== People in the data ==');
{
  const { authorKey } = await import('./lib/author-key.mjs');
  ok('a GitHub account is named', authorKey({ user: { login: 'ann' }, email: 'ann@example.org' }) === 'ann');
  const key = authorKey({ user: null, email: 'Ann@Example.org', name: 'Ann Lee' });
  ok('without an account neither address nor name is kept', /^anon-[0-9a-f]{12}$/.test(key), key);
  ok('the same person still gets the same key', key === authorKey({ email: 'ann@example.org' }) && key !== authorKey({ email: 'bob@example.org' }));
  ok('no author at all', authorKey(null) === 'unknown');
  const address = /^[^@\s]+@[^@\s]+\.[a-z]+$/i;
  const { repos: all } = JSON.parse(readFileSync(path.join(ROOT, 'data/classified.json'), 'utf8'));
  const found = all.flatMap((r) => r.authors_90d ?? []).filter((a) => address.test(a.login)).length;
  ok('the published dataset holds no address of a commit author', found === 0, `${found} found`);
  const graph = JSON.parse(readFileSync(path.join(ROOT, 'public/data/graph.json'), 'utf8'));
  ok('the published graph holds none either', !graph.links.some((l) => (l.shared_authors ?? []).some((a) => address.test(a))));
}

rmSync(dir, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
