#!/usr/bin/env python3
"""
Generate a landscape report on security tooling for builders and their AI agents
found in the starred-repos dataset: code and dependency scanning, secrets,
AI pentesting, LLM red-teaming and guardrails, agent/skill supply-chain checks,
cloud posture and access — with a layer model, per-task rankings and a
decision guide.

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/security-for-builders.md   (+ reports/security-for-builders.meta.json)

Run: python3 scripts/reports/security_for_builders.py
"""
import os
from datetime import datetime, timezone

from lib import (fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
                 load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "security-for-builders"
TITLE = "Security for Builders & Their AI Agents — Landscape & Task Rankings"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

CODE = "Code & dependency scanning"
SECRETS = "Secrets & credentials"
PENTEST = "AI pentesting & security review"
LLM = "LLM red-teaming & guardrails"
AGENT = "Agent & skill supply chain"
CLOUD = "Cloud & fleet posture"
ACCESS = "Access & network"

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # Code & dependency scanning
    "semgrep/semgrep": (CODE, "Fast static analysis with rules that look like the code they match; the open SAST default for custom checks across many languages."),
    "aquasecurity/trivy": (CODE, "One scanner for vulnerabilities, misconfigurations, secrets and SBOMs across containers, Kubernetes, repos and cloud."),
    "anchore/syft": (CODE, "Generates a software bill of materials (SBOM) from images and filesystems — the inventory you scan and ship."),
    "alibaba/open-code-review": (CODE, "AI code-review CLI from Alibaba: reads diffs, an LLM agent with tools writes line-level findings; vendor benchmark claims higher precision than a general agent."),

    # Secrets & credentials
    "trufflesecurity/trufflehog": (SECRETS, "Finds leaked credentials in git history, CI logs and buckets — and verifies which ones are still live."),
    "Infisical/infisical": (SECRETS, "Open-source secrets platform: secrets, certificates and access for apps, CI and AI agents; self-hostable."),
    "dmno-dev/varlock": (SECRETS, "AI-safe .env files: agents read the schema, never the values; leak scanning, log redaction and plugins for 1Password, Vault and clouds."),
    "Infisical/agent-vault": (SECRETS, "Credential proxy for agents: the agent calls through the vault and never holds the key. Deprecated as a standalone repo — Infisical now ships it in-platform."),
    "onetimesecret/onetimesecret": (SECRETS, "Share a secret through a self-destructing link instead of chat or email."),

    # AI pentesting & security review
    "usestrix/strix": (PENTEST, "Open-source AI penetration tester: agents probe your running app, confirm findings with proof-of-concepts and suggest fixes."),
    "KeygraphHQ/shannon": (PENTEST, "AI pentester for web apps and APIs that reads your source to find attack paths, then exploits them against the live app to prove them."),
    "projectdiscovery/nuclei": (PENTEST, "Template-driven vulnerability scanner with thousands of community checks; fast, scriptable, CI-friendly."),
    "sullo/nikto": (PENTEST, "The veteran web-server scanner: misconfigurations, dangerous files, outdated servers."),
    "openai/codex-security": (PENTEST, "OpenAI's CLI, SDK and GitHub Action for finding, validating and fixing vulnerabilities with Codex."),
    "anthropics/claude-code-security-review": (PENTEST, "GitHub Action where Claude reviews each pull request for security issues."),
    "cloudflare/security-audit-skill": (PENTEST, "Coding-agent skill for multi-phase security audits with independently verified, machine-readable findings."),
    "anthropics/defending-code-reference-harness": (PENTEST, "Reference skills for threat modelling, scanning, triage and patching, plus an autonomous scanning harness."),

    # LLM red-teaming & guardrails
    "promptfoo/promptfoo": (LLM, "Test prompts, agents and RAG apps — including red-teaming and vulnerability scans for prompt injection and data leaks — from CLI or CI."),
    "NVIDIA/garak": (LLM, "LLM vulnerability scanner: probes a model or endpoint for jailbreaks, prompt injection, leakage and toxic output."),
    "microsoft/PyRIT": (LLM, "Microsoft's red-teaming toolkit for generative AI: automated attack strategies, scoring and multi-turn campaigns."),
    "confident-ai/deepteam": (LLM, "Framework to red-team LLMs and agents against OWASP-style vulnerability categories."),
    "Tencent/AI-Infra-Guard": (LLM, "Full-stack AI red-teaming platform: scans agents, skills, MCP servers and AI infrastructure."),
    "NVIDIA-NeMo/Guardrails": (LLM, "Programmable runtime rails (input, output, dialogue, retrieval) around an LLM app."),
    "guardrails-ai/guardrails": (LLM, "Validators that check and correct LLM output (schemas, PII, toxicity) at runtime."),

    # Agent & skill supply chain
    "NVIDIA/SkillSpector": (AGENT, "Scans agent skills for vulnerabilities, malicious patterns and prompt-injection risk before you install them."),
    "snyk/agent-scan": (AGENT, "Security scanner for AI agents, MCP servers and agent skills (formerly mcp-scan)."),
    "cisco-ai-defense/skill-scanner": (AGENT, "Static and LLM-assisted scanner for agent skills."),
    "kenryu42/cc-safety-net": (AGENT, "Pre-execution guard for coding agents: blocks destructive git and filesystem commands before they run."),
    "sheeki03/tirith": (AGENT, "Terminal security for developers and agents: catches homograph URLs, pipe-to-shell installs and ANSI injection."),

    # Cloud & fleet posture
    "prowler-cloud/prowler": (CLOUD, "Cloud security posture checks for AWS, Azure, GCP and Kubernetes against CIS, NIST and other frameworks."),
    "BishopFox/cloudfox": (CLOUD, "Situational awareness for cloud pentests: finds exploitable attack paths across your cloud accounts."),
    "osquery/osquery": (CLOUD, "Query your machines' state (processes, packages, users) with SQL; the base of most open endpoint monitoring."),
    "fleetdm/fleet": (CLOUD, "Open device management built on osquery: inventory, policies and vulnerability reporting across laptops and servers."),

    # Access & network
    "tailscale/tailscale": (ACCESS, "WireGuard mesh VPN with identity-based access — reach private services without exposing ports."),
    "gravitational/teleport": (ACCESS, "Identity-based access to servers, databases and Kubernetes with short-lived certificates and audit logs."),
    "jumpserver/jumpserver": (ACCESS, "Open-source privileged access management (bastion) with session recording."),
    "cloudflare/cloudflared": (ACCESS, "Cloudflare Tunnel client: publish an internal service through an outbound tunnel, no open inbound ports."),
}

