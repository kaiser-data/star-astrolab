#!/usr/bin/env python3
"""
Generate a landscape report on knowledge graphs and ontologies for AI found in
the starred-repos dataset: code knowledge graphs for coding agents, GraphRAG and
document-to-graph construction, graph-shaped agent memory, ontologies and
semantic layers, graph databases, and data catalogs — with a layer model,
per-task rankings and a decision guide.

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/knowledge-graphs.md   (+ reports/knowledge-graphs.meta.json)

Run: python3 scripts/reports/knowledge_graphs.py
"""
import os
from datetime import datetime, timezone

from lib import (fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
                 load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "knowledge-graphs"
TITLE = "Knowledge Graphs & Ontologies for AI — Landscape & Task Rankings"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

CODE = "Code knowledge graph"
GRAPHRAG = "GraphRAG & document-to-graph"
MEMORY = "Graph memory for agents"
ONTO = "Ontology & semantic layer"
DB = "Graph database"
CATALOG = "Data catalog & lineage"

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # Code knowledge graphs: give coding agents a map of the repo
    "Graphify-Labs/graphify": (CODE, "Turns a codebase plus its docs, SQL schemas, configs and PDFs into a queryable knowledge graph; AST extraction is free, semantic edges use an LLM. This project's own code graph is built with it."),
    "KnowifyLab/Understand-Anything": (CODE, "Turns code into an interactive knowledge graph you can explore and learn from — 'graphs that teach'."),
    "colbymchenry/codegraph": (CODE, "Pre-indexed code graph that auto-syncs on changes, served to Claude Code, Codex, Gemini and Cursor."),
    "DeusData/codebase-memory-mcp": (CODE, "Local code intelligence over MCP: code, docs and infrastructure in one persistent graph."),
    "tirth8205/code-review-graph": (CODE, "Local-first code graph for MCP and CLI, built to give review agents the blast radius of a change."),
    "trailhq/Trail-Code": (CODE, "One shared code map and memory for every coding agent on a team."),
    "potpie-ai/potpie": (CODE, "Context graph for the AI-native SDLC: agents answer questions and plan changes over a graph of your code."),
    "vitali87/code-graph-rag": (CODE, "GraphRAG over a monorepo: query, understand and edit multi-language codebases through a code graph."),
    "zzet/gortex": (CODE, "High-performance code-intelligence engine for agents and IDEs; many languages, multi-repo."),
    "Graphicle-AI/graphicle": (CODE, "Code graph and agent memory in one Rust program."),
    "FalkorDB/Auryn": (CODE, "Builds one code graph of your repos in FalkorDB and serves it to coding agents over MCP."),

    # GraphRAG & building graphs from documents
    "microsoft/graphrag": (GRAPHRAG, "Microsoft's reference GraphRAG: LLM-extracted entity graph plus community summaries for 'global' questions over a corpus. Powerful, costly to index."),
    "HKUDS/LightRAG": (GRAPHRAG, "Simpler, cheaper graph-based RAG (EMNLP 2025) with dual-level retrieval and incremental updates."),
    "FalkorDB/GraphRAG-SDK": (GRAPHRAG, "SDK for GraphRAG apps on FalkorDB: ontology detection, KG construction and graph-backed Q&A."),
    "docling-project/docling-graph": (GRAPHRAG, "Turns documents into validated, queryable knowledge graphs on top of Docling's parsing."),
    "growgraph/ontocast": (GRAPHRAG, "Agentic, ontology-guided extraction of semantic triples from text."),

    # Graph-shaped memory for agents
    "getzep/graphiti": (MEMORY, "Real-time, temporal knowledge graphs for agents: facts carry validity windows, so memory knows when something stopped being true."),
    "topoteretes/cognee": (MEMORY, "Open-source AI memory platform that builds a knowledge graph plus vectors from your data for agents to query."),
    "hydra-db/selfgraph": (MEMORY, "Versioned knowledge graphs for agents on any graph database."),
    "iwe-org/iwe": (MEMORY, "Markdown notes as a knowledge graph: an LSP for your editor plus CLI and MCP memory for agents."),
    "shaneholloman/mcp-knowledge-graph": (MEMORY, "MCP server giving Claude persistent memory as a local knowledge graph."),

    # Ontologies & semantic layers
    "NVIDIA/auto-ontology": (ONTO, "Python framework for semantic, graph-based reasoning layers over enterprise data, with ontologies drafted automatically."),
    "semantica-agi/semantica": (ONTO, "Graph-native semantic layer for trustworthy enterprise AI."),
    "trustgraph-ai/trustgraph": (ONTO, "Ontology and hypergraph runtime for agents: knowledge cores you can load, share and query."),
    "fabio-rovai/open-ontologies": (ONTO, "Plan, apply and roll back changes to a production ontology, with a blast-radius report — infrastructure-as-code for ontologies."),
    "microsoft/Ontology-Playground": (ONTO, "Free web app for learning ontologies hands-on (Microsoft Fabric IQ), with a catalogue of examples."),
    "aws/context-ontology-accelerator": (ONTO, "AWS accelerator: an ontology-based semantic context layer so agents query enterprise data more accurately."),
    "HelixDB/helix-foundry": (ONTO, "Connect company data, let an agent draft an ontology over it, and load it into HelixDB as one graph."),
    "databrickslabs/ontobricks": (ONTO, "Turns Unity Catalog tables into a certified semantic context layer using ontologies."),
    "ThHanke/ontosphere": (ONTO, "Browser-based RDF/ontology editor: load from files, URLs or SPARQL endpoints and edit visually."),
    "ralforion/orionbelt-ontology-builder": (ONTO, "Browser workbench for OWL ontologies and SKOS vocabularies (Streamlit + rdflib)."),

    # Graph databases
    "surrealdb/surrealdb": (DB, "Multi-model database (document + graph + vector) with graph relations in its query language."),
    "FalkorDB/FalkorDB": (DB, "Fast property-graph database on sparse matrices (GraphBLAS), aimed at GraphRAG workloads; Cypher."),
    "HelixDB/helix-db": (DB, "Rust OLTP graph database with native vector and full-text search."),
    "oxigraph/oxigraph": (DB, "Embeddable SPARQL / RDF graph database in Rust — the standards-based option."),
    "Evokoa/pgGraph": (DB, "Graph queries over the Postgres data you already have."),
    "neo4j/mcp": (DB, "Official Neo4j MCP server: agents read the schema and run Cypher against Neo4j."),

    # Data catalogs & lineage
    "open-metadata/OpenMetadata": (CATALOG, "Open metadata platform: catalog, lineage, glossary and data quality — the context layer for data and AI."),
    "apache/atlas": (CATALOG, "Apache's metadata management and governance with lineage across the Hadoop ecosystem."),
}

