# owly — AirDrop for non-Apple devices: file transfer between Linux and iPhone over AWDL

**Repo:** https://github.com/t4t5/owly · **Language:** Rust · **License:** MIT

## What does it do?
AirDrop is a proprietary protocol that Apple devices speak over a Wi-Fi link called AWDL. owly enables AWDL on non-Broadcom Wi-Fi cards in Linux to perform **two-way AirDrop** with iPhones. `owlyd` runs as a small system service that takes over the wireless card and exposes the `awdl0` interface to the application; the AirDrop layer (`owly receive` / `owly send`, or the Omdrop bar plugin) runs in user space and communicates over TCP 8771. Depending on the card, driver, and kernel version, it supports "shared", "exclusive", or "active monitor" modes.

**Setup.** See [Cargo.toml](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/Cargo.toml) for the declared environment. Version constraint — `Rust 1.88`.

**Repository layout.** Of 188 files in the [inspected Git tree](https://github.com/t4t5/owly/tree/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2), 9 sit at the root. Leading directories by file count include `crates/` (100), `packaging/` (22) and `hardware/` (16). The most frequent extensions under `crates/` account for 80 `.rs`, 7 `.toml` and 7 `.py` files. 19 source files match test naming patterns, including [packaging/arch/aur-test.sh](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/packaging/arch/aur-test.sh) and [tests/vectors/gen_airdrop_vectors.py](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/tests/vectors/gen_airdrop_vectors.py). This counts files, not test cases or coverage. There are 5 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/.github/workflows/release.yml) for triggers and runner environments.

## Use cases
- AirDropping photos/files from an iPhone to a Linux desktop (and vice versa).
- Sending files with a click from the Omarchy/Arch bar (Omdrop).
- Embedding the AirDrop protocol into your own tool: `owly-awdl`, `owly-airdrop`, `owly-radio` crates.
- Experimenting with alternative radios like ESP32 (writing a new backend).
- Fast, cable-free and account-free transfers in a team outside the Apple ecosystem.

## Pros
- **Fills a real gap:** AirDrop between Linux and iPhone usually doesn't work on non-Broadcom cards; owly solves this.
- **Broad hardware matrix:** tested status table for Intel (AX200/AX201/AX210/AX211/BE200…), MediaTek (MT7925, MT7921, MT7612U), Realtek (RTL8822BE/BE, RTL8852AE/BE/CE, RTL8922AE, RTL8851BE), and Atheros AR9287.
- **Packaging and integration:** Arch AUR, NixOS module, .deb, .rpm, Omdrop; CLI and system service are separate.
- **Active community:** 23 contributors, 114 commits, 7 releases, 43 merged PRs; latest release v0.4.2 (Oct 31).
- **Transparent documentation:** `owly doctor` reports known issues specific to your card; protocol is documented in `docs/SPEC.md`.
- **MIT license and reusable crates.**

## Cons
- **Hardware lottery:** only listed cards and tested kernels; unlisted cards may not work. On some cards, "shared" mode doesn't work at all (#14).
- **Channel restriction:** in shared mode, the access point must be on channel 6, 44, or 149; the radio won't open on other channels.
- **Takes over Wi-Fi:** in exclusive/active monitor mode, wireless connectivity drops; `owlyd` claims the card as a root system service — security and stability risk.
- **Network/firewall:** TCP 8771 must be open on `awdl0` to receive; firewalls can make the iPhone invisible.
- **Fragile iPhone side:** the device sometimes doesn't respond or doesn't appear in the share sheet, requiring an iPhone reboot. A 2.4 MB photo on channel 6 can take 10–17 s.
- **Beta and niche:** 876 downloads; no Android; no macOS/Windows; sensitive to kernel/driver changes.
- **Security surface:** custom AWDL/AirDrop protocol implementation; use with caution on untrusted networks and corporate machines.

## Repo health
- **Data as of 2026-12-22:** Stars: **3,518** · Forks: **307** · Open issues/PRs: **50** · Last commit: **2026-12-08** · Latest release: **v0.5.0** (2026-12-02) · Last push: 2026-12-08 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-08 and latest release v0.5.0 came out on 2026-12-02; opened on 8 October 2026, the repo reached 3,518 stars, no new commits in the last two weeks.

**Development history.** The [30 commits examined on the default branch](https://github.com/t4t5/owly/commits/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/) span 8 distinct dates from 2026-11-03 through 2026-12-08. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Setup → **How to use:** Run `owly doctor` first to check whether your card and channel are supported. Install via `yay -S owly` or Omdrop on Arch/Omarchy, or `.deb` on Debian/Ubuntu.
- **Scenario:** iPhone not detecting → **How to use:** Ensure your access point is on channel 6/44/149; open TCP 8771 for `awdl0`; reboot the iPhone; try sending a file from the iPhone to this computer.
- **Scenario:** Avoid Wi-Fi drops → **How to use:** Use shared mode (if your card supports it); in exclusive mode, verify that `owlyd` releases the card back after the transfer completes.
- **Scenario:** Embedding in your own app → **How to use:** Use the `owly-awdl`/`owly-airdrop` crates; implement the `Air` or `Backend` trait; keep the root-privileged part separate.
- **Scenario:** Security → **How to use:** Run `owlyd` only when needed and stop it after transfers; do not leave the AirDrop receiver open on untrusted networks.

**Worked example.** Transfer different files with identical names between your own devices. Record the final name and size. Separate discovery, acceptance and persistence when reporting problems.

Related source — [docs/conformance.md](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/docs/conformance.md).

## Alternatives
- **LocalSend** — cross-platform, app-based sharing; not the AirDrop protocol, requires an app on iPhone.
- **KDE Connect / GSConnect** — Linux↔Android/iPhone; file transfer and notifications, not AirDrop.
- **Snapdrop / PairDrop** — browser-based peer-to-peer transfer; no account needed, limited for large files.
- **Warpinator** — Linux Mint network transfer; no Apple device support.
- **Syncthing** — continuous sync; not an instant AirDrop-style experience.
- **USB / iCloud Drive** — simplest and officially supported path; requires a cable or account.

## Verdict summary
- ✅ **Use:** If you have a Linux desktop and an iPhone, your Wi-Fi card is on the supported list, you want fast AirDrop-style transfers without accounts, or you want bar integration via Omdrop/CLI.
- ❌ **Skip:** If your Wi-Fi card isn't listed, uninterrupted Wi-Fi is mandatory (exclusive mode), you don't want a root service on a corporate/security-sensitive machine, you expect Android/Windows/macOS support, or you need a stable, guaranteed protocol implementation.
