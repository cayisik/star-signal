# notchling — Mac desktop assistant that tracks coding sessions above your workspace

**Repo:** https://github.com/Souravdey777/notchling · **Language:** TypeScript · **License:** MIT

## What does it do?
Notchling is a small assistant named Bob who lives in the notch at the top of a Mac screen. He watches coding sessions such as Claude Code, Codex and Cursor and tells you when one needs an answer. You can talk to him, dictate where the cursor is or have him do simple Mac jobs. He uses Claude, Gemini or a local model.

Watching agents and using your computer are separate. A Claude Code card uses hooks; other agents are found from running processes. The Hands feature controls Mac mouse and keyboard. If you only want cards, begin without its broad permissions.

Speech becomes text locally. Claude, Gemini, Ollama or LM Studio then answer. Even with a local model, `~/.bob/app.log` and session details stay on your computer, so hide private project names when showing the app.

## Use cases
- Notice that an agent is waiting for you.
- Dictate an email draft.
- See alerts for open PRs and failed tests.
- Watch music, a focus timer and meetings from the notch.
- Notice that a remote Claude session needs an answer.
- Hold a PR card until you review its code.
- Speak a short sentence into the correct app.

## Pros
- **State at a glance:** finished work stays on a card until seen.
- **Simple jobs need no model:** locking, dark mode and music use no API.
- **Speech becomes text locally;** cleanup can also use a local model.
- **It asks before risky work;** the license is MIT.
- **Important cards rise:** with several projects, one waiting for an answer comes before finished work, reducing terminal checks.
- **Approval has time:** no response for two minutes means Cancel, so a request does not remain open after someone leaves.
- **Files are named:** the README gives the log and build locations, making later faults easier to inspect.
- **Local dictation is possible:** chat and cleanup can stay on the Mac with Ollama or LM Studio.
- **Cards can be controlled:** color, PR and test status may share a view, while closing cards limits distraction.

## Cons
- **Approval gaps are reported:** an old "Allow" may affect a later action and some open actions are not asked about ([#45](https://github.com/Souravdey777/notchling/issues/45)).
- **Only macOS is ready on main;** Windows and Linux work is in PRs.
- **Agents do not give equal detail:** Claude Code uses hooks, others are found by scanning processes.
- **Not notarized by Apple:** expect a warning at first launch. It needs broad screen and accessibility permissions.
- **Text and screen context may reach a cloud provider;** an API key is needed instead of a Claude subscription.
- **Process scans are not exact:** a renamed or remote agent may disappear from its card. Check the real terminal.
- **Hooks change settings:** save Claude settings before setup; removing Bob without seeing its hook may leave a bad command behind.
- **Allow may mean the wrong action:** #45 reports old approval affecting a later request that did not match its visible text.
- **Constant notices may tire you:** one agent may not need a notch app, and it can compete with other tools using that space.

## Repo health
- **Data as of 2026-12-30:** Stars: **350** · Forks: **49** · Open issues/PRs: **14** · Last commit: [2026-12-28](https://github.com/Souravdey777/notchling/commit/a06e9d722bd05a4d155b530b2b438a853e1d133b) · Latest release: [v0.0.5](https://github.com/Souravdey777/notchling/releases/tag/v0.0.5) (2026-12-23) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Souravdey777/notchling)
- Assessment (2026-12-30): **active** — opened on December 16, 2026, with 0.0.5 released and last changed December 28. The documentation and items were reviewed; it was not installed.

## Best practices
- **Scenario:** Watching only → **How to use:** Enable agent cards first and do not grant "hands" permissions.
- **Scenario:** Dictation → **How to use:** Try your language with local speech and Ollama in an empty document before email.
- **Scenario:** Computer control → **How to use:** Until #45 closes, avoid deletion, sending or payment, and check the approval button twice.
- **Scenario:** First trial → **How to use:** Ask Claude a question in a repo without customer names. When the card appears, confirm its agent, project and question in the real session.
- **Scenario:** Card limits → **How to use:** Keep only questions and failed tests. Add music and calendar later so useful warnings do not disappear.
- **Scenario:** Local speech → **How to use:** Read three sentences in quiet and noisy rooms. Check names and punctuation by hand.
- **Scenario:** Hands → **How to use:** Ask for reversible text selection first. Do not let it send anything until changing the window makes it ask again.
- **Scenario:** Updating → **How to use:** Read waiting download changes such as #47. Compare a new `app.log`; close permissions and return to the old version if needed.
- **Scenario:** Removing → **How to use:** Remove Claude hooks before dragging the app to Trash. Clear screen and accessibility permissions separately in System Settings.

## Alternatives
- **herdr** — If you want to manage agents in terminal panes.
- **benson** — If controlling a computer by voice is the main goal.
- **macOS Dictation** — If you will only turn speech into text.
- **claude-squad** — If you want to manage several coding agent sessions only in the terminal.
- **Slack** — If agent questions should go to a team channel rather than one person's notch.

## Verdict summary
- ✅ **Use:** If you want to keep several coding agents visible on a Mac and try simple voice help.
- ❌ **Skip:** If you need reliable critical approvals, another operating system or a company-signed app.
