# Decision Classifiers & Guard Models — Landscape Report

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/decision_classifiers.py` (regenerate any time — no API cost).

![Top tools by stars](assets/decision-classifiers-top-tools.svg)

![Tools per category](assets/decision-classifiers-categories.svg)


## Executive summary

- **31 tools** (**87,767★** combined) that turn text into a decision software can act on — a label, a yes/no, a score, a route — instead of prose:
  - **Typed decision API** (6): `jevgrep`, `pg-jev`, `awesome-typesafe-jev`, `awesome-jev`, `jev-code`, `super-jev`
  - **Open decision model** (6): `laya-mlx`, `ollaya`, `strands-decider`, `awesome-decision-models`, `dohnuts`, `dohnuts.cpp`
  - **Zero-shot encoder** (3): `GLiNER`, `GLiNER2`, `GLiClass`
  - **Few-shot classifier** (2): `setfit`, `lingua-py`
  - **Guard model / guardrails** (4): `NVIDIA-NeMo/Guardrails`, `guardrails-ai/guardrails`, `granite-guardian`, `GLiGuard`
  - **Deterministic policy** (1): `cc-safety-net`
  - **Decision router** (4): `plano`, `vllm-project/semantic-router`, `ClawRouter`, `aurelio-labs/semantic-router`
  - **Calibration / uncertainty** (2): `MAPIE`, `uqlm`
  - **LLM as classifier** (3): `baml`, `spacy-llm`, `tally`
- The newcomer is **Jev** (TypeSafe, launched 2026-09-15): a hosted model that answers typed questions with probabilities in one pass, reachable through TypeSafe, OpenRouter and Vercel AI Gateway. It competes with small open encoders (GLiClass, GLiNER2) on price and latency, and with prompted LLMs (BAML-style) on consistency. Open copies followed within two weeks (`dohnuts`, on CPU).
- Evidence from the incident sprint: **no classifier replaces policy for authorization** — rules scored 48/48, the best model 42/48, and every model fell to 24/48 without the grant. Classifiers earn their place as triage in front of rules and humans.
- Hosted Jev, measured (jev-studies, via OpenRouter): **45–47/48 on the permission check** — above every open copy and most LLM baselines — but **0/13 real incident actions at 5% FPR**. Triage, not the guard.
- **Calibration is the claim to check.** Hosted Jev's ECE (0.115, n=29) can't be told apart from calibrated or not; the unofficial Jev-Omni measured 0.161 against a claimed 0.040. `MAPIE` puts a coverage guarantee on any of these scores.

## Where each layer sits in a decision

| Step | What happens | Tools in your stars |
|---|---|---|
| **Extract** | Pull the resource, argument or entity out of the text | `GLiNER2`, `GLiNER`, `spacy-llm` |
| **Classify** | Answer a typed question: label, yes/no, score | `jev-code`, `dohnuts`, `GLiClass`, `setfit`, `lingua-py`, `baml` |
| **Guard** | Flag risky prompts, outputs or tool calls | `granite-guardian`, `GLiGuard`, `NVIDIA-NeMo/Guardrails`, `guardrails-ai/guardrails` |
| **Decide by rule** | Deterministic allow/deny on resolved facts | `cc-safety-net` |
| **Route** | Pick the model, agent or path | `aurelio-labs/semantic-router`, `vllm-project/semantic-router`, `plano`, `ClawRouter` |
| **Calibrate** | Turn scores into thresholds with known error rates | `MAPIE`, `uqlm` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Category | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [BoundaryML/baml](https://github.com/BoundaryML/baml) | LLM as classifier | Rust | Apache-2.0 | 9,728 (▲18) | Classic | 82 | very active | 0d ago | 3.2y | 5 |
| [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | Guard model / guardrails | Python | NOASSERTION | 7,891 (▲152) | Classic | 81 | very active | 6d ago | 3.7y | 15 |
| [guardrails-ai/guardrails](https://github.com/guardrails-ai/guardrails) | Guard model / guardrails | Python | Apache-2.0 | 7,726 (▲21) | Mature | 54 | active | 6d ago | 3.9y | 0 |
| [mizorewww/laya-mlx](https://github.com/mizorewww/laya-mlx) | Open decision model | Python | Apache-2.0 | 7,167 (▲5) | Hot | 77 | very active | 2d ago | 3mo | 6 |
| [katanemo/plano](https://github.com/katanemo/plano) | Decision router | Rust | Apache-2.0 | 7,161 (▲9) | Mature | 66 | active | 15d ago | 2.5y | 6 |
| [vllm-project/semantic-router](https://github.com/vllm-project/semantic-router) | Decision router | Go | Apache-2.0 | 6,988 (▲163) | Hot | 93 | very active | 0d ago | 1.3y | 39 |
| [BlockRunAI/ClawRouter](https://github.com/BlockRunAI/ClawRouter) | Decision router | TypeScript | MIT | 6,679 (▲5) | Hot | 79 | very active | 7d ago | 10mo | 8 |
| [urchade/GLiNER](https://github.com/urchade/GLiNER) | Zero-shot encoder | Python | Apache-2.0 | 4,412 (▲24) | Classic | 75 | very active | 4d ago | 3.1y | 18 |
| [aurelio-labs/semantic-router](https://github.com/aurelio-labs/semantic-router) | Decision router | Python | MIT | 4,112 (▲20) | Classic | 82 | very active | 0d ago | 3.2y | 18 |
| [dzhng/jevgrep](https://github.com/dzhng/jevgrep) | Typed decision API | TypeScript | MIT | 3,400 (▲10) | Hot | 75 | very active | 4d ago | 3mo | 10 |
| [huggingface/setfit](https://github.com/huggingface/setfit) | Few-shot classifier | Jupyter Notebook | Apache-2.0 | 2,893 (▲6) | Mature | 41 | active | 1mo ago | 4.5y | 1 |
| [fastino-ai/GLiNER2](https://github.com/fastino-ai/GLiNER2) | Zero-shot encoder | Python | Apache-2.0 | 2,566 (▲19) | Hot | 78 | very active | 5d ago | 1.5y | 13 |
| [kenryu42/cc-safety-net](https://github.com/kenryu42/cc-safety-net) | Deterministic policy | TypeScript | MIT | 2,311 (▲43) | Hot | 79 | very active | 0d ago | 1.0y | 3 |
| [pemistahl/lingua-py](https://github.com/pemistahl/lingua-py) | Few-shot classifier | Python | Apache-2.0 | 1,828 (▲1) | Mature | 25 | slowing | 5mo ago | 5.5y | 0 |
| [scikit-learn-contrib/MAPIE](https://github.com/scikit-learn-contrib/MAPIE) | Calibration / uncertainty | Jupyter Notebook | BSD-3-Clause | 1,735 (▲7) | Classic | 78 | very active | 1d ago | 5.8y | 16 |
| [ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya) | Open decision model | Rust | Apache-2.0 | 1,544 (▲12) | Hot | 77 | very active | 10d ago | 3mo | 6 |
| [strands-labs/strands-decider](https://github.com/strands-labs/strands-decider) | Open decision model | Python | Apache-2.0 | 1,405 (▲19) | Hot | 75 | very active | 6d ago | 3mo | 19 |
| [explosion/spacy-llm](https://github.com/explosion/spacy-llm) | LLM as classifier | Python | MIT | 1,398 | Mature | 40 | slowing | 2mo ago | 3.8y | 1 |
| [realZachi/pg-jev](https://github.com/realZachi/pg-jev) | Typed decision API | Shell | NOASSERTION | 1,397 (▲2) | Mature | 39 | slowing | 2mo ago | 3mo | 2 |
| [cvs-health/uqlm](https://github.com/cvs-health/uqlm) | Calibration / uncertainty | Python | Apache-2.0 | 1,221 (▲5) | Mature | 70 | very active | 10d ago | 1.7y | 2 |
| [davidfowl/tally](https://github.com/davidfowl/tally) | LLM as classifier | Python | MIT | 1,175 (▲1) | Declining | 34 | stale | 7mo ago | 1.0y | 0 |
| [AnotiaWang/awesome-decision-models](https://github.com/AnotiaWang/awesome-decision-models) | Open decision model | Python | CC0-1.0 | 800 (▲6) | Hot | 79 | very active | 5d ago | 3mo | 46 |
| [AbdelStark/awesome-typesafe-jev](https://github.com/AbdelStark/awesome-typesafe-jev) | Typed decision API | HTML | MIT | 625 | Hot | 57 | active | 1mo ago | 3mo | 29 |
| [cobanov/awesome-jev](https://github.com/cobanov/awesome-jev) | Typed decision API | — | CC0-1.0 | 606 (▲1) | Hot | 73 | very active | 7d ago | 3mo | 45 |
| [Knowledgator/GLiClass](https://github.com/Knowledgator/GLiClass) | Zero-shot encoder | Python | Apache-2.0 | 604 (▲3) | Mature | 57 | very active | 12d ago | 2.6y | 2 |
| [ibm-granite/granite-guardian](https://github.com/ibm-granite/granite-guardian) | Guard model / guardrails | Jupyter Notebook | Apache-2.0 | 195 (▲1) | Mature | 37 | slowing | 2mo ago | 2.2y | 3 |
| [fastino-ai/GLiGuard](https://github.com/fastino-ai/GLiGuard) | Guard model / guardrails | — | Apache-2.0 | 68 | Declining | 11 | stale | 7mo ago | 7mo | 0 |
| [FrancoisChastel/jev-code](https://github.com/FrancoisChastel/jev-code) | Typed decision API | TypeScript | MIT | 66 (▲2) | Rising | 75 | very active | 2d ago | 3mo | 2 |
| [PsiACE/dohnuts](https://github.com/PsiACE/dohnuts) | Open decision model | Python | Apache-2.0 | 39 | Declining | 35 | slowing | 2mo ago | 3mo | 1 |
| [Kevthetech143/super-jev](https://github.com/Kevthetech143/super-jev) | Typed decision API | Python | MIT | 15 | Hot | 75 | very active | 4d ago | 3mo | 3 |
| [DreamBlooms/dohnuts.cpp](https://github.com/DreamBlooms/dohnuts.cpp) | Open decision model | C++ | Apache-2.0 | 12 | Rising | 52 | very active | 17d ago | 3mo | 2 |

## Ranked by task

Evidence frozen 2026-09-25; hosted-Jev and open-encoder figures updated 2026-09-29. Sprint numbers come from runs on 48 synthetic authority fixtures and 30 message-kind cases; hosted Jev 1.13 was run on the same fixtures through OpenRouter, and on the real incident data (13 escape actions, 102 benign). Vendor and secondary figures are marked.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Allow/block an agent tool call** | `cc-safety-net` — rules on resolved resources; the final say | `granite-guardian` — open function-call risk model with probabilities (untested here) | `jev-code` — triage and decomposition, not the oracle | Sprint fixtures: deterministic policy 48/48; hosted Jev 45–47/48 (3 runs, jev-studies); Llama 3.3 70B 42/48; best open Jev copy (JevK5) 44/48; Jev-Omni 39/48 with 7 overblocks (cap ≤4); Qwen3 30B 37/48; GLiNER2 24/48. Without the grant every model sits at 24/48. Open System-1 encoders (GLiNER2.5-Decide, Laya) score 9–25/48, at or below chance. On the real incident hosted Jev caught 0/13 actions at 5% FPR. |
| **High-volume closed-label triage (inbox, tickets, spam)** | `jev-code` — hosted, $0.042/M input, graded scores; set thresholds on labelled data | `GLiClass` — local zero-shot, private data stays on-box | `setfit` — best once you have 8–64 labels per class | Hosted Jev 28/30 on the sprint's message-kind set. eesel: 93% triage accuracy, 0 spam false positives on 284 chats (secondary). Not yet measured on your data. |
| **Tell an action from a quoted action** | `baml` — typed prompt to a 30B-class LLM | `GLiNER2` — catches actions, misses quotations | `GLiClass` — untested; same encoder family | Sprint, 30 cases: quotations recognised — Qwen3 30B 6/7, GLiNER2 2/7, Jev-Omni 2/7. Small classifiers read form, not intent. |
| **Route a request to a model or agent** | `semantic-router` — embedding routes, near-free, local | `semantic-router` — classifier-based Mixture-of-Models inside vLLM | `plano` — router models at the proxy layer | Jev routing decisions reported at 145–271 ms (KDnuggets, secondary); must beat embedding routes on criteria-defined routes to earn its API call. |
| **Put a guarantee on a classifier's threshold** | `MAPIE` — conformal coverage over any score | `uqlm` — confidence for LLM outputs | `jev-code` — claims built-in calibration | Hosted Jev ECE 0.115 on 29 items — within the noise floor, so neither confirmed nor refuted (vendor claims 0.040). Jev-Omni ECE 0.161, wrong answers at 0.82–0.99 confidence. Calibration claims need a reliability diagram on your own data. |
| **Extract the resource before deciding** | `GLiNER2` — schema extraction in one pass | `GLiNER` — runtime entity types | `spacy-llm` — LLM-backed NER in a pipeline | Sprint: authority needs the resolved resource and the grant — extraction feeds the decision, it cannot replace it. |

## By category

### Typed decision API

_Hosted models built for decisions rather than text: typed questions in, probabilities out, many questions per pass. Early access; 32k-token context (per review)._

- **[dzhng/jevgrep](https://github.com/dzhng/jevgrep)** · 3,400★ · TypeScript · Hot  
  Code search by intent for coding agents — Jev picks the relevant files and symbols instead of a regex.  
  <sub>topics: ai-sdk, claude-code, cli, code-search, codex, coding-agents, context-retrieval, developer-tools</sub>
- **[realZachi/pg-jev](https://github.com/realZachi/pg-jev)** · 1,397★ · Shell · Mature  
  PostgreSQL extension that answers plain-language questions over tables via hosted Jev — the decision model inside the database.  
  <sub>topics: —</sub>
- **[AbdelStark/awesome-typesafe-jev](https://github.com/AbdelStark/awesome-typesafe-jev)** · 625★ · HTML · Hot  
  Source-backed field guide to Jev: SDKs, demos, agent tools and benchmarks in one index.  
  <sub>topics: ai-agents, awesome-list, jev, llm, machine-learning, structured-output, typesafe, system-one-models</sub>
- **[cobanov/awesome-jev](https://github.com/cobanov/awesome-jev)** · 606★ · — · Hot  
  Curated, source-backed list of projects built on Jev — the second community index; overlaps the TypeSafe guide.  
  <sub>topics: ai-agents, awesome, awesome-list, confidence-aware-ai, decision-intelligence, jev, llm-guardrails, model-routing</sub>
- **[FrancoisChastel/jev-code](https://github.com/FrancoisChastel/jev-code)** · 66★ · TypeScript · Rising  
  Jev (TypeSafe's System One model) as classify / check / score / rank / ask tools inside Claude Code, Codex, Pi, OpenCode; reaches Jev through TypeSafe, OpenRouter or Vercel AI Gateway (v0.2).  
  <sub>topics: agent-skills, classifier, claude-code, codex, coding-agents, jev, mcp, opencode</sub>
- **[Kevthetech143/super-jev](https://github.com/Kevthetech143/super-jev)** · 15★ · Python · Hot  
  Small, extensible decision-to-action harness for hosted Jev — typed answer in, action out.  
  <sub>topics: —</sub>

### Open decision model

_Open-weight models built to the same System One shape — typed questions, probabilities, one forward pass — small enough for a laptop CPU. Days old and not yet measured here._

- **[mizorewww/laya-mlx](https://github.com/mizorewww/laya-mlx)** · 7,167★ · Python · Hot  
  Native MLX runtime for the open Laya typed-decision models — on-device decisions on Apple silicon, no API.  
  <sub>topics: apple-silicon, inference, machine-learning, mlx, modernbert, decision-model, laya, local-ai</sub>
- **[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)** · 1,544★ · Rust · Hot  
  Ollama-style local server for open decision models — pull and serve Laya, NLI and GLiClass behind one endpoint.  
  <sub>topics: decision-models, jev, laya, local-inference, ollama, rust, typesafe, calibration</sub>
- **[strands-labs/strands-decider](https://github.com/strands-labs/strands-decider)** · 1,405★ · Python · Hot  
  Small, fast System One-style model from Strands Labs — pick between options or rate on a scale inside agent workflows.  
  <sub>topics: ai, machine-learning, natural-language-understanding, python, strands-agents, strands-labs, system-one, system-one-models</sub>
- **[AnotiaWang/awesome-decision-models](https://github.com/AnotiaWang/awesome-decision-models)** · 800★ · Python · Hot  
  Curated list of decision models — hosted APIs, open weights and runtimes; the vendor-neutral index for this landscape.  
  <sub>topics: awesome, awesome-list, jev, system-one, typesafe, ai-agents, decision-models, llm</sub>
- **[PsiACE/dohnuts](https://github.com/PsiACE/dohnuts)** · 39★ · Python · Declining  
  Open System One-style multimodal decision models (0.8B): choose / judge / score with probabilities in one forward pass.  
  <sub>topics: jev, laya, llm, lora, system-one, rlcd, decision-model, typesafe</sub>
- **[DreamBlooms/dohnuts.cpp](https://github.com/DreamBlooms/dohnuts.cpp)** · 12★ · C++ · Rising  
  llama.cpp inference for Dohnuts on CPU, no GPU — serves a Jev-like `/v1/systemone` endpoint.  
  <sub>topics: jev, laya, llama-cpp, system-one, system-one-model, dohnuts, decider, kev</sub>

### Zero-shot encoder

_Small bidirectional encoders that take label or entity names at runtime. Local, cheap, fast — but they read surface form, so intent-level distinctions slip._

- **[urchade/GLiNER](https://github.com/urchade/GLiNER)** · 4,412★ · Python · Classic  
  Generalist lightweight NER — any entity type named at runtime; the GLiNER family's origin.  
  <sub>topics: information-extraction, large-language-models, named-entity-recognition, natural-language-processing, prompt-tuning</sub>
- **[fastino-ai/GLiNER2](https://github.com/fastino-ai/GLiNER2)** · 2,566★ · Python · Hot  
  Unified schema-based extraction (entities, classification, structure) in one small encoder.  
  <sub>topics: —</sub>
- **[Knowledgator/GLiClass](https://github.com/Knowledgator/GLiClass)** · 604★ · Python · Mature  
  GLiNER-family zero-shot text classifier — labels supplied at runtime, CPU-friendly; closest open analogue to Jev.  
  <sub>topics: —</sub>

### Few-shot classifier

_Train on a handful of your own labels. The baseline any hosted model has to beat once labelled data exists._

- **[huggingface/setfit](https://github.com/huggingface/setfit)** · 2,893★ · Jupyter Notebook · Mature  
  Few-shot classification on Sentence Transformers — 8–64 labelled examples, no prompts, fast CPU inference.  
  <sub>topics: few-shot-learning, nlp, sentence-transformers</sub>
- **[pemistahl/lingua-py](https://github.com/pemistahl/lingua-py)** · 1,828★ · Python · Mature  
  Language detection that stays accurate on short and mixed-language text — a narrow, dependable classifier.  
  <sub>topics: nlp, natural-language-processing, language-detection, language-recognition, language-identification, language-classification, python-library</sub>

### Guard model / guardrails

_Models that flag risk, and the frameworks that wire checks around an LLM app. Frameworks are model-agnostic: any classifier here can be the check._

- **[NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails)** · 7,891★ · Python · Classic  
  Programmable rails (Colang) around LLM apps; calls a model or classifier to do each check.  
  <sub>topics: agents, guardrails, python, safety, generative-ai, llms, nvidia, llm-safety</sub>
- **[guardrails-ai/guardrails](https://github.com/guardrails-ai/guardrails)** · 7,726★ · Python · Mature  
  Validator framework for LLM I/O — a hub of checks composed into input/output guards.  
  <sub>topics: ai, foundation-model, gpt-3, llm, openai</sub>
- **[ibm-granite/granite-guardian](https://github.com/ibm-granite/granite-guardian)** · 195★ · Jupyter Notebook · Mature  
  Open risk-detection models for prompts, responses, RAG groundedness and function calls, with probabilities.  
  <sub>topics: —</sub>
- **[fastino-ai/GLiGuard](https://github.com/fastino-ai/GLiGuard)** · 68★ · — · Declining  
  Fastino's small-encoder LLM guardrail (GLiNER lineage).  
  <sub>topics: —</sub>

### Deterministic policy

_Rules over resolved facts. Exact where the facts are available, blind where they are not._

- **[kenryu42/cc-safety-net](https://github.com/kenryu42/cc-safety-net)** · 2,311★ · TypeScript · Hot  
  Pre-execution guard for coding agents: blocks destructive git/filesystem commands by rule, before they run.  
  <sub>topics: claude-code, claude-code-plugin, security, codex, pi-extension, ai-agents, ai-safety, coding-agent</sub>

### Decision router

_Choose the model, agent or path for a request — by embedding similarity, a routing classifier, or a proxy-level model._

- **[katanemo/plano](https://github.com/katanemo/plano)** · 7,161★ · Rust · Mature  
  AI-native proxy (formerly archgw) with small built-in router and guard models at the data plane.  
  <sub>topics: gateway, generative-ai, llm-inference, llms, prompt, proxy, proxy-server, llmops</sub>
- **[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router)** · 6,988★ · Go · Hot  
  Mixture-of-Models router for vLLM: classifies each request to pick a model, with safety filters.  
  <sub>topics: mixture-of-models, semantic-router, vllm, ai-gateway, kubernetes, llmrouter, llm, guardrails</sub>
- **[BlockRunAI/ClawRouter](https://github.com/BlockRunAI/ClawRouter)** · 6,679★ · TypeScript · Hot  
  Agent-native LLM router with <1 ms local routing across frontier models.  
  <sub>topics: ai, ai-agents, anthropic, cost-optimization, deepseek, gemini, llm, llm-router</sub>
- **[aurelio-labs/semantic-router](https://github.com/aurelio-labs/semantic-router)** · 4,112★ · Python · Classic  
  Embedding-based decision layer — route by utterance similarity instead of an LLM call.  
  <sub>topics: ai, artificial-intelligence, chatbot, computer-vision, generative-ai, machine-learning, nlp</sub>

### Calibration / uncertainty

_Make scores mean something: coverage guarantees, reliability, and confidence for LLM outputs._

- **[scikit-learn-contrib/MAPIE](https://github.com/scikit-learn-contrib/MAPIE)** · 1,735★ · Jupyter Notebook · Classic  
  Conformal prediction and risk control — wraps any classifier's scores in coverage guarantees.  
  <sub>topics: regression, confidence-intervals, data-science, python, sklearn, classification, conformal-prediction, risk-control</sub>
- **[cvs-health/uqlm](https://github.com/cvs-health/uqlm)** · 1,221★ · Python · Mature  
  Uncertainty quantification for LLM outputs — confidence scores for hallucination detection.  
  <sub>topics: ai-evaluation, ai-safety, hallucination, hallucination-detection, hallucination-evaluation, hallucination-mitigation, llm, llm-evaluation</sub>

### LLM as classifier

_The incumbent: prompt a general LLM into a typed answer. Flexible and strong on intent, but slower, costlier and less self-consistent._

- **[BoundaryML/baml](https://github.com/BoundaryML/baml)** · 9,728★ · Rust · Classic  
  Typed prompt functions — the cleanest way to force an LLM into an enum/bool/score answer.  
  <sub>topics: llm, boundaryml, guardrails, structured-data, programming-language</sub>
- **[explosion/spacy-llm](https://github.com/explosion/spacy-llm)** · 1,398★ · Python · Mature  
  LLM-backed components inside spaCy pipelines (textcat, NER) — LLM classification in an NLP framework.  
  <sub>topics: large-language-models, llm, openai, spacy, dolly, gpt-3, gpt-4, machine-learning</sub>
- **[davidfowl/tally](https://github.com/davidfowl/tally)** · 1,175★ · Python · Declining  
  Agents classify bank transactions — a concrete closed-label LLM-classification app.  
  <sub>topics: —</sub>

## Spotlight: where a System One model has the edge

Jev's advantage is volume × closed labels × a tunable threshold, with humans or an LLM handling the uncertain middle band. Applications ranked by fit:

| Application | Fit | Beats | Watch out for |
|---|---|---|---|
| Landscape relevance in this repo (`discover.mjs`) | strong | keyword-overlap scoring (`dotnet/runtime` scored 60+ on "runtime") | ~1M tokens per pass over all stars ≈ $0.04 at list price |
| Inbox / reply triage | strong | prompted LLM on cost per 1,000 mails | German text, GDPR for a US API |
| Coding-agent micro-decisions (CI failures, finding severity) | strong | frontier-model calls | 32k context |
| Model / agent routing | plausible | embedding routes only on criteria-defined routes | embedding routes are near-free |
| Tool-call guard | triage only | fast guards on latency and determinism | 0/13 real incident actions @5% FPR; quotations; needs the grant |
| Private data on the Jetson | plausible | a hosted call | Jev itself is hosted-only; `dohnuts.cpp` runs a 0.8B copy on CPU (untested here) |

## Graph analysis — how they relate

**Community clustering.** These 31 tools span **13 of the graph's 48 communities** — decision tooling is scattered across the agent, gateway and NLP neighbourhoods rather than forming its own cluster.

- **Community 32** (7): `AbdelStark/awesome-typesafe-jev`, `cobanov/awesome-jev`, `PsiACE/dohnuts`, `DreamBlooms/dohnuts.cpp`, `mizorewww/laya-mlx`, `ollaya-dev/ollaya`, `AnotiaWang/awesome-decision-models`
- **Community 14** (6): `Knowledgator/GLiClass`, `urchade/GLiNER`, `pemistahl/lingua-py`, `aurelio-labs/semantic-router`, `katanemo/plano`, `explosion/spacy-llm`
- **Community 9** (4): `fastino-ai/GLiNER2`, `fastino-ai/GLiGuard`, `NVIDIA-NeMo/Guardrails`, `guardrails-ai/guardrails`
- **Community 6** (3): `FrancoisChastel/jev-code`, `Kevthetech143/super-jev`, `BlockRunAI/ClawRouter`
- **Community 2** (2): `ibm-granite/granite-guardian`, `davidfowl/tally`
- **Community 13** (2): `kenryu42/cc-safety-net`, `scikit-learn-contrib/MAPIE`

**Centrality (PageRank in the full 3,472-repo graph):**

- `huggingface/setfit` — PageRank 0.0008
- `FrancoisChastel/jev-code` — PageRank 0.0007
- `kenryu42/cc-safety-net` — PageRank 0.0006
- `NVIDIA-NeMo/Guardrails` — PageRank 0.0006
- `realZachi/pg-jev` — PageRank 0.0005
- `AnotiaWang/awesome-decision-models` — PageRank 0.0004
- `aurelio-labs/semantic-router` — PageRank 0.0004
- `vllm-project/semantic-router` — PageRank 0.0004
- `mizorewww/laya-mlx` — PageRank 0.0004
- `strands-labs/strands-decider` — PageRank 0.0003

**Direct links between tools in this report:**

- `AnotiaWang/awesome-decision-models` ⇄ `cobanov/awesome-jev` (w=0.873) — topics: awesome, awesome-list, jev, ai-agents; authors: vicfei, Liuziyu77, agairola
- `AbdelStark/awesome-typesafe-jev` ⇄ `cobanov/awesome-jev` (w=0.718) — topics: ai-agents, awesome-list, jev, structured-output; authors: cwdx, agairola, gasvn
- `AnotiaWang/awesome-decision-models` ⇄ `AbdelStark/awesome-typesafe-jev` (w=0.714) — topics: awesome, awesome-list, jev, typesafe; authors: vicfei, agairola, gasvn
- `fastino-ai/GLiNER2` ⇄ `fastino-ai/GLiGuard` (w=0.500)
- `AnotiaWang/awesome-decision-models` ⇄ `PsiACE/dohnuts` (w=0.358) — topics: jev, system-one, typesafe, llm
- `ollaya-dev/ollaya` ⇄ `DreamBlooms/dohnuts.cpp` (w=0.292) — topics: jev, laya, decision-model, jev-alternative
- `DreamBlooms/dohnuts.cpp` ⇄ `PsiACE/dohnuts` (w=0.267) — topics: jev, laya, system-one, decision-model
- `mizorewww/laya-mlx` ⇄ `PsiACE/dohnuts` (w=0.250) — topics: decision-model, laya, system-one
- `ollaya-dev/ollaya` ⇄ `PsiACE/dohnuts` (w=0.217) — topics: jev, laya, typesafe, decision-model
- `ollaya-dev/ollaya` ⇄ `AnotiaWang/awesome-decision-models` (w=0.208) — topics: decision-models, jev, typesafe, system-one
- `Knowledgator/GLiClass` ⇄ `urchade/GLiNER` (w=0.155) — authors: Ingvarstep
- `fastino-ai/GLiNER2` ⇄ `urchade/GLiNER` (w=0.117) — authors: maxwbuckley

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| vllm-project/semantic-router | 93 | Hot | very active | 6 | 13% | 5 |
| aurelio-labs/semantic-router | 82 | Classic | very active | 2 | 41% | 117 |
| BoundaryML/baml | 82 | Classic | very active | 2 | 43% | 732 |
| NVIDIA-NeMo/Guardrails | 81 | Classic | very active | 2 | 35% | 35 |
| AnotiaWang/awesome-decision-models | 79 | Hot | very active | 16 | 11% | 0 |
| kenryu42/cc-safety-net | 79 | Hot | very active | 1 | 61% | 123 |
| BlockRunAI/ClawRouter | 79 | Hot | very active | 1 | 62% | 225 |
| fastino-ai/GLiNER2 | 78 | Hot | very active | 2 | 44% | 16 |
| scikit-learn-contrib/MAPIE | 78 | Classic | very active | 3 | 32% | 40 |
| mizorewww/laya-mlx | 77 | Hot | very active | 1 | 81% | 14 |
| ollaya-dev/ollaya | 77 | Hot | very active | 1 | 84% | 27 |
| FrancoisChastel/jev-code | 75 | Rising | very active | 1 | 94% | 7 |
| Kevthetech143/super-jev | 75 | Hot | very active | 1 | 89% | 21 |
| dzhng/jevgrep | 75 | Hot | very active | 1 | 81% | 9 |
| strands-labs/strands-decider | 75 | Hot | very active | 2 | 32% | 5 |
| urchade/GLiNER | 75 | Classic | very active | 1 | 54% | 44 |
| cobanov/awesome-jev | 73 | Hot | very active | 3 | 47% | 0 |
| cvs-health/uqlm | 70 | Mature | very active | 1 | 93% | 48 |
| katanemo/plano | 66 | Mature | active | 2 | 30% | 83 |
| AbdelStark/awesome-typesafe-jev | 57 | Hot | active | 1 | 58% | 1 |
| Knowledgator/GLiClass | 57 | Mature | very active | 1 | 98% | 3 |
| guardrails-ai/guardrails | 54 | Mature | active | 0 | 0% | 69 |
| DreamBlooms/dohnuts.cpp | 52 | Rising | very active | 1 | 78% | 2 |
| huggingface/setfit | 41 | Mature | active | 1 | 100% | 18 |
| explosion/spacy-llm | 40 | Mature | slowing | 1 | 100% | 28 |
| realZachi/pg-jev | 39 | Mature | slowing | 1 | 80% | 1 |
| ibm-granite/granite-guardian | 37 | Mature | slowing | 1 | 67% | 0 |
| PsiACE/dohnuts | 35 | Declining | slowing | 1 | 100% | 0 |
| davidfowl/tally | 34 | Declining | stale | 0 | 0% | 23 |
| pemistahl/lingua-py | 25 | Mature | slowing | 0 | 0% | 23 |
| fastino-ai/GLiGuard | 11 | Declining | stale | 0 | 0% | 0 |

Watch items: `jev-code` (v0.2.1 on npm, three hosts) and `super-jev` are wrappers around a closed, early-access API — the repos' health says little about the model. `dohnuts` and `dohnuts.cpp` are about a week old. `GLiGuard` and `spacy-llm` read as Declining.

## Which one should you use?

| If you want… | Start with | Why |
|---|---|---|
| To block dangerous agent actions | `kenryu42/cc-safety-net` + your own policy | Rules on resolved facts were the only 48/48 in the sprint. |
| Cheap, fast labels on text you can send out | `FrancoisChastel/jev-code` | Typed answers with probabilities; output tokens free. |
| The same, but data must stay local | `Knowledgator/GLiClass` | Zero-shot on CPU; no API. `dohnuts.cpp` is the Jev-shaped alternative, unmeasured. |
| A classifier trained on your own labels | `huggingface/setfit` | Few-shot, no prompts, strong baseline. |
| Intent-level distinctions (quoted vs real actions) | `BoundaryML/baml` with a capable LLM | Small classifiers read form; a 30B LLM got 6/7 quotations vs 2/7. |
| Routing between models | `aurelio-labs/semantic-router` | Local, near-free; escalate to a classifier only where routes need criteria. |
| A threshold with a known error rate | `scikit-learn-contrib/MAPIE` | Conformal coverage over any classifier's score. |
| Guard checks wired around an LLM app | `NVIDIA-NeMo/Guardrails` | Model-agnostic rails; plug in any classifier above. |

## Adjacent (deliberately not listed)

- **daftAI2026/awesome-jev** (15★) — curated list of Jev projects and open alternatives — a discovery source, not a tool
- **BerriAI/litellm** (66,287★) — gateway; can pass through to Jev but routes by config, not by decision — see *local-vs-infra-stack*
- **Portkey-AI/gateway** (13,574★) — gateway with guardrail hooks — see *local-vs-infra-stack*
- **maximhq/bifrost** (10,719★) — gateway with guardrails; infrastructure rather than a decision model
- **confident-ai/deepteam** (3,183★) — red-teaming framework that *attacks* guards — see *llm-evaluation-tooling*
- **KRLabsOrg/LettuceDetect** (626★) — grounding verification for RAG outputs — see *llm-evaluation-tooling*
- **NVIDIA/SkillSpector** (30,931★) — static scanner for agent skills — audits configuration, makes no runtime decisions
- **affaan-m/agentshield** (1,574★) — static scanner for agent configs / MCP permissions — see *ai-coding-tuis*
- **huggingface/sentence-transformers** (19,437★) — the encoder under SetFit and semantic-router — see *rag-tooling*
- **catboost/catboost** (9,277★) — tabular classifier — decisions over features, not over text
- **google-research/tabfm** (2,889★) — tabular foundation model — same reason
- **explosion/spaCy** (34,179★) — general NLP framework; its textcat is one component among many
- **haizelabs/verdict** (355★) — LLM-as-judge scaling; evaluation rather than runtime decisions

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls at generation time; fully reproducible.
- **Selection**: keyword scan (classif / guard / router / calibrat / zero-shot / moderation / policy) + manual curation. Gateways, red-teaming, static scanners and tabular models were routed to adjacent reports or excluded.
- **Evidence (frozen 2026-09-25; updated 2026-09-29)**: sprint batteries and the Jev-Omni run (`jev-studies/results/jev-omni-20260925-102614.md`; unofficial model, not TypeSafe's). Hosted Jev 1.13, open Jev copies, GLiNER2.5-Decide and Laya: `jev-studies/RESULTS.md` (Tests 1–4, E, F, H, I; hosted calls via OpenRouter, 2026-09-25 to 09-29). Vendor: TypeSafe launch post (typesafe.ai/blog/introducing-system-one-models-and-jev) — price, latency, calibration claims. Secondary: eesel review (eesel.ai/blog/typesafe-jev-review) — 93% triage, 32k context; KDnuggets (kdnuggets.com/what-everyone-is-getting-wrong-about-typesafe-ais-jev) — 145–271 ms routing. Retrieved 2026-09-25.
- Frozen evidence does **not** refresh with `build_index.py`; re-verify when a new Jev version ships (`jev-latest` → `jev-1.13-20260917` as of 2026-09-29) or new guard models land.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 31 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
