# How the Best Videos Are Made — The Open Video-Creation Stack

> Derived from **kaiser-data**'s 3,017 starred repos (snapshot `2026-12-05T03:05:18.795Z`), cross-referenced with the repo-similarity graph (3,017 nodes / 10,032 edges, 48 communities). Model choices are backed by Hugging Face adoption numbers and licences, and the craft rules by measurements from our own promo films — see Methodology.
>
> Generated 2026-12-05 by `scripts/reports/video_creation.py` (regenerate any time — no API cost).

![Top tools by stars](assets/video-creation-top-tools.svg)

![Tools per category](assets/video-creation-categories.svg)


## Executive summary

- **48 video-making tools** in your stars (**1,783,414★** combined), arranged along the way a film is made:
  - **Real footage** (4): `scrcpy`, `playwright`, `gitlogue`, `reelbird`
  - **Generated b-roll** (9): `ComfyUI`, `diffusers`, `Wan2.2`, `WanGP`, `LTX-2`, `seedance-2.0`, `FastVideo`, `LightX2V`, `LTX-Desktop`
  - **Narration (TTS)** (11): `VoiceStudio`, `voicebox`, `VibeVoice`, `VoxCPM`, `fish-speech`, `chatterbox`, `index-tts`, `F5-TTS`, `Qwen3-TTS`, `pocket-tts`, `mlx-audio`
  - **Music & sound** (3): `ACE-Step-1.5`, `heartlib`, `openverse`
  - **Listening & QA** (4): `faster-whisper`, `whisperX`, `claude-video`, `earshot`
  - **Edit & render** (9): `OpenCut`, `hyperframes`, `remotion`, `anime`, `manim`, `motion`, `filmcraft`, `raea`, `Math-To-Manim`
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
| [Genymobile/scrcpy](https://github.com/Genymobile/scrcpy) | Real footage | C | Apache-2.0 | 156,493 (▲308) | Classic | 67 | very active | 1d ago | 9.0y | 11 |
| [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Generated b-roll | Python | GPL-3.0 | 149,821 (▲470) | Classic | 80 | very active | 1d ago | 3.9y | 17 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Agentic pipeline | Python | MIT | 147,458 (▲604) | Mature | 100 | very active | 1d ago | 2.7y | 46 |
| [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | Narration (TTS) | Python | AGPL-3.0 | 122,272 (▲1,474) | Hot | 80 | very active | 1d ago | 7mo | 4 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Real footage | TypeScript | Apache-2.0 | 101,707 (▲304) | Classic | 80 | very active | 1d ago | 7.1y | 12 |
| [OpenCut-app/OpenCut](https://github.com/OpenCut-app/OpenCut) | Edit & render | TypeScript | MIT | 99,832 (▲184) | Declining | 41 | slowing | 2mo ago | 1.5y | 1 |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Edit & render | TypeScript | Apache-2.0 | 95,355 (▲2,146) | Hot | 78 | very active | 1d ago | 9mo | 5 |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Agentic pipeline | Python | AGPL-3.0 | 85,355 (▲836) | Hot | 59 | very active | 3d ago | 8mo | 6 |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | Edit & render | TypeScript | NOASSERTION | 77,473 (▲680) | Classic | 80 | very active | 1d ago | 6.5y | 7 |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | Edit & render | JavaScript | MIT | 75,482 (▲199) | Mature | 64 | active | 3d ago | 10.7y | 1 |
| [jamiepine/voicebox](https://github.com/jamiepine/voicebox) | Narration (TTS) | Python | MIT | 61,763 (▲166) | Hot | 75 | very active | 1d ago | 10mo | 5 |
| [microsoft/VibeVoice](https://github.com/microsoft/VibeVoice) | Narration (TTS) | Python | MIT | 57,684 (▲44) | Declining | 37 | active | 1mo ago | 1.3y | 1 |
| [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | Narration (TTS) | Python | Apache-2.0 | 43,563 (▲243) | Mature | 61 | active | 26d ago | 1.2y | 5 |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | Edit & render | Python | MIT | 43,365 (▲209) | Classic | 84 | very active | 2d ago | 6.6y | 31 |
| [motiondivision/motion](https://github.com/motiondivision/motion) | Edit & render | TypeScript | MIT | 36,057 (▲186) | Classic | 70 | very active | 1d ago | 8.1y | 3 |
| [huggingface/diffusers](https://github.com/huggingface/diffusers) | Generated b-roll | Python | Apache-2.0 | 35,010 (▲20) | Classic | 93 | very active | 2d ago | 4.5y | 42 |
| [fishaudio/fish-speech](https://github.com/fishaudio/fish-speech) | Narration (TTS) | Python | NOASSERTION | 33,975 (▲42) | Mature | 59 | active | 21d ago | 3.2y | 6 |
| [resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox) | Narration (TTS) | Python | MIT | 28,435 (▲177) | Declining | 36 | active | 1mo ago | 1.6y | 1 |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Listening & QA | Python | MIT | 27,218 (▲91) | Classic | 59 | active | 9d ago | 3.8y | 10 |
| [m-bain/whisperX](https://github.com/m-bain/whisperX) | Listening & QA | Python | BSD-2-Clause | 26,464 (▲165) | Classic | 66 | active | 14d ago | 4.0y | 4 |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Agentic pipeline | JavaScript | NOASSERTION | 25,520 | Hot | 76 | very active | 9d ago | 2mo | 8 |
| [index-tts/index-tts](https://github.com/index-tts/index-tts) | Narration (TTS) | Python | NOASSERTION | 25,393 (▲36) | Mature | 49 | slowing | 2mo ago | 1.8y | 6 |
| [bradautomates/claude-video](https://github.com/bradautomates/claude-video) | Listening & QA | Python | MIT | 22,612 (▲368) | Rising | 57 | slowing | 2mo ago | 7mo | 1 |
| [storytold/filmcraft](https://github.com/storytold/filmcraft) | Edit & render | Rust | Apache-2.0 | 19,448 (▲163) | Hot | 74 | very active | 2d ago | 2mo | 8 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | Generated b-roll | Python | Apache-2.0 | 19,157 (▲106) | Declining | 33 | slowing | 2mo ago | 1.4y | 2 |
| [SWivid/F5-TTS](https://github.com/SWivid/F5-TTS) | Narration (TTS) | Python | MIT | 15,716 (▲16) | Mature | 68 | active | 8d ago | 2.2y | 3 |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Music & sound | Python | MIT | 15,448 (▲121) | Declining | 51 | active | 26d ago | 1.3y | 0 |
| [QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) | Narration (TTS) | Python | Apache-2.0 | 14,858 (▲72) | Declining | 17 | stale | 8mo ago | 10mo | 0 |
| [HKUDS/ViMax](https://github.com/HKUDS/ViMax) | Agentic pipeline | Python | MIT | 13,105 (▲35) | Mature | 44 | active | 8d ago | 1.7y | 1 |
| [deepbeepmeep/WanGP](https://github.com/deepbeepmeep/WanGP) | Generated b-roll | Python | NOASSERTION | 12,552 (▲144) | Mature | 74 | very active | 2d ago | 1.8y | 2 |
| [Lightricks/LTX-2](https://github.com/Lightricks/LTX-2) | Generated b-roll | Python | Apache-2.0 | 10,504 (▲43) | Rising | 67 | active | 10d ago | 11mo | 4 |
| [kyutai-labs/pocket-tts](https://github.com/kyutai-labs/pocket-tts) | Narration (TTS) | Python | MIT | 10,491 (▲30) | Hot | 74 | very active | 1d ago | 11mo | 31 |
| [mutonby/openshorts](https://github.com/mutonby/openshorts) | Agentic pipeline | Python | MIT | 10,225 (▲119) | Hot | 69 | very active | 2d ago | 11mo | 10 |
| [Emily2040/seedance-2.0](https://github.com/Emily2040/seedance-2.0) | Generated b-roll | Python | MIT | 8,482 (▲84) | Rising | 57 | slowing | 2mo ago | 9mo | 1 |
| [Neywa-Labs/mlx-audio](https://github.com/Neywa-Labs/mlx-audio) | Narration (TTS) | Python | MIT | 8,376 (▲19) | Mature | 78 | very active | 4d ago | 2.0y | 16 |
| [dramaclaw/dramaclaw](https://github.com/dramaclaw/dramaclaw) | Agentic pipeline | Python | NOASSERTION | 7,198 (▼65) | Hot | 77 | very active | 2d ago | 8mo | 7 |
| [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | Listening & QA | Python | MIT | 6,403 (▲265) | Rising | 74 | very active | 13d ago | 1mo | 1 |
| [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | Edit & render | TypeScript | NOASSERTION | 5,711 | Rising | 80 | very active | 0d ago | 1mo | 1 |
| [unhappychoice/gitlogue](https://github.com/unhappychoice/gitlogue) | Real footage | Rust | ISC | 5,299 (▲7) | Hot | 75 | very active | 5d ago | 1.1y | 3 |
| [hao-ai-lab/FastVideo](https://github.com/hao-ai-lab/FastVideo) | Generated b-roll | Python | Apache-2.0 | 4,870 (▲6) | Mature | 73 | very active | 2d ago | 2.1y | 32 |
| [HeartMuLa/heartlib](https://github.com/HeartMuLa/heartlib) | Music & sound | Python | Apache-2.0 | 3,847 (▲9) | Rising | 47 | very active | 16d ago | 10mo | 4 |
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | Agentic pipeline | HTML | NOASSERTION | 3,362 (▲84) | Rising | 39 | active | 1mo ago | 7mo | 1 |
| [HarleyCoops/Math-To-Manim](https://github.com/HarleyCoops/Math-To-Manim) | Edit & render | Python | MIT | 3,090 (▲20) | Hot | 76 | very active | 2d ago | 1.9y | 5 |
| [ModelTC/LightX2V](https://github.com/ModelTC/LightX2V) | Generated b-roll | Python | Apache-2.0 | 3,055 (▲15) | Hot | 70 | very active | 3d ago | 1.7y | 18 |
| [Lightricks/LTX-Desktop](https://github.com/Lightricks/LTX-Desktop) | Generated b-roll | Python | Apache-2.0 | 2,391 (▲22) | Mature | 62 | active | 12d ago | 9mo | 3 |
| [WordPress/openverse](https://github.com/WordPress/openverse) | Music & sound | Python | MIT | 938 (▲44) | Classic | 82 | very active | 3d ago | 5.6y | 17 |
| [lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) | Agentic pipeline | JavaScript | NOASSERTION | 527 | Rising | 55 | very active | 2d ago | 7d | 1 |
| [btahir/reelbird](https://github.com/btahir/reelbird) | Real footage | Swift | MIT | 54 (▲2) | Rising | 75 | very active | 3d ago | 1mo | 1 |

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

- **[Genymobile/scrcpy](https://github.com/Genymobile/scrcpy)** · 156,493★ · C · Classic  
  Mirrors and records an Android phone from the desktop — real mobile-app footage.  
  <sub>topics: android, c, libav, ffmpeg, screen, mirroring, recording, camera</sub>
- **[microsoft/playwright](https://github.com/microsoft/playwright)** · 101,707★ · TypeScript · Classic  
  Drives a real browser; its CDP screencast gives crisp 30 fps product footage (its built-in record_video is too soft for UI text).  
  <sub>topics: playwright, testing, automation, webkit, firefox, e2e-testing, web, chrome</sub>
- **[unhappychoice/gitlogue](https://github.com/unhappychoice/gitlogue)** · 5,299★ · Rust · Hot  
  Replays a Git history as a cinematic terminal scene — footage for projects that have no UI.  
  <sub>topics: cli-tool, code-animation, developer-tools, git, git-history, git-visualization, productivity, ratatui</sub>
- **[btahir/reelbird](https://github.com/btahir/reelbird)** · 54★ · Swift · Rising  
  Free macOS screen recorder with auto-zoom and an instant share link — the quickest honest demo.  
  <sub>topics: auto-zoom, captions, cloudflare-r2, loom-alternative, macos, macos-app, mcp, mcp-server</sub>

### Generated b-roll

_Open video models and the runners around them. Use them for mood (light, sky, objects), never for the product itself._

- **[Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)** · 149,821★ · Python · Classic  
  Node-graph GUI and backend for diffusion models — where most open video workflows are shared.  
  <sub>topics: stable-diffusion, pytorch, ai, python, comfy, comfyui</sub>
- **[huggingface/diffusers](https://github.com/huggingface/diffusers)** · 35,010★ · Python · Classic  
  The PyTorch library most open video/image/audio diffusion models ship through.  
  <sub>topics: deep-learning, diffusion, image-generation, pytorch, score-based-generative-modeling, image2image, text2image, stable-diffusion</sub>
- **[Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2)** · 19,157★ · Python · Declining  
  Alibaba's Apache-2.0 video models (T2V/I2V/TI2V); quiet on GitHub, still heavily used through ComfyUI.  
  <sub>topics: aigc, video-generation</sub>
- **[deepbeepmeep/WanGP](https://github.com/deepbeepmeep/WanGP)** · 12,552★ · Python · Mature  
  'Video generator for the GPU poor' — one runner for Wan, LTX-2.x, MiniMax H3, Hunyuan and more on consumer cards.  
  <sub>topics: ai, flux, generative-ai, hunyuan-video, ltx-video, video, wan, flux2</sub>
- **[Lightricks/LTX-2](https://github.com/Lightricks/LTX-2)** · 10,504★ · Python · Rising  
  Inference + LoRA trainer for the LTX-2.x audio-video models; LTX-2.5 is the most-downloaded open video model on Hugging Face.  
  <sub>topics: generative-ai, ltx, ltx-2</sub>
- **[Emily2040/seedance-2.0](https://github.com/Emily2040/seedance-2.0)** · 8,482★ · Python · Rising  
  A prompt-and-shot production pipeline for Seedance 2.0 (a paid, closed model) — useful as a shot-writing method.  
  <sub>topics: —</sub>
- **[hao-ai-lab/FastVideo](https://github.com/hao-ai-lab/FastVideo)** · 4,870★ · Python · Mature  
  Unified inference + post-training framework for accelerated (sparse-attention, distilled) video generation.  
  <sub>topics: diffusers, diffusion-models, video-generation, distillation, inference, post-training</sub>
- **[ModelTC/LightX2V](https://github.com/ModelTC/LightX2V)** · 3,055★ · Python · Hot  
  Lightweight inference framework; its 4-step Lightning LoRAs turn a 25-minute Wan shot into ~85 s.  
  <sub>topics: video-generation, wan-video, diffusion-models, auto-regressive-diffusion-model, world-models, qwen-image, ltx-video, hunyuan-video</sub>
- **[Lightricks/LTX-Desktop](https://github.com/Lightricks/LTX-Desktop)** · 2,391★ · Python · Mature  
  Desktop app for LTX models — generate shots locally without writing code.  
  <sub>topics: generative-ai, ltx, ltx-2, non-linear-editing</sub>

### Narration (TTS)

_Open voices. Pick by licence first, then by ear: cast two lines in several voices before rendering the script._

- **[debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio)** · 122,272★ · Python · Hot  
  Fully local ElevenLabs-style studio (cloning, voice design); AGPL-3.0.  
  <sub>topics: tts, voice-cloning, voice-generation, voice-ai, ai, cuda, mlx, huggingface</sub>
- **[jamiepine/voicebox](https://github.com/jamiepine/voicebox)** · 61,763★ · Python · Hot  
  Open voice studio app: clone, dictate, create — a GUI around open TTS models.  
  <sub>topics: ai, voice-clone, qwen3-tts, voice-ai, whisper, qwen3-tts-ui, cuda, mlx</sub>
- **[microsoft/VibeVoice](https://github.com/microsoft/VibeVoice)** · 57,684★ · Python · Declining  
  Microsoft's open voice models (MIT); long-form TTS was withdrawn, Realtime-0.5B with preset voices remains.  
  <sub>topics: —</sub>
- **[OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)** · 43,563★ · Python · Mature  
  VoxCPM2: tokenizer-free multilingual TTS with voice design and cloning; Apache-2.0. Our calm-documentary default.  
  <sub>topics: audio, deeplearning, minicpm, python, pytorch, speech, speech-synthesis, text-to-speech</sub>
- **[fishaudio/fish-speech](https://github.com/fishaudio/fish-speech)** · 33,975★ · Python · Mature  
  Strong expressive TTS; weights are CC-BY-NC-SA — research and personal films only.  
  <sub>topics: llama, transformer, tts, valle, vits, vqgan, vqvae</sub>
- **[resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)** · 28,435★ · Python · Declining  
  MIT TTS with an emotion/exaggeration knob — a warm alternative take.  
  <sub>topics: —</sub>
- **[index-tts/index-tts](https://github.com/index-tts/index-tts)** · 25,393★ · Python · Mature  
  Industrial zero-shot TTS with duration control — useful when a line must fit an exact scene length.  
  <sub>topics: bigvgan, cross-lingual, indextts, text-to-speech, tts, voice-clone, zero-shot-tts</sub>
- **[SWivid/F5-TTS](https://github.com/SWivid/F5-TTS)** · 15,716★ · Python · Mature  
  Flow-matching TTS with fast zero-shot cloning; weights CC-BY-NC — not for commercial promos.  
  <sub>topics: —</sub>
- **[QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)** · 14,858★ · Python · Declining  
  Apache-2.0 TTS with VoiceDesign (describe a voice in words) and Base cloning; the steadiest loudness across takes we measured.  
  <sub>topics: —</sub>
- **[kyutai-labs/pocket-tts](https://github.com/kyutai-labs/pocket-tts)** · 10,491★ · Python · Hot  
  Small TTS that runs on a CPU — drafts and scratch narration without a GPU.  
  <sub>topics: —</sub>
- **[Neywa-Labs/mlx-audio](https://github.com/Neywa-Labs/mlx-audio)** · 8,376★ · Python · Mature  
  TTS/STT/STS on Apple Silicon via MLX — narration drafts on a Mac.  
  <sub>topics: apple-silicon, audio-processing, mlx, multimodal, speech-recognition, speech-synthesis, speech-to-text, text-to-speech</sub>

### Music & sound

_The score and the sound around the voice — generated to the cut, or found with a licence attached._

- **[ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5)** · 15,448★ · Python · Declining  
  MIT music model: a full instrumental take in seconds; section tags in the lyrics field shape the arc. Our score engine.  
  <sub>topics: text2music</sub>
- **[HeartMuLa/heartlib](https://github.com/HeartMuLa/heartlib)** · 3,847★ · Python · Rising  
  Apache-2.0 music-generation family (model, codec, lyric transcriber) — the main open rival in ACE-Step's own benchmark.  
  <sub>topics: ai-music, audio-codec, cover-song, music-ai, music-generation, music-remix, pytorch, text-to-music</sub>
- **[WordPress/openverse](https://github.com/WordPress/openverse)** · 938★ · Python · Classic  
  Search engine for openly licensed images and audio (CC0/CC-BY) — music and effects with a licence trail.  
  <sub>topics: openverse, creative-commons, search-engine, python, javascript, hacktoberfest, typescript</sub>

### Listening & QA

_Tools that hear and read the result, so problems are caught before a person has to listen to every take._

- **[SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)** · 27,218★ · Python · Classic  
  Fast Whisper transcription — the WER and product-name check on every narration take.  
  <sub>topics: deep-learning, inference, quantization, speech-recognition, speech-to-text, transformer, whisper, openai</sub>
- **[m-bain/whisperX](https://github.com/m-bain/whisperX)** · 26,464★ · Python · Classic  
  Whisper with word-level timestamps — exact caption timing and line lengths.  
  <sub>topics: asr, speech, speech-recognition, speech-to-text, whisper</sub>
- **[bradautomates/claude-video](https://github.com/bradautomates/claude-video)** · 22,612★ · Python · Rising  
  Lets Claude 'watch' a video: frames + transcript — a second pair of eyes on a render.  
  <sub>topics: —</sub>
- **[Leonxlnx/earshot](https://github.com/Leonxlnx/earshot)** · 6,403★ · Python · Rising  
  'Ears for coding agents': describes audio in words, checks whether music cuts land on the beat, critiques a mix, and renders sound effects in code.  
  <sub>topics: ai-agents, audio, claude-code, mcp, sound-design, sfx, sound-effects</sub>

### Edit & render

_Where the film is assembled. Code-based editors make every change re-runnable in both formats._

- **[OpenCut-app/OpenCut](https://github.com/OpenCut-app/OpenCut)** · 99,832★ · TypeScript · Declining  
  The open-source CapCut alternative — quick manual edits.  
  <sub>topics: editor, oss, videoeditor</sub>
- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** · 95,355★ · TypeScript · Hot  
  Write HTML, render video — a composition format built for agents.  
  <sub>topics: ai, animation, ffmpeg, gsap, html, mcp, puppeteer, rendering</sub>
- **[remotion-dev/remotion](https://github.com/remotion-dev/remotion)** · 77,473★ · TypeScript · Classic  
  Videos as React components: titles, counters and cuts in code, rendered headless (on Modal for us).  
  <sub>topics: react, video, javascript</sub>
- **[juliangarnier/anime](https://github.com/juliangarnier/anime)** · 75,482★ · JavaScript · Mature  
  Light JS animation engine for SVG/DOM — logo and title motion.  
  <sub>topics: animation, anime, javascript-library, svg, canvas, css, javascript</sub>
- **[ManimCommunity/manim](https://github.com/ManimCommunity/manim)** · 43,365★ · Python · Classic  
  Precise animated diagrams and math — the explainer engine.  
  <sub>topics: math, python, manim, animations, hacktoberfest</sub>
- **[motiondivision/motion](https://github.com/motiondivision/motion)** · 36,057★ · TypeScript · Classic  
  React/JS animation library — the motion inside a coded scene.  
  <sub>topics: animation, animation-js, motion, react, reactanimations, spring</sub>
- **[storytold/filmcraft](https://github.com/storytold/filmcraft)** · 19,448★ · Rust · Hot  
  Open non-linear video editor written in Rust — a timeline when you want hands-on cutting.  
  <sub>topics: art, rust, video, video-editing, video-editor, video-processing</sub>
- **[shinyobjectz/raea](https://github.com/shinyobjectz/raea)** · 5,711★ · TypeScript · Rising  
  Render Anything Engine: the agent writes videos, motion graphics and 3D scenes as React/TypeScript, rendered on your own GPU. Remotion-like, agent-first.  
  <sub>topics: agent-skills, bevy, claude-code, game-engine, gpu, motion-graphics, react, rust</sub>
- **[HarleyCoops/Math-To-Manim](https://github.com/HarleyCoops/Math-To-Manim)** · 3,090★ · Python · Hot  
  Turns a prompt or image into manim scenes and study notes.  
  <sub>topics: —</sub>

### Agentic pipeline

_Brief-to-film systems. Fast for drafts and shorts; none of them checks that what the film claims is true._

- **[harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)** · 147,458★ · Python · Mature  
  Topic or keyword → short video with stock footage, TTS and subtitles in one click.  
  <sub>topics: python, tiktok, ai-video-generator, content-creation, ffmpeg, instagram-reels, llm, short-video</sub>
- **[OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage)** · 85,355★ · Python · Hot  
  Agentic video production system: 12 pipelines from brief to finished film.  
  <sub>topics: agent, agentic-ai, ai, claude, copilot, cursor, elevenlabs, ffmpeg</sub>
- **[lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)** · 25,520★ · JavaScript · Hot  
  99 film styles made in code for Claude Code — each a style prompt plus a demo film made entirely in code. Pick a look, then let the agent build the film.  
  <sub>topics: ai-agents, ai-video, animation, canvas, claude, claude-code, creative-coding, ffmpeg</sub>
- **[HKUDS/ViMax](https://github.com/HKUDS/ViMax)** · 13,105★ · Python · Mature  
  Director, screenwriter and producer agents around a video generator.  
  <sub>topics: agentic-aigc, video-generation</sub>
- **[mutonby/openshorts](https://github.com/mutonby/openshorts)** · 10,225★ · Python · Hot  
  Finds the strongest moments in a long video and cuts 9:16 shorts.  
  <sub>topics: clip-generator, open-source, shorts, tiktok, ugc-platform, video-editing, video-generation, ai-clip-generator</sub>
- **[dramaclaw/dramaclaw](https://github.com/dramaclaw/dramaclaw)** · 7,198★ · Python · Hot  
  Script-to-film engine for dramas, ads and explainers.  
  <sub>topics: ai-agent, ai-filmmaking, ai-video, aigc, content-creation, fastapi, generative-ai, image-to-video</sub>
- **[nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit)** · 3,362★ · HTML · Rising  
  Edit reels and YouTube Shorts from Claude Code or Codex.  
  <sub>topics: claude-code, codex, hyperframes, motion-graphics, reels, video-editing, herk-edit-kit, nate-herk</sub>
- **[lumtekvn/lumreels](https://github.com/lumtekvn/lumreels)** · 527★ · JavaScript · Rising  
  Text to 9:16 vertical video in 100+ styles: the AI codes each scene (HTML/SVG/WebGL), adds music and voice, renders MP4. Ships an MCP server.  
  <sub>topics: ai-agents, claude, mcp, reels, short-video, text-to-video, video-generation, vietnamese</sub>

## Spotlight: giving the agent ears

Until recently an agent making a film could check the picture (screenshots, contact sheets) but not the sound: whether the music fits, whether a cut lands on the beat, whether the voice still reads on a phone. `earshot` (MIT, CPU-only) closes that gap:

- **`earshot timeline film.mp4 --cues …`** — beat clarity, which share of scene cuts land on a musical onset, and the genre of each section. On one promo it showed beat clarity 0.18 and 38 % of cuts on the grid, with the style drifting into house and vocal chops: exactly what the listener had complained about.
- **`earshot critique`** is a mastering gate, not a fit test: the same promo scored 22/22 there. Use both.
- **`earshot kit` / `sfx render`** draws soft pops, ticks and whooshes in code, aimed at a frame, so every cut can get its own small accent with no sample licences.
- Paired with **`ACE-Step-1.5`** (score written to the cue sheet) and **Whisper** (narration check), the whole soundtrack can be checked by numbers before a person listens around the cuts.

## Graph analysis — how they relate

**Community clustering.** These 48 tools span **20 of the graph's 48 communities** — video making borrows from many neighbourhoods of the collection.

- **Community 29** (8): `hao-ai-lab/FastVideo`, `fishaudio/fish-speech`, `SWivid/F5-TTS`, `kyutai-labs/pocket-tts`, `Neywa-Labs/mlx-audio`, `SYSTRAN/faster-whisper`, `m-bain/whisperX`, `OpenMontageInc/OpenMontage`
- **Community 8** (6): `heygen-com/hyperframes`, `harry0703/MoneyPrinterTurbo`, `mutonby/openshorts`, `nateherkai/herk-edit-kit`, `shinyobjectz/raea`, `lemomo-ai/lemo-opuscar`
- **Community 14** (4): `microsoft/playwright`, `microsoft/VibeVoice`, `HeartMuLa/heartlib`, `OpenCut-app/OpenCut`
- **Community 0** (4): `Emily2040/seedance-2.0`, `resemble-ai/chatterbox`, `ACE-Music/ACE-Step-1.5`, `bradautomates/claude-video`
- **Community 24** (3): `Lightricks/LTX-2`, `Lightricks/LTX-Desktop`, `deepbeepmeep/WanGP`
- **Community 23** (3): `Comfy-Org/ComfyUI`, `OpenBMB/VoxCPM`, `index-tts/index-tts`
- **Community 11** (2): `Wan-Video/Wan2.2`, `HKUDS/ViMax`
- **Community 20** (2): `jamiepine/voicebox`, `debpalash/VoiceStudio`
- **Community 6** (2): `WordPress/openverse`, `ManimCommunity/manim`
- **Community 9** (2): `Leonxlnx/earshot`, `lumtekvn/lumreels`
- **Community 26** (2): `remotion-dev/remotion`, `dramaclaw/dramaclaw`
- **Community 15** (2): `HarleyCoops/Math-To-Manim`, `motiondivision/motion`

**Centrality (PageRank in the full 3,017-repo graph)** — the most connected video tools in your collection:

- `shinyobjectz/raea` — PageRank 0.0017
- `m-bain/whisperX` — PageRank 0.0009
- `motiondivision/motion` — PageRank 0.0009
- `storytold/filmcraft` — PageRank 0.0008
- `remotion-dev/remotion` — PageRank 0.0007
- `microsoft/playwright` — PageRank 0.0007
- `HKUDS/ViMax` — PageRank 0.0006
- `Lightricks/LTX-2` — PageRank 0.0006
- `Emily2040/seedance-2.0` — PageRank 0.0005
- `lumtekvn/lumreels` — PageRank 0.0005

**Direct links between video tools** (top similarity edges where both endpoints are in this report):

- `Lightricks/LTX-Desktop` ⇄ `Lightricks/LTX-2` (w=1.300) — topics: generative-ai, ltx, ltx-2
- `motiondivision/motion` ⇄ `HarleyCoops/Math-To-Manim` (w=0.667) — authors: claude, dependabot[bot]
- `SWivid/F5-TTS` ⇄ `m-bain/whisperX` (w=0.383) — authors: li-lizhe
- `HKUDS/ViMax` ⇄ `Wan-Video/Wan2.2` (w=0.383) — topics: video-generation
- `m-bain/whisperX` ⇄ `SYSTRAN/faster-whisper` (w=0.350) — topics: speech-recognition, speech-to-text, whisper
- `SWivid/F5-TTS` ⇄ `fishaudio/fish-speech` (w=0.300) — authors: li-lizhe
- `fishaudio/fish-speech` ⇄ `m-bain/whisperX` (w=0.272) — authors: li-lizhe
- `shinyobjectz/raea` ⇄ `heygen-com/hyperframes` (w=0.269) — topics: agent-skills, claude-code, motion-graphics, typescript
- `WordPress/openverse` ⇄ `ManimCommunity/manim` (w=0.250) — topics: python, hacktoberfest
- `jamiepine/voicebox` ⇄ `debpalash/VoiceStudio` (w=0.224) — topics: ai, voice-ai, cuda, mlx
- `Neywa-Labs/mlx-audio` ⇄ `m-bain/whisperX` (w=0.217) — topics: speech-recognition, speech-to-text
- `lemomo-ai/lemo-opuscar` ⇄ `heygen-com/hyperframes` (w=0.212) — topics: ai-agents, ai-video, animation, claude-code
- `Lightricks/LTX-2` ⇄ `deepbeepmeep/WanGP` (w=0.193) — topics: generative-ai, ltx-2
- `hao-ai-lab/FastVideo` ⇄ `ModelTC/LightX2V` (w=0.193) — topics: diffusion-models, video-generation
- `Lightricks/LTX-Desktop` ⇄ `deepbeepmeep/WanGP` (w=0.183) — topics: generative-ai, ltx-2
- …and 4 more.

## Maintenance & risk signal

Bus factor = commit concentration (1 = single-maintainer risk). Pair with lifecycle + activity before adopting a *tool*; for *model* repos see the Hugging Face table.

| Tool | Health | Lifecycle | Activity | Bus factor | Top-author share | Releases |
|---|---|---|---|---|---|---|
| harry0703/MoneyPrinterTurbo | 100 | Mature | very active | 5 | 22% | 24 |
| huggingface/diffusers | 93 | Classic | very active | 4 | 26% | 97 |
| ManimCommunity/manim | 84 | Classic | very active | 3 | 24% | 37 |
| WordPress/openverse | 82 | Classic | very active | 2 | 48% | 322 |
| microsoft/playwright | 80 | Classic | very active | 1 | 55% | 171 |
| Comfy-Org/ComfyUI | 80 | Classic | very active | 2 | 43% | 168 |
| debpalash/VoiceStudio | 80 | Hot | very active | 1 | 91% | 64 |
| remotion-dev/remotion | 80 | Classic | very active | 1 | 59% | 707 |
| shinyobjectz/raea | 80 | Rising | very active | 1 | 100% | 42 |
| Neywa-Labs/mlx-audio | 78 | Mature | very active | 1 | 73% | 48 |
| heygen-com/hyperframes | 78 | Hot | very active | 1 | 71% | 700 |
| dramaclaw/dramaclaw | 77 | Hot | very active | 1 | 71% | 32 |
| HarleyCoops/Math-To-Manim | 76 | Hot | very active | 1 | 80% | 6 |
| lemomo-ai/lemo-opuscar | 76 | Hot | very active | 1 | 87% | 6 |
| btahir/reelbird | 75 | Rising | very active | 1 | 100% | 11 |
| unhappychoice/gitlogue | 75 | Hot | very active | 1 | 63% | 18 |
| jamiepine/voicebox | 75 | Hot | very active | 1 | 92% | 29 |
| deepbeepmeep/WanGP | 74 | Mature | very active | 1 | 98% | 14 |
| kyutai-labs/pocket-tts | 74 | Hot | very active | 1 | 50% | 16 |
| Leonxlnx/earshot | 74 | Rising | very active | 1 | 100% | 5 |
| storytold/filmcraft | 74 | Hot | very active | 1 | 73% | 27 |
| hao-ai-lab/FastVideo | 73 | Mature | very active | 2 | 43% | 8 |
| ModelTC/LightX2V | 70 | Hot | very active | 2 | 28% | 3 |
| motiondivision/motion | 70 | Classic | very active | 2 | 49% | 0 |
| mutonby/openshorts | 69 | Hot | very active | 2 | 49% | 0 |
| SWivid/F5-TTS | 68 | Mature | active | 1 | 71% | 24 |
| Genymobile/scrcpy | 67 | Classic | very active | 1 | 79% | 54 |
| Lightricks/LTX-2 | 67 | Rising | active | 1 | 67% | 10 |
| m-bain/whisperX | 66 | Classic | active | 1 | 50% | 44 |
| juliangarnier/anime | 64 | Mature | active | 1 | 100% | 38 |
| Lightricks/LTX-Desktop | 62 | Mature | active | 1 | 50% | 16 |
| OpenBMB/VoxCPM | 61 | Mature | active | 2 | 29% | 14 |
| fishaudio/fish-speech | 59 | Mature | active | 2 | 38% | 15 |
| SYSTRAN/faster-whisper | 59 | Classic | active | 2 | 38% | 21 |
| OpenMontageInc/OpenMontage | 59 | Hot | very active | 1 | 68% | 0 |
| Emily2040/seedance-2.0 | 57 | Rising | slowing | 1 | 100% | 2 |
| bradautomates/claude-video | 57 | Rising | slowing | 1 | 100% | 8 |
| lumtekvn/lumreels | 55 | Rising | very active | 1 | 100% | 2 |
| ACE-Music/ACE-Step-1.5 | 51 | Declining | active | 0 | 0% | 13 |
| index-tts/index-tts | 49 | Mature | slowing | 2 | 25% | 3 |
| HeartMuLa/heartlib | 47 | Rising | very active | 1 | 83% | 0 |
| HKUDS/ViMax | 44 | Mature | active | 1 | 100% | 1 |
| OpenCut-app/OpenCut | 41 | Declining | slowing | 1 | 100% | 4 |
| nateherkai/herk-edit-kit | 39 | Rising | active | 1 | 100% | 0 |
| microsoft/VibeVoice | 37 | Declining | active | 1 | 100% | 0 |
| resemble-ai/chatterbox | 36 | Declining | active | 1 | 100% | 1 |
| Wan-Video/Wan2.2 | 33 | Declining | slowing | 1 | 50% | 0 |
| QwenLM/Qwen3-TTS | 17 | Declining | stale | 0 | 0% | 0 |

Watch items: `ViMax` and `OpenCut` read *Declining* as tools (not models) — check recent commits before building on them; `VoiceStudio` and `OpenMontage` are AGPL-3.0, which matters if you ship them inside a product; GitHub detects no standard licence for `herk-edit-kit`, `dramaclaw` or `index-tts` — read their terms before commercial use.

## Adjacent (deliberately not listed as video tools)

- **MiniMax-AI/MiniMax-H3** — not starred, but the most-downloaded open video model of 2026 (6.3M downloads/30 days, native stereo audio, 2K). Its licence **excludes the EU, the UK, the USA and South Korea** — outputs may not even be used there. Out for us
- **Lightricks/LTX-Video** (11,596★) — the first LTX generation, superseded by `LTX-2`
- **lllyasviel/FramePack** (17,419★) — influential long-video trick, unmaintained since 2025
- **NVIDIA/cosmos-framework** (682★) — world-model framework for robotics and physical AI, not film b-roll
- **SamurAIGPT/seedance-2-generator** (111★) — a SaaS shell around a paid reseller API — no model inside
- **SamurAIGPT/muapi-comfyui** (87★) — ComfyUI nodes that call a paid API (muapi.ai), not open weights
- **Anil-matcha/Open-Generative-AI** (37,567★) — front-end for many hosted image/video models
- **duixcom/Duix-Avatar** (16,542★) — talking-head avatars: a generated person presenting is out of scope (and needs clear labelling)
- **Nutlope/hallmark** (66,187★) — anti-AI-slop *design* skill for web UIs — good for the product you film, not for the film
- **yt-dlp/yt-dlp** (212,679★) — downloads other people's videos — fine for study, not as footage without a licence
- **pipecat-ai/pipecat** (17,588★) — real-time voice agents — see the *Voice agents* report

## Methodology & caveats

- **Source**: `data/classified.json` + `public/data/graph.json` for all repo metrics and graph structure. No API calls at generation time; fully reproducible.
- **Selection**: keyword scan (video / tts / voice / music / audio / sound / remotion / animation / diffusion / subtitle) + manual curation into film-making steps. Voice agents, transcription apps, avatars and paid-API wrappers were routed to adjacent reports or excluded (see above).
- **Model evidence**: Hugging Face model API (`likes`, 30-day `downloads`, `trendingScore`, card licence), retrieved 2026-11-04. Licences read from each model card / LICENSE file (MiniMax H3 community licence, LTX-2.x community licence). Public leaderboards (Artificial Analysis, TTS Arena) disagreed across snapshots and rank mostly closed models, so they were not used for the rankings.
- **Craft rules and timings** come from our own productions (Astrolab promo, 2026-11): Modal run logs, ffmpeg `ebur128` loudness measurements and `earshot` reports. ACE-Step 1.5 benchmark claims are vendor-reported ([paper](https://arxiv.org/abs/2602.00744)).
- **Metrics** (health, lifecycle, bus_factor) are precomputed at snapshot time and may lag GitHub's current state. Model numbers and licences are frozen text — re-check them when a major model ships.

<sub>Tools covered: 48 · Snapshot: 2026-12-05T03:05:18.795Z</sub>
