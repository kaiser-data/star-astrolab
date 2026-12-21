# AI Agent Orchestration — Landscape Report

> Derived from **kaiser-data**'s 3,192 starred repos (snapshot `2026-12-21T13:48:02.367Z`), cross-referenced with the repo-similarity graph (3,192 nodes / 10,651 edges, 43 communities).
>
> Generated 2026-12-21 by `scripts/reports/agent_orchestration.py` (regenerate any time — no API cost).

![Top tools by stars](assets/agent-orchestration-top-tools.svg)

![Tools per category](assets/agent-orchestration-categories.svg)


> **Orchestration** = coordinating multiple agents / tools / steps toward a goal: routing, planning, parallelism, hand-offs, state and recovery. The tools below differ mostly in **how you express that coordination** — in code, on a visual canvas, across coding agents, or as durable production infra.

## Executive summary

- **64 agent-orchestration tools** in your stars (**2,205,828★**), organized by *how you express coordination*:
  - **Code-first agent frameworks** (21): `MetaGPT`, `crewAI`, `langgraph`, `agno`, `dspy`, `agentscope`, `deepagents`, `openai-agents-python`, `smolagents`, `mastra`, `semantic-kernel`, `adk-python`, `pydantic-ai`, `camel`, `voltagent`, `harness-sdk`, `claude-agent-sdk-python`, `swarms`, `beeai-framework`, `AutoAgents`, `agent-framework-go`
  - **Visual / low-code platforms** (4): `n8n`, `dify`, `langflow`, `sim`
  - **Coding-agent orchestration** (24): `orca`, `deer-flow`, `ruflo`, `oh-my-openagent`, `agents`, `oh-my-claudecode`, `beads`, `cmux`, `vibe-kanban`, `symphony`, `paseo`, `gastown`, `Paradev`, `agent-orchestrator`, `eigent`, `humanlayer`, `SoduWork`, `claude-squad`, `xum`, `coding-agent-template`, `kanzo`, `OrcaReplay`, `clara`, `ntm`
  - **Agent OS / long-horizon harness** (2): `letta`, `eliza`
  - **Durable / production infra** (7): `temporal`, `hatchet`, `flyte`, `inngest`, `restate`, `dbos-transact-py`, `agent-kit`
  - **Vertical / domain systems** (2): `TradingAgents`, `gpt-researcher`
  - **Protocols & meta-frameworks** (4): `A2A`, `ROMA`, `tinyagi`, `agent-workflow-protocol`
