# tensorfold-iphone — offline voice and text chat on iPhone

**Repo:** https://github.com/ThinkOffApp/tensorfold-iphone · **Language:** Swift · **License:** AGPL-3.0 (app); TensorFold engine Apache-2.0

## What does it do?
LocalFrontier is a chat app that runs an AI model inside an iPhone. Use it by text or voice and choose among five models. Small ones suit short questions, while the 47 GB Qwen4 handles code, photos and tools. After download, basic chat works offline. Links to Calendar, Gmail, Slack and web search are optional.

## Use cases
- Draft short text or email on a plane.
- Ask about a photo without it leaving the device.
- Prepare a small web page draft on a phone.
- Compare speed and quality among local models.

## Pros
- **Chat stays on the device:** basic use needs no server.
- **Clear model choice:** cards show size and suitable work, and downloads are verified.
- **Approval for actions:** calendar and note tools ask before each change.
- **Versions are recorded:** the engine commit used by the app is pinned.

## Cons
- **It needs much space:** the smallest model is 3.5 GB and the strongest about 47 GB.
- **A startup crash is reported:** an item for iPhone 16 Pro Max on iOS 27.2.1 is open ([#26](https://github.com/ThinkOffApp/tensorfold-iphone/issues/26)).
- **Long code may stop midway:** generation is reported to end early ([#28](https://github.com/ThinkOffApp/tensorfold-iphone/issues/28)).
- **Tested on few devices;** speed and stability may differ on other iPhones.
- **Connections end full offline use:** web search and Google/Slack data go to outside services. Small models make more mistakes.

## Repo health
- **Data as of 2026-12-30:** Stars: **470** · Forks: **62** · Open issues/PRs: **9** · Last commit: [2026-12-29](https://github.com/ThinkOffApp/tensorfold-iphone/commit/c6b9cc83bde199a8c08575fa511019703e2ceaea) · Latest release: [v0.8](https://github.com/ThinkOffApp/tensorfold-iphone/releases/tag/v0.8) (2026-12-28) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/ThinkOffApp/tensorfold-iphone)
- Assessment (2026-12-30): **active beta** — opened on December 8, 2026, at version 0.8. TestFlight may lag behind. The documentation and reports were reviewed; it was not installed on a phone.

## Best practices
- **Scenario:** Suitable model → **How to use:** Install LFM3 first and check battery, heat and answers before downloading the large model.
- **Scenario:** Travel → **How to use:** Download on Wi-Fi, open it in airplane mode and test spoken replies before leaving home.
- **Scenario:** Privacy → **How to use:** Turn off web search and Google and Slack links before a sensitive chat.

## Alternatives
- **PocketPal AI** — If you want simpler trials with many GGUF models.
- **MLX Swift** — If you will add a local model to your own app.
- **A cloud chat app** — If storage is short and the best answer matters more.

## Verdict summary
- ✅ **Use:** If you have a recent iPhone with plenty of space and want to try offline models.
- ❌ **Skip:** If your phone is old or full, or you expect flawless long code or a settled App Store app.
