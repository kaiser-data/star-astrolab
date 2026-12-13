# Browser Automation for AI Agents — Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,113 starred repos (snapshot `2026-12-12T23:32:31.551Z`), cross-referenced with the repo-similarity graph (3,113 nodes / 10,448 edges, 47 communities).
>
> Generated 2026-12-12 by `scripts/reports/browser_automation.py` (regenerate any time — no API cost).

![Top tools by stars](assets/browser-automation-top-tools.svg)

![Tools per category](assets/browser-automation-categories.svg)


## Executive summary

- **33 tools** in your stars (**1,335,921★** combined), in seven layers:
  - **Browser engine & driver** (4): `playwright`, `lightpanda`, `obscura`, `moli`
  - **Agent control layer (MCP / CLI)** (7): `chrome-devtools-mcp`, `agent-browser`, `playwright-mcp`, `OpenCLI`, `mcp-chrome`, `pinchtab`, `dev-browser`
  - **LLM browser agent** (7): `browser-use`, `stagehand`, `skyvern`, `browser-use/web-ui`, `BrowserOS`, `nanobrowser`, `magentic-ui`
  - **Computer use (beyond the browser)** (3): `cua`, `Agent-S`, `fara`
  - **Scraping & crawling for LLMs** (7): `firecrawl`, `Scrapling`, `crawl4ai`, `Scrapegraph-ai`, `crawlee`, `apify-mcp-server`, `anakin`
  - **Stealth & anti-bot** (2): `CloakBrowser`, `FlareSolverr`
  - **Testing & QA** (3): `cypress`, `shortest`, `testsprite-cli`
- **The big shift: agents read pages as structure, not pixels.** Playwright MCP, `agent-browser` and `dev-browser` hand the model an accessibility-tree snapshot with stable element refs. That is faster, cheaper and more deterministic than screenshot + vision, which is now the fallback for canvas-heavy or deceptive pages.
- **Pick the layer before the tool.** Driving a browser from a coding agent, letting an LLM pursue a goal on someone else's site, and feeding web pages into RAG are three different problems with different winners — see the task rankings.
- **Defaults:** `browser-use` for goal-driven browser agents, `firecrawl` for turning sites into LLM-ready text, and Playwright underneath almost everything.
- **New engines are arriving:** `lightpanda` (Zig), `obscura` and `moli` (Rust) rebuild the headless browser for agents instead of forking Chromium. Promising on speed and memory; compatibility is the open question.
- **Be careful with your own sessions and with other people's sites.** Agents in your logged-in browser act as you. Stealth and anti-bot tools are listed for completeness: use them only where automation is allowed.

## The layers at a glance

