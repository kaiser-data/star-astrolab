# Fine-Tuning & Post-Training Stack — Which Trainer for Which Task

> Derived from **kaiser-data**'s 3,074 starred repos (snapshot `2026-12-07T17:50:33.275Z`), cross-referenced with the repo-similarity graph (3,074 nodes / 10,306 edges, 45 communities). Task rankings are additionally backed by external 2026 framework comparisons and agent-RL surveys — see Methodology.
>
> Generated 2026-12-07 by `scripts/reports/finetuning_stack.py` (regenerate any time — no API cost).

![Top tools by stars](assets/finetuning-stack-top-tools.svg)

![Tools per category](assets/finetuning-stack-categories.svg)


## Executive summary

- **26 fine-tuning / post-training tools** in your stars (**819,866★** combined), organized along the training ladder:
  - **Full-stack fine-tuning framework** (6): `transformers`, `unsloth`, `LlamaFactory`, `pytorch-lightning`, `PaddleNLP`, `axolotl`
  - **PEFT & alignment library** (2): `peft`, `trl`
  - **RL post-training for agents** (4): `ART`, `OpenClaw-RL`, `OpenEnv`, `Memento`
  - **Learn-by-building** (7): `LLMs-from-scratch`, `annotated_deep_learning_paper_implementations`, `nanoGPT`, `Practical_RL`, `notebooks`, `LLM-engineer-handbook`, `pico-train`
  - **Domain & on-device tuning** (4): `rf-detr`, `mlx-vlm`, `distil-whisper`, `fed-rag`
  - **Hardware fit & serving** (3): `airllm`, `llmfit`, `transformerlab-app`
- Mental model — post-training is a ladder: **check hardware fit → SFT/LoRA on your data → preference alignment (DPO) → RL post-training (GRPO) → serve the tuned artifact**. Most projects stop at rung two; the interesting 2026 action is on rungs three and four.
- The frameworks have **converged on features and now compete on ergonomics**: `unsloth` (speed on one GPU), `LlamaFactory` (zero-code breadth), `axolotl` (reproducible team configs) all do LoRA/QLoRA/DPO/GRPO/vision — the choice is about *how you want to work*, not what's possible.
- Second trend: **RL post-training went agentic.** `trl` shipped GRPO for everyone, `ART` rebuilt it around multi-turn tool-using rollouts, and `OpenEnv` is standardizing the environment side. Meanwhile `Memento` argues the contrarian case: adapt the agent's *memory*, keep the weights frozen.
- No single winner — the *task rankings* below are the point: the best tool for a weekend QLoRA (`unsloth`) is not the best for team SFT (`axolotl`) or for understanding what the optimizer actually does (`nanoGPT`).

## The post-training ladder at a glance

