# NoModem — Experimental 4G and 5G research on ESP32-S3

**Repo:** https://github.com/jonathanmuller/NoModem · **Language:** C · **License:** AGPL-3.0

## What does it do?
NoModem turns the Wi-Fi radio of the roughly $5 ESP32-S3 chip into a software-defined radio and processes 3G, 4G and 5G signals without a separate modem chip. The chip can act both as a phone joining a network and as a small cell that phones join. SIM data is supplied as a file instead of a physical card (SoftSIM). The easiest part to use is the scanner that lists nearby 4G and 5G cells: it only listens and needs no SIM. The parts that transmit are meant only for a shielded lab, over cable.

Used as a library, it comes down to three calls: create the network interface, load the SIM profile and start the link. After that sockets work as with Wi-Fi. The work below is heavy: the chip's two 240 MHz cores do all signal processing, protocols and encryption in software. The project tracks progress in six columns: phone and cell sides for each of 3G, 4G and 5G. The 4G phone side leads at 85%, while the 3G phone side is at 0%.

## Use cases
- Learn which 4G and 5G cells are nearby, with their frequencies and signal strength.
- Show in class how mobile networks work, using a cheap board.
- Study embedded signal processing through a real example.
- Try protocols with a test SIM and test phone in an authorized lab.
- Explore whether low-rate sensor links could become possible later.
- Test whether a dropped lab connection returns by itself.
- Watch text messages travel both ways in a small test cell.

## Pros
- **No extra hardware:** an ordinary ESP32-S3 board and a USB cable are enough for the scanner, and it can be flashed from Chrome or Edge.
- **Safe default:** transmitting is off in every build, and the scanner has no transmit code at all.
- **Honest about its state:** the table separates features confirmed with other makers' equipment, partly working ones and missing ones.
- **The 4G side is surprisingly far along:** in a lab it kept its address in 9 of 9 ten-minute runs on a 20 MHz base station.
- **Familiar interface:** once connected it is a normal ESP-IDF network interface, and sockets work as on Wi-Fi.
- **Measurements are listed one by one:** pings, time to an address, transfer speed and success counts are separate rather than just "works".
- **It recovers:** a 4G link that was forced to crash regained its address within 5 seconds.
- **The 5G cell side is measured too:** a modem held a link for 12 minutes with all 726 pings answered, at 3-5 kB per second.

## Cons
- **Using it on real networks is not legal:** unauthorized transmission is an offense almost everywhere and can disturb real phones. The project supports only a shielded, cabled lab.
- **Not ready for products:** there is no radio certification; the README says to use a certified modem in anything you sell.
- **Very slow:** the measured 4G cell speed is about 6 kB/s down and 4 kB/s up. Fine for sensors and messages, not for video.
- **No phone calls:** they do not work at all on 4G and 5G, and only partly on its own 3G cell with a program on a PC. Emergency calls are impossible.
- **The 5G phone side is early:** 2 of 14 features are confirmed, and a lab network refused the card on two tries.
- **Narrow coverage:** only the ESP32-S3 and about 1840–2780 MHz. Bands below that range stay invisible.
- **AGPL-3.0:** you must share the source of anything built on it, even when it is only used over a network.
- **There is an unexplained crash:** the developer saw two rare crashes in about 12 hours and has not found the cause.
- **The board may get hot:** in a 3G cell test one board reached 95 °C in 80 seconds and stopped; do not leave it alone.
- **Confirmation is narrow:** many results rest on one phone, one night or a cable between the project's own boards.
- **A SIM may be refused:** in the 5G phone trial a lab network rejected the connection twice before checking the card.

## Repo health
- **Data as of 2026-12-30:** Stars: **12,391** · Forks: **1,691** · Open issues/PRs: **11** · Last commit: [2026-12-30](https://github.com/jonathanmuller/NoModem/commit/3e602a32e8dd66a1a2e1490d56e4fc08376ab8ea) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/jonathanmuller/NoModem)
- Assessment (2026-12-30): **active and experimental** — opened on December 17, 2026, changing daily, with no releases. The developer writes that lab access is only occasional. This review is based on the documentation; it was not tried on hardware.

## Best practices
- **Scenario:** Classroom demo → **How to use:** Flash only the cell scanner and compare `scan 1`, `scan 3` and `scan 7`. If nothing appears, try near a window and run `selftest`.
- **Scenario:** Sharing results → **How to use:** Hide the cell identity and area code in scan output; they reveal where you are.
- **Scenario:** Lab experiment → **How to use:** Do not enable transmission without a shielded setup, cables, permitted frequencies and a test SIM. Protect the SoftSIM file like a password and never publish the `private/` folder.
- **Scenario:** Planning a sensor project → **How to use:** Compare your daily data volume with a few kilobytes per second; go into the field today with a certified modem.
- **Scenario:** Reproducibility → **How to use:** There are no releases, so note the commit you used; measurements can change between builds.
- **Scenario:** Choosing a board → **How to use:** Start with a plain development board; extra parts on the project's own board only helped debugging.
- **Scenario:** Heat → **How to use:** Record board temperature in long tests, stop above 80 °C and add a heat sink.
- **Scenario:** Reading the source → **How to use:** Pick one green feature from the progress table and follow only its path; do not try to read the whole modem at once.

## Alternatives
- **TinyGSM** — If you want a sensor link that works today with an external certified modem.
- **ESP-IDF Wi-Fi** — If your devices are within reach of a local network.
- **srsRAN** — If you will build a full 4G/5G lab with a computer and real software-defined radio hardware.
- **OpenAirInterface** — If you will research a 5G core and base station at university scale.

## Verdict summary
- ✅ **Use:** If you want to learn about mobile networks, passively scan nearby cells, or do research in an authorized lab.
- ❌ **Skip:** If you need a product that works in the field, cheap internet, phone calls or a fast connection.
