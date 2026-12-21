# Ship & Operate It Yourself — DevOps for Small Teams, Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,192 starred repos (snapshot `2026-12-21T13:48:02.367Z`), cross-referenced with the repo-similarity graph (3,192 nodes / 10,651 edges, 43 communities).
>
> Generated 2026-12-21 by `scripts/reports/ship_and_operate.py` (regenerate any time — no API cost).

![Top tools by stars](assets/ship-and-operate-top-tools.svg)

![Tools per category](assets/ship-and-operate-categories.svg)


## Executive summary

- **33 tools** in your stars (**1,233,042★** combined), in seven layers:
  - **Containers & local dev** (5): `moby (Docker)`, `dive`, `awesome-compose`, `docker compose`, `floci`
  - **Kubernetes & GitOps** (5): `kubernetes`, `helm`, `argo-cd`, `crossplane`, `podinfo`
  - **CI, IaC & dependency upkeep** (5): `act`, `terraform`, `harness`, `renovate`, `dagger`
  - **Serving & server management** (5): `traefik`, `tailscale`, `1Panel`, `consul`, `cloudflared`
  - **Observability** (9): `grafana`, `prometheus`, `glances`, `influxdb`, `loki`, `jaeger`, `ClickStack`, `cortex`, `openlit`
  - **Product analytics** (2): `posthog`, `umami`
  - **AI for operations** (2): `opensre`, `Chaterm`
- **Start smaller than you think.** One VM with Docker Compose, a reverse proxy with automatic TLS (`traefik`) and a tunnel instead of open ports (`cloudflared`) runs most small products. Kubernetes earns its complexity only with many services or nodes.
- **Automate the boring safety work.** Renovate PRs for dependencies, CI you can run locally (`act`, `dagger`) and infrastructure as code with `plan` before `apply`.
- **Observe from day one.** Prometheus + Grafana for metrics, Loki for logs, OpenTelemetry for traces — and for LLM features, cost and latency per request (`openlit`).
- **AI is entering operations**: agents that investigate failing pipelines (`opensre`) and AI terminals for infra work (`Chaterm`). Useful for diagnosis; keep humans approving changes.

## The layers at a glance

