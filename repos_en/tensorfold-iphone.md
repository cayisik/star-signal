# tensorfold-iphone — offline voice and text chat on iPhone

**Repo:** https://github.com/ThinkOffApp/tensorfold-iphone · **Language:** Swift · **License:** AGPL-3.0 (app); TensorFold engine Apache-2.0

## What does it do?
LocalFrontier is a chat app that runs an AI model inside an iPhone. Use it by text or voice and choose among five models. Small ones suit short questions, while the 47 GB Qwen4 handles code, photos and tools. After download, basic chat works offline. Links to Calendar, Gmail, Slack and web search are optional.

Tap the model name above a chat to see five choices. Each card shows download size and suitable work. LFM3 is for short questions, MiniCPM5 for everyday text and Qwen4 for code and photos. Photos, small web pages in Canvas and calendar tools work only with Qwen4; do not expect the same buttons to work with a small model.

Version 0.8 also adds voice phone control, but this requires a small Bluetooth board called a pendant. Google and Slack bridges are optional. Basic chat stays on the device, but turning these on changes where data goes.

## Use cases
- Draft short text or email on a plane.
- Ask about a photo without it leaving the device.
- Prepare a small web page draft on a phone.
- Compare speed and quality among local models.
- Prepare a short foreign-language sentence without a connection.
- See how a local model asks before adding a calendar event.
- Let an app on the same network use the phone model as an API.

## Pros
- **Chat stays on the device:** basic use needs no server.
- **Clear model choice:** cards show size and suitable work, and downloads are verified.
- **Approval for actions:** calendar and note tools ask before each change.
- **Versions are recorded:** the engine commit used by the app is pinned.
- **Tested devices are named:** it says which iPhones were used and that the new engine is not measured on phones yet. A 4-12% Mac gain is not presented as a phone result.
- **Longer chat is available:** Extended context on a 12 GB phone lets Qwen4 remember about four times more.
- **Messages have a boundary:** Slack sends only after you tap Send; preparing a draft is not sending it.
- **Speech may stay local too:** beside Apple's voices is the 1.4 GB Caramel 2 for more natural English replies.

## Cons
- **It needs much space:** the smallest model is 3.5 GB and the strongest about 47 GB.
- **A startup crash is reported:** an item for iPhone 16 Pro Max on iOS 27.2.1 is open ([#26](https://github.com/ThinkOffApp/tensorfold-iphone/issues/26)).
- **Long code may stop midway:** generation is reported to end early ([#28](https://github.com/ThinkOffApp/tensorfold-iphone/issues/28)).
- **Tested on few devices;** speed and stability may differ on other iPhones.
- **Connections end full offline use:** web search and Google/Slack data go to outside services. Small models make more mistakes.
- **47 GB is not the only space needed:** updates and temporary files need room too. A 128 GB phone with many photos may be tight.
- **Heat and battery change results:** long replies can warm and slow a phone. A short demo is not the speed of a half-hour chat.
- **Licenses affect app makers:** interface and voice use AGPL-3.0, while the engine uses Apache-2.0. Separate them before using code in a closed app.
- **Bridges need more work from source:** create your own Google and Slack app identities; building the repo does not provide them.

## Repo health
- **Data as of 2026-12-30:** Stars: **470** · Forks: **62** · Open issues/PRs: **9** · Last commit: [2026-12-29](https://github.com/ThinkOffApp/tensorfold-iphone/commit/c6b9cc83bde199a8c08575fa511019703e2ceaea) · Latest release: [v0.8](https://github.com/ThinkOffApp/tensorfold-iphone/releases/tag/v0.8) (2026-12-28) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/ThinkOffApp/tensorfold-iphone)
- Assessment (2026-12-30): **active beta** — opened on December 8, 2026, at version 0.8. TestFlight may lag behind. The documentation and reports were reviewed; it was not installed on a phone.

## Best practices
- **Scenario:** Suitable model → **How to use:** Install LFM3 first and check battery, heat and answers before downloading the large model.
- **Scenario:** Travel → **How to use:** Download on Wi-Fi, open it in airplane mode and test spoken replies before leaving home.
- **Scenario:** Privacy → **How to use:** Turn off web search and Google and Slack links before a sensitive chat.
- **Scenario:** Free space → **How to use:** Leave at least another download's worth before a large model. Wait for verification instead of deleting or updating the app midway.
- **Scenario:** Your language → **How to use:** Ask the same ten short questions with three models. Check dates, numbers and names elsewhere even when wording sounds fluent.
- **Scenario:** Flight setup → **How to use:** Close and reopen the app in airplane mode. An already open chat continuing does not prove a model can load offline.
- **Scenario:** Code request → **How to use:** One item reports stopping near 40 lines. Ask for a long page in small parts and run each in Canvas.
- **Scenario:** Bridges → **How to use:** Connect an empty test calendar first. After seeing the event and approval, consider a real account, and remove access at Google too when unused.
- **Scenario:** Crash → **How to use:** Report model, phone, iOS version and free space. Reproduce with an invented question rather than adding a private chat screenshot.

## Alternatives
- **PocketPal AI** — If you want simpler trials with many GGUF models.
- **MLX Swift** — If you will add a local model to your own app.
- **A cloud chat app** — If storage is short and the best answer matters more.
- **Locally AI** — If trying small models through a ready App Store app is enough.
- **LLM Farm** — If you want to change and compare many GGUF settings by hand.

## Verdict summary
- ✅ **Use:** If you have a recent iPhone with plenty of space and want to try offline models.
- ❌ **Skip:** If your phone is old or full, or you expect flawless long code or a settled App Store app.
