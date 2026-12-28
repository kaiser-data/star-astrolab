# Pseudonymizing & Anonymizing Data — How-To, Landscape & Task Rankings

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities). The how-to sections draw on GDPR, EDPB/Article 29 guidance and HIPAA; see Methodology.
>
> Generated 2026-12-28 by `scripts/reports/data_anonymization.py` (regenerate any time — no API cost).

![Top tools by stars](assets/data-anonymization-top-tools.svg)

![Tools per category](assets/data-anonymization-categories.svg)


## Executive summary

- **First decide which one you need.** *Pseudonymized* data can be linked back to people with a key or mapping table. It is still personal data (GDPR Art. 4(5)). *Anonymized* data cannot be linked back by anyone with reasonable means, so it leaves GDPR scope (Recital 26). True anonymization is much harder than it looks and usually costs more data utility.
- **The default recipe for text** is layered detection (rules and checksums for structured IDs, a NER model for names), then a *keyed* transformation: realistic fake values or reversible tokens, with the key kept somewhere else. Then measure what was missed.
- **For tables** the risk is not the obvious IDs but *quasi-identifiers*: ZIP code, birth date and sex together single out most people. Generalize them (k-anonymity with `arx`), add noise (differential privacy), or release synthetic data.
- **Never** use an unsalted hash as a pseudonym (emails and phone numbers can be brute-forced back), never treat a black box over PDF text as redaction, and never send text to a cloud LLM *in order to* anonymize it.
- **22 tools** in your stars (**108,744★** combined), by role:
  - **PII engine** (3): `presidio`, `Anonymizer`, `phileas`
  - **Detection model** (5): `spaCy`, `GLiNER`, `privacy-filter`, `GLiNER2`, `rizzo-pii`
  - **LLM privacy gateway** (2): `datafog-python`, `better-privacy`
  - **Database & test data** (2): `faker`, `greenmask`
  - **Statistical anonymization & DP** (4): `differential-privacy`, `opacus`, `arx`, `opendp`
  - **Synthetic data** (2): `SDV`, `mostlyai`
  - **Images, video & documents** (2): `pdf-redactor`, `deid`
  - **Privacy-preserving computation** (2): `PySyft`, `flower`

## Pseudonymization vs. anonymization

| | Pseudonymization | Anonymization |
|---|---|---|
| **Reversible?** | Yes, with the key or mapping table | No, not by anyone using reasonable means |
| **Legal status (GDPR)** | Still personal data; a recommended safeguard (Art. 4(5), 25, 32) | Not personal data any more (Recital 26) |
| **Keeps utility?** | Fully: records stay linkable over time | Partly: generalization, noise or synthesis trade off detail |
| **Typical use** | Sending text to an LLM, analytics on user IDs, dev databases | Open data releases, published statistics, shared research sets |
| **Main failure** | Key stored next to the data; guessable tokens | Re-identification via quasi-identifiers or linkage to other data |

