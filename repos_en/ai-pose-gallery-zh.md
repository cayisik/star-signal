# ai-pose-gallery-zh — Resource that translates pose, outfit, and portrait reference galleries into Chinese and pairs them with a ComfyUI plugin and AI image generation workbench

**Repo:** https://github.com/anhao/ai-pose-gallery-zh · **Language:** TypeScript · **License:** MIT

## What does it do?
A reference library that consolidates three separate Japanese AI drawing reference sites (ギア / @giaaibusi's pose, outfit, and portrait galleries) into a single repo and translates all metadata into Chinese. On top of it, it adds a React-based "AI character studio": pick portrait + outfit + pose (white mannequin or depth map) to generate an 1800×1200 reference collage and send it directly to Gemini, OpenAI GPT Image, Qwen, Doubao, PixAI, or local ComfyUI. The repo is also a ComfyUI custom node plugin: once cloned into `custom_nodes`, 4 nodes and a 6,162-entry image picker appear on the ComfyUI canvas. Online demo: ai-pose-gallery.anhao.app.

## Use cases
- Solving the "can't describe the pose" problem in AI character/illustration generation: pick a pose group (288 groups, 1,439 images, 5 angles) as a reference
- Feeding 1,439 white mannequins and 1-to-1 matching depth maps into ControlNet Depth; one-click mannequin/depth toggle
- Combining portrait + outfit + pose via a single "recipe" node in a ComfyUI workflow to get automatic Chinese/English prompts
- Running quick test generations from the web studio with your own API key (BYOK); results are stored in browser IndexedDB
- Pointing agents like Claude Code to the 9 SKILL.md files under `skills/` to automate reference lookup
- Replacing Japanese tags with Chinese equivalents for teams writing Chinese prompts or learning Chinese

## Pros
- Real data and real engineering: 288 pose groups / 1,439 pose entries, 1,407 realistic outfits, 57 historical Chinese outfits (227 angles), 1,499 portraits; 6,162 entries total, ~6,011 unique images (plus 1,320 anime + 440 CharaDB outfits as metadata only, with images loaded live from the source site)
- Depth map support: 1,439 depth images matching poses 1-to-1; `use_depth` toggle in both the web app and ComfyUI nodes
- 4 usage modes in one repo: static gallery, web studio, ComfyUI plugin, Agent Skills; 5 cloud APIs + ComfyUI + PixAI integration
- Multilingual UI (Chinese default, English, ไทย); SFW safe mode enabled by default
- Active development and MIT code: opened October 27, 2026, ~109 commits since; batch generation/pause on December 15, PR merges on December 19; 5 test files via `pnpm test`
- Free and usable offline: can be served on Cloudflare Workers/Pages or completely locally as static files

## Cons
- Copyright sits outside the code: MIT covers only `src/`, `comfyui_plugin/`, and `scripts/`; `img/`, `thumbs/`, and `data/` belong to original author ギア and the source site prohibits image redistribution. The repo states this explicitly; commercial use is risky, and open issue #47 is still awaiting a response on permission
- Misleading counts: the README's "12,022 local high-resolution images" is actually 6,011 originals + 6,011 thumbnails; independent reviews found discrepancies in README figures (image counts, translation dictionary line counts)
- Heavy repo: ~1.1 GB, ~11,600 files; even a `--depth 1` clone takes a while, the GitHub web UI struggles, and it nears Cloudflare's 20,000-file limit
- New API fragility: early versions had reported parameter errors on Qwen/Doubao endpoints; open issues include "Failed to Fetch" / CORS on mobile, previews failing to load, and ComfyUI workflow compatibility errors
- Security: `/api/proxy` was initially an open redirect proxy (#26); the author stated they added a domain allowlist, though the issue remains open. Narrow the proxy scope if self-hosting the server side
- NSFW content: includes 18+ mannequin poses and lingerie/sexy outfit references; even with safe mode enabled by default, unsuitable for corporate/shared environments. Data tags are also mostly Chinese; search is limited if you don't know Chinese
- Bleeding-edge stack (React 19.3, TypeScript 7, Vite 8) and primary-author-heavy contributions (top contributor has 58 commits); no releases/tags

## Repo health
- **Live (2026-12-21):** Stars: **10,818** · Forks: **2,797** · Open issues: **16** (+3 open PRs) · Last commit: December 19, 2026 · Latest release: **none** (no releases/tags; package.json v2.0.0)
- Assessment: **active** — opened October 27, 2026, ~10.8K stars and ~109 commits in ~2 months; PR merges continued into the past week. Note: fork-to-star ratio is ~26%, which according to reviews includes backup forks and does not reflect actual developer count.

## Best practices
- **First trial (no setup):** Open the online demo first, pick pose/outfit/portrait, and download the 1800×1200 collage; check how closely the model follows the reference. No need to clone the code.
- **Selective in ComfyUI:** `git clone --depth 1` the repo as `custom_nodes/ai-pose-gallery-zh`; restart, right-click → "AI角色三合一参考图集" → `CharacterRecipeNode`. Enable `use_depth` on the pose node and wire it into ControlNet Depth; if an outfit name doesn't match its image, go by the image (the README's own warning).
- **Local ComfyUI from the web studio:** Launch ComfyUI with `--enable-cors-header "*"`; otherwise the browser hits CORS. If you get errors, inspect the response in the browser's Network tab—this is the most common question in issues.
- **API keys and cost:** Keys stay in the browser, but ChatGPT Plus / Google AI Pro subscriptions do not cover API usage. For a few quick tests, downloading the collage and using it in your own tool is cheaper.
- **Corporate/copyright:** If deploying, read the original site's (pose/costume/portrait.pages.dev) redistribution ban; restrict `PROXY_ALLOWED_ORIGINS` on your own server and do not publicly host the 1.1 GB image archive.

## Alternatives
- **Original Japanese sites (ギア / @giaaibusi)** — if you don't want to rely on translations and want the most up-to-date, copyright-primary source
- **CharaDB (たき AI)** — if you only need anime outfit references and want to search all 440 sets by tag
- **artokun/ComfyUI_PoseGenerator** — the community's standalone ComfyUI port; if you only want the ComfyUI node without pulling the 1.1 GB repo (linked in #47)
- **ControlNet OpenPose / DWPose or 3D pose tools (Magic Poser, DesignDoll)** — if you want to pose angles yourself and generate free of copyright constraints
- **Civitai / local reference boards (PureRef)** — if you want to curate references to your own taste

## Verdict summary
- ✅ **Use:** You're an individual creator in AI character/illustration generation who wants separate control over pose, outfit, and portrait; you already have a ComfyUI + ControlNet Depth workflow and want to plug in a large, ready-made Chinese-labeled reference library; and downloading ~1.1 GB and accepting the licensing risk isn't an issue for you.
- ❌ **Skip:** You need licensing guarantees for a commercial product/distribution (images are outside MIT, redistribution is prohibited); you'd be placing a repo containing 18+ content on a corporate or shared machine; disk/bandwidth is limited or you only want a lightweight ComfyUI node (look at the standalone port); or you expect generation quality from the tool itself (this is a reference + prompt helper, not a model).
