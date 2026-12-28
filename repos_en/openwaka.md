# openwaka — A team chat assistant that works with shared files and apps

**Repo:** https://github.com/openwaka/openwaka · **Language:** TypeScript · **License:** OpenWaka License

## What does it do?
OpenWaka gives team members access to common tools and documents through chat. A colleague can continue work started by another member in a Slack thread. Direct conversations stay separate.

## Use cases
- Prepare a weekly income and expense summary.
- Check an order against return policies.
- Prioritize sales leads.
- Turn a proposal into a task plan.

## Pros
- Connections are set up once per team.
- External messages await approval by default.
- Teams can connect custom MCP servers.
- Includes skills for Word and Excel files.

## Cons
- Production deployment depends on Vercel services.
- The Docker trial lacks S3 file mounts.
- Model access requires separate configuration.
- Hosting multiple teams in one deployment requires a commercial license.

## Repo health
- Last commit: [2026-12-27](https://github.com/openwaka/openwaka/commit/6754b870e401b065fed8f6996b60f5f9045fc2bc) · Stars: **301** · Forks: 37 · Open issues/PRs: 30 · Latest release: [v2026.12.27-9](https://github.com/openwaka/openwaka/releases/tag/v2026.12.27-9) (2026-12-27)
- Assessment (2026-12-28): active. Docker and production differ in capabilities.

## Best practices
- **Scenario:** Support → **How to use:** Test return drafts with sample orders and retain send approval.
- **Scenario:** Finance → **How to use:** Reconcile weekly totals against an accounting export.
- **Scenario:** Pilot → **How to use:** Use two test accounts to verify direct chat and shared channel visibility.

## Alternatives
- **n8n** — for automations with predefined steps.
- **Slack Workflow Builder** — for simple request forms inside Slack.

## Verdict summary
- ✅ **Use:** If one team needs a chat assistant that works with shared documents.
- ❌ **Skip:** If production must run entirely on your own Docker host.
