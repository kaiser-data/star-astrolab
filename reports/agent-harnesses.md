# Agent Harnesses — Six Approaches to Running Autonomous Agents

> Derived from **kaiser-data**'s 3,118 starred repos (snapshot `2026-12-14T23:11:43.276Z`), cross-referenced with the repo-similarity graph (3,118 nodes / 10,433 edges, 39 communities).
>
> Generated 2026-12-14 by `scripts/reports/agent_harnesses.py` (regenerate any time — no API cost).

![Top tools by stars](assets/agent-harnesses-top-tools.svg)

![Tools per category](assets/agent-harnesses-categories.svg)


## Executive summary

- A **harness** is everything around the model: the loop, tools, state, guardrails, and execution environment. **42 harness projects** in your stars (**1,823,900★** combined) cluster into **six distinct approaches** — they disagree about *where the harness lives* and *what the hard problem is*:
  - **Harness-as-SDK** (11): `pi`, `openhuman`, `deepagents`, `jcode`, `parlant`, `harness-sdk`, `eve`, `cheetahclaws`, `dexto`, `yoagent`, `tinyagents`
  - **Meta-harness over coding agents** (7): `superpowers`, `ECC`, `ruflo`, `oh-my-openagent`, `oh-my-claudecode`, `Archon`, `munder-difflin`
  - **Fleet / parallel orchestration** (7): `multica`, `vibe-kanban`, `gastown`, `agent-orchestrator`, `Aperant`, `ccpm`, `container-use`
  - **Determinism & spec-driven** (5): `spec-kit`, `OpenSpec`, `planning-with-files`, `agents.md`, `loop-engineering`
  - **Sandbox substrate** (7): `cua`, `NemoClaw`, `openshell`, `OpenSandbox`, `sandstorm`, `runtime`, `shell`
  - **Autonomous long-horizon** (5): `deer-flow`, `agent-zero`, `sia`, `agent`, `ClaudeNightsWatch`
- The fault line: **build the loop** (Harness-as-SDK) vs **wrap an existing agent** (meta-harness) vs **multiply agents** (fleet) — with determinism, sandboxing, and long-horizon autonomy as orthogonal bets any of them can adopt.
- Star mass sits with the meta-harnesses (`superpowers`, `ECC`, `ruflo`) — the ecosystem is betting that the inner loop is a solved commodity and the value is in the layer above it.

## The six approaches, compared

