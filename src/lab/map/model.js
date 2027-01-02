// Everything the full-screen map knows, worked out once from graph.json: names,
// related projects, emblems, collections and today's star. No drawing in here, so
// scripts/test-map.mjs can check it without a browser.

const YEAR = 365;

export const STAGE_TINT = {
  Hot: '#9fbcff', Rising: '#d3e0ff', Classic: '#fff1d6', Mature: '#ffcf78', Declining: '#ff9355', Abandoned: '#9c5145',
};

/** Emblems: the rule is shown with the emblem, so nobody takes it for an audit. */
export const MARKS = {
  first: { name: 'First pick', rule: 'ranked first for a job in one of the guides' },
  gem: { name: 'Hidden gem', rule: 'under 1,000 stars, but very healthy and changed within 30 days' },
  sun: { name: '100k club', rule: '100,000 stars or more' },
  hands: { name: 'Many hands', rule: 'the work rests on four or more people' },
  ever: { name: 'Evergreen', rule: 'eight years or older and still active' },
};
const pushedWithin = (n, days) => n.days_since_push != null && n.days_since_push <= days;
const EARNED = {
  gem: (n) => n.stars >= 100 && n.stars < 1000 && n.health_score >= 75 && pushedWithin(n, 30),
  sun: (n) => n.stars >= 100000,
  hands: (n) => n.bus_factor >= 4 && n.health_score >= 75,
  ever: (n) => n.age_days >= 8 * YEAR && pushedWithin(n, 90) && n.health_score >= 60,
};

const about = (re) => (s) => re.test(`${s.name} ${(s.node.topics ?? []).join(' ')}`.toLowerCase());
const SETS = [
  ['hot', 'Hot now', (s) => s.node.lifecycle_stage === 'Hot' && s.node.commits_90d >= 200],
  ['mcp', 'MCP servers', about(/mcp-server|mcp-servers|\bmcp\b.*server|server.*\bmcp\b/)],
  ['coding', 'Coding agents', about(/coding-agent|claude-code|codex|ai-coding/)],
  ['rag', 'RAG', about(/\brag\b|retrieval/)],
  ['voice', 'Voice', about(/speech|voice|tts|whisper|\basr\b/)],
  ['self-hosted', 'Self-hosted', about(/self-?hosted|homelab/)],
  ['terminal', 'Terminal', about(/terminal|\btui\b|\bshell\b/)],
  ['evergreens', 'Evergreens', (s) => EARNED.ever(s.node)],
  ['gems', 'Hidden gems', (s) => EARNED.gem(s.node)],
];

/** Drawn size of a star; the same formula as in scripts/lib/map-layout.mjs. */
const sizeOf = (val) => 1.6 + Math.max(0, val - 1) ** 1.35 * 0.42;
const endId = (e) => (e && typeof e === 'object' ? e.id : e); // the Topics tab swaps link ends for objects

export function buildModel({ nodes, links, map, computed_at }) {
  const shared = new Map();
  const shortKey = (n) => n.full_name.split('/')[1].toLowerCase();
  for (const n of nodes) shared.set(shortKey(n), (shared.get(shortKey(n)) ?? 0) + 1);

  const stars = nodes.map((node, i) => ({
    i,
    node,
    name: node.full_name,
    short: shared.get(shortKey(node)) > 1 ? node.full_name : node.full_name.split('/')[1],
    at: [node.map[0], node.map[2], node.map[1]], // three.js has y pointing up
    size: sizeOf(node.val),
    near: [],
    marks: [],
  }));
  const at = new Map(nodes.map((n, i) => [n.id, i]));
  for (const l of links) {
    const a = at.get(endId(l.source)), b = at.get(endId(l.target));
    if (a == null || b == null) continue;
    const tie = { weight: l.weight, topics: l.shared_topics ?? [], people: (l.shared_authors ?? []).length };
    stars[a].near.push({ i: b, ...tie });
    stars[b].near.push({ i: a, ...tie });
  }
  const linkCount = stars.map((s) => s.near.length);
  for (const s of stars) s.near = s.near.sort((x, y) => y.weight - x.weight).slice(0, 7);

  const byName = new Map(stars.map((s) => [s.name.toLowerCase(), s.i]));
  const picked = new Map(); // star → [{ job, rank }]
  const setMarks = () => {
    for (const s of stars) {
      const first = (picked.get(s.i) ?? []).some((p) => p.rank === 0);
      s.marks = Object.keys(MARKS).filter((k) => (k === 'first' ? first : EARNED[k](s.node)));
    }
  };
  setMarks();

  const today = starOfDay(nodes.map((n, i) => ({ ...n, links: linkCount[i], i })), new Date().toISOString().slice(0, 10))?.i ?? null;

  return {
    stars,
    byName,
    today,
    fields: map?.fields ?? [],
    date: String(computed_at ?? '').slice(0, 10),
    sets: SETS.map(([id, name, rule]) => ({
      id, name,
      ids: stars.filter((s) => s.node.lifecycle_stage !== 'Abandoned' && rule(s))
        .sort((a, b) => b.node.stars - a.node.stars).map((s) => s.i),
    })),
    jobs: [],
    /** The jobs arrive in their own file, after the map is on screen. */
    addJobs(jobs) {
      this.jobs = jobs;
      picked.clear();
      for (const job of jobs) {
        job.picks.forEach((p, rank) => {
          const i = p.repo && byName.get(p.repo.toLowerCase());
          if (i != null) picked.set(i, [...(picked.get(i) ?? []), { job, rank }]);
        });
      }
      setMarks();
    },
    jobsOf: (i) => [...(picked.get(i) ?? [])].sort((a, b) => a.rank - b.rank),
  };
}

function hash(str) {
  let h = 2166136261;
  for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** One healthy, active, well-connected project per UTC day, the same for every visitor. */
export function starOfDay(repos, day) {
  const pool = repos
    .filter((n) => (n.health_score ?? 0) >= 65 && (n.stars ?? 0) >= 500 && pushedWithin(n, 60)
      && (n.description ?? '').trim().length >= 25 && n.links >= 3)
    .sort((a, b) => a.full_name.toLowerCase().localeCompare(b.full_name.toLowerCase()));
  return pool.length ? pool[hash(`day:${day}`) % pool.length] : null;
}

export const num = (n) => (n >= 1e4 ? `${(n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '')}k` : Number(n ?? 0).toLocaleString('en-US'));
export const ago = (d) => {
  if (d == null) return 'not known';
  if (d === 0) return 'today';
  if (d === 1) return 'yesterday';
  if (d < 60) return `${d} days ago`;
  if (d < 730) return `${Math.round(d / 30.4)} months ago`;
  return `${Math.round(d / 365)} years ago`;
};
export const day = (iso) => (iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : 'an unknown date');
export const mood = (h) => (h >= 75 ? 'Very healthy' : h >= 55 ? 'Healthy' : h >= 35 ? 'Slowing down' : 'Quiet');
