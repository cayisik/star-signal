# ChipCell — a laboratory LTE demonstration on one microcontroller

**Repo:** https://github.com/whstudio123/ChipCell · **Language:** C · **License:** GPL-3.0

## What does it do?
ChipCell authenticates a test SIM on an ESP32-S31 and serves a local web page to a phone over LTE. The team demonstrated this separately with an iPhone 16 and a vivo S17t in an RF-shielded lab.

## Use cases
- Study LTE registration in class.
- Discuss processing loads in embedded systems.
- Compare results across two phones.

## Pros
- Signal generation and web serving share one chip.
- Architecture and measurements have separate documentation.
- The local page makes the connection outcome visible.

## Cons
- Suitable only for authorized, RF-shielded labs.
- Transmission can start at power-up or reset.
- The default demo serves only the local page.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,290** · Forks: **262** · Open issues/PRs: **1** · Last commit: [2026-12-22](https://github.com/whstudio123/ChipCell/commit/7e934e4a6901b243a9d4ccabe1f371c827599d0b) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/whstudio123/ChipCell)
- Assessment (2026-12-27): active experimental project. Documented device coverage is narrow.

## Best practices
- **Scenario:** Class → **How to use:** Mark registration and the page request separately on the architecture diagram.
- **Scenario:** Results review → **How to use:** Record registration and page loading separately for each phone.
- **Scenario:** Desk study → **How to use:** Identify timing bottlenecks in the performance notes.

## Alternatives
- **ns-3** — for network simulation without RF transmission.
- **srsRAN 4G** — for computer-based LTE labs.

## Verdict summary
- ✅ **Use:** If you want to study single-chip LTE through a documented experiment.
- ❌ **Skip:** If you need a field-ready base station or internet access.
