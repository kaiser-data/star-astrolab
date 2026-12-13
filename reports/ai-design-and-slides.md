# Your Agent Makes the Deck — AI for Slides, Documents & Design

> Derived from **kaiser-data**'s 3,113 starred repos (snapshot `2026-12-12T23:32:31.551Z`), cross-referenced with the repo-similarity graph (3,113 nodes / 10,448 edges).
>
> Generated 2026-12-12 by `scripts/reports/ai_design_and_slides.py` (regenerate any time — no API cost).

![Top tools by stars](assets/ai-design-and-slides-top-tools.svg)

![Tools per category](assets/ai-design-and-slides-categories.svg)


## Executive summary

- **22 tools** (704,169★ combined) that let an AI agent make the things people actually look at — decks, documents, diagrams, UI mockups and full designs.
- **16 of 22 were created in 2026** and hold **86% of the stars**. This field barely existed a year ago.
- **Agent skills hold 37% of the stars** (7 repos: `archify`, `diagram-design`, `huashu-design`, `visual-explainer`, `anti-slop`, `floorplan`, `unslop-anything`). That is the largest single form, ahead of standalone apps (21%): much of this design work now gets installed into Claude Code, Codex or Cursor.
- **HTML is a common working format.** 3 of 7 skills name HTML as their output: they write one self-contained HTML/SVG file, and some export to PPTX at the end. Markdown (`marp`) and JSON (`json-render`) are the other formats agents write well.
- **Taste is the bottleneck, not capability.** A whole category exists only to stop agent output looking generated: brand DESIGN.md files, anti-slop rules, design-token extractors.

- **Design-agent workspace** (4): `open-design`, `huashu-design`, `m3e-canvas`, `shaders`
- **Taste & design systems** (5): `awesome-design-md`, `Figma-Context-MCP`, `anti-slop`, `design-extract`, `unslop-anything`
- **Slides & decks** (3): `marp`, `presenton`, `visual-explainer`
- **Office files for agents** (3): `OfficeCLI`, `genoffice`, `PyMuPDF`
- **Diagrams & explainers** (5): `archify`, `diagram-design`, `floorplan`, `likec4`, `pele`
- **Generative UI** (2): `CopilotKit`, `json-render`

## How an agent makes a visual — the anatomy

| Step | What happens | Tools in your stars |
|---|---|---|
| **1. Give it taste** | Brand rules, tokens, examples of good design | `awesome-design-md`, `design-extract`, `Figma-Context-MCP`, `anti-slop` |
| **2. Generate** | Prompt → HTML, Markdown, JSON or SVG | `open-design`, `huashu-design`, `archify`, `diagram-design`, `visual-explainer`, `presenton` |
| **3. Look at it** | Render the result so the agent can see and fix it | `OfficeCLI` (renders docx/xlsx/pptx to PNG), `pele` (Mermaid → SVG) |
| **4. Clean it up** | Remove the generated look | `unslop-anything`, `anti-slop` |
| **5. Ship the file** | Export to the format the reader expects | `OfficeCLI`, `marp`, `PyMuPDF`, `genoffice` |
| **Or: make it live** | The answer is an interface, not a file | `json-render`, `CopilotKit` |

## Master comparison

Sorted by stars. `Form` says how the tool reaches you; `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` combines days since push and 90-day commits.

