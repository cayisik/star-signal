# tolaria — An AI-agent-ready desktop knowledge base app that versions Markdown files with Git

**Repo:** https://github.com/refactoringhq/tolaria · **Language:** TypeScript (+Rust/Tauri) · **License:** AGPL-3.0

## What does it do?
A desktop application (macOS, Windows, Linux) that stores your notes as plain Markdown files on disk. Every vault is a Git repository; commits, pushes, and history viewing are built into the app. With a block editor, wikilinks, a whiteboard, and a built-in MCP server, it works directly with AI agents such as Claude Code, Codex CLI, and Gemini CLI. Built by Refactoring.fm author Luca Rossi to manage his own 10,000+ note second brain, it requires no account or subscription.

## Use cases
- Personal second brain / note-taking system (journaling, research notes)
- Organizing company documentation as AI context
- Memory and procedure store for AI agents (OpenClaw/assistant memory)
- Git-based, diffable/reviewable knowledge base for developer teams
- Alternative editor for existing Obsidian vault users (format-compatible)

## Pros
- **Files-first + Git-first:** Notes are plain `.md` files; every vault is a Git repo. Even if you stop using the app, your data stays intact with zero lock-in.
- **Built-in Git client:** Commit/push and per-note history viewing without opening a terminal.
- **Strong AI integration:** Built-in MCP server; supports Claude Code, Codex CLI, Gemini CLI, OpenCode, and Pi — no plugins required.
- **Free, open-source, offline:** No account, no subscription, no cloud dependency; easy installation via Homebrew (macOS) and a signed Windows installer.
- **Modern editor:** Block editor, slash commands, wikilink autocomplete, whiteboard, PDF preview, and keyboard-first design.
- **Very active development:** Commits and releases ship almost daily.

## Cons
- **Assumes Git familiarity:** The concept of "managing my notes with Git" can filter out non-technical users at step one.
- **Young project (~8 months):** Not yet mature; reviews mention "rough edges" and minor bugs, and the AI integration still needs hardening.
- **Large-vault performance:** GitHub issues report startup taking ~16 seconds on 1.5k+ notes (#1021); optimization for 10k-note vaults is still ongoing.
- **No mobile:** No iOS/Android app; mobile access relies on third-party tools like Working Copy/GitJournal (weak experience).
- **Collaboration and ecosystem:** No real-time multi-user editing; lacks a massive plugin ecosystem like Obsidian. Contributions largely revolve around a single developer (Luca), creating bus-factor risk.
- **AGPL-3.0:** Licensing restriction for anyone looking to build a closed-source/hosted service on top of it. Folder management (drag-and-drop, file-explorer-style pane) and per-note git commits are also among open feature requests.

## Repo health
- **Live (2026-12-03):** Stars: **20,664** · Forks: **1,434** · Open issues/PRs: **67** · Last push: 2026-12-03 · Latest release: **v2026-11-29** (2026-11-29)
- Last commit: Oct 15, 2026 (today) · Stars: ~20.1k · Forks: ~1.4k · Open issues: 9 (+26 open PRs) · Latest release: v2026-10-13 (Oct 13, 2026, ~2 days ago) · Commits: 3,872
- Assessment: **active** — 20k stars in 8 months, daily commits, Codecov/Codacy/CodeScene quality integrations, regular releases.

## Best practices
- **Scenario:** Developer second brain + AI agent integration → **How to use:** Connect the vault to your own Git remote (GitHub/GitLab private repo); register the built-in MCP server with Claude Code/Codex CLI so agents can read and write notes directly.
- **Scenario:** Migrating from Obsidian → **How to use:** Open your Obsidian vault directly in Tolaria without moving it (compatible structure: Markdown + YAML frontmatter + wikilinks); alternate between both apps.
- **Scenario:** Performance with large note counts → **How to use:** Use sub-vaults to split vaults around 10k notes; before opening a GitHub issue, make sure you've upgraded to the latest release (weekly release notes include performance fixes).
- **Scenario:** AI agent memory → **How to use:** Add an `AGENTS.md` at the root of the vault; separate areas agents write to with a `"procedures/"` and `"memory/"` folder structure, and share git commits with teammates through native Git workflows.
- **Scenario:** Team documentation → **How to use:** Every doc change is reviewed like a Git PR; due to the "all-or-nothing commit" limitation, try to make related changes in a single batch (granular staging is not yet available).

## Alternatives
- **Obsidian** — If you want a plugin ecosystem, mobile apps, and maturity, and don't mind installing a plugin for Git.
- **Logseq** — If outline/block-based thinking and daily note workflows are your priority.
- **Notion / Obsidian + AI plugins** — If you want team collaboration and out-of-the-box cloud sync (trading off data ownership).
- **AppFlowy / Anytype** — If you want an open-source, local-first tool with a block-based "Notion alternative" interface.
- **Just VS Code + Foam/Git** — If you don't want a separate app and already cover Tolaria's editor/UX layer editorially.

## Verdict summary
- ✅ **Use:** You already work with Markdown + Git; you want to connect AI CLI agents to your notes; data ownership and offline use are critical to you; and you're looking for a fast, keyboard-first second brain on desktop.
- ❌ **Skip:** Mobile access and real-time team collaboration are mandatory; Git feels unfamiliar and you don't want to learn it; you expect a massive plugin ecosystem and mature stability; or the AGPL license conflicts with your business model.
