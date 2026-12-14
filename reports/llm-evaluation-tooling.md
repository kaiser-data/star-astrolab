# LLM Evaluation Tooling — Landscape Report

> Derived from **kaiser-data**'s 3,118 starred repos (snapshot `2026-12-14T23:11:43.276Z`), cross-referenced with the repo-similarity graph (3,118 nodes / 10,433 edges, 39 communities).
>
> Generated 2026-12-14 by `scripts/reports/llm_evaluation.py` (regenerate any time — no API cost).

![Top tools by stars](assets/llm-evaluation-tooling-top-tools.svg)

![Tools per category](assets/llm-evaluation-tooling-categories.svg)


## Executive summary

- **29 evaluation-focused tools** found in your stars (**236,162★** combined), spanning four categories:
  - **Observability + eval platform** (6): `langfuse`, `mlflow`, `opik`, `openllmetry`, `langwatch`, `opik-openclaw`
  - **Evaluation framework** (10): `promptfoo`, `deepeval`, `evals`, `phoenix`, `trulens`, `inspect_ai`, `openevals`, `agentevals`, `rhesis`, `evals`
  - **Benchmark / leaderboard** (9): `lm-evaluation-harness`, `lighteval`, `AssetOpsBench`, `guidellm`, `skill`, `LiveBench`, `evals`, `Open-Financial-LLMs-Leaderboard`, `RACE`
  - **Safety / red-team** (4): `garak`, `deepteam`, `uqlm`, `LettuceDetect`
