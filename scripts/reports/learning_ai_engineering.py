#!/usr/bin/env python3
"""
Generate a learning-path guide to AI engineering from the courses, books and
from-scratch repos in the starred-repos dataset: ML foundations, how LLMs work
inside, building with LLMs, agents, working with coding agents, and production
ML — with goal-based learning paths instead of tool rankings.

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/learning-ai-engineering.md   (+ reports/learning-ai-engineering.meta.json)

Run: python3 scripts/reports/learning_ai_engineering.py
"""
import os
from datetime import datetime, timezone

from lib import (fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
                 load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "learning-ai-engineering"
TITLE = "Learning AI Engineering — Courses, From-Scratch Repos & Learning Paths"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

FOUND = "ML & deep-learning foundations"
LLM = "How LLMs work, from scratch"
BUILD = "Building with LLMs"
AGENTS = "Agents"
CODING = "Working with coding agents"
PROD = "Production, MLOps & systems"

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # Foundations
    "microsoft/AI-For-Beginners": (FOUND, "Microsoft's 12-week, 24-lesson tour of AI: neural nets, vision, NLP, with notebooks. A gentle start."),
    "microsoft/ML-For-Beginners": (FOUND, "12 weeks, 26 lessons of classic machine learning (regression, classification, clustering) with quizzes."),
    "karpathy/micrograd": (FOUND, "A tiny autograd engine in ~100 lines: the clearest way to see how backpropagation really works."),
    "karpathy/nn-zero-to-hero": (FOUND, "Karpathy's video course from backprop to GPT, eight lectures with the code from each. Quiet since 2024, and the ideas haven't aged."),
    "labmlai/annotated_deep_learning_paper_implementations": (FOUND, "60+ deep-learning papers implemented in PyTorch with side-by-side notes — read a paper and its code together."),
    "jakevdp/PythonDataScienceHandbook": (FOUND, "The full Python Data Science Handbook (NumPy, pandas, Matplotlib, scikit-learn) as notebooks."),

    # How LLMs work, from scratch
    "rasbt/LLMs-from-scratch": (LLM, "Build a GPT-like model in PyTorch step by step — tokenizer, attention, pretraining, fine-tuning. The book's code."),
    "karpathy/build-nanogpt": (LLM, "Video + code lecture reproducing GPT-2 (124M) from an empty file."),
    "karpathy/nanoGPT": (LLM, "Compact GPT training code, widely read and forked. Its author now calls it deprecated and points to nanochat."),
    "karpathy/minbpe": (LLM, "Minimal, clean Byte-Pair-Encoding tokenizer — the piece of LLMs most people skip and later regret."),
    "karpathy/llm.c": (LLM, "LLM training in raw C/CUDA: what the frameworks do for you, made visible."),
    "karpathy/nanochat": (LLM, "A full ChatGPT-style pipeline (tokenizer, pretraining, fine-tuning, RL, chat). The README puts a GPT-2-level run at about $48 of GPU time."),
    "FareedKhan-dev/train-llm-from-scratch": (LLM, "Train a small LLM end to end, from downloading data to generating text."),
    "mlabonne/llm-course": (LLM, "Roadmaps and Colab notebooks covering LLM fundamentals, the LLM scientist and the LLM engineer tracks."),
    "HandsOnLLM/Hands-On-Large-Language-Models": (LLM, "Code for the O'Reilly book *Hands-On Large Language Models* — visual, practical explanations."),

    # Building with LLMs
    "microsoft/generative-ai-for-beginners": (BUILD, "21 lessons on building with generative AI: prompting, RAG, function calling, safety, app patterns."),
    "openai/openai-cookbook": (BUILD, "Official examples and guides for the OpenAI API; most patterns transfer to other providers."),
    "dair-ai/Prompt-Engineering-Guide": (BUILD, "The broad prompt-engineering reference: techniques, papers, notebooks."),
    "rohitg00/ai-engineering-from-scratch": (BUILD, "A long-form 'learn it, build it, ship it' AI-engineering curriculum."),
    "patchy631/ai-engineering-hub": (BUILD, "In-depth tutorials on LLMs, RAG and real-world agent applications."),
    "NirDiamant/RAG_Techniques": (BUILD, "Advanced RAG techniques, each as a runnable notebook — chunking, reranking, query rewriting, graph RAG."),
    "DataTalksClub/llm-zoomcamp": (BUILD, "Free 10-week course on real-world LLM applications: RAG, search, evaluation, monitoring."),

    # Agents
    "microsoft/ai-agents-for-beginners": (AGENTS, "18 lessons to start building AI agents: tools, planning, memory, multi-agent, production."),
    "huggingface/agents-course": (AGENTS, "Hugging Face's free agents course with certification, using smolagents, LangGraph and LlamaIndex."),
    "datawhalechina/hello-agents": (AGENTS, "Build agents from first principles to practice. Written in Chinese, with an English version in the repo."),
    "NirDiamant/GenAI_Agents": (AGENTS, "50+ agent tutorials and implementations, from simple to advanced."),
    "FareedKhan-dev/all-agentic-architectures": (AGENTS, "35 agent architectures (Reflexion, LATS, GraphRAG, MemGPT, Voyager…) implemented side by side."),
    "shareAI-lab/learn-claude-code": (AGENTS, "Build a nano Claude-Code-like agent harness yourself — 'bash is all you need'."),

    # Working with coding agents
    "luongnv89/claude-howto": (CODING, "Visual, example-driven guide to Claude Code from basics to advanced workflows."),
    "zebbern/claude-code-guide": (CODING, "Claude Code setup, commands, workflows, agents and skills in one guide."),

    # Production, MLOps & systems
    "GokuMohandas/Made-With-ML": (PROD, "Develop, deploy and iterate on production ML: design, data, training, serving, testing, CI/CD."),
    "NirDiamant/agents-towards-production": (PROD, "Code-first tutorials for production-grade GenAI agents: memory, tools, security, deployment, evaluation."),
    "DataTalksClub/mlops-zoomcamp": (PROD, "Free 9-week MLOps course: experiment tracking, orchestration, deployment, monitoring. Self-paced; no live cohort in 2026."),
    "DataTalksClub/data-engineering-zoomcamp": (PROD, "Free 9-week data-engineering course: the pipelines every ML system stands on."),
    "harvard-edge/cs249r_book": (PROD, "Harvard's *Machine Learning Systems* textbook: foundations, scaling, agentic and physical AI."),
}