The Article 29 Working Party (Opinion 05/2014) tests anonymization against three risks. Use them as a checklist: **singling out** (can one person's record be isolated?), **linkability** (can two records about the same person be connected?) and **inference** (can an attribute be deduced with high probability?). If any answer is yes, you have pseudonymized data, whatever you call it.

## Techniques, from weakest to strongest

| Technique | What it does | Reversible | Good for | Watch out |
|---|---|---|---|---|
| **Redaction / masking** | Replace with `[PERSON]` or `****` | No | Logs, documents for humans | Missed entities stand out less in context; destroys utility |
| **Fake substitution** | Replace with a realistic fake (`Faker`) | No (yes with a mapping) | Training data, demos, readable text | Keep it consistent: the same person needs the same fake |
| **Keyed tokenization (HMAC)** | Deterministic token from a secret key | Only with a lookup table | Joins across tables, analytics on users | Plain SHA-256 of an email is *not* this; it can be brute-forced |
| **Encryption (incl. format-preserving)** | Encrypt the value, decrypt later | Yes, with the key | LLM round trips, controlled re-identification | Key management is the whole security |
| **Generalization / suppression** | Birth date → year, ZIP → region; drop outliers | No | Tabular microdata releases | Measure k / l / t; tools like `arx` do this |
| **Differential privacy** | Add calibrated noise to results or training | No | Published statistics, ML training | Budget (epsilon) gets used up with every query |
| **Synthetic data** | Generate new records with the same statistics | No | Test data, sharing data for modelling | Can copy real outliers; run privacy metrics |

## A recipe that holds up

1. **Inventory and minimise.** List which fields and free-text sources hold personal data. Delete what you don't need. Data you never keep needs no anonymizing.
2. **Classify identifiers.** *Direct* (name, email, IBAN, ID numbers), *quasi* (ZIP, birth date, job title, rare diagnosis) and *sensitive* attributes. Job titles and roles identify people too: "Head of Data, Berlin office" is one person.
3. **Pick the goal.** Do you need to re-identify later (pseudonymize) or never (anonymize)? That decides the technique row above.
4. **Detect in layers.** Regex + checksums for structured IDs, a NER model for names and places, and a *dictionary of known names* when the people are known (customers, colleagues). The dictionary layer is deterministic and catches what models miss.
5. **Transform with a key you keep elsewhere.** The mapping table or HMAC key lives in a separate store with its own access control, never next to the data and never in anything an AI tool can read.
6. **Measure residual risk.** Run detection recall on a labelled sample in your language. For tables, compute k-anonymity or run a linkage attack. Grep the output for every known name.
7. **Govern and repeat.** Write down what was done (GDPR accountability), re-check when data or models change, and keep re-identification to one audited place.

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits.

| Tool | Category | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [explosion/spaCy](https://github.com/explosion/spaCy) | Detection model | Python | MIT | 34,179 (▲22) | Classic | 71 | very active | 3d ago | 12.5y | 2 |
| [joke2k/faker](https://github.com/joke2k/faker) | Database & test data | Python | MIT | 19,568 (▲14) | Classic | 79 | very active | 11d ago | 14.1y | 28 |
| [data-privacy-stack/presidio](https://github.com/data-privacy-stack/presidio) | PII engine | Python | MIT | 12,876 (▲442) | Classic | 89 | very active | 1d ago | 8.7y | 26 |
| [OpenMined/PySyft](https://github.com/OpenMined/PySyft) | Privacy-preserving computation | Python | Apache-2.0 | 10,071 (▼2) | Classic | 67 | very active | 5d ago | 9.5y | 4 |
| [flwrlabs/flower](https://github.com/flwrlabs/flower) | Privacy-preserving computation | Python | Apache-2.0 | 7,255 (▲4) | Classic | 89 | very active | 1d ago | 6.9y | 16 |
| [urchade/GLiNER](https://github.com/urchade/GLiNER) | Detection model | Python | Apache-2.0 | 4,412 (▲24) | Classic | 75 | very active | 4d ago | 3.1y | 18 |
| [sdv-dev/SDV](https://github.com/sdv-dev/SDV) | Synthetic data | Python | NOASSERTION | 3,623 (▲2) | Classic | 80 | very active | 1d ago | 8.6y | 6 |
| [google/differential-privacy](https://github.com/google/differential-privacy) | Statistical anonymization & DP | Go | Apache-2.0 | 3,385 (▼2) | Classic | 74 | very active | 5d ago | 7.3y | 16 |
| [openai/privacy-filter](https://github.com/openai/privacy-filter) | Detection model | Python | Apache-2.0 | 2,857 (▲4) | Declining | 9 | stale | 8mo ago | 8mo | 0 |
| [fastino-ai/GLiNER2](https://github.com/fastino-ai/GLiNER2) | Detection model | Python | Apache-2.0 | 2,566 (▲19) | Hot | 78 | very active | 5d ago | 1.5y | 13 |
| [meta-pytorch/opacus](https://github.com/meta-pytorch/opacus) | Statistical anonymization & DP | Python | Apache-2.0 | 1,977 | Mature | 32 | slowing | 3mo ago | 7.1y | 0 |
| [GreenmaskIO/greenmask](https://github.com/GreenmaskIO/greenmask) | Database & test data | Go | Apache-2.0 | 1,831 (▲7) | Classic | 74 | very active | 5d ago | 3.1y | 10 |
| [Rizzo-AI-Academy/rizzo-pii](https://github.com/Rizzo-AI-Academy/rizzo-pii) | Detection model | Python | MIT | 1,378 (▲10) | Rising | 54 | active | 1mo ago | 6mo | 1 |
| [mostly-ai/mostlyai](https://github.com/mostly-ai/mostlyai) | Synthetic data | Python | Apache-2.0 | 809 (▲2) | Classic | 70 | very active | 25d ago | 3.0y | 4 |
| [arx-deidentifier/arx](https://github.com/arx-deidentifier/arx) | Statistical anonymization & DP | Java | Apache-2.0 | 741 (▼2) | Mature | 50 | active | 3d ago | 13.7y | 3 |
| [opendp/opendp](https://github.com/opendp/opendp) | Statistical anonymization & DP | Rust | MIT | 458 | Classic | 74 | very active | 1d ago | 5.9y | 8 |
| [JoshData/pdf-redactor](https://github.com/JoshData/pdf-redactor) | Images, video & documents | Python | CC0-1.0 | 214 | Abandoned | 2 | stale | 2.5y ago | 10.2y | 0 |
| [pydicom/deid](https://github.com/pydicom/deid) | Images, video & documents | Python | MIT | 184 (▼1) | Mature | 44 | active | 1mo ago | 9.5y | 2 |
| [NVIDIA-NeMo/Anonymizer](https://github.com/NVIDIA-NeMo/Anonymizer) | PII engine | Python | Apache-2.0 | 154 (▲4) | Hot | 78 | very active | 5d ago | 11mo | 11 |
| [philterd/phileas](https://github.com/philterd/phileas) | PII engine | Java | Apache-2.0 | 117 | Classic | 78 | very active | 1d ago | 4.6y | 6 |
| [DataFog/datafog-python](https://github.com/DataFog/datafog-python) | LLM privacy gateway | Python | MIT | 84 (▲2) | Classic | 69 | active | 1mo ago | 3.5y | 2 |
| [CarlosZiegler/better-privacy](https://github.com/CarlosZiegler/better-privacy) | LLM privacy gateway | TypeScript | Apache-2.0 | 5 | Declining | 26 | slowing | 4mo ago | 5mo | 0 |

## Task rankings: which tool for which job

Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a tool fits the job. Rows with fewer than three good options show a dash.

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Redact PII in free text (English)** | `presidio`: rules + NER + checksums, most operators, biggest community | `privacy-filter`: one small model, long context, tunable recall | `phileas`: policy language when you need it on the JVM | Presidio's detection is only as good as its NER: plug in a transformer or GLiNER model for real recall. |
| **Reversible pseudonymization before calling a cloud LLM** | `better-privacy`: built for the round trip: tokenize, call, restore | `rizzo-pii`: same workflow with a local dictionary (Italian) | `presidio`: encrypt operator + DeanonymizeEngine | Keep the mapping or key local. Output is still personal data under GDPR Art. 4(5). |
| **Stop PII leaking from an AI agent (Claude Code, gateways)** | `datafog-python`: ready-made Claude Code hook + LiteLLM guardrail | `better-privacy`: proxy-style integration for apps | `presidio`: build your own hook on the analyzer | Enforce in code at the boundary; a policy nobody runs fails the first tired evening. |
| **Anonymize a text dataset for training or sharing** | `Anonymizer`: context-aware substitutes keep text natural | `privacy-filter`: fast bulk tagging, fine-tune on your domain | `presidio`: batch mode with Faker operators | Realistic substitutes (not [REDACTED]) make missed names much harder to spot. |
| **Non-English or domain-specific identifiers** | `GLiNER`: zero-shot labels, multilingual checkpoints | `privacy-filter`: fine-tune on a few hundred labelled examples | `rizzo-pii`: the example of a domain model done right (Italian legal) | Measure recall on *your* language: default spaCy models miss many German names. |
| **Production database → dev/staging copy** | `greenmask`: drop-in pg_dump, deterministic, subsets | `faker`: for hand-rolled masking scripts | — | Use keyed deterministic transforms so foreign keys still join after masking. |
| **Release tabular microdata (research, statistics)** | `arx`: k-anonymity / l-diversity with a risk report | `SDV`: synthetic alternative with privacy metrics | `mostlyai`: synthetic with built-in safeguards | Quasi-identifiers (ZIP + birth date + sex) re-identify most people; generalize them. |
| **Publish aggregate statistics with a formal guarantee** | `differential-privacy`: battle-tested, Beam pipelines at scale | `opendp`: vetted library with privacy accounting | `arx`: DP option inside a GUI tool | Differential privacy is the only technique here with a mathematical guarantee; choose epsilon deliberately. |
| **Train ML models on sensitive data** | `opacus`: DP-SGD stops memorization of single records | `flower`: data stays at each site | `PySyft`: code goes to the data, not the other way | Models memorize: unprotected LLM fine-tunes can reproduce training PII verbatim. |
| **Fake test or demo data from scratch** | `faker`: invents names, addresses, dates and more; needs no source data | — | — | Generate from a fixed seed so tests and screenshots stay the same between runs. |
| **Realistic synthetic copy of a dataset you already have** | `mostlyai`: keeps the statistical shape of the original | `SDV`: multi-table, relational | — | Synthetic data is not anonymous by default: check for copied rows and outliers. |
| **Faces and people in images or video** | — | — | — | No pick left: `deface` was archived upstream in December 2026, and nothing else in these stars blurs faces (`presidio` only redacts text inside images). Strip EXIF/GPS metadata too; it identifies people as surely as a face. |
| **Medical data (PHI, DICOM)** | `deid`: DICOM header rules + pixel cleaning | `presidio`: DicomImageRedactorEngine for burned-in text | `phileas`: PHI-focused text and PDF redaction | HIPAA: Safe Harbor (remove 18 identifiers) or Expert Determination. |
| **Redact PDFs** | `pdf-redactor`: removes the text layer itself | `phileas`: policy-driven PDF redaction | `presidio`: image redactor for scanned pages | A black rectangle over text is not redaction: the text stays copyable. |

## By category

### PII engine

_Frameworks that find personal data and transform it, with pluggable detectors and operators. Start here for text._

- **[data-privacy-stack/presidio](https://github.com/data-privacy-stack/presidio)** · 12,876★ · Python · Classic  
  The reference framework (ex-Microsoft): analyzer (regex + checksums + spaCy/transformer NER) and anonymizer with replace / redact / mask / hash / encrypt operators, plus a deanonymizer, image and DICOM redactors.  
  <sub>topics: python, pii, privacy, data-anonymization, de-identification, data-masking, transformers, pii-detection</sub>
- **[NVIDIA-NeMo/Anonymizer](https://github.com/NVIDIA-NeMo/Anonymizer)** · 154★ · Python · Hot  
  Batch anonymization for datasets: GLiNER-PII detection with LLM validation, then substitute, redact, annotate or hash (keyed, local).  
  <sub>topics: anonymization-pipeline, contextual-privacy, llm, nvidia, nvidia-nemo, pii-anonymization, sdg</sub>
- **[philterd/phileas](https://github.com/philterd/phileas)** · 117★ · Java · Classic  
  Java PII/PHI redaction engine behind Philter: policies written in PhiSQL, GLiNER models for free-text names, text and PDF input.  
  <sub>topics: anonymize, deidentification, deidentify, phi, pii, redact, redaction, personally-identifiable-information</sub>

### Detection model

_The models that do the finding. Recall on your language and domain decides everything downstream, so test them on your own data._

- **[explosion/spaCy](https://github.com/explosion/spaCy)** · 34,179★ · Python · Classic  
  Industrial NLP: Presidio's default NER backbone. Multilingual pipelines, but small models miss many names outside English.  
  <sub>topics: natural-language-processing, data-science, machine-learning, python, cython, nlp, artificial-intelligence, ai</sub>
- **[urchade/GLiNER](https://github.com/urchade/GLiNER)** · 4,412★ · Python · Classic  
  Zero-shot NER: name the entity types at runtime. The detector inside NeMo Anonymizer and Phileas, and an optional Presidio recognizer.  
  <sub>topics: information-extraction, large-language-models, named-entity-recognition, natural-language-processing, prompt-tuning</sub>
- **[openai/privacy-filter](https://github.com/openai/privacy-filter)** · 2,857★ · Python · Declining  
  Apache-2.0 token classifier for PII (1.5B total / 50M active parameters, 128k context): runs on a laptop, fine-tunable, adjustable precision/recall.  
  <sub>topics: —</sub>
- **[fastino-ai/GLiNER2](https://github.com/fastino-ai/GLiNER2)** · 2,566★ · Python · Hot  
  Schema-based successor to GLiNER: entities, classification and structured extraction in one small model.  
  <sub>topics: —</sub>
- **[Rizzo-AI-Academy/rizzo-pii](https://github.com/Rizzo-AI-Academy/rizzo-pii)** · 1,378★ · Python · Rising  
  0.3B CPU-friendly model for Italian legal text (22 categories incl. codice fiscale) with a local placeholder dictionary to anonymize, call a frontier LLM, then restore.  
  <sub>topics: anonymization, gdpr, italian, legal-tech, llm, local-first, mmbert, named-entity-recognition</sub>

### LLM privacy gateway

_Sit between your app or agent and a model provider: pseudonymize on the way out, restore on the way back._

- **[DataFog/datafog-python](https://github.com/DataFog/datafog-python)** · 84★ · Python · Classic  
  Offline PII firewall for agents: regex fast path, optional spaCy/GLiNER, plus a Claude Code hook and a LiteLLM guardrail that stop PII before it leaves the machine.  
  <sub>topics: data-privacy, nlp, python, sdk, pii, pii-detection, pii-redaction, data-protection</sub>
- **[CarlosZiegler/better-privacy](https://github.com/CarlosZiegler/better-privacy)** · 5★ · TypeScript · Declining  
  Self-hosted TypeScript layer: swaps PII for reversible tokens before the prompt leaves, restores originals in the response; per-type policies (tokenize vs. redact).  
  <sub>topics: —</sub>

### Database & test data

_Masking whole databases for dev and staging while keeping referential integrity, plus the fake-value generator most of them use._

- **[joke2k/faker](https://github.com/joke2k/faker)** · 19,568★ · Python · Classic  
  The fake-value generator: realistic names, addresses, IBANs per locale. The usual source of replacement values for pseudonyms.  
  <sub>topics: python, fake, testing, dataset, fake-data, test-data, test-data-generator, faker</sub>
- **[GreenmaskIO/greenmask](https://github.com/GreenmaskIO/greenmask)** · 1,831★ · Go · Classic  
  pg_dump-compatible dump proxy that masks, subsets and synthesizes Postgres (MySQL beta) data; deterministic hash engine keeps joins intact.  
  <sub>topics: golang, obfuscation, postgresql, security, security-tools, anonymization, synthetic-data, go</sub>

### Statistical anonymization & DP

_Anonymization with measurable guarantees: k-anonymity family for microdata, differential privacy for statistics and training._

- **[google/differential-privacy](https://github.com/google/differential-privacy)** · 3,385★ · Go · Classic  
  Google's DP libraries (C++/Go/Java) and Privacy on Beam: noisy counts, sums and means with a privacy budget.  
  <sub>topics: privacy, differential-privacy, anonymization</sub>
- **[meta-pytorch/opacus](https://github.com/meta-pytorch/opacus)** · 1,977★ · Python · Mature  
  DP-SGD for PyTorch: train models whose weights cannot memorize individual training records.  
  <sub>topics: differential-privacy, privacy-preserving-machine-learning, deep-learning, machine-learning, neural-network, pytorch</sub>
- **[arx-deidentifier/arx](https://github.com/arx-deidentifier/arx)** · 741★ · Java · Mature  
  The classic desktop/Java tool for microdata: k-anonymity, l-diversity, t-closeness, DP, with re-identification risk analysis and utility metrics.  
  <sub>topics: arx, privacy, data-anonymization, de-identification, data-analytics, open-source, cross-platform</sub>
- **[opendp/opendp](https://github.com/opendp/opendp)** · 458★ · Rust · Classic  
  Harvard/OpenDP core library (Rust, Python bindings) of vetted DP measurements, with composable privacy accounting.  
  <sub>topics: opendp, differential-privacy, privacy, dp-programming-framework</sub>

### Synthetic data

_Generate new records that keep the statistical shape. Useful, but only anonymous if the generator does not copy real records._

- **[sdv-dev/SDV](https://github.com/sdv-dev/SDV)** · 3,623★ · Python · Classic  
  Synthetic Data Vault: single-table, multi-table and sequential generators plus quality and privacy metrics.  
  <sub>topics: synthetic-data, machine-learning, relational-datasets, multi-table, time-series, synthetic-data-generation, sdv, data-generation</sub>
- **[mostly-ai/mostlyai](https://github.com/mostly-ai/mostlyai)** · 809★ · Python · Classic  
  MOSTLY AI's open SDK: tabular synthetic data with built-in privacy safeguards and fidelity reports; runs locally.  
  <sub>topics: synthetic-data, differential-privacy, privacy-enhancing-technologies</sub>

### Images, video & documents

_Faces, medical images and PDFs: formats where the identifying data hides in pixels, metadata or hidden text layers._

- **[JoshData/pdf-redactor](https://github.com/JoshData/pdf-redactor)** · 214★ · Python · Abandoned  
  Regex redaction of a PDF's text layer: removes the text itself, not just a black box drawn over it.  
  <sub>topics: —</sub>
- **[pydicom/deid](https://github.com/pydicom/deid)** · 184★ · Python · Mature  
  Rule-based de-identification of DICOM headers (and pixel-region cleaning) for medical imaging.  
  <sub>topics: dicom, pydicom, medical, medical-images, deidentify, anonymize</sub>

### Privacy-preserving computation

_Avoid moving the data at all: send the code or the training to where the data lives._

- **[OpenMined/PySyft](https://github.com/OpenMined/PySyft)** · 10,071★ · Python · Classic  
  Remote data science: run approved code against data that stays on the owner's server.  
  <sub>topics: deep-learning, secure-computation, pytorch, privacy, cryptography, python, syft, federated-learning</sub>
- **[flwrlabs/flower](https://github.com/flwrlabs/flower)** · 7,255★ · Python · Classic  
  Federated learning framework: train across sites without pooling the raw data.  
  <sub>topics: flower, federated-learning, federated-learning-framework, federated-analytics, fleet-learning, fleet-intelligence, deep-learning, machine-learning</sub>

## Spotlight: the mistakes that re-identify people

- **Unsalted hashes.** `sha256(email)` looks random but anyone with a list of emails can recompute it. Use HMAC with a secret key, or random tokens with a lookup table.
- **Quasi-identifiers left in.** Latanya Sweeney showed in 2000 that ZIP code, birth date and sex alone identify about 87% of the US population. Removing names is not enough for tables.
- **Free text.** Notes and tickets carry names, roles and events that no column schema lists. NER recall below 100% means some always slip through: layer detectors, use realistic substitutes, and check samples by hand.
- **LLM anonymizers on cloud models.** Sending the raw text to a hosted model to anonymize it has already disclosed it. Run LLM-based tools (`NeMo Anonymizer`) only against a local model.
- **Metadata and hidden layers.** EXIF GPS in photos, DICOM headers, burned-in text on scans, PDF text under a black box, document author fields.
- **Mapping file next to the data.** Then it was never pseudonymized. Separate storage, separate permissions, never readable by AI tools.
- **Synthetic data trusted blindly.** Generators can memorize rare records; compare nearest-neighbour distances to the real data before release.

## Graph analysis: how they relate

**Community clustering.** These 22 tools span **8 of the graph's 48 communities**. Privacy tooling is spread out: it touches NLP, databases, ML training and media.

- **Community 2** (5): `data-privacy-stack/presidio`, `philterd/phileas`, `Rizzo-AI-Academy/rizzo-pii`, `pydicom/deid`, `JoshData/pdf-redactor`
- **Community 14** (5): `urchade/GLiNER`, `explosion/spaCy`, `meta-pytorch/opacus`, `sdv-dev/SDV`, `flwrlabs/flower`
- **Community 1** (4): `CarlosZiegler/better-privacy`, `joke2k/faker`, `google/differential-privacy`, `opendp/opendp`
- **Community 9** (3): `NVIDIA-NeMo/Anonymizer`, `openai/privacy-filter`, `fastino-ai/GLiNER2`
- **Community 6** (2): `GreenmaskIO/greenmask`, `OpenMined/PySyft`

**Centrality (PageRank in the full 3,472-repo graph):**

- `google/differential-privacy` — PageRank 0.0006
- `meta-pytorch/opacus` — PageRank 0.0005
- `explosion/spaCy` — PageRank 0.0005
- `DataFog/datafog-python` — PageRank 0.0004
- `openai/privacy-filter` — PageRank 0.0004
- `urchade/GLiNER` — PageRank 0.0003
- `mostly-ai/mostlyai` — PageRank 0.0003
- `OpenMined/PySyft` — PageRank 0.0003
- `fastino-ai/GLiNER2` — PageRank 0.0003
- `NVIDIA-NeMo/Anonymizer` — PageRank 0.0003

**Direct links between tools in this report** (top similarity edges):

- `opendp/opendp` ⇄ `google/differential-privacy` (w=0.487) — topics: differential-privacy, privacy; authors: autoCAT6
- `DataFog/datafog-python` ⇄ `data-privacy-stack/presidio` (w=0.308) — topics: data-privacy, nlp, python, pii
- `Rizzo-AI-Academy/rizzo-pii` ⇄ `data-privacy-stack/presidio` (w=0.235) — topics: anonymization, named-entity-recognition, pii, privacy
- `philterd/phileas` ⇄ `data-privacy-stack/presidio` (w=0.172) — topics: phi, pii, personally-identifiable-information; authors: vamsibvv
- `mostly-ai/mostlyai` ⇄ `opendp/opendp` (w=0.167) — topics: differential-privacy
- `pydicom/deid` ⇄ `philterd/phileas` (w=0.133) — topics: deidentify, anonymize
- `arx-deidentifier/arx` ⇄ `data-privacy-stack/presidio` (w=0.125) — topics: privacy, data-anonymization, de-identification
- `fastino-ai/GLiNER2` ⇄ `urchade/GLiNER` (w=0.117) — authors: maxwbuckley

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle + activity before adopting.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| data-privacy-stack/presidio | 89 | Classic | very active | 6 | 13% | 51 |
| flwrlabs/flower | 89 | Classic | very active | 3 | 29% | 64 |
| sdv-dev/SDV | 80 | Classic | very active | 2 | 32% | 117 |
| joke2k/faker | 79 | Classic | very active | 1 | 60% | 450 |
| philterd/phileas | 78 | Classic | very active | 1 | 89% | 21 |
| NVIDIA-NeMo/Anonymizer | 78 | Hot | very active | 2 | 43% | 14 |
| fastino-ai/GLiNER2 | 78 | Hot | very active | 2 | 44% | 16 |
| urchade/GLiNER | 75 | Classic | very active | 1 | 54% | 44 |
| GreenmaskIO/greenmask | 74 | Classic | very active | 1 | 71% | 50 |
| google/differential-privacy | 74 | Classic | very active | 3 | 29% | 11 |
| opendp/opendp | 74 | Classic | very active | 1 | 70% | 29 |
| explosion/spaCy | 71 | Classic | very active | 1 | 96% | 142 |
| mostly-ai/mostlyai | 70 | Classic | very active | 1 | 60% | 125 |
| DataFog/datafog-python | 69 | Classic | active | 1 | 94% | 34 |
| OpenMined/PySyft | 67 | Classic | very active | 1 | 84% | 179 |
| Rizzo-AI-Academy/rizzo-pii | 54 | Rising | active | 1 | 100% | 4 |
| arx-deidentifier/arx | 50 | Mature | active | 1 | 57% | 27 |
| pydicom/deid | 44 | Mature | active | 1 | 80% | 3 |
| meta-pytorch/opacus | 32 | Mature | slowing | 0 | 0% | 27 |
| CarlosZiegler/better-privacy | 26 | Declining | slowing | 0 | 0% | 0 |
| openai/privacy-filter | 9 | Declining | stale | 0 | 0% | 0 |
| JoshData/pdf-redactor | 2 | Abandoned | stale | 0 | 0% | 0 |

Watch items: `neosync` is archived (see Adjacent), which leaves `greenmask` as the only maintained database masker here. `deface`, the only face blurrer here, was archived upstream in December 2026 (see *Retired from the scored set*). `pdf-redactor` is small and stable; pin the version. `better-privacy` is young with a single maintainer: read the code before you trust it with production prompts. `privacy-filter` is a model release, so the repo will move slowly even while the model is fine.

## Which one should you use?

- **Text, general:** `presidio` with a strong NER model (GLiNER or `privacy-filter`) plus a dictionary of your known names.
- **Before sending anything to a cloud LLM:** reversible tokens via `better-privacy` or Presidio's encrypt operator; for agents, `datafog`'s Claude Code hook.
- **Dev/staging databases:** `greenmask`.
- **Data releases:** `arx` for microdata, `opendp` or `google/differential-privacy` for statistics, `SDV`/`mostlyai` when a synthetic copy is acceptable.
- **Model training:** `opacus`; federated with `flower` when data cannot be pooled.
- **Media:** `pydicom/deid` for DICOM, `pdf-redactor` for PDFs. For faces there is no maintained tool in these stars since `deface` was archived upstream in December 2026.

## Adjacent (deliberately not listed)

- **trufflesecurity/trufflehog** (30,397★) — finds leaked *credentials*, not personal data. Run it too, but it is a secrets scanner
- **AGGIB/Stroq** (264★) — finds secrets in AI coding-agent sessions. Same reason: credentials, not PII
- **plausible/analytics** (30,250★) — privacy-first analytics practises *data minimisation* (never collect it), which beats anonymizing it later, but it is not an anonymization tool
- **nucleuscloud/neosync** — was a full anonymize-and-sync platform for dev databases, but it was archived upstream in 2025 (last push Aug 2025); use `greenmask`
- **umami-software/umami** (41,104★) — same as Plausible: cookie-free analytics, not a de-identification tool

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (anonymi / pseudonym / de-identif / pii / redact / differential privacy / synthetic data / masking) plus manual curation. On 2026-12-05 the collection held only ~10 such repos, so 15 core tools (Presidio, ARX, OpenDP and others) were starred to make the landscape representative.
- **How-to sections** follow GDPR Art. 4(5), 25, 32 and Recital 26; Article 29 Working Party Opinion 05/2014 on anonymisation techniques; EDPB Guidelines 01/2025 on pseudonymisation; HIPAA §164.514 (Safe Harbor / Expert Determination); and Sweeney (2000), *Simple Demographics Often Identify People Uniquely*. This is engineering guidance, not legal advice.
- **Task rankings** are judgement calls from each project's documentation as of 2026-12, not head-to-head benchmarks. Model sizes and features quoted for `privacy-filter`, `rizzo-pii` and others are vendor-reported. Check recall on your own data before relying on any detector.
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state.

### Retired from the scored set

Archived upstream, so they no longer appear in this report's tables — `sample.mjs` excludes archived repos. Metrics are frozen at the date shown and are not refreshed.

| Project | Category | Why it left | Metrics as of |
|---|---|---|---|
| [`ORB-HD/deface`](https://github.com/ORB-HD/deface) | Images, video & documents | Archived upstream 2026-12-22; last in the dataset 2026-12-21 (1,659★), last push October 2024. CLI that detects and blurs faces in images and video. | 2026-12-21 |

<sub>Tools covered: 22 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
