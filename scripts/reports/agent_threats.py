#!/usr/bin/env python3
"""
Generate a landscape report on AI agent threats found in the starred-repos
dataset: agents as attackers (autonomous attack frameworks), detecting them
(rules, threat intel, audit), agents as targets (red-teaming), and keeping your
own agents contained (skill/MCP supply chain, runtime boundaries, sandboxes).

Built around ThreatDefence/agentic-attack-detections. Facts about that repo's
coverage are frozen from its README (retrieved 2026-12-06).

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/agent-threats.md   (+ reports/agent-threats.meta.json)

Run: python3 scripts/reports/agent_threats.py
"""
import os
from datetime import datetime, timezone

from lib import (fmt_stars, fmt_int, days_to_human, activity_label, make_node_for,
                 load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "agent-threats"
TITLE = "AI Agent Threats: Attackers, Targets & Defences — Landscape & Task Rankings"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

OFFENSE = "Agentic attack frameworks"
DETECT = "Detection, audit & threat intel"
REDTEAM = "Red-teaming the agent"
SUPPLY = "Skill & MCP supply chain"
RUNTIME = "Runtime boundaries"
CONTAIN = "Sandboxes & isolation"

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # Agents as attackers
    "usestrix/strix": (OFFENSE, "Open-source AI pentester: agent teams probe a running app and prove each finding with a PoC. A detection target in ThreatDefence's rule set."),
    "KeygraphHQ/shannon": (OFFENSE, "AI pentester for web apps and APIs: reads the source, then exploits the live app to confirm attack paths."),
    "agent0ai/agent-zero": (OFFENSE, "General-purpose agent framework, not an attack tool by design — but it shows up in public reporting of agent-run intrusions, so detections cover it."),
    "elder-plinius/T3MP3ST": (OFFENSE, "Autonomous red-teaming meta-harness that drives several offensive agents at once; also tracked as an exposed console."),
    "PentesterFlow/agent": (OFFENSE, "Agentic offensive-security CLI in the terminal; declining, but its traffic is covered by the detection rules."),
    "vxcontrol/pentagi": (OFFENSE, "Fully autonomous multi-agent pentest system in Go: planner, researcher and executor agents drive a Kali toolset inside Docker."),
    "BitterSecurity/Decepticon": (OFFENSE, "Autonomous hacking agent for red teams; one of the frameworks with its own detection folder and exposed-console tracking."),
    "GreyDGL/PentestGPT": (OFFENSE, "The original LLM pentest assistant (USENIX Security '24), now an agentic framework."),
    "0x4m4/hexstrike-ai": (OFFENSE, "MCP server that hands 150+ offensive tools to any agent (Claude, GPT, Copilot); declining, but widely reported in real intrusions."),
    "samugit83/redamon": (OFFENSE, "Self-hosted AI pentest framework that maps the attack surface into a graph, then attacks it autonomously."),
    "martian56/redcell": (OFFENSE, "AI red-team platform: LLM agents run a pentest end to end inside a Kali container and write the report."),
    "adithyan-ak/AgentHound": (OFFENSE, "Offensive framework aimed at AI agent infrastructure itself: recon, credential looting, model exfiltration, poisoning."),
    "mukul975/Anthropic-Cybersecurity-Skills": (OFFENSE, "817 offensive and defensive skills for agents mapped to ATT&CK, ATLAS and D3FEND — the kind of skill pack that turns a coding agent into an operator."),

    # Seeing agent attacks
    "ThreatDefence/agentic-attack-detections": (DETECT, "Detection rules, hunts and 1,800+ sourced indicators for ~65 agentic attack frameworks, in KQL, Sigma, Suricata, Zeek, YARA, STIX and WAF form."),
    "mitre-atlas/atlas-data": (DETECT, "MITRE ATLAS tactics, techniques and case studies as data — the shared vocabulary for attacks on and by AI systems."),
    "uber/ADR": (DETECT, "Uber's agent detection and response: observability, security benchmarks and threat detection for enterprise agents."),
    "ifixai-ai/iFixAi": (DETECT, "Independent auditing of AI agents: checks whether an agent did what it was asked to, run by a human or by the agent itself."),
    "splunk/attack_range": (DETECT, "Builds instrumented local or cloud labs, replays attacks and checks which detections fire — the place to test agent-attack rules."),
    "qybaihe/bla": (DETECT, "Blue-defence MCP server and CLI that hardens shipped code (JS/TS, Electron, WASM, Python, binaries) against LLM-driven reverse engineering."),

    # Agents as targets
    "promptfoo/promptfoo": (REDTEAM, "Red-team and eval agents, prompts and RAG in CI: prompt injection, data leaks, excessive agency, OWASP LLM Top 10 plugins."),
    "NVIDIA/garak": (REDTEAM, "LLM vulnerability scanner with a broad probe library for jailbreaks, injection, leakage and toxic output."),
    "microsoft/PyRIT": (REDTEAM, "Microsoft's red-teaming toolkit: automated multi-turn attack strategies with scoring."),
    "confident-ai/deepteam": (REDTEAM, "Red-teams LLMs and agents against OWASP-style vulnerability classes, including agentic ones."),
    "msoedov/agentic_security": (REDTEAM, "Agentic LLM vulnerability scanner: multi-step jailbreaks, fuzzing and RL-driven attacks against an HTTP endpoint."),
    "meta-llama/PurpleLlama": (REDTEAM, "Meta's LLM security suite: CyberSecEval benchmarks, Prompt Guard and LlamaFirewall for agent guardrails."),
    "Tencent/AI-Infra-Guard": (REDTEAM, "Full-stack AI red-teaming platform: agent scan, skill scan, MCP scan and AI infrastructure checks."),

    # Agents as insiders: what they install
    "NVIDIA/SkillSpector": (SUPPLY, "Scans agent skills for malicious patterns and prompt-injection risk before install; runs fully local."),
    "snyk/agent-scan": (SUPPLY, "Scanner for agents, MCP servers and skills (formerly mcp-scan): tool poisoning, toxic flows, rug pulls."),
    "cisco-ai-defense/skill-scanner": (SUPPLY, "Static plus LLM-assisted scanner for agent skills."),
    "NVIDIA/SkillEvaluator": (SUPPLY, "Multi-tier quality gates for skills and plugins, with a security-scan tier."),
    "affaan-m/agentshield": (SUPPLY, "Scans agent configs, MCP servers and tool permissions; CLI, GitHub Action and plugin."),
    "chainguard-dev/malcontent": (SUPPLY, "Supply-chain attack detection: reports what a package or binary is capable of and flags risky capability changes between versions."),
    "splx-ai/agentic-radar": (SUPPLY, "Scans agentic workflows (LangGraph, CrewAI, n8n, OpenAI Agents) and maps their tools and vulnerabilities; declining."),
    "erkamyaman/safe-anything": (SUPPLY, "Security reviewer for code and AI agents: 110 rules, lockfiles and MCP server checks."),

    # Agents as insiders: what they run
    "kenryu42/cc-safety-net": (RUNTIME, "Pre-execution guard that blocks destructive git and filesystem commands from coding agents."),
    "sheeki03/tirith": (RUNTIME, "Terminal guard for humans and agents: homograph URLs, pipe-to-shell, ANSI injection."),
    "AGGIB/Stroq": (RUNTIME, "Finds secrets already leaked into agent session logs, then guards the next session with local hooks."),
    "aegisora-ai/aegisora": (RUNTIME, "Execution boundary: ALLOW, ESCALATE or BLOCK each critical agent action, with tamper-evident evidence."),
    "gebruder/wirken": (RUNTIME, "Gateway for autonomous agents: identity, per-channel isolation, credential vault and tamper-evident audit log."),
    "IBM/mcp-context-forge": (RUNTIME, "Gateway and registry in front of MCP, A2A and REST tools: one endpoint with central auth, guardrails and audit."),
    "microsoft/agent-governance-toolkit": (RUNTIME, "Microsoft's agent governance: policy enforcement, zero-trust agent identity, execution sandboxing and reliability controls."),
    "NVIDIA-NeMo/Guardrails": (RUNTIME, "Programmable input, output, dialogue and retrieval rails around an LLM app."),

    # Blast-radius limits
    "e2b-dev/E2B": (CONTAIN, "The best-known open sandbox for agent code: Firecracker microVMs with SDKs; self-hostable."),
    "strands-agents/box": (CONTAIN, "Rust sandbox that restricts what an agent can execute, read, write and reach on the network."),
    "perplexityai/SPACE": (CONTAIN, "Perplexity's sandbox platform for agent and user code with pluggable runtimes."),
    "GreyhavenHQ/greywall": (CONTAIN, "Container-free, deny-by-default sandbox for coding agents, enforced by the kernel (filesystem, network, syscalls)."),
    "TencentCloud/CubeSandbox": (CONTAIN, "Lightweight, concurrent sandboxes for agent code execution."),
    "opensandbox-group/OpenSandbox": (CONTAIN, "Extensible sandbox runtime for AI agents."),
    "NVIDIA/NemoClaw": (CONTAIN, "Runs Hermes, Deep Agents and OpenClaw inside NVIDIA OpenShell with managed inference and policy."),
}

