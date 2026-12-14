# Security for Builders & Their AI Agents — Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,118 starred repos (snapshot `2026-12-14T23:11:43.276Z`), cross-referenced with the repo-similarity graph (3,118 nodes / 10,433 edges, 39 communities).
>
> Generated 2026-12-14 by `scripts/reports/security_for_builders.py` (regenerate any time — no API cost).

![Top tools by stars](assets/security-for-builders-top-tools.svg)

![Tools per category](assets/security-for-builders-categories.svg)


## Executive summary

- **37 tools** in your stars (**772,418★** combined), in seven layers:
  - **Code & dependency scanning** (4): `open-code-review`, `trivy`, `semgrep`, `syft`
  - **Secrets & credentials** (5): `infisical`, `trufflehog`, `varlock`, `onetimesecret`, `agent-vault`
  - **AI pentesting & security review** (8): `security-audit-skill`, `strix`, `shannon`, `nuclei`, `codex-security`, `nikto`, `defending-code-reference-harness`, `claude-code-security-review`
  - **LLM red-teaming & guardrails** (7): `promptfoo`, `garak`, `AI-Infra-Guard`, `Guardrails`, `guardrails`, `PyRIT`, `deepteam`
  - **Agent & skill supply chain** (5): `SkillSpector`, `agent-scan`, `skill-scanner`, `tirith`, `cc-safety-net`
  - **Cloud & fleet posture** (4): `osquery`, `prowler`, `fleet`, `cloudfox`
  - **Access & network** (4): `tailscale`, `jumpserver`, `teleport`, `cloudflared`
- **The cheap wins come first.** Secret scanning, dependency/image scanning and closing public ports stop most real incidents for builders; they are boring, fast and run in CI.
- **AI changed both sides.** Agent pentesters (`shannon`, `strix`) and AI PR review (`claude-code-security-review`, `codex-security`) find logic flaws scanners miss — and your own agents are a new attack surface: prompt injection, leaked keys, malicious skills and destructive commands.
- **Treat agents like untrusted interns with root.** Keep credentials out of their reach (`varlock`, brokered access via `Infisical`), scan skills and MCP servers before installing them, and block destructive commands (`cc-safety-net`, `tirith`).
- **Red-team LLM features like any other input path.** `promptfoo`, `garak` and `PyRIT` make prompt-injection and leakage tests repeatable in CI.
- **Offensive tools are listed for testing what you own.** Pentest only systems you are authorised to test.

## The layers at a glance

