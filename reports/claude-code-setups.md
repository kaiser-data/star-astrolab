# Claude Code Superpowers — Setup Strategies from Your Stars

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/claude_code_setups.py` (regenerate any time — no API cost).

![Top tools by stars](assets/claude-code-setups-top-tools.svg)

![Tools per category](assets/claude-code-setups-categories.svg)


## The big idea

A modern Claude Code setup is **layered**, and the 2026 superpower is *on-demand context*, not a big always-loaded instruction blob. A harness runs the loop; **skills** and config shape behavior only when triggered; **memory** persists context across sessions; **token-savers** compress what the model sees; **code-graph/retrieval** feeds it the right code; **MCP** adds reach; **observability** measures it; **local runtimes** cut cost. Your stars already contain a best-in-class tool for every one of those layers — this report assembles them into three ready-to-run strategies.

## Three setup strategies (built from your stars)

| Layer | 🟢 Token-saver | 🟡 Balanced (recommended) | 🔴 Max-performance |
|---|---|---|---|
| **Harness** | `claude-code` (Sonnet) | `claude-code` (Sonnet→Opus on hard tasks) | `claude-code` (Opus) + `cc-switch` to model-shop |
| **Skills** | `caveman` (trim) + 1–2 essentials | `obra/superpowers` + `anthropics/skills` | `superpowers` + `wshobson/agents` + vertical packs |
| **Config** | one lean `CLAUDE.md` (karpathy-skills) | `claude-code-templates` (configure+monitor) | `gstack` / `centminmod` full kit |
| **Memory** | off / minimal | `claude-mem` (you run this) | `claude-mem` + `mem0` backend |
| **Token-saver** | `rtk` proxy + `semble` search + `headroom` | `semble` for code search; `codeburn` to watch spend | `codeburn` dashboard; spend where it pays |
| **Code-graph** | `graphify` (AST, no API) | `graphify` / `codegraph` | `codegraph` + `codebase-memory-mcp` |
| **MCP** | none global | `context7` (live docs) | `context7` + curated from `awesome-mcp-servers` |
| **Observability** | skip | `langfuse` (you wire this) | `langfuse` + `opik`/`phoenix` evals |
| **Local runtime** | `ollama` for grunt work | `litellm` gateway, escalate to cloud | cloud frontier; `litellm` for fallback |

**One-line verdict:** the *token-saver* and *max-performance* columns share the same backbone — a lean harness, on-demand skills, and a clean context. They differ mainly in *model tier* and *how many measurement/eval layers* you bolt on. The expensive mistake is the same in both: front-loading instructions the model only half-reads.

## Executive summary

- **60 Claude-Code 'superpower' projects** in your stars (**5,738,201★** combined), spanning 9 setup layers:
  - **Harness / coding agent** (13): `openclaw`, `hermes-agent`, `opencode`, `claude-code`, `codex`, `pi`, `gemini-cli`, `deer-flow`, `ruflo`, `learn-claude-code`, `cline`, `goose`, `oh-my-claudecode`
  - **Skills framework** (7): `superpowers`, `ECC`, `skills`, `awesome-claude-skills`, `scientific-agent-skills`, `agents`, `claude-skills`
  - **Config / setup kit** (11): `andrej-karpathy-skills`, `cc-switch`, `gstack`, `system-prompts-and-models-of-ai-tools`, `claude-code-best-practice`, `awesome-claude-code`, `claude-cookbooks`, `claude-howto`, `claude-code-templates`, `claude-code-system-prompts`, `my-claude-code-setup`
  - **Memory / context** (6): `claude-mem`, `mem0`, `mempalace`, `memvid`, `engram`, `basic-memory`
  - **Token-saver / compression** (7): `caveman`, `rtk`, `headroom`, `oh-my-openagent`, `toon`, `codeburn`, `semble`
  - **Code-graph / retrieval** (5): `graphify`, `Understand-Anything`, `codegraph`, `codebase-memory-mcp`, `GitNexus`
  - **MCP ecosystem** (3): `awesome-mcp-servers`, `servers`, `context7`
  - **Observability / evals** (6): `langfuse`, `opik`, `phoenix`, `openllmetry`, `agent-flow`, `Irrlicht`
  - **Local runtime** (2): `ollama`, `litellm`
- **Skills are the leverage point.** `obra/superpowers` (344,827★) and `anthropics/skills` replace most always-on `CLAUDE.md` prose with on-demand expertise — cheaper *and* sharper.
- **Token-saving is now a stack, not a setting.** A proxy (`rtk`), a leaner code-search (`semble`, ~98% fewer tokens than reading files), output compression (`headroom`), and a spend dashboard (`codeburn`) compose into 60–90% reductions on real dev loops.
- **You already run three layers well** — `claude-mem` (memory), `graphify` (code-graph), and `langfuse` (observability) — plus `context7` over MCP. The gap is a **skills framework** and a deliberate **model-tier policy**.

## The setup, layer by layer

| Layer | What it buys you | Your starred picks |
|---|---|---|
| **Harness / coding agent** | The agent loop itself | `openclaw`, `hermes-agent`, `opencode`, `claude-code`, `codex`, `pi` |
| **Skills framework** | On-demand expertise (the modern superpower) | `superpowers`, `ECC`, `skills`, `awesome-claude-skills`, `scientific-agent-skills`, `agents` |
| **Config / setup kit** | Shape behavior up front, cheaply | `andrej-karpathy-skills`, `cc-switch`, `gstack`, `system-prompts-and-models-of-ai-tools`, `claude-code-best-practice`, `awesome-claude-code` |
| **Memory / context** | Persist context across sessions | `claude-mem`, `mem0`, `mempalace`, `memvid`, `engram`, `basic-memory` |
| **Token-saver / compression** | Shrink what the model has to read | `caveman`, `rtk`, `headroom`, `oh-my-openagent`, `toon`, `codeburn` |
| **Code-graph / retrieval** | Feed the *right* code, not all of it | `graphify`, `Understand-Anything`, `codegraph`, `codebase-memory-mcp`, `GitNexus` |
| **MCP ecosystem** | External reach (docs, tools, data) | `awesome-mcp-servers`, `servers`, `context7` |
| **Observability / evals** | Measure cost & quality | `langfuse`, `opik`, `phoenix`, `openllmetry`, `agent-flow`, `Irrlicht` |
| **Local runtime** | Cut cost / go offline | `ollama`, `litellm` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [openclaw/openclaw](https://github.com/openclaw/openclaw) | Harness / coding agent | TypeScript | MIT | 396,967 (▲412) | Hot | 84 | very active | 0d ago | 1.1y | 20 |
| [obra/superpowers](https://github.com/obra/superpowers) | Skills framework | Shell | MIT | 344,827 (▲3,225) | Mature | 63 | active | 3d ago | 1.2y | 2 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Skills framework | JavaScript | MIT | 330,798 (▲4,756) | Hot | 84 | very active | 0d ago | 11mo | 19 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Harness / coding agent | Python | NOASSERTION | 276,869 (▲1,798) | Hot | 75 | very active | 0d ago | 1.4y | 25 |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | Config / setup kit | — | — | 243,585 (▲1,233) | Declining | 14 | stale | 8mo ago | 11mo | 0 |
| [anomalyco/opencode](https://github.com/anomalyco/opencode) | Harness / coding agent | Rust | MIT | 237,126 (▲2,163) | Hot | 84 | very active | 0d ago | 1.7y | 14 |
| [anthropics/skills](https://github.com/anthropics/skills) | Skills framework | Python | — | 213,026 (▲2,597) | Mature | 48 | active | 6d ago | 1.3y | 5 |
| [ollama/ollama](https://github.com/ollama/ollama) | Local runtime | Go | MIT | 191,703 (▲769) | Classic | 78 | very active | 0d ago | 3.5y | 14 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Code-graph / retrieval | Python | Apache-2.0 | 165,841 (▲2,405) | Hot | 91 | very active | 0d ago | 8mo | 28 |
| [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | Config / setup kit | Rust | MIT | 164,666 (▲1,730) | Hot | 79 | very active | 0d ago | 1.4y | 26 |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | Harness / coding agent | TypeScript | — | 160,783 (▲803) | Mature | 79 | very active | 1d ago | 1.8y | 2 |
| [garrytan/gstack](https://github.com/garrytan/gstack) | Config / setup kit | TypeScript | MIT | 146,165 (▲948) | Rising | 80 | very active | 0d ago | 9mo | 1 |
| [x1xhlol/system-prompts-and-models-of-ai-tools](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools) | Config / setup kit | — | GPL-3.0 | 145,292 (▲36) | Declining | 36 | slowing | 2mo ago | 1.8y | 1 |
| [openai/codex](https://github.com/openai/codex) | Harness / coding agent | Rust | Apache-2.0 | 140,401 (▲922) | Hot | 73 | very active | 0d ago | 1.7y | 3 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | Harness / coding agent | TypeScript | MIT | 130,169 (▲2,179) | Hot | 80 | very active | 1d ago | 1.4y | 4 |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | Token-saver / compression | Go | Apache-2.0 | 129,153 (▲1,166) | Hot | 78 | very active | 5d ago | 8mo | 10 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Memory / context | TypeScript | Apache-2.0 | 124,399 (▲717) | Hot | 90 | very active | 0d ago | 1.3y | 24 |
| [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | Harness / coding agent | TypeScript | Apache-2.0 | 110,348 (▲200) | Hot | 100 | very active | 1d ago | 1.7y | 18 |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | MCP ecosystem | — | MIT | 99,680 (▲243) | Mature | 60 | very active | 6d ago | 2.1y | 22 |
| [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | Code-graph / retrieval | TypeScript | MIT | 98,033 (▲784) | Rising | 76 | very active | 1d ago | 9mo | 2 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | MCP ecosystem | TypeScript | NOASSERTION | 93,267 (▲202) | Mature | 80 | very active | 3d ago | 2.1y | 3 |
| [rtk-ai/rtk](https://github.com/rtk-ai/rtk) | Token-saver / compression | Rust | Apache-2.0 | 91,479 (▲895) | Hot | 80 | very active | 0d ago | 11mo | 11 |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | Harness / coding agent | Python | MIT | 86,981 (▲310) | Hot | 89 | very active | 0d ago | 1.6y | 66 |
| [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | Harness / coding agent | TypeScript | MIT | 85,517 (▲651) | Hot | 78 | very active | 0d ago | 1.6y | 16 |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | Token-saver / compression | Python | Apache-2.0 | 82,693 (▲273) | Hot | 79 | very active | 2d ago | 11mo | 19 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Skills framework | Python | — | 82,397 (▲394) | Declining | 22 | slowing | 3mo ago | 1.2y | 0 |
| [shareAI-lab/learn-claude-code](https://github.com/shareAI-lab/learn-claude-code) | Harness / coding agent | Python | MIT | 82,124 (▲240) | Mature | 68 | active | 1mo ago | 1.5y | 16 |
| [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) | Code-graph / retrieval | TypeScript | MIT | 81,357 (▲720) | Rising | 78 | very active | 0d ago | 11mo | 1 |
| [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | Config / setup kit | HTML | MIT | 76,584 (▲1,948) | Mature | 62 | very active | 0d ago | 1.2y | 1 |
| [cline/cline](https://github.com/cline/cline) | Harness / coding agent | TypeScript | Apache-2.0 | 72,413 (▲142) | Mature | 88 | very active | 5d ago | 2.5y | 19 |
| [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | Token-saver / compression | TypeScript | NOASSERTION | 71,655 (▲40) | Hot | 77 | very active | 0d ago | 1.1y | 7 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | Memory / context | Python | Apache-2.0 | 71,080 (▲293) | Classic | 73 | very active | 12d ago | 3.5y | 9 |
| [upstash/context7](https://github.com/upstash/context7) | MCP ecosystem | TypeScript | MIT | 67,066 (▲292) | Hot | 80 | very active | 0d ago | 1.8y | 7 |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | Local runtime | Python | NOASSERTION | 66,287 (▲847) | Classic | 79 | very active | 0d ago | 3.4y | 7 |
| [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | Skills framework | Python | MIT | 62,019 (▲821) | Mature | 71 | very active | 0d ago | 1.2y | 2 |
| [MemPalace/mempalace](https://github.com/MemPalace/mempalace) | Memory / context | Python | MIT | 61,170 (▲110) | Hot | 82 | very active | 3d ago | 8mo | 7 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Config / setup kit | Python | NOASSERTION | 60,955 (▲485) | Mature | 62 | very active | 0d ago | 1.7y | 2 |
| [aaif-goose/goose](https://github.com/aaif-goose/goose) | Harness / coding agent | Rust | Apache-2.0 | 58,314 (▲337) | Mature | 99 | very active | 3d ago | 2.3y | 51 |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | Config / setup kit | Jupyter Notebook | MIT | 56,930 (▲339) | Classic | 49 | active | 6d ago | 3.4y | 4 |
| [DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | Code-graph / retrieval | C | MIT | 50,432 (▲208) | Hot | 77 | very active | 1d ago | 10mo | 4 |
| [abhigyanpatwari/GitNexus](https://github.com/abhigyanpatwari/GitNexus) | Code-graph / retrieval | TypeScript | NOASSERTION | 49,332 (▲76) | Hot | 84 | very active | 0d ago | 1.4y | 37 |
| [luongnv89/claude-howto](https://github.com/luongnv89/claude-howto) | Config / setup kit | Python | MIT | 48,171 (▲92) | Hot | 72 | very active | 2d ago | 1.1y | 10 |
| [wshobson/agents](https://github.com/wshobson/agents) | Skills framework | Python | MIT | 44,204 (▲205) | Hot | 70 | very active | 1d ago | 1.4y | 31 |
| [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | Harness / coding agent | JavaScript | NOASSERTION | 41,451 (▲40) | Hot | 85 | very active | 0d ago | 11mo | 6 |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | Observability / evals | TypeScript | NOASSERTION | 39,144 (▲264) | Classic | 89 | very active | 0d ago | 3.6y | 14 |
| [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates) | Config / setup kit | Python | MIT | 35,288 (▲137) | Hot | 71 | very active | 0d ago | 1.5y | 38 |
| [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | Skills framework | Python | MIT | 31,706 (▲196) | Hot | 82 | very active | 23d ago | 1.2y | 11 |
| [toon-format/toon](https://github.com/toon-format/toon) | Token-saver / compression | TypeScript | MIT | 25,774 (▲32) | Hot | 73 | very active | 2d ago | 1.2y | 5 |
| [comet-ml/opik](https://github.com/comet-ml/opik) | Observability / evals | Java | Apache-2.0 | 23,738 (▲52) | Classic | 94 | very active | 0d ago | 3.6y | 33 |
| [memvid/memvid](https://github.com/memvid/memvid) | Memory / context | Rust | Apache-2.0 | 17,570 (▲108) | Declining | 39 | slowing | 5mo ago | 1.6y | 0 |
| [Piebald-AI/claude-code-system-prompts](https://github.com/Piebald-AI/claude-code-system-prompts) | Config / setup kit | JavaScript | MIT | 13,401 (▲34) | Mature | 76 | very active | 1d ago | 1.1y | 2 |
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | Observability / evals | Python | NOASSERTION | 12,846 (▲98) | Classic | 83 | very active | 0d ago | 4.1y | 17 |
| [getagentseal/codeburn](https://github.com/getagentseal/codeburn) | Token-saver / compression | TypeScript | MIT | 12,208 (▲50) | Hot | 79 | very active | 0d ago | 8mo | 24 |
| [Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram) | Memory / context | Go | MIT | 8,714 (▲77) | Hot | 79 | very active | 0d ago | 10mo | 3 |
| [traceloop/openllmetry](https://github.com/traceloop/openllmetry) | Observability / evals | Python | Apache-2.0 | 7,605 (▲17) | Classic | 85 | very active | 1d ago | 3.3y | 24 |
| [MinishLab/semble](https://github.com/MinishLab/semble) | Token-saver / compression | Python | MIT | 6,600 (▲20) | Hot | 72 | very active | 0d ago | 8mo | 7 |
| [basicmachines-co/basic-memory](https://github.com/basicmachines-co/basic-memory) | Memory / context | Python | AGPL-3.0 | 5,129 (▲85) | Mature | 80 | very active | 0d ago | 2.1y | 10 |
| [centminmod/my-claude-code-setup](https://github.com/centminmod/my-claude-code-setup) | Config / setup kit | Python | MIT | 2,795 (▲17) | Mature | 50 | active | 5d ago | 1.5y | 2 |
| [patoles/agent-flow](https://github.com/patoles/agent-flow) | Observability / evals | TypeScript | Apache-2.0 | 1,868 (▲12) | Rising | 67 | active | 12d ago | 9mo | 5 |
| [ingo-eichhorst/Irrlicht](https://github.com/ingo-eichhorst/Irrlicht) | Observability / evals | Go | MIT | 106 | Hot | 80 | very active | 0d ago | 1.3y | 3 |

## By layer

### Harness / coding agent

_The loop that reads, plans, edits, and runs. Pick one as your daily driver; keep a second installed to diff behavior and model-shop._

- **[openclaw/openclaw](https://github.com/openclaw/openclaw)** · 396,967★ · TypeScript · Hot  
  Cross-platform personal-assistant harness — an 'any OS, any platform' agent runtime.  
  <sub>topics: ai, assistant, own-your-data, personal, crustacean, molty, openclaw</sub>
- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 276,869★ · Python · Hot  
  Long-lived 'agent that grows with you' harness — persistent, personalized agent loop.  
  <sub>topics: ai, ai-agent, ai-agents, llm, anthropic, chatgpt, claude, claude-code</sub>
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 237,126★ · Rust · Hot  
  Open-source terminal coding agent — a provider-agnostic alternative harness.  
  <sub>topics: —</sub>
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 160,783★ · TypeScript · Mature  
  Claude Code itself — the agentic CLI that lives in your terminal; the baseline every setup here extends.  
  <sub>topics: —</sub>
- **[openai/codex](https://github.com/openai/codex)** · 140,401★ · Rust · Hot  
  OpenAI's lightweight terminal coding agent — useful as a second harness to diff behavior against Claude Code.  
  <sub>topics: —</sub>
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 130,169★ · TypeScript · Hot  
  Unified LLM-API + agent-loop + TUI toolkit — a kit for rolling your own coding agent.  
  <sub>topics: —</sub>
- **[google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)** · 110,348★ · TypeScript · Hot  
  Gemini's open-source terminal agent — the third major CLI harness; handy for model-shopping.  
  <sub>topics: gemini, gemini-api, ai, ai-agents, cli, mcp-client, mcp-server</sub>
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,981★ · Python · Hot  
  Long-horizon SuperAgent harness that researches, codes, and writes — multi-step autonomy.  
  <sub>topics: agent, agentic, agentic-framework, agentic-workflow, ai, ai-agents, deep-research, langchain</sub>
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 85,517★ · TypeScript · Hot  
  Agent meta-harness for Claude — deploys multi-agent swarms with coordination.  
  <sub>topics: agent-memory, agent-orchestration, agentic-ai, agentic-workflow, ai-agents, autonomous-agents, claude, claude-code</sub>
- **[shareAI-lab/learn-claude-code](https://github.com/shareAI-lab/learn-claude-code)** · 82,124★ · Python · Mature  
  Builds a nano Claude Code-like harness from zero — the best teaching walkthrough of how the loop works.  
  <sub>topics: agent, claude-code, teaching, agent-development, ai-agent, claude, educational, llm</sub>
- **[cline/cline](https://github.com/cline/cline)** · 72,413★ · TypeScript · Mature  
  Autonomous coding agent as SDK / IDE extension / CLI — strong for in-editor agentic workflows.  
  <sub>topics: —</sub>
- **[aaif-goose/goose](https://github.com/aaif-goose/goose)** · 58,314★ · Rust · Mature  
  Extensible open agent that installs and runs tools, not just suggestions — MCP-native.  
  <sub>topics: mcp, acp, ai, ai-agents</sub>
- **[Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode)** · 41,451★ · JavaScript · Hot  
  Teams-first multi-agent orchestration layer for Claude Code.  
  <sub>topics: agentic-coding, ai-agents, claude, claude-code, oh-my-opencode, opencode, vibe-coding, automation</sub>

### Skills framework

_The biggest 2026 upgrade. Skills load only when triggered, so they add capability without taxing every session — the opposite of a big always-on CLAUDE.md._

- **[obra/superpowers](https://github.com/obra/superpowers)** · 344,827★ · Shell · Mature  
  Agentic skills framework + dev methodology — the headline 'give your agent superpowers' skill collection.  
  <sub>topics: ai, brainstorming, coding, obra, sdlc, skills, superpowers, subagent-driven-development</sub>
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 330,798★ · JavaScript · Hot  
  Agent-harness performance system bundling skills, instincts, and memory into one optimization layer.  
  <sub>topics: ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity</sub>
- **[anthropics/skills](https://github.com/anthropics/skills)** · 213,026★ · Python · Mature  
  Anthropic's official Agent Skills repo — canonical examples of the skills format.  
  <sub>topics: agent-skills</sub>
- **[ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)** · 82,397★ · Python · Declining  
  Curated index of Claude Skills + tooling — the discovery hub for what's worth installing.  
  <sub>topics: claude, claude-code, agent-skills, ai-agents, antigravity, automation, codex, composio</sub>
- **[K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills)** · 62,019★ · Python · Mature  
  Domain skill pack that turns an agent into a research scientist — example of vertical skills.  
  <sub>topics: ai-scientist, bioinformatics, chemoinformatics, claude, claude-skills, claudecode, clinical-research, computational-biology</sub>
- **[wshobson/agents](https://github.com/wshobson/agents)** · 44,204★ · Python · Hot  
  Multi-harness agentic plugin marketplace (Claude Code, Codex, Cursor) — subagents & commands.  
  <sub>topics: agent-skills, agentic-ai, ai-agents, cursor, multi-agent, opencode, claude-code, antigravity</sub>
- **[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)** · 31,706★ · Python · Hot  
  Very large skill/agent/command collection (380+ skills) — browse it for patterns, don't install it wholesale.  
  <sub>topics: agentic-ai, anthropic-claude, claude-ai, claude-code, claude-skills, claude-code-skills, ai-coding-agent, claude-code-plugins</sub>

### Config / setup kit

_Turnkey CLAUDE.md / command / hook bundles. Steal a good one, then trim to what you actually use — bloat here is paid on every prompt._

- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 243,585★ · — · Declining  
  A single CLAUDE.md derived from Karpathy's habits — the 'one good config file' approach.  
  <sub>topics: —</sub>
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 164,666★ · Rust · Hot  
  Desktop all-in-one for managing Claude Code/Codex/OpenClaw — swap providers & configs fast.  
  <sub>topics: ai-tools, claude-code, desktop-app, open-source, rust, tauri, codex, mcp</sub>
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 146,165★ · TypeScript · Rising  
  Garry Tan's exact Claude Code setup — 23 opinionated tools as a turnkey starting point.  
  <sub>topics: agent-skills, ai-agents, claude-code, code-review, codex</sub>
- **[x1xhlol/system-prompts-and-models-of-ai-tools](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools)** · 145,292★ · — · Declining  
  Leaked/collected system prompts of major AI coding tools — prompt-engineering reference.  
  <sub>topics: ai, cursor, lovable, system-prompts, v0, cursorai, devin, replit</sub>
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 76,584★ · HTML · Mature  
  Best-practices collection: vibe-coding → agentic engineering.  
  <sub>topics: claude-ai, claude-code, best-practices, claude, claude-code-best-practices, agentic-engineering, anthropic, claude-code-agents</sub>
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 60,955★ · Python · Mature  
  The awesome-list for Claude Code skills, hooks, slash-commands, and orchestrators.  
  <sub>topics: anthropic, anthropic-claude, awesome, awesome-list, awesome-lists, awesome-resources, claude, claude-code</sub>
- **[anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks)** · 56,930★ · Jupyter Notebook · Classic  
  Official recipes/notebooks for effective Claude usage patterns.  
  <sub>topics: —</sub>
- **[luongnv89/claude-howto](https://github.com/luongnv89/claude-howto)** · 48,171★ · Python · Hot  
  Visual, example-driven guide to Claude Code from basics to advanced — the learning path.  
  <sub>topics: claude-code, guide, tutorial</sub>
- **[davila7/claude-code-templates](https://github.com/davila7/claude-code-templates)** · 35,288★ · Python · Hot  
  CLI to configure AND monitor Claude Code — installs commands/agents/hooks and watches usage.  
  <sub>topics: anthropic, anthropic-claude, claude, claude-code, agent-skills, ai-agents, claude-code-plugins, cli</sub>
- **[Piebald-AI/claude-code-system-prompts](https://github.com/Piebald-AI/claude-code-system-prompts)** · 13,401★ · JavaScript · Mature  
  Claude Code's full system prompt + 27 builtin tool descriptions — know what you're configuring.  
  <sub>topics: claude-code, claude-code-system-prompts, system-prompts</sub>
- **[centminmod/my-claude-code-setup](https://github.com/centminmod/my-claude-code-setup)** · 2,795★ · Python · Mature  
  A shared starter CLAUDE.md + memory-bank configuration template you can fork.  
  <sub>topics: claude, claude-ai, claude-code, subagents, claudecode-config, claudecode-hooks, claudecode-subagents</sub>

### Memory / context

_Persist decisions and context across sessions so the agent doesn't re-derive what it already learned. The backend is swappable._

- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 124,399★ · TypeScript · Hot  
  Persistent context across sessions for every agent — captures work and re-injects it (you run this).  
  <sub>topics: ai, ai-agents, ai-memory, anthropic, artificial-intelligence, claude, claude-agent-sdk, claude-agents</sub>
- **[mem0ai/mem0](https://github.com/mem0ai/mem0)** · 71,080★ · Python · Classic  
  Universal memory layer for AI agents — the most-adopted general memory backend.  
  <sub>topics: ai, chatgpt, llm, python, rag, long-term-memory, memory, memory-management</sub>
- **[MemPalace/mempalace](https://github.com/MemPalace/mempalace)** · 61,170★ · Python · Hot  
  Best-benchmarked open-source AI memory system — drop-in long-term memory.  
  <sub>topics: ai, chromadb, llm, mcp, memory, python</sub>
- **[memvid/memvid](https://github.com/memvid/memvid)** · 17,570★ · Rust · Declining  
  Memory layer that replaces RAG pipelines with a compact server — novel storage approach.  
  <sub>topics: ai, context, embedded, faiss, knowledge-base, knowledge-graph, llm, machine-learning</sub>
- **[Gentleman-Programming/engram](https://github.com/Gentleman-Programming/engram)** · 8,714★ · Go · Hot  
  Agent-agnostic Go binary giving coding agents persistent memory.  
  <sub>topics: gentle-shell-package</sub>
- **[basicmachines-co/basic-memory](https://github.com/basicmachines-co/basic-memory)** · 5,129★ · Python · Mature  
  Local Markdown knowledge base exposed over MCP — the agent reads and writes plain notes you can also edit by hand.  
  <sub>topics: ai, claude, llm, mcp, open-source, python, obsidian, obsidian-md</sub>

### Token-saver / compression

_Measure first (`codeburn`), then compress: leaner code search, output trimming, and a front proxy stack to 60–90% on common loops._

- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 129,153★ · Go · Hot  
  'Why use many token when few token do trick' — a Claude Code skill that aggressively trims tokens.  
  <sub>topics: ai, anthropic, caveman, claude, claude-code, llm, meme, prompt-engineering</sub>
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 91,479★ · Rust · Hot  
  CLI proxy that cuts LLM token consumption 60–90% on common dev commands — sits in front of the agent.  
  <sub>topics: agentic-coding, ai-coding, anthropic, claude-code, cli, command-line-tool, cost-reduction, developer-tools</sub>
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 82,693★ · Python · Hot  
  Compresses tool outputs, logs, files, and RAG chunks before they hit the model's context.  
  <sub>topics: agent, ai, anthropic, compression, context-engineering, context-window, fastapi, langchain</sub>
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,655★ · TypeScript · Hot  
  omo/lazycodex — a coding agent built for 'tokenmaxxers'; efficiency-first harness.  
  <sub>topics: opencode, ai, anthropic, claude, claude-skills, cursor, gemini, ide</sub>
- **[toon-format/toon](https://github.com/toon-format/toon)** · 25,774★ · TypeScript · Hot  
  Token-Oriented Object Notation — compact schema-aware encoding to shrink structured payloads.  
  <sub>topics: data-format, llm, serialization, tokenization</sub>
- **[getagentseal/codeburn](https://github.com/getagentseal/codeburn)** · 12,208★ · TypeScript · Hot  
  TUI dashboard showing where your AI coding tokens go — measure before you optimize.  
  <sub>topics: ai-coding, claude-code, cli, codex, cost-tracking, developer-tools, observability, terminal-ui</sub>
- **[MinishLab/semble](https://github.com/MinishLab/semble)** · 6,600★ · Python · Hot  
  Fast, accurate code search for agents using ~98% fewer tokens than reading files.  
  <sub>topics: agents, code-search, embeddings, mcp, mcp-server, model-context-protocol, retrieval</sub>

### Code-graph / retrieval

_Give the agent structure instead of raw files — graphs and indexes answer 'how does X relate to Y' without scanning the repo._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 165,841★ · Python · Hot  
  Coding-assistant skill that turns a repo into a knowledge graph (you use this on this project).  
  <sub>topics: claude-code, graphrag, knowledge-graph, codex, openclaw, skills, antigravity, gemini</sub>
- **[KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything)** · 98,033★ · TypeScript · Rising  
  Turns any code into an interactive teaching graph — comprehension over impression.  
  <sub>topics: claude-code, claude-skills, understandcode, codex, codex-skills, knowledge-graph, opencode-skills, antigravity-skills</sub>
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 81,357★ · TypeScript · Rising  
  Pre-indexed code knowledge graph for Claude Code/Codex/Cursor — structural retrieval.  
  <sub>topics: —</sub>
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 50,432★ · C · Hot  
  High-performance code-intelligence MCP server — indexes codebases for retrieval.  
  <sub>topics: claude-code, code-analysis, code-intelligence, developer-tools, knowledge-graph, mcp, mcp-server, model-context-protocol</sub>
- **[abhigyanpatwari/GitNexus](https://github.com/abhigyanpatwari/GitNexus)** · 49,332★ · TypeScript · Hot  
  Zero-server code-intelligence engine — client-side code graph.  
  <sub>topics: —</sub>

### MCP ecosystem

_External capabilities via a standard protocol. Each connected server costs context, so connect deliberately — `context7` (live docs) is the highest-ROI default._

- **[punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)** · 99,680★ · — · Mature  
  The big community index of MCP servers — discovery for what to connect.  
  <sub>topics: ai, mcp</sub>
- **[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)** · 93,267★ · TypeScript · Mature  
  The official reference MCP servers — the canonical catalog of capabilities to plug in.  
  <sub>topics: —</sub>
- **[upstash/context7](https://github.com/upstash/context7)** · 67,066★ · TypeScript · Hot  
  Up-to-date library docs for LLMs via MCP — kills 'hallucinated API' errors (you have this wired).  
  <sub>topics: llm, mcp, mcp-server, vibe-coding</sub>

### Observability / evals

_You can't optimize what you can't see. Trace runs, watch spend, and score outputs before trusting an autonomous setup._

- **[langfuse/langfuse](https://github.com/langfuse/langfuse)** · 39,144★ · TypeScript · Classic  
  Open-source LLM engineering platform: traces, evals, metrics, prompts (you trace Claude Code into this).  
  <sub>topics: analytics, llm, llmops, large-language-models, openai, self-hosted, monitoring, observability</sub>
- **[comet-ml/opik](https://github.com/comet-ml/opik)** · 23,738★ · Java · Classic  
  Debug/evaluate/monitor LLM apps, RAG, and agents — eval-first observability.  
  <sub>topics: open-source, langchain, openai, playground, prompt-engineering, llama-index, llm, llm-evaluation</sub>
- **[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix)** · 12,846★ · Python · Classic  
  AI observability & evaluation — OpenTelemetry-based tracing for agents.  
  <sub>topics: llmops, ai-monitoring, ai-observability, llm-eval, aiengineering, datasets, agents, llms</sub>
- **[traceloop/openllmetry](https://github.com/traceloop/openllmetry)** · 7,605★ · Python · Classic  
  Open-source OpenTelemetry-based observability for LLM apps — standards-based traces.  
  <sub>topics: llmops, observability, open-telemetry, metrics, monitoring, opentelemetry, datascience, ml</sub>
- **[patoles/agent-flow](https://github.com/patoles/agent-flow)** · 1,868★ · TypeScript · Rising  
  Real-time visualization of Claude Code agent orchestration — watch agents think, branch, coordinate.  
  <sub>topics: agent-visualization, ai-agents, claude-code, developer-tools, llm, vscode-extension</sub>
- **[ingo-eichhorst/Irrlicht](https://github.com/ingo-eichhorst/Irrlicht)** · 106★ · Go · Hot  
  Claude Code session lights in the macOS menu bar — at-a-glance session state.  
  <sub>topics: —</sub>

### Local runtime

_Run open models locally or proxy many models behind one endpoint — the cost floor for grunt work and the fallback when the cloud is down._

- **[ollama/ollama](https://github.com/ollama/ollama)** · 191,703★ · Go · Classic  
  Run open models locally with one command — point an agent at it to slash API cost or go offline.  
  <sub>topics: llama, llm, llms, go, golang, ollama, mistral, gemma</sub>
- **[BerriAI/litellm](https://github.com/BerriAI/litellm)** · 66,287★ · Python · Classic  
  OpenAI-compatible proxy/gateway to 100+ LLMs — swap models under any harness from one endpoint.  
  <sub>topics: anthropic, langchain, llm, llmops, openai, ai-gateway, azure-openai, bedrock</sub>

## Graph analysis — how they relate

**Community clustering.** These 60 tools span **21 of the graph's 48 communities** — the Claude-Code ecosystem is spread across agent-framework, memory, retrieval, and observability neighborhoods rather than forming one tidy cluster.

- **Community 34** (9): `NousResearch/hermes-agent`, `ruvnet/ruflo`, `Yeachan-Heo/oh-my-claudecode`, `affaan-m/ECC`, `davila7/claude-code-templates`, `thedotmack/claude-mem`, `mem0ai/mem0`, `code-yeongyu/oh-my-openagent`, `patoles/agent-flow`
- **Community 16** (8): `cline/cline`, `obra/superpowers`, `ComposioHQ/awesome-claude-skills`, `wshobson/agents`, `garrytan/gstack`, `Graphify-Labs/graphify`, `KnowifyLab/Understand-Anything`, `DeusData/codebase-memory-mcp`
- **Community 22** (5): `earendil-works/pi`, `multica-ai/andrej-karpathy-skills`, `modelcontextprotocol/servers`, `punkpeye/awesome-mcp-servers`, `upstash/context7`
- **Community 18** (5): `farion1231/cc-switch`, `x1xhlol/system-prompts-and-models-of-ai-tools`, `JuliusBrussee/caveman`, `getagentseal/codeburn`, `traceloop/openllmetry`
- **Community 11** (4): `anthropics/claude-code`, `anthropics/skills`, `Piebald-AI/claude-code-system-prompts`, `anthropics/claude-cookbooks`
- **Community 9** (4): `openai/codex`, `aaif-goose/goose`, `MemPalace/mempalace`, `basicmachines-co/basic-memory`
- **Community 13** (4): `alirezarezvani/claude-skills`, `centminmod/my-claude-code-setup`, `shanraisshan/claude-code-best-practice`, `toon-format/toon`
- **Community 10** (3): `shareAI-lab/learn-claude-code`, `luongnv89/claude-howto`, `memvid/memvid`
- **Community 15** (3): `langfuse/langfuse`, `comet-ml/opik`, `Arize-ai/phoenix`
- **Community 1** (2): `google-gemini/gemini-cli`, `colbymchenry/codegraph`
- **Community 33** (2): `K-Dense-AI/scientific-agent-skills`, `hesreallyhim/awesome-claude-code`
- **Community 6** (2): `headroomlabs-ai/headroom`, `ingo-eichhorst/Irrlicht`

**Centrality (PageRank in the full 3,472-repo graph)** — the most 'hub-like' setup tools in your ecosystem:

- `shanraisshan/claude-code-best-practice` — PageRank 0.0018
- `multica-ai/andrej-karpathy-skills` — PageRank 0.0011
- `affaan-m/ECC` — PageRank 0.0009
- `centminmod/my-claude-code-setup` — PageRank 0.0008
- `garrytan/gstack` — PageRank 0.0008
- `punkpeye/awesome-mcp-servers` — PageRank 0.0008
- `NousResearch/hermes-agent` — PageRank 0.0007
- `wshobson/agents` — PageRank 0.0007
- `anthropics/skills` — PageRank 0.0005
- `MemPalace/mempalace` — PageRank 0.0004

**Direct links between these tools** (top similarity edges where both endpoints are in this report):

- `shanraisshan/claude-code-best-practice` ⇄ `centminmod/my-claude-code-setup` (w=1.125) — topics: claude-ai, claude-code, claude; authors: claude
- `anthropics/claude-cookbooks` ⇄ `anthropics/skills` (w=0.750) — authors: cj-ant
- `langfuse/langfuse` ⇄ `comet-ml/opik` (w=0.550) — topics: llm, llmops, openai, open-source
- `aaif-goose/goose` ⇄ `punkpeye/awesome-mcp-servers` (w=0.500) — topics: mcp, ai
- `affaan-m/ECC` ⇄ `davila7/claude-code-templates` (w=0.420) — topics: ai-agents, anthropic, claude, claude-code; authors: dependabot[bot]
- `basicmachines-co/basic-memory` ⇄ `MemPalace/mempalace` (w=0.410) — topics: ai, llm, mcp, python; authors: Wrestle7
- `patoles/agent-flow` ⇄ `affaan-m/ECC` (w=0.400) — topics: ai-agents, claude-code, developer-tools, llm
- `NousResearch/hermes-agent` ⇄ `code-yeongyu/oh-my-openagent` (w=0.333) — topics: ai, ai-agents, anthropic, chatgpt
- `wshobson/agents` ⇄ `ComposioHQ/awesome-claude-skills` (w=0.326) — topics: agent-skills, ai-agents, cursor, claude-code
- `alirezarezvani/claude-skills` ⇄ `wshobson/agents` (w=0.311) — topics: agentic-ai, claude-code, claude-skills, claude-code-skills; authors: milddrunker
- `alirezarezvani/claude-skills` ⇄ `centminmod/my-claude-code-setup` (w=0.297) — topics: claude-ai, claude-code; authors: claude
- `alirezarezvani/claude-skills` ⇄ `shanraisshan/claude-code-best-practice` (w=0.293) — topics: agentic-ai, claude-ai, claude-code, claude-code-skills; authors: claude
- `DeusData/codebase-memory-mcp` ⇄ `Graphify-Labs/graphify` (w=0.290) — topics: claude-code, code-analysis, developer-tools, knowledge-graph
- `headroomlabs-ai/headroom` ⇄ `BerriAI/litellm` (w=0.255) — topics: anthropic, langchain, llm, openai; authors: devin-ai-integration[bot]
- `Yeachan-Heo/oh-my-claudecode` ⇄ `affaan-m/ECC` (w=0.250) — topics: ai-agents, claude, claude-code
- …and 4 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). This ecosystem moves fast and a lot of it is one-person projects — check before wiring one into your daily loop.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| google-gemini/gemini-cli | 100 | Hot | very active | 5 | 15% | 729 |
| aaif-goose/goose | 99 | Mature | very active | 8 | 10% | 171 |
| comet-ml/opik | 94 | Classic | very active | 4 | 18% | 727 |
| Graphify-Labs/graphify | 91 | Hot | very active | 4 | 17% | 281 |
| thedotmack/claude-mem | 90 | Hot | very active | 3 | 24% | 482 |
| bytedance/deer-flow | 89 | Hot | very active | 17 | 9% | 3 |
| langfuse/langfuse | 89 | Classic | very active | 3 | 18% | 769 |
| cline/cline | 88 | Mature | very active | 3 | 30% | 481 |
| Yeachan-Heo/oh-my-claudecode | 85 | Hot | very active | 2 | 47% | 318 |
| traceloop/openllmetry | 85 | Classic | very active | 3 | 40% | 268 |
| openclaw/openclaw | 84 | Hot | very active | 2 | 30% | 349 |
| anomalyco/opencode | 84 | Hot | very active | 2 | 27% | 928 |
| affaan-m/ECC | 84 | Hot | very active | 2 | 42% | 19 |
| abhigyanpatwari/GitNexus | 84 | Hot | very active | 2 | 38% | 1124 |
| Arize-ai/phoenix | 83 | Classic | very active | 2 | 36% | 950 |
| alirezarezvani/claude-skills | 82 | Hot | very active | 2 | 42% | 28 |
| MemPalace/mempalace | 82 | Hot | very active | 2 | 35% | 21 |
| earendil-works/pi | 80 | Hot | very active | 1 | 67% | 287 |
| garrytan/gstack | 80 | Rising | very active | 1 | 100% | 47 |
| basicmachines-co/basic-memory | 80 | Mature | very active | 1 | 53% | 94 |
| rtk-ai/rtk | 80 | Hot | very active | 2 | 38% | 551 |
| modelcontextprotocol/servers | 80 | Mature | very active | 1 | 95% | 40 |
| upstash/context7 | 80 | Hot | very active | 1 | 53% | 244 |
| ingo-eichhorst/Irrlicht | 80 | Hot | very active | 1 | 91% | 52 |
| anthropics/claude-code | 79 | Mature | very active | 1 | 99% | 293 |
| farion1231/cc-switch | 79 | Hot | very active | 1 | 68% | 120 |
| Gentleman-Programming/engram | 79 | Hot | very active | 1 | 75% | 139 |
| headroomlabs-ai/headroom | 79 | Hot | very active | 1 | 59% | 180 |
| getagentseal/codeburn | 79 | Hot | very active | 1 | 74% | 94 |
| BerriAI/litellm | 79 | Classic | very active | 1 | 71% | 1658 |
| ruvnet/ruflo | 78 | Hot | very active | 1 | 64% | 1781 |
| JuliusBrussee/caveman | 78 | Hot | very active | 1 | 81% | 63 |
| colbymchenry/codegraph | 78 | Rising | very active | 1 | 100% | 38 |
| ollama/ollama | 78 | Classic | very active | 1 | 67% | 284 |
| code-yeongyu/oh-my-openagent | 77 | Hot | very active | 1 | 82% | 474 |
| DeusData/codebase-memory-mcp | 77 | Hot | very active | 1 | 87% | 51 |
| Piebald-AI/claude-code-system-prompts | 76 | Mature | very active | 1 | 99% | 307 |
| KnowifyLab/Understand-Anything | 76 | Rising | very active | 1 | 96% | 12 |
| NousResearch/hermes-agent | 75 | Hot | very active | 1 | 57% | 86 |
| openai/codex | 73 | Hot | very active | 1 | 96% | 1501 |
| mem0ai/mem0 | 73 | Classic | very active | 2 | 39% | 416 |
| toon-format/toon | 73 | Hot | very active | 1 | 85% | 32 |
| luongnv89/claude-howto | 72 | Hot | very active | 1 | 75% | 11 |
| MinishLab/semble | 72 | Hot | very active | 1 | 77% | 39 |
| K-Dense-AI/scientific-agent-skills | 71 | Mature | very active | 1 | 66% | 109 |
| davila7/claude-code-templates | 71 | Hot | very active | 2 | 44% | 22 |
| wshobson/agents | 70 | Hot | very active | 2 | 46% | 0 |
| shareAI-lab/learn-claude-code | 68 | Mature | active | 8 | 12% | 0 |
| patoles/agent-flow | 67 | Rising | active | 1 | 79% | 9 |
| obra/superpowers | 63 | Mature | active | 1 | 80% | 18 |
| shanraisshan/claude-code-best-practice | 62 | Mature | very active | 1 | 100% | 0 |
| hesreallyhim/awesome-claude-code | 62 | Mature | very active | 1 | 99% | 0 |
| punkpeye/awesome-mcp-servers | 60 | Mature | very active | 1 | 76% | 0 |
| centminmod/my-claude-code-setup | 50 | Mature | active | 1 | 94% | 0 |
| anthropics/claude-cookbooks | 49 | Classic | active | 1 | 77% | 0 |
| anthropics/skills | 48 | Mature | active | 2 | 40% | 0 |
| memvid/memvid | 39 | Declining | slowing | 0 | 0% | 12 |
| x1xhlol/system-prompts-and-models-of-ai-tools | 36 | Declining | slowing | 1 | 100% | 0 |
| ComposioHQ/awesome-claude-skills | 22 | Declining | slowing | 0 | 0% | 0 |
| multica-ai/andrej-karpathy-skills | 14 | Declining | stale | 0 | 0% | 0 |

## Adjacent (deliberately not listed here)

- **campfirein/byterover-cli** — archived upstream — the portable `brv` memory layer is no longer maintained
- **memodb-io/Acontext** — archived upstream (2026-10) — the skills-as-memory hybrid is no longer maintained
- **n8n-io/n8n** (215,823★) — workflow-automation platform — orchestrates agents but isn't a Claude-Code setup layer
- **langgenius/dify** (163,872★) — agentic-workflow platform — covered by the agent-orchestration report
- **langchain-ai/langchain** (151,292★) — agent-engineering library — app framework, not a CC setup tool
- **open-webui/open-webui** (162,334★) — chat UI for local models — a frontend, not an agent setup
- **ultraworkers/claw-code** (194,004★) — art/exhibit harness — not a practical setup layer
- **multica-ai/multica** (62,081★) — managed-agents platform — team product, see agent-orchestration report

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: keyword scan (claude-code / skill / agent harness / mcp / memory / token / observability / code-graph / setup) across name+description+topics, then manual curation into the nine setup layers. General agent *application* frameworks, chat UIs, and broad platforms were routed to adjacent reports or excluded (see above).
- **The three-strategy table is opinionated**, built only from repos in your stars — it is a starting point, not a benchmark. Validate model-tier and token-saver claims against your own `langfuse`/`codeburn` traces.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 60 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
