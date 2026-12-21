# dsh-media-desk — Content studio inside DeepSeek Harness spanning idea to script, cover, and storyboard

**Repo:** https://github.com/woniuniuniu/dsh-media-desk · **Language:** JavaScript · **License:** MIT

## What does it do?
Adds a "content desk" page to DeepSeek Harness's sidebar: jot down an idea in one line, and with a single click it generates a title, spoken script (口播 script), video cover, visuals, and a six-frame storyboard. It has five pages—idea wall, content, calendar, analytics, and style. Everything lives locally under `~/.dsh/media-desk/`; it does not publish to platforms, saving outputs to a folder for you to publish yourself.

## Use cases
- Short video / social media production: idea → script → cover → storyboard in a single flow
- Idea pool: collect text, links, images, videos, and quotes as cards on one wall
- Publishing calendar: drag finished drafts onto the calendar to queue them, with a "next up" indicator
- Analytics: import your own account data to view trends, platform breakdown, and top-performing content
- Style management: 15 built-in writer profiles across 8 categories, or a custom style card extracted from your own account
- Multi-platform preparation: 小红书, Douyin, Bilibili, WeChat, as well as TikTok, Instagram, YouTube, and X

## Pros
- End-to-end from idea to deliverable package in one place: script, title, cover, visuals, and storyboard are generated on the same screen and can be refined via chat ("change frame 3 to an overhead shot")
- Generation loop includes undo, live updates, and "save to folder", outputting directly usable files
- Data is completely local; no cloud, no account system, and the API key is stored in `settings.json` with `600` permissions and never sent to the text model
- Provider-agnostic image generation: works with any OpenAI-compatible `/images/generations` endpoint or reuses a subscription image tool registered in DSH (e.g., a GPT subscription)
- Still works without an image model: scripts and storyboard text are still generated while covers fall back to plain text—never completely blocked
- MIT-licensed, UI in Chinese/English following DSH's language; built by the author for their own daily workflow with fast response to feedback

## Cons
- **Very young:** the repo launched on November 2, 2026, with 8 releases in 6 days since the initial version. APIs and file formats are still shifting; no backward-compatibility guarantees
- **Tightly coupled to DSH version:** requires `>=0.2.1-rc.5 <0.3.0`. When 0.3 lands, you will need to wait for a plugin update
- **Analytics feature depends on a paid third party:** account import runs through Monid and is billed per call (~$0.02 for a 小红书 account; under 1 cent for others). Not free, and the account link is sent to a third party
- **Limited data scope:** only your own account and only public content. Views cannot be read on 小红书 or Douyin (estimated from engagement), 小红书 bodies are capped around ~100 characters, Bilibili mostly exposes titles only, and WeChat and YouTube cannot be imported at all
- **Costs are on your tab:** generates 9 images per draft by default; every iteration is a real API call. A poor prompt can rack up noticeable spend over a few rounds
- **No publishing (by design):** the calendar is a reminder, not auto-posting. It won't cover team approvals, multi-account management, or scheduled publishing
- Built around Chinese platforms: preset writer profiles, card dimensions, and flows follow 小红书/Douyin conventions; non-Chinese content requires manually configuring a "your own style" setup

## Repo health
- **Live (2026-12-03):** Stars: **1,837** · Forks: **210** · Open issues/PRs: **16** · Last push: 2026-11-18 · Latest release: **v2.7.0** (2026-11-11)
- Last commit: **November 8, 2026** · Stars: **492** · Open issues: **0** (+1 open PR) · Latest release: **v2.6.2 (November 8, 2026)**
- Assessment: **Very active but very new.** 24 commits in 6 days, 4 external contributors, and 8 issues/PRs closed within the same week are positive signs; however, despite the 2.x version number, the product is 1 week old. Treat it as a fast-moving, author-supported project rather than a mature, stable one.

## Best practices
- **Daily production:** After installing the plugin, use "clear sample data" in the top right to remove demo cards; drop ideas on the wall in one line, pick the best one at the end of the day to run "one-click draft", and edit the script directly.
- **Cost control:** Lower the image count in settings from 9 to 3–4 and verify the provider once with "draw test image". If you already pay for ChatGPT/a subscription, choose the "DSH generation tool" source to avoid a second API key bill; otherwise use a small model on an inexpensive OpenAI-compatible provider.
- **Style card:** On day one, import your own account (Monid) or paste 3–5 past scripts and tweak the extracted style card. All subsequent drafts follow this card so you don't have to repeat "write like this" every time.
- **Data → rules:** Paste CSV exports from your platform's own backend into the analytics page; convert the resulting suggestions into writing rules in one click, or export them as a DSH Skill for reuse in other sessions.
- **Backups:** Data consists of flat files under `~/.dsh/media-desk/`; copy this folder before switching machines. Desktop and web editions share the same folder, so data stays unified across both.

## Alternatives
- **dsh-guizang-design** — if your goal is design output (web PPT, cards, page layouts); media-desk is a production workflow, while guizang focuses on visual quality and design systems.
- **Notion / Obsidian + DSH chat** — lighter and more durable if you only need ideas and a calendar and are fine generating content manually in chat.
- **Buffer / native platform schedulers** — if you need auto-publishing, team approvals, and multiple accounts; media-desk does none of these.
- **DSH chat + general image tool** — if you only publish a few pieces a month, you can get the same result without installing a plugin.

## Verdict summary
- ✅ **Use:** You regularly produce content on Chinese platforms (小红书/Douyin/Bilibili) and want to keep the idea–script–cover–storyboard pipeline in one place with local data storage.
- ❌ **Skip:** You need a stable, versioned API; you want automated publishing or team workflows; paid third-party data transfer is a dealbreaker; or you expect ready-made templates for a non-Chinese content pipeline.
