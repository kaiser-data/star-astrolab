#!/usr/bin/env python3
"""
Generate a landscape report on browser automation for AI agents found in the
starred-repos dataset: browser engines and drivers, the agent control layer
(MCP servers / CLIs), LLM-driven browser agents, computer-use agents, scraping
and crawling for LLMs, stealth/anti-bot tooling, and AI-assisted testing —
with a layer model, per-task rankings and a decision guide.

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/browser-automation.md   (+ reports/browser-automation.meta.json)

Run: python3 scripts/reports/browser_automation.py
"""
import os
from datetime import datetime, timezone

from lib import (fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
                 load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "browser-automation"
TITLE = "Browser Automation for AI Agents — Landscape & Task Rankings"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

ENGINE = "Browser engine & driver"
CONTROL = "Agent control layer (MCP / CLI)"
AGENT = "LLM browser agent"
CUA = "Computer use (beyond the browser)"
SCRAPE = "Scraping & crawling for LLMs"
STEALTH = "Stealth & anti-bot"
TEST = "Testing & QA"

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # Engines & drivers: what actually renders the page
    "microsoft/playwright": (ENGINE, "The reference automation driver: Chromium, Firefox and WebKit from one API, auto-waiting, tracing. Most agent tools sit on top of it."),
    "lightpanda-io/browser": (ENGINE, "A new headless browser written in Zig, not a Chromium fork; claims ~9× faster and ~16× lighter than headless Chrome on crawls. CDP-compatible."),
    "h4ckf0r0day/obscura": (ENGINE, "Rust headless engine with V8 and a CDP endpoint for Puppeteer/Playwright, aimed at scraping and agents; screenshots, screencasts, PDF export."),
    "lexmount/moli": (ENGINE, "Rust headless browser for agents built 'structure first, pixels on demand' — serves the page as structure and renders only when asked."),

    # Agent control layer: how an agent drives a browser
    "microsoft/playwright-mcp": (CONTROL, "Official Playwright MCP server: the agent acts on the accessibility tree, not screenshots — fast, deterministic, no vision model needed."),
    "ChromeDevTools/chrome-devtools-mcp": (CONTROL, "Chrome DevTools for coding agents: performance traces, network, console and DOM — the debugging view of a page, over MCP."),
    "vercel-labs/agent-browser": (CONTROL, "Native Rust CLI: `snapshot` returns the page as compact text with element refs, then the agent acts one command at a time from the shell."),
    "jackwener/OpenCLI": (CONTROL, "Turns websites into deterministic CLIs via adapters, and runs browser automation on your logged-in Chrome; ships agent skills."),
    "SawyerHood/dev-browser": (CONTROL, "Claude skill: the agent drives Chrome with short Puppeteer scripts; pages persist between calls, snapshots give stable element refs."),
    "pinchtab/pinchtab": (CONTROL, "Small Go HTTP server/daemon giving agents token-efficient control of Chrome, with multi-instance orchestration and stealth options."),
    "hangwin/mcp-chrome": (CONTROL, "Chrome-extension MCP server exposing your real, logged-in browser to an agent."),

    # LLM-driven browser agents: give it a goal, it plans the clicks
    "browser-use/browser-use": (AGENT, "The default open browser-agent library: an LLM reads the page and acts, Python-first, with a hosted cloud and an 'ultrafast' numbered-element mode."),
    "browserbase/stagehand": (AGENT, "TypeScript SDK mixing code and natural language: `act`, `extract`, `observe` on top of Playwright, so you script the stable parts and let the LLM do the rest."),
    "Skyvern-AI/skyvern": (AGENT, "Workflow automation for browser tasks (forms, portals, procurement) using vision + LLMs, with a workflow builder."),
    "nanobrowser/nanobrowser": (AGENT, "Chrome extension running a multi-agent web automator inside your real, logged-in browser; bring your own model key."),
    "browseros-ai/BrowserOS": (AGENT, "A Chromium-based browser built for agents: connects Claude Code, Codex, Cursor and others to your logged-in sessions."),
    "browser-use/web-ui": (AGENT, "Gradio web UI around browser-use for running an agent in a browser without code."),
    "microsoft/magentic-ui": (AGENT, "Microsoft research prototype of a human-in-the-loop web agent that works across the browser and local files."),

    # Computer use: when the task leaves the browser
    "trycua/cua": (CUA, "Open infrastructure for computer-use agents: cross-OS sandboxes (macOS/Linux/Windows VMs), drivers and benchmarks."),
    "simular-ai/Agent-S": (CUA, "Open computer-use agent framework that operates whole desktops through screenshots and actions."),
    "microsoft/fara": (CUA, "Microsoft's small computer-use agent models (Fara) for acting on screens directly."),

    # Scraping & crawling for LLMs
    "firecrawl/firecrawl": (SCRAPE, "Turn websites into LLM-ready markdown/JSON: crawl, scrape, search and extract via API or self-hosted; the most-adopted option."),
    "unclecode/crawl4ai": (SCRAPE, "Open-source, LLM-friendly crawler and scraper in Python: async, markdown output, extraction strategies; also a hosted API."),
    "D4Vinci/Scrapling": (SCRAPE, "Python scraping framework from single requests to full crawls, with adaptive selectors that survive site changes and built-in stealth fetchers."),
    "apify/crawlee": (SCRAPE, "Node.js crawling and browser-automation library (Playwright/Puppeteer/HTTP) with queues, retries, proxy rotation and storage."),
    "ScrapeGraphAI/Scrapegraph-ai": (SCRAPE, "Describe what you want, an LLM builds the scraping pipeline as a graph; good for one-off structured extraction."),
    "apify/apify-mcp-server": (SCRAPE, "MCP server exposing Apify's thousands of ready-made scrapers (social media, search, maps) to agents."),
    "Anakin-Inc/anakin": (SCRAPE, "Open-source scraping API that turns pages into markdown or structured JSON, with anti-detection."),

    # Stealth & anti-bot
    "CloakHQ/CloakBrowser": (STEALTH, "Chromium with fingerprints patched at the C++ source level and `humanize` input; a drop-in Playwright/Puppeteer replacement that passes common bot checks."),
    "FlareSolverr/FlareSolverr": (STEALTH, "Proxy server that solves Cloudflare's browser challenge with a real browser and hands back the cookies."),

    # Testing & QA
    "cypress-io/cypress": (TEST, "Established end-to-end testing for anything in a browser; the incumbent the AI test tools are compared against."),
    "antiwork/shortest": (TEST, "QA tests written in natural language and executed by an AI agent on Playwright."),
    "TestSprite/testsprite-cli": (TEST, "AI-generated and AI-run automated tests from the terminal (the CLI for TestSprite's hosted service)."),
}

