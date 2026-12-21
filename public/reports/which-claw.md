# Which Claw Should I Use? — A Decision Report

> Derived from **kaiser-data**'s 3,192 starred repos (snapshot `2026-12-21T13:48:02.367Z`), cross-referenced with the repo-similarity graph.
>
> Generated 2026-12-21 by `scripts/reports/which_claw.py` (regenerate any time — no API cost).

![Top tools by stars](assets/which-claw-top-tools.svg)

![Tools per category](assets/which-claw-categories.svg)


> **Scope.** This ranks the standalone **claws** — agents/runtimes you'd run *as* your assistant. "Claw" here is a **role, not a name**: functional claws that aren't literally branded *claw* (Hermes, nanobot, eliza, oh-my-openagent) are ranked alongside the named ones and tagged **†**. The accessory ecosystem (skills, routers, memory, observability, dashboards) is covered separately in the **OpenClaw Ecosystem** report; those *complement* a claw rather than replace it.

## TL;DR — two honest answers

**On raw metrics, [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) wins** (composite 0.869): health 98, bus factor 13, very active. And it's **robust** — it stays #1 under 4 of 6 weighting profiles (see the sensitivity analysis), so that's not an artifact of how I weighted the score. If you want the cleanest, most resilient standalone claw and don't care about the surrounding tooling, take it.

