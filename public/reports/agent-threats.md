# AI Agent Threats: Attackers, Targets & Defences — Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/agent_threats.py` (regenerate any time — no API cost).

![Top tools by stars](assets/agent-threats-top-tools.svg)

![Tools per category](assets/agent-threats-categories.svg)


## Executive summary

- **49 tools** in your stars (**586,940★** combined), grouped by three threats and six layers:
  - **Agentic attack frameworks** (13): `strix`, `shannon`, `Anthropic-Cybersecurity-Skills`, `pentagi`, `Decepticon`, `agent-zero`, `PentestGPT`, `hexstrike-ai`, `T3MP3ST`, `redamon`, `PentesterFlow/agent`, `redcell`, `AgentHound`
  - **Detection, audit & threat intel** (6): `iFixAi`, `bla`, `attack_range`, `agentic-attack-detections`, `ADR`, `atlas-data`
  - **Red-teaming the agent** (7): `promptfoo`, `garak`, `AI-Infra-Guard`, `PyRIT`, `PurpleLlama`, `deepteam`, `agentic_security`
  - **Skill & MCP supply chain** (8): `SkillSpector`, `SkillEvaluator`, `agent-scan`, `skill-scanner`, `agentshield`, `safe-anything`, `agentic-radar`, `malcontent`
  - **Runtime boundaries** (8): `Guardrails`, `agent-governance-toolkit`, `mcp-context-forge`, `tirith`, `cc-safety-net`, `Stroq`, `wirken`, `aegisora`
  - **Sandboxes & isolation** (7): `NemoClaw`, `OpenSandbox`, `E2B`, `CubeSandbox`, `SPACE`, `box`, `greywall`
- **Agents now attack.** Open-source frameworks hand a whole intrusion to LLM agents that plan, run real tools (nmap, sqlmap, Metasploit) and keep going until they reach a goal. `agentic-attack-detections` tracks about 65 of them, and its README lists the consoles of 14 more that were found exposed on the internet.
- **They leave fingerprints.** Agent attacks show up as framework user agents, placeholder probe paths, unsigned `alg: none` JWT probes, and many ATT&CK tactics on one host within minutes. These are things a SIEM rule or WAF can match.
- **Agents are also the target.** Prompt injection only turns into damage through a tool call, so red-team the agent with its tools attached (`promptfoo`, `deepteam`, `PyRIT`), not just the bare model.
- **Your own agent is an insider.** Coding agents have your shell, keys and permissions. Check skills and MCP servers before you install them, gate risky actions at runtime and sandbox the rest.
- **Offensive tools are listed so you can test what you own.** Only run them against systems you are authorised to test.

## Three threats, six layers

