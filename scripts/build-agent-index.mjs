// Build the compact index the agent connector (MCP) serves from, and regenerate
// public/llms.txt so its numbers match the data.
//
// Inputs:  public/data/graph.json, public/reports/index.json, public/reports/*.md,
//          data/classified.json (optional: adds license, archived, top_author_share)
// Outputs: public/data/agent-index.json, public/data/jobs.json (the map's jobs), public/llms.txt
//
// Runs in `prebuild` after the reports are built. Usage: node scripts/build-agent-index.mjs

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseTaskRankings } from './lib/agent-tools.mjs';
import { buildJobs } from './lib/jobs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (process.env.SITE_URL || 'https://star-astrolab.vercel.app').replace(/\/+$/, '');
const NEIGHBORS = 6;

const graph = JSON.parse(readFileSync(join(root, 'public/data/graph.json'), 'utf8'));
const guideIndex = JSON.parse(readFileSync(join(root, 'public/reports/index.json'), 'utf8'));

// Fields the graph drops but an agent checking a dependency needs.
const extra = new Map();
const classifiedPath = join(root, 'data/classified.json');
if (existsSync(classifiedPath)) {
  for (const r of JSON.parse(readFileSync(classifiedPath, 'utf8')).repos) {
    extra.set(r.full_name, {
      license: r.license || null,
      archived: Boolean(r.archived),
      top_author_share: r.top_author_share ?? null,
      pushed_at: r.pushed_at || null,
    });
  }
}

const idToName = new Map(graph.nodes.map((n) => [n.id, n.full_name]));

// Top-weighted neighbours per repo = "alternatives / related".
const adj = new Map();
for (const l of graph.links) {
  const s = typeof l.source === 'object' ? l.source.id : l.source;
  const t = typeof l.target === 'object' ? l.target.id : l.target;
  for (const [a, b] of [[s, t], [t, s]]) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a).push([idToName.get(b), Math.round(l.weight * 1000) / 1000]);
  }
}

// Which guides mention which repo, and every task-ranking row.
const guides = [];
const mentions = new Map();
const tasks = [];
const names = new Set(graph.nodes.map((n) => n.full_name));
for (const g of guideIndex.reports) {
  const mdPath = join(root, 'public/reports', g.file || `${g.slug}.md`);
  if (!existsSync(mdPath)) continue;
  const md = readFileSync(mdPath, 'utf8');
  guides.push({
    slug: g.slug,
    title: g.title,
    category: g.category || null,
    summary: g.summary || '',
    tool_count: g.tool_count ?? null,
    top_tools: (g.top_tools || []).slice(0, 5).map((t) => t.name),
    url: `${SITE}/reports/${g.slug}.md`,
    // Set by learning guides: which repos are teaching material, and whether it dates.
    ...(g.learning ? { learning: g.learning } : {}),
  });
  for (const m of md.matchAll(/\b([A-Za-z0-9][\w.-]*\/[\w.-]*[A-Za-z0-9_])\b/g)) {
    const name = m[1];
    if (!names.has(name)) continue;
    if (!mentions.has(name)) mentions.set(name, new Set());
    mentions.get(name).add(g.slug);
  }
  for (const row of parseTaskRankings(md)) tasks.push({ guide: g.slug, ...row });
}

const short = (s, n) => (s && s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s || '');

const repos = graph.nodes.map((n) => {
  const x = extra.get(n.full_name) || {};
  return {
    full_name: n.full_name,
    description: short(n.description, 220),
    stars: n.stars,
    language: n.primary_language || null,
    topics: (n.topics || []).slice(0, 8),
    lifecycle: n.lifecycle_stage,
    health: n.health_score,
    bus_factor: n.bus_factor,
    commits_90d: n.commits_90d,
    authors_90d: n.unique_authors_90d,
    days_since_push: n.days_since_push,
    stars_30d_est: n.momentum?.estimated_stars_30d ?? null,
    license: x.license ?? null,
    archived: x.archived ?? false,
    top_author_share: x.top_author_share ?? null,
    community: n.community,
    related: (adj.get(n.id) || []).sort((a, b) => b[1] - a[1]).slice(0, NEIGHBORS),
    guides: [...(mentions.get(n.full_name) || [])],
  };
});

const communities = Object.entries(graph.communities).map(([id, c]) => ({
  id: Number(id),
  size: c.size,
  top_topics: (c.top_topics || []).slice(0, 6),
  top_repos: (c.top_repos || []).slice(0, 5),
}));

const index = {
  version: 1,
  site: SITE,
  computed_at: graph.computed_at,
  counts: { repos: repos.length, links: graph.links.length, communities: communities.length, guides: guides.length, tasks: tasks.length },
  repos,
  communities,
  guides,
  tasks,
};
const out = JSON.stringify(index);
writeFileSync(join(root, 'public/data/agent-index.json'), out);
console.log(`   ✓ wrote public/data/agent-index.json (${(out.length / 1e6).toFixed(2)} MB): ${repos.length} repos, ${guides.length} guides, ${tasks.length} task rows`);

