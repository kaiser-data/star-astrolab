// Tests for POST /api/ask: free models first, the paid one last and only under
// the spend cap. Every provider and the spend store are faked on localhost, so
// this needs no keys and no network.  Usage: npm run test:ask

import { createServer } from 'node:http';

let pass = 0, fail = 0;
const ok = (name, cond, note = '') => {
  cond ? pass++ : fail++;
  console.log(`  ${cond ? '✓' : '✗'} ${name}${note ? ` — ${note}` : ''}`);
};

// What each fake model does next; anything not listed answers normally.
let act = {};
let calls = [];
let storeUp = true;
let spent = 0;

const sse = (res, o) => res.write(`data: ${JSON.stringify(o)}\n\n`);
const delta = (d) => ({ choices: [{ delta: d }] });

const server = createServer(async (req, res) => {
  let raw = '';
  for await (const c of req) raw += c;
  const body = JSON.parse(raw || '{}');
  if (req.url === '/store/pipeline') {
    if (!storeUp) return req.socket.destroy();
    const out = body.map(([cmd, , n]) => (cmd === 'INCRBY' ? { result: (spent += n) } : { result: 1 }));
    return res.end(JSON.stringify(out));
  }
  const where = req.url.split('/')[1];
  calls.push({ where, model: body.model, auth: req.headers.authorization, body });
  const a = act[body.model] || 'ok';
  if (typeof a === 'number') {
    res.writeHead(a, { 'content-type': 'application/json', ...(a === 429 ? { 'retry-after': '30' } : {}) });
    return res.end(JSON.stringify({ error: { message: `fake ${a}` } }));
  }
  if (a === 'silent') return undefined; // accepts the request, never answers
  res.writeHead(200, { 'content-type': 'text/event-stream' });
  if (a === 'empty') { sse(res, delta({ reasoning: 'hm' })); sse(res, { choices: [{ delta: {}, finish_reason: 'length' }] }); return res.end('data: [DONE]\n\n'); }
  if (a === 'stream-error') { sse(res, { error: { message: 'overloaded' } }); return res.end(); }
  if (a === 'thinks') sse(res, delta({ reasoning: 'let me see' }));
  sse(res, delta({ content: `hello from ` }));
  if (a === 'breaks') return setTimeout(() => res.destroy(), 20);
  sse(res, delta({ content: body.model }));
  sse(res, { choices: [], usage: { prompt_tokens: 1000, completion_tokens: 100 } });
  return res.end('data: [DONE]\n\n');
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const FREE = {
  GROQ_API_KEY: 'g-key', GROQ_BASE_URL: `${base}/groq`, GROQ_MODELS: 'g1,g2',
  OPENROUTER_API_KEY: 'o-key', OPENROUTER_BASE_URL: `${base}/router`, OPENROUTER_MODELS: 'o1:free',
};
const PAID = { LLM_API_KEY: 'p-key', LLM_BASE_URL: `${base}/paid`, LLM_MODEL: 'p1' };
const ALL = [...Object.keys(FREE), ...Object.keys(PAID), 'ZAI_API_KEY'];
Object.assign(process.env, {
  UPSTASH_REDIS_REST_URL: `${base}/store`, UPSTASH_REDIS_REST_TOKEN: 't',
  BUDGET_DAILY_USD: '1', BUDGET_WEEKLY_USD: '5', LLM_PRICE_IN_PER_M: '1', LLM_PRICE_OUT_PER_M: '3',
  RATE_LIMIT_RPM: '0', ASK_FIRST_TOKEN_MS: '300',
});
delete process.env.KV_REST_API_URL; delete process.env.KV_REST_API_TOKEN;

const mod = await import('../api/ask.mjs');
const { wakeAll, freeTargets } = await import('./lib/llm-providers.mjs');
console.warn = () => {}; // failed attempts are logged on purpose; keep the output readable

function setup(env, actions = {}, { store = true, keepResting = false } = {}) {
  for (const k of ALL) delete process.env[k];
  Object.assign(process.env, env);
  act = actions; calls = []; storeUp = store; spent = 0;
  if (!keepResting) wakeAll();
}
async function ask(question = 'What is this?') {
  const res = await mod.POST(new Request('http://x/api/ask', { method: 'POST', body: JSON.stringify({ question }) }));
  const type = res.headers.get('content-type') || '';
  if (!type.includes('event-stream')) return { status: res.status, ...(await res.json()) };
  const text = await res.text();
  const events = text.split('\n\n').filter((f) => f.startsWith('data:')).map((f) => JSON.parse(f.slice(5)));
  return {
    status: res.status, answer: events.map((e) => e.v || '').join(''), done: events.some((e) => e.done),
    streamError: events.find((e) => e.error)?.error, provider: res.headers.get('x-llm-provider'), model: res.headers.get('x-llm-model'),
  };
}
const order = () => calls.map((c) => c.model).join(' ');
let r;

console.log('== Free first ==');
setup({ ...FREE, ...PAID });
r = await ask();
ok('the first free model answers', r.answer === 'hello from g1' && r.done && r.model === 'g1' && r.provider === 'Groq', r.answer);
ok('nothing else is called and nothing is spent', order() === 'g1' && spent === 0);
ok('each provider gets its own key', calls[0].auth === 'Bearer g-key');

setup({ ...FREE, ...PAID }, {}, { store: false });
r = await ask();
ok('a dead spend store does not stop free answers', r.status === 200 && r.answer === 'hello from g1');

console.log('== Moving on ==');
for (const [name, a] of [['rate limit', 429], ['server error', 500], ['unknown model', 404], ['only thinking, no answer', 'empty'], ['error inside the stream', 'stream-error'], ['no answer in time', 'silent']]) {
  setup({ ...FREE, ...PAID }, { g1: a });
  r = await ask();
  ok(`${name} → next model`, r.answer === 'hello from g2' && order() === 'g1 g2', order());
}
setup({ ...FREE, ...PAID }, { g1: 401 });
r = await ask();
ok('a bad key skips the whole provider', r.answer === 'hello from o1:free' && order() === 'g1 o1:free', order());
ok('OpenRouter must not collect the question', calls.at(-1).body.provider?.data_collection === 'deny');
setup({ ...FREE, ...PAID }, { g1: 'thinks' });
r = await ask();
ok('a model that thinks first still counts as answering', r.answer === 'hello from g1');
setup({ ...FREE, ...PAID }, { g1: 'breaks' });
r = await ask();
ok('a break after the first words is reported, never glued to another model', r.answer === 'hello from ' && r.streamError && !r.done && order() === 'g1');

console.log('== Resting ==');
setup({ ...FREE, ...PAID }, { g1: 429 });
await ask();
setup({ ...FREE, ...PAID }, {}, { keepResting: true });
r = await ask();
ok('a rate-limited model is left alone for a while', order() === 'g2', order());

console.log('== Paid last ==');
const freeDown = { g1: 500, g2: 500, 'o1:free': 500 };
setup({ ...FREE, ...PAID }, freeDown);
r = await ask();
ok('the paid model answers when all free ones fail', r.answer === 'hello from p1' && order() === 'g1 g2 o1:free p1', order());
ok('and its real cost is booked', spent === 2 * (1000 * 1 + 100 * 3), `${spent} micro-dollars over both counters`);
setup({ ...FREE, ...PAID }, freeDown, { store: false });
r = await ask();
ok('the paid model is never called while the spend store is down', r.status === 503 && r.code === 'busy' && !order().includes('p1'), r.error);
ok('visitors see no internals', !/store|fetch|upstash/i.test(r.error || ''));
setup({ ...FREE }, freeDown);
r = await ask();
ok('without a paid model: a friendly "busy"', r.status === 503 && r.code === 'busy');
setup({ ...PAID });
r = await ask();
ok('paid only still works as before', r.answer === 'hello from p1' && spent > 0);
setup({ ...PAID }, { p1: 500 });
r = await ask();
ok('a failed paid call costs nothing', r.status === 502 && spent === 0, `${spent}`);
setup({ ...PAID }, { p1: 402 });
r = await ask();
ok('paid billing trouble is still named', r.status === 402 && r.code === 'billing');

console.log('== Guards ==');
setup({});
r = await ask();
ok('no key at all → no_key', r.status === 503 && r.code === 'no_key');
setup({ ...FREE });
r = await ask('x'.repeat(2001));
ok('an oversized question is refused before any call', r.status === 400 && r.code === 'too_long' && !calls.length);
const ids = (env) => freeTargets(env).map((t) => t.model);
ok('OpenRouter: only free model ids are ever used', ids({ OPENROUTER_API_KEY: 'k', OPENROUTER_MODELS: 'openai/gpt-9,a/b:free' }).join() === 'a/b:free');
ok('no default export (Vercel would misread it)', !('default' in mod));

console.log('== Facts ==');
const { readFileSync } = await import('node:fs');
const { factsFor } = await import('./lib/ask-facts.mjs');
const load = (f) => JSON.parse(readFileSync(new URL(`../public/data/${f}`, import.meta.url), 'utf8'));
const index = load('agent-index.json'), context = load('graph-context.json');
const facts = (q) => factsFor(q, index, context);
const top = [...index.repos].filter((x) => x.lifecycle === 'Classic').sort((a, b) => b.stars - a.stars)[0];
setup({ ...FREE });
await ask(`Is ${top.full_name} still maintained?`);
const sent = calls[0].body.messages[0].content;
ok('the model is sent the facts about the project asked for', sent.includes(`- ${top.full_name}: ${top.stars.toLocaleString('en-US')} stars, Classic`), top.full_name);
ok('and told to use nothing else', /Use only the FACTS below/.test(sent));
const stages = (q, title) => facts(q).split('\n\n').find((p) => p.startsWith(title))?.split('\n').slice(1) ?? [];
const fading = stages('Which repos are at risk of being abandoned?', 'MANY STARS');
ok('"abandoned" lists only fading projects', fading.length === 8 && fading.every((l) => /, (Declining|Abandoned), /.test(l)));
const mature = stages('Which mature projects are still maintained?', 'LIFE STAGE "MATURE"');
ok('"mature" lists only that life stage', mature.length > 3 && mature.every((l) => /, Mature, /.test(l)), `${mature.length}`);
const matching = (q) => stages(q, 'PROJECTS MATCHING');
ok('a general question brings no chance hits', !matching('What does my star history say about my interests as a developer?').length && !matching('Which low-star repos punch above their weight?').length);
ok('a project named in a "maintained?" question is looked up', matching('Is langchain still maintained?')[0]?.startsWith('- langchain-ai/langchain:'));
ok('"themes" brings the constellations', /THE BIGGEST CONSTELLATIONS/.test(facts('Summarize the major themes')));
const suggested = [...readFileSync(new URL('../src/lab/LabApp.jsx', import.meta.url), 'utf8').split('SUGGESTION_GROUPS = [')[1].split('];')[0].matchAll(/^\s+'(.+)',$/gm)].map((m) => m[1]);
const sizes = suggested.map((q) => Math.ceil(facts(q).length / 4));
ok('facts stay short for every suggested question (free token limits)', suggested.length > 10 && Math.min(...sizes) > 100 && Math.max(...sizes) < 1500, `${suggested.length} questions, ${Math.min(...sizes)} to ${Math.max(...sizes)} tokens`);
const shipped = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')).functions['api/ask.mjs'].includeFiles;
ok('both data files are shipped with the function', /agent-index/.test(shipped) && /graph-context/.test(shipped));

console.log(`\n${pass} passed, ${fail} failed`);
server.closeAllConnections?.(); server.close();
process.exit(fail ? 1 : 0);
