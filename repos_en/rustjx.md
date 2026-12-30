# rustjx — Server-rendered React with a Rust backend

**Repo:** https://github.com/RustJX/rustjx · **Language:** Rust · **License:** MIT

## What does it do?
RustJX is a web framework where pages are written in React/TSX and data loading in Rust. It sends ready HTML on first load and React handles later navigation. The app can be published as one executable. It also has static page generation, redirects and experimental TypeScript API support.

When a page is requested, Rust gets data and React turns it into ready HTML. A browser shows the first content at once, while later links change only what is needed. With both sides in one project, you may not need a Node server and another API between them.

Two engines can run React on the server. V8 is described for busier sites and Boa for small ones. Pages that do not change per request can become HTML during the build and be served by the same program.

## Use cases
- Add a web panel to a Rust service.
- Build a product or documentation site visible to search engines.
- Publish an app as one file on a small server.
- Join a React interface with Rust data code.
- Make documentation pages static before release.
- Move old addresses without losing search visitors.
- Deliver an internal report to a customer's server as one file.

## Pros
- **Simple deployment:** a basic app needs no separate Node server.
- **Ready initial HTML:** content is visible before JavaScript loads.
- **A development loop:** `cargo rustjx dev` rebuilds and refreshes after changes.
- **Downloaded starter packages are verified;** the license is MIT.
- **Errors stay in the terminal:** broken TSX or Rust does not close the development command; fixing a file rebuilds in the same session.
- **Starting is short:** `cargo rustjx new my-app` prepares a page, styles and TypeScript settings with a fixed esbuild version.
- **Examples look practical:** Docker release, sign-in and an app joining Node with Rust live in separate folders.
- **Redirects keep details:** move an address while preserving query text, so campaign or search parameters are not lost.
- **The experimental API states limits:** docs list handler time, calls and features instead of claiming full browser support.

## Cons
- **You need two worlds:** Rust, React and TSX share a project.
- **A crash in data code does not return 500:** an open report shows the connection closing without a reply ([#129](https://github.com/RustJX/rustjx/issues/129)).
- **A Windows development problem:** rebuilding can fail while the server runs ([#128](https://github.com/RustJX/rustjx/issues/128)).
- **npm does not vanish:** additional React packages need separate installation.
- **Cloud commands are still planned;** RJX Cloud has an early access waitlist. The TypeScript API is experimental.
- **A TypeScript handler is not isolation:** docs say so clearly. Do not run code uploaded by users there.
- **Two compilers can confuse a fault:** renaming one field may show up in Rust, TSX or browser. Agree on shared types early.
- **One file does not solve everything:** user images, database and secrets stay outside and need their own update plan.
- **There are few shared guides:** plugins and hosting advice for Next.js may not work here.

## Repo health
- **Data as of 2026-12-30:** Stars: **374** · Forks: **30** · Open issues/PRs: **23** · Last commit: [2026-12-26](https://github.com/RustJX/rustjx/commit/b558ecf1038ef7c4748e66a3d54c21b7fe0c66ad) · Latest release: [v0.3.2](https://github.com/RustJX/rustjx/releases/tag/v0.3.2) (2026-12-22) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/RustJX/rustjx)
- Assessment (2026-12-30): **active, early release** — opened on December 6, 2026, with 0.3.2 released and last changed December 26. The documentation and reports were reviewed; no app was built.

## Best practices
- **Scenario:** First page → **How to use:** Disable JavaScript and check that product name and price appear in HTML.
- **Scenario:** Error handling → **How to use:** Return an error instead of using `panic!` in data loading and watch for empty replies at the proxy.
- **Scenario:** Release → **How to use:** Run the built file on a clean machine and test images, redirects and rollback.
- **Scenario:** Fit test → **How to use:** Write a small app with list, detail and error pages. See whether one teammate can change only Rust while another changes React.
- **Scenario:** Loading data → **How to use:** Prepare separate replies for timeout, no result and no permission. Do not assume a panic becomes a 500 page while #129 remains open.
- **Scenario:** Choosing an engine → **How to use:** Run one page for 100 requests with V8 and Boa. Record memory and slowest answer as well as the first.
- **Scenario:** Windows team → **How to use:** Change files three times while the server runs. Use WSL or wait for the open fix if rebuilds lock.
- **Scenario:** Adding packages → **How to use:** Check that a Node package works on the server. Load a chart needing `window` only in the browser.
- **Scenario:** Release → **How to use:** Keep old and new programs together. Test health, slow data and error pages before moving traffic, and return to the older file if needed.

## Alternatives
- **Next.js** — If a React team wants broader packages and hosting support.
- **Leptos** — If you will write the interface in Rust too.
- **Axum + simple HTML** — If a few pages do not need React.
- **Inertia.js** — If you want React screens in an existing server app without a separate API.
- **Dioxus** — If you want web and desktop interfaces written in Rust.

## Verdict summary
- ✅ **Use:** If you want Rust data and a React interface in one program and can accept a young framework changing.
- ❌ **Skip:** If you need trouble-free Windows development, a broad plugin ecosystem or a stable long-term API.