ADJACENT = [
    ("Developer-Y/cs-video-courses", "a huge index of university CS video courses — a starting point, not a path"),
    ("prakhar1989/awesome-courses", "the same, for university CS courses; abandoned upstream"),
    ("aishwaryanr/awesome-generative-ai-guide", "a GenAI link hub and interview prep list"),
    ("multica-ai/andrej-karpathy-skills", "a CLAUDE.md derived from Karpathy's notes — agent configuration, not learning material"),
    ("karpathy/autoresearch", "agents running research on nanochat training — a research project built on the course material"),
    ("sebastianruder/NLP-progress", "state-of-the-art tracker for NLP tasks; abandoned, so the numbers are dated"),
]

STAGE_ORDER = [FOUND, LLM, BUILD, AGENTS, CODING, PROD]

# Teaching material that is complete as it stands: the concepts don't move, so
# "Abandoned" in the dataset is no reason to skip it. Others that go quiet do date.
TIMELESS = {
    "karpathy/micrograd", "karpathy/nn-zero-to-hero", "karpathy/build-nanogpt",
    "karpathy/minbpe", "karpathy/llm.c",
}

# Learning paths: (goal, [(repo, step note) x 1-3], advice)
TASK_RANKINGS = [
    ("Total beginner: what is AI and ML?",
     [("microsoft/AI-For-Beginners", "broad, gentle overview"),
      ("microsoft/ML-For-Beginners", "classic ML, hands-on"),
      ("microsoft/generative-ai-for-beginners", "then modern GenAI")],
     "Do the exercises; reading lessons without running code doesn't stick."),
    ("Understand neural networks from first principles",
     [("karpathy/micrograd", "backprop in 100 lines"),
      ("karpathy/nn-zero-to-hero", "the full video course"),
      ("labmlai/annotated_deep_learning_paper_implementations", "papers next to code")],
     "Rewrite micrograd yourself without looking; that's the test."),
    ("Understand how an LLM works inside",
     [("rasbt/LLMs-from-scratch", "the structured book path"),
      ("karpathy/build-nanogpt", "the 4-hour lecture"),
      ("karpathy/minbpe", "don't skip tokenization")],
     "Pick one of the first two and finish it; they cover the same ground."),
    ("Train a small LLM end to end",
     [("karpathy/nanochat", "full pipeline, under $100 of GPU"),
      ("FareedKhan-dev/train-llm-from-scratch", "simpler, step by step"),
      ("karpathy/llm.c", "if you want to see the raw C/CUDA")],
     "Rent the GPU by the hour; a small run teaches more than a big one you never start."),
    ("Build apps on LLM APIs",
     [("microsoft/generative-ai-for-beginners", "patterns + safety"),
      ("openai/openai-cookbook", "copyable examples"),
      ("DataTalksClub/llm-zoomcamp", "a guided cohort with homework")],
     "Learn evaluation early; it's what separates demos from products."),
    ("Get good at RAG",
     [("NirDiamant/RAG_Techniques", "every technique as a notebook"),
      ("patchy631/ai-engineering-hub", "end-to-end projects"),
      ("DataTalksClub/llm-zoomcamp", "search + evaluation fundamentals")],
     "Measure retrieval quality before tuning generation."),
    ("Build your first agents",
     [("microsoft/ai-agents-for-beginners", "structured lessons"),
      ("huggingface/agents-course", "hands-on, with certificate"),
      ("datawhalechina/hello-agents", "first principles (Chinese + English)")],
     "Start with one tool and one loop; multi-agent setups come later."),
    ("Learn agent design patterns in depth",
     [("FareedKhan-dev/all-agentic-architectures", "35 architectures side by side"),
      ("NirDiamant/GenAI_Agents", "50+ implementations"),
      ("NirDiamant/agents-towards-production", "what changes in production")],
     "Compare patterns on the same task; most differences only show under failure."),
    ("Understand how coding agents work",
     [("shareAI-lab/learn-claude-code", "build a nano Claude Code yourself")],
     "Once you've built the loop, prompts and tool design stop being magic."),
    ("Use Claude Code well, day to day",
     [("luongnv89/claude-howto", "visual, example-driven"),
      ("zebbern/claude-code-guide", "commands, skills, workflows")],
     "Then read the *Claude Code Superpowers* and *Agent Skills* guides on this site."),
    ("A structured LLM curriculum to follow for months",
     [("mlabonne/llm-course", "scientist + engineer tracks"),
      ("rohitg00/ai-engineering-from-scratch", "learn, build, ship"),
      ("HandsOnLLM/Hands-On-Large-Language-Models", "book-length, visual")],
     "Pick one and finish it; switching curricula is the common failure."),
    ("Ship ML to production",
     [("GokuMohandas/Made-With-ML", "the full production lifecycle"),
      ("DataTalksClub/mlops-zoomcamp", "MLOps tooling, self-paced"),
      ("harvard-edge/cs249r_book", "the systems textbook")],
     "Most production work is data and monitoring, not models."),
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


def short(repo):
    return f"`{repo.split('/')[-1]}`"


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
  f"`scripts/reports/learning_ai_engineering.py` (regenerate any time — no API cost).")
