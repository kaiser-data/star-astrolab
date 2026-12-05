# Agent Skills — How to Write, Measure, Slim Down and Secure Them

> Derived from **kaiser-data**'s 3,017 starred repos (snapshot `2026-12-05T03:05:18.795Z`), cross-referenced with the repo-similarity graph (3,017 nodes / 10,032 edges).
>
> Generated 2026-12-05 by `scripts/reports/agent_skills.py` (regenerate any time — no API cost).

![Top tools by stars](assets/agent-skills-top-tools.svg)

![Tools per category](assets/agent-skills-categories.svg)


## Executive summary

- **33 repos about making skills better** (2,454,630★), sorted by the stage of a skill's life they help with. Skill *packs* (collections of content) are left to the Claude Code Superpowers report; this one is about the craft.
- **Most skills are never measured.** Only a few repos here test a skill against a baseline: `microsoft/waza` (graded trials, token budgets, eval coverage) and `stevesolun/ctx` (cheapest setup that stays reliable on your own repo). Start there before tuning wording.
- **Context cost is the quiet tax.** Every installed skill's description sits in the context on every turn; the body loads when triggered. Cut both: short descriptions, bodies split into files loaded on demand (`book-to-skill`), unused skills removed (`token-optimizer`), and a token budget enforced in review (`waza tokens compare`).
- **The best skills end with a check that can fail.** `hallmark` lints in a real browser and asks a fresh-context reviewer; `fable-mode` and `addyosmani/agent-skills` put a gate on every stage. Copy that shape.
- **Install with suspicion.** NVIDIA's `SkillSpector` dataset found 26.1% of 31,132 public skills vulnerable and 5.2% likely malicious (its own figures). Scan before installing anything from a large catalog.
- **Self-improving skills are promising but thin.** `UpSkill` and `Memento-Skills` evolve skills from runs, but `UpSkill` has stalled, `OpenSpace` left the field (its repo became the unrelated `HKUDS/AgentPilot`), and none publishes an independent evaluation. `ECC` is the maintained option today.
- **New stars in this report:** `mattpocock/skills`, `Nutlope/hallmark`, `mocasus/unprompted`.

## The life of a skill

| Stage | The question it answers | Reach for |
|---|---|---|
| **Author & capture** | How do I write (or record) it in the right shape? | `skills`, `superpowers`, `skills` |
| **Evaluate & benchmark** | Does it help, compared with no skill? | `waza`, `skill`, `fable-mode` |
| **Optimize context cost** | What does it cost in tokens, and can that be cut? | `ponytail`, `caveman`, `token-optimizer` |
| **Quality-gate exemplars** | How does the skill check its own output? | `taste-skill`, `agent-skills`, `impeccable` |
| **Self-improving skills** | Can it get better from its own runs? | `ECC`, `OpenViking`, `Memento-Skills` |
| **Discover & distribute** | Is there already one, and how do I ship mine? | `awesome-claude-skills`, `agentic-awesome-skills`, `claude-plugins-official` |
| **Vet & secure** | Is it safe to install? | `SkillSpector`, `AI-Infra-Guard`, `agent-skills` |

## Master comparison