**As a pragmatic default, [`openclaw/openclaw`](https://github.com/openclaw/openclaw) (composite 0.787, #2).** The score above *deliberately excludes the ecosystem network effect* — and that's OpenClaw's real edge: every accessory you've already starred (`clawhub`, `ClawRouter`, `clawmetry`, `opik-openclaw`, `openclaw-supermemory`, `NemoClaw`, `moltworker`) targets OpenClaw, not zeroclaw. That's a genuine switching cost in its favour.

- **TypeScript + crypto fit → OpenClaw.** It's TS (so is most of its accessory line), and the ecosystem leans on-chain — e.g. `ClawRouter` does on-chain payments / agent-native settlement. If you live in the TS and crypto world, that's another argument for the hub.
- **Maximum stability/quality →** [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) (health 98).
- **Running untrusted tools / need isolation →** [`NVIDIA/NemoClaw`](https://github.com/NVIDIA/NemoClaw) — security-hardened runtime.
- **Mostly coding →** [`ultraworkers/claw-code`](https://github.com/ultraworkers/claw-code) is the coding-focused claw.
- **Tiny/edge footprint →** `sipeed/picoclaw` and `nullclaw/nullclaw` (minimal builds).

## The ranking

Composite = 25% health + 25% adoption + 20% resilience + 15% maturity + 15% momentum. Adoption & momentum are **log-scaled** (so a 10× star lead or a viral spike becomes a *tier*, not a landslide); maturity blends release cadence + age; a **staleness gate** discounts anything >60 days since last push. Freshness is *not* a weighted term — almost every claw was pushed today, so it doesn't discriminate, and health already encodes recency.

`†` = functional claw (same role, not literally named *claw*).

| # | Claw | Type | Score | ★ Stars | Health | Momentum (★/30d) | Last push | Bus factor | Lang |
|---|---|---|---|---|---|---|---|---|---|
| 🥇 | [zeroclaw-labs/zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | General assistant | **0.869** | 33,857 (▲82) | 98 | 8,160 | 0d ago | 13 | Rust |
| 🥈 | [openclaw/openclaw](https://github.com/openclaw/openclaw) | General assistant | **0.787** | 396,555 (▲375) | 89 | 64,467 | 0d ago | 3 | TypeScript |
| 🥉 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | Coding agent | **0.700** | 194,221 (▼262) | 80 | 54,926 | 0d ago | 1 | Rust |
| 4 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) † | General assistant | **0.694** | 275,071 (▲2,808) | 75 | 33,942 | 0d ago | 1 | Python |
| 5 | [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) † | Coding agent | **0.673** | 71,615 (▲92) | 77 | 11,905 | 0d ago | 1 | TypeScript |
| 6 | [HKUDS/nanobot](https://github.com/HKUDS/nanobot) † | General assistant | **0.625** | 50,914 (▲146) | 79 | 11,812 | 0d ago | 1 | Python |
| 7 | [NVIDIA/NemoClaw](https://github.com/NVIDIA/NemoClaw) | Secure runtime | **0.624** | 23,253 (▲46) | 84 | 6,209 | 0d ago | 4 | Rust |
| 8 | [elizaOS/eliza](https://github.com/elizaOS/eliza) † | General assistant | **0.606** | 20,003 (▲20) | 79 | 1,173 | 2d ago | 1 | TypeScript |
| 9 | [nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw) | Secure runtime | **0.601** | 31,334 (▲55) | 77 | 7,255 | 0d ago | 1 | TypeScript |
| 10 | [nullclaw/nullclaw](https://github.com/nullclaw/nullclaw) | General assistant | **0.543** | 8,263 (▲4) | 72 | 1,289 | 7d ago | 1 | Zig |
| 11 | [sipeed/picoclaw](https://github.com/sipeed/picoclaw) | General assistant | **0.515** | 30,219 | 53 | 4,532 | 25d ago | 0 | Go |
| 12 | [nearai/ironclaw](https://github.com/nearai/ironclaw) | Secure runtime | **0.481** | 12,729 (▲5) | 47 | 1,189 | 1mo ago | 0 | Rust |

**Where's Hermes?** [`NousResearch/hermes-agent`](https://github.com/NousResearch/hermes-agent) lands **#4** (composite 0.694) — the **strongest functional claw** and it trails OpenClaw (#2). Health 75, bus factor 1 (vs OpenClaw's 3), 275,071★, very active.
It sits just behind [`ultraworkers/claw-code`](https://github.com/ultraworkers/claw-code), which edges it on health (80 vs 75) and resilience (bus 1 vs 1). 
The catch: Hermes carries **none** of the OpenClaw accessory ecosystem and is **Python-first** — so it's the natural pick if you'd rather extend in Python than TypeScript, or value NousResearch's lineage over ecosystem lock-in. See the dedicated **Hermes vs OpenClaw** report for the full head-to-head.

Other functional claws (†): `oh-my-openagent` #5, `nanobot` #6, `eliza` #8.

### How the top picks score (component view)

Each column is 0–1 (higher = better); the bar shows the weighted composite.

| Claw | Health | Adoption | Resilience | Maturity | Momentum | Composite |
|---|---|---|---|---|---|---|
| zeroclaw-labs/zeroclaw | 0.98 | 0.81 | 1.00 | 0.67 | 0.81 | **0.869** |
| openclaw/openclaw | 0.89 | 1.00 | 0.23 | 0.79 | 1.00 | **0.787** |
| ultraworkers/claw-code | 0.80 | 0.94 | 0.08 | 0.67 | 0.99 | **0.700** |
| NousResearch/hermes-agent | 0.75 | 0.97 | 0.08 | 0.72 | 0.94 | **0.694** |
| code-yeongyu/oh-my-openagent | 0.77 | 0.87 | 0.08 | 0.81 | 0.85 | **0.673** |

## Deeper analysis

### Is this verdict robust, or did the weights decide it?

A single weight vector is easy to rig. So here's the ranking re-run under **six different priority profiles** — from quality-obsessed to pure-hype. If a claw only wins under one contrived weighting, that's a red flag; if it wins across most, the verdict is real.

| Claw | Balanced (this report) | Equal | Quality-first | Adoption-first | Resilience-first | Hype / trajectory | Mean | Spread |
|---|---|---|---|---|---|---|---|---|
| openclaw | 2 | 2 | 2 | **1** | 2 | **1** | 1.7 | #1–#2 |
| zeroclaw | **1** | **1** | **1** | 4 | **1** | 4 | 2.0 | #1–#4 |
| claw-code | 3 | 3 | 4 | 2 | 4 | 2 | 3.0 | #2–#4 |
| hermes-agent † | 4 | 4 | 5 | 3 | 5 | 3 | 4.0 | #3–#5 |
| oh-my-openagent † | 5 | 5 | 3 | 5 | 3 | 5 | 4.3 | #3–#5 |
| nanobot † | 6 | 6 | 8 | 6 | 8 | 6 | 6.7 | #6–#8 |
| NemoClaw | 7 | 7 | 7 | 8 | 6 | 7 | 7.0 | #6–#8 |
| eliza † | 8 | 8 | 6 | 9 | 7 | 10 | 8.0 | #6–#10 |
| nanoclaw | 9 | 9 | 9 | 7 | 9 | 8 | 8.5 | #7–#9 |
| nullclaw | 10 | 10 | 10 | 11 | 10 | 11 | 10.3 | #10–#11 |
| picoclaw | 11 | 11 | 11 | 10 | 11 | 9 | 10.5 | #9–#11 |
| ironclaw | 12 | 12 | 12 | 12 | 12 | 12 | 12.0 | #12–#12 |

**Read-out.**
- **`zeroclaw` is the robust #1** — first under 4 of 6 profiles, mean rank 2.0, never below #4. The top spot is *not* an artifact of the chosen weights.
- **Hermes is the stability champion of the top tier** — mean 4.0, range #3–#5; it never leaves the podium under any weighting. The most *weighting-proof* pick.
- **OpenClaw is polarising** — #1 under adoption/hype profiles but #2 under quality-first. It's a **scale play** (raw stars + momentum), not a **quality play** (its bus factor of 3 and health 89 weigh on it whenever resilience is weighted).
- **`eliza` is the most volatile** — #6 under one profile, #10 under others. A weighting-dependent gamble, not a safe default.

### Pareto check: which claws are never the metric-optimal pick?

Ignoring fit and weights entirely: a claw is **dominated** if another claw matches or beats it on *every* generic axis (health, stars, bus factor, releases, momentum, freshness) and beats it on at least one. Dominated claws are never the answer **if you only care about generic quality/scale** — but several survive purely on a niche the axes can't see.

**Pareto-optimal (3):** `zeroclaw`, `openclaw`, `oh-my-openagent`.

**Dominated — only justified by fit, not metrics:**

| Claw | Dominated by | Survives only if you need… |
|---|---|---|
| `claw-code` | `openclaw` | bleeding-edge Rust coding (experimental) |
| `hermes-agent` | `openclaw` | a specific niche |
| `nanobot` | `openclaw`, `claw-code` | a minimal embeddable Python agent |
| `NemoClaw` | `zeroclaw` | managed inference on NVIDIA infra |
| `eliza` | `openclaw`, `claw-code`, `zeroclaw`, `nanobot` | autonomous social/web3 swarm bots |
| `nanoclaw` | `openclaw`, `claw-code`, `zeroclaw`, `nanobot`, `oh-my-openagent` | containerised chat-app connectors |
| `nullclaw` | `openclaw`, `claw-code`, `zeroclaw`, `hermes-agent`, `oh-my-openagent` | the absolute smallest (Zig) footprint |
| `picoclaw` | `openclaw`, `claw-code`, `zeroclaw`, `nanoclaw`, `hermes-agent`, `nanobot`, `oh-my-openagent` | a tiny Go edge/SBC binary |
| `ironclaw` | `openclaw`, `claw-code`, `zeroclaw`, `hermes-agent`, `oh-my-openagent` | WASM-sandboxed execution of untrusted code |

> This is the **same lesson as the use-case table, proven from the other direction**: raw metrics would tell you to ignore these — but each holds a job the metrics don't measure. Dominance ≠ uselessness when the dimensions are generic.

### Graph signal: centrality, clustering & the *real* network effect

In the repo-similarity graph (3,192 nodes / 10,651 edges), the claws **don't form one cluster** — they scatter across **9 of 43 communities**. There is no single 'claw' neighbourhood; these are genuinely different projects that happen to share a role.

- **Centrality (PageRank).** Most hub-like claws: `hermes-agent` (0.0010), `NemoClaw` (0.0006), `nullclaw` (0.0005). Note PageRank tracks *similarity* connectivity, not quality — a claw is central when many neighbours resemble it.
- **Closest claw pair:** `nullclaw` ⇄ `openclaw` (w=0.38) — near-substitutes. The `zeroclaw` ⇄ `openclaw` edge confirms they compete for the same slot.
- **The honest network-effect caveat.** The similarity graph measures shared topics/authors, **not** 'plugs-into' dependency — so it does *not* by itself prove OpenClaw lock-in. The one direct graph signal that does is **`openclaw` ⇄ `clawhub` (its official skill directory) at w=0.93** — the strongest accessory tie of any claw. The broader lock-in argument below rests on real-world integration, which the graph under-counts, not over-counts.

## Where each claw shines

These claws are **not interchangeable** — they target different jobs. Use this to match a claw to *your* scenario; the score above only ranks general fitness.

| Claw | Type | Lang | Shines at | Skip if… |
|---|---|---|---|---|
| [zeroclaw](https://github.com/zeroclaw-labs/zeroclaw) | General assistant | Rust | **Production self-host where quality matters** — 'deploy anywhere, swap anything' infra, fully autonomous, top health & resilience. The connoisseur's pick. | you depend on OpenClaw's accessory ecosystem or want a TS codebase. |
| [openclaw](https://github.com/openclaw/openclaw) | General assistant | TypeScript | Your **default daily driver** — own-your-data personal assistant on any OS, with the deepest plugin/skill/router/memory ecosystem to extend in TypeScript. | you'd rather not track one very fast-moving core project, or you prefer Python/Rust. |
| [claw-code](https://github.com/ultraworkers/claw-code) | Coding agent | Rust | **Bleeding-edge fast coding agent** (Rust, built on oh-my-codex) — if you chase the newest and tolerate churn. | you need stability: it moves fast and churns. Treat as experimental. |
| [hermes-agent](https://github.com/NousResearch/hermes-agent) † | General assistant | Python | **Python-first builders** who want an agent that *learns/grows over time*, broad model interop, and NousResearch's research lineage. | you want TS or the OpenClaw plug-in ecosystem (it has neither). |
| [oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) † | Coding agent | TypeScript | **Serious software engineering on big codebases** — a TUI/IDE 'pickaxe' agent harness for complex SWE and multi-tool orchestration. | you want a general life/personal assistant rather than a coding harness. |
| [nanobot](https://github.com/HKUDS/nanobot) † | General assistant | Python | **Embedding a lightweight agent into your own tools/chats/workflows** — small Python surface, quick to wire in. | you want a full assistant *platform* or a broad maintainer bench. |
| [NemoClaw](https://github.com/NVIDIA/NemoClaw) | Secure runtime | Rust | **Enterprise GPU / managed inference** — run OpenClaw *or* Hermes more securely inside NVIDIA OpenShell. | you're not on NVIDIA infra or want a simple self-host. |
| [eliza](https://github.com/elizaOS/eliza) † | General assistant | TypeScript | **Always-on autonomous social agents** — Discord/Telegram/Slack bots, crypto/web3 agents, swarms, on a mature plugin framework. | you want a personal CLI/desktop assistant, not deployed autonomous bots. |
| [nanoclaw](https://github.com/nanocoai/nanoclaw) | Secure runtime | TypeScript | **Containerized assistant with chat connectors** — WhatsApp/Telegram/Slack/Discord/Gmail, memory + scheduled jobs, on Anthropic's Agents SDK, sandboxed for safety. | you want top health or the full OpenClaw ecosystem. |
| [nullclaw](https://github.com/nullclaw/nullclaw) | General assistant | Zig | **Absolute minimal footprint** — the fastest/smallest autonomous infra, written in Zig, for the performance-obsessed self-hoster. | you want ecosystem, plugins, or a larger community. |
| [picoclaw](https://github.com/sipeed/picoclaw) | General assistant | Go | **Edge / embedded / SBC** deployments — a tiny, fast, single Go binary to automate mundane tasks cheaply, anywhere. | you need a rich plugin ecosystem or heavy multi-agent orchestration. |
| [ironclaw](https://github.com/nearai/ironclaw) | Secure runtime | Rust | **Privacy/security-first** agent-OS — sandboxed CodeAct via WASM; good when the agent runs untrusted code and isolation matters. | you want plug-and-play or the largest community/ecosystem. |

## The one thing the score can't measure: network effect

`zeroclaw-labs/zeroclaw` edges out `openclaw/openclaw` on the composite mostly on **health (98 vs 89)** and **bus factor (13 vs 3)** — both real, both in zeroclaw's favour. But the composite scores each claw *in isolation*. It can't see that:

- Your starred ecosystem is built **around OpenClaw** — `clawhub` (skills, the strongest single graph edge at w=0.93), `ClawRouter` (routing, on-chain payments), `clawmetry` / `opik-openclaw` (observability), `openclaw-supermemory` (memory), `NemoClaw` / `moltworker` (hosting). None of that plugs into zeroclaw out of the box. (The graph under-counts this — it sees topic/author similarity, not 'plugs-into' integration — so treat the real lock-in as *stronger* than the edges suggest.)
- OpenClaw is **TypeScript** end-to-end, which matches the rest of that tooling — and the crypto/on-chain bent of the ecosystem (agent-native settlement) is a plus if that's your world.
- zeroclaw is **Rust**: leaner and (per the metrics) cleaner, but you'd be re-building or forgoing the accessory layer.

**Net:** pick `zeroclaw-labs/zeroclaw` if you want a single, self-contained, high-quality claw. Pick `openclaw/openclaw` if you want a *platform* — the ecosystem lock-in is the feature, not the bug.

## Pick by what you care about

| If your priority is… | Use | Why |
|---|---|---|
| **Best on raw metrics** | [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) | tops the composite (health/resilience/freshness) |
| **Largest ecosystem & accessory support** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | the hub every skill/router/memory tool you've starred targets; TS + crypto-friendly |
| **Code quality / least bus-factor risk** | [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) | highest bus factor (13) — most resilient to a maintainer leaving |
| **Best health score** | [`zeroclaw-labs/zeroclaw`](https://github.com/zeroclaw-labs/zeroclaw) | health 98 — cleanest maintenance signals |
| **Fastest-growing right now** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | ~64,467 est. stars/30d |
| **Security / sandboxed execution** | [`NVIDIA/NemoClaw`](https://github.com/NVIDIA/NemoClaw) | hardened/containerized runtime |
| **Coding agent** | [`ultraworkers/claw-code`](https://github.com/ultraworkers/claw-code) | purpose-built for code |
| **Tiny / edge / self-host cheap** | `sipeed/picoclaw` · `nullclaw/nullclaw` | minimal footprints (Go / Zig) |
| **Most-adopted / most battle-tested** | [`openclaw/openclaw`](https://github.com/openclaw/openclaw) | 396,555★ |

## Watch-outs

- **ultraworkers/claw-code** — bus factor 1 (single-maintainer risk).
- **NousResearch/hermes-agent** — bus factor 1 (single-maintainer risk).
- **code-yeongyu/oh-my-openagent** — bus factor 1 (single-maintainer risk).
- **HKUDS/nanobot** — bus factor 1 (single-maintainer risk).
- **elizaOS/eliza** — bus factor 1 (single-maintainer risk).
- **nanocoai/nanoclaw** — bus factor 1 (single-maintainer risk).
- **nullclaw/nullclaw** — bus factor 1 (single-maintainer risk).
- **sipeed/picoclaw** — health 53; no commits in the last 90 days (bus factor 0).
- **nearai/ironclaw** — health 47; no commits in the last 90 days (bus factor 0).

> Heads-up: `openagen/zeroclaw` (1,909★, 9mo since last push) is an **older, different** project from the healthy **`zeroclaw-labs/zeroclaw`** ranked above — don't confuse them.

## Methodology & caveats

- **Source:** `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Candidate set:** standalone claw agents/runtimes/agent-OSes only. Accessories (skills, routers, memory, observability, dashboards, specialized one-task agents) are excluded by design — see the OpenClaw Ecosystem report for those.
- **Composite weights:** health 25%, adoption 25%, resilience 20%, maturity 15%, momentum 15%. Adoption & momentum are log-scaled; maturity = 60% release-cadence + 40% age (age capped at 730d). A staleness gate multiplies the score down (floor 0.6) beyond 60 days since last push. Freshness is deliberately *not* a weighted term (saturated; redundant with health).
- **Why these weights:** this is an *adoption* decision, so battle-testing (adoption) and survivability (resilience, maturity) are weighted as heavily as raw health, and hype (momentum) is capped at 15% and log-scaled — a 2-month-old repo riding a star spike shouldn't outrank a seasoned, multi-maintainer project.
- **Snapshot-bound.** Claws move weekly; momentum especially can flip fast. Re-run after a fresh `npm run refresh`.

<sub>Claws ranked: 12 · Snapshot: 2026-12-21T13:48:02.367Z · regenerate via scripts/reports/which_claw.py</sub>
