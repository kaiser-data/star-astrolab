# AI Agent Orchestration — Landscape Report

> Derived from **kaiser-data**'s 3,017 starred repos (snapshot `2026-12-05T03:05:18.795Z`), cross-referenced with the repo-similarity graph (3,017 nodes / 10,032 edges, 48 communities).
>
> Generated 2026-12-05 by `scripts/reports/agent_orchestration.py` (regenerate any time — no API cost).

![Top tools by stars](assets/agent-orchestration-top-tools.svg)

![Tools per category](assets/agent-orchestration-categories.svg)


> **Orchestration** = coordinating multiple agents / tools / steps toward a goal: routing, planning, parallelism, hand-offs, state and recovery. The tools below differ mostly in **how you express that coordination** — in code, on a visual canvas, across coding agents, or as durable production infra.

## Executive summary

- **64 agent-orchestration tools** in your stars (**2,137,870★**), organized by *how you express coordination*:
  - **Code-first agent frameworks** (21): `MetaGPT`, `crewAI`, `langgraph`, `agno`, `dspy`, `agentscope`, `deepagents`, `openai-agents-python`, `smolagents`, `mastra`, `semantic-kernel`, `adk-python`, `pydantic-ai`, `camel`, `voltagent`, `harness-sdk`, `claude-agent-sdk-python`, `swarms`, `beeai-framework`, `AutoAgents`, `agent-framework-go`
  - **Visual / low-code platforms** (4): `n8n`, `dify`, `langflow`, `sim`
  - **Coding-agent orchestration** (24): `orca`, `deer-flow`, `ruflo`, `oh-my-openagent`, `agents`, `oh-my-claudecode`, `beads`, `cmux`, `vibe-kanban`, `symphony`, `paseo`, `gastown`, `Paradev`, `eigent`, `agent-orchestrator`, `humanlayer`, `SoduWork`, `claude-squad`, `xum`, `coding-agent-template`, `kanzo`, `OrcaReplay`, `clara`, `ntm`
  - **Agent OS / long-horizon harness** (2): `letta`, `eliza`
  - **Durable / production infra** (7): `temporal`, `hatchet`, `flyte`, `inngest`, `restate`, `dbos-transact-py`, `agent-kit`
  - **Vertical / domain systems** (2): `TradingAgents`, `gpt-researcher`
  - **Protocols & meta-frameworks** (4): `A2A`, `ROMA`, `tinyagi`, `agent-workflow-protocol`
- **The split that matters:** *code-first frameworks* (langgraph, openai-agents, semantic-kernel) give you fine control in a programming language; *visual platforms* (n8n, dify) trade control for speed and non-engineer access; *coding-agent orchestration* is the fastest-moving niche: it runs **fleets of coding agents** in parallel, isolated workspaces.
- **The new fleet tier (late 2026):** `stablyai/orca` broke out (among the top risers in *Trending now*), followed by `coder/xum`, `cmux`, `vibe-kanban` and `claude-squad`. Pair a fleet runner with `beads` (agent work queue), `humanlayer` (approvals) and `OrcaReplay` (record/replay debugging).
- **Durable execution underneath:** once agents run in production, `temporal`, `hatchet`, `restate`, `dbos` or `inngest` supply retries and checkpointing so a long run survives crashes.
- **Big-tech has entered:** Microsoft (semantic-kernel), Google (adk-python, A2A), OpenAI (openai-agents-python, symphony), Anthropic (claude-agent-sdk), AWS (strands-agents) all ship first-party frameworks — a strong maturity signal.
- **Highest-health picks:** `semantic-kernel` (100), `n8n` (100), `agentscope` (98), `harness-sdk` (96), `beeai-framework` (95). `Flowise` used to sit in this band and was **archived upstream** in August 2026 — see *Retired from the scored set*.

## Pick by how you want to express coordination

| You want… | Use this approach | Top picks |
|---|---|---|
| Fine-grained control, in code | Code-first framework | `langgraph`, `openai-agents-python` |
| Fast builds / non-engineers | Visual / low-code | `n8n`, `dify` |
| A fleet of **coding** agents in parallel | Coding-agent orchestration | `stablyai/orca`, `coder/xum`, `vibe-kanban` |
| Your own orchestrator on Claude | Code-first framework | `claude-agent-sdk-python`, `deepagents` |
| Always-on autonomous agents | Agent OS / harness | `elizaOS/eliza`, `letta`, `deer-flow` |
| Durable, fault-tolerant prod | Production infra | `temporal`, `hatchet`, `restate` |
| A standard, not a library | Protocol / meta | `A2A` |

## Comparison by approach