# Frameworks the detection repo covers that were deliberately NOT starred
# (checked via the GitHub API 2026-12-27): both are archived upstream.
UNSTARRED_FRAMEWORKS = [
    ("aliasrobotics/cai", "Cybersecurity AI framework for offence and defence", "archived upstream (2026-08), custom licence"),
    ("westonbrown/Cyber-AutoAgent", "autonomous cyber-operations agent", "archived upstream (2025-11)"),
]

ADJACENT = [
    ("elder-plinius/CL4R1T4S", "leaked system prompts — material for understanding injection, not a tool"),
    ("asgeirtj/system_prompts_leaks", "the same idea, kept current — reference, not a defence"),
    ("davidondrej/jailbreak-autoresearch", "automated jailbreak research; stale and not a defensive tool"),
    ("guardrails-ai/guardrails", "output validators — covered in *Security for Builders*"),
    ("DataFog/datafog-python", "PII firewall for agents — covered in *Pseudonymizing & Anonymizing Data*"),
    ("OWASP/www-project-top-10-for-large-language-model-applications", "the OWASP LLM Top 10 — the risk taxonomy red-team tools test against; a reference, not a tool"),
    ("LLMSecurity/awesome-agent-skills-security", "a curated list of skill-security attacks, defences and benchmarks — reading list"),
    ("morluto/rea", "reverse-engineering agent — offensive research tooling, not agent-threat specific"),
    ("bridge-mind/BridgeWard", "prompt-injection defence skill; no commits in 7 months"),
]

