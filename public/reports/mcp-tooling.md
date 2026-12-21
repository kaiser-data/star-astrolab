# MCP (Model Context Protocol) Tooling — Landscape Report

> Derived from **kaiser-data**'s 3,192 starred repos (snapshot `2026-12-21T13:48:02.367Z`), cross-referenced with the repo-similarity graph (3,192 nodes / 10,651 edges, 43 communities).
>
> Generated 2026-12-21 by `scripts/reports/mcp_tooling.py` (regenerate any time — no API cost).

![Top tools by stars](assets/mcp-tooling-top-tools.svg)

![Tools per category](assets/mcp-tooling-categories.svg)


> **What is MCP?** The Model Context Protocol is an open standard (Anthropic, late 2024) that lets LLM apps talk to external tools/data through a uniform interface — the 'USB-C port' for AI. **Servers** expose capabilities; **clients/hosts** (Claude Desktop, Cursor, editors) consume them; **gateways** govern them at scale.

## Executive summary

- **39 MCP projects** in your stars (**642,722★** combined) — spanning the whole stack: SDKs, clients, gateways, and **25 domain servers**.
- The architecture has three roles — and your stars cover all of them:
  - **Build** (SDKs/frameworks): `servers`, `fastmcp`, `typescript-sdk`, `fastapi_mcp`, `mcp-use`
  - **Consume** (clients/hosts): `inspector`, `witsy`, `mcphub.nvim`
  - **Govern** (gateways/control planes): `mcp-toolbox`, `open-connector`, `gate22`
- **Official vendor servers dominate the top** — GitHub, Microsoft (Playwright), Google (mcp-toolbox), Neo4j, Sentry, SonarSource all ship first-party MCP servers, a strong signal the protocol has crossed into mainstream adoption.
- TypeScript is the lingua franca of MCP servers; Python leads the SDK/framework layer (fastmcp, fastapi_mcp).

## The MCP stack at a glance