const jobs = JSON.stringify(buildJobs(index));
writeFileSync(join(root, 'public/data/jobs.json'), jobs);
console.log(`   ✓ wrote public/data/jobs.json (${(jobs.length / 1e3).toFixed(0)} KB)`);

// ---- llms.txt --------------------------------------------------------------
const approx = (n) => (n >= 1000 ? `~${(Math.floor(n / 100) * 100).toLocaleString('en-US')}` : String(n));
const exampleGuides = ['agent-skills', 'rag-tooling'].map((s) => guides.find((g) => g.slug === s)).filter(Boolean);
const llms = `# GitHub Astrolab

> A map of ${approx(repos.length)} open-source GitHub projects one developer starred, each scored for health and
> lifecycle (Hot, Rising, Classic, Mature, Declining, Abandoned), linked by similarity,
> and summarised in ${guides.length} hand-curated field guides that rank the best project for each job.
> Everything below is free to use, needs no key, and is refreshed weekly.

Use it when you need to pick a library or tool, check whether a dependency is still
maintained, or ground a recommendation in real projects with current health data
instead of guessing repo names.

## Connector (MCP), the easiest way in

- Endpoint: \`${SITE}/api/mcp\` (MCP Streamable HTTP, stateless, no auth)
- Claude Code: \`claude mcp add --transport http astrolab ${SITE}/api/mcp\`
- Local stdio server: \`npx -y github:kaiser-data/astrolab-mcp\` (https://github.com/kaiser-data/astrolab-mcp)
- Claude.ai / Claude Desktop: Settings → Connectors → Add custom connector → paste the endpoint
- Tools: \`find_tool\` (best pick per task), \`check_dependencies\` (maintenance risk for a package.json, requirements.txt, pyproject.toml or list of packages),
  \`get_repo\` (metrics, risk, alternatives, guides), \`search_repos\`, \`list_guides\`, \`get_guide\` (by section)

## Field guides (Markdown)

- [Guide index](${SITE}/reports/index.json): every guide with slug, title, category, summary, tool count and top tools. Fetch this first.
- Each guide: \`${SITE}/reports/<slug>.md\` (plain Markdown). Most have a "Task rankings" table (first, second, third pick per task, with evidence) and a "Maintenance & risk" section.
${exampleGuides.map((g) => `- Example: [${g.title}](${g.url})`).join('\n')}

## Project data (JSON)

- [Agent index](${SITE}/data/agent-index.json): one compact file (${(out.length / 1e6).toFixed(1)} MB) with every repo's metrics, license, most similar repos and the guides that mention it, plus all ${tasks.length} task-ranking rows. Prefer this over graph.json.
- [Graph](${SITE}/data/graph.json): \`nodes[]\` with \`full_name\`, \`description\`, \`stars\`, \`topics\`, \`lifecycle_stage\`, \`health_score\` (0–100), \`bus_factor\`, \`commits_90d\`, \`unique_authors_90d\`, \`days_since_push\`, \`community\`, \`pagerank\`, \`url\`; \`links[]\` with \`source\`, \`target\`, \`weight\`, \`shared_topics\`, \`shared_authors\`; \`communities[]\`.
- [Community summary](${SITE}/data/graph-context.json): a compact overview of the ${communities.length} clusters, sized for a prompt.

## Build recipes (Markdown)

- [Recipe index](${SITE}/prompts/index.json): step-by-step prompts you can follow to build a new project from repos in the guides.
- Each recipe: \`${SITE}/prompts/<slug>.md\`

## How to use it

1. To pick a tool for a task: call \`find_tool\`, or read \`reports/index.json\`, open the guide whose title matches the field and read its "Task rankings" table.
2. Before adding a dependency: call \`check_dependencies\` with the project's manifest, or look up its \`full_name\` in the agent index. Treat \`Declining\` / \`Abandoned\`, \`archived\`, or a low health score as a warning to report to the user. Mention \`bus_factor\` 1, but it is common and not a warning by itself.
3. To find alternatives: use \`related\` in the agent index (or \`links[]\` in graph.json); a higher weight means more similar.
4. Cite the guide or repo URL you used. Numbers inside guides are point-in-time and partly quoted from each project's own README. A repo missing from Astrolab was not looked at, which says nothing about its quality.

## Source

- Code and data: https://github.com/kaiser-data/star-astrolab (MIT)
- App: ${SITE}
`;
writeFileSync(join(root, 'public/llms.txt'), llms);
console.log('   ✓ wrote public/llms.txt');