STAGE_ORDER = [OFFENSE, DETECT, REDTEAM, SUPPLY, RUNTIME, CONTAIN]

THREAT_OF = {
    OFFENSE: "Agent as attacker",
    DETECT: "Agent as attacker",
    REDTEAM: "Agent as target",
    SUPPLY: "Agent as insider",
    RUNTIME: "Agent as insider",
    CONTAIN: "Agent as insider",
}

TASK_RANKINGS = [
    ("Detect an AI-agent intrusion in your SIEM",
     [("ThreatDefence/agentic-attack-detections", "Sentinel, Splunk, Elastic, Sigma; per-framework hunts"),
      ("uber/ADR", "agent-aware detection and response"),
      ("mitre-atlas/atlas-data", "map alerts to ATLAS techniques")],
     "Agent attacks are fast and noisy: many tools, many ATT&CK tactics on one host in minutes. The repo ships a correlation rule for exactly that."),
    ("Test that your detections actually fire",
     [("splunk/attack_range", "instrumented lab that replays attacks"),
      ("vxcontrol/pentagi", "real agent traffic against the lab"),
      ("ThreatDefence/agentic-attack-detections", "sample PCAPs per framework")],
     "Detections nobody has seen fire are guesses. Point an agent framework at a lab and check the alerts."),
    ("Block known attack agents at the edge",
     [("ThreatDefence/agentic-attack-detections", "WAF rules for Cloudflare, AWS, Azure + Suricata"),
      ("ThreatDefence/agentic-attack-detections", "STIX 2.1 feed for MISP / OpenCTI")],
     "User agents and probe markers are trivial to change; treat edge blocks as cheap friction, not detection."),
    ("Know what attackers' agents can do (authorised testing)",
     [("usestrix/strix", "agent teams with PoCs; very active"),
      ("vxcontrol/pentagi", "fully autonomous, self-hosted"),
      ("KeygraphHQ/shannon", "source-aware exploitation")],
     "Run them against your own staging to see your logs from the defender's side, then check the detections fire."),
    ("Red-team your own agent for prompt injection",
     [("promptfoo/promptfoo", "agentic plugins, CI-friendly"),
      ("confident-ai/deepteam", "OWASP agentic categories"),
      ("msoedov/agentic_security", "multi-step jailbreaks and fuzzing")],
     "Test with the agent's real tools attached: injection only becomes damage through a tool call."),
    ("Probe the underlying model",
     [("NVIDIA/garak", "widest probe library"),
      ("meta-llama/PurpleLlama", "CyberSecEval + Prompt Guard"),
      ("Tencent/AI-Infra-Guard", "model + infra + MCP in one platform")],
     "Re-run on every model swap; jailbreak resistance changes between versions."),
    ("Vet a skill or MCP server before installing",
     [("NVIDIA/SkillSpector", "local, no LLM needed"),
      ("snyk/agent-scan", "MCP tool poisoning and toxic flows"),
      ("cisco-ai-defense/skill-scanner", "static + LLM pass")],
     "Read the skill as well; scanners flag patterns, not intent. `malcontent` adds a diff of capabilities between versions, which catches rug pulls."),
    ("Gate risky agent actions at runtime",
     [("microsoft/agent-governance-toolkit", "policy + identity + sandboxing"),
      ("kenryu42/cc-safety-net", "destructive git/fs commands"),
      ("aegisora-ai/aegisora", "allow / escalate / block with evidence")],
     "Blocklists are bypassable; pair with least-privilege credentials and a sandbox."),
    ("Put one control point in front of every agent tool",
     [("IBM/mcp-context-forge", "MCP/A2A gateway with central auth and audit"),
      ("gebruder/wirken", "identity, vault, tamper-evident log"),
      ("NVIDIA-NeMo/Guardrails", "content rails on the model side")],
     "A gateway gives you one log to hunt in — the same place the SIEM rules need to look."),
    ("Find secrets your agents already leaked",
     [("AGGIB/Stroq", "scans Claude Code / Codex / Cursor sessions"),
      ("affaan-m/agentshield", "config and permission scan")],
     "Rotate anything it finds; session logs are often synced or backed up."),
    ("Limit the blast radius when an agent is compromised",
     [("e2b-dev/E2B", "microVM sandboxes, self-hostable"),
      ("strands-agents/box", "exec/fs/network restrictions"),
      ("TencentCloud/CubeSandbox", "fast, concurrent sandboxes")],
     "Assume injection will succeed sometimes; design so a hijacked agent can reach nothing valuable."),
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

DISPLAY = {"ThreatDefence/agentic-attack-detections": "agentic-attack-detections",
           "PentesterFlow/agent": "PentesterFlow/agent",
           "qybaihe/bla": "bla"}


def short(repo):
    return f"`{DISPLAY.get(repo, repo.split('/')[-1])}`"


def by_stars(names):
    return sorted(names, key=lambda x: -by_name[x]["stars"])


AAD = "ThreatDefence/agentic-attack-detections"
aad_held = AAD in by_name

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
  f"`scripts/reports/agent_threats.py` (regenerate any time — no API cost).")