| Layer | Question it answers | Tools in your stars |
|---|---|---|
| **Code & dependency scanning** | Is the code I ship, and what it depends on, vulnerable? | `open-code-review`, `trivy`, `semgrep`, `syft` |
| **Secrets & credentials** | Where do keys live, and have any leaked? | `infisical`, `trufflehog`, `varlock`, `onetimesecret`, `agent-vault` |
| **AI pentesting & security review** | Can someone actually break in? | `security-audit-skill`, `strix`, `shannon`, `nuclei`, `codex-security`, `nikto`, `defending-code-reference-harness`, `claude-code-security-review` |
| **LLM red-teaming & guardrails** | Can my LLM feature be tricked or made to leak? | `promptfoo`, `garak`, `AI-Infra-Guard`, `Guardrails`, `guardrails`, `PyRIT`, `deepteam` |
| **Agent & skill supply chain** | Can my coding agent, its skills or MCP servers hurt me? | `SkillSpector`, `agent-scan`, `skill-scanner`, `tirith`, `cc-safety-net` |
| **Cloud & fleet posture** | Is the infrastructure configured safely? | `osquery`, `prowler`, `fleet`, `cloudfox` |
| **Access & network** | Who and what can reach my systems? | `tailscale`, `jumpserver`, `teleport`, `cloudflared` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | AI pentesting & security review | JavaScript | MIT | 87,631 (▲1,371) | Hot | 59 | very active | 0d ago | 5mo | 22 |
| [usestrix/strix](https://github.com/usestrix/strix) | AI pentesting & security review | Python | Apache-2.0 | 80,454 (▲284) | Hot | 79 | very active | 0d ago | 1.4y | 6 |
| [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | Code & dependency scanning | Go | Apache-2.0 | 59,421 (▲111) | Hot | 93 | very active | 0d ago | 7mo | 40 |
| [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | AI pentesting & security review | TypeScript | AGPL-3.0 | 54,031 (▲962) | Hot | 73 | very active | 13d ago | 1.2y | 3 |
| [tailscale/tailscale](https://github.com/tailscale/tailscale) | Access & network | Go | BSD-3-Clause | 40,787 (▲60) | Classic | 96 | very active | 0d ago | 6.9y | 51 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | Code & dependency scanning | Go | Apache-2.0 | 40,219 (▲42) | Classic | 89 | very active | 0d ago | 7.7y | 35 |
| [Infisical/infisical](https://github.com/Infisical/infisical) | Secrets & credentials | TypeScript | NOASSERTION | 34,105 (▲227) | Classic | 93 | very active | 0d ago | 4.4y | 18 |
| [projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei) | AI pentesting & security review | Go | MIT | 33,784 (▲49) | Classic | 80 | very active | 0d ago | 6.7y | 17 |
| [jumpserver/jumpserver](https://github.com/jumpserver/jumpserver) | Access & network | Python | GPL-3.0 | 32,135 (▲7) | Classic | 85 | very active | 1d ago | 12.5y | 15 |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | Secrets & credentials | Go | AGPL-3.0 | 30,063 (▲25) | Classic | 82 | very active | 0d ago | 10.0y | 24 |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | Agent & skill supply chain | Python | Apache-2.0 | 29,711 (▲141) | Hot | 77 | very active | 0d ago | 8mo | 4 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | LLM red-teaming & guardrails | TypeScript | MIT | 28,395 (▲97) | Classic | 79 | very active | 0d ago | 3.6y | 11 |
| [osquery/osquery](https://github.com/osquery/osquery) | Cloud & fleet posture | C++ | NOASSERTION | 23,876 (▲4) | Classic | 88 | very active | 1d ago | 12.4y | 34 |
| [gravitational/teleport](https://github.com/gravitational/teleport) | Access & network | Go | AGPL-3.0 | 21,201 (▲12) | Mature | 53 | active | 4d ago | 11.8y | 0 |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | Code & dependency scanning | C | LGPL-2.1 | 18,335 (▲18) | Classic | 87 | very active | 1d ago | 7.0y | 22 |
| [cloudflare/cloudflared](https://github.com/cloudflare/cloudflared) | Access & network | Go | Apache-2.0 | 17,021 (▼30) | Classic | 80 | very active | 1d ago | 9.2y | 16 |
| [prowler-cloud/prowler](https://github.com/prowler-cloud/prowler) | Cloud & fleet posture | Python | Apache-2.0 | 15,451 (▲10) | Classic | 93 | very active | 0d ago | 10.3y | 26 |
| [openai/codex-security](https://github.com/openai/codex-security) | AI pentesting & security review | TypeScript | Apache-2.0 | 14,729 (▲33) | Hot | 84 | very active | 0d ago | 5mo | 28 |
| [sullo/nikto](https://github.com/sullo/nikto) | AI pentesting & security review | Perl | NOASSERTION | 10,919 | Mature | 44 | active | 0d ago | 14.1y | 0 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | LLM red-teaming & guardrails | Python | Apache-2.0 | 10,439 (▲28) | Classic | 77 | very active | 0d ago | 3.6y | 16 |
| [anchore/syft](https://github.com/anchore/syft) | Code & dependency scanning | Go | Apache-2.0 | 10,062 (▲8) | Classic | 77 | very active | 0d ago | 6.6y | 30 |
| [anthropics/defending-code-reference-harness](https://github.com/anthropics/defending-code-reference-harness) | AI pentesting & security review | Python | NOASSERTION | 8,063 (▲8) | Declining | 21 | slowing | 4mo ago | 6mo | 0 |
| [Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard) | LLM red-teaming & guardrails | Python | Apache-2.0 | 7,953 (▲13) | Hot | 94 | very active | 4d ago | 2.0y | 25 |
| [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | LLM red-teaming & guardrails | Python | NOASSERTION | 7,697 (▲18) | Classic | 81 | very active | 0d ago | 3.7y | 15 |
| [guardrails-ai/guardrails](https://github.com/guardrails-ai/guardrails) | LLM red-teaming & guardrails | Python | Apache-2.0 | 7,690 (▲7) | Mature | 54 | active | 6d ago | 3.9y | 0 |
| [fleetdm/fleet](https://github.com/fleetdm/fleet) | Cloud & fleet posture | Go | NOASSERTION | 7,365 (▲10) | Classic | 93 | very active | 0d ago | 6.1y | 36 |
| [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | AI pentesting & security review | Python | MIT | 7,352 (▲16) | Declining | 7 | stale | 10mo ago | 1.4y | 0 |
| [dmno-dev/varlock](https://github.com/dmno-dev/varlock) | Secrets & credentials | TypeScript | MIT | 5,510 (▲99) | Hot | 78 | very active | 1d ago | 1.7y | 16 |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | LLM red-teaming & guardrails | Python | MIT | 5,357 (▲12) | Classic | 99 | very active | 0d ago | 3.0y | 43 |
| [snyk/agent-scan](https://github.com/snyk/agent-scan) | Agent & skill supply chain | Python | Apache-2.0 | 3,347 (▲10) | Hot | 83 | very active | 3d ago | 1.7y | 11 |
| [confident-ai/deepteam](https://github.com/confident-ai/deepteam) | LLM red-teaming & guardrails | Python | Apache-2.0 | 3,154 (▲4) | Hot | 56 | very active | 5d ago | 1.8y | 9 |
| [onetimesecret/onetimesecret](https://github.com/onetimesecret/onetimesecret) | Secrets & credentials | Ruby | MIT | 3,011 (▲2) | Classic | 83 | very active | 1d ago | 13.9y | 3 |
| [cisco-ai-defense/skill-scanner](https://github.com/cisco-ai-defense/skill-scanner) | Agent & skill supply chain | Python | NOASSERTION | 2,837 (▲8) | Hot | 79 | very active | 7d ago | 10mo | 14 |
| [sheeki03/tirith](https://github.com/sheeki03/tirith) | Agent & skill supply chain | Rust | AGPL-3.0 | 2,792 | Rising | 79 | very active | 1d ago | 10mo | 2 |
| [BishopFox/cloudfox](https://github.com/BishopFox/cloudfox) | Cloud & fleet posture | Go | MIT | 2,648 | Mature | 60 | active | 1mo ago | 4.3y | 2 |
| [Infisical/agent-vault](https://github.com/Infisical/agent-vault) | Secrets & credentials | Go | NOASSERTION | 2,640 (▲3) | Mature | 64 | active | 7d ago | 8mo | 5 |
| [kenryu42/cc-safety-net](https://github.com/kenryu42/cc-safety-net) | Agent & skill supply chain | TypeScript | MIT | 2,233 (▲6) | Hot | 79 | very active | 0d ago | 11mo | 3 |

## Task rankings: which tool for which job

Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a tool fits the job. Rows with fewer than three good options show a dash.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Catch vulnerable dependencies and images in CI** | `trivy`: one tool for CVEs, misconfig, secrets | `syft`: SBOM to know what you ship | `semgrep`: add custom rules for your own code | Fail the build on critical CVEs only; a noisy gate gets switched off. |
| **Stop secrets reaching git** | `trufflehog`: verifies which leaked keys are live | `varlock`: schema-only .env, scan + git hooks | `trivy`: secret scanning in the same pass | Rotate any key that was ever committed — deleting the commit is not enough. |
| **Keep credentials away from AI agents** | `varlock`: agents see the schema, never values | `infisical`: brokered access; the in-platform Agent Vault | `agent-vault`: the proxy idea, now deprecated standalone | An agent that holds a key can be prompt-injected into leaking it; broker the call instead. |
| **Security review of every pull request** | `codex-security`: find, validate and fix; actively maintained | `open-code-review`: self-hosted, any model | `claude-code-security-review`: simple Claude Action, but stale upstream — pin it | AI review finds logic flaws scanners miss; keep a deterministic scanner too. |
| **Pentest your own running app** | `shannon`: source-aware, proves exploits | `strix`: agentic pentest with PoCs | `nuclei`: fast known-vuln templates | Only against systems you own or are authorised to test; run against staging, not production. |
| **Audit a codebase with your coding agent** | `security-audit-skill`: multi-phase audit, verified findings | `defending-code-reference-harness`: threat model → scan → patch | `semgrep`: deterministic rules to confirm findings | Ask the agent to prove each finding; unverified AI findings waste triage time. |
| **Red-team an LLM app (prompt injection, leaks)** | `promptfoo`: red-team + evals in CI | `garak`: broad probe library | `PyRIT`: multi-turn attack campaigns | Re-run on every prompt or model change; regressions are common. |
| **Runtime guardrails for an LLM app** | `Guardrails`: programmable input/output/dialogue rails | `guardrails`: validators on outputs | — | Guardrails reduce risk, they don't remove it; design so an injected model can't do damage. |
| **Vet an agent skill or MCP server before installing** | `SkillSpector`: skill scanner, malicious patterns | `agent-scan`: MCP servers and skills | `skill-scanner`: static + LLM checks | Read the skill too: a scanner flags patterns, not intent. |
| **Stop a coding agent running destructive commands** | `cc-safety-net`: blocks destructive git/fs commands | `tirith`: pipe-to-shell, homograph URLs | — | Pair with permission prompts and a sandbox; a blocklist alone is bypassable. |
| **Cloud account security posture** | `prowler`: CIS/NIST checks across clouds | `cloudfox`: attacker's view of the same accounts | — | Start with the identity and public-exposure findings; they are the usual breach path. |
| **Know what's running on your machines** | `osquery`: SQL over system state | `fleet`: fleet-wide policies and vuln reports | — | Inventory first; you can't patch what you don't know is installed. |
| **Reach private services without opening ports** | `tailscale`: mesh VPN with identity | `cloudflared`: outbound tunnel to the edge | `teleport`: short-lived certs + audit | Close the public SSH port; identity-based access plus audit logs beats IP allowlists. |

## By layer

### Code & dependency scanning

_Static analysis, dependency and image scanning, SBOMs — the CI gate every project should have._

- **[alibaba/open-code-review](https://github.com/alibaba/open-code-review)** · 59,421★ · Go · Hot  
  AI code-review CLI from Alibaba: reads diffs, an LLM agent with tools writes line-level findings; vendor benchmark claims higher precision than a general agent.  
  <sub>topics: agent, code-review, code-review-assistant, harness, repository-level-context, agent-skills</sub>
- **[aquasecurity/trivy](https://github.com/aquasecurity/trivy)** · 40,219★ · Go · Classic  
  One scanner for vulnerabilities, misconfigurations, secrets and SBOMs across containers, Kubernetes, repos and cloud.  
  <sub>topics: security, security-tools, docker, containers, vulnerability-scanners, vulnerability-detection, vulnerability, golang</sub>
- **[semgrep/semgrep](https://github.com/semgrep/semgrep)** · 18,335★ · C · Classic  
  Fast static analysis with rules that look like the code they match; the open SAST default for custom checks across many languages.  
  <sub>topics: static-analysis, static-code-analysis, java, go, sast, semgrep, r2c, c</sub>
- **[anchore/syft](https://github.com/anchore/syft)** · 10,062★ · Go · Classic  
  Generates a software bill of materials (SBOM) from images and filesystems — the inventory you scan and ship.  
  <sub>topics: containers, docker, go, golang, static-analysis, tool, oci, sbom</sub>

### Secrets & credentials

_Finding leaked keys and keeping new ones out of git, logs and agent context._

- **[Infisical/infisical](https://github.com/Infisical/infisical)** · 34,105★ · TypeScript · Classic  
  Open-source secrets platform: secrets, certificates and access for apps, CI and AI agents; self-hostable.  
  <sub>topics: environment-variables, secret-management, secrets, security, open-source, secret-manager, postgres, security-tools</sub>
- **[trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog)** · 30,063★ · Go · Classic  
  Finds leaked credentials in git history, CI logs and buckets — and verifies which ones are still live.  
  <sub>topics: secret, trufflehog, credentials, security, devsecops, dynamic-analysis, security-tools, secrets</sub>
- **[dmno-dev/varlock](https://github.com/dmno-dev/varlock)** · 5,510★ · TypeScript · Hot  
  AI-safe .env files: agents read the schema, never the values; leak scanning, log redaction and plugins for 1Password, Vault and clouds.  
  <sub>topics: configuration, dotenv, env, env-vars, schema, security, validation</sub>
- **[onetimesecret/onetimesecret](https://github.com/onetimesecret/onetimesecret)** · 3,011★ · Ruby · Classic  
  Share a secret through a self-destructing link instead of chat or email.  
  <sub>topics: privacy, onetime, secrets, chat, email, messaging, onetimesecret</sub>
- **[Infisical/agent-vault](https://github.com/Infisical/agent-vault)** · 2,640★ · Go · Mature  
  Credential proxy for agents: the agent calls through the vault and never holds the key. Deprecated as a standalone repo — Infisical now ships it in-platform.  
  <sub>topics: agents, ai-agents, secrets-management</sub>

### AI pentesting & security review

_Testing the running system the way an attacker would — now increasingly with AI agents that prove each finding._

- **[cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)** · 87,631★ · JavaScript · Hot  
  Coding-agent skill for multi-phase security audits with independently verified, machine-readable findings.  
  <sub>topics: —</sub>
- **[usestrix/strix](https://github.com/usestrix/strix)** · 80,454★ · Python · Hot  
  Open-source AI penetration tester: agents probe your running app, confirm findings with proof-of-concepts and suggest fixes.  
  <sub>topics: agents, artificial-intelligence, cybersecurity, penetration-testing, ai-penetration-testing, ai-pentesting, ai-security, bug-bounty</sub>
- **[KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)** · 54,031★ · TypeScript · Hot  
  AI pentester for web apps and APIs that reads your source to find attack paths, then exploits them against the live app to prove them.  
  <sub>topics: penetration-testing, pentesting, security-audit, security-automation, security-tools, ai-penetration-testing, ai-security, cybersecurity</sub>
- **[projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei)** · 33,784★ · Go · Classic  
  Template-driven vulnerability scanner with thousands of community checks; fast, scriptable, CI-friendly.  
  <sub>topics: cve-scanner, subdomain-takeover, nuclei-engine, vulnerability-detection, vulnerability-assessment, vulnerability-scanner, security, attack-surface</sub>
- **[openai/codex-security](https://github.com/openai/codex-security)** · 14,729★ · TypeScript · Hot  
  OpenAI's CLI, SDK and GitHub Action for finding, validating and fixing vulnerabilities with Codex.  
  <sub>topics: ai-security, application-security, cli, code-scanning, codex, codex-security, cybersecurity, devsecops</sub>
- **[sullo/nikto](https://github.com/sullo/nikto)** · 10,919★ · Perl · Mature  
  The veteran web-server scanner: misconfigurations, dangerous files, outdated servers.  
  <sub>topics: —</sub>
- **[anthropics/defending-code-reference-harness](https://github.com/anthropics/defending-code-reference-harness)** · 8,063★ · Python · Declining  
  Reference skills for threat modelling, scanning, triage and patching, plus an autonomous scanning harness.  
  <sub>topics: security</sub>
- **[anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review)** · 7,352★ · Python · Declining  
  GitHub Action where Claude reviews each pull request for security issues.  
  <sub>topics: —</sub>

### LLM red-teaming & guardrails

_Attacking your own LLM features before someone else does, plus runtime rails._

- **[promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)** · 28,395★ · TypeScript · Classic  
  Test prompts, agents and RAG apps — including red-teaming and vulnerability scans for prompt injection and data leaks — from CLI or CI.  
  <sub>topics: llm, prompt-engineering, prompts, llmops, prompt-testing, testing, rag, evaluation</sub>
- **[NVIDIA/garak](https://github.com/NVIDIA/garak)** · 10,439★ · Python · Classic  
  LLM vulnerability scanner: probes a model or endpoint for jailbreaks, prompt injection, leakage and toxic output.  
  <sub>topics: ai, llm-evaluation, llm-security, security-scanners, vulnerability-assessment</sub>
- **[Tencent/AI-Infra-Guard](https://github.com/Tencent/AI-Infra-Guard)** · 7,953★ · Python · Hot  
  Full-stack AI red-teaming platform: scans agents, skills, MCP servers and AI infrastructure.  
  <sub>topics: agent, llm, scanner, security, vulnerability, agent-security, ai-red-teaming, ai-security</sub>
- **[NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails)** · 7,697★ · Python · Classic  
  Programmable runtime rails (input, output, dialogue, retrieval) around an LLM app.  
  <sub>topics: agents, guardrails, python, safety, generative-ai, llms, nvidia, llm-safety</sub>
- **[guardrails-ai/guardrails](https://github.com/guardrails-ai/guardrails)** · 7,690★ · Python · Mature  
  Validators that check and correct LLM output (schemas, PII, toxicity) at runtime.  
  <sub>topics: ai, foundation-model, gpt-3, llm, openai</sub>
- **[microsoft/PyRIT](https://github.com/microsoft/PyRIT)** · 5,357★ · Python · Classic  
  Microsoft's red-teaming toolkit for generative AI: automated attack strategies, scoring and multi-turn campaigns.  
  <sub>topics: ai-red-team, generative-ai, red-team-tools, responsible-ai, ai-attacks, ai-evals, ai-evaluation, ai-evaluation-tools</sub>
- **[confident-ai/deepteam](https://github.com/confident-ai/deepteam)** · 3,154★ · Python · Hot  
  Framework to red-team LLMs and agents against OWASP-style vulnerability categories.  
  <sub>topics: llm-guardrails, llm-red-teaming, llm-safety, python, llm-seecurity</sub>

### Agent & skill supply chain

_The newest layer: skills, MCP servers and agent commands are code you run with your permissions._

- **[NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector)** · 29,711★ · Python · Hot  
  Scans agent skills for vulnerabilities, malicious patterns and prompt-injection risk before you install them.  
  <sub>topics: agent-security, agent-skills, agentic-ai, ai-security, claude-code, mcp, prompt-injection, security-scanner</sub>
- **[snyk/agent-scan](https://github.com/snyk/agent-scan)** · 3,347★ · Python · Hot  
  Security scanner for AI agents, MCP servers and agent skills (formerly mcp-scan).  
  <sub>topics: agent, ai, mcp, modelcontextprotocol, security</sub>
- **[cisco-ai-defense/skill-scanner](https://github.com/cisco-ai-defense/skill-scanner)** · 2,837★ · Python · Hot  
  Static and LLM-assisted scanner for agent skills.  
  <sub>topics: agent, agent-skills, security</sub>
- **[sheeki03/tirith](https://github.com/sheeki03/tirith)** · 2,792★ · Rust · Rising  
  Terminal security for developers and agents: catches homograph URLs, pipe-to-shell installs and ANSI injection.  
  <sub>topics: cli, devtools, homograph-attack, rust, security, shell, supply-chain-security, terminal</sub>
- **[kenryu42/cc-safety-net](https://github.com/kenryu42/cc-safety-net)** · 2,233★ · TypeScript · Hot  
  Pre-execution guard for coding agents: blocks destructive git and filesystem commands before they run.  
  <sub>topics: claude, claude-code, claude-code-plugin, security, codex, pi-extension, ai-agents, ai-safety</sub>

### Cloud & fleet posture

_Configuration and inventory across cloud accounts and machines._

- **[osquery/osquery](https://github.com/osquery/osquery)** · 23,876★ · C++ · Classic  
  Query your machines' state (processes, packages, users) with SQL; the base of most open endpoint monitoring.  
  <sub>topics: security, monitoring, intrusion-detection, sql, hacktoberfest</sub>
- **[prowler-cloud/prowler](https://github.com/prowler-cloud/prowler)** · 15,451★ · Python · Classic  
  Cloud security posture checks for AWS, Azure, GCP and Kubernetes against CIS, NIST and other frameworks.  
  <sub>topics: security, security-tools, security-audit, security-hardening, hardening, aws, cis-benchmark, compliance</sub>
- **[fleetdm/fleet](https://github.com/fleetdm/fleet)** · 7,365★ · Go · Classic  
  Open device management built on osquery: inventory, policies and vulnerability reporting across laptops and servers.  
  <sub>topics: osquery, gitops, device-management, vulnerability-management, mdm, orchestration, security, software-management</sub>
- **[BishopFox/cloudfox](https://github.com/BishopFox/cloudfox)** · 2,648★ · Go · Mature  
  Situational awareness for cloud pentests: finds exploitable attack paths across your cloud accounts.  
  <sub>topics: aws, cloud, cloud-security, golang, penetration-testing-tools, security</sub>

### Access & network

_Identity-based access instead of open ports and shared passwords._

- **[tailscale/tailscale](https://github.com/tailscale/tailscale)** · 40,787★ · Go · Classic  
  WireGuard mesh VPN with identity-based access — reach private services without exposing ports.  
  <sub>topics: wireguard, oauth, sso, 2fa, vpn, tailscale</sub>
- **[jumpserver/jumpserver](https://github.com/jumpserver/jumpserver)** · 32,135★ · Python · Classic  
  Open-source privileged access management (bastion) with session recording.  
  <sub>topics: python, ssh-server, django, terminal, bastion-host, cyberark, teleport, pam</sub>
- **[gravitational/teleport](https://github.com/gravitational/teleport)** · 21,201★ · Go · Mature  
  Identity-based access to servers, databases and Kubernetes with short-lived certificates and audit logs.  
  <sub>topics: ssh, go, bastion, teleport-binaries, certificate, golang, cluster, teleport</sub>
- **[cloudflare/cloudflared](https://github.com/cloudflare/cloudflared)** · 17,021★ · Go · Classic  
  Cloudflare Tunnel client: publish an internal service through an outbound tunnel, no open inbound ports.  
  <sub>topics: cloudflare, reverse-proxy, cloudflare-tunnel, zero-trust-network-access</sub>

## Spotlight: your AI agent is part of the attack surface

A coding agent runs with your shell, your git credentials and your API keys. Four ways that goes wrong, and the tools here that address each:

- **Prompt injection → key exfiltration.** A web page, issue or file tells the agent to print or send a secret. Fix: the agent never holds secrets (`varlock` schemas, brokered access in `Infisical`).
- **Malicious skills and MCP servers.** A skill is code plus instructions you install with full trust. Fix: scan before installing (`SkillSpector`, `agent-scan`, `skill-scanner`) and read what it does.
- **Destructive commands.** `rm -rf`, `git push --force`, `curl | sh`. Fix: pre-execution guards (`cc-safety-net`, `tirith`) plus permission prompts and a sandbox.
- **Unreviewed AI code.** Agents write plausible code with real vulnerabilities. Fix: AI security review on every PR plus deterministic scanners (`semgrep`, `trivy`) in CI.

## Graph analysis: how they relate

**Community clustering.** These 37 tools span **17 of the graph's 39 communities**.

- **Community 9** (4): `aquasecurity/trivy`, `anchore/syft`, `sullo/nikto`, `gravitational/teleport`
- **Community 10** (4): `dmno-dev/varlock`, `usestrix/strix`, `KeygraphHQ/shannon`, `prowler-cloud/prowler`
- **Community 24** (4): `anthropics/claude-code-security-review`, `anthropics/defending-code-reference-harness`, `cisco-ai-defense/skill-scanner`, `BishopFox/cloudfox`
- **Community 12** (3): `openai/codex-security`, `guardrails-ai/guardrails`, `jumpserver/jumpserver`
- **Community 7** (2): `semgrep/semgrep`, `microsoft/PyRIT`
- **Community 22** (2): `alibaba/open-code-review`, `Tencent/AI-Infra-Guard`
- **Community 6** (2): `trufflesecurity/trufflehog`, `onetimesecret/onetimesecret`
- **Community 8** (2): `Infisical/infisical`, `Infisical/agent-vault`
- **Community 30** (2): `projectdiscovery/nuclei`, `osquery/osquery`
- **Community 15** (2): `cloudflare/security-audit-skill`, `cloudflare/cloudflared`
- **Community 5** (2): `promptfoo/promptfoo`, `confident-ai/deepteam`
- **Community 27** (2): `NVIDIA/garak`, `NVIDIA/SkillSpector`
- **Community 18** (2): `kenryu42/cc-safety-net`, `sheeki03/tirith`

**Centrality (PageRank in the full 3,118-repo graph):**

- `sheeki03/tirith` — PageRank 0.0007
- `anthropics/defending-code-reference-harness` — PageRank 0.0006
- `kenryu42/cc-safety-net` — PageRank 0.0006
- `NVIDIA-NeMo/Guardrails` — PageRank 0.0006
- `Tencent/AI-Infra-Guard` — PageRank 0.0005
- `openai/codex-security` — PageRank 0.0005
- `cisco-ai-defense/skill-scanner` — PageRank 0.0005
- `aquasecurity/trivy` — PageRank 0.0004
- `NVIDIA/garak` — PageRank 0.0004
- `anthropics/claude-code-security-review` — PageRank 0.0004

**Direct links between tools in this report** (top similarity edges):

- `Infisical/agent-vault` ⇄ `Infisical/infisical` (w=0.950) — topics: agents, ai-agents, secrets-management; authors: maidul98, adkah, jakehulberg
- `NVIDIA/SkillSpector` ⇄ `NVIDIA/garak` (w=0.655) — authors: github-actions[bot]
- `anthropics/claude-code-security-review` ⇄ `anthropics/defending-code-reference-harness` (w=0.550)
- `cloudflare/cloudflared` ⇄ `cloudflare/security-audit-skill` (w=0.500)
- `cisco-ai-defense/skill-scanner` ⇄ `snyk/agent-scan` (w=0.383) — topics: agent, security
- `cisco-ai-defense/skill-scanner` ⇄ `anthropics/defending-code-reference-harness` (w=0.383) — topics: security
- `anchore/syft` ⇄ `aquasecurity/trivy` (w=0.352) — topics: containers, docker, go, golang; authors: dependabot[bot], vejeta
- `KeygraphHQ/shannon` ⇄ `usestrix/strix` (w=0.333) — topics: penetration-testing, security-automation, ai-penetration-testing, ai-security
- `Infisical/infisical` ⇄ `kenryu42/cc-safety-net` (w=0.313) — topics: security, ai-agents; authors: github-actions[bot], claude
- `cisco-ai-defense/skill-scanner` ⇄ `alibaba/open-code-review` (w=0.286) — topics: agent, agent-skills
- `projectdiscovery/nuclei` ⇄ `osquery/osquery` (w=0.224) — topics: security, hacktoberfest; authors: dependabot[bot], bharathvemula
- `projectdiscovery/nuclei` ⇄ `aquasecurity/trivy` (w=0.220) — topics: vulnerability-detection, security, hacktoberfest; authors: dependabot[bot]
- `trufflesecurity/trufflehog` ⇄ `Infisical/infisical` (w=0.185) — topics: security, devsecops, security-tools, secrets
- `Tencent/AI-Infra-Guard` ⇄ `prowler-cloud/prowler` (w=0.184) — topics: security, security-tools; authors: goranai, bharathvemula
- `openai/codex-security` ⇄ `KeygraphHQ/shannon` (w=0.179) — topics: ai-security, cybersecurity, devsecops, security
- …and 3 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| microsoft/PyRIT | 99 | Classic | very active | 7 | 15% | 26 |
| tailscale/tailscale | 96 | Classic | very active | 6 | 23% | 171 |
| Tencent/AI-Infra-Guard | 94 | Hot | very active | 4 | 23% | 69 |
| alibaba/open-code-review | 93 | Hot | very active | 4 | 32% | 165 |
| Infisical/infisical | 93 | Classic | very active | 4 | 19% | 621 |
| prowler-cloud/prowler | 93 | Classic | very active | 4 | 21% | 235 |
| fleetdm/fleet | 93 | Classic | very active | 4 | 25% | 248 |
| aquasecurity/trivy | 89 | Classic | very active | 3 | 23% | 97 |
| osquery/osquery | 88 | Classic | very active | 3 | 31% | 144 |
| semgrep/semgrep | 87 | Classic | very active | 3 | 19% | 356 |
| jumpserver/jumpserver | 85 | Classic | very active | 2 | 34% | 278 |
| openai/codex-security | 84 | Hot | very active | 2 | 42% | 65 |
| onetimesecret/onetimesecret | 83 | Classic | very active | 2 | 47% | 197 |
| snyk/agent-scan | 83 | Hot | very active | 2 | 38% | 151 |
| trufflesecurity/trufflehog | 82 | Classic | very active | 2 | 32% | 362 |
| NVIDIA-NeMo/Guardrails | 81 | Classic | very active | 2 | 34% | 35 |
| projectdiscovery/nuclei | 80 | Classic | very active | 1 | 53% | 147 |
| cloudflare/cloudflared | 80 | Classic | very active | 2 | 34% | 207 |
| usestrix/strix | 79 | Hot | very active | 2 | 39% | 33 |
| promptfoo/promptfoo | 79 | Classic | very active | 1 | 66% | 436 |
| cisco-ai-defense/skill-scanner | 79 | Hot | very active | 2 | 33% | 27 |
| kenryu42/cc-safety-net | 79 | Hot | very active | 1 | 86% | 111 |
| sheeki03/tirith | 79 | Rising | very active | 1 | 51% | 91 |
| dmno-dev/varlock | 78 | Hot | very active | 1 | 64% | 508 |
| anchore/syft | 77 | Classic | very active | 1 | 50% | 249 |
| NVIDIA/garak | 77 | Classic | very active | 1 | 56% | 35 |
| NVIDIA/SkillSpector | 77 | Hot | very active | 1 | 93% | 27 |
| KeygraphHQ/shannon | 73 | Hot | very active | 1 | 57% | 33 |
| Infisical/agent-vault | 64 | Mature | active | 2 | 25% | 58 |
| BishopFox/cloudfox | 60 | Mature | active | 1 | 89% | 35 |
| cloudflare/security-audit-skill | 59 | Hot | very active | 1 | 62% | 0 |
| confident-ai/deepteam | 56 | Hot | very active | 1 | 53% | 3 |
| guardrails-ai/guardrails | 54 | Mature | active | 0 | — | 69 |
| gravitational/teleport | 53 | Mature | active | 0 | — | 834 |
| sullo/nikto | 44 | Mature | active | 0 | — | 3 |
| anthropics/defending-code-reference-harness | 21 | Declining | slowing | 0 | — | 0 |
| anthropics/claude-code-security-review | 7 | Declining | stale | 0 | — | 0 |

Watch items (declining, abandoned or no push in 90+ days): `anthropics/claude-code-security-review` (Declining, 10mo since push), `anthropics/defending-code-reference-harness` (Declining, 4mo since push). Prefer the maintained alternative in the same layer.

## Which one should you use?

- **Every repo, day one:** `trufflehog` (secrets) + `trivy` (dependencies, images, misconfig) in CI; `semgrep` when you want custom rules.
- **Every PR:** an AI security review (`codex-security`, or `open-code-review` self-hosted) on top of the scanners.
- **Before launch:** pentest staging with `shannon` or `strix`; `nuclei` for known issues.
- **LLM features:** `promptfoo` red-team tests in CI; `NeMo Guardrails` at runtime.
- **Your coding agents:** secrets out of reach (`varlock`), scan skills and MCP servers (`SkillSpector`, `agent-scan`), block destructive commands (`cc-safety-net`).
- **Infrastructure:** `prowler` for cloud posture, `tailscale` or `cloudflared` instead of open ports.

## Adjacent (deliberately not listed)

- **morluto/rea** (499,471★) — reverse-engineering agent for binaries and apps — a research tool, not a builder's defence
- **data-privacy-stack/presidio** (12,315★) — PII detection and anonymization — covered in the *Pseudonymizing & Anonymizing Data* guide
- **asgeirtj/system_prompts_leaks** (74,659★) — collections of leaked system prompts — useful to understand prompt injection, not a security tool
- **mukul975/Anthropic-Cybersecurity-Skills** (37,563★) — a large catalogue of offensive/defensive skills for agents; declining, and mostly reference material
- **OpenZeppelin/openzeppelin-contracts** (27,394★) — smart-contract security — covered by the blockchain guides
- **opensandbox-group/OpenSandbox** (18,429★) — agent sandboxes — covered in the *Agent harnesses* guide

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (security / secret / vulnerability / pentest / sast / sbom / prompt injection / red team / guardrail / vault / audit) over the starred set, then manual curation into layers. All tools were already in the collection; nothing was starred for this report.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks. Benchmark claims (e.g. `open-code-review`) are vendor-reported.
- **Authorised use only**: pentesting and red-teaming tools are for systems you own or are permitted to test. This is engineering guidance, not a compliance programme.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 37 · Snapshot: 2026-12-14T23:11:43.276Z</sub>