ADJACENT = [
    ("browser-use/jev-ultrafast", "merged into browser-use as its 'ultrafast' mode; the repo stays up as the original experiment"),
    ("imputnet/helium", "a privacy-focused browser for *people*, not an automation tool"),
    ("atlas-engineer/nyxt", "a programmable hacker's browser for people, not an agent runtime"),
    ("assafelovic/gpt-researcher", "deep-research agent that *uses* scraping; covered as a research agent, not a browser tool"),
    ("firecrawl/open-lovable", "clones websites into React apps — a firecrawl demo, not automation"),
    ("proxifly/free-proxy-list", "a free proxy list; free proxies are slow, unreliable and often logged — not recommended"),
]

STAGE_ORDER = [ENGINE, CONTROL, AGENT, CUA, SCRAPE, STEALTH, TEST]

# Task-ranked picks: (task, [(repo, note) x 1-3], evidence)
TASK_RANKINGS = [
    ("Let a coding agent (Claude Code, Codex) use a browser",
     [("microsoft/playwright-mcp", "accessibility tree, deterministic, official"),
      ("vercel-labs/agent-browser", "shell-native, compact snapshots, cheap in tokens"),
      ("SawyerHood/dev-browser", "persistent pages via short scripts")],
     "Structured page snapshots beat screenshots on speed and token cost; use vision only when the DOM lies."),
    ("Debug a web app you are building",
     [("ChromeDevTools/chrome-devtools-mcp", "traces, network and console for the agent"),
      ("microsoft/playwright-mcp", "reproduce the user flow"),
      ("microsoft/playwright", "turn the fix into a regression test")],
     "Debugging needs DevTools data (network, perf), which plain automation servers don't expose."),
    ("Automate a goal on sites you don't control (\"book, fill, buy\")",
     [("browser-use/browser-use", "most-adopted agent loop, any model"),
      ("browserbase/stagehand", "code for the stable steps, LLM for the rest"),
      ("Skyvern-AI/skyvern", "workflow builder for repeated portal tasks")],
     "Hybrid (script + LLM) is more reliable than letting the model plan every click."),
    ("Act inside your real, logged-in browser",
     [("jackwener/OpenCLI", "your Chrome session, plus site adapters"),
      ("nanobrowser/nanobrowser", "extension-based, multi-agent"),
      ("browseros-ai/BrowserOS", "an agent-ready Chromium with your profile")],
     "Your cookies mean your accounts: give the agent a separate profile and confirm irreversible actions yourself."),
    ("Turn websites into clean markdown for RAG",
     [("firecrawl/firecrawl", "most complete: crawl, scrape, extract, search"),
      ("unclecode/crawl4ai", "fully open-source, self-hosted Python"),
      ("D4Vinci/Scrapling", "adaptive selectors when layouts change")],
     "Respect robots.txt and terms of service; cache aggressively so you fetch each page once."),
    ("Large crawls you run yourself",
     [("apify/crawlee", "queues, retries, proxy rotation built in (Node)"),
      ("D4Vinci/Scrapling", "Python, from one request to full crawls"),
      ("lightpanda-io/browser", "a much lighter headless browser for JS pages")],
     "At scale the browser is the cost: render only pages that need JavaScript, fetch the rest over HTTP."),
    ("One-off structured extraction by description",
     [("ScrapeGraphAI/Scrapegraph-ai", "describe the fields, get JSON"),
      ("browserbase/stagehand", "`extract` with a schema"),
      ("firecrawl/firecrawl", "extract endpoint")],
     "LLM extraction is slow and costly per page; fine for dozens of pages, not millions."),
    ("Tasks that leave the browser (desktop apps, OS dialogs)",
     [("trycua/cua", "sandboxed VMs across macOS/Linux/Windows"),
      ("simular-ai/Agent-S", "open desktop agent framework"),
      ("microsoft/fara", "small computer-use models")],
     "Run computer-use agents in a VM, never on your own desktop with your accounts."),
    ("Ready-made scrapers for social, search and maps",
     [("apify/apify-mcp-server", "thousands of maintained scrapers over MCP")],
     "Maintained scrapers beat hand-rolled ones on sites that change weekly; check each site's terms."),
    ("Sites that block automation",
     [("CloakHQ/CloakBrowser", "source-level fingerprint patches, Playwright drop-in"),
      ("D4Vinci/Scrapling", "stealth fetchers built in"),
      ("FlareSolverr/FlareSolverr", "Cloudflare challenge only")],
     "Only on sites you are allowed to automate. Bypassing a block can break terms or law; ask the site for API access first."),
    ("Fast, cheap headless rendering for agents",
     [("lightpanda-io/browser", "Zig engine, vendor-reported 9× faster / 16× lighter"),
      ("h4ckf0r0day/obscura", "Rust + V8 with a CDP endpoint"),
      ("lexmount/moli", "structure-first Rust browser")],
     "New engines are less compatible than Chromium; keep Playwright on Chromium as the fallback."),
    ("End-to-end tests for your own app",
     [("microsoft/playwright", "the default, with tracing and codegen"),
      ("cypress-io/cypress", "mature, great developer experience"),
      ("antiwork/shortest", "tests written in plain English")],
     "Use AI to write and repair tests; keep the tests themselves deterministic."),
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


# Repo names that say nothing on their own ("browser", "web-ui").
DISPLAY = {"lightpanda-io/browser": "lightpanda", "browser-use/web-ui": "browser-use/web-ui"}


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
  f"`scripts/reports/browser_automation.py` (regenerate any time — no API cost).")