A("")

# --- Executive summary
A("## Executive summary")
A("")
A(f"- **{len(present)} courses, books and from-scratch repos** in your stars "
  f"(**{fmt_int(total_stars)}★** combined), in six stages:")
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): " + ", ".join(short(x) for x in by_stars(cats[c])))
A("- **Pick a goal, not a list.** Nobody needs all of these. Find your goal in the learning "
  "paths below, take the first pick and finish it before opening a second one.")
A("- **You can start in the middle.** To build products on LLM APIs, begin with "
  "`generative-ai-for-beginners` and come back to the maths when something puzzles you. To "
  "train or change models, begin with the foundations.")
A("- **Build the small version yourself once.** A 100-line autograd engine (`micrograd`), a "
  "tokenizer (`minbpe`) and an agent loop (`learn-claude-code`) show you what the frameworks "
  "do for you.")
A("- **Old is not the same as outdated.** Several of the best lectures here have had no commits "
  "for two years because the ideas they teach don't change. API and tooling courses are "
  "different: there, check the last push first.")
A("")

# --- Stage model
A("## The stages at a glance")
A("")
A("| Stage | Question it answers | Material in your stars |")
A("|---|---|---|")
stage_q = {
    FOUND: "How does a machine learn anything at all?",
    LLM: "What happens inside a language model?",
    BUILD: "How do I make something useful with one?",
    AGENTS: "How do I let a model use tools and act?",
    CODING: "How do I work well with an agent that writes code?",
    PROD: "How do I keep it running for real users?",
}
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"| **{c}** | {stage_q[c]} | " + ", ".join(short(x) for x in by_stars(cats[c])) + " |")
A("")

