#!/usr/bin/env python3
"""
Generate a landscape report on shipping and operating software yourself, from a
small team's point of view, found in the starred-repos dataset: containers and
local dev, Kubernetes and GitOps, CI / infrastructure-as-code / dependency
upkeep, serving and server management, observability, product analytics and
AI for operations — with a layer model, per-task rankings and a decision guide.

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/ship-and-operate.md   (+ reports/ship-and-operate.meta.json)

Run: python3 scripts/reports/ship_and_operate.py
"""
import os
from datetime import datetime, timezone

from lib import (fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
                 load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "ship-and-operate"
TITLE = "Ship & Operate It Yourself — DevOps for Small Teams, Landscape & Task Rankings"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

CONT = "Containers & local dev"
K8S = "Kubernetes & GitOps"
CI = "CI, IaC & dependency upkeep"
SERVE = "Serving & server management"
OBS = "Observability"
PRODUCT = "Product analytics"
AIOPS = "AI for operations"

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # Containers & local dev
    "moby/moby": (CONT, "The open-source core of Docker: build and run containers. Everything else in this guide assumes it."),
    "docker/compose": (CONT, "Define a multi-container app in one YAML file and run it with one command — the right size for most small deployments."),
    "docker/awesome-compose": (CONT, "Official sample Compose setups for common stacks; start from one instead of a blank file."),
    "wagoodman/dive": (CONT, "Explore an image layer by layer to find what bloats it and what you shipped by accident."),
    "floci-io/floci": (CONT, "Free local emulator for AWS services, so infrastructure code and tests run without a cloud account."),

    # Kubernetes & GitOps
    "kubernetes/kubernetes": (K8S, "The container orchestrator. Powerful, and usually more than a small team needs on day one."),
    "helm/helm": (K8S, "Package manager for Kubernetes: install and upgrade apps from versioned charts."),
    "argoproj/argo-cd": (K8S, "GitOps for Kubernetes: the cluster continuously syncs to what's in git, with drift detection and rollback."),
    "crossplane/crossplane": (K8S, "Manage cloud resources as Kubernetes objects — infrastructure through the same API as your apps."),
    "stefanprodan/podinfo": (K8S, "Small reference microservice for testing Kubernetes setups, probes and deploy pipelines."),

    # CI, IaC & dependency upkeep
    "nektos/act": (CI, "Run GitHub Actions locally: debug a workflow in seconds instead of push-and-wait."),
    "hashicorp/terraform": (CI, "Declarative infrastructure as code across clouds; plan before apply. (Note the BSL licence change; OpenTofu is the open fork.)"),
    "dagger/dagger": (CI, "Write CI pipelines as code that runs the same locally and in any CI system."),
    "harness/harness": (CI, "Self-hosted developer platform: git hosting, CI/CD pipelines and artifact registry in one."),
    "renovatebot/renovate": (CI, "Automated dependency update PRs across languages, with grouping and schedules — the cheapest security habit there is."),

    # Serving & server management
    "traefik/traefik": (SERVE, "Reverse proxy that discovers containers and gets TLS certificates automatically."),
    "1Panel-dev/1Panel": (SERVE, "Web panel to manage a Linux server: apps, sites, databases, backups and certificates."),
    "tailscale/tailscale": (SERVE, "Private network between your machines; reach admin UIs and databases without exposing them."),
    "cloudflare/cloudflared": (SERVE, "Publish a service through an outbound Cloudflare Tunnel — no open inbound ports, no public IP needed."),
    "hashicorp/consul": (SERVE, "Service discovery, health checks and service mesh for multi-service setups."),

    # Observability
    "prometheus/prometheus": (OBS, "The metrics standard: scrape, store and alert on time series."),
    "grafana/grafana": (OBS, "Dashboards and alerting over metrics, logs and traces from almost any source."),
    "grafana/loki": (OBS, "Log aggregation 'like Prometheus, but for logs' — indexes labels, not full text, so it stays cheap."),
    "jaegertracing/jaeger": (OBS, "Distributed tracing: follow one request across services to find where time goes."),
    "influxdata/influxdb": (OBS, "Time-series database for metrics, events and IoT data."),
    "ClickHouse/ClickStack": (OBS, "Open observability stack on ClickHouse unifying logs, metrics, traces and session replay."),
    "cortexproject/cortex": (OBS, "Horizontally scalable, multi-tenant long-term storage for Prometheus."),
    "nicolargo/glances": (OBS, "A better `top`: one-screen system monitor for a server, with a web mode and exporters."),
    "openlit/openlit": (OBS, "OpenTelemetry-native observability for LLM apps and agents: traces, cost and evaluations."),

    # Product analytics
    "PostHog/posthog": (PRODUCT, "Product analytics, session replay, feature flags and experiments in one self-hostable platform."),
    "umami-software/umami": (PRODUCT, "Privacy-first, cookie-free web analytics; simple to self-host."),

    # AI for operations
    "Tracer-Cloud/opensre": (AIOPS, "Open-source agent for CI/CD reliability: investigates failing pipelines and incidents."),
    "chaterm/Chaterm": (AIOPS, "AI terminal for cloud and infrastructure management: deploy, troubleshoot and operate with an assistant."),
}