A("")

# --- Executive summary
lead_agent = by_stars(cats.get(AGENT, []))[:1]
lead_scrape = by_stars(cats.get(SCRAPE, []))[:1]
A("## Executive summary")
A("")
A(f"- **{len(present)} tools** in your stars (**{fmt_int(total_stars)}★** combined), in seven layers:")
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): " + ", ".join(short(x) for x in by_stars(cats[c])))
A("- **The big shift: agents read pages as structure, not pixels.** Playwright MCP, "
  "`agent-browser` and `dev-browser` hand the model an accessibility-tree snapshot with "
  "stable element refs. That is faster, cheaper and more deterministic than screenshot + "
  "vision, which is now the fallback for canvas-heavy or deceptive pages.")
A("- **Pick the layer before the tool.** Driving a browser from a coding agent, letting an "
  "LLM pursue a goal on someone else's site, and feeding web pages into RAG are three "
  "different problems with different winners — see the task rankings.")
if lead_agent and lead_scrape:
    A(f"- **Defaults:** {short(lead_agent[0])} for goal-driven browser agents, "
      f"{short(lead_scrape[0])} for turning sites into LLM-ready text, and Playwright "
      "underneath almost everything.")
A("- **New engines are arriving:** `lightpanda` (Zig), `obscura` and `moli` (Rust) rebuild "
  "the headless browser for agents instead of forking Chromium. Promising on speed and "
  "memory; compatibility is the open question.")
