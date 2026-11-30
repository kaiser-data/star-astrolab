# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 2,963 starred repos (snapshot `2026-11-30T17:51:18.224Z`), cross-referenced with the repo-similarity graph (2,963 nodes / 9,855 edges, 44 communities).
>
> Generated 2026-11-30 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (7d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-11-23` → `2026-11-30` (**7 days**), covering the **2,919 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-11-30` (**172 days**).
- **2,142 repos gained stars** in the recent window, adding **380,314★** between them.
- **44 repos are new to the dataset** since the last refresh — newly starred, so they have no baseline to diff and are listed separately.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-11-23 → 2026-11-30, 7d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+12,838** | 1834.0 | 146,986 | TypeScript | Hot | very active |
| 2 | [morluto/rea](https://github.com/morluto/rea) | **+9,285** | 1326.4 | 484,469 | TypeScript | Hot | very active |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **+5,941** | 848.7 | 213,567 | TypeScript | Mature | very active |
| 4 | [obra/superpowers](https://github.com/obra/superpowers) | **+5,738** | 819.7 | 330,541 | Shell | Mature | active |
| 5 | [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | **+5,312** | 758.9 | 68,670 | Python | Mature | active |
| 6 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | **+5,256** | 750.9 | 76,037 | HTML | Hot | very active |
| 7 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+5,066** | 723.7 | 336,220 | Shell | Hot | very active |
| 8 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **+4,721** | 674.4 | 202,092 | JavaScript | Hot | very active |
| 9 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+4,459** | 637.0 | 93,209 | TypeScript | Hot | very active |
| 10 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | **+4,315** | 616.4 | 46,217 | Rust | Hot | very active |
| 11 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+4,083** | 583.3 | 313,468 | JavaScript | Hot | very active |
| 12 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **+3,972** | 567.4 | 119,414 | Rust | Hot | very active |
| 13 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+3,870** | 552.9 | 545,376 | — | Mature | slowing |
| 14 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | **+3,779** | 539.9 | 120,798 | Python | Hot | very active |
| 15 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | **+3,521** | 503.0 | 63,446 | CSS | Hot | very active |
| 16 | [NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology) | **+3,490** | 498.6 | 18,069 | Python | Hot | very active |
| 17 | [tashfeenahmed/freellmapi](https://github.com/tashfeenahmed/freellmapi) | **+3,485** | 497.9 | 60,589 | TypeScript | Hot | very active |
| 18 | [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything) | **+3,385** | 483.6 | 11,941 | Rust | Hot | very active |
| 19 | [anthropics/skills](https://github.com/anthropics/skills) | **+3,352** | 478.9 | 202,694 | Python | Mature | active |
| 20 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | **+3,208** | 458.3 | 289,188 | TypeScript | Hot | very active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 7-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) | **+128%** | +1,640 | 2,922 | 20 AI testers on 20 different phones, in parallel, on GitHub's free runners: Claude Code… |
| 2 | [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | **+76%** | +2,188 | 5,073 | Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot fun… |
| 3 | [sybil-solutions/inference-optimisation-skill](https://github.com/sybil-solutions/inference-optimisation-skill) | **+44%** | +919 | 2,992 | Agent skill for hill-climbing local LLM serving speed (decode, speculative decoding, pre… |
| 4 | [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything) | **+40%** | +3,385 | 11,941 | Rewrite your app in Rust, piece by piece, checked against the original at every step. Wo… |
| 5 | [iamajmeena/neonclipping](https://github.com/iamajmeena/neonclipping) | **+38%** | +864 | 3,126 | Paste a link, get captioned 9:16 clips in ~2 min. Free, local, open-source clipping engi… |
| 6 | [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | **+28%** | +2,859 | 12,942 | Local video editor for coding agents: 42 FFmpeg tools with a machine-readable contract a… |
| 7 | [zzet/gortex](https://github.com/zzet/gortex) | **+26%** | +545 | 2,641 | High-performance code-intelligence engine for AI agents and IDE, supports 257 languages,… |
| 8 | [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | **+24%** | +574 | 2,925 | A Claude Code skill that reverse-engineers any animation frame by frame, then proves the… |
| 9 | [NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology) | **+24%** | +3,490 | 18,069 | Auto Ontology is a Python framework for building semantic, graph-based reasoning layers … |
| 10 | [amosblomqvist/learnharness](https://github.com/amosblomqvist/learnharness) | **+22%** | +2,459 | 13,856 | Agent harness for learning difficult things. |
| 11 | [vercel-labs/ui](https://github.com/vercel-labs/ui) | **+21%** | +1,426 | 8,108 | A library of behaviors for agents to build and drive the next generation of user interfa… |
| 12 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | **+19%** | +2,429 | 14,986 | Reverse-engineer any video, shot by shot: filmed, AI-generated or coded, and how to rema… |
| 13 | [punkpeye/awesome-remote-mcp-servers](https://github.com/punkpeye/awesome-remote-mcp-servers) | **+17%** | +645 | 4,509 | A collection of remote MCP servers. |
| 14 | [zadescoxp/calibrain-harness](https://github.com/zadescoxp/calibrain-harness) | **+16%** | +80 | 591 | Calibrain Harness: a forward-testing harness for trading crypto perpetuals with fast cla… |
| 15 | [WordPress/openverse](https://github.com/WordPress/openverse) | **+16%** | +121 | 894 | Openverse is a search engine for openly-licensed media. This monorepo includes all appli… |
| 16 | [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | **+15%** | +2,242 | 16,938 | The open-source agent for CI/CD reliability. |
| 17 | [haydenschmitty/floorplan](https://github.com/haydenschmitty/floorplan) | **+15%** | +950 | 7,342 | See how your app actually fits together. An interactive, plain-English map of your codeb… |
| 18 | [aws/context-ontology-accelerator](https://github.com/aws/context-ontology-accelerator) | **+15%** | +177 | 1,394 | An open-source, ontology-based semantic context accelerator that enables AI agents to ma… |
| 19 | [anomalyco/rune](https://github.com/anomalyco/rune) | **+14%** | +1,103 | 8,961 | Rune: Native UI framework |
| 20 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+14%** | +1,112 | 9,303 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they r… |

## Sustained climbers — long run (2026-06-11 → 2026-11-30, 172d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **615.2** | +105,807 | 330,541 | Shell | 64 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **581.6** | +100,034 | 313,468 | JavaScript | 79 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **477.0** | +82,040 | 213,567 | TypeScript | 79 |
| 4 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **443.5** | +76,281 | 267,214 | Python | 80 |
| 5 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **409.9** | +70,495 | 545,376 | — | 39 |
| 6 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **386.0** | +66,396 | 93,209 | TypeScript | 78 |
| 7 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **382.8** | +65,841 | 156,279 | Python | 96 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **372.0** | +63,977 | 237,457 | — | 16 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **366.9** | +63,104 | 124,882 | TypeScript | 80 |
| 10 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **356.8** | +61,370 | 502,231 | Python | 64 |
| 11 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **353.3** | +60,770 | 172,223 | Shell | 61 |
| 12 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **353.2** | +60,757 | 146,854 | Python | 100 |
| 13 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **347.3** | +59,736 | 158,215 | Rust | 79 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **331.4** | +56,996 | 230,196 | TypeScript | 84 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **309.3** | +53,207 | 202,694 | Python | 48 |
| 16 | [usestrix/strix](https://github.com/usestrix/strix) | **304.9** | +52,445 | 78,391 | Python | 80 |
| 17 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **304.6** | +52,398 | 123,913 | Go | 79 |
| 18 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **303.0** | +52,121 | 566,550 | Markdown | 76 |
| 19 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **281.2** | +48,369 | 118,421 | TypeScript | 73 |
| 20 | [microsoft/markitdown](https://github.com/microsoft/markitdown) | **278.9** | +47,971 | 199,114 | Python | 87 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[obra/superpowers](https://github.com/obra/superpowers)** · 330,541★ · +5,738★ in 7d  
  An agentic skills framework & software development methodology that works.
- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 202,092★ · +4,721★ in 7d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 313,468★ · +4,083★ in 7d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 202,694★ · +3,352★ in 7d  
  Public repository for Agent Skills
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 156,279★ · +3,101★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 172,223★ · +2,312★ in 7d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 237,457★ · +2,184★ in 7d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 63,125★ · +1,083★ in 7d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 143,093★ · +635★ in 7d  
  Use Garry Tan's exact Claude Code setup: 23 opinionated tools that serve as CEO, Designer, Eng Manager, Release Manager, Doc Engineer, and QA
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 59,101★ · +441★ in 7d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 69,535★ · +187★ in 7d  
  from vibe coding to agentic engineering - practice makes claude perfect

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 155,348★ · +2,961★ in 7d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 120,825★ · +1,567★ in 7d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** · 94,991★ · +1,226★ in 7d  
  Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more.
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 79,251★ · +754★ in 7d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 49,376★ · +304★ in 7d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 33,744★ · +235★ in 7d  
  Cognee is the open-source AI memory platform for agents. Give your AI agents persistent long-term memory with small models for free
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,386★ · +170★ in 7d  
  Codebase intelligence for AI and humans: code health scores, auto-generated docs, git analytics, dead code detection, and architectural decisions via MCP.
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 14,909★ · +165★ in 7d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,280★ · +163★ in 7d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,187★ · +95★ in 7d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,747★ · +25★ in 7d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 54,098★ · +1,008★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 136,752★ · +592★ in 7d  
  LLM inference in C/C++
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 43,699★ · +583★ in 7d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,260★ · +51★ in 7d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 74,671★ · +1,859★ in 7d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 123,913★ · +1,556★ in 7d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 54,098★ · +1,008★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 88,313★ · +737★ in 7d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 81,196★ · +560★ in 7d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 118,421★ · +2,202★ in 7d  
  The open-source app everyone uses to manage agents at work
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 26,408★ · +1,632★ in 7d  
  Orchestrate multiple coding agents from desktop and mobile
- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 267,214★ · +1,607★ in 7d  
  The agent that grows with you
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 158,215★ · +1,590★ in 7d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 230,196★ · +1,431★ in 7d  
  The open source coding agent.
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 124,882★ · +1,387★ in 7d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 58,497★ · +974★ in 7d  
  Shared task board where people and AI coding agents work as teammates. Source-available, self-hostable.
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 157,615★ · +820★ in 7d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[openai/codex](https://github.com/openai/codex)** · 136,887★ · +657★ in 7d  
  Lightweight coding agent that runs in your terminal
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 94,620★ · +471★ in 7d  
  🙌 OpenHands: AI-Driven Development
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 82,698★ · +379★ in 7d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,000★ · +325★ in 7d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 22,176★ · +171★ in 7d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,229★ · +149★ in 7d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,124★ · +63★ in 7d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 93,209★ · +4,459★ in 7d  
  Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 64,519★ · +2,642★ in 7d  
  DeepTutor: Lifelong Personalized Tutoring. https://deeptutor.info/.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 85,712★ · +1,338★ in 7d  
  Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[usestrix/strix](https://github.com/usestrix/strix)** · 78,391★ · +1,167★ in 7d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 124,208★ · +633★ in 7d  
  TradingAgents: Towards Agentic Finance Research
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 39,364★ · +631★ in 7d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 122,404★ · +561★ in 7d  
  Browser Use: open source browser agent infrastructure
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 61,597★ · +399★ in 7d  
  The open-source AI voice studio. Clone, dictate, create.
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,155★ · +169★ in 7d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,437★ · +62★ in 7d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 156,279★ · +3,101★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 153,098★ · +1,968★ in 7d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 110,361★ · +1,233★ in 7d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.
- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 129,962★ · +1,215★ in 7d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.

## New entrants — newly starred since the last refresh

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [obsproject/obs-studio](https://github.com/obsproject/obs-studio) | 80,296 | C | Classic | OBS Studio - Free and open source software for live streaming and screen recording |
| [Semantic-Org/Semantic-UI](https://github.com/Semantic-Org/Semantic-UI) | 50,988 | JavaScript | Abandoned | Semantic is a UI component framework based around useful principles from natural lan… |
| [mifi/lossless-cut](https://github.com/mifi/lossless-cut) | 46,559 | TypeScript | Classic | The swiss army knife of lossless video/audio editing |
| [openai/symphony](https://github.com/openai/symphony) | 28,225 | Elixir | Declining | Symphony turns project work into isolated, autonomous implementation runs, allowing … |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | 27,772 | Python | Declining | Specification and documentation for Agent Skills |
| [a2aproject/A2A](https://github.com/a2aproject/A2A) | 26,755 | Shell | Hot | Agent2Agent (A2A) is an open protocol enabling communication and interoperability be… |
| [temporalio/temporal](https://github.com/temporalio/temporal) | 24,785 | Go | Classic | Temporal service |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | 15,327 | Python | Declining | The most powerful local music generation model that outperforms almost all commercia… |
| [Zulko/moviepy](https://github.com/Zulko/moviepy) | 15,243 | Python | Mature | Video editing with Python |
| [humanlayer/humanlayer](https://github.com/humanlayer/humanlayer) | 12,979 | TypeScript | Mature | The best way to get AI coding agents to solve hard problems in complex codebases. |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 9,608 | Shell | Hot | Avoid common App Store and Google Play rejections. Open playbook and pre-submission … |
| [anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python) | 8,673 | Python | Hot | — |
| [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | 8,371 | Go | Mature | 🪓 An orchestration engine for background tasks, AI agents, and durable workflows |
| [Orkas-AI/Orkas](https://github.com/Orkas-AI/Orkas) | 8,144 | JavaScript | Hot | Orkas is an open-source (MIT), local-first AI team for your desktop: a Commander tur… |
| [kyegomez/swarms](https://github.com/kyegomez/swarms) | 7,407 | Python | Classic | The Enterprise-Grade Multi-Agent Orchestration Framework. Website: https://swarms.ai |
| [kijai/ComfyUI-WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper) | 6,841 | Python | Declining | — |
| [wiltodelta/remove-ai-watermarks](https://github.com/wiltodelta/remove-ai-watermarks) | 6,595 | Python | Rising | Remove visible and invisible AI watermarks from images and video, clean supported au… |
| [inngest/inngest](https://github.com/inngest/inngest) | 6,089 | Go | Classic | The leading workflow orchestration platform.  Run stateful step functions and AI wor… |
| [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | 5,704 | Python | Classic | :movie_camera: Python and OpenCV-based scene cut/transition detection program & libr… |
| [restatedev/restate](https://github.com/restatedev/restate) | 4,758 | Rust | Classic | Restate is the platform for building resilient applications that tolerate all infras… |
| [Lightricks/ComfyUI-LTXVideo](https://github.com/Lightricks/ComfyUI-LTXVideo) | 4,295 | Python | Mature | LTX-Video Support for ComfyUI |
| [snyk/agent-scan](https://github.com/snyk/agent-scan) | 3,292 | Python | Hot | Security scanner for AI agents, MCP servers and agent skills. |
| [sarpstar/cinecode](https://github.com/sarpstar/cinecode) | 3,281 | Python | Mature | Films made with code. Short films, long YouTube videos, ads, explainers and music vi… |
| [cisco-ai-defense/skill-scanner](https://github.com/cisco-ai-defense/skill-scanner) | 2,785 | Python | Hot | Security Scanner for Agent Skills |
| [D-Ogi/WatermarkRemover-AI](https://github.com/D-Ogi/WatermarkRemover-AI) | 2,184 | Python | Mature | AI-Powered Watermark Remover using Florence-2 and LaMA: Remove watermarks from image… |
| [coder/xum](https://github.com/coder/xum) | 2,083 | TypeScript | Hot | A desktop app for isolated, parallel agentic development |
| [benchflow-ai/skillsbench](https://github.com/benchflow-ai/skillsbench) | 1,940 | PDDL | Declining | SkillsBench evaluates how well skills work and how effective agents are at using the… |
| [veedstudio/open-edit](https://github.com/veedstudio/open-edit) | 1,867 | TypeScript | Rising | Open-source, agent-driven editing pipeline: create subtitles, motion graphics, slide… |
| [universal-tool-calling-protocol/code-mode](https://github.com/universal-tool-calling-protocol/code-mode) | 1,740 | TypeScript | Declining | 🔌 Plug-and-play library to enable agents to call MCP and UTCP tools via code executi… |
| [dbos-inc/dbos-transact-py](https://github.com/dbos-inc/dbos-transact-py) | 1,709 | Python | Mature | Database-Backed Durable Python Workflows |
| [erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything) | 915 | Rust | Hot | Find the holes before someone else does. A security reviewer for your code and your … |
| [huggingface/upskill](https://github.com/huggingface/upskill) | 773 | Python | Declining | Generate and evaluate agent skills for code agents like Claude Code, Open Code, Open… |
| [microsoft/agent-framework-go](https://github.com/microsoft/agent-framework-go) | 716 | Go | Hot | A framework for building, orchestrating and deploying AI agents and multi-agent work… |
| [databrickslabs/ontobricks](https://github.com/databrickslabs/ontobricks) | 587 | Python | Hot | A Context Factory that transforms Unity Catalog tables into a trusted, certified con… |
| [Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm) | 471 | Go | Rising | Named Tmux Manager: a Go control plane to spawn, tile, and coordinate multiple AI co… |
| [NVIDIA/kumo-engine](https://github.com/NVIDIA/kumo-engine) | 465 | Python | Hot | Kumo Engine is an accelerator for context generation over structured data, designed … |
| [Orkas-AI/Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | 430 | TypeScript | Hot | AI video editor for coding agents: Claude Code, Codex or Cursor edits your footage, … |
| [Autumn-27/Norma](https://github.com/Autumn-27/Norma) | 282 | Go | Hot | — |
| [NVIDIA/auto-ontology-eval](https://github.com/NVIDIA/auto-ontology-eval) | 215 | Python | Hot | LLM-powered Text-to-SQL evaluation toolkit: schema ingestion, retrieval eval, and st… |
| [idealo/mcp-server-guide](https://github.com/idealo/mcp-server-guide) | 34 | — | Declining | Search products, compare prices, and discover deals across 6 European markets (DE, U… |
| _…and 4 more_ | | | | |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 172-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [axios/axios](https://github.com/axios/axios) | 2.2 | -5.3 | **-244%** of prior pace | 0d ago | Classic |
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 6.1 | -5.4 | **-89%** of prior pace | 2d ago | Hot |
| [nvm-sh/nvm](https://github.com/nvm-sh/nvm) | 14.7 | -12.9 | **-87%** of prior pace | 0d ago | Mature |
| [ZHZisZZ/dllm](https://github.com/ZHZisZZ/dllm) | 1.0 | -0.6 | **-56%** of prior pace | 4mo ago | Declining |
| [Njengah/claude-code-cheat-sheet](https://github.com/Njengah/claude-code-cheat-sheet) | 1.5 | -0.3 | **-19%** of prior pace | 6mo ago | Declining |
| [nearai/ironclaw](https://github.com/nearai/ironclaw) | 1.6 | -0.3 | **-18%** of prior pace | 21d ago | Rising |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | 2.2 | -0.1 | **-7%** of prior pace | 9mo ago | Declining |
| [nguyenphutrong/quotio](https://github.com/nguyenphutrong/quotio) | 2.6 | -0.1 | **-5%** of prior pace | 4d ago | Hot |
| [blockscout/blockscout](https://github.com/blockscout/blockscout) | 1.3 | 0.0 | **0%** of prior pace | 0d ago | Classic |
| [microsoft/fara](https://github.com/microsoft/fara) | 4.6 | 0.0 | **0%** of prior pace | 2mo ago | Declining |
| [andrewyng/context-hub](https://github.com/andrewyng/context-hub) | 2.6 | 0.0 | **0%** of prior pace | 6mo ago | Declining |
| [FareedKhan-dev/all-rl-algorithms](https://github.com/FareedKhan-dev/all-rl-algorithms) | 2.2 | 0.0 | **0%** of prior pace | 14d ago | Mature |
| [illuin-tech/colpali](https://github.com/illuin-tech/colpali) | 1.1 | 0.0 | **0%** of prior pace | 2mo ago | Mature |
| [KalyanKS-NLP/llm-engineer-toolkit](https://github.com/KalyanKS-NLP/llm-engineer-toolkit) | 4.1 | 0.0 | **0%** of prior pace | 1mo ago | Mature |
| [memvid/memvid](https://github.com/memvid/memvid) | 10.5 | 0.3 | **3%** of prior pace | 4mo ago | Declining |

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **16 of the graph's 44 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 4** (12): `cathrynlavery/diagram-design`, `DietrichGebert/ponytail`, `heygen-com/hyperframes`, `affaan-m/ECC`, `nextlevelbuilder/ui-ux-pro-max-skill`, `Leonxlnx/taste-skill`, `Graphify-Labs/graphify`, `xerj-org/xerj`, `tt-a1i/archify`, `emilkowalski/skills`, `msitarzewski/agency-agents`, `paperclipai/paperclip`
- **Community 20** (4): `mattpocock/skills`, `pbakaus/impeccable`, `kajisho5/ffmpeg-skill`, `JuneYaooo/rea-video`
- **Community 10** (3): `stablyai/orca`, `awesome-selfhosted/awesome-selfhosted`, `github/spec-kit`
- **Community 22** (3): `morluto/rea`, `firecrawl/firecrawl`, `D4Vinci/Scrapling`
- **Community 23** (3): `sindresorhus/awesome`, `deepseek-ai/deepseek-harness`, `Niko1221/Strata`
- **Community 7** (3): `tashfeenahmed/freellmapi`, `erkamyaman/rust-anything`, `EL4CTEO/fast-anything`
- **Community 19** (2): `obra/superpowers`, `cloudflare/security-audit-skill`
- **Community 16** (2): `HKUDS/CLI-Anything`, `HKUDS/DeepTutor`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.435) — topics: ai-agents, claude, claude-code, developer-tools
- `EL4CTEO/fast-anything` ⇄ `erkamyaman/rust-anything` (w=0.429) — topics: agent-skills, claude-code, codex, ffi
- `kajisho5/ffmpeg-skill` ⇄ `JuneYaooo/rea-video` (w=0.349) — topics: ffmpeg, subtitles, video-editing, agent-skills; authors: ege-arhan
- `erkamyaman/rust-anything` ⇄ `morluto/rea` (w=0.337) — topics: agent-skills, claude-code, mcp, rust; authors: XiaoBinGan
- `emilkowalski/skills` ⇄ `Leonxlnx/taste-skill` (w=0.308) — topics: agent-skills, claude-code, codex, cursor
- `emilkowalski/skills` ⇄ `cathrynlavery/diagram-design` (w=0.273) — topics: agent-skills, claude-code, codex
- `D4Vinci/Scrapling` ⇄ `firecrawl/firecrawl` (w=0.258) — topics: crawler, scraping, web-scraper, web-scraping
- `tt-a1i/archify` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: developer-tools, agent-skills, ai-agents, claude-code
- `kajisho5/ffmpeg-skill` ⇄ `erkamyaman/rust-anything` (w=0.248) — topics: agent-skills, claude-code, codex, mcp; authors: ege-arhan
- `morluto/rea` ⇄ `heygen-com/hyperframes` (w=0.226) — topics: mcp, agent-skills, claude-code, typescript

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 12
- **TypeScript** — 8
- **JavaScript** — 5
- **Rust** — 5
- **Shell** — 3
- **—** — 3
- **HTML** — 1
- **CSS** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-23, 2026-11-30 (30 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 2,919 · Window: 2026-11-23 → 2026-11-30 (7d) · Snapshot: 2026-11-30T17:51:18.224Z</sub>
