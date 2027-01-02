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

/** sky.json (scripts/lib/sky.mjs) in the shape buildModel takes: the stars without their details. */
export const skyNodes = (sky) => ({
  nodes: sky.name.map((full_name, i) => ({
    full_name, val: sky.val[i], map: [sky.x[i], sky.y[i], sky.z[i]], lifecycle_stage: sky.stages[sky.stage[i]], stars: sky.stars[i],
  })),
  links: null,
  map: sky.map,
  computed_at: sky.computed_at,
});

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
  const byName = new Map(stars.map((s) => [s.name.toLowerCase(), s.i]));
  const picked = new Map(); // star → [{ job, rank }]
  const setMarks = () => {
    for (const s of stars) {
      const first = (picked.get(s.i) ?? []).some((p) => p.rank === 0);
      s.marks = Object.keys(MARKS).filter((k) => (k === 'first' ? first : EARNED[k](s.node)));
    }
  };

  const model = {
    stars,
    byName,
    detailed: false,
    today: null,
    fields: map?.fields ?? [],
    date: String(computed_at ?? '').slice(0, 10),
    sets: SETS.map(([id, name]) => ({ id, name, ids: [] })),
    jobs: [],
    /**
     * Everything beyond the plain sky: descriptions, topics, links and what follows from them.
     * @returns false if the two files don't belong together, for example right after a refresh
     */
    addDetails(graph) {
      if (graph.computed_at !== computed_at || graph.nodes.length !== stars.length || graph.nodes.some((n, i) => n.full_name !== stars[i].name)) return false;
      const at = new Map(graph.nodes.map((n, i) => [n.id, i]));
      for (const s of stars) { s.node = graph.nodes[s.i]; s.near = []; delete s.hay; }
      for (const l of graph.links) {
        const a = at.get(endId(l.source)), b = at.get(endId(l.target));
        if (a == null || b == null) continue;
        const tie = { weight: l.weight, topics: l.shared_topics ?? [], people: (l.shared_authors ?? []).length };
        stars[a].near.push({ i: b, ...tie });
        stars[b].near.push({ i: a, ...tie });
      }
      this.today = starOfDay(stars.map((s) => ({ ...s.node, links: s.near.length, i: s.i })), new Date().toISOString().slice(0, 10))?.i ?? null;
      for (const s of stars) s.near = s.near.sort((x, y) => y.weight - x.weight).slice(0, 7);
      SETS.forEach(([, , rule], k) => {
        this.sets[k].ids = stars.filter((s) => s.node.lifecycle_stage !== 'Abandoned' && rule(s))
          .sort((a, b) => b.node.stars - a.node.stars).map((s) => s.i);
      });
      setMarks();
      this.detailed = true;
      return true;
    },
    /** The jobs arrive in their own file, after the map is on screen. */
    addJobs(jobs) {
      // The two files can come from different refreshes: a job nobody here can do is left out.
      this.jobs = jobs.filter((job) => job.picks.some((p) => p.repo && byName.has(p.repo.toLowerCase())));
      picked.clear();
      for (const job of this.jobs) {
        job.picks.forEach((p, rank) => {
          const i = p.repo && byName.get(p.repo.toLowerCase());
          if (i != null) picked.set(i, [...(picked.get(i) ?? []), { job, rank }]);
        });
      }
      if (this.detailed) setMarks();
    },
    jobsOf: (i) => [...(picked.get(i) ?? [])].sort((a, b) => a.rank - b.rank),
  };
  if (links) model.addDetails({ nodes, links, computed_at });
  return model;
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
