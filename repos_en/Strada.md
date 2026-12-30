# Strada — a browser driving game on a 24 km mountain road

**Repo:** https://github.com/Leonxlnx/Strada · **Language:** JavaScript · **License:** MIT

## What does it do?
Strada is a browser game on a 24-kilometre mountain road. Drive freely, race your ghost or face five AI rivals. The solo version also opens offline from HTML. Keyboard, gamepad and touch are supported, with photo mode and several camera views.

Instead of random roads, Strada offers one designed route from a lake to a lighthouse. Free driving has no goal. In time trials your best run returns as a transparent car. Five race opponents use the same driving calculation as you rather than sliding along a simple line.

Solo play opens as a separate HTML on a computer. Two-person Private drive needs a host pass from its owner. That closed invitation does not mean there is an open race server.

## Use cases
- Play a short driving game without installation.
- Study web game controls and graphics.
- Improve times on one route.
- Take landscape photos in the game.
- Study touch steering on a phone without a controller.
- Photograph one car from several cameras.
- Show how web game settings affect a slower computer.

## Pros
- **An offline package exists;** solo driving needs no server.
- **Different controls:** phone, keyboard and gamepad settings are available.
- **Rivals use the same driving rules.**
- **Rich source:** terrain tools and Blender scenes are in the repo; the license is MIT.
- **The route has variety:** choose car, region, weather, music and view for one long road.
- **Touch control is detailed:** adjust pedal side, wheel size, visibility and steering distance separately.
- **Photo mode is a real tool:** pause and save PNG with aperture, focus and seven cameras.
- **Private driving has checks:** two screens compare four digits, invitations end after 15 minutes and sessions after two hours.

## Cons
- **One main road:** there are no other tracks or a long career mode.
- **Private online driving is not open to all:** a host pass is needed and only two people join.
- **Network addresses may be visible:** the direct connection can share them with the other driver.
- **First launch and weak phones may struggle;** WebGL 2 and graphics acceleration are needed.
- **New features are in PRs:** wheel, manual gears and WebGPU work are not on main.
- **It is a closed route:** players wanting a free city, traffic rules or a large open world may finish it quickly.
- **Browser storage can hold progress:** clearing it may lose settings or records, so write down an important time.
- **A host pass is private:** anyone who receives it can make an invitation. Showing its QR code shares that access.
- **It is not driving education:** collisions, grip and speed are game settings, not practice for traffic decisions.

## Repo health
- **Data as of 2026-12-30:** Stars: **325** · Forks: **137** · Open issues/PRs: **11** · Last commit: [2026-12-15](https://github.com/Leonxlnx/Strada/commit/49c6e860c5370dbeac152e8b1a59f57cb88c219a) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/Leonxlnx/Strada)
- Assessment (2026-12-30): **quiet but playable** — opened on December 13, 2026, last changed December 15, with no release. The documentation was reviewed; game performance was not measured.

## Best practices
- **Scenario:** On a phone → **How to use:** Start at low quality and 30 FPS and try touch steering in landscape.
- **Scenario:** Offline → **How to use:** Open `play/Strada.html` without internet before a trip.
- **Scenario:** Studying code → **How to use:** Change one terrain or driving setting and compare time through the same corner.
- **Scenario:** First drive → **How to use:** Start with W and test brake and handbrake separately. Learn when the car slides before a timed race.
- **Scenario:** Mobile settings → **How to use:** Put pedals beside your stronger hand. Shorten steering travel and test three bends for control.
- **Scenario:** Time trial → **How to use:** Use one car, weather and graphics mode. Watch where the ghost gains time, not only top speed.
- **Scenario:** Private session → **How to use:** Compare four digits through another channel. Avoid the feature with someone who does not want to share an IP address.
- **Scenario:** Local play → **How to use:** Check that the HTML file's nearby assets came too. Turn internet off and open it in a new browser profile.
- **Scenario:** Learning code → **How to use:** Change one car value and keep an old copy. Moving road geometry first creates rival and control faults together.

## Alternatives
- **SuperTuxKart** — If you want many tracks and local or online races.
- **Godot** — If you will build a driving game in an editor.
- **A Three.js vehicle example** — If you only want basic web driving physics.
- **HexGL** — If you want a faster, science-fiction race in the browser.
- **Rapier** — If studying a physics engine for your own web car is enough.

## Verdict summary
- ✅ **Use:** If you want calm, single-route browser driving and open game source.
- ❌ **Skip:** If you want multiplayer races, many tracks or guaranteed smoothness on weak devices.