ADJACENT = [
    ("666ghj/MiroFish", "a swarm-intelligence prediction engine; it shows up in graph topics but is not a graph tool"),
    ("deeplethe/utopia", "an 'enterprise world model' — related to ontologies, too early to classify"),
    ("FalkorDB/QueryWeaver", "Text2SQL using a graph of the schema; covered by data tooling rather than KGs"),
    ("ozekik/awesome-ontology", "a link list, not a tool"),
    ("ontio/ontology", "a blockchain protocol that shares the name, unrelated"),
    ("memvid/memvid", "single-file agent memory without a graph — see the *Agent memory* guide"),
]

STAGE_ORDER = [CODE, GRAPHRAG, MEMORY, ONTO, DB, CATALOG]

TASK_RANKINGS = [
    ("Give a coding agent a map of a large repo",
     [("Graphify-Labs/graphify", "code + docs + schemas, cheap AST pass"),
      ("colbymchenry/codegraph", "pre-indexed, auto-syncs on change"),
      ("DeusData/codebase-memory-mcp", "local, MCP, code + infra")],
     "Graph lookups replace repeated grep-and-read loops, which is where coding agents burn tokens."),
    ("Know the blast radius of a change before review",
     [("tirth8205/code-review-graph", "built for review impact"),
      ("Graphify-Labs/graphify", "`path` / `explain` across modules"),
      ("potpie-ai/potpie", "plans changes over the graph")],
     "Callers and dependents from a graph are cheaper and more complete than an agent's guesses."),
    ("Onboard yourself onto unfamiliar code",
     [("KnowifyLab/Understand-Anything", "interactive, teaching-first graph"),
      ("Graphify-Labs/graphify", "community report + wiki"),
      ("vitali87/code-graph-rag", "ask questions over the monorepo")],
     "A visual map plus Q&A beats reading files in directory order."),
    ("Answer 'what are the themes across all these documents?'",
     [("microsoft/graphrag", "community summaries for global questions"),
      ("HKUDS/LightRAG", "most of the benefit at a fraction of the index cost"),
      ("FalkorDB/GraphRAG-SDK", "production GraphRAG on a graph DB")],
     "Plain vector RAG is weak at corpus-wide questions; graphs help, but indexing with an LLM is the main cost."),
    ("Build a knowledge graph from PDFs and documents",
     [("docling-project/docling-graph", "parse + validate + graph"),
      ("growgraph/ontocast", "ontology-guided triple extraction"),
      ("microsoft/graphrag", "entity graph as a side effect")],
     "Extraction quality decides everything: define the ontology first and validate triples."),
    ("Agent memory that tracks changing facts",
     [("getzep/graphiti", "temporal edges: facts know when they stopped being true"),
      ("topoteretes/cognee", "graph + vectors, broad ingestion"),
      ("hydra-db/selfgraph", "versioned graphs")],
     "Time-aware memory avoids an agent confidently repeating outdated facts."),
    ("Personal notes as a graph your agent can use",
     [("iwe-org/iwe", "Markdown + LSP + MCP"),
      ("shaneholloman/mcp-knowledge-graph", "simple local KG memory for Claude")],
     "Keep the source of truth as plain files; the graph is an index over them."),
    ("Design and govern an ontology",
     [("fabio-rovai/open-ontologies", "plan/apply/rollback with blast radius"),
      ("ThHanke/ontosphere", "visual RDF editor"),
      ("ralforion/orionbelt-ontology-builder", "OWL/SKOS workbench")],
     "Version the ontology like code; most failures are silent schema drift."),
    ("Semantic layer so agents query enterprise data correctly",
     [("NVIDIA/auto-ontology", "auto-drafted ontology + reasoning layer"),
      ("aws/context-ontology-accelerator", "ontology context for agents"),
      ("databrickslabs/ontobricks", "if your data lives in Unity Catalog")],
     "Agents guess column meanings; an ontology tells them. Pair with a data catalog."),
    ("Learn ontologies from scratch",
     [("microsoft/Ontology-Playground", "hands-on web app with examples")],
     "Start from a worked example in your domain, not from OWL theory."),
    ("Pick a graph database for AI workloads",
     [("FalkorDB/FalkorDB", "fast, GraphRAG-oriented, Cypher"),
      ("surrealdb/surrealdb", "graph + document + vector in one"),
      ("HelixDB/helix-db", "graph + vector + full-text, Rust")],
     "If you already run Postgres, try `pgGraph` before adding a database."),
    ("Standards-based RDF / SPARQL",
     [("oxigraph/oxigraph", "embeddable SPARQL store")],
     "Choose RDF when you need to share or merge vocabularies with others; property graphs otherwise."),
    ("Data lineage and a business glossary",
     [("open-metadata/OpenMetadata", "catalog, lineage, glossary, quality"),
      ("apache/atlas", "Hadoop-era governance")],
     "The glossary doubles as context for agents querying your data."),
]

