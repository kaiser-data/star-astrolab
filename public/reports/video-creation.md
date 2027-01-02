# How the Best Videos Are Made — The Open Video-Creation Stack

> Derived from **kaiser-data**'s 3,472 starred repos (snapshot `2026-12-28T15:12:51.972Z`), cross-referenced with the repo-similarity graph (3,472 nodes / 11,555 edges, 48 communities). Model choices are backed by Hugging Face adoption numbers and licences, and the craft rules by measurements from our own promo films — see Methodology.
>
> Generated 2026-12-28 by `scripts/reports/video_creation.py` (regenerate any time — no API cost).

![Top tools by stars](assets/video-creation-top-tools.svg)

![Tools per category](assets/video-creation-categories.svg)


## Executive summary

- **48 video-making tools** in your stars (**1,876,918★** combined), arranged along the way a film is made:
  - **Real footage** (4): `scrcpy`, `playwright`, `gitlogue`, `reelbird`
  - **Generated b-roll** (9): `ComfyUI`, `diffusers`, `Wan2.2`, `WanGP`, `LTX-2`, `seedance-2.0`, `FastVideo`, `LightX2V`, `LTX-Desktop`
  - **Narration (TTS)** (11): `VoiceStudio`, `voicebox`, `VibeVoice`, `VoxCPM`, `fish-speech`, `chatterbox`, `index-tts`, `F5-TTS`, `Qwen3-TTS`, `pocket-tts`, `mlx-audio`
  - **Music & sound** (3): `ACE-Step-1.5`, `heartlib`, `openverse`
  - **Listening & QA** (4): `faster-whisper`, `whisperX`, `claude-video`, `earshot`
  - **Edit & render** (9): `hyperframes`, `OpenCut`, `remotion`, `anime`, `manim`, `motion`, `filmcraft`, `raea`, `Math-To-Manim`
  - **Agentic pipeline** (8): `MoneyPrinterTurbo`, `OpenMontage`, `lemo-opuscar`, `ViMax`, `openshorts`, `dramaclaw`, `herk-edit-kit`, `lumreels`
- **A good video is mostly not generated.** The best results here came from real screen footage of the product, a calm voice, music written to the finished cut and a mix checked on a phone. Generated video only adds mood between the true parts.
- **Every stage now has a strong open option you can run yourself**: `LTX-2` and `Wan2.2` for b-roll, `VoxCPM` and `Qwen3-TTS` for the voice, `ACE-Step-1.5` for the score, `remotion` for the edit.
- **New this month: tools that listen.** `earshot` gives an agent ears: it can tell whether the music's beat matches the cuts and whether the mix will hold up. Until now only a person could check that.
- **Licences matter more than benchmarks.** Several of the strongest models cannot go in a commercial film: `F5-TTS` and `fish-speech` weights are non-commercial, and MiniMax H3 excludes the EU entirely. Read the licence on the model card before the first render.
- **GitHub health under-rates model repos.** `Wan2.2`, `Qwen3-TTS` and `chatterbox` read *Declining* below because a model repo goes quiet once the weights ship, yet their weights are downloaded millions of times a month. Judge models on the Hugging Face table.

## How a film is made — and which tool does each step

| Step | What happens | Tools in your stars |
|---|---|---|
| **1. Script** | 6–9 calm lines, one idea per scene, 60–75 s | a person (and `OpenMontage`, `dramaclaw` for drafts) |
| **2. Real footage** | Record the product doing the thing the line says | `playwright`, `reelbird`, `gitlogue`, `scrcpy` |
| **3. Voice** | Cast 2–3 voices on two lines, then render every line | `VoxCPM`, `Qwen3-TTS`, `VibeVoice`, `chatterbox` |
| **4. B-roll** | Mood shots between the true parts | `LTX-2`, `Wan2.2`, `WanGP`, `LightX2V`, `FastVideo`, `ComfyUI` |
| **5. Edit** | Titles, counters, cuts, captions in code | `remotion`, `hyperframes`, `manim`, `motion` |
| **6. Score** | Music written to the locked cut, scenes on whole bars | `ACE-Step-1.5`, `heartlib`, `openverse` |
| **7. Sound effects** | Soft accents where the picture changes | `earshot` (sfx, kits), `openverse` |
| **8. Listen & check** | Beat fit, mix, phone band, names read right | `earshot`, `faster-whisper`, `whisperX`, `claude-video` |
| **9. Deliver** | 16:9 master + 4:5 feed cut with burned-in captions | `remotion` render |

## Eight rules from our own films

Each rule below came from a cut that didn't work. The numbers are measured, not estimated.

1. **Never let AI draw the product.** Product UI, numbers and charts come from a real screen recording. Generated video is only for mood: sky, light, objects. A generated 'UI' is a fabricated feature.
2. **Every narrated claim is true on screen.** Run every live feature you show before locking the script. If the output is wrong, change the shot or the line, never the truth.
3. **Write for someone who has never heard of it.** Name the 3–4 words the film can't avoid and give each an everyday picture: 'a star is a public vote of trust'.
4. **A calm voice, not an advert.** Exclamation marks and short imperatives make TTS shout. Full, gentle sentences read as a storyteller. Offer 2–3 voices and let the ear decide.
5. **Score to the locked cut.** Music written before the edit is final never fits. Make every scene a whole number of bars and give the score an arc and a real ending.
6. **Mix for a phone in a noisy room.** Phone speakers drop everything under ~200 Hz. EQ the music around the voice, duck it under speech and master to −14 LUFS. On the Astrolab promo the phone-band loudness rose from −17.4 to −14.6 LUFS.
7. **Let a machine listen first, then a person.** earshot measures whether cuts land on the beat and whether the genre drifts; Whisper catches a misread product name. Then a person listens around every cut.
8. **Label what is synthetic.** End card: which voice and which shots are AI-generated, and that the app footage is a real recording (EU AI Act Art. 50).

## Master comparison

Sorted by stars. `Health`/`Lifecycle` are the dataset's computed metrics; `Activity` is derived from days-since-push + 90-day commits. For model repos, read the Hugging Face table further down instead.