ADJACENT = [
    ("morluto/rea", "reverse-engineering agent for binaries and apps — a research tool, not a builder's defence"),
    ("data-privacy-stack/presidio", "PII detection and anonymization — covered in the *Pseudonymizing & Anonymizing Data* guide"),
    ("asgeirtj/system_prompts_leaks", "collections of leaked system prompts — useful to understand prompt injection, not a security tool"),
    ("mukul975/Anthropic-Cybersecurity-Skills", "a large catalogue of offensive/defensive skills for agents; declining, and mostly reference material"),
    ("OpenZeppelin/openzeppelin-contracts", "smart-contract security — covered by the blockchain guides"),
    ("opensandbox-group/OpenSandbox", "agent sandboxes — covered in the *Agent harnesses* guide"),
]

STAGE_ORDER = [CODE, SECRETS, PENTEST, LLM, AGENT, CLOUD, ACCESS]

TASK_RANKINGS = [
    ("Catch vulnerable dependencies and images in CI",
     [("aquasecurity/trivy", "one tool for CVEs, misconfig, secrets"),
      ("anchore/syft", "SBOM to know what you ship"),
      ("semgrep/semgrep", "add custom rules for your own code")],
     "Fail the build on critical CVEs only; a noisy gate gets switched off."),
    ("Stop secrets reaching git",
     [("trufflesecurity/trufflehog", "verifies which leaked keys are live"),
      ("dmno-dev/varlock", "schema-only .env, scan + git hooks"),
      ("aquasecurity/trivy", "secret scanning in the same pass")],
     "Rotate any key that was ever committed — deleting the commit is not enough."),
    ("Keep credentials away from AI agents",
     [("dmno-dev/varlock", "agents see the schema, never values"),
      ("Infisical/infisical", "brokered access; the in-platform Agent Vault"),
      ("Infisical/agent-vault", "the proxy idea, now deprecated standalone")],
     "An agent that holds a key can be prompt-injected into leaking it; broker the call instead."),
    ("Security review of every pull request",
     [("openai/codex-security", "find, validate and fix; actively maintained"),
      ("alibaba/open-code-review", "self-hosted, any model"),
      ("anthropics/claude-code-security-review", "simple Claude Action, but stale upstream — pin it")],
     "AI review finds logic flaws scanners miss; keep a deterministic scanner too."),
    ("Pentest your own running app",
     [("KeygraphHQ/shannon", "source-aware, proves exploits"),
      ("usestrix/strix", "agentic pentest with PoCs"),
      ("projectdiscovery/nuclei", "fast known-vuln templates")],
     "Only against systems you own or are authorised to test; run against staging, not production."),
    ("Audit a codebase with your coding agent",
     [("cloudflare/security-audit-skill", "multi-phase audit, verified findings"),
      ("anthropics/defending-code-reference-harness", "threat model → scan → patch"),
      ("semgrep/semgrep", "deterministic rules to confirm findings")],
     "Ask the agent to prove each finding; unverified AI findings waste triage time."),
    ("Red-team an LLM app (prompt injection, leaks)",
     [("promptfoo/promptfoo", "red-team + evals in CI"),
      ("NVIDIA/garak", "broad probe library"),
      ("microsoft/PyRIT", "multi-turn attack campaigns")],
     "Re-run on every prompt or model change; regressions are common."),
    ("Runtime guardrails for an LLM app",
     [("NVIDIA-NeMo/Guardrails", "programmable input/output/dialogue rails"),
      ("guardrails-ai/guardrails", "validators on outputs")],
     "Guardrails reduce risk, they don't remove it; design so an injected model can't do damage."),
    ("Vet an agent skill or MCP server before installing",
     [("NVIDIA/SkillSpector", "skill scanner, malicious patterns"),
      ("snyk/agent-scan", "MCP servers and skills"),
      ("cisco-ai-defense/skill-scanner", "static + LLM checks")],
     "Read the skill too: a scanner flags patterns, not intent."),
    ("Stop a coding agent running destructive commands",
     [("kenryu42/cc-safety-net", "blocks destructive git/fs commands"),
      ("sheeki03/tirith", "pipe-to-shell, homograph URLs")],
     "Pair with permission prompts and a sandbox; a blocklist alone is bypassable."),
    ("Cloud account security posture",
     [("prowler-cloud/prowler", "CIS/NIST checks across clouds"),
      ("BishopFox/cloudfox", "attacker's view of the same accounts")],
     "Start with the identity and public-exposure findings; they are the usual breach path."),
    ("Know what's running on your machines",
     [("osquery/osquery", "SQL over system state"),
      ("fleetdm/fleet", "fleet-wide policies and vuln reports")],
     "Inventory first; you can't patch what you don't know is installed."),
    ("Reach private services without opening ports",
     [("tailscale/tailscale", "mesh VPN with identity"),
      ("cloudflare/cloudflared", "outbound tunnel to the edge"),
      ("gravitational/teleport", "short-lived certs + audit")],
     "Close the public SSH port; identity-based access plus audit logs beats IP allowlists."),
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


DISPLAY = {}  # full names where the repo name alone is ambiguous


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
  f"`scripts/reports/security_for_builders.py` (regenerate any time — no API cost).")