A("")

# --- Executive summary
A("## Executive summary")
A("")
A(f"- **{len(present)} tools** in your stars (**{fmt_int(total_stars)}★** combined), "
  "grouped by three threats and six layers:")
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): " + ", ".join(short(x) for x in by_stars(cats[c])))
A("- **Agents now attack.** Open-source frameworks hand a whole intrusion to LLM agents that "
  "plan, run real tools (nmap, sqlmap, Metasploit) and keep going until they reach a goal. "
  "`agentic-attack-detections` tracks about 65 of them, and its README lists the consoles of "
  "14 more that were found exposed on the internet.")
A("- **They leave fingerprints.** Agent attacks show up as framework user agents, "
  "placeholder probe paths, unsigned `alg: none` JWT probes, and many ATT&CK tactics on "
  "one host within minutes. These are things a SIEM rule or WAF can match.")
A("- **Agents are also the target.** Prompt injection only turns into damage through a tool "
  "call, so red-team the agent with its tools attached (`promptfoo`, `deepteam`, `PyRIT`), "
  "not just the bare model.")
A("- **Your own agent is an insider.** Coding agents have your shell, keys and permissions. "
  "Check skills and MCP servers before you install them, gate risky actions at runtime and "
  "sandbox the rest.")
A("- **Offensive tools are listed so you can test what you own.** Only run them against "
  "systems you are authorised to test.")
