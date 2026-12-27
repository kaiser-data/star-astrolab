// Who answers /api/ask, and in which order: free tiers first, the paid model last.
//
// Free targets cost nothing, so they need no spend cap. When one is rate
// limited, gone, silent or answers with nothing, the next one is tried, as in
// kaiser-data/free-llm-proxy-router. Resting times live in memory, per
// serverless instance: a hint that saves calls, not a guarantee.
//
// Env (all optional; a provider without a key is skipped):
//   GROQ_API_KEY, GROQ_MODELS                  comma-separated, best first
//   OPENROUTER_API_KEY, OPENROUTER_MODELS      only ids ending in ":free" are used
//   LLM_API_KEY, LLM_BASE_URL, LLM_MODEL       the paid model, behind the spend cap
//
// Use a Groq key from an organisation without a payment method: this file
// treats every Groq call as free.

const list = (v, fallback) => (v || fallback).split(',').map((s) => s.trim()).filter(Boolean);
const root = (url) => url.replace(/\/+$/, '');

const GROQ_DEFAULT = 'openai/gpt-oss-120b,qwen/qwen3.8-27b,openai/gpt-oss-20b';
const OPENROUTER_DEFAULT = 'nvidia/nemotron-3-ultra-550b-a55b:free,z-ai/glm-5.3:free';

// Answers here are short; long hidden thinking only burns the free token limit.
function groqExtras(model) {
  if (model.startsWith('openai/gpt-oss')) return { reasoning_effort: 'low', include_reasoning: false };
  if (model.startsWith('qwen/')) return { reasoning_effort: 'none' };
  return {};
}

