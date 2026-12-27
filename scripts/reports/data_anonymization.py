#!/usr/bin/env python3
"""
Generate a landscape report on pseudonymization and anonymization tooling in the
starred-repos dataset: PII detection engines, detection models, LLM privacy
gateways, database masking, statistical anonymization / differential privacy,
synthetic data, image/document redaction and privacy-preserving computation —
with a how-to guide (which technique for which goal) and per-task rankings.

Inputs:
  data/classified.json
  public/data/graph.json

Output:
  reports/data-anonymization.md   (+ reports/data-anonymization.meta.json)

Run: python3 scripts/reports/data_anonymization.py
"""
import os
from datetime import datetime, timezone

from lib import (
    fmt_stars, fmt_int, days_to_human, activity_label, make_node_for, retired_rows,
    load_data, index_maps, write_meta, warn_missing)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SLUG = "data-anonymization"
TITLE = "Pseudonymizing & Anonymizing Data — How-To, Landscape & Task Rankings"
OUT = os.path.join(ROOT, f"reports/{SLUG}.md")
META_OUT = os.path.join(ROOT, f"reports/{SLUG}.meta.json")

# ---- Retired from the scored set (archived upstream) -------------------------
RETIRED = {
    "ORB-HD/deface": (
        "Images, video & documents",
        "Archived upstream 2026-12-22; last in the dataset 2026-12-21 (1,659★), last push October 2024. CLI that detects and blurs faces in images and video.",
        "2026-12-21",
    ),
}

# ---- Curated taxonomy --------------------------------------------------------
TAXONOMY = {
    # PII detection & transformation engines
    "data-privacy-stack/presidio": ("PII engine", "The reference framework (ex-Microsoft): analyzer (regex + checksums + spaCy/transformer NER) and anonymizer with replace / redact / mask / hash / encrypt operators, plus a deanonymizer, image and DICOM redactors."),
    "philterd/phileas": ("PII engine", "Java PII/PHI redaction engine behind Philter: policies written in PhiSQL, GLiNER models for free-text names, text and PDF input."),
    "NVIDIA-NeMo/Anonymizer": ("PII engine", "Batch anonymization for datasets: GLiNER-PII detection with LLM validation, then substitute, redact, annotate or hash (keyed, local)."),

    # Detection models
    "openai/privacy-filter": ("Detection model", "Apache-2.0 token classifier for PII (1.5B total / 50M active parameters, 128k context): runs on a laptop, fine-tunable, adjustable precision/recall."),
    "Rizzo-AI-Academy/rizzo-pii": ("Detection model", "0.3B CPU-friendly model for Italian legal text (22 categories incl. codice fiscale) with a local placeholder dictionary to anonymize, call a frontier LLM, then restore."),
    "urchade/GLiNER": ("Detection model", "Zero-shot NER: name the entity types at runtime. The detector inside NeMo Anonymizer and Phileas, and an optional Presidio recognizer."),
    "fastino-ai/GLiNER2": ("Detection model", "Schema-based successor to GLiNER: entities, classification and structured extraction in one small model."),
    "explosion/spaCy": ("Detection model", "Industrial NLP: Presidio's default NER backbone. Multilingual pipelines, but small models miss many names outside English."),

    # LLM privacy gateways (reversible round trip)
    "CarlosZiegler/better-privacy": ("LLM privacy gateway", "Self-hosted TypeScript layer: swaps PII for reversible tokens before the prompt leaves, restores originals in the response; per-type policies (tokenize vs. redact)."),
    "DataFog/datafog-python": ("LLM privacy gateway", "Offline PII firewall for agents: regex fast path, optional spaCy/GLiNER, plus a Claude Code hook and a LiteLLM guardrail that stop PII before it leaves the machine."),

    # Databases & test data
    "GreenmaskIO/greenmask": ("Database & test data", "pg_dump-compatible dump proxy that masks, subsets and synthesizes Postgres (MySQL beta) data; deterministic hash engine keeps joins intact."),
    "joke2k/faker": ("Database & test data", "The fake-value generator: realistic names, addresses, IBANs per locale. The usual source of replacement values for pseudonyms."),

    # Statistical anonymization & differential privacy
    "arx-deidentifier/arx": ("Statistical anonymization & DP", "The classic desktop/Java tool for microdata: k-anonymity, l-diversity, t-closeness, DP, with re-identification risk analysis and utility metrics."),
    "google/differential-privacy": ("Statistical anonymization & DP", "Google's DP libraries (C++/Go/Java) and Privacy on Beam: noisy counts, sums and means with a privacy budget."),
    "opendp/opendp": ("Statistical anonymization & DP", "Harvard/OpenDP core library (Rust, Python bindings) of vetted DP measurements, with composable privacy accounting."),
    "meta-pytorch/opacus": ("Statistical anonymization & DP", "DP-SGD for PyTorch: train models whose weights cannot memorize individual training records."),

    # Synthetic data
    "sdv-dev/SDV": ("Synthetic data", "Synthetic Data Vault: single-table, multi-table and sequential generators plus quality and privacy metrics."),
    "mostly-ai/mostlyai": ("Synthetic data", "MOSTLY AI's open SDK: tabular synthetic data with built-in privacy safeguards and fidelity reports; runs locally."),

    # Images, video & documents
    "pydicom/deid": ("Images, video & documents", "Rule-based de-identification of DICOM headers (and pixel-region cleaning) for medical imaging."),
    "JoshData/pdf-redactor": ("Images, video & documents", "Regex redaction of a PDF's text layer: removes the text itself, not just a black box drawn over it."),

    # Privacy-preserving computation (data never moves)
    "OpenMined/PySyft": ("Privacy-preserving computation", "Remote data science: run approved code against data that stays on the owner's server."),
    "flwrlabs/flower": ("Privacy-preserving computation", "Federated learning framework: train across sites without pooling the raw data."),
}

