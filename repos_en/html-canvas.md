# html-canvas — a local board for comparing and annotating interactive HTML prototypes

**Repo:** https://github.com/tt-a1i/html-canvas · **Language:** JavaScript · **License:** MIT

## What does it do?
html-canvas shows working HTML prototypes side by side on one board. Each file in a folder is a version; open it, try it, adopt or reject it, or pin a comment to a point. Your coding agent reads the decisions from a file and prepares the next version. You can also send one HTML file for review.

Each HTML file is a version. Open a small preview, try its button, then choose accept, reject or keep. A comment pinned to one spot also enters a file for an agent, giving a clearer next turn than "I liked the second one".

Link two paths with tags and the board shows which version came from another. New work does not change the original. Renaming a file makes it look like a new design and loses old notes, a limit to know before starting.

## Use cases
- Compare three search box or menu drafts.
- Collect precise interface comments from a team.
- Choose a shortcut from one draft and a color from another.
- Develop a prototype version by version with an agent.
- Try three real toolbar shortcuts on one page.
- Send a remote team one review file without a source folder.
- Keep one screen's layout while choosing another's colors.

## Pros
- **Real interaction:** inspect working buttons and scrolling rather than a screenshot.
- **Source is preserved:** decisions are separate and original HTML does not change.
- **A no-install example:** the downloaded demo opens offline.
- **No dependencies** and the MIT license.
- **Version links are visible:** arrows can join `base.html` and three choices instead of leaving their relation to filenames.
- **Agents can read notes:** feedback includes a file path and position, so "the icon at right" is not lost.
- **The original page stays clean:** choices live apart from its HTML, reducing the risk of putting review marks in source.
- **Exported pages open alone:** see a sample or review without a server or network.
- **Viewport size can change:** a tag sets width and height for small and large versions.

## Cons
- **The interface is Simplified Chinese;** there is no English or Turkish interface.
- **The filename is the identity:** comments and decisions do not follow a rename.
- **Pages needing sign-in may break:** outside files and same-origin storage are limited.
- **Exports contain all source:** you could share private code or comments by accident.
- **Prototype scripts may reach the internet;** open only trusted HTML. Node.js 22+ is required.
- **Files with one name confuse choices:** if someone saves a new version over an old name, earlier comments may point to the wrong design.
- **Live data may fail:** sign-in, server answers and storage may not behave like the real app. A neat button may do nothing useful.
- **Visible language is limited:** Chinese menus may confuse a reviewer even when the agent understands them.
- **Source remains in one file:** comments and embedded scripts may leave with an export that looks like only an image.

## Repo health
- **Data as of 2026-12-30:** Stars: **347** · Forks: **21** · Open issues/PRs: **1** · Last commit: [2026-12-19](https://github.com/tt-a1i/html-canvas/commit/d14f248589580dd6d87e6412ae0ddb936e10ee05) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/tt-a1i/html-canvas)
- Assessment (2026-12-30): **quiet** — opened on December 19, 2026 and last changed the same day. The documentation was reviewed; the board was not run.

## Best practices
- **Scenario:** Review → **How to use:** Name files firmly as A, B and C, and ask the agent to change one layout decision in each.
- **Scenario:** Comment → **How to use:** Instead of "fix this", state in one note what to keep and what to change.
- **Scenario:** Sharing → **How to use:** Search the export for API keys and private text before sending.
- **Scenario:** Preparing a board → **How to use:** Give three drafts the same content and width. A choice is clearer when each changes one important part.
- **Scenario:** Marking → **How to use:** Say where, why and how a change will be accepted. "Not nice" can lead a new version to repeat the same problem.
- **Scenario:** Filename → **How to use:** Do not change a path before choosing. If you must, join its decision, old picture and new path by hand.
- **Scenario:** Agent turn → **How to use:** Do not delete rejected drafts. Combine chosen parts in a new file and compare it with the old choice on the board.
- **Scenario:** Outside review → **How to use:** Search HTML for keys, email, internal addresses and customer names before sending. The recipient may open source without your network.
- **Scenario:** Final test → **How to use:** After building the real app, retry the selected shortcut. An HTML draft does not represent full server or sign-in work.

## Alternatives
- **tastelab** — If you want an English interface and guided choices with an agent.
- **Storybook** — If you will inspect states of existing components.
- **Figma** — If you want shared visual design before code.
- **Figma Make** — If a team wants a live draft made from a shared design.
- **Ladle** — If trying small React component stories in a browser is enough.

## Verdict summary
- ✅ **Use:** If you want to compare several working HTML options locally and give an agent clear comments.
- ❌ **Skip:** If a Chinese interface is a problem, a real app session is needed, or you want live joint editing.
