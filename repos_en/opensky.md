# opensky — A voice and text assistant for controlling desktop apps

**Repo:** https://github.com/saadkamal/opensky · **Language:** JavaScript · **License:** MIT

## What does it do?
Opensky is a free desktop assistant that takes voice or typed requests and points at buttons, clicks, scrolls and types in your apps. It runs on macOS, Windows and Linux. You can sign in with ChatGPT, use an API key, or choose a local model that keeps everything on your computer. Built-in commands such as "open downloads" and "label Hello" do not even need an account.

Setup tests your microphone, helps choose a model and lets you practice three short requests. Press `Ctrl + Space` to call it. The app first tries to find a requested button locally in the active window; if it does, it can point there without sending a new screenshot to the model. With several displays it follows the one in use, or you can fix it to one. Hiding the bar also stops listening.

## Use cases
- Have a setting or button pointed out on screen.
- Search for a product in a shop and have its review checked.
- Scroll pages and open apps hands-free.
- Save short, frequently repeated steps as a workflow.
- Number the buttons with `show numbers` and choose one by its number.
- Confirm small buttons with a close-up.
- Connect your own Ollama or LM Studio server to a desktop assistant.
- Fill a web form by field name in a separate window.

## Pros
- **Try it without an account:** choose "Decide later" during setup and basic commands work at once.
- **A fully local option:** on Mac and Windows, voice and screen stay on the computer after a 1.9 GB download.
- **It asks on important steps:** it shows what it will do before sending, buying, deleting or moving; you can require approval for every click.
- **Signed packages:** Mac and Windows builds are signed and the Mac app is notarized by Apple.
- **It leaves your mouse alone:** on Mac and Windows it uses its own pointer while you keep working.
- **There are several ways to stop:** use the Stop button, Esc, or say "Stop" with local speech recognition.
- **Connections are broad:** use a ChatGPT account, one of six key providers or your own OpenAI-compatible server.
- **Language settings are separate:** guides cover 74 languages, and speech language can differ from the app interface.
- **Testing methods are shared:** a desktop benchmark guide covers wrong clicks and missed stops.
- **It waits quietly after login:** starting with the computer does not turn on microphone or screen sharing.
- **Repeated work can include a check:** a workflow can stop the next click if the expected page is not selected.

## Cons
- **Live conversations share your mic and screen:** data goes to the provider while listening is on, even when you are silent.
- **It pauses after 20 rounds:** long jobs need repeated "Carry on" presses and the limit cannot be changed ([#1199](https://github.com/saadkamal/opensky/issues/1199)).
- **Linux support is uneven:** one display is advised on Hyprland; niri and Sway have only a few commands, with voice and model requests disabled.
- **No Turkish interface:** the app is in English, Korean and Chinese. The README exists in 74 languages and the speech model understands many.
- **Large updates:** a daily check brings about 190 MB per version, or 320 MB on a Mac; it can be turned off.
- **The Mac package is Apple silicon only** and the Linux package x64 only.
- **Typing interrupts work:** you may use the mouse, but typing can stop a running task.
- **Your own server does not guarantee privacy:** if its address is remote, screen and requests go there, so know who runs it.
- **Antivirus may block it:** the FAQ has a section on this, and company computers may need approval.
- **The interface has four language choices:** guides cover more languages, but setting names remain English for many users and setup may need help.

## Repo health
- **Data as of 2026-12-30:** Stars: **9,835** · Forks: **1,479** · Open issues/PRs: **123** · Last commit: [2026-12-30](https://github.com/saadkamal/opensky/commit/ab4f793fb03511b06a722cbc26268b79dd7d8322) · Latest release: [v0.9.21](https://github.com/saadkamal/opensky/releases/tag/v0.9.21) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/saadkamal/opensky)
- Assessment (2026-12-30): **very active** — opened on December 14, 2026 with frequent releases. The open PR queue is crowded. The documentation and reports were reviewed; the app was not installed.

## Best practices
- **Scenario:** First try → **How to use:** Use `label Hello` and `open downloads` before connecting an account, then choose a model.
- **Scenario:** Privacy → **How to use:** Check who receives your voice under Settings → Voice. Use the local model for sensitive work and close private windows.
- **Scenario:** Filling forms → **How to use:** Require approval for every click under Settings → Ask before, and start with sample data.
- **Scenario:** Repeated work → **How to use:** Save the steps as a workflow and add an `expect` check so it does not click on the wrong page.
- **Scenario:** Small button → **How to use:** Label controls with `show numbers`, check the preview, then type something like `click 2`.
- **Scenario:** Model choice → **How to use:** Try the same three tasks locally and in the cloud; count correct clicks as well as speed.
- **Scenario:** Workplace → **How to use:** Do not share the screen without permission, and first read what leaves the computer in the security guide.
- **Scenario:** Language setting → **How to use:** Try short commands in automatic mode; if misunderstood, choose speech language by hand and keep built-in command names in English.
- **Scenario:** Several displays → **How to use:** Share only one screen, keep the password manager on another and do not assume the choice remains after quitting.

## Alternatives

- **[airglide](https://star-signal.winternai.workers.dev/en/repos/airglide/)** — A desktop assistant that controls apps by voice or text.
- **[benson](https://star-signal.winternai.workers.dev/en/repos/benson/)** — A voice assistant that operates apps on your screen.
- **[hover](https://star-signal.winternai.workers.dev/en/repos/hover/)** — a floating bar for controlling desktop apps by voice or text.
- **[opendive](https://star-signal.winternai.workers.dev/en/repos/opendive/)** — A desktop agent that works across apps by voice or text.

## Verdict summary
- ✅ **Use:** If you want to direct your desktop by voice and choose between local and cloud models yourself.
- ❌ **Skip:** If you need full control on Sway/niri, a Turkish interface, or long unattended jobs.
