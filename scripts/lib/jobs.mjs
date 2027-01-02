// The jobs from the guides ("Turn a recording into text": first, second, third pick)
// as one small file for the map: its search and its project cards need them, and the
// full agent index is too heavy for a phone.

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
// The guides are Markdown, the map shows plain text.
const plain = (s) => (s ?? '')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/(\*{1,3})(?=\S)(.+?)(?<=\S)\1/g, '$2')
  .replace(/`([^`]+)`/g, '$1');

/** @param {{tasks, guides, repos}} index the agent index (public/data/agent-index.json) */
export function buildJobs({ tasks, guides, repos }) {
  const byName = new Map(repos.map((r) => [r.full_name.toLowerCase(), r]));
  const byShort = new Map();
  for (const r of repos) {
    const s = r.full_name.split('/')[1].toLowerCase();
    byShort.set(s, [...(byShort.get(s) ?? []), r]);
  }
  const titles = new Map(guides.map((g) => [g.slug, g.title.split(' — ')[0]]));
  // A guide often writes just "whisper": that means the one the guide covers.
  const find = (name, guide) => {
    const key = name.toLowerCase();
    if (byName.has(key) || key.includes('/')) return byName.get(key)?.full_name ?? null;
    const same = byShort.get(key) ?? [];
    return (same.find((r) => r.guides.includes(guide)) ?? (same.length === 1 ? same[0] : null))?.full_name ?? null;
  };

  const used = new Map();
  const jobs = [];
  for (const t of tasks) {
    if (/\$|est\. cost/i.test(t.section + t.task)) continue; // price tables rank costs, not projects
    const picks = t.picks.slice(0, 3).map((p) => ({ repo: find(p.name, t.guide), name: p.name, why: plain(p.why) }));
    if (!picks.some((p) => p.repo)) continue;
    const task = plain(t.task);
    const base = `${t.guide}/${slug(task)}`;
    const n = (used.get(base) ?? 0) + 1;
    used.set(base, n);
    jobs.push({ id: n > 1 ? `${base}-${n}` : base, guide: t.guide, guideTitle: titles.get(t.guide) ?? t.guide, task, picks, note: plain(t.note) });
  }
  return jobs;
}
