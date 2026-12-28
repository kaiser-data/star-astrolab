# The AI Engineer's Stack — What's Fundamental, Must-Have, and Trending

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities) and the 2026 AI-engineering landscape.
>
> Generated 2026-12-28 by `scripts/reports/ai_engineer_stack.py` (regenerate any time — no API cost).

![Top tools by stars](assets/ai-engineer-stack-top-tools.svg)

![Tools per category](assets/ai-engineer-stack-categories.svg)


## The one thing to understand first

In 2026 the **model layer is commoditizing** — model differences matter less each quarter, and the infrastructure beneath your app (serving, vector search, basic RAG, tracing) is **largely solved**. The value has moved *up the stack*: to **reliability, evaluation, context engineering, and memory** for agentic systems. So this report does two jobs at once — it tells you **which repos to know** (Fundamental / Must-have / Trending) *and* **which problems are already solved** (integrate, don't rebuild) **vs. still frontier** (where you actually add value).

> **Rule of thumb:** if a capability is ✅ *Solved* below, your job is to *integrate the best repo well*. If it's 🔴 *Frontier*, that's where a portfolio project or a job actually gets you noticed.

## The three tiers

### Fundamental (13)

**Bedrock you must understand.** Long-lived base libraries and learning resources. Tools change; these don't. If you can't explain these, you're assembling black boxes.

- **[huggingface/transformers](https://github.com/huggingface/transformers)** · 170,458★ · _Base & training_  
  The model-definition framework — the de-facto way to load/run almost any open model. Know it cold.
- **[ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)** · 141,051★ · _Inference & serving_  
  Inference in C/C++ — the primitive behind on-device/edge LLMs; teaches you what quantization actually costs.
- **[microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners)** · 126,146★ · _Learning_  
  21-lesson on-ramp to building with generative AI — the gentle starting point.
- **[openai/whisper](https://github.com/openai/whisper)** · 116,635★ · _Voice & multimodal_  
  The reference open ASR model — the baseline for any speech-in pipeline.
- **[rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch)** · 110,648★ · _Learning_  
  Build a GPT in PyTorch step by step — the single best way to actually understand what you're orchestrating.
- **[mlabonne/llm-course](https://github.com/mlabonne/llm-course)** · 86,018★ · _Learning_  
  Roadmap + notebooks from fundamentals to deployment — the structured curriculum.
- **[dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide)** · 81,060★ · _Learning_  
  The canonical prompt-engineering reference — still load-bearing in an agentic world.
- **[labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations)** · 67,867★ · _Learning_  
  60+ annotated paper implementations — read the architectures, don't just import them.
- **[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed)** · 43,531★ · _Base & training_  
  Training-optimization library (ZeRO, offload) — how large models actually get trained on real hardware.
- **[facebookresearch/faiss](https://github.com/facebookresearch/faiss)** · 42,186★ · _Vector store_  
  The original similarity-search library — the math under every vector DB; understand it before reaching for one.
- **[karpathy/llm.c](https://github.com/karpathy/llm.c)** · 31,800★ · _Learning_  
  LLM training in raw C/CUDA — strips away the framework to show the actual compute.
- **[Lightning-AI/pytorch-lightning](https://github.com/Lightning-AI/pytorch-lightning)** · 31,567★ · _Base & training_  
  Structured PyTorch training — the bridge between research code and reproducible training runs.
- **[NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques)** · 30,908★ · _RAG & retrieval_  
  A catalog of advanced RAG techniques with code — the reference when naive RAG isn't enough.

### Must-have (20)

**Your default production toolkit.** The repos you reach for on basically every project — the boring, load-bearing choices. Master integration, not novelty.

- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)** · 224,866★ · _Data & ingestion_  
  Search/scrape/crawl the web into LLM-ready data — the ingestion default for RAG & agents.
- **[ollama/ollama](https://github.com/ollama/ollama)** · 191,703★ · _Inference & serving_  
  One command to run open models locally — the dev-loop and prototyping default.
- **[langchain-ai/langchain](https://github.com/langchain-ai/langchain)** · 151,292★ · _Orchestration & agents_  
  The most-deployed agent/LLM framework — the lingua franca; you'll read code that uses it even if you don't.
- **[vllm-project/vllm](https://github.com/vllm-project/vllm)** · 99,763★ · _Inference & serving_  
  High-throughput serving engine (PagedAttention) — the production answer for self-hosting at scale.
- **[infiniflow/ragflow](https://github.com/infiniflow/ragflow)** · 96,177★ · _RAG & retrieval_  
  Batteries-included RAG engine with deep document understanding — RAG as a deployable product.
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** · 89,532★ · _Data & ingestion_  
  LLM-friendly open crawler/scraper — self-hosted ingestion when you don't want an API.
- **[unslothai/unsloth](https://github.com/unslothai/unsloth)** · 85,547★ · _Fine-tuning_  
  2× faster, lower-memory LoRA/QLoRA fine-tuning — the practical fine-tuning default.
- **[hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory)** · 76,737★ · _Fine-tuning_  
  Unified fine-tuning UI/CLI for 100+ models — the no-code-ish path to a tuned model.
- **[BerriAI/litellm](https://github.com/BerriAI/litellm)** · 66,287★ · _Inference & serving_  
  OpenAI-compatible gateway to 100+ LLMs — swap/route/budget models from one endpoint. Non-negotiable glue.
- **[crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)** · 62,337★ · _Orchestration & agents_  
  Role-playing multi-agent orchestration — the popular 'team of agents' framework.
- **[run-llama/llama_index](https://github.com/run-llama/llama_index)** · 53,416★ · _RAG & retrieval_  
  The leading data/RAG framework — connectors, indexing, query engines; the RAG default alongside LangChain.
- **[mudler/LocalAI](https://github.com/mudler/LocalAI)** · 51,197★ · _Inference & serving_  
  OpenAI-compatible local engine (LLM/vision/voice) — self-host the whole API surface.
- **[milvus-io/milvus](https://github.com/milvus-io/milvus)** · 46,963★ · _Vector store_  
  Cloud-native vector DB built for massive scale — when you outgrow a single box.
- **[langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)** · 46,910★ · _Orchestration & agents_  
  Explicit graphs over implicit chains — the 2026 standard for *production-grade* agent control flow.
- **[sgl-project/sglang](https://github.com/sgl-project/sglang)** · 40,265★ · _Inference & serving_  
  Fast serving with structured-output + prefix-cache wins — vLLM's main rival; learn both.
- **[stanfordnlp/dspy](https://github.com/stanfordnlp/dspy)** · 39,708★ · _Orchestration & agents_  
  Program — don't prompt — LLMs; compile prompts against metrics. The antidote to prompt-spaghetti.
- **[langfuse/langfuse](https://github.com/langfuse/langfuse)** · 39,144★ · _Eval & observability_  
  Open-source LLM tracing/evals/prompts — you can't ship what you can't see (you run this).
- **[qdrant/qdrant](https://github.com/qdrant/qdrant)** · 36,210★ · _Vector store_  
  High-performance Rust vector DB — the popular standalone choice; great filtering.
- **[huggingface/smolagents](https://github.com/huggingface/smolagents)** · 31,021★ · _Orchestration & agents_  
  Barebones code-writing agents — the minimal mental model of what an agent loop *is*.
- **[chroma-core/chroma](https://github.com/chroma-core/chroma)** · 29,969★ · _Vector store_  
  The 'just works' embedded vector store — fastest path from zero to a working RAG.

### Trending (24)

**Where the energy is right now (2026).** Fast-moving, high-upside, often unstable. Learn these to stay current and to find differentiated things to build.

- **[obra/superpowers](https://github.com/obra/superpowers)** · 344,827★ · _Coding agents & MCP_  
  The headline agentic-skills framework — the most-starred repo in this whole set.
- **[anthropics/skills](https://github.com/anthropics/skills)** · 213,026★ · _Coding agents & MCP_  
  Agent Skills — on-demand capability that's displacing always-on prompt bloat.
- **[anthropics/claude-code](https://github.com/anthropics/claude-code)** · 160,783★ · _Coding agents & MCP_  
  The agentic coding CLI — the flagship of the coding-agent wave (full ecosystem in the cc-setups report).
- **[github/spec-kit](https://github.com/github/spec-kit)** · 157,359★ · _Coding agents & MCP_  
  Spec-driven development toolkit — the 'write the spec, let the agent build' workflow.
- **[TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents)** · 127,656★ · _Orchestration & agents_  
  Multi-agent trading framework — the template for *vertical* agent systems with real domain logic.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 124,561★ · _Orchestration & agents_  
  Let agents drive real browsers — the computer-use frontier; high promise, still flaky.
- **[google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)** · 110,348★ · _Coding agents & MCP_  
  Gemini's terminal agent — the third major CLI harness; useful for model-shopping.
- **[punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)** · 99,680★ · _Coding agents & MCP_  
  The community MCP index — discovery for the fastest-growing integration ecosystem.
- **[OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)** · 96,583★ · _Coding agents & MCP_  
  Open autonomous software-engineering agent — the OSS face of the SWE-agent race.
- **[modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)** · 93,267★ · _Coding agents & MCP_  
  Reference MCP servers — MCP is the emerging standard for wiring tools/data into any agent.
- **[bytedance/deer-flow](https://github.com/bytedance/deer-flow)** · 86,981★ · _Orchestration & agents_  
  Long-horizon research+code SuperAgent — the 'deep research' pattern as a harness.
- **[Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)** · 77,976★ · _Coding agents & MCP_  
  Lighter-weight spec-driven development — agree on a change spec with the agent before it writes code.
- **[mem0ai/mem0](https://github.com/mem0ai/mem0)** · 71,080★ · _Memory_  
  Universal memory layer for agents — the most-adopted bet on the unsolved memory problem.
- **[MemPalace/mempalace](https://github.com/MemPalace/mempalace)** · 61,170★ · _Memory_  
  Best-benchmarked open memory system — a strong contender in a still-open race.
- **[vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser)** · 56,967★ · _Orchestration & agents_  
  Browser-automation CLI for agents — the lighter, scriptable take on web agents.
- **[Aider-AI/aider](https://github.com/Aider-AI/aider)** · 50,638★ · _Coding agents & MCP_  
  AI pair-programming in the terminal with tight git integration — a beloved daily driver.
- **[agno-agi/agno](https://github.com/agno-agi/agno)** · 43,647★ · _Orchestration & agents_  
  Build/run/manage agent platforms — a fast-rising full-stack agent framework.
- **[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)** · 41,592★ · _Coding agents & MCP_  
  Playwright as an MCP server — reliable, structured web control for agents.
- **[VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex)** · 41,439★ · _RAG & retrieval_  
  Vectorless, reasoning-based retrieval — a bet that reasoning can replace embeddings.
- **[HKUDS/LightRAG](https://github.com/HKUDS/LightRAG)** · 41,348★ · _RAG & retrieval_  
  Graph-augmented RAG that's simple and fast — the practical face of 'RAG beyond chunks'.
- **[google/langextract](https://github.com/google/langextract)** · 40,003★ · _Data & ingestion_  
  Structured extraction from unstructured text — turning documents into typed data.
- **[microsoft/graphrag](https://github.com/microsoft/graphrag)** · 37,553★ · _RAG & retrieval_  
  Graph-based RAG — structure-aware retrieval for global/whole-corpus questions.
- **[comet-ml/opik](https://github.com/comet-ml/opik)** · 23,738★ · _Eval & observability_  
  Eval-first LLM/agent observability — measuring agents, not just logging them.
- **[Arize-ai/phoenix](https://github.com/Arize-ai/phoenix)** · 12,846★ · _Eval & observability_  
  OpenTelemetry-based AI observability & eval — standards-based tracing for agents.

## What's solved vs. what's still frontier

The most useful map an AI engineer can carry: where to **stop building and integrate**, and where **building is still worth it**.

| Layer | Status | What that means for you | Your repos here |
|---|---|---|---|
| **Base & training** | ✅ Solved (for users) | HF Transformers + PyTorch are the substrate. Training *frontier* models isn't your job; using them is. | `transformers`, `DeepSpeed`, `pytorch-lightning` |
| **Inference & serving** | ✅ Solved | vLLM / SGLang / Ollama / llama.cpp cover edge→datacenter. Never write your own serving layer; pick by scale. | `ollama`, `llama.cpp`, `vllm`, `litellm`, `LocalAI` |
| **Vector store** | ✅ Solved | faiss/qdrant/milvus/chroma (+pgvector) are mature. Choose on ops + filtering needs, not capability. | `milvus`, `faiss`, `qdrant`, `chroma` |
| **RAG & retrieval** | 🟡 Split | Naive RAG (chunk→embed→retrieve→stuff) is commoditized. Advanced/agentic/graph retrieval (LightRAG, graphrag, PageIndex) is still frontier. | `ragflow`, `llama_index`, `PageIndex`, `LightRAG`, `graphrag` |
| **Orchestration & agents** | 🔴 Frontier | Frameworks are mature (langgraph). Reliable long-horizon autonomy is NOT — open agents trail humans badly on real workflows. | `langchain`, `TradingAgents`, `browser-use`, `deer-flow`, `crewAI` |
| **Memory** | 🔴 Open problem | mem0/mempalace are bets, not settled answers. Durable, selective, cheap long-term memory is unsolved. | `mem0`, `mempalace` |
| **Eval & observability** | 🟡 Split | Tracing is solved (langfuse/phoenix). Agent *evaluation* is frontier — SWE-bench is saturated; reliable eval harnesses are unsolved. | `langfuse`, `opik`, `phoenix` |
| **Fine-tuning** | 🟢 Mechanics solved | LoRA/QLoRA via unsloth/LlamaFactory is push-button. The real skill is knowing *when* to fine-tune vs RAG vs prompt. | `unsloth`, `LlamaFactory` |
| **Data & ingestion** | 🟡 Tooling solved | Crawling/OCR/extraction (firecrawl, crawl4ai, langextract) is solved. *Clean domain data* is still the real bottleneck. | `firecrawl`, `crawl4ai`, `langextract` |
| **Coding agents & MCP** | 🔴 Trending / unstable | Exploding fast; MCP is becoming the integration standard but the surface changes monthly. Learn now, expect churn. | `superpowers`, `skills`, `claude-code`, `spec-kit`, `gemini-cli` |
| **Voice & multimodal** | 🟡 Split | STT/TTS are solved (whisper et al.). Low-latency full-duplex voice agents are still hard — see the voice-agents report. | `whisper` |
| **Learning** | 📚 Reference | Bedrock knowledge — these don't go stale the way tools do. | `generative-ai-for-beginners`, `LLMs-from-scratch`, `llm-course`, `Prompt-Engineering-Guide`, `annotated_deep_learning_paper_implementations` |

**The short version:**

- ✅ **Solved — integrate, never rebuild:** inference & serving, vector search, the base model/runtime layer. Picking *well* is the skill; building it yourself is wasted effort.
- 🟡 **Split — solved at the bottom, frontier at the top:** RAG (naive=solved, graph/agentic=open), evaluation (tracing=solved, agent-evals=open), data (tools=solved, clean domain data=hard).
- 🔴 **Frontier — where to actually add value:** agent reliability & long-horizon autonomy, durable memory, trustworthy agent evaluation, and the still-churning coding-agent / MCP ecosystem. Open agents still trail humans badly on real-world workflows — that gap *is* the opportunity.

## What people are actually building right now

By 2026 a majority of organizations have agents in production. The application types that dominate, most-built first:

1. **RAG over private/domain data** — still the single most common production pattern. The bar has risen from 'it answers' to 'it answers *with good retrieval + evals*'.
2. **Task & research agents** — `langgraph`-style explicit-graph agents with tools, web access (`browser-use`/`firecrawl`), and memory (`mem0`).
3. **Coding agents & dev tools** — `claude-code`/`aider`/`OpenHands` + **MCP** servers; the fastest-growing category (full breakdown in the Claude-Code-setups report).
4. **Voice agents** — speech-in/speech-out; low latency is the moat (see voice-agents report).
5. **Vertical agent systems** — domain logic + multi-agent (e.g. `TradingAgents`); the highest-value, highest-difficulty class.

### Trending right now (by dataset momentum)

Ranked by a momentum signal (Hot/Rising lifecycle + recent age + 90-day commit velocity). This is *velocity*, not size — small fast-movers beat large mature repos here.

| Repo | Tier | ★ Stars | Age | 90d commits | Last push | Momentum |
|---|---|---|---|---|---|---|
| [MemPalace/mempalace](https://github.com/MemPalace/mempalace) | Trending | 61,170 | 8mo | 966 | 3d ago | 7 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Trending | 56,967 | 11mo | 332 | 0d ago | 7 |
| [github/spec-kit](https://github.com/github/spec-kit) | Trending | 157,359 | 1.4y | 558 | 4d ago | 5 |
| [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | Trending | 110,348 | 1.7y | 244 | 1d ago | 5 |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | Trending | 86,981 | 1.6y | 2047 | 0d ago | 5 |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | Trending | 77,976 | 1.4y | 203 | 0d ago | 5 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Trending | 41,592 | 1.8y | 61 | 0d ago | 5 |
| [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex) | Trending | 41,439 | 1.7y | 164 | 0d ago | 5 |
| [google/langextract](https://github.com/google/langextract) | Trending | 40,003 | 1.5y | 52 | 5d ago | 5 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | Must-have | 224,866 | 2.7y | 764 | 0d ago | 2 |
| [ollama/ollama](https://github.com/ollama/ollama) | Must-have | 191,703 | 3.5y | 463 | 0d ago | 2 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | Fundamental | 170,458 | 8.2y | 1370 | 0d ago | 2 |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | Trending | 160,783 | 1.8y | 448 | 1d ago | 2 |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Must-have | 151,292 | 4.2y | 587 | 0d ago | 2 |
| [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | Fundamental | 141,051 | 3.8y | 2502 | 0d ago | 2 |

## Projects to build (with the repos)

Tagged by *territory* — **Solved** = ship fast, low risk, great for a portfolio; **Frontier** = harder, but where you differentiate.

| Project | Stack | Territory | Level | Notes |
|---|---|---|---|---|
| **RAG assistant over your own docs** | llama_index + qdrant + litellm + langfuse (+ a reranker) | Solved territory | Beginner | Best first portfolio project. Everything exists — the value is doing retrieval quality + evals properly. |
| **Local-first private ChatGPT** | ollama + open-webui + chroma + whisper | Solved territory | Beginner | Cost/privacy play. 100% offline. Great for learning the full loop with zero API spend. |
| **Document → structured data pipeline** | firecrawl/MinerU + langextract + a vector store | Solved territory | Intermediate | High business value, low novelty risk. Turns messy PDFs/web into typed records. |
| **Agentic research assistant** | langgraph + browser-use + firecrawl + mem0 + langfuse | Frontier | Intermediate | The hard part is *reliability*, not wiring. This is where you differentiate. |
| **Graph-RAG knowledge base** | microsoft/graphrag or LightRAG + qdrant | Frontier | Intermediate | For global/whole-corpus questions naive RAG fails. Active research — a real edge if you nail it. |
| **Domain copilot with a tuned model** | unsloth (QLoRA) + llama_index RAG + opik evals | Mixed | Advanced | Decide fine-tune-vs-RAG with evidence (opik). The decision *is* the skill. |
| **Vertical multi-agent system** | crewAI/langgraph + TauricResearch/TradingAgents as a template + langfuse | Frontier | Advanced | Real domain logic + many agents = the highest-value, highest-difficulty class of project. |
| **Coding agent / dev tool** | claude-code + MCP servers (playwright-mcp, github-mcp) + codegraph | Trending | Intermediate | Build a tool for your own workflow. See the Claude-Code-setups report for the full ecosystem. |
| **Your own agent-eval harness** | phoenix/opik + a task suite + langgraph runner | Frontier | Advanced | Few good ones exist. Building trustworthy agent evals is genuinely unsolved — and very employable. |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Repo | Tier | Layer | Lang | ★ Stars | Lifecycle | Health | Activity | Last push | Age |
|---|---|---|---|---|---|---|---|---|---|
| [obra/superpowers](https://github.com/obra/superpowers) | Trending | Coding agents & MCP | Shell | 344,827 (▲3,225) | Mature | 63 | active | 3d ago | 1.2y |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | Must-have | Data & ingestion | TypeScript | 224,866 (▲2,305) | Mature | 81 | very active | 0d ago | 2.7y |
| [anthropics/skills](https://github.com/anthropics/skills) | Trending | Coding agents & MCP | Python | 213,026 (▲2,597) | Mature | 48 | active | 6d ago | 1.3y |
| [ollama/ollama](https://github.com/ollama/ollama) | Must-have | Inference & serving | Go | 191,703 (▲769) | Classic | 78 | very active | 0d ago | 3.5y |
| [huggingface/transformers](https://github.com/huggingface/transformers) | Fundamental | Base & training | Python | 170,458 (▲369) | Classic | 100 | very active | 0d ago | 8.2y |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | Trending | Coding agents & MCP | TypeScript | 160,783 (▲803) | Mature | 79 | very active | 1d ago | 1.8y |
| [github/spec-kit](https://github.com/github/spec-kit) | Trending | Coding agents & MCP | Python | 157,359 (▲910) | Hot | 84 | very active | 4d ago | 1.4y |
| [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | Must-have | Orchestration & agents | Python | 151,292 (▲268) | Classic | 89 | very active | 0d ago | 4.2y |
| [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | Fundamental | Inference & serving | C++ | 141,051 (▲983) | Classic | 99 | very active | 0d ago | 3.8y |
| [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | Trending | Orchestration & agents | TypeScript | 127,656 (▲712) | Mature | 75 | very active | 5d ago | 2.0y |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | Fundamental | Learning | Jupyter Notebook | 126,146 (▲375) | Classic | 65 | very active | 4d ago | 3.5y |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | Trending | Orchestration & agents | Python | 124,561 (▲527) | Mature | 79 | very active | 0d ago | 2.2y |
| [openai/whisper](https://github.com/openai/whisper) | Fundamental | Voice & multimodal | Python | 116,635 (▲1,386) | Mature | 25 | slowing | 3mo ago | 4.3y |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Fundamental | Learning | Jupyter Notebook | 110,648 (▲329) | Classic | 65 | very active | 1d ago | 3.4y |
| [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) | Trending | Coding agents & MCP | TypeScript | 110,348 (▲200) | Hot | 100 | very active | 1d ago | 1.7y |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | Must-have | Inference & serving | Python | 99,763 (▲503) | Classic | 98 | very active | 0d ago | 3.9y |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Trending | Coding agents & MCP | — | 99,680 (▲243) | Mature | 60 | very active | 6d ago | 2.1y |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | Trending | Coding agents & MCP | TypeScript | 96,583 (▲582) | Mature | 84 | very active | 0d ago | 2.8y |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | Must-have | RAG & retrieval | Go | 96,177 (▲420) | Classic | 99 | very active | 0d ago | 3.0y |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | Trending | Coding agents & MCP | TypeScript | 93,267 (▲202) | Mature | 80 | very active | 3d ago | 2.1y |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | Must-have | Data & ingestion | Python | 89,532 (▲279) | Mature | 79 | very active | 3d ago | 2.6y |
| [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | Trending | Orchestration & agents | Python | 86,981 (▲310) | Hot | 89 | very active | 0d ago | 1.6y |
| [mlabonne/llm-course](https://github.com/mlabonne/llm-course) | Fundamental | Learning | — | 86,018 (▲122) | Declining | 6 | stale | 10mo ago | 3.5y |
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | Must-have | Fine-tuning | Python | 85,547 (▲687) | Classic | 79 | very active | 0d ago | 3.1y |
| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | Fundamental | Learning | MDX | 81,060 (▲109) | Declining | 9 | stale | 9mo ago | 4.0y |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | Trending | Coding agents & MCP | TypeScript | 77,976 (▲452) | Hot | 83 | very active | 0d ago | 1.4y |
| [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory) | Must-have | Fine-tuning | Python | 76,737 (▲83) | Classic | 76 | very active | 0d ago | 3.6y |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | Trending | Memory | Python | 71,080 (▲293) | Classic | 73 | very active | 12d ago | 3.5y |
| [labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations) | Fundamental | Learning | Python | 67,867 (▲1) | Mature | 43 | active | 1mo ago | 6.3y |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | Must-have | Inference & serving | Python | 66,287 (▲847) | Classic | 79 | very active | 0d ago | 3.4y |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | Must-have | Orchestration & agents | Python | 62,337 (▲240) | Classic | 78 | very active | 0d ago | 3.2y |
| [MemPalace/mempalace](https://github.com/MemPalace/mempalace) | Trending | Memory | Python | 61,170 (▲110) | Hot | 82 | very active | 3d ago | 8mo |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Trending | Orchestration & agents | Rust | 56,967 (▲339) | Hot | 79 | very active | 0d ago | 11mo |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | Must-have | RAG & retrieval | Python | 53,416 (▲93) | Classic | 82 | very active | 6d ago | 4.2y |
| [mudler/LocalAI](https://github.com/mudler/LocalAI) | Must-have | Inference & serving | Go | 51,197 (▲163) | Classic | 79 | very active | 0d ago | 3.8y |
| [Aider-AI/aider](https://github.com/Aider-AI/aider) | Trending | Coding agents & MCP | Python | 50,638 (▲77) | Declining | 19 | stale | 7mo ago | 3.6y |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | Must-have | Vector store | Go | 46,963 (▲42) | Classic | 99 | very active | 0d ago | 7.3y |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | Must-have | Orchestration & agents | Python | 46,910 (▲313) | Classic | 83 | very active | 1d ago | 3.4y |
| [agno-agi/agno](https://github.com/agno-agi/agno) | Trending | Orchestration & agents | Python | 43,647 (▲74) | Classic | 82 | very active | 0d ago | 4.7y |
| [deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed) | Fundamental | Base & training | Python | 43,531 (▲66) | Classic | 97 | very active | 0d ago | 6.9y |
| [facebookresearch/faiss](https://github.com/facebookresearch/faiss) | Fundamental | Vector store | C++ | 42,186 (▲27) | Classic | 99 | very active | 4d ago | 9.9y |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Trending | Coding agents & MCP | TypeScript | 41,592 (▲294) | Hot | 81 | very active | 0d ago | 1.8y |
| [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex) | Trending | RAG & retrieval | Python | 41,439 (▲29) | Hot | 76 | very active | 0d ago | 1.7y |
| [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG) | Trending | RAG & retrieval | Python | 41,348 (▲97) | Mature | 79 | very active | 3d ago | 2.2y |
| [sgl-project/sglang](https://github.com/sgl-project/sglang) | Must-have | Inference & serving | Python | 40,265 (▲192) | Mature | 99 | very active | 0d ago | 3.0y |
| [google/langextract](https://github.com/google/langextract) | Trending | Data & ingestion | Python | 40,003 (▲246) | Hot | 71 | very active | 5d ago | 1.5y |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | Must-have | Orchestration & agents | Python | 39,708 (▲106) | Classic | 78 | very active | 0d ago | 4.0y |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | Must-have | Eval & observability | TypeScript | 39,144 (▲264) | Classic | 89 | very active | 0d ago | 3.6y |
| [microsoft/graphrag](https://github.com/microsoft/graphrag) | Trending | RAG & retrieval | Python | 37,553 (▲388) | Mature | 67 | active | 1d ago | 2.8y |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | Must-have | Vector store | Rust | 36,210 (▲87) | Classic | 88 | very active | 0d ago | 6.6y |
| [karpathy/llm.c](https://github.com/karpathy/llm.c) | Fundamental | Learning | Cuda | 31,800 (▲42) | Abandoned | 4 | stale | 1.5y ago | 2.7y |
| [Lightning-AI/pytorch-lightning](https://github.com/Lightning-AI/pytorch-lightning) | Fundamental | Base & training | Python | 31,567 (▲27) | Classic | 89 | very active | 0d ago | 7.8y |
| [huggingface/smolagents](https://github.com/huggingface/smolagents) | Must-have | Orchestration & agents | Python | 31,021 (▲91) | Mature | 75 | very active | 4d ago | 2.1y |
| [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) | Fundamental | RAG & retrieval | Jupyter Notebook | 30,908 (▲103) | Mature | 54 | active | 1mo ago | 2.5y |
| [chroma-core/chroma](https://github.com/chroma-core/chroma) | Must-have | Vector store | Rust | 29,969 (▲44) | Classic | 69 | very active | 3d ago | 4.2y |
| [comet-ml/opik](https://github.com/comet-ml/opik) | Trending | Eval & observability | Java | 23,738 (▲52) | Classic | 94 | very active | 0d ago | 3.6y |
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | Trending | Eval & observability | Python | 12,846 (▲98) | Classic | 83 | very active | 0d ago | 4.1y |

## Graph analysis — how they relate

**Community clustering.** These 57 repos span **22 of the graph's 48 communities** — the AI-engineering stack is genuinely cross-cutting, not one tidy neighborhood.

- **Community 9** (10): `langchain-ai/langchain`, `openai/whisper`, `unslothai/unsloth`, `dair-ai/Prompt-Engineering-Guide`, `hiyouga/LlamaFactory`, `crewAIInc/crewAI`, `MemPalace/mempalace`, `langchain-ai/langgraph`, `agno-agi/agno`, `chroma-core/chroma`
- **Community 14** (8): `ggml-org/llama.cpp`, `rasbt/LLMs-from-scratch`, `labmlai/annotated_deep_learning_paper_implementations`, `BerriAI/litellm`, `Aider-AI/aider`, `deepspeedai/DeepSpeed`, `facebookresearch/faiss`, `Lightning-AI/pytorch-lightning`
- **Community 10** (5): `firecrawl/firecrawl`, `TauricResearch/TradingAgents`, `unclecode/crawl4ai`, `VectifyAI/PageIndex`, `NirDiamant/RAG_Techniques`
- **Community 8** (3): `microsoft/generative-ai-for-beginners`, `microsoft/playwright-mcp`, `microsoft/graphrag`
- **Community 39** (3): `ollama/ollama`, `vllm-project/vllm`, `sgl-project/sglang`
- **Community 15** (3): `langfuse/langfuse`, `comet-ml/opik`, `Arize-ai/phoenix`
- **Community 22** (3): `github/spec-kit`, `punkpeye/awesome-mcp-servers`, `modelcontextprotocol/servers`

**Centrality (PageRank in the full 3,472-repo graph)** — the most 'hub-like' AI-eng repos in your stars (good signal for *foundational*):

- `Lightning-AI/pytorch-lightning` — PageRank 0.0017 (Fundamental)
- `microsoft/generative-ai-for-beginners` — PageRank 0.0009 (Fundamental)
- `langchain-ai/langgraph` — PageRank 0.0009 (Must-have)
- `NirDiamant/RAG_Techniques` — PageRank 0.0008 (Fundamental)
- `punkpeye/awesome-mcp-servers` — PageRank 0.0008 (Trending)
- `agno-agi/agno` — PageRank 0.0007 (Trending)
- `langchain-ai/langchain` — PageRank 0.0006 (Must-have)
- `browser-use/browser-use` — PageRank 0.0006 (Trending)
- `VectifyAI/PageIndex` — PageRank 0.0006 (Trending)
- `anthropics/skills` — PageRank 0.0005 (Trending)

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). For *production* picks, prefer mature lifecycle + low single-author share; for *trending* picks, expect churn.

| Repo | Tier | Health | Lifecycle | Activity | Bus factor | Top-author share |
|---|---|---|---|---|---|---|
| huggingface/transformers | Fundamental | 100 | Classic | very active | 12 | 11% |
| google-gemini/gemini-cli | Trending | 100 | Hot | very active | 5 | 15% |
| ggml-org/llama.cpp | Fundamental | 99 | Classic | very active | 18 | 5% |
| facebookresearch/faiss | Fundamental | 99 | Classic | very active | 5 | 24% |
| sgl-project/sglang | Must-have | 99 | Mature | very active | 14 | 9% |
| milvus-io/milvus | Must-have | 99 | Classic | very active | 9 | 10% |
| infiniflow/ragflow | Must-have | 99 | Classic | very active | 8 | 15% |
| vllm-project/vllm | Must-have | 98 | Classic | very active | 22 | 5% |
| deepspeedai/DeepSpeed | Fundamental | 97 | Classic | very active | 5 | 15% |
| comet-ml/opik | Trending | 94 | Classic | very active | 4 | 18% |
| Lightning-AI/pytorch-lightning | Fundamental | 89 | Classic | very active | 8 | 11% |
| langchain-ai/langchain | Must-have | 89 | Classic | very active | 3 | 21% |
| langfuse/langfuse | Must-have | 89 | Classic | very active | 3 | 18% |
| bytedance/deer-flow | Trending | 89 | Hot | very active | 17 | 9% |
| qdrant/qdrant | Must-have | 88 | Classic | very active | 3 | 28% |
| github/spec-kit | Trending | 84 | Hot | very active | 2 | 41% |
| OpenHands/OpenHands | Trending | 84 | Mature | very active | 2 | 40% |
| langchain-ai/langgraph | Must-have | 83 | Classic | very active | 2 | 32% |
| Fission-AI/OpenSpec | Trending | 83 | Hot | very active | 2 | 35% |
| Arize-ai/phoenix | Trending | 83 | Classic | very active | 2 | 36% |
| run-llama/llama_index | Must-have | 82 | Classic | very active | 2 | 47% |
| MemPalace/mempalace | Trending | 82 | Hot | very active | 2 | 35% |
| agno-agi/agno | Trending | 82 | Classic | very active | 2 | 37% |
| firecrawl/firecrawl | Must-have | 81 | Mature | very active | 3 | 34% |
| microsoft/playwright-mcp | Trending | 81 | Hot | very active | 2 | 26% |
| modelcontextprotocol/servers | Trending | 80 | Mature | very active | 1 | 95% |
| mudler/LocalAI | Must-have | 79 | Classic | very active | 1 | 91% |
| BerriAI/litellm | Must-have | 79 | Classic | very active | 1 | 71% |
| unslothai/unsloth | Must-have | 79 | Classic | very active | 1 | 84% |
| unclecode/crawl4ai | Must-have | 79 | Mature | very active | 1 | 69% |
| anthropics/claude-code | Trending | 79 | Mature | very active | 1 | 99% |
| browser-use/browser-use | Trending | 79 | Mature | very active | 1 | 94% |
| vercel-labs/agent-browser | Trending | 79 | Hot | very active | 1 | 61% |
| HKUDS/LightRAG | Trending | 79 | Mature | very active | 1 | 83% |
| ollama/ollama | Must-have | 78 | Classic | very active | 1 | 67% |
| stanfordnlp/dspy | Must-have | 78 | Classic | very active | 1 | 90% |
| crewAIInc/crewAI | Must-have | 78 | Classic | very active | 1 | 55% |
| hiyouga/LlamaFactory | Must-have | 76 | Classic | very active | 4 | 18% |
| VectifyAI/PageIndex | Trending | 76 | Hot | very active | 1 | 68% |
| huggingface/smolagents | Must-have | 75 | Mature | very active | 3 | 27% |
| TauricResearch/TradingAgents | Trending | 75 | Mature | very active | 1 | 96% |
| mem0ai/mem0 | Trending | 73 | Classic | very active | 2 | 39% |
| google/langextract | Trending | 71 | Hot | very active | 1 | 83% |
| chroma-core/chroma | Must-have | 69 | Classic | very active | 1 | 52% |
| microsoft/graphrag | Trending | 67 | Mature | active | 1 | 56% |
| rasbt/LLMs-from-scratch | Fundamental | 65 | Classic | very active | 2 | 29% |
| microsoft/generative-ai-for-beginners | Fundamental | 65 | Classic | very active | 1 | 56% |
| obra/superpowers | Trending | 63 | Mature | active | 1 | 80% |
| punkpeye/awesome-mcp-servers | Trending | 60 | Mature | very active | 1 | 76% |
| NirDiamant/RAG_Techniques | Fundamental | 54 | Mature | active | 1 | 100% |
| anthropics/skills | Trending | 48 | Mature | active | 2 | 40% |
| labmlai/annotated_deep_learning_paper_implementations | Fundamental | 43 | Mature | active | 1 | 80% |
| openai/whisper | Fundamental | 25 | Mature | slowing | 0 | 0% |
| Aider-AI/aider | Trending | 19 | Declining | stale | 0 | 0% |
| dair-ai/Prompt-Engineering-Guide | Fundamental | 9 | Declining | stale | 0 | 0% |
| mlabonne/llm-course | Fundamental | 6 | Declining | stale | 0 | 0% |
| karpathy/llm.c | Fundamental | 4 | Abandoned | stale | 0 | 0% |

## Adjacent (deliberately not in the core list)

- **Comfy-Org/ComfyUI** (153,571★) — image/diffusion tooling — a different (creative) AI discipline, out of scope here
- **PaddlePaddle/PaddleOCR** (95,091★) — OCR engine — a data-ingestion building block, folded into 'Data & ingestion'
- **n8n-io/n8n** (215,823★) — workflow automation — orchestrates agents but isn't core AI-eng tooling (see agent-orchestration report)
- **microsoft/autogen** — multi-agent framework — archived upstream (2026-11); crewAI/langgraph lead the must-have slot now
- **nomic-ai/gpt4all** (77,336★) — local-LLM app — superseded for most by ollama; kept off the must-have list

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`, cross-checked against 2026 AI-engineering landscape reporting. No private calls; fully reproducible.
- **Tiers and the solved/frontier verdicts are opinionated** — a synthesis of dataset signal (stars, lifecycle, commit velocity) and the current state of the field, not a benchmark. Treat 'Trending' as *volatile by definition*.
- **Selection** favors recognizable, broadly-applicable AI-engineering tooling. The coding-agent/harness ecosystem and voice stack are summarized here but detailed in the Claude-Code-setups and voice-agents reports respectively.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Repos covered: 57 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
