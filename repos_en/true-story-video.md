# true-story-video — An agent skill for editing short documentaries from primary sources

**Repo:** https://github.com/EH-bitcoin/true-story-video · **Language:** Python · **License:** MIT

## What does it do?
true-story-video is an agent skill that researches a real event and makes a short documentary with photos, narration and editing. It delivers an edit pack beside the MP4. Checking sources and images remains your job.

The skill does not begin by reading a long research text aloud. It first seeks one detail viewers can find on screen. A sample shows the 1947 Harvard Mark II logbook and lets you look for a moth before the narrator helps. An opening question, visible evidence and short answer therefore form the center.

Delivery has two parts: an MP4 to watch and an editing archive with clean picture, sound layers, timeline, cover and sources. You can correct a subtitle without making the whole video again. A writing-only agent may deliver timed notes and name the missing render step.

## Use cases
- Make a short documentary about a historical event.
- Tell the story of a person or company.
- Draft a video with known sources.
- Continue a prepared cut in an editor.
- Turn a museum record into a 40-second puzzle.
- Give an editor a continuation that keeps a chosen opening.
- Study where a published short loses viewers.

## Pros
- **One path from research to video:** script, images and edit are prepared together.
- **Editable delivery:** you keep edit files, not only an MP4.
- **A check script exists:** `review_cut.py` helps review the cut.
- **Few basic requirements:** Python 3.8+ and FFmpeg are enough.
- **Evidence stays visible:** choose images that let people count tree rings or follow a stone between photographs.
- **Three finished films exist:** they run 47.6 to 72.8 seconds with source and rights notes.
- **Technical checks repeat:** JSON includes time, frames and subtitles, and chosen moments can leave as stills.
- **Work can be smaller:** ask only for script, MP4 or review of an existing cut.

## Cons
- **Image rights are separate:** the MIT license gives no permission to use photos found online.
- **Truth is not guaranteed:** the agent can choose a wrong source or mix up two events.
- **The sample narration is Mandarin:** test voice, stress and subtitles in your own language.
- **It can harm people:** unsupported claims about a real person can cause legal trouble.
- **No changes since December 11;** test a short video with your agent.
- **Good evidence may have wrong context:** a real photo from another year or person can support a false story.
- **Short films hide uncertainty:** removing disputed details in fifty seconds may sound more certain than history allows.
- **Automatic checks do not read truth:** frames and subtitles can be right while the source behind a sentence is wrong.

## Repo health
- **Data as of 2026-12-30:** Stars: **202** · Forks: **13** · Open issues/PRs: **0** · Last commit: [2026-12-11](https://github.com/EH-bitcoin/true-story-video/commit/80d23ce60f2333afbfe858aa9a474c4d97ee22cb) · Latest release: [v1.2.1](https://github.com/EH-bitcoin/true-story-video/releases/tag/v1.2.1) (2026-12-08) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/EH-bitcoin/true-story-video)
- Assessment (2026-12-30): **quiet** — v1.2.1 is available, last changed on December 11, 2026. The documentation was reviewed; no video was made.

## Best practices
- **Scenario:** Research → **How to use:** Record two independent sources for each claim and cut anything you cannot support.
- **Scenario:** Photo choice → **How to use:** Keep a separate list of source address, owner and license.
- **Scenario:** Your language → **How to use:** Make a 20-second part first, listen to names and compare them with subtitles.
- **Scenario:** Choosing a story → **How to use:** Ask what viewers can count or find. Select another event if the answer is only general archive footage.
- **Scenario:** Source table → **How to use:** Write primary record, second source, access date and rights owner. Do not cite an image search address.
- **Scenario:** Uncertainty → **How to use:** Say in one sentence when historians disagree. Do not turn an estimated year into a certain date for drama.
- **Scenario:** Test viewers → **How to use:** Show three people the first ten seconds without sound. Change the close-up before adding narration if they do not know where to look.
- **Scenario:** Edit archive → **How to use:** Open the ZIP elsewhere, change one subtitle and try an MP4. File count alone does not prove the archive works.
- **Scenario:** Publishing → **How to use:** Check once more with news sources for real people, attacks or health. Mark synthetic voice and reconstructed parts.

Map each date and place in the narration to a page in the source material. Compare photo dates with event dates. Label later images on screen. Watch the final cut with sound to catch visuals moved under the wrong sentence. Store image permissions alongside each source.

## Alternatives

- **[explainer-video](https://star-signal.winternai.workers.dev/en/repos/explainer-video/)** — A coding agent skill for narrated explainer videos.

## Verdict summary
- ✅ **Use:** If you want editable short documentaries about real events and will check research and licenses.
- ❌ **Skip:** If you lack time to check sources or expect every image to arrive licensed.
