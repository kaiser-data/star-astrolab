# Trending Now — What's Actually Moving in Your Stars

> Derived from **kaiser-data**'s 3,113 starred repos (snapshot `2026-12-12T23:32:31.551Z`), cross-referenced with the repo-similarity graph (3,113 nodes / 10,448 edges, 47 communities).
>
> Generated 2026-12-12 by `scripts/reports/trending_now.py` (regenerate any time — no API cost).

![Biggest star gains (7d)](assets/trending-now-top-tools.svg)

![Repos by movement type](assets/trending-now-categories.svg)


## Executive summary

- **This is the only report here that measures *change* rather than describing a landscape.** Every other report curates a taxonomy and renders it against the current vintage; this one diffs archived snapshots to show what actually moved.
- **Window**: `2026-12-05` → `2026-12-12` (**7 days**), covering the **3,006 repos** present in both snapshots. Long-run comparisons use `2026-06-11` → `2026-12-12` (**184 days**).
  - The immediately preceding snapshot (`2026-12-06`) is only 6 days before this one — too short to separate signal from noise — so the baseline was widened to the newest snapshot at least 7 days back.
- **2,250 repos gained stars** in the recent window, adding **474,464★** between them.
- **71 repos are new to the dataset** since the last refresh (`2026-12-06`) — newly starred, so they have no baseline to diff and are listed separately.
- **9 repos left the dataset** since `2026-12-06` (archived, renamed or unstarred) — see *Cooling off*.
- **Measured, not estimated.** `classified.json` carries a `momentum` field, but it is a lifetime-stars/day proxy (its own source comment calls it "a serviceable proxy"). Everything below is observed snapshot-to-snapshot movement over a known number of days.

## How to read this

| Board | Question it answers | Bias to watch |
|---|---|---|
| **Fastest risers** | What gained the most stars outright? | Favours repos that are already huge — a 1% move on 100k stars beats a doubling at 500. |
| **Breakouts** | What grew fastest *relative to its size*? | Favours small repos; floored at 300★ baseline so noise doesn't win. |
| **Sustained climbers** | What has compounded over the long window? | Smooths out one-off spikes (a HN front page, a launch). |
| **New entrants** | What did you just start following? | Not growth at all — these have no baseline. |
| **Cooling off** | What is still growing, but much slower than it was? | Deceleration usually means a launch spike ending, not a project dying. |

## Fastest risers — absolute (2026-12-05 → 2026-12-12, 7d)

Raw star gain over the window. `Stars/day` normalizes for window length so this stays comparable across refreshes of different spacing.