A("")

# --- Executive summary
A("## Executive summary")
A("")
A(f"- **{len(present)} tools** in your stars (**{fmt_int(total_stars)}★** combined), in seven layers:")
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): " + ", ".join(short(x) for x in by_stars(cats[c])))
A("- **The cheap wins come first.** Secret scanning, dependency/image scanning and closing "
  "public ports stop most real incidents for builders; they are boring, fast and run in CI.")
A("- **AI changed both sides.** Agent pentesters (`shannon`, `strix`) and AI PR review "
  "(`claude-code-security-review`, `codex-security`) find logic flaws scanners miss — and "
  "your own agents are a new attack surface: prompt injection, leaked keys, malicious "
  "skills and destructive commands.")
A("- **Treat agents like untrusted interns with root.** Keep credentials out of their reach "
  "(`varlock`, brokered access via `Infisical`), scan skills and MCP servers before "
  "installing them, and block destructive commands (`cc-safety-net`, `tirith`).")
A("- **Red-team LLM features like any other input path.** `promptfoo`, `garak` and `PyRIT` "
  "make prompt-injection and leakage tests repeatable in CI.")
A("- **Offensive tools are listed for testing what you own.** Pentest only systems you are "
  "authorised to test.")
A("")

# --- Layer model
A("## The layers at a glance")
A("")
A("| Layer | Question it answers | Tools in your stars |")
A("|---|---|---|")
layer_q = {
    CODE: "Is the code I ship, and what it depends on, vulnerable?",
    SECRETS: "Where do keys live, and have any leaked?",
    PENTEST: "Can someone actually break in?",
    LLM: "Can my LLM feature be tricked or made to leak?",
    AGENT: "Can my coding agent, its skills or MCP servers hurt me?",
    CLOUD: "Is the infrastructure configured safely?",
    ACCESS: "Who and what can reach my systems?",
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
    CODE: "Static analysis, dependency and image scanning, SBOMs — the CI gate every "
        "project should have.",
    SECRETS: "Finding leaked keys and keeping new ones out of git, logs and agent context.",
    PENTEST: "Testing the running system the way an attacker would — now increasingly "
        "with AI agents that prove each finding.",
    LLM: "Attacking your own LLM features before someone else does, plus runtime rails.",
    AGENT: "The newest layer: skills, MCP servers and agent commands are code you run "
        "with your permissions.",
    CLOUD: "Configuration and inventory across cloud accounts and machines.",
    ACCESS: "Identity-based access instead of open ports and shared passwords.",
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
A("## Spotlight: your AI agent is part of the attack surface")
A("")
A("A coding agent runs with your shell, your git credentials and your API keys. Four "
  "ways that goes wrong, and the tools here that address each:")
A("")
A("- **Prompt injection → key exfiltration.** A web page, issue or file tells the agent to "
  "print or send a secret. Fix: the agent never holds secrets (`varlock` schemas, brokered "
  "access in `Infisical`).")
A("- **Malicious skills and MCP servers.** A skill is code plus instructions you install "
  "with full trust. Fix: scan before installing (`SkillSpector`, `agent-scan`, "
  "`skill-scanner`) and read what it does.")
A("- **Destructive commands.** `rm -rf`, `git push --force`, `curl | sh`. Fix: pre-execution "
  "guards (`cc-safety-net`, `tirith`) plus permission prompts and a sandbox.")
A("- **Unreviewed AI code.** Agents write plausible code with real vulnerabilities. Fix: AI "
  "security review on every PR plus deterministic scanners (`semgrep`, `trivy`) in CI.")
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
A("- **Every repo, day one:** `trufflehog` (secrets) + `trivy` (dependencies, images, "
  "misconfig) in CI; `semgrep` when you want custom rules.")
A("- **Every PR:** an AI security review (`codex-security`, or `open-code-review` "
  "self-hosted) on top of the scanners.")
A("- **Before launch:** pentest staging with `shannon` or `strix`; `nuclei` for known issues.")
A("- **LLM features:** `promptfoo` red-team tests in CI; `NeMo Guardrails` at runtime.")
A("- **Your coding agents:** secrets out of reach (`varlock`), scan skills and MCP servers "
  "(`SkillSpector`, `agent-scan`), block destructive commands (`cc-safety-net`).")
A("- **Infrastructure:** `prowler` for cloud posture, `tailscale` or `cloudflared` instead of "
  "open ports.")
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
A("- **Selection**: keyword scan (security / secret / vulnerability / pentest / sast / "
  "sbom / prompt injection / red team / guardrail / vault / audit) over the starred set, "
  "then manual curation into layers. All tools were already in the collection; nothing "
  "was starred for this report.")
A("- **Task rankings** are judgement calls from each project's documentation as of "
  "2026-12, not head-to-head benchmarks. Benchmark claims (e.g. `open-code-review`) are "
  "vendor-reported.")
A("- **Authorised use only**: pentesting and red-teaming tools are for systems you own or "
  "are permitted to test. This is engineering guidance, not a compliance programme.")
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
    "summary": (f"{len(present)} security tools ({fmt_int(total_stars)}★) for builders and "
                "their AI agents, in seven layers — code scanning, secrets, AI pentesting, "
                "LLM red-teaming, agent/skill supply chain, cloud posture and access — "
                "ranked per task."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in STAGE_ORDER},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/security_for_builders.py",
})

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
missing = warn_missing(sel_names, by_name)
