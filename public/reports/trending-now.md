# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 3,051 starred repos (snapshot `2026-12-06T19:52:21.170Z`), cross-referenced with the repo-similarity graph (3,051 nodes / 10,177 edges, 49 communities).
>
> Generated 2026-12-06 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (13d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-11-23` → `2026-12-06` (**13 days**), covering the **2,914 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-12-06` (**178 days**).
  - The immediately preceding snapshot (`2026-12-05`) is only 1 day before this one — too short to separate signal from noise — so the baseline was widened to the newest snapshot at least 7 days back.
- **2,248 repos gained stars** in the recent window, adding **560,978★** between them.
- **36 repos are new to the dataset** since the last refresh (`2026-12-05`) — newly starred, so they have no baseline to diff and are listed separately.
- **2 repos left the dataset** since `2026-12-05` (archived, renamed or unstarred) — see *Cooling off*.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-11-23 → 2026-12-06, 13d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+20,016** | 1539.7 | 154,164 | TypeScript | Hot | very active |
| 2 | [morluto/rea](https://github.com/morluto/rea) | **+13,311** | 1023.9 | 488,495 | TypeScript | Hot | very active |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **+8,608** | 662.2 | 216,234 | TypeScript | Mature | very active |
| 4 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | **+7,773** | 597.9 | 78,554 | HTML | Hot | very active |
| 5 | [obra/superpowers](https://github.com/obra/superpowers) | **+7,437** | 572.1 | 332,240 | Shell | Mature | active |
| 6 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+7,434** | 571.8 | 338,588 | Shell | Hot | very active |
| 7 | [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | **+7,164** | 551.1 | 70,522 | Python | Mature | active |
| 8 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **+6,925** | 532.7 | 204,296 | JavaScript | Hot | very active |
| 9 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+6,605** | 508.1 | 95,355 | TypeScript | Hot | very active |
| 10 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+6,534** | 502.6 | 315,919 | JavaScript | Hot | very active |
| 11 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | **+6,262** | 481.7 | 66,187 | CSS | Hot | very active |
| 12 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | **+6,168** | 474.5 | 48,070 | Rust | Hot | very active |
| 13 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **+6,096** | 468.9 | 121,538 | Rust | Mature | very active |
| 14 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+5,591** | 430.1 | 547,097 | — | Mature | slowing |
| 15 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | **+5,253** | 404.1 | 122,272 | Python | Hot | very active |
| 16 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **+5,017** | 385.9 | 158,195 | Python | Hot | very active |
| 17 | [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything) | **+4,900** | 376.9 | 13,456 | Rust | Hot | very active |
| 18 | [tashfeenahmed/freellmapi](https://github.com/tashfeenahmed/freellmapi) | **+4,776** | 367.4 | 61,880 | TypeScript | Hot | very active |
| 19 | [anthropics/skills](https://github.com/anthropics/skills) | **+4,691** | 360.8 | 204,033 | Python | Mature | active |
| 20 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | **+4,663** | 358.7 | 125,175 | JavaScript | Hot | very active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 13-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) | **+167%** | +2,142 | 3,424 | 20 AI testers on 20 different phones, in parallel, on GitHub's free runners: Claude Code… |
| 2 | [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | **+100%** | +2,878 | 5,763 | Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot fun… |
| 3 | [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything) | **+57%** | +4,900 | 13,456 | Rewrite your app in Rust, piece by piece, checked against the original at every step. Wo… |
| 4 | [sybil-solutions/inference-optimisation-skill](https://github.com/sybil-solutions/inference-optimisation-skill) | **+54%** | +1,123 | 3,196 | Agent skill for hill-climbing local LLM serving speed (decode, speculative decoding, pre… |
| 5 | [dmtrKovalenko/fframes](https://github.com/dmtrKovalenko/fframes) | **+52%** | +1,622 | 4,753 | programmatic video rendering framework that is actually fast |
| 6 | [iamajmeena/neonclipping](https://github.com/iamajmeena/neonclipping) | **+44%** | +994 | 3,256 | Paste a link, get captioned 9:16 clips in ~2 min. Free, local, open-source clipping engi… |
| 7 | [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | **+39%** | +3,919 | 14,002 | Local video editor for coding agents: 41 FFmpeg tools with a machine-readable contract a… |
| 8 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | **+37%** | +4,078 | 15,250 | Agent skills |
| 9 | [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | **+35%** | +822 | 3,173 | A Claude Code skill that reverse-engineers any animation frame by frame, then proves the… |
| 10 | [zzet/gortex](https://github.com/zzet/gortex) | **+33%** | +688 | 2,784 | High-performance code-intelligence engine for AI agents and IDE, supports 257 languages,… |
| 11 | [amosblomqvist/learnharness](https://github.com/amosblomqvist/learnharness) | **+33%** | +3,716 | 15,113 | Agent harness for learning difficult things. |
| 12 | [NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology) | **+31%** | +4,467 | 19,046 | Auto Ontology is a Python framework for building semantic, graph-based reasoning layers … |
| 13 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | **+27%** | +3,412 | 15,969 | Reverse-engineer any video, shot by shot: filmed, AI-generated or coded, and how to rema… |
| 14 | [vercel-labs/ui](https://github.com/vercel-labs/ui) | **+27%** | +1,809 | 8,491 | A library of behaviors for agents to build and drive the next generation of user interfa… |
| 15 | [punkpeye/awesome-remote-mcp-servers](https://github.com/punkpeye/awesome-remote-mcp-servers) | **+25%** | +949 | 4,813 | A collection of remote MCP servers. |
| 16 | [zadescoxp/calibrain-harness](https://github.com/zadescoxp/calibrain-harness) | **+23%** | +119 | 630 | Calibrain Harness: a forward-testing harness for trading crypto perpetuals with fast cla… |
| 17 | [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | **+23%** | +3,318 | 18,014 | The open-source agent for CI/CD reliability. |
| 18 | [WordPress/openverse](https://github.com/WordPress/openverse) | **+21%** | +165 | 938 | Openverse is a search engine for openly-licensed media. This monorepo includes all appli… |
| 19 | [backnotprop/pstack](https://github.com/backnotprop/pstack) | **+21%** | +1,014 | 5,896 | Use pstack with claude, codex, pi - Skills and principles for rigorous AI-assisted engin… |
| 20 | [diggerhq/opencomputer](https://github.com/diggerhq/opencomputer) | **+20%** | +338 | 1,988 | An open-source, faster Devin alternative |

## Sustained climbers — long run (2026-06-11 → 2026-12-06, 178d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **604.0** | +107,506 | 332,240 | Shell | 63 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **575.8** | +102,485 | 315,919 | JavaScript | 78 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **475.9** | +84,707 | 216,234 | TypeScript | 71 |
| 4 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **433.4** | +77,149 | 268,082 | Python | 80 |
| 5 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **405.7** | +72,216 | 547,097 | — | 32 |
| 6 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **385.1** | +68,542 | 95,355 | TypeScript | 78 |
| 7 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **380.7** | +67,757 | 158,195 | Python | 96 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **364.1** | +64,818 | 238,298 | — | 16 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **357.8** | +63,697 | 125,475 | TypeScript | 79 |
| 10 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **348.1** | +61,965 | 502,826 | Python | 64 |
| 11 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **345.6** | +61,521 | 172,974 | Shell | 63 |
| 12 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **344.7** | +61,361 | 147,458 | Python | 100 |
| 13 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **340.0** | +60,513 | 158,992 | Rust | 79 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **324.0** | +57,677 | 230,877 | TypeScript | 84 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **306.4** | +54,546 | 204,033 | Python | 49 |
| 16 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **298.9** | +53,200 | 124,715 | Go | 79 |
| 17 | [usestrix/strix](https://github.com/usestrix/strix) | **297.7** | +52,998 | 78,944 | Python | 79 |
| 18 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **296.9** | +52,841 | 567,270 | Markdown | 75 |
| 19 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **276.3** | +49,176 | 119,228 | TypeScript | 77 |
| 20 | [microsoft/markitdown](https://github.com/microsoft/markitdown) | **272.6** | +48,531 | 199,674 | Python | 71 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[obra/superpowers](https://github.com/obra/superpowers)** · 332,240★ · +7,437★ in 13d  
  An agentic skills framework & software development methodology that works.
- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 204,296★ · +6,925★ in 13d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 315,919★ · +6,534★ in 13d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 158,195★ · +5,017★ in 13d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 204,033★ · +4,691★ in 13d  
  Public repository for Agent Skills
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 172,974★ · +3,063★ in 13d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 238,298★ · +3,025★ in 13d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 64,005★ · +1,963★ in 13d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 143,385★ · +927★ in 13d  
  Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 59,336★ · +676★ in 13d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 69,637★ · +289★ in 13d  
  from vibe coding to agentic engineering - practice makes claude perfect

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 156,695★ · +4,308★ in 13d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 121,604★ · +2,346★ in 13d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** · 95,332★ · +1,567★ in 13d  
  Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more.
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 79,502★ · +1,005★ in 13d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 49,565★ · +493★ in 13d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 33,829★ · +320★ in 13d  
  Cognee is the open-source AI memory platform for agents. Give your AI agents persistent long-term memory with small models for free
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,475★ · +259★ in 13d  
  Codebase intelligence for AI and humans: code health scores, auto-generated docs, git analytics, dead code detection, and architectural decisions via MCP.
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,331★ · +214★ in 13d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 14,949★ · +205★ in 13d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,243★ · +151★ in 13d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,750★ · +28★ in 13d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 54,540★ · +1,450★ in 13d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 137,165★ · +1,005★ in 13d  
  LLM inference in C/C++
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 43,885★ · +769★ in 13d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,289★ · +80★ in 13d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 76,171★ · +3,359★ in 13d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 124,715★ · +2,358★ in 13d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 54,540★ · +1,450★ in 13d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 88,711★ · +1,135★ in 13d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 81,456★ · +820★ in 13d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 119,228★ · +3,009★ in 13d  
  The open-source app everyone uses to manage agents at work
- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 268,082★ · +2,475★ in 13d  
  The agent that grows with you
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 158,992★ · +2,367★ in 13d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 26,966★ · +2,190★ in 13d  
  Orchestrate multiple coding agents from desktop and mobile
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 230,877★ · +2,112★ in 13d  
  The open source coding agent.
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 125,475★ · +1,980★ in 13d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 59,016★ · +1,493★ in 13d  
  Shared task board where people and AI coding agents work as teammates. Source-available, self-hostable.
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 158,140★ · +1,345★ in 13d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[openai/codex](https://github.com/openai/codex)** · 137,256★ · +1,026★ in 13d  
  Lightweight coding agent that runs in your terminal
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 94,833★ · +684★ in 13d  
  🙌 OpenHands: AI-Driven Development
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 82,829★ · +510★ in 13d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,105★ · +430★ in 13d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 22,283★ · +278★ in 13d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,313★ · +233★ in 13d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,202★ · +141★ in 13d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 95,355★ · +6,605★ in 13d  
  Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 65,414★ · +3,537★ in 13d  
  DeepTutor: Lifelong Personalized Tutoring. https://deeptutor.info/.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 86,364★ · +1,990★ in 13d  
  Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[usestrix/strix](https://github.com/usestrix/strix)** · 78,944★ · +1,720★ in 13d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 124,620★ · +1,045★ in 13d  
  TradingAgents: Towards Agentic Finance Research
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 122,701★ · +858★ in 13d  
  Browser Use: open source browser agent infrastructure
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 39,577★ · +844★ in 13d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 61,763★ · +565★ in 13d  
  The open-source AI voice studio. Clone, dictate, create.
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,259★ · +273★ in 13d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,472★ · +97★ in 13d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 158,195★ · +5,017★ in 13d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 132,155★ · +3,408★ in 13d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 153,686★ · +2,556★ in 13d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 110,883★ · +1,755★ in 13d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.

## New entrants — newly starred since the last refresh (`2026-12-05`)

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [ant-design/ant-design](https://github.com/ant-design/ant-design) | 100,505 | TypeScript | Classic | An enterprise-class UI design language and React UI library |
| [jesseduffield/lazydocker](https://github.com/jesseduffield/lazydocker) | 53,584 | Go | Mature | The lazier way to manage everything docker |
| [directus/directus](https://github.com/directus/directus) | 38,860 | TypeScript | Classic | The flexible backend for all your projects 🐰 Turn your DB into a headless CMS, admin… |
| [refinedev/refine](https://github.com/refinedev/refine) | 36,114 | TypeScript | Mature | A React Framework for building  internal tools, admin panels, dashboards & B2B apps … |
| [vxcontrol/pentagi](https://github.com/vxcontrol/pentagi) | 35,783 | Go | Mature | Fully autonomous AI Agents system capable of performing complex penetration testing … |
| [wagtail/wagtail](https://github.com/wagtail/wagtail) | 20,813 | Python | Classic | A Django content management system focused on flexibility and user experience |
| [GreyDGL/PentestGPT](https://github.com/GreyDGL/PentestGPT) | 16,758 | Python | Mature | Automated Penetration Testing Agentic Framework Powered by Large Language Models |
| [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | 16,393 | TypeScript | Declining | MCP server to provide Figma layout information to AI coding agents like Cursor |
| [e2b-dev/E2B](https://github.com/e2b-dev/E2B) | 15,150 | Python | Classic | Open-source, secure environment with real-world tools for enterprise-grade agents. |
| [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | 14,196 | Python | Declining | HexStrike AI MCP Agents is an advanced MCP server that lets AI agents (Claude, GPT, … |
| [mealie-recipes/mealie](https://github.com/mealie-recipes/mealie) | 14,093 | Python | Classic | Mealie is a self hosted recipe manager and meal planner with a RestAPI backend and a… |
| [ixartz/Next-js-Boilerplate](https://github.com/ixartz/Next-js-Boilerplate) | 13,106 | TypeScript | Classic | 🚀🎉📚 Nextjs Boilerplate and Starter with App Router and Page Router support, Tailwind… |
| [a-ghorbani/pocketpal-ai](https://github.com/a-ghorbani/pocketpal-ai) | 10,109 | TypeScript | Mature | An app that brings language models directly to your phone. |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 7,677 | Python | Mature | Autonomous Hacking Agent for Red Team |
| [microsoft/agent-governance-toolkit](https://github.com/microsoft/agent-governance-toolkit) | 6,649 | Python | Hot | AI Agent Governance Toolkit — Policy enforcement, zero-trust identity, execution san… |
| [meta-llama/PurpleLlama](https://github.com/meta-llama/PurpleLlama) | 4,504 | Python | Mature | Set of tools to assess and improve LLM security. |
| [samugit83/redamon](https://github.com/samugit83/redamon) | 3,645 | Python | Rising | Open-source, self-hosted AI penetration testing framework: maps your attack surface … |
| [splunk/attack_range](https://github.com/splunk/attack_range) | 2,595 | Python | Mature | A tool that allows you to create vulnerable instrumented local or cloud environments… |
| [perplexityai/SPACE](https://github.com/perplexityai/SPACE) | 2,176 | Rust | Hot | Sandboxed Platform for Agentic Code Execution: pluggable-runtime sandboxes for runni… |
| [msoedov/agentic_security](https://github.com/msoedov/agentic_security) | 2,064 | Python | Mature | Agentic LLM Vulnerability Scanner / AI red teaming kit 🧪 |
| [OWASP/www-project-top-10-for-large-language-model-applications](https://github.com/OWASP/www-project-top-10-for-large-language-model-applications) | 1,524 | Python | Mature | OWASP Top 10 for Large Language Model Apps (Part of the GenAI Security Project) |
| [ThreatDefence/agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) | 1,262 | Python | Hot | Detection rules and IOCs for AI agent attack frameworks: ARTEX, Cairn, PentAGI, HexS… |
| [wagtail/bakerydemo](https://github.com/wagtail/bakerydemo) | 1,092 | Python | Classic | Next generation Wagtail demo, born in Reykjavík |
| [splx-ai/agentic-radar](https://github.com/splx-ai/agentic-radar) | 1,080 | Python | Declining | A security scanner for your LLM agentic workflows |
| [strands-agents/box](https://github.com/strands-agents/box) | 725 | Rust | Hot | Run AI agents in a sandbox that restricts what they can execute, read, write, and re… |
| [chainguard-dev/malcontent](https://github.com/chainguard-dev/malcontent) | 694 | Go | Mature | #supply #chain #attack #detection |
| [cloudnative-pg/charts](https://github.com/cloudnative-pg/charts) | 647 | Go Template | Classic | Official Helm charts for the operator, database clusters and the Barman Cloud plugin… |
| [martian56/redcell](https://github.com/martian56/redcell) | 511 | Python | Hot | AI red-team platform. Autonomous LLM agents run a penetration test end to end inside… |
| [adithyan-ak/AgentHound](https://github.com/adithyan-ak/AgentHound) | 469 | Go | Rising | Offensive security framework for AI agent infrastructure - recon, credential looting… |
| [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) | 462 | JavaScript | Mature | Game-Anything: Play Games. Learn Anything |
| [GreyhavenHQ/greywall](https://github.com/GreyhavenHQ/greywall) | 320 | Go | Declining | Container-free, deny-by-default sandbox for AI coding agents. Kernel-enforced filesy… |
| [LLMSecurity/awesome-agent-skills-security](https://github.com/LLMSecurity/awesome-agent-skills-security) | 303 | — | Hot | 🛡️ A curated list of resources on agent skills security: attacks, defenses, framewor… |
| [JustSteveKing/php-sdk](https://github.com/JustSteveKing/php-sdk) | 216 | PHP | Mature | A robust PHP framework that streamlines building SDKs for third-party APIs. Leverage… |
| [zhuyansen/awesome-humanizer-skills](https://github.com/zhuyansen/awesome-humanizer-skills) | 24 | — | Rising | Humanizer and anti-slop skills: make AI-written text, code and UI read like a person… |
| [RuiyiYang01/mage-alg](https://github.com/RuiyiYang01/mage-alg) | 4 | Python | Declining | — |
| [kaiser-data/awesome-antislop](https://github.com/kaiser-data/awesome-antislop) | 2 | — | Mature | Maintainer-side defenses against AI slop contributions, with what each one doesn't c… |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 178-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [python/cpython](https://github.com/python/cpython) | 26.8 | -39.6 | **-148%** of prior pace | 2d ago | Classic |
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 5.8 | -4.8 | **-82%** of prior pace | 8d ago | Hot |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | 2.1 | -0.5 | **-23%** of prior pace | 9mo ago | Declining |
| [nvm-sh/nvm](https://github.com/nvm-sh/nvm) | 14.6 | -1.6 | **-11%** of prior pace | 3d ago | Classic |
| [wassupjay/n8n-free-templates](https://github.com/wassupjay/n8n-free-templates) | 2.2 | -0.2 | **-7%** of prior pace | 1.3y ago | Abandoned |
| [Njengah/claude-code-cheat-sheet](https://github.com/Njengah/claude-code-cheat-sheet) | 1.5 | -0.1 | **-5%** of prior pace | 6mo ago | Declining |
| [RightNow-AI/picolm](https://github.com/RightNow-AI/picolm) | 3.2 | -0.2 | **-5%** of prior pace | 9mo ago | Declining |
| [microsoft/vscode](https://github.com/microsoft/vscode) | 53.7 | -2.1 | **-4%** of prior pace | 3d ago | Classic |
| [HKUDS/AutoAgent](https://github.com/HKUDS/AutoAgent) | 2.6 | -0.1 | **-3%** of prior pace | 1.1y ago | Abandoned |
| [THUDM/GLM](https://github.com/THUDM/GLM) | 1.1 | 0.0 | **0%** of prior pace | 3.1y ago | Abandoned |
| [microsoft/fara](https://github.com/microsoft/fara) | 4.5 | 0.2 | **3%** of prior pace | 2mo ago | Declining |
| [FareedKhan-dev/all-rl-algorithms](https://github.com/FareedKhan-dev/all-rl-algorithms) | 2.2 | 0.1 | **4%** of prior pace | 20d ago | Mature |
| [visenger/awesome-mlops](https://github.com/visenger/awesome-mlops) | 2.1 | 0.1 | **4%** of prior pace | 2.0y ago | Abandoned |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 1.7 | 0.1 | **5%** of prior pace | 8mo ago | Declining |
| [AnmolSaini16/mapcn](https://github.com/AnmolSaini16/mapcn) | 15.1 | 0.7 | **5%** of prior pace | 5d ago | Rising |

**Left the dataset since `2026-12-05`** (2: archived upstream, renamed or unstarred): `vectara/react-chatbot`, `vectara/vectara-answer`

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **19 of the graph's 49 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 23** (8): `morluto/rea`, `heygen-com/hyperframes`, `debpalash/VoiceStudio`, `erkamyaman/rust-anything`, `Graphify-Labs/graphify`, `kajisho5/ffmpeg-skill`, `JuneYaooo/rea-video`, `xerj-org/xerj`
- **Community 0** (5): `stablyai/orca`, `cathrynlavery/diagram-design`, `Tracer-Cloud/opensre`, `awesome-selfhosted/awesome-selfhosted`, `paperclipai/paperclip`
- **Community 10** (5): `HKUDS/CLI-Anything`, `DietrichGebert/ponytail`, `affaan-m/ECC`, `tt-a1i/archify`, `HKUDS/DeepTutor`
- **Community 21** (4): `sindresorhus/awesome`, `Leonxlnx/taste-skill`, `emilkowalski/skills`, `msitarzewski/agency-agents`
- **Community 12** (2): `firecrawl/firecrawl`, `amosblomqvist/learnharness`
- **Community 19** (2): `pbakaus/impeccable`, `anthropics/skills`
- **Community 17** (2): `janestreet/agent_skills`, `multica-ai/andrej-karpathy-skills`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.435) — topics: ai-agents, claude, claude-code, developer-tools
- `kajisho5/ffmpeg-skill` ⇄ `JuneYaooo/rea-video` (w=0.428) — topics: ffmpeg, subtitles, video-editing, agent-skills; authors: leninworld, ege-arhan
- `erkamyaman/rust-anything` ⇄ `morluto/rea` (w=0.362) — topics: agent-skills, claude-code, mcp, rust; authors: Plastic-time
- `emilkowalski/skills` ⇄ `Leonxlnx/taste-skill` (w=0.308) — topics: agent-skills, claude-code, codex, cursor
- `tt-a1i/archify` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: developer-tools, agent-skills, ai-agents, claude-code
- `pbakaus/impeccable` ⇄ `anthropics/skills` (w=0.200) — topics: agent-skills
- `Leonxlnx/taste-skill` ⇄ `VoltAgent/awesome-design-md` (w=0.111) — topics: design-system, landing-page
- `janestreet/agent_skills` ⇄ `multica-ai/andrej-karpathy-skills` (w=0.050)

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 11
- **TypeScript** — 8
- **JavaScript** — 5
- **—** — 5
- **Rust** — 4
- **Shell** — 3
- **HTML** — 1
- **CSS** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-22, 2026-11-23, 2026-11-30, 2026-12-05, 2026-12-06 (33 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 2,914 · Window: 2026-11-23 → 2026-12-06 (13d) · Snapshot: 2026-12-06T19:52:21.170Z</sub>
