# Token-Savings & Context-Efficiency Tooling

> Derived from **kaiser-data**'s 3,118 starred repos (snapshot `2026-12-14T23:11:43.276Z`), cross-referenced with the repo-similarity graph (3,118 nodes / 10,433 edges, 39 communities).
>
> Generated 2026-12-14 by `scripts/reports/token_savings.py` (regenerate any time — no API cost).

![Top tools by stars](assets/token-savings-top-tools.svg)

![Tools per category](assets/token-savings-categories.svg)


> **Read this first:** the right token-saver depends on **what you're spending tokens on** — reading code, generating structured output, retrieving documents, or carrying long-session memory. So this report is organized **by workload**, not by tool type. Tools at different layers mostly **compose** rather than compete. All **% figures are the projects' own claims** as collected in May 2026 — not independently benchmarked here.

## Executive summary

- **14 token-savings tools** in your stars (**552,464★**), organized by workload:
  - **Coding agents & codebases** (8): `caveman`, `rtk`, `codegraph`, `context-mode`, `codeburn`, `semble`, `lean-ctx`, `TokenWise`
  - **Generation & structured prompting** (1): `toon`
  - **Retrieval, RAG & documents** (2): `DeepSeek-OCR`, `dbhub`
  - **Long-running agents & memory** (1): `claude-mem`
  - **Model & inference level** (1): `llm-compressor`
  - **Methodology / cross-cutting** (1): `Context-Engineering`
