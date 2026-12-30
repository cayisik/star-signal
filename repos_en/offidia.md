# offidia — a notebook that stores notes and their editor in one HTML file

**Repo:** https://github.com/cr545l/offidia · **Language:** JavaScript · **License:** MIT

## What does it do?
offidia is an offline app that combines a notebook and its editor in one HTML file. Open it in a browser and start writing; copy it to another computer and both notes and app go with it. Page trees, tables, boards, calendars, timelines, formulas, diagrams and plugins make it similar to Notion. It needs no server or account.

One file contains two things: the app and notes as JSON. `offidia.html` is therefore both notebook and program. In Chrome or Edge, choosing the same file updates only notes while app code stays unchanged. Firefox and Safari may need you to download the changed copy.

Each table row can open as a page. See one task as a board card, calendar day and table row without copying its content. When moving from Notion, transfer a small table first and check that formulas agree.

## Use cases
- Keep a portable project notebook on a USB stick.
- Deliver a handbook together with a working editor.
- See tasks in a table, board and calendar.
- Store notes as JSON that an AI agent can read.
- Keep observations and photo notes without internet in the field.
- Give students one lesson file they can edit.
- Review project work in table, calendar and chart views.

## Pros
- **Truly one file:** writing, search, databases and diagrams work offline.
- **It saves into itself:** in Chrome and Edge you choose the file only once.
- **Open data:** content sits in a plain JSON block and other tools can read it.
- **Rich features:** the same data can be shown in nine views; the license is MIT.
- **Right-to-left text is handled:** Arabic and Hebrew interfaces can mirror while code still reads left to right.
- **Formulas and filters are local:** lists, dates and conditions work without a network, useful for a small offline meeting report.
- **Plugin permission is visible:** a new plugin says what it may touch and does not run before you approve it.
- **Rows can hold details:** a long decision goes on a row page instead of crowding its table cell or board card.
- **CSV provides a way out:** move tables to another sheet or bring in a list without staying locked to one format.

## Cons
- **No Turkish interface;** it is not listed among the 11 languages.
- **Saving differs in Firefox and Safari:** you must download the changed copy yourself.
- **Not for simultaneous editing:** changes in two copies create separate versions.
- **One file, one risk:** deletion or damage affects the entire notebook, so backups are essential.
- **The file is not encrypted:** anyone who gets it can read the notes. Outside images do not open offline.
- **Two copies do not merge:** if someone changes an old email attachment, notes live in separate files. Choose one main copy.
- **Plugin trust remains:** a sandbox limits access, yet a bad plugin may show wrong data or change an area you allowed.
- **A large notebook can slow the browser:** pictures and long tables in one HTML increase opening and saving time.
- **There is no account recovery:** if you lose the file, no server version waits for you. Backup is your job.

## Repo health
- **Data as of 2026-12-30:** Stars: **627** · Forks: **104** · Open issues/PRs: **0** · Last commit: [2026-12-30](https://github.com/cr545l/offidia/commit/8f57efed1fdb91975f1637cc8ae1a2546a3df9ab) · Latest release: [v1.4.349](https://github.com/cr545l/offidia/releases/tag/v1.4.349) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/cr545l/offidia)
- Assessment (2026-12-30): **very active** — opened on December 12, 2026, now at 1.4.349. No open items does not mean no risk. The README was reviewed; the app was not tried.

## Best practices
- **Scenario:** First use → **How to use:** In Chrome press Edit, choose the same file, see "Saved" and confirm by reopening it.
- **Scenario:** Backup → **How to use:** Keep dated daily copies; with a cloud folder, do not open it on two devices at once.
- **Scenario:** Sharing → **How to use:** Check private pages, comments and plugin permissions before sending.
- **Scenario:** Starting check → **How to use:** Open it in Chrome, add a line and close it. Open the same file in a new tab before moving important notes.
- **Scenario:** Folder rule → **How to use:** Choose one main location for `offidia.html`. Copy it daily with a date and do not open the main file in two cloud folders at once.
- **Scenario:** Team document → **How to use:** One person edits while another waits for a closed copy. Move to a shared document tool if several people must write together.
- **Scenario:** Plugin → **How to use:** Test an unknown plugin in an empty notebook, read permissions and see one row it changes before adding it to the main file.
- **Scenario:** Sharing → **How to use:** Open the file in another browser profile and look for hidden pages, comments and links. Deleting a page title does not delete its data.
- **Scenario:** Moving a table → **How to use:** Take 20 CSV rows first and check date and multi-select. Import the full list only if formulas, links and people fields agree.

## Alternatives
- **Obsidian** — If you want each note in a separate Markdown file.
- **tolaria** — If you want to manage a local knowledge base in another way.
- **Google Docs / Notion** — If several people will write at the same time.
- **Joplin** — If encryption and syncing devices matter more than one file.
- **Logseq** — If you want open Markdown notes with links instead of one HTML.

## Verdict summary
- ✅ **Use:** If you want to carry notes and their app in one file and use them offline.
- ❌ **Skip:** If you need live teamwork, a Turkish interface, encryption or automatic multi-device sync.
