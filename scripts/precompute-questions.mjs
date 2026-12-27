#!/usr/bin/env node
// scripts/precompute-questions.mjs
// Store answers to the example questions, so the Ask AI tab can show them
// instantly. Same facts, prompt and models as the live function: free models
// first, then the paid one (see scripts/lib/llm-providers.mjs for the env vars).
//
// Usage:  keys run -- node scripts/precompute-questions.mjs
//    or:  node --env-file=.env scripts/precompute-questions.mjs
//
// Writes: public/data/questions.json
//   { generated_at, model, provider, graph_repos, items: [{ question, answer }] }

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildMessages, EXAMPLE_QUESTIONS } from './lib/ask-prompt.mjs';
import { freeTargets, paidTarget, openAnswer } from './lib/llm-providers.mjs';

const DATA = join(dirname(fileURLToPath(import.meta.url)), '../public/data');
const read = (name) => JSON.parse(readFileSync(join(DATA, name), 'utf8'));
const index = read('agent-index.json');
const context = read('graph-context.json');
const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });

// One model for the whole file: the page names a single source for all of them.
const target = freeTargets()[0] ?? paidTarget();
if (!target) {
  console.error('Set GROQ_API_KEY, OPENROUTER_API_KEY or LLM_API_KEY and retry.');
  process.exit(1);
}

// owner/name where we know the owner but not the project: the model misspelled it.
// (Four letters or more, so that "Python/AI" is not taken for a project.)
const names = new Set(index.repos.map((r) => r.full_name.toLowerCase()));
const owners = new Set([...names].map((n) => n.split('/')[0]));
const misspelled = (text) => [...text.toLowerCase().matchAll(/([a-z0-9][\w-]*)\/([\w.-]{3,}\w)/g)]
  .filter(([full, owner]) => owners.has(owner) && !names.has(full)).map(([full]) => full);

async function ask(question) {
  for (let attempt = 1; ; attempt++) {
    try {
      const answer = await openAnswer(target, buildMessages(question, index, context), { maxTokens: 1200, firstTokenMs: 60_000 });
      let text = '';
      for await (const part of answer.text()) text += part;
      const wrong = misspelled(text);
      if (wrong.length) throw Object.assign(new Error(`unknown project ${wrong.join(', ')}`), { status: 429, retryAfter: 5 });
      return text.trim();
    } catch (err) {
      if (err.status !== 429 || attempt === 5) throw err;
      console.log(`  again: ${err.message.slice(0, 100)}`);
      await wait((err.retryAfter || 20) * 1000); // free tiers count tokens per minute
    }
  }
}

console.log(`Asking ${target.provider} ${target.model} ${EXAMPLE_QUESTIONS.length} questions…`);
const items = [];
for (const question of EXAMPLE_QUESTIONS) items.push({ question, answer: await ask(question) });

const out = { generated_at: new Date().toISOString(), model: target.model, provider: target.provider, graph_repos: context.summary?.total_repos ?? null, items };
writeFileSync(join(DATA, 'questions.json'), JSON.stringify(out, null, 2));
console.log(`Wrote public/data/questions.json (${items.length} answers)`);
