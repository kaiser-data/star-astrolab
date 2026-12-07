# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 3,074 starred repos (snapshot `2026-12-07T17:50:33.275Z`), cross-referenced with the repo-similarity graph (3,074 nodes / 10,306 edges, 45 communities).
>
> Generated 2026-12-07 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (7d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-11-30` → `2026-12-07` (**7 days**), covering the **2,954 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-12-07` (**179 days**).
  - The immediately preceding snapshot (`2026-12-06`) is only 1 day before this one — too short to separate signal from noise — so the baseline was widened to the newest snapshot at least 7 days back.
- **2,171 repos gained stars** in the recent window, adding **373,086★** between them.
- **29 repos are new to the dataset** since the last refresh (`2026-12-06`) — newly starred, so they have no baseline to diff and are listed separately.
- **6 repos left the dataset** since `2026-12-06` (archived, renamed or unstarred) — see *Cooling off*.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-11-30 → 2026-12-07, 7d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+15,783** | 2254.7 | 162,769 | TypeScript | Hot | very active |
| 2 | [morluto/rea](https://github.com/morluto/rea) | **+7,807** | 1115.3 | 492,276 | TypeScript | Hot | very active |
| 3 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **+6,671** | 953.0 | 136,633 | — | Rising | active |
| 4 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+6,373** | 910.4 | 55,806 | C++ | Rising | very active |
| 5 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+5,599** | 799.9 | 341,819 | Shell | Hot | very active |
| 6 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | **+5,056** | 722.3 | 17,523 | — | Declining | active |
| 7 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | **+4,721** | 674.4 | 68,167 | CSS | Hot | very active |
| 8 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+4,706** | 672.3 | 318,174 | JavaScript | Hot | very active |
| 9 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **+4,368** | 624.0 | 206,460 | JavaScript | Hot | very active |
| 10 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **+4,340** | 620.0 | 217,907 | TypeScript | Mature | very active |
| 11 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | **+4,226** | 603.7 | 80,263 | HTML | Hot | very active |
| 12 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **+4,099** | 585.6 | 160,378 | Python | Hot | very active |
| 13 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **+4,002** | 571.7 | 123,416 | Rust | Hot | very active |
| 14 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+3,800** | 542.9 | 97,009 | TypeScript | Hot | very active |
| 15 | [obra/superpowers](https://github.com/obra/superpowers) | **+3,790** | 541.4 | 334,331 | Shell | Mature | active |
| 16 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | **+3,719** | 531.3 | 49,936 | Rust | Hot | very active |
| 17 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+3,592** | 513.1 | 548,968 | — | Mature | slowing |
| 18 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | **+3,413** | 487.6 | 105,119 | JavaScript | Rising | very active |
| 19 | [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) | **+3,299** | 471.3 | 77,970 | Python | Hot | very active |
| 20 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | **+3,203** | 457.6 | 126,700 | JavaScript | Hot | very active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 7-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [anomalyco/deadbolt](https://github.com/anomalyco/deadbolt) | **+98%** | +432 | 871 | — |
| 2 | [dmtrKovalenko/fframes](https://github.com/dmtrKovalenko/fframes) | **+97%** | +3,083 | 6,264 | programmatic video rendering framework that is actually fast |
| 3 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | **+41%** | +5,056 | 17,523 | Agent skills |
| 4 | [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | **+37%** | +1,860 | 6,933 | Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot fun… |
| 5 | [pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) | **+35%** | +1,025 | 3,947 | 20 AI testers on 20 different phones, in parallel, on GitHub's free runners: Claude Code… |
| 6 | [Orkas-AI/Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | **+32%** | +139 | 569 | AI video editor for coding agents: Claude Code, Codex or Cursor edits your footage, make… |
| 7 | [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything) | **+25%** | +2,939 | 14,880 | Rewrite your app in Rust, piece by piece, checked against the original at every step. Wo… |
| 8 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+23%** | +2,135 | 11,438 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they r… |
| 9 | [NVIDIA/kumo-engine](https://github.com/NVIDIA/kumo-engine) | **+23%** | +106 | 571 | Kumo Engine is an accelerator for context generation over structured data, designed for … |
| 10 | [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | **+20%** | +599 | 3,524 | A Claude Code skill that reverse-engineers any animation frame by frame, then proves the… |
| 11 | [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | **+19%** | +1,817 | 11,425 | Avoid common App Store and Google Play rejections. Open playbook and pre-submission guar… |
| 12 | [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | **+15%** | +2,002 | 14,944 | Local video editor for coding agents: 41 FFmpeg tools with a machine-readable contract a… |
| 13 | [amosblomqvist/learnharness](https://github.com/amosblomqvist/learnharness) | **+15%** | +2,139 | 15,995 | Agent harness for learning difficult things. |
| 14 | [erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything) | **+15%** | +141 | 1,056 | Find the holes before someone else does. A security reviewer for your code and your AI a… |
| 15 | [qybaihe/bla](https://github.com/qybaihe/bla) | **+15%** | +1,109 | 8,449 | 🛡️ BLA (bla-agents / Blind LLM Agents) — Open-source Blue Defense MCP server & CLI prote… |
| 16 | [backnotprop/pstack](https://github.com/backnotprop/pstack) | **+14%** | +785 | 6,314 | Use pstack with claude, codex, pi, antigravity - Skills and principles for rigorous AI-a… |
| 17 | [Asymptote-Labs/agent-beacon](https://github.com/Asymptote-Labs/agent-beacon) | **+14%** | +507 | 4,143 | The cross-harness, self-improving memory layer for AI agents. Join our community: https:… |
| 18 | [punkpeye/awesome-remote-mcp-servers](https://github.com/punkpeye/awesome-remote-mcp-servers) | **+14%** | +610 | 5,119 | A collection of remote MCP servers. |
| 19 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | **+13%** | +1,978 | 16,964 | Reverse-engineer any video, shot by shot: filmed, AI-generated or coded, and how to rema… |
| 20 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+13%** | +6,373 | 55,806 | Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Str… |

## Sustained climbers — long run (2026-06-11 → 2026-12-07, 179d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **612.3** | +109,597 | 334,331 | Shell | 63 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **585.1** | +104,740 | 318,174 | JavaScript | 79 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **482.6** | +86,380 | 217,907 | TypeScript | 76 |
| 4 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **435.9** | +78,022 | 268,955 | Python | 80 |
| 5 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **413.9** | +74,087 | 548,968 | — | 32 |
| 6 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **392.2** | +70,196 | 97,009 | TypeScript | 78 |
| 7 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **390.7** | +69,940 | 160,378 | Python | 96 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **366.9** | +65,683 | 239,163 | — | 16 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **359.1** | +64,286 | 126,064 | TypeScript | 80 |
| 10 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **349.8** | +62,608 | 503,469 | Python | 64 |
| 11 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **347.1** | +62,126 | 148,223 | Python | 100 |
| 12 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **346.6** | +62,044 | 173,497 | Shell | 63 |
| 13 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **341.9** | +61,204 | 159,683 | Rust | 79 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **326.2** | +58,396 | 231,596 | TypeScript | 84 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **312.6** | +55,957 | 205,444 | Python | 49 |
| 16 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **301.1** | +53,891 | 125,406 | Go | 79 |
| 17 | [usestrix/strix](https://github.com/usestrix/strix) | **299.1** | +53,530 | 79,476 | Python | 79 |
| 18 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **298.8** | +53,483 | 567,912 | Markdown | 75 |
| 19 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **280.1** | +50,141 | 120,193 | TypeScript | 83 |
| 20 | [microsoft/markitdown](https://github.com/microsoft/markitdown) | **274.2** | +49,089 | 200,232 | Python | 71 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 318,174★ · +4,706★ in 7d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 206,460★ · +4,368★ in 7d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 160,378★ · +4,099★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[obra/superpowers](https://github.com/obra/superpowers)** · 334,331★ · +3,790★ in 7d  
  An agentic skills framework & software development methodology that works.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 205,444★ · +2,750★ in 7d  
  Public repository for Agent Skills
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 65,199★ · +2,074★ in 7d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 239,163★ · +1,706★ in 7d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 173,497★ · +1,274★ in 7d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 59,563★ · +462★ in 7d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 69,725★ · +190★ in 7d  
  from vibe coding to agentic engineering - practice makes claude perfect
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 142,803★ · +-290★ in 7d  
  Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 158,099★ · +2,751★ in 7d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 122,122★ · +1,297★ in 7d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** · 95,775★ · +784★ in 7d  
  Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more.
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 79,741★ · +490★ in 7d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 49,751★ · +375★ in 7d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,548★ · +162★ in 7d  
  Codebase intelligence for AI and humans: code health scores, auto-generated docs, git analytics, dead code detection, and architectural decisions via MCP.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 33,881★ · +137★ in 7d  
  Cognee is the open-source AI memory platform for agents. Give your AI agents persistent long-term memory with small models for free
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,389★ · +109★ in 7d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,283★ · +96★ in 7d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 14,975★ · +66★ in 7d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,763★ · +16★ in 7d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 138,034★ · +1,282★ in 7d  
  LLM inference in C/C++
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 55,215★ · +1,117★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 44,031★ · +332★ in 7d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,321★ · +61★ in 7d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 77,970★ · +3,299★ in 7d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 125,406★ · +1,493★ in 7d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 55,215★ · +1,117★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 89,032★ · +719★ in 7d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 81,674★ · +478★ in 7d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 120,193★ · +1,772★ in 7d  
  The open-source app everyone uses to manage agents at work
- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 268,955★ · +1,741★ in 7d  
  The agent that grows with you
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 159,683★ · +1,468★ in 7d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 231,596★ · +1,400★ in 7d  
  The open source coding agent.
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 126,064★ · +1,182★ in 7d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 27,398★ · +990★ in 7d  
  Orchestrate multiple coding agents from desktop and mobile
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 59,431★ · +934★ in 7d  
  The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostable.
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 158,417★ · +802★ in 7d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[openai/codex](https://github.com/openai/codex)** · 137,529★ · +642★ in 7d  
  Lightweight coding agent that runs in your terminal
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 95,070★ · +450★ in 7d  
  🙌 OpenHands: AI-Driven Development
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 83,079★ · +381★ in 7d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,226★ · +226★ in 7d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 22,375★ · +199★ in 7d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,354★ · +125★ in 7d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,224★ · +100★ in 7d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 97,009★ · +3,800★ in 7d  
  Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 66,160★ · +1,641★ in 7d  
  DeepTutor: Lifelong Personalized Tutoring. https://deeptutor.info/.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 125,704★ · +1,496★ in 7d  
  TradingAgents: Towards Agentic Finance Research
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 87,138★ · +1,426★ in 7d  
  Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[usestrix/strix](https://github.com/usestrix/strix)** · 79,476★ · +1,085★ in 7d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 122,970★ · +566★ in 7d  
  Browser Use: open source browser agent infrastructure
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 39,783★ · +419★ in 7d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 61,960★ · +363★ in 7d  
  The open-source AI voice studio. Clone, dictate, create.
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,334★ · +179★ in 7d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,492★ · +55★ in 7d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 136,633★ · +6,671★ in 7d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 160,378★ · +4,099★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 154,326★ · +1,228★ in 7d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 111,415★ · +1,054★ in 7d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.

## New entrants — newly starred since the last refresh (`2026-12-06`)

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [avelino/awesome-go](https://github.com/avelino/awesome-go) | 198,080 | Go | Classic | A curated list of awesome Go frameworks, libraries and software |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 12,417 | Rust | Hot | A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeli… |
| [retejs/rete](https://github.com/retejs/rete) | 12,333 | TypeScript | Mature | JavaScript framework for visual programming |
| [chenyme/grok2api](https://github.com/chenyme/grok2api) | 7,933 | Go | Hot | Multi-account API gateway for Grok Build, Grok Web, and Grok Console |
| [zeronsh/zeron](https://github.com/zeronsh/zeron) | 3,889 | Rust | Hot | A native control plane for Claude Code, Codex, Cursor, Devin and other coding agents… |
| [nanocurrency/nano-node](https://github.com/nanocurrency/nano-node) | 3,530 | C++ | Mature | Nano is digital currency. Its ticker is: XNO and its currency symbol is: Ӿ |
| [joye61/pic-smaller](https://github.com/joye61/pic-smaller) | 2,902 | TypeScript | Mature | Pic Smaller – Compress JPEG, PNG, WEBP, AVIF, SVG and GIF images intelligently |
| [amap-cvlab/ABot-World](https://github.com/amap-cvlab/ABot-World) | 2,643 | Python | Rising | Reliable Physical Intelligence via Scaling |
| [fastapi-practices/fastapi-best-architecture](https://github.com/fastapi-practices/fastapi-best-architecture) | 2,637 | Python | Classic | Enterprise-level backend architecture solution with fastapi、sqlalchemy,、celery、pydan… |
| [DEEIX-AI/Winc](https://github.com/DEEIX-AI/Winc) | 2,574 | Rust | Hot | Winc is a desktop editor built with Rust and its own rendering engine. It starts in … |
| [laravel/go](https://github.com/laravel/go) | 1,792 | TypeScript | Hot | Laravel Go is a full-stack web framework for ambitious applications. |
| [DEEIX-AI/DEEIX-Chat](https://github.com/DEEIX-AI/DEEIX-Chat) | 1,657 | Go | Hot | An enterprise AI workspace for model routing, multimodal chat, files, tools, billing… |
| [hyscaler/HyScribe](https://github.com/hyscaler/HyScribe) | 827 | Rust | Rising | HyScribe: Drop-in WordPress Rust replacement |
| [linux-do/cdk](https://github.com/linux-do/cdk) | 764 | TypeScript | Mature | LINUX DO CD key |
| [lasharor/cleanyourtv-WebOS](https://github.com/lasharor/cleanyourtv-WebOS) | 603 | HTML | Hot | A clean home screen for rooted LG webOS TVs, with an optional debloat of LG's ads an… |
| [Razdva122/clean-your-tv-lg-webos](https://github.com/Razdva122/clean-your-tv-lg-webos) | 512 | Python | Rising | A clean home screen for LG webOS. No root. No always-on computer. On-TV Home-button … |
| [WrongStack/WrongStack](https://github.com/WrongStack/WrongStack) | 454 | TypeScript | Rising | An AI coding agent that reads your code, edits files, runs commands, and reasons thr… |
| [govijr/fix-storage](https://github.com/govijr/fix-storage) | 389 | TypeScript | Rising | A CLI to fix your mac's & linux machine's storage problems, just run fix-storage. |
| [pursae/pursae](https://github.com/pursae/pursae) | 298 | Go | Hot | 1:1 WordPress clone, rewritten in Go. |
| [czaydev/better-payment](https://github.com/czaydev/better-payment) | 231 | TypeScript | Hot | One type-safe API for Turkish payments: iyzico, PayTR, Parampos, Sipay, Akbank, Kuve… |
| [JayLZhou/nano-ontology](https://github.com/JayLZhou/nano-ontology) | 211 | Python | Hot | — |
| [boracomet/go-anything](https://github.com/boracomet/go-anything) | 164 | Go | Rising | Rewrite your app in Go, piece by piece, checked against the original at every step. … |
| [fayazara/Lotion](https://github.com/fayazara/Lotion) | 161 | Swift | Rising | A local notes app |
| [iyilang/iyi](https://github.com/iyilang/iyi) | 146 | Crystal | Rising | A friendly, fast programming language for people and their agents. |
| [andreabuttarelli/feega](https://github.com/andreabuttarelli/feega) | 133 | TypeScript | Rising | Click any element in your running app, edit it visually, and Feega writes the change… |
| [ekesti/limn](https://github.com/ekesti/limn) | 97 | TypeScript | Hot | A fast, zero-dependency, synchronous lexical syntax highlighter. Unified, compact an… |
| [huggingface/relore](https://github.com/huggingface/relore) | 68 | Python | Hot | Search the decisions behind the code. |
| [draganescu/wordpress-for-writers](https://github.com/draganescu/wordpress-for-writers) | 22 | JavaScript | Rising | A Bear-style writing app that takes over wp-admin: library sidebar, note list, distr… |
| [yilmazkavakcioglu/youtube-shorts-assistant](https://github.com/yilmazkavakcioglu/youtube-shorts-assistant) | 3 | — | Rising | A YouTube Shorts team lead for Claude: ideas, hooks, scripts, policy checks and week… |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 179-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [python/cpython](https://github.com/python/cpython) | 27.2 | -62.7 | **-231%** of prior pace | 0d ago | Classic |
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 5.6 | -8.1 | **-146%** of prior pace | 0d ago | Hot |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | 2.0 | -1.4 | **-71%** of prior pace | 9mo ago | Declining |
| [Avaiga/taipy](https://github.com/Avaiga/taipy) | 1.2 | -0.6 | **-46%** of prior pace | 4mo ago | Mature |
| [suno-ai/bark](https://github.com/suno-ai/bark) | 1.5 | -0.6 | **-38%** of prior pace | 2.3y ago | Abandoned |
| [microsoft/vscode](https://github.com/microsoft/vscode) | 53.6 | -20.4 | **-38%** of prior pace | 0d ago | Classic |
| [visenger/awesome-mlops](https://github.com/visenger/awesome-mlops) | 2.1 | -0.6 | **-27%** of prior pace | 2.0y ago | Abandoned |
| [hexabot-ai/Hexabot](https://github.com/hexabot-ai/Hexabot) | 1.1 | -0.3 | **-26%** of prior pace | 19d ago | Mature |
| [PaddlePaddle/Paddle](https://github.com/PaddlePaddle/Paddle) | 1.1 | -0.3 | **-25%** of prior pace | 0d ago | Classic |
| [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 150.5 | -34.6 | **-23%** of prior pace | 2mo ago | Mature |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 187.7 | -41.4 | **-22%** of prior pace | 0d ago | Rising |
| [russellromney/honker](https://github.com/russellromney/honker) | 1.3 | -0.3 | **-22%** of prior pace | 15d ago | Rising |
| [THUDM/GLM](https://github.com/THUDM/GLM) | 1.1 | -0.1 | **-13%** of prior pace | 3.1y ago | Abandoned |
| [qodo-ai/qodo-cover](https://github.com/qodo-ai/qodo-cover) | 1.5 | -0.1 | **-10%** of prior pace | 8mo ago | Declining |
| [Peterande/D-FINE](https://github.com/Peterande/D-FINE) | 1.5 | -0.1 | **-9%** of prior pace | 2mo ago | Mature |

**Left the dataset since `2026-12-06`** (6: archived upstream, renamed or unstarred): `RightNow-AI/openfang`, `RightNow-AI/picolm`, `RightNow-AI/qwen3.5-triton`, `debpalash/VoiceStudio`, `kaiser-data/interview-prep-suite`, `wrong-nebula/forma`

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **20 of the graph's 45 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 4** (9): `affaan-m/ECC`, `DietrichGebert/ponytail`, `cathrynlavery/diagram-design`, `heygen-com/hyperframes`, `tt-a1i/archify`, `Leonxlnx/taste-skill`, `dmtrKovalenko/fframes`, `HKUDS/CLI-Anything`, `emilkowalski/skills`
- **Community 13** (5): `stablyai/orca`, `Graphify-Labs/graphify`, `xerj-org/xerj`, `kajisho5/ffmpeg-skill`, `JuneYaooo/rea-video`
- **Community 2** (3): `morluto/rea`, `erkamyaman/rust-anything`, `EL4CTEO/fast-anything`
- **Community 6** (3): `Niko1221/Strata`, `pbakaus/impeccable`, `anthropics/skills`
- **Community 8** (2): `mattpocock/skills`, `magnitudedev/magnitude`
- **Community 21** (2): `obra/superpowers`, `tashfeenahmed/freellmapi`
- **Community 11** (2): `sindresorhus/awesome`, `awesome-selfhosted/awesome-selfhosted`
- **Community 10** (2): `Alishahryar1/free-claude-code`, `ayghri/i-have-adhd`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `EL4CTEO/fast-anything` ⇄ `erkamyaman/rust-anything` (w=0.567) — topics: agent-skills, claude-code, codex, ffi; authors: brixtonpham, Sinfinal
- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.435) — topics: ai-agents, claude, claude-code, developer-tools
- `kajisho5/ffmpeg-skill` ⇄ `JuneYaooo/rea-video` (w=0.419) — topics: ffmpeg, subtitles, video-editing, agent-skills; authors: Sinfinal, leninworld
- `emilkowalski/skills` ⇄ `Leonxlnx/taste-skill` (w=0.308) — topics: agent-skills, claude-code, codex, cursor
- `erkamyaman/rust-anything` ⇄ `morluto/rea` (w=0.290) — topics: agent-skills, claude-code, mcp, rust
- `tt-a1i/archify` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: developer-tools, agent-skills, ai-agents, claude-code
- `pbakaus/impeccable` ⇄ `anthropics/skills` (w=0.200) — topics: agent-skills

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 9
- **TypeScript** — 8
- **Rust** — 7
- **JavaScript** — 5
- **—** — 4
- **Shell** — 3
- **C++** — 1
- **CSS** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-22, 2026-11-23, 2026-11-30, 2026-12-05, 2026-12-06, 2026-12-07 (34 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 2,954 · Window: 2026-11-30 → 2026-12-07 (7d) · Snapshot: 2026-12-07T17:50:33.275Z</sub>
