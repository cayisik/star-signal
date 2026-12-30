# disbar — A menu bar utility for macOS protection indicators

**Repo:** https://github.com/stuible/disbar · **Language:** Swift · **License:** MIT

## What does it do?
Disbar manages the notice shown on macOS 27.3 and later when an app uses System & App Protection Override. This is the permission called Accessibility in earlier versions. Disbar can hide the notice completely, reduce it to a small menu bar icon or keep Apple's Live Activity. It does not change app permissions, only the sign shown to you.

## Use cases
- Reduce constant notices from trusted tools such as window managers.
- Use a small icon instead of a large Live Activity.
- Show the notice only for apps you do not trust.
- See which apps recently used this permission.

## Pros
- **Choice per app:** trusted apps stay quiet while others remain visible.
- **It reports its state:** it warns when it cannot confirm that the icon is hidden.
- **Narrow file access:** it uses two settings files and no Full Disk Access.
- **Reversible:** the built-in uninstaller restores old settings; the code is MIT licensed.

## Cons
- **It hides a security signal:** you may notice late that a malicious app is using broad powers.
- **Automatic trust is risky:** there is an option to trust new apps by default.
- **Disbar asks for power itself:** the same broad permission is recommended to confirm the icon.
- **Only Apple silicon and macOS 27.3+;** an Apple update could break the method.
- **It does not manage microphone or screen recording signs;** requests for those are open.

## Repo health
- **Data as of 2026-12-30:** Stars: **770** · Forks: **24** · Open issues/PRs: **3** · Last commit: [2026-12-29](https://github.com/stuible/disbar/commit/e47ed4cf269e6ebd99f62ef37fa2b36ace025d10) · Latest release: [v1.7.3](https://github.com/stuible/disbar/releases/tag/v1.7.3) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/stuible/disbar)
- Assessment (2026-12-30): **active** — opened on December 15, 2026, with 1.7.3 released. The documentation and items were reviewed; no Mac settings were changed.

## Best practices
- **Scenario:** Safer setting → **How to use:** Rather than hiding everything, keep the icon for "Untrusted Apps" and turn automatic trust off.
- **Scenario:** Permission check → **How to use:** Once a month, look in System Settings at apps with this permission and remove unused ones.
- **Scenario:** Removal → **How to use:** Use the uninstaller in the menu, not the Trash, so old settings return.

## Alternatives
- **The macOS default** — If clearly seeing every use is your priority.
- **Removing the permission** — If you no longer need the app causing the notice.
- **Ice** — If the problem is general menu bar clutter rather than a security sign.

## Verdict summary
- ✅ **Use:** If you want fewer repeated notices from trusted tools on a personal Mac while others stay visible.
- ❌ **Skip:** If your Mac is managed by a company or you do not want to miss any security indicator.
