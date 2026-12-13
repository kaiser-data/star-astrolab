#!/usr/bin/env python3
"""
Generate a report on AI-made slides, documents and design in the starred-repos
dataset: design-agent workspaces, taste/design-system inputs for agents, slide
generators, Office files for agents, diagram/explainer skills and generative UI.

Written to double as article source material: it ends with an "article kit"
(headline findings computed from the data, plus caveats).

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/ai-design-and-slides.md   (+ reports/ai-design-and-slides.meta.json)

Run: python3 scripts/reports/ai_design_and_slides.py
"""
import os
from datetime import datetime, timezone

from lib import (
    fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
    load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "ai-design-and-slides"
TITLE = "Your Agent Makes the Deck — AI for Slides, Documents & Design"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

WORKSPACE = "Design-agent workspace"
TASTE = "Taste & design systems"
SLIDES = "Slides & decks"
OFFICE = "Office files for agents"
DIAGRAMS = "Diagrams & explainers"
GENUI = "Generative UI"

# Delivery form: how the tool reaches you. "skill" = installs into a coding
# agent (Claude Code, Codex, Cursor …); "app" = its own workspace/app/service;
# "library" = code you build on; "list" = a collection of files/prompts.
TAXONOMY = {
    # Design-agent workspaces: you describe, the agent designs
    "nexu-io/open-design": (WORKSPACE, "app",
        "Local-first, collaborative design-agent workspace: prototypes, sites, dashboards, decks, images and motion from one prompt, shared with a team."),
    "alchaincyf/huashu-design": (WORKSPACE, "skill",
        "HTML-native design skill: one sentence in, three of six candidate directions out — web, app prototypes, editable PPTX, infographics; 92 sample styles."),
    "lnkiai/m3e-canvas": (WORKSPACE, "app",
        "Sketch Material 3 Expressive screens in the browser, link and tap through them, then copy a prompt for your coding agent."),
    "shader-effects-inc/shaders": (WORKSPACE, "library",
        "Design WebGPU effects together with your agent, then ship them as components (npm `shaders`)."),

    # Taste: what keeps agent output from looking generated
    "VoltAgent/awesome-design-md": (TASTE, "list",
        "134 DESIGN.md files distilled from well-known brand design systems — drop one into a project and the agent builds a matching UI."),
    "miqdadbadjuber/anti-slop": (TASTE, "skill",
        "Rules that stop a coding agent producing generic AI-looking UI, text and code (`npx antislop-ai`)."),
    "erkamyaman/unslop-anything": (TASTE, "skill",
        "Agent skill that finds and fixes AI-looking UI and UX in an existing app."),
    "Manavarya09/design-extract": (TASTE, "library",
        "`designlang`: read any site's design system into DTCG tokens, Tailwind, Figma variables or shadcn — with an MCP server for your editor."),
    "GLips/Figma-Context-MCP": (TASTE, "library",
        "Framelink MCP: hands Figma layout data to a coding agent so it can implement a design in one shot."),

    # Slides and decks
    "presenton/presenton": (SLIDES, "app",
        "Open-source AI presentation generator with an API — the self-hosted answer to Gamma, Canva and Beautiful.ai."),
    "marp-team/marp": (SLIDES, "library",
        "Write slides in plain Markdown; the format agents already produce best."),
    "nicobailon/visual-explainer": (SLIDES, "skill",
        "Agent skill that turns terminal output, diffs and plans into styled HTML pages or slide decks."),

    # Office files for agents
    "iOfficeAI/OfficeCLI": (OFFICE, "library",
        "Single binary that lets agents read, edit and render Word, Excel and PowerPoint without Office — renders to HTML/PNG so the agent can look at its own work."),
    "genspark-ai/genoffice": (OFFICE, "app",
        "Open-source AI office suite — docs, sheets, slides, PDF, Markdown and HTML editors with a built-in agent."),
    "pymupdf/PyMuPDF": (OFFICE, "library",
        "Layout-aware PDF engine: extract, render and edit PDFs and Office files; the dependable last mile for exports."),

    # Diagrams and one-page explainers
    "tt-a1i/archify": (DIAGRAMS, "skill",
        "Turn an idea, plan or codebase into an interactive diagram or one-page answer — 10 diagram types, PR walkthroughs, story videos."),
    "cathrynlavery/diagram-design": (DIAGRAMS, "skill",
        "Editorial diagrams as one self-contained HTML + SVG file in your brand; 54 types, explicitly 'no Mermaid slop'."),
    "haydenschmitty/floorplan": (DIAGRAMS, "skill",
        "Claude or Codex reads your codebase and draws an interactive, plain-English map of it."),
    "likec4/likec4": (DIAGRAMS, "library",
        "Architecture-as-code: live diagrams generated from a model kept next to your code."),
    "obsidianmd/pele": (DIAGRAMS, "library",
        "Small, synchronous, dependency-free Mermaid-to-SVG renderer, themable with CSS variables."),

    # Generative UI: the agent's answer *is* an interface
    "vercel-labs/json-render": (GENUI, "library",
        "Vercel Labs' generative-UI framework: the model emits JSON, your component catalogue renders it."),
    "CopilotKit/CopilotKit": (GENUI, "library",
        "Frontend stack for agents and generative UI (React, Angular, mobile, Slack); makers of the AG-UI protocol."),
}

ORDER = [WORKSPACE, TASTE, SLIDES, OFFICE, DIAGRAMS, GENUI]

ADJACENT = [
    ("excalidraw/excalidraw", "hand-drawn whiteboard — covered in the *charting stack* report"),
    ("jgraph/drawio-desktop", "classic diagram editor — covered in the *charting stack* report"),
    ("microsoft/markitdown", "Office → Markdown for reading, not making — see *document extraction*"),
    ("python-openxml/python-docx", "Word files from Python — see *document extraction*; no push for months"),
    ("lemomo-ai/lemo-opuscar", "film styles for Claude Code — see *video creation*"),
    ("veedstudio/open-edit", "agent video pipeline that also makes slides — see *video creation*"),
    ("serenakeyitan/awesome-notebookLM-prompts", "NotebookLM slide prompts — a prompt list, no push in ~6 months"),
    ("officecli/officecli", "different project from iOfficeAI/OfficeCLI despite the name; 116★, no push in ~4 months"),
    ("meta/lexical", "text-editor framework — a building block, not AI design"),
    ("konvajs/konva", "canvas framework for editors and whiteboards — a building block, not AI design"),
]

FORM_LABEL = {"skill": "Agent skill", "app": "App / workspace",
              "library": "Library / tool", "list": "Collection"}

# ---- Load --------------------------------------------------------------------
cl, gr = load_data()
by_name, nodes_by_id, name_to_nodeid = index_maps(cl, gr)
node_for = make_node_for(nodes_by_id, name_to_nodeid)

sel_names = list(TAXONOMY.keys())
present = [n for n in sel_names if n in by_name]
sel_node_ids = {name_to_nodeid[n] for n in present if n in name_to_nodeid}
inter_edges = [l for l in gr["links"]
               if l["source"] in sel_node_ids and l["target"] in sel_node_ids]

gen = cl.get("generatedAt", "")
user = cl.get("username", "")
today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
total_stars = sum(by_name[n]["stars"] for n in present)

cats = {}
for n in present:
    cats.setdefault(TAXONOMY[n][0], []).append(n)


def stars(n):
    return by_name[n]["stars"]


def short(n):
    return f"`{n.split('/')[-1]}`"


def created_year(n):
    return (by_name[n].get("created_at") or "")[:4]


# ---- Headline numbers (feed both the summary and the article kit) ------------
form_stars = {}
for n in present:
    form_stars[TAXONOMY[n][1]] = form_stars.get(TAXONOMY[n][1], 0) + stars(n)
skill_names = [n for n in present if TAXONOMY[n][1] == "skill"]
skill_share = form_stars.get("skill", 0) / total_stars if total_stars else 0
new_2026 = [n for n in present if created_year(n) == "2026"]
new_share = sum(stars(n) for n in new_2026) / total_stars if total_stars else 0
html_out = [n for n in present
            if "html" in ((by_name[n].get("description") or "") + TAXONOMY[n][2]).lower()]
html_skills = [n for n in skill_names if n in html_out]
top3 = sorted(present, key=lambda x: -stars(x))[:3]

# ---- Build -------------------------------------------------------------------
lines = []
A = lines.append

A(f"# {TITLE}")
A("")
A(f"> Derived from **{user}**'s {fmt_int(cl['total'])} starred repos "
  f"(snapshot `{gen}`), cross-referenced with the repo-similarity graph "
  f"({fmt_int(len(gr['nodes']))} nodes / {fmt_int(len(gr['links']))} edges).")
A(">")
A(f"> Generated {today} by `scripts/reports/ai_design_and_slides.py` "
  f"(regenerate any time — no API cost).")
A("")

# --- Executive summary
A("## Executive summary")
A("")
A(f"- **{len(present)} tools** ({fmt_int(total_stars)}★ combined) that let an AI agent make the "
  f"things people actually look at — decks, documents, diagrams, UI mockups and full designs.")
A(f"- **{len(new_2026)} of {len(present)} were created in 2026** and hold "
  f"**{new_share:.0%} of the stars**. This field barely existed a year ago.")
A(f"- **Agent skills hold {skill_share:.0%} of the stars** ({len(skill_names)} repos: "
  + ", ".join(short(n) for n in sorted(skill_names, key=lambda x: -stars(x)))
  + f"). That is the largest single form, ahead of standalone apps ({form_stars.get('app', 0) / total_stars:.0%}): "
  "much of this design work now gets installed into Claude Code, Codex or Cursor.")
A(f"- **HTML is a common working format.** {len(html_skills)} of {len(skill_names)} skills name "
  "HTML as their output: they write one self-contained HTML/SVG file, and some export to PPTX at "
  "the end. Markdown (`marp`) and JSON (`json-render`) are the other formats agents write well.")
A("- **Taste is the bottleneck, not capability.** A whole category exists only to stop agent "
  "output looking generated: brand DESIGN.md files, anti-slop rules, design-token extractors.")
A("")
for c in ORDER:
    if cats.get(c):
        A(f"- **{c}** ({len(cats[c])}): "
          + ", ".join(short(x) for x in sorted(cats[c], key=lambda x: -stars(x))))
A("")

# --- Anatomy
A("## How an agent makes a visual — the anatomy")
A("")
A("| Step | What happens | Tools in your stars |")
A("|---|---|---|")
A("| **1. Give it taste** | Brand rules, tokens, examples of good design | "
  "`awesome-design-md`, `design-extract`, `Figma-Context-MCP`, `anti-slop` |")
A("| **2. Generate** | Prompt → HTML, Markdown, JSON or SVG | "
  "`open-design`, `huashu-design`, `archify`, `diagram-design`, `visual-explainer`, `presenton` |")
A("| **3. Look at it** | Render the result so the agent can see and fix it | "
  "`OfficeCLI` (renders docx/xlsx/pptx to PNG), `pele` (Mermaid → SVG) |")
A("| **4. Clean it up** | Remove the generated look | `unslop-anything`, `anti-slop` |")
A("| **5. Ship the file** | Export to the format the reader expects | "
  "`OfficeCLI`, `marp`, `PyMuPDF`, `genoffice` |")
A("| **Or: make it live** | The answer is an interface, not a file | `json-render`, `CopilotKit` |")
A("")

# --- Master comparison
A("## Master comparison")
A("")
A("Sorted by stars. `Form` says how the tool reaches you; `Health`/`Lifecycle` are the "
  "dataset's computed metrics; `Activity` combines days since push and 90-day commits.")
A("")
A("| Tool | Category | Form | Lang | License | ★ Stars | Lifecycle | Health | "
  "Activity | Last push | Age |")
A("|" + "---|" * 11)
for n in sorted(present, key=lambda x: -stars(x)):
    r = by_name[n]
    A("| [{name}]({url}) | {cat} | {form} | {lang} | {lic} | {st} | {lc} | {hs} | "
      "{act} | {push} | {age} |".format(
          name=n, url=r["url"], cat=TAXONOMY[n][0], form=FORM_LABEL[TAXONOMY[n][1]],
          lang=r.get("primary_language") or "—", lic=r.get("license") or "—",
          st=fmt_stars(r), lc=r.get("lifecycle_stage") or "—",
          hs=r.get("health_score") if r.get("health_score") is not None else "—",
          act=activity_label(r),
          push=days_to_human(r.get("days_since_push")) + " ago",
          age=days_to_human(r.get("age_days"))))
A("")

# --- Category deep dives
A("## By category")
A("")
cat_blurb = {
    WORKSPACE: "You describe the result; the agent designs it. Apps keep a canvas and a team in "
        "the loop, skills do the same inside the coding agent you already use.",
    TASTE: "Inputs that decide whether the output looks designed or generated. Cheap to adopt, "
        "and they improve every other tool in this report.",
    SLIDES: "From full generators with an API to Markdown slides an agent can write in one go.",
    OFFICE: "When the reader expects a .docx, .xlsx or .pptx. The key trick is rendering: an "
        "agent that can see its own slide can fix it.",
    DIAGRAMS: "The fastest-growing corner: skills that turn a plan or a codebase into a "
        "diagram or a one-page explainer.",
    GENUI: "Skip the file entirely: the model returns structured UI that your app renders live.",
}
for cat in ORDER:
    members = cats.get(cat) or []
    if not members:
        continue
    A(f"### {cat}")
    A("")
    A(f"_{cat_blurb[cat]}_")
    A("")
    for n in sorted(members, key=lambda x: -stars(x)):
        r = by_name[n]
        topics = ", ".join((r.get("topics") or [])[:8]) or "—"
        A(f"- **[{n}]({r['url']})** · {fmt_int(r['stars'])}★ · {FORM_LABEL[TAXONOMY[n][1]]} · "
          f"{r.get('primary_language') or '—'} · {r.get('lifecycle_stage', '—')}  ")
        A(f"  {TAXONOMY[n][2]}  ")
        A(f"  <sub>topics: {topics}</sub>")
    A("")

# --- Spotlight: skills beat apps
A("## Spotlight: design you install into your agent")
A("")
A("| Form | Repos | ★ combined | Share of stars |")
A("|---|---|---|---|")
for form in ("skill", "app", "library", "list"):
    ns = [n for n in present if TAXONOMY[n][1] == form]
    if ns:
        A(f"| {FORM_LABEL[form]} | {len(ns)} | {fmt_int(form_stars[form])} | "
          f"{form_stars[form] / total_stars:.0%} |")
A("")
A("A skill is a folder of instructions and templates that a coding agent loads on demand. "
  "It needs no server, no account and no new app, which is why three of the biggest newcomers "
  "here (`archify`, `diagram-design`, `huashu-design`) are skills. The trade-off: output quality "
  "depends on the model running the skill, and there is no shared canvas for a team.")
A("")

# --- Graph analysis
A("## Graph analysis — how they relate")
A("")
comm = {}
for n in present:
    nd = node_for(n)
    if nd is not None:
        comm.setdefault(nd.get("community"), []).append(n)
A(f"**Community clustering.** These {len(present)} tools span **{len(comm)} of the graph's "
  f"{len(gr['communities'])} communities** — the field is spread out, not one cluster yet.")
A("")
for c, names in sorted(comm.items(), key=lambda x: -len(x[1])):
    if len(names) >= 2:
        A(f"- **Community {c}** ({len(names)}): " + ", ".join(f"`{x}`" for x in names))
A("")
ranked = sorted([(node_for(n).get("pagerank", 0) if node_for(n) else 0, n) for n in present],
                key=lambda x: -x[0])
A("**Centrality (PageRank in the full graph)** — the most hub-like tools here:")
A("")
for pr, n in ranked[:8]:
    A(f"- `{n}` — PageRank {pr:.4f}")
A("")
A("**Direct links between these tools** (strongest similarity edges):")
A("")
if inter_edges:
    id_to_name = {v: k for k, v in name_to_nodeid.items()}
    for e in sorted(inter_edges, key=lambda x: -x["weight"])[:12]:
        a = id_to_name.get(e["source"], e["source"])
        b = id_to_name.get(e["target"], e["target"])
        why = "topics: " + ", ".join(e["shared_topics"][:4]) if e.get("shared_topics") else ""
        A(f"- `{a}` ⇄ `{b}` (w={e['weight']:.3f})" + (f" — {why}" if why else ""))
    if len(inter_edges) > 12:
        A(f"- …and {len(inter_edges) - 12} more.")
else:
    A("- _None._")
A("")

# --- Maintenance / risk
A("## Maintenance & risk signal")
A("")
A("Bus factor = commit concentration (1 = single-maintainer risk). Most of this field is "
  "months old: read `Lifecycle` and `Releases` before building on it.")
A("")
A("| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |")
A("|---|---|---|---|---|---|---|")
for n in sorted(present, key=lambda x: -(by_name[x].get("health_score") or 0)):
    r = by_name[n]
    tas = r.get("top_author_share")
    A("| {n} | {h} | {lc} | {act} | {bf} | {tas} | {rel} |".format(
        n=n, h=r.get("health_score", "—"), lc=r.get("lifecycle_stage", "—"),
        act=activity_label(r), bf=r.get("bus_factor", "—"),
        tas=f"{tas:.0%}" if isinstance(tas, (int, float)) else "—",
        rel=r.get("releases_total", "—")))
A("")
watch = [n for n in present if (by_name[n].get("lifecycle_stage") in ("Declining", "Abandoned"))]
if watch:
    A("**Watch:** " + ", ".join(f"`{n}` ({by_name[n]['lifecycle_stage']})" for n in watch)
      + " — still useful, but check for a maintained fork or alternative first.")
    A("")

# --- Selection guidance
A("## Which one should you use?")
A("")
A("| If you want… | Start with | Why |")
A("|---|---|---|")
guide = [
    ("A deck from a prompt, self-hosted", "`presenton/presenton`",
     "Full generator with templates and an API; a Gamma/Canva replacement you run yourself."),
    ("Slides your agent writes and you can diff", "`marp-team/marp`",
     "Plain Markdown in, PPTX/PDF/HTML out; reviewable in git."),
    ("A finished design from one sentence, inside Claude Code", "`alchaincyf/huashu-design`",
     "Proposes several directions, exports editable PPTX and infographics."),
    ("A team workspace for AI design", "`nexu-io/open-design`",
     "Shared canvas, feedback and iteration across many output types."),
    ("Diagrams that do not look like Mermaid defaults", "`cathrynlavery/diagram-design`",
     "54 diagram types as self-contained HTML + SVG in your brand."),
    ("To explain a plan or codebase to someone else", "`tt-a1i/archify` or `haydenschmitty/floorplan`",
     "Interactive diagrams and one-page answers; floorplan maps a codebase in plain English."),
    ("Real .docx/.xlsx/.pptx from an agent", "`iOfficeAI/OfficeCLI`",
     "Single binary, no Office install, renders to PNG so the agent can check its work."),
    ("Output that matches a brand", "`VoltAgent/awesome-design-md` + `Manavarya09/design-extract`",
     "Ready DESIGN.md files, or extract tokens from any site."),
    ("To stop the AI look", "`miqdadbadjuber/anti-slop` or `erkamyaman/unslop-anything`",
     "Rules up front, or a fix-up pass on an existing app."),
    ("Answers that render as live UI", "`vercel-labs/json-render` or `CopilotKit/CopilotKit`",
     "Model emits structured UI against your own component catalogue."),
]
for want, pick, why in guide:
    A(f"| {want} | {pick} | {why} |")
A("")

# --- Article kit
A("## Article kit")
A("")
A("Ready-made material for a post or article, computed from the same snapshot as the tables above.")
A("")
A("**Possible headlines**")
A("")
A("- Your agent makes the deck now")
A("- The design tool you install into your agent")
A("- The new bottleneck in AI design is taste")
A("")
A("**Five findings, with numbers**")
A("")
A(f"1. {len(present)} open-source tools in this space hold {fmt_int(total_stars)} GitHub stars; "
  f"{len(new_2026)} of them were created in 2026 and hold {new_share:.0%} of those stars.")
A(f"2. Agent skills are the largest form at {skill_share:.0%} of the stars, against "
  f"{form_stars.get('app', 0) / total_stars:.0%} for standalone apps. The three biggest repos are "
  + ", ".join(f"{short(n)} ({fmt_int(stars(n))}★)" for n in top3) + ".")
A(f"3. {len(html_skills)} of the {len(skill_names)} skills name HTML as their output format: "
  "for those, the agent designs a web page first and converts to Office or PDF only when a reader needs it.")
A(f"4. {len(cats.get(TASTE, []))} tools exist only to give agents taste (brand files, design "
  "tokens, anti-slop rules); the most-starred of them, "
  + (f"{short(max(cats[TASTE], key=stars))}, has {fmt_int(stars(max(cats[TASTE], key=stars)))}★."
     if cats.get(TASTE) else "none present."))
A("5. The missing piece is seeing: tools that render the result back to the agent "
  "(`OfficeCLI`'s render-to-PNG) close the loop that makes output usable without a human redo.")
A("")
A("**Caveats to state in the article**")
A("")
A("- Stars measure attention, not quality or usage; several of the biggest repos are under a "
  "year old.")
A("- This is one curated collection of starred repos, not a census of GitHub.")
A(f"- Numbers are from the `{gen[:10]}` snapshot and move weekly.")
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
A("- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; "
  "fully reproducible.")
A("- **Selection**: keyword scan (slide / presentation / pptx / office / design / diagram / "
  "figma / generative UI / DESIGN.md) over name, description and topics, then manual curation. "
  "Charting libraries, document *extraction* and video tools are routed to their own reports.")
A("- **Form** (skill / app / library / collection) is assigned by hand from each README.")
A("- **HTML count** matches 'html' in a skill's description or curated blurb — a lower "
  "bound, not a full audit.")
A("- Health, lifecycle and bus factor are precomputed at snapshot time and may lag GitHub.")
A("")
A(f"<sub>Tools covered: {len(present)} · Snapshot: {gen}</sub>")

with open(OUT, "w") as f:
    f.write("\n".join(lines) + "\n")

top = sorted(present, key=lambda x: -stars(x))[:5]
meta = {
    "slug": SLUG,
    "title": TITLE,
    "file": f"{SLUG}.md",
    "category": "AI / Apps",
    "summary": (f"{len(present)} tools ({fmt_int(total_stars)}★) that let agents make decks, "
                "documents, diagrams and designs — workspaces, taste inputs, slide generators, "
                "Office files, diagram skills and generative UI. Includes an article kit."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in ORDER},
    "top_tools": [{"name": n, "stars": stars(n)} for n in top],
    "snapshot": gen,
    "generated": today,
    "generator": "scripts/reports/ai_design_and_slides.py",
}
write_meta(META_OUT, meta)

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
warn_missing(sel_names, by_name)
