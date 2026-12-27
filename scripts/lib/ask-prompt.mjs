// The prompt behind Ask AI, shared by the Vercel Function (api/ask.mjs) and the
// offline script that stores answers (scripts/precompute-questions.mjs).
// The model gets facts looked up for this question and may use nothing else.

import { factsFor } from './ask-facts.mjs';

export function buildMessages(question, index, context) {
  const { summary } = context;
  const updated = (context.computed_at || index.computed_at || '').slice(0, 10);
  const system = `You answer questions about Astrolab, a map of ${summary.total_repos?.toLocaleString('en-US')} open-source GitHub projects that one developer starred. "My stars" and "my repos" mean this collection.

Rules:
- Use only the FACTS below. Every project name, number, date and reason must come from them.
- Never add release dates, version numbers, links, features or projects from memory, even well-known ones.
- FACTS were looked up by keywords, so some lines may not fit. Leave those out.
- If FACTS do not answer the question, say so in one sentence and name the closest thing they do contain.
- If a project is Abandoned or Declining, say so whenever you name it, and do not recommend it.
- Write project names exactly as given, as owner/name.
- Be brief: at most 120 words, or a list of at most 6 projects with one short reason each. Plain language, no tables, no closing summary.

FACTS (as of ${updated}; life stages: ${Object.entries(summary.lifecycle_distribution ?? {}).map(([k, v]) => `${k} ${v}`).join(', ')})

${factsFor(question, index, context)}`;
  return [{ role: 'system', content: system }, { role: 'user', content: question }];
}

// The 5 "example" questions that get precomputed. One headline question per
// suggestion group in src/lab/LabApp.jsx — gives users an instant first-touch
// answer without burning a live LLM call. Stay in sync with LabApp.jsx pills.
export const EXAMPLE_QUESTIONS = [
  'Summarize the major themes across my starred repos.',
  'Which two communities are most similar to each other, and why?',
  'Which repos are at risk of being abandoned but still get attention?',
  'Which low-star repos punch above their weight by graph centrality?',
  'What does my star history say about my interests as a developer?',
];
