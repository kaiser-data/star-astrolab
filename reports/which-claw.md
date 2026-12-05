# Which Claw Should I Use? — A Decision Report

> Derived from **kaiser-data**'s 3,017 starred repos (snapshot `2026-12-05T03:05:18.795Z`), cross-referenced with the repo-similarity graph.
>
> Generated 2026-12-05 by `scripts/reports/which_claw.py` (regenerate any time — no API cost).

![Top tools by stars](assets/which-claw-top-tools.svg)

![Tools per category](assets/which-claw-categories.svg)


> **Scope.** This ranks the standalone **claws** — agents/runtimes you'd run *as* your assistant. "Claw" here is a **role, not a name**: functional claws that aren't literally branded *claw* (Hermes, nanobot, eliza, oh-my-openagent) are ranked alongside the named ones and tagged **†**. The accessory ecosystem (skills, routers, memory, observability, dashboards) is covered separately in the **OpenClaw Ecosystem** report; those *complement* a claw rather than replace it.

## TL;DR — two honest answers

**On raw metrics, [`openclaw/openclaw`](https://github.com/openclaw/openclaw) wins** (composite 0.861): health 84, bus factor 2, very active. And it's **robust** — it stays #1 under 4 of 6 weighting profiles (see the sensitivity analysis), so that's not an artifact of how I weighted the score. If you want the cleanest, most resilient standalone claw and don't care about the surrounding tooling, take it.

**As a pragmatic default, [`openclaw/openclaw`](https://github.com/openclaw/openclaw) (composite 0.861, #1).** The score above *deliberately excludes the ecosystem network effect* — and that's OpenClaw's real edge: every accessory you've already starred (`clawhub`, `ClawRouter`, `clawmetry`, `opik-openclaw`, `openclaw-supermemory`, `NemoClaw`, `moltworker`) targets OpenClaw, not zeroclaw. That's a genuine switching cost in its favour.

- **TypeScript + crypto fit → OpenClaw.** It's TS (so is most of its accessory line), and the ecosystem leans on-chain — e.g. `ClawRouter` does on-chain payments / agent-native settlement. If you live in the TS and crypto world, that's another argument for the hub.
- **Maximum stability/quality →** [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) (health 88).
- **Running untrusted tools / need isolation →** [`nanocoai/nanoclaw`](https://github.com/nanocoai/nanoclaw) — security-hardened runtime.
- **Mostly coding →** [`ultraworkers/claw-code`](https://github.com/ultraworkers/claw-code) is the coding-focused claw.
- **Tiny/edge footprint →** `sipeed/picoclaw` and `nullclaw/nullclaw` (minimal builds).

## The ranking

Composite = 25% health + 25% adoption + 20% resilience + 15% maturity + 15% momentum. Adoption & momentum are **log-scaled** (so a 10× star lead or a viral spike becomes a *tier*, not a landslide); maturity blends release cadence + age; a **staleness gate** discounts anything >60 days since last push. Freshness is *not* a weighted term — almost every claw was pushed today, so it doesn't discriminate, and health already encodes recency.

`†` = functional claw (same role, not literally named *claw*).

| # | Claw | Type | Score | ★ Stars | Health | Momentum (★/30d) | Last push | Bus factor | Lang |
|---|---|---|---|---|---|---|---|---|---|
| 🥇 | [openclaw/openclaw](https://github.com/openclaw/openclaw) | General assistant | **0.861** | 395,623 (▲148) | 84 | 67,131 | 1d ago | 2 | TypeScript |
| 🥈 | [zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | General assistant | **0.845** | 33,674 (▲22) | 88 | 8,568 | 1d ago | 3 | Rust |
| 🥉 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) † | General assistant | **0.821** | 268,082 (▲868) | 80 | 34,167 | 1d ago | 2 | Python |
| 4 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | Coding agent | **0.789** | 194,668 (▼24) | 84 | 58,693 | 6d ago | 2 | Rust |
| 5 | [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) † | Coding agent | **0.723** | 71,313 (▲84) | 77 | 12,385 | 2d ago | 1 | TypeScript |
| 6 | [HKUDS/nanobot](https://github.com/HKUDS/nanobot) † | General assistant | **0.672** | 50,533 (▲72) | 78 | 12,352 | 1d ago | 1 | Python |
| 7 | [elizaOS/eliza](https://github.com/elizaOS/eliza) † | General assistant | **0.660** | 19,952 (▲15) | 80 | 1,192 | 1d ago | 1 | Java |
| 8 | [nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw) | Secure runtime | **0.652** | 31,210 (▲24) | 77 | 7,613 | 1d ago | 1 | TypeScript |
| 9 | [NVIDIA/NemoClaw](https://github.com/NVIDIA/NemoClaw) | Secure runtime | **0.644** | 23,143 (▲29) | 70 | 6,564 | 1d ago | 2 | TypeScript |
| 10 | [nearai/ironclaw](https://github.com/nearai/ironclaw) | Secure runtime | **0.580** | 12,720 (▲3) | 57 | 2,003 | 25d ago | 1 | Rust |
| 11 | [nullclaw/nullclaw](https://github.com/nullclaw/nullclaw) | General assistant | **0.578** | 8,248 (▲5) | 68 | 850 | 1mo ago | 1 | Zig |
| 12 | [sipeed/picoclaw](https://github.com/sipeed/picoclaw) | General assistant | **0.517** | 30,184 (▲3) | 54 | 4,772 | 8d ago | 0 | Go |
| 13 | [RightNow-AI/openfang](https://github.com/RightNow-AI/openfang) | General assistant | **0.285** | 18,305 (▲10) | 41 | 776 | 5mo ago | 0 | Rust |

**Where's Hermes?** [`NousResearch/hermes-agent`](https://github.com/NousResearch/hermes-agent) lands **#3** (composite 0.821) — the **strongest functional claw** and it trails OpenClaw (#1). Health 80, bus factor 2 (vs OpenClaw's 2), 268,082★, very active.
It sits just behind [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw), which edges it on health (88 vs 80) and resilience (bus 3 vs 2). 
The catch: Hermes carries **none** of the OpenClaw accessory ecosystem and is **Python-first** — so it's the natural pick if you'd rather extend in Python than TypeScript, or value NousResearch's lineage over ecosystem lock-in. See the dedicated **Hermes vs OpenClaw** report for the full head-to-head.

Other functional claws (†): `oh-my-openagent` #5, `nanobot` #6, `eliza` #7.

### How the top picks score (component view)

Each column is 0–1 (higher = better); the bar shows the weighted composite.

| Claw | Health | Adoption | Resilience | Maturity | Momentum | Composite |
|---|---|---|---|---|---|---|
| openclaw/openclaw | 0.84 | 1.00 | 0.67 | 0.78 | 1.00 | **0.861** |
| zeroclaw-labs/zeroclaw | 0.88 | 0.81 | 1.00 | 0.67 | 0.81 | **0.845** |
| NousResearch/hermes-agent | 0.80 | 0.97 | 0.67 | 0.69 | 0.94 | **0.821** |
| ultraworkers/claw-code | 0.84 | 0.94 | 0.67 | 0.41 | 0.99 | **0.789** |
| code-yeongyu/oh-my-openagent | 0.77 | 0.87 | 0.33 | 0.80 | 0.85 | **0.723** |

## Deeper analysis

### Is this verdict robust, or did the weights decide it?

A single weight vector is easy to rig. So here's the ranking re-run under **six different priority profiles** — from quality-obsessed to pure-hype. If a claw only wins under one contrived weighting, that's a red flag; if it wins across most, the verdict is real.

| Claw | Balanced (this report) | Equal | Quality-first | Adoption-first | Resilience-first | Hype / trajectory | Mean | Spread |
|---|---|---|---|---|---|---|---|---|
| openclaw | **1** | **1** | 2 | **1** | 2 | **1** | 1.3 | #1–#2 |
| zeroclaw | 2 | 2 | **1** | 4 | **1** | 6 | 2.7 | #1–#6 |
| hermes-agent † | 3 | 3 | 3 | 2 | 3 | 3 | 2.8 | #2–#3 |
| claw-code | 4 | 4 | 4 | 3 | 4 | 2 | 3.5 | #2–#4 |
| oh-my-openagent † | 5 | 5 | 5 | 5 | 5 | 4 | 4.8 | #4–#5 |
| nanobot † | 6 | 6 | 7 | 6 | 8 | 5 | 6.3 | #5–#8 |
| eliza † | 7 | 7 | 6 | 8 | 7 | 10 | 7.5 | #6–#10 |
| nanoclaw | 8 | 8 | 8 | 7 | 9 | 7 | 7.8 | #7–#9 |
| NemoClaw | 9 | 9 | 9 | 9 | 6 | 8 | 8.3 | #6–#9 |
| ironclaw | 10 | 10 | 11 | 11 | 11 | 11 | 10.7 | #10–#11 |
| nullclaw | 11 | 11 | 10 | 12 | 10 | 12 | 11.0 | #10–#12 |
| picoclaw | 12 | 12 | 12 | 10 | 12 | 9 | 11.2 | #9–#12 |
| openfang | 13 | 13 | 13 | 13 | 13 | 13 | 13.0 | #13–#13 |

**Read-out.**
- **`openclaw` is the robust #1** — first under 4 of 6 profiles, mean rank 1.3, never below #2. The top spot is *not* an artifact of the chosen weights.
- **Hermes is the stability champion of the top tier** — mean 2.8, range #2–#3; it never leaves the podium under any weighting. The most *weighting-proof* pick.
- **OpenClaw is polarising** — #1 under adoption/hype profiles but #2 under quality-first. It's a **scale play** (raw stars + momentum), not a **quality play** (its bus factor of 2 and health 84 weigh on it whenever resilience is weighted).
- **`zeroclaw` is the most volatile** — #1 under one profile, #6 under others. A weighting-dependent gamble, not a safe default.

### Pareto check: which claws are never the metric-optimal pick?

Ignoring fit and weights entirely: a claw is **dominated** if another claw matches or beats it on *every* generic axis (health, stars, bus factor, releases, momentum, freshness) and beats it on at least one. Dominated claws are never the answer **if you only care about generic quality/scale** — but several survive purely on a niche the axes can't see.

**Pareto-optimal (3):** `openclaw`, `zeroclaw`, `oh-my-openagent`.

**Dominated — only justified by fit, not metrics:**

| Claw | Dominated by | Survives only if you need… |
|---|---|---|
| `hermes-agent` | `openclaw` | a specific niche |
| `claw-code` | `openclaw` | bleeding-edge Rust coding (experimental) |
| `nanobot` | `openclaw`, `hermes-agent` | a minimal embeddable Python agent |
| `eliza` | `openclaw`, `zeroclaw`, `hermes-agent` | autonomous social/web3 swarm bots |
| `nanoclaw` | `openclaw`, `zeroclaw`, `hermes-agent`, `nanobot` | containerised chat-app connectors |
| `NemoClaw` | `openclaw`, `zeroclaw`, `hermes-agent` | managed inference on NVIDIA infra |
| `ironclaw` | `openclaw`, `zeroclaw`, `hermes-agent`, `oh-my-openagent` | WASM-sandboxed execution of untrusted code |
| `nullclaw` | `openclaw`, `zeroclaw`, `hermes-agent`, `oh-my-openagent` | the absolute smallest (Zig) footprint |
| `picoclaw` | `openclaw`, `zeroclaw`, `nanoclaw`, `hermes-agent`, `nanobot`, `oh-my-openagent` | a tiny Go edge/SBC binary |
| `openfang` | `openclaw`, `zeroclaw`, `oh-my-openagent` | an MCP-native Rust agent-OS |

> This is the **same lesson as the use-case table, proven from the other direction**: raw metrics would tell you to ignore these — but each holds a job the metrics don't measure. Dominance ≠ uselessness when the dimensions are generic.

### Graph signal: centrality, clustering & the *real* network effect

In the repo-similarity graph (3,017 nodes / 10,032 edges), the claws **don't form one cluster** — they scatter across **9 of 48 communities**. There is no single 'claw' neighbourhood; these are genuinely different projects that happen to share a role.

- **Centrality (PageRank).** Most hub-like claws: `hermes-agent` (0.0010), `openfang` (0.0006), `nullclaw` (0.0005). Note PageRank tracks *similarity* connectivity, not quality — a claw is central when many neighbours resemble it.
- **Closest claw pair:** `nullclaw` ⇄ `openclaw` (w=0.38) — near-substitutes. The `zeroclaw` ⇄ `openclaw` edge confirms they compete for the same slot.
- **The honest network-effect caveat.** The similarity graph measures shared topics/authors, **not** 'plugs-into' dependency — so it does *not* by itself prove OpenClaw lock-in. The one direct graph signal that does is **`openclaw` ⇄ `clawhub` (its official skill directory) at w=0.88** — the strongest accessory tie of any claw. The broader lock-in argument below rests on real-world integration, which the graph under-counts, not over-counts.

## Where each claw shines

These claws are **not interchangeable** — they target different jobs. Use this to match a claw to *your* scenario; the score above only ranks general fitness.

| Claw | Type | Lang | Shines at | Skip if… |
|---|---|---|---|---|
| [openclaw](https://github.com/openclaw/openclaw) | General assistant | TypeScript | Your **default daily driver** — own-your-data personal assistant on any OS, with the deepest plugin/skill/router/memory ecosystem to extend in TypeScript. | you'd rather not track one very fast-moving core project, or you prefer Python/Rust. |
| [zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | General assistant | Rust | **Production self-host where quality matters** — 'deploy anywhere, swap anything' infra, fully autonomous, top health & resilience. The connoisseur's pick. | you depend on OpenClaw's accessory ecosystem or want a TS codebase. |
| [hermes-agent](https://github.com/NousResearch/hermes-agent) † | General assistant | Python | **Python-first builders** who want an agent that *learns/grows over time*, broad model interop, and NousResearch's research lineage. | you want TS or the OpenClaw plug-in ecosystem (it has neither). |
| [claw-code](https://github.com/ultraworkers/claw-code) | Coding agent | Rust | **Bleeding-edge fast coding agent** (Rust, built on oh-my-codex) — if you chase the newest and tolerate churn. | you need stability: it moves fast and churns. Treat as experimental. |
| [oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) † | Coding agent | TypeScript | **Serious software engineering on big codebases** — a TUI/IDE 'pickaxe' agent harness for complex SWE and multi-tool orchestration. | you want a general life/personal assistant rather than a coding harness. |
| [nanobot](https://github.com/HKUDS/nanobot) † | General assistant | Python | **Embedding a lightweight agent into your own tools/chats/workflows** — small Python surface, quick to wire in. | you want a full assistant *platform* or a broad maintainer bench. |
| [eliza](https://github.com/elizaOS/eliza) † | General assistant | Java | **Always-on autonomous social agents** — Discord/Telegram/Slack bots, crypto/web3 agents, swarms, on a mature plugin framework. | you want a personal CLI/desktop assistant, not deployed autonomous bots. |
| [nanoclaw](https://github.com/nanocoai/nanoclaw) | Secure runtime | TypeScript | **Containerized assistant with chat connectors** — WhatsApp/Telegram/Slack/Discord/Gmail, memory + scheduled jobs, on Anthropic's Agents SDK, sandboxed for safety. | you want top health or the full OpenClaw ecosystem. |
| [NemoClaw](https://github.com/NVIDIA/NemoClaw) | Secure runtime | TypeScript | **Enterprise GPU / managed inference** — run OpenClaw *or* Hermes more securely inside NVIDIA OpenShell. | you're not on NVIDIA infra or want a simple self-host. |
| [ironclaw](https://github.com/nearai/ironclaw) | Secure runtime | Rust | **Privacy/security-first** agent-OS — sandboxed CodeAct via WASM; good when the agent runs untrusted code and isolation matters. | you want plug-and-play or the largest community/ecosystem. |
| [nullclaw](https://github.com/nullclaw/nullclaw) | General assistant | Zig | **Absolute minimal footprint** — the fastest/smallest autonomous infra, written in Zig, for the performance-obsessed self-hoster. | you want ecosystem, plugins, or a larger community. |
| [picoclaw](https://github.com/sipeed/picoclaw) | General assistant | Go | **Edge / embedded / SBC** deployments — a tiny, fast, single Go binary to automate mundane tasks cheaply, anywhere. | you need a rich plugin ecosystem or heavy multi-agent orchestration. |
| [openfang](https://github.com/RightNow-AI/openfang) | General assistant | Rust | **MCP-native Agent-OS** — pick it if Model Context Protocol tooling is your backbone (Rust). | its maintenance signals (see the watch-outs below) concern you, or you want TS. |

## The one thing the score can't measure: network effect

## Pick by what you care about

| If your priority is… | Use | Why |
|---|---|---|
| **Best on raw metrics** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | tops the composite (health/resilience/freshness) |
| **Largest ecosystem & accessory support** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | the hub every skill/router/memory tool you've starred targets; TS + crypto-friendly |
| **Code quality / least bus-factor risk** | [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) | highest bus factor (3) — most resilient to a maintainer leaving |
| **Best health score** | [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) | health 88 — cleanest maintenance signals |
| **Fastest-growing right now** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | ~67,131 est. stars/30d |
| **Security / sandboxed execution** | [`nanocoai/nanoclaw`](https://github.com/nanocoai/nanoclaw) | hardened/containerized runtime |
| **Coding agent** | [`ultraworkers/claw-code`](https://github.com/ultraworkers/claw-code) | purpose-built for code |
| **Tiny / edge / self-host cheap** | `sipeed/picoclaw` · `nullclaw/nullclaw` | minimal footprints (Go / Zig) |
| **Most-adopted / most battle-tested** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | 395,623★ |

## Watch-outs

- **code-yeongyu/oh-my-openagent** — bus factor 1 (single-maintainer risk).
- **HKUDS/nanobot** — bus factor 1 (single-maintainer risk).
- **elizaOS/eliza** — bus factor 1 (single-maintainer risk).
- **nanocoai/nanoclaw** — bus factor 1 (single-maintainer risk).
- **nearai/ironclaw** — health 57; bus factor 1 (single-maintainer risk).
- **nullclaw/nullclaw** — 58d since last push; bus factor 1 (single-maintainer risk).
- **sipeed/picoclaw** — health 54; no commits in the last 90 days (bus factor 0).
- **RightNow-AI/openfang** — health 41; 156d since last push; no commits in the last 90 days (bus factor 0).

> Heads-up: `openagen/zeroclaw` (1,913★, 8mo since last push) is an **older, different** project from the healthy **`zeroclaw-labs/zeroclaw`** ranked above — don't confuse them.

## Methodology & caveats

- **Source:** `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Candidate set:** standalone claw agents/runtimes/agent-OSes only. Accessories (skills, routers, memory, observability, dashboards, specialized one-task agents) are excluded by design — see the OpenClaw Ecosystem report for those.
- **Composite weights:** health 25%, adoption 25%, resilience 20%, maturity 15%, momentum 15%. Adoption & momentum are log-scaled; maturity = 60% release-cadence + 40% age (age capped at 730d). A staleness gate multiplies the score down (floor 0.6) beyond 60 days since last push. Freshness is deliberately *not* a weighted term (saturated; redundant with health).
- **Why these weights:** this is an *adoption* decision, so battle-testing (adoption) and survivability (resilience, maturity) are weighted as heavily as raw health, and hype (momentum) is capped at 15% and log-scaled — a 2-month-old repo riding a star spike shouldn't outrank a seasoned, multi-maintainer project.
- **Snapshot-bound.** Claws move weekly; momentum especially can flip fast. Re-run after a fresh `npm run refresh`.

<sub>Claws ranked: 13 · Snapshot: 2026-12-05T03:05:18.795Z · regenerate via scripts/reports/which_claw.py</sub>
