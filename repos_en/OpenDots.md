# OpenDots — Open-source skeleton for always-on AI coworkers with their own computers

**Repo:** https://github.com/CopilotKit/OpenDots · **Language:** TypeScript · **License:** MIT

## What does it do?
OpenDots is an application skeleton (template) released by CopilotKit as an open-source counterpart to OpenAI's "Dots" product. It lets you create AI agents called "Dots", each with its own role, permissions, and containerized computer; agents generate document pages (Spaces/Pages) and can connect to voice calls and Slack. It is not meant to be a finished product: it is a starting point you clone, run on your own infrastructure, and build your own workflows on top of.

## Use cases
- Personal "AI workspace": specialist agents that research, take notes, and draft pages.
- Human-in-the-loop content generation: show draft → approve → save to page workflow.
- Isolated containerized computer per agent for tasks requiring web browsing + files + terminal.
- Voice assistant experiments: delegating work in the background to a separate "compute agent" while talking over WebRTC.
- Invoking an agent via @mention inside Slack and continuing in the thread.
- Reference codebase for learning agent UI architecture with AG-UI / CopilotKit.

## Pros
- **MIT license**, full source access; UI, tools, and permission model are completely customizable.
- **Real approval flows**: MCP write tools and page saving pause in chat with an "Approve & run / Approve & save" card and will not execute without approval.
- **Per-agent isolation**: Separate browser profile, `/workspace`, and shell for each Dot via OpenBot; separate credentials are generated per agent.
- **Modern, familiar stack**: React + Vite + TipTap editor, TanStack AI, CopilotKit Runtime, Hono; spins up in 5 commands on Node 24.
- **Honest documentation**: The README explicitly documents which features are verified against live services and which only locally (Slack and voice delegation are still unverified).
- **Testing setup included**: 344 Vitest tests, CI, Dockerfile, and compose files; 24 contributors, fast PR velocity.

## Cons
- **Not "fully self-hosted"**: Chats require CopilotKit Intelligence. The free plan writes chat content to CopilotKit's cloud; true self-hosting requires a Team ($100/seat/month) or Enterprise license. Local Docker evaluation is limited to macOS + an account + a 30-day license.
- **Alpha and single-user**: No collaborative editing, invites, file uploads, multi-user identity, or agent-to-agent group conversations. Not directly usable for teams.
- **Long setup chain**: Intelligence + model for chat, OpenBot services for computer use, a separate provider for voice, Channels integration for Slack, Composio for apps. Each adds separate credentials and failure points.
- **Security debt**: Independent reviews reported 13 `npm audit` vulnerabilities (2 critical, 4 high); additionally, scheduled background jobs run in the app process rather than inside a container.
- **Platform and maturity**: `npm run dev` has issues on Windows (POSIX-specific scripts), no releases/tags, 3-week-old repo. The star count is hype-driven and does not reflect code maturity.
- **Weak call experience**: Outputs requested during a voice call don't arrive mid-call; progress isn't visible, and results land afterward.

## Repo health
- **Live (2026-12-03):** Stars: **6,862** · Forks: **1,005** · Open issues/PRs: **80** · Last push: 2026-11-30 · Latest release: none
- Last commit: October 15, 2026 · Stars: 5,806 · Open issues: 28 (82 including PRs) · Latest release: none (package.json 0.1.0, alpha)
- Assessment: **active** — created September 29, 2026, 63 commits, 24 contributors, 54 open PRs; however, versioning and maturity are not there yet.

## Best practices
- **Scenario:** Personal research assistant where data must not leave your infra → **How to use:** Plan for a Team self-hosted license and your own Kubernetes/Postgres/Redis setup first; do not open chats with sensitive content on the free cloud plan.
- **Scenario:** Agent needs internet access and to produce files → **How to use:** Build OpenBot services per `docs/COMPUTERS.md`, start with `COMPUTER_RUNTIME=runsc` (gVisor), and grant only the required browser/file/shell permissions per Dot.
- **Scenario:** Touching real accounts like email/calendar → **How to use:** Enable Composio with a test account and read-only tools first; keep write tools gated behind approval cards, and pin `OWNER_ID`.
- **Scenario:** Scheduled tasks (every morning briefing) → **How to use:** Keep a scheduled Dot's permissions even narrower than the container's; do not auto-retry runs stuck in "Interrupted"—review generated pages/files first.
- **Scenario:** Looking for a foundation for your own product → **How to use:** Fork the repo and extract only the AG-UI chat layer + approval cards; replace the Intelligence dependency with your own thread store (examples like `InMemoryAgentRunner` exist in the runtime), otherwise licensing costs get baked into your product.

## Alternatives
- **OpenAI Dots** — Closed, but maintained with a polished call experience; if you want fast results and don't need model flexibility.
- **OpenBot / OpenMuse (CopilotKit)** — If you only want an isolated agent computer or persistent background jobs without carrying OpenDots' entire document layer.
- **CopilotKit + AG-UI from scratch** — If you're building your own product; building your own architecture directly is cleaner than ripping out the template's single-user assumptions.
- **LangGraph / CrewAI + custom UI** — If multi-agent orchestration and owning your persistence layer are the priority.

## Verdict summary
- ✅ **Use it if:** You're prototyping a single-user, self-hosted agent workspace with approval gates and computer access; want to learn the AG-UI/CopilotKit architecture or borrow parts of its codebase; and the CopilotKit Intelligence licensing model works for you.
- ❌ **Skip it if:** You need a multi-user team product, free and fully independent self-hosting, file uploads/collaborative editing, or a production SLA; or if you just want a "working demo" without setting up infrastructure.
