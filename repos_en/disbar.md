# disbar — A menu bar utility for macOS protection indicators

**Repo:** https://github.com/stuible/disbar · **Language:** Swift · **License:** MIT

## What does it do?
Disbar manages the notice shown on macOS 27.3 and later when an app uses System & App Protection Override. This is the permission called Accessibility in earlier versions. Disbar can hide the notice completely, reduce it to a small menu bar icon or keep Apple's Live Activity. It does not change app permissions, only the sign shown to you.

This tool neither gives nor removes app access. It changes how macOS shows that an app is using a broad protection override. Even after an icon disappears, the window manager keeps its access; you simply see it less.

There are three views: show nothing, leave a small menu icon or keep Live Activity. "Untrusted Apps" aims to quiet known tools while leaving new ones visible.

Do not think of Disbar as a cleaner. A distracting mark becomes quieter, but the apps your computer trusts do not change. Its value depends on reviewing access separately after hiding a sign.

## Use cases
- Reduce constant notices from trusted tools such as window managers.
- Use a small icon instead of a large Live Activity.
- Show the notice only for apps you do not trust.
- See which apps recently used this permission.
- Simplify a window manager icon during a presentation.
- Review which app used broad access recently.
- Keep a way back when alerts are hidden on a personal Mac.

## Pros
- **Choice per app:** trusted apps stay quiet while others remain visible.
- **It reports its state:** it warns when it cannot confirm that the icon is hidden.
- **Narrow file access:** it uses two settings files and no Full Disk Access.
- **Reversible:** the built-in uninstaller restores old settings; the code is MIT licensed.
- **It reports uncertainty:** if it cannot confirm visibility, it can show a question mark rather than claim success.
- **Waking is considered:** it watches login, wake and menu changes in case macOS brings back an icon.
- **It remembers old settings:** the menu uninstaller aims to restore the first saved state, unlike only throwing away an app.
- **Network limits are clear:** settings are said not to leave the Mac, though you should still download the current app from its official source.
- **It separates permissions:** narrow access changes a setting file, while broader access helps confirm a sign is gone. The guide explains why these are different steps.

## Cons
- **It hides a security signal:** you may notice late that a malicious app is using broad powers.
- **Automatic trust is risky:** there is an option to trust new apps by default.
- **Disbar asks for power itself:** the same broad permission is recommended to confirm the icon.
- **Only Apple silicon and macOS 27.3+;** an Apple update could break the method.
- **It does not manage microphone or screen recording signs;** requests for those are open.
- **It creates a blind spot:** you may miss a new app gaining broad access. The alert can be useful even when it is annoying.
- **Trust lists age:** an app can be sold, changed or unused. Hiding its sign does not check those changes.
- **Future macOS may break it:** two internal settings and log records are not a permanent Apple contract.
- **Other live signs are outside its scope:** open items ask to hide microphone and screen recording marks. Do not assume a remaining one means Disbar failed.

## Repo health
- **Data as of 2026-12-30:** Stars: **770** · Forks: **24** · Open issues/PRs: **3** · Last commit: [2026-12-29](https://github.com/stuible/disbar/commit/e47ed4cf269e6ebd99f62ef37fa2b36ace025d10) · Latest release: [v1.7.3](https://github.com/stuible/disbar/releases/tag/v1.7.3) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/stuible/disbar)
- Assessment (2026-12-30): **active** — opened on December 15, 2026, with 1.7.3 released. The documentation and items were reviewed; no Mac settings were changed.

## Best practices
- **Scenario:** Safer setting → **How to use:** Rather than hiding everything, keep the icon for "Untrusted Apps" and turn automatic trust off.
- **Scenario:** Permission check → **How to use:** Once a month, look in System Settings at apps with this permission and remove unused ones.
- **Scenario:** Removal → **How to use:** Use the uninstaller in the menu, not the Trash, so old settings return.
- **Scenario:** First choice → **How to use:** Start with "Untrusted Apps" and turn off automatic trust for new ones. Add two known apps and see which sign changes.
- **Scenario:** Access review → **How to use:** Pick a monthly day. Open System & App Protection Override and truly remove access from unused apps.
- **Scenario:** Suspicious case → **How to use:** If an unknown tool asks for access, show alerts again. Find its publisher and reason instead of marking it trusted.
- **Scenario:** After an update → **How to use:** Wake and restart the Mac, then check the menu. Read Disbar's status line before assuming the old method still works.
- **Scenario:** Company Mac → **How to use:** Do not hide signs as a personal choice. A security team may depend on them, so obtain written permission first.
- **Scenario:** Untrusted app test → **How to use:** Run a second tool not on your list and confirm its sign appears. Testing only a known window manager does not prove the "untrusted only" option works.
- **Scenario:** Going back → **How to use:** Write down your chosen view before uninstalling. After the menu remover finishes, remove access in System Settings and confirm the former sign returns.

## Alternatives
- **The macOS default** — If clearly seeing every use is your priority.
- **Removing the permission** — If you no longer need the app causing the notice.
- **Ice** — If the problem is general menu bar clutter rather than a security sign.
- **Hidden Bar** — If you want to arrange all menu icons rather than hide this sign.
- **Bartender** — If you want a paid menu organizer without changing app access.

## Verdict summary
- ✅ **Use:** If you want fewer repeated notices from trusted tools on a personal Mac while others stay visible.
- ❌ **Skip:** If your Mac is managed by a company or you do not want to miss any security indicator.