| Role | What it does | Tools in your stars |
|---|---|---|
| **SDK / framework** | Build servers/clients | `fastmcp`, `mcp-use`, `fastapi_mcp` |
| **Client / host** | Apps that consume servers | `mcphub.nvim`, `witsy` |
| **Gateway / control plane** | Route, secure & govern servers | `gate22`, `mcp-toolbox` |
| **Servers** | Expose a capability to agents | 25 across browser, DB, dev-tools, code-intel, docs, game engines |
| **Learning** | Lists & curricula | `awesome-mcp-servers` (×2), `mcp-for-beginners` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Project | Category | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Learning / reference | — | MIT | 99,437 (▲255) | Mature | 60 | very active | 5d ago | 2.1y | 21 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | SDK / framework | TypeScript | NOASSERTION | 93,065 (▲195) | Mature | 80 | very active | 0d ago | 2.1y | 2 |
| [upstash/context7](https://github.com/upstash/context7) | Server · code intelligence | TypeScript | MIT | 66,774 (▲359) | Hot | 80 | very active | 0d ago | 1.7y | 9 |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | Server · code intelligence | JavaScript | NOASSERTION | 43,551 (▲3,282) | Rising | 80 | very active | 0d ago | 10mo | 2 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Server · browser/web | TypeScript | Apache-2.0 | 41,298 (▲269) | Hot | 86 | very active | 0d ago | 1.8y | 8 |
| [github/github-mcp-server](https://github.com/github/github-mcp-server) | Server · dev-tooling | Go | MIT | 35,448 (▲173) | Hot | 82 | very active | 0d ago | 1.8y | 35 |
| [oraios/serena](https://github.com/oraios/serena) | Server · code intelligence | Python | NOASSERTION | 32,422 (▲185) | Hot | 78 | very active | 7d ago | 1.7y | 27 |
| [PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp) | SDK / framework | Python | Apache-2.0 | 29,072 (▲87) | Mature | 80 | very active | 0d ago | 2.1y | 9 |
| [czlonkowski/n8n-mcp](https://github.com/czlonkowski/n8n-mcp) | Server · dev-tooling | TypeScript | MIT | 23,438 (▲45) | Hot | 78 | very active | 0d ago | 1.5y | 4 |
| [apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) | Server · browser/web | TypeScript | MIT | 21,828 (▲992) | Hot | 82 | very active | 0d ago | 2.0y | 18 |
| [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) | Learning / reference | Python | MIT | 17,916 (▲49) | Hot | 65 | very active | 0d ago | 1.7y | 3 |
| [googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox) | Gateway / control plane | Go | Apache-2.0 | 17,318 (▲72) | Mature | 93 | very active | 0d ago | 2.5y | 26 |
| [modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk) | SDK / framework | TypeScript | NOASSERTION | 13,958 (▲41) | Mature | 81 | very active | 0d ago | 2.2y | 22 |
| [hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome) | Server · browser/web | TypeScript | MIT | 12,604 (▲17) | Declining | 6 | stale | 11mo ago | 1.5y | 0 |
| [tadata-org/fastapi_mcp](https://github.com/tadata-org/fastapi_mcp) | SDK / framework | Python | MIT | 12,035 (▼1) | Declining | 4 | stale | 1.1y ago | 1.8y | 0 |
| [modelcontextprotocol/inspector](https://github.com/modelcontextprotocol/inspector) | Client / host | TypeScript | NOASSERTION | 11,531 (▲50) | Mature | 80 | very active | 0d ago | 2.2y | 1 |
| [mobile-next/mobile-mcp](https://github.com/mobile-next/mobile-mcp) | Server · game/platform | TypeScript | Apache-2.0 | 11,494 (▲150) | Hot | 76 | very active | 0d ago | 1.7y | 11 |
| [mcp-use/mcp-use](https://github.com/mcp-use/mcp-use) | SDK / framework | TypeScript | MIT | 11,090 (▲16) | Hot | 84 | very active | 3d ago | 1.7y | 13 |
| [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp) | Server · game/platform | JavaScript | MIT | 7,219 (▲145) | Declining | 14 | stale | 8mo ago | 1.8y | 0 |
| [oomol-lab/open-connector](https://github.com/oomol-lab/open-connector) | Gateway / control plane | TypeScript | NOASSERTION | 6,429 (▲41) | Hot | 100 | very active | 0d ago | 5mo | 35 |
| [wong2/awesome-mcp-servers](https://github.com/wong2/awesome-mcp-servers) | Learning / reference | — | MIT | 4,435 (▲9) | Mature | 22 | slowing | 5mo ago | 2.1y | 0 |
| [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) | Server · game/platform | GDScript | MIT | 4,232 (▲119) | Hot | 80 | very active | 1d ago | 8mo | 12 |
| [bytebase/dbhub](https://github.com/bytebase/dbhub) | Server · database/data | TypeScript | MIT | 4,170 (▲33) | Hot | 80 | very active | 3d ago | 1.8y | 20 |
| [yvgude/lean-ctx](https://github.com/yvgude/lean-ctx) | Server · code intelligence | Rust | Apache-2.0 | 3,996 (▲9) | Rising | 80 | very active | 2d ago | 9mo | 1 |
| [blazickjp/arxiv-mcp-server](https://github.com/blazickjp/arxiv-mcp-server) | Server · docs/research | Python | Apache-2.0 | 3,350 (▲8) | Mature | 67 | active | 10d ago | 2.1y | 1 |
| [brightdata/brightdata-mcp](https://github.com/brightdata/brightdata-mcp) | Server · browser/web | JavaScript | MIT | 2,811 (▲6) | Hot | 80 | very active | 0d ago | 1.7y | 6 |
| [Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy) | Client / host | TypeScript | AGPL-3.0 | 2,050 (▲3) | Declining | 34 | stale | 8mo ago | 2.7y | 0 |
| [CoderGamester/mcp-unity](https://github.com/CoderGamester/mcp-unity) | Server · game/platform | C# | MIT | 2,023 | Declining | 48 | slowing | 2mo ago | 1.8y | 2 |
| [ravitemer/mcphub.nvim](https://github.com/ravitemer/mcphub.nvim) | Client / host | Lua | MIT | 1,793 (▼2) | Mature | 71 | very active | 3d ago | 1.8y | 1 |
| [getsentry/toolkit](https://github.com/getsentry/toolkit) | Server · dev-tooling | TypeScript | NOASSERTION | 1,006 (▲13) | Hot | 76 | very active | 0d ago | 1.7y | 7 |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | Server · code intelligence | JavaScript | MIT | 887 | Declining | 33 | stale | 6mo ago | 2.0y | 0 |
| [SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) | Server · dev-tooling | Java | NOASSERTION | 703 (▲1) | Hot | 77 | very active | 0d ago | 1.6y | 17 |
| [youichi-uda/godot-mcp-pro](https://github.com/youichi-uda/godot-mcp-pro) | Server · game/platform | GDScript | NOASSERTION | 659 (▲3) | Rising | 73 | very active | 0d ago | 10mo | 1 |
| [hustcc/mcp-mermaid](https://github.com/hustcc/mcp-mermaid) | Server · docs/research | TypeScript | MIT | 657 (▲1) | Declining | 20 | stale | 7mo ago | 1.6y | 0 |
| [tugcantopaloglu/godot-mcp](https://github.com/tugcantopaloglu/godot-mcp) | Server · game/platform | TypeScript | MIT | 570 (▲11) | Rising | 71 | very active | 10d ago | 10mo | 1 |
| [reading-plus-ai/mcp-server-data-exploration](https://github.com/reading-plus-ai/mcp-server-data-exploration) | Server · database/data | Python | MIT | 544 | Abandoned | 1 | stale | 1.8y ago | 2.0y | 0 |
| [VectifyAI/pageindex-mcp](https://github.com/VectifyAI/pageindex-mcp) | Server · docs/research | TypeScript | MIT | 417 | Declining | 52 | active | 1mo ago | 1.3y | 2 |
| [neo4j/mcp](https://github.com/neo4j/mcp) | Server · database/data | Go | NOASSERTION | 311 | Hot | 84 | very active | 0d ago | 1.3y | 9 |
| [aipotheosis-labs/gate22](https://github.com/aipotheosis-labs/gate22) | Gateway / control plane | TypeScript | Apache-2.0 | 181 | Declining | 2 | stale | 1.0y ago | 1.3y | 0 |

## By category

### SDK / framework

_The layer you reach for to *author* an MCP server or client._

- **[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)** · 93,065★ · TypeScript · Mature  
  Official reference-server monorepo — canonical examples for filesystem, git, fetch, etc.  
  <sub>topics: —</sub>
- **[PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp)** · 29,072★ · Python · Mature  
  The fast, Pythonic way to build MCP servers & clients; the de-facto Python framework.  
  <sub>topics: model-context-protocol, fastmcp, mcp, agents, llms, mcp-clients, mcp-servers, mcp-tools</sub>
- **[modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)** · 13,958★ · TypeScript · Mature  
  Official TypeScript SDK for building MCP servers & clients.  
  <sub>topics: typescript, mcp, mcp-server, mcp-client</sub>
- **[tadata-org/fastapi_mcp](https://github.com/tadata-org/fastapi_mcp)** · 12,035★ · Python · Declining  
  Expose existing FastAPI endpoints as MCP tools, with auth — zero-rewrite server creation.  
  <sub>topics: ai, claude, cursor, fastapi, llm, mcp, mcp-server, mcp-servers</sub>
- **[mcp-use/mcp-use](https://github.com/mcp-use/mcp-use)** · 11,090★ · TypeScript · Hot  
  Fullstack MCP framework — build MCP apps for ChatGPT/Claude and MCP servers for agents.  
  <sub>topics: mcp, model-context-protocol, apps-sdk, mcp-apps, mcp-inspector, mcp-servers, mcp-ui, agentic-framework</sub>

### Client / host

_Apps/editors that connect to servers and surface their tools to the user._

- **[modelcontextprotocol/inspector](https://github.com/modelcontextprotocol/inspector)** · 11,531★ · TypeScript · Mature  
  Official visual debugger/inspector for testing MCP servers.  
  <sub>topics: tool, debug, mcp, cli, tui, web</sub>
- **[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)** · 2,050★ · TypeScript · Declining  
  Desktop AI assistant doubling as a universal MCP client.  
  <sub>topics: anthropic, genai, groq, ollama, ollama-gui, openai, electron-app, electronjs</sub>
- **[ravitemer/mcphub.nvim](https://github.com/ravitemer/mcphub.nvim)** · 1,793★ · Lua · Mature  
  MCP client for Neovim — integrates MCP servers into the editing workflow.  
  <sub>topics: avante, chatgpt, chatplugin, claude-ai, llm, mcp, mcp-client, mcp-hub</sub>

### Gateway / control plane

_Front many servers behind one endpoint; add auth, routing, and policy — the enterprise-readiness layer._

- **[googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox)** · 17,318★ · Go · Mature  
  Google's open MCP server for databases — one gateway fronting many DBs.  
  <sub>topics: genai, mcp, agent, ai, database, llm, server, agents</sub>
- **[oomol-lab/open-connector](https://github.com/oomol-lab/open-connector)** · 6,429★ · TypeScript · Hot  
  Open-source auth gateway connecting 1000+ SaaS providers to agents via MCP, SDK & HTTP.  
  <sub>topics: agent-tools, ai-agents, api-gateway, automation, cli, cloudflare-workers, connectors, integration-platform</sub>
- **[aipotheosis-labs/gate22](https://github.com/aipotheosis-labs/gate22)** · 181★ · TypeScript · Declining  
  Open-source MCP gateway & control plane to govern which tools agents may use.  
  <sub>topics: agents, ai, ai-agents, control-plane, gateway, guardrails, llm, mcp</sub>

### Server · browser/web

_Give agents a browser or the open web._

- **[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)** · 41,298★ · TypeScript · Hot  
  Microsoft's Playwright MCP server — drive a real browser from an agent.  
  <sub>topics: mcp, playwright</sub>
- **[apify/apify-mcp-server](https://github.com/apify/apify-mcp-server)** · 21,828★ · TypeScript · Hot  
  Apify's MCP server — thousands of ready-made scrapers (social, search, maps, e-commerce) as agent tools.  
  <sub>topics: agents, ai, mcp, mcp-server</sub>
- **[hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome)** · 12,604★ · TypeScript · Declining  
  Chrome-extension-based MCP server exposing the user's actual browser.  
  <sub>topics: —</sub>
- **[brightdata/brightdata-mcp](https://github.com/brightdata/brightdata-mcp)** · 2,811★ · JavaScript · Hot  
  All-in-one MCP server for public web data access / scraping at scale.  
  <sub>topics: llm, mcp, modelcontextprotocol, scraping, ai-agents, ai-integrations, anti-bot-detection, browser-automation</sub>

### Server · database/data

_Expose databases and datasets as agent-queryable tools._

- **[bytebase/dbhub](https://github.com/bytebase/dbhub)** · 4,170★ · TypeScript · Hot  
  Zero-dependency, token-efficient database MCP server (Postgres, MySQL, SQL Server, …).  
  <sub>topics: ai, claude, database, mcp, mcp-server, claude-ai, mysql, postgres</sub>
- **[reading-plus-ai/mcp-server-data-exploration](https://github.com/reading-plus-ai/mcp-server-data-exploration)** · 544★ · Python · Abandoned  
  MCP server for interactive data exploration.  
  <sub>topics: —</sub>
- **[neo4j/mcp](https://github.com/neo4j/mcp)** · 311★ · Go · Hot  
  Neo4j's official MCP server for graph-database access.  
  <sub>topics: —</sub>

### Server · dev-tooling

_Wire agents into the software-delivery toolchain (VCS, CI, quality, errors)._

- **[github/github-mcp-server](https://github.com/github/github-mcp-server)** · 35,448★ · Go · Hot  
  GitHub's official MCP server — issues, PRs, repos as agent tools.  
  <sub>topics: github, mcp, mcp-server</sub>
- **[czlonkowski/n8n-mcp](https://github.com/czlonkowski/n8n-mcp)** · 23,438★ · TypeScript · Hot  
  MCP server that helps agents build n8n workflows.  
  <sub>topics: mcp, mcp-server, n8n, workflows</sub>
- **[getsentry/toolkit](https://github.com/getsentry/toolkit)** · 1,006★ · TypeScript · Hot  
  Sentry's agentic toolkit (formerly `sentry-mcp`) — query errors and issues from an LLM.  
  <sub>topics: mcp-server, tag-production, agentic-workflow, cli</sub>
- **[SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server)** · 703★ · Java · Hot  
  Official SonarQube MCP server — code quality & security in agents.  
  <sub>topics: agent, ai, mcp, mcp-server, sonarqube, code-quality, security, static-analysis</sub>

### Server · code intelligence

_Feed agents accurate code/library context — the antidote to hallucinated APIs._

- **[upstash/context7](https://github.com/upstash/context7)** · 66,774★ · TypeScript · Hot  
  Up-to-date library docs piped to LLMs/editors via MCP — kills version drift.  
  <sub>topics: llm, mcp, mcp-server, vibe-coding</sub>
- **[mksglu/context-mode](https://github.com/mksglu/context-mode)** · 43,551★ · JavaScript · Rising  
  Context-window optimization for coding agents; sandboxes tool output (~98% reduction).  
  <sub>topics: claude, claude-code, claude-code-plugins, mcp, skills, codex, copilot, opencode</sub>
- **[oraios/serena](https://github.com/oraios/serena)** · 32,422★ · Python · Hot  
  Powerful MCP coding toolkit — semantic retrieval & editing (LSP-backed).  
  <sub>topics: agent, ai, mcp-server, ai-coding, language-server, programming, claude, claude-code</sub>
- **[yvgude/lean-ctx](https://github.com/yvgude/lean-ctx)** · 3,996★ · Rust · Rising  
  Cognitive context layer — 51+ MCP tools, multiple read modes for agentic systems.  
  <sub>topics: ai, cursor, llm, mcp, rust, agentic-coding, claude-code, copilot</sub>
- **[shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph)** · 887★ · JavaScript · Declining  
  Persistent memory for Claude via a local knowledge graph (also in the memory report).  
  <sub>topics: ai-memory, claude-ai, knowledge-graph, mcp, memory-server, typescript</sub>

### Server · docs/research

_Documents, papers, and diagram generation._

- **[blazickjp/arxiv-mcp-server](https://github.com/blazickjp/arxiv-mcp-server)** · 3,350★ · Python · Mature  
  Search & analyze arXiv papers through MCP.  
  <sub>topics: ai, claude-ai, gpt, mcp-server, arxiv, papers, research, llm</sub>
- **[hustcc/mcp-mermaid](https://github.com/hustcc/mcp-mermaid)** · 657★ · TypeScript · Declining  
  Generate Mermaid diagrams/charts dynamically via MCP.  
  <sub>topics: mcp, mcp-server, mermaid, mermaidjs</sub>
- **[VectifyAI/pageindex-mcp](https://github.com/VectifyAI/pageindex-mcp)** · 417★ · TypeScript · Declining  
  MCP front-end to PageIndex's vectorless reasoning-based RAG.  
  <sub>topics: —</sub>

### Server · game/platform

_Drive game engines and mobile/desktop platforms._

- **[mobile-next/mobile-mcp](https://github.com/mobile-next/mobile-mcp)** · 11,494★ · TypeScript · Hot  
  MCP server for mobile automation/scraping (iOS, Android, emulators).  
  <sub>topics: android, ios, mcp, mobile, agent, emulator, simulator, appium-alternative</sub>
- **[Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp)** · 7,219★ · JavaScript · Declining  
  MCP server to drive the Godot game engine (launch editor, run scenes).  
  <sub>topics: ai, godot, mcp</sub>
- **[hi-godot/godot-ai](https://github.com/hi-godot/godot-ai)** · 4,232★ · GDScript · Hot  
  Production-grade MCP server and AI tools for the Godot engine.  
  <sub>topics: ai, game-development, godot, godot-plugin, mcp</sub>
- **[CoderGamester/mcp-unity](https://github.com/CoderGamester/mcp-unity)** · 2,023★ · C# · Declining  
  MCP plugin connecting agents (Cursor/Claude) to the Unity editor.  
  <sub>topics: cursor, unity, unity-package, mcp, copilot, game-development, model-context-protocol, openai</sub>
- **[youichi-uda/godot-mcp-pro](https://github.com/youichi-uda/godot-mcp-pro)** · 659★ · GDScript · Rising  
  162 MCP tools for AI-powered Godot 4 development — scene, animation, 3D, physics.  
  <sub>topics: ai, claude, cursor, game-development, godot, godot-engine, mcp, model-context-protocol</sub>
- **[tugcantopaloglu/godot-mcp](https://github.com/tugcantopaloglu/godot-mcp)** · 570★ · TypeScript · Rising  
  Full Godot 4.x engine control via MCP: 157 tools for AI-driven game development.  
  <sub>topics: game-development, gdscript, godot, mcp, model-context-protocol, ai, automation, godot-engine</sub>

### Learning / reference

_Where the ecosystem is catalogued and taught._

- **[punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)** · 99,437★ · — · Mature  
  The flagship awesome-list of MCP servers.  
  <sub>topics: ai, mcp</sub>
- **[microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners)** · 17,916★ · Python · Hot  
  Microsoft's open curriculum teaching MCP fundamentals.  
  <sub>topics: csharp, java, javascript, mcp, mcp-client, mcp-security, mcp-server, model</sub>
- **[wong2/awesome-mcp-servers](https://github.com/wong2/awesome-mcp-servers)** · 4,435★ · — · Mature  
  Curated list of MCP servers.  
  <sub>topics: —</sub>

## Spotlight: official vendor servers

A maturity signal — major vendors shipping **first-party** MCP servers in your stars:

- **Upstash** — [upstash/context7](https://github.com/upstash/context7) · 66,774★ · health 80
- **Microsoft** — [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) · 41,298★ · health 86
- **GitHub** — [github/github-mcp-server](https://github.com/github/github-mcp-server) · 35,448★ · health 82
- **Microsoft (edu)** — [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) · 17,916★ · health 65
- **Google** — [googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox) · 17,318★ · health 93
- **Sentry** — [getsentry/toolkit](https://github.com/getsentry/toolkit) · 1,006★ · health 76
- **SonarSource** — [SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) · 703★ · health 77
- **Neo4j** — [neo4j/mcp](https://github.com/neo4j/mcp) · 311★ · health 84

## Graph analysis — how they relate

**Community clustering.** These 39 projects span **14 of the graph's 43 communities** — MCP tooling is woven through the whole agent-infra landscape rather than sitting in one bucket.

- **Community 4** (9): `apify/apify-mcp-server`, `github/github-mcp-server`, `getsentry/toolkit`, `czlonkowski/n8n-mcp`, `upstash/context7`, `shaneholloman/mcp-knowledge-graph`, `modelcontextprotocol/typescript-sdk`, `modelcontextprotocol/inspector`, `hustcc/mcp-mermaid`
- **Community 36** (6): `mcp-use/mcp-use`, `Coding-Solo/godot-mcp`, `hi-godot/godot-ai`, `youichi-uda/godot-mcp-pro`, `tugcantopaloglu/godot-mcp`, `punkpeye/awesome-mcp-servers`
- **Community 12** (5): `tadata-org/fastapi_mcp`, `Kochava-Studios/witsy`, `oomol-lab/open-connector`, `yvgude/lean-ctx`, `CoderGamester/mcp-unity`
- **Community 13** (3): `ravitemer/mcphub.nvim`, `mksglu/context-mode`, `modelcontextprotocol/servers`
- **Community 17** (3): `googleapis/mcp-toolbox`, `bytebase/dbhub`, `neo4j/mcp`
- **Community 16** (2): `aipotheosis-labs/gate22`, `mobile-next/mobile-mcp`
- **Community 10** (2): `microsoft/playwright-mcp`, `microsoft/mcp-for-beginners`
- **Community 3** (2): `brightdata/brightdata-mcp`, `VectifyAI/pageindex-mcp`
- **Community 24** (2): `oraios/serena`, `blazickjp/arxiv-mcp-server`

**Centrality (PageRank in the full 1,071-repo graph)** — most 'hub-like' MCP projects in your ecosystem:

- `microsoft/mcp-for-beginners` — PageRank 0.0013
- `apify/apify-mcp-server` — PageRank 0.0009
- `modelcontextprotocol/typescript-sdk` — PageRank 0.0009
- `punkpeye/awesome-mcp-servers` — PageRank 0.0009
- `mksglu/context-mode` — PageRank 0.0007
- `modelcontextprotocol/servers` — PageRank 0.0006
- `microsoft/playwright-mcp` — PageRank 0.0006
- `github/github-mcp-server` — PageRank 0.0005
- `VectifyAI/pageindex-mcp` — PageRank 0.0005
- `SonarSource/sonarqube-mcp-server` — PageRank 0.0005

**Direct links between MCP projects** (top similarity edges where both endpoints are in this report):

- `modelcontextprotocol/inspector` ⇄ `modelcontextprotocol/servers` (w=1.550) — authors: cliffhall
- `microsoft/playwright-mcp` ⇄ `microsoft/mcp-for-beginners` (w=0.767) — topics: mcp; authors: dependabot[bot]
- `Coding-Solo/godot-mcp` ⇄ `punkpeye/awesome-mcp-servers` (w=0.667) — topics: ai, mcp
- `modelcontextprotocol/typescript-sdk` ⇄ `modelcontextprotocol/inspector` (w=0.661) — topics: mcp
- `hi-godot/godot-ai` ⇄ `Coding-Solo/godot-mcp` (w=0.600) — topics: ai, godot, mcp
- `hi-godot/godot-ai` ⇄ `punkpeye/awesome-mcp-servers` (w=0.463) — topics: ai, mcp; authors: claude
- `modelcontextprotocol/typescript-sdk` ⇄ `upstash/context7` (w=0.450) — topics: mcp, mcp-server; authors: github-actions[bot]
- `github/github-mcp-server` ⇄ `upstash/context7` (w=0.447) — topics: mcp, mcp-server; authors: lorenzozanee
- `apify/apify-mcp-server` ⇄ `Coding-Solo/godot-mcp` (w=0.400) — topics: ai, mcp
- `youichi-uda/godot-mcp-pro` ⇄ `tugcantopaloglu/godot-mcp` (w=0.400) — topics: ai, game-development, godot, godot-engine
- `hustcc/mcp-mermaid` ⇄ `github/github-mcp-server` (w=0.400) — topics: mcp, mcp-server
- `czlonkowski/n8n-mcp` ⇄ `github/github-mcp-server` (w=0.400) — topics: mcp, mcp-server
- `apify/apify-mcp-server` ⇄ `hustcc/mcp-mermaid` (w=0.383) — topics: mcp, mcp-server
- `apify/apify-mcp-server` ⇄ `czlonkowski/n8n-mcp` (w=0.383) — topics: mcp, mcp-server
- `modelcontextprotocol/typescript-sdk` ⇄ `hustcc/mcp-mermaid` (w=0.383) — topics: mcp, mcp-server
- …and 9 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). MCP servers are often weekend projects — check this before wiring one into production agents.

| Project | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| oomol-lab/open-connector | 100 | Hot | very active | 5 | 20% | 38 |
| googleapis/mcp-toolbox | 93 | Mature | very active | 4 | 23% | 61 |
| microsoft/playwright-mcp | 86 | Hot | very active | 3 | 25% | 78 |
| mcp-use/mcp-use | 84 | Hot | very active | 2 | 49% | 1907 |
| neo4j/mcp | 84 | Hot | very active | 2 | 44% | 35 |
| apify/apify-mcp-server | 82 | Hot | very active | 2 | 36% | 205 |
| github/github-mcp-server | 82 | Hot | very active | 2 | 32% | 90 |
| modelcontextprotocol/typescript-sdk | 81 | Mature | very active | 2 | 32% | 216 |
| PrefectHQ/fastmcp | 80 | Mature | very active | 1 | 88% | 168 |
| brightdata/brightdata-mcp | 80 | Hot | very active | 1 | 90% | 34 |
| bytebase/dbhub | 80 | Hot | very active | 1 | 66% | 27 |
| upstash/context7 | 80 | Hot | very active | 1 | 52% | 230 |
| mksglu/context-mode | 80 | Rising | very active | 1 | 95% | 265 |
| yvgude/lean-ctx | 80 | Rising | very active | 1 | 100% | 283 |
| modelcontextprotocol/servers | 80 | Mature | very active | 1 | 98% | 39 |
| modelcontextprotocol/inspector | 80 | Mature | very active | 1 | 100% | 86 |
| hi-godot/godot-ai | 80 | Hot | very active | 1 | 61% | 124 |
| czlonkowski/n8n-mcp | 78 | Hot | very active | 1 | 96% | 326 |
| oraios/serena | 78 | Hot | very active | 1 | 65% | 18 |
| SonarSource/sonarqube-mcp-server | 77 | Hot | very active | 1 | 56% | 48 |
| getsentry/toolkit | 76 | Hot | very active | 1 | 82% | 67 |
| mobile-next/mobile-mcp | 76 | Hot | very active | 1 | 80% | 73 |
| youichi-uda/godot-mcp-pro | 73 | Rising | very active | 1 | 100% | 34 |
| ravitemer/mcphub.nvim | 71 | Mature | very active | 1 | 100% | 66 |
| tugcantopaloglu/godot-mcp | 71 | Rising | very active | 1 | 100% | 9 |
| blazickjp/arxiv-mcp-server | 67 | Mature | active | 1 | 100% | 14 |
| microsoft/mcp-for-beginners | 65 | Hot | very active | 1 | 65% | 0 |
| punkpeye/awesome-mcp-servers | 60 | Mature | very active | 1 | 78% | 0 |
| VectifyAI/pageindex-mcp | 52 | Declining | active | 1 | 50% | 21 |
| CoderGamester/mcp-unity | 48 | Declining | slowing | 1 | 67% | 10 |
| Kochava-Studios/witsy | 34 | Declining | stale | 0 | 0% | 173 |
| shaneholloman/mcp-knowledge-graph | 33 | Declining | stale | 0 | 0% | 8 |
| wong2/awesome-mcp-servers | 22 | Mature | slowing | 0 | 0% | 0 |
| hustcc/mcp-mermaid | 20 | Declining | stale | 0 | 0% | 6 |
| Coding-Solo/godot-mcp | 14 | Declining | stale | 0 | 0% | 0 |
| hangwin/mcp-chrome | 6 | Declining | stale | 0 | 0% | 7 |
| tadata-org/fastapi_mcp | 4 | Declining | stale | 0 | 0% | 10 |
| aipotheosis-labs/gate22 | 2 | Declining | stale | 0 | 0% | 8 |
| reading-plus-ai/mcp-server-data-exploration | 1 | Abandoned | stale | 0 | 0% | 0 |

⚠️ **Adopt with caution** (low health and/or declining): `reading-plus-ai/mcp-server-data-exploration`, `aipotheosis-labs/gate22`, `tadata-org/fastapi_mcp`, `hangwin/mcp-chrome`, `Coding-Solo/godot-mcp`, `hustcc/mcp-mermaid`, `wong2/awesome-mcp-servers`, `shaneholloman/mcp-knowledge-graph`, `Kochava-Studios/witsy`, `CoderGamester/mcp-unity`, `VectifyAI/pageindex-mcp`.

## Which one should you use?

| If you want… | Start with | Why |
|---|---|---|
| To build an MCP server in Python | `PrefectHQ/fastmcp` | The standard Pythonic framework, very active. |
| To expose an existing FastAPI app as MCP | `tadata-org/fastapi_mcp` | No rewrite — but its health has collapsed (see the maintenance table); verify before relying on it. |
| A fullstack/TS way to build MCP apps | `mcp-use/mcp-use` | Build both servers and ChatGPT/Claude MCP apps. |
| To give an agent a real browser | `microsoft/playwright-mcp` | First-party Microsoft server; most-starred browser MCP here. |
| Database access for agents | `googleapis/mcp-toolbox` or `bytebase/dbhub` | Google's multi-DB gateway or a zero-dep single server. |
| GitHub as agent tools | `github/github-mcp-server` | Official, Go — issues/PRs/repos out of the box. |
| Accurate, current library docs in your editor | `upstash/context7` | Pipes up-to-date docs to LLMs, killing version drift. |
| Semantic code editing for a coding agent | `oraios/serena` | LSP-backed semantic retrieval & editing toolkit. |
| To govern which tools agents can use | `aipotheosis-labs/gate22` | Gateway/control-plane layer for policy & scale. |

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: word-boundary scan for `mcp` / 'model context protocol' across name/description/topics/README, then manual curation into roles + server domains. Many repos *mention* MCP support (agents, IDEs, gateways like litellm/Portkey) but aren't MCP-specific tools — those were excluded to keep the list about MCP itself.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state. MCP moves *very* fast — treat ages/stars as a `2026-12-21` snapshot.
- Re-run after a fresh `classified.json` to refresh.

### Retired from the scored set

Archived upstream, so they no longer appear in this report's tables — `sample.mjs` excludes archived repos. Metrics are frozen at the date shown and are not refreshed.

| Project | Category | Why it left | Metrics as of |
|---|---|---|---|
| [`Klavis-AI/klavis`](https://github.com/Klavis-AI/klavis) | Gateway / control plane | Archived upstream; last in the dataset 2026-11-02 (5,830★). MCP integration platform for using tools reliably at scale. | 2026-11-02 |
| [`browserbase/mcp-server-browserbase`](https://github.com/browserbase/mcp-server-browserbase) | Server · browser/web | Archived upstream; last in the dataset 2026-07-20. Let LLMs control a cloud browser via Browserbase + Stagehand. | 2026-07-20 |
| [`storybookjs/mcp`](https://github.com/storybookjs/mcp) | Server · dev-tooling | Archived upstream 2026-09; last in the dataset 2026-09-06. Storybook's MCP server for component-driven workflows. | 2026-09-06 |

<sub>Projects covered: 39 (25 servers) · Snapshot: 2026-12-21T13:48:02.367Z</sub>