# ---- Load --------------------------------------------------------------------
cl, gr = load_data()
by_name, nodes_by_id, name_to_nodeid = index_maps(cl, gr)
node_for = make_node_for(nodes_by_id, name_to_nodeid)

sel_names = list(TAXONOMY.keys())
sel_node_ids = {name_to_nodeid[n] for n in sel_names if n in name_to_nodeid}
inter_edges = [l for l in gr["links"]
               if l["source"] in sel_node_ids and l["target"] in sel_node_ids]

present = [n for n in sel_names if n in by_name]
total_stars = sum(by_name[n]["stars"] for n in present)
cats = {}
for n in present:
    cats.setdefault(TAXONOMY[n][0], []).append(n)


DISPLAY = {"neo4j/mcp": "neo4j/mcp", "apache/atlas": "apache/atlas"}  # ambiguous repo names


def short(repo):
    return f"`{DISPLAY.get(repo, repo.split('/')[-1])}`"


def by_stars(names):
    return sorted(names, key=lambda x: -by_name[x]["stars"])


# ---- Build -------------------------------------------------------------------
gen = cl.get("generatedAt", "")
user = cl.get("username", "")
lines = []
A = lines.append

A(f"# {TITLE}")
A("")
A(f"> Derived from **{user}**'s {fmt_int(cl['total'])} starred repos "
  f"(snapshot `{gen}`), cross-referenced with the repo-similarity graph "
  f"({fmt_int(len(gr['nodes']))} nodes / {fmt_int(len(gr['links']))} edges, "
  f"{len(gr['communities'])} communities).")
