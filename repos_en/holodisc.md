# holodisc — Burn iridescent artwork onto optical discs

**Repo:** https://github.com/blosmo/holodisc · **Language:** Swift · **License:** Apache-2.0

## What does it do?
HoloDisc converts artwork into a pattern for the spiral track of a disc. The marks diffract white LED light. Tilting the disc changes the colors and apparent depth.

## Use cases
- Create a layered exhibition logo.
- Transfer line art to a CD.
- Compare diffraction across media.

## Pros
- Works with a conventional USB optical writer.
- Available on macOS, Windows and Linux.
- A calibration directory helps match settings to a disc batch.

## Cons
- Strongest depth requires single-layer 25 GB HTL BD-R.
- DVD gives softer relief. CD is limited to flat artwork.
- Track radii can vary between batches of the same brand.
- A failed BD-R trial costs a blank disc.

## Repo health
- **Data as of 2026-12-28:** Stars: **194** · Forks: **15** · Open issues/PRs: **10** · Last commit: [2026-12-28](https://github.com/blosmo/holodisc/commit/e6e3f777420de3d9be2eb6182a433d52602ae79f) · Latest release: [v2.3.7](https://github.com/blosmo/holodisc/releases/tag/v2.3.7) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/blosmo/holodisc)
- Assessment (2026-12-28): Active. Development continued after the latest release.

## Best practices
- **Scenario:** Buying media → **How to use:** Check the full hub code against the directory alongside the packaging logo.
- **Scenario:** Proofing → **How to use:** Test outlines on CD. Judge depth on a separate BD-R sample.
- **Scenario:** Exhibition → **How to use:** Check the piece under a white LED from likely viewing angles.

## Alternatives
- **LightScribe** — for monochrome labels on compatible legacy hardware.
- **Inkscape** — for vector artwork on a printed disc sleeve.

## Verdict summary
- ✅ **Use:** If you have a compatible writer and want physical art that changes with light.
- ❌ **Skip:** If printed colors must look the same from every angle.