ADJACENT = [
    ("trufflesecurity/trufflehog", "finds leaked *credentials*, not personal data. Run it too, but it is a secrets scanner"),
    ("AGGIB/Stroq", "finds secrets in AI coding-agent sessions. Same reason: credentials, not PII"),
    ("plausible/analytics", "privacy-first analytics practises *data minimisation* (never collect it), which beats anonymizing it later, but it is not an anonymization tool"),
    ("nucleuscloud/neosync", "was a full anonymize-and-sync platform for dev databases, but it was archived upstream in 2025 (last push Aug 2025); use `greenmask`"),
    ("umami-software/umami", "same as Plausible: cookie-free analytics, not a de-identification tool"),
]

# Task-ranked picks: (task, [(repo, note) x 1-3], evidence)
TASK_RANKINGS = [
    ("Redact PII in free text (English)",
     [("data-privacy-stack/presidio", "rules + NER + checksums, most operators, biggest community"),
      ("openai/privacy-filter", "one small model, long context, tunable recall"),
      ("philterd/phileas", "policy language when you need it on the JVM")],
     "Presidio's detection is only as good as its NER: plug in a transformer or GLiNER model for real recall."),
    ("Reversible pseudonymization before calling a cloud LLM",
     [("CarlosZiegler/better-privacy", "built for the round trip: tokenize, call, restore"),
      ("Rizzo-AI-Academy/rizzo-pii", "same workflow with a local dictionary (Italian)"),
      ("data-privacy-stack/presidio", "encrypt operator + DeanonymizeEngine")],
     "Keep the mapping or key local. Output is still personal data under GDPR Art. 4(5)."),
    ("Stop PII leaking from an AI agent (Claude Code, gateways)",
     [("DataFog/datafog-python", "ready-made Claude Code hook + LiteLLM guardrail"),
      ("CarlosZiegler/better-privacy", "proxy-style integration for apps"),
      ("data-privacy-stack/presidio", "build your own hook on the analyzer")],
     "Enforce in code at the boundary; a policy nobody runs fails the first tired evening."),
    ("Anonymize a text dataset for training or sharing",
     [("NVIDIA-NeMo/Anonymizer", "context-aware substitutes keep text natural"),
      ("openai/privacy-filter", "fast bulk tagging, fine-tune on your domain"),
      ("data-privacy-stack/presidio", "batch mode with Faker operators")],
     "Realistic substitutes (not [REDACTED]) make missed names much harder to spot."),
    ("Non-English or domain-specific identifiers",
     [("urchade/GLiNER", "zero-shot labels, multilingual checkpoints"),
      ("openai/privacy-filter", "fine-tune on a few hundred labelled examples"),
      ("Rizzo-AI-Academy/rizzo-pii", "the example of a domain model done right (Italian legal)")],
     "Measure recall on *your* language: default spaCy models miss many German names."),
    ("Production database → dev/staging copy",
     [("GreenmaskIO/greenmask", "drop-in pg_dump, deterministic, subsets"),
      ("joke2k/faker", "for hand-rolled masking scripts")],
     "Use keyed deterministic transforms so foreign keys still join after masking."),
    ("Release tabular microdata (research, statistics)",
     [("arx-deidentifier/arx", "k-anonymity / l-diversity with a risk report"),
      ("sdv-dev/SDV", "synthetic alternative with privacy metrics"),
      ("mostly-ai/mostlyai", "synthetic with built-in safeguards")],
     "Quasi-identifiers (ZIP + birth date + sex) re-identify most people; generalize them."),
    ("Publish aggregate statistics with a formal guarantee",
     [("google/differential-privacy", "battle-tested, Beam pipelines at scale"),
      ("opendp/opendp", "vetted library with privacy accounting"),
      ("arx-deidentifier/arx", "DP option inside a GUI tool")],
     "Differential privacy is the only technique here with a mathematical guarantee; choose epsilon deliberately."),
    ("Train ML models on sensitive data",
     [("meta-pytorch/opacus", "DP-SGD stops memorization of single records"),
      ("flwrlabs/flower", "data stays at each site"),
      ("OpenMined/PySyft", "code goes to the data, not the other way")],
     "Models memorize: unprotected LLM fine-tunes can reproduce training PII verbatim."),
    ("Fake test or demo data from scratch",
     [("joke2k/faker", "invents names, addresses, dates and more; needs no source data")],
     "Generate from a fixed seed so tests and screenshots stay the same between runs."),
    ("Realistic synthetic copy of a dataset you already have",
     [("mostly-ai/mostlyai", "keeps the statistical shape of the original"),
      ("sdv-dev/SDV", "multi-table, relational")],
     "Synthetic data is not anonymous by default: check for copied rows and outliers."),
    ("Faces and people in images or video",
     [],  # no pick left; presidio's image redactor handles text, not faces
     "No pick left: `deface` was archived upstream in December 2026, and nothing else in these stars "
     "blurs faces (`presidio` only redacts text inside images). Strip EXIF/GPS metadata too; it identifies people as surely as a face."),
    ("Medical data (PHI, DICOM)",
     [("pydicom/deid", "DICOM header rules + pixel cleaning"),
      ("data-privacy-stack/presidio", "DicomImageRedactorEngine for burned-in text"),
      ("philterd/phileas", "PHI-focused text and PDF redaction")],
     "HIPAA: Safe Harbor (remove 18 identifiers) or Expert Determination."),
    ("Redact PDFs",
     [("JoshData/pdf-redactor", "removes the text layer itself"),
      ("philterd/phileas", "policy-driven PDF redaction"),
      ("data-privacy-stack/presidio", "image redactor for scanned pages")],
     "A black rectangle over text is not redaction: the text stays copyable."),
]

