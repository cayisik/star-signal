# dsh-plugin-choice-refresh — A niche UI plugin that adds "refresh options / more options" buttons to the `ask_user_question` card

**Repo:** https://github.com/Pasumao/dsh-plugin-choice-refresh · **Language:** JavaScript · **License:** MIT

## What does it do?
Adds two buttons beneath the options card whenever the DSH agent asks a multiple-choice question via `ask_user_question` / `ask_user_choice`. **🔄 Regenerate** cancels the current question and injects a `【系统 · 选项刷新】` (system · option refresh) user message into the session; the model reads this instruction and re-asks the question with 5–8 new options from a different angle. **➕ More** uses the same mechanism to keep existing options and expand the list to 6–10 total. No new tool registration, no core modifications; pure client-side code hooking into the `conversation.composer` chain at priority −300. The `plan-review` card is left to the official panel, and `dsh-plugin-image-tools` images are supported.

**Setup.** See [package.json](https://github.com/Pasumao/dsh-plugin-choice-refresh/blob/65ff234f421a8edb1b273ab5d69d45c24428f7ba/package.json) for the declared environment. Version constraint — `node >=18`.

**Repository layout.** Of 15 files in the [inspected Git tree](https://github.com/Pasumao/dsh-plugin-choice-refresh/tree/65ff234f421a8edb1b273ab5d69d45c24428f7ba), 9 sit at the root. Leading directories by file count include `docs/` (2), `lib/` (2) and `scripts/` (2). The most frequent extensions under `docs/` account for 2 `.png` files.

## Use cases
- Re-asking from another angle in one click when the agent offers three options and none point in the direction you want.
- Expanding the list on questions like "Which one should we proceed with?"
- Quickly generating variations for decisions like design direction, naming, or file layout.
- Improving question cards only, without breaking plan approval or official flows.

## Pros
- Zero configuration: no API keys, environment variables, or config files; button labels switch between Chinese and English via `ctx.locale`.
- Small collision surface since it registers no tools and modifies no core code; compatible with image option cards.
- Model-agnostic: behavior relies entirely on the short injected user message.
- Basic verification via `npm run smoke` (selfcheck + mock client); `lib/` ships prebuilt.
- CHANGELOG documents protocol changes (`0.1.2-rc.1` `pendingInteraction`, `.answer()` / `.cancel()`) in detail.

## Cons
- **"Soft" solution:** The model interprets the instruction and reconstructs the question; sometimes it changes the question itself, and sometimes it doesn't produce the requested number of options. No guarantees.
- The injected system message is visible in chat and written to session history; every click leaves a permanent trace.
- The README's claim of being "the only option-enhancement plugin in the ecosystem" is not verifiable.
- **No community validation:** 1 star, 0 forks, 0 open issues, 0 PRs, single contributor; no guarantee bug reports will be fixed.
- Tested on DSH `0.1.2-rc.1`, while the current line is `0.2.x`. It may silently stop working if the `conversation.composer` chain or `remote` namespace changes.
- No commits since September 4; the repo is at `0.1.6` while `0.1.7` was published to npm (September 10)—version tracking is inconsistent.
- README and code are marked as "AI-assisted generation"; requires review for anyone unwilling to introduce unaudited behavior.

## Repo health
- **Data as of 2026-12-22:** Stars: **1** · Forks: **0** · Open issues/PRs: **0** · Last commit: **2026-09-04** · Latest release: **v0.1.6** (2026-09-04) · Last push: 2026-09-04 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit and latest release on 2026-09-04, no push, issue or PR traffic since then.

**Development history.** The [9 commits examined on the default branch](https://github.com/Pasumao/dsh-plugin-choice-refresh/commits/65ff234f421a8edb1b273ab5d69d45c24428f7ba/) span 6 distinct dates from 2026-08-19 through 2026-09-04. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-09-04 · 65ff234](https://github.com/Pasumao/dsh-plugin-choice-refresh/commit/65ff234f421a8edb1b273ab5d69d45c24428f7ba) — 13 additions and 3 deletions across 4 files. The largest line changes were in `CHANGELOG.md` and `README.md`.

- [2026-09-04 · e011957](https://github.com/Pasumao/dsh-plugin-choice-refresh/commit/e01195749ce4b9adb686508fb0560a40554c66ae) — 202 additions and 82 deletions across 8 files. The largest line changes were in `package-lock.json` and `scripts/smoke-client.mjs`.

- [2026-08-29 · ec59f4f](https://github.com/Pasumao/dsh-plugin-choice-refresh/commit/ec59f4f5a213d33d0e031eaa2a0c5941cfbeac2d) — 140 additions and 1 deletions across 6 files. The largest line changes were in `README.en.md` and `README.md`.

## Best practices
- **Scenario:** First try → **How to use:** Install with `dsh plugin --profile web add dsh-plugin-choice-refresh` and refresh the browser (no restart needed if `dsh-client-hmr` is in the profile).
- **Scenario:** Options missed the mark → **How to use:** Press 🔄 once and wait for the new question; if the result is still poor, write what you want in free text instead of pressing it a second time.
- **Scenario:** List is too short → **How to use:** Press ➕; check that the returned options are numbered and the previous ones are preserved.
- **Scenario:** After a DSH upgrade → **How to use:** If the buttons disappear, disable the plugin and compare the slot registration and `pendingInteraction` field in `lib/client.js` against the current contract.

**Worked example.** Select a choice and refresh. Check whether it retains its meaning after reordering. Position-based selection can silently change an answer. Verify the submitted wording after consecutive refreshes.

Related source — [CHANGELOG.md](https://github.com/Pasumao/dsh-plugin-choice-refresh/blob/65ff234f421a8edb1b273ab5d69d45c24428f7ba/CHANGELOG.md).

**Scope.** We inspected [README.md](https://github.com/Pasumao/dsh-plugin-choice-refresh/blob/65ff234f421a8edb1b273ab5d69d45c24428f7ba/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/Pasumao/dsh-plugin-choice-refresh/blob/65ff234f421a8edb1b273ab5d69d45c24428f7ba/CHANGELOG.md).

## Alternatives
- **Free-text reply** — Dismissing the card and typing "give me three other options along axis X" achieves the same thing reliably.
- **Custom slash command** — Defining a preset command for question types you use often is more predictable.
- **Built-in DSH question card** — If questions rarely miss the mark, no extra plugin is needed.

## Verdict summary
- ✅ **Use it if:** You work frequently with multiple-choice questions and want to try the convenience of "re-ask from another angle in one click."
- ❌ **Skip it if:** You need deterministic results, don't want system messages written into session history, or are looking for an actively maintained plugin.
