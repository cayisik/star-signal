# lumos-ar — A Quest 3 demo for moving light between lamps with hand gestures

**Repo:** https://github.com/ardov/lumos-ar · **Language:** C++ · **License:** MIT

## What does it do?
Lumos AR is an augmented reality demo for Meta Quest 3 that feels like taking light from one lamp and moving it to another by hand. It places markers over your room and follows palms and pinches. The package has three simulated lights and works offline. To use real lamps as in the video, you must write a device connection.

## Use cases
- Try a hand-gesture idea for home control.
- Study color selection on Quest 3.
- Prepare virtual buttons fixed in a room.
- Learn OpenXR hand tracking.

## Pros
- **One strong idea:** taking, carrying and releasing light is easy to understand.
- **Try it with simulated lamps at once;** no home system is needed.
- **Positions are saved on the headset** and the main hand can change.
- **Failure tests:** delayed or missing device replies are covered; the license is MIT.

## Cons
- **It does not control real lamps out of the box;** you add provider code.
- **Only Quest 3 is targeted:** developer mode, USB and Android build tools are needed.
- **A macOS or Linux build is documented;** Windows steps are absent from the main guide.
- **Simulated state is not permanent:** color and on/off reset after restart.
- **One-day maintenance:** no changes since December 14 and no release.

## Repo health
- **Data as of 2026-12-30:** Stars: **323** · Forks: **24** · Open issues/PRs: **0** · Last commit: [2026-12-14](https://github.com/ardov/lumos-ar/commit/bbd3f9a45a24abc51ee496de8cd3170dfba9a055) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/ardov/lumos-ar)
- Assessment (2026-12-30): **finished demo** — opened on December 14, 2026 and last changed the same day. The documentation was reviewed; it was not run on a headset.

## Best practices
- **Scenario:** First try → **How to use:** Place two virtual lamps in a clear bright space and move light both ways.
- **Scenario:** Real home → **How to use:** First read the state of one lamp, then add switching; do not show old state after a lost connection.
- **Scenario:** Accessibility → **How to use:** Offer a button or voice option beside gestures and test with a left-handed user.

## Alternatives
- **Home Assistant** — If you will manage real lamps from a panel today.
- **Unity XR Interaction Toolkit** — If you will develop broader hand interactions.
- **Meta XR SDK samples** — If you want an official Quest starting point.

## Verdict summary
- ✅ **Use:** If you are designing original gestures on Quest 3 and can change C++ code.
- ❌ **Skip:** If you want a ready smart home app, another headset or an easy package.
