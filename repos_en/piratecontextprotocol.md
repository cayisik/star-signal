# piratecontextprotocol — an open protocol connecting any web-enabled LLM (large language model) to anything you control through an ordinary HTTPS link

**Repo:** https://github.com/thom-heinrich/piratecontextprotocol · **Language:** Python · **License:** MIT

## What does it do?
Pirate Context Protocol (PCP) is an open protocol (protocol — rules of communication) that lets an AI agent (agent) use your applications through ordinary HTTPS links a browser or web tool can open. No plugin, SDK (software development kit) or vendor approval is needed: the first page shows what a link may read and change for you, and the agent proceeds with `NEXT` and `HELP`. The owner decides what each link permits and can revoke it at any time.

## Use cases
- Opening data/actions to a web chat: giving an LLM with a web tool read access and bounded write access through a link running on your account
- Connecting your own data to an agent: pick fields from a read-only JSON endpoint with the **Anything** adapter; the source is fetched again on each read
- Sharing a snapshot from an MCP (Model Context Protocol — the standard for connecting agents to tools) server: choose fields or whole columns and hand out a per-link copy
- Sharing files from your device: a read-only link, expiring within ten minutes while the tab stays open, for selected text or files
- Multi-node and service work: discovery, read-only federation and local service jobs through Liberation Protocol (LP) modules
- Trying it out: verify an agent's first write on test data in a free 60-minute temporary workspace, no registration needed

## Pros
- Universal client: the agent only needs a web tool that can open a link; no PCP plugin to install and no vendor approval — almost every AI tool can open a link
- Owner at the centre: the owner sets what a link permits, the server checks on every call, and a link can be revoked at any time; the first page lists the accessible data and actions
- Safety mechanisms on writes: atomic local batches, dry runs (trying without changing anything), version checks and receipts for retries
- Works alongside MCP: field-selected snapshots from an MCP server are shared over a link while MCP credentials stay with the owner; mappings chosen in the dashboard (**Applications → PCP → MCP**) can be saved and repeated
- Runnable on your own machine: `pcp cockpit` (8766) and `pcp serve` (8765) on Python 3.11+; Docker and deployment docs are ready, and the reference server supports PCP 0.5 Basic plus NBL 0.1
- Versioned and documented: v0.5.10 released December 24, with the specification, compatibility matrix, CHANGELOG and SECURITY file in the repo

## Cons
- Writes over GET are knowingly risky: PCP uses GET for writes, against HTTP safe-method semantics; a prefetch can trigger the first write even though replay protection stops a duplicate — the README warns about this explicitly
- A bearer link is authority: anyone who has the URL can use its permissions; sharing a link means sharing authority — for payments or deletions a leaked link is a direct risk
- A very new protocol: created December 20, 2026, at PCP 0.5; Liberation Protocol modules LP-03, LP-04 and LP-06 through LP-09 are still open, and the live MCP bridge is only proposed
- Transport limits: the default URL limit is 2,000 bytes; large data and complex parameters do not fit in a link, and results come back as HTML/Markdown — less machine-readable than MCP's JSON
- The temporary workspace is for tests only: the 60-minute demo wants test data, and for real data you must run your own server and secure remote access yourself
- Discovery depends on a browser-capable agent: if your agent cannot open or follow links, the protocol does not work; discovery depends on the agent following NEXT/HELP pages correctly

## Repo health
- **Data as of 2026-12-27:** Stars: **1149** · Forks: **74** · Open issues: **4** · Last commit: [2026-12-24](https://github.com/thom-heinrich/piratecontextprotocol/commit/602caa215fc3339ce30fd98349bfcbad197b378f) · Latest release: [v0.5.10](https://github.com/thom-heinrich/piratecontextprotocol/releases/tag/v0.5.10) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/thom-heinrich/piratecontextprotocol)
- Assessment (2026-12-27): **active** — created December 20, v0.5.10 released December 24 and 1,149 stars reached; but the protocol is at 0.5 and some LP modules are unfinished.

## Best practices
- **Scenario:** First try → **How to use:** Start with test data in the no-registration 60-minute temporary workspace, pick a permission level and paste the prompt into your chat; verify the agent's first write actually happened
- **Scenario:** A server on your own machine → **How to use:** Give a terminal-capable agent the prompt to set up a PCP server on localhost from https://pcp.cx/try, or run `pcp cockpit` yourself; defaults are local-only, read the remote-access docs separately
- **Scenario:** Connecting a JSON endpoint → **How to use:** Pick fields under **Applications → Anything**, knowing the source is fetched again on each read; keep the field selection narrow
- **Scenario:** Sharing MCP data → **How to use:** Do a trusted read under **Applications → PCP → MCP**, select fields and save the mapping; remember the link carries a snapshot, not a live MCP call
- **Scenario:** Link security → **How to use:** Treat a link as authority: create it narrow and short-lived, revoke links you will not use immediately, and count the GET-write/prefetch risk on sensitive actions

## Alternatives
- **MCP (Model Context Protocol)** — if you are a developer integrating tools/context into your own app and want JSON-RPC with schema-defined calls; handing authority to any link-opening agent is PCP's job
- **OpenAPI/REST + API key** — if a classic, well-known HTTP contract on your own server is enough; PCP's link discovery and revocable bearer-link model are absent there
- **ngrok / Cloudflare Tunnel** — if you only want to expose a local server to the internet; PCP adds the authority, discovery pages and action presentation layer
- **Automations like Zapier/Make** — if you connect ready-made apps without code; PCP is for agent-directed access (the agent itself follows and writes) over your own data

## Verdict summary
- ✅ **Use:** If you want to open read and bounded write access to your data to any web-enabled LLM over a single revocable link, with no plugin install — and you will use links narrowly and short-lived, treating them as authority.
- ❌ **Skip:** If you cannot accept the GET-write and prefetch risk where sharing a link means sharing authority (payments, permanent deletion); if you expect a finished protocol (live two-way MCP bridge, completed LP modules); or if your agent cannot open links at all.
