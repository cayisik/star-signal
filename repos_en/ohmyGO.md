# ohmyGO — checks for agent edits in Go projects

**Repo:** https://github.com/boracomet/ohmyGO · **Language:** Go · **License:** MIT

## What does it do?
Pairs Go development guidance with standalone command-line tools. The audit command scans syntax trees for discarded errors.

## Use cases
- Review agent code.
- Compare outputs after porting a function to Go.

## Pros
- Tools work without an agent.
- The porting guide starts with profiling.

## Cons
- Strict lint rules can flood older projects with warnings.
- Static checks can miss goroutine leaks.

## Repo health
- **Data as of 2026-12-28:** Stars: **144** · Forks: **6** · Open issues/PRs: **0** · Last commit: [2026-12-08](https://github.com/boracomet/ohmyGO/commit/da37be8e19d9a715259c2c26d3ee485f0db5c95f) · Latest release: [v0.3.1](https://github.com/boracomet/ohmyGO/releases/tag/v0.3.1) (2026-12-07) · Last push: 2026-12-08 · Archived: no · [GitHub](https://github.com/boracomet/ohmyGO)
- Assessment (2026-12-28): The 0.3 series is available. Pilot rules on one package.

## Best practices
- **Scenario:** Audit → **How to use:** Inspect return types behind BLANK_ERROR_DROP findings.
- **Scenario:** Porting → **How to use:** Save sample outputs from the original as fixtures.

## Alternatives
- **go vet** — standard checks.
- **golangci-lint** — configurable linting.

## Verdict summary
- ✅ **Use:** Agents and people need shared checks.
- ❌ **Skip:** Basic Go checks suffice.
