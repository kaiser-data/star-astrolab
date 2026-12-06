// End-to-end test of the Astrolab agent connector: spawns the stdio server, speaks
// MCP to it, and checks every tool against the local data. Also checks the HTTP
// handler (api/mcp.mjs) in-process.
// Usage: node scripts/test-mcp.mjs   (needs public/data/agent-index.json: npm run agent-index)

import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { readFileSync } from 'node:fs';
import { parseTaskRankings, normaliseRepoRef } from './lib/agent-tools.mjs';

let pass = 0;
let fail = 0;
function ok(label, cond, detail = '') {
  if (cond) { console.log(`  ✓ ${label}${detail ? ' — ' + detail : ''}`); pass += 1; }
  else { console.error(`  ✗ ${label}${detail ? ' — ' + detail : ''}`); fail += 1; }
}

console.log('== Unit ==');
ok('normalise URL', normaliseRepoRef('https://github.com/qdrant/qdrant.git') === 'qdrant/qdrant');
ok('normalise deep URL', normaliseRepoRef('https://github.com/a/b/tree/main/x?y=1') === 'a/b');
ok('normalise bare', normaliseRepoRef(' chroma ') === 'chroma');
const md = '## Task rankings\n\n| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |\n|---|---|---|---|---|\n| **Do X** | `foo/bar`: fast | `baz` | — | because |\n';
const rows = parseTaskRankings(md);
ok('parses ranking row', rows.length === 1 && rows[0].task === 'Do X' && rows[0].picks.length === 2 && rows[0].note === 'because', JSON.stringify(rows));
ok('pick reason kept', rows[0]?.picks[0].why === 'fast');

const index = JSON.parse(readFileSync('public/data/agent-index.json', 'utf8'));
const sample = index.repos.find((r) => r.lifecycle === 'Hot' && r.health >= 70) || index.repos[0];
const shaky = index.repos.find((r) => r.lifecycle === 'Abandoned');
ok('index has repos, guides and task rows', index.repos.length > 1000 && index.guides.length > 10 && index.tasks.length > 50,
  `${index.repos.length} repos, ${index.guides.length} guides, ${index.tasks.length} tasks`);
ok('every guide with a ranking table yields rows', new Set(index.tasks.map((t) => t.guide)).size >= 20, `${new Set(index.tasks.map((t) => t.guide)).size} guides`);

console.log('== stdio server ==');
const child = spawn(process.execPath, ['scripts/mcp-stdio.mjs'], { stdio: ['pipe', 'pipe', 'inherit'] });
const pending = new Map();
createInterface({ input: child.stdout }).on('line', (l) => {
  const m = JSON.parse(l);
  pending.get(m.id)?.(m);
  pending.delete(m.id);
});
let nextId = 1;
const rpc = (method, params) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, resolve);
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    setTimeout(() => reject(new Error(`timeout: ${method}`)), 5000);
  });
const call = async (name, args) => {
  const r = await rpc('tools/call', { name, arguments: args });
  const text = r.result?.content?.[0]?.text ?? '';
  let data = null;
  try { data = JSON.parse(text); } catch { /* markdown */ }
  return { isError: r.result?.isError, text, data, raw: r };
};

try {
  const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } });
  ok('initialize echoes protocol', init.result?.protocolVersion === '2025-06-18');
  ok('initialize has instructions', /find_tool/.test(init.result?.instructions || ''));
  child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');

  const list = await rpc('tools/list', {});
  const names = list.result.tools.map((t) => t.name);
  ok('six tools listed', names.length === 6, names.join(', '));
  ok('tools are read-only annotated', list.result.tools.every((t) => t.annotations?.readOnlyHint === true));

  const f = await call('find_tool', { task: 'extract tables from PDF documents' });
  ok('find_tool returns rankings', f.data?.rankings?.length > 0, f.data?.rankings?.[0]?.task);
  ok('find_tool picks are enriched', f.data?.rankings?.some((r) => r.picks.some((p) => p.full_name && p.health != null)));

  const s = await call('search_repos', { query: 'vector database', limit: 5 });
  ok('search_repos finds results', s.data?.results?.length === 5, s.data?.results?.map((r) => r.full_name).join(', '));
  const sf = await call('search_repos', { query: 'agent', lifecycle: ['Hot'], limit: 20 });
  ok('search_repos lifecycle filter', sf.data?.results?.every((r) => r.lifecycle === 'Hot'));

  const g = await call('get_repo', { full_name: `https://github.com/${sample.full_name}` });
  ok('get_repo by URL', g.data?.found && g.data.full_name === sample.full_name && Array.isArray(g.data.related), sample.full_name);
  ok('get_repo has risk', ['ok', 'caution', 'avoid'].includes(g.data?.risk?.verdict));
  const miss = await call('get_repo', { full_name: 'nobody/does-not-exist-xyz' });
  ok('get_repo unknown is a clean miss', miss.data?.found === false && !miss.isError);

  const d = await call('check_dependencies', { repos: [sample.full_name, shaky.full_name, 'nobody/nothing-here'] });
  ok('check_dependencies statuses', d.data?.results?.[1]?.status === 'avoid' && d.data?.results?.[2]?.status === 'not_in_collection',
    JSON.stringify(d.data?.summary));

  const lg = await call('list_guides', {});
  ok('list_guides', lg.data?.guides?.length === index.guides.length);
  const outline = await call('get_guide', { slug: 'agent-threats' });
  ok('get_guide outline', /Sections/.test(outline.text) && outline.text.length < 6000, `${outline.text.length} chars`);
  const sec = await call('get_guide', { slug: 'agent-threats', section: 'task rankings' });
  ok('get_guide section', /^Source: .*\n\n## Task rankings/m.test(sec.text));
  const bad = await call('get_guide', { slug: '../../package' });
  ok('get_guide rejects unknown slug', bad.isError === true);

  const unknown = await rpc('nope/method', {});
  ok('unknown method → -32601', unknown.error?.code === -32601);
} catch (e) {
  ok('stdio session', false, e.message);
} finally {
  child.kill();
}

console.log('== HTTP handler ==');
const { POST, GET } = await import('../api/mcp.mjs');
const post = (body) => POST(new Request('http://x/api/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify(body) }));
const r1 = await post({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'check_dependencies', arguments: { repos: [sample.full_name] } } });
const j1 = await r1.json();
ok('POST tools/call 200', r1.status === 200 && JSON.parse(j1.result.content[0].text).summary);
const r2 = await post({ jsonrpc: '2.0', method: 'notifications/initialized' });
ok('notification → 202', r2.status === 202);
const r3 = await GET(new Request('http://x/api/mcp', { headers: { accept: 'text/event-stream' } }));
ok('GET SSE → 405', r3.status === 405);
const r4 = await POST(new Request('http://x/api/mcp', { method: 'POST', body: '{oops' }));
ok('bad JSON → 400 parse error', r4.status === 400 && (await r4.json()).error.code === -32700);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
