#!/usr/bin/env python3
"""
Build a self-contained "Tonight in your stars" overview page.

Sections:
  - Star of the day: picked client-side from a quality pool, seeded by the
    date, so the page shows a new repo each day without rebuilding. It is
    drawn in a small constellation of its nearest neighbours from graph.json.
  - Hidden gem of the week: healthy, active, under 1,000 stars, seeded by
    ISO week.
  - New in your stars: your last 7 days of stars, read live via `gh`.
  - Climbing: observed star gains between the two newest snapshots.
  - Guide of the week: one landscape report, seeded by ISO week.

Inputs: data/classified.json, public/data/graph.json, data/snapshots/*.json,
        public/data/agent-index.json, `gh` (optional, for live stars)
Output: reports/star-overview.html (gitignored)

Run: python3 scripts/star_overview.py [--no-live] [--open]
"""
import base64
import html
import json
import math
import os
import subprocess
import sys
from datetime import datetime, timedelta, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "reports/star-overview.html")
FONT_DIR = os.path.expanduser("~/.claude/skills/martin-uix/assets/fonts")
SITE = "https://star-astrolab.vercel.app"

NEIGHBOURS = 7


def load(path):
    with open(os.path.join(ROOT, path)) as f:
        return json.load(f)


def font(name):
    with open(os.path.join(FONT_DIR, name), "rb") as f:
        return "data:font/woff2;base64," + base64.b64encode(f.read()).decode()


def slim(r):
    return {
        "n": r["full_name"],
        "d": (r.get("description") or "").strip(),
        "s": r.get("stars", 0),
        "h": r.get("health_score"),
        "l": r.get("lifecycle_stage"),
        "lang": r.get("primary_language"),
        "push": r.get("days_since_push"),
        "age": r.get("age_days"),
        "t": (r.get("topics") or [])[:5],
    }


def live_stars(days=7):
    """Newest stars with starred_at, via gh. Returns [] when gh is unavailable."""
    try:
        out = subprocess.run(
            ["gh", "api", "-H", "Accept: application/vnd.github.star+json",
             "/user/starred?per_page=100&sort=created&direction=desc"],
            capture_output=True, text=True, timeout=60, check=True).stdout
    except (OSError, subprocess.SubprocessError):
        return []
    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    rows = []
    for item in json.loads(out):
        at = datetime.fromisoformat(item["starred_at"].replace("Z", "+00:00"))
        if at < cutoff:
            break
        repo = item["repo"]
        rows.append({
            "n": repo["full_name"],
            "d": (repo.get("description") or "").strip(),
            "s": repo.get("stargazers_count", 0),
            "lang": repo.get("language"),
            "at": item["starred_at"][:10],
        })
    return rows


def climbing(classified_by_name, limit=10):
    snaps = sorted(f for f in os.listdir(os.path.join(ROOT, "data/snapshots"))
                   if f.endswith(".json"))
    if len(snaps) < 2:
        return None, None, []
    new = load(f"data/snapshots/{snaps[-1]}")
    old = load(f"data/snapshots/{snaps[-2]}")
    rows = []
    for name, cur in new["repos"].items():
        prev = old["repos"].get(name)
        if not prev or name not in classified_by_name:
            continue
        gain = cur["stars"] - prev["stars"]
        if gain > 0:
            r = slim(classified_by_name[name])
            r["g"] = gain
            r["pct"] = round(100 * gain / max(prev["stars"], 1), 1)
            rows.append(r)
    rows.sort(key=lambda r: -r["g"])
    return old["date"], new["date"], rows[:limit]


def main():
    cl = load("data/classified.json")
    graph = load("public/data/graph.json")
    index = load("public/data/agent-index.json")
    repos = [r for r in cl["repos"] if not r.get("archived")]
    by_name = {r["full_name"]: r for r in repos}

    # Graph neighbours, strongest first.
    id_to_name = {n["id"]: n["full_name"] for n in graph["nodes"]}
    adj = {}
    for l in graph["links"]:
        a, b = id_to_name.get(l["source"]), id_to_name.get(l["target"])
        if not a or not b:
            continue
        adj.setdefault(a, []).append((l["weight"], b, l.get("shared_topics", [])))
        adj.setdefault(b, []).append((l["weight"], a, l.get("shared_topics", [])))

    def has_text(r):
        return len((r.get("description") or "").strip()) >= 25

    # Star of the day: established, alive, connected, described.
    pool = [r for r in repos
            if (r.get("health_score") or 0) >= 65 and r.get("stars", 0) >= 500
            and (r.get("days_since_push") or 999) <= 60 and has_text(r)
            and len(adj.get(r["full_name"], [])) >= 3]
    pool.sort(key=lambda r: r["full_name"].lower())
    day_pool = []
    for r in pool:
        item = slim(r)
        nb = sorted(adj[r["full_name"]], reverse=True)[:NEIGHBOURS]
        item["nb"] = [{"n": b, "w": round(w, 3), "s": by_name.get(b, {}).get("stars", 0),
                       "why": t[:2]} for w, b, t in nb if b in by_name]
        day_pool.append(item)

    # Hidden gem: healthy, active, small.
    gems = [slim(r) for r in repos
            if (r.get("health_score") or 0) >= 70 and 50 <= r.get("stars", 0) < 1000
            and (r.get("days_since_push") or 999) <= 30 and has_text(r)]
    gems.sort(key=lambda r: r["n"].lower())

    guides = [{"slug": g["slug"], "title": g["title"], "cat": g.get("category"),
               "sum": g.get("summary"), "n": g.get("tool_count")}
              for g in index.get("guides", [])]
    guides.sort(key=lambda g: g["slug"])

    since, until, climbers = climbing(by_name)
    new_stars = [] if "--no-live" in sys.argv else live_stars()

    data = {
        "built": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "total": len(cl["repos"]),
        "dataset": cl.get("generatedAt", "")[:10],
        "site": SITE,
        "pool": day_pool,
        "gems": gems,
        "guides": guides,
        "climb": {"since": since, "until": until, "rows": climbers},
        "fresh": new_stars,
    }

    with open(os.path.join(ROOT, "scripts/star_overview.template.html")) as f:
        page = f.read()
    page = (page
            .replace("{{FRAUNCES}}", font("fraunces-var.woff2"))
            .replace("{{PS400}}", font("public-sans-400.woff2"))
            .replace("{{PS600}}", font("public-sans-600.woff2"))
            .replace("{{MONO}}", font("plex-mono-400.woff2"))
            .replace("/*{{DATA}}*/null",
                     json.dumps(data, ensure_ascii=False).replace("</", "<\\/")))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        f.write(page)
    print(f"Wrote {OUT}: pool {len(day_pool)}, gems {len(gems)}, "
          f"new stars {len(new_stars)}, climbers {len(climbers)}, guides {len(guides)}")
    if "--open" in sys.argv:
        subprocess.run(["open", OUT])


if __name__ == "__main__":
    main()
