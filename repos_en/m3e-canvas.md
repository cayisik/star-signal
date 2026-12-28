# m3e-canvas — Browser-based sketching tool that draws Material 3 Expressive screens and converts them into AI coding prompts

**Repo:** https://github.com/lnkiai/m3e-canvas · **Language:** TypeScript · **License:** MIT

## What does it do?
m3e-canvas is an entirely browser-based sketchpad tool that lets you drag and drop real Material 3 Expressive components (buttons, FABs, cards, bottom sheets, pickers, etc.) to design mobile and desktop screens. You can link screens together to preview clickable flows, configure themes and color palettes in one place, and convert the entire design into a concise brief in your chosen language (Turkish not included; English, Japanese, Chinese, Korean) to paste into tools like Claude Code, Codex, Gemini CLI, or Cursor. With the optional MCP server, an agent can design the screens itself and return an openable link to you. No install, no account: open it at `lnkiai.github.io/m3e-canvas` or run locally with `npm install && npm run dev`.

## Use cases
- Putting a clear screen and flow brief in front of an agent when starting a new mobile/web app ("these 4 screens, with these transitions")
- Quickly experimenting with the Material 3 Expressive look (7 palettes, seed color, light/dark, 3 contrast levels, spring motion)
- Presenting an idea to stakeholders/your team with a clickable flow preview (share link or PNG screenshot)
- Having an agent like Claude Code or Codex design screens via MCP, then handing the same link back for it to implement the app
- Editing and saving prompts for the target platform (Android or web); importing/exporting projects as JSON

## Pros
- Zero friction: static Next.js export running in the browser; data stays locally in the browser (a localStorage-style project list), no server or account needed
- Real M3 Expressive parts: 30+ components, magnetic snapping, layers/groups, 4dp grid, alignment guides, and one-click "Tidy" layout
- Prompt generation at its core: serializes rows, overlaps, and alignments into text; supports Android/web targets with editable output
- Ready-made MCP integration and agent instructions (`agent.md`): connects via `npx -y m3e-canvas@latest setup`
- MIT license with no feature gating beyond sponsorship; 4-language UI, keyboard shortcuts, installable as a PWA
- Mature release: v1.0.0 shipped (November 23, 2026), with contribution guidelines and GitHub Discussions open

## Cons
- Intentionally not Figma/Stitch: no real design files, vector editing, or SVG export (open issue #447); output is strictly prompts and JSON
- No Turkish prompt output: only English, Japanese, Chinese, and Korean are supported; you have to translate manually for a Turkish brief
- Browser-bound storage: projects live only in that browser's storage; switching devices/browsers requires JSON export/import, and there is no real-time team collaboration
- Limited mobile editor: phones/tablets only get a single fixed screen and a button-only editor; the full experience requires a desktop browser
- AI assistant uses a BYOK ("bring your own key") model: OpenAI/Claude/Gemini/DeepSeek keys go directly from the browser to the provider; key management and data policies need separate evaluation in enterprise environments
- Tied strictly to the Material 3 Expressive ecosystem: the component library won't help projects targeting iOS or custom design systems

## Repo health
- **Data as of 2026-12-22:** Stars: **11,252** · Forks: **1,262** · Open issues/PRs: **9** · Last commit: **2026-11-25** · Latest release: **v1.0.0** (2026-11-23) · Last push: 2026-12-01 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-11-25, last push 2026-12-01 and latest release v1.0.0 (2026-11-23); 11.3k stars and 9 open issues/PRs, low maintenance load.

## Best practices
- **Greenfield MVP plan:** Open `lnkiai.github.io/m3e-canvas` → sketch 3–5 screens with components → wire click targets → test the flow in Preview → copy the Prompt, select Android/web target → paste into Claude Code/Codex. Compare the agent's output against the same screens.
- **Using the agent as designer:** Set up MCP (`npx -y m3e-canvas@latest setup`) → tell the agent "Draw 4 screens for a Pantry recipe app" → open the returned link in the browser, tweak it → pass the same link back to the agent and say "implement this design".
- **Theme consistency:** Pick one seed color + contrast level + corner style in the Theme tab and derive all components from it; include the theme note in the Prompt so generated code uses the same palette.
- **Backups:** At the end of every session, run Projects → Export all for a JSON backup; keep the JSON file alongside any "share link" since data lives in browser storage.
- **Prompt quality:** Edit the prompt before copying; fill in each component's behavior note ("this button adds to cart") so the agent doesn't guess. Keep brief length in mind when choosing a model.

## Alternatives
- **Google Stitch / Figma Make** — if you want more visual, ready-made UI generation and team collaboration (with cloud lock-in and account requirements)
- **Figma (with M3 kits)** — if real design files, developer handoff, and team collaboration are the primary needs
- **matraic/m3e** — recommended in this repo's own README; provides Material 3 Expressive as Lit web components + React bindings if you want to build directly in code rather than sketch
- **Beer CSS** — if you want Material Design 3 as a plain CSS framework
- **Excalidraw / tldraw** — if Material-specific components aren't needed and quick wireframes/flowcharts suffice
- **Hand-written prompt / Markdown spec** — if a dependency-free, purely text-based brief is enough

## Verdict summary
- ✅ **Use:** If you're describing a Material 3 (especially Expressive) Android/web app to an AI coding agent; if visually laying out screens and flows to turn into a prompt will speed up your workflow; if you want a lightweight, browser-based sketching tool with no setup or account required; if you want to involve an agent in the design process via MCP.
- ❌ **Skip:** If you're targeting a design system other than Material 3 or iOS; if Turkish prompt output is required (not among supported languages); if you need real-time team collaboration, version history, or vector/SVG export; if you expect full editing capabilities from a phone or tablet.
