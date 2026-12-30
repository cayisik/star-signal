# openwaka — A team chat assistant that works with shared files and apps

**Repo:** https://github.com/setall-ai/setall · **Language:** TypeScript · **License:** OpenWaka License (free for one team; hosting multiple teams needs a commercial license)

## What does it do?
OpenWaka is an AI employee a team can share. It takes work from Slack, Teams, WhatsApp, Telegram, iMessage or web chat and uses connected apps and documents for reports, support replies or plans. Private chats stay separate, while teammates can continue a shared Slack thread. Outside messages, payments and permanent deletion ask for approval by default.

A team connects documents and apps once, then people use one assistant. Private chat does not appear to others. In an open Slack thread, someone may ask more about earlier work. Only the person who asked can approve a risky action, not every channel member.

Production uses Vercel. Docker makes trials easier but is not presented as the lasting production path. Meta's country rules matter for WhatsApp too; appearing in an allowed list does not settle your contract or local law.

## Use cases
- Prepare weekly revenue and advertising reports.
- Compare support replies with orders and return rules.
- Turn an approved proposal into tasks.
- Query team documents from chat.
- Find a team decision in documents with a source link.
- Compare a new customer message with an order record.
- Draft a weekly spending report before sharing it.

## Pros
- **Team knowledge in one place:** set up connections and skills once.
- **Clear approvals:** actions with outside effects ask the requester.
- **Broad connections:** more than 1,700 apps and MCP servers are reported.
- **Source can be inspected;** there is no license fee for one team.
- **Approval suits each chat:** web uses buttons, Slack blocks and WhatsApp numbered replies, so the same choice is not lost elsewhere.
- **Progress is shown differently:** web text can stream while other channels receive finished answers, helping users see delay.
- **Member matching is explained:** Slack may use verified email, while WhatsApp uses a one-time link.
- **Source can be changed:** inspect approval and skills while running your own team console on Vercel.

## Cons
- **Production needs Vercel:** Docker is recommended only for trials and evaluation.
- **Additional service costs:** Vercel, storage, models and connected apps may be billed separately.
- **A limited license:** keep Waka branding, and hosting several teams needs commercial permission.
- **Full traces may hold sensitive data:** excluding chosen services is still a request ([#705](https://github.com/setall-ai/setall/issues/705)).
- **It gathers much access:** wrong Slack membership or broad permissions can expose team data.
- **Being in Slack is not job ownership:** check whether former staff and outside advisers still have channel access.
- **Many apps can make a half answer:** if a CRM, document or ad key fails, a weekly report may look complete while missing data.
- **Visible source does not explain rights:** removing brand marks or hosting several customer teams needs separate permission.
- **New tools need the same care:** default approval may not cover an added integration or wrong identity match.

## Repo health
- **Data as of 2026-12-30:** Stars: **310** · Forks: **39** · Open issues/PRs: **30** · Last commit: [2026-12-30](https://github.com/setall-ai/setall/commit/33528451c65ceeac2ec4683f2fee5ab2af262d13) · Latest release: [v2026.12.30-41](https://github.com/setall-ai/setall/releases/tag/v2026.12.30-41) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/setall-ai/setall)
- Assessment (2026-12-30): **very active** — opened on December 14, 2026; the repo moved from `openwaka/openwaka` to `setall-ai/setall`. The documentation and items were reviewed; it was not deployed.

## Best practices
- **Scenario:** Pilot → **How to use:** Use two test members and separately check private chat, shared channels and a departed member's access.
- **Scenario:** Support → **How to use:** Start with read-only access, make replies drafts and leave sending to a person.
- **Scenario:** Finance → **How to use:** Keep full tracing off and compare totals with the accounting source.
- **Scenario:** Trial setup → **How to use:** Use two people, one channel and an empty test account. Remove one member and check access to documents, old replies and send buttons.
- **Scenario:** Approval → **How to use:** Request an outside message, small payment and deletion separately. See that only the requester can approve.
- **Scenario:** Report accuracy → **How to use:** Compare a Monday total with true sales and ads. Stop for a missing day instead of silently calling it an estimate.
- **Scenario:** WhatsApp release → **How to use:** Review Meta terms and customer notice with a lawyer. Turning off the regional check does not solve the rule.
- **Scenario:** Records → **How to use:** Keep customer and finance chats outside full traces. Limit data before opening while #705 has no solution for selected logs.
- **Scenario:** Managing connections → **How to use:** Give each app key an owner and expiry. First use a new connection in a read-only test channel.

## Alternatives
- **n8n** — If you want automation with fixed, more easily audited steps.
- **Slack Workflow Builder** — If simple forms and reminders inside Slack are enough.
- **omega** — If you will develop your own agent team in TypeScript.
- **Dust** — If you want a managed assistant with ready team tools and knowledge.
- **Zapier** — If clear form, table and message automation is enough.

## Verdict summary
- ✅ **Use:** If one team wants a helper for shared documents and accepts production based on Vercel.
- ❌ **Skip:** If you must use only your own server, sell a multi-customer service or have strict trace limits.
