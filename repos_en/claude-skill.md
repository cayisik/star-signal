# claude-skill — Four MotionSites skills for scroll-driven product stories, venue tours and interactive 3D web pages

**Repo:** https://github.com/Motionsites-AI/claude-skill · **Language:** JavaScript, Markdown and Python · **License:** MIT with separate terms for Web Builder examples and media

## What does it do?

Imagine a coffee brand with two short videos of its roasting process, three photographs and a sales page. As visitors scroll down, green beans roast, the bag comes into view and an order button appears in the final scene. MotionSites tells a coding agent how to put that page together. It bundles the instructions behind example designs, JavaScript helpers that draw the imagery and a procedure for checking the result in a browser. Your agent writes the page code.

The choice between the four skills depends on what visitors should control. **Cinematic Scroll Websites** ties scroll position to time in a film. **Walk-In** plans the camera route and stops to make visitors feel as if they are walking through the door of a venue. **3D Website Builder** sets up a live Three.js scene so people can examine an object from different angles. **Web Builder** takes a short brief, selects a suitable example and adapts the typography and imagery to the brand. It can also prepare a detailed prompt for another tool such as Lovable or v0.

For the coffee example, you pass two clips and three stills to the `createFilm` function in `scrub.js`. The first photo shows the opening, the second marks the join between clips and the third shows the ending. Calling `film.draw(1.5)` takes you halfway through the second clip. This structure helps the copywriter too. You can tie the roasting profile to the first clip and the bag weight to the second. When a visitor scrolls back, the explanation can return to the previous step alongside the picture.

In Claude Code, run `/plugin marketplace add Motionsites-AI/claude-skill` followed by `/plugin install motionsites-web-builder@motionsites` to install all four skills together. On Claude desktop, upload the ZIP you want from the releases page and enable code execution. With Codex or Cursor, clone the repository and point the agent to the appropriate `SKILL.md` under `plugins/motionsites-web-builder/skills`. The output can be a single HTML file or part of an existing React, Next.js or Vite project.

## Use cases

- **Product launch.** Separate the components of a pair of headphones in sequence, explain each part alongside it and keep the purchase link accessible outside the scene throughout.
- **Hotel introduction.** Divide a shot that travels from the street through the lobby to the terrace into stops, showing the relevant room type or booking information at each point.
- **Artist portfolio.** In the Ghost Gallery example from Walk-In, visitors follow a curved corridor. You can build a similar exhibition from photographs of the works without filming a physical gallery.
- **Design review.** Capture the current homepage and have the agent build a new opening section with the same content. Compare how easily people can find the product name and the primary action in each version.

## Pros

- **The examples explain how to choose.** The Web Builder index describes the layout, interaction and scope of 16 designs. If you only need to change the first screen, you can avoid rebuilding an entire multi-section agency site.
- **Content can appear while the film loads.** The scroll helper draws the nearest still. If the browser lacks the WebCodecs interface needed to decode video frames, visitors can still follow the stages through photographs.
- **The 3D scene adapts to device speed.** When rendering stays slow, `stage.js` gradually reduces the pixel ratio. It stops drawing when the tab is hidden and adds a `no-3d` class to the page if WebGL fails to start.
- **Visual review is a concrete delivery step.** Web Builder asks the agent to open desktop and phone screenshots, fix the two weakest points and take another set. It also tells the agent to disclose when it could not perform the check.

## Cons

- **Footage quality determines the result.** A camera angle change between the end of one clip and the start of the next creates a visible jump while scrolling. The package is free, but matching shots, custom models, agent usage and video traffic can cost money.
- **There are external dependencies.** The `scrub.js` helper loads its MP4 parser from unpkg in a background worker. On a site that restricts external scripts, test this connection and check that clips can be read across domains.
- **The license has an important exception.** The [license text](https://github.com/Motionsites-AI/claude-skill/blob/325d8ba/LICENSE) excludes Web Builder’s `examples` and `media` folders and linked media from MIT coverage. You can use them with the skill to build client sites. You cannot redistribute or sell them as a prompt or media collection.
- **Installation depends on the parser.** When I read all four headers with Ruby YAML, only `walk-in/SKILL.md` failed on line three. A colon in the description can prevent strict readers from loading the skill. [PR #11](https://github.com/Motionsites-AI/claude-skill/pull/11) proposes quoting the description.

## Repo health

- **Data as of 2026-12-31:** Last commit: 2026-12-28 · Stars: **4,614** · Open issues: 3 · Latest release: [v3.2.0](https://github.com/Motionsites-AI/claude-skill/releases/tag/v3.2.0)
- Assessment: active. On December 31, 2026, three of the six open items reported by GitHub were pull requests. The latest release added the 3D skill with eight examples. The README advertises 39 designs. The four directories contain 10, 7, 8 and 16 examples respectively. Designs such as Moss Island appear in multiple directories, so the file total does not give a unique design count. I inspected the source code and YAML headers. I did not install the plugin in Claude or benchmark the example sites on devices.

## Best practices

- **Scenario:** The bag moves out of frame on mobile. → **How to use:** Change which horizontal point stays in view on narrow screens for each scene with the `focus` function. Check all three stills in portrait orientation. If the label is still cropped, try the `contain` option.
- **Scenario:** A customer opens the product page on an older phone. → **How to use:** Show the product photo and price in HTML first. Reveal the scene with the `is-3d` class after the first successful draw. Verify that the photo returns if graphics context is lost and that the order button still works.
- **Scenario:** The opening animation finishes late. → **How to use:** With Playwright and Chromium installed, run `python scripts/shoot.py index.html shots/ --wait 4` in the Web Builder directory. Supply the output directory explicitly. [PR #2](https://github.com/Motionsites-AI/claude-skill/pull/2) shows how the wait value can be mistaken for a directory name. Compare the screenshot at 350 milliseconds with the final frame and check the report for failed assets and horizontal overflow.

## Alternatives

- **[scroll-craft](https://starsignal.wintern.dev/en/repos/scroll-craft/)** — Choose it to design a distinct scroll interaction for each section of a long story.
- **[juliobsz-skills](https://starsignal.wintern.dev/en/repos/juliobsz-skills/)** — Choose it to develop a visual identity from a short brief and refine the whole site through browser-based scoring.

## Verdict summary

- ✅ **Use:** If you have visuals that tell the story of your product or venue and want visitors to explore it by scrolling or rotating an object.
- ❌ **Skip:** If visitors only need to find a price quickly or you plan to distribute the examples as your own media collection.
