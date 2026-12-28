# rustjx — Server-rendered React with a Rust backend

**Repo:** https://github.com/RustJX/rustjx · **Language:** Rust · **License:** MIT

## What does it do?
RustJX defines pages and layouts in TSX and loads data in Rust. The first request returns HTML and React handles subsequent navigation in the browser.

## Use cases
- Serve product pages with prices.
- Add an admin panel to Rust services.
- Build a documentation site with a shared layout.

## Pros
- The app can ship as a single executable.
- The CLI verifies starter package checksums.
- Development mode restarts the server and reloads pages on changes.

## Cons
- Requires both Rust and TSX skills.
- Initial setup downloads esbuild and React packages.
- Extra npm dependencies need separate installation.
- TypeScript API handlers are experimental.

## Repo health
- **Data as of 2026-12-28:** Stars: **364** · Forks: **29** · Open issues/PRs: **21** · Last commit: [2026-12-26](https://github.com/RustJX/rustjx/commit/b558ecf1038ef7c4748e66a3d54c21b7fe0c66ad) · Latest release: [v0.3.2](https://github.com/RustJX/rustjx/releases/tag/v0.3.2) (2026-12-22) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/RustJX/rustjx)
- Assessment (2026-12-28): Active. Retest experimental endpoints on upgrades.

## Best practices
- **Scenario:** Initial load → **How to use:** Check product name and price with JavaScript disabled.
- **Scenario:** Redirects → **How to use:** Verify query parameters survive redirects from old URLs.
- **Scenario:** Deployment → **How to use:** Run the binary in a clean target environment and check static assets.

## Alternatives
- **Next.js** — for TypeScript-centric teams.
- **Leptos** — to write the UI in Rust too.

## Verdict summary
- ✅ **Use:** If you want to ship Rust data loading and React pages in one binary.
- ❌ **Skip:** If your team supports only JavaScript tooling.
