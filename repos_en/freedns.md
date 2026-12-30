# freedns — Moderated subdomain registration under your own domain

**Repo:** https://github.com/freedns-my/freedns · **Language:** PHP · **License:** MIT

## What does it do?
freedns is a plain registry that lets you give out subdomains under your own domain. A user requests a name, you review it, and DNS records open after approval. Later changes by the user go into the same review queue. The interface follows the nic.eu.org style, without images or JavaScript, and runs on PHP with MySQL/MariaDB.

## Use cases
- Give free addresses to community or club members.
- Open names for student projects under a school domain.
- Manage several domains from one registry panel.
- Send approved records to Cloudflare automatically.
- Export records as BIND, CSV or JSON.

## Pros
- **Simple setup:** no framework, Composer or build; upload the files and open `install.php`.
- **Human approval at the center:** new names and record changes are reviewed in separate queues.
- **Abuse limits:** private IP addresses are refused, and there are rate limits, reserved names and an audit log.
- **Separate permissions:** a reviewer sees only the pages needed.
- **MIT licensed;** you can run your own copy without asking.

## Cons
- **No Turkish:** there are six languages but Turkish is not one, and the admin panel is English only.
- **Approval takes people:** the queue grows with demand, and abuse complaints reach you too.
- **No NS delegation:** users cannot point to their own name servers; records are limited to A, AAAA, CNAME and later TXT.
- **The domains are not on the Public Suffix List:** browsers may not fully separate cookies between subdomains.
- **Inconsistent documentation:** old notes on PHP version and license remain in the README; the current license file is MIT.
- **A misleading issue list:** most open items are automated invitation requests, not bugs.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,486** · Forks: **63** · Open issues/PRs: **239** · Last commit: [2026-12-28](https://github.com/freedns-my/freedns/commit/1d5e8ea5cef45f1269dc7eca7b60739f9c5316b1) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/freedns-my/freedns)
- Assessment (2026-12-30): **active** — opened on November 24, 2026, last changed December 28. Do not read the open item count as maintenance load. The documentation and license were reviewed; no server was installed.

## Best practices
- **Scenario:** Pilot → **How to use:** Use a separate test domain instead of your main one and try the whole approval flow with a few people.
- **Scenario:** Checking publication → **How to use:** Query the authoritative DNS server after approval; seeing "approved" in the panel is not enough.
- **Scenario:** Abuse → **How to use:** Write the rules, contact address and suspension time before opening, and add risky names to the list.
- **Scenario:** Security → **How to use:** Restrict the admin panel by IP, give a Cloudflare key only for the zone needed and practice restoring a backup.

## Alternatives
- **PowerDNS-Admin** — If you want an administrator DNS panel rather than community requests.
- **DNSControl** — If you will keep your own records as code in Git.
- **The Cloudflare dashboard** — If you only manage a few domains yourself.

## Verdict summary
- ✅ **Use:** If you hand out subdomains to a community and want a person to review every request.
- ❌ **Skip:** If you need instant registration, NS delegation, a Turkish interface, or a service that needs no upkeep.