# ---- Load --------------------------------------------------------------------
cl, gr = load_data()

by_name, nodes_by_id, name_to_nodeid = index_maps(cl, gr)

sel_names = list(TAXONOMY.keys())
sel_node_ids = {name_to_nodeid[n] for n in sel_names if n in name_to_nodeid}
inter_edges = [l for l in gr["links"]
               if l["source"] in sel_node_ids and l["target"] in sel_node_ids]

node_for = make_node_for(nodes_by_id, name_to_nodeid)


def short(repo):
    return f"`{repo.split('/')[-1]}`"


# ---- Build -------------------------------------------------------------------
gen = cl.get("generatedAt", "")
user = cl.get("username", "")
lines = []
A = lines.append

A(f"# {TITLE}")
A("")
A(f"> Derived from **{user}**'s {fmt_int(cl['total'])} starred repos "
  f"(snapshot `{gen}`), cross-referenced with the repo-similarity graph "
  f"({fmt_int(len(gr['nodes']))} nodes / {fmt_int(len(gr['links']))} edges, "
  f"{len(gr['communities'])} communities). The how-to sections draw on GDPR, "
  f"EDPB/Article 29 guidance and HIPAA; see Methodology.")
A(">")
A(f"> Generated {datetime.now(timezone.utc).strftime('%Y-%m-%d')} by "
  f"`scripts/reports/data_anonymization.py` (regenerate any time — no API cost).")
A("")

present = [n for n in sel_names if n in by_name]
total_stars = sum(by_name[n]["stars"] for n in present)
cats = {}
for n in present:
    cats.setdefault(TAXONOMY[n][0], []).append(n)