- The field splits cleanly into **online** evaluation (tracing/observability in production) and **offline** evaluation (datasets, metrics, benchmarks before ship). Platforms increasingly do both.
- Evaluation method has converged on **LLM-as-a-judge** (deepeval, openevals) alongside classic reference metrics, plus a fast-growing **safety/red-team** wing (garak, deepteam) and **hallucination detection** (uqlm, LettuceDetect).
- Python dominates (22/29); the lone TypeScript-first platform is Langfuse.

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Category | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | Observability + eval platform | TypeScript | NOASSERTION | 38,602 (▲76) | Classic | 89 | very active | 0d ago | 3.6y | 18 |
| [mlflow/mlflow](https://github.com/mlflow/mlflow) | Observability + eval platform | Python | Apache-2.0 | 29,230 (▲26) | Classic | 83 | very active | 0d ago | 8.5y | 16 |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | Evaluation framework | TypeScript | MIT | 28,395 (▲97) | Classic | 79 | very active | 0d ago | 3.6y | 11 |
| [comet-ml/opik](https://github.com/comet-ml/opik) | Observability + eval platform | Java | Apache-2.0 | 23,624 (▲16) | Classic | 94 | very active | 0d ago | 3.6y | 23 |
| [confident-ai/deepeval](https://github.com/confident-ai/deepeval) | Evaluation framework | Python | Apache-2.0 | 20,243 (▲31) | Classic | 75 | very active | 3d ago | 3.4y | 5 |
| [openai/evals](https://github.com/openai/evals) | Evaluation framework | Python | NOASSERTION | 19,914 (▲34) | Declining | 14 | stale | 8mo ago | 3.9y | 0 |
| [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | Benchmark / leaderboard | Python | MIT | 14,672 (▲16) | Classic | 83 | very active | 0d ago | 6.3y | 31 |
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | Evaluation framework | Python | NOASSERTION | 12,661 (▲26) | Classic | 83 | very active | 0d ago | 4.1y | 24 |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) | Safety / red-team | Python | Apache-2.0 | 10,439 (▲28) | Classic | 77 | very active | 0d ago | 3.6y | 16 |
| [traceloop/openllmetry](https://github.com/traceloop/openllmetry) | Observability + eval platform | Python | Apache-2.0 | 7,576 (▲3) | Classic | 78 | very active | 0d ago | 3.3y | 18 |
| [langwatch/langwatch](https://github.com/langwatch/langwatch) | Observability + eval platform | TypeScript | Apache-2.0 | 5,078 (▲3) | Classic | 84 | very active | 0d ago | 3.3y | 7 |
| [truera/trulens](https://github.com/truera/trulens) | Evaluation framework | Python | MIT | 3,723 (▲4) | Classic | 99 | very active | 0d ago | 6.1y | 31 |
| [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai) | Evaluation framework | Python | MIT | 3,536 (▲19) | Classic | 97 | very active | 0d ago | 3.1y | 36 |
| [confident-ai/deepteam](https://github.com/confident-ai/deepteam) | Safety / red-team | Python | Apache-2.0 | 3,154 (▲4) | Hot | 56 | very active | 5d ago | 1.8y | 9 |
| [huggingface/lighteval](https://github.com/huggingface/lighteval) | Benchmark / leaderboard | Python | MIT | 2,605 (▲3) | Mature | 50 | active | 27d ago | 2.9y | 6 |
| [ibm-opensource/AssetOpsBench](https://github.com/ibm-opensource/AssetOpsBench) | Benchmark / leaderboard | Python | Apache-2.0 | 2,589 (▲5) | Hot | 59 | very active | 0d ago | 1.6y | 6 |
| [vllm-project/guidellm](https://github.com/vllm-project/guidellm) | Benchmark / leaderboard | Python | Apache-2.0 | 1,850 (▲6) | Mature | 88 | very active | 0d ago | 2.5y | 26 |
| [pinchbench/skill](https://github.com/pinchbench/skill) | Benchmark / leaderboard | Python | MIT | 1,395 (▲1) | Declining | 40 | slowing | 5mo ago | 10mo | 0 |
| [LiveBench/LiveBench](https://github.com/LiveBench/LiveBench) | Benchmark / leaderboard | Python | Apache-2.0 | 1,363 | Mature | 59 | very active | 5d ago | 2.5y | 3 |
| [langchain-ai/openevals](https://github.com/langchain-ai/openevals) | Evaluation framework | Python | MIT | 1,271 (▲2) | Hot | 79 | very active | 2d ago | 1.8y | 13 |
| [cvs-health/uqlm](https://github.com/cvs-health/uqlm) | Safety / red-team | Python | Apache-2.0 | 1,216 | Mature | 67 | active | 1mo ago | 1.7y | 3 |
| [langchain-ai/agentevals](https://github.com/langchain-ai/agentevals) | Evaluation framework | Python | MIT | 770 (▲3) | Declining | 35 | active | 0d ago | 1.8y | 0 |
| [comet-ml/opik-openclaw](https://github.com/comet-ml/opik-openclaw) | Observability + eval platform | TypeScript | Apache-2.0 | 725 | Mature | 63 | active | 4d ago | 9mo | 3 |
| [KRLabsOrg/LettuceDetect](https://github.com/KRLabsOrg/LettuceDetect) | Safety / red-team | Python | MIT | 626 | Hot | 74 | very active | 0d ago | 1.9y | 6 |
| [rhesis-ai/rhesis](https://github.com/rhesis-ai/rhesis) | Evaluation framework | Python | NOASSERTION | 410 (▲1) | Mature | 79 | very active | 0d ago | 2.2y | 5 |
| [strands-agents/evals](https://github.com/strands-agents/evals) | Evaluation framework | Python | Apache-2.0 | 282 (▲3) | Hot | 81 | very active | 3d ago | 1.4y | 20 |
| [supabase/evals](https://github.com/supabase/evals) | Benchmark / leaderboard | TypeScript | Apache-2.0 | 159 | Hot | 71 | very active | 0d ago | 7mo | 12 |
| [finos-labs/Open-Financial-LLMs-Leaderboard](https://github.com/finos-labs/Open-Financial-LLMs-Leaderboard) | Benchmark / leaderboard | JavaScript | — | 38 | Abandoned | 0 | stale | 1.0y ago | 2.3y | 0 |
| [jszheng21/RACE](https://github.com/jszheng21/RACE) | Benchmark / leaderboard | Python | Apache-2.0 | 16 | Abandoned | 10 | stale | 2.2y ago | 2.4y | 0 |

## By category

### Observability + eval platform

_Capture traces from live LLM apps, attach scores, manage prompts & datasets. Online-first, but most now run offline eval suites too._

- **[langfuse/langfuse](https://github.com/langfuse/langfuse)** · 38,602★ · TypeScript · Classic  
  LLM observability, metrics, evals, prompt management, datasets & playground; the most-adopted OSS platform here.  
  <sub>topics: analytics, llm, llmops, large-language-models, openai, self-hosted, monitoring, observability</sub>
- **[mlflow/mlflow](https://github.com/mlflow/mlflow)** · 29,230★ · Python · Classic  
  Broad AI engineering platform; LLM tracing + evaluate + experiment tracking on top of classic MLOps.  
  <sub>topics: machine-learning, ai, mlflow, apache-spark, model-management, agentops, agents, evaluation</sub>
- **[comet-ml/opik](https://github.com/comet-ml/opik)** · 23,624★ · Java · Classic  
  Debug / evaluate / monitor LLM, RAG & agentic apps with tracing + automated scoring.  
  <sub>topics: open-source, langchain, openai, playground, prompt-engineering, llama-index, llm, llm-evaluation</sub>
- **[traceloop/openllmetry](https://github.com/traceloop/openllmetry)** · 7,576★ · Python · Classic  
  OpenTelemetry-native GenAI observability; standards-based traces & metrics.  
  <sub>topics: llmops, observability, open-telemetry, metrics, monitoring, opentelemetry, datascience, ml</sub>
- **[langwatch/langwatch](https://github.com/langwatch/langwatch)** · 5,078★ · TypeScript · Classic  
  Agent observability plus evals, simulations and guardrails — OTel-based tracing with an agent-testing focus.  
  <sub>topics: ai, analytics, datasets, evaluation, gpt, llm, observability, openai</sub>
- **[comet-ml/opik-openclaw](https://github.com/comet-ml/opik-openclaw)** · 725★ · TypeScript · Mature  
  Opik plugin that exports OpenClaw agent traces (cost/tokens/errors) for monitoring.  
  <sub>topics: clawdbot, evaluation, moltbot, observability, openclaw, testing, ai-agents, llm-observability</sub>

### Evaluation framework

_Libraries to score outputs offline — reference metrics + LLM-as-a-judge — wired into CI like unit tests._

- **[promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)** · 28,395★ · TypeScript · Classic  
  Declarative prompt/eval testing + red-teaming CLI; config-driven test matrices in CI.  
  <sub>topics: llm, prompt-engineering, prompts, llmops, prompt-testing, testing, rag, evaluation</sub>
- **[confident-ai/deepeval](https://github.com/confident-ai/deepeval)** · 20,243★ · Python · Classic  
  'The LLM eval framework' — pytest-style unit tests with metrics (faithfulness, relevancy, G-Eval/LLM-as-judge).  
  <sub>topics: evaluation-metrics, evaluation-framework, llm-evaluation, llm-evaluation-framework, llm-evaluation-metrics, python</sub>
- **[openai/evals](https://github.com/openai/evals)** · 19,914★ · Python · Declining  
  OpenAI's eval registry/framework — write & share evals against a standard harness.  
  <sub>topics: —</sub>
- **[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix)** · 12,661★ · Python · Classic  
  Open-source LLM tracing + eval; notebook-friendly, OTel-based.  
  <sub>topics: llmops, ai-monitoring, ai-observability, llm-eval, aiengineering, datasets, agents, llms</sub>
- **[truera/trulens](https://github.com/truera/trulens)** · 3,723★ · Python · Classic  
  Feedback-function evaluation — programmatic scorers for groundedness/relevance.  
  <sub>topics: machine-learning, neural-networks, explainable-ml, llmops, ai-monitoring, ai-observability, evals, llm-evaluation</sub>
- **[UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai)** · 3,536★ · Python · Classic  
  UK AI Security Institute's eval framework — composable tasks, solvers and scorers with sandboxed agent evals; widely used for safety and capability evals.  
  <sub>topics: —</sub>
- **[langchain-ai/openevals](https://github.com/langchain-ai/openevals)** · 1,271★ · Python · Hot  
  Readymade evaluators (prebuilt prompts + scorers) for LLM apps.  
  <sub>topics: —</sub>
- **[langchain-ai/agentevals](https://github.com/langchain-ai/agentevals)** · 770★ · Python · Declining  
  Evaluators specialized for agent *trajectories* (tool-call sequences, not just final output).  
  <sub>topics: —</sub>
- **[rhesis-ai/rhesis](https://github.com/rhesis-ai/rhesis)** · 410★ · Python · Mature  
  Testing platform that lets engineers + PMs + domain experts generate and run test suites.  
  <sub>topics: ai-agents, ai-safety, llm, llm-evaluation, llm-testing, observability, red-teaming, annotations</sub>
- **[strands-agents/evals](https://github.com/strands-agents/evals)** · 282★ · Python · Hot  
  Strands' eval framework for agents and LLM apps — output and trajectory evaluators plus simulated users.  
  <sub>topics: agentic, agentic-ai, ai, machine-learning, python, evaluation, strands-agents</sub>

### Benchmark / leaderboard

_Fixed task sets that rank models/agents. Watch for contamination (LiveBench is explicitly designed against it)._

- **[EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness)** · 14,672★ · Python · Classic  
  The de-facto academic harness — 100+ standardized benchmarks behind the HF leaderboard.  
  <sub>topics: evaluation-framework, language-model, transformer</sub>
- **[huggingface/lighteval](https://github.com/huggingface/lighteval)** · 2,605★ · Python · Mature  
  Hugging Face's lightweight, all-in-one eval suite for fast benchmark runs.  
  <sub>topics: evaluation, evaluation-framework, evaluation-metrics, huggingface</sub>
- **[ibm-opensource/AssetOpsBench](https://github.com/ibm-opensource/AssetOpsBench)** · 2,589★ · Python · Hot  
  IBM's Industry 4.0 benchmark for multi-agent asset-operations tasks — a domain benchmark with its own agent framework.  
  <sub>topics: llm-agents, model-context-protocol, time-series-forecasting, condition-based-maintenance, hvac-maintenance, iot, predictive-maintenance, ai-for-physical-assets</sub>
- **[vllm-project/guidellm](https://github.com/vllm-project/guidellm)** · 1,850★ · Python · Mature  
  Performance/inference benchmark: evaluate LLM *deployments* for real-world throughput/latency.  
  <sub>topics: —</sub>
- **[pinchbench/skill](https://github.com/pinchbench/skill)** · 1,395★ · Python · Declining  
  Benchmarks LLMs as OpenClaw *coding agents* on real tasks.  
  <sub>topics: —</sub>
- **[LiveBench/LiveBench](https://github.com/LiveBench/LiveBench)** · 1,363★ · Python · Mature  
  Challenging, contamination-free benchmark refreshed over time to resist training-set leakage.  
  <sub>topics: —</sub>
- **[supabase/evals](https://github.com/supabase/evals)** · 159★ · TypeScript · Hot  
  Supabase's evals of coding agents doing Supabase work — a vendor benchmark of agent competence on one platform.  
  <sub>topics: —</sub>
- **[finos-labs/Open-Financial-LLMs-Leaderboard](https://github.com/finos-labs/Open-Financial-LLMs-Leaderboard)** · 38★ · JavaScript · Abandoned  
  Domain leaderboard ranking LLMs on financial tasks.  
  <sub>topics: —</sub>
- **[jszheng21/RACE](https://github.com/jszheng21/RACE)** · 16★ · Python · Abandoned  
  Multi-dimensional code-generation benchmark (Readability, Maintainability, Correctness, Efficiency).  
  <sub>topics: benchmark, code-generation, multidimensional, llm</sub>

### Safety / red-team

_Adversarial testing, vulnerability scanning, and hallucination / uncertainty detection — evaluating *failure modes* rather than task accuracy._

- **[NVIDIA/garak](https://github.com/NVIDIA/garak)** · 10,439★ · Python · Classic  
  LLM vulnerability scanner — probes for jailbreaks, prompt injection, toxicity, data leakage.  
  <sub>topics: ai, llm-evaluation, llm-security, security-scanners, vulnerability-assessment</sub>
- **[confident-ai/deepteam](https://github.com/confident-ai/deepteam)** · 3,154★ · Python · Hot  
  Framework to red-team LLMs & LLM systems (adversarial attack suites, from the DeepEval team).  
  <sub>topics: llm-guardrails, llm-red-teaming, llm-safety, python, llm-seecurity</sub>
- **[cvs-health/uqlm](https://github.com/cvs-health/uqlm)** · 1,216★ · Python · Mature  
  Uncertainty quantification for LLMs; UQ-based hallucination detection.  
  <sub>topics: ai-evaluation, ai-safety, hallucination, hallucination-detection, hallucination-evaluation, hallucination-mitigation, llm, llm-evaluation</sub>
- **[KRLabsOrg/LettuceDetect](https://github.com/KRLabsOrg/LettuceDetect)** · 626★ · Python · Hot  
  Lightweight hallucination-detection framework for RAG outputs.  
  <sub>topics: bert, hallucination-detection, hallucination-evaluation, information-extraction, nlp, python, pytorch, token-classification</sub>

## Online vs. offline evaluation

| | What it measures | Tools in your stars |
|---|---|---|
| **Online** (production) | Live traces, cost/latency, drift, real-user feedback | `langfuse`, `mlflow`, `opik`, `openllmetry`, `opik-openclaw` |
| **Offline** (pre-ship) | Metric scores on datasets, regression gates in CI | `deepeval`, `openevals`, `agentevals`, `rhesis` |
| **Comparative** (ranking) | Model/agent leaderboards on fixed tasks | `LiveBench`, `pinchbench`, `guidellm`, `RACE`, `Open-Financial-LLMs-Leaderboard` |
| **Adversarial** (safety) | Jailbreaks, injection, hallucination, uncertainty | `garak`, `deepteam`, `uqlm`, `LettuceDetect` |

## Graph analysis — how they relate

**Community clustering.** These 29 tools span **14 of the graph's 39 communities** — evaluation tooling co-locates with the broader LLM-app / agent-infra clusters rather than forming an isolated island.

- **Community 2** (9): `langfuse/langfuse`, `mlflow/mlflow`, `comet-ml/opik`, `traceloop/openllmetry`, `comet-ml/opik-openclaw`, `langwatch/langwatch`, `rhesis-ai/rhesis`, `Arize-ai/phoenix`, `truera/trulens`
- **Community 5** (5): `confident-ai/deepeval`, `promptfoo/promptfoo`, `ibm-opensource/AssetOpsBench`, `confident-ai/deepteam`, `cvs-health/uqlm`
- **Community 21** (2): `langchain-ai/openevals`, `langchain-ai/agentevals`
- **Community 3** (2): `LiveBench/LiveBench`, `pinchbench/skill`
- **Community 17** (2): `vllm-project/guidellm`, `huggingface/lighteval`

**Centrality (PageRank in the full 1,071-repo graph)** — how 'hub-like' each tool is within your starred ecosystem:

- `huggingface/lighteval` — PageRank 0.0007
- `langfuse/langfuse` — PageRank 0.0005
- `strands-agents/evals` — PageRank 0.0005
- `NVIDIA/garak` — PageRank 0.0004
- `cvs-health/uqlm` — PageRank 0.0004
- `rhesis-ai/rhesis` — PageRank 0.0004
- `supabase/evals` — PageRank 0.0004
- `comet-ml/opik` — PageRank 0.0004

**Direct links between eval tools** (similarity edges where both endpoints are in this report):

- `confident-ai/deepteam` ⇄ `confident-ai/deepeval` (w=1.195) — topics: python; authors: penguine-ip, A-Vamshi, kritinv
- `comet-ml/opik-openclaw` ⇄ `comet-ml/opik` (w=0.778) — topics: evaluation, llm-observability; authors: awkoy, GuySaar8
- `langfuse/langfuse` ⇄ `comet-ml/opik` (w=0.550) — topics: llm, llmops, openai, open-source
- `truera/trulens` ⇄ `Arize-ai/phoenix` (w=0.368) — topics: llmops, ai-monitoring, ai-observability, evals
- `mlflow/mlflow` ⇄ `comet-ml/opik` (w=0.348) — topics: evaluation, langchain, llm-evaluation, llmops
- `langfuse/langfuse` ⇄ `mlflow/mlflow` (w=0.333) — topics: llmops, openai, self-hosted, observability
- `Arize-ai/phoenix` ⇄ `mlflow/mlflow` (w=0.301) — topics: llmops, agents, prompt-engineering, llm-evaluation; authors: dependabot[bot]
- `huggingface/lighteval` ⇄ `confident-ai/deepeval` (w=0.300) — topics: evaluation-framework, evaluation-metrics
- `langwatch/langwatch` ⇄ `langfuse/langfuse` (w=0.291) — topics: analytics, evaluation, llm, observability
- `rhesis-ai/rhesis` ⇄ `traceloop/openllmetry` (w=0.261) — topics: llm, observability, llmops; authors: pcbeingused33
- `truera/trulens` ⇄ `rhesis-ai/rhesis` (w=0.257) — topics: llmops, llm-evaluation, ai-agents; authors: pcbeingused33
- `huggingface/lighteval` ⇄ `EleutherAI/lm-evaluation-harness` (w=0.217) — topics: evaluation-framework

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| truera/trulens | 99 | Classic | very active | 5 | 15% | 131 |
| UKGovernmentBEIS/inspect_ai | 97 | Classic | very active | 5 | 15% | 20 |
| comet-ml/opik | 94 | Classic | very active | 4 | 15% | 703 |
| langfuse/langfuse | 89 | Classic | very active | 3 | 21% | 760 |
| vllm-project/guidellm | 88 | Mature | very active | 3 | 32% | 21 |
| langwatch/langwatch | 84 | Classic | very active | 2 | 42% | 494 |
| mlflow/mlflow | 83 | Classic | very active | 2 | 36% | 186 |
| Arize-ai/phoenix | 83 | Classic | very active | 2 | 42% | 940 |
| EleutherAI/lm-evaluation-harness | 83 | Classic | very active | 10 | 10% | 19 |
| strands-agents/evals | 81 | Hot | very active | 2 | 26% | 42 |
| langchain-ai/openevals | 79 | Hot | very active | 2 | 42% | 50 |
| rhesis-ai/rhesis | 79 | Mature | very active | 1 | 67% | 197 |
| promptfoo/promptfoo | 79 | Classic | very active | 1 | 66% | 436 |
| traceloop/openllmetry | 78 | Classic | very active | 2 | 47% | 267 |
| NVIDIA/garak | 77 | Classic | very active | 1 | 56% | 35 |
| confident-ai/deepeval | 75 | Classic | very active | 1 | 72% | 64 |
| KRLabsOrg/LettuceDetect | 74 | Hot | very active | 2 | 49% | 13 |
| supabase/evals | 71 | Hot | very active | 3 | 25% | 0 |
| cvs-health/uqlm | 67 | Mature | active | 1 | 87% | 47 |
| comet-ml/opik-openclaw | 63 | Mature | active | 1 | 67% | 26 |
| LiveBench/LiveBench | 59 | Mature | very active | 1 | 75% | 0 |
| ibm-opensource/AssetOpsBench | 59 | Hot | very active | 1 | 66% | 0 |
| confident-ai/deepteam | 56 | Hot | very active | 1 | 53% | 3 |
| huggingface/lighteval | 50 | Mature | active | 2 | 33% | 15 |
| pinchbench/skill | 40 | Declining | slowing | 0 | 0% | 14 |
| langchain-ai/agentevals | 35 | Declining | active | 0 | 0% | 12 |
| openai/evals | 14 | Declining | stale | 0 | 0% | 0 |
| jszheng21/RACE | 10 | Abandoned | stale | 0 | 0% | 0 |
| finos-labs/Open-Financial-LLMs-Leaderboard | 0 | Abandoned | stale | 0 | 0% | 0 |

## Which one should you use?

| If you want… | Start with | Why |
|---|---|---|
| End-to-end observability + evals for a production app | `langfuse/langfuse` | Most-starred OSS platform here; tracing + evals + prompt mgmt + datasets, TS-friendly. |
| Offline eval as CI unit tests (LLM-as-judge) | `confident-ai/deepeval` | Pytest-style metrics (faithfulness, relevancy, G-Eval); largest dedicated framework. |
| To evaluate agent *trajectories*, not just answers | `langchain-ai/agentevals` | Scores tool-call sequences / multi-step behavior. |
| Standards-based tracing (vendor-neutral) | `traceloop/openllmetry` | Built on OpenTelemetry; plugs into existing observability stacks. |
| To red-team / security-scan a model | `NVIDIA/garak` + `confident-ai/deepteam` | garak = vulnerability scanner; deepteam = adversarial attack framework. |
| Hallucination / uncertainty detection | `cvs-health/uqlm` or `KRLabsOrg/LettuceDetect` | UQ-based detection; LettuceDetect targets RAG outputs specifically. |
| A contamination-resistant model leaderboard | `LiveBench/LiveBench` | Refreshed tasks designed to resist training-set leakage. |
| To benchmark coding agents | `pinchbench/skill` | Runs LLMs as coding agents on real tasks. |

## Notably absent from your stars

Several widely-used evaluation tools are **not** in this dataset — worth knowing when treating the above as a complete picture:

- **explodinggradients/ragas** — the standard RAG eval metric library (you hold the fork `vibrantlabsai/ragas`)
- **stanford-crfm/helm** — holistic benchmark from Stanford

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible via the generator script.
- **Selection**: keyword scan (eval/benchmark/leaderboard/red-team/guardrail/observability/hallucination + LLM/agent signals) across name/description/topics/README, then manual curation. Adjacent-but-excluded: RAG engines, vector DBs, LLM gateways (e.g. `litellm`), and agent frameworks that merely *embed* an eval module.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.
- Re-run after a fresh `classified.json` to refresh stars/activity.

<sub>Tools covered: 29 · Snapshot: 2026-12-14T23:11:43.276Z</sub>