| Approach | Core bet | When it wins |
|---|---|---|
| **Harness-as-SDK** | You own the loop in code — tools, state, and control flow are a library you compose. | Building a *product* around an agent; you need custom behavior and testability. |
| **Meta-harness over coding agents** | Claude Code/Codex already won the inner loop — add skills, memory, and orchestration *around* it. | Developer workflows; you want leverage today without rebuilding tool-use. |
| **Fleet / parallel orchestration** | Throughput beats IQ — run many agents in worktrees/sandboxes and manage them like a team. | Large backlogs of separable tasks; PR-shaped work. |
| **Determinism & spec-driven** | Repeatability beats improvisation — specs, plans-on-disk, and standards steer the loop. | Teams that need auditable, resumable, low-variance agent output. |
| **Sandbox substrate** | The hard problem is *where* agents run — isolation, speed, and forking are the product. | Untrusted/generated code, computer-use, or massively parallel execution. |
| **Autonomous long-horizon** | Maximize wall-clock autonomy — agents that plan, persist, and keep going for hours or days. | Research, background maintenance, overnight queues; outcome > oversight. |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Approach | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [obra/superpowers](https://github.com/obra/superpowers) | Meta-harness over coding agents | Shell | MIT | 337,860 (▲998) | Mature | 65 | active | 3d ago | 1.2y | 2 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Meta-harness over coding agents | JavaScript | MIT | 322,915 (▲1,095) | Hot | 79 | very active | 0d ago | 11mo | 5 |
| [github/spec-kit](https://github.com/github/spec-kit) | Determinism & spec-driven | Python | MIT | 155,559 (▲219) | Hot | 89 | very active | 0d ago | 1.3y | 40 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | Harness-as-SDK | TypeScript | MIT | 127,151 (▲246) | Hot | 80 | very active | 0d ago | 1.3y | 5 |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | Autonomous long-horizon | Python | MIT | 86,456 (▲60) | Hot | 89 | very active | 0d ago | 1.6y | 48 |
| [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | Meta-harness over coding agents | TypeScript | MIT | 84,332 (▲151) | Hot | 79 | very active | 1d ago | 1.5y | 16 |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | Determinism & spec-driven | TypeScript | MIT | 77,080 (▲114) | Hot | 83 | very active | 0d ago | 1.4y | 9 |
| [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | Meta-harness over coding agents | TypeScript | NOASSERTION | 71,523 (▲24) | Hot | 77 | very active | 0d ago | 1.0y | 3 |
| [multica-ai/multica](https://github.com/multica-ai/multica) | Fleet / parallel orchestration | Go | NOASSERTION | 60,450 (▲203) | Hot | 77 | very active | 0d ago | 11mo | 19 |
| [tinyhumansai/openhuman](https://github.com/tinyhumansai/openhuman) | Harness-as-SDK | Rust | GPL-3.0 | 43,175 (▲28) | Hot | 79 | very active | 1d ago | 9mo | 5 |
| [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | Meta-harness over coding agents | TypeScript | MIT | 41,356 (▲19) | Hot | 85 | very active | 0d ago | 11mo | 10 |
| [trycua/cua](https://github.com/trycua/cua) | Sandbox substrate | Rust | MIT | 35,761 (▲195) | Hot | 76 | very active | 0d ago | 1.9y | 6 |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | Harness-as-SDK | Python | MIT | 32,003 (▲34) | Hot | 79 | very active | 0d ago | 1.4y | 13 |
| [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) | Fleet / parallel orchestration | Rust | Apache-2.0 | 28,995 (▲11) | Hot | 70 | very active | 10d ago | 1.5y | 7 |
| [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Determinism & spec-driven | Shell | MIT | 28,580 (▲47) | Hot | 79 | very active | 2d ago | 11mo | 13 |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | Determinism & spec-driven | TypeScript | MIT | 26,020 (▲39) | Declining | 24 | slowing | 3mo ago | 1.3y | 0 |
| [coleam00/Archon](https://github.com/coleam00/Archon) | Meta-harness over coding agents | TypeScript | MIT | 24,119 (▲14) | Hot | 79 | very active | 0d ago | 1.8y | 5 |
| [NVIDIA/NemoClaw](https://github.com/NVIDIA/NemoClaw) | Sandbox substrate | Rust | Apache-2.0 | 23,207 (▲9) | Hot | 82 | very active | 0d ago | 9mo | 17 |
| [1jehuang/jcode](https://github.com/1jehuang/jcode) | Harness-as-SDK | Rust | MIT | 22,605 (▲70) | Rising | 76 | very active | 1d ago | 11mo | 2 |
| [ai-openshell/openshell](https://github.com/ai-openshell/openshell) | Sandbox substrate | Rust | Apache-2.0 | 22,463 (▲38) | Hot | 92 | very active | 0d ago | 9mo | 28 |
| [agent0ai/agent-zero](https://github.com/agent0ai/agent-zero) | Autonomous long-horizon | Python | NOASSERTION | 20,123 (▲17) | Mature | 80 | very active | 2d ago | 2.5y | 4 |
| [gastownhall/gastown](https://github.com/gastownhall/gastown) | Fleet / parallel orchestration | Go | MIT | 19,104 (▲19) | Rising | 63 | active | 1mo ago | 12mo | 1 |
| [opensandbox-group/OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) | Sandbox substrate | Go | Apache-2.0 | 18,429 (▲37) | Hot | 78 | very active | 0d ago | 12mo | 19 |
| [emcie-co/parlant](https://github.com/emcie-co/parlant) | Harness-as-SDK | Python | Apache-2.0 | 18,417 (▲5) | Mature | 78 | very active | 20d ago | 2.8y | 3 |
| [OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | Fleet / parallel orchestration | TypeScript | Apache-2.0 | 15,847 (▲53) | Hot | 87 | very active | 0d ago | 10mo | 16 |
| [AndyMik90/Aperant](https://github.com/AndyMik90/Aperant) | Fleet / parallel orchestration | TypeScript | AGPL-3.0 | 14,630 (▲1) | Declining | 39 | stale | 6mo ago | 1.0y | 0 |
| [cobusgreyling/loop-engineering](https://github.com/cobusgreyling/loop-engineering) | Determinism & spec-driven | TypeScript | MIT | 11,925 (▲13) | Hot | 68 | very active | 1d ago | 6mo | 5 |
| [HarnessMD/munder-difflin](https://github.com/HarnessMD/munder-difflin) | Meta-harness over coding agents | JavaScript | MIT | 10,623 (▲48) | Rising | 75 | very active | 0d ago | 6mo | 1 |
| [strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk) | Harness-as-SDK | TypeScript | Apache-2.0 | 9,484 (▲18) | Hot | 97 | very active | 0d ago | 1.6y | 44 |
| [automazeio/ccpm](https://github.com/automazeio/ccpm) | Fleet / parallel orchestration | Shell | MIT | 8,496 (▲2) | Mature | 47 | active | 1mo ago | 1.3y | 1 |
| [vercel/eve](https://github.com/vercel/eve) | Harness-as-SDK | TypeScript | Apache-2.0 | 6,273 (▲15) | Hot | 82 | very active | 0d ago | 6mo | 13 |
| [deeplethe/sandstorm](https://github.com/deeplethe/sandstorm) | Sandbox substrate | Rust | Apache-2.0 | 6,092 | Rising | 79 | very active | 4d ago | 7mo | 2 |
| [dagger/container-use](https://github.com/dagger/container-use) | Fleet / parallel orchestration | Go | Apache-2.0 | 4,117 (▲1) | Declining | 44 | active | 7d ago | 1.6y | 1 |
| [hexo-ai/sia](https://github.com/hexo-ai/sia) | Autonomous long-horizon | Python | MIT | 2,184 (▲3) | Declining | 24 | slowing | 3mo ago | 8mo | 0 |
| [e2b-dev/runtime](https://github.com/e2b-dev/runtime) | Sandbox substrate | Go | Apache-2.0 | 1,947 (▲7) | Classic | 93 | very active | 0d ago | 3.3y | 23 |
| [stakpak/agent](https://github.com/stakpak/agent) | Autonomous long-horizon | Rust | Apache-2.0 | 1,916 (▲2) | Mature | 37 | slowing | 5mo ago | 2.0y | 0 |
| [SAIL-Research-Lab/cheetahclaws](https://github.com/SAIL-Research-Lab/cheetahclaws) | Harness-as-SDK | Python | Apache-2.0 | 803 | Hot | 71 | very active | 11d ago | 8mo | 7 |
| [truffle-ai/dexto](https://github.com/truffle-ai/dexto) | Harness-as-SDK | TypeScript | NOASSERTION | 661 (▼1) | Hot | 78 | very active | 0d ago | 1.7y | 4 |
| [yologdev/yoagent](https://github.com/yologdev/yoagent) | Harness-as-SDK | Rust | MIT | 385 | Hot | 79 | very active | 9d ago | 10mo | 3 |
| [aniketkarne/ClaudeNightsWatch](https://github.com/aniketkarne/ClaudeNightsWatch) | Autonomous long-horizon | Shell | MIT | 372 | Declining | 40 | active | 2mo ago | 1.4y | 1 |
| [strands-agents/shell](https://github.com/strands-agents/shell) | Sandbox substrate | Rust | Apache-2.0 | 320 (▲1) | Hot | 80 | very active | 0d ago | 9mo | 15 |
| [tinyhumansai/tinyagents](https://github.com/tinyhumansai/tinyagents) | Harness-as-SDK | Rust | GPL-3.0 | 142 (▲1) | Hot | 85 | very active | 0d ago | 5mo | 4 |

## By approach

### Harness-as-SDK

_The loop as a library: you import the harness, register tools, and own control flow. Maximum flexibility, maximum responsibility — you maintain planning, retries, memory, and safety yourself._

- **[earendil-works/pi](https://github.com/earendil-works/pi)** · 127,151★ · TypeScript · Hot  
  Unified LLM API + agent loop + TUI + coding-agent CLI in one toolkit — the loop as a library.  
  <sub>topics: —</sub>
- **[tinyhumansai/openhuman](https://github.com/tinyhumansai/openhuman)** · 43,175★ · Rust · Hot  
  Lean open-source harness built for density — claims 500+ agents on a $10 VPS; the cost-floor end of the field.  
  <sub>topics: ai-agents, llm, local-first, rust, agent-orchestration, ai-assistant, desktop, mcp</sub>
- **[langchain-ai/deepagents](https://github.com/langchain-ai/deepagents)** · 32,003★ · Python · Hot  
  The 'batteries-included agent harness' — planning, sub-agents, filesystem, from the LangChain team.  
  <sub>topics: deepagents, langchain, langgraph, ai, python, typescript, harness, harness-engineering</sub>
- **[1jehuang/jcode](https://github.com/1jehuang/jcode)** · 22,605★ · Rust · Rising  
  Rust-built coding-agent harness — CLI agent loop with MCP support and multi-model wiring.  
  <sub>topics: ai, claude, cli, coding-agent, llm, mcp, openai, rust</sub>
- **[emcie-co/parlant](https://github.com/emcie-co/parlant)** · 18,417★ · Python · Mature  
  Interaction *control* harness — behavioral guidelines enforced at runtime for customer-facing agents.  
  <sub>topics: llm, customer-service, customer-success, python, ai-agent, customer-experience, lead-generation</sub>
- **[strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk)** · 9,484★ · TypeScript · Hot  
  AWS's open SDK to build an agent harness and control it end-to-end in production.  
  <sub>topics: agentic, agentic-ai, agents, ai, autonomous-agents, llm, multi-agent-systems, python</sub>
- **[vercel/eve](https://github.com/vercel/eve)** · 6,273★ · TypeScript · Hot  
  Vercel's framework for building agents — harness + sandbox as one integrated runtime.  
  <sub>topics: agent, framework, harness, javascript, markdown, typescript, vercel, sandbox</sub>
- **[SAIL-Research-Lab/cheetahclaws](https://github.com/SAIL-Research-Lab/cheetahclaws)** · 803★ · Python · Hot  
  Fast, easy agent-harness infrastructure aimed at long-horizon, multi-model runs.  
  <sub>topics: agentic-ai, claude, claude-code, memory, python, skills, openclaw</sub>
- **[truffle-ai/dexto](https://github.com/truffle-ai/dexto)** · 661★ · TypeScript · Hot  
  Harness and toolkit for building agent apps — CLI plus SDKs, configured rather than coded.  
  <sub>topics: llm, mcp, typescript, ai-agents, ai-tools, modelcontextprotocol, ai, mcp-client</sub>
- **[yologdev/yoagent](https://github.com/yologdev/yoagent)** · 385★ · Rust · Hot  
  The agent loop as a Rust crate — streams from seven LLM protocols, runs tools, loops until done.  
  <sub>topics: agent, agent-framework, ai, ai-agents, anthropic, claude, coding-agent, gemini</sub>
- **[tinyhumansai/tinyagents](https://github.com/tinyhumansai/tinyagents)** · 142★ · Rust · Hot  
  Small, provider-neutral harness in Rust — a readable minimal loop from the openhuman team.  
  <sub>topics: agent-framework, ai-agents, llm, rust, artificial-intelligence, automation, developer-tools, multi-agent</sub>

### Meta-harness over coding agents

_These projects treat Claude Code / Codex as the engine and build the transmission: skills, personas, memory, token discipline, and multi-agent coordination injected via configs, hooks, and subagents._

- **[obra/superpowers](https://github.com/obra/superpowers)** · 337,860★ · Shell · Mature  
  Skills framework + development methodology layered onto the agent you already run.  
  <sub>topics: ai, brainstorming, coding, obra, sdlc, skills, superpowers, subagent-driven-development</sub>
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** · 322,915★ · JavaScript · Hot  
  Harness performance optimization: skills, instincts, memory, security, hooks on top of Claude Code.  
  <sub>topics: ai-agents, anthropic, claude, claude-code, developer-tools, llm, mcp, productivity</sub>
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 84,332★ · TypeScript · Hot  
  The leading agent *meta*-harness — swarms, coordination, and autonomy on top of existing agents.  
  <sub>topics: agent-memory, agent-orchestration, agentic-ai, agentic-workflow, ai-agents, autonomous-agents, claude, claude-code</sub>
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,523★ · TypeScript · Hot  
  'The one and only agent harness for complex coding' — tokenmaxxer harness wrapping coding agents.  
  <sub>topics: opencode, ai, anthropic, claude, claude-skills, cursor, gemini, ide</sub>
- **[Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode)** · 41,356★ · TypeScript · Hot  
  Teams-first multi-agent orchestration living entirely inside Claude Code.  
  <sub>topics: agentic-coding, ai-agents, claude, claude-code, oh-my-opencode, opencode, vibe-coding, automation</sub>
- **[coleam00/Archon](https://github.com/coleam00/Archon)** · 24,119★ · TypeScript · Hot  
  'Harness builder' — make AI coding deterministic and repeatable by generating the harness itself.  
  <sub>topics: ai, automation, bun, claude, cli, coding-assistant, developer-tools, typescript</sub>
- **[HarnessMD/munder-difflin](https://github.com/HarnessMD/munder-difflin)** · 10,623★ · JavaScript · Rising  
  Runs an 'office' of Claude Code / Codex agents with roles — an open alternative to hosted agent-team products.  
  <sub>topics: claude-code, agent-orchestration, ai-agents, autonomous-agents, codex, desktop-app, gemini-cli, local-first</sub>

### Fleet / parallel orchestration

_One agent is a tool; a fleet is a team. The harness problem becomes scheduling, isolation (worktrees, containers), review queues, and merge discipline._

- **[multica-ai/multica](https://github.com/multica-ai/multica)** · 60,450★ · Go · Hot  
  Managed-agents platform: assign tasks to coding agents like teammates and supervise them.  
  <sub>topics: —</sub>
- **[BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban)** · 28,995★ · Rust · Hot  
  A kanban board as the harness — queue, run, and review many agent tasks in parallel.  
  <sub>topics: agent, ai-agents, kanban, management, task-manager</sub>
- **[gastownhall/gastown](https://github.com/gastownhall/gastown)** · 19,104★ · Go · Rising  
  Multi-agent workspace manager — the 'town' where a fleet of agents live and work.  
  <sub>topics: —</sub>
- **[OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator)** · 15,847★ · TypeScript · Hot  
  Plans tasks, spawns parallel coding agents in worktrees, merges autonomously.  
  <sub>topics: claude-code, codex-cli, orchestration, orchestrator, skills, agent-fleet, agent-swarm, git-worktrees</sub>
- **[AndyMik90/Aperant](https://github.com/AndyMik90/Aperant)** · 14,630★ · TypeScript · Declining  
  Autonomous multi-session AI coding — sessions as the unit of parallelism.  
  <sub>topics: —</sub>
- **[automazeio/ccpm](https://github.com/automazeio/ccpm)** · 8,496★ · Shell · Mature  
  GitHub Issues + git worktrees as the coordination fabric for parallel agents.  
  <sub>topics: ai-agents, ai-coding, claude, claude-code, project-management, vibe-coding</sub>
- **[dagger/container-use](https://github.com/dagger/container-use)** · 4,117★ · Go · Declining  
  Containerized dev environments so multiple agents work safely and independently.  
  <sub>topics: —</sub>

### Determinism & spec-driven

_The counter-culture: agents drift, so pin them down. Specs, standards files, and plans persisted to disk make runs reproducible, auditable, and resumable after crashes._

- **[github/spec-kit](https://github.com/github/spec-kit)** · 155,559★ · Python · Hot  
  Spec-Driven Development toolkit — the spec, not the prompt, steers the agent.  
  <sub>topics: ai, copilot, development, engineering, prd, spec, spec-driven</sub>
- **[Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)** · 77,080★ · TypeScript · Hot  
  Lightweight spec-driven development — change proposals and specs in the repo that humans and agents agree on before code is written.  
  <sub>topics: spec, ai, context-engineering, engineering, planning, prd, sdlc, spec-driven-development</sub>
- **[OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files)** · 28,580★ · Shell · Hot  
  Persistent file-based planning — crash-proof, resumable long-running agent tasks.  
  <sub>topics: claude, claude-code, claude-skills, manus, agent-skills, planning, autonomous-agents, codex</sub>
- **[agentsmd/agents.md](https://github.com/agentsmd/agents.md)** · 26,020★ · TypeScript · Declining  
  The open AGENTS.md standard — a portable contract telling any harness how to behave in a repo.  
  <sub>topics: —</sub>
- **[cobusgreyling/loop-engineering](https://github.com/cobusgreyling/loop-engineering)** · 11,925★ · TypeScript · Hot  
  Patterns and starters for *loop engineering* — designing the iteration, not just the prompt.  
  <sub>topics: agentic-ai, ai-agents, claude-code, codex, devops-automation, github-actions, grok, llm</sub>

### Sandbox substrate

_Infrastructure-first: before you scale agents you need somewhere safe and fast to run them. MicroVMs, container runtimes, and hardened sandboxes are the harness's floor._

- **[trycua/cua](https://github.com/trycua/cua)** · 35,761★ · Rust · Hot  
  Sandboxes, SDKs, and benchmarks for computer-use agents — full-desktop harnessing.  
  <sub>topics: apple, cua, lume, macos, virtualization, virtualization-framework, swift, ai-agent</sub>
- **[NVIDIA/NemoClaw](https://github.com/NVIDIA/NemoClaw)** · 23,207★ · Rust · Hot  
  Run harnesses (Hermes, Deep Agents, OpenClaw) inside hardened NVIDIA sandboxes.  
  <sub>topics: ai-agents, nvidia, openclaw, openshell, sandboxing, typescript, hermes, deep-agents</sub>
- **[ai-openshell/openshell](https://github.com/ai-openshell/openshell)** · 22,463★ · Rust · Hot  
  NVIDIA's safe, private runtime for autonomous agents — the substrate NemoClaw runs on.  
  <sub>topics: —</sub>
- **[opensandbox-group/OpenSandbox](https://github.com/opensandbox-group/OpenSandbox)** · 18,429★ · Go · Hot  
  Secure, fast, extensible sandbox runtime purpose-built for AI agents.  
  <sub>topics: ai, ai-infra, kubernetes, sandbox, ai-agent, aaif</sub>
- **[deeplethe/sandstorm](https://github.com/deeplethe/sandstorm)** · 6,092★ · Rust · Rising  
  Formerly `forkd`: runs thousands of agent sandboxes on the cheapest machines, built on fast microVM forking.  
  <sub>topics: ai-agents, rust, sandbox, snapshot, agent-infrastructure, checkpoint-restore, code-execution, gvisor</sub>
- **[e2b-dev/runtime](https://github.com/e2b-dev/runtime)** · 1,947★ · Go · Classic  
  The runtime behind E2B's cloud and self-hosted sandboxes — isolated microVMs for AI-generated code; the harness's execution floor.  
  <sub>topics: ai-agents, code-interpreter, consul, devtools, firecracker, gcp, go, golang</sub>
- **[strands-agents/shell](https://github.com/strands-agents/shell)** · 320★ · Rust · Hot  
  A shell for the agent without the keys to your machine — scoped command execution as a library.  
  <sub>topics: —</sub>

### Autonomous long-horizon

_Maximum autonomy: agents that run for hours or days, planning and re-planning, sometimes improving their own scaffolding. The harness is a resident process, not a CLI invocation._

- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,456★ · Python · Hot  
  Long-horizon SuperAgent harness that researches, codes, and creates with sub-agents in sandboxes.  
  <sub>topics: agent, agentic, agentic-framework, agentic-workflow, ai, ai-agents, deep-research, langchain</sub>
- **[agent0ai/agent-zero](https://github.com/agent0ai/agent-zero)** · 20,123★ · Python · Mature  
  General autonomous framework — the agent builds its own tools as it goes.  
  <sub>topics: agent, ai, assistant, autonomous, linux, zero</sub>
- **[hexo-ai/sia](https://github.com/hexo-ai/sia)** · 2,184★ · Python · Declining  
  Self-Improving AI — a harness whose loop optimizes the underlying system over time.  
  <sub>topics: —</sub>
- **[stakpak/agent](https://github.com/stakpak/agent)** · 1,916★ · Rust · Mature  
  An agent that lives on your machines 24/7 and keeps shipping — harness as a resident daemon.  
  <sub>topics: agent, devops, devtool, generative-ai, hacktoberfest, ai-agent, autonomous-agent, llm-agent</sub>
- **[aniketkarne/ClaudeNightsWatch](https://github.com/aniketkarne/ClaudeNightsWatch)** · 372★ · Shell · Declining  
  Watches your Claude usage windows and executes queued tasks autonomously overnight.  
  <sub>topics: —</sub>

## Graph analysis — how they relate

**Community clustering.** These 42 tools span **18 of the graph's 39 communities**.

- **Community 10** (10): `tinyhumansai/openhuman`, `tinyhumansai/tinyagents`, `affaan-m/ECC`, `Yeachan-Heo/oh-my-claudecode`, `HarnessMD/munder-difflin`, `automazeio/ccpm`, `OrchestratorInc/agent-orchestrator`, `github/spec-kit`, `OthmanAdi/planning-with-files`, `cobusgreyling/loop-engineering`
- **Community 2** (7): `earendil-works/pi`, `truffle-ai/dexto`, `code-yeongyu/oh-my-openagent`, `ruvnet/ruflo`, `coleam00/Archon`, `AndyMik90/Aperant`, `agentsmd/agents.md`
- **Community 8** (4): `strands-agents/harness-sdk`, `SAIL-Research-Lab/cheetahclaws`, `BloopAI/vibe-kanban`, `strands-agents/shell`
- **Community 23** (3): `vercel/eve`, `opensandbox-group/OpenSandbox`, `agent0ai/agent-zero`
- **Community 21** (2): `langchain-ai/deepagents`, `e2b-dev/runtime`
- **Community 18** (2): `1jehuang/jcode`, `yologdev/yoagent`
- **Community 5** (2): `Fission-AI/OpenSpec`, `ai-openshell/openshell`
- **Community 7** (2): `trycua/cua`, `stakpak/agent`

**Centrality (PageRank in the full 3,118-repo graph)** — most 'hub-like' harnesses in your ecosystem:

- `affaan-m/ECC` — PageRank 0.0012
- `1jehuang/jcode` — PageRank 0.0011
- `truffle-ai/dexto` — PageRank 0.0011
- `cobusgreyling/loop-engineering` — PageRank 0.0008
- `langchain-ai/deepagents` — PageRank 0.0007
- `multica-ai/multica` — PageRank 0.0006
- `tinyhumansai/tinyagents` — PageRank 0.0005
- `tinyhumansai/openhuman` — PageRank 0.0005
- `NVIDIA/NemoClaw` — PageRank 0.0005
- `strands-agents/harness-sdk` — PageRank 0.0005

**Direct links between harness projects** (top similarity edges where both endpoints are in this report):

- `tinyhumansai/tinyagents` ⇄ `tinyhumansai/openhuman` (w=1.708) — topics: ai-agents, llm, rust; authors: oxoxDev, M3gA-Mind, senamakel
- `strands-agents/shell` ⇄ `strands-agents/harness-sdk` (w=0.769) — authors: dependabot[bot], strandly-the-agent, zastrowm
- `truffle-ai/dexto` ⇄ `1jehuang/jcode` (w=0.611) — topics: llm, mcp, ai, ai-agent; authors: github-actions[bot]
- `cobusgreyling/loop-engineering` ⇄ `Yeachan-Heo/oh-my-claudecode` (w=0.367) — topics: ai-agents, claude-code, automation, claude; authors: chuenchen309
- `bytedance/deer-flow` ⇄ `langchain-ai/deepagents` (w=0.350) — topics: ai, langchain, langgraph, python
- `Fission-AI/OpenSpec` ⇄ `github/spec-kit` (w=0.349) — topics: spec, ai, engineering, prd; authors: dependabot[bot]
- `Yeachan-Heo/oh-my-claudecode` ⇄ `automazeio/ccpm` (w=0.333) — topics: ai-agents, claude, claude-code, vibe-coding
- `yologdev/yoagent` ⇄ `1jehuang/jcode` (w=0.330) — topics: ai, claude, coding-agent, llm
- `affaan-m/ECC` ⇄ `automazeio/ccpm` (w=0.273) — topics: ai-agents, claude, claude-code
- `stakpak/agent` ⇄ `trycua/cua` (w=0.170) — topics: agent, hacktoberfest, ai-agent
- `ai-openshell/openshell` ⇄ `NVIDIA/NemoClaw` (w=0.143) — authors: cv, dependabot[bot]
- `yologdev/yoagent` ⇄ `stakpak/agent` (w=0.121) — topics: agent, llm-agent

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Harnesses are a young, fast-moving category — expect churn; check lifecycle before betting on one.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| strands-agents/harness-sdk | 97 | Hot | very active | 5 | 18% | 168 |
| e2b-dev/runtime | 93 | Classic | very active | 4 | 18% | 52 |
| ai-openshell/openshell | 92 | Hot | very active | 4 | 31% | 109 |
| github/spec-kit | 89 | Hot | very active | 3 | 30% | 253 |
| bytedance/deer-flow | 89 | Hot | very active | 8 | 22% | 3 |
| OrchestratorInc/agent-orchestrator | 87 | Hot | very active | 3 | 27% | 396 |
| tinyhumansai/tinyagents | 85 | Hot | very active | 2 | 44% | 11 |
| Yeachan-Heo/oh-my-claudecode | 85 | Hot | very active | 2 | 40% | 294 |
| Fission-AI/OpenSpec | 83 | Hot | very active | 2 | 40% | 65 |
| vercel/eve | 82 | Hot | very active | 2 | 41% | 370 |
| NVIDIA/NemoClaw | 82 | Hot | very active | 4 | 19% | 1 |
| earendil-works/pi | 80 | Hot | very active | 1 | 84% | 285 |
| strands-agents/shell | 80 | Hot | very active | 2 | 46% | 13 |
| agent0ai/agent-zero | 80 | Mature | very active | 1 | 95% | 78 |
| langchain-ai/deepagents | 79 | Hot | very active | 1 | 51% | 390 |
| tinyhumansai/openhuman | 79 | Hot | very active | 1 | 55% | 63 |
| yologdev/yoagent | 79 | Hot | very active | 1 | 97% | 90 |
| affaan-m/ECC | 79 | Hot | very active | 1 | 89% | 19 |
| ruvnet/ruflo | 79 | Hot | very active | 1 | 63% | 1780 |
| coleam00/Archon | 79 | Hot | very active | 1 | 85% | 38 |
| OthmanAdi/planning-with-files | 79 | Hot | very active | 1 | 63% | 137 |
| deeplethe/sandstorm | 79 | Rising | very active | 1 | 60% | 25 |
| emcie-co/parlant | 78 | Mature | very active | 1 | 98% | 40 |
| truffle-ai/dexto | 78 | Hot | very active | 1 | 65% | 2587 |
| opensandbox-group/OpenSandbox | 78 | Hot | very active | 1 | 55% | 196 |
| code-yeongyu/oh-my-openagent | 77 | Hot | very active | 1 | 88% | 403 |
| multica-ai/multica | 77 | Hot | very active | 1 | 52% | 185 |
| 1jehuang/jcode | 76 | Rising | very active | 1 | 94% | 248 |
| trycua/cua | 76 | Hot | very active | 1 | 74% | 1309 |
| HarnessMD/munder-difflin | 75 | Rising | very active | 1 | 100% | 42 |
| SAIL-Research-Lab/cheetahclaws | 71 | Hot | very active | 1 | 92% | 46 |
| BloopAI/vibe-kanban | 70 | Hot | very active | 1 | 81% | 287 |
| cobusgreyling/loop-engineering | 68 | Hot | very active | 1 | 72% | 2 |
| obra/superpowers | 65 | Mature | active | 1 | 86% | 18 |
| gastownhall/gastown | 63 | Rising | active | 1 | 100% | 14 |
| automazeio/ccpm | 47 | Mature | active | 1 | 100% | 0 |
| dagger/container-use | 44 | Declining | active | 1 | 100% | 14 |
| aniketkarne/ClaudeNightsWatch | 40 | Declining | active | 1 | 100% | 0 |
| AndyMik90/Aperant | 39 | Declining | stale | 0 | 0% | 37 |
| stakpak/agent | 37 | Mature | slowing | 0 | 0% | 315 |
| agentsmd/agents.md | 24 | Declining | slowing | 0 | 0% | 0 |
| hexo-ai/sia | 24 | Declining | slowing | 0 | 0% | 0 |

## Which one should you use?

| If you want… | Start with | Why |
|---|---|---|
| A harness you fully own, in code | `langchain-ai/deepagents` or `earendil-works/pi` | Batteries-included loops with planning and sub-agents; pi adds a unified LLM API + TUI. |
| More out of the Claude Code you already run | `obra/superpowers` (+ `affaan-m/ECC`) | Skills + methodology layered on today; ECC adds memory, instincts, and hooks. |
| Swarms / heavy multi-agent coordination | `ruvnet/ruflo` | The meta-harness with the deepest swarm tooling in your stars. |
| A team of agents working a backlog | `BloopAI/vibe-kanban` | Kanban-shaped orchestration over Claude Code/Codex; `ccpm` if you prefer GitHub Issues + worktrees. |
| Reproducible, auditable agent output | `github/spec-kit` + `agentsmd/agents.md` | Spec-driven development plus the portable AGENTS.md behavior contract; `Fission-AI/OpenSpec` if you want a lighter, change-by-change spec workflow. |
| Crash-proof long tasks | `OthmanAdi/planning-with-files` | Plans persisted to disk — resume after any failure. |
| Safe execution for untrusted agent code | `e2b-dev/runtime` | Purpose-built sandbox runtime (cloud or self-hosted); `sandstorm` (ex-`forkd`) when you need thousands of cheap microVM sandboxes. |
| A 24/7 resident agent | `stakpak/agent` (or `aniketkarne/ClaudeNightsWatch`) | Daemon-style autonomy; NightsWatch exploits idle Claude usage windows overnight. |
| Research-grade long-horizon autonomy | `bytedance/deer-flow` | SuperAgent harness with sub-agents and sandboxes; strongest end-to-end autonomy here. |

## Adjacent (deliberately not listed as harnesses)

- **daytonaio/daytona** — archived upstream (2026-10) — replaced by `e2b-dev/runtime` as the sandbox substrate
- **gsd-build/gsd-2** — archived upstream (2026-10) — spec-driven control is still covered by `github/spec-kit`
- **langchain-ai/langgraph** (46,323★) — agent *framework* (graphs, not harnesses) — see the agent-orchestration report
- **crewAIInc/crewAI** (61,874★) — role-playing agent framework — agent-orchestration report
- **microsoft/autogen** — multi-agent conversation framework — agent-orchestration report
- **eigent-ai/eigent** (16,015★) — cowork desktop product — agent-orchestration report
- **getpaseo/paseo** (28,059★) — desktop/mobile agent orchestrator — agent-orchestration report
- **wshobson/agents** (43,581★) — multi-harness plugin *marketplace* — content for harnesses, not a harness
- **EleutherAI/lm-evaluation-harness** (14,672★) — 'harness' for *model benchmarks*, not agent runtimes — see the LLM-evaluation report
- **anthropics/claude-code** (159,289★) — the coding agent itself — the thing meta-harnesses wrap

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: keyword scan (harness / autonomous / swarm / multi-agent / sandbox / worktree / spec-driven / long-horizon / loop…) + manual curation by *approach*. General agent frameworks and orchestration platforms live in the agent-orchestration report; Claude-Code configuration setups in the claude-code-setups report. A few boundary projects (`deer-flow`, `ruflo`, `oh-my-*`) appear in both, viewed through different lenses.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.
- Re-run after a fresh `classified.json` to refresh stars/activity.

<sub>Tools covered: 42 · Snapshot: 2026-12-14T23:11:43.276Z</sub>