order = ["PII engine", "Detection model", "LLM privacy gateway", "Database & test data",
         "Statistical anonymization & DP", "Synthetic data", "Images, video & documents",
         "Privacy-preserving computation"]

# --- Executive summary
A("## Executive summary")
A("")
A("- **First decide which one you need.** *Pseudonymized* data can be linked back "
  "to people with a key or mapping table. It is still personal data (GDPR Art. 4(5)). "
  "*Anonymized* data cannot be linked back by anyone with reasonable means, so it "
  "leaves GDPR scope (Recital 26). True anonymization is much harder than it looks "
  "and usually costs more data utility.")
A("- **The default recipe for text** is layered detection (rules and checksums for "
  "structured IDs, a NER model for names), then a *keyed* transformation: realistic "
  "fake values or reversible tokens, with the key kept somewhere else. Then measure "
  "what was missed.")
A("- **For tables** the risk is not the obvious IDs but *quasi-identifiers*: ZIP code, "
  "birth date and sex together single out most people. Generalize them (k-anonymity "
  "with `arx`), add noise (differential privacy), or release synthetic data.")
A("- **Never** use an unsalted hash as a pseudonym (emails and phone numbers can be "
  "brute-forced back), never treat a black box over PDF text as redaction, and never "
  "send text to a cloud LLM *in order to* anonymize it.")
A(f"- **{len(present)} tools** in your stars (**{fmt_int(total_stars)}★** combined), by role:")
for c in order:
    if cats.get(c):
        A(f"  - **{c}** ({len(cats[c])}): "
          + ", ".join(short(x) for x in sorted(cats[c], key=lambda x: -by_name[x]['stars'])))
A("")

# --- How-to: concepts
A("## Pseudonymization vs. anonymization")
A("")
A("| | Pseudonymization | Anonymization |")
A("|---|---|---|")
A("| **Reversible?** | Yes, with the key or mapping table | No, not by anyone using reasonable means |")
A("| **Legal status (GDPR)** | Still personal data; a recommended safeguard (Art. 4(5), 25, 32) | Not personal data any more (Recital 26) |")
A("| **Keeps utility?** | Fully: records stay linkable over time | Partly: generalization, noise or synthesis trade off detail |")
A("| **Typical use** | Sending text to an LLM, analytics on user IDs, dev databases | Open data releases, published statistics, shared research sets |")
A("| **Main failure** | Key stored next to the data; guessable tokens | Re-identification via quasi-identifiers or linkage to other data |")
A("")
A("The Article 29 Working Party (Opinion 05/2014) tests anonymization against three "
  "risks. Use them as a checklist: **singling out** (can one person's record be "
  "isolated?), **linkability** (can two records about the same person be connected?) "
  "and **inference** (can an attribute be deduced with high probability?). If any "
  "answer is yes, you have pseudonymized data, whatever you call it.")
A("")

# --- How-to: technique ladder
A("## Techniques, from weakest to strongest")
A("")
A("| Technique | What it does | Reversible | Good for | Watch out |")
A("|---|---|---|---|---|")
A("| **Redaction / masking** | Replace with `[PERSON]` or `****` | No | Logs, documents for humans | Missed entities stand out less in context; destroys utility |")
A("| **Fake substitution** | Replace with a realistic fake (`Faker`) | No (yes with a mapping) | Training data, demos, readable text | Keep it consistent: the same person needs the same fake |")
A("| **Keyed tokenization (HMAC)** | Deterministic token from a secret key | Only with a lookup table | Joins across tables, analytics on users | Plain SHA-256 of an email is *not* this; it can be brute-forced |")
A("| **Encryption (incl. format-preserving)** | Encrypt the value, decrypt later | Yes, with the key | LLM round trips, controlled re-identification | Key management is the whole security |")
A("| **Generalization / suppression** | Birth date → year, ZIP → region; drop outliers | No | Tabular microdata releases | Measure k / l / t; tools like `arx` do this |")
A("| **Differential privacy** | Add calibrated noise to results or training | No | Published statistics, ML training | Budget (epsilon) gets used up with every query |")
A("| **Synthetic data** | Generate new records with the same statistics | No | Test data, sharing data for modelling | Can copy real outliers; run privacy metrics |")
A("")

# --- How-to: recipe
A("## A recipe that holds up")
A("")
A("1. **Inventory and minimise.** List which fields and free-text sources hold personal "
  "data. Delete what you don't need. Data you never keep needs no anonymizing.")
