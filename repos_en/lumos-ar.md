# lumos-ar — A Quest 3 demo for moving light between lamps with hand gestures

**Repo:** https://github.com/ardov/lumos-ar · **Language:** C++ · **License:** MIT

## What does it do?
Lumos AR is an augmented reality demo for Meta Quest 3 that feels like taking light from one lamp and moving it to another by hand. It places markers over your room and follows palms and pinches. The package has three simulated lights and works offline. To use real lamps as in the video, you must write a device connection.

Four movements make a small story. Reach for a lamp, turn your palm to collect light, close your fist and aim elsewhere, then open your hand to send it. An off command begins while the palm turns. Final particles arrive when the lamp answers, hiding delay in animation instead of a progress bar.

Sample lamps are virtual with a 360 ms delay. Write the Java provider to use real bulbs. Marker positions stay on the headset, but real power and color must come from another system.

## Use cases
- Try a hand-gesture idea for home control.
- Study color selection on Quest 3.
- Prepare virtual buttons fixed in a room.
- Learn OpenXR hand tracking.
- Build a museum experience where people carry light by hand.
- Study how to make a slow device reply feel natural.
- Test two-hand color and room control with people.

## Pros
- **One strong idea:** taking, carrying and releasing light is easy to understand.
- **Try it with simulated lamps at once;** no home system is needed.
- **Positions are saved on the headset** and the main hand can change.
- **Failure tests:** delayed or missing device replies are covered; the license is MIT.
- **Lost replies are considered:** if an off answer never arrives, reading the lamp's off state can still finish the animation.
- **Settings share a file:** change palm angle, palette, burst distance, color and sound in `native/config.h`.
- **There is a way out:** release a pinch before the burst to cancel, so a person can change their mind.
- **Work is divided:** drawing, hands, palette and light provider are separate, limiting real-home changes.

## Cons
- **It does not control real lamps out of the box;** you add provider code.
- **Only Quest 3 is targeted:** developer mode, USB and Android build tools are needed.
- **A macOS or Linux build is documented;** Windows steps are absent from the main guide.
- **Simulated state is not permanent:** color and on/off reset after restart.
- **One-day maintenance:** no changes since December 14 and no release.
- **Gestures may be hidden:** new users cannot guess double pinch and palm turns. Add short guidance or another control.
- **The wrong lamp may be chosen:** nearby bulbs share an aiming area. Show selection before a large action.
- **Room markers can move:** check saved positions after changing furniture, light or headset setup.
- **It installs a debug app:** it does not provide store updates, release signing or a complete consumer permission flow.

## Repo health
- **Data as of 2026-12-30:** Stars: **323** · Forks: **24** · Open issues/PRs: **0** · Last commit: [2026-12-14](https://github.com/ardov/lumos-ar/commit/bbd3f9a45a24abc51ee496de8cd3170dfba9a055) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/ardov/lumos-ar)
- Assessment (2026-12-30): **finished demo** — opened on December 14, 2026 and last changed the same day. The documentation was reviewed; it was not run on a headset.

## Best practices
- **Scenario:** First try → **How to use:** Place two virtual lamps in a clear bright space and move light both ways.
- **Scenario:** Real home → **How to use:** First read the state of one lamp, then add switching; do not show old state after a lost connection.
- **Scenario:** Accessibility → **How to use:** Offer a button or voice option beside gestures and test with a left-handed user.
- **Scenario:** Preparing a room → **How to use:** Remove small items from the floor and remember there is no boundary display. Have another person nearby at first.
- **Scenario:** Teaching movement → **How to use:** Ask three people to use a lamp without instructions. Add a hint only where they stop.
- **Scenario:** Real bulb → **How to use:** Handle on, off, color and no reply separately. Disable the full-home burst in early tests.
- **Scenario:** Delay → **How to use:** Simulate replies after 100, 500 and 2,000 milliseconds. Confirm animation does not pretend work finished.
- **Scenario:** Safety → **How to use:** Do not put a home key inside the APK. Use a small local service that controls only chosen lamps.
- **Scenario:** Access → **How to use:** Offer a large panel button for the same action. Do not require two hands from someone who can use only one.

## Alternatives
- **Home Assistant** — If you will manage real lamps from a panel today.
- **Unity XR Interaction Toolkit** — If you will develop broader hand interactions.
- **Meta XR SDK samples** — If you want an official Quest starting point.
- **OpenXR SDK samples** — If you want basic hand and room tracking rather than one light idea.
- **Godot XR Tools** — If a more visual game engine is enough for the same interaction.

## Verdict summary
- ✅ **Use:** If you are designing original gestures on Quest 3 and can change C++ code.
- ❌ **Skip:** If you want a ready smart home app, another headset or an easy package.
