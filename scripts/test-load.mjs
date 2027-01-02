// Tests for the map download: silent connections, slow ones, errors.
// Run: npm run test:load   (a local server, no network)

import http from 'node:http';
import { fetchJson } from '../src/lab/fetchJson.mjs';

let pass = 0;
let fail = 0;
function ok(label, cond, detail = '') {
  if (cond) { console.log(`  ✓ ${label}${detail ? ' — ' + detail : ''}`); pass += 1; }
  else { console.error(`  ✗ ${label}${detail ? ' — ' + detail : ''}`); fail += 1; }
}

const BODY = JSON.stringify({ nodes: ['ä', '星'], links: [] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Serve each request with the next behaviour in the list; the last one repeats. */
async function withServer(behaviours, run) {
  let n = 0;
  const server = http.createServer((req, res) => behaviours[Math.min(n++, behaviours.length - 1)](res));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  try { return await run(`http://127.0.0.1:${server.address().port}/graph.json`, () => n); }
  finally { server.closeAllConnections(); server.close(); }
}
const good = (res) => res.end(BODY);
const silent = () => {};
const halfway = (res) => res.write(BODY.slice(0, 10));
const dropped = (res) => { res.write(BODY.slice(0, 10)); setTimeout(() => res.destroy(), 20); };
const status = (code) => (res) => { res.statusCode = code; res.end('no'); };
// One byte at a time, splitting the multi-byte characters. Takes far longer than idleMs in total.
const slow = async (res) => { for (const b of Buffer.from(BODY)) { res.write(Buffer.from([b])); await wait(15); } res.end(); };

const outcome = (p) => p.then((value) => ({ value }), (error) => ({ error }));
const opts = { idleMs: 200, attempts: 3 };

console.log('== Map download ==');
await withServer([good], async (url, count) => {
  const { value } = await outcome(fetchJson(url, opts));
  ok('a normal download needs one request', value?.nodes[1] === '星' && count() === 1);
});
for (const [name, stuck] of [['never answers', silent], ['stops halfway', halfway], ['is cut off', dropped]]) {
  await withServer([stuck, good], async (url, count) => {
    const retries = [];
    const { value } = await outcome(fetchJson(url, { ...opts, onRetry: (n) => retries.push(n) }));
    ok(`a download that ${name} is tried again`, value?.nodes.length === 2 && count() === 2 && retries.join() === '2');
  });
}
await withServer([slow], async (url, count) => {
  const started = Date.now();
  const { value } = await outcome(fetchJson(url, opts));
  ok('a slow download that keeps moving is left alone', value?.nodes[0] === 'ä' && count() === 1, `${Date.now() - started} ms, limit ${opts.idleMs} ms of silence`);
});
await withServer([silent], async (url, count) => {
  const { error } = await outcome(fetchJson(url, opts));
  ok('it gives up after the last attempt', error instanceof Error && count() === 3, error?.message);
});
await withServer([status(404)], async (url, count) => {
  const { error } = await outcome(fetchJson(url, opts));
  ok('a missing file is not tried again', error?.status === 404 && count() === 1);
});
await withServer([status(503), good], async (url, count) => {
  const { value } = await outcome(fetchJson(url, opts));
  ok('a server error is tried again', value?.nodes.length === 2 && count() === 2);
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
