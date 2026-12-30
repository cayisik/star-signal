# concept-app-skill — A one-page agent skill that turns an app idea into a playable phone screen and a looping video

**Repo:** https://github.com/hsynozdamar-byte/concept-app-skill · **Language:** Markdown · **License:** MIT

## What does it do?
concept-app is a skill (an instruction file added to an agent) that has Claude Code design a small app idea around a single real object. A focus timer becomes a black hole, for example, and a monthly photo diary becomes a six-shot roll of film. The agent writes the idea in four lines, lays out the flow, builds a 393 × 852 phone screen you can play in the browser, and films it as a 25-45 second looping video.

## Use cases
- Prepare concept app and interface videos to share on social media.
- Make an app idea something you can try by hand before real development starts.
- Produce small screens focused on a single interaction for a portfolio.
- Rethink an ordinary job (a reminder, the weather, cancelling a subscription) through a memorable object.
- Study it as a short, ordered example when writing your own design skill.

## Pros
- **Very short and readable:** the whole skill is 68 lines in one file, with no scripts, packages or API keys. You can audit it in a few minutes before installing.
- **Tests the idea first:** nothing is drawn until the job, object, moment and what is left over are written down; an idea that prompts "but what does it do?" gets changed.
- **Checks the flow for consistency:** every photo, name and number on the last screen must have been entered in an earlier step.
- **The video and the app share one path:** a real finger and the filmed touches change the same state through the same functions, so the video should not show something the app cannot do.
- **Sound frame-by-frame filming method:** time advances in 1/60-second steps, aiming for smooth video even on a slow computer.
- **MIT licensed:** you can adapt it to your own work.

## Cons
- **No source for the examples:** the 14 apps in the README appear only in a single image; no code, prompts or videos are shared. You cannot verify from the repo that you will get the same quality.
- **No ready-made tooling:** there is no phone template, recording script or ffmpeg command. The agent rewrites these every time, so results vary by model and session.
- **The filming step is underspecified:** it says "save each frame" but not which browser tool to use. At 60 fps, 25-45 seconds means 1,500-2,700 frames.
- **Visual assets are up to you:** it asks for photos or renders for people, food and places, without explaining where to find them or usage rights.
- **It produces concepts, not products:** the output is a single HTML page; it sets up no real notifications, app locking or data connections. Accessibility and other screen sizes are not mentioned either.
- **New and unproven:** a one-day-old repo with two commits; no independent user reviews were found.

## Repo health
- **Data as of 2026-12-30:** Stars: **0** · Forks: **0** · Open issues/PRs: **0** · Last commit: [2026-12-29](https://github.com/hsynozdamar-byte/concept-app-skill/commit/3f84bf4a40357620b1b32d7e4c72128c5ff59907) · Latest release: none · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/hsynozdamar-byte/concept-app-skill)
- Assessment (2026-12-30): **active, very new** — the repo opened on December 29, 2026, and both commits come from the same person. There is no maintenance history yet; because it is a single text file, maintenance risk is low. This review is based on reading the files; no app was built with the skill.

## Best practices
- **Scenario:** A plant-watering reminder concept → **How to use:** Ask the agent for only the four-line idea first (job, object, moment, left over); do not let it write code until you have picked one of three different object suggestions.
- **Scenario:** Filming an interface video → **How to use:** Name a browser tool such as Playwright, plus ffmpeg, explicitly in your request; take a 2-3 second test first, then move to the full video.
- **Scenario:** Sharing concepts regularly → **How to use:** Add the phone frame and recording script from your first successful job to the skill folder and point to them from SKILL.md, so they are not rewritten from scratch each time.
- **Scenario:** Showing an idea to a client or team → **How to use:** Hand over the playable HTML along with the video; try the smallest, largest and wrong choices by hand, and state clearly that it is a concept.

## Alternatives
- **open-ui** — If you want to study interactions in real apps for inspiration rather than produce new screens.
- **emilkowalski-skills** — If you are looking for broader rules to raise animation and interface quality in a real product.
- **hyperframes** — If your main need is producing video from HTML with ready-made tools.
- **video-shotcraft** — If you will make a promo film from real screenshots of an existing product.
- **tastelab** — If you want to compare several drafts of the same interface side by side.

## Verdict summary
- ✅ **Use:** If you want to make shareable, single-interaction concept screens and a short working order is enough for you, and you will supply the recording tool and visuals yourself.
- ❌ **Skip:** If you expect ready-made templates and one-command video, a publishable mobile app, or a guarantee of the quality shown in the examples.
