// Vercel Function: POST /api/ask
// Body: { question: string }
//
// Free models answer first, one after the other; the paid model is the last
// resort and only runs under the daily and weekly spend cap. The provider list
// and its env vars are in scripts/lib/llm-providers.mjs, the cap in
// scripts/lib/spend-budget.mjs. Works with any OpenAI-compatible endpoint.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildMessages } from '../scripts/lib/ask-prompt.mjs';
import { reserve, estimateTokens } from '../scripts/lib/spend-budget.mjs';
import { freeTargets, paidTarget, openAnswer, isResting, rest } from '../scripts/lib/llm-providers.mjs';

// Reasoning models spend part of the token budget on hidden thinking, so give
// the visible answer headroom. Tunable via env.
const LLM_MAX_TOKENS = Number(process.env.LLM_MAX_TOKENS) || 1200;
const MAX_QUESTION_CHARS = 2000;

// The function may run 60 s (vercel.json). Free models get a short turn each
// and FREE_PHASE_MS together, so the paid one still has time to answer.
const FIRST_TOKEN_MS = Number(process.env.ASK_FIRST_TOKEN_MS) || 8000;
const FREE_PHASE_MS = 25_000;
const PAID_FIRST_TOKEN_MS = 28_000;

// Soft per-IP rate guard. In-memory (best-effort — function instances
// are stateless across cold starts, so this caps per-instance bursts rather
// than absolute traffic). Stops one tab / one script from quickly burning the
// free daily limits. Disable by setting RATE_LIMIT_RPM=0.
const RATE_LIMIT_RPM = Number.isFinite(Number(process.env.RATE_LIMIT_RPM))
  ? Number(process.env.RATE_LIMIT_RPM)
  : 6;
const RATE_WINDOW_MS = 60_000;
const rateLog = new Map(); // ip -> number[] of recent request timestamps
function clientIp(req) {
  const h = req.headers;
  return (
    h.get('x-real-ip') ||
    h.get('x-nf-client-connection-ip') ||
    (h.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'unknown'
  );
}
function rateCheck(ip) {
  if (RATE_LIMIT_RPM <= 0) return { allowed: true };
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const arr = (rateLog.get(ip) || []).filter((t) => t > cutoff);
  if (arr.length >= RATE_LIMIT_RPM) {
    const retryMs = arr[0] + RATE_WINDOW_MS - now;
    return { allowed: false, retryAfter: Math.max(1, Math.ceil(retryMs / 1000)) };
  }
  arr.push(now);
  rateLog.set(ip, arr);
  // Opportunistic cleanup so the map doesn't grow unbounded.
  if (rateLog.size > 1000) {
    for (const [k, v] of rateLog) {
      const fresh = v.filter((t) => t > cutoff);
      if (fresh.length) rateLog.set(k, fresh); else rateLog.delete(k);
    }
  }
  return { allowed: true };
}

// Generic billing / quota / credit indicators across providers.
const BILLING_RE = /(insufficient\s+(balance|credit|funds|quota)|no\s+(balance|credit|funds|quota|resource)|quota\s+exceeded|out\s+of\s+(credit|quota|funds)|payment\s+required|please\s+recharge|billing|credit.*deplet|account.*suspend)/i;

// Static files bundled with the deploy (vercel.json, includeFiles) — load once.
// Without them there is nothing true to say, so a missing file is an error.
let data = null;
function getData() {
  const read = (name) => JSON.parse(readFileSync(join(process.cwd(), 'public/data', name), 'utf8'));
  data ??= { index: read('agent-index.json'), context: read('graph-context.json') };
  return data;
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', ...extraHeaders },
  });
}

