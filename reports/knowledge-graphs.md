# Knowledge Graphs & Ontologies for AI — Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/knowledge_graphs.py` (regenerate any time — no API cost).

![Top tools by stars](assets/knowledge-graphs-top-tools.svg)

![Tools per category](assets/knowledge-graphs-categories.svg)


## Executive summary

- **39 tools** in your stars (**733,899★** combined), in six layers:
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
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | Code knowledge graph | Python | Apache-2.0 | 165,841 (▲2,405) | Hot | 91 | very active | 0d ago | 8mo | 28 |
| [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | Code knowledge graph | TypeScript | MIT | 98,033 (▲784) | Rising | 76 | very active | 1d ago | 9mo | 2 |
| [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph) | Code knowledge graph | TypeScript | MIT | 81,357 (▲720) | Rising | 78 | very active | 0d ago | 11mo | 1 |
| [DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | Code knowledge graph | C | MIT | 50,432 (▲208) | Hot | 77 | very active | 1d ago | 10mo | 4 |
| [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG) | GraphRAG & document-to-graph | Python | MIT | 41,348 (▲97) | Mature | 79 | very active | 3d ago | 2.2y | 6 |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | GraphRAG & document-to-graph | Python | MIT | 37,553 (▲388) | Mature | 67 | active | 1d ago | 2.8y | 4 |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | Graph memory for agents | Python | Apache-2.0 | 34,249 (▲133) | Classic | 79 | very active | 0d ago | 3.4y | 7 |
| [getzep/graphiti](https://github.com/getzep/graphiti) | Graph memory for agents | Python | Apache-2.0 | 33,993 (▲268) | Mature | 81 | very active | 0d ago | 2.4y | 14 |
| [surrealdb/surrealdb](https://github.com/surrealdb/surrealdb) | Graph database | Rust | NOASSERTION | 33,489 (▲35) | Classic | 87 | very active | 23d ago | 5.1y | 11 |
| [tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph) | Code knowledge graph | Python | MIT | 33,321 (▲80) | Rising | 79 | very active | 0d ago | 10mo | 2 |
| [NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology) | Ontology & semantic layer | Python | Apache-2.0 | 21,101 (▲390) | Hot | 69 | very active | 0d ago | 8mo | 14 |
| [open-metadata/OpenMetadata](https://github.com/open-metadata/OpenMetadata) | Data catalog & lineage | Java | Apache-2.0 | 16,195 (▲56) | Classic | 84 | very active | 0d ago | 5.4y | 26 |
| [semantica-agi/semantica](https://github.com/semantica-agi/semantica) | Ontology & semantic layer | Python | MIT | 15,201 (▲53) | Hot | 94 | very active | 0d ago | 1.5y | 25 |
| [trailhq/Trail-Code](https://github.com/trailhq/Trail-Code) | Code knowledge graph | TypeScript | MIT | 11,892 (▲36) | Hot | 59 | very active | 0d ago | 5mo | 3 |
| [FalkorDB/FalkorDB](https://github.com/FalkorDB/FalkorDB) | Graph database | Rust | NOASSERTION | 10,588 (▼11) | Classic | 82 | very active | 0d ago | 3.4y | 7 |
| [HelixDB/helix-db](https://github.com/HelixDB/helix-db) | Graph database | Rust | Apache-2.0 | 6,411 (▲17) | Mature | 80 | very active | 1d ago | 2.1y | 1 |
| [potpie-ai/potpie](https://github.com/potpie-ai/potpie) | Code knowledge graph | Python | Apache-2.0 | 5,824 (▲5) | Mature | 76 | very active | 0d ago | 2.4y | 11 |
| [vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag) | Code knowledge graph | Python | MIT | 5,493 (▲2) | Hot | 79 | very active | 0d ago | 1.5y | 4 |
| [trustgraph-ai/trustgraph](https://github.com/trustgraph-ai/trustgraph) | Ontology & semantic layer | Python | Apache-2.0 | 3,655 (▲43) | Mature | 71 | very active | 1d ago | 2.5y | 13 |
| [fabio-rovai/open-ontologies](https://github.com/fabio-rovai/open-ontologies) | Ontology & semantic layer | Rust | MIT | 3,607 (▲220) | Hot | 80 | very active | 0d ago | 9mo | 3 |
| [microsoft/Ontology-Playground](https://github.com/microsoft/Ontology-Playground) | Ontology & semantic layer | TypeScript | MIT | 3,213 (▲16) | Hot | 64 | very active | 5d ago | 10mo | 6 |
| [zzet/gortex](https://github.com/zzet/gortex) | Code knowledge graph | Go | Apache-2.0 | 3,080 (▲77) | Hot | 77 | very active | 0d ago | 8mo | 4 |
| [HelixDB/helix-foundry](https://github.com/HelixDB/helix-foundry) | Ontology & semantic layer | Go | Apache-2.0 | 2,838 (▲91) | Rising | 70 | very active | 0d ago | 2mo | 2 |
| [apache/atlas](https://github.com/apache/atlas) | Data catalog & lineage | Java | Apache-2.0 | 2,176 (▲4) | Classic | 66 | very active | 6d ago | 9.4y | 13 |
| [oxigraph/oxigraph](https://github.com/oxigraph/oxigraph) | Graph database | Rust | Apache-2.0 | 2,139 (▲13) | Classic | 77 | very active | 0d ago | 8.6y | 15 |
| [iwe-org/iwe](https://github.com/iwe-org/iwe) | Graph memory for agents | Rust | Apache-2.0 | 1,907 (▲7) | Mature | 78 | very active | 1d ago | 2.3y | 1 |
| [aws/context-ontology-accelerator](https://github.com/aws/context-ontology-accelerator) | Ontology & semantic layer | Python | Apache-2.0 | 1,543 (▲23) | Rising | 65 | active | 5d ago | 5mo | 2 |
| [Evokoa/pgGraph](https://github.com/Evokoa/pgGraph) | Graph database | Rust | NOASSERTION | 1,099 (▲1) | Declining | 40 | slowing | 3mo ago | 7mo | 0 |
| [FalkorDB/GraphRAG-SDK](https://github.com/FalkorDB/GraphRAG-SDK) | GraphRAG & document-to-graph | Python | Apache-2.0 | 1,048 | Mature | 78 | very active | 0d ago | 2.9y | 7 |
| [docling-project/docling-graph](https://github.com/docling-project/docling-graph) | GraphRAG & document-to-graph | Python | MIT | 1,026 (▲4) | Hot | 69 | very active | 25d ago | 1.1y | 4 |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | Graph memory for agents | JavaScript | MIT | 888 (▲1) | Declining | 20 | stale | 7mo ago | 2.1y | 0 |
| [databrickslabs/ontobricks](https://github.com/databrickslabs/ontobricks) | Ontology & semantic layer | Python | NOASSERTION | 693 (▲16) | Hot | 77 | very active | 0d ago | 8mo | 6 |
| [Graphicle-AI/graphicle](https://github.com/Graphicle-AI/graphicle) | Code knowledge graph | Rust | Apache-2.0 | 671 (▲5) | Rising | 79 | very active | 1d ago | 2mo | 2 |
| [FalkorDB/Auryn](https://github.com/FalkorDB/Auryn) | Code knowledge graph | Python | MIT | 485 (▲2) | Mature | 84 | very active | 0d ago | 3.0y | 9 |
| [hydra-db/selfgraph](https://github.com/hydra-db/selfgraph) | Graph memory for agents | Python | Apache-2.0 | 390 (▲3) | Hot | 79 | very active | 0d ago | 1mo | 9 |
| [neo4j/mcp](https://github.com/neo4j/mcp) | Graph database | Go | NOASSERTION | 311 | Hot | 89 | very active | 2d ago | 1.4y | 11 |
| [ThHanke/ontosphere](https://github.com/ThHanke/ontosphere) | Ontology & semantic layer | TypeScript | NOASSERTION | 290 (▲4) | Hot | 76 | active | 1mo ago | 1.3y | 3 |
| [growgraph/ontocast](https://github.com/growgraph/ontocast) | GraphRAG & document-to-graph | Python | Apache-2.0 | 283 (▲4) | Mature | 67 | active | 7d ago | 1.7y | 1 |
| [ralforion/orionbelt-ontology-builder](https://github.com/ralforion/orionbelt-ontology-builder) | Ontology & semantic layer | Python | NOASSERTION | 236 (▲1) | Mature | 77 | very active | 6d ago | 1.1y | 2 |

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

- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** · 165,841★ · Python · Hot  
  Turns a codebase plus its docs, SQL schemas, configs and PDFs into a queryable knowledge graph; AST extraction is free, semantic edges use an LLM. This project's own code graph is built with it.  
  <sub>topics: claude-code, graphrag, knowledge-graph, codex, openclaw, skills, antigravity, gemini</sub>
- **[KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything)** · 98,033★ · TypeScript · Rising  
  Turns code into an interactive knowledge graph you can explore and learn from — 'graphs that teach'.  
  <sub>topics: claude-code, claude-skills, understandcode, codex, codex-skills, knowledge-graph, opencode-skills, antigravity-skills</sub>
- **[colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)** · 81,357★ · TypeScript · Rising  
  Pre-indexed code graph that auto-syncs on changes, served to Claude Code, Codex, Gemini and Cursor.  
  <sub>topics: —</sub>
- **[DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp)** · 50,432★ · C · Hot  
  Local code intelligence over MCP: code, docs and infrastructure in one persistent graph.  
  <sub>topics: claude-code, code-analysis, code-intelligence, developer-tools, knowledge-graph, mcp, mcp-server, model-context-protocol</sub>
- **[tirth8205/code-review-graph](https://github.com/tirth8205/code-review-graph)** · 33,321★ · Python · Rising  
  Local-first code graph for MCP and CLI, built to give review agents the blast radius of a change.  
  <sub>topics: ai-coding, claude, claude-code, code-review, graphrag, incremental, knowledge-graph, llm</sub>
- **[trailhq/Trail-Code](https://github.com/trailhq/Trail-Code)** · 11,892★ · TypeScript · Hot  
  One shared code map and memory for every coding agent on a team.  
  <sub>topics: ai-agents, claude-code, code-graph, context-engineering, developer-tools, knowledge-graph, llm, mcp</sub>
- **[potpie-ai/potpie](https://github.com/potpie-ai/potpie)** · 5,824★ · Python · Mature  
  Context graph for the AI-native SDLC: agents answer questions and plan changes over a graph of your code.  
  <sub>topics: agents, artificial-intelligence, developer-tools, generative-ai, knowledge-graph, rag, ai-agents, devtools</sub>
- **[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag)** · 5,493★ · Python · Hot  
  GraphRAG over a monorepo: query, understand and edit multi-language codebases through a code graph.  
  <sub>topics: ai, ast, claude-code, code-analysis, code-understanding, codebase-search, developer-tools, graph-database</sub>
- **[zzet/gortex](https://github.com/zzet/gortex)** · 3,080★ · Go · Hot  
  High-performance code-intelligence engine for agents and IDEs; many languages, multi-repo.  
  <sub>topics: ai-tools, code-assistant, graphrag, knowledge-graph, context-window, context-window-optimization, local-first, code-analysis</sub>
- **[Graphicle-AI/graphicle](https://github.com/Graphicle-AI/graphicle)** · 671★ · Rust · Rising  
  Code graph and agent memory in one Rust program.  
  <sub>topics: agent-memory, ai-agents, claude-code, code-analysis, code-graph, code-intelligence, code-search, codex</sub>
- **[FalkorDB/Auryn](https://github.com/FalkorDB/Auryn)** · 485★ · Python · Mature  
  Builds one code graph of your repos in FalkorDB and serves it to coding agents over MCP.  
  <sub>topics: code-graph, graph-database, llm, ai-agents, claude-code, code-analysis, code-intelligence, codex</sub>

### GraphRAG & document-to-graph

_Extract entities and relations from text with an LLM, then retrieve over the graph. Strong for global and multi-hop questions; indexing cost is the trade-off._

- **[HKUDS/LightRAG](https://github.com/HKUDS/LightRAG)** · 41,348★ · Python · Mature  
  Simpler, cheaper graph-based RAG (EMNLP 2025) with dual-level retrieval and incremental updates.  
  <sub>topics: knowledge-graph, large-language-models, retrieval-augmented-generation, genai, graphrag, llm, rag, gpt</sub>
- **[microsoft/graphrag](https://github.com/microsoft/graphrag)** · 37,553★ · Python · Mature  
  Microsoft's reference GraphRAG: LLM-extracted entity graph plus community summaries for 'global' questions over a corpus. Powerful, costly to index.  
  <sub>topics: graphrag, rag, llm, llms, gpt, gpt-4, gpt4</sub>
- **[FalkorDB/GraphRAG-SDK](https://github.com/FalkorDB/GraphRAG-SDK)** · 1,048★ · Python · Mature  
  SDK for GraphRAG apps on FalkorDB: ontology detection, KG construction and graph-backed Q&A.  
  <sub>topics: falkordb, graphrag, knowledge-graph, rag, graph-database, open-source, sdk, genai</sub>
- **[docling-project/docling-graph](https://github.com/docling-project/docling-graph)** · 1,026★ · Python · Hot  
  Turns documents into validated, queryable knowledge graphs on top of Docling's parsing.  
  <sub>topics: ai, convert, docling, document-processing, knowledge-graph</sub>
- **[growgraph/ontocast](https://github.com/growgraph/ontocast)** · 283★ · Python · Mature  
  Agentic, ontology-guided extraction of semantic triples from text.  
  <sub>topics: agentic-framework, knowledge-graph, ontology, rdf, semantic</sub>

### Graph memory for agents

_Agent memory stored as a graph of entities and facts, increasingly with time attached to each fact._

- **[topoteretes/cognee](https://github.com/topoteretes/cognee)** · 34,249★ · Python · Classic  
  Open-source AI memory platform that builds a knowledge graph plus vectors from your data for agents to query.  
  <sub>topics: ai, cognitive-architecture, vector-database, ai-agents, graph-database, ai-memory, cognitive-memory, knowledge</sub>
- **[getzep/graphiti](https://github.com/getzep/graphiti)** · 33,993★ · Python · Mature  
  Real-time, temporal knowledge graphs for agents: facts carry validity windows, so memory knows when something stopped being true.  
  <sub>topics: agents, graph, llms, rag</sub>
- **[iwe-org/iwe](https://github.com/iwe-org/iwe)** · 1,907★ · Rust · Mature  
  Markdown notes as a knowledge graph: an LSP for your editor plus CLI and MCP memory for agents.  
  <sub>topics: lsp, markdown, notes, neovim, zed, cli, knowledge-management, productivity</sub>
- **[shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph)** · 888★ · JavaScript · Declining  
  MCP server giving Claude persistent memory as a local knowledge graph.  
  <sub>topics: ai-memory, claude-ai, knowledge-graph, mcp, memory-server, typescript</sub>
- **[hydra-db/selfgraph](https://github.com/hydra-db/selfgraph)** · 390★ · Python · Hot  
  Versioned knowledge graphs for agents on any graph database.  
  <sub>topics: agent, graphs, knowledge-graph, ontology, knowledge-graphs, knowledge-management</sub>

### Ontology & semantic layer

_Explicit models of what things mean and how they relate: the semantic layer between enterprise data and agents._

- **[NVIDIA/auto-ontology](https://github.com/NVIDIA/auto-ontology)** · 21,101★ · Python · Hot  
  Python framework for semantic, graph-based reasoning layers over enterprise data, with ontologies drafted automatically.  
  <sub>topics: —</sub>
- **[semantica-agi/semantica](https://github.com/semantica-agi/semantica)** · 15,201★ · Python · Hot  
  Graph-native semantic layer for trustworthy enterprise AI.  
  <sub>topics: ai, ai-governance, artificial-intelligence, context-engineering, context-graphs, explainable-ai, generative-ai, graph-rag</sub>
- **[trustgraph-ai/trustgraph](https://github.com/trustgraph-ai/trustgraph)** · 3,655★ · Python · Mature  
  Ontology and hypergraph runtime for agents: knowledge cores you can load, share and query.  
  <sub>topics: open-source, ontology, rdf, knowledge-graph, context-graph, graphrag, rag, shacl</sub>
- **[fabio-rovai/open-ontologies](https://github.com/fabio-rovai/open-ontologies)** · 3,607★ · Rust · Hot  
  Plan, apply and roll back changes to a production ontology, with a blast-radius report — infrastructure-as-code for ontologies.  
  <sub>topics: ai-native, description-logics, knowledge-graph, mcp, mcp-server, ontology, owl, owl2</sub>
- **[microsoft/Ontology-Playground](https://github.com/microsoft/Ontology-Playground)** · 3,213★ · TypeScript · Hot  
  Free web app for learning ontologies hands-on (Microsoft Fabric IQ), with a catalogue of examples.  
  <sub>topics: —</sub>
- **[HelixDB/helix-foundry](https://github.com/HelixDB/helix-foundry)** · 2,838★ · Go · Rising  
  Connect company data, let an agent draft an ontology over it, and load it into HelixDB as one graph.  
  <sub>topics: ai-agents, data-integration, golang, graph-database, helixdb, knowledge-graph, nextjs, ontology</sub>
- **[aws/context-ontology-accelerator](https://github.com/aws/context-ontology-accelerator)** · 1,543★ · Python · Rising  
  AWS accelerator: an ontology-based semantic context layer so agents query enterprise data more accurately.  
  <sub>topics: —</sub>
- **[databrickslabs/ontobricks](https://github.com/databrickslabs/ontobricks)** · 693★ · Python · Hot  
  Turns Unity Catalog tables into a certified semantic context layer using ontologies.  
  <sub>topics: graph, ontology, owl, triple-store, rdfs, shacl, swrl, ai</sub>
- **[ThHanke/ontosphere](https://github.com/ThHanke/ontosphere)** · 290★ · TypeScript · Hot  
  Browser-based RDF/ontology editor: load from files, URLs or SPARQL endpoints and edit visually.  
  <sub>topics: fair-data, graph-editor, json-ld, knowledge-graph, linked-data, mcp, ontology, owl</sub>
- **[ralforion/orionbelt-ontology-builder](https://github.com/ralforion/orionbelt-ontology-builder)** · 236★ · Python · Mature  
  Browser workbench for OWL ontologies and SKOS vocabularies (Streamlit + rdflib).  
  <sub>topics: knowledge-graph, ontology, owl, owl-rl, rdf, rdf-graph, rdflib, semantic-web</sub>

### Graph database

_Storage and query engines for graphs: property graphs (Cypher), RDF (SPARQL) and multi-model databases._

- **[surrealdb/surrealdb](https://github.com/surrealdb/surrealdb)** · 33,489★ · Rust · Classic  
  Multi-model database (document + graph + vector) with graph relations in its query language.  
  <sub>topics: database, distributed, distributed-database, document-database, realtime-database, cloud-database, backend-as-a-service, database-as-a-service</sub>
- **[FalkorDB/FalkorDB](https://github.com/FalkorDB/FalkorDB)** · 10,588★ · Rust · Classic  
  Fast property-graph database on sparse matrices (GraphBLAS), aimed at GraphRAG workloads; Cypher.  
  <sub>topics: graph-database, knowledge-graph, database-as-a-service, cloud-database, database, developer-tools, devtools, realtime-database</sub>
- **[HelixDB/helix-db](https://github.com/HelixDB/helix-db)** · 6,411★ · Rust · Mature  
  Rust OLTP graph database with native vector and full-text search.  
  <sub>topics: ai, cli, database, databases, graph-database, helix, rag, rust</sub>
- **[oxigraph/oxigraph](https://github.com/oxigraph/oxigraph)** · 2,139★ · Rust · Classic  
  Embeddable SPARQL / RDF graph database in Rust — the standards-based option.  
  <sub>topics: sparql, graph-database, rdf-store</sub>
- **[Evokoa/pgGraph](https://github.com/Evokoa/pgGraph)** · 1,099★ · Rust · Declining  
  Graph queries over the Postgres data you already have.  
  <sub>topics: graph, graph-database, postgres, postgresql-database, postgresql-extension, rust, traversal, ai</sub>
- **[neo4j/mcp](https://github.com/neo4j/mcp)** · 311★ · Go · Hot  
  Official Neo4j MCP server: agents read the schema and run Cypher against Neo4j.  
  <sub>topics: —</sub>

### Data catalog & lineage

_Metadata, lineage and business glossaries for data platforms — useful context for agents as well as people._

- **[open-metadata/OpenMetadata](https://github.com/open-metadata/OpenMetadata)** · 16,195★ · Java · Classic  
  Open metadata platform: catalog, lineage, glossary and data quality — the context layer for data and AI.  
  <sub>topics: metadata, datadiscovery, dataquality, data-profiling, metadata-management, data-catalog, data-observability, data-discovery</sub>
- **[apache/atlas](https://github.com/apache/atlas)** · 2,176★ · Java · Classic  
  Apache's metadata management and governance with lineage across the Hadoop ecosystem.  
  <sub>topics: atlas, apache, docker, graphdb, java, javascript, python</sub>

## Spotlight: when a graph beats plain vector search

- **Use a graph** when questions span many documents ("themes across all reports"), need multi-hop links ("which services call code that touches payments?"), or depend on structure that text chunks lose (call graphs, org charts, ontologies).
- **Stay with vectors** for "find the passage about X" lookups. They are cheaper to build, simpler to update, and usually good enough.
- **Code is the easy case**: its graph (imports, calls, definitions) can be extracted deterministically from the syntax tree without an LLM, which is why code graphs took off first.
- **Text is the hard case**: an LLM extracts the graph, so quality and cost depend on a clear ontology and validation of what was extracted.

## Graph analysis: how they relate

**Community clustering.** These 39 tools span **17 of the graph's 48 communities**.

- **Community 16** (11): `Graphify-Labs/graphify`, `KnowifyLab/Understand-Anything`, `DeusData/codebase-memory-mcp`, `trailhq/Trail-Code`, `Graphicle-AI/graphicle`, `FalkorDB/Auryn`, `FalkorDB/GraphRAG-SDK`, `surrealdb/surrealdb`, `FalkorDB/FalkorDB`, `oxigraph/oxigraph`, `neo4j/mcp`
- **Community 23** (8): `growgraph/ontocast`, `hydra-db/selfgraph`, `semantica-agi/semantica`, `trustgraph-ai/trustgraph`, `fabio-rovai/open-ontologies`, `HelixDB/helix-foundry`, `ThHanke/ontosphere`, `HelixDB/helix-db`
- **Community 6** (3): `zzet/gortex`, `databrickslabs/ontobricks`, `ralforion/orionbelt-ontology-builder`
- **Community 9** (2): `potpie-ai/potpie`, `Evokoa/pgGraph`
- **Community 8** (2): `microsoft/graphrag`, `microsoft/Ontology-Playground`
- **Community 22** (2): `shaneholloman/mcp-knowledge-graph`, `open-metadata/OpenMetadata`

**Centrality (PageRank in the full 3,472-repo graph):**

- `FalkorDB/Auryn` — PageRank 0.0008
- `Graphicle-AI/graphicle` — PageRank 0.0006
- `apache/atlas` — PageRank 0.0006
- `trailhq/Trail-Code` — PageRank 0.0006
- `vitali87/code-graph-rag` — PageRank 0.0005
- `FalkorDB/FalkorDB` — PageRank 0.0005
- `FalkorDB/GraphRAG-SDK` — PageRank 0.0005
- `ralforion/orionbelt-ontology-builder` — PageRank 0.0005
- `docling-project/docling-graph` — PageRank 0.0005
- `microsoft/graphrag` — PageRank 0.0004

**Direct links between tools in this report** (top similarity edges):

- `HelixDB/helix-foundry` ⇄ `HelixDB/helix-db` (w=1.595) — topics: graph-database, helixdb; authors: xav-db
- `FalkorDB/Auryn` ⇄ `FalkorDB/FalkorDB` (w=1.529) — topics: graph-database, developer-tools, knowledge-graph; authors: swilly22, AviAvni, dependabot[bot]
- `FalkorDB/Auryn` ⇄ `FalkorDB/GraphRAG-SDK` (w=1.178) — topics: graph-database, llm, falkordb, knowledge-graph; authors: swilly22, galshubeli, Naseem77
- `FalkorDB/GraphRAG-SDK` ⇄ `FalkorDB/FalkorDB` (w=0.854) — topics: graphrag, knowledge-graph, graph-database; authors: swilly22
- `FalkorDB/Auryn` ⇄ `Graphicle-AI/graphicle` (w=0.500) — topics: code-graph, ai-agents, claude-code, code-analysis
- `databrickslabs/ontobricks` ⇄ `ralforion/orionbelt-ontology-builder` (w=0.474) — topics: ontology, owl, knowledge-graph, sparql; authors: dependabot[bot]
- `FalkorDB/Auryn` ⇄ `trailhq/Trail-Code` (w=0.440) — topics: code-graph, llm, ai-agents, claude-code
- `Graphicle-AI/graphicle` ⇄ `trailhq/Trail-Code` (w=0.423) — topics: ai-agents, claude-code, code-graph, codex
- `surrealdb/surrealdb` ⇄ `FalkorDB/FalkorDB` (w=0.400) — topics: database, realtime-database, cloud-database, database-as-a-service
- `FalkorDB/Auryn` ⇄ `Graphify-Labs/graphify` (w=0.395) — topics: llm, ai-agents, claude-code, code-analysis
- `FalkorDB/Auryn` ⇄ `DeusData/codebase-memory-mcp` (w=0.393) — topics: claude-code, code-analysis, code-intelligence, codex
- `Graphicle-AI/graphicle` ⇄ `DeusData/codebase-memory-mcp` (w=0.379) — topics: claude-code, code-analysis, code-intelligence, codex
- `Graphicle-AI/graphicle` ⇄ `Graphify-Labs/graphify` (w=0.379) — topics: ai-agents, claude-code, code-analysis, code-search
- `trailhq/Trail-Code` ⇄ `Graphify-Labs/graphify` (w=0.370) — topics: ai-agents, claude-code, developer-tools, knowledge-graph
- `hydra-db/selfgraph` ⇄ `ralforion/orionbelt-ontology-builder` (w=0.350) — topics: knowledge-graph, ontology; authors: dependabot[bot]
- …and 18 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| semantica-agi/semantica | 94 | Hot | very active | 4 | 21% | 25 |
| Graphify-Labs/graphify | 91 | Hot | very active | 4 | 17% | 281 |
| neo4j/mcp | 89 | Hot | very active | 3 | 26% | 35 |
| surrealdb/surrealdb | 87 | Classic | very active | 3 | 24% | 161 |
| FalkorDB/Auryn | 84 | Mature | very active | 2 | 46% | 62 |
| open-metadata/OpenMetadata | 84 | Classic | very active | 2 | 38% | 240 |
| FalkorDB/FalkorDB | 82 | Classic | very active | 2 | 45% | 102 |
| getzep/graphiti | 81 | Mature | very active | 2 | 43% | 208 |
| fabio-rovai/open-ontologies | 80 | Hot | very active | 1 | 94% | 18 |
| HelixDB/helix-db | 80 | Mature | very active | 1 | 100% | 200 |
| tirth8205/code-review-graph | 79 | Rising | very active | 1 | 98% | 32 |
| vitali87/code-graph-rag | 79 | Hot | very active | 1 | 55% | 49 |
| Graphicle-AI/graphicle | 79 | Rising | very active | 1 | 97% | 30 |
| HKUDS/LightRAG | 79 | Mature | very active | 1 | 83% | 88 |
| topoteretes/cognee | 79 | Classic | very active | 1 | 91% | 171 |
| hydra-db/selfgraph | 79 | Hot | very active | 1 | 62% | 17 |
| colbymchenry/codegraph | 78 | Rising | very active | 1 | 100% | 38 |
| FalkorDB/GraphRAG-SDK | 78 | Mature | very active | 1 | 68% | 37 |
| iwe-org/iwe | 78 | Mature | very active | 1 | 100% | 135 |
| DeusData/codebase-memory-mcp | 77 | Hot | very active | 1 | 87% | 51 |
| zzet/gortex | 77 | Hot | very active | 1 | 80% | 134 |
| databrickslabs/ontobricks | 77 | Hot | very active | 1 | 76% | 23 |
| ralforion/orionbelt-ontology-builder | 77 | Mature | very active | 1 | 69% | 85 |
| oxigraph/oxigraph | 77 | Classic | very active | 1 | 55% | 80 |
| KnowifyLab/Understand-Anything | 76 | Rising | very active | 1 | 96% | 12 |
| potpie-ai/potpie | 76 | Mature | very active | 1 | 81% | 25 |
| ThHanke/ontosphere | 76 | Hot | active | 1 | 86% | 23 |
| trustgraph-ai/trustgraph | 71 | Mature | very active | 2 | 48% | 1 |
| HelixDB/helix-foundry | 70 | Rising | very active | 1 | 54% | 4 |
| docling-project/docling-graph | 69 | Hot | very active | 1 | 58% | 31 |
| NVIDIA/auto-ontology | 69 | Hot | very active | 2 | 39% | 3 |
| microsoft/graphrag | 67 | Mature | active | 1 | 56% | 44 |
| growgraph/ontocast | 67 | Mature | active | 1 | 100% | 30 |
| apache/atlas | 66 | Classic | very active | 4 | 27% | 0 |
| aws/context-ontology-accelerator | 65 | Rising | active | 1 | 93% | 18 |
| microsoft/Ontology-Playground | 64 | Hot | very active | 1 | 88% | 0 |
| trailhq/Trail-Code | 59 | Hot | very active | 1 | 86% | 0 |
| Evokoa/pgGraph | 40 | Declining | slowing | 0 | — | 14 |
| shaneholloman/mcp-knowledge-graph | 20 | Declining | stale | 0 | — | 8 |

Watch items (declining, abandoned or no push in 90+ days): `Evokoa/pgGraph` (Declining, 3mo since push), `shaneholloman/mcp-knowledge-graph` (Declining, 7mo since push). Prefer the maintained alternative in the same layer.

## Which one should you use?

- **Coding agents on a big repo:** `graphify` (also covers docs and schemas) or `codegraph`; `code-review-graph` for review impact.
- **Corpus-wide questions over documents:** `LightRAG` first, `graphrag` if you need its community summaries and can pay for indexing.
- **Agent memory:** `graphiti` when facts change over time, `cognee` for broad ingestion.
- **Enterprise semantics:** an ontology layer (`auto-ontology`, `context-ontology-accelerator`) plus a catalog (`OpenMetadata`); manage the ontology with `open-ontologies`.
- **Storage:** Postgres + `pgGraph` if you can; `FalkorDB` or Neo4j (`neo4j/mcp`) for heavy traversal; `oxigraph` for RDF.

## Adjacent (deliberately not listed)

- **666ghj/MiroFish** (88,950★) — a swarm-intelligence prediction engine; it shows up in graph topics but is not a graph tool
- **deeplethe/utopia** (7,778★) — an 'enterprise world model' — related to ontologies, too early to classify
- **FalkorDB/QueryWeaver** (1,106★) — Text2SQL using a graph of the schema; covered by data tooling rather than KGs
- **ozekik/awesome-ontology** (786★) — a link list, not a tool
- **ontio/ontology** (935★) — a blockchain protocol that shares the name, unrelated
- **memvid/memvid** (17,570★) — single-file agent memory without a graph — see the *Agent memory* guide

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (knowledge graph / ontology / graphrag / graph database / rdf / sparql / code graph / semantic layer) over the starred set, then manual curation into layers. All tools were already in the collection; nothing was starred for this report. Graph-memory tools overlap the *Agent memory* guide by design.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 39 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