- **The split that matters:** *code-first frameworks* (langgraph, openai-agents, semantic-kernel) give you fine control in a programming language; *visual platforms* (n8n, dify) trade control for speed and non-engineer access; *coding-agent orchestration* is the fastest-moving niche: it runs **fleets of coding agents** in parallel, isolated workspaces.
- **The new fleet tier (late 2026):** `stablyai/orca` broke out (among the top risers in *Trending now*), followed by `coder/xum`, `cmux`, `vibe-kanban` and `claude-squad`. Pair a fleet runner with `beads` (agent work queue), `humanlayer` (approvals) and `OrcaReplay` (record/replay debugging).
- **Durable execution underneath:** once agents run in production, `temporal`, `hatchet`, `restate`, `dbos` or `inngest` supply retries and checkpointing so a long run survives crashes.
- **Big-tech has entered:** Microsoft (semantic-kernel), Google (adk-python, A2A), OpenAI (openai-agents-python, symphony), Anthropic (claude-agent-sdk), AWS (strands-agents) all ship first-party frameworks — a strong maturity signal.
- **Highest-health picks:** `semantic-kernel` (100), `n8n` (100), `adk-python` (99), `agentscope` (98), `temporal` (97). `Flowise` used to sit in this band and was **archived upstream** in August 2026 — see *Retired from the scored set*.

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
| [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT) | 71,828 (▲91) | Python | 12 | stale | Declining | 0 |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 62,097 (▲223) | Python | 93 | very active | Classic | 4 |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 46,597 (▲274) | Python | 83 | very active | Classic | 2 |
| [agno-agi/agno](https://github.com/agno-agi/agno) | 43,573 (▲72) | Python | 77 | very active | Classic | 1 |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | 39,602 (▲81) | Python | 78 | very active | Classic | 1 |
| [agentscope-ai/agentscope](https://github.com/agentscope-ai/agentscope) | 37,842 (▲284) | Python | 98 | very active | Mature | 10 |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | 32,140 (▲137) | Python | 79 | very active | Hot | 1 |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | 31,452 (▲208) | Python | 85 | very active | Hot | 2 |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | 30,930 (▲110) | Python | 73 | very active | Mature | 3 |
| [mastra-ai/mastra](https://github.com/mastra-ai/mastra) | 30,322 (▲135) | TypeScript | 79 | very active | Mature | 1 |
| [microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel) | 28,902 (▲21) | C# | 100 | very active | Classic | 9 |
| [google/adk-python](https://github.com/google/adk-python) | 22,769 (▲107) | Python | 99 | very active | Hot | 11 |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | 21,848 (▲150) | Python | 82 | very active | Mature | 2 |
| [camel-ai/camel](https://github.com/camel-ai/camel) | 18,148 (▲35) | Python | 68 | active | Classic | 1 |
| [VoltAgent/voltagent](https://github.com/VoltAgent/voltagent) | 11,200 (▲45) | TypeScript | 78 | very active | Mature | 3 |
| [strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk) | 9,554 (▲70) | TypeScript | 82 | very active | Hot | 2 |
| [anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python) | 8,833 (▲41) | Python | 80 | very active | Hot | 2 |
| [kyegomez/swarms](https://github.com/kyegomez/swarms) | 7,477 (▲32) | Python | 68 | very active | Classic | 2 |
| [i-am-bee/beeai-framework](https://github.com/i-am-bee/beeai-framework) | 3,468 (▲3) | Python | 90 | very active | Mature | 3 |
| [liquidos-ai/AutoAgents](https://github.com/liquidos-ai/AutoAgents) | 814 (▲2) | Rust | 69 | active | Mature | 2 |
| [microsoft/agent-framework-go](https://github.com/microsoft/agent-framework-go) | 726 (▲6) | Go | 84 | very active | Hot | 2 |

### Visual / low-code platforms

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | 214,846 (▲682) | TypeScript | 100 | very active | Classic | 7 |
| [langgenius/dify](https://github.com/langgenius/dify) | 163,452 (▲382) | Python | 80 | very active | Classic | 1 |
| [langflow-ai/langflow](https://github.com/langflow-ai/langflow) | 157,406 (▲126) | Python | 79 | very active | Classic | 1 |
| [simstudioai/sim](https://github.com/simstudioai/sim) | 30,338 (▲20) | TypeScript | 77 | very active | Hot | 1 |

### Coding-agent orchestration

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [stablyai/orca](https://github.com/stablyai/orca) | 201,168 (▲18,380) | TypeScript | 86 | very active | Hot | 3 |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | 86,671 (▲215) | Python | 89 | very active | Hot | 10 |
| [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | 84,866 (▲534) | TypeScript | 79 | very active | Hot | 1 |
| [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | 71,615 (▲92) | TypeScript | 77 | very active | Mature | 1 |
| [wshobson/agents](https://github.com/wshobson/agents) | 43,999 (▲418) | Python | 68 | very active | Hot | 2 |
| [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | 41,411 (▲55) | TypeScript | 80 | very active | Rising | 1 |
| [gastownhall/beads](https://github.com/gastownhall/beads) | 29,756 (▲116) | Go | 76 | very active | Hot | 1 |
| [manaflow-ai/cmux](https://github.com/manaflow-ai/cmux) | 29,262 (▲79) | Swift | 75 | very active | Hot | 1 |
| [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) | 29,066 (▲71) | Rust | 68 | very active | Hot | 1 |
| [openai/symphony](https://github.com/openai/symphony) | 28,569 (▲131) | Elixir | 35 | slowing | Declining | 0 |
| [getpaseo/paseo](https://github.com/getpaseo/paseo) | 28,552 (▲493) | TypeScript | 78 | very active | Hot | 1 |
| [gastownhall/gastown](https://github.com/gastownhall/gastown) | 19,166 (▲62) | Go | 66 | active | Mature | 1 |
| [ParadevAI/Paradev](https://github.com/ParadevAI/Paradev) | 17,602 (▲175) | TypeScript | 82 | very active | Hot | 2 |
| [OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | 16,061 (▲214) | TypeScript | 86 | very active | Hot | 3 |
| [eigent-ai/eigent](https://github.com/eigent-ai/eigent) | 16,048 (▲33) | TypeScript | 78 | very active | Hot | 1 |
| [humanlayer/humanlayer](https://github.com/humanlayer/humanlayer) | 13,068 (▲23) | TypeScript | 79 | very active | Mature | 1 |
| [mdiri-ai/SoduWork](https://github.com/mdiri-ai/SoduWork) | 10,435 (▼137) | JavaScript | 85 | very active | Hot | 2 |
| [smtg-ai/claude-squad](https://github.com/smtg-ai/claude-squad) | 9,007 (▲32) | Go | 55 | active | Declining | 1 |
| [coder/xum](https://github.com/coder/xum) | 2,092 (▲9) | TypeScript | 78 | very active | Hot | 1 |
| [vercel-labs/coding-agent-template](https://github.com/vercel-labs/coding-agent-template) | 1,801 (▼2) | TypeScript | 25 | slowing | Declining | 0 |
| [emanuele-em/kanzo](https://github.com/emanuele-em/kanzo) | 1,510 (▲19) | Rust | 79 | very active | Hot | 1 |
| [Continuum-AI-Corp/OrcaReplay](https://github.com/Continuum-AI-Corp/OrcaReplay) | 1,244 (▼67) | TypeScript | 48 | slowing | Rising | 1 |
| [sherwinvishesh/clara](https://github.com/sherwinvishesh/clara) | 1,072 (▲32) | TypeScript | 68 | very active | Rising | 1 |
| [Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm) | 479 (▲3) | Go | 80 | very active | Mature | 1 |

### Agent OS / long-horizon harness

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [letta-ai/letta](https://github.com/letta-ai/letta) | 25,792 (▲52) | — | 54 | slowing | Mature | 1 |
| [elizaOS/eliza](https://github.com/elizaOS/eliza) | 20,003 (▲20) | TypeScript | 79 | very active | Mature | 1 |

### Durable / production infra

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [temporalio/temporal](https://github.com/temporalio/temporal) | 25,198 (▲130) | Go | 97 | very active | Classic | 5 |
| [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | 8,485 (▲22) | Go | 90 | very active | Classic | 3 |
| [flyteorg/flyte](https://github.com/flyteorg/flyte) | 7,814 (▲3) | Go | 84 | very active | Classic | 2 |
| [inngest/inngest](https://github.com/inngest/inngest) | 6,145 (▲17) | Go | 94 | very active | Classic | 4 |
| [restatedev/restate](https://github.com/restatedev/restate) | 4,852 (▲30) | Rust | 83 | very active | Classic | 2 |
| [dbos-inc/dbos-transact-py](https://github.com/dbos-inc/dbos-transact-py) | 1,770 (▲27) | Python | 82 | very active | Mature | 2 |
| [inngest/agent-kit](https://github.com/inngest/agent-kit) | 982 (▼1) | TypeScript | 15 | stale | Declining | 0 |

### Vertical / domain systems

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 126,944 (▲596) | TypeScript | 78 | very active | Mature | 1 |
| [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher) | 31,270 (▲90) | Python | 79 | very active | Classic | 1 |

### Protocols & meta-frameworks

| Tool | ★ | Lang | Health | Activity | Lifecycle | Bus factor |
|---|---|---|---|---|---|---|
| [a2aproject/A2A](https://github.com/a2aproject/A2A) | 27,030 (▲68) | Shell | 80 | very active | Hot | 8 |
| [sentient-agi/ROMA](https://github.com/sentient-agi/ROMA) | 5,199 | Python | 12 | stale | Declining | 0 |
| [TinyAGI/tinyagi](https://github.com/TinyAGI/tinyagi) | 3,641 | TypeScript | 28 | stale | Declining | 0 |
| [veegee82/agent-workflow-protocol](https://github.com/veegee82/agent-workflow-protocol) | 19 | Python | 17 | stale | Declining | 0 |

## Details

### Code-first agent frameworks

_SDKs you write agents in — maximum control over routing, state and hand-offs; the engineer's default._

- **[FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT)** · 71,828★ · Python · Declining · health 12  
  Multi-agent 'software company' — assigns SOPs/roles (PM, architect, engineer).  
  <sub>topics: agent, gpt, llm, metagpt, multi-agent</sub>
- **[crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)** · 62,097★ · Python · Classic · health 93  
  Role-based 'crew' multi-agent framework — agents with roles, goals & tools collaborate.  
  <sub>topics: agents, ai, ai-agents, llms, aiagentframework</sub>
- **[langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)** · 46,597★ · Python · Classic · health 83  
  Graph-based agent runtime — explicit nodes/edges/state; the de-facto control-flow framework.  
  <sub>topics: agents, ai, ai-agents, chatgpt, deepagents, enterprise</sub>
- **[agno-agi/agno](https://github.com/agno-agi/agno)** · 43,573★ · Python · Classic · health 77  
  Fast multimodal agent framework (ex-phidata) with memory/tools/teams.  
  <sub>topics: developer-tools, python, agents, ai, ai-agents</sub>
- **[stanfordnlp/dspy](https://github.com/stanfordnlp/dspy)** · 39,602★ · Python · Classic · health 78  
  Programmatic prompt/pipeline optimization — compile agent behavior instead of hand-prompting.  
  <sub>topics: —</sub>
- **[agentscope-ai/agentscope](https://github.com/agentscope-ai/agentscope)** · 37,842★ · Python · Mature · health 98  
  Build agents you can see/understand/trust; strong observability + multi-agent.  
  <sub>topics: agent, chatbot, large-language-models, llm, llm-agent, multi-agent</sub>
- **[langchain-ai/deepagents](https://github.com/langchain-ai/deepagents)** · 32,140★ · Python · Hot · health 79  
  LangGraph-based 'deep agent' harness — planning tool, sub-agents and a virtual filesystem out of the box.  
  <sub>topics: deepagents, langchain, langgraph, ai, python, typescript</sub>
- **[openai/openai-agents-python](https://github.com/openai/openai-agents-python)** · 31,452★ · Python · Hot · health 85  
  Lightweight, powerful framework for multi-agent workflows; handoffs + guardrails + tracing.  
  <sub>topics: agents, ai, framework, llm, python, openai</sub>
- **[huggingface/smolagents](https://github.com/huggingface/smolagents)** · 30,930★ · Python · Mature · health 73  
  Minimalist code-agent framework — agents that write & run Python to act.  
  <sub>topics: —</sub>
- **[mastra-ai/mastra](https://github.com/mastra-ai/mastra)** · 30,322★ · TypeScript · Mature · health 79  
  TypeScript agent framework with workflows, memory, evals and tracing — the TS answer to LangGraph.  
  <sub>topics: agents, ai, chatbots, javascript, llm, nextjs</sub>
- **[microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel)** · 28,902★ · C# · Classic · health 100  
  Microsoft's enterprise SDK (C#/Python) for plugging LLMs + planning into apps.  
  <sub>topics: ai, artificial-intelligence, llm, openai, sdk</sub>
- **[google/adk-python](https://github.com/google/adk-python)** · 22,769★ · Python · Hot · health 99  
  Google's code-first Agent Development Kit — build, evaluate & deploy agents.  
  <sub>topics: agent, agents, agents-sdk, ai, ai-agents, multi-agent-systems</sub>
- **[pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai)** · 21,848★ · Python · Mature · health 82  
  Type-safe Python agent framework from the Pydantic team; structured outputs, graphs, durable-execution hooks.  
  <sub>topics: agent-framework, pydantic, python, genai, llm, harness</sub>
- **[camel-ai/camel](https://github.com/camel-ai/camel)** · 18,148★ · Python · Classic · health 68  
  Large multi-agent 'society' framework for studying agent cooperation at scale.  
  <sub>topics: ai-societies, artificial-intelligence, deep-learning, large-language-models, multi-agent-systems, natural-language-processing</sub>
- **[VoltAgent/voltagent](https://github.com/VoltAgent/voltagent)** · 11,200★ · TypeScript · Mature · health 78  
  TypeScript agent-engineering platform + open-source framework.  
  <sub>topics: agents, ai, chatbots, llm, mcp, nodejs</sub>
- **[strands-agents/harness-sdk](https://github.com/strands-agents/harness-sdk)** · 9,554★ · TypeScript · Hot · health 82  
  Model-driven agents in a few lines; consistently high health and a broad maintainer bench.  
  <sub>topics: agentic, agentic-ai, agents, ai, autonomous-agents, llm</sub>
- **[anthropics/claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python)** · 8,833★ · Python · Hot · health 80  
  The SDK under Claude Code — build your own orchestrator on Claude's agent loop, tools and sub-agents.  
  <sub>topics: —</sub>
- **[kyegomez/swarms](https://github.com/kyegomez/swarms)** · 7,477★ · Python · Classic · health 68  
  Multi-agent framework with many swarm topologies (sequential, hierarchical, mixture); heavy on marketing — verify claims.  
  <sub>topics: artificial-intelligence, langchain, machine-learning, swarms, agents, prompt-engineering</sub>
- **[i-am-bee/beeai-framework](https://github.com/i-am-bee/beeai-framework)** · 3,468★ · Python · Mature · health 90  
  Production-ready agents in both Python and TypeScript.  
  <sub>topics: agents, ai, framework, ai-agent, llm, multiagent</sub>
- **[liquidos-ai/AutoAgents](https://github.com/liquidos-ai/AutoAgents)** · 814★ · Rust · Mature · health 69  
  Rust multi-agent framework to build, deploy & coordinate agents.  
  <sub>topics: agents, ai, ai-agents, ai-agents-framework, llm</sub>
- **[microsoft/agent-framework-go](https://github.com/microsoft/agent-framework-go)** · 726★ · Go · Hot · health 84  
  Microsoft Agent Framework for Go — build, orchestrate and deploy agents and multi-agent workflows; the surviving public repo after microsoft/agent-framework went 404.  
  <sub>topics: —</sub>

### Visual / low-code platforms

_Drag-and-drop canvases — fastest to a working flow, accessible to non-engineers, less granular control._

- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** · 214,846★ · TypeScript · Classic · health 100  
  Fair-code workflow automation with native AI nodes — the giant of the category.  
  <sub>topics: automation, ipaas, n8n, workflow, typescript, self-hosted</sub>
- **[langgenius/dify](https://github.com/langgenius/dify)** · 163,452★ · Python · Classic · health 80  
  Production-ready platform for agentic workflow development.  
  <sub>topics: ai, gpt, llm, openai, python, agent</sub>
- **[langflow-ai/langflow](https://github.com/langflow-ai/langflow)** · 157,406★ · Python · Classic · health 79  
  Popular drag-and-drop builder for agents & flows; visual graph of components.  
  <sub>topics: react-flow, chatgpt, large-language-models, generative-ai, agents, multiagent</sub>
- **[simstudioai/sim](https://github.com/simstudioai/sim)** · 30,338★ · TypeScript · Hot · health 77  
  Build, deploy & orchestrate agents — 'central intelligence layer for your AI workforce'.  
  <sub>topics: agentic-workflow, agents, ai, nextjs, typescript, agent-workflow</sub>

### Coding-agent orchestration

_Coordinate *swarms of coding agents* (Claude Code, Codex, Cursor…) on a codebase — plan, spawn, run in parallel, handle CI._

- **[stablyai/orca](https://github.com/stablyai/orca)** · 201,168★ · TypeScript · Hot · health 86  
  Run a fleet of coding agents (Claude Code, Codex, Grok…) on your own subscriptions; desktop + mobile. The breakout of the tier.  
  <sub>topics: claude-code, codex, ghostty, terminal, opencode, orchestration</sub>
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,671★ · Python · Hot · health 89  
  Long-horizon SuperAgent harness that researches, codes & creates with sandboxes (bf6).  
  <sub>topics: agent, agentic, agentic-framework, agentic-workflow, ai, ai-agents</sub>
- **[ruvnet/ruflo](https://github.com/ruvnet/ruflo)** · 84,866★ · TypeScript · Hot · health 79  
  Agent-orchestration platform for Claude — multi-agent swarms coordinating autonomous coding.  
  <sub>topics: agent-memory, agent-orchestration, agentic-ai, agentic-workflow, ai-agents, autonomous-agents</sub>
- **[code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent)** · 71,615★ · TypeScript · Mature · health 77  
  'omo' — agent harness (formerly oh-my-opencode) for coding workflows.  
  <sub>topics: opencode, ai, anthropic, claude, claude-skills, cursor</sub>
- **[wshobson/agents](https://github.com/wshobson/agents)** · 43,999★ · Python · Hot · health 68  
  Multi-harness agentic plugin marketplace (Claude Code, Codex, Cursor, OpenCode, Gemini).  
  <sub>topics: anthropic, agent-skills, agentic-ai, ai-agents, cursor, cursor-rules</sub>
- **[Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode)** · 41,411★ · TypeScript · Rising · health 80  
  Teams-first multi-agent orchestration for Claude Code.  
  <sub>topics: agentic-coding, ai-agents, claude, claude-code, oh-my-opencode, opencode</sub>
- **[gastownhall/beads](https://github.com/gastownhall/beads)** · 29,756★ · Go · Hot · health 76  
  Git-backed issue tracker designed as shared memory/work queue for coding agents (pairs with gastown).  
  <sub>topics: agents, claude-code, coding</sub>
- **[manaflow-ai/cmux](https://github.com/manaflow-ai/cmux)** · 29,262★ · Swift · Hot · health 75  
  Terminal/workspace manager built for running many coding agents side by side.  
  <sub>topics: amp, claude-code, codex, gemini, ghostty, opencode</sub>
- **[BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban)** · 29,066★ · Rust · Hot · health 68  
  Kanban board that dispatches tasks to Claude Code / Codex / Gemini in isolated worktrees and reviews results.  
  <sub>topics: agent, ai-agents, kanban, management, task-manager</sub>
- **[openai/symphony](https://github.com/openai/symphony)** · 28,569★ · Elixir · Declining · health 35  
  Turns project tickets into isolated autonomous implementation runs (Elixir); quiet for ~70 days, verify.  
  <sub>topics: —</sub>
- **[getpaseo/paseo](https://github.com/getpaseo/paseo)** · 28,552★ · TypeScript · Hot · health 78  
  Run & coordinate coding agents from phone, desktop and CLI.  
  <sub>topics: agents, claude-code, codex, opencode, ade, copilot</sub>
- **[gastownhall/gastown](https://github.com/gastownhall/gastown)** · 19,166★ · Go · Mature · health 66  
  Steve Yegge's multi-agent 'town' — many coding agents with roles working one codebase.  
  <sub>topics: —</sub>
- **[ParadevAI/Paradev](https://github.com/ParadevAI/Paradev)** · 17,602★ · TypeScript · Hot · health 82  
  Parallel coding-agent workspace (formerly superset-sh/superset).  
  <sub>topics: claude-code, codex, terminal, ai-agents, cursor-agent, opencode</sub>
- **[OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator)** · 16,061★ · TypeScript · Hot · health 86  
  Orchestrates parallel coding agents — plans tasks, spawns agents, handles CI autonomously.  
  <sub>topics: claude-code, codex-cli, orchestration, orchestrator, skills, agent-fleet</sub>
- **[eigent-ai/eigent](https://github.com/eigent-ai/eigent)** · 16,048★ · TypeScript · Hot · health 78  
  Open-source cowork desktop — local/free multi-agent productivity workspace.  
  <sub>topics: agent-framework, agent-skills, agentic-ai, agentic-workflow, claude-cowork, claude-cowork-alternative</sub>
- **[humanlayer/humanlayer](https://github.com/humanlayer/humanlayer)** · 13,068★ · TypeScript · Mature · health 79  
  Human-in-the-loop layer for coding agents on hard, complex codebases — approvals and steering.  
  <sub>topics: agents, ai, human-in-the-loop, llm, llms, humanlayer</sub>
- **[mdiri-ai/SoduWork](https://github.com/mdiri-ai/SoduWork)** · 10,435★ · JavaScript · Hot · health 85  
  Self-hosted, multi-harness engine where teams and their agents share work — orchestration across Claude Code, Codex and other harnesses.  
  <sub>topics: agent-harness, agent-orchestration, agent-workflows, ai-agents, ai-workflows, anti-slop</sub>
- **[smtg-ai/claude-squad](https://github.com/smtg-ai/claude-squad)** · 9,007★ · Go · Declining · health 55  
  tmux + git-worktree manager for several Claude Code / Codex / Aider sessions at once.  
  <sub>topics: claude-code, cli, vibe-coding, codex, opencode</sub>
- **[coder/xum](https://github.com/coder/xum)** · 2,092★ · TypeScript · Hot · health 78  
  Coder's desktop app for isolated, parallel agentic development (ex coder/mux) — Orca's closest rival.  
  <sub>topics: ide, agent</sub>
- **[vercel-labs/coding-agent-template](https://github.com/vercel-labs/coding-agent-template)** · 1,801★ · TypeScript · Declining · health 25  
  Multi-agent coding platform on Vercel Sandbox + AI Gateway; declining, verify first.  
  <sub>topics: —</sub>
- **[emanuele-em/kanzo](https://github.com/emanuele-em/kanzo)** · 1,510★ · Rust · Hot · health 79  
  Kanban board + MCP server in one 4.5 MB binary — you and your coding agents share one task board; 10–60 tokens per agent reply.  
  <sub>topics: ai-agents, claude-code, cli, codex, coding-agents, kanban</sub>
- **[Continuum-AI-Corp/OrcaReplay](https://github.com/Continuum-AI-Corp/OrcaReplay)** · 1,244★ · TypeScript · Rising · health 48  
  Time travel for agents — record, replay, fork and debug any agent run.  
  <sub>topics: agent-debugging, agent-tracing, ai-agent, ai-agents, ai-debugger, ai-debugging</sub>
- **[sherwinvishesh/clara](https://github.com/sherwinvishesh/clara)** · 1,072★ · TypeScript · Rising · health 68  
  Project board for teams working with coding agents: tasks are Markdown in the repo, people use a CLI/web board, agents pick up work directly.  
  <sub>topics: agile, ai-agents, claude-code, cli, codex, coding-agents</sub>
- **[Dicklesworthstone/ntm](https://github.com/Dicklesworthstone/ntm)** · 479★ · Go · Mature · health 80  
  Named Tmux Manager — Go control plane to spawn, tile and coordinate Claude, Codex and Gemini agents.  
  <sub>topics: ai-agents, cli, developer-tools, go, tmux</sub>

### Agent OS / long-horizon harness

_Runtimes for always-on, long-running autonomous agents._

- **[letta-ai/letta](https://github.com/letta-ai/letta)** · 25,792★ · — · Mature · health 54  
  Stateful agents with self-editing memory (ex-MemGPT) — agents that persist and learn across sessions.  
  <sub>topics: llm, llm-agent, ai, ai-agents</sub>
- **[elizaOS/eliza](https://github.com/elizaOS/eliza)** · 20,003★ · TypeScript · Mature · health 79  
  Open-source 'agentic operating system' — long-running autonomous agents.  
  <sub>topics: agent, agentic, ai, autonomous, chatbot, crypto</sub>

### Durable / production infra

_Fault-tolerant execution — retries, checkpointing, deterministic routing for production._

- **[temporalio/temporal](https://github.com/temporalio/temporal)** · 25,198★ · Go · Classic · health 97  
  The reference durable-execution engine — workflows survive crashes, retries and restarts; widely used under agents.  
  <sub>topics: workflows, workflow-engine, workflow-automation, workflow-management, workflow-management-system, distributed-systems</sub>
- **[hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet)** · 8,485★ · Go · Classic · health 90  
  Orchestration engine for background tasks, AI agents and durable workflows on Postgres.  
  <sub>topics: event-driven, golang, workflow-engine, distributed, distributed-systems, fastapi</sub>
- **[flyteorg/flyte](https://github.com/flyteorg/flyte)** · 7,814★ · Go · Classic · health 84  
  Dynamic, resilient orchestration (Go/K8s) — coordinate data, models & compute durably.  
  <sub>topics: machine-learning, scale, workflow, mlops, python, agent-runtime</sub>
- **[inngest/inngest](https://github.com/inngest/inngest)** · 6,145★ · Go · Classic · health 94  
  Step-function workflow platform for AI and background jobs, serverless or self-hosted.  
  <sub>topics: cli, event-driven, serverless-functions, queues, serverless, event-driven-architecture</sub>
- **[restatedev/restate](https://github.com/restatedev/restate)** · 4,852★ · Rust · Classic · health 83  
  Rust durable-execution runtime — resilient handlers and workflows without a separate orchestrator cluster.  
  <sub>topics: distributed-systems, async-await, durable-execution, microservices, consistent-state, reliable-communication</sub>
- **[dbos-inc/dbos-transact-py](https://github.com/dbos-inc/dbos-transact-py)** · 1,770★ · Python · Mature · health 82  
  Database-backed durable Python workflows — durability as a library, just Postgres.  
  <sub>topics: python, dbos, postgresql, microservice-orchestration, orchestration, workflow-engine</sub>
- **[inngest/agent-kit](https://github.com/inngest/agent-kit)** · 982★ · TypeScript · Declining · health 15  
  Build multi-agent networks in TS with deterministic routing + durable execution via MCP.  
  <sub>topics: agent, ai, ai-agent-framework, ai-agents, llm</sub>

### Vertical / domain systems

_Reference multi-agent architectures for a specific domain._

- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 126,944★ · TypeScript · Mature · health 78  
  Multi-agent LLM framework for financial trading — a vertical reference architecture.  
  <sub>topics: agent, finance, llm, multiagent, trading, investment</sub>
- **[assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher)** · 31,270★ · Python · Classic · health 79  
  Autonomous research agent that plans, searches & writes cited reports.  
  <sub>topics: ai, python, agent, automation, research, search</sub>

### Protocols & meta-frameworks

_Standards and meta-layers above any single framework._

- **[a2aproject/A2A](https://github.com/a2aproject/A2A)** · 27,030★ · Shell · Hot · health 80  
  Agent2Agent — open protocol (Linux Foundation) for cross-vendor agent discovery and hand-offs; complements MCP.  
  <sub>topics: a2a, a2a-mcp, a2a-protocol, a2a-server, agents, generative-ai</sub>
- **[sentient-agi/ROMA](https://github.com/sentient-agi/ROMA)** · 5,199★ · Python · Declining · health 12  
  Recursive meta-agent framework to build multi-agent systems; declining/low health.  
  <sub>topics: —</sub>
- **[TinyAGI/tinyagi](https://github.com/TinyAGI/tinyagi)** · 3,641★ · TypeScript · Declining · health 28  
  Agent-teams orchestrator aimed at one-person companies.  
  <sub>topics: —</sub>
- **[veegee82/agent-workflow-protocol](https://github.com/veegee82/agent-workflow-protocol)** · 19★ · Python · Declining · health 17  
  Open standard for multi-agent workflows — scripted pipelines to self-organizing teams.  
  <sub>topics: agentic, agentic-ai, agentic-ai-development, agentic-engineering, agentic-framework, agentic-workflow</sub>

## Graph analysis — how they relate

**Community clustering.** These 64 tools span **17 of the graph's 43 communities**.

- **Community 16** (13): `liquidos-ai/AutoAgents`, `crewAIInc/crewAI`, `agno-agi/agno`, `kyegomez/swarms`, `n8n-io/n8n`, `langgenius/dify`, `BloopAI/vibe-kanban`, `gastownhall/gastown`, `gastownhall/beads`, `letta-ai/letta`, `inngest/agent-kit`, `restatedev/restate`, `inngest/inngest`
- **Community 12** (13): `pydantic/pydantic-ai`, `simstudioai/sim`, `emanuele-em/kanzo`, `ruvnet/ruflo`, `wshobson/agents`, `Yeachan-Heo/oh-my-claudecode`, `OrchestratorInc/agent-orchestrator`, `getpaseo/paseo`, `stablyai/orca`, `ParadevAI/Paradev`, `smtg-ai/claude-squad`, `mdiri-ai/SoduWork`, `sherwinvishesh/clara`
- **Community 31** (7): `langchain-ai/langgraph`, `VoltAgent/voltagent`, `i-am-bee/beeai-framework`, `langchain-ai/deepagents`, `mastra-ai/mastra`, `langflow-ai/langflow`, `a2aproject/A2A`
- **Community 24** (6): `openai/openai-agents-python`, `FoundationAgents/MetaGPT`, `code-yeongyu/oh-my-openagent`, `openai/symphony`, `Continuum-AI-Corp/OrcaReplay`, `TauricResearch/TradingAgents`
- **Community 13** (3): `stanfordnlp/dspy`, `manaflow-ai/cmux`, `humanlayer/humanlayer`
- **Community 27** (3): `vercel-labs/coding-agent-template`, `coder/xum`, `elizaOS/eliza`
- **Community 18** (3): `Dicklesworthstone/ntm`, `flyteorg/flyte`, `hatchet-dev/hatchet`
- **Community 10** (2): `microsoft/semantic-kernel`, `microsoft/agent-framework-go`
- **Community 38** (2): `agentscope-ai/agentscope`, `bytedance/deer-flow`
- **Community 14** (2): `strands-agents/harness-sdk`, `veegee82/agent-workflow-protocol`
- **Community 19** (2): `camel-ai/camel`, `eigent-ai/eigent`
- **Community 2** (2): `anthropics/claude-agent-sdk-python`, `TinyAGI/tinyagi`
- **Community 15** (2): `temporalio/temporal`, `dbos-inc/dbos-transact-py`

**Centrality (PageRank in the full 1,071-repo graph)** — most 'hub-like' orchestration tools in your ecosystem:

- `openai/openai-agents-python` — PageRank 0.0012
- `langchain-ai/langgraph` — PageRank 0.0009
- `anthropics/claude-agent-sdk-python` — PageRank 0.0009
- `agno-agi/agno` — PageRank 0.0008
- `liquidos-ai/AutoAgents` — PageRank 0.0008
- `inngest/agent-kit` — PageRank 0.0007
- `microsoft/semantic-kernel` — PageRank 0.0007
- `langchain-ai/deepagents` — PageRank 0.0006
- `strands-agents/harness-sdk` — PageRank 0.0006
- `sherwinvishesh/clara` — PageRank 0.0005

**Direct links between orchestration tools** (top similarity edges where both endpoints are in this report):

- `camel-ai/camel` ⇄ `eigent-ai/eigent` (w=1.059) — topics: multi-agent-systems; authors: Wendong-Fan, fengju0213, markmcd
- `langchain-ai/langgraph` ⇄ `langchain-ai/deepagents` (w=0.955) — topics: ai, deepagents, langchain, langgraph; authors: mdrxy, jkennedyvz
- `gastownhall/gastown` ⇄ `gastownhall/beads` (w=0.950) — authors: julianknutsen, csells
- `i-am-bee/beeai-framework` ⇄ `openai/openai-agents-python` (w=0.579) — topics: agents, ai, framework, llm; authors: dependabot[bot]
- `inngest/inngest` ⇄ `inngest/agent-kit` (w=0.500)
- `letta-ai/letta` ⇄ `liquidos-ai/AutoAgents` (w=0.500) — topics: llm, ai, ai-agents
- `letta-ai/letta` ⇄ `inngest/agent-kit` (w=0.500) — topics: llm, ai, ai-agents
- `agno-agi/agno` ⇄ `crewAIInc/crewAI` (w=0.479) — topics: agents, ai, ai-agents
- `agno-agi/agno` ⇄ `liquidos-ai/AutoAgents` (w=0.429) — topics: agents, ai, ai-agents
- `crewAIInc/crewAI` ⇄ `liquidos-ai/AutoAgents` (w=0.429) — topics: agents, ai, ai-agents
- `liquidos-ai/AutoAgents` ⇄ `inngest/agent-kit` (w=0.429) — topics: ai, ai-agents, llm
- `mastra-ai/mastra` ⇄ `VoltAgent/voltagent` (w=0.425) — topics: agents, ai, chatbots, javascript
- `sherwinvishesh/clara` ⇄ `emanuele-em/kanzo` (w=0.409) — topics: ai-agents, claude-code, cli, codex
- `langchain-ai/langgraph` ⇄ `i-am-bee/beeai-framework` (w=0.390) — topics: agents, ai, framework, llm; authors: dependabot[bot]
- `bytedance/deer-flow` ⇄ `agentscope-ai/agentscope` (w=0.357) — topics: agent, llm, multi-agent; authors: Kiko0301, laoyyu, he-yufeng
- …and 24 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Orchestration is load-bearing — weigh this heavily before standardizing on one.

| Tool | Approach | Health | Lifecycle | Activity | Bus factor |
|---|---|---|---|---|---|
| microsoft/semantic-kernel | Code-first agent frameworks | 100 | Classic | very active | 9 |
| n8n-io/n8n | Visual / low-code platforms | 100 | Classic | very active | 7 |
| google/adk-python | Code-first agent frameworks | 99 | Hot | very active | 11 |
| agentscope-ai/agentscope | Code-first agent frameworks | 98 | Mature | very active | 10 |
| temporalio/temporal | Durable / production infra | 97 | Classic | very active | 5 |
| inngest/inngest | Durable / production infra | 94 | Classic | very active | 4 |
| crewAIInc/crewAI | Code-first agent frameworks | 93 | Classic | very active | 4 |
| i-am-bee/beeai-framework | Code-first agent frameworks | 90 | Mature | very active | 3 |
| hatchet-dev/hatchet | Durable / production infra | 90 | Classic | very active | 3 |
| bytedance/deer-flow | Coding-agent orchestration | 89 | Hot | very active | 10 |
| OrchestratorInc/agent-orchestrator | Coding-agent orchestration | 86 | Hot | very active | 3 |
| stablyai/orca | Coding-agent orchestration | 86 | Hot | very active | 3 |
| openai/openai-agents-python | Code-first agent frameworks | 85 | Hot | very active | 2 |
| mdiri-ai/SoduWork | Coding-agent orchestration | 85 | Hot | very active | 2 |
| microsoft/agent-framework-go | Code-first agent frameworks | 84 | Hot | very active | 2 |
| flyteorg/flyte | Durable / production infra | 84 | Classic | very active | 2 |
| langchain-ai/langgraph | Code-first agent frameworks | 83 | Classic | very active | 2 |
| restatedev/restate | Durable / production infra | 83 | Classic | very active | 2 |
| strands-agents/harness-sdk | Code-first agent frameworks | 82 | Hot | very active | 2 |
| pydantic/pydantic-ai | Code-first agent frameworks | 82 | Mature | very active | 2 |
| ParadevAI/Paradev | Coding-agent orchestration | 82 | Hot | very active | 2 |
| dbos-inc/dbos-transact-py | Durable / production infra | 82 | Mature | very active | 2 |
| anthropics/claude-agent-sdk-python | Code-first agent frameworks | 80 | Hot | very active | 2 |
| langgenius/dify | Visual / low-code platforms | 80 | Classic | very active | 1 |
| Yeachan-Heo/oh-my-claudecode | Coding-agent orchestration | 80 | Rising | very active | 1 |
| Dicklesworthstone/ntm | Coding-agent orchestration | 80 | Mature | very active | 1 |
| a2aproject/A2A | Protocols & meta-frameworks | 80 | Hot | very active | 8 |
| langchain-ai/deepagents | Code-first agent frameworks | 79 | Hot | very active | 1 |
| mastra-ai/mastra | Code-first agent frameworks | 79 | Mature | very active | 1 |
| assafelovic/gpt-researcher | Vertical / domain systems | 79 | Classic | very active | 1 |
| langflow-ai/langflow | Visual / low-code platforms | 79 | Classic | very active | 1 |
| emanuele-em/kanzo | Coding-agent orchestration | 79 | Hot | very active | 1 |
| ruvnet/ruflo | Coding-agent orchestration | 79 | Hot | very active | 1 |
| humanlayer/humanlayer | Coding-agent orchestration | 79 | Mature | very active | 1 |
| elizaOS/eliza | Agent OS / long-horizon harness | 79 | Mature | very active | 1 |
| VoltAgent/voltagent | Code-first agent frameworks | 78 | Mature | very active | 3 |
| stanfordnlp/dspy | Code-first agent frameworks | 78 | Classic | very active | 1 |
| eigent-ai/eigent | Coding-agent orchestration | 78 | Hot | very active | 1 |
| getpaseo/paseo | Coding-agent orchestration | 78 | Hot | very active | 1 |
| coder/xum | Coding-agent orchestration | 78 | Hot | very active | 1 |
| TauricResearch/TradingAgents | Vertical / domain systems | 78 | Mature | very active | 1 |
| agno-agi/agno | Code-first agent frameworks | 77 | Classic | very active | 1 |
| simstudioai/sim | Visual / low-code platforms | 77 | Hot | very active | 1 |
| code-yeongyu/oh-my-openagent | Coding-agent orchestration | 77 | Mature | very active | 1 |
| gastownhall/beads | Coding-agent orchestration | 76 | Hot | very active | 1 |
| manaflow-ai/cmux | Coding-agent orchestration | 75 | Hot | very active | 1 |
| huggingface/smolagents | Code-first agent frameworks | 73 | Mature | very active | 3 |
| liquidos-ai/AutoAgents | Code-first agent frameworks | 69 | Mature | active | 2 |
| camel-ai/camel | Code-first agent frameworks | 68 | Classic | active | 1 |
| kyegomez/swarms | Code-first agent frameworks | 68 | Classic | very active | 2 |
| wshobson/agents | Coding-agent orchestration | 68 | Hot | very active | 2 |
| BloopAI/vibe-kanban | Coding-agent orchestration | 68 | Hot | very active | 1 |
| sherwinvishesh/clara | Coding-agent orchestration | 68 | Rising | very active | 1 |
| gastownhall/gastown | Coding-agent orchestration | 66 | Mature | active | 1 |
| smtg-ai/claude-squad | Coding-agent orchestration | 55 | Declining | active | 1 |
| letta-ai/letta | Agent OS / long-horizon harness | 54 | Mature | slowing | 1 |
| Continuum-AI-Corp/OrcaReplay | Coding-agent orchestration | 48 | Rising | slowing | 1 |
| openai/symphony | Coding-agent orchestration | 35 | Declining | slowing | 0 |
| TinyAGI/tinyagi | Protocols & meta-frameworks | 28 | Declining | stale | 0 |
| vercel-labs/coding-agent-template | Coding-agent orchestration | 25 | Declining | slowing | 0 |
| veegee82/agent-workflow-protocol | Protocols & meta-frameworks | 17 | Declining | stale | 0 |
| inngest/agent-kit | Durable / production infra | 15 | Declining | stale | 0 |
| FoundationAgents/MetaGPT | Code-first agent frameworks | 12 | Declining | stale | 0 |
| sentient-agi/ROMA | Protocols & meta-frameworks | 12 | Declining | stale | 0 |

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

<sub>Tools covered: 64 across 7 approaches · Snapshot: 2026-12-21T13:48:02.367Z</sub>
