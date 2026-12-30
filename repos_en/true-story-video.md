# true-story-video — An agent skill for editing short documentaries from primary sources

**Repo:** https://github.com/EH-bitcoin/true-story-video · **Language:** Python · **License:** MIT

## What does it do?
true-story-video is an agent skill that researches a real event and makes a short documentary with photos, narration and editing. It delivers an edit pack beside the MP4. Checking sources and images remains your job.

## Use cases
- Make a short documentary about a historical event.
- Tell the story of a person or company.
- Draft a video with known sources.
- Continue a prepared cut in an editor.

## Pros
- **One path from research to video:** script, images and edit are prepared together.
- **Editable delivery:** you keep edit files, not only an MP4.
- **A check script exists:** `review_cut.py` helps review the cut.
- **Few basic requirements:** Python 3.8+ and FFmpeg are enough.

## Cons
- **Image rights are separate:** the MIT license gives no permission to use photos found online.
- **Truth is not guaranteed:** the agent can choose a wrong source or mix up two events.
- **The sample narration is Mandarin:** test voice, stress and subtitles in your own language.
- **It can harm people:** unsupported claims about a real person can cause legal trouble.
- **No changes since December 11;** test a short video with your agent.

## Repo health
- **Data as of 2026-12-30:** Stars: **202** · Forks: **13** · Open issues/PRs: **0** · Last commit: [2026-12-11](https://github.com/EH-bitcoin/true-story-video/commit/80d23ce60f2333afbfe858aa9a474c4d97ee22cb) · Latest release: [v1.2.1](https://github.com/EH-bitcoin/true-story-video/releases/tag/v1.2.1) (2026-12-08) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/EH-bitcoin/true-story-video)
- Assessment (2026-12-30): **quiet** — v1.2.1 is available, last changed on December 11, 2026. The documentation was reviewed; no video was made.

## Best practices
- **Scenario:** Research → **How to use:** Record two independent sources for each claim and cut anything you cannot support.
- **Scenario:** Photo choice → **How to use:** Keep a separate list of source address, owner and license.
- **Scenario:** Your language → **How to use:** Make a 20-second part first, listen to names and compare them with subtitles.

## Alternatives
- **MotionHarness** — If you want motion graphics rather than a photo documentary.
- **CapCut** — If your text and images are ready and you will edit by hand.
- **DaVinci Resolve** — If you want to control final color, sound and editing yourself.

## Verdict summary
- ✅ **Use:** If you want editable short documentaries about real events and will check research and licenses.
- ❌ **Skip:** If you lack time to check sources or expect every image to arrive licensed.