- **Your collection skews hard to coding** — 8 of 14 tools. The big coding sink is *reading the codebase*, so the highest-leverage picks index/search code (`semble`, `codegraph`) or tame tool output (`context-mode`).
- **Different workload, different layer:** generation savings live in the *prompt/format* (`toon`); retrieval savings in *what you fetch* (`dbhub`, `blockify`); long agents in *session memory* (`claude-mem`); and model-level compression (`llm-compressor`) is a separate concern entirely (cheaper inference, not fewer prompt tokens).
- **The one integration-free win:** `rtk` (a CLI proxy) claims 60–90% with no per-agent setup, and has 89,887★ (#3 by stars in this report).
- **Measure first:** `codeburn` shows where tokens actually go before you optimize.

## Comparison by workload

### Coding agents & codebases

| Tool | ★ | Health | Activity | Mechanism | Claimed saving |
|---|---|---|---|---|---|
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 126,768 (▲381) | 78 | very active | Prompt-style skill | ~65% |
| [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | 89,887 (▲188) | 81 | very active | Wire-level proxy | 60–90% on dev cmds |
| [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) | 80,202 (▲85) | 78 | very active | Code index/graph | ~70% |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | 40,269 (▲2,399) | 80 | very active | Tool-output sandbox | 98% on tool output |
| [getagentseal/codeburn](https://github.com/getagentseal/codeburn) | 12,110 (▲23) | 79 | very active | Measurement / observability | — (measures) |
| [MinishLab/semble](https://github.com/MinishLab/semble) | 6,564 (▲3) | 72 | very active | Semantic code search | ~98% vs grep+read |
| [yvgude/lean-ctx](https://github.com/yvgude/lean-ctx) | 3,987 (▲2) | 80 | very active | Context layer | qualitative |
| [HKUDS/TokenWise](https://github.com/HKUDS/TokenWise) | 2,299 (▲3) | 54 | active | Self-evolving context | up to ~50% (vendor-reported) |

### Generation & structured prompting

| Tool | ★ | Health | Activity | Mechanism | Claimed saving |
|---|---|---|---|---|---|
| [toon-format/toon](https://github.com/toon-format/toon) | 25,714 (▲5) | 73 | very active | Compact data format | ~30–50% on structured data |

### Retrieval, RAG & documents

| Tool | ★ | Health | Activity | Mechanism | Claimed saving |
|---|---|---|---|---|---|
| [deepseek-ai/DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR) | 24,253 (▲7) | 4 | stale | Optical context compression | research |
| [bytebase/dbhub](https://github.com/bytebase/dbhub) | 4,137 (▲11) | 79 | very active | Token-efficient DB access | qualitative |

### Long-running agents & memory

| Tool | ★ | Health | Activity | Mechanism | Claimed saving |
|---|---|---|---|---|---|
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | 122,921 (▲210) | 85 | very active | Session compression | qualitative |

### Model & inference level

| Tool | ★ | Health | Activity | Mechanism | Claimed saving |
|---|---|---|---|---|---|
| [vllm-project/llm-compressor](https://github.com/vllm-project/llm-compressor) | 4,025 (▲3) | 89 | very active | Model weight compression | n/a (inference, not prompt) |

### Methodology / cross-cutting

| Tool | ★ | Health | Activity | Mechanism | Claimed saving |
|---|---|---|---|---|---|
| [jasontang-ai/Context-Engineering](https://github.com/jasontang-ai/Context-Engineering) | 9,328 (▲3) | 14 | stale | Methodology / guide | — (educational) |

## Details

### Coding agents & codebases

_Claude Code, Codex, Cursor, OpenCode, Hermes — the biggest token sink for most users, dominated by reading/searching source and tool output._

- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 126,768★ · Go · Hot · health 78 · _Prompt-style skill_ · **~65%**  
  Claude Code skill that trims tokens by emitting terse 'caveman' output — cheap to try, trades readability.  
  <sub>topics: ai, anthropic, caveman, claude, claude-code, llm</sub>
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 89,887★ · Rust · Hot · health 81 · _Wire-level proxy_ · **60–90% on dev cmds**  
  CLI proxy that intercepts common dev commands; integration-free 'install once, save everywhere'.  
  <sub>topics: agentic-coding, ai-coding, anthropic, claude-code, cli, command-line-tool</sub>
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 80,202★ · TypeScript · Rising · health 78 · _Code index/graph_ · **~70%**  
  Pre-indexed code knowledge graph for Claude Code/Codex/Cursor/OpenCode/Hermes — query instead of read.  
  <sub>topics: —</sub>
- **[mksglu/context-mode](https://github.com/mksglu/context-mode)** · 40,269★ · JavaScript · Rising · health 80 · _Tool-output sandbox_ · **98% on tool output**  
  Sandboxes/truncates tool output in the context window; 15 platforms.  
  <sub>topics: claude, claude-code, claude-code-plugins, mcp, skills, codex</sub>
- **[getagentseal/codeburn](https://github.com/getagentseal/codeburn)** · 12,110★ · TypeScript · Hot · health 79 · _Measurement / observability_ · **— (measures)**  
  TUI dashboard showing where your Claude Code/Codex/Cursor tokens go. Measure before you optimize.  
  <sub>topics: ai-coding, claude-code, cli, codex, cost-tracking, developer-tools</sub>
- **[MinishLab/semble](https://github.com/MinishLab/semble)** · 6,564★ · Python · Hot · health 72 · _Semantic code search_ · **~98% vs grep+read**  
  Fast, accurate code search for agents — replaces the grep+read pattern that dominates coding context.  
  <sub>topics: agents, code-search, embeddings, mcp, mcp-server, model-context-protocol</sub>
- **[yvgude/lean-ctx](https://github.com/yvgude/lean-ctx)** · 3,987★ · Rust · Rising · health 80 · _Context layer_ · **qualitative**  
  Cognitive context layer: 51+ MCP tools, multiple read modes, surgical reads (also in the MCP report).  
  <sub>topics: ai, cursor, llm, mcp, rust, agentic-coding</sub>
- **[HKUDS/TokenWise](https://github.com/HKUDS/TokenWise)** · 2,299★ · TypeScript · Rising · health 54 · _Self-evolving context_ · **up to ~50% (vendor-reported)**  
  Formerly FastCode. Rebuilt as self-evolving context that prunes what coding agents re-read; savings figure is the project's own claim.  
  <sub>topics: ai-agents, claude-code, codex, context-engineering, llm, token-optimization</sub>

### Generation & structured prompting

_When you feed data into prompts or ask for structured output — savings come from a tighter serialization format._

- **[toon-format/toon](https://github.com/toon-format/toon)** · 25,714★ · TypeScript · Hot · health 73 · _Compact data format_ · **~30–50% on structured data**  
  Token-Oriented Object Notation — schema-aware, human-readable replacement for JSON when you feed data into prompts or ask for structured output. Cross-cutting, but lives at the generation/prompt layer.  
  <sub>topics: data-format, llm, serialization, tokenization</sub>

### Retrieval, RAG & documents

_When tokens go to fetched context — keep what you retrieve small and dense._

- **[deepseek-ai/DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR)** · 24,253★ · Python · Declining · health 4 · _Optical context compression_ · **research**  
  'Contexts Optical Compression' — renders document context to images to fit more in window; low health & stale.  
  <sub>topics: —</sub>
- **[bytebase/dbhub](https://github.com/bytebase/dbhub)** · 4,137★ · TypeScript · Hot · health 79 · _Token-efficient DB access_ · **qualitative**  
  Zero-dependency, token-efficient database MCP server (Postgres/MySQL/SQL Server/…) — keeps query results lean.  
  <sub>topics: ai, claude, database, mcp, mcp-server, claude-ai</sub>

### Long-running agents & memory

_Multi-session work where re-sending history is the cost — compress and persist instead._

- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 122,921★ · TypeScript · Hot · health 85 · _Session compression_ · **qualitative**  
  Compresses & persists session context across runs so long projects don't re-pay for history (also in the Memory report).  
  <sub>topics: ai, ai-agents, ai-memory, anthropic, artificial-intelligence, claude</sub>

### Model & inference level

_A different layer: shrink the *model* for cheaper inference (doesn't reduce your prompt tokens)._

- **[vllm-project/llm-compressor](https://github.com/vllm-project/llm-compressor)** · 4,025★ · Python · Mature · health 89 · _Model weight compression_ · **n/a (inference, not prompt)**  
  Compresses model *weights* for cheaper/faster inference — a different layer than prompt-token savings; included for contrast.  
  <sub>topics: compression, quantization</sub>

### Methodology / cross-cutting

_Principles that apply across every workload above._

- **[jasontang-ai/Context-Engineering](https://github.com/jasontang-ai/Context-Engineering)** · 9,328★ · Python · Declining · health 14 · _Methodology / guide_ · **— (educational)**  
  A guide to filling the context window with just the right info — concepts that apply to every workload above; stale.  
  <sub>topics: —</sub>

## How to stack them

Because they hit different layers, a strong setup combines several:

| Your token sink | Reach for | Layer |
|---|---|---|
| Reading source code | `MinishLab/semble` or `colbymchenry/codegraph` | retrieval |
| Noisy tool / command output | `mksglu/context-mode` | tool output |
| Everything, no integration | `rtk-ai/rtk` | wire (proxy) |
| Structured data in prompts | `toon-format/toon` | format |
| Database queries | `bytebase/dbhub` | data access |
| Long multi-session work | `thedotmack/claude-mem` | session memory |
| Don't know yet | `getagentseal/codeburn` | measurement |

## Recommendations

**For coding agents (most people):**
1. `rtk-ai/rtk` — best general, integration-free reduction (60–90%, 89,887★, health 81).
2. `MinishLab/semble` (sharpest claim) or `colbymchenry/codegraph` (most adopted) — kill the read-the-codebase cost.
3. `mksglu/context-mode` — pair on top to tame tool output.

**General add-ons:**
- `toon-format/toon` if you feed structured data into prompts (format-level, composes with everything).
- `getagentseal/codeburn` first if you want evidence on where to focus.

## ⚠️ Adopt with caution

Low health and/or stale — verify before relying on:

| Tool | Workload | Health | Lifecycle | Last push |
|---|---|---|---|---|
| [deepseek-ai/DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR) | Retrieval, RAG & documents | 4 | Declining | 10mo ago |
| [jasontang-ai/Context-Engineering](https://github.com/jasontang-ai/Context-Engineering) | Methodology / cross-cutting | 14 | Declining | 9mo ago |

## Graph analysis — how they relate

**Community clustering.** These 14 tools span **10 of the graph's 39 communities** — token-savings is a cross-cutting concern, not a single cluster.

- **Community 10** (3): `getagentseal/codeburn`, `yvgude/lean-ctx`, `JuliusBrussee/caveman`
- **Community 2** (2): `colbymchenry/codegraph`, `thedotmack/claude-mem`
- **Community 6** (2): `MinishLab/semble`, `bytebase/dbhub`

**Centrality (PageRank in the full 1,071-repo graph):**

- `HKUDS/TokenWise` — PageRank 0.0008
- `mksglu/context-mode` — PageRank 0.0007
- `rtk-ai/rtk` — PageRank 0.0003
- `vllm-project/llm-compressor` — PageRank 0.0003
- `bytebase/dbhub` — PageRank 0.0003
- `JuliusBrussee/caveman` — PageRank 0.0003
- `deepseek-ai/DeepSeek-OCR` — PageRank 0.0003
- `MinishLab/semble` — PageRank 0.0002

**Direct links between these tools** (similarity edges where both endpoints are in this report):

- _None._ These tools connect out to the agents/data they optimize rather than to each other — consistent with them being complementary layers.

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: scan for token / context-window / compression signals (and explicit `NN% fewer/less` claims) across name/description/topics/README, then manual curation into Coding vs General and by mechanism.
- **% savings are vendor-claimed**, measured on the projects' own workloads — not verified here. Real savings depend heavily on *your* usage pattern.
- **Metrics** (health, lifecycle, days_since_push) are precomputed at snapshot time and may lag GitHub. Re-run after a fresh `classified.json` to refresh.

<sub>Tools covered: 14 across 6 workloads · Snapshot: 2026-12-14T23:11:43.276Z</sub>
