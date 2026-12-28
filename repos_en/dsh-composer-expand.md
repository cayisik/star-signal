# dsh-composer-expand — One-button toggle that expands the composer to a 70vh writing view

**Repo:** https://github.com/13071301808/dsh-composer-expand · **Language:** JavaScript · **License:** MIT

## What does it do?
The DSH composer starts scrolling past a certain height due to the `--dsh-composer-text-max-height: 336px` limit defined on the seat. This plugin adds an ⬆/⬇ button to the toolbar (`conversation.input.right`); clicking it adds a CSS class to the conversation scroll container so the input grows to a minimum of 300px and a maximum of 70vh. When expanded, plain Enter inserts a newline and sending requires Ctrl/Cmd+Enter; the state is stored in `localStorage[dsh-composer-expand:expanded]`, and the expansion automatically reapplies if the DOM re-mounts.

Is it necessary? The pain point is real but small: 336px is annoying for long prompts, irrelevant for one-line questions. `src/client/index.js` is ~11.6 KB and the repo is 55 KB; 6 stars and zero issues confirm the niche demand. It is not a "must-have", more of a "lifesaver if you write long prompts".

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

## Best practices
- **Scenario:** Long prompts → **How to use:** Install with `dsh plugin --profile web add dsh-composer-expand`, click ⬆, and get used to Ctrl/Cmd+Enter to send.
- **Scenario:** Keep sending with Enter → **How to use:** Toggle expansion on only when writing long text, and collapse with ⬇ when done.
- **Scenario:** Breakage after a DSH update → **How to use:** If the button disappears, check the `dsh-composer-expand` row in Settings → Plugins and look for `slots` errors in the console.
- **Scenario:** Persistent text → **How to use:** Write drafts to a file and reference them via `@file`; treat the composer as scratch space.

## Alternatives
- **Built-in DSH composer** — If you rarely write long prompts, 336px + scrolling is enough.
- **External editor + paste** — For very long drafts, writing in VS Code or similar is more comfortable.
- **Write to a file and reference with `@file`** — A cleaner approach when the text should persist.

## Verdict summary
- ✅ **Use it if:** You frequently write long prompts and prefer Enter not to submit.
- ❌ **Skip it if:** You ask short questions, don't want to change your Enter muscle memory, or are looking for a tested plugin.
