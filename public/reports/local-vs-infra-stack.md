# Local vs High-Infra AI Stack — A Deployment-Tier Comparison

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/local_vs_infra_stack.py` (regenerate any time — no API cost).

![Top tools by stars](assets/local-vs-infra-stack-top-tools.svg)

![Tools per category](assets/local-vs-infra-stack-categories.svg)


## Executive summary

- **39 stack tools** in your stars (**1,936,480★** combined), mapped to every layer of a self-hosted AI stack and tagged by deployment tier:
  - 🟢 **Local / edge** (16) — laptop, single consumer GPU, on-device, zero ops
  - 🟡 **Scales both** (15) — same tool, local *or* cluster, config-dependent
  - 🔴 **High-infra** (8) — multi-GPU / datacenter / high-QPS / k8s
- **The core split is the inference runtime.** Local tier optimizes for *one* of you on *one* box (`ollama`, `llama.cpp`, `llamafile`); high-infra optimizes for *throughput across many GPUs* (`vllm`, `sglang`, `lmdeploy`). Everything else (gateway, vector store, agent logic) is mostly the same code with a different deployment target.
- **Don't pick a runtime per tool — pick a tier, then fill each layer.** The two reference stacks below do exactly that.
- **The 🟡 'scales both' tools are the safe bets** when you'll start local and grow: `litellm` (gateway), `pgvector`/`qdrant`/`chroma` (store), `transformers`/`peft`, the agent frameworks, and `langfuse`/`phoenix` all migrate without a rewrite.

## The two reference stacks

Same job at every layer — different tier. Pick a column and go.

| Layer | 🟢 Fully-local stack | 🔴 High-infra stack |
|---|---|---|
| **Inference runtime** | `ollama/ollama` | `vllm-project/vllm` |
| **Scaling infra** | `— (single node)` | `skypilot-org/skypilot` |
| **Cost optimization** | `GGUF quant (llama.cpp)` | `vllm-project/llm-compressor` |
| **Gateway / UI** | `open-webui/open-webui` | `BerriAI/litellm` |
| **Vector store** | `lancedb / pgvector` | `milvus-io/milvus (or clustered qdrant)` |
| **Fine-tuning** | `unslothai/unsloth` | `axolotl-ai-cloud/axolotl` |
| **Agent logic** | `pydantic/pydantic-ai` | `pydantic/pydantic-ai (same)` |
| **Observability** | `promptfoo/promptfoo` | `langfuse/langfuse` |

**Reading it:** the agent logic and observability *code* is identical across columns — only the runtime, scaling, store, and trainer change as you move from one box to a fleet.

## The stack, layer by layer

### Inference runtime

_Where the model actually executes. This is the layer where the local/high-infra distinction is sharpest._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [ollama/ollama](https://github.com/ollama/ollama) | 🟢 Local | 191,703 (▲769) | Go | Classic | The zero-config local default — `ollama run`, model registry, OpenAI-compatible API. Laptop-to-server, but single-node. |
| [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | 🟢 Local | 141,051 (▲983) | C++ | Classic | The CPU/edge engine under everything — GGUF quantization, runs on a Raspberry Pi to a Mac; the embeddable substrate. |
| [nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) | 🟢 Local | 77,336 (▲6) | C++ | Abandoned | Desktop-first local LLM app + bindings; privacy-focused, runs on plain CPUs. |
| [mudler/LocalAI](https://github.com/mudler/LocalAI) | 🟢 Local | 51,197 (▲163) | Go | Classic | Self-hosted, OpenAI-drop-in engine for LLM/TTS/STT/image on commodity hardware — the all-in-one local server. |
| [mozilla-ai/llamafile](https://github.com/mozilla-ai/llamafile) | 🟢 Local | 26,999 (▲55) | C++ | Classic | One file = one runnable model. Maximum portability for shipping a local model with no install. |
| [withcatai/node-llama-cpp](https://github.com/withcatai/node-llama-cpp) | 🟢 Local | 2,224 (▲5) | TypeScript | Classic | llama.cpp bindings for Node.js — run GGUF models in-process with JSON-schema-constrained output; the JS-native local path. |
| [StayLameBro/backburner](https://github.com/StayLameBro/backburner) | 🟢 Local | 1,230 (▲4) | Python | Hot | Pairs an iPhone with a Mac over USB-C to run a 27B model with faster prefill and more context — a novel local-only scaling trick. |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 🟡 Both | 170,458 (▲369) | Python | Classic | The model-definition library every runtime builds on; runs a notebook locally or a training cluster — the common denominator. |
| [exo-explore/exo](https://github.com/exo-explore/exo) | 🟡 Both | 48,991 (▲92) | Python | Mature | Stitches a *cluster out of your local devices* (phones, Macs, PCs) to run big models — distributed but home-grown. |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | 🔴 Infra | 99,763 (▲503) | Python | Classic | The production serving standard — PagedAttention, continuous batching, tensor/pipeline parallelism for high QPS on GPU fleets. |
| [sgl-project/sglang](https://github.com/sgl-project/sglang) | 🔴 Infra | 40,265 (▲192) | Python | Mature | High-throughput serving with RadixAttention prefix caching — excels at structured/agentic workloads at scale. |
| [InternLM/lmdeploy](https://github.com/InternLM/lmdeploy) | 🔴 Infra | 8,186 (▲6) | Python | Classic | Toolkit for compressing + serving LLMs at scale (TurboMind engine); quantization-aware high-throughput inference. |

### Scaling / serving infra

_How you get a runtime onto many machines, cheaply. Only relevant once you outgrow a single node._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [skypilot-org/skypilot](https://github.com/skypilot-org/skypilot) | 🔴 Infra | 11,017 (▲19) | Python | Classic | Run/serve LLMs across any cloud or k8s with cost-aware scheduling & spot recovery — the multi-cloud orchestration layer. |
| [vllm-project/llm-compressor](https://github.com/vllm-project/llm-compressor) | 🔴 Infra | 4,057 (▲10) | Python | Mature | Quantize/sparsify models (GPTQ/AWQ/SmoothQuant) so they serve cheaper on vLLM — the cost-optimization step. |

### Model gateway & UI

_What sits in front of the model(s) — a chat UI for one user, or a proxy that fans out across providers for a whole org._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [open-webui/open-webui](https://github.com/open-webui/open-webui) | 🟢 Local | 162,334 (▲688) | Svelte | Classic | The self-hosted ChatGPT-style UI for local models (pairs with Ollama) — RAG, users, tools, fully offline. |
| [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) | 🟢 Local | 69,722 (▲260) | JavaScript | Classic | All-in-one desktop/self-host app: chat + RAG + agents over local or API models. |
| [janhq/jan](https://github.com/janhq/jan) | 🟢 Local | 46,934 (▲144) | Rust | Classic | Open-source desktop ChatGPT alternative that runs models 100% on your machine. |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | 🟡 Both | 66,287 (▲847) | Python | Classic | One OpenAI-compatible API over 100+ providers + a self-hostable proxy with keys/budgets/routing — local or enterprise gateway. |
| [Portkey-AI/gateway](https://github.com/Portkey-AI/gateway) | 🟡 Both | 13,574 (▲35) | TypeScript | Mature | Fast AI gateway with routing, fallbacks, caching, and guardrails — drop in front of any tier. |

### Vector store

_Where embeddings live for RAG. Many of these span tiers — start embedded, cluster later._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [facebookresearch/faiss](https://github.com/facebookresearch/faiss) | 🟢 Local | 42,186 (▲27) | C++ | Classic | The in-process ANN library — no server, embed it in your app; the index inside many of the DBs below. |
| [alibaba/zvec](https://github.com/alibaba/zvec) | 🟢 Local | 16,371 (▲8) | C++ | Hot | Lightweight, lightning-fast in-process vector database for embedded use. |
| [neuml/txtai](https://github.com/neuml/txtai) | 🟢 Local | 13,916 (▲57) | Python | Classic | All-in-one embeddings DB + RAG + workflows in one local package. |
| [lancedb/lancedb](https://github.com/lancedb/lancedb) | 🟢 Local | 12,163 (▲44) | Rust | Classic | Embedded, serverless vector DB (Lance columnar format) — zero-ops local RAG that still handles large on-disk sets. |
| [redis/redis](https://github.com/redis/redis) | 🟡 Both | 78,168 (▲62) | C | Classic | The in-memory store you already run, now with vector search — local cache to HA cluster. |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | 🟡 Both | 36,210 (▲87) | Rust | Classic | Rust vector DB — single-binary local, but clusters with sharding/replication for billions of vectors. |
| [chroma-core/chroma](https://github.com/chroma-core/chroma) | 🟡 Both | 29,969 (▲44) | Rust | Classic | AI-native store that runs embedded for prototyping and client/server for production — the easy on-ramp. |
| [pgvector/pgvector](https://github.com/pgvector/pgvector) | 🟡 Both | 24,139 (▲59) | C | Classic | Vector search inside the Postgres you already run — scales from a laptop to a managed cluster with no new infra. |
| [milvus-io/milvus](https://github.com/milvus-io/milvus) | 🔴 Infra | 46,963 (▲42) | Go | Classic | The billion-scale, distributed OSS vector DB — heavy ops footprint, built for datacenter scale. |
| [weaviate/weaviate](https://github.com/weaviate/weaviate) | 🔴 Infra | 17,023 (▲20) | Go | Classic | Cloud-native vector DB with hybrid search & modules — designed for clustered, multi-tenant deployments. |

### Fine-tuning

_Adapting a model. LoRA on one GPU vs. multi-node full fine-tunes._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | 🟢 Local | 85,547 (▲687) | Python | Classic | 2× faster, lower-VRAM fine-tuning — train a LoRA on a single consumer GPU (even Colab). |
| [huggingface/peft](https://github.com/huggingface/peft) | 🟡 Both | 22,082 (▲42) | Python | Classic | Parameter-efficient fine-tuning (LoRA/QLoRA/adapters) — one consumer GPU or a multi-node run. |
| [axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl) | 🔴 Infra | 12,828 (▲19) | Python | Classic | Config-driven fine-tuning that scales to multi-GPU/multi-node (DeepSpeed/FSDP) — the cluster-grade trainer. |

### Agent framework

_The orchestration logic — deliberately tier-agnostic; it targets whatever endpoint you give it._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 🟡 Both | 62,337 (▲240) | Python | Classic | Role-based multi-agent framework — runs against any model backend, local or hosted. |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | 🟡 Both | 53,416 (▲93) | Python | Classic | Data/agent framework — point it at a local Ollama or a cloud endpoint; tier-agnostic. |
| [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 🟡 Both | 46,910 (▲313) | Python | Classic | Graph/stateful agent runtime — the orchestration logic is independent of where the model runs. |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | 🟡 Both | 21,985 (▲137) | Python | Mature | Type-safe agent framework; model-agnostic, so the same code targets either tier. |

### Observability & eval

_Tracing, metrics, and evals. Most self-host locally and also offer managed cloud._

| Tool | Tier | ★ Stars | Lang | Lifecycle | What it's for |
|---|---|---|---|---|---|
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | 🟢 Local | 28,949 (▲263) | TypeScript | Classic | CLI-first prompt/model eval that runs entirely on your machine in CI — no backend needed. |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | 🟡 Both | 39,144 (▲264) | TypeScript | Classic | Self-hostable LLM tracing/eval/metrics — runs in Docker locally or as managed cloud. |
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | 🟡 Both | 12,846 (▲98) | Python | Classic | Open-source LLM observability you can run locally; OTel-native tracing + evals. |

## Which tier should you use?

| Your situation | Tier | Runtime to start with |
|---|---|---|
| Laptop / Mac, privacy, one user | 🟢 Local | `ollama` (+ `open-webui`) |
| Single consumer GPU (e.g. 1×4090) | 🟢 Local | `ollama` or `llama.cpp` w/ GGUF |
| CPU-only / edge / air-gapped | 🟢 Local | `llama.cpp` / `llamafile` / `LocalAI` |
| Prototype now, scale later | 🟡 Both | `vllm` behind `litellm`; `pgvector` store |
| Many users, steady traffic | 🔴 Infra | `vllm` (continuous batching) |
| Agentic / structured-output at scale | 🔴 Infra | `sglang` (RadixAttention) |
| Multi-cloud / spot-GPU cost control | 🔴 Infra | `vllm` orchestrated by `skypilot` |
| Pool several home devices | 🟡 Both | `exo-explore/exo` |

## Master comparison (operational metrics)

Sorted by tier then stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Tier | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [ollama](https://github.com/ollama/ollama) | Inference runtime | Local | Go | MIT | 191,703 (▲769) | Classic | 78 | very active | 0d ago | 14 |
| [open-webui](https://github.com/open-webui/open-webui) | Model gateway & UI | Local | Svelte | NOASSERTION | 162,334 (▲688) | Classic | 80 | very active | 0d ago | 4 |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Inference runtime | Local | C++ | MIT | 141,051 (▲983) | Classic | 99 | very active | 0d ago | 68 |
| [unsloth](https://github.com/unslothai/unsloth) | Fine-tuning | Local | Python | Apache-2.0 | 85,547 (▲687) | Classic | 79 | very active | 0d ago | 7 |
| [gpt4all](https://github.com/nomic-ai/gpt4all) | Inference runtime | Local | C++ | MIT | 77,336 (▲6) | Abandoned | 7 | stale | 1.6y ago | 0 |
| [anything-llm](https://github.com/Mintplex-Labs/anything-llm) | Model gateway & UI | Local | JavaScript | MIT | 69,722 (▲260) | Classic | 99 | very active | 4d ago | 34 |
| [LocalAI](https://github.com/mudler/LocalAI) | Inference runtime | Local | Go | MIT | 51,197 (▲163) | Classic | 79 | very active | 0d ago | 6 |
| [jan](https://github.com/janhq/jan) | Model gateway & UI | Local | Rust | NOASSERTION | 46,934 (▲144) | Classic | 79 | very active | 0d ago | 5 |
| [faiss](https://github.com/facebookresearch/faiss) | Vector store | Local | C++ | MIT | 42,186 (▲27) | Classic | 99 | very active | 4d ago | 46 |
| [promptfoo](https://github.com/promptfoo/promptfoo) | Observability & eval | Local | TypeScript | MIT | 28,949 (▲263) | Classic | 79 | very active | 0d ago | 7 |
| [llamafile](https://github.com/mozilla-ai/llamafile) | Inference runtime | Local | C++ | NOASSERTION | 26,999 (▲55) | Classic | 69 | very active | 7d ago | 5 |
| [zvec](https://github.com/alibaba/zvec) | Vector store | Local | C++ | Apache-2.0 | 16,371 (▲8) | Hot | 83 | very active | 0d ago | 15 |
| [txtai](https://github.com/neuml/txtai) | Vector store | Local | Python | Apache-2.0 | 13,916 (▲57) | Classic | 100 | very active | 1d ago | 49 |
| [lancedb](https://github.com/lancedb/lancedb) | Vector store | Local | Rust | Apache-2.0 | 12,163 (▲44) | Classic | 83 | very active | 0d ago | 13 |
| [node-llama-cpp](https://github.com/withcatai/node-llama-cpp) | Inference runtime | Local | TypeScript | MIT | 2,224 (▲5) | Classic | 67 | active | 6d ago | 7 |
| [backburner](https://github.com/StayLameBro/backburner) | Inference runtime | Local | Python | MIT | 1,230 (▲4) | Hot | 60 | active | 1mo ago | 5 |
| [transformers](https://github.com/huggingface/transformers) | Inference runtime | Both | Python | Apache-2.0 | 170,458 (▲369) | Classic | 100 | very active | 0d ago | 57 |
| [redis](https://github.com/redis/redis) | Vector store | Both | C | NOASSERTION | 78,168 (▲62) | Classic | 97 | very active | 0d ago | 40 |
| [litellm](https://github.com/BerriAI/litellm) | Model gateway & UI | Both | Python | NOASSERTION | 66,287 (▲847) | Classic | 79 | very active | 0d ago | 7 |
| [crewAI](https://github.com/crewAIInc/crewAI) | Agent framework | Both | Python | MIT | 62,337 (▲240) | Classic | 78 | very active | 0d ago | 15 |
| [llama_index](https://github.com/run-llama/llama_index) | Agent framework | Both | Python | MIT | 53,416 (▲93) | Classic | 82 | very active | 6d ago | 17 |
| [exo](https://github.com/exo-explore/exo) | Inference runtime | Both | Python | Apache-2.0 | 48,991 (▲92) | Mature | 73 | active | 1mo ago | 1 |
| [langgraph](https://github.com/langchain-ai/langgraph) | Agent framework | Both | Python | MIT | 46,910 (▲313) | Classic | 83 | very active | 1d ago | 14 |
| [langfuse](https://github.com/langfuse/langfuse) | Observability & eval | Both | TypeScript | NOASSERTION | 39,144 (▲264) | Classic | 89 | very active | 0d ago | 14 |
| [qdrant](https://github.com/qdrant/qdrant) | Vector store | Both | Rust | Apache-2.0 | 36,210 (▲87) | Classic | 88 | very active | 0d ago | 24 |
| [chroma](https://github.com/chroma-core/chroma) | Vector store | Both | Rust | Apache-2.0 | 29,969 (▲44) | Classic | 69 | very active | 3d ago | 5 |
| [pgvector](https://github.com/pgvector/pgvector) | Vector store | Both | C | NOASSERTION | 24,139 (▲59) | Classic | 65 | very active | 2d ago | 2 |
| [peft](https://github.com/huggingface/peft) | Fine-tuning | Both | Python | Apache-2.0 | 22,082 (▲42) | Classic | 99 | very active | 5d ago | 55 |
| [pydantic-ai](https://github.com/pydantic/pydantic-ai) | Agent framework | Both | Python | MIT | 21,985 (▲137) | Mature | 77 | very active | 0d ago | 5 |
| [gateway](https://github.com/Portkey-AI/gateway) | Model gateway & UI | Both | TypeScript | MIT | 13,574 (▲35) | Mature | 37 | active | 1mo ago | 0 |
| [phoenix](https://github.com/Arize-ai/phoenix) | Observability & eval | Both | Python | NOASSERTION | 12,846 (▲98) | Classic | 83 | very active | 0d ago | 17 |
| [vllm](https://github.com/vllm-project/vllm) | Inference runtime | Infra | Python | Apache-2.0 | 99,763 (▲503) | Classic | 98 | very active | 0d ago | 72 |
| [milvus](https://github.com/milvus-io/milvus) | Vector store | Infra | Go | Apache-2.0 | 46,963 (▲42) | Classic | 99 | very active | 0d ago | 37 |
| [sglang](https://github.com/sgl-project/sglang) | Inference runtime | Infra | Python | Apache-2.0 | 40,265 (▲192) | Mature | 99 | very active | 0d ago | 61 |
| [weaviate](https://github.com/weaviate/weaviate) | Vector store | Infra | Go | NOASSERTION | 17,023 (▲20) | Classic | 78 | very active | 0d ago | 6 |
| [axolotl](https://github.com/axolotl-ai-cloud/axolotl) | Fine-tuning | Infra | Python | Apache-2.0 | 12,828 (▲19) | Classic | 79 | very active | 3d ago | 11 |
| [skypilot](https://github.com/skypilot-org/skypilot) | Scaling / serving infra | Infra | Python | Apache-2.0 | 11,017 (▲19) | Classic | 90 | very active | 0d ago | 23 |
| [lmdeploy](https://github.com/InternLM/lmdeploy) | Inference runtime | Infra | Python | Apache-2.0 | 8,186 (▲6) | Classic | 82 | very active | 0d ago | 14 |
| [llm-compressor](https://github.com/vllm-project/llm-compressor) | Scaling / serving infra | Infra | Python | Apache-2.0 | 4,057 (▲10) | Mature | 89 | very active | 3d ago | 29 |

## Graph analysis — how the stack hangs together

**Community clustering.** These 39 tools span **16 of the graph's 48 communities** — the stack cuts across the inference, RAG/vector, and agent neighborhoods rather than forming one cluster.

- **Community 9** (6): `InternLM/lmdeploy`, `chroma-core/chroma`, `redis/redis`, `unslothai/unsloth`, `langchain-ai/langgraph`, `crewAIInc/crewAI`
- **Community 14** (5): `ggml-org/llama.cpp`, `mozilla-ai/llamafile`, `BerriAI/litellm`, `Portkey-AI/gateway`, `facebookresearch/faiss`
- **Community 43** (5): `lancedb/lancedb`, `pgvector/pgvector`, `qdrant/qdrant`, `weaviate/weaviate`, `milvus-io/milvus`
- **Community 39** (4): `ollama/ollama`, `vllm-project/vllm`, `sgl-project/sglang`, `vllm-project/llm-compressor`
- **Community 16** (2): `mudler/LocalAI`, `promptfoo/promptfoo`
- **Community 2** (2): `nomic-ai/gpt4all`, `exo-explore/exo`
- **Community 34** (2): `withcatai/node-llama-cpp`, `Mintplex-Labs/anything-llm`
- **Community 7** (2): `StayLameBro/backburner`, `open-webui/open-webui`
- **Community 12** (2): `huggingface/transformers`, `huggingface/peft`
- **Community 0** (2): `alibaba/zvec`, `pydantic/pydantic-ai`
- **Community 15** (2): `langfuse/langfuse`, `Arize-ai/phoenix`

**Centrality (PageRank in the full 3,472-repo graph)** — the 'hub' tools your other stars cluster around:

- `langchain-ai/langgraph` — PageRank 0.0009 (🟡 Both)
- `run-llama/llama_index` — PageRank 0.0005 (🟡 Both)
- `vllm-project/vllm` — PageRank 0.0005 (🔴 Infra)
- `huggingface/transformers` — PageRank 0.0004 (🟡 Both)
- `qdrant/qdrant` — PageRank 0.0004 (🟡 Both)
- `chroma-core/chroma` — PageRank 0.0004 (🟡 Both)
- `axolotl-ai-cloud/axolotl` — PageRank 0.0004 (🔴 Infra)
- `unslothai/unsloth` — PageRank 0.0004 (🟢 Local)
- `crewAIInc/crewAI` — PageRank 0.0004 (🟡 Both)
- `huggingface/peft` — PageRank 0.0004 (🟡 Both)

**Direct links between stack tools** (top similarity edges where both endpoints are in this report):

- `huggingface/peft` ⇄ `huggingface/transformers` (w=0.702) — topics: llm, python, pytorch; authors: albertvillanova, sywangyi
- `vllm-project/llm-compressor` ⇄ `vllm-project/vllm` (w=0.550)
- `weaviate/weaviate` ⇄ `qdrant/qdrant` (w=0.498) — topics: search-engine, vector-search, vector-search-engine, vector-database; authors: dependabot[bot]
- `vllm-project/vllm` ⇄ `sgl-project/sglang` (w=0.438) — topics: llm, transformer, inference, llama; authors: Lei9Yang, amd-Wang-TianLe
- `lancedb/lancedb` ⇄ `weaviate/weaviate` (w=0.400) — topics: approximate-nearest-neighbor-search, image-search, nearest-neighbor-search, recommender-system
- `BerriAI/litellm` ⇄ `Portkey-AI/gateway` (w=0.348) — topics: langchain, llm, llmops, openai
- `lancedb/lancedb` ⇄ `qdrant/qdrant` (w=0.323) — topics: image-search, nearest-neighbor-search, recommender-system, search-engine
- `langfuse/langfuse` ⇄ `Portkey-AI/gateway` (w=0.300) — topics: llm, llmops, openai, langchain
- `sgl-project/sglang` ⇄ `ollama/ollama` (w=0.280) — topics: llama, llm, deepseek, gpt-oss
- `alibaba/zvec` ⇄ `weaviate/weaviate` (w=0.267) — topics: hnsw, search-engine, semantic-search, similarity-search; authors: dependabot[bot]
- `lancedb/lancedb` ⇄ `pgvector/pgvector` (w=0.250) — topics: approximate-nearest-neighbor-search, nearest-neighbor-search
- `unslothai/unsloth` ⇄ `ollama/ollama` (w=0.214) — topics: llama, llms, gemma, llm
- `milvus-io/milvus` ⇄ `weaviate/weaviate` (w=0.202) — topics: nearest-neighbor-search, vector-search, image-search, hnsw
- `pgvector/pgvector` ⇄ `weaviate/weaviate` (w=0.100) — topics: nearest-neighbor-search, approximate-nearest-neighbor-search

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). For infra you'll depend on, weight health + activity heavily.

| Tool | Tier | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|---|
| transformers | Both | 100 | Classic | very active | 12 | 11% | 291 |
| txtai | Local | 100 | Classic | very active | 10 | 12% | 70 |
| llama.cpp | Local | 99 | Classic | very active | 18 | 5% | 8859 |
| sglang | Infra | 99 | Mature | very active | 14 | 9% | 66 |
| anything-llm | Local | 99 | Classic | very active | 6 | 18% | 41 |
| faiss | Local | 99 | Classic | very active | 5 | 24% | 31 |
| milvus | Infra | 99 | Classic | very active | 9 | 10% | 186 |
| peft | Both | 99 | Classic | very active | 9 | 18% | 38 |
| vllm | Infra | 98 | Classic | very active | 22 | 5% | 112 |
| redis | Both | 97 | Classic | very active | 7 | 12% | 178 |
| skypilot | Infra | 90 | Classic | very active | 3 | 23% | 50 |
| llm-compressor | Infra | 89 | Mature | very active | 3 | 26% | 43 |
| langfuse | Both | 89 | Classic | very active | 3 | 18% | 769 |
| qdrant | Both | 88 | Classic | very active | 3 | 28% | 124 |
| lancedb | Local | 83 | Classic | very active | 2 | 43% | 593 |
| zvec | Local | 83 | Hot | very active | 2 | 30% | 18 |
| langgraph | Both | 83 | Classic | very active | 2 | 32% | 631 |
| phoenix | Both | 83 | Classic | very active | 2 | 36% | 950 |
| lmdeploy | Infra | 82 | Classic | very active | 2 | 28% | 71 |
| llama_index | Both | 82 | Classic | very active | 2 | 47% | 498 |
| open-webui | Local | 80 | Classic | very active | 1 | 52% | 187 |
| LocalAI | Local | 79 | Classic | very active | 1 | 91% | 148 |
| litellm | Both | 79 | Classic | very active | 1 | 71% | 1658 |
| jan | Local | 79 | Classic | very active | 1 | 59% | 108 |
| unsloth | Local | 79 | Classic | very active | 1 | 84% | 111 |
| axolotl | Infra | 79 | Classic | very active | 1 | 56% | 37 |
| promptfoo | Local | 79 | Classic | very active | 1 | 81% | 436 |
| ollama | Local | 78 | Classic | very active | 1 | 67% | 284 |
| weaviate | Infra | 78 | Classic | very active | 1 | 54% | 630 |
| crewAI | Both | 78 | Classic | very active | 1 | 55% | 270 |
| pydantic-ai | Both | 77 | Mature | very active | 1 | 87% | 374 |
| exo | Both | 73 | Mature | active | 1 | 100% | 16 |
| llamafile | Local | 69 | Classic | very active | 1 | 79% | 44 |
| chroma | Both | 69 | Classic | very active | 1 | 52% | 137 |
| node-llama-cpp | Local | 67 | Classic | active | 1 | 50% | 145 |
| pgvector | Both | 65 | Classic | very active | 1 | 99% | 0 |
| backburner | Local | 60 | Hot | active | 1 | 72% | 4 |
| gateway | Both | 37 | Mature | active | 0 | 0% | 81 |
| gpt4all | Local | 7 | Abandoned | stale | 0 | 0% | 38 |

## Adjacent (covered elsewhere)

- **ggml-org/whisper.cpp** (56,539★) — speech runtime — covered in the *voice-agents* report
- **comet-ml/opik** (23,738★) — eval/observability — see the *LLM-evaluation* report
- **confident-ai/deepeval** (20,525★) — eval framework — see the *LLM-evaluation* report
- **langchain-ai/langchain** (151,292★) — broad agent toolkit — see the *agent-orchestration* report
- **microsoft/autogen** — multi-agent framework, archived upstream (2026-11) — see the *agent-orchestration* report

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Tiering** is an editorial judgment about each tool's *sweet spot*, not a hard limit — many 🟢 tools can be pushed onto servers and some 🔴 tools run (slowly) on a laptop. The tag reflects what the project is *optimized and typically used* for.
- **Selection**: keyword scan (inference / serving / vllm / ollama / vector db / gateway / fine-tune / quantize) + manual curation into stack layers. Speech runtimes, pure eval frameworks, and broad agent toolkits were routed to adjacent reports.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.
- Re-run after a fresh `classified.json` to refresh stars/activity.

<sub>Tools covered: 39 · Tiers: 16 local / 15 both / 8 infra · Snapshot: 2026-12-28T15:12:51.972Z</sub>
