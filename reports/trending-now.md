# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (7d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-12-21` → `2026-12-28` (**7 days**), covering the **3,184 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-12-28` (**200 days**).
- **2,330 repos gained stars** in the recent window, adding **446,907★** between them.
- **288 repos are new to the dataset** since the last refresh (`2026-12-21`) — newly starred, so they have no baseline to diff and are listed separately.
- **8 repos left the dataset** since `2026-12-21` (archived, renamed or unstarred) — see *Cooling off*.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-12-21 → 2026-12-28, 7d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+18,099** | 2585.6 | 219,267 | TypeScript | Hot | very active |
| 2 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | **+9,075** | 1296.4 | 13,899 | Python | Hot | very active |
| 3 | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | **+8,365** | 1195.0 | 45,977 | Python | Hot | very active |
| 4 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **+8,121** | 1160.1 | 174,430 | Python | Hot | very active |
| 5 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | **+7,815** | 1116.4 | 115,009 | TypeScript | Hot | very active |
| 6 | [morluto/rea](https://github.com/morluto/rea) | **+7,299** | 1042.7 | 513,588 | TypeScript | Rising | very active |
| 7 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | **+6,168** | 881.1 | 40,969 | Rust | Rising | very active |
| 8 | [anthropics/rattle](https://github.com/anthropics/rattle) | **+5,982** | 854.6 | 34,008 | Rust | Declining | active |
| 9 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | **+5,590** | 798.6 | 27,046 | Python | Hot | very active |
| 10 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+4,760** | 680.0 | 359,072 | Shell | Hot | very active |
| 11 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+4,756** | 679.4 | 330,798 | JavaScript | Hot | very active |
| 12 | [HeyPuter/everything](https://github.com/HeyPuter/everything) | **+4,582** | 654.6 | 15,848 | JavaScript | Rising | very active |
| 13 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | **+4,484** | 640.6 | 136,967 | Python | Hot | very active |
| 14 | [future-agi/omega](https://github.com/future-agi/omega) | **+4,476** | 639.4 | 7,049 | TypeScript | Rising | very active |
| 15 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+4,070** | 581.4 | 115,442 | TypeScript | Hot | very active |
| 16 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **+4,050** | 578.6 | 147,638 | — | Rising | active |
| 17 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+3,756** | 536.6 | 559,932 | — | Mature | slowing |
| 18 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+3,582** | 511.7 | 70,732 | C++ | Hot | very active |
| 19 | [future-agi/future-agi](https://github.com/future-agi/future-agi) | **+3,548** | 506.9 | 7,265 | Python | Hot | very active |
| 20 | [h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura) | **+3,478** | 496.9 | 45,814 | Rust | Rising | very active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 7-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | **+188%** | +9,075 | 13,899 | NVIDIA Open Computer Agent (NOCA): a computer-use agent and CLI for desktop, browser, an… |
| 2 | [future-agi/omega](https://github.com/future-agi/omega) | **+174%** | +4,476 | 7,049 | Next-generation open-source framework for long-running, self-improving autonomous AI age… |
| 3 | [future-agi/future-agi](https://github.com/future-agi/future-agi) | **+95%** | +3,548 | 7,265 | Open-source, end-to-end platform for evaluating, observing, and improving LLM and AI age… |
| 4 | [HyunSeob/droidpod](https://github.com/HyunSeob/droidpod) | **+57%** | +396 | 1,086 | Give your AI agent a real phone. Turn a spare Android into a remote MCP server — one APK… |
| 5 | [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) | **+54%** | +2,559 | 7,328 | Recreate the visual styles of 100+ viral YouTube 3D & animation channels (Vox, Kurzgesag… |
| 6 | [TiElixir/blender-anything](https://github.com/TiElixir/blender-anything) | **+50%** | +889 | 2,666 | Film a place on your phone, get it back in Blender at real size. An agent skill that mea… |
| 7 | [sherwinvishesh/clara](https://github.com/sherwinvishesh/clara) | **+45%** | +487 | 1,559 | Project management for software teams that work with coding agents. The board is Markdow… |
| 8 | [nexu-io/opentv](https://github.com/nexu-io/opentv) | **+44%** | +840 | 2,764 | 🎬 Open-source Higgsfield & LibTV alternative — 200+ viral short drama & motion comic tem… |
| 9 | [DEEIX-AI/Winc](https://github.com/DEEIX-AI/Winc) | **+41%** | +2,244 | 7,726 | winc is a desktop editor built with Rust and CPUI, our own UI toolkit. It starts in abou… |
| 10 | [HeyPuter/everything](https://github.com/HeyPuter/everything) | **+41%** | +4,582 | 15,848 | We're rebuilding and open-sourcing the world’s software from scratch. |
| 11 | [Prithvi-Web/cinematic-city-blender](https://github.com/Prithvi-Web/cinematic-city-blender) | **+37%** | +169 | 632 | A 10 second 8K film of Manhattan, built entirely with code in Blender. With the full gui… |
| 12 | [saadkamal/opensky](https://github.com/saadkamal/opensky) | **+36%** | +2,498 | 9,371 | The best open-source alternative to OpenAI Skydive for macOS, Windows and Linux. Control… |
| 13 | [lucid-softworks/lumen](https://github.com/lucid-softworks/lumen) | **+29%** | +153 | 673 | A from-scratch JavaScript engine in Rust — std only, zero deps, three tiers incl. an ARM… |
| 14 | [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive) | **+28%** | +154 | 702 | The #1 fully local, free and open source alternative to OpenAI Skydive. Talk to your com… |
| 15 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | **+26%** | +5,590 | 27,046 | Autonomous Hacking Agent for Red Team |
| 16 | [microsoft/Agensh](https://github.com/microsoft/Agensh) | **+24%** | +424 | 2,211 | Multiagent Intelligence at Scale |
| 17 | [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | **+23%** | +2,519 | 13,637 | f*ck_data_brokers.py is a free, open-source Python script that sends opt-out and deletio… |
| 18 | [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall) | **+22%** | +8,365 | 45,977 | The #1 open-source alternative to OpenAI Skydive. Talk, it clicks. Voice + screen agent … |
| 19 | [anthropics/rattle](https://github.com/anthropics/rattle) | **+21%** | +5,982 | 34,008 | — |
| 20 | [erkamyaman/sleepytoken](https://github.com/erkamyaman/sleepytoken) | **+21%** | +500 | 2,901 | Spends your leftover AI tokens while you sleep, turning the ideas in your notes into pro… |

## Sustained climbers — long run (2026-06-11 → 2026-12-28, 200d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **600.5** | +120,093 | 344,827 | Shell | 63 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **586.8** | +117,364 | 330,798 | JavaScript | 84 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **466.7** | +93,339 | 224,866 | TypeScript | 81 |
| 4 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **443.1** | +88,629 | 115,442 | TypeScript | 79 |
| 5 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **429.7** | +85,936 | 276,869 | Python | 75 |
| 6 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **425.3** | +85,051 | 559,932 | — | 30 |
| 7 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **420.0** | +83,992 | 174,430 | Python | 97 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **350.5** | +70,105 | 243,585 | — | 14 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **342.0** | +68,391 | 130,169 | TypeScript | 80 |
| 10 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **335.7** | +67,141 | 178,594 | Shell | 63 |
| 11 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **330.9** | +66,187 | 164,666 | Rust | 79 |
| 12 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **329.7** | +65,943 | 506,804 | Python | 64 |
| 13 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **325.2** | +65,047 | 151,144 | Python | 85 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **319.6** | +63,926 | 237,126 | Rust | 84 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **317.7** | +63,539 | 213,026 | Python | 48 |
| 16 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **291.2** | +58,234 | 147,638 | — | 46 |
| 17 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **288.2** | +57,638 | 129,153 | Go | 78 |
| 18 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **286.5** | +57,299 | 571,728 | Markdown | 77 |
| 19 | [usestrix/strix](https://github.com/usestrix/strix) | **284.9** | +56,974 | 82,920 | Python | 79 |
| 20 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **274.5** | +54,892 | 124,944 | TypeScript | 73 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 174,430★ · +8,121★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 330,798★ · +4,756★ in 7d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 220,931★ · +3,382★ in 7d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[obra/superpowers](https://github.com/obra/superpowers)** · 344,827★ · +3,225★ in 7d  
  An agentic skills framework & software development methodology that works.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 213,026★ · +2,597★ in 7d  
  Public repository for Agent Skills
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 76,584★ · +1,948★ in 7d  
  from vibe coding to agentic engineering - practice makes claude perfect
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 178,594★ · +1,461★ in 7d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 243,585★ · +1,233★ in 7d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 146,165★ · +948★ in 7d  
  Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 68,033★ · +734★ in 7d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 60,955★ · +485★ in 7d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 165,841★ · +2,405★ in 7d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything)** · 98,033★ · +784★ in 7d  
  Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more.
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 81,357★ · +720★ in 7d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 124,399★ · +717★ in 7d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 50,432★ · +208★ in 7d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,722★ · +142★ in 7d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 34,249★ · +133★ in 7d  
  Cognee: AI Memory for Agents
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,491★ · +63★ in 7d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 15,201★ · +53★ in 7d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,712★ · +48★ in 7d  
  More than a code graph - an open source index that joins your code to its past bugs, related changes, team decisions and production errors. For Claude Code, Codex, Cursor and any MCP client. Runs locally.
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,802★ · +9★ in 7d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 141,051★ · +983★ in 7d  
  LLM inference in C/C++
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 57,865★ · +530★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 44,676★ · +147★ in 7d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,436★ · +39★ in 7d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 129,153★ · +1,166★ in 7d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 82,496★ · +1,104★ in 7d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 91,479★ · +895★ in 7d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 57,865★ · +530★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 82,693★ · +273★ in 7d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 130,169★ · +2,179★ in 7d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 237,126★ · +2,163★ in 7d  
  The open source coding agent.
- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 276,869★ · +1,798★ in 7d  
  The agent that grows with you
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 164,666★ · +1,730★ in 7d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 124,944★ · +1,485★ in 7d  
  The open-source app everyone uses to manage agents at work
- **[openai/codex](https://github.com/openai/codex)** · 140,401★ · +922★ in 7d  
  Coding agent that runs in your terminal
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 62,081★ · +911★ in 7d  
  The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostable.
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 24,202★ · +899★ in 7d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 160,783★ · +803★ in 7d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 85,517★ · +651★ in 7d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 96,583★ · +582★ in 7d  
  🙌 OpenHands: AI-Driven Development
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 29,103★ · +551★ in 7d  
  Orchestrate multiple coding agents from desktop and mobile
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,981★ · +310★ in 7d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,655★ · +40★ in 7d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,333★ · +28★ in 7d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 115,442★ · +4,070★ in 7d  
  Open-source AI video editor: edit your footage, create and remake any video with Claude Code, Codex or HyperFrames Studio app. Write HTML, render MP4. By HeyGen.
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 44,503★ · +3,167★ in 7d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 91,266★ · +1,463★ in 7d  
  Open-source AI job search agent and job finder with a shared map of who's hiring: millions of job postings from tens of thousands of companies. Scores each job 1-5 against your CV, tailors an ATS-friendly resume and cover letter, preps interviews and tracks applications. You press Submit. Runs locally in Claude Code, Codex and other AI CLIs.
- **[usestrix/strix](https://github.com/usestrix/strix)** · 82,920★ · +1,462★ in 7d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 69,642★ · +1,092★ in 7d  
  DeepTutor: Lifelong Personalized Tutoring. Open-Source Home: https://deeptutor.info
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 127,656★ · +712★ in 7d  
  TradingAgents: Towards Agentic Finance Research
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 63,947★ · +575★ in 7d  
  The open-source AI voice studio. Clone, dictate, create.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 124,561★ · +527★ in 7d  
  Stealth browser infrastructure for AI agents.
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,805★ · +191★ in 7d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,650★ · +54★ in 7d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 174,430★ · +8,121★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 147,638★ · +4,050★ in 7d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 157,359★ · +910★ in 7d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 113,811★ · +826★ in 7d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.

## New entrants — newly starred since the last refresh (`2026-12-21`)

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 128,059 | Python | Hot | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, Y… |
| [sherlock-project/sherlock](https://github.com/sherlock-project/sherlock) | 124,529 | Python | Classic | Hunt down social media accounts by username across social networks |
| [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 96,324 | TypeScript | Hot | Open-source real-time global intelligence dashboard, REST API, and MCP server — live… |
| [louislam/uptime-kuma](https://github.com/louislam/uptime-kuma) | 96,012 | JavaScript | Classic | A fancy self-hosted monitoring tool |
| [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) | 96,010 | TypeScript | Classic | JavaScript API for Chrome and Firefox |
| [astral-sh/uv](https://github.com/astral-sh/uv) | 93,986 | Rust | Classic | An extremely fast Python package and project manager, written in Rust. |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 88,321 | Python | Hot | The #1 agentic social search engine. AI agent skill that researches any topic across… |
| [netdata/netdata](https://github.com/netdata/netdata) | 82,069 | Go | Classic | Full-stack observability · Metrics · Logs · Traces · Flows · Topology · Infrastructu… |
| [twitter/the-algorithm](https://github.com/twitter/the-algorithm) | 74,160 | Scala | Abandoned | Source code for the X Recommendation Algorithm |
| [gorhill/uBlock](https://github.com/gorhill/uBlock) | 70,623 | JavaScript | Classic | uBlock Origin - An efficient blocker for Chromium and Firefox. Fast and lean. |
| [scikit-learn/scikit-learn](https://github.com/scikit-learn/scikit-learn) | 68,779 | Python | Classic | scikit-learn: machine learning in Python |
| [psf/requests](https://github.com/psf/requests) | 55,053 | Python | Mature | A simple, yet elegant, HTTP library. |
| [apple/container](https://github.com/apple/container) | 52,835 | Swift | Hot | A tool for creating and running Linux containers using lightweight virtual machines … |
| [astral-sh/ruff](https://github.com/astral-sh/ruff) | 52,273 | Rust | Classic | An extremely fast Python linter and code formatter, written in Rust. |
| [Homebrew/brew](https://github.com/Homebrew/brew) | 50,656 | Ruby | Classic | 🍺 The Package Manager for Everywhere |
| [ray-project/ray](https://github.com/ray-project/ray) | 44,665 | Python | Classic | Ray is an AI compute engine. Ray consists of a core distributed runtime and a set of… |
| [koalaman/shellcheck](https://github.com/koalaman/shellcheck) | 40,620 | Haskell | Classic | ShellCheck, a static analysis tool for shell scripts |
| [pbatard/rufus](https://github.com/pbatard/rufus) | 38,861 | C | Classic | The Reliable USB Formatting Utility |
| [valinet/ExplorerPatcher](https://github.com/valinet/ExplorerPatcher) | 34,642 | C | Classic | This project aims to enhance the working environment on Windows |
| [dream-num/univer](https://github.com/dream-num/univer) | 32,785 | TypeScript | Classic | Build your own AI office with Univer Office SDK. Bring editing, calculation, collabo… |
| [thesysdev/openui](https://github.com/thesysdev/openui) | 27,884 | TypeScript | Mature | The Open Standard for Generative UI |
| [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) | 27,455 | Python | Mature | See, hear and speak while thinking and acting. |
| [remy/nodemon](https://github.com/remy/nodemon) | 26,651 | JavaScript | Mature | Monitor for any changes in your node.js application and automatically restart the se… |
| [huggingface/open-r1](https://github.com/huggingface/open-r1) | 26,499 | Python | Declining | Fully open reproduction of DeepSeek-R1 |
| [Zagitta/gpu-unlock](https://github.com/Zagitta/gpu-unlock) | 25,090 | C | Hot | Your GeForce runs AI at half speed. This fixes it for 20/30/40 series cards. Up to 2… |
| [uutils/coreutils](https://github.com/uutils/coreutils) | 24,581 | Rust | Classic | Cross-platform Rust rewrite of the GNU coreutils |
| [firecrawl/anydoc](https://github.com/firecrawl/anydoc) | 24,113 | Rust | Mature | Convert Word, PowerPoint, Excel, OpenDocument, RTF, EPUB, CSV, and PDF to clean Mark… |
| [slimtoolkit/slim](https://github.com/slimtoolkit/slim) | 23,562 | Go | Mature | Slim(toolkit): Don't change anything in your container image and minify it by up to … |
| [GoogleContainerTools/distroless](https://github.com/GoogleContainerTools/distroless) | 23,382 | Starlark | Classic | 🥑  Language focused docker images, minus the operating system. |
| [ovity/octotree](https://github.com/ovity/octotree) | 23,356 | JavaScript | Abandoned | GitHub on steroids |
| [gildas-lormeau/SingleFile](https://github.com/gildas-lormeau/SingleFile) | 23,289 | JavaScript | Classic | Web Extension for saving a faithful copy of a complete web page in a single HTML fil… |
| [vectordotdev/vector](https://github.com/vectordotdev/vector) | 23,239 | Rust | Classic | A high-performance observability data pipeline. |
| [wandb/openui](https://github.com/wandb/openui) | 23,110 | TypeScript | Mature | OpenUI let's you describe UI using your imagination, then see it rendered live. |
| [RustPython/RustPython](https://github.com/RustPython/RustPython) | 22,604 | Rust | Classic | A Python Interpreter written in Rust |
| [wasmerio/wasmer](https://github.com/wasmerio/wasmer) | 21,336 | Rust | Classic | 🚀 Fast and lightweight sandboxes for your apps and AI agents |
| [triton-lang/triton](https://github.com/triton-lang/triton) | 20,831 | MLIR | Classic | Development repository for the Triton language and compiler |
| [apache/casbin](https://github.com/apache/casbin) | 20,570 | Go | Classic | Apache Casbin: an authorization library that supports access control models like ACL… |
| [storytold/wordcraft](https://github.com/storytold/wordcraft) | 19,789 | Rust | Hot | WordCraft: an open-source, clean-room word processor in pure Rust |
| [mjmlio/mjml](https://github.com/mjmlio/mjml) | 18,332 | JavaScript | Classic | MJML: the only framework that makes responsive email easy |
| [swaywm/sway](https://github.com/swaywm/sway) | 17,664 | C | Classic | i3-compatible Wayland compositor |
| _…and 248 more_ | | | | |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 200-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 1.8 | -31.0 | **-1689%** of prior pace | 0d ago | Hot |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 1.4 | -0.9 | **-63%** of prior pace | 9mo ago | Declining |
| [Avaiga/taipy](https://github.com/Avaiga/taipy) | 1.1 | -0.6 | **-52%** of prior pace | 4mo ago | Mature |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | 1.8 | -0.9 | **-47%** of prior pace | 10mo ago | Declining |
| [nearai/ironclaw](https://github.com/nearai/ironclaw) | 1.4 | -0.6 | **-40%** of prior pace | 1mo ago | Declining |
| [winfunc/opcode](https://github.com/winfunc/opcode) | 2.3 | -0.9 | **-38%** of prior pace | 1mo ago | Mature |
| [paradigmxyz/reth](https://github.com/paradigmxyz/reth) | 1.3 | -0.4 | **-33%** of prior pace | 0d ago | Classic |
| [emcie-co/parlant](https://github.com/emcie-co/parlant) | 1.6 | -0.3 | **-18%** of prior pace | 1mo ago | Mature |
| [visenger/awesome-mlops](https://github.com/visenger/awesome-mlops) | 1.9 | -0.3 | **-15%** of prior pace | 2.1y ago | Abandoned |
| [hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome) | 3.5 | -0.4 | **-12%** of prior pace | 11mo ago | Declining |
| [HKUDS/AutoAgent](https://github.com/HKUDS/AutoAgent) | 2.4 | -0.3 | **-12%** of prior pace | 1.2y ago | Abandoned |
| [grafana/grafana](https://github.com/grafana/grafana) | 21.4 | -2.3 | **-11%** of prior pace | 0d ago | Classic |
| [x-cmd/x-cmd](https://github.com/x-cmd/x-cmd) | 1.6 | -0.1 | **-9%** of prior pace | 2d ago | Classic |
| [guidance-ai/guidance](https://github.com/guidance-ai/guidance) | 1.7 | -0.1 | **-9%** of prior pace | 7mo ago | Declining |
| [andrewyng/context-hub](https://github.com/andrewyng/context-hub) | 2.3 | -0.1 | **-6%** of prior pace | 7mo ago | Declining |

**Left the dataset since `2026-12-21`** (8: archived upstream, renamed or unstarred): `Aryan-mor/jellyfin-telegram`, `ORB-HD/deface`, `OpenBMB/MiniCPM-V`, `google/zx`, `kaiser-data/picoclaw-pizero-setup`, `kitsune-de/hyperliquid-mcp`, `mudler/LocalAGI`, `react/react`

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **20 of the graph's 48 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 16** (10): `stablyai/orca`, `nextlevelbuilder/ui-ux-pro-max-skill`, `morluto/rea`, `HeyPuter/everything`, `heygen-com/hyperframes`, `obra/superpowers`, `Leonxlnx/taste-skill`, `doorlessai/explainer-video`, `sickn33/agentic-awesome-skills`, `Graphify-Labs/graphify`
- **Community 11** (3): `anthropics/rattle`, `pbakaus/impeccable`, `anthropics/skills`
- **Community 34** (3): `affaan-m/ECC`, `DietrichGebert/ponytail`, `lemomo-ai/lemo-opuscar`
- **Community 4** (2): `NVIDIA/NOCA`, `NVIDIA/garak`
- **Community 32** (2): `walidboulanouar/freefall`, `saadkamal/opensky`
- **Community 9** (2): `pingdotgg/t3code`, `VoltAgent/awesome-design-md`
- **Community 7** (2): `wrong-nebula/sculta`, `DEEIX-AI/Winc`
- **Community 33** (2): `mattpocock/skills`, `opendatalab/MinerU`
- **Community 15** (2): `future-agi/omega`, `future-agi/future-agi`
- **Community 35** (2): `sindresorhus/awesome`, `deepseek-ai/deepseek-harness`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `future-agi/omega` ⇄ `future-agi/future-agi` (w=0.759) — topics: ai-agents; authors: nik13
- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.466) — topics: ai-agents, claude, claude-code, developer-tools; authors: Afloat16
- `saadkamal/opensky` ⇄ `walidboulanouar/freefall` (w=0.310) — topics: linux, macos, voice-control, windows
- `lemomo-ai/lemo-opuscar` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: ai-agents, claude, claude-code, agent-skills
- `lemomo-ai/lemo-opuscar` ⇄ `heygen-com/hyperframes` (w=0.212) — topics: ai-agents, ai-video, animation, claude-code
- `pbakaus/impeccable` ⇄ `anthropics/skills` (w=0.200) — topics: agent-skills

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 14
- **TypeScript** — 7
- **JavaScript** — 6
- **Rust** — 5
- **—** — 3
- **Shell** — 2
- **C++** — 1
- **HTML** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-22, 2026-11-23, 2026-11-30, 2026-12-05, 2026-12-06, 2026-12-07, 2026-12-12, 2026-12-14, 2026-12-21, 2026-12-28 (38 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 3,184 · Window: 2026-12-21 → 2026-12-28 (7d) · Snapshot: 2026-12-28T15:12:51.972Z</sub>