ADJACENT = [
    ("bregman-arie/devops-exercises", "interview-style exercises across the whole field — learning material, not a tool"),
    ("kelseyhightower/kubernetes-the-hard-way", "the classic way to *learn* Kubernetes internals; abandoned upstream and not for production"),
    ("awesome-selfhosted/awesome-selfhosted", "the directory of self-hostable apps — what to run, not how to run it"),
    ("mikeroyal/Self-Hosting-Guide", "broad self-hosting reading list; abandoned upstream"),
    ("nilbuild/developer-roadmap", "learning roadmaps, not tooling"),
]

STAGE_ORDER = [CONT, K8S, CI, SERVE, OBS, PRODUCT, AIOPS]

TASK_RANKINGS = [
    ("Deploy a small app on one server",
     [("docker/compose", "one file, one command"),
      ("traefik/traefik", "automatic routing + TLS"),
      ("1Panel-dev/1Panel", "if you want a web UI for the server")],
     "Compose on one VM covers most small products; add Kubernetes when you truly need many nodes."),
    ("Debug CI without push-and-wait",
     [("nektos/act", "run GitHub Actions locally"),
      ("dagger/dagger", "pipelines that run the same everywhere")],
     "Local CI runs catch most workflow mistakes in seconds."),
    ("Keep dependencies current without effort",
     [("renovatebot/renovate", "automated, grouped update PRs")],
     "Merge patch updates automatically once tests pass; review the majors."),
    ("Infrastructure as code",
     [("hashicorp/terraform", "the default, many providers"),
      ("crossplane/crossplane", "if you already live in Kubernetes"),
      ("floci-io/floci", "test it locally against emulated AWS")],
     "Always `plan` before `apply`, and keep state remote and locked."),
    ("Run on Kubernetes with git as the source of truth",
     [("argoproj/argo-cd", "GitOps sync, drift detection, rollback"),
      ("helm/helm", "package your app as a chart"),
      ("stefanprodan/podinfo", "test the pipeline with a known-good app")],
     "GitOps makes rollbacks a revert; manual `kubectl apply` makes them archaeology."),
    ("Expose a service safely",
     [("cloudflare/cloudflared", "outbound tunnel, no open ports"),
      ("tailscale/tailscale", "private access for admin tools"),
      ("traefik/traefik", "TLS and routing at the edge")],
     "Admin UIs and databases should never be on the public internet."),
    ("Metrics, dashboards and alerts",
     [("prometheus/prometheus", "the metrics standard"),
      ("grafana/grafana", "dashboards + alerting"),
      ("nicolargo/glances", "single server, zero setup")],
     "Alert on symptoms users feel (errors, latency), not on every CPU spike."),
    ("Logs and traces",
     [("grafana/loki", "cheap log aggregation"),
      ("jaegertracing/jaeger", "distributed tracing"),
      ("ClickHouse/ClickStack", "logs + metrics + traces in one store")],
     "Instrument with OpenTelemetry so you can switch backends later."),
    ("Observe an LLM app or agent in production",
     [("openlit/openlit", "OTel-native traces, cost, evals")],
     "Track cost and latency per request from day one; LLM bills surprise people."),
    ("Understand how users use the product",
     [("PostHog/posthog", "analytics, replay, flags, experiments"),
      ("umami-software/umami", "privacy-first page analytics")],
     "Prefer cookie-free analytics where it is enough; it avoids consent banners."),
    ("Find out why a pipeline or deploy broke",
     [("Tracer-Cloud/opensre", "agent investigates CI/CD failures"),
      ("chaterm/Chaterm", "AI-assisted terminal for infra work")],
     "Let the agent investigate; keep a human approving anything it changes."),
    ("Slim down a container image",
     [("wagoodman/dive", "see what each layer adds")],
     "Smaller images deploy faster and carry fewer vulnerabilities."),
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


DISPLAY = {"moby/moby": "moby (Docker)", "docker/compose": "docker compose", "harness/harness": "harness"}  # ambiguous repo names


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
  f"`scripts/reports/ship_and_operate.py` (regenerate any time — no API cost).")