async function handler(req) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const { question } = await req.json();
  if (!question?.trim()) {
    return jsonResponse({ error: 'question is required' }, 400);
  }

  if (question.length > MAX_QUESTION_CHARS) {
    return jsonResponse({ error: `Please keep the question under ${MAX_QUESTION_CHARS} characters.`, code: 'too_long' }, 400);
  }

  const rl = rateCheck(clientIp(req));
  if (!rl.allowed) {
    return jsonResponse(
      { error: `Rate limit: max ${RATE_LIMIT_RPM} requests/min. Try again in ${rl.retryAfter}s.`, code: 'rate_limited' },
      429,
      { 'Retry-After': String(rl.retryAfter) },
    );
  }

  const free = freeTargets();
  const paid = paidTarget();
  if (!free.length && !paid) {
    return jsonResponse({ error: 'No model configured: set GROQ_API_KEY, OPENROUTER_API_KEY or LLM_API_KEY.', code: 'no_key' }, 503);
  }

  const { index, context } = getData();
  const messages = buildMessages(question, index, context);

  const started = Date.now();
  for (const target of free) {
    const left = FREE_PHASE_MS - (Date.now() - started);
    if (left <= 0) break;
    if (isResting(target)) continue;
    try {
      const answer = await openAnswer(target, messages, { maxTokens: LLM_MAX_TOKENS, firstTokenMs: Math.min(FIRST_TOKEN_MS, left) });
      return streamResponse(target, answer);
    } catch (err) {
      rest(target, err);
      console.warn(`[ask] ${target.provider} ${target.model}: ${err.status || ''} ${err.message}`);
    }
  }
  return askPaid(paid, messages, { hadFree: free.length > 0 });
}

const BUSY = {
  error: 'The free models that answer here are all busy. Please try again in a few minutes.',
  code: 'busy',
};

async function askPaid(paid, messages, { hadFree }) {
  if (!paid) return jsonResponse(BUSY, 503);
  const inTokens = messages.reduce((n, m) => n + estimateTokens(m.content), 0);
  const budget = await reserve(inTokens, LLM_MAX_TOKENS);
  if (!budget.ok) {
    if (budget.body.code === 'budget_store') {
      console.warn(`[ask] ${budget.body.error}`);
      if (hadFree) return jsonResponse(BUSY, 503);
    }
    return jsonResponse(budget.body, budget.status);
  }
  const settle = ({ usage, outChars }) =>
    budget.settle(usage?.prompt_tokens ?? inTokens, usage?.completion_tokens ?? Math.ceil(outChars / 4));

  try {
    const answer = await openAnswer(paid, messages, { maxTokens: LLM_MAX_TOKENS, firstTokenMs: PAID_FIRST_TOKEN_MS });
    return streamResponse(paid, answer, settle);
  } catch (err) {
    // Thinking without an answer, or a call cut off by the clock, still costs
    // money; an error response does not.
    if (err.stats) await settle(err.stats); else await budget.settle(0, 0);
    console.warn(`[ask] ${paid.provider} ${paid.model}: ${err.status || ''} ${err.message}`);
    // 402, or 400/403/429 with a matching keyword: a billing issue, not rate limiting.
    if (err.status === 402 || ([400, 403, 429].includes(err.status) && BILLING_RE.test(err.message))) {
      return jsonResponse({ error: `${paid.provider} reports a billing/quota issue: ${err.message}`, code: 'billing', provider: paid.provider }, 402);
    }
    return jsonResponse({ error: `${paid.provider} ${err.status || ''}: ${err.message}`, code: 'upstream_error', provider: paid.provider }, 502);
  }
}

// Our own SSE stream: `data: {"v":"<text>"}` per piece, `data: {"done":true}`
// at the end, `data: {"error":…}` if the model breaks off mid-answer (part of
// the answer is already out, so no other model can take over).
// onEnd(stats) runs once, also when the visitor leaves early.
function streamResponse(target, answer, onEnd) {
  const encoder = new TextEncoder();
  let ended = false;
  const end = async () => { if (!ended) { ended = true; await onEnd?.(answer.stats); } };
  const stream = new ReadableStream({
    async start(ctrl) {
      const send = (obj) => { if (!ended) ctrl.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`)); };
      try {
        for await (const v of answer.text()) send({ v });
        send({ done: true });
      } catch (err) {
        send({ error: err.message, code: 'stream_error' });
      }
      if (ended) return; // the visitor left; cancel() has cleaned up
      await end();
      ctrl.close();
    },
    async cancel() { await end(); answer.stop(); },
  });
  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'X-LLM-Model': target.model,
      'X-LLM-Provider': target.provider,
    },
  });
}

// Web-standard entry point. No default export: Vercel would treat that as a
// Node (req, res) handler.
export const POST = handler;
export { handler };