| Layer | Question it answers | Tools in your stars |
|---|---|---|
| **Browser engine & driver** | What renders the page? | `playwright`, `lightpanda`, `obscura`, `moli` |
| **Agent control layer (MCP / CLI)** | How does *my* agent drive a browser? | `chrome-devtools-mcp`, `agent-browser`, `playwright-mcp`, `OpenCLI`, `mcp-chrome`, `pinchtab`, `dev-browser` |
| **LLM browser agent** | Can an LLM pursue a goal on a site by itself? | `browser-use`, `stagehand`, `skyvern`, `browser-use/web-ui`, `BrowserOS`, `nanobrowser`, `magentic-ui` |
| **Computer use (beyond the browser)** | What if the task leaves the browser? | `cua`, `Agent-S`, `fara` |
| **Scraping & crawling for LLMs** | How do I get web content into my LLM? | `firecrawl`, `Scrapling`, `crawl4ai`, `Scrapegraph-ai`, `crawlee`, `apify-mcp-server`, `anakin` |
| **Stealth & anti-bot** | What if the site blocks automation? | `CloakBrowser`, `FlareSolverr` |
| **Testing & QA** | How do I test my own web app? | `cypress`, `shortest`, `testsprite-cli` |

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Layer | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | Scraping & crawling for LLMs | TypeScript | AGPL-3.0 | 219,763 (▲3,529) | Mature | 76 | very active | 1d ago | 2.7y | 13 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | LLM browser agent | Python | MIT | 123,322 (▲621) | Mature | 79 | very active | 1d ago | 2.1y | 5 |
| [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | Scraping & crawling for LLMs | Python | BSD-3-Clause | 109,176 (▲1,317) | Mature | 80 | very active | 0d ago | 2.2y | 22 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Browser engine & driver | TypeScript | Apache-2.0 | 102,397 (▲690) | Classic | 85 | very active | 1d ago | 7.1y | 13 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | Scraping & crawling for LLMs | Python | Apache-2.0 | 88,918 (▲463) | Mature | 78 | very active | 13d ago | 2.6y | 8 |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Agent control layer (MCP / CLI) | TypeScript | Apache-2.0 | 63,493 (▲3,131) | Hot | 90 | very active | 1d ago | 1.3y | 29 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Agent control layer (MCP / CLI) | Rust | Apache-2.0 | 56,175 (▲842) | Hot | 79 | very active | 1d ago | 11mo | 3 |
| [cypress-io/cypress](https://github.com/cypress-io/cypress) | Testing & QA | TypeScript | MIT | 51,060 (▼10) | Classic | 85 | very active | 0d ago | 11.8y | 12 |
| [lightpanda-io/browser](https://github.com/lightpanda-io/browser) | Browser engine & driver | Zig | AGPL-3.0 | 43,146 (▲276) | Classic | 79 | very active | 0d ago | 3.8y | 7 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Agent control layer (MCP / CLI) | TypeScript | Apache-2.0 | 40,959 (▲479) | Hot | 86 | very active | 1d ago | 1.7y | 8 |
| [h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura) | Browser engine & driver | Rust | Apache-2.0 | 40,704 (▲1,923) | Hot | 77 | very active | 2d ago | 8mo | 6 |
| [CloakHQ/CloakBrowser](https://github.com/CloakHQ/CloakBrowser) | Stealth & anti-bot | Python | MIT | 35,825 (▲464) | Hot | 75 | very active | 0d ago | 9mo | 14 |
| [trycua/cua](https://github.com/trycua/cua) | Computer use (beyond the browser) | Rust | MIT | 35,566 (▲1,545) | Hot | 76 | very active | 0d ago | 1.9y | 8 |
| [jackwener/OpenCLI](https://github.com/jackwener/OpenCLI) | Agent control layer (MCP / CLI) | JavaScript | Apache-2.0 | 33,244 (▲1,662) | Hot | 83 | very active | 3d ago | 9mo | 32 |
| [ScrapeGraphAI/Scrapegraph-ai](https://github.com/ScrapeGraphAI/Scrapegraph-ai) | Scraping & crawling for LLMs | Python | MIT | 33,130 (▲80) | Mature | 67 | slowing | 2mo ago | 2.9y | 4 |
| [apify/crawlee](https://github.com/apify/crawlee) | Scraping & crawling for LLMs | TypeScript | Apache-2.0 | 26,751 (▲94) | Classic | 89 | very active | 0d ago | 10.3y | 27 |
| [browserbase/stagehand](https://github.com/browserbase/stagehand) | LLM browser agent | TypeScript | MIT | 26,305 (▲66) | Mature | 82 | very active | 1d ago | 2.7y | 11 |
| [lexmount/moli](https://github.com/lexmount/moli) | Browser engine & driver | Rust | Apache-2.0 | 25,132 (▲275) | Rising | 76 | very active | 0d ago | 4mo | 2 |
| [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | LLM browser agent | Python | AGPL-3.0 | 23,661 (▲56) | Mature | 84 | very active | 0d ago | 2.8y | 4 |
| [apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) | Scraping & crawling for LLMs | TypeScript | MIT | 20,513 (▲1,356) | Hot | 82 | very active | 0d ago | 1.9y | 17 |
| [browser-use/web-ui](https://github.com/browser-use/web-ui) | LLM browser agent | Python | MIT | 16,694 (▲19) | Declining | 40 | active | 1d ago | 1.9y | 1 |
| [FlareSolverr/FlareSolverr](https://github.com/FlareSolverr/FlareSolverr) | Stealth & anti-bot | Python | MIT | 16,475 (▲88) | Mature | 56 | active | 1mo ago | 6.5y | 5 |
| [browseros-ai/BrowserOS](https://github.com/browseros-ai/BrowserOS) | LLM browser agent | Rust | AGPL-3.0 | 14,677 (▲110) | Hot | 84 | very active | 2d ago | 1.6y | 7 |
| [nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser) | LLM browser agent | TypeScript | Apache-2.0 | 14,540 (▲77) | Hot | 59 | very active | 8d ago | 2.0y | 3 |
| [simular-ai/Agent-S](https://github.com/simular-ai/Agent-S) | Computer use (beyond the browser) | Swift | Apache-2.0 | 13,169 (▲63) | Mature | 77 | very active | 0d ago | 2.2y | 3 |
| [hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome) | Agent control layer (MCP / CLI) | TypeScript | MIT | 12,580 (▲7) | Declining | 6 | stale | 11mo ago | 1.5y | 0 |
| [pinchtab/pinchtab](https://github.com/pinchtab/pinchtab) | Agent control layer (MCP / CLI) | Go | MIT | 10,648 (▲16) | Hot | 73 | very active | 1d ago | 10mo | 4 |
| [microsoft/magentic-ui](https://github.com/microsoft/magentic-ui) | LLM browser agent | Python | MIT | 10,137 (▲2) | Declining | 48 | active | 3d ago | 1.6y | 1 |
| [SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser) | Agent control layer (MCP / CLI) | TypeScript | MIT | 6,777 (▲13) | Declining | 59 | active | 1mo ago | 1.0y | 1 |
| [microsoft/fara](https://github.com/microsoft/fara) | Computer use (beyond the browser) | Python | MIT | 6,261 (▼2) | Declining | 27 | slowing | 2mo ago | 1.1y | 0 |
| [antiwork/shortest](https://github.com/antiwork/shortest) | Testing & QA | TypeScript | MIT | 5,713 (▲4) | Mature | 42 | active | 14d ago | 2.2y | 1 |
| [TestSprite/testsprite-cli](https://github.com/TestSprite/testsprite-cli) | Testing & QA | TypeScript | Apache-2.0 | 5,266 (▲18) | Hot | 99 | very active | 1d ago | 6mo | 39 |
| [Anakin-Inc/anakin](https://github.com/Anakin-Inc/anakin) | Scraping & crawling for LLMs | Go | AGPL-3.0 | 3,744 (▼10) | Declining | 27 | slowing | 3mo ago | 9mo | 0 |

## Task rankings: which tool for which job

Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a tool fits the job. Rows with fewer than three good options show a dash.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Let a coding agent (Claude Code, Codex) use a browser** | `playwright-mcp`: accessibility tree, deterministic, official | `agent-browser`: shell-native, compact snapshots, cheap in tokens | `dev-browser`: persistent pages via short scripts | Structured page snapshots beat screenshots on speed and token cost; use vision only when the DOM lies. |
| **Debug a web app you are building** | `chrome-devtools-mcp`: traces, network and console for the agent | `playwright-mcp`: reproduce the user flow | `playwright`: turn the fix into a regression test | Debugging needs DevTools data (network, perf), which plain automation servers don't expose. |
| **Automate a goal on sites you don't control ("book, fill, buy")** | `browser-use`: most-adopted agent loop, any model | `stagehand`: code for the stable steps, LLM for the rest | `skyvern`: workflow builder for repeated portal tasks | Hybrid (script + LLM) is more reliable than letting the model plan every click. |
| **Act inside your real, logged-in browser** | `OpenCLI`: your Chrome session, plus site adapters | `nanobrowser`: extension-based, multi-agent | `BrowserOS`: an agent-ready Chromium with your profile | Your cookies mean your accounts: give the agent a separate profile and confirm irreversible actions yourself. |
| **Turn websites into clean markdown for RAG** | `firecrawl`: most complete: crawl, scrape, extract, search | `crawl4ai`: fully open-source, self-hosted Python | `Scrapling`: adaptive selectors when layouts change | Respect robots.txt and terms of service; cache aggressively so you fetch each page once. |
| **Large crawls you run yourself** | `crawlee`: queues, retries, proxy rotation built in (Node) | `Scrapling`: Python, from one request to full crawls | `lightpanda`: a much lighter headless browser for JS pages | At scale the browser is the cost: render only pages that need JavaScript, fetch the rest over HTTP. |
| **One-off structured extraction by description** | `Scrapegraph-ai`: describe the fields, get JSON | `stagehand`: `extract` with a schema | `firecrawl`: extract endpoint | LLM extraction is slow and costly per page; fine for dozens of pages, not millions. |
| **Tasks that leave the browser (desktop apps, OS dialogs)** | `cua`: sandboxed VMs across macOS/Linux/Windows | `Agent-S`: open desktop agent framework | `fara`: small computer-use models | Run computer-use agents in a VM, never on your own desktop with your accounts. |
| **Ready-made scrapers for social, search and maps** | `apify-mcp-server`: thousands of maintained scrapers over MCP | — | — | Maintained scrapers beat hand-rolled ones on sites that change weekly; check each site's terms. |
| **Sites that block automation** | `CloakBrowser`: source-level fingerprint patches, Playwright drop-in | `Scrapling`: stealth fetchers built in | `FlareSolverr`: Cloudflare challenge only | Only on sites you are allowed to automate. Bypassing a block can break terms or law; ask the site for API access first. |
| **Fast, cheap headless rendering for agents** | `lightpanda`: Zig engine, vendor-reported 9× faster / 16× lighter | `obscura`: Rust + V8 with a CDP endpoint | `moli`: structure-first Rust browser | New engines are less compatible than Chromium; keep Playwright on Chromium as the fallback. |
| **End-to-end tests for your own app** | `playwright`: the default, with tracing and codegen | `cypress`: mature, great developer experience | `shortest`: tests written in plain English | Use AI to write and repair tests; keep the tests themselves deterministic. |

## By layer

### Browser engine & driver

_The browser itself. Chromium via Playwright is the safe default; the new agent-native engines trade compatibility for speed and memory._

- **[microsoft/playwright](https://github.com/microsoft/playwright)** · 102,397★ · TypeScript · Classic  
  The reference automation driver: Chromium, Firefox and WebKit from one API, auto-waiting, tracing. Most agent tools sit on top of it.  
  <sub>topics: playwright, testing, automation, webkit, firefox, e2e-testing, web, chrome</sub>
- **[lightpanda-io/browser](https://github.com/lightpanda-io/browser)** · 43,146★ · Zig · Classic  
  A new headless browser written in Zig, not a Chromium fork; claims ~9× faster and ~16× lighter than headless Chrome on crawls. CDP-compatible.  
  <sub>topics: browser, cdp, headless, playwright, puppeteer, zig, browser-automation, lightpanda</sub>
- **[h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura)** · 40,704★ · Rust · Hot  
  Rust headless engine with V8 and a CDP endpoint for Puppeteer/Playwright, aimed at scraping and agents; screenshots, screencasts, PDF export.  
  <sub>topics: antidetect, antidetect-browser, browser, browser-automation, cdp, headless, playwright, puppeteer</sub>
- **[lexmount/moli](https://github.com/lexmount/moli)** · 25,132★ · Rust · Rising  
  Rust headless browser for agents built 'structure first, pixels on demand' — serves the page as structure and renders only when asked.  
  <sub>topics: browser, rust, servo, browser-automation, playwright, ai-agents, ai-tools, cloud-browser</sub>

### Agent control layer (MCP / CLI)

_The interface between an agent and a browser: MCP servers, CLIs and skills. Most return a structured snapshot so the model acts on element refs, not pixels._

- **[ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)** · 63,493★ · TypeScript · Hot  
  Chrome DevTools for coding agents: performance traces, network, console and DOM — the debugging view of a page, over MCP.  
  <sub>topics: mcp-server, puppeteer, chrome-devtools, browser, chrome, debugging, devtools, mcp</sub>
- **[vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser)** · 56,175★ · Rust · Hot  
  Native Rust CLI: `snapshot` returns the page as compact text with element refs, then the agent acts one command at a time from the shell.  
  <sub>topics: —</sub>
- **[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)** · 40,959★ · TypeScript · Hot  
  Official Playwright MCP server: the agent acts on the accessibility tree, not screenshots — fast, deterministic, no vision model needed.  
  <sub>topics: mcp, playwright</sub>
- **[jackwener/OpenCLI](https://github.com/jackwener/OpenCLI)** · 33,244★ · JavaScript · Hot  
  Turns websites into deterministic CLIs via adapters, and runs browser automation on your logged-in Chrome; ships agent skills.  
  <sub>topics: ai-agent, ai-agents, ai-tools, cli, browser-automation, browser-use, playwright, agent-browser</sub>
- **[hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome)** · 12,580★ · TypeScript · Declining  
  Chrome-extension MCP server exposing your real, logged-in browser to an agent.  
  <sub>topics: —</sub>
- **[pinchtab/pinchtab](https://github.com/pinchtab/pinchtab)** · 10,648★ · Go · Hot  
  Small Go HTTP server/daemon giving agents token-efficient control of Chrome, with multi-instance orchestration and stealth options.  
  <sub>topics: browser-automation, cdp, golang, headless-chrome, orchestrator, stealth, web-scraping</sub>
- **[SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser)** · 6,777★ · TypeScript · Declining  
  Claude skill: the agent drives Chrome with short Puppeteer scripts; pages persist between calls, snapshots give stable element refs.  
  <sub>topics: claude-code, playwright, skills</sub>

### LLM browser agent

_Give it a goal; an LLM plans and performs the clicks. Powerful on sites you don't control, but slower and less predictable than a script._

- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 123,322★ · Python · Mature  
  The default open browser-agent library: an LLM reads the page and acts, Python-first, with a hosted cloud and an 'ultrafast' numbered-element mode.  
  <sub>topics: llm, ai-agents, ai-tools, browser-automation, python, browser-use, playwright, browser-agent</sub>
- **[browserbase/stagehand](https://github.com/browserbase/stagehand)** · 26,305★ · TypeScript · Mature  
  TypeScript SDK mixing code and natural language: `act`, `extract`, `observe` on top of Playwright, so you script the stable parts and let the LLM do the rest.  
  <sub>topics: agents, ai, playwright, ai-agents, browser-agent, browser-automation, cdp, cloud-browser</sub>
- **[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern)** · 23,661★ · Python · Mature  
  Workflow automation for browser tasks (forms, portals, procurement) using vision + LLMs, with a workflow builder.  
  <sub>topics: api, automation, browser, computer, gpt, llm, playwright, python</sub>
- **[browser-use/web-ui](https://github.com/browser-use/web-ui)** · 16,694★ · Python · Declining  
  Gradio web UI around browser-use for running an agent in a browser without code.  
  <sub>topics: ai-agent, browser-automation, browser-use-box, cloud-browser</sub>
- **[browseros-ai/BrowserOS](https://github.com/browseros-ai/BrowserOS)** · 14,677★ · Rust · Hot  
  A Chromium-based browser built for agents: connects Claude Code, Codex, Cursor and others to your logged-in sessions.  
  <sub>topics: browser, browseros, chromium, linux, macos, windows, agent, llm</sub>
- **[nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser)** · 14,540★ · TypeScript · Hot  
  Chrome extension running a multi-agent web automator inside your real, logged-in browser; bring your own model key.  
  <sub>topics: chrome-extension, agent, ai-agents, ai-tools, automation, browser-use, web-automation, manus</sub>
- **[microsoft/magentic-ui](https://github.com/microsoft/magentic-ui)** · 10,137★ · Python · Declining  
  Microsoft research prototype of a human-in-the-loop web agent that works across the browser and local files.  
  <sub>topics: agents, ai, ai-ux, autogen, browser-use, computer-use-agent, ui, cua</sub>

### Computer use (beyond the browser)

_Computer-use agents operate whole desktops. Needed when the task crosses apps; always run them in a sandboxed VM._

- **[trycua/cua](https://github.com/trycua/cua)** · 35,566★ · Rust · Hot  
  Open infrastructure for computer-use agents: cross-OS sandboxes (macOS/Linux/Windows VMs), drivers and benchmarks.  
  <sub>topics: apple, cua, lume, macos, virtualization, virtualization-framework, swift, ai-agent</sub>
- **[simular-ai/Agent-S](https://github.com/simular-ai/Agent-S)** · 13,169★ · Swift · Mature  
  Open computer-use agent framework that operates whole desktops through screenshots and actions.  
  <sub>topics: agent-computer-interface, ai-agents, computer-automation, gui-agents, memory, mllm, planning, retrieval-augmented-generation</sub>
- **[microsoft/fara](https://github.com/microsoft/fara)** · 6,261★ · Python · Declining  
  Microsoft's small computer-use agent models (Fara) for acting on screens directly.  
  <sub>topics: agent, browser-use, computer-use, computer-use-agent, cua</sub>

### Scraping & crawling for LLMs

_Getting web content into LLMs: crawl, render if needed, convert to markdown or JSON. The workhorse layer behind RAG and research agents._

- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)** · 219,763★ · TypeScript · Mature  
  Turn websites into LLM-ready markdown/JSON: crawl, scrape, search and extract via API or self-hosted; the most-adopted option.  
  <sub>topics: ai, crawler, markdown, scraper, html-to-markdown, llm, scraping, web-crawler</sub>
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** · 109,176★ · Python · Mature  
  Python scraping framework from single requests to full crawls, with adaptive selectors that survive site changes and built-in stealth fetchers.  
  <sub>topics: crawler, crawling, crawling-python, playwright, python, scraping, selectors, stealth</sub>
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** · 88,918★ · Python · Mature  
  Open-source, LLM-friendly crawler and scraper in Python: async, markdown output, extraction strategies; also a hosted API.  
  <sub>topics: ai, ai-agents, crawler, data-extraction, llm, markdown, mcp, open-source</sub>
- **[ScrapeGraphAI/Scrapegraph-ai](https://github.com/ScrapeGraphAI/Scrapegraph-ai)** · 33,130★ · Python · Mature  
  Describe what you want, an LLM builds the scraping pipeline as a graph; good for one-off structured extraction.  
  <sub>topics: scraping, scraping-python, llm, web-crawler, web-scraping, ai-scraping, crawler, markdown</sub>
- **[apify/crawlee](https://github.com/apify/crawlee)** · 26,751★ · TypeScript · Classic  
  Node.js crawling and browser-automation library (Playwright/Puppeteer/HTTP) with queues, retries, proxy rotation and storage.  
  <sub>topics: web-scraping, web-crawling, npm, headless-chrome, puppeteer, automation, apify, scraping</sub>
- **[apify/apify-mcp-server](https://github.com/apify/apify-mcp-server)** · 20,513★ · TypeScript · Hot  
  MCP server exposing Apify's thousands of ready-made scrapers (social media, search, maps) to agents.  
  <sub>topics: agents, ai, mcp, mcp-server</sub>
- **[Anakin-Inc/anakin](https://github.com/Anakin-Inc/anakin)** · 3,744★ · Go · Declining  
  Open-source scraping API that turns pages into markdown or structured JSON, with anti-detection.  
  <sub>topics: ai, anti-detect, golang, markdown, open-source, playwright, scraper, self-hosted</sub>

### Stealth & anti-bot

_Tools that make automation look like a person. Legitimate for testing your own defences or allowed automation; check terms before using them anywhere else._

- **[CloakHQ/CloakBrowser](https://github.com/CloakHQ/CloakBrowser)** · 35,825★ · Python · Hot  
  Chromium with fingerprints patched at the C++ source level and `humanize` input; a drop-in Playwright/Puppeteer replacement that passes common bot checks.  
  <sub>topics: anti-detect, bot-detection, browser-automation, chromium, cloudflare, fingerprint, playwright, recaptcha</sub>
- **[FlareSolverr/FlareSolverr](https://github.com/FlareSolverr/FlareSolverr)** · 16,475★ · Python · Mature  
  Proxy server that solves Cloudflare's browser challenge with a real browser and hands back the cookies.  
  <sub>topics: puppeteer, cloudflare, proxy, chrome, chromium, docker, server, api</sub>

### Testing & QA

_Testing your own app. AI helps write and repair tests; deterministic runners still execute them._

- **[cypress-io/cypress](https://github.com/cypress-io/cypress)** · 51,060★ · TypeScript · Classic  
  Established end-to-end testing for anything in a browser; the incumbent the AI test tools are compared against.  
  <sub>topics: cypress, end-to-end-testing, component-testing, testing-framework, ai-testing, automated-testing, automation, browser-automation</sub>
- **[antiwork/shortest](https://github.com/antiwork/shortest)** · 5,713★ · TypeScript · Mature  
  QA tests written in natural language and executed by an AI agent on Playwright.  
  <sub>topics: anthropic, automation, chromium, e2e-testing, e2e-tests, end-to-end-testing, javascript, nextjs</sub>
- **[TestSprite/testsprite-cli](https://github.com/TestSprite/testsprite-cli)** · 5,266★ · TypeScript · Hot  
  AI-generated and AI-run automated tests from the terminal (the CLI for TestSprite's hosted service).  
  <sub>topics: ai, cli, e2e-testing, playwright, qa, test-automation, testing</sub>

## Spotlight: snapshots, not screenshots

How an agent *sees* the page decides cost and reliability more than which model drives it:

- **Accessibility-tree snapshot** (`playwright-mcp`, `agent-browser`, `dev-browser`): the page as a compact list of roles, names and refs. A few thousand tokens, no vision model, and the same ref clicks the same element every time.
- **Numbered elements** (`browser-use` ultrafast mode): interactive elements get indices the model picks from. Very fast; depends on good element detection.
- **Screenshots + vision** (`skyvern`, computer-use agents): works on canvas, PDFs and anything without a usable DOM, but costs more tokens and misclicks more.
- **Rule of thumb:** start with snapshots, add vision only for the pages where the DOM doesn't describe what the user sees.

## Graph analysis: how they relate

**Community clustering.** These 33 tools span **10 of the graph's 47 communities**.

- **Community 31** (11): `lightpanda-io/browser`, `h4ckf0r0day/obscura`, `lexmount/moli`, `jackwener/OpenCLI`, `browser-use/browser-use`, `browserbase/stagehand`, `nanobrowser/nanobrowser`, `browser-use/web-ui`, `trycua/cua`, `CloakHQ/CloakBrowser`, `FlareSolverr/FlareSolverr`
- **Community 2** (8): `microsoft/playwright`, `microsoft/playwright-mcp`, `microsoft/magentic-ui`, `simular-ai/Agent-S`, `microsoft/fara`, `cypress-io/cypress`, `antiwork/shortest`, `TestSprite/testsprite-cli`
- **Community 9** (5): `firecrawl/firecrawl`, `unclecode/crawl4ai`, `D4Vinci/Scrapling`, `ScrapeGraphAI/Scrapegraph-ai`, `Anakin-Inc/anakin`
- **Community 13** (3): `ChromeDevTools/chrome-devtools-mcp`, `apify/crawlee`, `apify/apify-mcp-server`

**Centrality (PageRank in the full 3,113-repo graph):**

- `apify/apify-mcp-server` — PageRank 0.0010
- `microsoft/playwright` — PageRank 0.0008
- `browser-use/browser-use` — PageRank 0.0007
- `microsoft/fara` — PageRank 0.0006
- `microsoft/playwright-mcp` — PageRank 0.0006
- `microsoft/magentic-ui` — PageRank 0.0005
- `Anakin-Inc/anakin` — PageRank 0.0005
- `ScrapeGraphAI/Scrapegraph-ai` — PageRank 0.0005
- `browseros-ai/BrowserOS` — PageRank 0.0005
- `firecrawl/firecrawl` — PageRank 0.0004

**Direct links between tools in this report** (top similarity edges):

- `microsoft/playwright-mcp` ⇄ `microsoft/playwright` (w=1.238) — topics: playwright; authors: yury-s, pavelfeldman, dependabot[bot]
- `browser-use/web-ui` ⇄ `browser-use/browser-use` (w=1.050) — topics: browser-automation, cloud-browser; authors: reformedot
- `microsoft/fara` ⇄ `microsoft/magentic-ui` (w=0.781) — topics: browser-use, computer-use-agent, cua
- `ScrapeGraphAI/Scrapegraph-ai` ⇄ `firecrawl/firecrawl` (w=0.625) — topics: scraping, llm, web-crawler, web-scraping
- `apify/apify-mcp-server` ⇄ `apify/crawlee` (w=0.597) — authors: B4nan
- `h4ckf0r0day/obscura` ⇄ `lightpanda-io/browser` (w=0.545) — topics: browser, browser-automation, cdp, headless
- `antiwork/shortest` ⇄ `microsoft/playwright` (w=0.450) — topics: automation, chromium, e2e-testing, end-to-end-testing
- `browserbase/stagehand` ⇄ `browser-use/browser-use` (w=0.391) — topics: playwright, ai-agents, browser-agent, browser-automation
- `Anakin-Inc/anakin` ⇄ `unclecode/crawl4ai` (w=0.368) — topics: ai, markdown, open-source, playwright
- `lexmount/moli` ⇄ `h4ckf0r0day/obscura` (w=0.366) — topics: browser, rust, browser-automation, playwright
- `firecrawl/firecrawl` ⇄ `unclecode/crawl4ai` (w=0.346) — topics: ai, crawler, markdown, scraper
- `cypress-io/cypress` ⇄ `antiwork/shortest` (w=0.319) — topics: end-to-end-testing, testing-framework, automation, e2e-testing
- `TestSprite/testsprite-cli` ⇄ `microsoft/playwright` (w=0.311) — topics: e2e-testing, playwright, test-automation, testing; authors: dependabot[bot]
- `nanobrowser/nanobrowser` ⇄ `browser-use/browser-use` (w=0.310) — topics: ai-agents, ai-tools, browser-use, web-automation
- `browserbase/stagehand` ⇄ `nanobrowser/nanobrowser` (w=0.309) — topics: playwright, ai-agents, browser-agent, browser-automation
- …and 23 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| TestSprite/testsprite-cli | 99 | Hot | very active | 7 | 16% | 21 |
| ChromeDevTools/chrome-devtools-mcp | 90 | Hot | very active | 3 | 37% | 68 |
| apify/crawlee | 89 | Classic | very active | 3 | 22% | 143 |
| microsoft/playwright-mcp | 86 | Hot | very active | 3 | 25% | 77 |
| microsoft/playwright | 85 | Classic | very active | 2 | 36% | 172 |
| cypress-io/cypress | 85 | Classic | very active | 2 | 36% | 413 |
| Skyvern-AI/skyvern | 84 | Mature | very active | 2 | 36% | 162 |
| browseros-ai/BrowserOS | 84 | Hot | very active | 2 | 39% | 318 |
| jackwener/OpenCLI | 83 | Hot | very active | 2 | 49% | 118 |
| browserbase/stagehand | 82 | Mature | very active | 2 | 44% | 84 |
| apify/apify-mcp-server | 82 | Hot | very active | 2 | 33% | 203 |
| D4Vinci/Scrapling | 80 | Mature | very active | 1 | 78% | 57 |
| lightpanda-io/browser | 79 | Classic | very active | 1 | 53% | 40 |
| vercel-labs/agent-browser | 79 | Hot | very active | 1 | 61% | 124 |
| browser-use/browser-use | 79 | Mature | very active | 1 | 66% | 161 |
| unclecode/crawl4ai | 78 | Mature | very active | 1 | 57% | 24 |
| h4ckf0r0day/obscura | 77 | Hot | very active | 1 | 89% | 22 |
| simular-ai/Agent-S | 77 | Mature | very active | 1 | 98% | 29 |
| lexmount/moli | 76 | Rising | very active | 1 | 98% | 43 |
| trycua/cua | 76 | Hot | very active | 1 | 61% | 1303 |
| firecrawl/firecrawl | 76 | Mature | very active | 2 | 33% | 35 |
| CloakHQ/CloakBrowser | 75 | Hot | very active | 1 | 73% | 33 |
| pinchtab/pinchtab | 73 | Hot | very active | 1 | 75% | 37 |
| ScrapeGraphAI/Scrapegraph-ai | 67 | Mature | slowing | 2 | 36% | 460 |
| SawyerHood/dev-browser | 59 | Declining | active | 1 | 100% | 15 |
| nanobrowser/nanobrowser | 59 | Hot | very active | 1 | 94% | 16 |
| FlareSolverr/FlareSolverr | 56 | Mature | active | 2 | 43% | 73 |
| microsoft/magentic-ui | 48 | Declining | active | 1 | 100% | 10 |
| antiwork/shortest | 42 | Mature | active | 1 | 100% | 12 |
| browser-use/web-ui | 40 | Declining | active | 1 | 100% | 9 |
| microsoft/fara | 27 | Declining | slowing | 0 | — | 0 |
| Anakin-Inc/anakin | 27 | Declining | slowing | 0 | — | 2 |
| hangwin/mcp-chrome | 6 | Declining | stale | 0 | — | 7 |

Watch items (declining, abandoned or no push in 90+ days): `Anakin-Inc/anakin` (Declining, 3mo since push), `SawyerHood/dev-browser` (Declining, 1mo since push), `browser-use/web-ui` (Declining, 1d since push), `hangwin/mcp-chrome` (Declining, 11mo since push), `microsoft/fara` (Declining, 2mo since push), `microsoft/magentic-ui` (Declining, 3d since push). Prefer the maintained alternative in the same layer.

## Which one should you use?

- **Your coding agent needs a browser:** `playwright-mcp`; `agent-browser` if you live in the shell; `chrome-devtools-mcp` when you're debugging.
- **An LLM should get something done on a website:** `browser-use`, or `stagehand` when you can script most of the flow.
- **Web content into RAG:** `firecrawl` (or `crawl4ai` fully self-hosted); `crawlee` for large crawls you operate.
- **Beyond the browser:** `cua` sandboxes with `Agent-S`.
- **Testing your own app:** Playwright, with AI writing and repairing the tests.
- **Always:** a separate browser profile for agents, a human confirmation before anything irreversible, and the site's terms before scraping or bypassing a block.

## Adjacent (deliberately not listed)

- **browser-use/jev-ultrafast** (25,029★) — merged into browser-use as its 'ultrafast' mode; the repo stays up as the original experiment
- **imputnet/helium** (23,704★) — a privacy-focused browser for *people*, not an automation tool
- **atlas-engineer/nyxt** (11,100★) — a programmable hacker's browser for people, not an agent runtime
- **assafelovic/gpt-researcher** (31,156★) — deep-research agent that *uses* scraping; covered as a research agent, not a browser tool
- **firecrawl/open-lovable** (29,067★) — clones websites into React apps — a firecrawl demo, not automation
- **proxifly/free-proxy-list** (7,206★) — a free proxy list; free proxies are slow, unreliable and often logged — not recommended

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (browser / playwright / puppeteer / scrape / crawl / headless / computer-use / cdp / anti-detect) over the starred set, then manual curation into layers. All tools were already in the collection; nothing was starred for this report.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks. Speed and detection-bypass claims (`lightpanda`, `CloakBrowser`) are vendor-reported.
- **Responsible use**: automating sites you don't own can breach their terms or the law (and CAPTCHAs exist to stop it). This report lists stealth tools for completeness, not as a recommendation.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 33 · Snapshot: 2026-12-12T23:32:31.551Z</sub>
