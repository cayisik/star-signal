# Notype — Mac dictation that cleans up speech and inserts it into the active field

**Repo:** https://github.com/nishant-Tiwari24/notype · **Language:** Swift · **License:** MIT

## What does it do?
Hold Fn on a Mac and speak. Notype sends the recording to your chosen provider, removes filler words, adds punctuation and inserts the result into your app when you release the key.

## Use cases
- Dictate a code review comment inside your editor.
- Capture notes after a meeting.
- Draft a long email reply.

## Pros
- It stores your own API key in the Mac Keychain.
- You can choose Groq or another OpenAI-compatible server.
- An optional setting returns text to the field where dictation started.

## Cons
- Audio leaves the device with the default Groq configuration.
- Provider fees and quotas may apply.
- Some Wayland fields require manual pasting.
- Automatic cleanup can alter names and code terms.

## Repo health
- Last commit: [2026-12-24](https://github.com/nishant-Tiwari24/notype/commit/5ac90ef458c105434fc095495639dadf677d42d1) · Stars: **393** · Forks: 45 · Open issues/PRs: 3 · Latest release: [windows-preview-2026-12-22](https://github.com/nishant-Tiwari24/notype/releases/tag/windows-preview-2026-12-22) (2026-12-22, pre-release)
- Assessment (2026-12-27): active. The Windows build is a preview.

## Best practices
- **Scenario:** Switching fields → **How to use:** Enable Insert into the original field and test with two blank drafts.
- **Scenario:** Private notes → **How to use:** Verify local speech and cleanup services and test a sample offline.
- **Scenario:** Technical comment → **How to use:** Compare variable names with the source before posting.

## Alternatives
- **macOS Dictation** — for dictation without configuring a separate provider.
- **MacWhisper** — for transcribing saved audio files.

## Verdict summary
- ✅ **Use:** If you want cross-app Mac dictation with a provider of your choice.
- ❌ **Skip:** If you need offline operation out of the box or a verbatim record.
