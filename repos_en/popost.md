# popost — An agent skill that turns social links into editable video and image projects

**Repo:** https://github.com/PopostAI/popost · **Language:** TypeScript · **License:** Popost License (Apache 2.0 with additional commercial terms)

## What does it do?
Popost is an agent skill and command line tool that works out the structure of a video or image post from a social media link and rebuilds it with your topic, copy and visuals. You give the agent the link and a short brief; it studies the reference, creates your version and delivers an editable project along with the finished file. Image posts open in a canvas editor and videos in Studio. Text, layers and timeline stay as code, so a small fix does not mean regenerating everything.

The flow has three parts. You install the skill with one command (`npm install -g popost && popost install`), then paste the reference link and a short brief into your agent. The agent checks the environment, takes the reference apart and rebuilds pieces such as narration, captions and scene length around your topic. Two README examples show the cost well: a motion graphics explainer needs no model fee, while a video with a talking presenter always needs a video model.

## Use cases
- Rebuild the rhythm and scene order of a promo video you like with your own product.
- Adapt an Instagram, TikTok, LinkedIn or X carousel with your own copy and visuals.
- Prepare motion-graphic explainers without a video model.
- Try different openings for the same ad without changing the other scenes.
- Start from one of more than 200 templates when you have no reference.
- Export the video to CapCut/Jianying and keep editing there.
- Collect links you like in "My Inspirations" for later work.
- Produce the same content again with narration and captions in another language.

## Pros
- **Reads many sources:** 14 platforms are listed, including TikTok, Instagram, YouTube, X, Threads, LinkedIn, Reddit and Bilibili; local videos and screenshots work too.
- **The result stays editable:** a project file remains next to the MP4, PNG, JPG and HTML output.
- **Works with many agents:** the installer finds more than 20 agents such as Codex, Claude Code, Cursor and Gemini CLI by itself.
- **Free choice of model:** use your own API key, the model in your agent, or Popost's paid hosted models.
- **Local work without an account:** the README says local editing and export do not need one.
- **What you make is yours:** the license puts no conditions on commercial use of outputs.
- **Seven video types have examples:** presenter, ad, product promo, motion design, shoppable video, animation and explainer each show reference, result and brief together.
- **Setup continues if your agent is not recognized:** the skill goes into the shared `~/.agents/skills` folder, and `--dir` selects another one.

## Cons
- **Not fully open source:** there are terms on top of Apache 2.0. Offering Popost to outside customers as a hosted service, or selling it, needs written permission from CLIPCAT AI LTD, and the name and logo in the interface cannot be removed.
- **Only the tool itself is "free":** the agent and the image, video and voice models are billed separately. Work such as presenter videos always needs a video model.
- **Copyright risk is yours:** closely copying someone's post can raise copyright, trademark and likeness issues. The README leaves responsibility for reference material to the user.
- **Not everything is a layer:** a face or packaging text baked into the picture has to be regenerated.
- **Link reading is not guaranteed:** the content must be public and the parser must be working. Hosted parsing may ask for an account.
- **It updates itself:** a standard npm install fetches new versions in the background; set `POPOST_NO_AUTO_UPDATE=1` if you do not want that.
- **Open bug:** [#56](https://github.com/PopostAI/popost/issues/56) reports that a malformed price reply could hang the command line; the fix is waiting in PR #57.
- **The environment needs preparation:** video requires FFmpeg and Chrome, and an old Node version stops setup early.
- **Examples are a chosen showcase:** nobody measured whether your topic gets the same quality, and no failure rate is given.

## Repo health
- **Data as of 2026-12-30:** Stars: **13,468** · Forks: **873** · Open issues/PRs: **4** · Last commit: [2026-12-29](https://github.com/PopostAI/popost/commit/bc72d2a579e2e2ca436210b9b468f92e12d8a1bf) · Latest release: [readme-media-20261214](https://github.com/PopostAI/popost/releases/tag/readme-media-20261214) (2026-12-13) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/PopostAI/popost)
- Assessment (2026-12-30): **active** — opened on November 19, 2026 and changing daily, with few open items. The latest "release" only carries README media; code versions come from npm. The documentation and code reports were reviewed; no video was produced as a test.

## Best practices
- **Scenario:** First try → **How to use:** Prepare Node.js 20.19+ or 22.12+, ffmpeg and Chrome. Start with a motion-graphic example that needs no video model, so you see the workflow without paying.
- **Scenario:** Budget control → **How to use:** Ask the agent for a single scene and a cost estimate before producing the whole film; for a long reference, rebuild only the first 20 seconds.
- **Scenario:** Translation → **How to use:** Check the longest headline on the narrowest card first, then export every language from the same project.
- **Scenario:** Brand work → **How to use:** Take only the structure and pace from the reference; replace characters, music, logos and copy with material you have rights to.
- **Scenario:** Agency use → **How to use:** Delivering finished files to clients is allowed. If you will open separate workspaces for clients, get a commercial license first.
- **Scenario:** Product promo → **How to use:** Give your own product photos beside the reference link, or the agent may invent the product. Zoom into logos and packaging text in the first result.

## Alternatives
- **video-shotcraft** — If you want a promo film from real screenshots of your product rather than a remake.
- **hypit** — If you want to turn viral videos into word-anchored, rerunnable workflows.
- **Remotion** — If you will write the whole video yourself in React code.
- **Canva** — If you want to design cards by hand without an agent or command line.
- **hyperframes** — If you will build your own scenes in HTML instead of copying a reference.

## Verdict summary
- ✅ **Use:** If you want to adapt a post format you like to your own content quickly and keep editing the result as code and layers.
- ❌ **Skip:** If you will offer Popost to customers as a service, do not want to pay for models, or are looking for a fully original visual language.
