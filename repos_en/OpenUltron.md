# OpenUltron — Voice assistance and screen control for Windows and Android

**Repo:** https://github.com/codeWithNitish01/OpenUltron · **Language:** Python · **License:** Apache-2.0

## What does it do?
OpenUltron is a free assistant that lets you use a Windows PC or Android phone by voice. It answers questions about weather, reminders and your calendar. With Pilot mode on, it operates the mouse or touchscreen itself. Phone and PC can be linked by QR code and share one chat. Offline conversation is possible with Ollama on Windows and Gemma on Android.

The two versions have different strengths. The PC side listens offline for a wake word, can answer only your voice, and drafts Gmail without sending. The phone handles alarms, flashlight and volume without AI, translates menus through the camera and links several actions to one phrase such as "movie time". Phone reasoning can use your PC, a free cloud key or a 2.5 GB Gemma model on the device.

## Use cases
- Manage reminders, alarms and music with your hands full.
- Have phone notifications read aloud and reply after confirming.
- Point the camera at a menu and ask for a translation.
- Try screen control in simple apps such as Calculator.
- Ask your home PC's calendar from the phone.
- Have a local model explain what is on your PC screen.
- Hear weather, news and calendar in one morning command.
- Send a Telegram voice note and get an answer from your home PC.

## Pros
- **It asks on risky steps:** it waits for approval before posting, sending, buying or deleting.
- **Firm limits on the phone:** it refuses banking, payment and password apps and does not type into password fields.
- **Instant commands need no AI:** time, volume, media and opening apps take about 0.1 seconds.
- **Speech recognition on the PC:** the wake word and voice ID stay on the device.
- **Apache 2.0 licensed,** with no membership.
- **Stopping is easy:** press Esc twice or move the mouse on PC, or use the STOP button that stays on top on the phone.
- **It guards against surprise bills:** paid Claude and OpenAI keys are used only after you accept a cost warning.
- **Keys are protected:** the phone encrypts them with Android Keystore and leaves them out of backups.
- **The phone can work alone:** weather, reminders, camera and memory do not require a PC link.
- **Screen explanation can stay local:** when the PC explains what is visible, its screenshot remains on the device.

## Cons
- **Technical Windows setup:** it needs uv, Node.js 22.22+, cloning the repo and a free model router.
- **The Android version is a test build:** it is not on the Play Store and the APK is installed by hand; there is no iPhone version.
- **Turkish is not listed:** English, Hindi and Brazilian Portuguese, plus Spanish and Italian on the phone.
- **Pilot uses a cloud model by default:** button names on screen, and sometimes an image, go to the provider.
- **Free keys can have a price:** on the free tier Google may use what you send to improve products.
- **The cloud link may wrongly look "down":** it is reported to fall back to local mode while OmniRoute works ([#541](https://github.com/codeWithNitish01/OpenUltron/issues/541)).
- **Pilot success is not guaranteed:** the README says it depends on app and model, and one showcase used a demo page.
- **Android 11 is needed:** Pilot does not run on older phones, and the supplied APK targets ARM64.
- **The wake word is limited:** the phone listens only while the app is open.
- **It asks for broad personal access:** enabling notifications, camera, microphone and accessibility together may be risky.
- **The popularity count is not usage:** the 68,000-computer figure comes from GitHub's clone counter, and nobody knows how many truly ran the app.

## Repo health
- **Data as of 2026-12-30:** Stars: **6,249** · Forks: **1,032** · Open issues/PRs: **154** · Last commit: [2026-12-30](https://github.com/codeWithNitish01/OpenUltron/commit/881ddba9c5fd29bb017a0e80c9a455c2aa47b849) · Latest release: [ultron-v1.1.0](https://github.com/codeWithNitish01/OpenUltron/releases/tag/ultron-v1.1.0) (2026-12-13) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/codeWithNitish01/OpenUltron)
- Assessment (2026-12-30): **very active** — opened on November 28, 2026; many features are waiting as PRs. Download counts are the project's own claim. The documentation was reviewed; it was not tried on a device.

## Best practices
- **Scenario:** First try → **How to use:** Have it add 12 and 30 in Calculator, and learn to stop it by pressing Esc twice.
- **Scenario:** Private use → **How to use:** Install the local model, turn off the internet and repeat the same question. Remember that Pilot still needs a model to plan clicks.
- **Scenario:** Android setup → **How to use:** Take the APK only from the official release page and turn off the accessibility permission when you are not using it.
- **Scenario:** Messaging → **How to use:** Send a message to yourself first and confirm that the recipient and text approval appears.
- **Scenario:** Voice ID → **How to use:** Record in silence, then count false wakes with a TV on and another person speaking.
- **Scenario:** Routine → **How to use:** First link reversible actions such as volume and light to a phrase like "movie time".
- **Scenario:** Camera → **How to use:** Treat calorie or health guesses as rough and never use them for medicine or diagnosis.
- **Scenario:** PC link → **How to use:** Pair the QR code in a trusted home, remove the old link when changing phones and check calendar access again.
- **Scenario:** Long task → **How to use:** Ask Pilot first to open the right app, then to do one action, rather than assigning the whole task.
- **Scenario:** Free provider → **How to use:** Read storage and training terms before connecting, then try invented records instead of real people from your calendar.

## Alternatives

- **[echo](https://star-signal.winternai.workers.dev/en/repos/echo/)** — a Windows desktop agent that operates apps through voice or text commands.
- **[TerpPilot](https://star-signal.winternai.workers.dev/en/repos/TerpPilot/)** — a voice assistant for controlling Windows apps.
- **[wingmode](https://star-signal.winternai.workers.dev/en/repos/wingmode/)** — Use it on Windows for spoken commands with screen context and manual confirmation of lasting changes.

## Verdict summary
- ✅ **Use:** If you want to try the same free voice assistant on Windows and Android and use screen control under supervision.
- ❌ **Skip:** If you need Turkish commands, Mac/iPhone support, or a setup that takes no technical knowledge.
