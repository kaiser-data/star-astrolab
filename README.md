# GitHub Astrolab

**Your GitHub stars, turned into a decision tool.** Astrolab maps every repo you
have starred onto a star map and scores each one's health and life stage,
so you see which projects belong together, which are thriving and which are fading.

**[→ Open the live app](https://star-astrolab.vercel.app)** · no sign-up, no install ·
**[→ Map your own stars](#map-your-own-stars)**

The live app shows one developer's collection: over 3,400 starred repos, refreshed
weekly, plus hand-curated field guides that answer *"which tool should I use for X?"*.
A star is not a seal of approval, so abandoned projects stay on the map and are marked as such.

![The map: every star is a project. Related projects sit close together in named fields; colour shows a project's life stage.](docs/screenshots/01-map.jpg)

| Tap a star: what it is, how alive it is, what sits next to it | Tap a collection: its projects light up |
|---|---|
| ![A project card next to its star and its closest relatives](docs/screenshots/01b-card.jpg) | ![The Voice collection lit up on the map, with its list](docs/screenshots/01c-collection.jpg) |

<img src="docs/screenshots/01d-phone.jpg" width="560" alt="The map and a project card on a phone">

---

## Why

Stars are write-only memory. After a thousand of them you can't answer basic
questions: *what did I actually save about RAG? which of these is dead? if I need a
chart library today, which one do I already know about?*

Astrolab answers them. It does all the work offline at build time, with no LLM in
the hot path. You get a graph you can fly through, reports you can read, and a
search box you can ask.

| You want to… | Astrolab gives you |
|---|---|
| Pick a library for a new project | A field guide ranking the candidates per task, with advantages, drawbacks and "best for" |
| Avoid adopting a dying dependency | Life stage, health score and bus factor side by side in **Health** |
| See what's gaining momentum | Week-over-week star deltas and the *Trending Now* report |
| Find what you're missing | A discovery pass that searches GitHub for repos that belong in a report but aren't in your stars |
| Feed your tools and agents | Plain JSON and Markdown outputs that other projects and skills build on (see below) |

---

## Features

### Map — every star in its place

The map fills the screen and works like a road map: drag to move, pinch or scroll to
zoom, tap a star for its card. Search finds a project by name or by the job you need
done. Every place is worked out at build time and kept, so a project stays where you
found it after a weekly refresh.

Colour is life stage (blue for hot projects, dark red for abandoned ones), size is stars
on GitHub and links to other projects. What is open is part of the address, so every card
can be shared as a link.

It opens from a small file (about 80 KB) and loads the details once the map is on screen.
Phones start with a light picture; **Layers** has full quality, all links, abandoned
projects and today's star.

### Topics — what your stars are *about*

A co-occurrence graph of tags across the corpus. Shows the shape of your interests
rather than the individual repos.

![Topics](docs/screenshots/02-topics.jpg)

### Quick answers — named questions, answered

Prewritten analytical queries over the dataset: where developers actually work
(by 90-day author counts), the classic core of your stars, hot repos, bus-factor
risks, declining projects worth replacing, and PageRank-central cluster leaders.
Every view exports to JSON or CSV.

![Quick answers](docs/screenshots/03-insights.jpg)

### Health — what's quietly dying

Lifecycle stage, health score, bus factor, and top-author concentration surfaced
together, so single-maintainer and abandoned dependencies stand out before you
adopt them.

![Health](docs/screenshots/04-risk.jpg)

### Browse — the whole corpus, filtered

Searchable and sortable across every metric in the dataset: stars, forks, language,
lifecycle, health, activity.

![Browse](docs/screenshots/05-browse.jpg)

### Compare — two repos, side by side

Full metric comparison plus the **shortest path between them through the graph** —
which shared topics, authors, or intermediaries connect two projects.

![Compare](docs/screenshots/06-compare.jpg)

### Guides — curated landscape reports

The largest feature. Each guide is a **deterministic Python generator** over the
local dataset — hand-curated taxonomies, master comparison tables, per-task
rankings, graph analysis, and maintenance risk. No API calls at generation time,
so they're fully reproducible and cost nothing to rebuild.

Covering RAG tooling, agent harnesses, MCP servers, document extraction, LLM
evaluation, voice agents, fine-tuning stacks, charting libraries, trending
momentum, and more.

![Guides](docs/screenshots/07-reports.jpg)

### Recipes — build prompts from the guides

Step-by-step prompts you can hand to a coding agent to build something from the
tools a guide selected, with their current stars, health and life stage.

![Recipes](docs/screenshots/09-recipes.jpg)

### Ask AI — natural language over the graph

Questions answered with the graph's community summary as grounding context, via
any OpenAI-compatible endpoint. Optional — every other tab works without a key.

![Ask AI](docs/screenshots/08-ask-ai.jpg)

### Agent connector (MCP): Astrolab as a tool for any agent

The same data, served to agents over MCP at `/api/mcp`. It needs no key, makes no
LLM calls (so it costs nothing per call) and is read-only.

```bash
# Claude Code: hosted
claude mcp add --transport http astrolab https://star-astrolab.vercel.app/api/mcp
# Claude Code: local stdio server (npx package from kaiser-data/astrolab-mcp)
claude mcp add astrolab -- npx -y github:kaiser-data/astrolab-mcp
# …reading this checkout instead of the site (offline, sees unpublished changes)
claude mcp add astrolab-local -e ASTROLAB_DIR="$PWD" -- npx -y github:kaiser-data/astrolab-mcp
```

The stdio server and the tool logic live in
[astrolab-mcp](https://github.com/kaiser-data/astrolab-mcp).
`scripts/lib/agent-tools.mjs` and `mcp-server.mjs` here are vendored copies for
the hosted endpoint: change them there and copy them over.

In Claude.ai or Claude Desktop, add the URL as a custom connector.

| Tool | What an agent gets |
|---|---|
| `find_tool` | Ranked first, second and third picks for a job, from the guides' ranking tables, with live health and risk per pick |
| `check_dependencies` | `ok` / `caution` / `avoid` for up to 100 dependencies: pass a `package.json` / `requirements.txt` / `pyproject.toml`, package names or repos. Names are resolved via npm or PyPI (only the names are sent there); curated repos get full metrics and alternatives, others registry checks |
| `get_repo` | One repo's metrics, risk verdict, most similar repos and the guides that cover it |
| `search_repos` | Keyword search with lifecycle, language and min-health filters |
| `list_guides` / `get_guide` | Guides by category; a guide's outline first, then single sections, so agents don't load 40 KB at once |

Everything is served from `public/data/agent-index.json` (about 2 MB, built by
`npm run agent-index` in `prebuild` and the weekly refresh), which also regenerates
`public/llms.txt`. Tests: `npm run test:mcp`.

---

## Built with Astrolab

The dataset and reports are plain files (`data/classified.json`,
`public/data/graph.json`, `reports/*.md`), so other projects can build on them.
These are the ones that did.

### New projects built on its data or engine

- **hoshi** *(private)*: a self-hosted graph-vector index answering *"what existing
  repos solve this problem?"*, with the license on every hit. It was seeded from
  Astrolab's `classified.json` and similarity graph and now indexes 1,873 repos.
- **hf-models-analyzer** *(in progress)*: the same engine pointed at Hugging Face.
  It answers *"given this task, this VRAM budget and this license, what should I
  run?"* across 1,131 models and 1,198 datasets. It reuses the build-time
  precompute, the Python report orchestrator and the hard-won GitHub-client
  lessons.
- **Repo-picker skills** *(private)*: Claude Code skills that turn a landscape
  report into a reusable "which tool for X" advisor. Each one routes a use case
  into the report's curated prose, then adds live health data (Active / Stable /
  Slowing / Stalled). `scripts/build_viz_skill.py` in this repo generates the
  chart-library picker and re-generates it after every data refresh.

### Other repos and workflows it improved

- **[kogitsune](https://github.com/kaiser-data/kogitsune)**: a launcher for lean
  Claude Code sessions. It came out of reading the *Claude Code setups* report,
  which showed that per-session skill selection was the gap no starred tool
  filled. The repo was started the same day (2026-06-15).
- **Stack decisions in new projects**: reports get copied into other projects
  as their tool-choice reference. For example, the *NotebookLM stack* report
  (33 tools in 8 categories) became the design doc for one project's ingestion,
  retrieval and TTS picks.
- **Chart-library choice everywhere**: the picker skill answers "what should I
  chart this with?" from the *Charting stack* report while working in any other
  repo.
- **Keeping the stars themselves useful**: `scripts/discover.mjs` searches
  GitHub for repos that belong in a report but are missing from the stars, and
  approved ones get starred. One pass added 14. The weekly refresh warns about
  any curated repo that was renamed or deleted upstream.

---

## Architecture

The whole design principle: **do the expensive work at build time, ship a static file.**

```
GitHub API
    ↓
scripts/sample.mjs       # list the stars
scripts/ingest.mjs       # fetch full repo + author data
scripts/classify.mjs     # lifecycle stage + health score (no LLM)
scripts/precompute.mjs   # kNN graph + Louvain communities + PageRank
                         # + 300-tick force simulation → frozen positions
                         # + a fixed place on the flat map for every project
    ↓
public/data/
  sky.json               # ~80 KB zipped — names and places, opens the map
  graph.json             # ~4 MB — nodes/links ready for the browser
  graph-context.json     # compact community summary for LLM grounding
    ↓
scripts/reports/*.py     # one generator per guide → reports/*.md + meta sidecars
scripts/reports/build_index.py
                         # snapshots the vintage, regenerates every report,
                         # injects chart SVGs, writes public/reports/index.json

Browser (React + Three.js)
  → the map loads sky.json first, then graph.json (zero graph math in the browser)

Vercel Function /api/ask
  → loads graph-context.json, asks free models first and one paid model last,
    that one behind a daily/weekly spend cap kept in Upstash Redis
```

Snapshots in `data/snapshots/` (one per vintage) power the ▲/▼ star-trend deltas
and the momentum-based *Trending Now* report.

---

## Quick start

Needs Node 20.19 or newer.

```bash
git clone https://github.com/kaiser-data/star-astrolab && cd star-astrolab
npm install
npm run dev                   # → http://localhost:5173/lab
```

The repo ships with committed data, so this shows the same collection as the live app.

### Map your own stars

```bash
cp .env.example .env          # set GITHUB_TOKEN and STARS_USER=<any GitHub username>
npm run refresh               # fetch → classify → build the map
npm run dev
```

The token needs no scopes, because only public data is read. Plan about 20 minutes per
1,000 stars; if GitHub throttles the run, start it again and it resumes from its cache.

Map, Topics, Quick answers, Health, Browse and Compare then show your stars. The guides
and recipes stay the ones from this collection: they are curated by hand
([how to write one](#writing-a-report)).

---

## Data pipeline

```bash
npm run refresh               # full chain: sample → ingest → classify → precompute
npm run precompute            # rebuild graph.json from existing classified.json
npm run reports               # regenerate all guides + index
```

`refresh` needs `GITHUB_TOKEN` in `.env` (a classic PAT with no scopes is enough —
it reads public data; the token exists for the 5,000/hr rate limit). `STARS_USER`
picks the account; empty means the collection this repo ships with. Everything
downstream of `ingest` runs entirely offline.

| Script | Input | Output |
|--------|-------|--------|
| `scripts/sample.mjs` | GitHub username (`STARS_USER`) | `src/data/sample-all.json` (star list) |
| `scripts/ingest.mjs` | sample + `--max-age` | `src/data/raw-all.json` (full repo data) |
| `scripts/classify.mjs` | raw JSON | `classified-all.json` (lifecycle + health) |
| `scripts/precompute.mjs` | classified JSON | `sky.json` + `graph.json` + `graph-context.json` |
| `scripts/reports/build_index.py` | classified + graph | `reports/*.md` + `public/reports/index.json` |

A GitHub Action (`.github/workflows/refresh-data.yml`) runs the whole chain weekly
and pushes the result; `.github/workflows/deploy.yml` then ships it to Vercel. The
refresh needs one repo secret, `GH_STARS_TOKEN` (deploy secrets: see [Deploy](#deploy)).

---

## Writing a report

Reports are curated by hand, not generated by an LLM. `scripts/reports/rag_tooling.py`
is the canonical template:

```python
TAXONOMY = {"owner/repo": ("Category", "one-line blurb"), …}
ADJACENT = [(name, "why it's excluded"), …]
```

Then register the file in `GENERATORS` in `build_index.py` and run it. The generator
prints `tools: N / N curated` and warns on any curated name missing from the dataset —
that warning is how you catch upstream repo renames.

`scripts/reports/render_html.py` renders any report as a standalone, fully inlined
HTML page (CSS and chart SVGs embedded, works offline).

---

## Ask AI setup

Free models answer first. If one is rate limited, gone, silent or has nothing to
say, the next one takes over; the paid model is the last resort. The list lives in
`scripts/lib/llm-providers.mjs`. Test with `npm run test:ask` (no keys, no network).

Before a model is called, `scripts/lib/ask-facts.mjs` looks up matching guide rankings,
projects and lists in Astrolab's own data. The model is told to answer from those
facts only. The example questions marked ✦ are stored in `public/data/questions.json`;
refresh them with `node scripts/precompute-questions.mjs`.

| Var                  | Default                                                              | Notes |
|----------------------|----------------------------------------------------------------------|-------|
| `GROQ_API_KEY`       | —                                                                    | free tier; use an organisation without a payment method, because these calls bypass the spend cap |
| `GROQ_MODELS`        | `openai/gpt-oss-120b,qwen/qwen3.8-27b,openai/gpt-oss-20b`            | best first |
| `OPENROUTER_API_KEY` | —                                                                    | free models; sent with `data_collection: "deny"` |
| `OPENROUTER_MODELS`  | `nvidia/nemotron-3-ultra-550b-a55b:free,z-ai/glm-5.3:free`           | ids without `:free` are ignored |
| `LLM_API_KEY`        | —                                                                    | the paid model, any **OpenAI-compatible** endpoint |
| `LLM_BASE_URL`       | `https://api.z.ai/api/coding/paas/v4`                                | |
| `LLM_MODEL`          | `glm-4.6`                                                            | |

One key is enough. Free tiers change often: check the provider's current limits and
terms before relying on one.

**Spend cap** (paid model only). Every request reserves its estimated cost against a daily and a
weekly budget held in Redis, so the cap holds across serverless instances. With a
cap set but no reachable store, requests are refused (fails closed).

| Var                                  | Default | Purpose                                   |
|--------------------------------------|---------|-------------------------------------------|
| `BUDGET_DAILY_USD`                   | `1`     | daily cap (`0` disables)                  |
| `BUDGET_WEEKLY_USD`                  | `5`     | weekly cap (`0` disables)                 |
| `LLM_PRICE_IN_PER_M` / `_OUT_PER_M`  | `1` / `3` | USD per million tokens — keep in step with the model |
| `KV_REST_API_URL` + `KV_REST_API_TOKEN` | —    | Upstash Redis (or the `UPSTASH_REDIS_REST_*` names) |

On Vercel: `vercel env add <NAME> production`, then redeploy — env changes only
take effect on the next deploy. Locally, drop them into `.env`. Legacy `ZAI_*`
names still work as fallbacks.

<details>
<summary>Provider recipes</summary>

| Provider                | `LLM_BASE_URL`                                | Example `LLM_MODEL`                                  |
|-------------------------|-----------------------------------------------|------------------------------------------------------|
| **Z.AI Coding Plan**    | `https://api.z.ai/api/coding/paas/v4`         | `glm-4.6`                                            |
| Z.AI pay-as-you-go      | `https://api.z.ai/api/paas/v4`                | `glm-4.6`                                            |
| OpenAI                  | `https://api.openai.com/v1`                   | `gpt-4o-mini`                                        |
| Groq                    | `https://api.groq.com/openai/v1`              | `llama-3.3-70b-versatile`                            |
| Together                | `https://api.together.xyz/v1`                 | `meta-llama/Llama-3.3-70B-Instruct-Turbo`            |
| DeepSeek                | `https://api.deepseek.com/v1`                 | `deepseek-chat`                                      |
| Mistral                 | `https://api.mistral.ai/v1`                   | `mistral-small-latest`                               |
| OpenRouter (→ anything) | `https://openrouter.ai/api/v1`                | `anthropic/claude-sonnet-4-5`                        |
| Fireworks               | `https://api.fireworks.ai/inference/v1`       | `accounts/fireworks/models/llama-v3p3-70b-instruct`  |
| Local Ollama            | `http://localhost:11434/v1`                   | `llama3.2`                                           |

</details>

Without any of the three keys the tab shows a configuration notice; everything else
works normally. Quota and billing errors are surfaced as a friendly notice, not a stack trace.

---

## Deploy

Hosted on Vercel; `vercel.json` holds the build command, rewrites, cache headers
and function config.

```bash
vercel link                   # once
vercel deploy --prod --yes    # manual production deploy
```

`.github/workflows/deploy.yml` deploys on every push to `main` and after each
weekly refresh. It needs three repo secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID` and
`VERCEL_PROJECT_ID` (the last two from `.vercel/project.json`).

`graph.json` and the reports are committed, so the build serves them without
running the pipeline.

---

## Tech stack

| Layer | Libraries |
|-------|-----------|
| UI | React 18, Tailwind CSS, Lucide |
| Map and topic graph | Three.js, react-force-graph-3d, d3-force-3d |
| Graph algorithms | graphology, graphology-communities-louvain, graphology-metrics |
| Data pipeline | Node.js ESM scripts, GitHub REST API |
| Reports | Python 3.12 (stdlib only — no dependencies) |
| LLM | Any OpenAI-compatible API |
| Hosting | Vercel (static + Functions), Upstash Redis for the spend cap |

---

## Project structure

```
scripts/
  sample.mjs          list stars for a user
  ingest.mjs          fetch full repo data from GitHub
  classify.mjs        lifecycle + health scoring
  precompute.mjs      graph build, simulation, LLM context
  reports/
    lib.py            shared formatting + snapshot/trend helpers
    build_index.py    orchestrator: snapshot → generate → charts → index
    render_html.py    markdown report → standalone HTML page
    *.py              report generators (one per landscape)

data/
  classified.json     classified dataset (committed)
  snapshots/          one per vintage — powers trend deltas

public/data/
  sky.json            names and places, the map's fast start (committed)
  graph.json          pre-computed graph (committed)
  graph-context.json  LLM grounding context (committed)

src/lab/
  GraphProvider.jsx   loads graph.json, provides nodes/links via context
  map/                the full-screen map: page, scene, search, card
  TopicMap.jsx        topic co-occurrence graph
  InsightFeed.jsx     named analytical queries
  AllRepos.jsx        searchable repo list
  Comparator.jsx      side-by-side comparison + path finding
  ReportsView.jsx     landscape report reader
  LabApp.jsx          tab routing + Ask AI UI

api/
  ask.mjs             POST /api/ask → any OpenAI-compatible endpoint

scripts/lib/
  spend-budget.mjs    daily/weekly spend cap backed by Upstash Redis
```

---

## License

MIT © Martin Kaiser