A("")

# --- Threat model
A("## Three threats, six layers")
A("")
A("| Threat | Layer | Question it answers | Tools in your stars |")
A("|---|---|---|---|")
layer_q = {
    OFFENSE: "What can an attacker's agent do, and how fast?",
    DETECT: "Would I see an agent attacking me, or my agent misbehaving?",
    REDTEAM: "Can my agent be talked into misusing its tools?",
    SUPPLY: "Is the skill or MCP server I'm installing hostile?",
    RUNTIME: "Can I stop a bad action before it runs?",
    CONTAIN: "If the agent is hijacked, what can it reach?",
}
for c in STAGE_ORDER:
    if cats.get(c):
        A(f"| {THREAT_OF[c]} | **{c}** | {layer_q[c]} | "
          + ", ".join(short(x) for x in by_stars(cats[c])) + " |")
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

# --- Spotlight
A("## Spotlight: what an agent attack looks like from the defender's side")
A("")
A("[`ThreatDefence/agentic-attack-detections`](https://github.com/ThreatDefence/agentic-attack-detections) "
  "(MIT, created 2026-11) builds each framework's rules from that framework's source code "
  "and from public reports of its use. Its README (read 2026-12-06) describes:")
A("")
A("- **Coverage.** About 65 framework folders, among them ARTEX, Cairn, PentAGI, HexStrike, "
  "CyberStrikeAI, Strix, Shannon, PentestGPT, CAI, Decepticon and Agent Zero, plus four "
  "offensive prompt packs. Separate `behaviors/` rules catch any agent whatever the "
  "framework, and `general/` rules catch intrusion steps any attacker takes.")
A("- **Formats.** KQL for Sentinel and Defender XDR, Sigma, Suricata, Zeek, YARA and "
  "STIX 2.1, plus WAF rules for Cloudflare, AWS and Azure. There is one Splunk app, one "
  "Elastic import file and one Azure deployment template for Sentinel.")
A("- **Indicators.** One CSV of more than 1,800 sourced indicators, plus feeds built from "
  "it for MISP and OpenCTI.")
A("- **Exposure list.** A dated list of internet-reachable attack-framework consoles. The "
  "README says it records what is exposed and is not a detection feed.")
A("- **Signals that recur:** framework-specific user agents (`artex-<role>/1.0`), "
  "placeholder probe paths, and unsigned `alg: none` JWT probes. The strongest signal is "
  "tempo: in Elastic, the correlation rule fires on three ATT&CK tactics against one host "
  "or user within 15 minutes.")
A("- **Try it locally:** run the bundled ARTEX sample capture through Suricata (one "
  "command, in the README). The capture is synthetic test traffic, not a recorded intrusion.")
A("")
if not aad_held:
    A("_Note: starred after this data snapshot. It will show up in the tables above "
      "after the next `npm run refresh`._")
    A("")
A("**Frameworks it covers that were left unstarred on purpose** (checked on GitHub 2026-12-27):")
A("")
A("| Framework | What it is | Why not starred |")
A("|---|---|---|")
for name, what, det in UNSTARRED_FRAMEWORKS:
    A(f"| [{name}](https://github.com/{name}) | {what} | {det} |")
A("")

