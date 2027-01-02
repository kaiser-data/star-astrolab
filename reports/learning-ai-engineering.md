# Learning AI Engineering — Courses, From-Scratch Repos & Learning Paths

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/learning_ai_engineering.py` (regenerate any time — no API cost).

![Top tools by stars](assets/learning-ai-engineering-top-tools.svg)

![Tools per category](assets/learning-ai-engineering-categories.svg)


## Executive summary

- **35 courses, books and from-scratch repos** in your stars (**1,744,762★** combined), in six stages:
  - **ML & deep-learning foundations** (6): `ML-For-Beginners`, `AI-For-Beginners`, `annotated_deep_learning_paper_implementations`, `PythonDataScienceHandbook`, `nn-zero-to-hero`, `micrograd`
  - **How LLMs work, from scratch** (9): `LLMs-from-scratch`, `llm-course`, `nanoGPT`, `nanochat`, `llm.c`, `Hands-On-Large-Language-Models`, `train-llm-from-scratch`, `minbpe`, `build-nanogpt`
  - **Building with LLMs** (7): `generative-ai-for-beginners`, `ai-engineering-from-scratch`, `Prompt-Engineering-Guide`, `openai-cookbook`, `ai-engineering-hub`, `RAG_Techniques`, `llm-zoomcamp`
  - **Agents** (6): `hello-agents`, `ai-agents-for-beginners`, `learn-claude-code`, `agents-course`, `GenAI_Agents`, `all-agentic-architectures`
  - **Working with coding agents** (2): `claude-howto`, `claude-code-guide`
  - **Production, MLOps & systems** (5): `Made-With-ML`, `data-engineering-zoomcamp`, `cs249r_book`, `agents-towards-production`, `mlops-zoomcamp`
- **Pick a goal, not a list.** Nobody needs all of these. Find your goal in the learning paths below, take the first pick and finish it before opening a second one.
- **You can start in the middle.** To build products on LLM APIs, begin with `generative-ai-for-beginners` and come back to the maths when something puzzles you. To train or change models, begin with the foundations.
- **Build the small version yourself once.** A 100-line autograd engine (`micrograd`), a tokenizer (`minbpe`) and an agent loop (`learn-claude-code`) show you what the frameworks do for you.
- **Old is not the same as outdated.** Several of the best lectures here have had no commits for two years because the ideas they teach don't change. API and tooling courses are different: there, check the last push first.

## The stages at a glance

| Stage | Question it answers | Material in your stars |
|---|---|---|
| **ML & deep-learning foundations** | How does a machine learn anything at all? | `ML-For-Beginners`, `AI-For-Beginners`, `annotated_deep_learning_paper_implementations`, `PythonDataScienceHandbook`, `nn-zero-to-hero`, `micrograd` |
| **How LLMs work, from scratch** | What happens inside a language model? | `LLMs-from-scratch`, `llm-course`, `nanoGPT`, `nanochat`, `llm.c`, `Hands-On-Large-Language-Models`, `train-llm-from-scratch`, `minbpe`, `build-nanogpt` |
| **Building with LLMs** | How do I make something useful with one? | `generative-ai-for-beginners`, `ai-engineering-from-scratch`, `Prompt-Engineering-Guide`, `openai-cookbook`, `ai-engineering-hub`, `RAG_Techniques`, `llm-zoomcamp` |
| **Agents** | How do I let a model use tools and act? | `hello-agents`, `ai-agents-for-beginners`, `learn-claude-code`, `agents-course`, `GenAI_Agents`, `all-agentic-architectures` |
| **Working with coding agents** | How do I work well with an agent that writes code? | `claude-howto`, `claude-code-guide` |
| **Production, MLOps & systems** | How do I keep it running for real users? | `Made-With-ML`, `data-engineering-zoomcamp`, `cs249r_book`, `agents-towards-production`, `mlops-zoomcamp` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Repo | Stage | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | Building with LLMs | Jupyter Notebook | MIT | 126,146 (▲375) | Classic | 65 | very active | 4d ago | 3.5y | 6 |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | How LLMs work, from scratch | Jupyter Notebook | NOASSERTION | 110,648 (▲329) | Classic | 65 | very active | 1d ago | 3.4y | 19 |
| [microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners) | ML & deep-learning foundations | Jupyter Notebook | MIT | 93,089 (▲148) | Classic | 64 | very active | 6d ago | 5.8y | 13 |
| [datawhalechina/hello-agents](https://github.com/datawhalechina/hello-agents) | Agents | Python | NOASSERTION | 91,246 (▲802) | Hot | 62 | very active | 12d ago | 1.3y | 18 |
| [mlabonne/llm-course](https://github.com/mlabonne/llm-course) | How LLMs work, from scratch | — | Apache-2.0 | 86,018 (▲122) | Declining | 6 | stale | 10mo ago | 3.5y | 0 |
| [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | Building with LLMs | Python | MIT | 84,461 (▲658) | Hot | 79 | very active | 2d ago | 9mo | 7 |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | Agents | Jupyter Notebook | MIT | 84,267 (▲526) | Mature | 64 | very active | 9d ago | 2.1y | 6 |
| [shareAI-lab/learn-claude-code](https://github.com/shareAI-lab/learn-claude-code) | Agents | Python | MIT | 82,124 (▲240) | Mature | 68 | active | 1mo ago | 1.5y | 16 |
| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | Building with LLMs | MDX | MIT | 81,060 (▲109) | Declining | 9 | stale | 9mo ago | 4.0y | 0 |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | Building with LLMs | Python | MIT | 78,798 (▲186) | Classic | 70 | very active | 0d ago | 4.8y | 9 |
| [microsoft/AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners) | ML & deep-learning foundations | Jupyter Notebook | MIT | 72,292 (▲185) | Classic | 63 | very active | 5d ago | 5.8y | 7 |
| [labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations) | ML & deep-learning foundations | Python | MIT | 67,867 (▲1) | Mature | 43 | active | 1mo ago | 6.3y | 2 |
| [karpathy/nanoGPT](https://github.com/karpathy/nanoGPT) | How LLMs work, from scratch | Python | MIT | 65,997 (▲220) | Abandoned | 3 | stale | 1.1y ago | 4.0y | 0 |
| [karpathy/nanochat](https://github.com/karpathy/nanochat) | How LLMs work, from scratch | Python | MIT | 61,619 (▲169) | Declining | 29 | slowing | 3mo ago | 1.2y | 0 |
| [jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook) | ML & deep-learning foundations | Jupyter Notebook | MIT | 50,644 (▲35) | Abandoned | 4 | stale | 2.5y ago | 10.4y | 0 |
| [GokuMohandas/Made-With-ML](https://github.com/GokuMohandas/Made-With-ML) | Production, MLOps & systems | Jupyter Notebook | MIT | 50,510 (▲38) | Declining | 15 | stale | 9mo ago | 8.2y | 0 |
| [luongnv89/claude-howto](https://github.com/luongnv89/claude-howto) | Working with coding agents | Python | MIT | 48,171 (▲92) | Hot | 72 | very active | 2d ago | 1.1y | 10 |
| [DataTalksClub/data-engineering-zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp) | Production, MLOps & systems | Jupyter Notebook | — | 47,642 (▲91) | Classic | 58 | very active | 1d ago | 5.2y | 3 |
| [patchy631/ai-engineering-hub](https://github.com/patchy631/ai-engineering-hub) | Building with LLMs | Jupyter Notebook | MIT | 42,543 (▲63) | Mature | 44 | active | 1mo ago | 2.2y | 3 |
| [huggingface/agents-course](https://github.com/huggingface/agents-course) | Agents | MDX | Apache-2.0 | 37,302 (▲425) | Mature | 44 | active | 28d ago | 1.9y | 4 |
| [karpathy/llm.c](https://github.com/karpathy/llm.c) | How LLMs work, from scratch | Cuda | MIT | 31,800 (▲42) | Abandoned | 4 | stale | 1.5y ago | 2.7y | 0 |
| [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) | Building with LLMs | Jupyter Notebook | NOASSERTION | 30,908 (▲103) | Mature | 54 | active | 1mo ago | 2.5y | 1 |
| [HandsOnLLM/Hands-On-Large-Language-Models](https://github.com/HandsOnLLM/Hands-On-Large-Language-Models) | How LLMs work, from scratch | Jupyter Notebook | Apache-2.0 | 30,786 (▲78) | Mature | 42 | active | 4d ago | 2.5y | 1 |
| [harvard-edge/cs249r_book](https://github.com/harvard-edge/cs249r_book) | Production, MLOps & systems | Python | NOASSERTION | 30,738 (▲154) | Classic | 80 | very active | 0d ago | 3.3y | 2 |
| [karpathy/nn-zero-to-hero](https://github.com/karpathy/nn-zero-to-hero) | ML & deep-learning foundations | Jupyter Notebook | MIT | 26,808 (▲175) | Abandoned | 3 | stale | 2.4y ago | 4.3y | 0 |
| [NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents) | Agents | Jupyter Notebook | NOASSERTION | 25,413 (▲67) | Mature | 52 | active | 1mo ago | 2.3y | 1 |
| [NirDiamant/agents-towards-production](https://github.com/NirDiamant/agents-towards-production) | Production, MLOps & systems | Jupyter Notebook | NOASSERTION | 22,197 (▲62) | Mature | 53 | active | 1mo ago | 1.5y | 1 |
| [karpathy/micrograd](https://github.com/karpathy/micrograd) | ML & deep-learning foundations | Jupyter Notebook | MIT | 19,585 (▲117) | Mature | 21 | slowing | 4mo ago | 6.7y | 0 |
| [DataTalksClub/mlops-zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | Production, MLOps & systems | Jupyter Notebook | — | 15,694 (▲10) | Mature | 53 | active | 1d ago | 5.2y | 1 |
| [FareedKhan-dev/train-llm-from-scratch](https://github.com/FareedKhan-dev/train-llm-from-scratch) | How LLMs work, from scratch | Python | MIT | 13,936 (▲467) | Mature | 62 | active | 1mo ago | 2.0y | 2 |
| [karpathy/minbpe](https://github.com/karpathy/minbpe) | How LLMs work, from scratch | Python | MIT | 11,165 (▲11) | Abandoned | 3 | stale | 2.5y ago | 2.9y | 0 |
| [DataTalksClub/llm-zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp) | Building with LLMs | Jupyter Notebook | — | 8,006 (▲45) | Mature | 52 | active | 1d ago | 2.8y | 3 |
| [karpathy/build-nanogpt](https://github.com/karpathy/build-nanogpt) | How LLMs work, from scratch | Python | — | 5,700 (▲4) | Abandoned | 3 | stale | 2.4y ago | 2.6y | 0 |
| [FareedKhan-dev/all-agentic-architectures](https://github.com/FareedKhan-dev/all-agentic-architectures) | Agents | Jupyter Notebook | MIT | 4,816 (▲11) | Hot | 58 | active | 1mo ago | 1.3y | 4 |
| [zebbern/claude-code-guide](https://github.com/zebbern/claude-code-guide) | Working with coding agents | Python | MIT | 4,766 (▲11) | Mature | 56 | very active | 4d ago | 1.5y | 2 |

## Learning paths: where to start for which goal

Start with the first pick. The second and third are next steps or alternatives, as the notes say. Rows with fewer than three good options show a dash.

| Goal | 🥇 First pick | 🥈 Second | 🥉 Third | Advice |
|---|---|---|---|---|
| **Total beginner: what is AI and ML?** | `AI-For-Beginners`: broad, gentle overview | `ML-For-Beginners`: classic ML, hands-on | `generative-ai-for-beginners`: then modern GenAI | Do the exercises; reading lessons without running code doesn't stick. |
| **Understand neural networks from first principles** | `micrograd`: backprop in 100 lines | `nn-zero-to-hero`: the full video course | `annotated_deep_learning_paper_implementations`: papers next to code | Rewrite micrograd yourself without looking; that's the test. |
| **Understand how an LLM works inside** | `LLMs-from-scratch`: the structured book path | `build-nanogpt`: the 4-hour lecture | `minbpe`: don't skip tokenization | Pick one of the first two and finish it; they cover the same ground. |
| **Train a small LLM end to end** | `nanochat`: full pipeline, under $100 of GPU | `train-llm-from-scratch`: simpler, step by step | `llm.c`: if you want to see the raw C/CUDA | Rent the GPU by the hour; a small run teaches more than a big one you never start. |
| **Build apps on LLM APIs** | `generative-ai-for-beginners`: patterns + safety | `openai-cookbook`: copyable examples | `llm-zoomcamp`: a guided cohort with homework | Learn evaluation early; it's what separates demos from products. |
| **Get good at RAG** | `RAG_Techniques`: every technique as a notebook | `ai-engineering-hub`: end-to-end projects | `llm-zoomcamp`: search + evaluation fundamentals | Measure retrieval quality before tuning generation. |
| **Build your first agents** | `ai-agents-for-beginners`: structured lessons | `agents-course`: hands-on, with certificate | `hello-agents`: first principles (Chinese + English) | Start with one tool and one loop; multi-agent setups come later. |
| **Learn agent design patterns in depth** | `all-agentic-architectures`: 35 architectures side by side | `GenAI_Agents`: 50+ implementations | `agents-towards-production`: what changes in production | Compare patterns on the same task; most differences only show under failure. |
| **Understand how coding agents work** | `learn-claude-code`: build a nano Claude Code yourself | — | — | Once you've built the loop, prompts and tool design stop being magic. |
| **Use Claude Code well, day to day** | `claude-howto`: visual, example-driven | `claude-code-guide`: commands, skills, workflows | — | Then read the *Claude Code Superpowers* and *Agent Skills* guides on this site. |
| **A structured LLM curriculum to follow for months** | `llm-course`: scientist + engineer tracks | `ai-engineering-from-scratch`: learn, build, ship | `Hands-On-Large-Language-Models`: book-length, visual | Pick one and finish it; switching curricula is the common failure. |
| **Ship ML to production** | `Made-With-ML`: the full production lifecycle | `mlops-zoomcamp`: MLOps tooling, self-paced | `cs249r_book`: the systems textbook | Most production work is data and monitoring, not models. |

## By stage

### ML & deep-learning foundations

_Classic machine learning, neural networks and the Python tools around them. You need some Python; the maths can be learned along the way._

- **[microsoft/ML-For-Beginners](https://github.com/microsoft/ML-For-Beginners)** · 93,089★ · Jupyter Notebook · Classic  
  12 weeks, 26 lessons of classic machine learning (regression, classification, clustering) with quizzes.  
  <sub>topics: ml, data-science, machine-learning, machine-learning-algorithms, machinelearning, python, machinelearning-python, scikit-learn</sub>
- **[microsoft/AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners)** · 72,292★ · Jupyter Notebook · Classic  
  Microsoft's 12-week, 24-lesson tour of AI: neural nets, vision, NLP, with notebooks. A gentle start.  
  <sub>topics: deep-learning, artificial-intelligence, machine-learning, ai, computer-vision, nlp, cnn, rnn</sub>
- **[labmlai/annotated_deep_learning_paper_implementations](https://github.com/labmlai/annotated_deep_learning_paper_implementations)** · 67,867★ · Python · Mature  
  60+ deep-learning papers implemented in PyTorch with side-by-side notes — read a paper and its code together.  
  <sub>topics: deep-learning, deep-learning-tutorial, pytorch, gan, transformers, reinforcement-learning, optimizers, neural-networks</sub>
- **[jakevdp/PythonDataScienceHandbook](https://github.com/jakevdp/PythonDataScienceHandbook)** · 50,644★ · Jupyter Notebook · Abandoned  
  The full Python Data Science Handbook (NumPy, pandas, Matplotlib, scikit-learn) as notebooks.  
  <sub>topics: scikit-learn, numpy, python, jupyter-notebook, matplotlib, pandas</sub>
- **[karpathy/nn-zero-to-hero](https://github.com/karpathy/nn-zero-to-hero)** · 26,808★ · Jupyter Notebook · Abandoned  
  Karpathy's video course from backprop to GPT, eight lectures with the code from each. Quiet since 2024, and the ideas haven't aged.  
  <sub>topics: —</sub>
- **[karpathy/micrograd](https://github.com/karpathy/micrograd)** · 19,585★ · Jupyter Notebook · Mature  
  A tiny autograd engine in ~100 lines: the clearest way to see how backpropagation really works.  
  <sub>topics: —</sub>

### How LLMs work, from scratch

_Tokenizers, attention, pretraining and fine-tuning, built by hand in readable code._

- **[rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch)** · 110,648★ · Jupyter Notebook · Classic  
  Build a GPT-like model in PyTorch step by step — tokenizer, attention, pretraining, fine-tuning. The book's code.  
  <sub>topics: gpt, large-language-models, llm, python, pytorch, ai, artificial-intelligence, language-model</sub>
- **[mlabonne/llm-course](https://github.com/mlabonne/llm-course)** · 86,018★ · — · Declining  
  Roadmaps and Colab notebooks covering LLM fundamentals, the LLM scientist and the LLM engineer tracks.  
  <sub>topics: course, llm, machine-learning, roadmap, large-language-models</sub>
- **[karpathy/nanoGPT](https://github.com/karpathy/nanoGPT)** · 65,997★ · Python · Abandoned  
  Compact GPT training code, widely read and forked. Its author now calls it deprecated and points to nanochat.  
  <sub>topics: —</sub>
- **[karpathy/nanochat](https://github.com/karpathy/nanochat)** · 61,619★ · Python · Declining  
  A full ChatGPT-style pipeline (tokenizer, pretraining, fine-tuning, RL, chat). The README puts a GPT-2-level run at about $48 of GPU time.  
  <sub>topics: —</sub>
- **[karpathy/llm.c](https://github.com/karpathy/llm.c)** · 31,800★ · Cuda · Abandoned  
  LLM training in raw C/CUDA: what the frameworks do for you, made visible.  
  <sub>topics: —</sub>
- **[HandsOnLLM/Hands-On-Large-Language-Models](https://github.com/HandsOnLLM/Hands-On-Large-Language-Models)** · 30,786★ · Jupyter Notebook · Mature  
  Code for the O'Reilly book *Hands-On Large Language Models* — visual, practical explanations.  
  <sub>topics: artificial-intelligence, book, large-language-models, llm, llms, oreilly, oreilly-books</sub>
- **[FareedKhan-dev/train-llm-from-scratch](https://github.com/FareedKhan-dev/train-llm-from-scratch)** · 13,936★ · Python · Mature  
  Train a small LLM end to end, from downloading data to generating text.  
  <sub>topics: gemini, large-language-models, llm, openai, training, transformers</sub>
- **[karpathy/minbpe](https://github.com/karpathy/minbpe)** · 11,165★ · Python · Abandoned  
  Minimal, clean Byte-Pair-Encoding tokenizer — the piece of LLMs most people skip and later regret.  
  <sub>topics: —</sub>
- **[karpathy/build-nanogpt](https://github.com/karpathy/build-nanogpt)** · 5,700★ · Python · Abandoned  
  Video + code lecture reproducing GPT-2 (124M) from an empty file.  
  <sub>topics: —</sub>

### Building with LLMs

_Prompting, retrieval, evaluation and app patterns on top of models someone else trained._

- **[microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners)** · 126,146★ · Jupyter Notebook · Classic  
  21 lessons on building with generative AI: prompting, RAG, function calling, safety, app patterns.  
  <sub>topics: ai, chatgpt, dall-e, generativeai, gpt, azure, generative-ai, llms</sub>
- **[rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch)** · 84,461★ · Python · Hot  
  A long-form 'learn it, build it, ship it' AI-engineering curriculum.  
  <sub>topics: agents, ai, ai-agents, ai-engineering, computer-vision, course, deep-learning, from-scratch</sub>
- **[dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide)** · 81,060★ · MDX · Declining  
  The broad prompt-engineering reference: techniques, papers, notebooks.  
  <sub>topics: deep-learning, prompt-engineering, openai, chatgpt, language-model, generative-ai, agents, ai-agents</sub>
- **[openai/openai-cookbook](https://github.com/openai/openai-cookbook)** · 78,798★ · Python · Classic  
  Official examples and guides for the OpenAI API; most patterns transfer to other providers.  
  <sub>topics: openai, chatgpt, openai-api</sub>
- **[patchy631/ai-engineering-hub](https://github.com/patchy631/ai-engineering-hub)** · 42,543★ · Jupyter Notebook · Mature  
  In-depth tutorials on LLMs, RAG and real-world agent applications.  
  <sub>topics: agents, ai, llms, machine-learning, mcp, rag</sub>
- **[NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques)** · 30,908★ · Jupyter Notebook · Mature  
  Advanced RAG techniques, each as a runnable notebook — chunking, reranking, query rewriting, graph RAG.  
  <sub>topics: rag, tutorials, langchain, llama-index, llms, python, ai, llm</sub>
- **[DataTalksClub/llm-zoomcamp](https://github.com/DataTalksClub/llm-zoomcamp)** · 8,006★ · Jupyter Notebook · Mature  
  Free 10-week course on real-world LLM applications: RAG, search, evaluation, monitoring.  
  <sub>topics: —</sub>

### Agents

_From one tool in a loop to multi-agent designs, including how a coding agent is built._

- **[datawhalechina/hello-agents](https://github.com/datawhalechina/hello-agents)** · 91,246★ · Python · Hot  
  Build agents from first principles to practice. Written in Chinese, with an English version in the repo.  
  <sub>topics: agent, tutorial, llm, rag</sub>
- **[microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)** · 84,267★ · Jupyter Notebook · Mature  
  18 lessons to start building AI agents: tools, planning, memory, multi-agent, production.  
  <sub>topics: agentic-ai, agentic-framework, agentic-rag, ai-agents, ai-agents-framework, autogen, generative-ai, semantic-kernel</sub>
- **[shareAI-lab/learn-claude-code](https://github.com/shareAI-lab/learn-claude-code)** · 82,124★ · Python · Mature  
  Build a nano Claude-Code-like agent harness yourself — 'bash is all you need'.  
  <sub>topics: agent, claude-code, teaching, agent-development, ai-agent, claude, educational, llm</sub>
- **[huggingface/agents-course](https://github.com/huggingface/agents-course)** · 37,302★ · MDX · Mature  
  Hugging Face's free agents course with certification, using smolagents, LangGraph and LlamaIndex.  
  <sub>topics: agentic-ai, agents, course, huggingface, langchain, llamaindex, smolagents</sub>
- **[NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents)** · 25,413★ · Jupyter Notebook · Mature  
  50+ agent tutorials and implementations, from simple to advanced.  
  <sub>topics: agents, genai, tutorials, langchain, langgraph, ai, llms, openai</sub>
- **[FareedKhan-dev/all-agentic-architectures](https://github.com/FareedKhan-dev/all-agentic-architectures)** · 4,816★ · Jupyter Notebook · Hot  
  35 agent architectures (Reflexion, LATS, GraphRAG, MemGPT, Voyager…) implemented side by side.  
  <sub>topics: agentic-ai, ai-agents, langchain, langgraph, langsmith, llm</sub>

### Working with coding agents

_Using Claude Code day to day. A short list, because the *Claude Code Superpowers* and *Agent Skills* guides go deeper._

- **[luongnv89/claude-howto](https://github.com/luongnv89/claude-howto)** · 48,171★ · Python · Hot  
  Visual, example-driven guide to Claude Code from basics to advanced workflows.  
  <sub>topics: claude-code, guide, tutorial</sub>
- **[zebbern/claude-code-guide](https://github.com/zebbern/claude-code-guide)** · 4,766★ · Python · Mature  
  Claude Code setup, commands, workflows, agents and skills in one guide.  
  <sub>topics: ai, ai-agent, ai-agent-tools, claude, claude-ai, claude-api, claude-code, claude-code-communication</sub>

### Production, MLOps & systems

_Data pipelines, deployment, monitoring and the systems underneath._

- **[GokuMohandas/Made-With-ML](https://github.com/GokuMohandas/Made-With-ML)** · 50,510★ · Jupyter Notebook · Declining  
  Develop, deploy and iterate on production ML: design, data, training, serving, testing, CI/CD.  
  <sub>topics: machine-learning, deep-learning, pytorch, natural-language-processing, data-science, python, mlops, data-engineering</sub>
- **[DataTalksClub/data-engineering-zoomcamp](https://github.com/DataTalksClub/data-engineering-zoomcamp)** · 47,642★ · Jupyter Notebook · Classic  
  Free 9-week data-engineering course: the pipelines every ML system stands on.  
  <sub>topics: data-engineering, kafka, spark, dbt, docker, kestra, course, free</sub>
- **[harvard-edge/cs249r_book](https://github.com/harvard-edge/cs249r_book)** · 30,738★ · Python · Classic  
  Harvard's *Machine Learning Systems* textbook: foundations, scaling, agentic and physical AI.  
  <sub>topics: artificial-intelligence, cloud-ml, computer-systems, courseware, deep-learning, edge-machine-learning, embedded-ml, machine-learning</sub>
- **[NirDiamant/agents-towards-production](https://github.com/NirDiamant/agents-towards-production)** · 22,197★ · Jupyter Notebook · Mature  
  Code-first tutorials for production-grade GenAI agents: memory, tools, security, deployment, evaluation.  
  <sub>topics: agent, agent-framework, agents, ai-agents, genai, generative-ai, llm, llms</sub>
- **[DataTalksClub/mlops-zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)** · 15,694★ · Jupyter Notebook · Mature  
  Free 9-week MLOps course: experiment tracking, orchestration, deployment, monitoring. Self-paced; no live cohort in 2026.  
  <sub>topics: machine-learning, mlops, model-deployment, model-monitoring, workflow-orchestration</sub>

## Spotlight: the from-scratch ladder

Four small repos by Andrej Karpathy take you from one derivative to a model you can chat with.

| Step | Repo | What you build | What you understand afterwards |
|---|---|---|---|
| 1 | `micrograd` | An autograd engine in about 100 lines | How a network learns: backpropagation is the chain rule, applied many times |
| 2 | `minbpe` | A tokenizer, up to matching GPT-4's | What a model actually reads, and why it struggles with spelling |
| 3 | `build-nanogpt` | GPT-2 (124M) from an empty file | Attention and the training loop. About 1 hour and $10 of cloud GPU |
| 4 | `nanochat` | The whole pipeline, ending in a chat | What turns a text predictor into an assistant. About 2 hours and $48 on an 8×H100 node |

- **How to climb it:** watch or read a step, close it, then rebuild the core from memory. Steps 1 and 2 run on any laptop.
- **Where the videos are:** `nn-zero-to-hero` links the lectures for steps 1 and 2; `build-nanogpt` links its own. Its commit history was kept step by step, so read it commit by commit.
- **Prefer a book?** `LLMs-from-scratch` goes from tokenizer to fine-tuning at a steadier pace.
- **Don't start with `nanoGPT`:** its author marked it deprecated in November 2025 and points to `nanochat`.

## Graph analysis: how they relate

**Community clustering.** These 35 repos span **10 of the graph's 48 communities**.

- **Community 46** (7): `karpathy/micrograd`, `karpathy/nn-zero-to-hero`, `karpathy/build-nanogpt`, `karpathy/nanoGPT`, `karpathy/minbpe`, `karpathy/llm.c`, `karpathy/nanochat`
- **Community 14** (6): `labmlai/annotated_deep_learning_paper_implementations`, `rasbt/LLMs-from-scratch`, `DataTalksClub/llm-zoomcamp`, `GokuMohandas/Made-With-ML`, `DataTalksClub/mlops-zoomcamp`, `DataTalksClub/data-engineering-zoomcamp`
- **Community 10** (6): `NirDiamant/RAG_Techniques`, `datawhalechina/hello-agents`, `NirDiamant/GenAI_Agents`, `shareAI-lab/learn-claude-code`, `luongnv89/claude-howto`, `NirDiamant/agents-towards-production`
- **Community 8** (4): `microsoft/AI-For-Beginners`, `microsoft/ML-For-Beginners`, `microsoft/generative-ai-for-beginners`, `microsoft/ai-agents-for-beginners`
- **Community 2** (4): `FareedKhan-dev/train-llm-from-scratch`, `mlabonne/llm-course`, `HandsOnLLM/Hands-On-Large-Language-Models`, `FareedKhan-dev/all-agentic-architectures`
- **Community 33** (3): `jakevdp/PythonDataScienceHandbook`, `zebbern/claude-code-guide`, `harvard-edge/cs249r_book`
- **Community 9** (2): `openai/openai-cookbook`, `dair-ai/Prompt-Engineering-Guide`

**Centrality (PageRank in the full 3,472-repo graph):**

- `FareedKhan-dev/train-llm-from-scratch` — PageRank 0.0011
- `FareedKhan-dev/all-agentic-architectures` — PageRank 0.0011
- `microsoft/generative-ai-for-beginners` — PageRank 0.0009
- `NirDiamant/RAG_Techniques` — PageRank 0.0008
- `NirDiamant/GenAI_Agents` — PageRank 0.0008
- `NirDiamant/agents-towards-production` — PageRank 0.0007
- `microsoft/AI-For-Beginners` — PageRank 0.0007
- `microsoft/ai-agents-for-beginners` — PageRank 0.0006
- `datawhalechina/hello-agents` — PageRank 0.0006
- `karpathy/minbpe` — PageRank 0.0006

**Direct links between repos in this report** (top similarity edges):

- `NirDiamant/agents-towards-production` ⇄ `NirDiamant/GenAI_Agents` (w=3.070) — topics: agents, ai-agents, genai, generative-ai; authors: NirDiamant
- `NirDiamant/RAG_Techniques` ⇄ `NirDiamant/GenAI_Agents` (w=2.920) — topics: rag, tutorials, langchain, llms; authors: NirDiamant
- `NirDiamant/agents-towards-production` ⇄ `NirDiamant/RAG_Techniques` (w=2.744) — topics: generative-ai, llm, llms, tutorials; authors: NirDiamant
- `microsoft/generative-ai-for-beginners` ⇄ `microsoft/ai-agents-for-beginners` (w=1.592) — topics: generative-ai; authors: skytin1004, leestott, dependabot[bot]
- `microsoft/ML-For-Beginners` ⇄ `microsoft/ai-agents-for-beginners` (w=1.264) — authors: leestott, skytin1004, dependabot[bot]
- `microsoft/generative-ai-for-beginners` ⇄ `microsoft/AI-For-Beginners` (w=1.241) — topics: ai, microsoft-for-beginners; authors: skytin1004, leestott, dependabot[bot]
- `DataTalksClub/llm-zoomcamp` ⇄ `DataTalksClub/mlops-zoomcamp` (w=1.217) — authors: alexeygrigorev
- `DataTalksClub/data-engineering-zoomcamp` ⇄ `DataTalksClub/mlops-zoomcamp` (w=1.217) — authors: alexeygrigorev
- `microsoft/AI-For-Beginners` ⇄ `microsoft/ai-agents-for-beginners` (w=1.150) — authors: leestott, skytin1004, dependabot[bot]
- `microsoft/generative-ai-for-beginners` ⇄ `microsoft/ML-For-Beginners` (w=1.123) — topics: microsoft-for-beginners; authors: skytin1004, leestott, dependabot[bot]
- `microsoft/AI-For-Beginners` ⇄ `microsoft/ML-For-Beginners` (w=1.003) — topics: machine-learning, microsoft-for-beginners; authors: leestott, skytin1004, dependabot[bot]
- `DataTalksClub/llm-zoomcamp` ⇄ `DataTalksClub/data-engineering-zoomcamp` (w=0.950) — authors: alexeygrigorev
- `karpathy/minbpe` ⇄ `karpathy/build-nanogpt` (w=0.550)
- `karpathy/minbpe` ⇄ `karpathy/nanoGPT` (w=0.550)
- `karpathy/minbpe` ⇄ `karpathy/nanochat` (w=0.550)
- …and 11 more.

## Maintenance & risk signal

Read this table differently from a tool comparison. You don't deploy a course, so a single author or a quiet repo is rarely a problem; what matters is whether the content still holds. Bus factor = commit concentration (1 = one main author, 0 = no commits in 90 days).

| Repo | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| harvard-edge/cs249r_book | 80 | Classic | very active | 1 | 97% | 54 |
| rohitg00/ai-engineering-from-scratch | 79 | Hot | very active | 1 | 51% | 17 |
| luongnv89/claude-howto | 72 | Hot | very active | 1 | 75% | 11 |
| openai/openai-cookbook | 70 | Classic | very active | 2 | 47% | 0 |
| shareAI-lab/learn-claude-code | 68 | Mature | active | 8 | 12% | 0 |
| rasbt/LLMs-from-scratch | 65 | Classic | very active | 2 | 29% | 0 |
| microsoft/generative-ai-for-beginners | 65 | Classic | very active | 1 | 56% | 0 |
| microsoft/ML-For-Beginners | 64 | Classic | very active | 1 | 52% | 0 |
| microsoft/ai-agents-for-beginners | 64 | Mature | very active | 1 | 62% | 0 |
| microsoft/AI-For-Beginners | 63 | Classic | very active | 1 | 61% | 0 |
| FareedKhan-dev/train-llm-from-scratch | 62 | Mature | active | 1 | 99% | 1 |
| datawhalechina/hello-agents | 62 | Hot | very active | 1 | 52% | 3 |
| FareedKhan-dev/all-agentic-architectures | 58 | Hot | active | 1 | 84% | 2 |
| DataTalksClub/data-engineering-zoomcamp | 58 | Classic | very active | 1 | 91% | 0 |
| zebbern/claude-code-guide | 56 | Mature | very active | 1 | 93% | 0 |
| NirDiamant/RAG_Techniques | 54 | Mature | active | 1 | 100% | 2 |
| NirDiamant/agents-towards-production | 53 | Mature | active | 1 | 100% | 1 |
| DataTalksClub/mlops-zoomcamp | 53 | Mature | active | 1 | 100% | 0 |
| DataTalksClub/llm-zoomcamp | 52 | Mature | active | 1 | 89% | 0 |
| NirDiamant/GenAI_Agents | 52 | Mature | active | 1 | 100% | 1 |
| patchy631/ai-engineering-hub | 44 | Mature | active | 2 | 33% | 0 |
| huggingface/agents-course | 44 | Mature | active | 1 | 57% | 0 |
| labmlai/annotated_deep_learning_paper_implementations | 43 | Mature | active | 1 | 80% | 0 |
| HandsOnLLM/Hands-On-Large-Language-Models | 42 | Mature | active | 1 | 100% | 0 |
| karpathy/nanochat | 29 | Declining | slowing | 0 | — | 0 |
| karpathy/micrograd | 21 | Mature | slowing | 0 | — | 0 |
| GokuMohandas/Made-With-ML | 15 | Declining | stale | 0 | — | 1 |
| dair-ai/Prompt-Engineering-Guide | 9 | Declining | stale | 0 | — | 0 |
| mlabonne/llm-course | 6 | Declining | stale | 0 | — | 0 |
| jakevdp/PythonDataScienceHandbook | 4 | Abandoned | stale | 0 | — | 0 |
| karpathy/llm.c | 4 | Abandoned | stale | 0 | — | 0 |
| karpathy/nn-zero-to-hero | 3 | Abandoned | stale | 0 | — | 0 |
| karpathy/build-nanogpt | 3 | Abandoned | stale | 0 | — | 0 |
| karpathy/nanoGPT | 3 | Abandoned | stale | 0 | — | 0 |
| karpathy/minbpe | 3 | Abandoned | stale | 0 | — | 0 |

- **Finished, not broken:** `build-nanogpt` (2.4y since push), `llm.c` (1.5y since push), `micrograd` (4mo since push), `minbpe` (2.5y since push), `nn-zero-to-hero` (2.4y since push). The dataset may call these Declining or Abandoned because nobody commits any more. They teach ideas that don't change, so use them as they are and expect to pin an old library version now and then.
- **Still useful, but check the date:** `Made-With-ML` (9mo since push), `Prompt-Engineering-Guide` (9mo since push), `PythonDataScienceHandbook` (2.5y since push), `nanoGPT` (1.1y since push), `nanochat` (3mo since push), `llm-course` (10mo since push). Concepts hold; model names, prices, APIs and library versions may not.

## Which one should you use?

- **New to all of this:** `AI-For-Beginners`, then `generative-ai-for-beginners`.
- **A developer who wants to ship AI features:** `generative-ai-for-beginners`, then `llm-zoomcamp` for retrieval and evaluation, then `agents-towards-production`.
- **Curious how it works inside:** `micrograd`, then `LLMs-from-scratch` or the ladder above.
- **Here for agents:** `ai-agents-for-beginners`, then build your own loop with `learn-claude-code`.
- **Running ML at work:** `Made-With-ML` for the lifecycle, `data-engineering-zoomcamp` for the pipelines, `cs249r_book` as the reference on the shelf.

When you're ready to choose tools rather than courses, continue with the *RAG Tooling*, *LLM Evaluation Tooling* and *Ship & Operate It Yourself* guides on this site.

## Adjacent (deliberately not listed)

- **Developer-Y/cs-video-courses** (85,274★) — a huge index of university CS video courses — a starting point, not a path
- **prakhar1989/awesome-courses** (73,974★) — the same, for university CS courses; abandoned upstream
- **aishwaryanr/awesome-generative-ai-guide** (30,781★) — a GenAI link hub and interview prep list
- **multica-ai/andrej-karpathy-skills** (243,585★) — a CLAUDE.md derived from Karpathy's notes — agent configuration, not learning material
- **karpathy/autoresearch** (103,093★) — agents running research on nanochat training — a research project built on the course material
- **sebastianruder/NLP-progress** (22,948★) — state-of-the-art tracker for NLP tasks; abandoned, so the numbers are dated

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Scope**: material that teaches, meaning courses, books with code and repos written to be read. Link lists and tools are left out. Selected from the starred set by keyword scan plus manual curation. Nothing was starred for this report, and good courses that live outside GitHub are missing.
- **Learning paths** are judgement calls from each project's documentation, not measured learning outcomes. Stars measure popularity, not teaching quality.
- **Costs, course formats and deprecation notes** come from the projects' own READMEs, read 2026-12-07. GPU prices move; treat them as orders of magnitude.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Repos covered: 35 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
