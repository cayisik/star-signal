# OpenUltron — Voice assistance and screen control for Windows and Android

**Repo:** https://github.com/codeWithNitish01/OpenUltron · **Language:** Python · **License:** Apache-2.0

## What does it do?
OpenUltron is a free assistant that lets you use a Windows PC or Android phone by voice. It answers questions about weather, reminders and your calendar. With Pilot mode on, it operates the mouse or touchscreen itself. Phone and PC can be linked by QR code and share one chat. Offline conversation is possible with Ollama on Windows and Gemma on Android.

## Use cases
- Manage reminders, alarms and music with your hands full.
- Have phone notifications read aloud and reply after confirming.
- Point the camera at a menu and ask for a translation.
- Try screen control in simple apps such as Calculator.
- Ask your home PC's calendar from the phone.

## Pros
- **It asks on risky steps:** it waits for approval before posting, sending, buying or deleting.
- **Firm limits on the phone:** it refuses banking, payment and password apps and does not type into password fields.
- **Instant commands need no AI:** time, volume, media and opening apps take about 0.1 seconds.
- **Speech recognition on the PC:** the wake word and voice ID stay on the device.
- **Apache 2.0 licensed,** with no membership.

## Cons
- **Technical Windows setup:** it needs uv, Node.js 22.22+, cloning the repo and a free model router.
- **The Android version is a test build:** it is not on the Play Store and the APK is installed by hand; there is no iPhone version.
- **Turkish is not listed:** English, Hindi and Brazilian Portuguese, plus Spanish and Italian on the phone.
- **Pilot uses a cloud model by default:** button names on screen, and sometimes an image, go to the provider.
- **Free keys can have a price:** on the free tier Google may use what you send to improve products.
- **The cloud link may wrongly look "down":** it is reported to fall back to local mode while OmniRoute works ([#541](https://github.com/codeWithNitish01/OpenUltron/issues/541)).

## Repo health
- **Data as of 2026-12-30:** Stars: **6,249** · Forks: **1,032** · Open issues/PRs: **154** · Last commit: [2026-12-30](https://github.com/codeWithNitish01/OpenUltron/commit/881ddba9c5fd29bb017a0e80c9a455c2aa47b849) · Latest release: [ultron-v1.1.0](https://github.com/codeWithNitish01/OpenUltron/releases/tag/ultron-v1.1.0) (2026-12-13) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/codeWithNitish01/OpenUltron)
- Assessment (2026-12-30): **very active** — opened on November 28, 2026; many features are waiting as PRs. Download counts are the project's own claim. The documentation was reviewed; it was not tried on a device.

## Best practices
- **Scenario:** First try → **How to use:** Have it add 12 and 30 in Calculator, and learn to stop it by pressing Esc twice.
- **Scenario:** Private use → **How to use:** Install the local model, turn off the internet and repeat the same question. Remember that Pilot still needs a model to plan clicks.
- **Scenario:** Android setup → **How to use:** Take the APK only from the official release page and turn off the accessibility permission when you are not using it.
- **Scenario:** Messaging → **How to use:** Send a message to yourself first and confirm that the recipient and text approval appears.

## Alternatives
- **opensky** — If you want a ready, signed installer on Windows or Mac.
- **Windows Voice Access** — If desktop commands without AI are enough.
- **Android Voice Access** — If you need predictable voice navigation on the phone.

## Verdict summary
- ✅ **Use:** If you want to try the same free voice assistant on Windows and Android and use screen control under supervision.
- ❌ **Skip:** If you need Turkish commands, Mac/iPhone support, or a setup that takes no technical knowledge.