| Repo | Stage | ★ | Health | Activity | Lifecycle | What it does |
|---|---|---|---|---|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills) | Author & capture | 338,588 (▲2,368) | 77 | very active | Hot | Small, composable engineering skills that keep you in control instead of owning the whole process. A model of how short a good skill can be. |
| [obra/superpowers](https://github.com/obra/superpowers) | Author & capture | 332,240 (▲1,699) | 63 | active | Mature | Skills framework plus a method for writing skills test-first: watch the agent fail without the skill, then write only what fixes it. |
| [anthropics/skills](https://github.com/anthropics/skills) | Author & capture | 204,033 (▲1,339) | 49 | active | Mature | The reference for the format: `name` + `description` frontmatter, a template skill, and official examples. Start every skill here. |
| [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) | Author & capture | 39,641 (▲283) | 78 | very active | Hot | Turns a book, a folder or a set of sources into one skill with per-chapter files loaded on demand. Claims 24–51× fewer tokens than pasting the book. |
| [microsoft/skill-recorder](https://github.com/microsoft/skill-recorder) | Author & capture | 5,968 (▲27) | 64 | very active | Rising | Record yourself doing a task once; it reconstructs the intent and ordered steps and turns them into a reusable skill. |
| [microsoft/waza](https://github.com/microsoft/waza) | Evaluate & benchmark | 1,531 (▲6) | 78 | very active | Hot | The most complete skill test bench here: graded trials, model comparisons, eval coverage against SKILL.md, token counts and budget diffs against main. |
| [pinchbench/skill](https://github.com/pinchbench/skill) | Evaluate & benchmark | 1,389 (▲1) | 41 | slowing | Declining | Real-task benchmark for models acting as OpenClaw agents. Useful as a task pool when you build your own skill evals. |
| [mrtooher/fable-mode](https://github.com/mrtooher/fable-mode) | Evaluate & benchmark | 891 | 63 | very active | Rising | A planning-and-verification skill benchmarked three times, with a README that says what the skill does not do. A good template for honest skill claims. |
| [stevesolun/ctx](https://github.com/stevesolun/ctx) | Evaluate & benchmark | 593 | 45 | active | Declining | Tests candidate agent setups (instructions, skills, tools) against real tasks in your repo and applies the cheapest one that stays reliable. |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | Optimize context cost | 204,296 (▲2,204) | 96 | very active | Hot | A 'write less code' skill with an A/B benchmark: −45% tokens and −53% code on 39 tasks, while more risky logic shipped with a test. |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | Optimize context cost | 124,715 (▲802) | 79 | very active | Hot | A skill that makes the agent answer tersely. Claims ~65% fewer output tokens; you trade some readability. |
| [alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer) | Optimize context cost | 3,239 (▲33) | 80 | very active | Rising | Audits where context goes, including unused skills, bloated configs and stale memory, then trims it with hooks. |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Quality-gate exemplars | 125,175 (▲1,678) | 77 | very active | Hot | Design skills that ask for reference images and end with a browser check instead of trusting the first render. |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Quality-gate exemplars | 122,439 (▲891) | 82 | very active | Hot | Engineering skills mapped to a lifecycle (spec → plan → build → test → review → ship), each with its own quality gate. |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Quality-gate exemplars | 121,538 (▲2,124) | 79 | very active | Mature | Design vocabulary for coding agents: steer with named moves, then review with a critique pass. |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Quality-gate exemplars | 82,034 (▲1,570) | 33 | slowing | Declining | Multi-phase security audit skill whose findings are verified independently and written in a machine-readable format. |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | Quality-gate exemplars | 66,187 (▲2,741) | 56 | very active | Hot | Design skill that lints its own result in a real browser against known AI-slop patterns, then hands it to a fresh-context reviewer. Gates in tiers. |
| [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) | Quality-gate exemplars | 64,005 (▲880) | 61 | very active | Hot | One narrow output rule (answer first) packaged as a skill. Shows how small a skill that changes behaviour can be. |
| [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | Quality-gate exemplars | 19,420 (▲91) | 9 | stale | Declining | A single skill file that strips AI tells from prose. Narrow scope, easy to test. |
| [mocasus/unprompted](https://github.com/mocasus/unprompted) | Quality-gate exemplars | 652 | 71 | very active | Rising | Art-directed web-design skill and anti-slop gate: 6 WCAG archetypes, Tailwind v4/shadcn exporters and a 25-rule CLI check the agent must pass. |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Self-improving skills | 315,919 (▲2,451) | 79 | very active | Hot | Harness performance system that turns repeated wins into skills and 'instincts'; plan → test → review → remember → improve. |
| [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | Self-improving skills | 43,180 (▲118) | 97 | very active | Hot | Context database that stores skills next to memory and knowledge as browsable files with generated summaries. |
| [Memento-Teams/Memento-Skills](https://github.com/Memento-Teams/Memento-Skills) | Self-improving skills | 1,594 (▲1) | 27 | slowing | Declining | A skill-centred agent runtime that writes and refines its own skills through reflection and replanning. |
| [HKUDS/UpSkill](https://github.com/HKUDS/UpSkill) | Self-improving skills | 105 | 24 | slowing | Declining | Captures agent failures, distils them into skills validated in a loop, and injects them so a cheaper model can do the job. |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Discover & distribute | 80,937 (▲242) | 24 | slowing | Declining | The most-starred curated list of Claude skills and tools. |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | Discover & distribute | 50,795 (▲190) | 90 | very active | Hot | 2,884+ SKILL.md playbooks plus AAS Core, which lets the agent search the catalog locally and preview a plan. It does not rank skills. |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Discover & distribute | 49,084 (▲326) | 67 | very active | Hot | Anthropic's plugin directory; plugins are how skills ship with hooks, commands and updates. Third-party entries still need vetting. |
| [openclaw/clawhub](https://github.com/openclaw/clawhub) | Discover & distribute | 9,573 (▲4) | 80 | very active | Hot | The skill and plugin registry for OpenClaw. |
| [arcadeai-labs/smithery-cli](https://github.com/arcadeai-labs/smithery-cli) | Discover & distribute | 849 (▲1) | 35 | stale | Declining | CLI to search, install and develop MCP servers and skills from the Smithery registry. |
| [nextlevelbuilder/skillx](https://github.com/nextlevelbuilder/skillx) | Discover & distribute | 205 (▲2) | 74 | very active | Hot | Skill marketplace with semantic search, a leaderboard, and a CLI that reports each skill run's outcome back. |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | Vet & secure | 28,703 (▲404) | 82 | very active | Hot | Scans a skill before install for prompt injection, exfiltration and supply-chain risks. Its dataset: 26.1% of 31,132 skills vulnerable, 5.2% likely malicious. |
| [Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard) | Vet & secure | 7,870 (▲59) | 99 | very active | Hot | Red-teaming platform with a dedicated skills scan next to agent, MCP and infrastructure scans. |
| [tech-leads-club/agent-skills](https://github.com/tech-leads-club/agent-skills) | Vet & secure | 7,242 (▲10) | 75 | very active | Hot | A registry that only publishes verified, tested skills, citing >13% of marketplace skills with critical vulnerabilities. |

## By stage

### Author & capture

_A skill is a `SKILL.md` with two frontmatter fields and instructions. The description decides when it fires; the body is what the agent reads after. Write the smallest skill that changes the behaviour you saw fail._

- **[mattpocock/skills](https://github.com/mattpocock/skills)** · 338,588★ · Shell · Hot · health 77 · last push 1d ago  
  Small, composable engineering skills that keep you in control instead of owning the whole process. A model of how short a good skill can be.  
  <sub>topics: —</sub>
- **[obra/superpowers](https://github.com/obra/superpowers)** · 332,240★ · Shell · Mature · health 63 · last push 7d ago  
  Skills framework plus a method for writing skills test-first: watch the agent fail without the skill, then write only what fixes it.  
  <sub>topics: ai, brainstorming, coding, obra, sdlc, skills</sub>
- **[anthropics/skills](https://github.com/anthropics/skills)** · 204,033★ · Python · Mature · health 49 · last push 2d ago  
  The reference for the format: `name` + `description` frontmatter, a template skill, and official examples. Start every skill here.  
  <sub>topics: agent-skills</sub>
- **[virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill)** · 39,641★ · Python · Hot · health 78 · last push 1d ago  
  Turns a book, a folder or a set of sources into one skill with per-chapter files loaded on demand. Claims 24–51× fewer tokens than pasting the book.  
  <sub>topics: agent-skills, ai-agents, context-engineering, document-processing, edtech, knowledge-base</sub>
- **[microsoft/skill-recorder](https://github.com/microsoft/skill-recorder)** · 5,968★ · TypeScript · Rising · health 64 · last push 10d ago  
  Record yourself doing a task once; it reconstructs the intent and ordered steps and turns them into a reusable skill.  
  <sub>topics: agent-skills, ai-agents, automation, copilot, copilot-cli, copilot-cowork</sub>

### Evaluate & benchmark

_Run the same tasks with and without the skill, grade the results, and keep the runs. Without this, every later optimization is a guess._

- **[microsoft/waza](https://github.com/microsoft/waza)** · 1,531★ · Go · Hot · health 78 · last push 1d ago  
  The most complete skill test bench here: graded trials, model comparisons, eval coverage against SKILL.md, token counts and budget diffs against main.  
  <sub>topics: —</sub>
- **[pinchbench/skill](https://github.com/pinchbench/skill)** · 1,389★ · Python · Declining · health 41 · last push 5mo ago  
  Real-task benchmark for models acting as OpenClaw agents. Useful as a task pool when you build your own skill evals.  
  <sub>topics: —</sub>
- **[mrtooher/fable-mode](https://github.com/mrtooher/fable-mode)** · 891★ · Python · Rising · health 63 · last push 7d ago  
  A planning-and-verification skill benchmarked three times, with a README that says what the skill does not do. A good template for honest skill claims.  
  <sub>topics: —</sub>
- **[stevesolun/ctx](https://github.com/stevesolun/ctx)** · 593★ · Python · Declining · health 45 · last push 1mo ago  
  Tests candidate agent setups (instructions, skills, tools) against real tasks in your repo and applies the cheapest one that stays reliable.  
  <sub>topics: agents, ai-agents, anthropic, automation, claude, claude-code</sub>

### Optimize context cost

_Descriptions are always loaded; bodies load when triggered; extra files load only when read. Push detail down that ladder._

- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** · 204,296★ · JavaScript · Hot · health 96 · last push 13d ago  
  A 'write less code' skill with an A/B benchmark: −45% tokens and −53% code on 39 tasks, while more risky logic shipped with a test.  
  <sub>topics: agent-skills, ai-agents, claude, claude-code, claude-code-plugin, cursor-rules</sub>
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** · 124,715★ · Go · Hot · health 79 · last push 3d ago  
  A skill that makes the agent answer tersely. Claims ~65% fewer output tokens; you trade some readability.  
  <sub>topics: ai, anthropic, caveman, claude, claude-code, llm</sub>
- **[alexgreensh/token-optimizer](https://github.com/alexgreensh/token-optimizer)** · 3,239★ · Python · Rising · health 80 · last push 2d ago  
  Audits where context goes, including unused skills, bloated configs and stale memory, then trims it with hooks.  
  <sub>topics: claude-code, token-optimization, context-window, token-usage, context-engineering, token-optimizer</sub>

### Quality-gate exemplars

_Skills worth copying for their *shape*: they finish with a check that can fail, and they ask a reviewer without the author's context._

- **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** · 125,175★ · JavaScript · Hot · health 77 · last push 8d ago  
  Design skills that ask for reference images and end with a browser check instead of trusting the first render.  
  <sub>topics: claude-code, codex, frontend, agent-skills, ai-agents, anti-slop</sub>
- **[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)** · 122,439★ · JavaScript · Hot · health 82 · last push 2d ago  
  Engineering skills mapped to a lifecycle (spec → plan → build → test → review → ship), each with its own quality gate.  
  <sub>topics: agent-skills, antigravity, claude-code, cursor, skills, codex</sub>
- **[pbakaus/impeccable](https://github.com/pbakaus/impeccable)** · 121,538★ · Rust · Mature · health 79 · last push 1d ago  
  Design vocabulary for coding agents: steer with named moves, then review with a critique pass.  
  <sub>topics: agent-skills, ai, anti-slop, design, slop</sub>
- **[cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)** · 82,034★ · JavaScript · Declining · health 33 · last push 2mo ago  
  Multi-phase security audit skill whose findings are verified independently and written in a machine-readable format.  
  <sub>topics: —</sub>
- **[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** · 66,187★ · CSS · Hot · health 56 · last push 24d ago  
  Design skill that lints its own result in a real browser against known AI-slop patterns, then hands it to a fresh-context reviewer. Gates in tiers.  
  <sub>topics: —</sub>
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** · 64,005★ · Python · Hot · health 61 · last push 3d ago  
  One narrow output rule (answer first) packaged as a skill. Shows how small a skill that changes behaviour can be.  
  <sub>topics: adhd, claude-, claude-code-plugin, claude-skills, developer-tools, productivity</sub>
- **[hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop)** · 19,420★ · — · Declining · health 9 · last push 8mo ago  
  A single skill file that strips AI tells from prose. Narrow scope, easy to test.  
  <sub>topics: —</sub>
- **[mocasus/unprompted](https://github.com/mocasus/unprompted)** · 652★ · JavaScript · Rising · health 71 · last push 0d ago  
  Art-directed web-design skill and anti-slop gate: 6 WCAG archetypes, Tailwind v4/shadcn exporters and a 25-rule CLI check the agent must pass.  
  <sub>topics: agent-skills, anti-slop, antigravity, claude-code, cursor-rules, design-tokens</sub>

### Self-improving skills

_Systems that write or rewrite skills from experience. Treat every automatic edit as a pull request that needs a test._

- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 315,919★ · JavaScript · Hot · health 79 · last push 3d ago  
  Harness performance system that turns repeated wins into skills and 'instincts'; plan → test → review → remember → improve.  
  <sub>topics: ai-agents, anthropic, claude, claude-code, developer-tools, llm</sub>
- **[volcengine/OpenViking](https://github.com/volcengine/OpenViking)** · 43,180★ · Python · Hot · health 97 · last push 1d ago  
  Context database that stores skills next to memory and knowledge as browsable files with generated summaries.  
  <sub>topics: context-database, agentic-rag, agent-memory, self-evolving, agent-plugins, dsh-plugin</sub>
- **[Memento-Teams/Memento-Skills](https://github.com/Memento-Teams/Memento-Skills)** · 1,594★ · Python · Declining · health 27 · last push 3mo ago  
  A skill-centred agent runtime that writes and refines its own skills through reflection and replanning.  
  <sub>topics: —</sub>
- **[HKUDS/UpSkill](https://github.com/HKUDS/UpSkill)** · 105★ · Shell · Declining · health 24 · last push 4mo ago  
  Captures agent failures, distils them into skills validated in a loop, and injects them so a cheaper model can do the job.  
  <sub>topics: —</sub>

### Discover & distribute

_Where skills are found and how they ship. Catalogs are large and unranked; plugins add updates and hooks._

- **[ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)** · 80,937★ · Python · Declining · health 24 · last push 2mo ago  
  The most-starred curated list of Claude skills and tools.  
  <sub>topics: claude, claude-code, agent-skills, ai-agents, antigravity, automation</sub>
- **[sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills)** · 50,795★ · Python · Hot · health 90 · last push 1d ago  
  2,884+ SKILL.md playbooks plus AAS Core, which lets the agent search the catalog locally and preview a plan. It does not rank skills.  
  <sub>topics: agentic-skills, ai-agents, antigravity, claude-code, mcp, ai-workflows</sub>
- **[anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official)** · 49,084★ · Python · Hot · health 67 · last push 1d ago  
  Anthropic's plugin directory; plugins are how skills ship with hooks, commands and updates. Third-party entries still need vetting.  
  <sub>topics: claude-code, mcp, skills</sub>
- **[openclaw/clawhub](https://github.com/openclaw/clawhub)** · 9,573★ · TypeScript · Hot · health 80 · last push 1d ago  
  The skill and plugin registry for OpenClaw.  
  <sub>topics: directory, skill</sub>
- **[arcadeai-labs/smithery-cli](https://github.com/arcadeai-labs/smithery-cli)** · 849★ · TypeScript · Declining · health 35 · last push 6mo ago  
  CLI to search, install and develop MCP servers and skills from the Smithery registry.  
  <sub>topics: —</sub>
- **[nextlevelbuilder/skillx](https://github.com/nextlevelbuilder/skillx)** · 205★ · TypeScript · Hot · health 74 · last push 2d ago  
  Skill marketplace with semantic search, a leaderboard, and a CLI that reports each skill run's outcome back.  
  <sub>topics: —</sub>

### Vet & secure

_A skill runs with your agent's permissions. Scan it like a dependency._

- **[NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector)** · 28,703★ · Python · Hot · health 82 · last push 2d ago  
  Scans a skill before install for prompt injection, exfiltration and supply-chain risks. Its dataset: 26.1% of 31,132 skills vulnerable, 5.2% likely malicious.  
  <sub>topics: agent-security, agent-skills, agentic-ai, ai-security, claude-code, mcp</sub>
- **[Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard)** · 7,870★ · Python · Hot · health 99 · last push 2d ago  
  Red-teaming platform with a dedicated skills scan next to agent, MCP and infrastructure scans.  
  <sub>topics: agent, llm, scanner, security, vulnerability, agent-security</sub>
- **[tech-leads-club/agent-skills](https://github.com/tech-leads-club/agent-skills)** · 7,242★ · TypeScript · Hot · health 75 · last push 3d ago  
  A registry that only publishes verified, tested skills, citing >13% of marketplace skills with critical vulnerabilities.  
  <sub>topics: agent, skills, ai, antigravity, claude-code, copilot</sub>

## Task rankings

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Prove a skill actually helps (with vs. without)** | `microsoft/waza` — graded trials, `compare` across runs/models | `stevesolun/ctx` — real tasks in your repo; reliability floor, then cost | `pinchbench/skill` — borrow its real-world tasks for your eval set | waza and ctx both decide from runs, not from an LLM's opinion; ctx explicitly lets an LLM explain but never pick. |
| **Make a skill trigger when it should** | `microsoft/waza` — `spec verify` + `coverage` check evals against SKILL.md | `anthropics/skills` — the description is the trigger — follow the template | `mattpocock/skills` — short, single-purpose skills are easier to route | Only waza tests triggering directly; the other two are patterns to copy. |
| **Cut what a skill costs in context** | `microsoft/waza` — `tokens compare main --threshold` fails a PR that bloats a skill | `alexgreensh/token-optimizer` — finds unused skills and bloated configs | `virgiliojr94/book-to-skill` — per-chapter files loaded on demand; 24–51× claim | Load-on-demand files (progressive disclosure) are the main lever; the % figures are the projects' own. |
| **Make the output of a skill trustworthy** | `Nutlope/hallmark` — browser lint + fresh-context reviewer, tiered gates | `addyosmani/agent-skills` — a gate per lifecycle phase | `mrtooher/fable-mode` — checks that can actually fail + cold double-check | Common pattern: the skill ends with a check that can fail, run by something other than the author's context. |
| **Turn experience into new skills** | `microsoft/skill-recorder` — record the task once, get intent + steps | `virgiliojr94/book-to-skill` — from documents | `HKUDS/UpSkill` — from failures — but declining, verify first | Recorder and book-to-skill are active; UpSkill's loop is the right idea with thin maintenance. |
| **Let skills improve between runs** | `affaan-m/ECC` — best-maintained; wins become skills/instincts | `Memento-Teams/Memento-Skills` — reflection-driven, now a desktop app | `HKUDS/UpSkill` — learns from failures — declining, verify first | None of these publishes an independent evaluation of the evolved skills; keep a human review on every change. |
| **Check a skill before installing it** | `NVIDIA/SkillSpector` — purpose-built, part of NVIDIA's signing pipeline | `Tencent/AI-Infra-Guard` — skills scan inside a full red-team platform | `tech-leads-club/agent-skills` — install only from a vetted registry | SkillSpector's 26.1% / 5.2% figures come from its own research dataset. |
| **Find an existing skill instead of writing one** | `sickn33/agentic-awesome-skills` — local catalog search via AAS Core | `anthropics/claude-plugins-official` — official directory, plugin updates | `openclaw/clawhub` — if you run OpenClaw | Large catalogs do not rank quality — scan whatever you pick (row above). |

## Spotlight — a skill optimization loop

Put together from the repos above. Each step names the tool that makes it concrete.

1. **Baseline.** Write 5–10 real tasks the skill is meant to help with, plus 2–3 it should *not* fire on. Run them without the skill and keep the outputs (`waza run`, or `ctx` on your repo).
2. **Write the smallest fix.** Add only what changes the failures you saw (`obra/superpowers`' test-first method; `mattpocock/skills` for size).
3. **Tune the description.** It is the only part always in context and the only thing that triggers the skill: say what it does *and* when to use it, with the words a user would type. Check firing on both task sets (`waza spec verify`, `coverage`).
4. **Push detail down.** Move reference material into separate files the body links to, so it loads only when needed (`book-to-skill`). Set a token budget and fail review when a change exceeds it (`waza tokens compare main --threshold 10`).
5. **End with a gate.** The last step should be a check that can fail — a lint, a test, a browser render, a fresh-context review (`hallmark`, `fable-mode`).
6. **Re-measure, then prune.** Compare against the baseline (`waza compare`). Delete skills that never fire or never help (`token-optimizer` finds unused ones).
7. **Scan before sharing or installing** (`SkillSpector`).
8. **Optional: feed failures back.** Turn recurring failures into new rules or skills (`ECC`, `Memento-Skills`, `UpSkill`) — but each automatic change goes back to step 6.

## Graph analysis — how they relate

**Community clustering.** 33 of these 33 repos are in the similarity graph, spread over **18 of its 48 communities** — skills cut across the agent, design and security clusters rather than forming one of their own.

- **Community 9** (10): `stevesolun/ctx`, `DietrichGebert/ponytail`, `addyosmani/agent-skills`, `Leonxlnx/taste-skill`, `ayghri/i-have-adhd`, `affaan-m/ECC`, `sickn33/agentic-awesome-skills`, `ComposioHQ/awesome-claude-skills`, `tech-leads-club/agent-skills`, `mocasus/unprompted`
- **Community 5** (3): `anthropics/skills`, `pbakaus/impeccable`, `anthropics/claude-plugins-official`
- **Community 14** (2): `microsoft/skill-recorder`, `microsoft/waza`
- **Community 0** (2): `pinchbench/skill`, `Memento-Teams/Memento-Skills`
- **Community 11** (2): `alexgreensh/token-optimizer`, `HKUDS/UpSkill`
- **Community 13** (2): `volcengine/OpenViking`, `nextlevelbuilder/skillx`

**Centrality (PageRank in the full graph):**

- `affaan-m/ECC` — PageRank 0.0010
- `addyosmani/agent-skills` — PageRank 0.0010
- `anthropics/claude-plugins-official` — PageRank 0.0009
- `mocasus/unprompted` — PageRank 0.0007
- `tech-leads-club/agent-skills` — PageRank 0.0007
- `microsoft/waza` — PageRank 0.0007
- `anthropics/skills` — PageRank 0.0006
- `Leonxlnx/taste-skill` — PageRank 0.0006

**Direct links between these repos:**

- `mocasus/unprompted` ⇄ `Leonxlnx/taste-skill` (w=0.479) — topics: agent-skills, anti-slop, claude-code, ui-design
- `tech-leads-club/agent-skills` ⇄ `addyosmani/agent-skills` (w=0.444) — topics: skills, antigravity, claude-code, cursor
- `DietrichGebert/ponytail` ⇄ `affaan-m/ECC` (w=0.435) — topics: ai-agents, claude, claude-code, developer-tools
- `Leonxlnx/taste-skill` ⇄ `addyosmani/agent-skills` (w=0.358) — topics: claude-code, codex, agent-skills, cursor
- `stevesolun/ctx` ⇄ `affaan-m/ECC` (w=0.333) — topics: ai-agents, anthropic, claude, claude-code
- `sickn33/agentic-awesome-skills` ⇄ `ComposioHQ/awesome-claude-skills` (w=0.326) — topics: ai-agents, antigravity, claude-code, mcp
- `mocasus/unprompted` ⇄ `addyosmani/agent-skills` (w=0.300) — topics: agent-skills, antigravity, claude-code, codex
- `pbakaus/impeccable` ⇄ `anthropics/skills` (w=0.200) — topics: agent-skills
- `ayghri/i-have-adhd` ⇄ `affaan-m/ECC` (w=0.167) — topics: developer-tools, productivity
- `tech-leads-club/agent-skills` ⇄ `obra/superpowers` (w=0.154) — topics: skills, ai

## Maintenance & risk

| Repo | Stage | Health | Lifecycle | Last push |
|---|---|---|---|---|
| [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | Quality-gate exemplars | 9 | Declining | 8mo ago |
| [HKUDS/UpSkill](https://github.com/HKUDS/UpSkill) | Self-improving skills | 24 | Declining | 4mo ago |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Discover & distribute | 24 | Declining | 2mo ago |
| [Memento-Teams/Memento-Skills](https://github.com/Memento-Teams/Memento-Skills) | Self-improving skills | 27 | Declining | 3mo ago |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Quality-gate exemplars | 33 | Declining | 2mo ago |
| [arcadeai-labs/smithery-cli](https://github.com/arcadeai-labs/smithery-cli) | Discover & distribute | 35 | Declining | 6mo ago |
| [pinchbench/skill](https://github.com/pinchbench/skill) | Evaluate & benchmark | 41 | Declining | 5mo ago |
| [stevesolun/ctx](https://github.com/stevesolun/ctx) | Evaluate & benchmark | 45 | Declining | 1mo ago |
| [anthropics/skills](https://github.com/anthropics/skills) | Author & capture | 49 | Mature | 2d ago |

Watch items: the self-improving layer (`Memento-Skills`, `UpSkill`) is where the most interesting ideas sit and also where maintenance is thinnest. Borrow the ideas; don't build on them without a fork plan.

## Which one should you use?

- **You write your own skills (most people reading this):** `anthropics/skills` for the format → `microsoft/waza` to measure and budget them → `NVIDIA/SkillSpector` on anything you install from elsewhere.
- **Your context feels heavy:** `alexgreensh/token-optimizer` to find unused skills, then split long bodies into on-demand files.
- **Outputs look generic or unchecked:** copy the gate pattern from `Nutlope/hallmark` or `addyosmani/agent-skills` into your own skills.
- **You want the cheapest setup that still works on your repo:** `stevesolun/ctx`.
- **You want skills that learn:** `affaan-m/ECC` today; watch `Memento-Teams/Memento-Skills`.

## Adjacent (not covered here)

- [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) — bulk skill pack (380+) — content, not optimization; covered in Claude Code Superpowers
- [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) — vertical science pack — covered in Claude Code Superpowers
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) — vendor domain pack (Vercel) — useful content, nothing about making skills better
- [supabase/agent-skills](https://github.com/supabase/agent-skills) — vendor domain pack (Supabase) — same reason
- [docker/skills](https://github.com/docker/skills) — vendor domain pack (Docker) — same reason
- [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) — code-graph skill — covered in Token Savings and Claude Code Superpowers
- [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) — session memory, not skills — covered in Agent Memory
- [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) — second awesome-list, declining — ComposioHQ's list is the live one
- [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) — a sense (hearing) for agents rather than a skill tool — covered in the video-creation report

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: keyword scan for skill / SKILL.md / skill eval, scan, registry, evolve across name, description, topics and README (157 hits), then hand-picked for repos that help *make skills better*, not for skill content.
- **Claims** (token savings, vulnerability rates, benchmark deltas) are quoted from each project's README in the `2026-12-05` snapshot and were not re-run here.
- **Metrics** (health, lifecycle, last push) are precomputed at snapshot time and may lag GitHub.

<sub>Repos covered: 33 across 7 stages · Snapshot: 2026-12-05T03:05:18.795Z</sub>