| Rung | What happens | Tools in your stars |
|---|---|---|
| **0 · Hardware fit** | What can this machine train/run? | `llmfit` |
| **1 · Learn the mechanics** | From-scratch training loops, courses, recipes | `LLMs-from-scratch`, `nanoGPT`, `annotated_…_implementations`, `Practical_RL`, `pico-train`, `notebooks` |
| **2 · SFT / LoRA** | Supervised fine-tune on your data | `unsloth`, `LlamaFactory`, `axolotl`, `transformers`, `peft`, `pytorch-lightning`, `PaddleNLP` |
| **3 · Preference alignment** | DPO / reward models | `trl` (+ framework wrappers) |
| **4 · RL post-training** | GRPO on tasks & tool-use rollouts | `ART`, `OpenClaw-RL`, `OpenEnv` |
| **Domain variants** | Vision, speech, RAG, Apple Silicon | `mlx-vlm`, `rf-detr`, `distil-whisper`, `fed-rag` |
| **5 · Serve the artifact** | Adapters & tuned weights in production | `airllm`, `transformerlab-app` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Category | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [huggingface/transformers](https://github.com/huggingface/transformers) | Full-stack fine-tuning framework | Python | Apache-2.0 | 169,698 (▲109) | Classic | 100 | very active | 0d ago | 8.1y | 45 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Learn-by-building | Jupyter Notebook | NOASSERTION | 109,676 (▲164) | Classic | 63 | very active | 2d ago | 3.4y | 12 |
| [unslothai/unsloth](https://github.com/unslothai/unsloth) | Full-stack fine-tuning framework | Python | Apache-2.0 | 82,009 (▲1,108) | Classic | 84 | very active | 0d ago | 3.0y | 41 |
| [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory) | Full-stack fine-tuning framework | Python | Apache-2.0 | 76,433 (▲49) | Classic | 76 | very active | 6d ago | 3.5y | 21 |
| [labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations) | Learn-by-building | Python | MIT | 67,839 (▲19) | Mature | 45 | active | 1mo ago | 6.3y | 2 |
| [karpathy/nanoGPT](https://github.com/karpathy/nanoGPT) | Learn-by-building | Python | MIT | 65,418 (▲94) | Abandoned | 3 | stale | 1.1y ago | 3.9y | 0 |
| [lyogavin/airllm](https://github.com/lyogavin/airllm) | Hardware fit & serving | Jupyter Notebook | Apache-2.0 | 44,031 (▲146) | Classic | 74 | very active | 0d ago | 3.5y | 8 |
| [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | Hardware fit & serving | Rust | MIT | 39,653 (▲71) | Hot | 89 | very active | 0d ago | 9mo | 26 |
| [Lightning-AI/pytorch-lightning](https://github.com/Lightning-AI/pytorch-lightning) | Full-stack fine-tuning framework | Python | Apache-2.0 | 31,494 (▲4) | Classic | 90 | very active | 0d ago | 7.7y | 48 |
| [huggingface/peft](https://github.com/huggingface/peft) | PEFT & alignment library | Python | Apache-2.0 | 21,956 (▲10) | Classic | 99 | very active | 0d ago | 4.0y | 48 |
| [huggingface/trl](https://github.com/huggingface/trl) | PEFT & alignment library | Python | Apache-2.0 | 19,920 (▲22) | Classic | 84 | very active | 0d ago | 6.7y | 19 |
| [PaddlePaddle/PaddleNLP](https://github.com/PaddlePaddle/PaddleNLP) | Full-stack fine-tuning framework | Python | Apache-2.0 | 13,001 (▲3) | Declining | 23 | stale | 6mo ago | 5.8y | 0 |
| [axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl) | Full-stack fine-tuning framework | Python | Apache-2.0 | 12,779 (▲12) | Classic | 79 | very active | 0d ago | 3.7y | 9 |
| [OpenPipe/ART](https://github.com/OpenPipe/ART) | RL post-training for agents | Python | Apache-2.0 | 10,913 (▲5) | Hot | 76 | very active | 3d ago | 1.7y | 5 |
| [roboflow/rf-detr](https://github.com/roboflow/rf-detr) | Domain & on-device tuning | Python | Apache-2.0 | 10,263 (▲36) | Hot | 79 | very active | 0d ago | 1.7y | 21 |
| [yandexdataschool/Practical_RL](https://github.com/yandexdataschool/Practical_RL) | Learn-by-building | Jupyter Notebook | Unlicense | 6,629 (▲1) | Mature | 41 | active | 1mo ago | 9.9y | 1 |
| [Neywa-Labs/mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm) | Domain & on-device tuning | Python | MIT | 5,982 (▲18) | Mature | 79 | very active | 0d ago | 2.6y | 26 |
| [unslothai/notebooks](https://github.com/unslothai/notebooks) | Learn-by-building | Jupyter Notebook | LGPL-3.0 | 5,900 (▲18) | Hot | 61 | very active | 0d ago | 2.0y | 21 |
| [Gen-Verse/OpenClaw-RL](https://github.com/Gen-Verse/OpenClaw-RL) | RL post-training for agents | Python | Apache-2.0 | 5,753 (▲1) | Declining | 15 | stale | 6mo ago | 9mo | 0 |
| [transformerlab/transformerlab-app](https://github.com/transformerlab/transformerlab-app) | Hardware fit & serving | Python | AGPL-3.0 | 5,201 (▲1) | Mature | 52 | active | 1mo ago | 3.0y | 0 |
| [SylphAI-Inc/LLM-engineer-handbook](https://github.com/SylphAI-Inc/LLM-engineer-handbook) | Learn-by-building | — | MIT | 5,067 | Abandoned | 5 | stale | 1.3y ago | 2.1y | 0 |
| [huggingface/distil-whisper](https://github.com/huggingface/distil-whisper) | Domain & on-device tuning | Python | MIT | 4,116 (▲1) | Abandoned | 4 | stale | 1.9y ago | 3.1y | 0 |
| [openenv/OpenEnv](https://github.com/openenv/OpenEnv) | RL post-training for agents | Python | BSD-3-Clause | 2,945 (▲18) | Hot | 78 | very active | 0d ago | 1.2y | 8 |
| [Memento-Teams/Memento](https://github.com/Memento-Teams/Memento) | RL post-training for agents | Python | MIT | 2,720 (▲1) | Abandoned | 5 | stale | 1.2y ago | 1.5y | 0 |
| [pico-lm/pico-train](https://github.com/pico-lm/pico-train) | Learn-by-building | Python | Apache-2.0 | 321 | Declining | 13 | stale | 9mo ago | 2.2y | 0 |
| [VectorInstitute/fed-rag](https://github.com/VectorInstitute/fed-rag) | Domain & on-device tuning | Python | Apache-2.0 | 149 (▼1) | Declining | 23 | slowing | 5mo ago | 1.9y | 0 |

## Task rankings — which stack for which job

Ranked picks per task. Dataset metrics say who's *healthy*; external comparisons say who's *fast or capable* — both feed these rankings (evidence noted per row, sources in Methodology).

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **LoRA/QLoRA on a single consumer GPU** | `unsloth` — ~2× faster, ~70% less VRAM via Triton kernels | `LlamaFactory` — zero-code; wraps Unsloth kernels, small overhead | `axolotl` — works, but slowest of the three on one GPU | Llama-3.1-8B QLoRA, A100-40GB, identical configs: Unsloth 3.2 h, LLaMA-Factory 3.4 h, Axolotl 5.8 h (2026 round-ups). |
| **Zero-code / GUI fine-tuning** | `LlamaFactory` — LlamaBoard web UI over 100+ LLMs/VLMs | `transformerlab-app` — full train/eval/chat workbench | `unsloth` — Unsloth Studio web UI for train + run | LLaMA-Factory is the consensus no-code pick across 2026 comparisons. |
| **Team-scale SFT (multi-GPU, reproducible)** | `axolotl` — YAML configs, FSDP & DeepSpeed built in | `LlamaFactory` — scales up with a larger method matrix | `pytorch-lightning` — the generic 1→10k-GPU trainer | Axolotl is repeatedly cited as the reproducible multi-GPU default in its free OSS version. |
| **Preference alignment (DPO / reward models)** | `trl` — SFT + RM + DPO + GRPO unified in v1.0 | `LlamaFactory` — DPO/KTO/ORPO behind config flags | `axolotl` — DPO/GRPO via YAML recipes | TRL v1.0 (April 2026) unified the post-training stack; the frameworks wrap its trainers. |
| **RL post-training for tool-using agents (GRPO)** | `ART` — built for multi-turn agent rollouts; vLLM + TRL/Unsloth inside | `trl` — most accessible GRPOTrainer — single GPU, synchronous loop | `OpenEnv` — the environment interface to plug tasks into either | 2026 agent-RL surveys: ART/Unsloth for accessible GRPO; verl/OpenRLHF (not starred) for datacenter-scale async RL. |
| **Understanding LLM training from first principles** | `LLMs-from-scratch` — the structured, book-quality path | `nanoGPT` — smallest real training loop that works | `pico-train` — training with full checkpoint transparency | nanoGPT is frozen by design (no push ~8 months) — that's a feature for learning, a bug for production. |
| **Fine-tuning on Apple Silicon** | `mlx-vlm` — VLM tuning on unified memory, no CUDA | `transformerlab-app` — MLX backend behind a GUI | `LLMs-from-scratch` — runs fine on MPS at teaching scale | MLX ecosystem: a Mistral-7B LoRA adapter trains in <30 min on an M2 16GB (mlx-lm docs, 2026). |
| **Serving fleets of tuned models on small hardware** | `airllm` — 70B-class inference on a single 4GB GPU | `llmfit` — plan the hardware fit *before* you train | — | LoRAX (multi-LoRA serving) was archived upstream in 2026; use vLLM's multi-LoRA support for many adapters (see local-vs-infra report). |

## By category

### Full-stack fine-tuning framework

_End-to-end trainers: data in, tuned weights out. Feature parity is near-total in 2026 (LoRA/QLoRA/DPO/GRPO/vision everywhere) — pick by workflow: speed (`unsloth`), zero-code (`LlamaFactory`), YAML reproducibility (`axolotl`)._

- **[huggingface/transformers](https://github.com/huggingface/transformers)** · 169,698★ · Python · Classic  
  The model-definition layer everything above builds on; `Trainer` remains the vanilla baseline.  
  <sub>topics: nlp, natural-language-processing, pytorch, pytorch-transformers, transformer, model-hub, pretrained-models, speech-recognition</sub>
- **[unslothai/unsloth](https://github.com/unslothai/unsloth)** · 82,009★ · Python · Classic  
  The single-GPU speed king — custom Triton kernels give ~2× faster training and ~70% less VRAM than stock HF.  
  <sub>topics: fine-tuning, llama, llms, gemma, unsloth, llm, deepseek, text-to-speech</sub>
- **[hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory)** · 76,433★ · Python · Classic  
  Unified efficient fine-tuning of 100+ LLMs & VLMs — the zero-code pick (LlamaBoard web UI, CLI, ACL 2024).  
  <sub>topics: fine-tuning, llama, llm, peft, transformers, rlhf, qlora, quantization</sub>
- **[Lightning-AI/pytorch-lightning](https://github.com/Lightning-AI/pytorch-lightning)** · 31,494★ · Python · Classic  
  Generic training orchestration — pretrain/finetune any model on 1 or 10,000 GPUs with zero code changes.  
  <sub>topics: python, deep-learning, artificial-intelligence, ai, pytorch, data-science, machine-learning</sub>
- **[PaddlePaddle/PaddleNLP](https://github.com/PaddlePaddle/PaddleNLP)** · 13,001★ · Python · Declining  
  Baidu's LLM/SLM training & serving library — the pick inside the Paddle ecosystem.  
  <sub>topics: nlp, embedding, bert, ernie, paddlenlp, pretrained-models, transformers, information-extraction</sub>
- **[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl)** · 12,779★ · Python · Classic  
  YAML-driven, reproducible post-training with FSDP & DeepSpeed out of the box — the team/multi-GPU pick.  
  <sub>topics: fine-tuning, llm</sub>

### PEFT & alignment library

_The Hugging Face layer the frameworks wrap: `peft` for adapter methods, `trl` for the SFT→DPO→GRPO trainer stack. Use directly when you want control, via a framework when you want convenience._

- **[huggingface/peft](https://github.com/huggingface/peft)** · 21,956★ · Python · Classic  
  State-of-the-art parameter-efficient fine-tuning: LoRA, QLoRA, DoRA, IA³ — the adapter layer under most trainers.  
  <sub>topics: adapter, diffusion, llm, parameter-efficient-learning, python, pytorch, transformers, lora</sub>
- **[huggingface/trl](https://github.com/huggingface/trl)** · 19,920★ · Python · Classic  
  The post-training reference: SFT, reward modeling, DPO and GRPO unified in one library (v1.0, 2026).  
  <sub>topics: —</sub>

### RL post-training for agents

_The 2026 frontier: reward multi-step *agent behavior*, not single responses. GRPO made it tractable; the fight is now over rollout infrastructure and environment interfaces._

- **[OpenPipe/ART](https://github.com/OpenPipe/ART)** · 10,913★ · Python · Hot  
  Agent Reinforcement Trainer — GRPO for *multi-turn* tool-using agents; vLLM rollouts + TRL/Unsloth training under the hood.  
  <sub>topics: llms, lora, reinforcement-learning, agent, agentic-ai, grpo, rl, qwen</sub>
- **[Gen-Verse/OpenClaw-RL](https://github.com/Gen-Verse/OpenClaw-RL)** · 5,753★ · Python · Declining  
  'Train any agent simply by talking' — natural-language-driven agent RL on top of the OpenClaw ecosystem.  
  <sub>topics: async, memory-systems, open-claw, openclaw-skills, rlhf, sglang, skill-learning, slime</sub>
- **[openenv/OpenEnv](https://github.com/openenv/OpenEnv)** · 2,945★ · Python · Hot  
  Interface library for RL post-training environments — the emerging standard for plugging envs into trainers.  
  <sub>topics: —</sub>
- **[Memento-Teams/Memento](https://github.com/Memento-Teams/Memento)** · 2,720★ · Python · Abandoned  
  The counterpoint: fine-tune LLM *agents* without fine-tuning LLMs — case-based memory instead of weight updates.  
  <sub>topics: —</sub>

### Learn-by-building

_Repos whose product is understanding: from-scratch GPTs, annotated papers, RL courses. Several are intentionally frozen — fine for learning, wrong as dependencies._

- **[rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch)** · 109,676★ · Jupyter Notebook · Classic  
  Implement a ChatGPT-like LLM in PyTorch step by step — the book-quality path from zero to pretraining + finetuning.  
  <sub>topics: gpt, large-language-models, llm, python, pytorch, ai, artificial-intelligence, language-model</sub>
- **[labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations)** · 67,839★ · Python · Mature  
  60+ paper implementations with side-by-side notes — transformers, LoRA, RLHF internals, readable.  
  <sub>topics: deep-learning, deep-learning-tutorial, pytorch, gan, transformers, reinforcement-learning, optimizers, neural-networks</sub>
- **[karpathy/nanoGPT](https://github.com/karpathy/nanoGPT)** · 65,418★ · Python · Abandoned  
  The simplest, fastest repo for training/finetuning mid-sized GPTs — frozen by design, still the canonical teaching codebase.  
  <sub>topics: —</sub>
- **[yandexdataschool/Practical_RL](https://github.com/yandexdataschool/Practical_RL)** · 6,629★ · Jupyter Notebook · Mature  
  A course in reinforcement learning in the wild — the RL foundations under DPO/GRPO.  
  <sub>topics: reinforcement-learning, course-materials, deep-learning, deep-reinforcement-learning, git-course, mooc, tensorflow, pytorch</sub>
- **[unslothai/notebooks](https://github.com/unslothai/notebooks)** · 5,900★ · Jupyter Notebook · Hot  
  250+ ready-to-run fine-tuning & RL notebooks (text, vision, audio, TTS, embeddings) — the recipe box.  
  <sub>topics: unsloth</sub>
- **[SylphAI-Inc/LLM-engineer-handbook](https://github.com/SylphAI-Inc/LLM-engineer-handbook)** · 5,067★ · — · Abandoned  
  Curated map of training/serving/fine-tuning resources — orientation, not code.  
  <sub>topics: —</sub>
- **[pico-lm/pico-train](https://github.com/pico-lm/pico-train)** · 321★ · Python · Declining  
  Minimalistic framework for *transparently* training LMs — every checkpoint + activation logged for research.  
  <sub>topics: —</sub>

### Domain & on-device tuning

_Fine-tuning beyond cloud-GPU text LLMs: vision models, speech distillation, RAG systems, and Apple-Silicon-native training._

- **[roboflow/rf-detr](https://github.com/roboflow/rf-detr)** · 10,263★ · Python · Hot  
  Real-time detection/segmentation architecture built to be fine-tuned on custom vision datasets.  
  <sub>topics: computer-vision, detr, machine-learning, object-detection, rf-detr, instance-segmentation, sota</sub>
- **[Neywa-Labs/mlx-vlm](https://github.com/Neywa-Labs/mlx-vlm)** · 5,982★ · Python · Mature  
  Fine-tune and run vision-language models natively on Apple Silicon via MLX — unified memory instead of CUDA.  
  <sub>topics: llava, llm, mlx, vision-transformer, apple-silicon, idefics, local-ai, paligemma</sub>
- **[huggingface/distil-whisper](https://github.com/huggingface/distil-whisper)** · 4,116★ · Python · Abandoned  
  Knowledge distillation applied: Whisper 6× faster / 50% smaller within 1% WER — the distillation reference recipe.  
  <sub>topics: audio, speech-recognition, whisper</sub>
- **[VectorInstitute/fed-rag](https://github.com/VectorInstitute/fed-rag)** · 149★ · Python · Declining  
  Fine-tune RAG systems end-to-end (retriever + generator), including federated setups.  
  <sub>topics: deep-learning, federated-learning, llms, machine-learning, rag</sub>

### Hardware fit & serving

_Before and after the training run: planning what fits, and serving the tuned adapters/weights — including the many-adapters and tiny-GPU cases._

- **[lyogavin/airllm](https://github.com/lyogavin/airllm)** · 44,031★ · Jupyter Notebook · Classic  
  Layer-by-layer offloading: 70B-class inference on a single 4GB GPU — run what you tuned on tiny hardware.  
  <sub>topics: chinese-nlp, finetune, generative-ai, instruct-gpt, instruction-set, llama, llm, lora</sub>
- **[AlexsJones/llmfit](https://github.com/AlexsJones/llmfit)** · 39,653★ · Rust · Hot  
  One command to find which models your hardware can run or train — the planning step before any tuning run.  
  <sub>topics: llm, skill, localai, gguf, mlx, unsloth</sub>
- **[transformerlab/transformerlab-app](https://github.com/transformerlab/transformerlab-app)** · 5,201★ · Python · Mature  
  Open research workbench GUI: train, tune, evaluate and chat with models locally (CUDA + MLX backends).  
  <sub>topics: electron, llama, llms, lora, rlhf, transformers, mlx, diffusion</sub>

## Spotlight: SFT → DPO → GRPO — post-training became a ladder

Fine-tuning in 2024 meant one thing: LoRA on instruction data. The 2026 stack is a **ladder of increasingly behavioral objectives**, and your stars cover every rung:

- **SFT commoditized.** `unsloth`, `LlamaFactory` and `axolotl` reached feature parity (all: LoRA/QLoRA, full FT, DPO, GRPO, VLMs). Differentiation moved to kernels (`unsloth`: ~2× faster, ~70% less VRAM on one GPU) and workflow (zero-code UI vs YAML).
- **Alignment standardized.** `trl` v1.0 unified SFT, reward modeling, DPO and GRPO into one library — every framework above now wraps its trainers rather than reimplementing them.
- **The agent turn.** Single-turn GRPO trains chatbots; agents need credit assignment across *multi-turn tool-use rollouts*. That's `ART`'s pitch (vLLM-powered rollouts, TRL/Unsloth training), `OpenEnv`'s environment interface, and `OpenClaw-RL`'s train-by-talking layer.
- **The contrarian rung.** `Memento` fine-tunes the agent's episodic *memory* instead of its weights — worth knowing before you spend GPU-weeks: sometimes the cheapest post-training is no training.
- **What's deliberately absent**: datacenter-scale async RL (verl, OpenRLHF) isn't in your stars — if you outgrow `ART`/`trl` scale, that's the next ecosystem to evaluate.

## Graph analysis — how they relate

**Community clustering.** These 26 tools span **10 of the graph's 45 communities**.

- **Community 0** (7): `huggingface/transformers`, `huggingface/peft`, `huggingface/trl`, `openenv/OpenEnv`, `Memento-Teams/Memento`, `pico-lm/pico-train`, `huggingface/distil-whisper`
- **Community 12** (5): `Lightning-AI/pytorch-lightning`, `rasbt/LLMs-from-scratch`, `yandexdataschool/Practical_RL`, `roboflow/rf-detr`, `VectorInstitute/fed-rag`
- **Community 35** (4): `hiyouga/LlamaFactory`, `unslothai/unsloth`, `PaddlePaddle/PaddleNLP`, `unslothai/notebooks`
- **Community 14** (3): `Gen-Verse/OpenClaw-RL`, `Neywa-Labs/mlx-vlm`, `lyogavin/airllm`
- **Community 13** (2): `axolotl-ai-cloud/axolotl`, `AlexsJones/llmfit`

**Centrality (PageRank in the full 3,074-repo graph)** — most 'hub-like' training tools in your ecosystem:

- `Lightning-AI/pytorch-lightning` — PageRank 0.0014
- `huggingface/transformers` — PageRank 0.0007
- `huggingface/peft` — PageRank 0.0006
- `roboflow/rf-detr` — PageRank 0.0005
- `huggingface/distil-whisper` — PageRank 0.0004
- `axolotl-ai-cloud/axolotl` — PageRank 0.0004
- `huggingface/trl` — PageRank 0.0004
- `labmlai/annotated_deep_learning_paper_implementations` — PageRank 0.0004
- `unslothai/unsloth` — PageRank 0.0003
- `PaddlePaddle/PaddleNLP` — PageRank 0.0003

**Direct links between training tools** (top similarity edges where both endpoints are in this report):

- `huggingface/peft` ⇄ `huggingface/transformers` (w=0.709) — topics: llm, python, pytorch; authors: albertvillanova, sywangyi
- `unslothai/notebooks` ⇄ `unslothai/unsloth` (w=0.652) — topics: unsloth; authors: danielhanchen, Etherll, claire-fang
- `huggingface/distil-whisper` ⇄ `huggingface/transformers` (w=0.650) — topics: audio, speech-recognition
- `huggingface/trl` ⇄ `huggingface/transformers` (w=0.648) — authors: albertvillanova, qgallouedec, kashif
- `huggingface/trl` ⇄ `openenv/OpenEnv` (w=0.398) — authors: burtenshaw, sergiopaniego, dependabot[bot]
- `hiyouga/LlamaFactory` ⇄ `unslothai/unsloth` (w=0.333) — topics: fine-tuning, llama, llm, qwen; authors: prassu017
- `rasbt/LLMs-from-scratch` ⇄ `Lightning-AI/pytorch-lightning` (w=0.300) — topics: python, pytorch, ai, artificial-intelligence
- `AlexsJones/llmfit` ⇄ `axolotl-ai-cloud/axolotl` (w=0.264) — topics: llm; authors: dependabot[bot], github-actions[bot]
- `huggingface/peft` ⇄ `hiyouga/LlamaFactory` (w=0.250) — topics: llm, transformers, lora, fine-tuning
- `huggingface/peft` ⇄ `transformerlab/transformerlab-app` (w=0.226) — topics: diffusion, transformers, lora
- `hiyouga/LlamaFactory` ⇄ `transformerlab/transformerlab-app` (w=0.204) — topics: llama, transformers, rlhf, lora
- `AlexsJones/llmfit` ⇄ `unslothai/notebooks` (w=0.167) — topics: unsloth
- `lyogavin/airllm` ⇄ `hiyouga/LlamaFactory` (w=0.138) — topics: llama, llm, lora, qlora
- `huggingface/trl` ⇄ `unslothai/notebooks` (w=0.105) — authors: sergiopaniego, gowtham-sai-yadav

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| huggingface/transformers | 100 | Classic | very active | 10 | 9% | 290 |
| huggingface/peft | 99 | Classic | very active | 7 | 21% | 38 |
| Lightning-AI/pytorch-lightning | 90 | Classic | very active | 8 | 10% | 175 |
| AlexsJones/llmfit | 89 | Hot | very active | 3 | 32% | 140 |
| unslothai/unsloth | 84 | Classic | very active | 2 | 45% | 100 |
| huggingface/trl | 84 | Classic | very active | 2 | 49% | 107 |
| axolotl-ai-cloud/axolotl | 79 | Classic | very active | 1 | 61% | 36 |
| Neywa-Labs/mlx-vlm | 79 | Mature | very active | 1 | 51% | 98 |
| roboflow/rf-detr | 79 | Hot | very active | 1 | 50% | 36 |
| openenv/OpenEnv | 78 | Hot | very active | 1 | 51% | 20 |
| hiyouga/LlamaFactory | 76 | Classic | very active | 4 | 21% | 36 |
| OpenPipe/ART | 76 | Hot | very active | 1 | 84% | 63 |
| lyogavin/airllm | 74 | Classic | very active | 1 | 88% | 7 |
| rasbt/LLMs-from-scratch | 63 | Classic | very active | 2 | 42% | 0 |
| unslothai/notebooks | 61 | Hot | very active | 1 | 72% | 0 |
| transformerlab/transformerlab-app | 52 | Mature | active | 0 | 0% | 114 |
| labmlai/annotated_deep_learning_paper_implementations | 45 | Mature | active | 1 | 80% | 0 |
| yandexdataschool/Practical_RL | 41 | Mature | active | 1 | 100% | 2 |
| PaddlePaddle/PaddleNLP | 23 | Declining | stale | 0 | 0% | 49 |
| VectorInstitute/fed-rag | 23 | Declining | slowing | 0 | 0% | 35 |
| Gen-Verse/OpenClaw-RL | 15 | Declining | stale | 0 | 0% | 0 |
| pico-lm/pico-train | 13 | Declining | stale | 0 | 0% | 1 |
| Memento-Teams/Memento | 5 | Abandoned | stale | 0 | 0% | 0 |
| SylphAI-Inc/LLM-engineer-handbook | 5 | Abandoned | stale | 0 | 0% | 0 |
| huggingface/distil-whisper | 4 | Abandoned | stale | 0 | 0% | 0 |
| karpathy/nanoGPT | 3 | Abandoned | stale | 0 | 0% | 0 |

Watch items: `nanoGPT` and most learn-by-building repos read as frozen — expected and fine for their purpose, but don't depend on them. `distil-whisper` is abandoned in this snapshot (the *technique* lives on in papers and Whisper forks). `Memento` has gone quiet since its paper. `predibase/lorax` was archived upstream, so for adapter serving use vLLM's multi-LoRA. `PaddleNLP` is healthy mainly inside the Paddle ecosystem.

## Which one should you use?

- **One consumer GPU, weekend project** → `unsloth` (fastest, least VRAM), recipes from `unslothai/notebooks`.
- **You want a UI, not YAML** → `LlamaFactory` (LlamaBoard) or `transformerlab-app` (research workbench).
- **Team runs, reproducible configs, multi-GPU** → `axolotl`.
- **You're aligning, not just tuning** → `trl` directly (SFT→DPO→GRPO), frameworks when convenient.
- **Training an *agent*, not a chatbot** → `ART` (+ `OpenEnv` for environments); read `Memento` first to check whether memory beats weights for your case.
- **You want to *understand* it** → `LLMs-from-scratch` cover to cover, then `nanoGPT`, then `pico-train` for introspection.
- **Mac-only hardware** → `mlx-vlm` and the MLX ecosystem.
- **After training** → vLLM multi-LoRA for many adapters, `airllm` for big models on tiny GPUs, `llmfit` *before* all of this to plan the fit.

## Adjacent (deliberately not listed as training tools)

- **vllm-project/vllm** (98,397★) — the serving standard for *finished* models — covered in the local-vs-infra-stack report
- **ollama/ollama** (189,484★) — local inference runtime, not a trainer — see local-vs-infra-stack
- **flyteorg/flyte** (7,809★) — general ML/data orchestration — schedules training, doesn't implement it
- **beam-cloud/beta9** — serverless GPU substrate *where* you train, not *how*
- **zai-org/GLM-V** (2,410★) — open model weights trained with scalable RL — a result of this stack, not a tool in it
- **openai/CLIP** (34,705★) — landmark pretraining research, effectively frozen — read it, don't build on the repo
- **NVIDIA/physicsnemo** (3,517★) — training framework for physics/simulation models, out of LLM post-training scope
- **facebookresearch/BenchMARL** (694★) — multi-agent RL *benchmarking* research, not LLM post-training
- **microsoft/generative-ai-for-beginners** (125,023★) — general GenAI curriculum — broader than training

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (fine-tune / lora / peft / post-train / rlhf / grpo / dpo / pretrain / distill) + manual curation into ladder stages. Serving runtimes, orchestrators, and model-weight repos were routed to adjacent reports or excluded (see above).
- **Task rankings** additionally cite external evidence gathered 2026-07: the [Spheron](https://www.spheron.network/blog/axolotl-vs-unsloth-vs-torchtune/) and [index.dev](https://www.index.dev/skill-vs-skill/ai-axolotl-vs-llama-factory-vs-unsloth) framework comparisons (A100/RTX-4070 timings), the [Turing Post agent-RL tools survey](https://www.turingpost.com/p/agent-rl-training-tools), Hugging Face's [async-RL landscape post](https://huggingface.co/blog/async-rl-training-landscape), the [OpenPipe ART announcement](https://openpipe.ai/blog/art-trainer-a-new-rl-trainer-for-agents), and MLX ecosystem docs. Timings are point-in-time and partly vendor-reported — treat rankings as defaults, not verdicts.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.
- Re-run after a fresh `classified.json` to refresh stars/activity; benchmark citations are frozen text and need manual review when major releases land.

<sub>Tools covered: 26 · Snapshot: 2026-12-07T17:50:33.275Z</sub>