A(">")
A(f"> Generated {datetime.now(timezone.utc).strftime('%Y-%m-%d')} by "
  f"`scripts/reports/knowledge_graphs.py` (regenerate any time — no API cost).")
A("")

# --- Executive summary
A("## Executive summary")
A("")
A(f"- **{len(present)} tools** in your stars (**{fmt_int(total_stars)}★** combined), in six layers:")
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): " + ", ".join(short(x) for x in by_stars(cats[c])))
A("- **Code graphs are the breakout.** The most-starred tools here are not GraphRAG but "
  "*code* graphs for coding agents (`graphify`, `Understand-Anything`, `codegraph`): a "
  "pre-built map of the repo replaces the grep-and-read loops where agents burn tokens.")
A("- **GraphRAG answers what vector RAG can't**: corpus-wide questions (\"what are the "
  "themes?\") and multi-hop links. The price is LLM-heavy indexing; `LightRAG` gets much "
  "of the benefit for less.")
A("- **Memory is becoming a graph with time in it.** `graphiti` stores when a fact became "
  "and stopped being true, so agents don't repeat stale facts.")
A("- **Ontologies are back, for agents.** NVIDIA, AWS, Databricks and Microsoft all ship "
  "ontology layers so agents interpret enterprise data correctly instead of guessing "
  "column meanings.")
A("- **You may not need a new database.** Postgres (`pgGraph`) or a multi-model store "
  "(`surrealdb`) covers many graph needs; reach for `FalkorDB` or Neo4j when traversals "
  "dominate.")
A("")

# --- Layer model
A("## The layers at a glance")
A("")
A("| Layer | Question it answers | Tools in your stars |")
A("|---|---|---|")
layer_q = {
    CODE: "How does my coding agent understand a big repo?",
    GRAPHRAG: "How do I turn documents into a graph and ask across them?",
    MEMORY: "How does an agent remember facts and how they change?",
    ONTO: "What do my data and terms actually mean?",
    DB: "Where does the graph live?",
    CATALOG: "Where did this data come from, and what is it called?",
}
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"| **{c}** | {layer_q[c]} | " + ", ".join(short(x) for x in by_stars(cats[c])) + " |")
A("")

# --- Master comparison
A("## Master comparison")
A("")
A("Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; "
  "`Activity` is derived from days-since-push + 90-day commits.")
A("")
A("| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | "
  "Activity | Last push | Age | Contrib(90d) |")
A("|" + "---|" * 11)
for n in by_stars(present):
    r = by_name[n]
    A("| [{name}]({url}) | {cat} | {lang} | {lic} | {stars} | {lc} | {hs} | "
      "{act} | {push} | {age} | {auth} |".format(
        name=n, url=r["url"], cat=TAXONOMY[n][0],
        lang=r.get("primary_language") or "—",
        lic=(r.get("license") or "—"),
        stars=fmt_stars(r),
        lc=r.get("lifecycle_stage") or "—",
        hs=r.get("health_score") if r.get("health_score") is not None else "—",
        act=activity_label(r),
        push=days_to_human(r.get("days_since_push")) + " ago",
        age=days_to_human(r.get("age_days")),
        auth=r.get("unique_authors_90d") if r.get("unique_authors_90d") is not None else "—",
    ))
A("")

# --- Task rankings
A("## Task rankings: which tool for which job")
A("")
A("Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a "
  "tool fits the job. Rows with fewer than three good options show a dash.")