| Layer | Question it answers | Tools in your stars |
|---|---|---|
| **Containers & local dev** | How do I package and run it, locally and on a server? | `moby (Docker)`, `dive`, `awesome-compose`, `docker compose`, `floci` |
| **Kubernetes & GitOps** | How do I run many services across many machines? | `kubernetes`, `helm`, `argo-cd`, `crossplane`, `podinfo` |
| **CI, IaC & dependency upkeep** | How do changes get built, tested and deployed safely? | `act`, `terraform`, `harness`, `renovate`, `dagger` |
| **Serving & server management** | How do users (and I) reach it, securely? | `traefik`, `tailscale`, `1Panel`, `consul`, `cloudflared` |
| **Observability** | Is it healthy, and why not? | `grafana`, `prometheus`, `glances`, `influxdb`, `loki`, `jaeger`, `ClickStack`, `cortex`, `openlit` |
| **Product analytics** | What are users actually doing? | `posthog`, `umami` |
| **AI for operations** | Can an agent help me operate it? | `opensre`, `Chaterm` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes) | Kubernetes & GitOps | Go | Apache-2.0 | 127,850 (▼1,052) | Classic | 80 | very active | 0d ago | 12.6y | 20 |
| [grafana/grafana](https://github.com/grafana/grafana) | Observability | Go | AGPL-3.0 | 78,643 (▲92) | Classic | 99 | very active | 0d ago | 13.0y | 50 |
| [nektos/act](https://github.com/nektos/act) | CI, IaC & dependency upkeep | Go | MIT | 72,982 (▲48) | Classic | 74 | very active | 20d ago | 8.0y | 6 |
| [moby/moby](https://github.com/moby/moby) | Containers & local dev | Go | Apache-2.0 | 72,433 (▲52) | Classic | 78 | very active | 3d ago | 13.9y | 11 |
| [prometheus/prometheus](https://github.com/prometheus/prometheus) | Observability | Go | Apache-2.0 | 68,479 (▲100) | Classic | 84 | very active | 0d ago | 14.1y | 19 |
| [traefik/traefik](https://github.com/traefik/traefik) | Serving & server management | Go | MIT | 66,066 (▲91) | Classic | 84 | very active | 0d ago | 11.3y | 26 |
| [wagoodman/dive](https://github.com/wagoodman/dive) | Containers & local dev | Go | MIT | 54,828 (▲18) | Mature | 45 | active | 14d ago | 8.6y | 1 |
| [hashicorp/terraform](https://github.com/hashicorp/terraform) | CI, IaC & dependency upkeep | Go | NOASSERTION | 50,542 (▲52) | Classic | 79 | very active | 5d ago | 12.8y | 14 |
| [docker/awesome-compose](https://github.com/docker/awesome-compose) | Containers & local dev | HTML | CC0-1.0 | 46,875 (▲27) | Mature | 40 | active | 9d ago | 6.9y | 2 |
| [PostHog/posthog](https://github.com/PostHog/posthog) | Product analytics | Python | NOASSERTION | 41,687 (▲130) | Classic | 98 | very active | 3d ago | 6.9y | 37 |
| [tailscale/tailscale](https://github.com/tailscale/tailscale) | Serving & server management | Go | BSD-3-Clause | 41,316 (▲529) | Classic | 96 | very active | 0d ago | 6.9y | 47 |
| [umami-software/umami](https://github.com/umami-software/umami) | Product analytics | TypeScript | MIT | 40,924 (▲122) | Classic | 80 | very active | 2d ago | 6.4y | 11 |
| [docker/compose](https://github.com/docker/compose) | Containers & local dev | Go | Apache-2.0 | 39,401 (▲175) | Classic | 85 | very active | 0d ago | 13.0y | 11 |
| [harness/harness](https://github.com/harness/harness) | CI, IaC & dependency upkeep | Go | Apache-2.0 | 39,138 (▲44) | Classic | 83 | very active | 0d ago | 12.9y | 15 |
| [1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel) | Serving & server management | Go | GPL-3.0 | 37,681 (▲21) | Classic | 85 | very active | 0d ago | 4.4y | 13 |
| [nicolargo/glances](https://github.com/nicolargo/glances) | Observability | Python | NOASSERTION | 34,127 (▲15) | Classic | 80 | very active | 0d ago | 15.1y | 24 |
| [floci-io/floci](https://github.com/floci-io/floci) | Containers & local dev | Java | MIT | 32,646 (▲119) | Hot | 95 | very active | 0d ago | 10mo | 20 |
| [influxdata/influxdb](https://github.com/influxdata/influxdb) | Observability | Rust | Apache-2.0 | 31,876 (▲14) | Mature | 60 | active | 3d ago | 13.2y | 1 |
| [helm/helm](https://github.com/helm/helm) | Kubernetes & GitOps | Go | Apache-2.0 | 30,793 (▲11) | Classic | 82 | very active | 0d ago | 11.2y | 24 |
| [hashicorp/consul](https://github.com/hashicorp/consul) | Serving & server management | Go | NOASSERTION | 30,162 (▲9) | Classic | 95 | very active | 0d ago | 13.1y | 21 |
| [grafana/loki](https://github.com/grafana/loki) | Observability | Go | AGPL-3.0 | 29,625 (▲20) | Classic | 89 | very active | 1d ago | 8.7y | 20 |
| [argoproj/argo-cd](https://github.com/argoproj/argo-cd) | Kubernetes & GitOps | Go | Apache-2.0 | 24,864 (▲49) | Classic | 97 | very active | 0d ago | 8.9y | 48 |
| [renovatebot/renovate](https://github.com/renovatebot/renovate) | CI, IaC & dependency upkeep | TypeScript | AGPL-3.0 | 23,592 (▲91) | Classic | 79 | very active | 0d ago | 10.0y | 8 |
| [jaegertracing/jaeger](https://github.com/jaegertracing/jaeger) | Observability | Go | Apache-2.0 | 23,540 (▲23) | Classic | 83 | very active | 1d ago | 10.7y | 34 |
| [Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) | AI for operations | Python | Apache-2.0 | 18,448 (▲59) | Hot | 85 | very active | 1d ago | 11mo | 14 |
| [cloudflare/cloudflared](https://github.com/cloudflare/cloudflared) | Serving & server management | Go | Apache-2.0 | 17,061 (▲40) | Classic | 80 | very active | 4d ago | 9.2y | 15 |
| [dagger/dagger](https://github.com/dagger/dagger) | CI, IaC & dependency upkeep | Go | Apache-2.0 | 16,731 (▲35) | Classic | 80 | very active | 0d ago | 7.1y | 6 |
| [crossplane/crossplane](https://github.com/crossplane/crossplane) | Kubernetes & GitOps | Go | Apache-2.0 | 12,326 (▲4) | Classic | 90 | very active | 0d ago | 8.3y | 7 |
| [ClickHouse/ClickStack](https://github.com/ClickHouse/ClickStack) | Observability | TypeScript | MIT | 10,163 (▲41) | Classic | 98 | very active | 0d ago | 3.3y | 23 |
| [stefanprodan/podinfo](https://github.com/stefanprodan/podinfo) | Kubernetes & GitOps | Go | Apache-2.0 | 6,063 (▲2) | Classic | 79 | very active | 0d ago | 9.0y | 4 |
| [cortexproject/cortex](https://github.com/cortexproject/cortex) | Observability | Go | Apache-2.0 | 5,885 | Classic | 93 | very active | 0d ago | 10.3y | 30 |
| [openlit/openlit](https://github.com/openlit/openlit) | Observability | TypeScript | Apache-2.0 | 3,174 (▲14) | Mature | 98 | very active | 0d ago | 2.9y | 35 |
| [chaterm/Chaterm](https://github.com/chaterm/Chaterm) | AI for operations | TypeScript | NOASSERTION | 3,121 (▲2) | Hot | 77 | very active | 0d ago | 1.7y | 4 |

## Task rankings: which tool for which job

Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a tool fits the job. Rows with fewer than three good options show a dash.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Deploy a small app on one server** | `docker compose`: one file, one command | `traefik`: automatic routing + TLS | `1Panel`: if you want a web UI for the server | Compose on one VM covers most small products; add Kubernetes when you truly need many nodes. |
| **Debug CI without push-and-wait** | `act`: run GitHub Actions locally | `dagger`: pipelines that run the same everywhere | — | Local CI runs catch most workflow mistakes in seconds. |
| **Keep dependencies current without effort** | `renovate`: automated, grouped update PRs | — | — | Merge patch updates automatically once tests pass; review the majors. |
| **Infrastructure as code** | `terraform`: the default, many providers | `crossplane`: if you already live in Kubernetes | `floci`: test it locally against emulated AWS | Always `plan` before `apply`, and keep state remote and locked. |
| **Run on Kubernetes with git as the source of truth** | `argo-cd`: GitOps sync, drift detection, rollback | `helm`: package your app as a chart | `podinfo`: test the pipeline with a known-good app | GitOps makes rollbacks a revert; manual `kubectl apply` makes them archaeology. |
| **Expose a service safely** | `cloudflared`: outbound tunnel, no open ports | `tailscale`: private access for admin tools | `traefik`: TLS and routing at the edge | Admin UIs and databases should never be on the public internet. |
| **Metrics, dashboards and alerts** | `prometheus`: the metrics standard | `grafana`: dashboards + alerting | `glances`: single server, zero setup | Alert on symptoms users feel (errors, latency), not on every CPU spike. |
| **Logs and traces** | `loki`: cheap log aggregation | `jaeger`: distributed tracing | `ClickStack`: logs + metrics + traces in one store | Instrument with OpenTelemetry so you can switch backends later. |
| **Observe an LLM app or agent in production** | `openlit`: OTel-native traces, cost, evals | — | — | Track cost and latency per request from day one; LLM bills surprise people. |
| **Understand how users use the product** | `posthog`: analytics, replay, flags, experiments | `umami`: privacy-first page analytics | — | Prefer cookie-free analytics where it is enough; it avoids consent banners. |
| **Find out why a pipeline or deploy broke** | `opensre`: agent investigates CI/CD failures | `Chaterm`: AI-assisted terminal for infra work | — | Let the agent investigate; keep a human approving anything it changes. |
| **Slim down a container image** | `dive`: see what each layer adds | — | — | Smaller images deploy faster and carry fewer vulnerabilities. |

## By layer

### Containers & local dev

_Containers are the unit of deployment. For most small teams, Compose on one server is the whole platform._

- **[moby/moby](https://github.com/moby/moby)** · 72,433★ · Go · Classic  
  The open-source core of Docker: build and run containers. Everything else in this guide assumes it.  
  <sub>topics: docker, containers, go, golang</sub>
- **[wagoodman/dive](https://github.com/wagoodman/dive)** · 54,828★ · Go · Mature  
  Explore an image layer by layer to find what bloats it and what you shipped by accident.  
  <sub>topics: docker, docker-image, inspector, explorer, cli, tui</sub>
- **[docker/awesome-compose](https://github.com/docker/awesome-compose)** · 46,875★ · HTML · Mature  
  Official sample Compose setups for common stacks; start from one instead of a blank file.  
  <sub>topics: awesome-list, awesome, docker-compose</sub>
- **[docker/compose](https://github.com/docker/compose)** · 39,401★ · Go · Classic  
  Define a multi-container app in one YAML file and run it with one command — the right size for most small deployments.  
  <sub>topics: docker, docker-compose, orchestration, go, golang</sub>
- **[floci-io/floci](https://github.com/floci-io/floci)** · 32,646★ · Java · Hot  
  Free local emulator for AWS services, so infrastructure code and tests run without a cloud account.  
  <sub>topics: aws, aws-emulation, localstack, devops, docker, ec2, ecs, s3</sub>

### Kubernetes & GitOps

_Orchestration for many services and nodes, with GitOps keeping the cluster equal to what's in git._

- **[kubernetes/kubernetes](https://github.com/kubernetes/kubernetes)** · 127,850★ · Go · Classic  
  The container orchestrator. Powerful, and usually more than a small team needs on day one.  
  <sub>topics: kubernetes, go, cncf, containers</sub>
- **[helm/helm](https://github.com/helm/helm)** · 30,793★ · Go · Classic  
  Package manager for Kubernetes: install and upgrade apps from versioned charts.  
  <sub>topics: cncf, chart, kubernetes, helm, charts</sub>
- **[argoproj/argo-cd](https://github.com/argoproj/argo-cd)** · 24,864★ · Go · Classic  
  GitOps for Kubernetes: the cluster continuously syncs to what's in git, with drift detection and rollback.  
  <sub>topics: argo, kubernetes, continuous-deployment, gitops, continuous-delivery, docker, cd, cicd</sub>
- **[crossplane/crossplane](https://github.com/crossplane/crossplane)** · 12,326★ · Go · Classic  
  Manage cloud resources as Kubernetes objects — infrastructure through the same API as your apps.  
  <sub>topics: kubernetes, cloud-computing, cloud-native, containers, serverless, multicloud, cloud-management, cncf</sub>
- **[stefanprodan/podinfo](https://github.com/stefanprodan/podinfo)** · 6,063★ · Go · Classic  
  Small reference microservice for testing Kubernetes setups, probes and deploy pipelines.  
  <sub>topics: golang, microservice, kubernetes, helm, kustomize, gitops, e2e-testing, cuelang</sub>

### CI, IaC & dependency upkeep

_Pipelines, infrastructure as code and dependency updates — the automation that keeps shipping safe._

- **[nektos/act](https://github.com/nektos/act)** · 72,982★ · Go · Classic  
  Run GitHub Actions locally: debug a workflow in seconds instead of push-and-wait.  
  <sub>topics: github-actions, golang, ci, devops</sub>
- **[hashicorp/terraform](https://github.com/hashicorp/terraform)** · 50,542★ · Go · Classic  
  Declarative infrastructure as code across clouds; plan before apply. (Note the BSL licence change; OpenTofu is the open fork.)  
  <sub>topics: graph, infrastructure-as-code, terraform, cloud, cloud-management</sub>
- **[harness/harness](https://github.com/harness/harness)** · 39,138★ · Go · Classic  
  Self-hosted developer platform: git hosting, CI/CD pipelines and artifact registry in one.  
  <sub>topics: continuous-delivery, continuous-integration, go, build-pipelines, build-automation, docker, ci, ci-cd</sub>
- **[renovatebot/renovate](https://github.com/renovatebot/renovate)** · 23,592★ · TypeScript · Classic  
  Automated dependency update PRs across languages, with grouping and schedules — the cheapest security habit there is.  
  <sub>topics: npm, package-management, github, gitlab, bitbucket, azure-devops, dependency-manager, dependencies</sub>
- **[dagger/dagger](https://github.com/dagger/dagger)** · 16,731★ · Go · Classic  
  Write CI pipelines as code that runs the same locally and in any CI system.  
  <sub>topics: ci-cd, containers, continuous-deployment, continuous-integration, devops, docker, agents, caching</sub>

### Serving & server management

_Reverse proxies, tunnels, private networks and server panels: getting traffic in without exposing what shouldn't be public._

- **[traefik/traefik](https://github.com/traefik/traefik)** · 66,066★ · Go · Classic  
  Reverse proxy that discovers containers and gets TLS certificates automatically.  
  <sub>topics: microservice, docker, consul, kubernetes, load-balancer, reverse-proxy, letsencrypt, golang</sub>
- **[tailscale/tailscale](https://github.com/tailscale/tailscale)** · 41,316★ · Go · Classic  
  Private network between your machines; reach admin UIs and databases without exposing them.  
  <sub>topics: wireguard, oauth, sso, 2fa, vpn, tailscale</sub>
- **[1Panel-dev/1Panel](https://github.com/1Panel-dev/1Panel)** · 37,681★ · Go · Classic  
  Web panel to manage a Linux server: apps, sites, databases, backups and certificates.  
  <sub>topics: docker, lnmp, docker-ui, webmin, linux, ollama, agent, openclaw</sub>
- **[hashicorp/consul](https://github.com/hashicorp/consul)** · 30,162★ · Go · Classic  
  Service discovery, health checks and service mesh for multi-service setups.  
  <sub>topics: consul, service-mesh, service-discovery, kubernetes, vault, ecs, api-gateway</sub>
- **[cloudflare/cloudflared](https://github.com/cloudflare/cloudflared)** · 17,061★ · Go · Classic  
  Publish a service through an outbound Cloudflare Tunnel — no open inbound ports, no public IP needed.  
  <sub>topics: cloudflare, reverse-proxy, cloudflare-tunnel, zero-trust-network-access</sub>

### Observability

_Metrics, logs and traces, plus LLM-specific telemetry for AI features._

- **[grafana/grafana](https://github.com/grafana/grafana)** · 78,643★ · Go · Classic  
  Dashboards and alerting over metrics, logs and traces from almost any source.  
  <sub>topics: grafana, monitoring, analytics, metrics, influxdb, prometheus, elasticsearch, alerting</sub>
- **[prometheus/prometheus](https://github.com/prometheus/prometheus)** · 68,479★ · Go · Classic  
  The metrics standard: scrape, store and alert on time series.  
  <sub>topics: monitoring, metrics, alerting, graphing, time-series, prometheus, hacktoberfest</sub>
- **[nicolargo/glances](https://github.com/nicolargo/glances)** · 34,127★ · Python · Classic  
  A better `top`: one-screen system monitor for a server, with a web mode and exporters.  
  <sub>topics: python, multi-platform, monitoring, system, terminal, web, restful, restful-api</sub>
- **[influxdata/influxdb](https://github.com/influxdata/influxdb)** · 31,876★ · Rust · Mature  
  Time-series database for metrics, events and IoT data.  
  <sub>topics: influxdb, monitoring, database, time-series, metrics, go, react, rust</sub>
- **[grafana/loki](https://github.com/grafana/loki)** · 29,625★ · Go · Classic  
  Log aggregation 'like Prometheus, but for logs' — indexes labels, not full text, so it stays cheap.  
  <sub>topics: loki, grafana, prometheus, logging, cloudnative, hacktoberfest</sub>
- **[jaegertracing/jaeger](https://github.com/jaegertracing/jaeger)** · 23,540★ · Go · Classic  
  Distributed tracing: follow one request across services to find where time goes.  
  <sub>topics: distributed-tracing, cncf, tracing, observability, jaeger, opentelemetry, hacktoberfest</sub>
- **[ClickHouse/ClickStack](https://github.com/ClickHouse/ClickStack)** · 10,163★ · TypeScript · Classic  
  Open observability stack on ClickHouse unifying logs, metrics, traces and session replay.  
  <sub>topics: analytics, application-monitoring, log-management, logs, metrics, monitoring, observability, opentelemetry</sub>
- **[cortexproject/cortex](https://github.com/cortexproject/cortex)** · 5,885★ · Go · Classic  
  Horizontally scalable, multi-tenant long-term storage for Prometheus.  
  <sub>topics: prometheus, kubernetes, monitoring, cncf, hacktoberfest</sub>
- **[openlit/openlit](https://github.com/openlit/openlit)** · 3,174★ · TypeScript · Mature  
  OpenTelemetry-native observability for LLM apps and agents: traces, cost and evaluations.  
  <sub>topics: observability, llmops, ai-observability, genai, opentelemetry, open-source, gpu-monitoring, ai-engineering</sub>

### Product analytics

_Usage analytics, session replay and feature flags — observability of users, not servers._

- **[PostHog/posthog](https://github.com/PostHog/posthog)** · 41,687★ · Python · Classic  
  Product analytics, session replay, feature flags and experiments in one self-hostable platform.  
  <sub>topics: analytics, python, react, javascript, typescript, ab-testing, experiments, feature-flags</sub>
- **[umami-software/umami](https://github.com/umami-software/umami)** · 40,924★ · TypeScript · Classic  
  Privacy-first, cookie-free web analytics; simple to self-host.  
  <sub>topics: analytics, charts, statistics, google-analytics, web-analytics, audience-segmentation, cohort-analysis, product-analytics</sub>

### AI for operations

_Agents and assistants that investigate failures and help run infrastructure._

- **[Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre)** · 18,448★ · Python · Hot  
  Open-source agent for CI/CD reliability: investigates failing pipelines and incidents.  
  <sub>topics: alerting, datadog, grafana, observability, remediation, root-cause-analysis, site-reliability-engineering, slack</sub>
- **[chaterm/Chaterm](https://github.com/chaterm/Chaterm)** · 3,121★ · TypeScript · Hot  
  AI terminal for cloud and infrastructure management: deploy, troubleshoot and operate with an assistant.  
  <sub>topics: cursor, cyberark, terminal, windsurf, aiagent, security, ssh, sre</sub>

## Spotlight: do you need Kubernetes?

- **Probably not yet** if you run a handful of services, one region and a small team. Docker Compose on one VM, a proxy with automatic TLS, backups and monitoring is simpler to run and to debug.
- **Yes, eventually** when you need many nodes, rolling deploys across them, autoscaling, or many teams shipping independently. Then pair it with GitOps (`argo-cd`) from the start so the cluster state lives in git.
- **Either way**, the same habits matter most: infrastructure as code, automated dependency updates, no admin UI on the public internet, and alerts on what users feel.

## Graph analysis: how they relate

**Community clustering.** These 33 tools span **12 of the graph's 43 communities**.

- **Community 1** (10): `moby/moby`, `docker/compose`, `docker/awesome-compose`, `kubernetes/kubernetes`, `helm/helm`, `crossplane/crossplane`, `hashicorp/terraform`, `traefik/traefik`, `hashicorp/consul`, `cortexproject/cortex`
- **Community 29** (6): `prometheus/prometheus`, `grafana/grafana`, `grafana/loki`, `jaegertracing/jaeger`, `influxdata/influxdb`, `ClickHouse/ClickStack`
- **Community 5** (3): `stefanprodan/podinfo`, `nicolargo/glances`, `chaterm/Chaterm`
- **Community 18** (3): `nektos/act`, `cloudflare/cloudflared`, `openlit/openlit`
- **Community 28** (2): `argoproj/argo-cd`, `dagger/dagger`
- **Community 17** (2): `renovatebot/renovate`, `tailscale/tailscale`
- **Community 23** (2): `umami-software/umami`, `Tracer-Cloud/opensre`

**Centrality (PageRank in the full 3,192-repo graph):**

- `docker/awesome-compose` — PageRank 0.0009
- `moby/moby` — PageRank 0.0008
- `docker/compose` — PageRank 0.0007
- `prometheus/prometheus` — PageRank 0.0005
- `grafana/grafana` — PageRank 0.0004
- `stefanprodan/podinfo` — PageRank 0.0004
- `grafana/loki` — PageRank 0.0004
- `nektos/act` — PageRank 0.0004
- `cloudflare/cloudflared` — PageRank 0.0003
- `kubernetes/kubernetes` — PageRank 0.0003

**Direct links between tools in this report** (top similarity edges):

- `docker/compose` ⇄ `docker/awesome-compose` (w=0.810) — topics: docker-compose; authors: glours
- `grafana/loki` ⇄ `grafana/grafana` (w=0.746) — topics: grafana, prometheus, hacktoberfest; authors: renovate-sh-app[bot]
- `moby/moby` ⇄ `docker/compose` (w=0.645) — topics: docker, go, golang; authors: thaJeztah
- `hashicorp/terraform` ⇄ `hashicorp/consul` (w=0.609) — authors: dependabot[bot]
- `cortexproject/cortex` ⇄ `prometheus/prometheus` (w=0.425) — topics: prometheus, monitoring, hacktoberfest; authors: RaphSku
- `kubernetes/kubernetes` ⇄ `moby/moby` (w=0.383) — topics: go, containers
- `kubernetes/kubernetes` ⇄ `helm/helm` (w=0.336) — topics: kubernetes, cncf
- `kubernetes/kubernetes` ⇄ `cortexproject/cortex` (w=0.336) — topics: kubernetes, cncf
- `helm/helm` ⇄ `stefanprodan/podinfo` (w=0.306) — topics: kubernetes, helm; authors: dependabot[bot]
- `kubernetes/kubernetes` ⇄ `crossplane/crossplane` (w=0.300) — topics: kubernetes, cncf, containers
- `helm/helm` ⇄ `cortexproject/cortex` (w=0.300) — topics: cncf, kubernetes
- `argoproj/argo-cd` ⇄ `stefanprodan/podinfo` (w=0.289) — topics: kubernetes, gitops, helm, kustomize; authors: dependabot[bot]
- `moby/moby` ⇄ `traefik/traefik` (w=0.250) — topics: docker, go, golang
- `jaegertracing/jaeger` ⇄ `cortexproject/cortex` (w=0.250) — topics: cncf, hacktoberfest
- `influxdata/influxdb` ⇄ `prometheus/prometheus` (w=0.250) — topics: monitoring, time-series, metrics
- …and 11 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| grafana/grafana | 99 | Classic | very active | 12 | 10% | 677 |
| ClickHouse/ClickStack | 98 | Classic | very active | 5 | 17% | 300 |
| openlit/openlit | 98 | Mature | very active | 5 | 19% | 295 |
| PostHog/posthog | 98 | Classic | very active | 9 | 12% | 6726 |
| argoproj/argo-cd | 97 | Classic | very active | 6 | 18% | 616 |
| tailscale/tailscale | 96 | Classic | very active | 5 | 20% | 173 |
| floci-io/floci | 95 | Hot | very active | 4 | 28% | 65 |
| hashicorp/consul | 95 | Classic | very active | 6 | 13% | 269 |
| cortexproject/cortex | 93 | Classic | very active | 4 | 21% | 98 |
| crossplane/crossplane | 90 | Classic | very active | 3 | 26% | 191 |
| grafana/loki | 89 | Classic | very active | 3 | 27% | 152 |
| docker/compose | 85 | Classic | very active | 2 | 39% | 292 |
| 1Panel-dev/1Panel | 85 | Classic | very active | 2 | 33% | 136 |
| Tracer-Cloud/opensre | 85 | Hot | very active | 2 | 37% | 257 |
| traefik/traefik | 84 | Classic | very active | 2 | 30% | 584 |
| prometheus/prometheus | 84 | Classic | very active | 2 | 32% | 392 |
| harness/harness | 83 | Classic | very active | 2 | 39% | 60 |
| jaegertracing/jaeger | 83 | Classic | very active | 2 | 48% | 111 |
| helm/helm | 82 | Classic | very active | 2 | 49% | 260 |
| kubernetes/kubernetes | 80 | Classic | very active | 1 | 69% | 836 |
| dagger/dagger | 80 | Classic | very active | 1 | 74% | 975 |
| cloudflare/cloudflared | 80 | Classic | very active | 2 | 36% | 209 |
| nicolargo/glances | 80 | Classic | very active | 1 | 57% | 66 |
| umami-software/umami | 80 | Classic | very active | 1 | 56% | 114 |
| stefanprodan/podinfo | 79 | Classic | very active | 1 | 92% | 113 |
| hashicorp/terraform | 79 | Classic | very active | 1 | 55% | 454 |
| renovatebot/renovate | 79 | Classic | very active | 1 | 79% | 12708 |
| moby/moby | 78 | Classic | very active | 1 | 77% | 333 |
| chaterm/Chaterm | 77 | Hot | very active | 1 | 72% | 75 |
| nektos/act | 74 | Classic | very active | 1 | 81% | 107 |
| influxdata/influxdb | 60 | Mature | active | 1 | 100% | 118 |
| wagoodman/dive | 45 | Mature | active | 1 | 100% | 28 |
| docker/awesome-compose | 40 | Mature | active | 1 | 50% | 0 |

## Which one should you use?

- **Run it:** Docker + `docker compose`; `traefik` in front; `1Panel` if you want a server UI.
- **Reach it safely:** `cloudflared` for public services, `tailscale` for everything private.
- **Ship it:** GitHub Actions debugged locally with `act` (or `dagger` pipelines), `renovate` for dependencies, `terraform` for cloud resources.
- **Scale it:** Kubernetes + `helm` + `argo-cd` when one server is no longer enough.
- **Watch it:** `prometheus` + `grafana` + `loki`; `jaeger` once you have several services; `openlit` for LLM features; `posthog` or `umami` for product usage.

## Adjacent (deliberately not listed)

- **bregman-arie/devops-exercises** (87,195★) — interview-style exercises across the whole field — learning material, not a tool
- **kelseyhightower/kubernetes-the-hard-way** (51,026★) — the classic way to *learn* Kubernetes internals; abandoned upstream and not for production
- **awesome-selfhosted/awesome-selfhosted** (348,393★) — the directory of self-hostable apps — what to run, not how to run it
- **mikeroyal/Self-Hosting-Guide** (23,850★) — broad self-hosting reading list; abandoned upstream
- **nilbuild/developer-roadmap** (374,216★) — learning roadmaps, not tooling

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Scope**: shipping and operating software as a small team — deliberately not enterprise platform engineering. Selected from the starred set by keyword scan (docker / kubernetes / ci / terraform / observability / monitoring / self-hosting) plus manual curation. Nothing was starred for this report. Some tools (`tailscale`, `cloudflared`, `umami`) also appear in the security and anonymization guides.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 33 · Snapshot: 2026-12-21T13:48:02.367Z</sub>
