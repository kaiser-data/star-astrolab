// The facts an Ask AI answer may use, looked up in Astrolab's own data before
// any model is called. Without them, models filled the gaps with invented
// release dates and repos (seen with three models on 27 Dec 2026).
//
// Sources: the guides' task rankings, a keyword search over the collection,
// fixed lists for questions like "what is fading?", and the constellations.
// Kept short on purpose: free tiers count every token.

import { TOOLS } from './agent-tools.mjs';

const tool = (name) => TOOLS.find((t) => t.name === name);
const cut = (s, n) => (s && s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s || '');
const ago = (d) => (d == null ? 'last change unknown' : d === 0 ? 'changed today' : `changed ${d} days ago`);

function line(r) {
  return `- ${r.full_name}: ${r.stars.toLocaleString('en-US')} stars, ${r.lifecycle}, health ${r.health}/100, ${ago(r.days_since_push)}, `
    + `${r.commits_90d ?? 0} commits by ${r.authors_90d ?? 0} people in 90 days. ${cut(r.description, 110)}`;
}

const active = (r, days) => r.days_since_push != null && r.days_since_push <= days;
const LISTS = [
  { when: /abandon|dying|dead|fading|declin|risk|unmaintained|drop/i, title: 'Many stars, but little or no recent work',
    pick: (r) => ['Declining', 'Abandoned'].includes(r.lifecycle) && r.stars > 1000, by: (r) => r.stars },
  { when: /\bmature\b/i, title: 'Life stage "Mature" and still actively maintained',
    pick: (r) => r.lifecycle === 'Mature' && active(r, 30) && r.commits_90d >= 10, by: (r) => r.health + r.stars / 1e6 },
  { when: /classic|maintain|stable|proven|reliable/i, title: 'Long-established projects (life stage "Classic") that are actively maintained',
    pick: (r) => r.lifecycle === 'Classic' && active(r, 30), by: (r) => r.health + r.stars / 1e6 },
  { when: /rising|momentum|trend|growing|frontier|experimental|newest|hot\b/i, title: 'Gaining the most stars right now (estimate for 30 days)',
    pick: (r) => ['Rising', 'Hot'].includes(r.lifecycle) && r.stars_30d_est != null, by: (r) => r.stars_30d_est, gain: true },
  { when: /hidden|gem|underrated|low-star|small|punch/i, title: 'Few stars, but very healthy',
    pick: (r) => r.stars >= 100 && r.stars < 1000 && active(r, 30), by: (r) => r.health },
  { when: /one person|single maintainer|bus factor|alone/i, title: 'Busy, but resting on one person',
    pick: (r) => r.bus_factor === 1 && r.commits_90d >= 10 && r.stars > 1000, by: (r) => r.commits_90d },
  { when: /developers|contributors|people|team|authors/i, title: 'Most people working on it in the last 90 days',
    pick: () => true, by: (r) => r.authors_90d ?? 0 },
  { when: /most stars|most starred|popular|biggest/i, title: 'Most stars', pick: () => true, by: (r) => r.stars },
];
const OVERVIEW = /theme|communit|cluster|constellation|topic|stack|interest|pattern|overview|summar|influential|pagerank|bridge|underexposed|duplicate|history|about/i;

export function factsFor(question, index, context) {
  const parts = [];
  const add = (title, rows) => rows.length && parts.push(`${title}:\n${rows.join('\n')}`);

  let ranked = [];
  try { ranked = tool('find_tool').run(index, null, { task: question, limit: 3 }).rankings || []; } catch { /* nothing meaningful asked */ }
  add('RANKED IN ASTROLAB\'S GUIDES', ranked.map((t) => `- Job "${t.task}" (guide: ${t.guide_title}): ${
    t.picks.slice(0, 3).map((p, i) => `${i + 1}. ${p.full_name || p.name}${p.lifecycle ? ` [${p.lifecycle}, health ${p.health}/100]` : ''}${p.why ? ` (${cut(p.why, 80)})` : ''}`).join('; ')}${t.note ? `. Note: ${cut(t.note, 160)}` : ''}`));

  const lists = LISTS.filter((l) => l.when.test(question)).slice(0, 2);
  const overview = OVERVIEW.test(question);

  const byName = new Map(index.repos.map((r) => [r.full_name, r]));
  let found = [];
  try { found = tool('search_repos').run(index, null, { query: question, limit: 8 }).results; } catch { /* as above */ }
  // General questions ("what does my star history say?") match projects only by
  // accident. Keep the ones named in the question, or a few if it has a topic.
  if (lists.length || overview) {
    const words = ` ${question.toLowerCase().replace(/[^\w.-]+/g, ' ').replace(/[.-]+(?= |$)/g, '')} `;
    const named = found.filter((r) => words.includes(` ${r.full_name.split('/')[1].toLowerCase()} `) || words.includes(r.full_name.toLowerCase()));
    found = named.length ? named : found.slice(0, ranked.length && !overview ? 4 : 0);
  }
  add('PROJECTS MATCHING THE WORDS OF THE QUESTION (some may not fit)', found.map((r) => line(byName.get(r.full_name) ?? r)));

  for (const l of lists) {
    add(l.title.toUpperCase(), index.repos.filter(l.pick).sort((a, b) => l.by(b) - l.by(a)).slice(0, 8)
      .map((r) => line(r) + (l.gain ? ` About +${Math.round(r.stars_30d_est).toLocaleString('en-US')} stars.` : '')));
  }

  if (overview || !parts.length) {
    const c = context?.communities ?? [];
    add('THE BIGGEST CONSTELLATIONS (groups of related projects)', c.slice(0, 12).map((x) =>
      `- ${x.size} projects, mostly ${x.top_language ?? 'mixed'}: ${x.top_topics.slice(0, 5).join(', ')}. For example ${x.top_repos.slice(0, 3).join(', ')}`));
    if (/influential|pagerank/i.test(question)) {
      add('BEST CONNECTED PROJECTS (most related to others by topic and people)', (context?.most_influential ?? []).slice(0, 10).map((r) => `- ${r.full_name}: ${r.stars.toLocaleString('en-US')} stars, ${r.lifecycle_stage}`));
    }
  }
  return parts.join('\n\n');
}
