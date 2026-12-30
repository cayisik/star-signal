# cpp-3d-styles — Explore 630 short animations alongside their C++ source

**Repo:** https://github.com/petergpt/cpp-3d-styles · **Language:** C++ · **License:** MIT

## What does it do?
This repo offers 630 short 3D films made by coding agents in C++, with their source code. Each style consists of a six-second video, a short recipe for the look and the code that draws it. You choose a look and give your own story to an agent; it adapts the code, renders frames and prepares an MP4. Longer examples range from Sora scenes to a 23-minute film series.

The agent has a clear order: suggest three looks, adapt your chosen style's code to the story, make a short moving preview and only then render the full film. In the example, style 503, "Wet streets at night", moves from a tram reflection to ferry lights on a pier. This gives an agent visible source and code instead of only asking for something "cinematic".

The collection is not one ready film engine. Because examples may carry their own code, choosing a look is easy while creating one structure for the full project remains your or the agent's job.

## Use cases
- Find lighting and material ideas before starting a film.
- Study the code for reflections, wet ground or camera movement.
- Show an agent a look that is hard to describe in words.
- Produce a short film in code without a browser or Blender.
- Change only the timing of a shot and compare.
- Show a film team three light treatments of one scene.
- Build sound and picture together around frame timing.

## Pros
- **Example and code side by side:** you see how it was made, not only the result.
- **Easy choice:** watch the video in the viewer and take the recipe with "Copy recipe".
- **An agent skill is ready:** it covers suggesting styles, short previews and final review.
- **Offline archive:** films, skill and source can be downloaded together.
- **Broad permission:** the code and original films are under MIT.
- **There are useful longer examples:** Night Shift spans 13 films and 23 minutes 44 seconds, so pacing and transitions can be studied.
- **Shots open separately:** the viewer for longer films can lead to code for one shot.
- **A small example exists:** `wet-enamel` has its own headers and test, giving a start without the full archive.
- **Changes can stay local:** you may alter an object's timing while keeping light and camera code, unlike finished video.
- **Search stays limited:** the skill gets one requested style through a script and tells the agent to stop after an answer, rather than filling context with 630 recipes.

## Cons
- **Currently broken on Windows:** an open report says output is corrupted and no style renders correctly ([#5](https://github.com/petergpt/cpp-3d-styles/issues/5)).
- **Large download:** the full archive is 1.1 GB and the skill alone 33 MB.
- **C++ compilation is needed:** there is no visual timeline or drag and drop.
- **A short example does not guarantee a long film:** you must solve character and lighting continuity between scenes separately.
- **Third-party footage is outside the license:** video and audio from OpenAI and Apple are not covered by MIT.
- **Maintenance has slowed:** the last change was December 20; parallel rendering and review contributions are waiting.
- **630 choices can delay a decision:** if you do not limit the search to three, the story may wait behind the archive.
- **Sound and interactive examples do not cover every system equally:** some longer films describe Mac or Linux paths only.
- **Visible code is not always easy to change:** scene-specific math and fixed numbers may need full adjustment for another story.
- **A version change can alter images:** small compiler or number differences may change random particles and light. Saving code alone does not guarantee the exact same frame.

## Repo health
- **Data as of 2026-12-30:** Stars: **3,316** · Forks: **459** · Open issues/PRs: **4** · Last commit: [2026-12-20](https://github.com/petergpt/cpp-3d-styles/commit/21d98c164488e72c8a36d21b4824247d39ea9118) · Latest release: [v1.0.0](https://github.com/petergpt/cpp-3d-styles/releases/tag/v1.0.0) (2026-12-11) · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/petergpt/cpp-3d-styles)
- Assessment (2026-12-30): **quiet but usable** — opened on December 11, 2026, with v1.0.0 released. As an archive it does not need frequent updates. The documentation and open items were reviewed; no frame was rendered.

## Best practices
- **Scenario:** Choosing a style → **How to use:** Pick two or three recipes for the same story and ask the agent for one frame of each.
- **Scenario:** Windows → **How to use:** Until the fix arrives, use WSL, Linux or a Mac; if you see green or purple faces on Windows, do not blame your own code.
- **Scenario:** Motion study → **How to use:** Keep the camera fixed, change only the object's timing and watch the two videos side by side.
- **Scenario:** Publishing → **How to use:** Do not use the outside footage in the Sora and Parkour examples; make an original scene and keep the license notice.
- **Scenario:** Short film → **How to use:** Write a beginning, one movement and ending in six seconds; limit the first version to two actors or objects.
- **Scenario:** Adapting a style → **How to use:** Render the original unchanged first, then alter only light direction so you know what caused a fault.
- **Scenario:** Delivery → **How to use:** Save C++, compiler version, frame rate and sound source beside MP4 so the scene can be rebuilt months later.
- **Scenario:** Adding sound → **How to use:** Write frame numbers for visual events first, then place short sounds from that list. Do not assume sound stays correct when the edit changes.
- **Scenario:** Team review → **How to use:** Write the one feeling you want before looking at frames. Judge three styles against that sentence instead of selecting only technical display.

## Alternatives
- **cpp-motion-guide** — If you want to learn camera movement first.
- **Blender** — If you want to edit scenes in a visual interface.
- **hyperframes** — If making motion text and product videos in HTML suits you better.
- **Manim** — If math and teaching graphics matter more than a 3D film look.
- **Three.js** — If a short scene must be interactive on a web page.

## Verdict summary
- ✅ **Use:** If you will make a C++ short film with an agent and want to start from code for a finished look.
- ❌ **Skip:** If you use only Windows, do not want to compile code, or need a long-form editor.