# --- Master comparison
A("## Master comparison")
A("")
A("Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; "
  "`Activity` is derived from days-since-push + 90-day commits.")
A("")
A("| Repo | Stage | Lang | License | ★ Stars | Lifecycle | Health | "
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

# --- Learning paths
A("## Learning paths: where to start for which goal")
A("")
A("Start with the first pick. The second and third are next steps or alternatives, as the "
  "notes say. Rows with fewer than three good options show a dash.")
A("")
A("| Goal | 🥇 First pick | 🥈 Second | 🥉 Third | Advice |")
A("|" + "---|" * 5)
for task, picks, evidence in TASK_RANKINGS:
    cells = [f"{short(repo)}: {note}" for repo, note in picks if repo in by_name]
    cells += ["—"] * (3 - len(cells))
    A(f"| **{task}** | {cells[0]} | {cells[1]} | {cells[2]} | {evidence} |")
A("")

# --- Category deep dives
A("## By stage")
A("")
cat_blurb = {
    FOUND: "Classic machine learning, neural networks and the Python tools around them. You need "
        "some Python; the maths can be learned along the way.",
    LLM: "Tokenizers, attention, pretraining and fine-tuning, built by hand in readable code.",
    BUILD: "Prompting, retrieval, evaluation and app patterns on top of models someone else trained.",
    AGENTS: "From one tool in a loop to multi-agent designs, including how a coding agent is built.",
    CODING: "Using Claude Code day to day. A short list, because the *Claude Code Superpowers* and "
        "*Agent Skills* guides go deeper.",
    PROD: "Data pipelines, deployment, monitoring and the systems underneath.",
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
A("## Spotlight: the from-scratch ladder")
A("")
A("Four small repos by Andrej Karpathy take you from one derivative to a model you can chat with.")
A("")
A("| Step | Repo | What you build | What you understand afterwards |")
A("|" + "---|" * 4)
A("| 1 | `micrograd` | An autograd engine in about 100 lines | How a network learns: "
  "backpropagation is the chain rule, applied many times |")
A("| 2 | `minbpe` | A tokenizer, up to matching GPT-4's | What a model actually reads, and why "
  "it struggles with spelling |")
A("| 3 | `build-nanogpt` | GPT-2 (124M) from an empty file | Attention and the training loop. "
  "About 1 hour and $10 of cloud GPU |")
A("| 4 | `nanochat` | The whole pipeline, ending in a chat | What turns a text predictor into an "
  "assistant. About 2 hours and $48 on an 8×H100 node |")
A("")
A("- **How to climb it:** watch or read a step, close it, then rebuild the core from memory. "
  "Steps 1 and 2 run on any laptop.")
A("- **Where the videos are:** `nn-zero-to-hero` links the lectures for steps 1 and 2; "
  "`build-nanogpt` links its own. Its commit history was kept step by step, so read it commit "
  "by commit.")
A("- **Prefer a book?** `LLMs-from-scratch` goes from tokenizer to fine-tuning at a steadier pace.")
A("- **Don't start with `nanoGPT`:** its author marked it deprecated in November 2025 and "
  "points to `nanochat`.")
A("")

# --- Graph analysis
A("## Graph analysis: how they relate")
A("")
comm = {}
for n in present:
    nd = node_for(n)
    if nd is not None:
        comm.setdefault(nd.get("community"), []).append(n)
A(f"**Community clustering.** These {len(present)} repos span "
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
A("**Direct links between repos in this report** (top similarity edges):")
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
A("Read this table differently from a tool comparison. You don't deploy a course, so a single "
  "author or a quiet repo is rarely a problem; what matters is whether the content still holds. "
  "Bus factor = commit concentration (1 = one main author, 0 = no commits in 90 days).")
A("")
A("| Repo | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |")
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
done = sorted(n for n in watch if n in TIMELESS)
dated = sorted(n for n in watch if n not in TIMELESS)


def quiet(names):
    return ", ".join(f"{short(n)} ({days_to_human(by_name[n].get('days_since_push'))} since push)"
                     for n in names)


if done:
    A("- **Finished, not broken:** " + quiet(done) + ". The dataset may call these Declining or "
      "Abandoned because nobody commits any more. They teach ideas that don't change, so use them "
      "as they are and expect to pin an old library version now and then.")
if dated:
    A("- **Still useful, but check the date:** " + quiet(dated) + ". Concepts hold; model names, "
      "prices, APIs and library versions may not.")
if watch:
    A("")

# --- Which one
A("## Which one should you use?")
A("")
A("- **New to all of this:** `AI-For-Beginners`, then `generative-ai-for-beginners`.")
A("- **A developer who wants to ship AI features:** `generative-ai-for-beginners`, then "
  "`llm-zoomcamp` for retrieval and evaluation, then `agents-towards-production`.")
A("- **Curious how it works inside:** `micrograd`, then `LLMs-from-scratch` or the ladder above.")
A("- **Here for agents:** `ai-agents-for-beginners`, then build your own loop with "
  "`learn-claude-code`.")
A("- **Running ML at work:** `Made-With-ML` for the lifecycle, `data-engineering-zoomcamp` for the "
  "pipelines, `cs249r_book` as the reference on the shelf.")
A("")
A("When you're ready to choose tools rather than courses, continue with the *RAG Tooling*, *LLM "
  "Evaluation Tooling* and *Ship & Operate It Yourself* guides on this site.")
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
A("- **Scope**: material that teaches, meaning courses, books with code and repos written to be "
  "read. Link lists and tools are left out. Selected from the starred set by keyword scan plus "
  "manual curation. Nothing was starred for this report, and good courses that live outside "
  "GitHub are missing.")
A("- **Learning paths** are judgement calls from each project's documentation, not measured "
  "learning outcomes. Stars measure popularity, not teaching quality.")
A("- **Costs, course formats and deprecation notes** come from the projects' own READMEs, read "
  "2026-12-07. GPU prices move; treat them as orders of magnitude.")
A("- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may "
  "lag GitHub's current state.")
A("")
A(f"<sub>Repos covered: {len(present)} · Snapshot: {gen}</sub>")

with open(OUT, "w") as f:
    f.write("\n".join(lines) + "\n")

# --- Sidecar meta (consumed by build_index.py) --------------------------------
top = by_stars(present)[:5]
write_meta(META_OUT, {
    "slug": SLUG,
    "title": TITLE,
    "file": f"{SLUG}.md",
    "category": "AI / Engineering",
    "summary": (f"{len(present)} courses, books and from-scratch repos ({fmt_int(total_stars)}★) "
                "for learning AI engineering — foundations, how LLMs work, building with LLMs, "
                "agents, coding agents and production — with a starting point for each goal."),
    # Lets the agent connector judge these as teaching material, not as dependencies.
    "learning": {n: "finished" if n in TIMELESS else "evolving" for n in present},
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in STAGE_ORDER},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/learning_ai_engineering.py",
})

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
missing = warn_missing(sel_names, by_name)
