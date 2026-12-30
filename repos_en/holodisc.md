# holodisc — Burn iridescent artwork onto optical discs

**Repo:** https://github.com/blosmo/holodisc · **Language:** Swift · **License:** Apache-2.0

## What does it do?
HoloDisc is a desktop app for macOS, Windows and Linux that tries to write patterns visible in light onto a blank optical disc. It turns an image into data tracks and writes them with a USB burner. The result is not a true floating hologram; it is a diffraction pattern that appears at certain light angles.

A disc stores data on a spiral. Tiny repeats in that track split light into colors. HoloDisc places data patterns where an image should shine. This needs an exact starting radius and burner behavior; a small shift may spread the picture across the disc.

Different patterns for each eye can suggest depth. It is not a three-dimensional object floating in space. Single-layer BD-R HTL is advised for the sharpest result; DVD is softer and CD suits flat lines.

## Use cases
- Write a logo or simple drawing on a disc.
- Show light diffraction in class.
- Try an optical object for an exhibit.
- Compare burners and disc types.
- Prepare a short series of light discs for event guests.
- Compare color separation on BD-R and DVD.
- Share measurements for a drive and disc family.

## Pros
- **Uses ordinary hardware:** a compatible USB Blu-ray burner may be enough.
- **Design before writing:** prepare the image and settings in the app.
- **The disc advice is clear:** 25 GB HTL BD-R is named as the best choice.
- **The code is open to inspection:** the repo uses Apache-2.0.
- **Three desktop systems are covered:** packages exist for Intel and Apple Macs, Windows and Linux, with a shared command line core.
- **Results separate two facts:** a successful write and a visible image use different fields, so completion does not claim optical success.
- **A queue is available:** place several designs and start when another disc enters. Automatic mode is off at first and gives ten seconds to stop.
- **Depth can stay local:** a suitable Apple silicon Mac makes image depth on the device.

## Cons
- **You may see no image:** three reports with different burners and discs are open (#2, #3, [#6](https://github.com/blosmo/holodisc/issues/6)).
- **Each trial uses a disc:** an error on write-once BD-R cannot be undone.
- **Disc choice matters:** LTH, BD-RE and dual-layer discs are not advised.
- **Production batches change results:** track radius can vary within one brand, so calibration is needed.
- **DVD-R is softer** and CD is weak; a DVD-R session error is also reported (#4).
- **One brand can contain different discs:** the box name is not enough. The full hub code changes calibration.
- **Light decides visibility:** a pattern lost in a bright room may appear under one white LED, and photography is difficult.
- **A used disc cannot be repaired:** you cannot clean BD-R and try again. Include failed blanks in the budget.

## Repo health
- **Data as of 2026-12-30:** Stars: **195** · Forks: **15** · Open issues/PRs: **10** · Last commit: [2026-12-28](https://github.com/blosmo/holodisc/commit/e6e3f777420de3d9be2eb6182a433d52602ae79f) · Latest release: [v2.3.7](https://github.com/blosmo/holodisc/releases/tag/v2.3.7) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/blosmo/holodisc)
- Assessment (2026-12-30): **active** — v2.3.7 is available. The documentation and user reports were reviewed; no disc was written.

## Best practices
- **Scenario:** First disc → **How to use:** Use a compatible burner and 25 GB HTL BD-R from the guide, and write only the test line.
- **Scenario:** Calibration → **How to use:** Record burner, disc batch, speed and radius for every trial.
- **Scenario:** Viewing → **How to use:** Use one small light in a dark room and turn the disc slowly.
- **Scenario:** Buying discs → **How to use:** Ask for HTL and batch code. Match the full code to a report instead of trusting only "Verbatim 25 GB".
- **Scenario:** Test pattern → **How to use:** Use one line, two circles and small text. A photo hides whether calibration or design caused a fault.
- **Scenario:** Writing → **How to use:** Keep the computer awake, connect the drive directly and close other disk work. Record speed and drive version.
- **Scenario:** Viewing → **How to use:** Use a small white LED, not a phone screen. Turn the disc through 30, 45 and 60 degrees and look for color bands first.
- **Scenario:** Reporting → **How to use:** Include full code, drive version, speed and two photos. "It failed" does not tell another user which setting to change.
- **Scenario:** Exhibit → **How to use:** Do not ask visitors to shake a disc. A slow turntable under fixed light gives a safer repeated view.

## Alternatives
- **LightScribe** — If you want labels with old compatible burners and special discs.
- **Laser engraving** — If you need a permanent, repeatable surface image.
- **Ready-made diffraction film** — If showing the light effect is enough.
- **DiscJuggler** — If you study special disc data tools rather than image patterns.
- **Lenticular printing** — If a view-dependent image should work on a large poster.

## Verdict summary
- ✅ **Use:** If you have a compatible burner and accept spending several discs on trials.
- ❌ **Skip:** If you expect a certain result on the first disc, a true 3D hologram or data storage.