A("2. **Classify identifiers.** *Direct* (name, email, IBAN, ID numbers), *quasi* (ZIP, "
  "birth date, job title, rare diagnosis) and *sensitive* attributes. Job titles and "
  "roles identify people too: \"Head of Data, Berlin office\" is one person.")
A("3. **Pick the goal.** Do you need to re-identify later (pseudonymize) or never "
  "(anonymize)? That decides the technique row above.")
A("4. **Detect in layers.** Regex + checksums for structured IDs, a NER model for names "
  "and places, and a *dictionary of known names* when the people are known (customers, "
  "colleagues). The dictionary layer is deterministic and catches what models miss.")
A("5. **Transform with a key you keep elsewhere.** The mapping table or HMAC key lives "
  "in a separate store with its own access control, never next to the data and never "
  "in anything an AI tool can read.")
A("6. **Measure residual risk.** Run detection recall on a labelled sample in your "
  "language. For tables, compute k-anonymity or run a linkage attack. Grep the output "
  "for every known name.")
A("7. **Govern and repeat.** Write down what was done (GDPR accountability), re-check "
  "when data or models change, and keep re-identification to one audited place.")
A("")

# --- Master comparison
A("## Master comparison")
A("")
A("Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; "
  "`Activity` is derived from days-since-push + 90-day commits.")
A("")
A("| Tool | Category | Lang | License | ★ Stars | Lifecycle | Health | "
  "Activity | Last push | Age | Contrib(90d) |")
A("|" + "---|" * 11)
for n in sorted(present, key=lambda x: -by_name[x]["stars"]):
    r = by_name[n]
    A("| [{name}]({url}) | {cat} | {lang} | {lic} | {stars} | {lc} | {hs} | "
      "{act} | {push} | {age} | {auth} |".format(
        name=n, url=r["url"], cat=TAXONOMY[n][0],
        lang=r.get("primary_language") or "—",
        lic=(r.get("license") or "—"),
        stars=fmt_stars(r),
        lc=r.get("lifecycle_stage") or "—",
        hs=r.get("health_score") if r.get("health_score") is not None else "—",
        act=activity_label(r),
        push=days_to_human(r.get("days_since_push")) + " ago",
        age=days_to_human(r.get("age_days")),
        auth=r.get("unique_authors_90d") if r.get("unique_authors_90d") is not None else "—",
    ))
A("")

# --- Task rankings
A("## Task rankings: which tool for which job")
A("")
A("Ranked picks per task. Dataset metrics say who is *healthy*; the notes say why a "
  "tool fits the job. Rows with fewer than three good options show a dash.")
A("")
A("| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |")
A("|" + "---|" * 5)
for task, picks, evidence in TASK_RANKINGS:
    cells = [f"{short(repo)}: {note}" for repo, note in picks]
    cells += ["—"] * (3 - len(cells))
    A(f"| **{task}** | {cells[0]} | {cells[1]} | {cells[2]} | {evidence} |")
A("")

# --- Category deep dives
A("## By category")
A("")
cat_blurb = {
    "PII engine": "Frameworks that find personal data and transform it, with pluggable "
        "detectors and operators. Start here for text.",
    "Detection model": "The models that do the finding. Recall on your language and domain "
        "decides everything downstream, so test them on your own data.",
    "LLM privacy gateway": "Sit between your app or agent and a model provider: pseudonymize "
        "on the way out, restore on the way back.",
    "Database & test data": "Masking whole databases for dev and staging while keeping "
        "referential integrity, plus the fake-value generator most of them use.",
    "Statistical anonymization & DP": "Anonymization with measurable guarantees: "
        "k-anonymity family for microdata, differential privacy for statistics and training.",
    "Synthetic data": "Generate new records that keep the statistical shape. Useful, but "
        "only anonymous if the generator does not copy real records.",
    "Images, video & documents": "Faces, medical images and PDFs: formats where the "
        "identifying data hides in pixels, metadata or hidden text layers.",
    "Privacy-preserving computation": "Avoid moving the data at all: send the code or "
        "the training to where the data lives.",
}
for cat in order:
    members = cats.get(cat) or []
    if not members:
        continue
    A(f"### {cat}")
    A("")
    A(f"_{cat_blurb[cat]}_")
    A("")
    for n in sorted(members, key=lambda x: -by_name[x]["stars"]):
        r = by_name[n]
        topics = ", ".join((r.get("topics") or [])[:8]) or "—"
        A(f"- **[{n}]({r['url']})** · {fmt_int(r['stars'])}★ · {r.get('primary_language') or '—'} · "
          f"{r.get('lifecycle_stage', '—')}  ")
        A(f"  {TAXONOMY[n][1]}  ")
        A(f"  <sub>topics: {topics}</sub>")
    A("")

