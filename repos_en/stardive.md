# stardive — an experimental voice agent for iPhone apps

**Repo:** https://github.com/DanielOu1208/stardive · **Language:** Swift · **License:** Apache-2.0

## What does it do?
Stardive is an experimental iPhone agent that opens apps, taps, types and scrolls from voice commands. The Dynamic Island shows what it heard and is doing. Two parts run on the phone: a voice app and a helper that performs touches. The deciding model is in the cloud and receives the transcript, screenshot and on-screen text.

## Use cases
- Try hands-free navigation on a spare iPhone.
- Have drafts prepared across apps.
- Compare how well different models find buttons.
- Prepare mobile agent research or a demo.
- Scroll a long page by voice.

## Pros
- **It works on a real phone;** the Mac is needed only for setup.
- **It starts quickly:** the developer measured the first action in 0.3-0.5 seconds on an iPhone 15 Pro Max.
- **Easy to stop:** "stop", home and scrolling run without waiting for the model.
- **A countdown for risky work:** it gives three seconds when it detects sending, payment or deletion.
- **Keys stay in the iPhone Keychain,** and the code is Apache 2.0.

## Cons
- **The screen goes to a provider:** private messages, notifications or account screens may reach the model.
- **Three seconds is not full approval:** if it does not recognize a risk, there is no countdown.
- **Hard setup:** it needs iOS 27, a Mac with Xcode 27, Developer Mode and signing with an Apple account. A Windows route is not verified.
- **The helper stops after a restart;** it may need to be launched again from a computer.
- **The helper app may not open:** a report of iCTRL closing is open ([#8](https://github.com/DanielOu1208/stardive/issues/8)).
- **Beta and quiet:** the last change was December 18, and model and speech services may cost money.

## Repo health
- **Data as of 2026-12-30:** Stars: **977** · Forks: **157** · Open issues/PRs: **5** · Last commit: [2026-12-18](https://github.com/DanielOu1208/stardive/commit/9b6167355567ea8e61b223c3ab4e98c788dea256) · Latest release: [v0.1.0-beta.2](https://github.com/DanielOu1208/stardive/releases/tag/v0.1.0-beta.2) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/DanielOu1208/stardive)
- Assessment (2026-12-30): **quiet beta** — opened on December 16, 2026 and reached beta 2 in two days. It suits experiments rather than daily use. The documentation was reviewed; it was not installed on an iPhone.

## Best practices
- **Scenario:** Safe trial → **How to use:** Use a separate phone and empty account, and turn off notification previews.
- **Scenario:** First command → **How to use:** Have Calculator multiply 5 by 5, then check that "stop" works.
- **Scenario:** Messages → **How to use:** Ask only for a draft and tap send yourself.
- **Scenario:** Troubleshooting → **How to use:** First check that the helper is running and paired; change the speech model afterwards.

## Alternatives
- **Apple Voice Control** — If you want voice use without sending the screen to AI.
- **Shortcuts** — If you need the same steps done reliably every time.
- **droidpod** — If you can run the agent on an Android phone.

## Verdict summary
- ✅ **Use:** If you know Xcode and want to try a mobile agent under supervision on a spare iPhone.
- ❌ **Skip:** If you would use it on your main phone, expect App Store ease, or screen content cannot leave the device.