A("")
A("| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |")
A("|" + "---|" * 5)
for task, picks, evidence in TASK_RANKINGS:
    cells = [f"{short(repo)}: {note}" for repo, note in picks if repo in by_name]
    cells += ["—"] * (3 - len(cells))
    A(f"| **{task}** | {cells[0]} | {cells[1]} | {cells[2]} | {evidence} |")
A("")

# --- Category deep dives
A("## By layer")
A("")
cat_blurb = {
    CODE: "Pre-built graphs of functions, modules, docs and schemas that coding agents "
        "query instead of reading files. The fastest-growing layer.",
    GRAPHRAG: "Extract entities and relations from text with an LLM, then retrieve over the "
        "graph. Strong for global and multi-hop questions; indexing cost is the trade-off.",
    MEMORY: "Agent memory stored as a graph of entities and facts, increasingly with time "
        "attached to each fact.",
    ONTO: "Explicit models of what things mean and how they relate: the semantic layer "
        "between enterprise data and agents.",
    DB: "Storage and query engines for graphs: property graphs (Cypher), RDF (SPARQL) and "
        "multi-model databases.",
    CATALOG: "Metadata, lineage and business glossaries for data platforms — useful context "
        "for agents as well as people.",
}
for cat in STAGE_ORDER:
    members = cats.get(cat) or []
    if not members:
        continue
    A(f"### {cat}")
    A("")
    A(f"_{cat_blurb[cat]}_")
    A("")
    for n in by_stars(members):
        r = by_name[n]
        topics = ", ".join((r.get("topics") or [])[:8]) or "—"
        A(f"- **[{n}]({r['url']})** · {fmt_int(r['stars'])}★ · {r.get('primary_language') or '—'} · "
          f"{r.get('lifecycle_stage', '—')}  ")
        A(f"  {TAXONOMY[n][1]}  ")
        A(f"  <sub>topics: {topics}</sub>")
    A("")

# --- Spotlight
A("## Spotlight: when a graph beats plain vector search")
A("")
A("- **Use a graph** when questions span many documents (\"themes across all reports\"), "
  "need multi-hop links (\"which services call code that touches payments?\"), or depend "
  "on structure that text chunks lose (call graphs, org charts, ontologies).")
A("- **Stay with vectors** for \"find the passage about X\" lookups. They are cheaper to "
  "build, simpler to update, and usually good enough.")
A("- **Code is the easy case**: its graph (imports, calls, definitions) can be extracted "
  "deterministically from the syntax tree without an LLM, which is why code graphs took "
  "off first.")
A("- **Text is the hard case**: an LLM extracts the graph, so quality and cost depend on a "
  "clear ontology and validation of what was extracted.")
A("")

# --- Graph analysis
A("## Graph analysis: how they relate")
A("")
comm = {}
for n in present:
    nd = node_for(n)
    if nd is not None:
        comm.setdefault(nd.get("community"), []).append(n)
A(f"**Community clustering.** These {len(present)} tools span "
  f"**{len(comm)} of the graph's {len(gr['communities'])} communities**.")
A("")
for c, names in sorted(comm.items(), key=lambda x: -len(x[1])):
    if len(names) >= 2:
        A(f"- **Community {c}** ({len(names)}): " + ", ".join(f"`{x}`" for x in names))
A("")
ranked = sorted(
    [(node_for(n).get("pagerank", 0) if node_for(n) else 0, n) for n in present],
    key=lambda x: -x[0],
)
A(f"**Centrality (PageRank in the full {fmt_int(len(gr['nodes']))}-repo graph):**")
A("")
for pr, n in ranked[:10]:
    A(f"- `{n}` — PageRank {pr:.4f}")
A("")
A("**Direct links between tools in this report** (top similarity edges):")
A("")
if inter_edges:
    id_to_name = {v: k for k, v in name_to_nodeid.items()}
    for e in sorted(inter_edges, key=lambda x: -x["weight"])[:15]:
        a = id_to_name.get(e["source"], e["source"])
        b = id_to_name.get(e["target"], e["target"])
        why = []
        if e.get("shared_topics"):
            why.append("topics: " + ", ".join(e["shared_topics"][:4]))
        if e.get("shared_authors"):
            why.append("authors: " + ", ".join(e["shared_authors"][:3]))
        A(f"- `{a}` ⇄ `{b}` (w={e['weight']:.3f})" + (f" — {'; '.join(why)}" if why else ""))
    if len(inter_edges) > 15:
        A(f"- …and {len(inter_edges) - 15} more.")