# --- Spotlight: pitfalls
A("## Spotlight: the mistakes that re-identify people")
A("")
A("- **Unsalted hashes.** `sha256(email)` looks random but anyone with a list of "
  "emails can recompute it. Use HMAC with a secret key, or random tokens with a "
  "lookup table.")
A("- **Quasi-identifiers left in.** Latanya Sweeney showed in 2000 that ZIP code, birth "
  "date and sex alone identify about 87% of the US population. Removing names is "
  "not enough for tables.")
A("- **Free text.** Notes and tickets carry names, roles and events that no column "
  "schema lists. NER recall below 100% means some always slip through: layer "
  "detectors, use realistic substitutes, and check samples by hand.")
A("- **LLM anonymizers on cloud models.** Sending the raw text to a hosted model to "
  "anonymize it has already disclosed it. Run LLM-based tools (`NeMo Anonymizer`) "
  "only against a local model.")
A("- **Metadata and hidden layers.** EXIF GPS in photos, DICOM headers, burned-in "
  "text on scans, PDF text under a black box, document author fields.")
A("- **Mapping file next to the data.** Then it was never pseudonymized. Separate "
  "storage, separate permissions, never readable by AI tools.")
A("- **Synthetic data trusted blindly.** Generators can memorize rare records; "
  "compare nearest-neighbour distances to the real data before release.")
A("")

# --- Graph analysis
A("## Graph analysis: how they relate")
A("")
comm = {}
for n in present:
    nd = node_for(n)
    if nd is not None:
        comm.setdefault(nd.get("community"), []).append(n)
A(f"**Community clustering.** These {len(present)} tools span "
  f"**{len(comm)} of the graph's {len(gr['communities'])} communities**. Privacy "
  "tooling is spread out: it touches NLP, databases, ML training and media.")
A("")
for c, names in sorted(comm.items(), key=lambda x: -len(x[1])):
    if len(names) >= 2:
        A(f"- **Community {c}** ({len(names)}): " + ", ".join(f"`{x}`" for x in names))
A("")

ranked = sorted(
    [(node_for(n).get("pagerank", 0) if node_for(n) else 0, n) for n in present],
    key=lambda x: -x[0],
)
A(f"**Centrality (PageRank in the full {fmt_int(len(gr['nodes']))}-repo graph):**")
A("")
for pr, n in ranked[:10]:
    A(f"- `{n}` — PageRank {pr:.4f}")
A("")

A("**Direct links between tools in this report** (top similarity edges):")
A("")
if inter_edges:
    id_to_name = {v: k for k, v in name_to_nodeid.items()}
    shown = sorted(inter_edges, key=lambda x: -x["weight"])[:15]
    for e in shown:
        a = id_to_name.get(e["source"], e["source"])
        b = id_to_name.get(e["target"], e["target"])
        why = []
        if e.get("shared_topics"):
            why.append("topics: " + ", ".join(e["shared_topics"][:4]))
        if e.get("shared_authors"):
            why.append("authors: " + ", ".join(e["shared_authors"][:3]))
        A(f"- `{a}` ⇄ `{b}` (w={e['weight']:.3f})" + (f" — {'; '.join(why)}" if why else ""))
    if len(inter_edges) > 15:
        A(f"- …and {len(inter_edges) - 15} more.")
else:
    A("- _None._")
A("")

# --- Maintenance / risk
A("## Maintenance & risk signal")
A("")
A("Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle "
  "+ activity before adopting.")
A("")
A("| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |")
A("|---|---|---|---|---|---|---|")
for n in sorted(present, key=lambda x: -(by_name[x].get("health_score") or 0)):
    r = by_name[n]
    tas = r.get("top_author_share")
    A("| {n} | {h} | {lc} | {act} | {bf} | {tas} | {rel} |".format(
        n=n, h=r.get("health_score", "—"), lc=r.get("lifecycle_stage", "—"),
        act=activity_label(r), bf=r.get("bus_factor", "—"),
        tas=f"{tas:.0%}" if isinstance(tas, (int, float)) else "—",
        rel=r.get("releases_total", "—")))