| Tool | Category | Lang | License | ★ Stars | Lifecycle | Health | Activity | Last push | Age | Contrib(90d) |
|---|---|---|---|---|---|---|---|---|---|---|
| [Genymobile/scrcpy](https://github.com/Genymobile/scrcpy) | Real footage | C | Apache-2.0 | 159,446 (▲706) | Classic | 72 | very active | 1d ago | 9.1y | 20 |
| [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Generated b-roll | Python | GPL-3.0 | 153,571 (▲1,279) | Classic | 80 | very active | 0d ago | 3.9y | 17 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Agentic pipeline | Python | MIT | 151,144 (▲1,038) | Mature | 85 | very active | 1d ago | 2.8y | 16 |
| [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | Narration (TTS) | Python | AGPL-3.0 | 136,967 (▲4,484) | Hot | 80 | very active | 0d ago | 8mo | 3 |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Edit & render | TypeScript | Apache-2.0 | 115,442 (▲4,070) | Hot | 79 | very active | 0d ago | 9mo | 12 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Real footage | TypeScript | Apache-2.0 | 103,697 (▲658) | Classic | 80 | very active | 0d ago | 7.1y | 14 |
| [OpenCut-app/OpenCut](https://github.com/OpenCut-app/OpenCut) | Edit & render | TypeScript | MIT | 101,243 (▲444) | Declining | 33 | slowing | 3mo ago | 1.5y | 0 |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Agentic pipeline | Python | AGPL-3.0 | 91,572 (▲1,433) | Hot | 60 | very active | 4d ago | 9mo | 17 |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | Edit & render | TypeScript | NOASSERTION | 82,054 (▲1,370) | Classic | 79 | very active | 0d ago | 6.5y | 4 |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | Edit & render | JavaScript | MIT | 76,638 (▲393) | Mature | 64 | active | 12d ago | 10.8y | 1 |
| [jamiepine/voicebox](https://github.com/jamiepine/voicebox) | Narration (TTS) | Python | MIT | 63,947 (▲575) | Hot | 74 | very active | 12d ago | 11mo | 11 |
| [microsoft/VibeVoice](https://github.com/microsoft/VibeVoice) | Narration (TTS) | Python | MIT | 57,961 (▲74) | Declining | 36 | slowing | 2mo ago | 1.3y | 1 |
| [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | Narration (TTS) | Python | Apache-2.0 | 45,121 (▲741) | Mature | 56 | active | 1mo ago | 1.3y | 4 |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | Edit & render | Python | MIT | 45,106 (▲492) | Classic | 86 | very active | 0d ago | 6.6y | 33 |
| [motiondivision/motion](https://github.com/motiondivision/motion) | Edit & render | TypeScript | MIT | 37,578 (▲499) | Classic | 65 | very active | 1d ago | 8.1y | 3 |
| [huggingface/diffusers](https://github.com/huggingface/diffusers) | Generated b-roll | Python | Apache-2.0 | 35,208 (▲57) | Classic | 98 | very active | 0d ago | 4.6y | 40 |
| [fishaudio/fish-speech](https://github.com/fishaudio/fish-speech) | Narration (TTS) | Python | NOASSERTION | 34,396 (▲135) | Mature | 58 | active | 21d ago | 3.2y | 5 |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Agentic pipeline | JavaScript | NOASSERTION | 34,057 (▲2,535) | Hot | 73 | active | 1mo ago | 3mo | 8 |
| [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) | Narration (TTS) | Python | MIT | 29,345 (▲279) | Declining | 39 | active | 3d ago | 1.7y | 2 |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Listening & QA | Python | MIT | 27,905 (▲229) | Classic | 70 | active | 7d ago | 3.9y | 13 |
| [m-bain/whisperX](https://github.com/m-bain/whisperX) | Listening & QA | Python | BSD-2-Clause | 27,235 (▲215) | Classic | 67 | active | 4d ago | 4.1y | 3 |
| [index-tts/index-tts](https://github.com/index-tts/index-tts) | Narration (TTS) | Python | NOASSERTION | 25,706 (▲81) | Mature | 47 | slowing | 3mo ago | 1.9y | 6 |
| [bradautomates/claude-video](https://github.com/bradautomates/claude-video) | Listening & QA | Python | MIT | 24,568 (▲508) | Declining | 39 | slowing | 3mo ago | 8mo | 0 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | Generated b-roll | Python | Apache-2.0 | 21,206 (▲763) | Declining | 24 | slowing | 3mo ago | 1.4y | 0 |
| [storytold/filmcraft](https://github.com/storytold/filmcraft) | Edit & render | Rust | Apache-2.0 | 20,438 (▲255) | Hot | 84 | very active | 0d ago | 2mo | 10 |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Music & sound | Python | MIT | 16,841 (▲478) | Declining | 59 | active | 15d ago | 1.3y | 1 |
| [SWivid/F5-TTS](https://github.com/SWivid/F5-TTS) | Narration (TTS) | Python | MIT | 15,836 (▲46) | Mature | 71 | very active | 2d ago | 2.2y | 6 |
| [QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | Narration (TTS) | Python | Apache-2.0 | 15,546 (▲261) | Declining | 15 | stale | 9mo ago | 11mo | 0 |
| [HKUDS/ViMax](https://github.com/HKUDS/ViMax) | Agentic pipeline | Python | MIT | 13,777 (▲251) | Hot | 65 | very active | 0d ago | 1.7y | 6 |
| [deepbeepmeep/WanGP](https://github.com/deepbeepmeep/WanGP) | Generated b-roll | Python | NOASSERTION | 13,733 (▲314) | Mature | 74 | very active | 1d ago | 1.8y | 1 |
| [mutonby/openshorts](https://github.com/mutonby/openshorts) | Agentic pipeline | Python | MIT | 10,921 (▲180) | Hot | 69 | very active | 0d ago | 1.0y | 8 |
| [Lightricks/LTX-2](https://github.com/Lightricks/LTX-2) | Generated b-roll | Python | Apache-2.0 | 10,844 (▲95) | Rising | 65 | active | 1mo ago | 11mo | 4 |
| [kyutai-labs/pocket-tts](https://github.com/kyutai-labs/pocket-tts) | Narration (TTS) | Python | MIT | 10,761 (▲55) | Hot | 88 | very active | 0d ago | 11mo | 36 |
| [Emily2040/seedance-2.0](https://github.com/Emily2040/seedance-2.0) | Generated b-roll | Python | MIT | 8,749 (▲72) | Declining | 29 | slowing | 2mo ago | 10mo | 0 |
| [Neywa-Labs/mlx-audio](https://github.com/Neywa-Labs/mlx-audio) | Narration (TTS) | Python | MIT | 8,539 (▲58) | Mature | 78 | very active | 6d ago | 2.1y | 9 |
| [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | Listening & QA | Python | MIT | 8,040 (▲448) | Rising | 74 | very active | 9d ago | 2mo | 1 |
| [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | Edit & render | TypeScript | NOASSERTION | 6,825 (▲341) | Rising | 80 | very active | 0d ago | 2mo | 1 |
| [unhappychoice/gitlogue](https://github.com/unhappychoice/gitlogue) | Real footage | Rust | ISC | 5,325 (▲13) | Hot | 76 | very active | 0d ago | 1.1y | 3 |
| [dramaclaw/dramaclaw](https://github.com/dramaclaw/dramaclaw) | Agentic pipeline | TypeScript | NOASSERTION | 5,212 (▼345) | Hot | 77 | very active | 0d ago | 9mo | 7 |
| [hao-ai-lab/FastVideo](https://github.com/hao-ai-lab/FastVideo) | Generated b-roll | Python | Apache-2.0 | 4,926 (▲26) | Mature | 84 | very active | 3d ago | 2.2y | 35 |
| [HeartMuLa/heartlib](https://github.com/HeartMuLa/heartlib) | Music & sound | Python | Apache-2.0 | 3,895 (▲11) | Rising | 44 | active | 21d ago | 11mo | 3 |
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | Agentic pipeline | HTML | NOASSERTION | 3,864 (▲157) | Declining | 33 | slowing | 2mo ago | 8mo | 1 |
| [HarleyCoops/Math-To-Manim](https://github.com/HarleyCoops/Math-To-Manim) | Edit & render | Python | MIT | 3,488 (▲140) | Hot | 80 | very active | 1d ago | 1.9y | 4 |
| [ModelTC/LightX2V](https://github.com/ModelTC/LightX2V) | Generated b-roll | Python | Apache-2.0 | 3,122 (▲14) | Hot | 71 | very active | 0d ago | 1.8y | 19 |
| [Lightricks/LTX-Desktop](https://github.com/Lightricks/LTX-Desktop) | Generated b-roll | Python | Apache-2.0 | 2,596 (▲42) | Rising | 64 | active | 4d ago | 9mo | 3 |
| [WordPress/openverse](https://github.com/WordPress/openverse) | Music & sound | Python | MIT | 1,428 (▲108) | Classic | 77 | very active | 2d ago | 5.7y | 12 |
| [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | Agentic pipeline | JavaScript | MIT | 1,040 (▲71) | Rising | 80 | very active | 0d ago | 1mo | 2 |
| [btahir/reelbird](https://github.com/btahir/reelbird) | Real footage | Swift | MIT | 59 (▲2) | Rising | 75 | very active | 4d ago | 2mo | 1 |

## Task rankings — which tool for which job

Ranked picks per task. Dataset metrics say who is *maintained*; Hugging Face adoption, licences and our own measured runs say who is *worth using* (evidence per row, sources in Methodology).

| Task | 🥇 First pick | 🥈 Second | 🥉 Third | Evidence / note |
|---|---|---|---|---|
| **Product footage (the part that must be true)** | `playwright` — scripted, repeatable, sharp UI text | `reelbird` — fastest honest screen demo on a Mac | `gitlogue` — terminal/repo projects with no UI | Rule: AI never draws the product. CDP screencast at JPEG q95 → 30 fps stayed readable where record_video blurred text. |
| **Mood b-roll, self-hosted, usable in the EU** | `LTX-2` — LTX-2.5: ♥10.5k, 2.49M downloads/30 d, native 1080p + audio | `Wan2.2` — Apache-2.0; Comfy-Org/Wan-2.2 9.5M downloads/30 d | `WanGP` — one runner for both on a consumer GPU | LTX-2.x licence is free under $10M revenue. MiniMax H3 leads on downloads but excludes the EU/UK/US/KR. |
| **Extra takes fast (iterate on a shot)** | `LightX2V` — 4-step Lightning LoRA: ~85 s vs ~25 min per Wan shot (H200, measured) | `FastVideo` — sparse attention + distilled checkpoints | `WanGP` — low-VRAM profiles for every model | Fast takes look busier and more stylised — they add options, not a free upgrade. |
| **Calm narrator for a commercial film** | `VoxCPM` — VoxCPM2 Apache-2.0, 965k downloads/30 d; best hushed storyteller | `Qwen3-TTS` — Apache-2.0, 3.45M downloads/30 d; cloned takes stayed within 2 LU | `chatterbox` — MIT, 2.24M downloads/30 d; warm alternative | Licence decides first: F5-TTS (CC-BY-NC) and fish-speech (CC-BY-NC-SA) are non-commercial. |
| **Narration without cloning or a GPU** | `VibeVoice` — MIT Realtime-0.5B, preset voices, streams | `pocket-tts` — runs on a CPU | `mlx-audio` — Apple Silicon | Good for scratch narration while the cut is still moving; cast the final voice later. |
| **A score that fits the picture** | `ACE-Step-1.5` — MIT; 4 takes of ~80 s in ~2 min on an L40S (measured) | `heartlib` — Apache-2.0 alternative, strongest open rival in ACE-Step's paper | `openverse` — licensed human-made tracks when generation won't do | Score after picture lock, whole bars per scene, generate exact length + 2 bars — never time-stretch. |
| **Sound effects on the cuts** | `earshot` — renders whooshes, pops and ticks in code, aimed at a frame; no licence questions | `openverse` — CC0/CC-BY effects with attribution data | `LTX-2` — generates synced ambience with the shot (audio-video model) | Crossfades hide cuts; a soft accent under the voice, out of 1–4 kHz, makes them land. |
| **Checking the sound before anyone hears it** | `earshot` — beat clarity, % of cuts on an onset, genre drift, mix critique | `faster-whisper` — WER + exact product-name check per take | `claude-video` — frames + transcript of the finished render | On one promo, earshot's `critique` scored the mix 22/22 while `timeline` showed only 38 % of cuts on the beat — the music did not fit. |
| **Edit and render in code** | `remotion` — React scenes, exact frames, headless render | `hyperframes` — HTML-to-video, agent-friendly | `manim` — diagrams and math explainers | Code edits are re-runnable: a script change re-renders both formats (16:9 + 4:5) in minutes. |
| **Topic to finished short in one go** | `OpenMontage` — most complete agentic pipeline | `MoneyPrinterTurbo` — simplest: topic → short with subtitles | `dramaclaw` — story-driven ads and dramas | Fast drafts; nobody checks that the claims on screen are true — keep a human truth pass. |
| **Turning long videos into shorts** | `openshorts` — AI moment detection → 9:16 clips | `herk-edit-kit` — agent-driven reels from Claude Code | `OpenCut` — manual polish on the timeline | Feeds play muted: burn in captions and put one claim per scene on screen. |

## The models behind the repos (Hugging Face, 2026-11-04)

A model's GitHub repo goes quiet once the weights ship, so commit-based health calls good models *Declining*. Downloads and hearts on Hugging Face show what people actually run; the licence decides whether you may use it.

| Model | ♥ Hearts | Downloads (30 d) | Licence | Commercial film in the EU? |
|---|---|---|---|---|
| [Lightricks/LTX-2.5](https://huggingface.co/Lightricks/LTX-2.5) | 10,495 | 2,488,128 | LTX-2.x community (free < $10M revenue, gated) | Yes |
| [Comfy-Org/Wan-2.2](https://huggingface.co/Comfy-Org/Wan-2.2) | 995 | 9,489,939 | Apache-2.0 | Yes |
| [MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) | 6,548 | 6,335,317 | MiniMax H3 community (excludes EU/UK/US/KR) | **No** |
| [openbmb/VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) | 1,750 | 965,306 | Apache-2.0 | Yes |
| [Qwen/Qwen3-TTS-12Hz-1.7B-Base](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) | 586 | 3,453,075 | Apache-2.0 | Yes |
| [ResembleAI/chatterbox](https://huggingface.co/ResembleAI/chatterbox) | 1,887 | 2,239,938 | MIT | Yes |
| [microsoft/VibeVoice-Realtime-0.5B](https://huggingface.co/microsoft/VibeVoice-Realtime-0.5B) | 1,309 | 233,005 | MIT | Yes |
| [SWivid/F5-TTS](https://huggingface.co/SWivid/F5-TTS) | 1,226 | 1,275,416 | CC-BY-NC-4.0 | **No** (non-commercial) |
| [fishaudio/openaudio-s1-mini](https://huggingface.co/fishaudio/openaudio-s1-mini) | 789 | 2,160 | CC-BY-NC-SA-4.0 | **No** (non-commercial) |
| [ACE-Step/Ace-Step1.5](https://huggingface.co/ACE-Step/Ace-Step1.5) | 937 | 93,349 | MIT | Yes |
| [HeartMuLa/HeartMuLa-oss-3B](https://huggingface.co/HeartMuLa/HeartMuLa-oss-3B) | 262 | 775 | Apache-2.0 | Yes |

## By category

### Real footage

_The part of the film that must be true. Record the product doing exactly what the narration says — these tools make that repeatable and sharp._

- **[Genymobile/scrcpy](https://github.com/Genymobile/scrcpy)** · 159,446★ · C · Classic  
  Mirrors and records an Android phone from the desktop — real mobile-app footage.  
  <sub>topics: android, c, libav, ffmpeg, screen, mirroring, recording, camera</sub>
- **[microsoft/playwright](https://github.com/microsoft/playwright)** · 103,697★ · TypeScript · Classic  
  Drives a real browser; its CDP screencast gives crisp 30 fps product footage (its built-in record_video is too soft for UI text).  
  <sub>topics: playwright, testing, automation, webkit, firefox, e2e-testing, web, chrome</sub>
- **[unhappychoice/gitlogue](https://github.com/unhappychoice/gitlogue)** · 5,325★ · Rust · Hot  
  Replays a Git history as a cinematic terminal scene — footage for projects that have no UI.  
  <sub>topics: cli-tool, code-animation, developer-tools, git, git-history, git-visualization, productivity, ratatui</sub>
- **[btahir/reelbird](https://github.com/btahir/reelbird)** · 59★ · Swift · Rising  
  Free macOS screen recorder with auto-zoom and an instant share link — the quickest honest demo.  
  <sub>topics: auto-zoom, captions, cloudflare-r2, loom-alternative, macos, macos-app, mcp, mcp-server</sub>

### Generated b-roll

_Open video models and the runners around them. Use them for mood (light, sky, objects), never for the product itself._

- **[Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)** · 153,571★ · Python · Classic  
  Node-graph GUI and backend for diffusion models — where most open video workflows are shared.  
  <sub>topics: stable-diffusion, pytorch, ai, python, comfy, comfyui</sub>
- **[huggingface/diffusers](https://github.com/huggingface/diffusers)** · 35,208★ · Python · Classic  
  The PyTorch library most open video/image/audio diffusion models ship through.  
  <sub>topics: deep-learning, diffusion, image-generation, pytorch, score-based-generative-modeling, image2image, text2image, stable-diffusion</sub>
- **[Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2)** · 21,206★ · Python · Declining  
  Alibaba's Apache-2.0 video models (T2V/I2V/TI2V); quiet on GitHub, still heavily used through ComfyUI.  
  <sub>topics: aigc, video-generation</sub>
- **[deepbeepmeep/WanGP](https://github.com/deepbeepmeep/WanGP)** · 13,733★ · Python · Mature  
  'Video generator for the GPU poor' — one runner for Wan, LTX-2.x, MiniMax H3, Hunyuan and more on consumer cards.  
  <sub>topics: ai, flux, generative-ai, hunyuan-video, ltx-video, video, wan, flux2</sub>
- **[Lightricks/LTX-2](https://github.com/Lightricks/LTX-2)** · 10,844★ · Python · Rising  
  Inference + LoRA trainer for the LTX-2.x audio-video models; LTX-2.5 is the most-downloaded open video model on Hugging Face.  
  <sub>topics: generative-ai, ltx, ltx-2</sub>
- **[Emily2040/seedance-2.0](https://github.com/Emily2040/seedance-2.0)** · 8,749★ · Python · Declining  
  A prompt-and-shot production pipeline for Seedance 2.0 (a paid, closed model) — useful as a shot-writing method.  
  <sub>topics: —</sub>
- **[hao-ai-lab/FastVideo](https://github.com/hao-ai-lab/FastVideo)** · 4,926★ · Python · Mature  
  Unified inference + post-training framework for accelerated (sparse-attention, distilled) video generation.  
  <sub>topics: diffusers, diffusion-models, video-generation, distillation, inference, post-training</sub>
- **[ModelTC/LightX2V](https://github.com/ModelTC/LightX2V)** · 3,122★ · Python · Hot  
  Lightweight inference framework; its 4-step Lightning LoRAs turn a 25-minute Wan shot into ~85 s.  
  <sub>topics: video-generation, wan-video, diffusion-models, auto-regressive-diffusion-model, world-models, qwen-image, ltx-video, hunyuan-video</sub>
- **[Lightricks/LTX-Desktop](https://github.com/Lightricks/LTX-Desktop)** · 2,596★ · Python · Rising  
  Desktop app for LTX models — generate shots locally without writing code.  
  <sub>topics: generative-ai, ltx, ltx-2, non-linear-editing</sub>

### Narration (TTS)

_Open voices. Pick by licence first, then by ear: cast two lines in several voices before rendering the script._

- **[debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio)** · 136,967★ · Python · Hot  
  Fully local ElevenLabs-style studio (cloning, voice design); AGPL-3.0.  
  <sub>topics: tts, voice-cloning, voice-generation, voice-ai, ai, cuda, mlx, huggingface</sub>
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 63,947★ · Python · Hot  
  Open voice studio app: clone, dictate, create — a GUI around open TTS models.  
  <sub>topics: ai, voice-clone, qwen3-tts, voice-ai, whisper, qwen3-tts-ui, cuda, mlx</sub>
- **[microsoft/VibeVoice](https://github.com/microsoft/VibeVoice)** · 57,961★ · Python · Declining  
  Microsoft's open voice models (MIT); long-form TTS was withdrawn, Realtime-0.5B with preset voices remains.  
  <sub>topics: —</sub>
- **[OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)** · 45,121★ · Python · Mature  
  VoxCPM2: tokenizer-free multilingual TTS with voice design and cloning; Apache-2.0. Our calm-documentary default.  
  <sub>topics: audio, deeplearning, minicpm, python, pytorch, speech, speech-synthesis, text-to-speech</sub>
- **[fishaudio/fish-speech](https://github.com/fishaudio/fish-speech)** · 34,396★ · Python · Mature  
  Strong expressive TTS; weights are CC-BY-NC-SA — research and personal films only.  
  <sub>topics: llama, transformer, tts, valle, vits, vqgan, vqvae</sub>
- **[resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)** · 29,345★ · Python · Declining  
  MIT TTS with an emotion/exaggeration knob — a warm alternative take.  
  <sub>topics: —</sub>
- **[index-tts/index-tts](https://github.com/index-tts/index-tts)** · 25,706★ · Python · Mature  
  Industrial zero-shot TTS with duration control — useful when a line must fit an exact scene length.  
  <sub>topics: bigvgan, cross-lingual, indextts, text-to-speech, tts, voice-clone, zero-shot-tts</sub>
- **[SWivid/F5-TTS](https://github.com/SWivid/F5-TTS)** · 15,836★ · Python · Mature  
  Flow-matching TTS with fast zero-shot cloning; weights CC-BY-NC — not for commercial promos.  
  <sub>topics: —</sub>
- **[QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)** · 15,546★ · Python · Declining  
  Apache-2.0 TTS with VoiceDesign (describe a voice in words) and Base cloning; the steadiest loudness across takes we measured.  
  <sub>topics: —</sub>
- **[kyutai-labs/pocket-tts](https://github.com/kyutai-labs/pocket-tts)** · 10,761★ · Python · Hot  
  Small TTS that runs on a CPU — drafts and scratch narration without a GPU.  
  <sub>topics: —</sub>
- **[Neywa-Labs/mlx-audio](https://github.com/Neywa-Labs/mlx-audio)** · 8,539★ · Python · Mature  
  TTS/STT/STS on Apple Silicon via MLX — narration drafts on a Mac.  
  <sub>topics: apple-silicon, audio-processing, mlx, multimodal, speech-recognition, speech-synthesis, speech-to-text, text-to-speech</sub>

### Music & sound

_The score and the sound around the voice — generated to the cut, or found with a licence attached._

- **[ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5)** · 16,841★ · Python · Declining  
  MIT music model: a full instrumental take in seconds; section tags in the lyrics field shape the arc. Our score engine.  
  <sub>topics: text2music</sub>
- **[HeartMuLa/heartlib](https://github.com/HeartMuLa/heartlib)** · 3,895★ · Python · Rising  
  Apache-2.0 music-generation family (model, codec, lyric transcriber) — the main open rival in ACE-Step's own benchmark.  
  <sub>topics: ai-music, audio-codec, cover-song, music-ai, music-generation, music-remix, pytorch, text-to-music</sub>
- **[WordPress/openverse](https://github.com/WordPress/openverse)** · 1,428★ · Python · Classic  
  Search engine for openly licensed images and audio (CC0/CC-BY) — music and effects with a licence trail.  
  <sub>topics: openverse, creative-commons, search-engine, python, javascript, hacktoberfest, typescript</sub>

### Listening & QA

_Tools that hear and read the result, so problems are caught before a person has to listen to every take._

- **[SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)** · 27,905★ · Python · Classic  
  Fast Whisper transcription — the WER and product-name check on every narration take.  
  <sub>topics: deep-learning, inference, quantization, speech-recognition, speech-to-text, transformer, whisper, openai</sub>
- **[m-bain/whisperX](https://github.com/m-bain/whisperX)** · 27,235★ · Python · Classic  
  Whisper with word-level timestamps — exact caption timing and line lengths.  
  <sub>topics: asr, speech, speech-recognition, speech-to-text, whisper</sub>
- **[bradautomates/claude-video](https://github.com/bradautomates/claude-video)** · 24,568★ · Python · Declining  
  Lets Claude 'watch' a video: frames + transcript — a second pair of eyes on a render.  
  <sub>topics: —</sub>
- **[Leonxlnx/earshot](https://github.com/Leonxlnx/earshot)** · 8,040★ · Python · Rising  
  'Ears for coding agents': describes audio in words, checks whether music cuts land on the beat, critiques a mix, and renders sound effects in code.  
  <sub>topics: ai-agents, audio, claude-code, mcp, sound-design, sfx, sound-effects</sub>

### Edit & render

_Where the film is assembled. Code-based editors make every change re-runnable in both formats._

- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 115,442★ · TypeScript · Hot  
  Write HTML, render video — a composition format built for agents.  
  <sub>topics: ai, animation, ffmpeg, gsap, html, mcp, puppeteer, rendering</sub>
- **[OpenCut-app/OpenCut](https://github.com/OpenCut-app/OpenCut)** · 101,243★ · TypeScript · Declining  
  The open-source CapCut alternative — quick manual edits.  
  <sub>topics: editor, oss, videoeditor</sub>
- **[remotion-dev/remotion](https://github.com/remotion-dev/remotion)** · 82,054★ · TypeScript · Classic  
  Videos as React components: titles, counters and cuts in code, rendered headless (on Modal for us).  
  <sub>topics: react, video, javascript</sub>
- **[juliangarnier/anime](https://github.com/juliangarnier/anime)** · 76,638★ · JavaScript · Mature  
  Light JS animation engine for SVG/DOM — logo and title motion.  
  <sub>topics: animation, anime, javascript-library, svg, canvas, css, javascript</sub>
- **[ManimCommunity/manim](https://github.com/ManimCommunity/manim)** · 45,106★ · Python · Classic  
  Precise animated diagrams and math — the explainer engine.  
  <sub>topics: math, python, manim, animations, hacktoberfest</sub>
- **[motiondivision/motion](https://github.com/motiondivision/motion)** · 37,578★ · TypeScript · Classic  
  React/JS animation library — the motion inside a coded scene.  
  <sub>topics: animation, animation-js, motion, react, reactanimations, spring</sub>
- **[storytold/filmcraft](https://github.com/storytold/filmcraft)** · 20,438★ · Rust · Hot  
  Open non-linear video editor written in Rust — a timeline when you want hands-on cutting.  
  <sub>topics: art, rust, video, video-editing, video-editor, video-processing</sub>
- **[shinyobjectz/raea](https://github.com/shinyobjectz/raea)** · 6,825★ · TypeScript · Rising  
  Render Anything Engine: the agent writes videos, motion graphics and 3D scenes as React/TypeScript, rendered on your own GPU. Remotion-like, agent-first.  
  <sub>topics: agent-skills, bevy, claude-code, game-engine, gpu, motion-graphics, react, rust</sub>
- **[HarleyCoops/Math-To-Manim](https://github.com/HarleyCoops/Math-To-Manim)** · 3,488★ · Python · Hot  
  Turns a prompt or image into manim scenes and study notes.  
  <sub>topics: animation, llm, manim, mathematics, physics, python</sub>

### Agentic pipeline

_Brief-to-film systems. Fast for drafts and shorts; none of them checks that what the film claims is true._

- **[harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)** · 151,144★ · Python · Mature  
  Topic or keyword → short video with stock footage, TTS and subtitles in one click.  
  <sub>topics: python, tiktok, ai-video-generator, content-creation, ffmpeg, instagram-reels, llm, short-video</sub>
- **[OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage)** · 91,572★ · Python · Hot  
  Agentic video production system: 12 pipelines from brief to finished film.  
  <sub>topics: agent, agentic-ai, ai, claude, copilot, cursor, elevenlabs, ffmpeg</sub>
- **[lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)** · 34,057★ · JavaScript · Hot  
  99 film styles made in code for Claude Code — each a style prompt plus a demo film made entirely in code. Pick a look, then let the agent build the film.  
  <sub>topics: ai-agents, ai-video, animation, canvas, claude, claude-code, creative-coding, ffmpeg</sub>
- **[HKUDS/ViMax](https://github.com/HKUDS/ViMax)** · 13,777★ · Python · Hot  
  Director, screenwriter and producer agents around a video generator.  
  <sub>topics: agentic-aigc, video-generation</sub>
- **[mutonby/openshorts](https://github.com/mutonby/openshorts)** · 10,921★ · Python · Hot  
  Finds the strongest moments in a long video and cuts 9:16 shorts.  
  <sub>topics: clip-generator, open-source, shorts, tiktok, ugc-platform, video-editing, video-generation, ai-clip-generator</sub>
- **[dramaclaw/dramaclaw](https://github.com/dramaclaw/dramaclaw)** · 5,212★ · TypeScript · Hot  
  Script-to-film engine for dramas, ads and explainers.  
  <sub>topics: ai-agent, ai-filmmaking, ai-video, aigc, content-creation, fastapi, generative-ai, image-to-video</sub>
- **[nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit)** · 3,864★ · HTML · Declining  
  Edit reels and YouTube Shorts from Claude Code or Codex.  
  <sub>topics: claude-code, codex, hyperframes, motion-graphics, reels, video-editing, herk-edit-kit, nate-herk</sub>
- **[lumtekvn/lumreels](https://github.com/lumtekvn/lumreels)** · 1,040★ · JavaScript · Rising  
  Text to 9:16 vertical video in 100+ styles: the AI codes each scene (HTML/SVG/WebGL), adds music and voice, renders MP4. Ships an MCP server.  
  <sub>topics: ai-agents, claude, mcp, reels, short-video, text-to-video, video-generation, vietnamese</sub>

## Spotlight: giving the agent ears

Until recently an agent making a film could check the picture (screenshots, contact sheets) but not the sound: whether the music fits, whether a cut lands on the beat, whether the voice still reads on a phone. `earshot` (MIT, CPU-only) closes that gap:

- **`earshot timeline film.mp4 --cues …`** — beat clarity, which share of scene cuts land on a musical onset, and the genre of each section. On one promo it showed beat clarity 0.18 and 38 % of cuts on the grid, with the style drifting into house and vocal chops: exactly what the listener had complained about.
- **`earshot critique`** is a mastering gate, not a fit test: the same promo scored 22/22 there. Use both.
- **`earshot kit` / `sfx render`** draws soft pops, ticks and whooshes in code, aimed at a frame, so every cut can get its own small accent with no sample licences.
- Paired with **`ACE-Step-1.5`** (score written to the cue sheet) and **Whisper** (narration check), the whole soundtrack can be checked by numbers before a person listens around the cuts.

## Graph analysis — how they relate

**Community clustering.** These 48 tools span **18 of the graph's 48 communities** — video making borrows from many neighbourhoods of the collection.

- **Community 14** (12): `Comfy-Org/ComfyUI`, `OpenBMB/VoxCPM`, `fishaudio/fish-speech`, `SWivid/F5-TTS`, `index-tts/index-tts`, `kyutai-labs/pocket-tts`, `jamiepine/voicebox`, `debpalash/VoiceStudio`, `Neywa-Labs/mlx-audio`, `HeartMuLa/heartlib`, `SYSTRAN/faster-whisper`, `m-bain/whisperX`
- **Community 13** (5): `Lightricks/LTX-2`, `Lightricks/LTX-Desktop`, `deepbeepmeep/WanGP`, `HarleyCoops/Math-To-Manim`, `motiondivision/motion`
- **Community 8** (4): `microsoft/playwright`, `microsoft/VibeVoice`, `WordPress/openverse`, `OpenCut-app/OpenCut`
- **Community 16** (4): `Leonxlnx/earshot`, `heygen-com/hyperframes`, `nateherkai/herk-edit-kit`, `shinyobjectz/raea`
- **Community 2** (3): `Emily2040/seedance-2.0`, `resemble-ai/chatterbox`, `bradautomates/claude-video`
- **Community 34** (3): `dramaclaw/dramaclaw`, `lemomo-ai/lemo-opuscar`, `lumtekvn/lumreels`
- **Community 7** (2): `btahir/reelbird`, `ACE-Music/ACE-Step-1.5`
- **Community 3** (2): `Genymobile/scrcpy`, `ManimCommunity/manim`
- **Community 30** (2): `Wan-Video/Wan2.2`, `HKUDS/ViMax`
- **Community 10** (2): `hao-ai-lab/FastVideo`, `ModelTC/LightX2V`
- **Community 9** (2): `OpenMontageInc/OpenMontage`, `mutonby/openshorts`

**Centrality (PageRank in the full 3,472-repo graph)** — the most connected video tools in your collection:

- `HarleyCoops/Math-To-Manim` — PageRank 0.0009
- `m-bain/whisperX` — PageRank 0.0008
- `microsoft/playwright` — PageRank 0.0007
- `storytold/filmcraft` — PageRank 0.0006
- `motiondivision/motion` — PageRank 0.0006
- `Leonxlnx/earshot` — PageRank 0.0006
- `HKUDS/ViMax` — PageRank 0.0005
- `Lightricks/LTX-2` — PageRank 0.0005
- `remotion-dev/remotion` — PageRank 0.0004
- `Neywa-Labs/mlx-audio` — PageRank 0.0004

**Direct links between video tools** (top similarity edges where both endpoints are in this report):

- `Lightricks/LTX-Desktop` ⇄ `Lightricks/LTX-2` (w=1.300) — topics: generative-ai, ltx, ltx-2
- `motiondivision/motion` ⇄ `HarleyCoops/Math-To-Manim` (w=0.891) — topics: animation; authors: claude, dependabot[bot]
- `HKUDS/ViMax` ⇄ `Wan-Video/Wan2.2` (w=0.383) — topics: video-generation
- `m-bain/whisperX` ⇄ `SYSTRAN/faster-whisper` (w=0.350) — topics: speech-recognition, speech-to-text, whisper
- `fishaudio/fish-speech` ⇄ `m-bain/whisperX` (w=0.336) — authors: li-lizhe
- `HarleyCoops/Math-To-Manim` ⇄ `ManimCommunity/manim` (w=0.328) — topics: manim, python; authors: dependabot[bot]
- `SWivid/F5-TTS` ⇄ `m-bain/whisperX` (w=0.300) — authors: li-lizhe
- `shinyobjectz/raea` ⇄ `heygen-com/hyperframes` (w=0.269) — topics: agent-skills, claude-code, motion-graphics, typescript
- `SWivid/F5-TTS` ⇄ `fishaudio/fish-speech` (w=0.250) — authors: li-lizhe
- `lumtekvn/lumreels` ⇄ `lemomo-ai/lemo-opuscar` (w=0.226) — topics: ai-agents, claude, webgl, ai-video
- `jamiepine/voicebox` ⇄ `debpalash/VoiceStudio` (w=0.224) — topics: ai, voice-ai, cuda, mlx
- `Neywa-Labs/mlx-audio` ⇄ `m-bain/whisperX` (w=0.217) — topics: speech-recognition, speech-to-text
- `lemomo-ai/lemo-opuscar` ⇄ `heygen-com/hyperframes` (w=0.212) — topics: ai-agents, ai-video, animation, claude-code
- `Lightricks/LTX-2` ⇄ `deepbeepmeep/WanGP` (w=0.193) — topics: generative-ai, ltx-2
- `hao-ai-lab/FastVideo` ⇄ `ModelTC/LightX2V` (w=0.193) — topics: diffusion-models, video-generation
- …and 8 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle + activity before adopting a *tool*; for *model* repos see the Hugging Face table.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| huggingface/diffusers | 98 | Classic | very active | 5 | 26% | 97 |
| kyutai-labs/pocket-tts | 88 | Hot | very active | 4 | 36% | 17 |
| ManimCommunity/manim | 86 | Classic | very active | 3 | 33% | 37 |
| harry0703/MoneyPrinterTurbo | 85 | Mature | very active | 2 | 45% | 27 |
| hao-ai-lab/FastVideo | 84 | Mature | very active | 3 | 41% | 11 |
| storytold/filmcraft | 84 | Hot | very active | 3 | 26% | 45 |
| microsoft/playwright | 80 | Classic | very active | 1 | 68% | 173 |
| Comfy-Org/ComfyUI | 80 | Classic | very active | 2 | 34% | 171 |
| debpalash/VoiceStudio | 80 | Hot | very active | 1 | 94% | 81 |
| HarleyCoops/Math-To-Manim | 80 | Hot | very active | 1 | 89% | 16 |
| shinyobjectz/raea | 80 | Rising | very active | 1 | 100% | 46 |
| lumtekvn/lumreels | 80 | Rising | very active | 1 | 99% | 8 |
| remotion-dev/remotion | 79 | Classic | very active | 1 | 87% | 711 |
| heygen-com/hyperframes | 79 | Hot | very active | 1 | 80% | 765 |
| Neywa-Labs/mlx-audio | 78 | Mature | very active | 1 | 52% | 52 |
| WordPress/openverse | 77 | Classic | very active | 1 | 60% | 332 |
| dramaclaw/dramaclaw | 77 | Hot | very active | 1 | 70% | 33 |
| unhappychoice/gitlogue | 76 | Hot | very active | 1 | 62% | 18 |
| btahir/reelbird | 75 | Rising | very active | 1 | 100% | 12 |
| deepbeepmeep/WanGP | 74 | Mature | very active | 1 | 100% | 18 |
| jamiepine/voicebox | 74 | Hot | very active | 1 | 85% | 31 |
| Leonxlnx/earshot | 74 | Rising | very active | 1 | 100% | 5 |
| lemomo-ai/lemo-opuscar | 73 | Hot | active | 1 | 87% | 6 |
| Genymobile/scrcpy | 72 | Classic | very active | 1 | 70% | 56 |
| ModelTC/LightX2V | 71 | Hot | very active | 2 | 44% | 3 |
| SWivid/F5-TTS | 71 | Mature | very active | 1 | 71% | 25 |
| SYSTRAN/faster-whisper | 70 | Classic | active | 4 | 32% | 21 |
| mutonby/openshorts | 69 | Hot | very active | 2 | 35% | 0 |
| m-bain/whisperX | 67 | Classic | active | 1 | 57% | 44 |
| Lightricks/LTX-2 | 65 | Rising | active | 1 | 64% | 10 |
| motiondivision/motion | 65 | Classic | very active | 1 | 52% | 0 |
| HKUDS/ViMax | 65 | Hot | very active | 1 | 79% | 5 |
| Lightricks/LTX-Desktop | 64 | Rising | active | 1 | 50% | 18 |
| juliangarnier/anime | 64 | Mature | active | 1 | 100% | 39 |
| OpenMontageInc/OpenMontage | 60 | Hot | very active | 1 | 75% | 0 |
| ACE-Music/ACE-Step-1.5 | 59 | Declining | active | 1 | 100% | 13 |
| fishaudio/fish-speech | 58 | Mature | active | 2 | 43% | 15 |
| OpenBMB/VoxCPM | 56 | Mature | active | 2 | 33% | 14 |
| index-tts/index-tts | 47 | Mature | slowing | 2 | 25% | 3 |
| HeartMuLa/heartlib | 44 | Rising | active | 1 | 77% | 0 |
| resemble-ai/chatterbox | 39 | Declining | active | 1 | 50% | 1 |
| bradautomates/claude-video | 39 | Declining | slowing | 0 | 0% | 8 |
| microsoft/VibeVoice | 36 | Declining | slowing | 1 | 100% | 0 |
| OpenCut-app/OpenCut | 33 | Declining | slowing | 0 | 0% | 4 |
| nateherkai/herk-edit-kit | 33 | Declining | slowing | 1 | 100% | 0 |
| Emily2040/seedance-2.0 | 29 | Declining | slowing | 0 | 0% | 2 |
| Wan-Video/Wan2.2 | 24 | Declining | slowing | 0 | 0% | 0 |
| QwenLM/Qwen3-TTS | 15 | Declining | stale | 0 | 0% | 0 |

Watch items: `ViMax` and `OpenCut` read *Declining* as tools (not models) — check recent commits before building on them; `VoiceStudio` and `OpenMontage` are AGPL-3.0, which matters if you ship them inside a product; GitHub detects no standard licence for `herk-edit-kit`, `dramaclaw` or `index-tts` — read their terms before commercial use.

## Adjacent (deliberately not listed as video tools)

- **MiniMax-AI/MiniMax-H3** — not starred, but the most-downloaded open video model of 2026 (6.3M downloads/30 days, native stereo audio, 2K). Its licence **excludes the EU, the UK, the USA and South Korea** — outputs may not even be used there. Out for us
- **Lightricks/LTX-Video** (11,879★) — the first LTX generation, superseded by `LTX-2`
- **lllyasviel/FramePack** (17,604★) — influential long-video trick, unmaintained since 2025
- **NVIDIA/cosmos-framework** (712★) — world-model framework for robotics and physical AI, not film b-roll
- **SamurAIGPT/seedance-2-generator** (119★) — a SaaS shell around a paid reseller API — no model inside
- **SamurAIGPT/muapi-comfyui** (89★) — ComfyUI nodes that call a paid API (muapi.ai), not open weights
- **Anil-matcha/Open-Generative-AI** (40,502★) — front-end for many hosted image/video models
- **duixcom/Duix-Avatar** (16,959★) — talking-head avatars: a generated person presenting is out of scope (and needs clear labelling)
- **Nutlope/hallmark** (73,337★) — anti-AI-slop *design* skill for web UIs — good for the product you film, not for the film
- **yt-dlp/yt-dlp** (219,068★) — downloads other people's videos — fine for study, not as footage without a licence
- **pipecat-ai/pipecat** (18,245★) — real-time voice agents — see the *Voice agents* report

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (video / tts / voice / music / audio / sound / remotion / animation / diffusion / subtitle) + manual curation into film-making steps. Voice agents, transcription apps, avatars and paid-API wrappers were routed to adjacent reports or excluded (see above).
- **Model evidence**: Hugging Face model API (`likes`, 30-day `downloads`, `trendingScore`, card licence), retrieved 2026-11-04. Licences read from each model card / LICENSE file (MiniMax H3 community licence, LTX-2.x community licence). Public leaderboards (Artificial Analysis, TTS Arena) disagreed across snapshots and rank mostly closed models, so they were not used for the rankings.
- **Craft rules and timings** come from our own productions (Astrolab promo, 2026-11): Modal run logs, ffmpeg `ebur128` loudness measurements and `earshot` reports. ACE-Step 1.5 benchmark claims are vendor-reported ([paper](https://arxiv.org/abs/2602.00744)).
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state. Model numbers and licences are frozen text — re-check them when a major model ships.

<sub>Tools covered: 48 · Snapshot: 2026-12-28T15:12:51.972Z</sub>
