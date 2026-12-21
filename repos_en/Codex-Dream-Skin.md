# Codex-Dream-Skin — Reversible open-source "skin" tool that applies wallpapers and themes to the official Codex desktop app

**Repo:** https://github.com/Fei-Away/Codex-Dream-Skin · **Language:** JavaScript · **License:** MIT

## What does it do?
Customizes the appearance of the Codex / ChatGPT desktop app by adding wallpapers, colors, and constrained Safe CSS to its UI. It doesn't touch the app's `.app` / `app.asar` / WindowsApps files or code signature; it launches the official app over a local loopback CDP (Chrome DevTools Protocol) connection and injects the theme into the renderer. All controls such as the sidebar, cards, project picker, and input box remain native, with one-click restore to the stock look. Unsigned prebuilt installers exist for macOS (DMG) and Windows x64 (Setup.exe), along with a community theme gallery and online Studio on `dreamskin.cc`.

## Use cases
- Personalizing Codex Desktop with a wallpaper on a personal Mac/Windows machine (e.g., the default "Gothic Void Crusade" theme)
- Turning any clean image without UI chrome into a theme via "Change Background" and swapping quickly from the menu bar / system tray
- Browsing community themes in the `dreamskin.cc` gallery to install in one click with "Apply," or designing themes in the browser Studio and importing them as `.zip`
- Developing/distributing theme packs: ZIP contract with `manifest.json` + `theme.json` + `theme.css` + a single image, plus Safe CSS validation
- Reversible experimentation: returning to the original look with Restore if anything breaks (theme/API settings stay separate)

## Pros
- Real UI: not a fake fullscreen image; official controls continue to work
- Leaves the official app untouched: never modifies `.app`/`app.asar`/WindowsApps or code signatures, and never alters API keys or Base URLs
- Easy install: packages require no Node.js, `.sh`, or `.ps1`; includes a native theme library, ZIP import, and one-click restore
- Transparent security posture: `SECURITY.md` threat model, SHA-256/size-checked theme imports, strict Safe CSS validator
- Active development: last commit December 19, 2026, multiple betas in two weeks, broad community with 15.6K stars and 1.4K forks
- MIT licensed (macOS/LICENSE; with `NOTICE.md`)

## Cons
- **Security risk:** CDP binds only to `127.0.0.1`, but lacks authentication; another process on the same machine can attach to the renderer to read or control visible conversation/workspace data. Pausing the theme does not close the open debug port; a full Restore/restart is needed
- **Unsigned packages:** DMG/EXE are unsigned; macOS Gatekeeper and Windows SmartScreen warnings appear, and they may be blocked on corporate devices. Updates aren't automatic—each release must be manually downloaded and installed over the old one
- **Breakage on Codex updates:** Themes break when renderer selectors change; open issues report invisible chat/input boxes (#450, #415/#419), black bars on Windows (#449), CDP connection timeouts on macOS (#448), and backgrounds failing to show (#472)
- **Platform limit:** No official Linux package; Windows depends on the Store-delivered `OpenAI.Codex` package (beta builds ship to fix new Store builds)
- **UI complexity:** User feedback states "interaction design is complicated, features are convoluted" (#379); theme management can fall short for large collections
- **Copyright/legal:** Bundled character/portrait images are samples only; likeness, asset, and trademark rights must be cleared separately for commercial redistribution

## Repo health
- **Live (2026-12-21):** Last commit: December 19, 2026 · Stars: **15,607** · Forks: **1,407** · Open issues: 70 · Latest release: **v1.5.26** (December 9, 2026, stable) · Latest beta: v1.6.0-beta.4 (December 19, 2026)
- Assessment: **active** — opened July 15, 2026, reached 15.6K stars in 5 months; weekly betas and fast bug fixes continue, though 70 open issues and a constantly shifting Codex UI create maintenance load.

## Best practices
- **Pilot on a personal machine:** Close official Codex first → install your platform's package from Releases → launch with the default "Gothic Void Crusade" theme → verify that the sidebar, project picker, and input box work; learn the Restore command before you need it.
- **Turn off the theme when doing sensitive work:** If working with signed/authenticated data or if unknown extensions/services are running on the machine, disable the theme and fully quit and reopen Codex normally; stopping only the injector doesn't close the port.
- **Use a trusted theme source:** Prefer the human-reviewed "Apply" flow on `dreamskin.cc`; simple external ZIPs carry no manifest integrity checks. Don't import suspicious archives.
- **Post-update check:** Run the Verify/Restore self-check after a Codex or Dream Skin update; if issues occur, include OS, Codex, and Dream Skin versions + a redacted screenshot using the issue template.
- **Don't use on a corporate machine:** Don't install at all on managed devices or where policy restrictions or signing requirements apply; keep it on personal devices.

## Alternatives
- **Stock Codex / dark-light theme** — if readability and zero maintenance suffice, stick with zero risk
- **Codex Skin Manager** — if you want file-based, deterministic, pixel-accurate theme management (rather than Dream Skin's "intent-driven" operation)
- **Your own userscript/CSS injection** — if you want full control without relying on a theme contract, though you'll patch update breakages yourself
- **dsh-skin** — if you want similar appearance customization for the DeepSeek Harness desktop UI instead of Codex

## Verdict summary
- ✅ **Use:** You want to visually customize Codex Desktop on a personal Mac/Windows machine; you accept the local risk of loopback CDP and can deal with approving unsigned packages; and you value a ready-made theme gallery and one-click restore.
- ❌ **Skip:** On managed/corporate machines or devices processing sensitive data; if unsigned software and local debug ports violate your policies; if you have no tolerance for themes breaking with Codex updates; or if you need an official package that runs on Linux.
