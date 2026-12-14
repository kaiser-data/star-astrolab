# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 3,118 starred repos (snapshot `2026-12-14T23:11:43.276Z`), cross-referenced with the repo-similarity graph (3,118 nodes / 10,433 edges, 39 communities).
>
> Generated 2026-12-14 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (7d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-12-07` → `2026-12-14` (**7 days**), covering the **3,066 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-12-14` (**186 days**).
  - The immediately preceding snapshot (`2026-12-12`) is only 2 days before this one — too short to separate signal from noise — so the baseline was widened to the newest snapshot at least 7 days back.
- **2,238 repos gained stars** in the recent window, adding **411,301★** between them.
- **9 repos are new to the dataset** since the last refresh (`2026-12-12`) — newly starred, so they have no baseline to diff and are listed separately.
- **4 repos left the dataset** since `2026-12-12` (archived, renamed or unstarred) — see *Cooling off*.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-12-07 → 2026-12-14, 7d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+20,019** | 2859.9 | 182,788 | TypeScript | Hot | very active |
| 2 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | **+13,641** | 1948.7 | 26,058 | Rust | Hot | very active |
| 3 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+8,156** | 1165.1 | 19,594 | Rust | Hot | very active |
| 4 | [hindsightai/hindsight](https://github.com/hindsightai/hindsight) | **+7,888** | 1126.9 | 73,236 | Python | Hot | very active |
| 5 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+7,662** | 1094.6 | 63,468 | C++ | Hot | very active |
| 6 | [morluto/rea](https://github.com/morluto/rea) | **+7,195** | 1027.9 | 499,471 | TypeScript | Hot | very active |
| 7 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+6,996** | 999.4 | 104,005 | TypeScript | Hot | very active |
| 8 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **+6,691** | 955.9 | 213,151 | JavaScript | Hot | very active |
| 9 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | **+5,437** | 776.7 | 13,787 | Python | Hot | very active |
| 10 | [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) | **+5,342** | 763.1 | 7,356 | JavaScript | Hot | very active |
| 11 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+5,327** | 761.0 | 347,146 | Shell | Hot | very active |
| 12 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | **+5,254** | 750.6 | 40,269 | JavaScript | Rising | very active |
| 13 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | **+5,176** | 739.4 | 110,295 | JavaScript | Rising | very active |
| 14 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+4,741** | 677.3 | 322,915 | JavaScript | Hot | very active |
| 15 | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | **+4,615** | 659.3 | 87,631 | JavaScript | Hot | very active |
| 16 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **+3,915** | 559.3 | 140,548 | — | Rising | active |
| 17 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+3,789** | 541.3 | 552,757 | — | Mature | slowing |
| 18 | [obra/superpowers](https://github.com/obra/superpowers) | **+3,529** | 504.1 | 337,860 | Shell | Mature | active |
| 19 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **+3,379** | 482.7 | 163,757 | Python | Hot | very active |
| 20 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **+3,308** | 472.6 | 272,263 | Python | Hot | very active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 7-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) | **+265%** | +5,342 | 7,356 | Game-Anything: Play Games. Learn Anything |
| 2 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | **+110%** | +13,641 | 26,058 | A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to headl… |
| 3 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+71%** | +8,156 | 19,594 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they r… |
| 4 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | **+65%** | +5,437 | 13,787 | Autonomous Hacking Agent for Red Team |
| 5 | [ThreatDefence/agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) | **+49%** | +689 | 2,103 | Detection rules, IOCs and randomized cloud decoys for AI agent attack frameworks: ARTEX,… |
| 6 | [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | **+37%** | +221 | 812 | Text to vertical video in 160+ styles: AI codes each scene (HTML/SVG/WebGL), renders a 9… |
| 7 | [DEEIX-AI/Winc](https://github.com/DEEIX-AI/Winc) | **+36%** | +929 | 3,503 | winc is a desktop editor built with Rust and CPUI, our own UI toolkit. It starts in abou… |
| 8 | [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) | **+25%** | +276 | 1,387 | — |
| 9 | [alesha-pro/llm.asm](https://github.com/alesha-pro/llm.asm) | **+25%** | +1,616 | 8,154 | Beyond Linux, CUDA, and the OS: bare-metal UEFI Ring-0 self-evolving AI OS running Qwen4… |
| 10 | [laravel/go](https://github.com/laravel/go) | **+24%** | +434 | 2,226 | Laravel Go is a full-stack web framework for ambitious applications. |
| 11 | [vishakhasadhwani/devops-ai-playbook](https://github.com/vishakhasadhwani/devops-ai-playbook) | **+22%** | +76 | 416 | — |
| 12 | [hyscaler/HyScribe](https://github.com/hyscaler/HyScribe) | **+21%** | +175 | 1,002 | HyScribe: Drop-in WordPress Rust replacement |
| 13 | [addyosmani/clarity](https://github.com/addyosmani/clarity) | **+20%** | +76 | 464 | Clarity - an Agent skill for clearer writing |
| 14 | [WordPress/openverse](https://github.com/WordPress/openverse) | **+18%** | +181 | 1,172 | Openverse is a search engine for openly-licensed media. This monorepo includes all appli… |
| 15 | [backnotprop/pstack](https://github.com/backnotprop/pstack) | **+18%** | +1,109 | 7,423 | Use pstack with claude, codex, pi, antigravity - Skills and principles for rigorous AI-a… |
| 16 | [strands-agents/box](https://github.com/strands-agents/box) | **+17%** | +125 | 859 | Run AI agents in a sandbox that restricts what they can execute, read, write, and reach … |
| 17 | [future-agi/future-agi](https://github.com/future-agi/future-agi) | **+17%** | +392 | 2,711 | Open-source, end-to-end platform for evaluating, observing, and improving LLM and AI age… |
| 18 | [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | **+16%** | +815 | 5,967 | Professional Blender 5.3 workflows as Agent Skills for Claude Code, Codex, Gemini CLI, C… |
| 19 | [pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) | **+15%** | +610 | 4,557 | AI testers that use your mobile app like real users. 20 Claude Code agents on 20 iOS and… |
| 20 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | **+15%** | +5,254 | 40,269 | Free, local plugin that keeps tool output out of your coding agent's context window. San… |

## Sustained climbers — long run (2026-06-11 → 2026-12-14, 186d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **608.2** | +113,126 | 337,860 | Shell | 65 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **588.6** | +109,481 | 322,915 | JavaScript | 79 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **477.8** | +88,874 | 220,401 | TypeScript | 81 |
| 4 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **437.3** | +81,330 | 272,263 | Python | 75 |
| 5 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **418.7** | +77,876 | 552,757 | — | 31 |
| 6 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **415.0** | +77,192 | 104,005 | TypeScript | 79 |
| 7 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **394.2** | +73,319 | 163,757 | Python | 97 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **364.1** | +67,719 | 241,199 | — | 15 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **351.5** | +65,373 | 127,151 | TypeScript | 80 |
| 10 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **344.3** | +64,041 | 175,494 | Shell | 62 |
| 11 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **344.0** | +63,982 | 504,843 | Python | 64 |
| 12 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **339.2** | +63,094 | 149,191 | Python | 100 |
| 13 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **337.4** | +62,757 | 161,236 | Rust | 79 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **322.0** | +59,888 | 233,088 | Rust | 79 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **315.0** | +58,590 | 208,077 | Python | 48 |
| 16 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **297.1** | +55,253 | 126,768 | Go | 78 |
| 17 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **294.6** | +54,787 | 569,216 | Markdown | 75 |
| 18 | [usestrix/strix](https://github.com/usestrix/strix) | **293.1** | +54,508 | 80,454 | Python | 79 |
| 19 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **278.9** | +51,868 | 121,920 | TypeScript | 73 |
| 20 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **275.0** | +51,144 | 140,548 | — | 46 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 213,151★ · +6,691★ in 7d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 322,915★ · +4,741★ in 7d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[obra/superpowers](https://github.com/obra/superpowers)** · 337,860★ · +3,529★ in 7d  
  An agentic skills framework & software development methodology that works.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 163,757★ · +3,379★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 208,077★ · +2,633★ in 7d  
  Public repository for Agent Skills
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 241,199★ · +2,036★ in 7d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 175,494★ · +1,997★ in 7d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 66,493★ · +1,294★ in 7d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 144,028★ · +1,225★ in 7d  
  Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 60,038★ · +475★ in 7d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 69,893★ · +168★ in 7d  
  from vibe coding to agentic engineering - practice makes claude perfect

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 160,952★ · +2,853★ in 7d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 122,921★ · +799★ in 7d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** · 96,415★ · +640★ in 7d  
  Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more.
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 80,202★ · +461★ in 7d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 50,018★ · +267★ in 7d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 34,000★ · +119★ in 7d  
  Cognee is the open-source agent memory SDK. Give your AI agents persistent long-term for free
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,504★ · +115★ in 7d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,372★ · +89★ in 7d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 15,059★ · +84★ in 7d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,603★ · +55★ in 7d  
  Open source index for coding agents. Up to 99% fewer files opened, plus the callers, tests, history, performance and production errors behind every function.
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,776★ · +13★ in 7d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 56,383★ · +1,168★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 139,194★ · +1,160★ in 7d  
  LLM inference in C/C++
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 44,327★ · +296★ in 7d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,365★ · +44★ in 7d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 79,972★ · +2,002★ in 7d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 126,768★ · +1,362★ in 7d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 56,383★ · +1,168★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 89,887★ · +855★ in 7d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 82,085★ · +411★ in 7d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 272,263★ · +3,308★ in 7d  
  The agent that grows with you
- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 121,920★ · +1,727★ in 7d  
  The open-source app everyone uses to manage agents at work
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 161,236★ · +1,553★ in 7d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 233,088★ · +1,492★ in 7d  
  The open source coding agent.
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 84,332★ · +1,253★ in 7d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 127,151★ · +1,087★ in 7d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 60,450★ · +1,019★ in 7d  
  The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostable.
- **[openai/codex](https://github.com/openai/codex)** · 138,485★ · +956★ in 7d  
  Lightweight coding agent that runs in your terminal
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 159,289★ · +872★ in 7d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 28,059★ · +661★ in 7d  
  Orchestrate multiple coding agents from desktop and mobile
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 95,552★ · +482★ in 7d  
  🙌 OpenHands: AI-Driven Development
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 22,605★ · +230★ in 7d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,456★ · +230★ in 7d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,523★ · +169★ in 7d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,273★ · +49★ in 7d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 104,005★ · +6,996★ in 7d  
  Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 88,538★ · +1,400★ in 7d  
  Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 67,438★ · +1,278★ in 7d  
  DeepTutor: Lifelong Personalized Tutoring. Open-Source Docs: https://deeptutor.info
- **[usestrix/strix](https://github.com/usestrix/strix)** · 80,454★ · +978★ in 7d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 62,842★ · +882★ in 7d  
  The open-source AI voice studio. Clone, dictate, create.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 126,348★ · +644★ in 7d  
  TradingAgents: Towards Agentic Finance Research
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 123,478★ · +508★ in 7d  
  Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 40,073★ · +290★ in 7d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,496★ · +162★ in 7d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,553★ · +61★ in 7d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 140,548★ · +3,915★ in 7d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 163,757★ · +3,379★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 155,559★ · +1,233★ in 7d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 112,248★ · +833★ in 7d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.

## New entrants — newly starred since the last refresh (`2026-12-12`)

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [cjpais/Handy](https://github.com/cjpais/Handy) | 42,592 | Rust | Hot | A free, open source, and extensible speech-to-text application that works completely… |
| [PurpleDoubleD/locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 9,024 | TypeScript | Hot | The all-in-one local AI studio for your desktop: chat, image and video generation an… |
| [anshpay/simbox](https://github.com/anshpay/simbox) | 3,337 | Python | Hot | Run Apple's ecosystem at near-native speed on Linux, zero-VM iOS/iPadOS/watchOS/tvOS… |
| [techjarves/Uncensored-Local-AI-Multiplatform](https://github.com/techjarves/Uncensored-Local-AI-Multiplatform) | 1,975 | Dart | Declining | A cross-platform Flutter app that runs uncensored, 100% offline open-source AI model… |
| [iternal-technologies-community/blockify-agentic-data-optimization](https://github.com/iternal-technologies-community/blockify-agentic-data-optimization) | 321 | Python | Declining | Blockify: Agentic data optimization for enterprise RAG and agentic search. Blockify … |
| [openlayer-ai/jevals](https://github.com/openlayer-ai/jevals) | 128 | Python | Rising | Agent evals and guardrails as Jev decisions: one request per trace, a fraction of a … |
| [hqm/rscode](https://github.com/hqm/rscode) | 53 | C | Mature | Reed-Solomon encode/decode error correction library, in ANSI C |
| [RealHacker/jeveval](https://github.com/RealHacker/jeveval) | 13 | Go | Mature | Code to test Jev model against LLMs on a few benchmarks |
| [willkelly/jev-evaluation](https://github.com/willkelly/jev-evaluation) | 3 | Python | Rising | An adversarial evaluation of TypeSafe's jev decision model: nine experiments and 28 … |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 186-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [axios/axios](https://github.com/axios/axios) | 1.7 | -22.0 | **-1275%** of prior pace | 6d ago | Classic |
| [phoenixframework/phoenix](https://github.com/phoenixframework/phoenix) | 1.2 | -11.0 | **-939%** of prior pace | 1d ago | Classic |
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 4.5 | -21.7 | **-477%** of prior pace | 0d ago | Hot |
| [TanStack/query](https://github.com/TanStack/query) | 5.4 | -21.6 | **-396%** of prior pace | 0d ago | Classic |
| [Kludex/starlette](https://github.com/Kludex/starlette) | 2.5 | -6.3 | **-256%** of prior pace | 12d ago | Classic |
| [folke/lazy.nvim](https://github.com/folke/lazy.nvim) | 4.1 | -6.6 | **-159%** of prior pace | 5mo ago | Mature |
| [TanStack/router](https://github.com/TanStack/router) | 4.4 | -6.4 | **-146%** of prior pace | 0d ago | Classic |
| [TanStack/table](https://github.com/TanStack/table) | 3.4 | -4.7 | **-137%** of prior pace | 6d ago | Classic |
| [docker/compose](https://github.com/docker/compose) | 9.2 | -11.4 | **-124%** of prior pace | 0d ago | Classic |
| [simonw/llm](https://github.com/simonw/llm) | 5.0 | -4.3 | **-86%** of prior pace | 0d ago | Classic |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 1.6 | -1.1 | **-73%** of prior pace | 8mo ago | Declining |
| [nvm-sh/nvm](https://github.com/nvm-sh/nvm) | 13.8 | -7.9 | **-57%** of prior pace | 3d ago | Classic |
| [fastapi/typer](https://github.com/fastapi/typer) | 5.6 | -3.1 | **-56%** of prior pace | 5d ago | Classic |
| [microsoft/vscode](https://github.com/microsoft/vscode) | 50.5 | -28.3 | **-56%** of prior pace | 0d ago | Classic |
| [redis/redis](https://github.com/redis/redis) | 16.8 | -9.0 | **-53%** of prior pace | 0d ago | Classic |

**Left the dataset since `2026-12-12`** (4: archived upstream, renamed or unstarred): `apartresearch/interpretability-starter`, `iternal-technologies-partners/blockify-agentic-data-optimization`, `kaiser-data/interview-prep-suite`, `transformerlab/transformerlab-app`

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **20 of the graph's 39 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 10** (8): `stablyai/orca`, `heygen-com/hyperframes`, `DietrichGebert/ponytail`, `tt-a1i/archify`, `affaan-m/ECC`, `lemomo-ai/lemo-opuscar`, `Graphify-Labs/graphify`, `JuneYaooo/rea-video`
- **Community 2** (6): `Niko1221/Strata`, `nextlevelbuilder/ui-ux-pro-max-skill`, `NousResearch/hermes-agent`, `tashfeenahmed/freellmapi`, `yetone/magpie`, `amosblomqvist/learnharness`
- **Community 9** (4): `sindresorhus/awesome`, `Leonxlnx/taste-skill`, `awesome-selfhosted/awesome-selfhosted`, `msitarzewski/agency-agents`
- **Community 18** (3): `magnitudedev/magnitude`, `mattpocock/skills`, `mksglu/context-mode`
- **Community 3** (2): `wrong-nebula/sculta`, `h4ckf0r0day/obscura`
- **Community 24** (2): `pbakaus/impeccable`, `anthropics/skills`
- **Community 14** (2): `cursor/plugins`, `firecrawl/firecrawl`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.435) — topics: ai-agents, claude, claude-code, developer-tools
- `yetone/magpie` ⇄ `NousResearch/hermes-agent` (w=0.273) — topics: claude-code, codex, llm, ai-agents
- `lemomo-ai/lemo-opuscar` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: ai-agents, claude, claude-code, agent-skills
- `tt-a1i/archify` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: developer-tools, agent-skills, ai-agents, claude-code
- `wrong-nebula/sculta` ⇄ `h4ckf0r0day/obscura` (w=0.237) — topics: rust; authors: MSedgeMC
- `wrong-nebula/sculta` ⇄ `magnitudedev/magnitude` (w=0.224) — authors: MSedgeMC, HEOJUNFO
- `lemomo-ai/lemo-opuscar` ⇄ `heygen-com/hyperframes` (w=0.212) — topics: ai-agents, ai-video, animation, claude-code
- `pbakaus/impeccable` ⇄ `anthropics/skills` (w=0.200) — topics: agent-skills
- `JuneYaooo/rea-video` ⇄ `amosblomqvist/learnharness` (w=0.100) — authors: Sinfinal, RubberDuck-OpenSourceTeam

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 9
- **TypeScript** — 8
- **JavaScript** — 8
- **Rust** — 5
- **—** — 4
- **Shell** — 3
- **C++** — 1
- **Go** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-22, 2026-11-23, 2026-11-30, 2026-12-05, 2026-12-06, 2026-12-07, 2026-12-12, 2026-12-14 (36 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 3,066 · Window: 2026-12-07 → 2026-12-14 (7d) · Snapshot: 2026-12-14T23:11:43.276Z</sub>
