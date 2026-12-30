# stardive — an experimental voice agent for iPhone apps

**Repo:** https://github.com/DanielOu1208/stardive · **Language:** Swift · **License:** Apache-2.0

## What does it do?
Stardive is an experimental iPhone agent that opens apps, taps, types and scrolls from voice commands. The Dynamic Island shows what it heard and is doing. Two parts run on the phone: a voice app and a helper that performs touches. The deciding model is in the cloud and receives the transcript, screenshot and on-screen text.

Two apps work on the phone. Stardive receives your voice and calls a model; iCTRL reads screen text and touches it. If iCTRL stops, the voice app may understand yet nothing moves. Check both links separately when solving a problem.

A safe first action may begin before a sentence ends. Opening an app can start while you speak, while typing or risky work waits. This feels fast, but the first two words may be misunderstood.

## Use cases
- Try hands-free navigation on a spare iPhone.
- Have drafts prepared across apps.
- Compare how well different models find buttons.
- Prepare mobile agent research or a demo.
- Scroll a long page by voice.
- Watch actions in Dynamic Island if audio is lost.
- Research use for people who cannot press a button.
- Compare drafts written by different models before sending.

## Pros
- **It works on a real phone;** the Mac is needed only for setup.
- **It starts quickly:** the developer measured the first action in 0.3-0.5 seconds on an iPhone 15 Pro Max.
- **Easy to stop:** "stop", home and scrolling run without waiting for the model.
- **A countdown for risky work:** it gives three seconds when it detects sending, payment or deletion.
- **Keys stay in the iPhone Keychain,** and the code is Apache 2.0.
- **Short commands are local:** "stop", home and scroll do not call a large model, helping stop work when the network is slow.
- **Limits are visible:** Android is not released, and Windows/Linux setup has not been confirmed, so you can choose a device early.
- **You can see actions:** Dynamic Island shows what was heard and done, helping catch a wrong app early.
- **Two release hashes exist:** if using ready IPAs, you can check and sign both the voice app and helper.

## Cons
- **The screen goes to a provider:** private messages, notifications or account screens may reach the model.
- **Three seconds is not full approval:** if it does not recognize a risk, there is no countdown.
- **Hard setup:** it needs iOS 27, a Mac with Xcode 27, Developer Mode and signing with an Apple account. A Windows route is not verified.
- **The helper stops after a restart;** it may need to be launched again from a computer.
- **The helper app may not open:** a report of iCTRL closing is open ([#8](https://github.com/DanielOu1208/stardive/issues/8)).
- **Beta and quiet:** the last change was December 18, and model and speech services may cost money.
- **Signing may expire:** a personal Apple account may need another signature. Do not treat this like a permanent daily app.
- **Models behave differently:** provider changes alter button choices, delay and cost. One Calculator video does not prove general success.
- **Stopping does not undo an action:** a sent message or changed form still depends on the target app's own undo.
- **Knowing one model is not enough:** the service turning sound into text may differ from the model choosing a button. Treating them as one makes delay and wrong taps harder to fix.

## Repo health
- **Data as of 2026-12-30:** Stars: **977** · Forks: **157** · Open issues/PRs: **5** · Last commit: [2026-12-18](https://github.com/DanielOu1208/stardive/commit/9b6167355567ea8e61b223c3ab4e98c788dea256) · Latest release: [v0.1.0-beta.2](https://github.com/DanielOu1208/stardive/releases/tag/v0.1.0-beta.2) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/DanielOu1208/stardive)
- Assessment (2026-12-30): **quiet beta** — opened on December 16, 2026 and reached beta 2 in two days. It suits experiments rather than daily use. The documentation was reviewed; it was not installed on an iPhone.

## Best practices
- **Scenario:** Safe trial → **How to use:** Use a separate phone and empty account, and turn off notification previews.
- **Scenario:** First command → **How to use:** Have Calculator multiply 5 by 5, then check that "stop" works.
- **Scenario:** Messages → **How to use:** Ask only for a draft and tap send yourself.
- **Scenario:** Troubleshooting → **How to use:** First check that the helper is running and paired; change the speech model afterwards.
- **Scenario:** Setup day → **How to use:** Prepare Xcode and phone with the same cable, and do not download IPAs from an unknown site. Record both app versions and signing date.
- **Scenario:** Link test → **How to use:** First check that `whoami` answers, then use only the home command. Do not change speech models while the helper is stopped.
- **Scenario:** Safe draft → **How to use:** Use a test account and write to one person. If the send button cannot be removed, stop the agent before the confirmation screen.
- **Scenario:** Measuring → **How to use:** Use five apps, five short tasks and three repeats. Record first action speed separately from completed tasks; a fast wrong tap is not success.
- **Scenario:** Privacy → **How to use:** Hide notification previews, leave no documents on screen and read retention rules for OpenRouter and the voice provider.
- **Scenario:** Voice control → **How to use:** Name the app at the start and the stopping screen at the end. Test "prepare but do not send" in writing first and see which words the agent understands.
- **Scenario:** Changing versions → **How to use:** Update the app and helper together. An old connected helper may still miss a repaired typing problem.

## Alternatives
- **Apple Voice Control** — If you want voice use without sending the screen to AI.
- **Shortcuts** — If you need the same steps done reliably every time.
- **droidpod** — If you can run the agent on an Android phone.
- **Appium** — If you want an iPhone test with fixed rules rather than voice.
- **OpenUltron** — If you prefer similar voice use on Android without iOS signing.

## Verdict summary
- ✅ **Use:** If you know Xcode and want to try a mobile agent under supervision on a spare iPhone.
- ❌ **Skip:** If you would use it on your main phone, expect App Store ease, or screen content cannot leave the device.
