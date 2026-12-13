# Knowledge Graphs & Ontologies for AI — Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,113 starred repos (snapshot `2026-12-12T23:32:31.551Z`), cross-referenced with the repo-similarity graph (3,113 nodes / 10,448 edges, 44 communities).
>
> Generated 2026-12-13 by `scripts/reports/knowledge_graphs.py` (regenerate any time — no API cost).

![Top tools by stars](assets/knowledge-graphs-top-tools.svg)

![Tools per category](assets/knowledge-graphs-categories.svg)


## Executive summary

- **39 tools** in your stars (**720,202★** combined), in six layers:
  - **Code knowledge graph** (11): `graphify`, `Understand-Anything`, `codegraph`, `codebase-memory-mcp`, `code-review-graph`, `Trail-Code`, `potpie`, `code-graph-rag`, `gortex`, `graphicle`, `Auryn`
  - **GraphRAG & document-to-graph** (5): `LightRAG`, `graphrag`, `GraphRAG-SDK`, `docling-graph`, `ontocast`
  - **Graph memory for agents** (5): `cognee`, `graphiti`, `iwe`, `mcp-knowledge-graph`, `selfgraph`
  - **Ontology & semantic layer** (10): `auto-ontology`, `semantica`, `trustgraph`, `open-ontologies`, `Ontology-Playground`, `helix-foundry`, `context-ontology-accelerator`, `ontobricks`, `ontosphere`, `orionbelt-ontology-builder`
  - **Graph database** (6): `surrealdb`, `FalkorDB`, `helix-db`, `oxigraph`, `pgGraph`, `neo4j/mcp`
  - **Data catalog & lineage** (2): `OpenMetadata`, `apache/atlas`
- **Code graphs are the breakout.** The most-starred tools here are not GraphRAG but *code* graphs for coding agents (`graphify`, `Understand-Anything`, `codegraph`): a pre-built map of the repo replaces the grep-and-read loops where agents burn tokens.
- **GraphRAG answers what vector RAG can't**: corpus-wide questions ("what are the themes?") and multi-hop links. The price is LLM-heavy indexing; `LightRAG` gets much of the benefit for less.
- **Memory is becoming a graph with time in it.** `graphiti` stores when a fact became and stopped being true, so agents don't repeat stale facts.
- **Ontologies are back, for agents.** NVIDIA, AWS, Databricks and Microsoft all ship ontology layers so agents interpret enterprise data correctly instead of guessing column meanings.
- **You may not need a new database.** Postgres (`pgGraph`) or a multi-model store (`surrealdb`) covers many graph needs; reach for `FalkorDB` or Neo4j when traversals dominate.

## The layers at a glance

