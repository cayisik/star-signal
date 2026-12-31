# claude-2D-animation — A Claude skill for turning reference drawings into talking cartoons and wordless night scenes

**Repo:** https://github.com/sanskarprajapati/claude-2D-animation · **Language:** Python · **License:** MIT

## What does it do?

Imagine a character receiving bad news. They look at their phone, their smile freezes for a moment, then their shoulders drop. Getting the first and last poses drawn is easy. Whether the audience understands the news at the same instant as the character depends on the pause in between. With claude-2D-animation you can use code to decide how many frames the pause lasts, when the face changes and how long the body takes to follow. It targets short films with sound, running 5–20 seconds at 1080p and 24 frames per second.

The [production guide](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/SKILL.md) describes two approaches. For Storytime, the agent breaks a single joke into three to five shots. You approve the character design first. An image tool that accepts reference pictures draws the same character in different poses. Editing the first picture of each shot helps preserve details such as face size and clothing color. Python sequences these drawings and adds blinks and mouth movements. If a line gets longer, you can retime a glance and a hand gesture to the words.

For [Nightfall](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/references/nightfall.md), you separate the character into parts such as a head, coat, leg, shoe and scarf. Code calculates each part’s position on every frame. When someone walking in snow stops, for instance, their foot can stay planted while their scarf continues to swing. Fog, snow and lamplight change on separate layers. The weight of a step, light and silence carry the story without dialogue.

In Claude Code, run `/plugin marketplace add sanskarprajapati/claude-2D-animation` followed by `/plugin install 2d-animation@2d-animation`. The full plugin commands are `/2d-animation:storytime` and `/2d-animation:nightfall`. Another coding agent can also read the main guide. Local requirements include Python 3.10 or newer, FFmpeg and ffprobe. In a virtual environment, `pip install -r skills/2d-animation/requirements.txt` installs NumPy, OpenCV and Pillow. Run `python scripts/doctor.py` from the skill directory to check required tools separately from optional voice components.

## Use cases

- **Short comedy.** Stage the moment someone realizes they sent a message to the wrong person with a handful of drawings, then try different pauses before the punchline.
- **Talking narrator.** Have a character follow the emphasis in your recording, raising a finger just as a word begins or blinking at the end of a sentence.
- **Wordless short film.** Show a passenger’s hope at an empty bus stop at night through a single step toward an approaching light.
- **Animation lessons.** Compare the same pushing action with and without an anticipation pose. Discuss which frames tell viewers how heavy the object is.

## Pros

- **Localized revisions.** If the character moves from surprise to sadness too quickly, hold the existing pose a few frames longer. When the drawings work, this costs nothing in additional image generation.
- **Choice of image service.** The agent can retrieve images through a connector. With a web-only tool, you can use the prompts it prepares and manually save the results in the project folder.
- **Examples show how shots are made.** Four example directories include both drawings and scene code. In `one-shot` you can follow how four drawings cover 3.5 seconds of speech.
- **Measurable motion.** The [motion checker](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/scripts/motion.py) accounts for camera shifts and zooms to estimate how much the drawing itself changes. You can jump straight to a suspect frame when looking for missing in-betweens.

## Cons

- **The image budget grows quickly.** [The author estimates](https://github.com/sanskarprajapati/claude-2D-animation/tree/b4d3159) 30–45 images for a first attempt at 15 seconds. The finished examples took 70–100 images each after revisions. The second range makes a more realistic budget for a paid service.
- **Limited Turkish lip sync.** The [mouth shape function](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/skills/2d-animation/scripts/lips.py) applies English spelling rules and removes letters outside a–z. In my local test, “gül” and “göl” produced the same two shapes. Both letters in “üç” disappeared, leaving a single default shape. Accurate word timing cannot recover that information.
- **Drawings limit the motion.** Nightfall handles heavy footsteps well. When a character turns toward the camera, moving existing parts can hardly reveal the new surfaces that should come into view. Budget extra drawings for running and fights.
- **Checks can mislead.** When the camera tracks a small figure, the background fills most of the picture. The script may underestimate the character’s movement. A deliberate pause can also trigger an inactivity warning.
- **Reproducibility takes care.** The three core Python packages have no pinned versions. Local Kokoro speech requires additional model files. You can skip that setup with your own WAV recording.

## Repo health

- **Data as of 2026-12-31:** Stars: **277** · Forks: **33** · Open issues: **0** · Open PRs: **0** · Last commit: 2026-12-30 · Latest release: No GitHub release or tag. The plugin manifest lists 1.1.0.
- Assessment: Active and very new as of December 31, 2026. The [reviewed commit](https://github.com/sanskarprajapati/claude-2D-animation/commit/b4d3159906b10ee4dbfea7246f244943f136685c) names the two styles. The entire history spans two commits. Independent user reports are scarce and the quality scores in the README come from AI reviewers.
- **Local test.** The supplied [The Bus](https://github.com/sanskarprajapati/claude-2D-animation/blob/b4d3159/videos/5-the-bus.mp4) video passed the technical checks. It runs 19.17 seconds at 1920×1080 and 24 fps with AAC audio. The motion checker measured a longest pause of 0.58 seconds. It found a single abrupt pose change at frame 360, right at the tool’s acceptance limit. I did not test generating new drawings or making a film from scratch.

## Best practices

- **Scenario:** Turkish product demo → **How to use:** Record a short WAV first. Check the mouth shapes in the JSON generated by `lips.py` frame by frame, especially for phrases such as “üç gün”. Save the corrections you approve before moving on to a longer recording.
- **Scenario:** Limited image credits → **How to use:** Try the hardest action in one shot. If fingers or object size change when the hand makes contact, fix the reference drawing before starting other shots.
- **Scenario:** Comedy timing → **How to use:** Make two cuts with six and twelve frames of anticipation before the reaction. Watch silently to see how that quarter second changes the joke, then compare with the dialogue.
- **Scenario:** Final delivery → **How to use:** Check picture and audio with `check.py`. Pass the cut frames to `motion.py`. Use `frames.py` to lay out consecutive frames and inspect both sides of the flagged jump.

## Alternatives

- **[ClaudeAnimationBase](https://star-signal.winternai.workers.dev/en/repos/ClaudeAnimationBase/)** — Choose this to start with ready-made character poses and code a hand-painted look using p5.js and p5.brush.

## Verdict summary

- ✅ **Use:** If you want to adjust glances, pauses and gestures frame by frame in a short character scene.
- ❌ **Skip:** If you cannot manually check Turkish lip sync or need continuous fast action from very few drawings.
