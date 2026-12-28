# Browser Automation for AI Agents — Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities).
>
> Generated 2026-12-28 by `scripts/reports/browser_automation.py` (regenerate any time — no API cost).

![Top tools by stars](assets/browser-automation-top-tools.svg)

![Tools per category](assets/browser-automation-categories.svg)


## Executive summary

- **33 tools** in your stars (**1,361,730★** combined), in seven layers:
  - **Browser engine & driver** (4): `playwright`, `obscura`, `lightpanda`, `moli`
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
| **Browser engine & driver** | What renders the page? | `playwright`, `obscura`, `lightpanda`, `moli` |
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
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | Scraping & crawling for LLMs | TypeScript | AGPL-3.0 | 224,866 (▲2,305) | Mature | 81 | very active | 0d ago | 2.7y | 15 |
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | LLM browser agent | Python | MIT | 124,561 (▲527) | Mature | 79 | very active | 0d ago | 2.2y | 4 |
| [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | Scraping & crawling for LLMs | Python | BSD-3-Clause | 110,848 (▲698) | Mature | 80 | very active | 2d ago | 2.2y | 14 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Browser engine & driver | TypeScript | Apache-2.0 | 103,697 (▲658) | Classic | 80 | very active | 0d ago | 7.1y | 14 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | Scraping & crawling for LLMs | Python | Apache-2.0 | 89,532 (▲279) | Mature | 79 | very active | 3d ago | 2.6y | 15 |
| [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Agent control layer (MCP / CLI) | TypeScript | BSD-3-Clause | 64,895 (▲863) | Hot | 90 | very active | 0d ago | 1.3y | 24 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Agent control layer (MCP / CLI) | Rust | Apache-2.0 | 56,967 (▲339) | Hot | 79 | very active | 0d ago | 11mo | 4 |
| [cypress-io/cypress](https://github.com/cypress-io/cypress) | Testing & QA | TypeScript | MIT | 51,128 (▲44) | Classic | 80 | very active | 0d ago | 11.8y | 13 |
| [h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura) | Browser engine & driver | Rust | Apache-2.0 | 45,814 (▲3,478) | Rising | 77 | very active | 0d ago | 8mo | 1 |
| [lightpanda-io/browser](https://github.com/lightpanda-io/browser) | Browser engine & driver | Zig | AGPL-3.0 | 43,981 (▲394) | Classic | 84 | very active | 0d ago | 3.9y | 9 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Agent control layer (MCP / CLI) | TypeScript | Apache-2.0 | 41,592 (▲294) | Hot | 81 | very active | 0d ago | 1.8y | 9 |
| [trycua/cua](https://github.com/trycua/cua) | Computer use (beyond the browser) | Rust | MIT | 37,284 (▲631) | Hot | 77 | very active | 0d ago | 1.9y | 5 |
| [CloakHQ/CloakBrowser](https://github.com/CloakHQ/CloakBrowser) | Stealth & anti-bot | Python | MIT | 36,442 (▲177) | Hot | 76 | very active | 1d ago | 10mo | 12 |
| [jackwener/OpenCLI](https://github.com/jackwener/OpenCLI) | Agent control layer (MCP / CLI) | JavaScript | Apache-2.0 | 33,893 (▲207) | Hot | 99 | very active | 5d ago | 9mo | 51 |
| [ScrapeGraphAI/Scrapegraph-ai](https://github.com/ScrapeGraphAI/Scrapegraph-ai) | Scraping & crawling for LLMs | Python | MIT | 33,260 (▲65) | Mature | 55 | slowing | 2mo ago | 2.9y | 2 |
| [apify/crawlee](https://github.com/apify/crawlee) | Scraping & crawling for LLMs | TypeScript | Apache-2.0 | 26,865 (▲47) | Classic | 89 | very active | 0d ago | 10.3y | 30 |
| [browserbase/stagehand](https://github.com/browserbase/stagehand) | LLM browser agent | TypeScript | MIT | 26,433 (▲48) | Mature | 77 | very active | 4d ago | 2.8y | 9 |
| [lexmount/moli](https://github.com/lexmount/moli) | Browser engine & driver | Rust | Apache-2.0 | 25,642 (▲313) | Rising | 77 | very active | 0d ago | 4mo | 1 |
| [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | LLM browser agent | Python | AGPL-3.0 | 23,776 (▲43) | Mature | 79 | very active | 0d ago | 2.8y | 5 |
| [apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) | Scraping & crawling for LLMs | TypeScript | MIT | 22,879 (▲1,051) | Hot | 77 | very active | 0d ago | 2.0y | 10 |
| [browser-use/web-ui](https://github.com/browser-use/web-ui) | LLM browser agent | Python | MIT | 16,710 (▲7) | Declining | 39 | active | 17d ago | 2.0y | 1 |
| [FlareSolverr/FlareSolverr](https://github.com/FlareSolverr/FlareSolverr) | Stealth & anti-bot | Python | MIT | 16,615 (▲80) | Mature | 54 | slowing | 2mo ago | 6.6y | 5 |
| [browseros-ai/BrowserOS](https://github.com/browseros-ai/BrowserOS) | LLM browser agent | Rust | AGPL-3.0 | 14,854 (▲80) | Hot | 79 | very active | 0d ago | 1.6y | 6 |
| [nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser) | LLM browser agent | TypeScript | Apache-2.0 | 14,685 (▲56) | Hot | 57 | very active | 24d ago | 2.0y | 3 |
| [simular-ai/Agent-S](https://github.com/simular-ai/Agent-S) | Computer use (beyond the browser) | Swift | Apache-2.0 | 13,362 (▲95) | Mature | 77 | very active | 2d ago | 2.2y | 5 |
| [hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome) | Agent control layer (MCP / CLI) | TypeScript | MIT | 12,601 (▼3) | Declining | 5 | stale | 11mo ago | 1.6y | 0 |
| [pinchtab/pinchtab](https://github.com/pinchtab/pinchtab) | Agent control layer (MCP / CLI) | Go | MIT | 10,676 (▲11) | Mature | 65 | active | 6d ago | 10mo | 2 |
| [microsoft/magentic-ui](https://github.com/microsoft/magentic-ui) | LLM browser agent | Python | MIT | 10,146 (▲4) | Declining | 48 | active | 5d ago | 1.6y | 1 |
| [SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser) | Agent control layer (MCP / CLI) | TypeScript | MIT | 6,795 (▲7) | Declining | 57 | active | 1mo ago | 1.1y | 1 |
| [microsoft/fara](https://github.com/microsoft/fara) | Computer use (beyond the browser) | Python | MIT | 6,266 (▲2) | Declining | 25 | slowing | 3mo ago | 1.2y | 0 |
| [antiwork/shortest](https://github.com/antiwork/shortest) | Testing & QA | TypeScript | MIT | 5,714 (▲1) | Mature | 44 | active | 1d ago | 2.3y | 2 |
| [TestSprite/testsprite-cli](https://github.com/TestSprite/testsprite-cli) | Testing & QA | TypeScript | Apache-2.0 | 5,221 (▲7) | Hot | 99 | very active | 0d ago | 6mo | 38 |
| [Anakin-Inc/anakin](https://github.com/Anakin-Inc/anakin) | Scraping & crawling for LLMs | Go | AGPL-3.0 | 3,730 (▼6) | Declining | 26 | slowing | 4mo ago | 9mo | 0 |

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

- **[microsoft/playwright](https://github.com/microsoft/playwright)** · 103,697★ · TypeScript · Classic  
  The reference automation driver: Chromium, Firefox and WebKit from one API, auto-waiting, tracing. Most agent tools sit on top of it.  
  <sub>topics: playwright, testing, automation, webkit, firefox, e2e-testing, web, chrome</sub>
- **[h4ckf0r0day/obscura](https://github.com/h4ckf0r0day/obscura)** · 45,814★ · Rust · Rising  
  Rust headless engine with V8 and a CDP endpoint for Puppeteer/Playwright, aimed at scraping and agents; screenshots, screencasts, PDF export.  
  <sub>topics: antidetect, antidetect-browser, browser, browser-automation, cdp, headless, playwright, puppeteer</sub>
- **[lightpanda-io/browser](https://github.com/lightpanda-io/browser)** · 43,981★ · Zig · Classic  
  A new headless browser written in Zig, not a Chromium fork; claims ~9× faster and ~16× lighter than headless Chrome on crawls. CDP-compatible.  
  <sub>topics: browser, cdp, headless, playwright, puppeteer, zig, browser-automation, lightpanda</sub>
- **[lexmount/moli](https://github.com/lexmount/moli)** · 25,642★ · Rust · Rising  
  Rust headless browser for agents built 'structure first, pixels on demand' — serves the page as structure and renders only when asked.  
  <sub>topics: browser, rust, servo, browser-automation, playwright, ai-agents, ai-tools, cloud-browser</sub>

### Agent control layer (MCP / CLI)

_The interface between an agent and a browser: MCP servers, CLIs and skills. Most return a structured snapshot so the model acts on element refs, not pixels._

- **[ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp)** · 64,895★ · TypeScript · Hot  
  Chrome DevTools for coding agents: performance traces, network, console and DOM — the debugging view of a page, over MCP.  
  <sub>topics: mcp-server, puppeteer, chrome-devtools, browser, chrome, debugging, devtools, mcp</sub>
- **[vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser)** · 56,967★ · Rust · Hot  
  Native Rust CLI: `snapshot` returns the page as compact text with element refs, then the agent acts one command at a time from the shell.  
  <sub>topics: —</sub>
- **[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)** · 41,592★ · TypeScript · Hot  
  Official Playwright MCP server: the agent acts on the accessibility tree, not screenshots — fast, deterministic, no vision model needed.  
  <sub>topics: mcp, playwright</sub>
- **[jackwener/OpenCLI](https://github.com/jackwener/OpenCLI)** · 33,893★ · JavaScript · Hot  
  Turns websites into deterministic CLIs via adapters, and runs browser automation on your logged-in Chrome; ships agent skills.  
  <sub>topics: ai-agent, ai-agents, ai-tools, cli, browser-automation, browser-use, playwright, agent-browser</sub>
- **[hangwin/mcp-chrome](https://github.com/hangwin/mcp-chrome)** · 12,601★ · TypeScript · Declining  
  Chrome-extension MCP server exposing your real, logged-in browser to an agent.  
  <sub>topics: —</sub>
- **[pinchtab/pinchtab](https://github.com/pinchtab/pinchtab)** · 10,676★ · Go · Mature  
  Small Go HTTP server/daemon giving agents token-efficient control of Chrome, with multi-instance orchestration and stealth options.  
  <sub>topics: browser-automation, cdp, golang, headless-chrome, orchestrator, stealth, web-scraping</sub>
- **[SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser)** · 6,795★ · TypeScript · Declining  
  Claude skill: the agent drives Chrome with short Puppeteer scripts; pages persist between calls, snapshots give stable element refs.  
  <sub>topics: claude-code, playwright, skills</sub>

### LLM browser agent

_Give it a goal; an LLM plans and performs the clicks. Powerful on sites you don't control, but slower and less predictable than a script._

- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** · 124,561★ · Python · Mature  
  The default open browser-agent library: an LLM reads the page and acts, Python-first, with a hosted cloud and an 'ultrafast' numbered-element mode.  
  <sub>topics: llm, ai-agents, ai-tools, browser-automation, python, browser-use, playwright, browser-agent</sub>
- **[browserbase/stagehand](https://github.com/browserbase/stagehand)** · 26,433★ · TypeScript · Mature  
  TypeScript SDK mixing code and natural language: `act`, `extract`, `observe` on top of Playwright, so you script the stable parts and let the LLM do the rest.  
  <sub>topics: agents, ai, playwright, ai-agents, browser-agent, browser-automation, cdp, cloud-browser</sub>
- **[Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern)** · 23,776★ · Python · Mature  
  Workflow automation for browser tasks (forms, portals, procurement) using vision + LLMs, with a workflow builder.  
  <sub>topics: api, automation, browser, computer, gpt, llm, playwright, python</sub>
- **[browser-use/web-ui](https://github.com/browser-use/web-ui)** · 16,710★ · Python · Declining  
  Gradio web UI around browser-use for running an agent in a browser without code.  
  <sub>topics: ai-agent, browser-automation, browser-use-box, cloud-browser</sub>
- **[browseros-ai/BrowserOS](https://github.com/browseros-ai/BrowserOS)** · 14,854★ · Rust · Hot  
  A Chromium-based browser built for agents: connects Claude Code, Codex, Cursor and others to your logged-in sessions.  
  <sub>topics: browser, browseros, chromium, linux, macos, windows, agent, llm</sub>
- **[nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser)** · 14,685★ · TypeScript · Hot  
  Chrome extension running a multi-agent web automator inside your real, logged-in browser; bring your own model key.  
  <sub>topics: chrome-extension, agent, ai-agents, ai-tools, automation, browser-use, web-automation, manus</sub>
- **[microsoft/magentic-ui](https://github.com/microsoft/magentic-ui)** · 10,146★ · Python · Declining  
  Microsoft research prototype of a human-in-the-loop web agent that works across the browser and local files.  
  <sub>topics: agents, ai, ai-ux, autogen, browser-use, computer-use-agent, ui, cua</sub>

### Computer use (beyond the browser)

_Computer-use agents operate whole desktops. Needed when the task crosses apps; always run them in a sandboxed VM._

- **[trycua/cua](https://github.com/trycua/cua)** · 37,284★ · Rust · Hot  
  Open infrastructure for computer-use agents: cross-OS sandboxes (macOS/Linux/Windows VMs), drivers and benchmarks.  
  <sub>topics: apple, cua, lume, macos, virtualization, virtualization-framework, swift, ai-agent</sub>
- **[simular-ai/Agent-S](https://github.com/simular-ai/Agent-S)** · 13,362★ · Swift · Mature  
  Open computer-use agent framework that operates whole desktops through screenshots and actions.  
  <sub>topics: agent-computer-interface, ai-agents, computer-automation, gui-agents, memory, mllm, planning, retrieval-augmented-generation</sub>
- **[microsoft/fara](https://github.com/microsoft/fara)** · 6,266★ · Python · Declining  
  Microsoft's small computer-use agent models (Fara) for acting on screens directly.  
  <sub>topics: agent, browser-use, computer-use, computer-use-agent, cua</sub>

### Scraping & crawling for LLMs

_Getting web content into LLMs: crawl, render if needed, convert to markdown or JSON. The workhorse layer behind RAG and research agents._

- **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)** · 224,866★ · TypeScript · Mature  
  Turn websites into LLM-ready markdown/JSON: crawl, scrape, search and extract via API or self-hosted; the most-adopted option.  
  <sub>topics: ai, crawler, markdown, scraper, html-to-markdown, llm, scraping, web-crawler</sub>
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** · 110,848★ · Python · Mature  
  Python scraping framework from single requests to full crawls, with adaptive selectors that survive site changes and built-in stealth fetchers.  
  <sub>topics: crawler, crawling, crawling-python, playwright, python, scraping, selectors, stealth</sub>
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** · 89,532★ · Python · Mature  
  Open-source, LLM-friendly crawler and scraper in Python: async, markdown output, extraction strategies; also a hosted API.  
  <sub>topics: ai, ai-agents, crawler, data-extraction, llm, markdown, mcp, open-source</sub>
- **[ScrapeGraphAI/Scrapegraph-ai](https://github.com/ScrapeGraphAI/Scrapegraph-ai)** · 33,260★ · Python · Mature  
  Describe what you want, an LLM builds the scraping pipeline as a graph; good for one-off structured extraction.  
  <sub>topics: scraping, scraping-python, llm, web-crawler, web-scraping, ai-scraping, crawler, markdown</sub>
- **[apify/crawlee](https://github.com/apify/crawlee)** · 26,865★ · TypeScript · Classic  
  Node.js crawling and browser-automation library (Playwright/Puppeteer/HTTP) with queues, retries, proxy rotation and storage.  
  <sub>topics: web-scraping, web-crawling, npm, headless-chrome, puppeteer, automation, apify, scraping</sub>
- **[apify/apify-mcp-server](https://github.com/apify/apify-mcp-server)** · 22,879★ · TypeScript · Hot  
  MCP server exposing Apify's thousands of ready-made scrapers (social media, search, maps) to agents.  
  <sub>topics: agents, ai, mcp, mcp-server</sub>
- **[Anakin-Inc/anakin](https://github.com/Anakin-Inc/anakin)** · 3,730★ · Go · Declining  
  Open-source scraping API that turns pages into markdown or structured JSON, with anti-detection.  
  <sub>topics: ai, anti-detect, golang, markdown, open-source, playwright, scraper, self-hosted</sub>

### Stealth & anti-bot

_Tools that make automation look like a person. Legitimate for testing your own defences or allowed automation; check terms before using them anywhere else._

- **[CloakHQ/CloakBrowser](https://github.com/CloakHQ/CloakBrowser)** · 36,442★ · Python · Hot  
  Chromium with fingerprints patched at the C++ source level and `humanize` input; a drop-in Playwright/Puppeteer replacement that passes common bot checks.  
  <sub>topics: anti-detect, bot-detection, browser-automation, chromium, cloudflare, fingerprint, playwright, recaptcha</sub>
- **[FlareSolverr/FlareSolverr](https://github.com/FlareSolverr/FlareSolverr)** · 16,615★ · Python · Mature  
  Proxy server that solves Cloudflare's browser challenge with a real browser and hands back the cookies.  
  <sub>topics: puppeteer, cloudflare, proxy, chrome, chromium, docker, server, api</sub>

### Testing & QA

_Testing your own app. AI helps write and repair tests; deterministic runners still execute them._

- **[cypress-io/cypress](https://github.com/cypress-io/cypress)** · 51,128★ · TypeScript · Classic  
  Established end-to-end testing for anything in a browser; the incumbent the AI test tools are compared against.  
  <sub>topics: cypress, end-to-end-testing, component-testing, testing-framework, ai-testing, automated-testing, automation, browser-automation</sub>
- **[antiwork/shortest](https://github.com/antiwork/shortest)** · 5,714★ · TypeScript · Mature  
  QA tests written in natural language and executed by an AI agent on Playwright.  
  <sub>topics: anthropic, automation, chromium, e2e-testing, e2e-tests, end-to-end-testing, javascript, nextjs</sub>
- **[TestSprite/testsprite-cli](https://github.com/TestSprite/testsprite-cli)** · 5,221★ · TypeScript · Hot  
  AI-generated and AI-run automated tests from the terminal (the CLI for TestSprite's hosted service).  
  <sub>topics: ai, cli, e2e-testing, playwright, qa, test-automation, testing</sub>

## Spotlight: snapshots, not screenshots

How an agent *sees* the page decides cost and reliability more than which model drives it:

- **Accessibility-tree snapshot** (`playwright-mcp`, `agent-browser`, `dev-browser`): the page as a compact list of roles, names and refs. A few thousand tokens, no vision model, and the same ref clicks the same element every time.
- **Numbered elements** (`browser-use` ultrafast mode): interactive elements get indices the model picks from. Very fast; depends on good element detection.
- **Screenshots + vision** (`skyvern`, computer-use agents): works on canvas, PDFs and anything without a usable DOM, but costs more tokens and misclicks more.
- **Rule of thumb:** start with snapshots, add vision only for the pages where the DOM doesn't describe what the user sees.

## Graph analysis: how they relate

**Community clustering.** These 33 tools span **10 of the graph's 48 communities**.

- **Community 26** (10): `lightpanda-io/browser`, `h4ckf0r0day/obscura`, `lexmount/moli`, `jackwener/OpenCLI`, `browser-use/browser-use`, `browserbase/stagehand`, `nanobrowser/nanobrowser`, `browser-use/web-ui`, `CloakHQ/CloakBrowser`, `FlareSolverr/FlareSolverr`
- **Community 8** (9): `microsoft/playwright`, `microsoft/playwright-mcp`, `microsoft/magentic-ui`, `trycua/cua`, `simular-ai/Agent-S`, `microsoft/fara`, `cypress-io/cypress`, `antiwork/shortest`, `TestSprite/testsprite-cli`
- **Community 10** (5): `firecrawl/firecrawl`, `unclecode/crawl4ai`, `D4Vinci/Scrapling`, `ScrapeGraphAI/Scrapegraph-ai`, `Anakin-Inc/anakin`
- **Community 1** (3): `hangwin/mcp-chrome`, `apify/crawlee`, `apify/apify-mcp-server`

**Centrality (PageRank in the full 3,472-repo graph):**

- `apify/apify-mcp-server` — PageRank 0.0011
- `microsoft/playwright` — PageRank 0.0007
- `ScrapeGraphAI/Scrapegraph-ai` — PageRank 0.0006
- `browser-use/browser-use` — PageRank 0.0006
- `microsoft/playwright-mcp` — PageRank 0.0005
- `apify/crawlee` — PageRank 0.0005
- `pinchtab/pinchtab` — PageRank 0.0005
- `unclecode/crawl4ai` — PageRank 0.0004
- `Anakin-Inc/anakin` — PageRank 0.0004
- `microsoft/fara` — PageRank 0.0004

**Direct links between tools in this report** (top similarity edges):

- `microsoft/playwright-mcp` ⇄ `microsoft/playwright` (w=1.318) — topics: playwright; authors: pavelfeldman, microsoft-playwright-automation[bot], dependabot[bot]
- `browser-use/web-ui` ⇄ `browser-use/browser-use` (w=1.150) — topics: browser-automation, cloud-browser; authors: reformedot
- `microsoft/fara` ⇄ `microsoft/magentic-ui` (w=0.781) — topics: browser-use, computer-use-agent, cua
- `ScrapeGraphAI/Scrapegraph-ai` ⇄ `firecrawl/firecrawl` (w=0.625) — topics: scraping, llm, web-crawler, web-scraping
- `apify/apify-mcp-server` ⇄ `apify/crawlee` (w=0.601) — authors: fnesveda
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
- …and 19 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk, 0 = no commits in 90 days). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| jackwener/OpenCLI | 99 | Hot | very active | 6 | 27% | 119 |
| TestSprite/testsprite-cli | 99 | Hot | very active | 7 | 17% | 22 |
| ChromeDevTools/chrome-devtools-mcp | 90 | Hot | very active | 3 | 29% | 69 |
| apify/crawlee | 89 | Classic | very active | 3 | 28% | 146 |
| lightpanda-io/browser | 84 | Classic | very active | 2 | 45% | 45 |
| microsoft/playwright-mcp | 81 | Hot | very active | 2 | 26% | 78 |
| firecrawl/firecrawl | 81 | Mature | very active | 3 | 34% | 35 |
| microsoft/playwright | 80 | Classic | very active | 1 | 68% | 173 |
| D4Vinci/Scrapling | 80 | Mature | very active | 1 | 86% | 58 |
| cypress-io/cypress | 80 | Classic | very active | 1 | 79% | 415 |
| vercel-labs/agent-browser | 79 | Hot | very active | 1 | 61% | 125 |
| browser-use/browser-use | 79 | Mature | very active | 1 | 94% | 161 |
| Skyvern-AI/skyvern | 79 | Mature | very active | 1 | 73% | 163 |
| browseros-ai/BrowserOS | 79 | Hot | very active | 1 | 57% | 327 |
| unclecode/crawl4ai | 79 | Mature | very active | 1 | 69% | 25 |
| h4ckf0r0day/obscura | 77 | Rising | very active | 1 | 100% | 23 |
| lexmount/moli | 77 | Rising | very active | 1 | 100% | 49 |
| browserbase/stagehand | 77 | Mature | very active | 1 | 59% | 87 |
| trycua/cua | 77 | Hot | very active | 1 | 77% | 1519 |
| simular-ai/Agent-S | 77 | Mature | very active | 1 | 89% | 32 |
| apify/apify-mcp-server | 77 | Hot | very active | 1 | 56% | 207 |
| CloakHQ/CloakBrowser | 76 | Hot | very active | 1 | 73% | 35 |
| pinchtab/pinchtab | 65 | Mature | active | 1 | 86% | 37 |
| SawyerHood/dev-browser | 57 | Declining | active | 1 | 100% | 15 |
| nanobrowser/nanobrowser | 57 | Hot | very active | 1 | 94% | 16 |
| ScrapeGraphAI/Scrapegraph-ai | 55 | Mature | slowing | 1 | 50% | 460 |
| FlareSolverr/FlareSolverr | 54 | Mature | slowing | 2 | 33% | 73 |
| microsoft/magentic-ui | 48 | Declining | active | 1 | 100% | 10 |
| antiwork/shortest | 44 | Mature | active | 1 | 50% | 12 |
| browser-use/web-ui | 39 | Declining | active | 1 | 100% | 9 |
| Anakin-Inc/anakin | 26 | Declining | slowing | 0 | — | 2 |
| microsoft/fara | 25 | Declining | slowing | 0 | — | 0 |
| hangwin/mcp-chrome | 5 | Declining | stale | 0 | — | 7 |

Watch items (declining, abandoned or no push in 90+ days): `Anakin-Inc/anakin` (Declining, 4mo since push), `SawyerHood/dev-browser` (Declining, 1mo since push), `browser-use/web-ui` (Declining, 17d since push), `hangwin/mcp-chrome` (Declining, 11mo since push), `microsoft/fara` (Declining, 3mo since push), `microsoft/magentic-ui` (Declining, 5d since push). Prefer the maintained alternative in the same layer.

## Which one should you use?

- **Your coding agent needs a browser:** `playwright-mcp`; `agent-browser` if you live in the shell; `chrome-devtools-mcp` when you're debugging.
- **An LLM should get something done on a website:** `browser-use`, or `stagehand` when you can script most of the flow.
- **Web content into RAG:** `firecrawl` (or `crawl4ai` fully self-hosted); `crawlee` for large crawls you operate.
- **Beyond the browser:** `cua` sandboxes with `Agent-S`.
- **Testing your own app:** Playwright, with AI writing and repairing the tests.
- **Always:** a separate browser profile for agents, a human confirmation before anything irreversible, and the site's terms before scraping or bypassing a block.

## Adjacent (deliberately not listed)

- **browser-use/jev-ultrafast** (25,150★) — merged into browser-use as its 'ultrafast' mode; the repo stays up as the original experiment
- **imputnet/helium** (24,407★) — a privacy-focused browser for *people*, not an automation tool
- **atlas-engineer/nyxt** (11,120★) — a programmable hacker's browser for people, not an agent runtime
- **assafelovic/gpt-researcher** (31,379★) — deep-research agent that *uses* scraping; covered as a research agent, not a browser tool
- **firecrawl/open-lovable** (29,119★) — clones websites into React apps — a firecrawl demo, not automation
- **proxifly/free-proxy-list** (7,282★) — a free proxy list; free proxies are slow, unreliable and often logged — not recommended

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (browser / playwright / puppeteer / scrape / crawl / headless / computer-use / cdp / anti-detect) over the starred set, then manual curation into layers. All tools were already in the collection; nothing was starred for this report.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks. Speed and detection-bypass claims (`lightpanda`, `CloakBrowser`) are vendor-reported.
- **Responsible use**: automating sites you don't own can breach their terms or the law (and CAPTCHAs exist to stop it). This report lists stealth tools for completeness, not as a recommendation.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

<sub>Tools covered: 33 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