| # | Repo | Gain | Stars/day | Stars now | Lang | Lifecycle | Activity |
|---|---|---|---|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | **+23,511** | 3358.7 | 177,675 | TypeScript | Hot | very active |
| 2 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+11,167** | 1595.3 | 61,521 | C++ | Hot | very active |
| 3 | [morluto/rea](https://github.com/morluto/rea) | **+8,925** | 1275.0 | 497,420 | TypeScript | Hot | very active |
| 4 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+8,711** | 1244.4 | 18,362 | Rust | Hot | very active |
| 5 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **+7,494** | 1070.6 | 139,649 | — | Rising | active |
| 6 | [hindsightai/hindsight](https://github.com/hindsightai/hindsight) | **+7,343** | 1049.0 | 71,991 | Python | Hot | very active |
| 7 | [mattpocock/skills](https://github.com/mattpocock/skills) | **+7,023** | 1003.3 | 345,611 | Shell | Hot | very active |
| 8 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | **+6,249** | 892.7 | 210,545 | JavaScript | Hot | very active |
| 9 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **+5,901** | 843.0 | 321,820 | JavaScript | Hot | very active |
| 10 | [tt-a1i/archify](https://github.com/tt-a1i/archify) | **+5,826** | 832.3 | 108,765 | JavaScript | Rising | very active |
| 11 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **+4,770** | 681.4 | 162,965 | Python | Hot | very active |
| 12 | [obra/superpowers](https://github.com/obra/superpowers) | **+4,622** | 660.3 | 336,862 | Shell | Mature | active |
| 13 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **+4,566** | 652.3 | 551,663 | — | Mature | slowing |
| 14 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | **+4,244** | 606.3 | 125,782 | Rust | Hot | very active |
| 15 | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | **+4,226** | 603.7 | 86,260 | JavaScript | Declining | active |
| 16 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | **+4,181** | 597.3 | 126,453 | Python | Hot | very active |
| 17 | [storytold/craft-anything](https://github.com/storytold/craft-anything) | **+4,027** | 575.3 | 52,097 | Rust | Hot | very active |
| 18 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **+3,767** | 538.1 | 99,122 | TypeScript | Hot | very active |
| 19 | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | **+3,577** | 511.0 | 69,764 | CSS | Hot | active |
| 20 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | **+3,570** | 510.0 | 160,265 | Python | Hot | very active |

## Breakouts — fastest relative growth (≥300★ baseline)

Percent growth over the same 7-day window. The baseline floor keeps small-number noise off the board — a repo going 8★ → 20★ is not a trend.

| # | Repo | Growth | Gain | Stars now | What it is |
|---|---|---|---|---|---|
| 1 | [anomalyco/deadbolt](https://github.com/anomalyco/deadbolt) | **+111%** | +496 | 944 | — |
| 2 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | **+90%** | +8,711 | 18,362 | Open source inference engine that spreads models across your GPU, RAM, and SSD so they r… |
| 3 | [dmtrKovalenko/fframes](https://github.com/dmtrKovalenko/fframes) | **+45%** | +2,154 | 6,907 | programmatic video rendering framework that is actually fast |
| 4 | [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | **+44%** | +233 | 760 | Text to vertical video in 100+ styles: AI codes each scene (HTML/SVG/WebGL), renders a 9… |
| 5 | [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) | **+42%** | +385 | 1,302 | — |
| 6 | [pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) | **+29%** | +986 | 4,410 | AI testers that use your mobile app like real users. 20 Claude Code agents on 20 iOS and… |
| 7 | [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | **+27%** | +1,579 | 7,342 | Don't rewrite it in Rust. Rewrite the 5% that's slow: profile your app, port the hot fun… |
| 8 | [sybil-solutions/skill-distill](https://github.com/sybil-solutions/skill-distill) | **+24%** | +282 | 1,459 | Distill a good Claude Code / Codex session into a skill an open-weight model can follow … |
| 9 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | **+22%** | +11,167 | 61,521 | Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Str… |
| 10 | [alesha-pro/llm.asm](https://github.com/alesha-pro/llm.asm) | **+22%** | +1,280 | 7,135 | Beyond Linux, CUDA, and the OS: bare-metal UEFI Ring-0 self-evolving AI OS running Qwen4… |
| 11 | [erkamyaman/rust-anything](https://github.com/erkamyaman/rust-anything) | **+21%** | +2,886 | 16,342 | Rewrite your app in Rust, piece by piece, checked against the original at every step. Wo… |
| 12 | [janestreet/agent_skills](https://github.com/janestreet/agent_skills) | **+21%** | +3,247 | 18,497 | Agent skills |
| 13 | [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | **+20%** | +633 | 3,806 | A Claude Code skill that reverse-engineers any animation frame by frame, then proves the… |
| 14 | [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | **+20%** | +960 | 5,781 | Professional Blender 5.3 workflows as Agent Skills for Claude Code, Codex, Gemini CLI, C… |
| 15 | [addyosmani/clarity](https://github.com/addyosmani/clarity) | **+19%** | +75 | 460 | Clarity - an Agent skill for clearer writing |
| 16 | [backnotprop/pstack](https://github.com/backnotprop/pstack) | **+19%** | +1,104 | 7,000 | Use pstack with claude, codex, pi, antigravity - Skills and principles for rigorous AI-a… |
| 17 | [vishakhasadhwani/devops-ai-playbook](https://github.com/vishakhasadhwani/devops-ai-playbook) | **+19%** | +63 | 402 | — |
| 18 | [Orkas-AI/Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | **+18%** | +91 | 585 | AI video editor for coding agents: Claude Code, Codex or Cursor edits your footage, make… |
| 19 | [WordPress/openverse](https://github.com/WordPress/openverse) | **+18%** | +169 | 1,107 | Openverse is a search engine for openly-licensed media. This monorepo includes all appli… |
| 20 | [NVIDIA/kumo-engine](https://github.com/NVIDIA/kumo-engine) | **+17%** | +89 | 600 | Kumo Engine is an accelerator for context generation over structured data, designed for … |

## Sustained climbers — long run (2026-06-11 → 2026-12-12, 184d)

Averaged over the full snapshot history, so a single viral week doesn't dominate. Repos high here *and* in the recent board are compounding, not spiking.

| # | Repo | Stars/day | Total gain | Stars now | Lang | Health |
|---|---|---|---|---|---|---|
| 1 | [obra/superpowers](https://github.com/obra/superpowers) | **609.4** | +112,128 | 336,862 | Shell | 65 |
| 2 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | **589.1** | +108,386 | 321,820 | JavaScript | 79 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | **479.5** | +88,236 | 219,763 | TypeScript | 76 |
| 4 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | **435.7** | +80,177 | 271,110 | Python | 75 |
| 5 | [sindresorhus/awesome](https://github.com/sindresorhus/awesome) | **417.3** | +76,782 | 551,663 | — | 31 |
| 6 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **394.2** | +72,527 | 162,965 | Python | 97 |
| 7 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **393.0** | +72,309 | 99,122 | TypeScript | 79 |
| 8 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | **364.9** | +67,139 | 240,619 | — | 15 |
| 9 | [earendil-works/pi](https://github.com/earendil-works/pi) | **354.0** | +65,127 | 126,905 | TypeScript | 80 |
| 10 | [public-apis/public-apis](https://github.com/public-apis/public-apis) | **346.0** | +63,664 | 504,525 | Python | 64 |
| 11 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | **342.1** | +62,938 | 174,391 | Shell | 62 |
| 12 | [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | **341.6** | +62,850 | 148,947 | Python | 100 |
| 13 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | **338.4** | +62,262 | 160,741 | Rust | 79 |
| 14 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | **323.2** | +59,462 | 232,662 | TypeScript | 79 |
| 15 | [anthropics/skills](https://github.com/anthropics/skills) | **314.8** | +57,932 | 207,419 | Python | 48 |
| 16 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | **298.2** | +54,872 | 126,387 | Go | 79 |
| 17 | [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) | **296.2** | +54,500 | 568,929 | Markdown | 75 |
| 18 | [usestrix/strix](https://github.com/usestrix/strix) | **294.7** | +54,224 | 80,170 | Python | 79 |
| 19 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | **278.7** | +51,281 | 121,333 | TypeScript | 73 |
| 20 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | **273.1** | +50,245 | 139,649 | — | 46 |

## Emerging themes

The boards above are computed; this section is interpretation. Each theme groups movers that are rising for the same underlying reason.

### Skills as the packaging format for agent behaviour

_The single loudest signal in this dataset. A year ago you configured an agent with a prompt; now behaviour ships as a versioned, installable *skill* bundle — and the repos distributing those bundles are growing faster than the agents that consume them. Note what this implies: the moat is moving from the model to the instruction layer._

- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 210,545★ · +6,249★ in 7d  
  Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote.
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 321,820★ · +5,901★ in 7d  
  The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 162,965★ · +4,770★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[obra/superpowers](https://github.com/obra/superpowers)** · 336,862★ · +4,622★ in 7d  
  An agentic skills framework & software development methodology that works.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 207,419★ · +3,386★ in 7d  
  Public repository for Agent Skills
- **[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)** · 240,619★ · +2,321★ in 7d  
  A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 66,217★ · +2,212★ in 7d  
  A skill to stop your coding agent from burying the answer. ADHD-friendly output.
- **[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)** · 174,391★ · +1,417★ in 7d  
  A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy injectors to reality checkers. Each agent is a specialized expert with personality, processes, and proven deliverables.
- **[hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)** · 59,925★ · +589★ in 7d  
  A hand-picked collection of the finest of resources for the most awesome of agents, Claude Code, the undisputed champion of coding companions, from the unstoppable team at Anthropic PBC (no affiliation). A delectable showcase of top tier skills, ambidextrous agents, scintillating status lines, top notch developer tooling, and also we have plugins
- **[garrytan/gstack](https://github.com/garrytan/gstack)** · 143,765★ · +380★ in 7d  
  Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, for Claude Code and other coding agents.
- **[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice)** · 69,842★ · +205★ in 7d  
  from vibe coding to agentic engineering - practice makes claude perfect

### Giving agents a memory of the codebase

_Retrieval over a codebase is being replaced by *pre-indexed structure* — graphs and persistent stores an agent can consult instead of re-reading files every session. This is the same insight the graph in this repo is built on, and it is now one of the fastest-moving categories in your stars._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 160,265★ · +3,570★ in 7d  
  Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill for Claude Code, Cursor, Codex, and Gemini CLI: local deterministic AST parsing, every edge explained, no vector store.
- **[thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)** · 122,711★ · +1,107★ in 7d  
  Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it with AI, and injects relevant context back into future sessions. Works with Claude Code, OpenClaw, Codex, Gemini, Hermes, Copilot, OpenCode + More
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** · 96,277★ · +945★ in 7d  
  Graphs that teach > graphs that impress. Turn any code into an interactive knowledge graph you can explore, search, and ask questions about. Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more.
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 80,117★ · +615★ in 7d  
  Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 49,952★ · +387★ in 7d  
  Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, agent integrations and change-aware test selection.
- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 33,974★ · +145★ in 7d  
  Cognee is the open-source agent memory SDK. Give your AI agents persistent long-term for free
- **[TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory)** · 31,472★ · +141★ in 7d  
  TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusable memory assets (Chat Memory, Skill, LLM-Wiki, Code-Graph) that are governed, shared, and equipped across agents and frameworks.
- **[repowise-dev/repowise](https://github.com/repowise-dev/repowise)** · 8,595★ · +120★ in 7d  
  Open source index for coding agents. Up to 99% fewer files opened, plus the callers, tests, history, performance and production errors behind every function.
- **[langchain-ai/openwiki](https://github.com/langchain-ai/openwiki)** · 18,344★ · +101★ in 7d  
  OpenWiki is a CLI that writes and maintains agent documentation for your codebase.
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 15,030★ · +81★ in 7d  
  Graph-Native Semantic Layer for Trustworthy Enterprise AI
- **[zilliztech/claude-context](https://github.com/zilliztech/claude-context)** · 12,775★ · +25★ in 7d  
  Code search MCP for Claude Code. Make entire codebase the context for any coding agent.

### Frontier models on hardware you already own

_The counter-current to everything above: instead of making API calls cheaper, remove them. Big mixture-of-experts models are being squeezed onto consumer machines, and the repos doing it are among the fastest relative movers in the dataset._

- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 138,985★ · +1,820★ in 7d  
  LLM inference in C/C++
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 56,098★ · +1,558★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 44,233★ · +348★ in 7d  
  AirLLM 2.8T LLM inference with single 4GB GPU
- **[Mesh-LLM/mesh-llm](https://github.com/Mesh-LLM/mesh-llm)** · 4,357★ · +68★ in 7d  
  Distributed AI/LLM for the people. Share compute privately or publicly to power your agents and chat.

### Token economics became a product category

_Context windows got bigger and people started paying for them. These repos exist purely to make agents cheaper to run — compressing tool output, trimming prompts, proxying calls. That a compression layer can add tens of thousands of stars in weeks says the cost pressure is real, not theoretical._

- **[Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code)** · 79,003★ · +2,832★ in 7d  
  Use Claude Code, Codex, Antigravity, VSCode, Pi, and OpenCode (and 6 other harnesses) for free (1.3B+ free tokens) from your terminal, app, IDE, or phone, and now from the browser with native browser sessions (multi-harness + multi-model) like OpenClaw (voice supported + ToS friendly)
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 126,387★ · +1,672★ in 7d  
  why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller tool output, every original recoverable.
- **[JustVugg/colibri](https://github.com/JustVugg/colibri)** · 56,098★ · +1,558★ in 7d  
  A hierarchical inference engine for frontier MoE models: hot experts on the GPU (CUDA, Vulkan), warm ones in RAM, cold ones streamed from NVMe. Written in C, runs on the hardware you already own.
- **[rtk-ai/rtk](https://github.com/rtk-ai/rtk)** · 89,699★ · +988★ in 7d  
  CLI proxy that reduces LLM token consumption by 60-90% on common dev commands. Single Rust binary, zero dependencies
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** · 81,976★ · +520★ in 7d  
  Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.

### The coding-agent harness field is still splitting, not consolidating

_Terminal coding agents keep multiplying rather than converging on a winner, and a second layer has appeared above them: switchers, meta-harnesses, and orchestrators whose job is to manage the agents themselves._

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** · 271,110★ · +3,028★ in 7d  
  The agent that grows with you
- **[paperclipai/paperclip](https://github.com/paperclipai/paperclip)** · 121,333★ · +2,105★ in 7d  
  The open-source app everyone uses to manage agents at work
- **[anomalyco/opencode](https://github.com/anomalyco/opencode)** · 232,662★ · +1,785★ in 7d  
  The open source coding agent.
- **[farion1231/cc-switch](https://github.com/farion1231/cc-switch)** · 160,741★ · +1,749★ in 7d  
  A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only official website: ccswitch.io
- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 126,905★ · +1,430★ in 7d  
  AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 84,181★ · +1,352★ in 7d  
  🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. Features adaptive memory, self-learning intelligence, federation, vector RAG integration, and native Claude Code / Codex / Hermes and many more Integrated
- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 60,247★ · +1,231★ in 7d  
  The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostable.
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 27,924★ · +958★ in 7d  
  Orchestrate multiple coding agents from desktop and mobile
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 159,086★ · +946★ in 7d  
  Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands.
- **[openai/codex](https://github.com/openai/codex)** · 138,093★ · +837★ in 7d  
  Lightweight coding agent that runs in your terminal
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 95,436★ · +603★ in 7d  
  🙌 OpenHands: AI-Driven Development
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,396★ · +291★ in 7d  
  An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, subagents and message gateway, it handles different levels of tasks that could take minutes to hours.
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 22,535★ · +252★ in 7d  
  High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,499★ · +186★ in 7d  
  OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering.
- **[vercel/eve](https://github.com/vercel/eve)** · 6,258★ · +56★ in 7d  
  The Open Framework for Building Agents

### Agents are leaving the terminal for specific jobs

_The generalist assistant is being joined by vertical agents pointed at one domain — pentesting, trading, tutoring, job hunting, video. These grow on usefulness to a specific audience rather than on developer-tool hype._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 99,122★ · +3,767★ in 7d  
  Open-source AI video editor: edit your own footage, or create and remake any video with Claude Code, Codex or the free Studio app. Write HTML, render MP4. By HeyGen.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** · 88,114★ · +1,750★ in 7d  
  Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)** · 67,068★ · +1,654★ in 7d  
  DeepTutor: Lifelong Personalized Tutoring. Open-Source Docs: https://deeptutor.info; Product for everyone: https://deeptutor.studio/.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 126,187★ · +1,567★ in 7d  
  TradingAgents: Towards Agentic Finance Research
- **[usestrix/strix](https://github.com/usestrix/strix)** · 80,170★ · +1,226★ in 7d  
  Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 62,713★ · +950★ in 7d  
  The open-source AI voice studio. Clone, dictate, create.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 123,322★ · +621★ in 7d  
  Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)** · 39,995★ · +418★ in 7d  
  "Vibe-Trading: Your Personal Trading Agent"
- **[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)** · 33,459★ · +200★ in 7d  
  Privacy-first AI meeting note taker for Windows, macOS and Linux. Free, open source (MIT). On-device Whisper/Parakeet transcription and speaker diarization, no meeting bot. Open-source alternative to Granola, Otter and Fireflies. https://meetily.ai
- **[Canner/WrenAI](https://github.com/Canner/WrenAI)** · 18,533★ · +61★ in 7d  
  GenBI (Generative BI) for AI agents, an open-source, governed text-to-SQL through an open context layer that turns natural-language questions into trusted dashboards, charts, and SQL across 20+ data sources, such as BigQuery, Snowflake, PostgreSQL, ClickHouse, Amazon Redshift, Databricks and more.

### Design and spec as agent-readable artifacts

_If an agent writes the code, the leverage moves upstream to the spec and the design system. These repos turn intent into something an agent can consume directly._

- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 139,649★ · +7,494★ in 7d  
  A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** · 162,965★ · +4,770★ in 7d  
  An AI skill that provides design intelligence for building professional UI/UX across multiple platforms.
- **[github/spec-kit](https://github.com/github/spec-kit)** · 155,340★ · +1,654★ in 7d  
  💫 Toolkit to help you get started with SDD or any other process!
- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 112,065★ · +1,182★ in 7d  
  The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos with your team and AI agents. Share work, exchange feedback, and iterate together in one workspace.

## New entrants — newly starred since the last refresh (`2026-12-06`)

These joined the dataset during this window, so they have no baseline to diff. They are what *you* just found interesting, which is its own kind of trend signal.

| Repo | Stars | Lang | Lifecycle | What it is |
|---|---|---|---|---|
| [avelino/awesome-go](https://github.com/avelino/awesome-go) | 199,218 | Go | Classic | A curated list of awesome Go frameworks, libraries and software |
| [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | 98,106 | TypeScript | Hot | The best way to control Claude Code, Codex and more from any computer or phone |
| [JetBrains/kotlin](https://github.com/JetBrains/kotlin) | 53,790 | Kotlin | Classic | The Kotlin Programming Language. |
| [meta/astryx](https://github.com/meta/astryx) | 36,081 | TypeScript | Hot | An open source design system that's fully customizable and agent ready |
| [KnifeLemon/Filee](https://github.com/KnifeLemon/Filee) | 35,752 | C# | Hot | Free, open-source file converter. Convert 300+ formats offline by drag & drop — imag… |
| [ComposioHQ/composio](https://github.com/ComposioHQ/composio) | 31,565 | TypeScript | Mature | Composio powers 1000+ toolkits, tool search, context management, authentication, and… |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | 19,449 | Rust | Hot | A 1.2 MB pure-Rust 3D modeling engine for AI agents, an independent alternative to h… |
| [lidge-jun/opencodex](https://github.com/lidge-jun/opencodex) | 19,022 | TypeScript | Hot | Universal provider proxy for OpenAI Codex & Claude Code — use any LLM (Claude, Gemin… |
| [libracoder/kiri](https://github.com/libracoder/kiri) | 17,602 | Rust | Hot | Small, fast containers on macOS, Windows and Linux, plus free public links to share … |
| [nightly-labs/openbot](https://github.com/nightly-labs/openbot) | 16,506 | TypeScript | Hot | A local-first desktop workspace for persistent AI teammates. Run Codex, Claude, and … |
| [genspark-ai/genoffice](https://github.com/genspark-ai/genoffice) | 14,614 | TypeScript | Hot | Free, open-source AI Office suite: Docs, Sheets, Slides, PDF, Markdown and HTML edit… |
| [retejs/rete](https://github.com/retejs/rete) | 12,337 | TypeScript | Mature | JavaScript framework for visual programming |
| [microsoft/FreeHand](https://github.com/microsoft/FreeHand) | 10,923 | Python | Hot | The bitter lesson, applied to agent harnesses: preset workflows help weaker models b… |
| [flowsint/flowsint](https://github.com/flowsint/flowsint) | 10,343 | TypeScript | Hot | A modern platform for visual, flexible, and extensible graph-based investigations. F… |
| [rehan-remade/universal-modder](https://github.com/rehan-remade/universal-modder) | 10,163 | Python | Hot | Point Claude at any game. Skills, tools and the fal MCP that let Claude Code mod alm… |
| [chenyme/grok2api](https://github.com/chenyme/grok2api) | 7,931 | Go | Hot | Multi-account API gateway for Grok Build, Grok Web, and Grok Console |
| [n8n-io/nod](https://github.com/n8n-io/nod) | 7,469 | TypeScript | Hot | Open source personal agent with its own computer. It chases invoices, preps your cal… |
| [jesdga95/basalt](https://github.com/jesdga95/basalt) | 6,423 | C++ | Hot | Local inference engine optimized for NVIDIA Blackwell |
| [dograh-hq/dograh](https://github.com/dograh-hq/dograh) | 6,396 | Python | Hot | Open source voice AI platform. Self-hosted alternative to Vapi and Retell. On Prem, … |
| [serafimcloud/21st](https://github.com/serafimcloud/21st) | 5,663 | TypeScript | Abandoned | npm for design engineers: largest marketplace of shadcn/ui-based React Tailwind comp… |
| [gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) | 5,471 | Python | Hot | f*ck_data_brokers.py is a free, open-source Python script that sends opt-out and del… |
| [lucasmarkes/hairline](https://github.com/lucasmarkes/hairline) | 4,840 | TypeScript | Rising | Isometric line figures that answer the pointer. For React and for anything with a DO… |
| [build123d/build123d](https://github.com/build123d/build123d) | 4,088 | Python | Classic | A python CAD programming library |
| [zeronsh/zeron](https://github.com/zeronsh/zeron) | 3,932 | Rust | Hot | A native control plane for Claude Code, Codex, Cursor, Devin and other coding agents… |
| [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) | 3,708 | JavaScript | Hot | Your app looks AI-generated. Vincent Van Gogh noticed. An agent skill that finds and… |
| [Ataraxy-Labs/sem](https://github.com/Ataraxy-Labs/sem) | 3,686 | Rust | Hot | Semantic version control => entity-level diffs, blame, and impact analysis on top of… |
| [nanocurrency/nano-node](https://github.com/nanocurrency/nano-node) | 3,529 | C++ | Mature | Nano is digital currency. Its ticker is: XNO and its currency symbol is: Ӿ |
| [DEEIX-AI/Winc](https://github.com/DEEIX-AI/Winc) | 3,204 | Rust | Rising | winc is a desktop editor built with Rust and CPUI, our own UI toolkit. It starts in … |
| [joye61/pic-smaller](https://github.com/joye61/pic-smaller) | 2,906 | TypeScript | Mature | Pic Smaller – Compress JPEG, PNG, WEBP, AVIF, SVG and GIF images intelligently |
| [amap-cvlab/ABot-World](https://github.com/amap-cvlab/ABot-World) | 2,666 | Python | Rising | Reliable Physical Intelligence via Scaling |
| [fastapi-practices/fastapi-best-architecture](https://github.com/fastapi-practices/fastapi-best-architecture) | 2,638 | Python | Classic | Enterprise-level backend architecture solution with fastapi、sqlalchemy,、celery、pydan… |
| [ibm-opensource/AssetOpsBench](https://github.com/ibm-opensource/AssetOpsBench) | 2,584 | Python | Hot | AssetOpsBench - Industry 4.0: A unified benchmark and framework for building, orches… |
| [danielwh2/sprite-stacking](https://github.com/danielwh2/sprite-stacking) | 2,319 | HTML | Rising | Agent skill: turn four pixel art views into fake-3D sprites you can spin. Works with… |
| [laravel/go](https://github.com/laravel/go) | 2,114 | TypeScript | Hot | Laravel Go is a full-stack web framework for ambitious applications. |
| [QwinkleTee/fastsh](https://github.com/QwinkleTee/fastsh) | 2,043 | Rust | Rising | Fast native Windows 10/11 command runner, smart web distiller, and MCP server in a s… |
| [DEEIX-AI/DEEIX-Chat](https://github.com/DEEIX-AI/DEEIX-Chat) | 1,659 | Go | Hot | An enterprise AI workspace for model routing, multimodal chat, files, tools, billing… |
| [liebridunin1973/meshmuse](https://github.com/liebridunin1973/meshmuse) | 1,437 | — | Rising | AI assistant and MCP bridge for Blender: chat with a local or cloud model that build… |
| [EL4CTEO/rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp) | 1,370 | Rust | Hot | Blender MCP, in Rust. 20x faster tool calls. |
| [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) | 1,214 | Python | Rising | ACE Music V1 Flash: text to whole songs on your own computer, streamed faster than t… |
| [lasgroup/SDPO](https://github.com/lasgroup/SDPO) | 1,168 | Python | Declining | Reinforcement Learning via Self-Distillation (SDPO) |
| _…and 31 more_ | | | | |

## Cooling off

Deceleration, not decline. These averaged ≥1★/day across the 184-day long window but are now running below 40% of that rate. Most are still gaining — just far more slowly than they were, which is usually the tail of a launch spike rather than a problem.

| Repo | Long-run ★/day | Recent ★/day | Now at | Last push | Lifecycle |
|---|---|---|---|---|---|
| [axios/axios](https://github.com/axios/axios) | 1.7 | -19.1 | **-1104%** of prior pace | 4d ago | Classic |
| [phoenixframework/phoenix](https://github.com/phoenixframework/phoenix) | 1.2 | -9.7 | **-824%** of prior pace | 0d ago | Classic |
| [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 5.2 | -11.7 | **-227%** of prior pace | 0d ago | Hot |
| [Avaiga/taipy](https://github.com/Avaiga/taipy) | 1.2 | -1.0 | **-84%** of prior pace | 4mo ago | Mature |
| [microsoft/vscode](https://github.com/microsoft/vscode) | 50.9 | -27.3 | **-54%** of prior pace | 0d ago | Classic |
| [suno-ai/bark](https://github.com/suno-ai/bark) | 1.4 | -0.7 | **-50%** of prior pace | 2.3y ago | Abandoned |
| [nvm-sh/nvm](https://github.com/nvm-sh/nvm) | 13.9 | -6.1 | **-44%** of prior pace | 1d ago | Classic |
| [docker/compose](https://github.com/docker/compose) | 9.2 | -3.7 | **-41%** of prior pace | 2d ago | Classic |
| [russellromney/honker](https://github.com/russellromney/honker) | 1.3 | -0.4 | **-34%** of prior pace | 20d ago | Rising |
| [TanStack/query](https://github.com/TanStack/query) | 5.9 | -1.3 | **-22%** of prior pace | 1d ago | Classic |
| [hesamsheikh/awesome-openclaw-usecases](https://github.com/hesamsheikh/awesome-openclaw-usecases) | 1.6 | -0.3 | **-18%** of prior pace | 8mo ago | Declining |
| [sheeki03/tirith](https://github.com/sheeki03/tirith) | 2.0 | -0.3 | **-15%** of prior pace | 1d ago | Rising |
| [THUDM/GLM](https://github.com/THUDM/GLM) | 1.0 | -0.1 | **-14%** of prior pace | 3.1y ago | Abandoned |
| [Memento-Teams/Memento](https://github.com/Memento-Teams/Memento) | 1.4 | -0.1 | **-10%** of prior pace | 1.2y ago | Abandoned |
| [visenger/awesome-mlops](https://github.com/visenger/awesome-mlops) | 2.0 | -0.1 | **-7%** of prior pace | 2.1y ago | Abandoned |

**Left the dataset since `2026-12-06`** (9: archived upstream, renamed or unstarred): `IBM/AssetOpsBench`, `NVIDIA/NeMo-Agent-Toolkit`, `RightNow-AI/openfang`, `RightNow-AI/picolm`, `RightNow-AI/qwen3.5-triton`, `aws-samples/aws-machine-learning-university-accelerated-nlp`, `gumyr/build123d`, `reconurge/flowsint`, `wrong-nebula/forma`

## Graph analysis — where the movement clusters

**Community clustering.** The top 40 risers span **18 of the graph's 47 communities** — the more concentrated they are, the more this looks like one trend rather than broad drift.

- **Community 1** (7): `nextlevelbuilder/ui-ux-pro-max-skill`, `debpalash/VoiceStudio`, `heygen-com/hyperframes`, `lemomo-ai/lemo-opuscar`, `tashfeenahmed/freellmapi`, `NousResearch/hermes-agent`, `amosblomqvist/learnharness`
- **Community 3** (6): `stablyai/orca`, `DietrichGebert/ponytail`, `affaan-m/ECC`, `tt-a1i/archify`, `cathrynlavery/diagram-design`, `JuneYaooo/rea-video`
- **Community 17** (4): `magnitudedev/magnitude`, `mattpocock/skills`, `pbakaus/impeccable`, `mksglu/context-mode`
- **Community 0** (3): `morluto/rea`, `andrewyng/openworker`, `erkamyaman/rust-anything`
- **Community 7** (3): `sindresorhus/awesome`, `Leonxlnx/taste-skill`, `awesome-selfhosted/awesome-selfhosted`
- **Community 14** (2): `Niko1221/Strata`, `Nutlope/hallmark`
- **Community 16** (2): `hindsightai/hindsight`, `Infisical/infisical`
- **Community 21** (2): `Graphify-Labs/graphify`, `xerj-org/xerj`
- **Community 13** (2): `janestreet/agent_skills`, `ChromeDevTools/chrome-devtools-mcp`

**Direct links between risers** (similarity edges where both endpoints are climbing) — co-movement suggests a shared driver:

- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.435) — topics: ai-agents, claude, claude-code, developer-tools
- `erkamyaman/rust-anything` ⇄ `morluto/rea` (w=0.333) — topics: agent-skills, claude-code, mcp, rust
- `lemomo-ai/lemo-opuscar` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: ai-agents, claude, claude-code, agent-skills
- `tt-a1i/archify` ⇄ `DietrichGebert/ponytail` (w=0.250) — topics: developer-tools, agent-skills, ai-agents, claude-code
- `morluto/rea` ⇄ `heygen-com/hyperframes` (w=0.226) — topics: mcp, agent-skills, claude-code, typescript
- `lemomo-ai/lemo-opuscar` ⇄ `heygen-com/hyperframes` (w=0.212) — topics: ai-agents, ai-video, animation, claude-code
- `JuneYaooo/rea-video` ⇄ `amosblomqvist/learnharness` (w=0.098) — authors: Sinfinal, RubberDuck-OpenSourceTeam

**What the risers are written in** — language mix of the top 40 movers:

- **Python** — 10
- **TypeScript** — 9
- **JavaScript** — 7
- **Rust** — 5
- **—** — 4
- **Shell** — 2
- **C++** — 1
- **CSS** — 1

## Methodology & caveats

- **Source**: `data/snapshots/*.json` diffed against `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Snapshots available**: 2026-06-11, 2026-07-13, 2026-07-19, 2026-07-20, 2026-07-27, 2026-08-07, 2026-08-11, 2026-08-28, 2026-08-29, 2026-08-31, 2026-09-06, 2026-09-07, 2026-09-12, 2026-09-14, 2026-09-21, 2026-09-25, 2026-09-28, 2026-09-29, 2026-10-05, 2026-10-10, 2026-10-11, 2026-10-19, 2026-10-24, 2026-10-26, 2026-11-01, 2026-11-02, 2026-11-09, 2026-11-16, 2026-11-22, 2026-11-23, 2026-11-30, 2026-12-05, 2026-12-06, 2026-12-12 (34 vintages). `build_index.py` archives one per refresh, keyed by the dataset's `generatedAt` date.
- **Windows are uneven.** Snapshots are taken when the data is refreshed, not on a fixed cadence — consecutive vintages here range from 1 day to several weeks apart. The recent window therefore does not always use the immediately preceding snapshot: it uses the newest one at least 7 days back, because a 1-day window amplifies noise far more than it reveals movement. Per-day normalization keeps the boards comparable across refreshes either way.
- **Star counts are a popularity signal, not a quality one.** A launch post, a conference talk, or a newsletter mention moves stars without anything changing in the code.
- **Only repos present in both snapshots are diffed.** Newly starred repos appear under *New entrants* with no growth figure; unstarred repos silently drop out.
- **The theme layer is hand-written** against the computed boards and does not refresh itself. Re-curate it when the movers change shape.
- Re-run after a fresh `classified.json` to refresh every board.

<sub>Repos tracked: 3,006 · Window: 2026-12-05 → 2026-12-12 (7d) · Snapshot: 2026-12-12T23:32:31.551Z</sub>
