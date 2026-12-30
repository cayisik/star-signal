# dsh-composer-expand — One-button toggle that expands the composer to a 70vh writing view

**Repo:** https://github.com/13071301808/dsh-composer-expand · **Language:** JavaScript · **License:** MIT

## What does it do?
The DSH composer starts scrolling past a certain height due to the `--dsh-composer-text-max-height: 336px` limit defined on the seat. This plugin adds an ⬆/⬇ button to the toolbar (`conversation.input.right`); clicking it adds a CSS class to the conversation scroll container so the input grows to a minimum of 300px and a maximum of 70vh. When expanded, plain Enter inserts a newline and sending requires Ctrl/Cmd+Enter; the state is stored in `localStorage[dsh-composer-expand:expanded]`, and the expansion automatically reapplies if the DOM re-mounts.

Is it necessary? The pain point is real but small: 336px is annoying for long prompts, irrelevant for one-line questions. `src/client/index.js` is ~11.6 KB and the repo is 55 KB; 6 stars and zero issues confirm the niche demand. It is not a "must-have", more of a "lifesaver if you write long prompts".

**Setup.** See [package.json](https://github.com/13071301808/dsh-composer-expand/blob/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/package.json) for the declared environment. Version constraint — `node ^22.19.0 || >=24.0.0` and `dsh >=0.1.0-rc.7 <0.3.0`. Package scripts include `build` and `check`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 14 files in the [inspected Git tree](https://github.com/13071301808/dsh-composer-expand/tree/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a), 7 sit at the root. Leading directories by file count include `lib/` (3), `src/` (2) and `.github/` (1). The most frequent extensions under `lib/` account for 2 `.js` and 1 `.map` files. There is one GitHub Actions definition. See [.github/workflows/publish.yml](https://github.com/13071301808/dsh-composer-expand/blob/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/.github/workflows/publish.yml) for triggers and runner environments.

## Use cases
- Temporarily enlarging the composer while drafting long system prompts, specs, or review requests.
- Viewing the entire draft on one screen to cut down on scrolling up and down.
- Editing multi-line text comfortably without Enter accidentally submitting.

## Pros
- Single button, zero config files; state persists in the browser.
- CSS hooks into DSH's stable `data-*` attributes instead of hashed class names that change on every build.
- Supports the Lexical contenteditable composer; intercepts Enter in the capture phase to preserve "Enter = newline" behavior.
- Purely client-side: no host commands, network calls, LLM calls, or session log writes.
- Self-heals when the DOM re-mounts, and falls back silently to defaults if `localStorage` is disabled.
- The README declares a compatibility window (`>=0.1.0-rc.7 <0.3.0`) and a version-by-version `dshReleases` table.

## Cons
- **Marginal:** purely a visual preference; DSH's 336px cap is an intentional design choice and this plugin overrides it.
- Height is fixed at `70vh` and not configurable; the README notes "slider in the future".
- Alters Enter behavior during the capture phase, which may conflict if another plugin handles Enter differently.
- State is browser-local rather than session-scoped, so preferences don't follow across profiles. There are also no automated tests.
- Version trail is inconsistent: `package.json` in the repo says 0.1.5, while the latest npm publish is 0.1.4 (September 5, 2026); the October 16 compatibility commit does not appear to be published to npm.
- Fragile against composer refactors like the Lexical migration; a dedicated fix was previously needed for 0.1.2-alpha.1+.

## Repo health
- **Data as of 2026-12-22:** Stars: **6** · Forks: **0** · Open issues/PRs: **0** · Last commit: **2026-11-27** · Latest release: **none** · Last push: 2026-11-27 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 27 November 2026 (2026-11-27), so within the 30-day threshold; however no GitHub release, a small one-person extension with 0 open issues and 6 stars.

**Development history.** The [14 commits examined on the default branch](https://github.com/13071301808/dsh-composer-expand/commits/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/) span 6 distinct dates from 2026-08-15 through 2026-12-27. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-27 · 952037f](https://github.com/13071301808/dsh-composer-expand/commit/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a) — 33 additions and 12 deletions across 2 files. Files touched — `README.md` and `assets/readme/hero.svg`.

- [2026-11-27 · c27f51a](https://github.com/13071301808/dsh-composer-expand/commit/c27f51a19a6b10eb1b090d3cb82cf1b155c611f8) — 13 additions and 5 deletions across 2 files. Files touched — `package.json` and `README.md`.

- [2026-10-16 · e816461](https://github.com/13071301808/dsh-composer-expand/commit/e816461115436f1cb084f868398e610396d00679) — 80 additions and 1 deletions across 2 files. Files touched — `package.json` and `README.md`.

## Best practices
- **Scenario:** Long prompts → **How to use:** Install with `dsh plugin --profile web add dsh-composer-expand`, click ⬆, and get used to Ctrl/Cmd+Enter to send.
- **Scenario:** Keep sending with Enter → **How to use:** Toggle expansion on only when writing long text, and collapse with ⬇ when done.
- **Scenario:** Breakage after a DSH update → **How to use:** If the button disappears, check the `dsh-composer-expand` row in Settings → Plugins and look for `slots` errors in the console.
- **Scenario:** Persistent text → **How to use:** Write drafts to a file and reference them via `@file`; treat the composer as scratch space.

**Worked example.** Select text halfway through a long prompt, expand the editor, resize and collapse. Check selection, scroll position and unsent attachments. Verify that zoom or an onscreen keyboard leaves the send control accessible.

Related source — [lib/client.js](https://github.com/13071301808/dsh-composer-expand/blob/952037f4ed033cf0e8d677c3d90d2d3aa6c2163a/lib/client.js).

## Alternatives
- **Built-in DSH composer** — If you rarely write long prompts, 336px + scrolling is enough.
- **External editor + paste** — For very long drafts, writing in VS Code or similar is more comfortable.
- **Write to a file and reference with `@file`** — A cleaner approach when the text should persist.

## Verdict summary
- ✅ **Use it if:** You frequently write long prompts and prefer Enter not to submit.
- ❌ **Skip it if:** You ask short questions, don't want to change your Enter muscle memory, or are looking for a tested plugin.
