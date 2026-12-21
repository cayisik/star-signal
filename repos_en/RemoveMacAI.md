# RemoveMacAI — native app + CLI that disables Apple Intelligence on macOS 27 and frees ~12 GB of space

**Repo:** https://github.com/omlahore/RemoveMacAI · **Language:** Swift · **License:** MIT

## What does it do?
macOS 27 does not offer a single master switch to turn off Apple Intelligence, and downloaded AI models take up ~12 GB on disk. RemoveMacAI disables features like Siri, Writing Tools, Genmoji, Image Playground, and ChatGPT integration, deletes their models, and prevents them from re-downloading. On top of that, it bundles extra "debloat" actions—such as disabling analytics/ads, Finder/Dock tweaks, disabling background updaters, and disk cleanup—into a single interface, with every change reversible.

## Use cases
- Deleting AI models on small-SSD (256 GB) Apple Silicon Macs to reclaim ~12 GB
- Privacy-focused users: disabling Mac Analytics, personalized ads, and Spotlight web results
- Mac admins: generating `.mobileconfig` files with `removemacai export` for enterprise deployment via Jamf/Kandji/Intune
- Developers: cleaning up Xcode build data, unused simulators, and device support files
- Zero-install trials: running the CLI from a temporary directory to test without installing anything
- Rolling back system changes: restoring everything to its previous state with `removemacai revert`

## Pros
- Every change is previewed before applying, and old values are saved to `journal.json` for exact 1-to-1 rollback
- SIP (System Integrity Protection) stays enabled; `/System` is untouched, with no network requests or data collection
- Native SwiftUI app + CLI in the same binary: terminal fans and GUI users share the same undo history
- Automation- and compliance-friendly options like `--dry-run`, `tweaks --json`, and MDM export
- Covered by outlets such as The Verge, Ars Technica, MacRumors, and Daring Fireball; strong community interest (4.7k stars)
- Its method of deleting models via Apple's asset service builds on the proven `pared` project

## Cons
- **macOS 27 + Apple Silicon only:** macOS 26 and earlier are not supported (an open issue and PR exist for Sequoia support, not yet merged)
- **Unsigned/unnotarized:** First launch requires manual approval in System Settings > Privacy & Security; may get flagged in enterprise environments
- **One-liner `curl | bash` install:** Drew classic security criticism on HN; a drawback for those who prefer inspecting scripts first
- **Young project:** Created in late September 2026; HN commenters noted it builds on 4evy's `pared` project and criticized it as "just a wrapper"
- **Open bugs exist:** `--keep siri` does not work, `removemacai app` fails to open a window when installed via Homebrew, the media key tweak also breaks VLC/Spotify, and the Spatial Photos model sometimes fails to delete due to "locks"
- Requires installing a configuration profile (MDM); users have raised questions about persistent traces left by the profile on the device

## Repo health
- **Live (2026-12-03):** Stars: **6,442** · Forks: **181** · Open issues/PRs: **10** · Last push: 2026-12-03 · Latest release: **v1.3.0** (2026-11-30)
- Last commit: October 15, 2026 (today) · Stars: 4,727 · Open issues: 11 (+1 open PR) · Latest release: v1.1.0 (October 11, 2026)
- Assessment: **Active** — 68 commits in 2.5 weeks, fast release cycle, rapid issue responses. However, factor in long-term maintenance risk given the project's age.

## Best practices
- **One-time major cleanup:** On a new or freshly updated Mac, run `removemacai clean` via the CLI first → see how much space can be reclaimed, then explicitly move chosen items to Trash (files aren't permanently deleted until emptied).
- **Privacy setup:** Disable AI + analytics + ads with `removemacai apply --preset recommended`; more aggressive users can also disable Game Center and Safari suggestions with `--preset maximum-privacy`. Every CLI command shows the change and prompts for confirmation first; use `--yes` in scripts and `--dry-run` to preview.
- **MDM/enterprise rollout:** Generate a profile with `removemacai export Policy.mobileconfig --preset recommended` and upload it to Jamf/Kandji/Intune; periodically collect `removemacai tweaks --json` output for compliance reporting.
- **Plan your rollback before testing:** Decide beforehand which features to keep (`--keep` list); if anything goes wrong, revert everything with `removemacai revert` or "Undo Everything" in the app.
- **Xcode/disk maintenance routine:** After major Xcode updates, clear out unusable simulators and device support files with `removemacai clean`; read the output first, as these items are deleted directly rather than moved to Trash.

## Alternatives
- **pared (4evy)** — The original tool underlying RemoveMacAI. Choose this if you want Nix/nix-darwin/Home Manager integration or a thinner solution (235 stars, same model deletion method).
- **Manual System Settings + `defaults write`** — Sufficient for terminal-savvy users who only want to toggle a few settings without third-party tools.
- **OnyX / DevCleaner / CleanMyMac** — For general disk cleanup rather than AI models specifically; they don't offer RemoveMacAI's AI removal capability, though they can be used alongside it.
- **AppCleaner / Pearl** — More focused tools for removing Apple's optional apps (GarageBand, iMovie, etc.); RemoveMacAI already handles this, so unnecessary if you just want a standalone app uninstaller.

## Verdict summary
- ✅ **Use it:** You run Apple Silicon + macOS 27, have limited disk space or don't want Apple Intelligence, value reversibility and keeping SIP enabled, or are a Mac admin looking to generate MDM profiles.
- ❌ **Skip it:** You are on macOS 26 or earlier (unsupported, PR pending) or an Intel Mac; an unnotarized app and `curl | bash` installation violate your corporate policy; or you regularly use some Apple Intelligence features (e.g., Writing Tools, Photos Clean Up) and don't want the hassle of re-downloading them.
