# NoModem — Experimental 4G and 5G research on ESP32-S3

**Repo:** https://github.com/jonathanmuller/NoModem · **Language:** C · **License:** AGPL-3.0

## What does it do?

The project explores cellular signal processing without a separate modem chip. Its receiver displays public cell broadcasts. Connection results come from controlled lab experiments.

## Use cases

- Introduce cellular broadcasts in class
- Evaluate low data rates
- Study embedded signal processing
- Compare the maturity of 4G and 5G experiments

## Pros

- The receiver example needs no SIM.
- Transmission is off by default.
- A standard S3 development board suffices.
- The progress table distinguishes partial results.

## Cons

- It lacks radio certification.
- Other ESP32 models are unsupported.
- Throughput is a few kilobytes per second.
- Coverage is limited to roughly 1840–2780 MHz.

## Repo health

- **Data as of 2026-12-28:** Stars: **12,171** · Forks: **1,664** · Open issues/PRs: **6** · Last commit: [2026-12-28](https://github.com/jonathanmuller/NoModem/commit/a140ce155fbf24f758f333d22f143d9d42302f5e) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/jonathanmuller/NoModem)
- Assessment (2026-12-28): active.

## Best practices

- **Scenario:** Teaching → **How to use:** Stick to the passive receiver example.
- **Scenario:** Sensor planning → **How to use:** Compare daily data volume with reported throughput.
- **Scenario:** Results review → **How to use:** Distinguish the 12-minute 5G trial from long-term stability testing.

## Alternatives

- **TinyGSM** — For sending sensor data through a supported external modem.
- **ESP-IDF Wi-Fi** — For sensors on a local network.

## Verdict summary

- ✅ **Use:** If you are studying passive cellular reception on ESP32-S3.
- ❌ **Skip:** If you need a certified product or high throughput.
