# MCP (Model Context Protocol) Tooling — Landscape Report

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/mcp_tooling.py` (regenerate any time — no API cost).

![Top tools by stars](assets/mcp-tooling-top-tools.svg)

![Tools per category](assets/mcp-tooling-categories.svg)


> **What is MCP?** The Model Context Protocol is an open standard (Anthropic, late 2024) that lets LLM apps talk to external tools/data through a uniform interface — the 'USB-C port' for AI. **Servers** expose capabilities; **clients/hosts** (Claude Desktop, Cursor, editors) consume them; **gateways** govern them at scale.

## Executive summary

- **39 MCP projects** in your stars (**647,645★** combined) — spanning the whole stack: SDKs, clients, gateways, and **25 domain servers**.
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
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Learning / reference | — | MIT | 99,680 (▲243) | Mature | 60 | very active | 6d ago | 2.1y | 22 |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | SDK / framework | TypeScript | NOASSERTION | 93,267 (▲202) | Mature | 80 | very active | 3d ago | 2.1y | 3 |
| [upstash/context7](https://github.com/upstash/context7) | Server · code intelligence | TypeScript | MIT | 67,066 (▲292) | Hot | 80 | very active | 0d ago | 1.8y | 7 |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | Server · code intelligence | JavaScript | NOASSERTION | 44,962 (▲1,411) | Rising | 79 | very active | 0d ago | 10mo | 2 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Server · browser/web | TypeScript | Apache-2.0 | 41,592 (▲294) | Hot | 81 | very active | 0d ago | 1.8y | 9 |
| [github/github-mcp-server](https://github.com/github/github-mcp-server) | Server · dev-tooling | Go | MIT | 35,615 (▲167) | Hot | 83 | very active | 4d ago | 1.8y | 35 |
| [oraios/serena](https://github.com/oraios/serena) | Server · code intelligence | Python | NOASSERTION | 32,584 (▲162) | Hot | 79 | very active | 0d ago | 1.8y | 34 |
| [PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp) | SDK / framework | Python | Apache-2.0 | 29,158 (▲86) | Mature | 80 | very active | 0d ago | 2.1y | 19 |
| [czlonkowski/n8n-mcp](https://github.com/czlonkowski/n8n-mcp) | Server · dev-tooling | TypeScript | MIT | 23,468 (▲30) | Hot | 78 | very active | 0d ago | 1.6y | 4 |
| [apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) | Server · browser/web | TypeScript | MIT | 22,879 (▲1,051) | Hot | 77 | very active | 0d ago | 2.0y | 10 |
| [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) | Learning / reference | Python | MIT | 17,952 (▲36) | Hot | 64 | very active | 5d ago | 1.7y | 3 |
| [googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox) | Gateway / control plane | Go | Apache-2.0 | 17,375 (▲57) | Mature | 93 | very active | 0d ago | 2.6y | 25 |
| [modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk) | SDK / framework | TypeScript | NOASSERTION | 14,015 (▲57) | Mature | 86 | very active | 4d ago | 2.3y | 21 |
| [hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome) | Server · browser/web | TypeScript | MIT | 12,601 (▼3) | Declining | 5 | stale | 11mo ago | 1.6y | 0 |
| [tadata-org/fastapi_mcp](https://github.com/tadata-org/fastapi_mcp) | SDK / framework | Python | MIT | 12,036 (▲1) | Declining | 4 | stale | 1.1y ago | 1.8y | 0 |
| [mobile-next/mobile-mcp](https://github.com/mobile-next/mobile-mcp) | Server · game/platform | TypeScript | Apache-2.0 | 11,646 (▲152) | Hot | 76 | very active | 2d ago | 1.8y | 12 |
| [modelcontextprotocol/inspector](https://github.com/modelcontextprotocol/inspector) | Client / host | TypeScript | NOASSERTION | 11,584 (▲53) | Mature | 80 | very active | 2d ago | 2.2y | 1 |
| [mcp-use/mcp-use](https://github.com/mcp-use/mcp-use) | SDK / framework | TypeScript | MIT | 11,112 (▲22) | Hot | 83 | very active | 5d ago | 1.8y | 13 |
| [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp) | Server · game/platform | JavaScript | MIT | 7,408 (▲189) | Declining | 13 | stale | 8mo ago | 1.8y | 0 |
| [oomol-lab/open-connector](https://github.com/oomol-lab/open-connector) | Gateway / control plane | TypeScript | NOASSERTION | 6,464 (▲35) | Hot | 90 | very active | 0d ago | 6mo | 28 |
| [wong2/awesome-mcp-servers](https://github.com/wong2/awesome-mcp-servers) | Learning / reference | — | MIT | 4,438 (▲3) | Mature | 21 | slowing | 5mo ago | 2.1y | 0 |
| [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) | Server · game/platform | GDScript | MIT | 4,410 (▲178) | Hot | 80 | very active | 0d ago | 8mo | 10 |
| [bytebase/dbhub](https://github.com/bytebase/dbhub) | Server · database/data | TypeScript | MIT | 4,211 (▲41) | Hot | 85 | very active | 0d ago | 1.8y | 17 |
| [yvgude/lean-ctx](https://github.com/yvgude/lean-ctx) | Server · code intelligence | Rust | Apache-2.0 | 4,103 (▲107) | Rising | 80 | very active | 1d ago | 9mo | 1 |
| [blazickjp/arxiv-mcp-server](https://github.com/blazickjp/arxiv-mcp-server) | Server · docs/research | Python | Apache-2.0 | 3,365 (▲15) | Mature | 71 | very active | 3d ago | 2.1y | 4 |
| [brightdata/brightdata-mcp](https://github.com/brightdata/brightdata-mcp) | Server · browser/web | JavaScript | MIT | 2,819 (▲8) | Hot | 80 | very active | 1d ago | 1.7y | 5 |
| [Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy) | Client / host | TypeScript | AGPL-3.0 | 2,051 (▲1) | Declining | 32 | stale | 8mo ago | 2.7y | 0 |
| [CoderGamester/mcp-unity](https://github.com/CoderGamester/mcp-unity) | Server · game/platform | C# | MIT | 2,026 (▲3) | Declining | 48 | slowing | 2mo ago | 1.8y | 2 |
| [ravitemer/mcphub.nvim](https://github.com/ravitemer/mcphub.nvim) | Client / host | Lua | MIT | 1,794 (▲1) | Mature | 71 | very active | 5d ago | 1.9y | 2 |
| [getsentry/toolkit](https://github.com/getsentry/toolkit) | Server · dev-tooling | TypeScript | NOASSERTION | 1,018 (▲12) | Hot | 76 | very active | 0d ago | 1.8y | 5 |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | Server · code intelligence | JavaScript | MIT | 888 (▲1) | Declining | 20 | stale | 7mo ago | 2.1y | 0 |
| [SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) | Server · dev-tooling | Java | NOASSERTION | 703 | Hot | 77 | very active | 0d ago | 1.7y | 17 |
| [youichi-uda/godot-mcp-pro](https://github.com/youichi-uda/godot-mcp-pro) | Server · game/platform | GDScript | NOASSERTION | 663 (▲4) | Rising | 73 | very active | 1d ago | 10mo | 1 |
| [hustcc/mcp-mermaid](https://github.com/hustcc/mcp-mermaid) | Server · docs/research | TypeScript | MIT | 659 (▲2) | Declining | 20 | stale | 7mo ago | 1.6y | 0 |
| [tugcantopaloglu/godot-mcp](https://github.com/tugcantopaloglu/godot-mcp) | Server · game/platform | TypeScript | MIT | 579 (▲9) | Rising | 70 | very active | 17d ago | 10mo | 1 |
| [reading-plus-ai/mcp-server-data-exploration](https://github.com/reading-plus-ai/mcp-server-data-exploration) | Server · database/data | Python | MIT | 544 | Abandoned | 1 | stale | 1.8y ago | 2.1y | 0 |
| [VectifyAI/pageindex-mcp](https://github.com/VectifyAI/pageindex-mcp) | Server · docs/research | TypeScript | MIT | 417 | Declining | 51 | active | 1mo ago | 1.3y | 2 |
| [neo4j/mcp](https://github.com/neo4j/mcp) | Server · database/data | Go | NOASSERTION | 311 | Hot | 89 | very active | 2d ago | 1.4y | 11 |
| [aipotheosis-labs/gate22](https://github.com/aipotheosis-labs/gate22) | Gateway / control plane | TypeScript | Apache-2.0 | 182 (▲1) | Declining | 2 | stale | 1.0y ago | 1.4y | 0 |

## By category

### SDK / framework

_The layer you reach for to *author* an MCP server or client._

- **[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)** · 93,267★ · TypeScript · Mature  
  Official reference-server monorepo — canonical examples for filesystem, git, fetch, etc.  
  <sub>topics: —</sub>
- **[PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp)** · 29,158★ · Python · Mature  
  The fast, Pythonic way to build MCP servers & clients; the de-facto Python framework.  
  <sub>topics: model-context-protocol, fastmcp, mcp, agents, llms, mcp-clients, mcp-servers, mcp-tools</sub>
- **[modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)** · 14,015★ · TypeScript · Mature  
  Official TypeScript SDK for building MCP servers & clients.  
  <sub>topics: typescript, mcp, mcp-server, mcp-client</sub>
- **[tadata-org/fastapi_mcp](https://github.com/tadata-org/fastapi_mcp)** · 12,036★ · Python · Declining  
  Expose existing FastAPI endpoints as MCP tools, with auth — zero-rewrite server creation.  
  <sub>topics: ai, claude, cursor, fastapi, llm, mcp, mcp-server, mcp-servers</sub>
- **[mcp-use/mcp-use](https://github.com/mcp-use/mcp-use)** · 11,112★ · TypeScript · Hot  
  Fullstack MCP framework — build MCP apps for ChatGPT/Claude and MCP servers for agents.  
  <sub>topics: mcp, model-context-protocol, apps-sdk, mcp-apps, mcp-inspector, mcp-servers, mcp-ui, agentic-framework</sub>

### Client / host

_Apps/editors that connect to servers and surface their tools to the user._

- **[modelcontextprotocol/inspector](https://github.com/modelcontextprotocol/inspector)** · 11,584★ · TypeScript · Mature  
  Official visual debugger/inspector for testing MCP servers.  
  <sub>topics: tool, debug, mcp, cli, tui, web</sub>
- **[Kochava-Studios/witsy](https://github.com/Kochava-Studios/witsy)** · 2,051★ · TypeScript · Declining  
  Desktop AI assistant doubling as a universal MCP client.  
  <sub>topics: anthropic, genai, groq, ollama, ollama-gui, openai, electron-app, electronjs</sub>
- **[ravitemer/mcphub.nvim](https://github.com/ravitemer/mcphub.nvim)** · 1,794★ · Lua · Mature  
  MCP client for Neovim — integrates MCP servers into the editing workflow.  
  <sub>topics: avante, chatgpt, chatplugin, claude-ai, llm, mcp, mcp-client, mcp-hub</sub>

### Gateway / control plane

_Front many servers behind one endpoint; add auth, routing, and policy — the enterprise-readiness layer._

- **[googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox)** · 17,375★ · Go · Mature  
  Google's open MCP server for databases — one gateway fronting many DBs.  
  <sub>topics: genai, mcp, agent, ai, database, llm, server, agents</sub>
- **[oomol-lab/open-connector](https://github.com/oomol-lab/open-connector)** · 6,464★ · TypeScript · Hot  
  Open-source auth gateway connecting 1000+ SaaS providers to agents via MCP, SDK & HTTP.  
  <sub>topics: agent-tools, ai-agents, api-gateway, automation, cli, cloudflare-workers, connectors, integration-platform</sub>
- **[aipotheosis-labs/gate22](https://github.com/aipotheosis-labs/gate22)** · 182★ · TypeScript · Declining  
  Open-source MCP gateway & control plane to govern which tools agents may use.  
  <sub>topics: agents, ai, ai-agents, control-plane, gateway, guardrails, llm, mcp</sub>

### Server · browser/web

_Give agents a browser or the open web._

- **[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)** · 41,592★ · TypeScript · Hot  
  Microsoft's Playwright MCP server — drive a real browser from an agent.  
  <sub>topics: mcp, playwright</sub>
- **[apify/apify-mcp-server](https://github.com/apify/apify-mcp-server)** · 22,879★ · TypeScript · Hot  
  Apify's MCP server — thousands of ready-made scrapers (social, search, maps, e-commerce) as agent tools.  
  <sub>topics: agents, ai, mcp, mcp-server</sub>
- **[hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome)** · 12,601★ · TypeScript · Declining  
  Chrome-extension-based MCP server exposing the user's actual browser.  
  <sub>topics: —</sub>
- **[brightdata/brightdata-mcp](https://github.com/brightdata/brightdata-mcp)** · 2,819★ · JavaScript · Hot  
  All-in-one MCP server for public web data access / scraping at scale.  
  <sub>topics: llm, mcp, modelcontextprotocol, scraping, ai-agents, ai-integrations, anti-bot-detection, browser-automation</sub>

### Server · database/data

_Expose databases and datasets as agent-queryable tools._

- **[bytebase/dbhub](https://github.com/bytebase/dbhub)** · 4,211★ · TypeScript · Hot  
  Zero-dependency, token-efficient database MCP server (Postgres, MySQL, SQL Server, …).  
  <sub>topics: claude, database, mcp, mcp-server, mysql, postgres, sqlserver, mariadb</sub>
- **[reading-plus-ai/mcp-server-data-exploration](https://github.com/reading-plus-ai/mcp-server-data-exploration)** · 544★ · Python · Abandoned  
  MCP server for interactive data exploration.  
  <sub>topics: —</sub>
- **[neo4j/mcp](https://github.com/neo4j/mcp)** · 311★ · Go · Hot  
  Neo4j's official MCP server for graph-database access.  
  <sub>topics: —</sub>

### Server · dev-tooling

_Wire agents into the software-delivery toolchain (VCS, CI, quality, errors)._

- **[github/github-mcp-server](https://github.com/github/github-mcp-server)** · 35,615★ · Go · Hot  
  GitHub's official MCP server — issues, PRs, repos as agent tools.  
  <sub>topics: github, mcp, mcp-server</sub>
- **[czlonkowski/n8n-mcp](https://github.com/czlonkowski/n8n-mcp)** · 23,468★ · TypeScript · Hot  
  MCP server that helps agents build n8n workflows.  
  <sub>topics: mcp, mcp-server, n8n, workflows</sub>
- **[getsentry/toolkit](https://github.com/getsentry/toolkit)** · 1,018★ · TypeScript · Hot  
  Sentry's agentic toolkit (formerly `sentry-mcp`) — query errors and issues from an LLM.  
  <sub>topics: mcp-server, tag-production, agentic-workflow, cli</sub>
- **[SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server)** · 703★ · Java · Hot  
  Official SonarQube MCP server — code quality & security in agents.  
  <sub>topics: agent, ai, mcp, mcp-server, sonarqube, code-quality, security, static-analysis</sub>

### Server · code intelligence

_Feed agents accurate code/library context — the antidote to hallucinated APIs._

- **[upstash/context7](https://github.com/upstash/context7)** · 67,066★ · TypeScript · Hot  
  Up-to-date library docs piped to LLMs/editors via MCP — kills version drift.  
  <sub>topics: llm, mcp, mcp-server, vibe-coding</sub>
- **[mksglu/context-mode](https://github.com/mksglu/context-mode)** · 44,962★ · JavaScript · Rising  
  Context-window optimization for coding agents; sandboxes tool output (~98% reduction).  
  <sub>topics: claude, claude-code, claude-code-plugins, mcp, skills, codex, copilot, opencode</sub>
- **[oraios/serena](https://github.com/oraios/serena)** · 32,584★ · Python · Hot  
  Powerful MCP coding toolkit — semantic retrieval & editing (LSP-backed).  
  <sub>topics: agent, ai, mcp-server, ai-coding, language-server, programming, claude, claude-code</sub>
- **[yvgude/lean-ctx](https://github.com/yvgude/lean-ctx)** · 4,103★ · Rust · Rising  
  Cognitive context layer — 51+ MCP tools, multiple read modes for agentic systems.  
  <sub>topics: ai, cursor, llm, mcp, rust, agentic-coding, claude-code, copilot</sub>
- **[shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph)** · 888★ · JavaScript · Declining  
  Persistent memory for Claude via a local knowledge graph (also in the memory report).  
  <sub>topics: ai-memory, claude-ai, knowledge-graph, mcp, memory-server, typescript</sub>

### Server · docs/research

_Documents, papers, and diagram generation._

- **[blazickjp/arxiv-mcp-server](https://github.com/blazickjp/arxiv-mcp-server)** · 3,365★ · Python · Mature  
  Search & analyze arXiv papers through MCP.  
  <sub>topics: ai, claude-ai, gpt, mcp-server, arxiv, papers, research, llm</sub>
- **[hustcc/mcp-mermaid](https://github.com/hustcc/mcp-mermaid)** · 659★ · TypeScript · Declining  
  Generate Mermaid diagrams/charts dynamically via MCP.  
  <sub>topics: mcp, mcp-server, mermaid, mermaidjs</sub>
- **[VectifyAI/pageindex-mcp](https://github.com/VectifyAI/pageindex-mcp)** · 417★ · TypeScript · Declining  
  MCP front-end to PageIndex's vectorless reasoning-based RAG.  
  <sub>topics: —</sub>

### Server · game/platform

_Drive game engines and mobile/desktop platforms._

- **[mobile-next/mobile-mcp](https://github.com/mobile-next/mobile-mcp)** · 11,646★ · TypeScript · Hot  
  MCP server for mobile automation/scraping (iOS, Android, emulators).  
  <sub>topics: android, ios, mcp, mobile, agent, emulator, simulator, appium-alternative</sub>
- **[Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp)** · 7,408★ · JavaScript · Declining  
  MCP server to drive the Godot game engine (launch editor, run scenes).  
  <sub>topics: ai, godot, mcp</sub>
- **[hi-godot/godot-ai](https://github.com/hi-godot/godot-ai)** · 4,410★ · GDScript · Hot  
  Production-grade MCP server and AI tools for the Godot engine.  
  <sub>topics: ai, game-development, godot, godot-plugin, mcp</sub>
- **[CoderGamester/mcp-unity](https://github.com/CoderGamester/mcp-unity)** · 2,026★ · C# · Declining  
  MCP plugin connecting agents (Cursor/Claude) to the Unity editor.  
  <sub>topics: cursor, unity, unity-package, mcp, copilot, game-development, model-context-protocol, openai</sub>
- **[youichi-uda/godot-mcp-pro](https://github.com/youichi-uda/godot-mcp-pro)** · 663★ · GDScript · Rising  
  162 MCP tools for AI-powered Godot 4 development — scene, animation, 3D, physics.  
  <sub>topics: ai, claude, cursor, game-development, godot, godot-engine, mcp, model-context-protocol</sub>
- **[tugcantopaloglu/godot-mcp](https://github.com/tugcantopaloglu/godot-mcp)** · 579★ · TypeScript · Rising  
  Full Godot 4.x engine control via MCP: 157 tools for AI-driven game development.  
  <sub>topics: game-development, gdscript, godot, mcp, model-context-protocol, ai, automation, godot-engine</sub>

### Learning / reference

_Where the ecosystem is catalogued and taught._

- **[punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)** · 99,680★ · — · Mature  
  The flagship awesome-list of MCP servers.  
  <sub>topics: ai, mcp</sub>
- **[microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners)** · 17,952★ · Python · Hot  
  Microsoft's open curriculum teaching MCP fundamentals.  
  <sub>topics: csharp, java, javascript, mcp, mcp-client, mcp-security, mcp-server, model</sub>
- **[wong2/awesome-mcp-servers](https://github.com/wong2/awesome-mcp-servers)** · 4,438★ · — · Mature  
  Curated list of MCP servers.  
  <sub>topics: —</sub>

## Spotlight: official vendor servers

A maturity signal — major vendors shipping **first-party** MCP servers in your stars:

- **Upstash** — [upstash/context7](https://github.com/upstash/context7) · 67,066★ · health 80
- **Microsoft** — [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) · 41,592★ · health 81
- **GitHub** — [github/github-mcp-server](https://github.com/github/github-mcp-server) · 35,615★ · health 83
- **Microsoft (edu)** — [microsoft/mcp-for-beginners](https://github.com/microsoft/mcp-for-beginners) · 17,952★ · health 64
- **Google** — [googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox) · 17,375★ · health 93
- **Sentry** — [getsentry/toolkit](https://github.com/getsentry/toolkit) · 1,018★ · health 76
- **SonarSource** — [SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) · 703★ · health 77
- **Neo4j** — [neo4j/mcp](https://github.com/neo4j/mcp) · 311★ · health 89

## Graph analysis — how they relate

**Community clustering.** These 39 projects span **15 of the graph's 48 communities** — MCP tooling is woven through the whole agent-infra landscape rather than sitting in one bucket.

- **Community 22** (14): `github/github-mcp-server`, `SonarSource/sonarqube-mcp-server`, `upstash/context7`, `shaneholloman/mcp-knowledge-graph`, `modelcontextprotocol/servers`, `modelcontextprotocol/typescript-sdk`, `modelcontextprotocol/inspector`, `hustcc/mcp-mermaid`, `Coding-Solo/godot-mcp`, `hi-godot/godot-ai`, `youichi-uda/godot-mcp-pro`, `tugcantopaloglu/godot-mcp`, `mobile-next/mobile-mcp`, `punkpeye/awesome-mcp-servers`
- **Community 33** (4): `mcp-use/mcp-use`, `ravitemer/mcphub.nvim`, `oomol-lab/open-connector`, `mksglu/context-mode`
- **Community 10** (3): `brightdata/brightdata-mcp`, `oraios/serena`, `VectifyAI/pageindex-mcp`
- **Community 43** (2): `tadata-org/fastapi_mcp`, `CoderGamester/mcp-unity`
- **Community 9** (2): `aipotheosis-labs/gate22`, `blazickjp/arxiv-mcp-server`
- **Community 27** (2): `googleapis/mcp-toolbox`, `bytebase/dbhub`
- **Community 8** (2): `microsoft/playwright-mcp`, `microsoft/mcp-for-beginners`
- **Community 1** (2): `hangwin/mcp-chrome`, `apify/apify-mcp-server`
- **Community 16** (2): `neo4j/mcp`, `yvgude/lean-ctx`

**Centrality (PageRank in the full 1,071-repo graph)** — most 'hub-like' MCP projects in your ecosystem:

- `microsoft/mcp-for-beginners` — PageRank 0.0012
- `apify/apify-mcp-server` — PageRank 0.0011
- `modelcontextprotocol/typescript-sdk` — PageRank 0.0009
- `punkpeye/awesome-mcp-servers` — PageRank 0.0008
- `mksglu/context-mode` — PageRank 0.0005
- `microsoft/playwright-mcp` — PageRank 0.0005
- `github/github-mcp-server` — PageRank 0.0004
- `VectifyAI/pageindex-mcp` — PageRank 0.0004
- `SonarSource/sonarqube-mcp-server` — PageRank 0.0004
- `modelcontextprotocol/inspector` — PageRank 0.0004

**Direct links between MCP projects** (top similarity edges where both endpoints are in this report):

- `modelcontextprotocol/inspector` ⇄ `modelcontextprotocol/servers` (w=1.217) — authors: cliffhall
- `microsoft/playwright-mcp` ⇄ `microsoft/mcp-for-beginners` (w=0.748) — topics: mcp; authors: dependabot[bot]
- `Coding-Solo/godot-mcp` ⇄ `punkpeye/awesome-mcp-servers` (w=0.667) — topics: ai, mcp
- `modelcontextprotocol/typescript-sdk` ⇄ `modelcontextprotocol/inspector` (w=0.661) — topics: mcp
- `hi-godot/godot-ai` ⇄ `Coding-Solo/godot-mcp` (w=0.600) — topics: ai, godot, mcp
- `hi-godot/godot-ai` ⇄ `punkpeye/awesome-mcp-servers` (w=0.465) — topics: ai, mcp; authors: claude
- `modelcontextprotocol/typescript-sdk` ⇄ `upstash/context7` (w=0.457) — topics: mcp, mcp-server; authors: github-actions[bot]
- `apify/apify-mcp-server` ⇄ `Coding-Solo/godot-mcp` (w=0.400) — topics: ai, mcp
- `youichi-uda/godot-mcp-pro` ⇄ `tugcantopaloglu/godot-mcp` (w=0.400) — topics: ai, game-development, godot, godot-engine
- `hustcc/mcp-mermaid` ⇄ `github/github-mcp-server` (w=0.400) — topics: mcp, mcp-server
- `czlonkowski/n8n-mcp` ⇄ `github/github-mcp-server` (w=0.400) — topics: mcp, mcp-server
- `apify/apify-mcp-server` ⇄ `hustcc/mcp-mermaid` (w=0.383) — topics: mcp, mcp-server
- `apify/apify-mcp-server` ⇄ `czlonkowski/n8n-mcp` (w=0.383) — topics: mcp, mcp-server
- `modelcontextprotocol/typescript-sdk` ⇄ `hustcc/mcp-mermaid` (w=0.383) — topics: mcp, mcp-server
- `youichi-uda/godot-mcp-pro` ⇄ `hi-godot/godot-ai` (w=0.362) — topics: ai, game-development, godot, mcp
- …and 6 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). MCP servers are often weekend projects — check this before wiring one into production agents.

| Project | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| googleapis/mcp-toolbox | 93 | Mature | very active | 4 | 21% | 61 |
| oomol-lab/open-connector | 90 | Hot | very active | 3 | 36% | 39 |
| neo4j/mcp | 89 | Hot | very active | 3 | 26% | 35 |
| modelcontextprotocol/typescript-sdk | 86 | Mature | very active | 3 | 29% | 216 |
| bytebase/dbhub | 85 | Hot | very active | 2 | 46% | 37 |
| mcp-use/mcp-use | 83 | Hot | very active | 2 | 49% | 1912 |
| github/github-mcp-server | 83 | Hot | very active | 2 | 30% | 91 |
| microsoft/playwright-mcp | 81 | Hot | very active | 2 | 26% | 78 |
| PrefectHQ/fastmcp | 80 | Mature | very active | 1 | 69% | 173 |
| brightdata/brightdata-mcp | 80 | Hot | very active | 1 | 79% | 35 |
| upstash/context7 | 80 | Hot | very active | 1 | 53% | 244 |
| yvgude/lean-ctx | 80 | Rising | very active | 1 | 100% | 288 |
| modelcontextprotocol/servers | 80 | Mature | very active | 1 | 95% | 40 |
| modelcontextprotocol/inspector | 80 | Mature | very active | 1 | 100% | 88 |
| hi-godot/godot-ai | 80 | Hot | very active | 1 | 68% | 129 |
| oraios/serena | 79 | Hot | very active | 1 | 55% | 18 |
| mksglu/context-mode | 79 | Rising | very active | 1 | 84% | 267 |
| czlonkowski/n8n-mcp | 78 | Hot | very active | 1 | 96% | 327 |
| apify/apify-mcp-server | 77 | Hot | very active | 1 | 56% | 207 |
| SonarSource/sonarqube-mcp-server | 77 | Hot | very active | 1 | 53% | 49 |
| getsentry/toolkit | 76 | Hot | very active | 1 | 87% | 67 |
| mobile-next/mobile-mcp | 76 | Hot | very active | 1 | 79% | 74 |
| youichi-uda/godot-mcp-pro | 73 | Rising | very active | 1 | 100% | 39 |
| ravitemer/mcphub.nvim | 71 | Mature | very active | 1 | 97% | 66 |
| blazickjp/arxiv-mcp-server | 71 | Mature | very active | 1 | 75% | 15 |
| tugcantopaloglu/godot-mcp | 70 | Rising | very active | 1 | 100% | 9 |
| microsoft/mcp-for-beginners | 64 | Hot | very active | 1 | 65% | 0 |
| punkpeye/awesome-mcp-servers | 60 | Mature | very active | 1 | 76% | 0 |
| VectifyAI/pageindex-mcp | 51 | Declining | active | 1 | 50% | 21 |
| CoderGamester/mcp-unity | 48 | Declining | slowing | 1 | 67% | 10 |
| Kochava-Studios/witsy | 32 | Declining | stale | 0 | 0% | 173 |
| wong2/awesome-mcp-servers | 21 | Mature | slowing | 0 | 0% | 0 |
| shaneholloman/mcp-knowledge-graph | 20 | Declining | stale | 0 | 0% | 8 |
| hustcc/mcp-mermaid | 20 | Declining | stale | 0 | 0% | 6 |
| Coding-Solo/godot-mcp | 13 | Declining | stale | 0 | 0% | 0 |
| hangwin/mcp-chrome | 5 | Declining | stale | 0 | 0% | 7 |
| tadata-org/fastapi_mcp | 4 | Declining | stale | 0 | 0% | 10 |
| aipotheosis-labs/gate22 | 2 | Declining | stale | 0 | 0% | 8 |
| reading-plus-ai/mcp-server-data-exploration | 1 | Abandoned | stale | 0 | 0% | 0 |

⚠️ **Adopt with caution** (low health and/or declining): `reading-plus-ai/mcp-server-data-exploration`, `aipotheosis-labs/gate22`, `tadata-org/fastapi_mcp`, `hangwin/mcp-chrome`, `Coding-Solo/godot-mcp`, `shaneholloman/mcp-knowledge-graph`, `hustcc/mcp-mermaid`, `wong2/awesome-mcp-servers`, `Kochava-Studios/witsy`, `CoderGamester/mcp-unity`, `VectifyAI/pageindex-mcp`.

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
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state. MCP moves *very* fast — treat ages/stars as a `2026-12-28` snapshot.
- Re-run after a fresh `classified.json` to refresh.

### Retired from the scored set

Archived upstream, so they no longer appear in this report's tables — `sample.mjs` excludes archived repos. Metrics are frozen at the date shown and are not refreshed.

| Project | Category | Why it left | Metrics as of |
|---|---|---|---|
| [`Klavis-AI/klavis`](https://github.com/Klavis-AI/klavis) | Gateway / control plane | Archived upstream; last in the dataset 2026-11-02 (5,830★). MCP integration platform for using tools reliably at scale. | 2026-11-02 |
| [`browserbase/mcp-server-browserbase`](https://github.com/browserbase/mcp-server-browserbase) | Server · browser/web | Archived upstream; last in the dataset 2026-07-20. Let LLMs control a cloud browser via Browserbase + Stagehand. | 2026-07-20 |
| [`storybookjs/mcp`](https://github.com/storybookjs/mcp) | Server · dev-tooling | Archived upstream 2026-09; last in the dataset 2026-09-06. Storybook's MCP server for component-driven workflows. | 2026-09-06 |

<sub>Projects covered: 39 (25 servers) · Snapshot: 2026-12-28T15:12:51.972Z</sub>
