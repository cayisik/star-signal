# rustjx — Server-rendered React with a Rust backend

**Repo:** https://github.com/RustJX/rustjx · **Language:** Rust · **License:** MIT

## What does it do?
RustJX is a web framework where pages are written in React/TSX and data loading in Rust. It sends ready HTML on first load and React handles later navigation. The app can be published as one executable. It also has static page generation, redirects and experimental TypeScript API support.

## Use cases
- Add a web panel to a Rust service.
- Build a product or documentation site visible to search engines.
- Publish an app as one file on a small server.
- Join a React interface with Rust data code.

## Pros
- **Simple deployment:** a basic app needs no separate Node server.
- **Ready initial HTML:** content is visible before JavaScript loads.
- **A development loop:** `cargo rustjx dev` rebuilds and refreshes after changes.
- **Downloaded starter packages are verified;** the license is MIT.

## Cons
- **You need two worlds:** Rust, React and TSX share a project.
- **A crash in data code does not return 500:** an open report shows the connection closing without a reply ([#129](https://github.com/RustJX/rustjx/issues/129)).
- **A Windows development problem:** rebuilding can fail while the server runs ([#128](https://github.com/RustJX/rustjx/issues/128)).
- **npm does not vanish:** additional React packages need separate installation.
- **Cloud commands are still planned;** RJX Cloud has an early access waitlist. The TypeScript API is experimental.

## Repo health
- **Data as of 2026-12-30:** Stars: **374** · Forks: **30** · Open issues/PRs: **23** · Last commit: [2026-12-26](https://github.com/RustJX/rustjx/commit/b558ecf1038ef7c4748e66a3d54c21b7fe0c66ad) · Latest release: [v0.3.2](https://github.com/RustJX/rustjx/releases/tag/v0.3.2) (2026-12-22) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/RustJX/rustjx)
- Assessment (2026-12-30): **active, early release** — opened on December 6, 2026, with 0.3.2 released and last changed December 26. The documentation and reports were reviewed; no app was built.

## Best practices
- **Scenario:** First page → **How to use:** Disable JavaScript and check that product name and price appear in HTML.
- **Scenario:** Error handling → **How to use:** Return an error instead of using `panic!` in data loading and watch for empty replies at the proxy.
- **Scenario:** Release → **How to use:** Run the built file on a clean machine and test images, redirects and rollback.

## Alternatives
- **Next.js** — If a React team wants broader packages and hosting support.
- **Leptos** — If you will write the interface in Rust too.
- **Axum + simple HTML** — If a few pages do not need React.

## Verdict summary
- ✅ **Use:** If you want Rust data and a React interface in one program and can accept a young framework changing.
- ❌ **Skip:** If you need trouble-free Windows development, a broad plugin ecosystem or a stable long-term API.