| Tool | Category | Form | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age |
|---|---|---|---|---|---|---|---|---|---|---|
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Taste & design systems | Collection | — | MIT | 139,649 (▲7,494) | Rising | 46 | active | 2d ago | 8mo |
| [nexu-io/open-design](https://github.com/nexu-io/open-design) | Design-agent workspace | App / workspace | TypeScript | Apache-2.0 | 112,065 (▲1,182) | Hot | 83 | very active | 0d ago | 7mo |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | Diagrams & explainers | Agent skill | JavaScript | Apache-2.0 | 108,765 (▲5,826) | Rising | 76 | very active | 0d ago | 8mo |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | Diagrams & explainers | Agent skill | HTML | MIT | 81,720 (▲3,166) | Hot | 64 | very active | 0d ago | 8mo |
| [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | Generative UI | Library / tool | TypeScript | MIT | 39,257 (▲133) | Classic | 84 | very active | 0d ago | 3.5y |
| [iOfficeAI/OfficeCLI](https://github.com/iOfficeAI/OfficeCLI) | Office files for agents | Library / tool | C# | Apache-2.0 | 33,988 (▲228) | Hot | 79 | very active | 5d ago | 9mo |
| [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | Design-agent workspace | Agent skill | HTML | MIT | 32,166 (▲560) | Hot | 76 | very active | 2d ago | 7mo |
| [vercel-labs/json-render](https://github.com/vercel-labs/json-render) | Generative UI | Library / tool | TypeScript | Apache-2.0 | 20,102 (▲138) | Hot | 79 | very active | 1d ago | 11mo |
| [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | Taste & design systems | Library / tool | TypeScript | MIT | 16,393 | Declining | 52 | active | 27d ago | 1.8y |
| [genspark-ai/genoffice](https://github.com/genspark-ai/genoffice) | Office files for agents | App / workspace | TypeScript | Apache-2.0 | 14,614 | Hot | 89 | very active | 2d ago | 4mo |
| [marp-team/marp](https://github.com/marp-team/marp) | Slides & decks | Library / tool | TypeScript | MIT | 12,842 (▲23) | Mature | 40 | active | 1mo ago | 8.7y |
| [presenton/presenton](https://github.com/presenton/presenton) | Slides & decks | App / workspace | TypeScript | Apache-2.0 | 12,271 (▲132) | Hot | 79 | very active | 2d ago | 1.6y |
| [nicobailon/visual-explainer](https://github.com/nicobailon/visual-explainer) | Slides & decks | Agent skill | JavaScript | MIT | 11,724 (▲287) | Hot | 72 | very active | 17d ago | 9mo |
| [pymupdf/PyMuPDF](https://github.com/pymupdf/PyMuPDF) | Office files for agents | Library / tool | Python | AGPL-3.0 | 11,299 (▲57) | Classic | 80 | very active | 0d ago | 14.2y |
| [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | Taste & design systems | Agent skill | Python | MIT | 11,296 (▲521) | Hot | 76 | very active | 7d ago | 4mo |
| [lnkiai/m3e-canvas](https://github.com/lnkiai/m3e-canvas) | Design-agent workspace | App / workspace | TypeScript | MIT | 11,184 (▲127) | Hot | 65 | very active | 12d ago | 3mo |
| [haydenschmitty/floorplan](https://github.com/haydenschmitty/floorplan) | Diagrams & explainers | Agent skill | JavaScript | MIT | 8,054 (▲510) | Hot | 72 | very active | 26d ago | 1mo |
| [likec4/likec4](https://github.com/likec4/likec4) | Diagrams & explainers | Library / tool | TypeScript | MIT | 6,538 (▲172) | Classic | 78 | very active | 0d ago | 3.7y |
| [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders) | Design-agent workspace | Library / tool | TypeScript | MIT | 6,173 (▲52) | Hot | 68 | very active | 8d ago | 2mo |
| [Manavarya09/design-extract](https://github.com/Manavarya09/design-extract) | Taste & design systems | Library / tool | JavaScript | MIT | 5,318 (▲51) | Rising | 76 | very active | 4d ago | 8mo |
| [obsidianmd/pele](https://github.com/obsidianmd/pele) | Diagrams & explainers | Library / tool | TypeScript | NOASSERTION | 5,043 (▲69) | Hot | 73 | active | 1mo ago | 2mo |
| [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) | Taste & design systems | Agent skill | JavaScript | MIT | 3,708 | Hot | 80 | very active | 0d ago | 1mo |

## By category

### Design-agent workspace

_You describe the result; the agent designs it. Apps keep a canvas and a team in the loop, skills do the same inside the coding agent you already use._

- **[nexu-io/open-design](https://github.com/nexu-io/open-design)** · 112,065★ · App / workspace · TypeScript · Hot  
  Local-first, collaborative design-agent workspace: prototypes, sites, dashboards, decks, images and motion from one prompt, shared with a team.  
  <sub>topics: ai-design, byok, design-systems, claude-design, hermes-agent, agent-skills, desktop-app, figma-alternative</sub>
- **[alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design)** · 32,166★ · Agent skill · HTML · Hot  
  HTML-native design skill: one sentence in, three of six candidate directions out — web, app prototypes, editable PPTX, infographics; 92 sample styles.  
  <sub>topics: agent-skills, ai-design, claude-code, claude-skills, codex, cursor, design, html</sub>
- **[lnkiai/m3e-canvas](https://github.com/lnkiai/m3e-canvas)** · 11,184★ · App / workspace · TypeScript · Hot  
  Sketch Material 3 Expressive screens in the browser, link and tap through them, then copy a prompt for your coding agent.  
  <sub>topics: design-tool, material-3-expressive, material-design, material3, nextjs, prompt, react, vibe-coding</sub>
- **[shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders)** · 6,173★ · Library / tool · TypeScript · Hot  
  Design WebGPU effects together with your agent, then ship them as components (npm `shaders`).  
  <sub>topics: shaders, cli, javascript, mcp, react, solid, svelte, vue</sub>

### Taste & design systems

_Inputs that decide whether the output looks designed or generated. Cheap to adopt, and they improve every other tool in this report._

- **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** · 139,649★ · Collection · — · Rising  
  134 DESIGN.md files distilled from well-known brand design systems — drop one into a project and the agent builds a matching UI.  
  <sub>topics: awesome-list, design-md, design-system, landing-page, design-tokens, figma, vibe-coding, vibe-design</sub>
- **[GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP)** · 16,393★ · Library / tool · TypeScript · Declining  
  Framelink MCP: hands Figma layout data to a coding agent so it can implement a design in one shot.  
  <sub>topics: ai, cursor, figma, mcp, typescript</sub>
- **[miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop)** · 11,296★ · Agent skill · Python · Hot  
  Rules that stop a coding agent producing generic AI-looking UI, text and code (`npx antislop-ai`).  
  <sub>topics: accessibility, agent-skills, ai-agents, ai-coding-agent, ai-slop, anti-slop, claude-code, copywriting</sub>
- **[Manavarya09/design-extract](https://github.com/Manavarya09/design-extract)** · 5,318★ · Library / tool · JavaScript · Rising  
  `designlang`: read any site's design system into DTCG tokens, Tailwind, Figma variables or shadcn — with an MCP server for your editor.  
  <sub>topics: ai, claude-code-plugin, cli, css, design-system, design-tokens, npx, playwright</sub>
- **[erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything)** · 3,708★ · Agent skill · JavaScript · Hot  
  Agent skill that finds and fixes AI-looking UI and UX in an existing app.  
  <sub>topics: agent-skills, ai-slop, claude-code, expo, flutter, jetpack-compose, mobile, react-native</sub>

### Slides & decks

_From full generators with an API to Markdown slides an agent can write in one go._

- **[marp-team/marp](https://github.com/marp-team/marp)** · 12,842★ · Library / tool · TypeScript · Mature  
  Write slides in plain Markdown; the format agents already produce best.  
  <sub>topics: marp, markdown, presentation, slides, deck</sub>
- **[presenton/presenton](https://github.com/presenton/presenton)** · 12,271★ · App / workspace · TypeScript · Hot  
  Open-source AI presentation generator with an API — the self-hosted answer to Gamma, Canva and Beautiful.ai.  
  <sub>topics: ai-agent, api, powerpoint-generation, presentation, ai-presentation, gamma, powerpoint-ai, presentation-agent</sub>
- **[nicobailon/visual-explainer](https://github.com/nicobailon/visual-explainer)** · 11,724★ · Agent skill · JavaScript · Hot  
  Agent skill that turns terminal output, diffs and plans into styled HTML pages or slide decks.  
  <sub>topics: —</sub>

### Office files for agents

_When the reader expects a .docx, .xlsx or .pptx. The key trick is rendering: an agent that can see its own slide can fix it._

- **[iOfficeAI/OfficeCLI](https://github.com/iOfficeAI/OfficeCLI)** · 33,988★ · Library / tool · C# · Hot  
  Single binary that lets agents read, edit and render Word, Excel and PowerPoint without Office — renders to HTML/PNG so the agent can look at its own work.  
  <sub>topics: agent, ai, cli, office, skills, openclaw, claude-code, codex</sub>
- **[genspark-ai/genoffice](https://github.com/genspark-ai/genoffice)** · 14,614★ · App / workspace · TypeScript · Hot  
  Open-source AI office suite — docs, sheets, slides, PDF, Markdown and HTML editors with a built-in agent.  
  <sub>topics: office-suite, ai-agent, ai, spreadsheet, pdf-editor, docx, xlsx, pptx</sub>
- **[pymupdf/PyMuPDF](https://github.com/pymupdf/PyMuPDF)** · 11,299★ · Library / tool · Python · Classic  
  Layout-aware PDF engine: extract, render and edit PDFs and Office files; the dependable last mile for exports.  
  <sub>topics: mupdf, xps, pdf-documents, epub, ocr, pdf, font, python</sub>

### Diagrams & explainers

_The fastest-growing corner: skills that turn a plan or a codebase into a diagram or a one-page explainer._

- **[tt-a1i/archify](https://github.com/tt-a1i/archify)** · 108,765★ · Agent skill · JavaScript · Rising  
  Turn an idea, plan or codebase into an interactive diagram or one-page answer — 10 diagram types, PR walkthroughs, story videos.  
  <sub>topics: architecture-diagram, developer-tools, system-design, agent-skills, codex, opencode, deepseek-harness, dsh-plugin</sub>
- **[cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)** · 81,720★ · Agent skill · HTML · Hot  
  Editorial diagrams as one self-contained HTML + SVG file in your brand; 54 types, explicitly 'no Mermaid slop'.  
  <sub>topics: agent-skills, claude-code, codex, data-visualization, diagrams, drawio, mermaid, svg</sub>
- **[haydenschmitty/floorplan](https://github.com/haydenschmitty/floorplan)** · 8,054★ · Agent skill · JavaScript · Hot  
  Claude or Codex reads your codebase and draws an interactive, plain-English map of it.  
  <sub>topics: ai-coding, architecture-diagram, claude, claude-code, claude-code-plugin, codebase-visualization, developer-tools, onboarding</sub>
- **[likec4/likec4](https://github.com/likec4/likec4)** · 6,538★ · Library / tool · TypeScript · Classic  
  Architecture-as-code: live diagrams generated from a model kept next to your code.  
  <sub>topics: architecture, architecture-as-code, c4, diagrams</sub>
- **[obsidianmd/pele](https://github.com/obsidianmd/pele)** · 5,043★ · Library / tool · TypeScript · Hot  
  Small, synchronous, dependency-free Mermaid-to-SVG renderer, themable with CSS variables.  
  <sub>topics: charts, mermaid, mermaid-diagrams, mermaidjs, diagramming, diagrams</sub>

### Generative UI

_Skip the file entirely: the model returns structured UI that your app renders live._

- **[CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit)** · 39,257★ · Library / tool · TypeScript · Classic  
  Frontend stack for agents and generative UI (React, Angular, mobile, Slack); makers of the AG-UI protocol.  
  <sub>topics: ai, llm, nextjs, open-source, react, reactjs, ts, typescript</sub>
- **[vercel-labs/json-render](https://github.com/vercel-labs/json-render)** · 20,102★ · Library / tool · TypeScript · Hot  
  Vercel Labs' generative-UI framework: the model emits JSON, your component catalogue renders it.  
  <sub>topics: —</sub>

## Spotlight: design you install into your agent

| Form | Repos | ★ combined | Share of stars |
|---|---|---|---|
| Agent skill | 7 | 257,433 | 37% |
| App / workspace | 4 | 150,134 | 21% |
| Library / tool | 10 | 156,953 | 22% |
| Collection | 1 | 139,649 | 20% |

A skill is a folder of instructions and templates that a coding agent loads on demand. It needs no server, no account and no new app, which is why three of the biggest newcomers here (`archify`, `diagram-design`, `huashu-design`) are skills. The trade-off: output quality depends on the model running the skill, and there is no shared canvas for a team.

## Graph analysis — how they relate

**Community clustering.** These 22 tools span **12 of the graph's 47 communities** — the field is spread out, not one cluster yet.

- **Community 1** (3): `nexu-io/open-design`, `iOfficeAI/OfficeCLI`, `genspark-ai/genoffice`
- **Community 3** (3): `tt-a1i/archify`, `cathrynlavery/diagram-design`, `haydenschmitty/floorplan`
- **Community 22** (2): `shader-effects-inc/shaders`, `vercel-labs/json-render`
- **Community 6** (2): `VoltAgent/awesome-design-md`, `nicobailon/visual-explainer`
- **Community 7** (2): `miqdadbadjuber/anti-slop`, `obsidianmd/pele`
- **Community 0** (2): `erkamyaman/unslop-anything`, `presenton/presenton`
- **Community 13** (2): `GLips/Figma-Context-MCP`, `CopilotKit/CopilotKit`
- **Community 8** (2): `marp-team/marp`, `likec4/likec4`

**Centrality (PageRank in the full graph)** — the most hub-like tools here:

- `genspark-ai/genoffice` — PageRank 0.0019
- `erkamyaman/unslop-anything` — PageRank 0.0011
- `vercel-labs/json-render` — PageRank 0.0007
- `Manavarya09/design-extract` — PageRank 0.0004
- `iOfficeAI/OfficeCLI` — PageRank 0.0004
- `alchaincyf/huashu-design` — PageRank 0.0003
- `lnkiai/m3e-canvas` — PageRank 0.0003
- `cathrynlavery/diagram-design` — PageRank 0.0003

**Direct links between these tools** (strongest similarity edges):

- `genspark-ai/genoffice` ⇄ `iOfficeAI/OfficeCLI` (w=0.360) — topics: ai, docx, xlsx, pptx
- `shader-effects-inc/shaders` ⇄ `lnkiai/m3e-canvas` (w=0.266) — topics: react
- `shader-effects-inc/shaders` ⇄ `obsidianmd/pele` (w=0.250)
- `obsidianmd/pele` ⇄ `cathrynlavery/diagram-design` (w=0.167) — topics: mermaid, diagrams
- `marp-team/marp` ⇄ `presenton/presenton` (w=0.127) — topics: presentation
- `Manavarya09/design-extract` ⇄ `VoltAgent/awesome-design-md` (w=0.115) — topics: design-system, design-tokens, figma
- `erkamyaman/unslop-anything` ⇄ `nicobailon/visual-explainer` (w=0.050)

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Most of this field is months old: read `Lifecycle` and `Releases` before building on it.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| genspark-ai/genoffice | 89 | Hot | very active | 3 | 30% | 48 |
| CopilotKit/CopilotKit | 84 | Classic | very active | 2 | 34% | 1503 |
| nexu-io/open-design | 83 | Hot | very active | 2 | 45% | 46 |
| erkamyaman/unslop-anything | 80 | Hot | very active | 1 | 87% | 11 |
| pymupdf/PyMuPDF | 80 | Classic | very active | 1 | 50% | 176 |
| presenton/presenton | 79 | Hot | very active | 1 | 53% | 83 |
| iOfficeAI/OfficeCLI | 79 | Hot | very active | 1 | 96% | 158 |
| vercel-labs/json-render | 79 | Hot | very active | 2 | 45% | 242 |
| likec4/likec4 | 78 | Classic | very active | 1 | 63% | 187 |
| alchaincyf/huashu-design | 76 | Hot | very active | 1 | 82% | 9 |
| miqdadbadjuber/anti-slop | 76 | Hot | very active | 1 | 68% | 55 |
| Manavarya09/design-extract | 76 | Rising | very active | 1 | 99% | 36 |
| tt-a1i/archify | 76 | Rising | very active | 1 | 98% | 31 |
| obsidianmd/pele | 73 | Hot | active | 1 | 92% | 22 |
| nicobailon/visual-explainer | 72 | Hot | very active | 1 | 86% | 26 |
| haydenschmitty/floorplan | 72 | Hot | very active | 1 | 89% | 25 |
| shader-effects-inc/shaders | 68 | Hot | very active | 1 | 91% | 10 |
| lnkiai/m3e-canvas | 65 | Hot | very active | 1 | 66% | 1 |
| cathrynlavery/diagram-design | 64 | Hot | very active | 1 | 50% | 0 |
| GLips/Figma-Context-MCP | 52 | Declining | active | 0 | 0% | 29 |
| VoltAgent/awesome-design-md | 46 | Rising | active | 1 | 92% | 0 |
| marp-team/marp | 40 | Mature | active | 1 | 100% | 0 |

**Watch:** `GLips/Figma-Context-MCP` (Declining) — still useful, but check for a maintained fork or alternative first.

## Which one should you use?

| If you want… | Start with | Why |
|---|---|---|
| A deck from a prompt, self-hosted | `presenton/presenton` | Full generator with templates and an API; a Gamma/Canva replacement you run yourself. |
| Slides your agent writes and you can diff | `marp-team/marp` | Plain Markdown in, PPTX/PDF/HTML out; reviewable in git. |
| A finished design from one sentence, inside Claude Code | `alchaincyf/huashu-design` | Proposes several directions, exports editable PPTX and infographics. |
| A team workspace for AI design | `nexu-io/open-design` | Shared canvas, feedback and iteration across many output types. |
| Diagrams that do not look like Mermaid defaults | `cathrynlavery/diagram-design` | 54 diagram types as self-contained HTML + SVG in your brand. |
| To explain a plan or codebase to someone else | `tt-a1i/archify` or `haydenschmitty/floorplan` | Interactive diagrams and one-page answers; floorplan maps a codebase in plain English. |
| Real .docx/.xlsx/.pptx from an agent | `iOfficeAI/OfficeCLI` | Single binary, no Office install, renders to PNG so the agent can check its work. |
| Output that matches a brand | `VoltAgent/awesome-design-md` + `Manavarya09/design-extract` | Ready DESIGN.md files, or extract tokens from any site. |
| To stop the AI look | `miqdadbadjuber/anti-slop` or `erkamyaman/unslop-anything` | Rules up front, or a fix-up pass on an existing app. |
| Answers that render as live UI | `vercel-labs/json-render` or `CopilotKit/CopilotKit` | Model emits structured UI against your own component catalogue. |

## Article kit

Ready-made material for a post or article, computed from the same snapshot as the tables above.

**Possible headlines**

- Your agent makes the deck now
- The design tool you install into your agent
- The new bottleneck in AI design is taste

**Five findings, with numbers**

1. 22 open-source tools in this space hold 704,169 GitHub stars; 16 of them were created in 2026 and hold 86% of those stars.
2. Agent skills are the largest form at 37% of the stars, against 21% for standalone apps. The three biggest repos are `awesome-design-md` (139,649★), `open-design` (112,065★), `archify` (108,765★).
3. 3 of the 7 skills name HTML as their output format: for those, the agent designs a web page first and converts to Office or PDF only when a reader needs it.
4. 5 tools exist only to give agents taste (brand files, design tokens, anti-slop rules); the most-starred of them, `awesome-design-md`, has 139,649★.
5. The missing piece is seeing: tools that render the result back to the agent (`OfficeCLI`'s render-to-PNG) close the loop that makes output usable without a human redo.

**Caveats to state in the article**

- Stars measure attention, not quality or usage; several of the biggest repos are under a year old.
- This is one curated collection of starred repos, not a census of GitHub.
- Numbers are from the `2026-12-12` snapshot and move weekly.

## Adjacent (deliberately not listed)

- **excalidraw/excalidraw** (137,323★) — hand-drawn whiteboard — covered in the *charting stack* report
- **jgraph/drawio-desktop** (64,400★) — classic diagram editor — covered in the *charting stack* report
- **microsoft/markitdown** (201,250★) — Office → Markdown for reading, not making — see *document extraction*
- **python-openxml/python-docx** (5,791★) — Word files from Python — see *document extraction*; no push for months
- **lemomo-ai/lemo-opuscar** (28,927★) — film styles for Claude Code — see *video creation*
- **veedstudio/open-edit** (1,883★) — agent video pipeline that also makes slides — see *video creation*
- **serenakeyitan/awesome-notebookLM-prompts** (4,853★) — NotebookLM slide prompts — a prompt list, no push in ~6 months
- **officecli/officecli** (116★) — different project from iOfficeAI/OfficeCLI despite the name; 116★, no push in ~4 months
- **meta/lexical** (24,093★) — text-editor framework — a building block, not AI design
- **konvajs/konva** (15,115★) — canvas framework for editors and whiteboards — a building block, not AI design

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json`. No external calls; fully reproducible.
- **Selection**: keyword scan (slide / presentation / pptx / office / design / diagram / figma / generative UI / DESIGN.md) over name, description and topics, then manual curation. Charting libraries, document *extraction* and video tools are routed to their own reports.
- **Form** (skill / app / library / collection) is assigned by hand from each README.
- **HTML count** matches 'html' in a skill's description or curated blurb — a lower bound, not a full audit.
- Health, lifecycle and bus factor are precomputed at snapshot time and may lag GitHub.

<sub>Tools covered: 22 · Snapshot: 2026-12-12T23:32:31.551Z</sub>