# --- Category deep dives
A("## By layer")
A("")
cat_blurb = {
    OFFENSE: "Agents that run intrusions. They are useful for testing your own systems, and "
        "they show you what to look for in your logs.",
    DETECT: "Rules, threat intel and audit trails, so you see an agent attack you, or "
        "catch your own agent doing something it wasn't asked to do.",
    REDTEAM: "Attack your own agent and model before someone else does.",
    SUPPLY: "Skills and MCP servers are code and instructions you install with your own "
        "permissions. Scan them first.",
    RUNTIME: "Check each action as it happens: block, escalate or log it before it runs.",
    CONTAIN: "Assume compromise and keep the blast radius small.",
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
single = [n for n in present if by_name[n].get("bus_factor") == 1]
if single:
    A(f"**Single-maintainer risk:** {len(single)} of {len(present)} tools have a bus factor "
      "of 1, including young, fast-moving defensive projects such as "
      + ", ".join(short(n) for n in by_stars(single)[:5])
      + ". Pin versions and read the changes before you upgrade security tooling.")
    A("")

# --- Which one
A("## Which one should you use?")
A("")
A("- **You run a SOC or a SIEM:** deploy `agentic-attack-detections` for your stack "
  "(Sentinel template, Splunk app or Elastic import). Enable the correlation rules first, "
  "test them in an `attack_range` lab, and use `atlas-data` to put a name on what fires.")
A("- **You expose a web app or API:** add its WAF rules at the edge as cheap friction, then "
  "pentest staging with `strix`, `pentagi` or `shannon` and confirm the detections fire on that traffic.")
A("- **You ship an agent:** red-team it with its tools attached (`promptfoo`, `deepteam`), "
  "probe the model with `garak`, and route its tools through one gateway "
  "(`mcp-context-forge`) so there is one place to log and block. `agent-governance-toolkit` "
  "adds policy and identity on top.")
A("- **You use coding agents daily:** scan skills and MCP servers first (`SkillSpector`, "
  "`agent-scan`), guard commands (`cc-safety-net`, `tirith`), check old sessions for leaked "
  "keys (`Stroq`), and run untrusted work in a sandbox (`E2B`, `box` or `greywall`).")
A("")

# --- Adjacent
A("## Adjacent (deliberately not listed)")
A("")
for name, why in ADJACENT:
    r = by_name.get(name)
    star = f" ({fmt_int(r['stars'])}★)" if r else ""
    A(f"- **{name}**{star} — {why}")
A("- General security tooling for builders (SAST, secrets, cloud posture, access) — see "
  "*Security for Builders & Their AI Agents*; this guide is about threats specific to agents.")
A("")

# --- Methodology
A("## Methodology & caveats")
A("")
A("- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics "
  "and graph structure. No API calls at generation time; fully reproducible.")
A("- **Selection**: keyword scan (pentest / red team / prompt injection / jailbreak / "
  "guardrail / threat / attack / detection / sandbox / skill scan / MCP security) over the "
  "starred set, then manual curation into a three-threat, six-layer model built around "
  "`ThreatDefence/agentic-attack-detections`. 19 repos were starred for this guide on "
  "2026-12-06 after a discovery run (`scripts/discover.mjs`), chosen by hand from 46 candidates.")
A("- **Frozen facts**: the coverage, formats and indicator counts in the spotlight come from "
  "that repo's README, retrieved 2026-12-06. The project is weeks old and changes daily, "
  "so check the live README. The unstarred-framework table was checked against the "
  "GitHub API on the same day.")
A("- **Task rankings** are judgement calls based on each project's documentation, not "
  "head-to-head benchmarks.")
A("- **Authorised use only**: offensive frameworks and red-teaming tools are for systems you "
  "own or are permitted to test.")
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
    "category": "Agents",
    "summary": (f"{len(present)} tools ({fmt_int(total_stars)}★) for AI agent threats: "
                "agents as attackers (autonomous attack frameworks and how to detect them), "
                "agents as targets (red-teaming), and agents as insiders (skill/MCP supply "
                "chain, runtime gates, sandboxes) — ranked per task."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in STAGE_ORDER},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/agent_threats.py",
})

missing = warn_missing(sel_names, by_name)
print(f"Wrote {OUT}")
print(f"tools: {len(present)} / {len(sel_names)} curated")