A("- **Be careful with your own sessions and with other people's sites.** Agents in your "
  "logged-in browser act as you. Stealth and anti-bot tools are listed for completeness: "
  "use them only where automation is allowed.")
A("")

# --- Layer model
A("## The layers at a glance")
A("")
A("| Layer | Question it answers | Tools in your stars |")
A("|---|---|---|")
layer_q = {
    ENGINE: "What renders the page?",
    CONTROL: "How does *my* agent drive a browser?",
    AGENT: "Can an LLM pursue a goal on a site by itself?",
    CUA: "What if the task leaves the browser?",
    SCRAPE: "How do I get web content into my LLM?",
    STEALTH: "What if the site blocks automation?",
    TEST: "How do I test my own web app?",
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
    ENGINE: "The browser itself. Chromium via Playwright is the safe default; the new "
        "agent-native engines trade compatibility for speed and memory.",
    CONTROL: "The interface between an agent and a browser: MCP servers, CLIs and skills. "
        "Most return a structured snapshot so the model acts on element refs, not pixels.",
    AGENT: "Give it a goal; an LLM plans and performs the clicks. Powerful on sites you "
        "don't control, but slower and less predictable than a script.",
    CUA: "Computer-use agents operate whole desktops. Needed when the task crosses apps; "
        "always run them in a sandboxed VM.",
    SCRAPE: "Getting web content into LLMs: crawl, render if needed, convert to markdown or "
        "JSON. The workhorse layer behind RAG and research agents.",
    STEALTH: "Tools that make automation look like a person. Legitimate for testing your own "
        "defences or allowed automation; check terms before using them anywhere else.",
    TEST: "Testing your own app. AI helps write and repair tests; deterministic runners "
        "still execute them.",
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
A("## Spotlight: snapshots, not screenshots")
A("")
A("How an agent *sees* the page decides cost and reliability more than which model drives it:")
A("")
A("- **Accessibility-tree snapshot** (`playwright-mcp`, `agent-browser`, `dev-browser`): "
  "the page as a compact list of roles, names and refs. A few thousand tokens, no vision "
  "model, and the same ref clicks the same element every time.")
A("- **Numbered elements** (`browser-use` ultrafast mode): interactive elements get "
  "indices the model picks from. Very fast; depends on good element detection.")
A("- **Screenshots + vision** (`skyvern`, computer-use agents): works on canvas, PDFs and "
  "anything without a usable DOM, but costs more tokens and misclicks more.")
A("- **Rule of thumb:** start with snapshots, add vision only for the pages where the DOM "
  "doesn't describe what the user sees.")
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
A("- **Your coding agent needs a browser:** `playwright-mcp`; `agent-browser` if you live "
  "in the shell; `chrome-devtools-mcp` when you're debugging.")
A("- **An LLM should get something done on a website:** `browser-use`, or `stagehand` when "
  "you can script most of the flow.")
A("- **Web content into RAG:** `firecrawl` (or `crawl4ai` fully self-hosted); `crawlee` "
  "for large crawls you operate.")
A("- **Beyond the browser:** `cua` sandboxes with `Agent-S`.")
A("- **Testing your own app:** Playwright, with AI writing and repairing the tests.")
A("- **Always:** a separate browser profile for agents, a human confirmation before "
  "anything irreversible, and the site's terms before scraping or bypassing a block.")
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
A("- **Selection**: keyword scan (browser / playwright / puppeteer / scrape / crawl / "
  "headless / computer-use / cdp / anti-detect) over the starred set, then manual "
  "curation into layers. All tools were already in the collection; nothing was starred "
  "for this report.")
A("- **Task rankings** are judgement calls from each project's documentation as of "
  "2026-12, not head-to-head benchmarks. Speed and detection-bypass claims "
  "(`lightpanda`, `CloakBrowser`) are vendor-reported.")
A("- **Responsible use**: automating sites you don't own can breach their terms or the "
  "law (and CAPTCHAs exist to stop it). This report lists stealth tools for completeness, "
  "not as a recommendation.")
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
    "category": "AI / Agents",
    "summary": (f"{len(present)} browser-automation tools ({fmt_int(total_stars)}★) for AI "
                "agents, in seven layers — engines, MCP/CLI control, LLM browser agents, "
                "computer use, scraping for LLMs, anti-bot and testing — ranked per task."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in STAGE_ORDER},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/browser_automation.py",
})

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
missing = warn_missing(sel_names, by_name)