A("")
A("Watch items: `neosync` is archived (see Adjacent), which leaves `greenmask` as the "
  "only maintained database masker here. `deface`, the only face blurrer here, was archived "
  "upstream in December 2026 (see *Retired from the scored set*). `pdf-redactor` is small and "
  "stable; pin the version. `better-privacy` is young with a single maintainer: read the code before "
  "you trust it with production prompts. `privacy-filter` is a model release, so "
  "the repo will move slowly even while the model is fine.")
A("")

# --- Which one
A("## Which one should you use?")
A("")
A("- **Text, general:** `presidio` with a strong NER model (GLiNER or `privacy-filter`) "
  "plus a dictionary of your known names.")
A("- **Before sending anything to a cloud LLM:** reversible tokens via `better-privacy` "
  "or Presidio's encrypt operator; for agents, `datafog`'s Claude Code hook.")
A("- **Dev/staging databases:** `greenmask`.")
A("- **Data releases:** `arx` for microdata, `opendp` or `google/differential-privacy` "
  "for statistics, `SDV`/`mostlyai` when a synthetic copy is acceptable.")
A("- **Model training:** `opacus`; federated with `flower` when data cannot be pooled.")
A("- **Media:** `pydicom/deid` for DICOM, `pdf-redactor` for PDFs. For faces there is no "
  "maintained tool in these stars since `deface` was archived upstream in December 2026.")
A("")

# --- Adjacent
A("## Adjacent (deliberately not listed)")
A("")
for name, why in ADJACENT:
    r = by_name.get(name)
    star = f" ({fmt_int(r['stars'])}★)" if r else ""
    A(f"- **{name}**{star} — {why}")
A("")

# --- Methodology
A("## Methodology & caveats")
A("")
A("- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics "
  "and graph structure. No API calls at generation time; fully reproducible.")
A("- **Selection**: keyword scan (anonymi / pseudonym / de-identif / pii / redact / "
  "differential privacy / synthetic data / masking) plus manual curation. On "
  "2026-12-05 the collection held only ~10 such repos, so 15 core tools (Presidio, "
  "ARX, OpenDP and others) were starred to make the landscape representative.")
A("- **How-to sections** follow GDPR Art. 4(5), 25, 32 and Recital 26; Article 29 "
  "Working Party Opinion 05/2014 on anonymisation techniques; EDPB Guidelines 01/2025 "
  "on pseudonymisation; HIPAA §164.514 (Safe Harbor / Expert Determination); and "
  "Sweeney (2000), *Simple Demographics Often Identify People Uniquely*. This is "
  "engineering guidance, not legal advice.")
A("- **Task rankings** are judgement calls from each project's documentation as of "
  "2026-12, not head-to-head benchmarks. Model sizes and features quoted for "
  "`privacy-filter`, `rizzo-pii` and others are vendor-reported. Check recall on your "
  "own data before relying on any detector.")
A("- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and "
  "may lag GitHub's current state.")
A("")
for _line in retired_rows(RETIRED, by_name):
    A(_line)
A(f"<sub>Tools covered: {len(present)} · Snapshot: {gen}</sub>")

with open(OUT, "w") as f:
    f.write("\n".join(lines) + "\n")

# --- Sidecar meta (consumed by build_index.py) --------------------------------
top = sorted(present, key=lambda x: -by_name[x]["stars"])[:5]
meta = {
    "slug": SLUG,
    "title": TITLE,
    "file": f"{SLUG}.md",
    "category": "Engineering",
    "summary": (f"How to pseudonymize or anonymize data properly, plus {len(present)} tools "
                f"({fmt_int(total_stars)}★) ranked per task: PII engines and models, LLM "
                "privacy gateways, database masking, k-anonymity and differential privacy, "
                "synthetic data, and image/PDF redaction."),
    "tool_count": len(present),
    "total_stars": total_stars,
    "categories": {c: len(cats.get(c, [])) for c in order},
    "top_tools": [{"name": n, "stars": by_name[n]["stars"]} for n in top],
    "snapshot": gen,
    "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
    "generator": "scripts/reports/data_anonymization.py",
}
write_meta(META_OUT, meta)

print(f"Wrote {OUT}")
print(f"Wrote {META_OUT}")
print(f"  tools: {len(present)} / {len(sel_names)} curated")
missing = warn_missing(sel_names, by_name)
