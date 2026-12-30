# Dub Studio — A local video dubbing editor for translation, narration and on-screen text

**Repo:** https://github.com/timoncool/dub-studio · **Language:** Rust · **License:** MIT (application code, separate terms for models)

## What does it do?
Dub Studio transcribes speech in a video, identifies who speaks when and reads the translated lines in voices you choose. Once the first draft is ready, you can correct misheard words, speaker assignments, captions and titles embedded in the footage in the same editor. For example, when adapting an English product tutorial for Turkish viewers, you can replace the narration, retain background sound and put a Turkish title over the English title in the opening shot.

There are five modes. Dub replaces speech with a new voice. Voice-over lowers the original speech and plays a translation over it. Subtitles keeps the original sound and adds captions in the source language. Transcript lets you follow text by speaker and export SRT or TXT. Funny remix rewrites the script around a theme you choose. Avoid that last option for a faithful interview translation. Independent controls for audio and subtitles also let you pair translated captions with the original audio.

Several models divide the work. Mel-Band Roformer separates speech from background audio. Nemotron 3 identifies speaker turns, while Parakeet or CrisperWhisper recognizes the words. Gemma 4 translates the text. A speech engine reads the lines and FFmpeg assembles the output. When a translation sounds wrong, check the source transcript first. Changing the voice cannot restore a negative that went missing during recognition.

## Use cases
- Prepare your own training videos for another audience with Turkish narration and English captions.
- Assign distinct voices to two interview participants and manually correct passages where they talk over each other.
- Localize headings and callouts in a screen recording.
- Produce timed captions and a speaker-labelled reading copy of a seminar.
- Record new narration for a video with approved subtitles without transcribing it again.

## Pros
- **A concrete option for Turkish speech.** Turkish appears in the [content language list](https://github.com/timoncool/dub-studio/blob/v4.6.1/frontend/src/lib/i18n.ts) and explicitly in the [Supertonic 3 implementation](https://github.com/timoncool/dub-studio/blob/v4.6.1/crates/dub-server/src/supertonic.rs). This engine offers ten preset voices. You can try a first Turkish draft without recording a voice sample.
- **Keep approved timecodes.** When you supply an SRT or ASS file as the source, the editor takes its text and timing directly from the file. Speaker assignment remains automatic.
- **Potentially cheaper revisions.** The editor is designed to regenerate changed segments and reuse cached audio elsewhere. That can save time when fixing a single mispronounced product name in a long presentation.
- **Text inside the picture is editable too.** PP-OCR locates text in the frame. The application blurs the original and overlays a localized title. You can adjust the box position and appearance in the preview.
- **Reuse a layout across languages.** Multi-language export carries over caption placement and blur regions. This can spare you from redrawing the same boxes for each language in a training series.

## Cons
- **Large first download.** The Windows installer is about 43 MB, but the default models, engines and supporting components require a download of roughly 15 GB. Projects and alternative models need additional space.
- **Hardware requirements vary by stage.** For Windows 10 or 11 x64 the developer recommends an NVIDIA card with at least 8 GB of video memory. Some stages can run on the CPU. The Windows guide requires NVENC to burn captions into the picture.
- **Mac support differs.** The v4.6.1 release includes an Apple silicon DMG. The [setup code](https://github.com/timoncool/dub-studio/blob/v4.6.1/crates/dub-server/src/setup.rs) prevents Intel Mac builds and excludes the CUDA-dependent Drama 3 engine on Mac. Linux packages are experimental.
- **Local processing can still involve network traffic.** The [README](https://github.com/timoncool/dub-studio/blob/v4.6.1/README.md#anonymous-statistics-and-news) says anonymous statistics are enabled initially. Reports can include an installation identifier, hardware category, model use and error summaries. The application checks for news separately even with statistics disabled. Choosing a cloud provider may also send inputs for that stage off the device.
- **Review licenses component by component.** The [MIT license](https://github.com/timoncool/dub-studio/blob/master/LICENSE) covers the application code. The project's [licensing table](https://github.com/timoncool/dub-studio/blob/v4.6.1/README.md#license) lists non-commercial research restrictions for CrisperWhisper 2.0 turbo and Fish Audio Drama 3. Check the current terms of every selected model before using it for clients.
- **No Turkish interface.** The six interface languages exclude Turkish. Source recognition and Turkish speech generation use different engines. Selecting Turkish as the target does not establish that every engine can transcribe Turkish recordings.

## Repo health
- **Data as of 2026-12-30:** Stars: **378** · Forks: **65** · Open issues/PRs: **24** · Last commit: [2026-12-30](https://github.com/timoncool/dub-studio/commit/172ed99c2656cf702a3281190aa5615097c0e234) · Latest release: [v4.6.1](https://github.com/timoncool/dub-studio/releases/tag/v4.6.1) (2026-11-19) · Last push: 2026-12-30 · Archived: no
- Assessment (2026-12-30): **Active.** The last commit updates the star chart. The latest stable build is a maintenance release that addresses a first-run ONNX Runtime download failure by switching the download location.
- [#81](https://github.com/timoncool/dub-studio/issues/81) reports that importing a corrected SRT can stop voice regeneration. [#86](https://github.com/timoncool/dub-studio/issues/86) describes other lines sounding different after one line was changed. These are user reports. This review draws on source code, documentation and open reports. I did not run the application or evaluate Turkish speech quality.

## Best practices
- **Scenario:** First installation → **How to use:** Choose the package for your operating system from the release page. On Windows, extract the portable ZIP to a folder with adequate free space. Set your statistics preference on first launch and select Download all to retrieve the components.
- **Scenario:** Turkish tutorial → **How to use:** Start with a 30-second passage containing a date, a product name and an abbreviation. Try a Supertonic preset. Check pronunciation and the display of Turkish characters in captions separately.
- **Scenario:** Interrupted analysis → **How to use:** Verify the target language when reopening the project. [#89](https://github.com/timoncool/dub-studio/pull/89) explains how an unfinished analysis can leave Russian as the initial value. The proposed fix has yet to merge.
- **Scenario:** Long interview → **How to use:** Import corrected subtitles into a project copy first. After revising a line, listen to neighboring lines and a previously approved section further away. Obtain the speaker's permission before cloning their voice.
- **Scenario:** Sensitive material → **How to use:** Disable cloud options. Set `STUDIO_TELEMETRY=0` to disable statistics. Once the models have downloaded, export a complete sample video with the network disconnected.

## Alternatives
- **Subtitle Edit** — For manual control over subtitle timing, line breaks and reading speed.
- **WhisperX** — For processing speaker assignments and word timestamps in your own Python application.
- **DaVinci Resolve** — For mixing voices on separate tracks and editing footage frame by frame.

## Verdict summary
- ✅ **Use:** If you have suitable hardware and want to adapt your own videos into Turkish locally, editing voices and captions together.
- ❌ **Skip:** If you need a Turkish interface, Intel Mac support or one commercial license covering every model.
