# talktofit-3d-exercises — 680 exercises drawn live in 3D on male and female bodies with no video, plus web, iPhone and Android players

**Repo:** https://github.com/cihataykas/talktofit-3d-exercises · **Language:** Python · **License:** MIT (players, exercises and body models; the gym3d equipment licence text must be carried along, and the TalktoFit name/logo are outside the licence)

## What does it do?
TalktoFit 3D Exercises is a library of 680 exercises on male and female body models, drawn live from small motion files (~160 KB) instead of videos, with three players (three.js on the web, RealityKit on iPhone, OpenGL ES on Android). You can rotate the body, slow it down, highlight a single muscle, and switch between correct form and common mistakes. Movements are written as code (no motion capture of a real person); it is the infrastructure of the TalktoFit iPhone app.

## Use cases
- Showing exercises in a workout app: the same catalogue on the web (`ExercisePlayer`), iOS (Swift package) and Android (AAR — the ready-made Android library archive)
- Teaching form: compare a mistake with correct form from the same angle with `compare({id:'flare', region:'elbows'})`
- Highlighting muscles: colour only the working muscle with `select(1)`, and load with sex and muscle shares via `load(exercise, 'female', [shares])`
- Shipping only part of the catalogue in your own app: each clip needs its own file, rig (skeleton joints), skin and equipment — you do not have to ship everything
- Embedding on a website: copy the `web/src/player` folder, install `three`, and put the `data` folder on your server
- Reading the source and contributing: every movement's code under `motions/`, and the file format in `docs/FORMAT.md`

## Pros
- Motion files instead of video: each exercise is ~160 KB, drawn live; rotating, slowing down, stepping through frames and comparing mistakes give a flexibility video cannot
- Three platforms, one catalogue: web (three.js), iOS 18+ Swift package (RealityKit only) and Android 12+ (OpenGL ES 3, no 3D library needed, Jetpack Compose); version numbers are the same across all three
- Broad and tested: 680 exercises on male and female bodies; tests play every exercise and every mistake on both bodies, and CI (continuous integration) runs every 20th exercise
- Open licence and provenance transparency: MIT allows commercial use; `PROVENANCE.md` says where each part comes from, and gym3d equipment carries its MIT text along
- Light runtime work: the graphics card moves the body, so the processor has little to do; Android deliberately ships no 3D engine
- Release discipline: every pull request merged into main becomes its own version, and GitHub Pages updates the web player

## Cons
- Very new, with a v2 break: created December 23, 2026, at v2.0.2 today; v2 reset the history and earlier versions were taken down — early adopters must expect API breaks
- Size and environment requirements: files take ~300 MB; web development needs Node.js 22+, iOS needs 18, Android needs 12 and OpenGL ES 3 — it will not run on older devices
- Movement-quality limits: movements are calculated from key poses, not recorded; fast lifts look a little soft and burpee/get-up transitions a little mechanical, and some bodies sink a few centimetres into pads or floor
- Visualisation, not measurement: feet have no toe joint; muscle colours show which muscles work and roughly how hard — they are not measurements (the README also states this is not medical advice)
- Limited performance evidence: speed has so far been measured only in the emulator, not on a real phone; the Android side depends on a Compose project
- Licence exceptions: the gym3d equipment licence text must be carried in your product, and the "TalktoFit" name and logo are not under MIT — mind your own product branding

## Repo health
- **Data as of 2026-12-27:** Stars: **1175** · Forks: **184** · Open issues: **3** · Last commit: [2026-12-27](https://github.com/cihataykas/talktofit-3d-exercises/commit/bb23e63eb1ffb52d192842584e12abadb783ffe4) · Latest release: [v2.0.2](https://github.com/cihataykas/talktofit-3d-exercises/releases/tag/v2.0.2) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/cihataykas/talktofit-3d-exercises)
- Assessment (2026-12-27): **active** — created December 23, v2.0.2 released on December 27 and 1,175 stars / 184 forks reached; but the reset history and emulator-only measurement mark the maturity limit.

## Best practices
- **Scenario:** First embed on the web → **How to use:** Copy the `web/src/player` folder, install `three`, put the `data` folder on your server; pass muscle shares as in the catalogue with `load('barbell-bench-press', 'female', [1, 0.4, 0.4])`
- **Scenario:** Mistake-vs-correct comparison → **How to use:** Show `compare(mistake)` and `compare(mistake, false)` from the same view so the user sees the difference at a glance
- **Scenario:** Adding it to an iPhone app → **How to use:** Add the Swift package from version 2.0.0 (iOS 18+), add the `data` folder keeping its structure, and read the library off the main thread with `ExerciseLibrary`
- **Scenario:** Adding it to an Android app → **How to use:** Take `exercise-player.aar` from the latest release into `libs`, put the `data` folder under `src/main/assets` in your Jetpack Compose project; do not read the catalogue on the main thread
- **Scenario:** Using it in your own product → **How to use:** If you ship gym3d equipment, add its licence text to your licences page, do not use the "TalktoFit" name/logo as your own brand, and ship only the clips you need

## Alternatives
- **Video exercise libraries (ready stock videos)** — if you want filmed real-human movement and production quality; rotation, muscle highlighting and mistake switching do not exist in video, and file sizes are far larger
- **Ready-made 3D avatar SDKs (e.g. commercial character systems)** — if you want your own avatar on a ready engine; the 680-exercise catalogue and mistake variants arrive ready-made here
- **Your own motion-capture shoot** — if lifelike movement and your own coach are a must; the key-pose code system here is much faster and cheaper
- **2D/GIF catalogues like ExerciseDB** — if a visual reference and light weight are enough; 3D rotation and muscle colouring abilities do not exist there

## Verdict summary
- ✅ **Use:** If you want to show 680 ready exercises live, rotatable and comparable against mistakes across three platforms instead of shooting video — accepting v2.0.x youth and the ~300 MB data size.
- ❌ **Skip:** If you must support devices below iOS 18 or Android 12/OpenGL ES 3; if you expect measurable muscle data or medical accuracy; if you would use the TalktoFit brand in your own product; or if you must ship to a critical product without performance evidence beyond the emulator.
