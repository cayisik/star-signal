# openwaka — A team chat assistant that works with shared files and apps

**Repo:** https://github.com/setall-ai/setall · **Language:** TypeScript · **License:** OpenWaka License (free for one team; hosting multiple teams needs a commercial license)

## What does it do?
OpenWaka is an AI employee a team can share. It takes work from Slack, Teams, WhatsApp, Telegram, iMessage or web chat and uses connected apps and documents for reports, support replies or plans. Private chats stay separate, while teammates can continue a shared Slack thread. Outside messages, payments and permanent deletion ask for approval by default.

## Use cases
- Prepare weekly revenue and advertising reports.
- Compare support replies with orders and return rules.
- Turn an approved proposal into tasks.
- Query team documents from chat.

## Pros
- **Team knowledge in one place:** set up connections and skills once.
- **Clear approvals:** actions with outside effects ask the requester.
- **Broad connections:** more than 1,700 apps and MCP servers are reported.
- **Source can be inspected;** there is no license fee for one team.

## Cons
- **Production needs Vercel:** Docker is recommended only for trials and evaluation.
- **Additional service costs:** Vercel, storage, models and connected apps may be billed separately.
- **A limited license:** keep Waka branding, and hosting several teams needs commercial permission.
- **Full traces may hold sensitive data:** excluding chosen services is still a request ([#705](https://github.com/setall-ai/setall/issues/705)).
- **It gathers much access:** wrong Slack membership or broad permissions can expose team data.

## Repo health
- **Data as of 2026-12-30:** Stars: **310** · Forks: **39** · Open issues/PRs: **30** · Last commit: [2026-12-30](https://github.com/setall-ai/setall/commit/33528451c65ceeac2ec4683f2fee5ab2af262d13) · Latest release: [v2026.12.30-41](https://github.com/setall-ai/setall/releases/tag/v2026.12.30-41) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/setall-ai/setall)
- Assessment (2026-12-30): **very active** — opened on December 14, 2026; the repo moved from `openwaka/openwaka` to `setall-ai/setall`. The documentation and items were reviewed; it was not deployed.

## Best practices
- **Scenario:** Pilot → **How to use:** Use two test members and separately check private chat, shared channels and a departed member's access.
- **Scenario:** Support → **How to use:** Start with read-only access, make replies drafts and leave sending to a person.
- **Scenario:** Finance → **How to use:** Keep full tracing off and compare totals with the accounting source.

## Alternatives
- **n8n** — If you want automation with fixed, more easily audited steps.
- **Slack Workflow Builder** — If simple forms and reminders inside Slack are enough.
- **omega** — If you will develop your own agent team in TypeScript.

## Verdict summary
- ✅ **Use:** If one team wants a helper for shared documents and accepts production based on Vercel.
- ❌ **Skip:** If you must use only your own server, sell a multi-customer service or have strict trace limits.
