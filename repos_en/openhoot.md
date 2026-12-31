# OpenHoot — Offline English and Chinese dictation for Mac

**Repo:** https://github.com/etoilee-ai/openhoot · **Language:** Swift · **License:** MIT

## What does it do?
OpenHoot is a Mac dictation app that types your speech where the cursor is. Press Right Option and speak. Dictation offers English and Chinese. Speech becomes text locally; optional cloud proofreading tries to repair wrong names.

The app has two uses. A press or hold turns speech into text. A double press opens Voice Assistant and sends your words as a task to Codex or Claude Code. The difference matters: dictation writes text, while an assistant may change files and run commands.

Cloud proofreading listens to sound as well as text. It can change a misheard "Rekrist" to "Raycast", but needs Codex access, suitable Apple hardware and subscription use. Without that connection dictation stays local, and a local model can remove repeats and add punctuation.

It can also record calls. With system sound included, your microphone is `You` and other apps are `Them`. This helps with two sides, but three people on the other end may share one name. Add speakers yourself and get everyone's permission before using a record.

## Use cases
- Write email or notes by voice.
- Use English product names in Chinese speech.
- Record both sides of a call with permission.
- Add punctuation to messy spoken notes.
- Give an agent a small spoken task such as a packing list.
- Watch a live draft while speaking.
- Copy an old dictation from history.

## Pros
- **Works where you type:** text goes into the active field.
- **There is an offline path:** dictate without an account after models download.
- **Quick undo:** automatic correction offers Undo for five seconds.
- **Intel is included:** separate packages cover both processor types.
- **Shortcut practice is safe:** setup shows microphone level without saving words or typing in another app.
- **Local polish exists too:** it removes repeats and adds punctuation without a cloud account.
- **You may start sooner:** dictation works after its speech model is ready while optional polish still downloads.
- **Homebrew is supported:** install a stable version with one command, verify a package or follow source build steps.

## Cons
- **Only two dictation languages:** choices are English and Chinese.
- **Cloud correction is on by default:** with Codex connected, the full recording and draft may go to OpenAI; turn off `Enable proofreading` to stop it.
- **Usage sharing is preselected:** clear the box during first setup if you do not want it.
- **It can paste into the wrong place:** if you change apps or enter a password field, text may go there.
- **It asks for three broad permissions:** setup includes screen and system audio even for dictation alone.
- **The assistant has wide access:** an agent may edit files and run commands without asking each time, a larger decision than allowing dictation.
- **It needs macOS 15:** there is no path for older systems, and cloud proofreading does not run on Intel Macs.
- **It opens at login:** this is on by default and can be disabled in Settings → General.
- **Repairs are not automatic everywhere:** some editors need manual confirmation, which can interrupt short dictation.

## Repo health
- **Data as of 2026-12-30:** Stars: **115** · Forks: **2** · Open issues/PRs: **8** · Last commit: [2026-12-30](https://github.com/etoilee-ai/openhoot/commit/64399bc7e45fb42248bc7c284e6721f921c2618f) · Latest release: [v2026.12.99](https://github.com/etoilee-ai/openhoot/releases/tag/v2026.12.99) (2026-12-25) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/etoilee-ai/openhoot)
- Assessment (2026-12-30): **active** — v2026.12.99 is available, last changed on December 30, 2026. The documentation was reviewed; dictation was not tested.

## Best practices
- **Scenario:** Private use → **How to use:** Turn off cloud proofreading and usage sharing before the first dictation.
- **Scenario:** First test → **How to use:** Speak into an empty TextEdit document and leave the cursor in place until text appears.
- **Scenario:** Call → **How to use:** Get permission from everyone and check `You` and `Them` on a short recording.
- **Scenario:** First setup → **How to use:** Do not rush permissions. Choose dictation language, clear usage sharing and see which model downloads.
- **Scenario:** Dictation trial → **How to use:** Say ten sentences in an empty document. Record name, number and punctuation faults instead of judging one good line.
- **Scenario:** Assistant → **How to use:** Give its first task in a folder without important files. Say limits such as "list, do not change".
- **Scenario:** Proofreading → **How to use:** Compare local and cloud results using text without private names, then check subscription use.
- **Scenario:** Wrong key → **How to use:** Cancel recording with `Esc`. If text lands wrongly, choose Undo within five seconds before typing.
- **Scenario:** History → **How to use:** Check History after speaking sensitive text and manage stored records in app settings.
- **Scenario:** Visible draft → **How to use:** Try live text for a week. If reading slows your speech, turn it off and check only the final words.
- **Scenario:** Updates → **How to use:** Do not mix stable and early channels. Before updating on a workday, leave time to test language, permissions and shortcut in an empty document.
- **Scenario:** Other languages → **How to use:** Do not expect polish to rescue Turkish speech. Without that option, results may become unrelated English words.

## Alternatives

- **[betterwispr](https://star-signal.winternai.workers.dev/en/repos/betterwispr/)** — Local dictation and meeting notes for macOS, paid since 0.2.
- **[notype](https://star-signal.winternai.workers.dev/en/repos/notype/)** — Mac dictation that cleans up speech and inserts it into the active field.
- **[Psyflow](https://star-signal.winternai.workers.dev/en/repos/Psyflow/)** — zero-trust dictation for Mac that runs on-device at cloud-grade accuracy in ~130 ms, free and open source.

## Verdict summary
- ✅ **Use:** If you dictate English or Chinese on a Mac and will set privacy options first.
- ❌ **Skip:** If you need another language or cannot grant screen and audio access.
