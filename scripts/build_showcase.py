#!/usr/bin/env python3
"""
Keep the landing page's hero sky current, and build the standalone showcase.

public/landing.html is the source of truth for the landing page: its copy is
edited by hand. This script never rewrites that copy. It does two things:

1. Refreshes the hero star field in public/landing.html (`var STARS = [...]`)
   from public/data/graph.json: the 900 highest-PageRank projects at their
   frozen simulation coordinates.
2. Writes docs/astrolab.html: the same page as one self-contained file, with
   every screenshot inlined as a data URI, the %COUNT% placeholders filled
   from the data, and site links made absolute. No external requests, so it
   survives a strict CSP and works offline.

Screenshots come from public/screenshots/ (docs/screenshots/ keeps the same
files for the README).

Run: python3 scripts/build_showcase.py
"""
import base64
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANDING = os.path.join(ROOT, "public/landing.html")
SHOTS = os.path.join(ROOT, "public/screenshots")
OUT = os.path.join(ROOT, "docs/astrolab.html")
SITE_URL = os.environ.get("SITE_URL", "https://star-astrolab.vercel.app").rstrip("/")


def star_field(graph):
    top = sorted(graph["nodes"], key=lambda n: -(n.get("pagerank") or 0))[:900]
    xs = [n["x"] for n in top]
    ys = [n["y"] for n in top]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    span = max(max(xs) - min(xs), max(ys) - min(ys)) or 1
    stars = [
        [round((n["x"] - cx) / span, 4),        # normalised -0.5…0.5
         round((n["y"] - cy) / span, 4),
         round(min(n.get("val") or 1, 9), 2),   # radius driver
         n.get("color") or "#888"]
        for n in top
    ]
    return json.dumps(stars, separators=(",", ":"))


def site_vars(graph, index):
    """Same values vite.config.js fills at build time (siteMeta)."""
    fmt = lambda n: f"{n:,}"
    stats = graph.get("stats") or {}
    reports = index["reports"] if isinstance(index, dict) else index
    nodes = stats.get("nodeCount", len(graph["nodes"]))
    return {
        "SITE_URL": SITE_URL,
        "NODES": fmt(nodes),
        "EDGES": fmt(stats.get("edgeCount", len(graph["links"]))),
        "COMMUNITIES": fmt(stats.get("communityCount", len(graph["communities"]))),
        "REPORTS": fmt(len(reports)),
        "REPORT_CATEGORIES": fmt(len({r.get("category") for r in reports})),
        "DATA_DATE": str(graph.get("computed_at") or "")[:10] or "the latest refresh",
        "DESCRIPTION": f"One developer's collection of {fmt(nodes)} free software projects, "
                       "mapped like a night sky.",
    }


def main():
    graph = json.load(open(os.path.join(ROOT, "public/data/graph.json")))
    index = json.load(open(os.path.join(ROOT, "public/reports/index.json")))

    html = open(LANDING, encoding="utf-8").read()
    html, n = re.subn(r"var STARS = \[.*?\];", lambda _: f"var STARS = {star_field(graph)};", html, count=1, flags=re.S)
    if n != 1:
        raise SystemExit(f"{LANDING}: no `var STARS = [...]` found; is this the landing page?")
    with open(LANDING, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Refreshed the hero sky in {LANDING}")

    v = site_vars(graph, index)
    doc = re.sub(r"%([A-Z_]+)%", lambda m: v.get(m.group(1), m.group(0)), html)

    def inline(m):
        path = os.path.join(SHOTS, m.group(1))
        if not os.path.exists(path):
            raise SystemExit(f"missing screenshot {path}")
        with open(path, "rb") as f:
            return 'src="data:image/jpeg;base64,' + base64.b64encode(f.read()).decode() + '"'
    doc = re.sub(r'src="/screenshots/([^"]+)"', inline, doc)
    doc = re.sub(r'<script[^>]*src="/_vercel/[^"]*"[^>]*></script>\n?', "", doc)  # analytics: site only
    doc = re.sub(r'<link rel="icon"[^>]*>\n?', "", doc)                          # no fetch for a favicon
    doc = re.sub(r'(href|src)="/(?!/)', rf'\1="{SITE_URL}/', doc)                  # /lab?tab=… → live site

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(doc)
    print(f"Wrote {OUT}  ({len(doc) / 1_000_000:.2f} MB, self-contained)")


if __name__ == "__main__":
    main()
