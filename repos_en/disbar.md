# disbar — A menu bar utility for macOS protection indicators

**Repo:** https://github.com/stuible/disbar · **Language:** Swift · **License:** MIT

## What does it do?
Disbar manages the icon and Live Activity shown when an app uses System & App Protection Override. Changing the indicator leaves the underlying permission intact.

## Use cases
- Reduce menu bar clutter.
- Compare the full activity with a compact icon.
- Review recent permission use by app.
- Check indicator state after wake.

## Pros
- Supports per-app distinctions.
- A status line flags verification problems.
- Full Disk Access is unnecessary.
- The built-in uninstaller restores previous display settings.

## Cons
- Hidden alerts make unexpected use harder to notice.
- The packaged app requires Apple silicon and macOS 27.3+.
- It requests access to two system settings files.
- Icon state cannot always be confirmed.

## Repo health
- **Data as of 2026-12-28:** Stars: **707** · Forks: **23** · Open issues/PRs: **12** · Last commit: [2026-12-26](https://github.com/stuible/disbar/commit/58d79a482e607a08b3ad98d674318652f929ce33) · Latest release: [v1.7.2](https://github.com/stuible/disbar/releases/tag/v1.7.2) (2026-12-24) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/stuible/disbar)
- Assessment (2026-12-28): Active, with translation updates following v1.7.2.

## Best practices
- **Scenario:** Personal Mac → **How to use:** Keep a visible indicator for all apps.
- **Scenario:** Permission review → **How to use:** Investigate unexpected apps in System Settings.
- **Scenario:** Rollback → **How to use:** Use the built-in uninstaller to restore prior settings.

## Alternatives
- **macOS** — to retain native alerts.
- **Ice** — for organizing ordinary menu bar icons.

## Verdict summary
- ✅ **Use:** If you want a smaller visible alert on your personal Mac.
- ❌ **Skip:** If organizational policy requires all native alerts to remain intact.
