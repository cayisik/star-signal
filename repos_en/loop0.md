# loop0 — an open wrist band with no screen that gives you its raw pulse/ECG/motion/skin-temperature data, with boards, firmware and phone app (LOOPØ)

**Repo:** https://github.com/Het-Bhavsar/loop0 · **Language:** Dart · **License:** CERN-OHL-S-2.0

## What does it do?
LOOPØ (loop0) is an open-source wrist-band project that keeps the raw data with you instead of locking it inside WHOOP-style bands: pulse light (green/red/infrared LEDs + 4 photodiodes), two-electrode ECG, a motion sensor reading 100 times a second, and skin temperature — with no screen, account, cloud or membership. Board designs (one EasyEDA project, Gerbers/BOM), case STEP/STL files, Zephyr firmware, the Bluetooth protocol, Python/JavaScript/Dart SDKs and the Flutter phone app (iPhone/Android) all ship in a documented format in one repo. It is for research, not a medical device, and the first band has not been built yet.

## Use cases
- Research with raw health data: compute pulse, HRV and sleep with your own formulas, storing ~23 days on the band and downloading over Bluetooth
- Building your own band: sending the four boards (main, sensor, charging coil, charger pack) to JLCPCB/PCBWay with Gerbers/BOM, printing the STEP/STL case
- Firmware development: Zephyr on Apollo4, tests against chip models on a PC, signed over-the-air updates over Bluetooth
- App/SDK integration: connect with the Python/JS/Dart SDKs; a Flutter app with Today/Sleep/Live pulse/ECG/Band screens
- Comparing and learning: side-by-side WHOOP 5.0 measurements, teardown notes based on public FCC photos, 15 schematic sheets
- Open-hardware contributions: rigid-flex, wearable ECG safety, small antennas and other open items

## Pros
- Raw data stays yours: instead of scores you get light/motion/ECG signals in a documented format; no account, cloud or membership, and data leaves the phone only if you share it
- Everything open and layered: CERN-OHL-S strongly reciprocal for hardware, Apache-2.0 for software, CC BY-SA for docs; boards/case/firmware/SDK/app together, with maker and order codes in the parts list
- Serious engineering docs: complete schematics, an 8-layer main board, a GreenPAK supervisor that kills the LEDs and resets the chip if firmware hangs; wireless charging and signed Bluetooth OTA (with rollback) designed in
- Measured comparison: a transparent size/LED/spec table against WHOOP 5.0; on an evaluation board the pulse came within 2 bpm of the author's WHOOP
- Honest cost limits: battery life (~12 days by calculation, ~8 at worst), scarce parts and the fact that the antenna is only simulated are stated plainly
- Community call: help is explicitly wanted for rigid-flex, ECG safety and antennas, and the open-items list is candid

## Cons
- No band exists yet: boards are routed and rule-checked but no manufacturer has confirmed them; firmware and app have never run on real hardware, only in simulation/emulators
- Not a medical device: unfit for health decisions; ECG is "not proven yet," water resistance is unproven, and sleep stages scored 63/100 minutes against another watch's recordings
- Single developer and very new: created December 24, 2026, with 1 contributor and no release; delicate hardware work resting on one person is a high risk
- Open pre-production items: tolerances are not yet agreed, a few chips are scarce, charging warms the skin to ~41 °C, and a 15 kV spark plus mains hum in the ECG are still open
- A build-it-yourself process: EasyEDA/JLCPCB know-how, SMD/rigid-flex assembly and antenna tuning on a real band are all still ahead — you are buying a project, not a product
- Layered licenses: hardware/software/docs carry different licenses; reciprocity requires sharing hardware changes under the same license commercially, and the LOOPØ name is not part of the license

## Repo health
- **Data as of 2026-12-27:** Stars: **568** · Forks: **98** · Open issues: **7** · Last commit: [2026-12-26](https://github.com/Het-Bhavsar/loop0/commit/6735e75e99d6ffefc7ab9b74529675c93b73ce2e) · Latest release: none · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/Het-Bhavsar/loop0)
- Assessment (2026-12-27): **active but pre-production** — created December 24 and still committing December 26; schematics and production files are extensive, but the first band is unbuilt and figures rest on calculation/simulation.

## Best practices
- **Scenario:** Before ordering boards → **How to use:** Read the "before ordering boards" list in `docs/open-items.md`; do not send Gerbers until scarce parts, tolerance decisions, GreenPAK/antenna tuning and charging heat are checked
- **Scenario:** Trying the software risk-free first → **How to use:** Run the firmware against chip models on a PC and the app in an emulator with made-up data; do not flash hardware until the `firmware/` tests and the 13+5 scenario tests pass
- **Scenario:** Your own analysis of raw data → **How to use:** Connect over Bluetooth with the Python/JS/Dart SDK and download the raw signals from the 512 MB NAND; scores come from the open-formula code, not from a black-box app
- **Scenario:** PCB production → **How to use:** Import the EasyEDA project (`Loop0.epro2`); verify each board's Gerbers/BOM/positions against the manufacturer's published limits (JLCPCB/PCBWay rules are noted in the repo) and settle tolerances with the maker on the first run

## Alternatives
- **WHOOP 5.0** — if you want a ready product with proven water resistance and battery life; it requires membership and gives scores, not raw signals
- **Garmin / Polar / Oura** — if mature (non-medical) sleep/recovery scores and a phone ecosystem are enough; no raw signals or open boards
- **Research kits such as bitalino/Biotester** — if you want ready-to-use ECG/EMG research hardware now; no wrist-band form or 23-day recording
- **DIY ESP32/nRF pulse-sensor projects** — if a simpler, cheaper prototype suffices; no ECG, skin temperature or this level of documented production package

## Verdict summary
- ✅ **Use:** If you want your raw pulse/ECG/motion data for your own analysis instead of scores, to build an open wrist band yourselves — production files included — or to develop software/SDK on top of it.
- ❌ **Skip:** If you expect a medical device, proven battery/water performance or a plug-and-play product; or if you cannot accept that the first band is unbuilt, most figures are calculation/simulation, and maintenance rests on one developer.
