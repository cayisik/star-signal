# ChipCell — a laboratory LTE demonstration on one microcontroller

**Repo:** https://github.com/whstudio123/ChipCell · **Language:** C · **License:** GPL-3.0

## What does it do?
ChipCell authenticates a test SIM on an ESP32-S31 and serves a local web page to a phone over LTE. The team demonstrated this separately with an iPhone 16 and a vivo S17t in an RF-shielded lab.

The roadmap separates demonstrations from planned experiments. In the main program monitor_progress is distinct from the primary task. A console update alone cannot establish complete application-level delivery. Relevant files — [ROADMAP.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/ROADMAP.md) and [main/main.c](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/main/main.c).

**Repository layout.** Of 135 files in the [inspected Git tree](https://github.com/whstudio123/ChipCell/tree/fbc3e204266ee9d3fee23d5b139d02c8821dfa39), 14 sit at the root. Leading directories by file count include `main/` (64), `docs/` (32) and `tools/` (14). The most frequent extensions under `main/` account for 41 `.h`, 20 `.c` and 1 `.txt` files.

The project reports two sixty-second runs on a vivo S17t measuring local HTTP body delivery. With a four KiB body, the authors report 207 verified responses and 56.2 kilobits per second across both runs. This is a local demonstration, not an internet speed test. The same microcontroller serves the page, which matters when identifying what the application throughput describes. It cannot establish operator coverage or capacity for multiple simultaneous subscribers. The authors restrict the work to authorized, radio-shielded facilities. The published measurements alone are enough for a classroom discussion of the design constraints.

Pair response counts with handset models. Avoid combining a connection demonstration on one device with a throughput result on another.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/whstudio123/ChipCell/commits/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/) span 4 distinct dates from 2026-12-20 through 2026-12-30. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · fbc3e20](https://github.com/whstudio123/ChipCell/commit/fbc3e204266ee9d3fee23d5b139d02c8821dfa39) — 1679 additions and 12 deletions across 24 files. The largest line changes were in `tools/waveform/AGPL-3.0.txt` and `tools/waveform/tables.py`.

- [2026-12-22 · 7e934e4](https://github.com/whstudio123/ChipCell/commit/7e934e4a6901b243a9d4ccabe1f371c827599d0b) — 4 additions and 6 deletions across 2 files. Files touched — `README.md` and `README.zh-CN.md`.

- [2026-12-22 · b9eb1de](https://github.com/whstudio123/ChipCell/commit/b9eb1dec10a383d7ff85fc7a572074e2dd2ae44d) — 7422 additions and 3000 deletions across 38 files. The largest line changes were in `main/waveform/drb_sf4.h` and `docs/performance.md`.

## Best practices

**Reading experimental results**

ChipCell reports HTTP response bodies, a different measurement boundary from raw radio throughput. Draw the timing boundary before interpreting a speed claim. Preparation, transfer, computation and retrieval have distinct costs. Dividing compute-only time by end-to-end time does not give a meaningful speedup. Record input size and numerical precision with each result.

Watch the factor of eight between bytes and bits. The reported 7,023 bytes per second corresponds to 56,184 bits per second, rounded to 56.2 decimal kilobits. The measurement counts response bodies. Identify the layer measured before comparing it with values accounting for headers or waiting differently.

- **Scenario:** Class → **How to use:** Mark registration and the page request separately on the architecture diagram.
- **Scenario:** Results review → **How to use:** Record registration and page loading separately for each phone.
- **Scenario:** Desk study → **How to use:** Identify timing bottlenecks in the performance notes.

**Worked example.** Use the published measurement table in class. Mark page size, timing origin and arrival of the final byte. Including connection setup can sharply reduce apparent throughput on small pages. Plotting an older Ethernet measurement and a local page result as successive points in one series can therefore mislead. This comparison requires no radio transmission.

**Scope.** We inspected [README.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/CONTRIBUTING.md) and [ROADMAP.md](https://github.com/whstudio123/ChipCell/blob/fbc3e204266ee9d3fee23d5b139d02c8821dfa39/ROADMAP.md).

## Alternatives
Use ns-3 for repeatable classroom scenarios. ChipCell illustrates constraints on a single device. Separate simulated time from elapsed time before graphing both.

- **ns-3** — for network simulation without RF transmission.
- **srsRAN 4G** — for computer-based LTE labs.

## Verdict summary
- ✅ **Use:** If you want to study single-chip LTE through a documented experiment.
- ❌ **Skip:** If you need a field-ready base station or internet access.