else:
    A("- _None._")
A("")

# --- Maintenance / risk
A("## Maintenance & risk signal")
A("")
A("Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in "
  "90 days). Pair with lifecycle + activity before adopting.")
A("")
A("| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |")
A("|---|---|---|---|---|---|---|")
for n in sorted(present, key=lambda x: -(by_name[x].get("health_score") or 0)):
    r = by_name[n]
    tas = r.get("top_author_share")
    A("| {n} | {h} | {lc} | {act} | {bf} | {tas} | {rel} |".format(
        n=n, h=r.get("health_score", "—"), lc=r.get("lifecycle_stage", "—"),
        act=activity_label(r), bf=r.get("bus_factor", "—"),
        tas=f"{tas:.0%}" if isinstance(tas, (int, float)) and r.get("commits_90d") else "—",
        rel=r.get("releases_total", "—")))
A("")
watch = [n for n in present
         if by_name[n].get("lifecycle_stage") in ("Declining", "Abandoned")
         or (by_name[n].get("days_since_push") or 0) > 90]
if watch:
    A("Watch items (declining, abandoned or no push in 90+ days): "
      + ", ".join(f"`{n}` ({by_name[n].get('lifecycle_stage')}, "
                  f"{days_to_human(by_name[n].get('days_since_push'))} since push)"
                  for n in sorted(watch))
      + ". Prefer the maintained alternative in the same layer.")
    A("")

# --- Which one
A("## Which one should you use?")
A("")
A("- **Coding agents on a big repo:** `graphify` (also covers docs and schemas) or "
  "`codegraph`; `code-review-graph` for review impact.")
A("- **Corpus-wide questions over documents:** `LightRAG` first, `graphrag` if you need its "
  "community summaries and can pay for indexing.")
A("- **Agent memory:** `graphiti` when facts change over time, `cognee` for broad ingestion.")
A("- **Enterprise semantics:** an ontology layer (`auto-ontology`, `context-ontology-"
  "accelerator`) plus a catalog (`OpenMetadata`); manage the ontology with "
  "`open-ontologies`.")
A("- **Storage:** Postgres + `pgGraph` if you can; `FalkorDB` or Neo4j (`neo4j/mcp`) for "
  "heavy traversal; `oxigraph` for RDF.")
A("")

# --- Adjacent
A("## Adjacent (deliberately not listed)")
A("")
for name, why in ADJACENT:
    r = by_name.get(name)
    star = f" ({fmt_int(r['stars'])}★)" if r else ""
    A(f"- **{name}**{star} — {why}")
A("")

# --- Methodology
A("## Methodology & caveats")
A("")
A("- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics "
  "and graph structure. No API calls at generation time; fully reproducible.")
A("- **Selection**: keyword scan (knowledge graph / ontology / graphrag / graph database / "
  "rdf / sparql / code graph / semantic layer) over the starred set, then manual curation "
  "into layers. All tools were already in the collection; nothing was starred for this "
  "report. Graph-memory tools overlap the *Agent memory* guide by design.")
A("- **Task rankings** are judgement calls from each project's documentation as of "
  "2026-12, not head-to-head benchmarks.")
A("- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may "
  "lag GitHub's current state.")
A("")
A(f"<sub>Tools covered: {len(present)} · Snapshot: {gen}</sub>")

with open(OUT, "w") as f:
    f.write("\n".join(lines) + "\n")

# --- Sidecar meta (consumed by build_index.py) --------------------------------
top = by_stars(present)[:5]
write_meta(META_OUT, {
    "slug": SLUG,
    "title": TITLE,
    "file": f"{SLUG}.md",
    "category": "AI / RAG",
    "summary": (f"{len(present)} knowledge-graph and ontology tools ({fmt_int(total_stars)}★) "
                "in six layers — code graphs for coding agents, GraphRAG, graph memory, "
                "ontologies, graph databases and data catalogs — ranked per task."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in STAGE_ORDER},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/knowledge_graphs.py",
})

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
missing = warn_missing(sel_names, by_name)