### Code-first agent frameworks

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT) | 71,567 (▲36) | Python | 13 | stale | Declining | 0 |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 61,483 (▲97) | Python | 83 | very active | Classic | 2 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 45,786 (▲165) | Python | 83 | very active | Classic | 2 |
| [agno-agi/agno](https://github.com/agno-agi/agno) | 43,379 (▲37) | Python | 77 | very active | Classic | 1 |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | 39,359 (▲39) | Python | 78 | very active | Classic | 1 |
| [agentscope-ai/agentscope](https://github.com/agentscope-ai/agentscope) | 37,129 (▲198) | Python | 98 | very active | Mature | 7 |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | 31,780 (▲84) | Python | 89 | very active | Hot | 3 |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | 31,048 (▲98) | Python | 80 | very active | Hot | 1 |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | 30,656 (▲58) | Python | 74 | very active | Hot | 4 |
| [mastra-ai/mastra](https://github.com/mastra-ai/mastra) | 30,000 (▲78) | TypeScript | 94 | very active | Mature | 4 |
| [microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel) | 28,833 (▲16) | C# | 100 | very active | Classic | 14 |
| [google/adk-python](https://github.com/google/adk-python) | 22,544 (▲90) | Python | 89 | very active | Hot | 3 |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | 21,545 (▲74) | Python | 77 | very active | Mature | 1 |
| [camel-ai/camel](https://github.com/camel-ai/camel) | 18,087 (▲3) | Python | 69 | very active | Classic | 1 |
| [VoltAgent/voltagent](https://github.com/VoltAgent/voltagent) | 11,049 (▲22) | TypeScript | 79 | active | Mature | 4 |
| [strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk) | 9,386 (▲65) | TypeScript | 96 | very active | Hot | 6 |
| [anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python) | 8,703 (▲30) | Python | 81 | very active | Hot | 2 |
| [kyegomez/swarms](https://github.com/kyegomez/swarms) | 7,418 (▲11) | Python | 68 | very active | Classic | 2 |
| [i-am-bee/beeai-framework](https://github.com/i-am-bee/beeai-framework) | 3,461 | Python | 95 | very active | Mature | 4 |
| [liquidos-ai/AutoAgents](https://github.com/liquidos-ai/AutoAgents) | 803 (▲8) | Rust | 66 | active | Mature | 2 |
| [microsoft/agent-framework-go](https://github.com/microsoft/agent-framework-go) | 718 (▲2) | Go | 81 | very active | Hot | 2 |

### Visual / low-code platforms

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | 213,119 (▲518) | TypeScript | 100 | very active | Classic | 9 |
| [langgenius/dify](https://github.com/langgenius/dify) | 162,380 (▲213) | Python | 85 | very active | Classic | 2 |
| [langflow-ai/langflow](https://github.com/langflow-ai/langflow) | 157,088 (▲51) | Python | 79 | very active | Classic | 1 |
| [simstudioai/sim](https://github.com/simstudioai/sim) | 30,254 (▲12) | TypeScript | 77 | very active | Mature | 1 |

### Coding-agent orchestration

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [stablyai/orca](https://github.com/stablyai/orca) | 154,164 (▲7,178) | TypeScript | 86 | very active | Hot | 3 |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | 86,105 (▲105) | Python | 89 | very active | Hot | 11 |
| [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | 82,829 (▲131) | TypeScript | 79 | very active | Hot | 1 |
| [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | 71,313 (▲84) | TypeScript | 77 | very active | Mature | 1 |
| [wshobson/agents](https://github.com/wshobson/agents) | 43,195 (▲112) | Python | 67 | very active | Hot | 2 |
| [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | 41,188 (▲57) | TypeScript | 85 | very active | Hot | 2 |
| [gastownhall/beads](https://github.com/gastownhall/beads) | 29,361 (▲104) | Go | 76 | very active | Hot | 1 |
| [manaflow-ai/cmux](https://github.com/manaflow-ai/cmux) | 29,080 (▲59) | Swift | 75 | very active | Hot | 1 |
| [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) | 28,906 (▲45) | Rust | 69 | very active | Hot | 1 |
| [openai/symphony](https://github.com/openai/symphony) | 28,285 (▲60) | Elixir | 45 | slowing | Declining | 1 |
| [getpaseo/paseo](https://github.com/getpaseo/paseo) | 26,966 (▲558) | TypeScript | 83 | very active | Hot | 2 |
| [gastownhall/gastown](https://github.com/gastownhall/gastown) | 18,988 (▲32) | Go | 64 | active | Rising | 1 |
| [ParadevAI/Paradev](https://github.com/ParadevAI/Paradev) | 17,122 (▲129) | TypeScript | 82 | very active | Hot | 2 |
| [eigent-ai/eigent](https://github.com/eigent-ai/eigent) | 15,965 (▲26) | TypeScript | 77 | very active | Hot | 1 |
| [OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | 15,429 (▲103) | TypeScript | 83 | very active | Hot | 2 |
| [humanlayer/humanlayer](https://github.com/humanlayer/humanlayer) | 12,996 (▲17) | TypeScript | 77 | very active | Mature | 1 |
| [mdiri-ai/SoduWork](https://github.com/mdiri-ai/SoduWork) | 9,965 | JavaScript | 85 | very active | Hot | 2 |
| [smtg-ai/claude-squad](https://github.com/smtg-ai/claude-squad) | 8,919 (▲28) | Go | 56 | active | Declining | 1 |
| [coder/xum](https://github.com/coder/xum) | 2,085 (▲2) | TypeScript | 78 | very active | Hot | 1 |
| [vercel-labs/coding-agent-template](https://github.com/vercel-labs/coding-agent-template) | 1,801 (▲1) | TypeScript | 27 | slowing | Declining | 0 |
| [emanuele-em/kanzo](https://github.com/emanuele-em/kanzo) | 1,446 (▲38) | Rust | 79 | very active | Hot | 1 |
| [Continuum-AI-Corp/OrcaReplay](https://github.com/Continuum-AI-Corp/OrcaReplay) | 1,271 (▲14) | TypeScript | 57 | slowing | Hot | 1 |
| [sherwinvishesh/clara](https://github.com/sherwinvishesh/clara) | 885 | TypeScript | 66 | very active | Rising | 1 |
| [Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm) | 472 (▲1) | Go | 79 | very active | Rising | 1 |

### Agent OS / long-horizon harness

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [letta-ai/letta](https://github.com/letta-ai/letta) | 25,639 (▲41) | — | 60 | active | Mature | 1 |
| [elizaOS/eliza](https://github.com/elizaOS/eliza) | 19,952 (▲15) | Java | 80 | very active | Mature | 1 |

### Durable / production infra

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [temporalio/temporal](https://github.com/temporalio/temporal) | 24,864 (▲79) | Go | 92 | very active | Classic | 4 |
| [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | 8,389 (▲18) | Go | 89 | very active | Mature | 3 |
| [flyteorg/flyte](https://github.com/flyteorg/flyte) | 7,806 (▲2) | Go | 85 | very active | Classic | 2 |
| [inngest/inngest](https://github.com/inngest/inngest) | 6,098 (▲9) | Go | 83 | very active | Classic | 2 |
| [restatedev/restate](https://github.com/restatedev/restate) | 4,776 (▲18) | Rust | 78 | very active | Classic | 1 |
| [dbos-inc/dbos-transact-py](https://github.com/dbos-inc/dbos-transact-py) | 1,718 (▲9) | Python | 82 | very active | Mature | 2 |
| [inngest/agent-kit](https://github.com/inngest/agent-kit) | 970 (▲2) | TypeScript | 17 | stale | Declining | 0 |

### Vertical / domain systems

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 124,620 (▲412) | TypeScript | 79 | very active | Mature | 1 |
| [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) | 31,050 (▲43) | Python | 79 | very active | Classic | 1 |

### Protocols & meta-frameworks

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [a2aproject/A2A](https://github.com/a2aproject/A2A) | 26,815 (▲60) | Shell | 81 | very active | Hot | 6 |
| [sentient-agi/ROMA](https://github.com/sentient-agi/ROMA) | 5,205 | Python | 13 | stale | Declining | 0 |
| [TinyAGI/tinyagi](https://github.com/TinyAGI/tinyagi) | 3,638 (▲2) | TypeScript | 29 | stale | Declining | 0 |
| [veegee82/agent-workflow-protocol](https://github.com/veegee82/agent-workflow-protocol) | 19 | Python | 18 | stale | Declining | 0 |

## Details

### Code-first agent frameworks

_SDKs you write agents in — maximum control over routing, state and hand-offs; the engineer's default._

- **[FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT)** · 71,567★ · Python · Declining · health 13  
  Multi-agent 'software company' — assigns SOPs/roles (PM, architect, engineer).  
  <sub>topics: agent, gpt, llm, metagpt, multi-agent</sub>
- **[crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)** · 61,483★ · Python · Classic · health 83  
  Role-based 'crew' multi-agent framework — agents with roles, goals & tools collaborate.  
  <sub>topics: agents, ai, ai-agents, llms, aiagentframework</sub>
- **[langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)** · 45,786★ · Python · Classic · health 83  
  Graph-based agent runtime — explicit nodes/edges/state; the de-facto control-flow framework.  
  <sub>topics: agents, ai, ai-agents, chatgpt, deepagents, enterprise</sub>
- **[agno-agi/agno](https://github.com/agno-agi/agno)** · 43,379★ · Python · Classic · health 77  
  Fast multimodal agent framework (ex-phidata) with memory/tools/teams.  
  <sub>topics: developer-tools, python, agents, ai, ai-agents</sub>
- **[stanfordnlp/dspy](https://github.com/stanfordnlp/dspy)** · 39,359★ · Python · Classic · health 78  
  Programmatic prompt/pipeline optimization — compile agent behavior instead of hand-prompting.  
  <sub>topics: —</sub>
- **[agentscope-ai/agentscope](https://github.com/agentscope-ai/agentscope)** · 37,129★ · Python · Mature · health 98  
  Build agents you can see/understand/trust; strong observability + multi-agent.  
  <sub>topics: agent, chatbot, large-language-models, llm, llm-agent, multi-agent</sub>
- **[langchain-ai/deepagents](https://github.com/langchain-ai/deepagents)** · 31,780★ · Python · Hot · health 89  
  LangGraph-based 'deep agent' harness — planning tool, sub-agents and a virtual filesystem out of the box.  
  <sub>topics: deepagents, langchain, langgraph, ai, python, typescript</sub>
- **[openai/openai-agents-python](https://github.com/openai/openai-agents-python)** · 31,048★ · Python · Hot · health 80  
  Lightweight, powerful framework for multi-agent workflows; handoffs + guardrails + tracing.  
  <sub>topics: agents, ai, framework, llm, python, openai</sub>
- **[huggingface/smolagents](https://github.com/huggingface/smolagents)** · 30,656★ · Python · Hot · health 74  
  Minimalist code-agent framework — agents that write & run Python to act.  
  <sub>topics: —</sub>
- **[mastra-ai/mastra](https://github.com/mastra-ai/mastra)** · 30,000★ · TypeScript · Mature · health 94  
  TypeScript agent framework with workflows, memory, evals and tracing — the TS answer to LangGraph.  
  <sub>topics: agents, ai, chatbots, javascript, llm, nextjs</sub>
- **[microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel)** · 28,833★ · C# · Classic · health 100  
  Microsoft's enterprise SDK (C#/Python) for plugging LLMs + planning into apps.  
  <sub>topics: ai, artificial-intelligence, llm, openai, sdk</sub>
- **[google/adk-python](https://github.com/google/adk-python)** · 22,544★ · Python · Hot · health 89  
  Google's code-first Agent Development Kit — build, evaluate & deploy agents.  
  <sub>topics: agent, agents, agents-sdk, ai, ai-agents, multi-agent-systems</sub>
- **[pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai)** · 21,545★ · Python · Mature · health 77  
  Type-safe Python agent framework from the Pydantic team; structured outputs, graphs, durable-execution hooks.  
  <sub>topics: agent-framework, pydantic, python, genai, llm, harness</sub>
- **[camel-ai/camel](https://github.com/camel-ai/camel)** · 18,087★ · Python · Classic · health 69  
  Large multi-agent 'society' framework for studying agent cooperation at scale.  
  <sub>topics: ai-societies, artificial-intelligence, deep-learning, large-language-models, multi-agent-systems, natural-language-processing</sub>
- **[VoltAgent/voltagent](https://github.com/VoltAgent/voltagent)** · 11,049★ · TypeScript · Mature · health 79  
  TypeScript agent-engineering platform + open-source framework.  
  <sub>topics: agents, ai, chatbots, llm, mcp, nodejs</sub>
- **[strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk)** · 9,386★ · TypeScript · Hot · health 96  
  Model-driven agents in a few lines; consistently high health and a broad maintainer bench.  
  <sub>topics: agentic, agentic-ai, agents, ai, autonomous-agents, llm</sub>
- **[anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)** · 8,703★ · Python · Hot · health 81  
  The SDK under Claude Code — build your own orchestrator on Claude's agent loop, tools and sub-agents.  
  <sub>topics: —</sub>
- **[kyegomez/swarms](https://github.com/kyegomez/swarms)** · 7,418★ · Python · Classic · health 68  
  Multi-agent framework with many swarm topologies (sequential, hierarchical, mixture); heavy on marketing — verify claims.  
  <sub>topics: artificial-intelligence, langchain, machine-learning, swarms, agents, prompt-engineering</sub>
- **[i-am-bee/beeai-framework](https://github.com/i-am-bee/beeai-framework)** · 3,461★ · Python · Mature · health 95  
  Production-ready agents in both Python and TypeScript.  
  <sub>topics: agents, ai, framework, ai-agent, llm, multiagent</sub>
- **[liquidos-ai/AutoAgents](https://github.com/liquidos-ai/AutoAgents)** · 803★ · Rust · Mature · health 66  
  Rust multi-agent framework to build, deploy & coordinate agents.  
  <sub>topics: agents, ai, ai-agents, ai-agents-framework, llm</sub>
- **[microsoft/agent-framework-go](https://github.com/microsoft/agent-framework-go)** · 718★ · Go · Hot · health 81  
  Microsoft Agent Framework for Go — build, orchestrate and deploy agents and multi-agent workflows; the surviving public repo after microsoft/agent-framework went 404.  
  <sub>topics: —</sub>

### Visual / low-code platforms

_Drag-and-drop canvases — fastest to a working flow, accessible to non-engineers, less granular control._

- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** · 213,119★ · TypeScript · Classic · health 100  
  Fair-code workflow automation with native AI nodes — the giant of the category.  
  <sub>topics: automation, ipaas, n8n, workflow, typescript, self-hosted</sub>
- **[langgenius/dify](https://github.com/langgenius/dify)** · 162,380★ · Python · Classic · health 85  
  Production-ready platform for agentic workflow development.  
  <sub>topics: ai, gpt, llm, openai, python, agent</sub>
- **[langflow-ai/langflow](https://github.com/langflow-ai/langflow)** · 157,088★ · Python · Classic · health 79  
  Popular drag-and-drop builder for agents & flows; visual graph of components.  
  <sub>topics: react-flow, chatgpt, large-language-models, generative-ai, agents, multiagent</sub>
- **[simstudioai/sim](https://github.com/simstudioai/sim)** · 30,254★ · TypeScript · Mature · health 77  
  Build, deploy & orchestrate agents — 'central intelligence layer for your AI workforce'.  
  <sub>topics: agentic-workflow, agents, ai, nextjs, typescript, agent-workflow</sub>

### Coding-agent orchestration

_Coordinate *swarms of coding agents* (Claude Code, Codex, Cursor…) on a codebase — plan, spawn, run in parallel, handle CI._

- **[stablyai/orca](https://github.com/stablyai/orca)** · 154,164★ · TypeScript · Hot · health 86  
  Run a fleet of coding agents (Claude Code, Codex, Grok…) on your own subscriptions; desktop + mobile. The breakout of the tier.  
  <sub>topics: claude-code, codex, ghostty, terminal, opencode, orchestration</sub>
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,105★ · Python · Hot · health 89  
  Long-horizon SuperAgent harness that researches, codes & creates with sandboxes (bf6).  
  <sub>topics: agent, agentic, agentic-framework, agentic-workflow, ai, ai-agents</sub>
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 82,829★ · TypeScript · Hot · health 79  
  Agent-orchestration platform for Claude — multi-agent swarms coordinating autonomous coding.  
  <sub>topics: agent-memory, agent-orchestration, agentic-ai, agentic-workflow, ai-agents, autonomous-agents</sub>
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,313★ · TypeScript · Mature · health 77  
  'omo' — agent harness (formerly oh-my-opencode) for coding workflows.  
  <sub>topics: opencode, ai, anthropic, claude, claude-skills, cursor</sub>
- **[wshobson/agents](https://github.com/wshobson/agents)** · 43,195★ · Python · Hot · health 67  
  Multi-harness agentic plugin marketplace (Claude Code, Codex, Cursor, OpenCode, Gemini).  
  <sub>topics: anthropic, agent-skills, agentic-ai, ai-agents, cursor, cursor-rules</sub>
- **[Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode)** · 41,188★ · TypeScript · Hot · health 85  
  Teams-first multi-agent orchestration for Claude Code.  
  <sub>topics: agentic-coding, ai-agents, claude, claude-code, oh-my-opencode, opencode</sub>
- **[gastownhall/beads](https://github.com/gastownhall/beads)** · 29,361★ · Go · Hot · health 76  
  Git-backed issue tracker designed as shared memory/work queue for coding agents (pairs with gastown).  
  <sub>topics: agents, claude-code, coding</sub>
- **[manaflow-ai/cmux](https://github.com/manaflow-ai/cmux)** · 29,080★ · Swift · Hot · health 75  
  Terminal/workspace manager built for running many coding agents side by side.  
  <sub>topics: amp, claude-code, codex, gemini, ghostty, opencode</sub>
- **[BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban)** · 28,906★ · Rust · Hot · health 69  
  Kanban board that dispatches tasks to Claude Code / Codex / Gemini in isolated worktrees and reviews results.  
  <sub>topics: agent, ai-agents, kanban, management, task-manager</sub>
- **[openai/symphony](https://github.com/openai/symphony)** · 28,285★ · Elixir · Declining · health 45  
  Turns project tickets into isolated autonomous implementation runs (Elixir); quiet for ~70 days, verify.  
  <sub>topics: —</sub>
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 26,966★ · TypeScript · Hot · health 83  
  Run & coordinate coding agents from phone, desktop and CLI.  
  <sub>topics: agents, claude-code, codex, opencode, ade, copilot</sub>
- **[gastownhall/gastown](https://github.com/gastownhall/gastown)** · 18,988★ · Go · Rising · health 64  
  Steve Yegge's multi-agent 'town' — many coding agents with roles working one codebase.  
  <sub>topics: —</sub>
- **[ParadevAI/Paradev](https://github.com/ParadevAI/Paradev)** · 17,122★ · TypeScript · Hot · health 82  
  Parallel coding-agent workspace (formerly superset-sh/superset).  
  <sub>topics: claude-code, codex, terminal, ai-agents, cursor-agent, opencode</sub>
- **[eigent-ai/eigent](https://github.com/eigent-ai/eigent)** · 15,965★ · TypeScript · Hot · health 77  
  Open-source cowork desktop — local/free multi-agent productivity workspace.  
  <sub>topics: agent-framework, agent-skills, agentic-ai, agentic-workflow, claude-cowork, claude-cowork-alternative</sub>
- **[OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator)** · 15,429★ · TypeScript · Hot · health 83  
  Orchestrates parallel coding agents — plans tasks, spawns agents, handles CI autonomously.  
  <sub>topics: claude-code, codex-cli, orchestration, orchestrator, skills, agent-fleet</sub>
- **[humanlayer/humanlayer](https://github.com/humanlayer/humanlayer)** · 12,996★ · TypeScript · Mature · health 77  
  Human-in-the-loop layer for coding agents on hard, complex codebases — approvals and steering.  
  <sub>topics: agents, ai, human-in-the-loop, llm, llms, humanlayer</sub>
- **[mdiri-ai/SoduWork](https://github.com/mdiri-ai/SoduWork)** · 9,965★ · JavaScript · Hot · health 85  
  Self-hosted, multi-harness engine where teams and their agents share work — orchestration across Claude Code, Codex and other harnesses.  
  <sub>topics: agent-harness, agent-orchestration, agent-workflows, ai-agents, ai-workflows, anti-slop</sub>
- **[smtg-ai/claude-squad](https://github.com/smtg-ai/claude-squad)** · 8,919★ · Go · Declining · health 56  
  tmux + git-worktree manager for several Claude Code / Codex / Aider sessions at once.  
  <sub>topics: claude-code, cli, vibe-coding, codex, opencode</sub>
- **[coder/xum](https://github.com/coder/xum)** · 2,085★ · TypeScript · Hot · health 78  
  Coder's desktop app for isolated, parallel agentic development (ex coder/mux) — Orca's closest rival.  
  <sub>topics: ide, agent</sub>
- **[vercel-labs/coding-agent-template](https://github.com/vercel-labs/coding-agent-template)** · 1,801★ · TypeScript · Declining · health 27  
  Multi-agent coding platform on Vercel Sandbox + AI Gateway; declining, verify first.  
  <sub>topics: —</sub>
- **[emanuele-em/kanzo](https://github.com/emanuele-em/kanzo)** · 1,446★ · Rust · Hot · health 79  
  Kanban board + MCP server in one 4.5 MB binary — you and your coding agents share one task board; 10–60 tokens per agent reply.  
  <sub>topics: ai-agents, claude-code, cli, codex, coding-agents, kanban</sub>
- **[Continuum-AI-Corp/OrcaReplay](https://github.com/Continuum-AI-Corp/OrcaReplay)** · 1,271★ · TypeScript · Hot · health 57  
  Time travel for agents — record, replay, fork and debug any agent run.  
  <sub>topics: agent-debugging, agent-tracing, ai-agent, ai-agents, ai-debugger, ai-debugging</sub>
- **[sherwinvishesh/clara](https://github.com/sherwinvishesh/clara)** · 885★ · TypeScript · Rising · health 66  
  Project board for teams working with coding agents: tasks are Markdown in the repo, people use a CLI/web board, agents pick up work directly.  
  <sub>topics: agile, ai-agents, claude-code, cli, codex, coding-agents</sub>
- **[Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm)** · 472★ · Go · Rising · health 79  
  Named Tmux Manager — Go control plane to spawn, tile and coordinate Claude, Codex and Gemini agents.  
  <sub>topics: ai-agents, cli, developer-tools, go, tmux</sub>

### Agent OS / long-horizon harness

_Runtimes for always-on, long-running autonomous agents._

- **[letta-ai/letta](https://github.com/letta-ai/letta)** · 25,639★ · — · Mature · health 60  
  Stateful agents with self-editing memory (ex-MemGPT) — agents that persist and learn across sessions.  
  <sub>topics: llm, llm-agent, ai, ai-agents</sub>
- **[elizaOS/eliza](https://github.com/elizaOS/eliza)** · 19,952★ · Java · Mature · health 80  
  Open-source 'agentic operating system' — long-running autonomous agents.  
  <sub>topics: agent, agentic, ai, autonomous, chatbot, crypto</sub>

### Durable / production infra

_Fault-tolerant execution — retries, checkpointing, deterministic routing for production._

- **[temporalio/temporal](https://github.com/temporalio/temporal)** · 24,864★ · Go · Classic · health 92  
  The reference durable-execution engine — workflows survive crashes, retries and restarts; widely used under agents.  
  <sub>topics: workflows, workflow-engine, workflow-automation, workflow-management, workflow-management-system, distributed-systems</sub>
- **[hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet)** · 8,389★ · Go · Mature · health 89  
  Orchestration engine for background tasks, AI agents and durable workflows on Postgres.  
  <sub>topics: event-driven, golang, workflow-engine, distributed, distributed-systems, fastapi</sub>
- **[flyteorg/flyte](https://github.com/flyteorg/flyte)** · 7,806★ · Go · Classic · health 85  
  Dynamic, resilient orchestration (Go/K8s) — coordinate data, models & compute durably.  
  <sub>topics: machine-learning, scale, workflow, mlops, python, agent-runtime</sub>
- **[inngest/inngest](https://github.com/inngest/inngest)** · 6,098★ · Go · Classic · health 83  
  Step-function workflow platform for AI and background jobs, serverless or self-hosted.  
  <sub>topics: cli, event-driven, serverless-functions, queues, serverless, event-driven-architecture</sub>
- **[restatedev/restate](https://github.com/restatedev/restate)** · 4,776★ · Rust · Classic · health 78  
  Rust durable-execution runtime — resilient handlers and workflows without a separate orchestrator cluster.  
  <sub>topics: distributed-systems, async-await, durable-execution, microservices, consistent-state, reliable-communication</sub>
- **[dbos-inc/dbos-transact-py](https://github.com/dbos-inc/dbos-transact-py)** · 1,718★ · Python · Mature · health 82  
  Database-backed durable Python workflows — durability as a library, just Postgres.  
  <sub>topics: python, dbos, postgresql, microservice-orchestration, orchestration, workflow-engine</sub>
- **[inngest/agent-kit](https://github.com/inngest/agent-kit)** · 970★ · TypeScript · Declining · health 17  
  Build multi-agent networks in TS with deterministic routing + durable execution via MCP.  
  <sub>topics: agent, ai, ai-agent-framework, ai-agents, llm</sub>

### Vertical / domain systems

_Reference multi-agent architectures for a specific domain._

- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 124,620★ · TypeScript · Mature · health 79  
  Multi-agent LLM framework for financial trading — a vertical reference architecture.  
  <sub>topics: agent, finance, llm, multiagent, trading</sub>
- **[assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher)** · 31,050★ · Python · Classic · health 79  
  Autonomous research agent that plans, searches & writes cited reports.  
  <sub>topics: ai, python, agent, automation, research, search</sub>

### Protocols & meta-frameworks

_Standards and meta-layers above any single framework._

- **[a2aproject/A2A](https://github.com/a2aproject/A2A)** · 26,815★ · Shell · Hot · health 81  
  Agent2Agent — open protocol (Linux Foundation) for cross-vendor agent discovery and hand-offs; complements MCP.  
  <sub>topics: a2a, a2a-mcp, a2a-protocol, a2a-server, agents, generative-ai</sub>
- **[sentient-agi/ROMA](https://github.com/sentient-agi/ROMA)** · 5,205★ · Python · Declining · health 13  
  Recursive meta-agent framework to build multi-agent systems; declining/low health.  
  <sub>topics: —</sub>
- **[TinyAGI/tinyagi](https://github.com/TinyAGI/tinyagi)** · 3,638★ · TypeScript · Declining · health 29  
  Agent-teams orchestrator aimed at one-person companies.  
  <sub>topics: —</sub>
- **[veegee82/agent-workflow-protocol](https://github.com/veegee82/agent-workflow-protocol)** · 19★ · Python · Declining · health 18  
  Open standard for multi-agent workflows — scripted pipelines to self-organizing teams.  
  <sub>topics: agentic, agentic-ai, agentic-ai-development, agentic-engineering, agentic-framework, agentic-workflow</sub>

## Graph analysis — how they relate

**Community clustering.** These 64 tools span **21 of the graph's 48 communities**.

- **Community 3** (12): `langchain-ai/langgraph`, `openai/openai-agents-python`, `VoltAgent/voltagent`, `i-am-bee/beeai-framework`, `langchain-ai/deepagents`, `mastra-ai/mastra`, `langgenius/dify`, `simstudioai/sim`, `langflow-ai/langflow`, `openai/symphony`, `elizaOS/eliza`, `a2aproject/A2A`
- **Community 1** (11): `liquidos-ai/AutoAgents`, `crewAIInc/crewAI`, `agno-agi/agno`, `n8n-io/n8n`, `BloopAI/vibe-kanban`, `gastownhall/gastown`, `gastownhall/beads`, `letta-ai/letta`, `inngest/agent-kit`, `restatedev/restate`, `inngest/inngest`
- **Community 20** (9): `ruvnet/ruflo`, `Yeachan-Heo/oh-my-claudecode`, `OrchestratorInc/agent-orchestrator`, `getpaseo/paseo`, `stablyai/orca`, `manaflow-ai/cmux`, `ParadevAI/Paradev`, `Dicklesworthstone/ntm`, `hatchet-dev/hatchet`
- **Community 19** (6): `strands-agents/harness-sdk`, `camel-ai/camel`, `kyegomez/swarms`, `bytedance/deer-flow`, `eigent-ai/eigent`, `veegee82/agent-workflow-protocol`
- **Community 8** (3): `emanuele-em/kanzo`, `TinyAGI/tinyagi`, `sherwinvishesh/clara`
- **Community 9** (3): `wshobson/agents`, `smtg-ai/claude-squad`, `mdiri-ai/SoduWork`
- **Community 14** (2): `microsoft/semantic-kernel`, `microsoft/agent-framework-go`
- **Community 10** (2): `FoundationAgents/MetaGPT`, `TauricResearch/TradingAgents`
- **Community 21** (2): `stanfordnlp/dspy`, `humanlayer/humanlayer`
- **Community 13** (2): `code-yeongyu/oh-my-openagent`, `Continuum-AI-Corp/OrcaReplay`
- **Community 17** (2): `temporalio/temporal`, `dbos-inc/dbos-transact-py`

**Centrality (PageRank in the full 1,071-repo graph)** — most 'hub-like' orchestration tools in your ecosystem:

- `sherwinvishesh/clara` — PageRank 0.0023
- `openai/openai-agents-python` — PageRank 0.0012
- `langchain-ai/langgraph` — PageRank 0.0011
- `langchain-ai/deepagents` — PageRank 0.0009
- `liquidos-ai/AutoAgents` — PageRank 0.0008
- `agno-agi/agno` — PageRank 0.0008
- `anthropics/claude-agent-sdk-python` — PageRank 0.0008
- `inngest/agent-kit` — PageRank 0.0007
- `mdiri-ai/SoduWork` — PageRank 0.0007
- `microsoft/agent-framework-go` — PageRank 0.0006

**Direct links between orchestration tools** (top similarity edges where both endpoints are in this report):

- `langchain-ai/langgraph` ⇄ `langchain-ai/deepagents` (w=1.250) — topics: ai, deepagents, langchain, langgraph; authors: dependabot[bot], ccurme, robin-agent[bot]
- `gastownhall/gastown` ⇄ `gastownhall/beads` (w=0.836) — authors: julianknutsen
- `i-am-bee/beeai-framework` ⇄ `openai/openai-agents-python` (w=0.574) — topics: agents, ai, framework, llm; authors: dependabot[bot]
- `inngest/inngest` ⇄ `inngest/agent-kit` (w=0.500)
- `letta-ai/letta` ⇄ `liquidos-ai/AutoAgents` (w=0.500) — topics: llm, ai, ai-agents
- `letta-ai/letta` ⇄ `inngest/agent-kit` (w=0.500) — topics: llm, ai, ai-agents
- `agno-agi/agno` ⇄ `crewAIInc/crewAI` (w=0.479) — topics: agents, ai, ai-agents
- `agno-agi/agno` ⇄ `liquidos-ai/AutoAgents` (w=0.429) — topics: agents, ai, ai-agents
- `crewAIInc/crewAI` ⇄ `liquidos-ai/AutoAgents` (w=0.429) — topics: agents, ai, ai-agents
- `liquidos-ai/AutoAgents` ⇄ `inngest/agent-kit` (w=0.429) — topics: ai, ai-agents, llm
- `mastra-ai/mastra` ⇄ `VoltAgent/voltagent` (w=0.425) — topics: agents, ai, chatbots, javascript
- `sherwinvishesh/clara` ⇄ `emanuele-em/kanzo` (w=0.409) — topics: ai-agents, claude-code, cli, codex
- `langchain-ai/langgraph` ⇄ `i-am-bee/beeai-framework` (w=0.384) — topics: agents, ai, framework, llm; authors: dependabot[bot]
- `bytedance/deer-flow` ⇄ `langchain-ai/deepagents` (w=0.350) — topics: ai, langchain, langgraph, python
- `ParadevAI/Paradev` ⇄ `OrchestratorInc/agent-orchestrator` (w=0.340) — topics: claude-code, codex, ai-agents, parallel-agents
- …and 29 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Orchestration is load-bearing — weigh this heavily before standardizing on one.

| Tool | Approach | Health | Lifecycle | Activity | Bus factor |
|---|---|---|---|---|---|
| microsoft/semantic-kernel | Code-first agent frameworks | 100 | Classic | very active | 14 |
| n8n-io/n8n | Visual / low-code platforms | 100 | Classic | very active | 9 |
| agentscope-ai/agentscope | Code-first agent frameworks | 98 | Mature | very active | 7 |
| strands-agents/harness-sdk | Code-first agent frameworks | 96 | Hot | very active | 6 |
| i-am-bee/beeai-framework | Code-first agent frameworks | 95 | Mature | very active | 4 |
| mastra-ai/mastra | Code-first agent frameworks | 94 | Mature | very active | 4 |
| temporalio/temporal | Durable / production infra | 92 | Classic | very active | 4 |
| google/adk-python | Code-first agent frameworks | 89 | Hot | very active | 3 |
| langchain-ai/deepagents | Code-first agent frameworks | 89 | Hot | very active | 3 |
| bytedance/deer-flow | Coding-agent orchestration | 89 | Hot | very active | 11 |
| hatchet-dev/hatchet | Durable / production infra | 89 | Mature | very active | 3 |
| stablyai/orca | Coding-agent orchestration | 86 | Hot | very active | 3 |
| langgenius/dify | Visual / low-code platforms | 85 | Classic | very active | 2 |
| Yeachan-Heo/oh-my-claudecode | Coding-agent orchestration | 85 | Hot | very active | 2 |
| flyteorg/flyte | Durable / production infra | 85 | Classic | very active | 2 |
| mdiri-ai/SoduWork | Coding-agent orchestration | 85 | Hot | very active | 2 |
| langchain-ai/langgraph | Code-first agent frameworks | 83 | Classic | very active | 2 |
| crewAIInc/crewAI | Code-first agent frameworks | 83 | Classic | very active | 2 |
| OrchestratorInc/agent-orchestrator | Coding-agent orchestration | 83 | Hot | very active | 2 |
| getpaseo/paseo | Coding-agent orchestration | 83 | Hot | very active | 2 |
| inngest/inngest | Durable / production infra | 83 | Classic | very active | 2 |
| ParadevAI/Paradev | Coding-agent orchestration | 82 | Hot | very active | 2 |
| dbos-inc/dbos-transact-py | Durable / production infra | 82 | Mature | very active | 2 |
| anthropics/claude-agent-sdk-python | Code-first agent frameworks | 81 | Hot | very active | 2 |
| microsoft/agent-framework-go | Code-first agent frameworks | 81 | Hot | very active | 2 |
| a2aproject/A2A | Protocols & meta-frameworks | 81 | Hot | very active | 6 |
| openai/openai-agents-python | Code-first agent frameworks | 80 | Hot | very active | 1 |
| elizaOS/eliza | Agent OS / long-horizon harness | 80 | Mature | very active | 1 |
| VoltAgent/voltagent | Code-first agent frameworks | 79 | Mature | active | 4 |
| assafelovic/gpt-researcher | Vertical / domain systems | 79 | Classic | very active | 1 |
| langflow-ai/langflow | Visual / low-code platforms | 79 | Classic | very active | 1 |
| emanuele-em/kanzo | Coding-agent orchestration | 79 | Hot | very active | 1 |
| ruvnet/ruflo | Coding-agent orchestration | 79 | Hot | very active | 1 |
| Dicklesworthstone/ntm | Coding-agent orchestration | 79 | Rising | very active | 1 |
| TauricResearch/TradingAgents | Vertical / domain systems | 79 | Mature | very active | 1 |
| stanfordnlp/dspy | Code-first agent frameworks | 78 | Classic | very active | 1 |
| coder/xum | Coding-agent orchestration | 78 | Hot | very active | 1 |
| restatedev/restate | Durable / production infra | 78 | Classic | very active | 1 |
| agno-agi/agno | Code-first agent frameworks | 77 | Classic | very active | 1 |
| pydantic/pydantic-ai | Code-first agent frameworks | 77 | Mature | very active | 1 |
| simstudioai/sim | Visual / low-code platforms | 77 | Mature | very active | 1 |
| code-yeongyu/oh-my-openagent | Coding-agent orchestration | 77 | Mature | very active | 1 |
| eigent-ai/eigent | Coding-agent orchestration | 77 | Hot | very active | 1 |
| humanlayer/humanlayer | Coding-agent orchestration | 77 | Mature | very active | 1 |
| gastownhall/beads | Coding-agent orchestration | 76 | Hot | very active | 1 |
| manaflow-ai/cmux | Coding-agent orchestration | 75 | Hot | very active | 1 |
| huggingface/smolagents | Code-first agent frameworks | 74 | Hot | very active | 4 |
| camel-ai/camel | Code-first agent frameworks | 69 | Classic | very active | 1 |
| BloopAI/vibe-kanban | Coding-agent orchestration | 69 | Hot | very active | 1 |
| kyegomez/swarms | Code-first agent frameworks | 68 | Classic | very active | 2 |
| wshobson/agents | Coding-agent orchestration | 67 | Hot | very active | 2 |
| liquidos-ai/AutoAgents | Code-first agent frameworks | 66 | Mature | active | 2 |
| sherwinvishesh/clara | Coding-agent orchestration | 66 | Rising | very active | 1 |
| gastownhall/gastown | Coding-agent orchestration | 64 | Rising | active | 1 |
| letta-ai/letta | Agent OS / long-horizon harness | 60 | Mature | active | 1 |
| Continuum-AI-Corp/OrcaReplay | Coding-agent orchestration | 57 | Hot | slowing | 1 |
| smtg-ai/claude-squad | Coding-agent orchestration | 56 | Declining | active | 1 |
| openai/symphony | Coding-agent orchestration | 45 | Declining | slowing | 1 |
| TinyAGI/tinyagi | Protocols & meta-frameworks | 29 | Declining | stale | 0 |
| vercel-labs/coding-agent-template | Coding-agent orchestration | 27 | Declining | slowing | 0 |
| veegee82/agent-workflow-protocol | Protocols & meta-frameworks | 18 | Declining | stale | 0 |
| inngest/agent-kit | Durable / production infra | 17 | Declining | stale | 0 |
| FoundationAgents/MetaGPT | Code-first agent frameworks | 13 | Declining | stale | 0 |
| sentient-agi/ROMA | Protocols & meta-frameworks | 13 | Declining | stale | 0 |

⚠️ **Adopt with caution** (low health and/or declining): `FoundationAgents/MetaGPT`, `sentient-agi/ROMA`, `inngest/agent-kit`, `veegee82/agent-workflow-protocol`, `vercel-labs/coding-agent-template`, `TinyAGI/tinyagi`, `openai/symphony`, `smtg-ai/claude-squad`.

## Coverage

Your stars now cover the canonical orchestration frameworks (crewAI, AutoGen, LangGraph, langflow, semantic-kernel, ADK, agentscope, …) — no major gaps left in this category.

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: scan for orchestration / multi-agent / swarm / workflow / agent-framework signals, then manual curation by approach. RAG frameworks, eval/observability platforms, and single-purpose agents were routed to their own reports or excluded; only tools whose *primary* job is coordinating agents/steps appear here.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub. Re-run after a fresh `classified.json` to refresh.

### Retired from the scored set

Archived upstream, so they no longer appear in this report's tables — `sample.mjs` excludes archived repos. Metrics are frozen at the date shown and are not refreshed.

| Project | Category | Why it left | Metrics as of |
|---|---|---|---|
| [`FlowiseAI/Flowise`](https://github.com/FlowiseAI/Flowise) | Visual / low-code platforms | Archived upstream; last in the dataset 2026-08-11. Build AI agents visually; popular drag-and-drop builder. | 2026-08-11 |
| [`microsoft/agent-framework`](https://github.com/microsoft/agent-framework) | Code-first agent frameworks | Repo returns 404 on GitHub since late Nov 2026; last in the dataset 2026-11-16. Only `microsoft/agent-framework-go` (≈700★) remains public. | 2026-11-16 |
| [`microsoft/autogen`](https://github.com/microsoft/autogen) | Code-first agent frameworks | Archived upstream; last in the dataset 2026-11-16 (61,969★ at archive). Microsoft's conversational multi-agent framework. | 2026-11-16 |

<sub>Tools covered: 64 across 7 approaches · Snapshot: 2026-12-05T03:05:18.795Z</sub>
