# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 3,192 starred repos (snapshot `2026-12-21T13:48:02.367Z`), cross-referenced with the repo-similarity graph (3,192 nodes / 10,651 edges, 43 communities).
>
> Generated 2026-12-21 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (7d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-12-14` → `2026-12-21` (**7 days**), covering the **3,104 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-12-21` (**193 days**).
- **2,270 repos gained stars** in the recent window, adding **385,697★** between them.
- **88 repos are new to the dataset** since the last refresh (`2026-12-14`) — newly starred, so they have no baseline to diff and are listed separately.
- **14 repos left the dataset** since `2026-12-14` (archived, renamed or unstarred) — see *Cooling off*.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-12-14 → 2026-12-21, 7d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+18,380** | 2625.7 | 201,168 | TypeScript | Hot | very active |
| 2 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | **+8,743** | 1249.0 | 34,801 | Rust | Hot | very active |
| 3 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | **+7,669** | 1095.6 | 21,456 | Python | Hot | very active |
| 4 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+7,367** | 1052.4 | 111,372 | TypeScript | Hot | very active |
| 5 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+7,166** | 1023.7 | 354,312 | Shell | Hot | very active |
| 6 | [morluto/rea](https://github.com/morluto/rea) | **+6,818** | 974.0 | 506,289 | TypeScript | Hot | very active |
| 7 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | **+6,606** | 943.7 | 107,194 | TypeScript | Hot | very active |
| 8 | [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | **+4,743** | 677.6 | 74,636 | HTML | Mature | very active |
| 9 | [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) | **+4,624** | 660.6 | 7,021 | Python | Hot | very active |
| 10 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | **+4,621** | 660.1 | 132,483 | Python | Rising | very active |
| 11 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **+4,398** | 628.3 | 217,549 | JavaScript | Hot | very active |
| 12 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+4,038** | 576.9 | 23,632 | Rust | Hot | very active |
| 13 | [obra/superpowers](https://github.com/obra/superpowers) | **+3,742** | 534.6 | 341,602 | Shell | Mature | active |
| 14 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+3,682** | 526.0 | 67,150 | C++ | Rising | very active |
| 15 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+3,419** | 488.4 | 556,176 | — | Mature | slowing |
| 16 | [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | **+3,319** | 474.1 | 11,118 | Python | Hot | very active |
| 17 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | **+3,282** | 468.9 | 43,551 | JavaScript | Rising | very active |
| 18 | [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) | **+3,165** | 452.1 | 298,205 | TypeScript | Hot | very active |
| 19 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+3,127** | 446.7 | 326,042 | JavaScript | Hot | very active |
| 20 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **+3,040** | 434.3 | 143,588 | — | Rising | active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 7-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) | **+193%** | +4,624 | 7,021 | ACE Music V1 Flash: text to whole songs on your own computer, streamed faster than they … |
| 2 | [DEEIX-AI/Winc](https://github.com/DEEIX-AI/Winc) | **+56%** | +1,979 | 5,482 | winc is a desktop editor built with Rust and CPUI, our own UI toolkit. It starts in abou… |
| 3 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | **+56%** | +7,669 | 21,456 | Autonomous Hacking Agent for Red Team |
| 4 | [erkamyaman/sleepytoken](https://github.com/erkamyaman/sleepytoken) | **+54%** | +846 | 2,401 | Spends your leftover AI tokens while you sleep, turning the ideas in your notes into pro… |
| 5 | [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | **+43%** | +3,319 | 11,118 | f*ck_data_brokers.py is a free, open-source Python script that sends opt-out and deletio… |
| 6 | [future-agi/future-agi](https://github.com/future-agi/future-agi) | **+37%** | +1,006 | 3,717 | Open-source, end-to-end platform for evaluating, observing, and improving LLM and AI age… |
| 7 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | **+34%** | +8,743 | 34,801 | A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headl… |
| 8 | [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) | **+33%** | +453 | 1,840 | — |
| 9 | [warpdotdev/open-factory-spec](https://github.com/warpdotdev/open-factory-spec) | **+31%** | +415 | 1,743 | Open Factory Spec is an open, declarative specification for building software factories. |
| 10 | [jesdga95/basalt](https://github.com/jesdga95/basalt) | **+27%** | +1,929 | 9,018 | Local inference engine optimized for NVIDIA Blackwell |
| 11 | [anomalyco/rune](https://github.com/anomalyco/rune) | **+27%** | +2,853 | 13,503 | Rune: Native UI framework |
| 12 | [QwinkleTee/fastsh](https://github.com/QwinkleTee/fastsh) | **+26%** | +566 | 2,759 | Fast native Windows 10/11 command runner, smart web distiller, and MCP server in a stand… |
| 13 | [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) | **+25%** | +975 | 4,872 | Your app looks AI-generated. Vincent Van Gogh noticed. An agent skill that finds and fix… |
| 14 | [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | **+22%** | +803 | 4,377 | PhysicsNeMo is an open-source framework for researching, implementing, training, and dep… |
| 15 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+21%** | +4,038 | 23,632 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they r… |
| 16 | [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) | **+20%** | +1,437 | 8,793 | Game-Anything: Play Games. Learn Anything |
| 17 | [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | **+19%** | +157 | 969 | Text to vertical video in 160+ styles: AI codes each scene (HTML/SVG/WebGL), renders a 9… |
| 18 | [microsoft/FreeHand](https://github.com/microsoft/FreeHand) | **+19%** | +2,198 | 13,971 | The bitter lesson, applied to agent harnesses: preset workflows help weaker models but h… |
| 19 | [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | **+17%** | +1,027 | 6,994 | Professional Blender 5.3 workflows as Agent Skills for Claude Code, Codex, Gemini CLI, C… |
| 20 | [backnotprop/pstack](https://github.com/backnotprop/pstack) | **+16%** | +1,201 | 8,624 | Use pstack with claude, codex, pi, antigravity - Skills and principles for rigorous AI-a… |

## Sustained climbers — long run (2026-06-11 → 2026-12-21, 193d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **605.5** | +116,868 | 341,602 | Shell | 64 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **583.5** | +112,608 | 326,042 | JavaScript | 79 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **471.7** | +91,034 | 222,561 | TypeScript | 76 |
| 4 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **438.1** | +84,559 | 111,372 | TypeScript | 79 |
| 5 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **435.9** | +84,138 | 275,071 | Python | 75 |
| 6 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **421.2** | +81,295 | 556,176 | — | 30 |
| 7 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **393.1** | +75,871 | 166,309 | Python | 97 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **356.8** | +68,872 | 242,352 | — | 15 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **343.1** | +66,212 | 127,990 | TypeScript | 85 |
| 10 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **340.3** | +65,680 | 177,133 | Shell | 63 |
| 11 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **336.3** | +64,898 | 505,759 | Python | 64 |
| 12 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **334.0** | +64,457 | 162,936 | Rust | 79 |
| 13 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **331.7** | +64,009 | 150,106 | Python | 100 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **320.0** | +61,763 | 234,963 | Rust | 79 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **315.8** | +60,942 | 210,429 | Python | 49 |
| 16 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **292.6** | +56,472 | 127,987 | Go | 78 |
| 17 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **289.5** | +55,869 | 570,298 | Markdown | 77 |
| 18 | [usestrix/strix](https://github.com/usestrix/strix) | **287.6** | +55,512 | 81,458 | Python | 79 |
| 19 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **280.7** | +54,184 | 143,588 | — | 45 |
| 20 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **276.7** | +53,407 | 123,459 | TypeScript | 78 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 74,636★ · +4,743★ in 7d  
  from vibe coding to agentic engineering - practice makes claude perfect
- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 217,549★ · +4,398★ in 7d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[obra/superpowers](https://github.com/obra/superpowers)** · 341,602★ · +3,742★ in 7d  
  An agentic skills framework & software development methodology that works.
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 326,042★ · +3,127★ in 7d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 166,309★ · +2,552★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 210,429★ · +2,352★ in 7d  
  Public repository for Agent Skills
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 177,133★ · +1,639★ in 7d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 145,217★ · +1,189★ in 7d  
  Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 242,352★ · +1,153★ in 7d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 67,299★ · +806★ in 7d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 60,470★ · +432★ in 7d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 163,436★ · +2,484★ in 7d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 123,682★ · +761★ in 7d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 80,637★ · +435★ in 7d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 50,224★ · +206★ in 7d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 34,116★ · +116★ in 7d  
  Cognee is the open-source agent memory SDK. Give your AI agents persistent long-term for free
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 15,148★ · +89★ in 7d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,580★ · +76★ in 7d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,664★ · +61★ in 7d  
  Open source index for coding agents. Up to 99% fewer files opened, plus the callers, tests, history, performance and production errors behind every function.
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,428★ · +56★ in 7d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,793★ · +17★ in 7d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 57,335★ · +952★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 140,068★ · +874★ in 7d  
  LLM inference in C/C++
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 44,529★ · +202★ in 7d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,397★ · +32★ in 7d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 81,392★ · +1,420★ in 7d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 127,987★ · +1,219★ in 7d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 57,335★ · +952★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 90,584★ · +697★ in 7d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 82,420★ · +335★ in 7d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 275,071★ · +2,808★ in 7d  
  The agent that grows with you
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 234,963★ · +1,875★ in 7d  
  The open source coding agent.
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 162,936★ · +1,700★ in 7d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 123,459★ · +1,539★ in 7d  
  The open-source app everyone uses to manage agents at work
- **[openai/codex](https://github.com/openai/codex)** · 139,479★ · +994★ in 7d  
  Coding agent that runs in your terminal
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 127,990★ · +839★ in 7d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 61,170★ · +720★ in 7d  
  The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostable.
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 23,303★ · +698★ in 7d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 159,980★ · +691★ in 7d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 84,866★ · +534★ in 7d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 28,552★ · +493★ in 7d  
  Orchestrate multiple coding agents from desktop and mobile
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 96,001★ · +449★ in 7d  
  🙌 OpenHands: AI-Driven Development
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,671★ · +215★ in 7d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,615★ · +92★ in 7d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,305★ · +32★ in 7d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 111,372★ · +7,367★ in 7d  
  Open-source AI video editor: edit your footage, create and remake any video with Claude Code, Codex or HyperFrames Studio app. Write HTML, render MP4. By HeyGen.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 89,803★ · +1,265★ in 7d  
  Open-source AI job search agent and job finder with a shared map of who's hiring: millions of job postings from tens of thousands of companies. Scores each job 1-5 against your CV, tailors an ATS-friendly resume and cover letter, preps interviews and tracks applications. You press Submit. Runs locally in Claude Code, Codex and other AI CLIs.
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 41,336★ · +1,263★ in 7d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 68,550★ · +1,112★ in 7d  
  DeepTutor: Lifelong Personalized Tutoring. Open-Source Docs: https://deeptutor.info
- **[usestrix/strix](https://github.com/usestrix/strix)** · 81,458★ · +1,004★ in 7d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 126,944★ · +596★ in 7d  
  TradingAgents: Towards Agentic Finance Research
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 124,034★ · +556★ in 7d  
  Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 63,372★ · +530★ in 7d  
  The open-source AI voice studio. Clone, dictate, create.
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,614★ · +118★ in 7d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,596★ · +43★ in 7d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 143,588★ · +3,040★ in 7d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 166,309★ · +2,552★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 156,449★ · +890★ in 7d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 112,985★ · +737★ in 7d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.

## New entrants — newly starred since the last refresh (`2026-12-14`)

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT) | 188,660 | Python | Classic | AutoGPT gives you a team of AI experts for research, content, sales, and operations.… |
| [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | 97,249 | TypeScript | Rising | Graphs that teach > graphs that impress. Turn any code into an interactive knowledge… |
| [spring-projects/spring-framework](https://github.com/spring-projects/spring-framework) | 60,363 | Java | Classic | Spring Framework |
| [pola-rs/polars](https://github.com/pola-rs/polars) | 40,839 | Rust | Classic | Extremely fast Query Engine for DataFrames, written in Rust |
| [preactjs/preact](https://github.com/preactjs/preact) | 39,054 | JavaScript | Classic | ⚛️ Fast 3kB React alternative with the same modern API. Components & Virtual DOM. |
| [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | 37,612 | Python | Hot | The #1 open-source alternative to OpenAI Skydive. Talk, it clicks. Voice + screen ag… |
| [browser-use/video-use](https://github.com/browser-use/video-use) | 32,608 | Python | Declining | Edit videos with coding agents |
| [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios) | 28,059 | Python | Classic | A list of developer portfolios for your inspiration |
| [anthropics/rattle](https://github.com/anthropics/rattle) | 28,026 | Rust | Declining | — |
| [keon/algorithms](https://github.com/keon/algorithms) | 25,597 | Python | Mature | Minimal examples of data structures and algorithms in Python |
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | 24,743 | Python | Hot | AutoClip｜The open-source OpusClip alternative — local-first AI clipping & MCP server… |
| [latent-spaces/brag](https://github.com/latent-spaces/brag) | 24,629 | Python | Hot | You built it. Now brag. Turn the project you just created into a short, shareable la… |
| [blender/blender](https://github.com/blender/blender) | 24,078 | C++ | Classic | Official mirror of Blender |
| [cube-js/cube](https://github.com/cube-js/cube) | 21,729 | Rust | Classic | 📊 Cube Core is open-source semantic layer for AI, BI and embedded analytics |
| [ethereumbook/ethereumbook](https://github.com/ethereumbook/ethereumbook) | 21,555 | — | Mature | Mastering Ethereum: 2nd Edition, by Andreas M. Antonopoulos, Gavin Wood, Carlo Paris… |
| [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 20,524 | TypeScript | Hot | The open-source Claude Motion & CapCut alternative. Turn a reference video into edit… |
| [openbot-hub/openbot](https://github.com/openbot-hub/openbot) | 18,510 | TypeScript | Hot | OpenBot — Run a team of AI agents on your computer. Bring Codex, Claude Code, Gemini… |
| [browserslist/browserslist](https://github.com/browserslist/browserslist) | 13,596 | JavaScript | Classic | 🦔 Share target browsers between different front-end tools, like Autoprefixer, Stylel… |
| [superdesigndev/treg](https://github.com/superdesigndev/treg) | 11,188 | Python | Hot | OpenRouter for agent tools. Join community here: https://discord.gg/6mQYYfFMAn |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | 7,372 | TypeScript | Hot | The Super Game Agent — ship your first $100K game with AI. Unity & Unreal for 20+ co… |
| [simplexai-labs/linger](https://github.com/simplexai-labs/linger) | 7,074 | TypeScript | Hot | Linger is An Open-Source Personal Agent That Runs Fully on Your PC.  We aim to break… |
| [saadkamal/opensky](https://github.com/saadkamal/opensky) | 6,873 | JavaScript | Rising | The best open-source alternative to OpenAI Skydive for macOS, Windows and Linux. Con… |
| [cactus-compute/jacobi](https://github.com/cactus-compute/jacobi) | 6,215 | Rust | Mature | ML framework for Rust via XLA/PJRT for all backends. |
| [DavidHDev/canvas-ui](https://github.com/DavidHDev/canvas-ui) | 6,003 | TypeScript | Rising | A library of creative canvas components. Real HTML with WebGL effects running over i… |
| [dotnet/SkiaSharp](https://github.com/dotnet/SkiaSharp) | 5,668 | C# | Classic | SkiaSharp is a cross-platform 2D graphics API for .NET platforms based on Google's S… |
| [reown-com/appkit](https://github.com/reown-com/appkit) | 5,457 | TypeScript | Classic | The full stack toolkit to build onchain app UX |
| [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 4,824 | Python | Hot | NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser… |
| [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) | 4,769 | HTML | Hot | Recreate the visual styles of 100+ viral YouTube 3D & animation channels (Vox, Kurzg… |
| [autofac/Autofac](https://github.com/autofac/Autofac) | 4,655 | C# | Classic | An addictive .NET IoC container |
| [unitycatalog/unitycatalog](https://github.com/unitycatalog/unitycatalog) | 4,348 | Java | Mature | Open, Multi-modal Catalog for Data & AI |
| [dembrandt/dembrandt](https://github.com/dembrandt/dembrandt) | 4,343 | TypeScript | Hot | Extract any website's design system in one command: DESIGN.md, design tokens, shadcn… |
| [mrnote-ai/MRNote](https://github.com/mrnote-ai/MRNote) | 3,913 | TypeScript | Rising | There can be more than Notion, Miro and Microsoft Office. MRNote is a next-gen AI wo… |
| [diffusionstudio/editor](https://github.com/diffusionstudio/editor) | 3,692 | TypeScript | Rising | The VS Code of video editing, built for agents. |
| [ryanbr/noop](https://github.com/ryanbr/noop) | 3,298 | Swift | Hot | Offline WHOOP companion — pair your strap over Bluetooth, keep all data on your own … |
| [danielwh2/ply2d](https://github.com/danielwh2/ply2d) | 2,989 | TypeScript | Rising | ply2d: zero-WebGL 2.5D pixel-art engine (6.9 KiB gzip), model importers, React compo… |
| [JosssphZhou/poki](https://github.com/JosssphZhou/poki) | 2,881 | Swift | Hot | Poki uses your iPhone like you do. An open-source agent app that runs on your iPhone… |
| [ibm-foundation/AssetOpsBench](https://github.com/ibm-foundation/AssetOpsBench) | 2,624 | Python | Hot | AssetOpsBench - Industry 4.0: A unified benchmark and framework for building, orches… |
| [future-agi/omega](https://github.com/future-agi/omega) | 2,573 | TypeScript | Rising | Next-generation open-source framework for long-running, self-improving autonomous AI… |
| [rune-rs/rune](https://github.com/rune-rs/rune) | 2,525 | Rust | Classic | An embeddable dynamic programming language for Rust. |
| [adrianhajdin/project_professional_portfolio](https://github.com/adrianhajdin/project_professional_portfolio) | 2,084 | JavaScript | Abandoned | This is a code repository for the corresponding YouTube video. In this tutorial we a… |
| _…and 48 more_ | | | | |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 193-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 3.0 | -37.4 | **-1237%** of prior pace | 0d ago | Hot |
| [python/cpython](https://github.com/python/cpython) | 19.3 | -151.1 | **-783%** of prior pace | 0d ago | Classic |
| [microsoft/vscode](https://github.com/microsoft/vscode) | 43.8 | -135.1 | **-309%** of prior pace | 0d ago | Classic |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 1.4 | -2.0 | **-139%** of prior pace | 9mo ago | Declining |
| [torvalds/linux](https://github.com/torvalds/linux) | 110.6 | -69.4 | **-63%** of prior pace | 0d ago | Classic |
| [OpenDCAI/DataFlow](https://github.com/OpenDCAI/DataFlow) | 20.2 | -5.1 | **-26%** of prior pace | 11d ago | Mature |
| [Avaiga/taipy](https://github.com/Avaiga/taipy) | 1.2 | -0.3 | **-25%** of prior pace | 4mo ago | Mature |
| [guidance-ai/guidance](https://github.com/guidance-ai/guidance) | 1.7 | -0.4 | **-25%** of prior pace | 7mo ago | Declining |
| [iii-hq/iii](https://github.com/iii-hq/iii) | 5.4 | -1.0 | **-19%** of prior pace | 0d ago | Hot |
| [russellromney/honker](https://github.com/russellromney/honker) | 1.2 | -0.1 | **-12%** of prior pace | 28d ago | Rising |
| [haotian-liu/LLaVA](https://github.com/haotian-liu/LLaVA) | 1.2 | -0.1 | **-12%** of prior pace | 2.4y ago | Abandoned |
| [andrewyng/context-hub](https://github.com/andrewyng/context-hub) | 2.3 | -0.1 | **-6%** of prior pace | 6mo ago | Declining |
| [allenai/olmocr](https://github.com/allenai/olmocr) | 12.9 | -0.1 | **-1%** of prior pace | 9mo ago | Declining |
| [hexo-ai/sia](https://github.com/hexo-ai/sia) | 5.0 | 0.0 | **0%** of prior pace | 3mo ago | Declining |
| [ethereum/go-ethereum](https://github.com/ethereum/go-ethereum) | 2.0 | 0.0 | **0%** of prior pace | 0d ago | Classic |

**Left the dataset since `2026-12-14`** (14: archived upstream, renamed or unstarred): `AdamStrojek/rust-agentai`, `Egonex-AI/Understand-Anything`, `angel291592/Intent-Router`, `arcadeai-labs/smithery-cli`, `cactus-compute/engine`, `dagger/container-use`, `danielwh2/sprite-stacking`, `ibm-opensource/AssetOpsBench`, `liebridunin1973/meshmuse`, `mono/SkiaSharp`, `nightly-labs/openbot`, `oci-landing-zones/oci-cis-landingzone-quickstart`, `omacom/omarchy-mac`, `spec-kitty/spec-kitty`

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **20 of the graph's 43 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 12** (11): `stablyai/orca`, `wrong-nebula/sculta`, `heygen-com/hyperframes`, `morluto/rea`, `pingdotgg/t3code`, `DietrichGebert/ponytail`, `affaan-m/ECC`, `tt-a1i/archify`, `nextlevelbuilder/ui-ux-pro-max-skill`, `Graphify-Labs/graphify`, `tashfeenahmed/freellmapi`
- **Community 13** (4): `mattpocock/skills`, `magnitudedev/magnitude`, `gary23w/f-ck_data_brokers`, `mksglu/context-mode`
- **Community 22** (3): `ACE-Music/ACE-Music-V1-Flash`, `debpalash/VoiceStudio`, `anomalyco/rune`
- **Community 1** (3): `sindresorhus/awesome`, `Leonxlnx/taste-skill`, `awesome-selfhosted/awesome-selfhosted`
- **Community 24** (2): `NousResearch/hermes-agent`, `yetone/magpie`
- **Community 2** (2): `pbakaus/impeccable`, `anthropics/skills`
- **Community 23** (2): `cursor/plugins`, `KnifeLemon/Filee`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.472) — topics: ai-agents, claude, claude-code, developer-tools; authors: Afloat16
- `yetone/magpie` ⇄ `NousResearch/hermes-agent` (w=0.273) — topics: claude-code, codex, llm, ai-agents
- `tt-a1i/archify` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: developer-tools, agent-skills, ai-agents, claude-code
- `pbakaus/impeccable` ⇄ `anthropics/skills` (w=0.200) — topics: agent-skills

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 12
- **TypeScript** — 8
- **Rust** — 5
- **JavaScript** — 5
- **—** — 4
- **Shell** — 2
- **HTML** — 1
- **C++** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-22, 2026-11-23, 2026-11-30, 2026-12-05, 2026-12-06, 2026-12-07, 2026-12-12, 2026-12-14, 2026-12-21 (37 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 3,104 · Window: 2026-12-14 → 2026-12-21 (7d) · Snapshot: 2026-12-21T13:48:02.367Z</sub>
