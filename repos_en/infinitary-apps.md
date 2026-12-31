# infinitary-apps — A desktop app for coordinating multiple AI agents

**Repo:** https://github.com/infinitary-labs/infinitary-apps · **Language:** TypeScript · **License:** MIT

## What does it do?
Infinitary is a desktop app for managing many AI agents through a single "first mate". You describe the work by typing or speaking; the coordinator plans it and gives each task to an agent in its own working copy. Results return as decision cards instead of long chats. It uses your own Claude, Codex, Grok or Copilot subscription, or an API key.

The app uses a ship story: a first mate plans while crewmates do separate tasks. The technical difference is that each task has its own Git working copy. Results contain test output, screenshots and decision risks as well as changed files. A project need not live on GitHub, and computers can connect over a private network.

This can reduce watching ten agents. Yet if the coordinator's plan is wrong, all ten may head in the wrong direction.

## Use cases
- Have several bugs in one project solved in parallel.
- Split research, code and testing among separate agents.
- See changes that need a decision together with their evidence.
- Schedule regular work and collect results on cards.
- Manage a powerful home computer from an iPhone.
- See evidence video from an agent testing an app inside a result card.
- Give slow research to a small model and the final decision to a stronger one.
- Judge a screen recording, repair test and remaining risk for one interface fault in one decision.

## Pros
- **One entry point:** no need to watch every agent session separately.
- **Separate working copies:** tasks do not directly overwrite each other's files.
- **It asks before merging:** the default setting waits for your approval.
- **Open choice of provider:** work goes straight to the provider under your account.
- **Desktop and phone support,** with MIT-licensed code.
- **Approval can change:** merge approval remains the default, while you choose how independent other work may be.
- **Evidence is not only text:** cards can carry tests, images and recordings, so you need not accept an agent's words about an interface fault.
- **Repeated choices can be remembered:** coding style or schedules can move to later work.
- **A source build sends no usage data:** the project clearly separates it from anonymous events in a packaged app.
- **It can join different computers:** add Mac, Linux and Windows over your private network. Choosing where work runs is more flexible than loading one laptop.

## Cons
- **Parallel agents can be costly:** each task uses your subscription quota or API balance.
- **A card does not replace code review:** the "no diffs" approach can leave subtle errors behind a summary.
- **Windows is experimental:** only x64 Windows 11, with an unsigned installer that shows two warnings.
- **The computer must stay on:** the coordinator stops when the machine sleeps.
- **Usage data is sent by default:** turn it off under Settings → General → Sharing; the first daily update check is still counted without an ID.
- **No Turkish README or interface is listed.**
- **Status can be unreliable:** cards have said "waiting for you" while an agent still worked (#3633). Check the actual session beside the card.
- **"No diffs" does not remove responsibility:** correct screenshots do not check migration, security or error paths in code.
- **The phone does not do the work:** if the running computer sleeps, closes or loses its network, coordinator and tasks may stop.
- **Many features complicate a first use:** research, scheduling, memory and voice share one app. Enabling all on day one makes it hard to tell a planning error from an agent or app fault.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,124** · Forks: **482** · Open issues/PRs: **1732** · Last commit: [2026-12-30](https://github.com/infinitary-labs/infinitary-apps/commit/80fc388efecb3701b57df46b35603885c48a28dc) · Latest release: [v0.8.23](https://github.com/infinitary-labs/infinitary-apps/releases/tag/v0.8.23) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/infinitary-labs/infinitary-apps)
- Assessment (2026-12-30): **very active** — opened on November 19, 2026, with many items opened each day. The pace is high, but bugs in card and task states are also frequent. The documentation was reviewed; the app was not installed.

## Best practices
- **Scenario:** First job → **How to use:** Give two small tasks in a harmless repo and check spending and the branch differences produced.
- **Scenario:** Fixing a bug → **How to use:** Ask for a test that shows the bug first. Before approving the card, look at the same test and the real file diff yourself.
- **Scenario:** Cost → **How to use:** Limit parallel tasks and assign cheaper models to simple work.
- **Scenario:** Privacy → **How to use:** Turn off Sharing at first launch and note which project goes to which provider.
- **Scenario:** Access limit → **How to use:** In the first week allow reading and local branch changes only. Require separate approval for messages, production settings and merging main.
- **Scenario:** Splitting work → **How to use:** Do not give three parallel tasks the same file. Choose two clear jobs, then join shared files in one final task.
- **Scenario:** Approving a card → **How to use:** See the command and link below "tests passed". For critical work, run the new test on old code and confirm it truly fails.
- **Scenario:** Managing memory → **How to use:** Separate personal preferences from project rules. Review them monthly so an old project decision does not spread to all work.
- **Scenario:** Recovery → **How to use:** Close and reopen the app during a task. Check that branch, agent session and card return to the same job before starting long automation.

## Alternatives

- **[cindy](https://star-signal.winternai.workers.dev/en/repos/cindy/)** — Open-source desktop and mobile client for Claude Code, Codex and Pi.
- **[t3code](https://star-signal.winternai.workers.dev/en/repos/t3code/)** — control panel to manage coding agents like Claude Code / Codex from a single UI on any device.
- **[orca](https://star-signal.winternai.workers.dev/en/repos/orca/)** — An open-source agent IDE for running and managing multiple coding agents in parallel.

## Verdict summary
- ✅ **Use:** If you want to gather many agent tasks in one place and step in only at decision points.
- ❌ **Skip:** If your quota is limited, you want to see every line as it happens, or you need stable Windows support.