export function freeTargets(env = process.env) {
  const out = [];
  if (env.GROQ_API_KEY) {
    for (const model of list(env.GROQ_MODELS, GROQ_DEFAULT)) {
      out.push({ provider: 'Groq', model, key: env.GROQ_API_KEY, baseUrl: root(env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1'), extras: groqExtras(model) });
    }
  }
  if (env.OPENROUTER_API_KEY) {
    for (const model of list(env.OPENROUTER_MODELS, OPENROUTER_DEFAULT)) {
      if (!model.endsWith(':free')) continue; // a paid id here would bypass the spend cap
      out.push({
        provider: 'OpenRouter', model, key: env.OPENROUTER_API_KEY, baseUrl: root(env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'),
        // Visitors type these questions: only hosts that neither keep nor train on them.
        extras: { provider: { data_collection: 'deny' } },
      });
    }
  }
  return out;
}

export function paidTarget(env = process.env) {
  const key = env.LLM_API_KEY || env.ZAI_API_KEY;
  if (!key) return null;
  const baseUrl = root(env.LLM_BASE_URL || env.ZAI_BASE_URL || 'https://api.z.ai/api/coding/paas/v4');
  return { provider: providerLabel(baseUrl), model: env.LLM_MODEL || env.ZAI_MODEL || 'glm-4.6', key, baseUrl, extras: {} };
}

// Map a base URL host to a friendly provider label (display only).
const PROVIDER_HOSTS = [
  [/(^|\.)z\.ai$/i,             'Z.AI'],
  [/(^|\.)openai\.com$/i,        'OpenAI'],
  [/(^|\.)anthropic\.com$/i,     'Anthropic'],
  [/(^|\.)groq\.com$/i,          'Groq'],
  [/(^|\.)together\.(ai|xyz)$/i, 'Together'],
  [/(^|\.)openrouter\.ai$/i,     'OpenRouter'],
  [/(^|\.)nebius\.com$/i,        'Nebius'],
  [/(^|\.)deepseek\.com$/i,      'DeepSeek'],
  [/(^|\.)mistral\.ai$/i,        'Mistral'],
  [/(^|\.)fireworks\.ai$/i,      'Fireworks'],
  [/(^|\.)perplexity\.ai$/i,     'Perplexity'],
  [/^(localhost|127\.0\.0\.1)/i, 'Local'],
];
function providerLabel(baseUrl) {
  try {
    const { host } = new URL(baseUrl);
    return PROVIDER_HOSTS.find(([re]) => re.test(host))?.[1] ?? host;
  } catch { return 'LLM'; }
}

// ---- Resting ---------------------------------------------------------------
const restingUntil = new Map(); // "Groq" or "Groq/model" -> timestamp
const idOf = (t) => `${t.provider}/${t.model}`;
export const isResting = (t, now = Date.now()) =>
  (restingUntil.get(t.provider) ?? 0) > now || (restingUntil.get(idOf(t)) ?? 0) > now;
export const wakeAll = () => restingUntil.clear();

export function rest(target, err) {
  const until = (s) => Date.now() + s * 1000;
  if (err.status === 401 || err.status === 403) restingUntil.set(target.provider, until(600));
  else if (err.status === 404) restingUntil.set(idOf(target), until(3600));
  else if (err.status === 429) restingUntil.set(idOf(target), until(Math.min(err.retryAfter || 60, 3600)));
  else restingUntil.set(idOf(target), until(30));
}

// ---- One call --------------------------------------------------------------
export class UpstreamError extends Error {
  constructor(message, { status = 0, retryAfter = 0 } = {}) { super(message); this.status = status; this.retryAfter = retryAfter; }
}

// Extract a human-readable message from a (possibly JSON) error body.
function errorMessage(raw) {
  try {
    const j = JSON.parse(raw);
    return j?.error?.message ?? j?.error?.error?.message ?? j?.message ?? j?.detail
      ?? (typeof j?.error === 'string' ? j.error : null) ?? raw;
  } catch { return raw; }
}

// Yields { content?, thinking?, usage? } from an OpenAI-style SSE body.
async function* readDeltas(body) {
  const decoder = new TextDecoder();
  let buffer = '';
  for await (const chunk of body) {
    buffer += decoder.decode(chunk, { stream: true });
    let sep;
    while ((sep = buffer.search(/\r?\n/)) !== -1) {
      const line = buffer.slice(0, sep).trim();
      buffer = buffer.slice(sep + 1);
      if (!line.startsWith('data:')) continue; // blank lines and `:` comments
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      let json;
      try { json = JSON.parse(payload); } catch { continue; }
      if (json.error) throw new UpstreamError(errorMessage(payload), { status: Number(json.error.code) || 502 });
      const d = json.choices?.[0]?.delta ?? {};
      // Some models write project names with non-breaking hyphens; those can't be copied or searched.
      yield { content: (d.content || '').replace(/\u2011/g, '-'), thinking: d.reasoning_content || d.reasoning || '', usage: json.usage };
    }
  }
}

// Calls one model and resolves once its first visible words are here, so a
// failure up to that point can still move on to the next model. Returns
// { text(): async generator of answer text, stats, stop() }.
export async function openAnswer(target, messages, { maxTokens, firstTokenMs }) {
  const ctrl = new AbortController();
  let late = false;
  const timer = setTimeout(() => { late = true; ctrl.abort(); }, firstTokenMs);
  const stats = { usage: null, outChars: 0 };
  try {
    const res = await fetch(`${target.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${target.key}`, 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      body: JSON.stringify({
        model: target.model, max_tokens: maxTokens, messages, stream: true,
        // Real token counts in the final chunk, so the budget settles on
        // actual usage rather than the character estimate.
        stream_options: { include_usage: true },
        ...target.extras,
      }),
    });
    if (!res.ok || !res.body) {
      const raw = await res.text().catch(() => '');
      throw new UpstreamError(errorMessage(raw).slice(0, 400) || 'no response body', { status: res.status, retryAfter: Number(res.headers.get('retry-after')) || 0 });
    }
    const deltas = readDeltas(res.body);
    const next = async () => {
      const { value, done } = await deltas.next();
      if (done) return null;
      if (value.usage) stats.usage = value.usage;
      stats.outChars += value.content.length + value.thinking.length;
      return value;
    };
    let first = '';
    while (!first) {
      const d = await next();
      if (!d) throw Object.assign(new UpstreamError('empty answer', { status: 502 }), { stats });
      first = d.content;
    }
    clearTimeout(timer);
    return {
      stats,
      stop: () => ctrl.abort(),
      async* text() {
        yield first;
        for (let d = await next(); d; d = await next()) if (d.content) yield d.content;
      },
    };
  } catch (err) {
    clearTimeout(timer);
    ctrl.abort();
    if (late) throw Object.assign(new UpstreamError(`no answer within ${firstTokenMs} ms`, { status: 504 }), { stats });
    throw err;
  }
}