A("")

# --- Executive summary
A("## Executive summary")
A("")
A(f"- **{len(present)} tools** in your stars (**{fmt_int(total_stars)}★** combined), in seven layers:")
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): " + ", ".join(short(x) for x in by_stars(cats[c])))
A("- **Start smaller than you think.** One VM with Docker Compose, a reverse proxy with "
  "automatic TLS (`traefik`) and a tunnel instead of open ports (`cloudflared`) runs most "
  "small products. Kubernetes earns its complexity only with many services or nodes.")
A("- **Automate the boring safety work.** Renovate PRs for dependencies, CI you can run "
  "locally (`act`, `dagger`) and infrastructure as code with `plan` before `apply`.")
A("- **Observe from day one.** Prometheus + Grafana for metrics, Loki for logs, "
  "OpenTelemetry for traces — and for LLM features, cost and latency per request (`openlit`).")
A("- **AI is entering operations**: agents that investigate failing pipelines (`opensre`) and "
  "AI terminals for infra work (`Chaterm`). Useful for diagnosis; keep humans approving "
  "changes.")
A("")

# --- Layer model
A("## The layers at a glance")
A("")
A("| Layer | Question it answers | Tools in your stars |")
A("|---|---|---|")
layer_q = {
    CONT: "How do I package and run it, locally and on a server?",
    K8S: "How do I run many services across many machines?",
    CI: "How do changes get built, tested and deployed safely?",
    SERVE: "How do users (and I) reach it, securely?",
    OBS: "Is it healthy, and why not?",
    PRODUCT: "What are users actually doing?",
    AIOPS: "Can an agent help me operate it?",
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
    CONT: "Containers are the unit of deployment. For most small teams, Compose on one "
        "server is the whole platform.",
    K8S: "Orchestration for many services and nodes, with GitOps keeping the cluster equal "
        "to what's in git.",
    CI: "Pipelines, infrastructure as code and dependency updates — the automation that "
        "keeps shipping safe.",
    SERVE: "Reverse proxies, tunnels, private networks and server panels: getting traffic "
        "in without exposing what shouldn't be public.",
    OBS: "Metrics, logs and traces, plus LLM-specific telemetry for AI features.",
    PRODUCT: "Usage analytics, session replay and feature flags — observability of users, "
        "not servers.",
    AIOPS: "Agents and assistants that investigate failures and help run infrastructure.",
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
A("## Spotlight: do you need Kubernetes?")
A("")
A("- **Probably not yet** if you run a handful of services, one region and a small team. "
  "Docker Compose on one VM, a proxy with automatic TLS, backups and monitoring is simpler "
  "to run and to debug.")
A("- **Yes, eventually** when you need many nodes, rolling deploys across them, autoscaling, "
  "or many teams shipping independently. Then pair it with GitOps (`argo-cd`) from the "
  "start so the cluster state lives in git.")
A("- **Either way**, the same habits matter most: infrastructure as code, automated "
  "dependency updates, no admin UI on the public internet, and alerts on what users feel.")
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
A("- **Run it:** Docker + `docker compose`; `traefik` in front; `1Panel` if you want a server UI.")
A("- **Reach it safely:** `cloudflared` for public services, `tailscale` for everything private.")
A("- **Ship it:** GitHub Actions debugged locally with `act` (or `dagger` pipelines), "
  "`renovate` for dependencies, `terraform` for cloud resources.")
A("- **Scale it:** Kubernetes + `helm` + `argo-cd` when one server is no longer enough.")
A("- **Watch it:** `prometheus` + `grafana` + `loki`; `jaeger` once you have several "
  "services; `openlit` for LLM features; `posthog` or `umami` for product usage.")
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
A("- **Scope**: shipping and operating software as a small team — deliberately not "
  "enterprise platform engineering. Selected from the starred set by keyword scan "
  "(docker / kubernetes / ci / terraform / observability / monitoring / self-hosting) "
  "plus manual curation. Nothing was starred for this report. Some tools (`tailscale`, "
  "`cloudflared`, `umami`) also appear in the security and anonymization guides.")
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
    "category": "Engineering",
    "summary": (f"{len(present)} tools ({fmt_int(total_stars)}★) for shipping and operating "
                "software as a small team — containers, Kubernetes & GitOps, CI/IaC, serving, "
                "observability, product analytics and AI for ops — ranked per task."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in STAGE_ORDER},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/ship_and_operate.py",
})

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
missing = warn_missing(sel_names, by_name)