| Layer | Question it answers | Tools in your stars |
|---|---|---|
| **Code knowledge graph** | How does my coding agent understand a big repo? | `graphify`, `Understand-Anything`, `codegraph`, `codebase-memory-mcp`, `code-review-graph`, `Trail-Code`, `potpie`, `code-graph-rag`, `gortex`, `graphicle`, `Auryn` |
| **GraphRAG & document-to-graph** | How do I turn documents into a graph and ask across them? | `LightRAG`, `graphrag`, `GraphRAG-SDK`, `docling-graph`, `ontocast` |
| **Graph memory for agents** | How does an agent remember facts and how they change? | `cognee`, `graphiti`, `iwe`, `mcp-knowledge-graph`, `selfgraph` |
| **Ontology & semantic layer** | What do my data and terms actually mean? | `auto-ontology`, `semantica`, `trustgraph`, `open-ontologies`, `Ontology-Playground`, `helix-foundry`, `context-ontology-accelerator`, `ontobricks`, `ontosphere`, `orionbelt-ontology-builder` |
| **Graph database** | Where does the graph live? | `surrealdb`, `FalkorDB`, `helix-db`, `oxigraph`, `pgGraph`, `neo4j/mcp` |
| **Data catalog & lineage** | Where did this data come from, and what is it called? | `OpenMetadata`, `apache/atlas` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Code knowledge graph | Python | Apache-2.0 | 160,265 (▲2,166) | Hot | 91 | very active | 1d ago | 8mo | 21 |
| [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | Code knowledge graph | TypeScript | MIT | 96,277 (▲502) | Hot | 78 | very active | 1d ago | 9mo | 15 |
| [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) | Code knowledge graph | TypeScript | MIT | 80,117 (▲376) | Rising | 78 | very active | 0d ago | 10mo | 1 |
| [DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | Code knowledge graph | C | MIT | 49,952 (▲201) | Hot | 76 | very active | 0d ago | 9mo | 10 |
| [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG) | GraphRAG & document-to-graph | Python | MIT | 41,139 (▲77) | Mature | 79 | very active | 0d ago | 2.2y | 8 |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | GraphRAG & document-to-graph | Python | MIT | 37,019 (▲70) | Mature | 68 | active | 1d ago | 2.7y | 5 |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | Graph memory for agents | Python | Apache-2.0 | 33,974 (▲93) | Classic | 84 | very active | 0d ago | 3.3y | 8 |
| [getzep/graphiti](https://github.com/getzep/graphiti) | Graph memory for agents | Python | Apache-2.0 | 33,508 (▲136) | Mature | 81 | very active | 1d ago | 2.3y | 12 |
| [surrealdb/surrealdb](https://github.com/surrealdb/surrealdb) | Graph database | Rust | NOASSERTION | 33,421 (▲12) | Classic | 88 | very active | 7d ago | 5.0y | 11 |
| [tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph) | Code knowledge graph | Python | MIT | 33,145 (▲74) | Rising | 77 | very active | 26d ago | 9mo | 1 |
| [NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology) | Ontology & semantic layer | Python | Apache-2.0 | 20,002 (▲445) | Hot | 67 | very active | 2d ago | 7mo | 19 |
| [open-metadata/OpenMetadata](https://github.com/open-metadata/OpenMetadata) | Data catalog & lineage | Java | Apache-2.0 | 16,025 (▲52) | Classic | 100 | very active | 0d ago | 5.4y | 28 |
| [semantica-agi/semantica](https://github.com/semantica-agi/semantica) | Ontology & semantic layer | Python | MIT | 15,030 (▲55) | Hot | 99 | very active | 2d ago | 1.5y | 37 |
| [trailhq/Trail-Code](https://github.com/trailhq/Trail-Code) | Code knowledge graph | TypeScript | MIT | 11,778 (▲101) | Hot | 69 | very active | 1d ago | 5mo | 35 |
| [FalkorDB/FalkorDB](https://github.com/FalkorDB/FalkorDB) | Graph database | Rust | NOASSERTION | 10,590 (▲7) | Classic | 77 | very active | 0d ago | 3.4y | 5 |
| [HelixDB/helix-db](https://github.com/HelixDB/helix-db) | Graph database | Rust | Apache-2.0 | 6,368 (▲22) | Mature | 80 | very active | 1d ago | 2.1y | 5 |
| [potpie-ai/potpie](https://github.com/potpie-ai/potpie) | Code knowledge graph | Python | Apache-2.0 | 5,814 (▲3) | Mature | 73 | very active | 0d ago | 2.3y | 10 |
| [vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag) | Code knowledge graph | Python | MIT | 5,478 (▲7) | Mature | 78 | very active | 0d ago | 1.5y | 2 |
| [trustgraph-ai/trustgraph](https://github.com/trustgraph-ai/trustgraph) | Ontology & semantic layer | Python | Apache-2.0 | 3,541 (▲25) | Mature | 66 | very active | 0d ago | 2.4y | 16 |
| [fabio-rovai/open-ontologies](https://github.com/fabio-rovai/open-ontologies) | Ontology & semantic layer | Rust | MIT | 3,235 (▲39) | Hot | 79 | very active | 1d ago | 9mo | 6 |
| [microsoft/Ontology-Playground](https://github.com/microsoft/Ontology-Playground) | Ontology & semantic layer | TypeScript | MIT | 3,169 (▲18) | Hot | 64 | very active | 2d ago | 9mo | 6 |
| [zzet/gortex](https://github.com/zzet/gortex) | Code knowledge graph | Go | Apache-2.0 | 2,921 (▲63) | Hot | 77 | very active | 0d ago | 8mo | 11 |
| [HelixDB/helix-foundry](https://github.com/HelixDB/helix-foundry) | Ontology & semantic layer | Go | Apache-2.0 | 2,535 (▲179) | Rising | 61 | very active | 0d ago | 2mo | 1 |
| [apache/atlas](https://github.com/apache/atlas) | Data catalog & lineage | Java | Apache-2.0 | 2,166 | Classic | 67 | very active | 4d ago | 9.4y | 13 |
| [oxigraph/oxigraph](https://github.com/oxigraph/oxigraph) | Graph database | Rust | Apache-2.0 | 2,102 (▲13) | Classic | 75 | very active | 0d ago | 8.6y | 15 |
| [iwe-org/iwe](https://github.com/iwe-org/iwe) | Graph memory for agents | Rust | Apache-2.0 | 1,881 (▲13) | Mature | 77 | very active | 5d ago | 2.2y | 1 |
| [aws/context-ontology-accelerator](https://github.com/aws/context-ontology-accelerator) | Ontology & semantic layer | Python | Apache-2.0 | 1,475 (▲30) | Rising | 66 | active | 0d ago | 4mo | 2 |
| [Evokoa/pgGraph](https://github.com/Evokoa/pgGraph) | Graph database | Rust | NOASSERTION | 1,097 (▲4) | Rising | 55 | slowing | 2mo ago | 7mo | 1 |
| [FalkorDB/GraphRAG-SDK](https://github.com/FalkorDB/GraphRAG-SDK) | GraphRAG & document-to-graph | Python | Apache-2.0 | 1,047 (▲3) | Mature | 75 | very active | 2d ago | 2.9y | 8 |
| [docling-project/docling-graph](https://github.com/docling-project/docling-graph) | GraphRAG & document-to-graph | Python | MIT | 1,014 (▲6) | Hot | 71 | very active | 10d ago | 1.1y | 4 |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | Graph memory for agents | JavaScript | MIT | 887 (▲1) | Declining | 33 | stale | 6mo ago | 2.0y | 0 |
| [Graphicle-AI/graphicle](https://github.com/Graphicle-AI/graphicle) | Code knowledge graph | Rust | Apache-2.0 | 654 (▲9) | Hot | 78 | very active | 1d ago | 1mo | 3 |
| [databrickslabs/ontobricks](https://github.com/databrickslabs/ontobricks) | Ontology & semantic layer | Python | NOASSERTION | 645 (▲12) | Hot | 77 | very active | 0d ago | 8mo | 6 |
| [FalkorDB/Auryn](https://github.com/FalkorDB/Auryn) | Code knowledge graph | Python | MIT | 475 (▲14) | Mature | 79 | very active | 1d ago | 2.9y | 11 |
| [hydra-db/selfgraph](https://github.com/hydra-db/selfgraph) | Graph memory for agents | Python | Apache-2.0 | 358 (▲20) | Hot | 80 | very active | 0d ago | 1mo | 3 |
| [neo4j/mcp](https://github.com/neo4j/mcp) | Graph database | Go | NOASSERTION | 310 | Hot | 84 | very active | 1d ago | 1.3y | 8 |
| [ThHanke/ontosphere](https://github.com/ThHanke/ontosphere) | Ontology & semantic layer | TypeScript | NOASSERTION | 281 (▲1) | Hot | 78 | very active | 19d ago | 1.3y | 3 |
| [growgraph/ontocast](https://github.com/growgraph/ontocast) | GraphRAG & document-to-graph | Python | Apache-2.0 | 275 (▲2) | Mature | 67 | active | 19d ago | 1.7y | 1 |
| [ralforion/orionbelt-ontology-builder](https://github.com/ralforion/orionbelt-ontology-builder) | Ontology & semantic layer | Python | NOASSERTION | 232 (▲1) | Mature | 79 | very active | 3d ago | 1.0y | 2 |

## Task rankings: which tool for which job

Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a tool fits the job. Rows with fewer than three good options show a dash.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Give a coding agent a map of a large repo** | `graphify`: code + docs + schemas, cheap AST pass | `codegraph`: pre-indexed, auto-syncs on change | `codebase-memory-mcp`: local, MCP, code + infra | Graph lookups replace repeated grep-and-read loops, which is where coding agents burn tokens. |
| **Know the blast radius of a change before review** | `code-review-graph`: built for review impact | `graphify`: `path` / `explain` across modules | `potpie`: plans changes over the graph | Callers and dependents from a graph are cheaper and more complete than an agent's guesses. |
| **Onboard yourself onto unfamiliar code** | `Understand-Anything`: interactive, teaching-first graph | `graphify`: community report + wiki | `code-graph-rag`: ask questions over the monorepo | A visual map plus Q&A beats reading files in directory order. |
| **Answer 'what are the themes across all these documents?'** | `graphrag`: community summaries for global questions | `LightRAG`: most of the benefit at a fraction of the index cost | `GraphRAG-SDK`: production GraphRAG on a graph DB | Plain vector RAG is weak at corpus-wide questions; graphs help, but indexing with an LLM is the main cost. |
| **Build a knowledge graph from PDFs and documents** | `docling-graph`: parse + validate + graph | `ontocast`: ontology-guided triple extraction | `graphrag`: entity graph as a side effect | Extraction quality decides everything: define the ontology first and validate triples. |
| **Agent memory that tracks changing facts** | `graphiti`: temporal edges: facts know when they stopped being true | `cognee`: graph + vectors, broad ingestion | `selfgraph`: versioned graphs | Time-aware memory avoids an agent confidently repeating outdated facts. |
| **Personal notes as a graph your agent can use** | `iwe`: Markdown + LSP + MCP | `mcp-knowledge-graph`: simple local KG memory for Claude | — | Keep the source of truth as plain files; the graph is an index over them. |
| **Design and govern an ontology** | `open-ontologies`: plan/apply/rollback with blast radius | `ontosphere`: visual RDF editor | `orionbelt-ontology-builder`: OWL/SKOS workbench | Version the ontology like code; most failures are silent schema drift. |
| **Semantic layer so agents query enterprise data correctly** | `auto-ontology`: auto-drafted ontology + reasoning layer | `context-ontology-accelerator`: ontology context for agents | `ontobricks`: if your data lives in Unity Catalog | Agents guess column meanings; an ontology tells them. Pair with a data catalog. |
| **Learn ontologies from scratch** | `Ontology-Playground`: hands-on web app with examples | — | — | Start from a worked example in your domain, not from OWL theory. |
| **Pick a graph database for AI workloads** | `FalkorDB`: fast, GraphRAG-oriented, Cypher | `surrealdb`: graph + document + vector in one | `helix-db`: graph + vector + full-text, Rust | If you already run Postgres, try `pgGraph` before adding a database. |
| **Standards-based RDF / SPARQL** | `oxigraph`: embeddable SPARQL store | — | — | Choose RDF when you need to share or merge vocabularies with others; property graphs otherwise. |
| **Data lineage and a business glossary** | `OpenMetadata`: catalog, lineage, glossary, quality | `apache/atlas`: Hadoop-era governance | — | The glossary doubles as context for agents querying your data. |

## By layer

### Code knowledge graph

_Pre-built graphs of functions, modules, docs and schemas that coding agents query instead of reading files. The fastest-growing layer._

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 160,265★ · Python · Hot  
  Turns a codebase plus its docs, SQL schemas, configs and PDFs into a queryable knowledge graph; AST extraction is free, semantic edges use an LLM. This project's own code graph is built with it.  
  <sub>topics: claude-code, graphrag, knowledge-graph, codex, openclaw, skills, antigravity, gemini</sub>
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** · 96,277★ · TypeScript · Hot  
  Turns code into an interactive knowledge graph you can explore and learn from — 'graphs that teach'.  
  <sub>topics: claude-code, claude-skills, understandcode, codex, codex-skills, knowledge-graph, opencode-skills, antigravity-skills</sub>
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 80,117★ · TypeScript · Rising  
  Pre-indexed code graph that auto-syncs on changes, served to Claude Code, Codex, Gemini and Cursor.  
  <sub>topics: —</sub>
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 49,952★ · C · Hot  
  Local code intelligence over MCP: code, docs and infrastructure in one persistent graph.  
  <sub>topics: claude-code, code-analysis, code-intelligence, developer-tools, knowledge-graph, mcp, mcp-server, model-context-protocol</sub>
- **[tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph)** · 33,145★ · Python · Rising  
  Local-first code graph for MCP and CLI, built to give review agents the blast radius of a change.  
  <sub>topics: ai-coding, claude, claude-code, code-review, graphrag, incremental, knowledge-graph, llm</sub>
- **[trailhq/Trail-Code](https://github.com/trailhq/Trail-Code)** · 11,778★ · TypeScript · Hot  
  One shared code map and memory for every coding agent on a team.  
  <sub>topics: ai-agents, claude-code, code-graph, context-engineering, developer-tools, knowledge-graph, llm, mcp</sub>
- **[potpie-ai/potpie](https://github.com/potpie-ai/potpie)** · 5,814★ · Python · Mature  
  Context graph for the AI-native SDLC: agents answer questions and plan changes over a graph of your code.  
  <sub>topics: agents, artificial-intelligence, developer-tools, generative-ai, knowledge-graph, rag, ai-agents, ai-agents-framework</sub>
- **[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag)** · 5,478★ · Python · Mature  
  GraphRAG over a monorepo: query, understand and edit multi-language codebases through a code graph.  
  <sub>topics: ai, ast, claude-code, code-analysis, code-understanding, codebase-search, developer-tools, graph-database</sub>
- **[zzet/gortex](https://github.com/zzet/gortex)** · 2,921★ · Go · Hot  
  High-performance code-intelligence engine for agents and IDEs; many languages, multi-repo.  
  <sub>topics: ai-tools, claude-code, code-assistant, copilot, graphrag, knowledge-graph, mcp-server, tokens</sub>
- **[Graphicle-AI/graphicle](https://github.com/Graphicle-AI/graphicle)** · 654★ · Rust · Hot  
  Code graph and agent memory in one Rust program.  
  <sub>topics: agent-memory, ai-agents, claude-code, code-analysis, code-graph, code-intelligence, code-search, codex</sub>
- **[FalkorDB/Auryn](https://github.com/FalkorDB/Auryn)** · 475★ · Python · Mature  
  Builds one code graph of your repos in FalkorDB and serves it to coding agents over MCP.  
  <sub>topics: code-graph, genai, graph, graph-database, llm, source-graph, sourcegraph, nextjs</sub>

### GraphRAG & document-to-graph

_Extract entities and relations from text with an LLM, then retrieve over the graph. Strong for global and multi-hop questions; indexing cost is the trade-off._

- **[HKUDS/LightRAG](https://github.com/HKUDS/LightRAG)** · 41,139★ · Python · Mature  
  Simpler, cheaper graph-based RAG (EMNLP 2025) with dual-level retrieval and incremental updates.  
  <sub>topics: knowledge-graph, large-language-models, retrieval-augmented-generation, genai, graphrag, llm, rag, gpt</sub>
- **[microsoft/graphrag](https://github.com/microsoft/graphrag)** · 37,019★ · Python · Mature  
  Microsoft's reference GraphRAG: LLM-extracted entity graph plus community summaries for 'global' questions over a corpus. Powerful, costly to index.  
  <sub>topics: graphrag, rag, llm, llms, gpt, gpt-4, gpt4</sub>
- **[FalkorDB/GraphRAG-SDK](https://github.com/FalkorDB/GraphRAG-SDK)** · 1,047★ · Python · Mature  
  SDK for GraphRAG apps on FalkorDB: ontology detection, KG construction and graph-backed Q&A.  
  <sub>topics: falkordb, graphrag, knowledge-graph, rag, graph-database, open-source, sdk, genai</sub>
- **[docling-project/docling-graph](https://github.com/docling-project/docling-graph)** · 1,014★ · Python · Hot  
  Turns documents into validated, queryable knowledge graphs on top of Docling's parsing.  
  <sub>topics: ai, convert, docling, document-processing, knowledge-graph</sub>
- **[growgraph/ontocast](https://github.com/growgraph/ontocast)** · 275★ · Python · Mature  
  Agentic, ontology-guided extraction of semantic triples from text.  
  <sub>topics: agentic-framework, knowledge-graph, ontology, rdf, semantic</sub>

### Graph memory for agents

_Agent memory stored as a graph of entities and facts, increasingly with time attached to each fact._

- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 33,974★ · Python · Classic  
  Open-source AI memory platform that builds a knowledge graph plus vectors from your data for agents to query.  
  <sub>topics: ai, cognitive-architecture, vector-database, ai-agents, graph-database, ai-memory, cognitive-memory, knowledge</sub>
- **[getzep/graphiti](https://github.com/getzep/graphiti)** · 33,508★ · Python · Mature  
  Real-time, temporal knowledge graphs for agents: facts carry validity windows, so memory knows when something stopped being true.  
  <sub>topics: agents, graph, llms, rag</sub>
- **[iwe-org/iwe](https://github.com/iwe-org/iwe)** · 1,881★ · Rust · Mature  
  Markdown notes as a knowledge graph: an LSP for your editor plus CLI and MCP memory for agents.  
  <sub>topics: lsp, markdown, notes, pkm, neovim, helix, zed, cli</sub>
- **[shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph)** · 887★ · JavaScript · Declining  
  MCP server giving Claude persistent memory as a local knowledge graph.  
  <sub>topics: ai-memory, claude-ai, knowledge-graph, mcp, memory-server, typescript</sub>
- **[hydra-db/selfgraph](https://github.com/hydra-db/selfgraph)** · 358★ · Python · Hot  
  Versioned knowledge graphs for agents on any graph database.  
  <sub>topics: agent, graphs, knowledge-graph, ontology, knowledge-graphs, knowledge-management</sub>

### Ontology & semantic layer

_Explicit models of what things mean and how they relate: the semantic layer between enterprise data and agents._

- **[NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology)** · 20,002★ · Python · Hot  
  Python framework for semantic, graph-based reasoning layers over enterprise data, with ontologies drafted automatically.  
  <sub>topics: —</sub>
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 15,030★ · Python · Hot  
  Graph-native semantic layer for trustworthy enterprise AI.  
  <sub>topics: ai, ai-governance, artificial-intelligence, context-engineering, context-graphs, explainable-ai, generative-ai, graph-rag</sub>
- **[trustgraph-ai/trustgraph](https://github.com/trustgraph-ai/trustgraph)** · 3,541★ · Python · Mature  
  Ontology and hypergraph runtime for agents: knowledge cores you can load, share and query.  
  <sub>topics: open-source, ontology, rdf, knowledge-graph, context-graph, graphrag, rag, shacl</sub>
- **[fabio-rovai/open-ontologies](https://github.com/fabio-rovai/open-ontologies)** · 3,235★ · Rust · Hot  
  Plan, apply and roll back changes to a production ontology, with a blast-radius report — infrastructure-as-code for ontologies.  
  <sub>topics: ai-native, description-logics, knowledge-graph, mcp, mcp-server, ontology, owl, owl2</sub>
- **[microsoft/Ontology-Playground](https://github.com/microsoft/Ontology-Playground)** · 3,169★ · TypeScript · Hot  
  Free web app for learning ontologies hands-on (Microsoft Fabric IQ), with a catalogue of examples.  
  <sub>topics: —</sub>
- **[HelixDB/helix-foundry](https://github.com/HelixDB/helix-foundry)** · 2,535★ · Go · Rising  
  Connect company data, let an agent draft an ontology over it, and load it into HelixDB as one graph.  
  <sub>topics: ai-agents, data-integration, golang, graph-database, helixdb, knowledge-graph, nextjs, ontology</sub>
- **[aws/context-ontology-accelerator](https://github.com/aws/context-ontology-accelerator)** · 1,475★ · Python · Rising  
  AWS accelerator: an ontology-based semantic context layer so agents query enterprise data more accurately.  
  <sub>topics: —</sub>
- **[databrickslabs/ontobricks](https://github.com/databrickslabs/ontobricks)** · 645★ · Python · Hot  
  Turns Unity Catalog tables into a certified semantic context layer using ontologies.  
  <sub>topics: graph, ontology, owl, triple-store, rdfs, shacl, swrl, ai</sub>
- **[ThHanke/ontosphere](https://github.com/ThHanke/ontosphere)** · 281★ · TypeScript · Hot  
  Browser-based RDF/ontology editor: load from files, URLs or SPARQL endpoints and edit visually.  
  <sub>topics: fair-data, graph-editor, json-ld, knowledge-graph, linked-data, mcp, ontology, owl</sub>
- **[ralforion/orionbelt-ontology-builder](https://github.com/ralforion/orionbelt-ontology-builder)** · 232★ · Python · Mature  
  Browser workbench for OWL ontologies and SKOS vocabularies (Streamlit + rdflib).  
  <sub>topics: knowledge-graph, ontology, owl, owl-rl, rdf, rdf-graph, rdflib, semantic-web</sub>

### Graph database

_Storage and query engines for graphs: property graphs (Cypher), RDF (SPARQL) and multi-model databases._

- **[surrealdb/surrealdb](https://github.com/surrealdb/surrealdb)** · 33,421★ · Rust · Classic  
  Multi-model database (document + graph + vector) with graph relations in its query language.  
  <sub>topics: database, distributed, distributed-database, document-database, realtime-database, cloud-database, backend-as-a-service, database-as-a-service</sub>
- **[FalkorDB/FalkorDB](https://github.com/FalkorDB/FalkorDB)** · 10,590★ · Rust · Classic  
  Fast property-graph database on sparse matrices (GraphBLAS), aimed at GraphRAG workloads; Cypher.  
  <sub>topics: graph-database, knowledge-graph, database-as-a-service, cloud-database, database, developer-tools, devtools, realtime-database</sub>
- **[HelixDB/helix-db](https://github.com/HelixDB/helix-db)** · 6,368★ · Rust · Mature  
  Rust OLTP graph database with native vector and full-text search.  
  <sub>topics: ai, cli, database, databases, graph-database, helix, rag, rust</sub>
- **[oxigraph/oxigraph](https://github.com/oxigraph/oxigraph)** · 2,102★ · Rust · Classic  
  Embeddable SPARQL / RDF graph database in Rust — the standards-based option.  
  <sub>topics: sparql, graph-database, rdf-store</sub>
- **[Evokoa/pgGraph](https://github.com/Evokoa/pgGraph)** · 1,097★ · Rust · Rising  
  Graph queries over the Postgres data you already have.  
  <sub>topics: graph, graph-database, postgres, postgresql-database, postgresql-extension, rust, traversal, ai</sub>
- **[neo4j/mcp](https://github.com/neo4j/mcp)** · 310★ · Go · Hot  
  Official Neo4j MCP server: agents read the schema and run Cypher against Neo4j.  
  <sub>topics: —</sub>

### Data catalog & lineage

_Metadata, lineage and business glossaries for data platforms — useful context for agents as well as people._

- **[open-metadata/OpenMetadata](https://github.com/open-metadata/OpenMetadata)** · 16,025★ · Java · Classic  
  Open metadata platform: catalog, lineage, glossary and data quality — the context layer for data and AI.  
  <sub>topics: metadata, datadiscovery, dataquality, data-profiling, metadata-management, data-catalog, data-observability, data-discovery</sub>
- **[apache/atlas](https://github.com/apache/atlas)** · 2,166★ · Java · Classic  
  Apache's metadata management and governance with lineage across the Hadoop ecosystem.  
  <sub>topics: atlas, apache, docker, graphdb, java, javascript, python</sub>

## Spotlight: when a graph beats plain vector search

- **Use a graph** when questions span many documents ("themes across all reports"), need multi-hop links ("which services call code that touches payments?"), or depend on structure that text chunks lose (call graphs, org charts, ontologies).
- **Stay with vectors** for "find the passage about X" lookups. They are cheaper to build, simpler to update, and usually good enough.
- **Code is the easy case**: its graph (imports, calls, definitions) can be extracted deterministically from the syntax tree without an LLM, which is why code graphs took off first.
- **Text is the hard case**: an LLM extracts the graph, so quality and cost depend on a clear ontology and validation of what was extracted.

## Graph analysis: how they relate

**Community clustering.** These 39 tools span **15 of the graph's 44 communities**.

- **Community 12** (9): `FalkorDB/Auryn`, `FalkorDB/GraphRAG-SDK`, `HelixDB/helix-foundry`, `databrickslabs/ontobricks`, `ralforion/orionbelt-ontology-builder`, `surrealdb/surrealdb`, `FalkorDB/FalkorDB`, `HelixDB/helix-db`, `oxigraph/oxigraph`
- **Community 24** (8): `Graphify-Labs/graphify`, `DeusData/codebase-memory-mcp`, `tirth8205/code-review-graph`, `trailhq/Trail-Code`, `zzet/gortex`, `Graphicle-AI/graphicle`, `iwe-org/iwe`, `fabio-rovai/open-ontologies`
- **Community 32** (5): `growgraph/ontocast`, `hydra-db/selfgraph`, `semantica-agi/semantica`, `trustgraph-ai/trustgraph`, `ThHanke/ontosphere`
- **Community 1** (2): `Egonex-AI/Understand-Anything`, `apache/atlas`
- **Community 2** (2): `colbymchenry/codegraph`, `topoteretes/cognee`
- **Community 16** (2): `potpie-ai/potpie`, `getzep/graphiti`
- **Community 3** (2): `microsoft/graphrag`, `microsoft/Ontology-Playground`
- **Community 15** (2): `shaneholloman/mcp-knowledge-graph`, `open-metadata/OpenMetadata`

**Centrality (PageRank in the full 3,113-repo graph):**

- `Graphicle-AI/graphicle` — PageRank 0.0009
- `vitali87/code-graph-rag` — PageRank 0.0007
- `FalkorDB/GraphRAG-SDK` — PageRank 0.0007
- `microsoft/graphrag` — PageRank 0.0006
- `trailhq/Trail-Code` — PageRank 0.0005
- `ralforion/orionbelt-ontology-builder` — PageRank 0.0005
- `docling-project/docling-graph` — PageRank 0.0005
- `HelixDB/helix-db` — PageRank 0.0005
- `apache/atlas` — PageRank 0.0005
- `FalkorDB/FalkorDB` — PageRank 0.0004

**Direct links between tools in this report** (top similarity edges):

- `FalkorDB/Auryn` ⇄ `FalkorDB/GraphRAG-SDK` (w=1.000) — topics: genai, graph-database, llm; authors: galshubeli, Naseem77
- `HelixDB/helix-foundry` ⇄ `HelixDB/helix-db` (w=0.995) — topics: graph-database, helixdb; authors: xav-db
- `FalkorDB/GraphRAG-SDK` ⇄ `FalkorDB/FalkorDB` (w=0.867) — topics: graphrag, knowledge-graph, graph-database; authors: dependabot[bot]
- `FalkorDB/Auryn` ⇄ `FalkorDB/FalkorDB` (w=0.848) — topics: graph-database; authors: AviAvni, gkorland
- `databrickslabs/ontobricks` ⇄ `ralforion/orionbelt-ontology-builder` (w=0.474) — topics: ontology, owl, knowledge-graph, sparql; authors: dependabot[bot]
- `Graphicle-AI/graphicle` ⇄ `trailhq/Trail-Code` (w=0.423) — topics: ai-agents, claude-code, code-graph, codex
- `Graphicle-AI/graphicle` ⇄ `fabio-rovai/open-ontologies` (w=0.418) — topics: knowledge-graph, mcp, mcp-server, rust; authors: leninworld
- `surrealdb/surrealdb` ⇄ `FalkorDB/FalkorDB` (w=0.400) — topics: database, realtime-database, cloud-database, database-as-a-service
- `Graphicle-AI/graphicle` ⇄ `DeusData/codebase-memory-mcp` (w=0.379) — topics: claude-code, code-analysis, code-intelligence, codex
- `Graphicle-AI/graphicle` ⇄ `Graphify-Labs/graphify` (w=0.379) — topics: ai-agents, claude-code, code-analysis, code-search
- `databrickslabs/ontobricks` ⇄ `docling-project/docling-graph` (w=0.372) — topics: ai, knowledge-graph; authors: dependabot[bot]
- `trailhq/Trail-Code` ⇄ `Graphify-Labs/graphify` (w=0.370) — topics: ai-agents, claude-code, developer-tools, knowledge-graph
- `vitali87/code-graph-rag` ⇄ `Graphify-Labs/graphify` (w=0.340) — topics: ast, claude-code, code-analysis, developer-tools
- `FalkorDB/GraphRAG-SDK` ⇄ `topoteretes/cognee` (w=0.303) — topics: knowledge-graph, graph-database, open-source; authors: pcbeingused33
- `DeusData/codebase-memory-mcp` ⇄ `Graphify-Labs/graphify` (w=0.290) — topics: claude-code, code-analysis, developer-tools, knowledge-graph
- …and 15 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| open-metadata/OpenMetadata | 100 | Classic | very active | 6 | 13% | 241 |
| semantica-agi/semantica | 99 | Hot | very active | 5 | 18% | 25 |
| Graphify-Labs/graphify | 91 | Hot | very active | 4 | 17% | 273 |
| surrealdb/surrealdb | 88 | Classic | very active | 3 | 24% | 161 |
| topoteretes/cognee | 84 | Classic | very active | 2 | 49% | 164 |
| neo4j/mcp | 84 | Hot | very active | 2 | 43% | 35 |
| getzep/graphiti | 81 | Mature | very active | 2 | 47% | 207 |
| hydra-db/selfgraph | 80 | Hot | very active | 1 | 55% | 15 |
| HelixDB/helix-db | 80 | Mature | very active | 1 | 93% | 199 |
| FalkorDB/Auryn | 79 | Mature | very active | 1 | 60% | 25 |
| HKUDS/LightRAG | 79 | Mature | very active | 1 | 85% | 88 |
| fabio-rovai/open-ontologies | 79 | Hot | very active | 1 | 68% | 16 |
| ralforion/orionbelt-ontology-builder | 79 | Mature | very active | 1 | 70% | 85 |
| Egonex-AI/Understand-Anything | 78 | Hot | very active | 2 | 35% | 9 |
| colbymchenry/codegraph | 78 | Rising | very active | 1 | 100% | 38 |
| vitali87/code-graph-rag | 78 | Mature | very active | 1 | 94% | 46 |
| Graphicle-AI/graphicle | 78 | Hot | very active | 1 | 95% | 26 |
| ThHanke/ontosphere | 78 | Hot | very active | 1 | 86% | 23 |
| tirth8205/code-review-graph | 77 | Rising | very active | 1 | 100% | 31 |
| zzet/gortex | 77 | Hot | very active | 1 | 70% | 132 |
| iwe-org/iwe | 77 | Mature | very active | 1 | 100% | 130 |
| databrickslabs/ontobricks | 77 | Hot | very active | 1 | 77% | 23 |
| FalkorDB/FalkorDB | 77 | Classic | very active | 1 | 57% | 99 |
| DeusData/codebase-memory-mcp | 76 | Hot | very active | 1 | 74% | 51 |
| FalkorDB/GraphRAG-SDK | 75 | Mature | very active | 1 | 53% | 35 |
| oxigraph/oxigraph | 75 | Classic | very active | 1 | 63% | 80 |
| potpie-ai/potpie | 73 | Mature | very active | 1 | 60% | 24 |
| docling-project/docling-graph | 71 | Hot | very active | 1 | 55% | 31 |
| trailhq/Trail-Code | 69 | Hot | very active | 3 | 31% | 0 |
| microsoft/graphrag | 68 | Mature | active | 1 | 50% | 44 |
| growgraph/ontocast | 67 | Mature | active | 1 | 100% | 29 |
| NVIDIA/auto-ontology | 67 | Hot | very active | 2 | 34% | 2 |
| apache/atlas | 67 | Classic | very active | 4 | 19% | 0 |
| trustgraph-ai/trustgraph | 66 | Mature | very active | 1 | 66% | 1 |
| aws/context-ontology-accelerator | 66 | Rising | active | 1 | 93% | 17 |
| microsoft/Ontology-Playground | 64 | Hot | very active | 1 | 88% | 0 |
| HelixDB/helix-foundry | 61 | Rising | very active | 1 | 100% | 0 |
| Evokoa/pgGraph | 55 | Rising | slowing | 1 | 100% | 14 |
| shaneholloman/mcp-knowledge-graph | 33 | Declining | stale | 0 | — | 8 |

Watch items (declining, abandoned or no push in 90+ days): `shaneholloman/mcp-knowledge-graph` (Declining, 6mo since push). Prefer the maintained alternative in the same layer.

## Which one should you use?

- **Coding agents on a big repo:** `graphify` (also covers docs and schemas) or `codegraph`; `code-review-graph` for review impact.
- **Corpus-wide questions over documents:** `LightRAG` first, `graphrag` if you need its community summaries and can pay for indexing.
- **Agent memory:** `graphiti` when facts change over time, `cognee` for broad ingestion.
- **Enterprise semantics:** an ontology layer (`auto-ontology`, `context-ontology-accelerator`) plus a catalog (`OpenMetadata`); manage the ontology with `open-ontologies`.
- **Storage:** Postgres + `pgGraph` if you can; `FalkorDB` or Neo4j (`neo4j/mcp`) for heavy traversal; `oxigraph` for RDF.

## Adjacent (deliberately not listed)

- **666ghj/MiroFish** (88,127★) — a swarm-intelligence prediction engine; it shows up in graph topics but is not a graph tool
- **deeplethe/utopia** (8,722★) — an 'enterprise world model' — related to ontologies, too early to classify
- **FalkorDB/QueryWeaver** (1,097★) — Text2SQL using a graph of the schema; covered by data tooling rather than KGs
- **ozekik/awesome-ontology** (768★) — a link list, not a tool
- **ontio/ontology** (929★) — a blockchain protocol that shares the name, unrelated
- **memvid/memvid** (17,461★) — single-file agent memory without a graph — see the *Agent memory* guide

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (knowledge graph / ontology / graphrag / graph database / rdf / sparql / code graph / semantic layer) over the starred set, then manual curation into layers. All tools were already in the collection; nothing was starred for this report. Graph-memory tools overlap the *Agent memory* guide by design.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 39 · Snapshot: 2026-12-12T23:32:31.551Z</sub>