| Threat | Layer | Question it answers | Tools in your stars |
|---|---|---|---|
| Agent as attacker | **Agentic attack frameworks** | What can an attacker's agent do, and how fast? | `strix`, `shannon`, `Anthropic-Cybersecurity-Skills`, `pentagi`, `Decepticon`, `agent-zero`, `PentestGPT`, `hexstrike-ai`, `T3MP3ST`, `redamon`, `PentesterFlow/agent`, `redcell`, `AgentHound` |
| Agent as attacker | **Detection, audit & threat intel** | Would I see an agent attacking me, or my agent misbehaving? | `iFixAi`, `bla`, `attack_range`, `agentic-attack-detections`, `ADR`, `atlas-data` |
| Agent as target | **Red-teaming the agent** | Can my agent be talked into misusing its tools? | `promptfoo`, `garak`, `AI-Infra-Guard`, `PyRIT`, `PurpleLlama`, `deepteam`, `agentic_security` |
| Agent as insider | **Skill & MCP supply chain** | Is the skill or MCP server I'm installing hostile? | `SkillSpector`, `SkillEvaluator`, `agent-scan`, `skill-scanner`, `agentshield`, `safe-anything`, `agentic-radar`, `malcontent` |
| Agent as insider | **Runtime boundaries** | Can I stop a bad action before it runs? | `Guardrails`, `agent-governance-toolkit`, `mcp-context-forge`, `tirith`, `cc-safety-net`, `Stroq`, `wirken`, `aegisora` |
| Agent as insider | **Sandboxes & isolation** | If the agent is hijacked, what can it reach? | `NemoClaw`, `OpenSandbox`, `E2B`, `CubeSandbox`, `SPACE`, `box`, `greywall` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [usestrix/strix](https://github.com/usestrix/strix) | Agentic attack frameworks | Python | Apache-2.0 | 82,920 (▲1,462) | Hot | 79 | very active | 0d ago | 1.4y | 10 |
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | Agentic attack frameworks | TypeScript | AGPL-3.0 | 55,374 (▲361) | Hot | 73 | very active | 7d ago | 1.3y | 3 |
| [ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi) | Detection, audit & threat intel | Python | Apache-2.0 | 47,315 (▼132) | Hot | 88 | very active | 4d ago | 8mo | 22 |
| [mukul975/Anthropic-Cybersecurity-Skills](https://github.com/mukul975/Anthropic-Cybersecurity-Skills) | Agentic attack frameworks | Python | Apache-2.0 | 38,291 (▲350) | Declining | 50 | active | 0d ago | 10mo | 1 |
| [vxcontrol/pentagi](https://github.com/vxcontrol/pentagi) | Agentic attack frameworks | Go | MIT | 37,102 (▲466) | Mature | 72 | very active | 20d ago | 2.0y | 2 |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | Skill & MCP supply chain | Python | Apache-2.0 | 30,931 (▲715) | Hot | 77 | very active | 0d ago | 9mo | 7 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Red-teaming the agent | TypeScript | MIT | 28,949 (▲263) | Classic | 79 | very active | 0d ago | 3.7y | 7 |
| [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | Agentic attack frameworks | Python | Apache-2.0 | 27,046 (▲5,590) | Hot | 78 | very active | 0d ago | 1.6y | 5 |
| [NVIDIA/NemoClaw](https://github.com/NVIDIA/NemoClaw) | Sandboxes & isolation | Rust | Apache-2.0 | 23,330 (▲77) | Hot | 86 | very active | 0d ago | 9mo | 14 |
| [agent0ai/agent-zero](https://github.com/agent0ai/agent-zero) | Agentic attack frameworks | Python | NOASSERTION | 20,244 (▲41) | Mature | 80 | very active | 1d ago | 2.6y | 4 |
| [opensandbox-group/OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) | Sandboxes & isolation | Go | Apache-2.0 | 18,675 (▲127) | Hot | 98 | very active | 0d ago | 1.0y | 45 |
| [GreyDGL/PentestGPT](https://github.com/GreyDGL/PentestGPT) | Agentic attack frameworks | Python | MIT | 17,168 (▲171) | Mature | 44 | active | 4d ago | 3.8y | 1 |
| [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | Agentic attack frameworks | Python | MIT | 17,071 (▲849) | Declining | 23 | slowing | 4mo ago | 1.5y | 0 |
| [e2b-dev/E2B](https://github.com/e2b-dev/E2B) | Sandboxes & isolation | Python | Apache-2.0 | 15,405 (▲88) | Classic | 79 | very active | 0d ago | 3.8y | 11 |
| [TencentCloud/CubeSandbox](https://github.com/TencentCloud/CubeSandbox) | Sandboxes & isolation | Go | NOASSERTION | 13,767 (▲70) | Hot | 93 | very active | 0d ago | 8mo | 26 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | Red-teaming the agent | Python | Apache-2.0 | 13,587 (▲2,288) | Classic | 76 | very active | 6d ago | 3.6y | 12 |
| [qybaihe/bla](https://github.com/qybaihe/bla) | Detection, audit & threat intel | TypeScript | MIT | 9,376 (▲314) | Hot | 80 | very active | 0d ago | 2mo | 4 |
| [Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard) | Red-teaming the agent | Python | Apache-2.0 | 8,117 (▲104) | Mature | 93 | very active | 17d ago | 2.0y | 25 |
| [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | Runtime boundaries | Python | NOASSERTION | 7,891 (▲152) | Classic | 81 | very active | 6d ago | 3.7y | 15 |
| [elder-plinius/T3MP3ST](https://github.com/elder-plinius/T3MP3ST) | Agentic attack frameworks | TypeScript | AGPL-3.0 | 7,656 (▲171) | Declining | 31 | slowing | 3mo ago | 5mo | 0 |
| [microsoft/agent-governance-toolkit](https://github.com/microsoft/agent-governance-toolkit) | Runtime boundaries | Python | MIT | 6,869 (▲63) | Hot | 79 | very active | 0d ago | 10mo | 14 |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | Red-teaming the agent | Python | MIT | 5,469 (▲59) | Classic | 98 | very active | 0d ago | 3.0y | 40 |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | Skill & MCP supply chain | Python | Apache-2.0 | 5,187 (▲106) | Hot | 83 | very active | 0d ago | 6mo | 17 |
| [IBM/mcp-context-forge](https://github.com/IBM/mcp-context-forge) | Runtime boundaries | Python | Apache-2.0 | 5,089 (▲41) | Hot | 98 | very active | 4d ago | 1.6y | 30 |
| [meta-llama/PurpleLlama](https://github.com/meta-llama/PurpleLlama) | Red-teaming the agent | Python | NOASSERTION | 4,546 (▲11) | Classic | 53 | active | 5d ago | 3.1y | 5 |
| [samugit83/redamon](https://github.com/samugit83/redamon) | Agentic attack frameworks | Python | MIT | 3,983 (▲122) | Hot | 78 | very active | 10d ago | 12mo | 3 |
| [snyk/agent-scan](https://github.com/snyk/agent-scan) | Skill & MCP supply chain | Python | Apache-2.0 | 3,403 (▲30) | Hot | 80 | very active | 4d ago | 1.7y | 11 |
| [confident-ai/deepteam](https://github.com/confident-ai/deepteam) | Red-teaming the agent | Python | Apache-2.0 | 3,183 (▲13) | Hot | 54 | very active | 18d ago | 1.8y | 7 |
| [cisco-ai-defense/skill-scanner](https://github.com/cisco-ai-defense/skill-scanner) | Skill & MCP supply chain | Python | NOASSERTION | 2,933 (▲59) | Hot | 78 | very active | 5d ago | 11mo | 18 |
| [sheeki03/tirith](https://github.com/sheeki03/tirith) | Runtime boundaries | Rust | AGPL-3.0 | 2,807 (▲11) | Rising | 80 | very active | 0d ago | 10mo | 2 |
| [splunk/attack_range](https://github.com/splunk/attack_range) | Detection, audit & threat intel | Python | Apache-2.0 | 2,603 (▲5) | Mature | 56 | active | 5d ago | 7.7y | 4 |
| [ThreatDefence/agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) | Detection, audit & threat intel | Python | MIT | 2,560 (▲182) | Hot | 78 | very active | 3d ago | 1mo | 11 |
| [kenryu42/cc-safety-net](https://github.com/kenryu42/cc-safety-net) | Runtime boundaries | TypeScript | MIT | 2,311 (▲43) | Hot | 79 | very active | 0d ago | 1.0y | 3 |
| [uber/ADR](https://github.com/uber/ADR) | Detection, audit & threat intel | Python | Apache-2.0 | 2,223 (▲34) | Hot | 66 | very active | 6d ago | 8mo | 10 |
| [perplexityai/SPACE](https://github.com/perplexityai/SPACE) | Sandboxes & isolation | Rust | Apache-2.0 | 2,214 (▲14) | Hot | 59 | very active | 0d ago | 2mo | 8 |
| [msoedov/agentic_security](https://github.com/msoedov/agentic_security) | Red-teaming the agent | Python | Apache-2.0 | 2,102 (▲16) | Mature | 66 | very active | 1d ago | 2.7y | 15 |
| [affaan-m/agentshield](https://github.com/affaan-m/agentshield) | Skill & MCP supply chain | TypeScript | MIT | 1,574 (▲29) | Declining | 42 | slowing | 2mo ago | 10mo | 0 |
| [PentesterFlow/agent](https://github.com/PentesterFlow/agent) | Agentic attack frameworks | TypeScript | Apache-2.0 | 1,497 (▲8) | Rising | 64 | active | 18d ago | 7mo | 2 |
| [erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything) | Skill & MCP supply chain | Rust | MIT | 1,391 (▲56) | Hot | 87 | very active | 0d ago | 1mo | 17 |
| [splx-ai/agentic-radar](https://github.com/splx-ai/agentic-radar) | Skill & MCP supply chain | Python | Apache-2.0 | 1,093 (▲5) | Declining | 41 | active | 1mo ago | 1.9y | 2 |
| [strands-agents/box](https://github.com/strands-agents/box) | Sandboxes & isolation | Rust | Apache-2.0 | 888 (▲15) | Hot | 84 | very active | 2d ago | 2mo | 10 |
| [chainguard-dev/malcontent](https://github.com/chainguard-dev/malcontent) | Skill & MCP supply chain | Go | Apache-2.0 | 706 (▲3) | Mature | 83 | very active | 1d ago | 2.9y | 18 |
| [martian56/redcell](https://github.com/martian56/redcell) | Agentic attack frameworks | Python | MIT | 549 (▲19) | Hot | 77 | very active | 0d ago | 4mo | 19 |
| [adithyan-ak/AgentHound](https://github.com/adithyan-ak/AgentHound) | Agentic attack frameworks | Go | Apache-2.0 | 477 (▲2) | Declining | 44 | active | 5d ago | 8mo | 0 |
| [GreyhavenHQ/greywall](https://github.com/GreyhavenHQ/greywall) | Sandboxes & isolation | Go | Apache-2.0 | 324 (▲2) | Declining | 45 | slowing | 2mo ago | 9mo | 0 |
| [AGGIB/Stroq](https://github.com/AGGIB/Stroq) | Runtime boundaries | TypeScript | Apache-2.0 | 264 | Hot | 79 | very active | 5d ago | 3mo | 6 |
| [gebruder/wirken](https://github.com/gebruder/wirken) | Runtime boundaries | Rust | MIT | 227 (▲1) | Rising | 79 | very active | 1d ago | 9mo | 1 |
| [mitre-atlas/atlas-data](https://github.com/mitre-atlas/atlas-data) | Detection, audit & threat intel | Python | NOASSERTION | 224 (▲3) | Mature | 56 | active | 5d ago | 5.0y | 1 |
| [aegisora-ai/aegisora](https://github.com/aegisora-ai/aegisora) | Runtime boundaries | TypeScript | MIT | 29 (▲5) | Hot | 76 | very active | 2d ago | 5mo | 13 |

## Task rankings: which tool for which job

Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a tool fits the job. Rows with fewer than three good options show a dash.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Detect an AI-agent intrusion in your SIEM** | `agentic-attack-detections`: Sentinel, Splunk, Elastic, Sigma; per-framework hunts | `ADR`: agent-aware detection and response | `atlas-data`: map alerts to ATLAS techniques | Agent attacks are fast and noisy: many tools, many ATT&CK tactics on one host in minutes. The repo ships a correlation rule for exactly that. |
| **Test that your detections actually fire** | `attack_range`: instrumented lab that replays attacks | `pentagi`: real agent traffic against the lab | `agentic-attack-detections`: sample PCAPs per framework | Detections nobody has seen fire are guesses. Point an agent framework at a lab and check the alerts. |
| **Block known attack agents at the edge** | `agentic-attack-detections`: WAF rules for Cloudflare, AWS, Azure + Suricata | `agentic-attack-detections`: STIX 2.1 feed for MISP / OpenCTI | — | User agents and probe markers are trivial to change; treat edge blocks as cheap friction, not detection. |
| **Know what attackers' agents can do (authorised testing)** | `strix`: agent teams with PoCs; very active | `pentagi`: fully autonomous, self-hosted | `shannon`: source-aware exploitation | Run them against your own staging to see your logs from the defender's side, then check the detections fire. |
| **Red-team your own agent for prompt injection** | `promptfoo`: agentic plugins, CI-friendly | `deepteam`: OWASP agentic categories | `agentic_security`: multi-step jailbreaks and fuzzing | Test with the agent's real tools attached: injection only becomes damage through a tool call. |
| **Probe the underlying model** | `garak`: widest probe library | `PurpleLlama`: CyberSecEval + Prompt Guard | `AI-Infra-Guard`: model + infra + MCP in one platform | Re-run on every model swap; jailbreak resistance changes between versions. |
| **Vet a skill or MCP server before installing** | `SkillSpector`: local, no LLM needed | `agent-scan`: MCP tool poisoning and toxic flows | `skill-scanner`: static + LLM pass | Read the skill as well; scanners flag patterns, not intent. `malcontent` adds a diff of capabilities between versions, which catches rug pulls. |
| **Gate risky agent actions at runtime** | `agent-governance-toolkit`: policy + identity + sandboxing | `cc-safety-net`: destructive git/fs commands | `aegisora`: allow / escalate / block with evidence | Blocklists are bypassable; pair with least-privilege credentials and a sandbox. |
| **Put one control point in front of every agent tool** | `mcp-context-forge`: MCP/A2A gateway with central auth and audit | `wirken`: identity, vault, tamper-evident log | `Guardrails`: content rails on the model side | A gateway gives you one log to hunt in — the same place the SIEM rules need to look. |
| **Find secrets your agents already leaked** | `Stroq`: scans Claude Code / Codex / Cursor sessions | `agentshield`: config and permission scan | — | Rotate anything it finds; session logs are often synced or backed up. |
| **Limit the blast radius when an agent is compromised** | `E2B`: microVM sandboxes, self-hostable | `box`: exec/fs/network restrictions | `CubeSandbox`: fast, concurrent sandboxes | Assume injection will succeed sometimes; design so a hijacked agent can reach nothing valuable. |

## Spotlight: what an agent attack looks like from the defender's side

[`ThreatDefence/agentic-attack-detections`](https://github.com/ThreatDefence/agentic-attack-detections) (MIT, created 2026-11) builds each framework's rules from that framework's source code and from public reports of its use. Its README (read 2026-12-06) describes:

- **Coverage.** About 65 framework folders, among them ARTEX, Cairn, PentAGI, HexStrike, CyberStrikeAI, Strix, Shannon, PentestGPT, CAI, Decepticon and Agent Zero, plus four offensive prompt packs. Separate `behaviors/` rules catch any agent whatever the framework, and `general/` rules catch intrusion steps any attacker takes.
- **Formats.** KQL for Sentinel and Defender XDR, Sigma, Suricata, Zeek, YARA and STIX 2.1, plus WAF rules for Cloudflare, AWS and Azure. There is one Splunk app, one Elastic import file and one Azure deployment template for Sentinel.
- **Indicators.** One CSV of more than 1,800 sourced indicators, plus feeds built from it for MISP and OpenCTI.
- **Exposure list.** A dated list of internet-reachable attack-framework consoles. The README says it records what is exposed and is not a detection feed.
- **Signals that recur:** framework-specific user agents (`artex-<role>/1.0`), placeholder probe paths, and unsigned `alg: none` JWT probes. The strongest signal is tempo: in Elastic, the correlation rule fires on three ATT&CK tactics against one host or user within 15 minutes.
- **Try it locally:** run the bundled ARTEX sample capture through Suricata (one command, in the README). The capture is synthetic test traffic, not a recorded intrusion.

**Frameworks it covers that were left unstarred on purpose** (checked on GitHub 2026-12-27):

| Framework | What it is | Why not starred |
|---|---|---|
| [aliasrobotics/cai](https://github.com/aliasrobotics/cai) | Cybersecurity AI framework for offence and defence | archived upstream (2026-08), custom licence |
| [westonbrown/Cyber-AutoAgent](https://github.com/westonbrown/Cyber-AutoAgent) | autonomous cyber-operations agent | archived upstream (2025-11) |

## By layer

### Agentic attack frameworks

_Agents that run intrusions. They are useful for testing your own systems, and they show you what to look for in your logs._

- **[usestrix/strix](https://github.com/usestrix/strix)** · 82,920★ · Python · Hot  
  Open-source AI pentester: agent teams probe a running app and prove each finding with a PoC. A detection target in ThreatDefence's rule set.  
  <sub>topics: agents, artificial-intelligence, cybersecurity, penetration-testing, ai-penetration-testing, ai-pentesting, ai-security, bug-bounty</sub>
- **[KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)** · 55,374★ · TypeScript · Hot  
  AI pentester for web apps and APIs: reads the source, then exploits the live app to confirm attack paths.  
  <sub>topics: penetration-testing, pentesting, security-audit, security-automation, security-tools, ai-penetration-testing, ai-security, cybersecurity</sub>
- **[mukul975/Anthropic-Cybersecurity-Skills](https://github.com/mukul975/Anthropic-Cybersecurity-Skills)** · 38,291★ · Python · Declining  
  817 offensive and defensive skills for agents mapped to ATT&CK, ATLAS and D3FEND — the kind of skill pack that turns a coding agent into an operator.  
  <sub>topics: ai-agents, claude-code, cybersecurity, incident-response, mitre-attack, penetration-testing, red-team, security</sub>
- **[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi)** · 37,102★ · Go · Mature  
  Fully autonomous multi-agent pentest system in Go: planner, researcher and executor agents drive a Kali toolset inside Docker.  
  <sub>topics: ai-agents, ai-security-tool, autonomous-agents, golang, graphql, multi-agent-system, penetration-testing-tools, react</sub>
- **[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon)** · 27,046★ · Python · Hot  
  Autonomous hacking agent for red teams; one of the frameworks with its own detection folder and exposed-console tracking.  
  <sub>topics: agent, ai, cybersecurity, hacking, langchain, langgraph, llm, generative-ai</sub>
- **[agent0ai/agent-zero](https://github.com/agent0ai/agent-zero)** · 20,244★ · Python · Mature  
  General-purpose agent framework, not an attack tool by design — but it shows up in public reporting of agent-run intrusions, so detections cover it.  
  <sub>topics: agent, ai, assistant, autonomous, linux, zero</sub>
- **[GreyDGL/PentestGPT](https://github.com/GreyDGL/PentestGPT)** · 17,168★ · Python · Mature  
  The original LLM pentest assistant (USENIX Security '24), now an agentic framework.  
  <sub>topics: penetration-testing, python, large-language-models, llm</sub>
- **[0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai)** · 17,071★ · Python · Declining  
  MCP server that hands 150+ offensive tools to any agent (Claude, GPT, Copilot); declining, but widely reported in real intrusions.  
  <sub>topics: 0x4m4, ai, ai-agents, ai-cybersecurity, ai-hacking, ai-penetration-testing, ai-security-tool, artificial-intelligence</sub>
- **[elder-plinius/T3MP3ST](https://github.com/elder-plinius/T3MP3ST)** · 7,656★ · TypeScript · Declining  
  Autonomous red-teaming meta-harness that drives several offensive agents at once; also tracked as an exposed console.  
  <sub>topics: agents, ai, multi-agent, offensive-security, redteam</sub>
- **[samugit83/redamon](https://github.com/samugit83/redamon)** · 3,983★ · Python · Hot  
  Self-hosted AI pentest framework that maps the attack surface into a graph, then attacks it autonomously.  
  <sub>topics: ai-pentesting, autonomous-agents, bug-bounty, kali-linux, llm-agents, mcp, penetration-testing-tools, agentic-ai</sub>
- **[PentesterFlow/agent](https://github.com/PentesterFlow/agent)** · 1,497★ · TypeScript · Rising  
  Agentic offensive-security CLI in the terminal; declining, but its traffic is covered by the detection rules.  
  <sub>topics: ai, ai-agents, bugbounty, penetration-testing, security-audit, security-automation</sub>
- **[martian56/redcell](https://github.com/martian56/redcell)** · 549★ · Python · Hot  
  AI red-team platform: LLM agents run a pentest end to end inside a Kali container and write the report.  
  <sub>topics: ai-agents, autonomous-agents, cybersecurity, langgraph, litellm, llm, offensive-security, penetration-testing</sub>
- **[adithyan-ak/AgentHound](https://github.com/adithyan-ak/AgentHound)** · 477★ · Go · Declining  
  Offensive framework aimed at AI agent infrastructure itself: recon, credential looting, model exfiltration, poisoning.  
  <sub>topics: a2a, agentic-ai, ai-agents, ai-security, attack-paths, bloodhound, llm-security, mcp</sub>

### Detection, audit & threat intel

_Rules, threat intel and audit trails, so you see an agent attack you, or catch your own agent doing something it wasn't asked to do._

- **[ifixai-ai/iFixAi](https://github.com/ifixai-ai/iFixAi)** · 47,315★ · Python · Hot  
  Independent auditing of AI agents: checks whether an agent did what it was asked to, run by a human or by the agent itself.  
  <sub>topics: ai, diagnostic-tool, agent-evaluation, ai-alignment, ai-evaluation, ai-governance, ai-safety, cli</sub>
- **[qybaihe/bla](https://github.com/qybaihe/bla)** · 9,376★ · TypeScript · Hot  
  Blue-defence MCP server and CLI that hardens shipped code (JS/TS, Electron, WASM, Python, binaries) against LLM-driven reverse engineering.  
  <sub>topics: adversarial-ai, claude-code, cursor, electron-security, llm-security, mcp, mcp-server, obfuscation</sub>
- **[splunk/attack_range](https://github.com/splunk/attack_range)** · 2,603★ · Python · Mature  
  Builds instrumented local or cloud labs, replays attacks and checks which detections fire — the place to test agent-attack rules.  
  <sub>topics: attack-range, attack-simulation, adversary, simulation, simulations, detection, lab</sub>
- **[ThreatDefence/agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections)** · 2,560★ · Python · Hot  
  Detection rules, hunts and 1,800+ sourced indicators for ~65 agentic attack frameworks, in KQL, Sigma, Suricata, Zeek, YARA, STIX and WAF form.  
  <sub>topics: agentic-ai, ai-security, blue-team, defender-xdr, detection-engineering, ioc, kql, llm-security</sub>
- **[uber/ADR](https://github.com/uber/ADR)** · 2,223★ · Python · Hot  
  Uber's agent detection and response: observability, security benchmarks and threat detection for enterprise agents.  
  <sub>topics: agent-security, ai-agents, ai-security, benchmark, llm-security, mcp, model-context-protocol, prompt-injection</sub>
- **[mitre-atlas/atlas-data](https://github.com/mitre-atlas/atlas-data)** · 224★ · Python · Mature  
  MITRE ATLAS tactics, techniques and case studies as data — the shared vocabulary for attacks on and by AI systems.  
  <sub>topics: mitre-atlas, ai-security, machine-learning, security, mitre-attack</sub>

### Red-teaming the agent

_Attack your own agent and model before someone else does._

- **[promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)** · 28,949★ · TypeScript · Classic  
  Red-team and eval agents, prompts and RAG in CI: prompt injection, data leaks, excessive agency, OWASP LLM Top 10 plugins.  
  <sub>topics: llm, prompt-engineering, prompts, llmops, prompt-testing, testing, rag, evaluation</sub>
- **[NVIDIA/garak](https://github.com/NVIDIA/garak)** · 13,587★ · Python · Classic  
  LLM vulnerability scanner with a broad probe library for jailbreaks, injection, leakage and toxic output.  
  <sub>topics: ai, llm-evaluation, llm-security, security-scanners, vulnerability-assessment</sub>
- **[Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard)** · 8,117★ · Python · Mature  
  Full-stack AI red-teaming platform: agent scan, skill scan, MCP scan and AI infrastructure checks.  
  <sub>topics: agent, llm, scanner, security, vulnerability, agent-security, ai-red-teaming, ai-security</sub>
- **[microsoft/PyRIT](https://github.com/microsoft/PyRIT)** · 5,469★ · Python · Classic  
  Microsoft's red-teaming toolkit: automated multi-turn attack strategies with scoring.  
  <sub>topics: ai-red-team, generative-ai, red-team-tools, responsible-ai, ai-attacks, ai-evals, ai-evaluation, ai-evaluation-tools</sub>
- **[meta-llama/PurpleLlama](https://github.com/meta-llama/PurpleLlama)** · 4,546★ · Python · Classic  
  Meta's LLM security suite: CyberSecEval benchmarks, Prompt Guard and LlamaFirewall for agent guardrails.  
  <sub>topics: —</sub>
- **[confident-ai/deepteam](https://github.com/confident-ai/deepteam)** · 3,183★ · Python · Hot  
  Red-teams LLMs and agents against OWASP-style vulnerability classes, including agentic ones.  
  <sub>topics: llm-guardrails, llm-red-teaming, llm-safety, python, llm-seecurity</sub>
- **[msoedov/agentic_security](https://github.com/msoedov/agentic_security)** · 2,102★ · Python · Mature  
  Agentic LLM vulnerability scanner: multi-step jailbreaks, fuzzing and RL-driven attacks against an HTTP endpoint.  
  <sub>topics: llm-guardrails, llm-security, llm-jailbreaks, llm-scanner, llm-vulnerabilities, llm-fuzzer, llm-fuzzing, llm-fuzzer-aggregator</sub>

### Skill & MCP supply chain

_Skills and MCP servers are code and instructions you install with your own permissions. Scan them first._

- **[NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector)** · 30,931★ · Python · Hot  
  Scans agent skills for malicious patterns and prompt-injection risk before install; runs fully local.  
  <sub>topics: agent-security, agent-skills, agentic-ai, ai-security, claude-code, mcp, prompt-injection, security-scanner</sub>
- **[NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator)** · 5,187★ · Python · Hot  
  Multi-tier quality gates for skills and plugins, with a security-scan tier.  
  <sub>topics: agentic-ai, evaluation, agent-evaluation, agent-security, skills, agent-skills, benchmark, claude-code</sub>
- **[snyk/agent-scan](https://github.com/snyk/agent-scan)** · 3,403★ · Python · Hot  
  Scanner for agents, MCP servers and skills (formerly mcp-scan): tool poisoning, toxic flows, rug pulls.  
  <sub>topics: agent, ai, mcp, modelcontextprotocol, security</sub>
- **[cisco-ai-defense/skill-scanner](https://github.com/cisco-ai-defense/skill-scanner)** · 2,933★ · Python · Hot  
  Static plus LLM-assisted scanner for agent skills.  
  <sub>topics: agent, agent-skills, security</sub>
- **[affaan-m/agentshield](https://github.com/affaan-m/agentshield)** · 1,574★ · TypeScript · Declining  
  Scans agent configs, MCP servers and tool permissions; CLI, GitHub Action and plugin.  
  <sub>topics: ai-agent, anthropic, claude-code, hackathon, mcp, opus, security</sub>
- **[erkamyaman/safe-anything](https://github.com/erkamyaman/safe-anything)** · 1,391★ · Rust · Hot  
  Security reviewer for code and AI agents: 110 rules, lockfiles and MCP server checks.  
  <sub>topics: ai-agents, claude-code, codex, cursor, devsecops, mcp, osv, owasp</sub>
- **[splx-ai/agentic-radar](https://github.com/splx-ai/agentic-radar)** · 1,093★ · Python · Declining  
  Scans agentic workflows (LangGraph, CrewAI, n8n, OpenAI Agents) and maps their tools and vulnerabilities; declining.  
  <sub>topics: agentic-ai, agentic-framework, agentic-workflow, ai, ai-red-teaming, ai-security, cli, devsecops</sub>
- **[chainguard-dev/malcontent](https://github.com/chainguard-dev/malcontent)** · 706★ · Go · Mature  
  Supply-chain attack detection: reports what a package or binary is capable of and flags risky capability changes between versions.  
  <sub>topics: binary, reverse-engineering, linux, macos, malware-analysis, no-ghaudit-default-permissions</sub>

### Runtime boundaries

_Check each action as it happens: block, escalate or log it before it runs._

- **[NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails)** · 7,891★ · Python · Classic  
  Programmable input, output, dialogue and retrieval rails around an LLM app.  
  <sub>topics: agents, guardrails, python, safety, generative-ai, llms, nvidia, llm-safety</sub>
- **[microsoft/agent-governance-toolkit](https://github.com/microsoft/agent-governance-toolkit)** · 6,869★ · Python · Hot  
  Microsoft's agent governance: policy enforcement, zero-trust agent identity, execution sandboxing and reliability controls.  
  <sub>topics: agent-framework, ai-agents, ai-safety, compliance, governance, microsoft, owasp, policy-engine</sub>
- **[IBM/mcp-context-forge](https://github.com/IBM/mcp-context-forge)** · 5,089★ · Python · Hot  
  Gateway and registry in front of MCP, A2A and REST tools: one endpoint with central auth, guardrails and audit.  
  <sub>topics: agents, ai, api-gateway, asyncio, authentication-middleware, devops, docker, fastapi</sub>
- **[sheeki03/tirith](https://github.com/sheeki03/tirith)** · 2,807★ · Rust · Rising  
  Terminal guard for humans and agents: homograph URLs, pipe-to-shell, ANSI injection.  
  <sub>topics: cli, devtools, homograph-attack, rust, security, shell, supply-chain-security, terminal</sub>
- **[kenryu42/cc-safety-net](https://github.com/kenryu42/cc-safety-net)** · 2,311★ · TypeScript · Hot  
  Pre-execution guard that blocks destructive git and filesystem commands from coding agents.  
  <sub>topics: claude-code, claude-code-plugin, security, codex, pi-extension, ai-agents, ai-safety, coding-agent</sub>
- **[AGGIB/Stroq](https://github.com/AGGIB/Stroq)** · 264★ · TypeScript · Hot  
  Finds secrets already leaked into agent session logs, then guards the next session with local hooks.  
  <sub>topics: agent-security, ai-agents, ai-security, claude-code, coding-agents, developer-tools, firewall, hooks</sub>
- **[gebruder/wirken](https://github.com/gebruder/wirken)** · 227★ · Rust · Rising  
  Gateway for autonomous agents: identity, per-channel isolation, credential vault and tamper-evident audit log.  
  <sub>topics: ai-agent, audit, enterprise, gateway, llm, matrix, mcp, rust</sub>
- **[aegisora-ai/aegisora](https://github.com/aegisora-ai/aegisora)** · 29★ · TypeScript · Hot  
  Execution boundary: ALLOW, ESCALATE or BLOCK each critical agent action, with tamper-evident evidence.  
  <sub>topics: agentic-ai, ai-agents, ai-governance, ai-safety, ai-security, autonomous-agents, llm-firewall, llm-security</sub>

### Sandboxes & isolation

_Assume compromise and keep the blast radius small._

- **[NVIDIA/NemoClaw](https://github.com/NVIDIA/NemoClaw)** · 23,330★ · Rust · Hot  
  Runs Hermes, Deep Agents and OpenClaw inside NVIDIA OpenShell with managed inference and policy.  
  <sub>topics: ai-agents, nvidia, openclaw, openshell, sandboxing, typescript, hermes, deep-agents</sub>
- **[opensandbox-group/OpenSandbox](https://github.com/opensandbox-group/OpenSandbox)** · 18,675★ · Go · Hot  
  Extensible sandbox runtime for AI agents.  
  <sub>topics: ai, ai-infra, kubernetes, sandbox, ai-agent, aaif</sub>
- **[e2b-dev/E2B](https://github.com/e2b-dev/E2B)** · 15,405★ · Python · Classic  
  The best-known open sandbox for agent code: Firecracker microVMs with SDKs; self-hostable.  
  <sub>topics: ai, gpt, openai, python, software, typescript, react, devtools</sub>
- **[TencentCloud/CubeSandbox](https://github.com/TencentCloud/CubeSandbox)** · 13,767★ · Go · Hot  
  Lightweight, concurrent sandboxes for agent code execution.  
  <sub>topics: agents, container, sandbox</sub>
- **[perplexityai/SPACE](https://github.com/perplexityai/SPACE)** · 2,214★ · Rust · Hot  
  Perplexity's sandbox platform for agent and user code with pluggable runtimes.  
  <sub>topics: —</sub>
- **[strands-agents/box](https://github.com/strands-agents/box)** · 888★ · Rust · Hot  
  Rust sandbox that restricts what an agent can execute, read, write and reach on the network.  
  <sub>topics: agentic-ai, agents, ai, ai-agents, ai-safety, containment, egress, harness</sub>
- **[GreyhavenHQ/greywall](https://github.com/GreyhavenHQ/greywall)** · 324★ · Go · Declining  
  Container-free, deny-by-default sandbox for coding agents, enforced by the kernel (filesystem, network, syscalls).  
  <sub>topics: agents, claude-code, llm, macos, opencode, sandbox, sandbox-ai, security</sub>

## Graph analysis: how they relate

**Community clustering.** These 49 tools span **20 of the graph's 48 communities**.

- **Community 18** (7): `usestrix/strix`, `KeygraphHQ/shannon`, `samugit83/redamon`, `martian56/redcell`, `mukul975/Anthropic-Cybersecurity-Skills`, `AGGIB/Stroq`, `aegisora-ai/aegisora`
- **Community 4** (6): `ifixai-ai/iFixAi`, `NVIDIA/garak`, `NVIDIA/SkillSpector`, `NVIDIA/SkillEvaluator`, `opensandbox-group/OpenSandbox`, `NVIDIA/NemoClaw`
- **Community 23** (5): `adithyan-ak/AgentHound`, `ThreatDefence/agentic-attack-detections`, `uber/ADR`, `msoedov/agentic_security`, `Tencent/AI-Infra-Guard`
- **Community 6** (4): `splunk/attack_range`, `qybaihe/bla`, `chainguard-dev/malcontent`, `IBM/mcp-context-forge`
- **Community 34** (3): `elder-plinius/T3MP3ST`, `affaan-m/agentshield`, `GreyhavenHQ/greywall`
- **Community 9** (3): `PentesterFlow/agent`, `confident-ai/deepteam`, `NVIDIA-NeMo/Guardrails`
- **Community 10** (2): `vxcontrol/pentagi`, `0x4m4/hexstrike-ai`
- **Community 13** (2): `BitterSecurity/Decepticon`, `kenryu42/cc-safety-net`
- **Community 11** (2): `mitre-atlas/atlas-data`, `cisco-ai-defense/skill-scanner`
- **Community 16** (2): `promptfoo/promptfoo`, `erkamyaman/safe-anything`
- **Community 8** (2): `microsoft/PyRIT`, `microsoft/agent-governance-toolkit`
- **Community 33** (2): `splx-ai/agentic-radar`, `sheeki03/tirith`
- **Community 15** (2): `gebruder/wirken`, `strands-agents/box`

**Centrality (PageRank in the full 3,472-repo graph):**

- `AGGIB/Stroq` — PageRank 0.0007
- `kenryu42/cc-safety-net` — PageRank 0.0006
- `NVIDIA-NeMo/Guardrails` — PageRank 0.0006
- `sheeki03/tirith` — PageRank 0.0005
- `microsoft/agent-governance-toolkit` — PageRank 0.0005
- `e2b-dev/E2B` — PageRank 0.0005
- `uber/ADR` — PageRank 0.0005
- `splx-ai/agentic-radar` — PageRank 0.0005
- `NVIDIA/SkillSpector` — PageRank 0.0005
- `GreyDGL/PentestGPT` — PageRank 0.0004

**Direct links between tools in this report** (top similarity edges):

- `NVIDIA/SkillEvaluator` ⇄ `NVIDIA/SkillSpector` (w=0.924) — topics: agentic-ai, agent-security, agent-skills, claude-code; authors: chrisknvidia, rng1995
- `NVIDIA/SkillSpector` ⇄ `NVIDIA/garak` (w=0.661) — authors: github-actions[bot]
- `microsoft/agent-governance-toolkit` ⇄ `microsoft/PyRIT` (w=0.654) — topics: ai-safety, security; authors: dependabot[bot]
- `AGGIB/Stroq` ⇄ `uber/ADR` (w=0.607) — topics: agent-security, ai-agents, ai-security, claude-code; authors: dependabot[bot]
- `AGGIB/Stroq` ⇄ `aegisora-ai/aegisora` (w=0.420) — topics: agent-security, ai-agents, ai-security, llm-security; authors: dependabot[bot]
- `cisco-ai-defense/skill-scanner` ⇄ `snyk/agent-scan` (w=0.383) — topics: agent, security
- `KeygraphHQ/shannon` ⇄ `usestrix/strix` (w=0.333) — topics: penetration-testing, security-automation, ai-penetration-testing, ai-security
- `uber/ADR` ⇄ `aegisora-ai/aegisora` (w=0.322) — topics: agent-security, ai-agents, ai-security, llm-security; authors: dependabot[bot]
- `martian56/redcell` ⇄ `samugit83/redamon` (w=0.300) — topics: autonomous-agents, cybersecurity, penetration-testing, red-team
- `martian56/redcell` ⇄ `mukul975/Anthropic-Cybersecurity-Skills` (w=0.262) — topics: ai-agents, cybersecurity, llm, penetration-testing
- `strands-agents/box` ⇄ `gebruder/wirken` (w=0.229) — topics: llm, mcp, rust, sandbox
- `0x4m4/hexstrike-ai` ⇄ `BitterSecurity/Decepticon` (w=0.229) — topics: ai, ai-penetration-testing, generative-ai, llm
- `adithyan-ak/AgentHound` ⇄ `uber/ADR` (w=0.227) — topics: ai-agents, ai-security, llm-security, mcp
- `martian56/redcell` ⇄ `usestrix/strix` (w=0.226) — topics: cybersecurity, offensive-security, penetration-testing, security
- `samugit83/redamon` ⇄ `mukul975/Anthropic-Cybersecurity-Skills` (w=0.226) — topics: mcp, cybersecurity, ethical-hacking, osint
- …and 15 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| microsoft/PyRIT | 98 | Classic | very active | 5 | 38% | 26 |
| IBM/mcp-context-forge | 98 | Hot | very active | 6 | 13% | 34 |
| opensandbox-group/OpenSandbox | 98 | Hot | very active | 6 | 19% | 199 |
| Tencent/AI-Infra-Guard | 93 | Mature | very active | 4 | 23% | 69 |
| TencentCloud/CubeSandbox | 93 | Hot | very active | 4 | 21% | 72 |
| ifixai-ai/iFixAi | 88 | Hot | very active | 3 | 35% | 24 |
| erkamyaman/safe-anything | 87 | Hot | very active | 3 | 23% | 6 |
| NVIDIA/NemoClaw | 86 | Hot | very active | 4 | 19% | 3 |
| strands-agents/box | 84 | Hot | very active | 3 | 26% | 13 |
| NVIDIA/SkillEvaluator | 83 | Hot | very active | 2 | 40% | 19 |
| chainguard-dev/malcontent | 83 | Mature | very active | 2 | 42% | 135 |
| NVIDIA-NeMo/Guardrails | 81 | Classic | very active | 2 | 35% | 35 |
| agent0ai/agent-zero | 80 | Mature | very active | 1 | 95% | 78 |
| qybaihe/bla | 80 | Hot | very active | 1 | 62% | 92 |
| snyk/agent-scan | 80 | Hot | very active | 2 | 43% | 154 |
| sheeki03/tirith | 80 | Rising | very active | 1 | 91% | 94 |
| usestrix/strix | 79 | Hot | very active | 2 | 37% | 33 |
| promptfoo/promptfoo | 79 | Classic | very active | 1 | 81% | 436 |
| kenryu42/cc-safety-net | 79 | Hot | very active | 1 | 61% | 123 |
| AGGIB/Stroq | 79 | Hot | very active | 1 | 57% | 41 |
| gebruder/wirken | 79 | Rising | very active | 1 | 100% | 93 |
| microsoft/agent-governance-toolkit | 79 | Hot | very active | 1 | 68% | 19 |
| e2b-dev/E2B | 79 | Classic | very active | 1 | 67% | 713 |
| BitterSecurity/Decepticon | 78 | Hot | very active | 1 | 66% | 88 |
| samugit83/redamon | 78 | Hot | very active | 1 | 97% | 20 |
| ThreatDefence/agentic-attack-detections | 78 | Hot | very active | 1 | 68% | 17 |
| cisco-ai-defense/skill-scanner | 78 | Hot | very active | 2 | 33% | 28 |
| martian56/redcell | 77 | Hot | very active | 1 | 50% | 61 |
| NVIDIA/SkillSpector | 77 | Hot | very active | 1 | 60% | 28 |
| NVIDIA/garak | 76 | Classic | very active | 1 | 63% | 35 |
| aegisora-ai/aegisora | 76 | Hot | very active | 1 | 62% | 13 |
| KeygraphHQ/shannon | 73 | Hot | very active | 1 | 54% | 33 |
| vxcontrol/pentagi | 72 | Mature | very active | 1 | 75% | 11 |
| uber/ADR | 66 | Hot | very active | 1 | 54% | 3 |
| msoedov/agentic_security | 66 | Mature | very active | 1 | 69% | 20 |
| PentesterFlow/agent | 64 | Rising | active | 1 | 95% | 21 |
| perplexityai/SPACE | 59 | Hot | very active | 1 | 78% | 0 |
| mitre-atlas/atlas-data | 56 | Mature | active | 1 | 100% | 25 |
| splunk/attack_range | 56 | Mature | active | 2 | 25% | 12 |
| confident-ai/deepteam | 54 | Hot | very active | 1 | 67% | 3 |
| meta-llama/PurpleLlama | 53 | Classic | active | 2 | 46% | 0 |
| mukul975/Anthropic-Cybersecurity-Skills | 50 | Declining | active | 1 | 100% | 4 |
| GreyhavenHQ/greywall | 45 | Declining | slowing | 0 | — | 22 |
| GreyDGL/PentestGPT | 44 | Mature | active | 1 | 100% | 11 |
| adithyan-ak/AgentHound | 44 | Declining | active | 0 | — | 3 |
| affaan-m/agentshield | 42 | Declining | slowing | 0 | — | 6 |
| splx-ai/agentic-radar | 41 | Declining | active | 1 | 50% | 24 |
| elder-plinius/T3MP3ST | 31 | Declining | slowing | 0 | — | 1 |
| 0x4m4/hexstrike-ai | 23 | Declining | slowing | 0 | — | 0 |

Watch items (declining, abandoned or no push in 90+ days): `0x4m4/hexstrike-ai` (Declining, 4mo since push), `GreyhavenHQ/greywall` (Declining, 2mo since push), `adithyan-ak/AgentHound` (Declining, 5d since push), `affaan-m/agentshield` (Declining, 2mo since push), `elder-plinius/T3MP3ST` (Declining, 3mo since push), `mukul975/Anthropic-Cybersecurity-Skills` (Declining, 0d since push), `splx-ai/agentic-radar` (Declining, 1mo since push). Prefer the maintained alternative in the same layer.

**Single-maintainer risk:** 27 of 49 tools have a bus factor of 1, including young, fast-moving defensive projects such as `shannon`, `Anthropic-Cybersecurity-Skills`, `pentagi`, `SkillSpector`, `promptfoo`. Pin versions and read the changes before you upgrade security tooling.

## Which one should you use?

- **You run a SOC or a SIEM:** deploy `agentic-attack-detections` for your stack (Sentinel template, Splunk app or Elastic import). Enable the correlation rules first, test them in an `attack_range` lab, and use `atlas-data` to put a name on what fires.
- **You expose a web app or API:** add its WAF rules at the edge as cheap friction, then pentest staging with `strix`, `pentagi` or `shannon` and confirm the detections fire on that traffic.
- **You ship an agent:** red-team it with its tools attached (`promptfoo`, `deepteam`), probe the model with `garak`, and route its tools through one gateway (`mcp-context-forge`) so there is one place to log and block. `agent-governance-toolkit` adds policy and identity on top.
- **You use coding agents daily:** scan skills and MCP servers first (`SkillSpector`, `agent-scan`), guard commands (`cc-safety-net`, `tirith`), check old sessions for leaked keys (`Stroq`), and run untrusted work in a sandbox (`E2B`, `box` or `greywall`).

## Adjacent (deliberately not listed)

- **elder-plinius/CL4R1T4S** (54,571★) — leaked system prompts — material for understanding injection, not a tool
- **asgeirtj/system_prompts_leaks** (75,498★) — the same idea, kept current — reference, not a defence
- **davidondrej/jailbreak-autoresearch** (556★) — automated jailbreak research; stale and not a defensive tool
- **guardrails-ai/guardrails** (7,726★) — output validators — covered in *Security for Builders*
- **DataFog/datafog-python** (84★) — PII firewall for agents — covered in *Pseudonymizing & Anonymizing Data*
- **OWASP/www-project-top-10-for-large-language-model-applications** (1,570★) — the OWASP LLM Top 10 — the risk taxonomy red-team tools test against; a reference, not a tool
- **LLMSecurity/awesome-agent-skills-security** (333★) — a curated list of skill-security attacks, defences and benchmarks — reading list
- **morluto/rea** (513,588★) — reverse-engineering agent — offensive research tooling, not agent-threat specific
- **bridge-mind/BridgeWard** (40★) — prompt-injection defence skill; no commits in 7 months
- General security tooling for builders (SAST, secrets, cloud posture, access) — see *Security for Builders & Their AI Agents*; this guide is about threats specific to agents.

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (pentest / red team / prompt injection / jailbreak / guardrail / threat / attack / detection / sandbox / skill scan / MCP security) over the starred set, then manual curation into a three-threat, six-layer model built around `ThreatDefence/agentic-attack-detections`. 19 repos were starred for this guide on 2026-12-06 after a discovery run (`scripts/discover.mjs`), chosen by hand from 46 candidates.
- **Frozen facts**: the coverage, formats and indicator counts in the spotlight come from that repo's README, retrieved 2026-12-06. The project is weeks old and changes daily, so check the live README. The unstarred-framework table was checked against the GitHub API on the same day.
- **Task rankings** are judgement calls based on each project's documentation, not head-to-head benchmarks.
- **Authorised use only**: offensive frameworks and red-teaming tools are for systems you own or are permitted to test.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 49 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
