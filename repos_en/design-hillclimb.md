# design-hillclimb — An agent skill for evaluating UI edits with independent model scores

**Repo:** https://github.com/amElnagdy/design-hillclimb · **Language:** JavaScript · **License:** MIT

## What does it do?
design-hillclimb is an agent skill that improves one interface screen step by step through scores from different AI models. The coding agent cannot score its own work. Three judges see only screenshots and a brief; losing changes are reverted. You can also request a critique without editing files.

## Use cases
- Fix attention order on a pricing page.
- Get independent opinions on settings.
- Compare old and new design blindly.
- Audit an interface without changing code.

## Pros
- **It reduces conflict of interest:** the coding model cannot judge.
- **It measures unstable scores:** the first screen is assessed twice.
- **Looking good is not enough:** most judges must pick the new version without a meaningful score drop.
- **Reversible** and MIT licensed.

## Cons
- **Many calls:** three judges with a baseline and four rounds require 30 assessments.
- **Model taste is not user evidence:** it does not prove sales, errors or ease of learning.
- **Screenshots go to outside models;** hide customer data.
- **Text in an image may influence a judge:** a prompt injection warning waits in PR #1.
- **Keyboard and motion need separate tests;** maintenance stopped December 12.

## Repo health
- **Data as of 2026-12-30:** Stars: **267** · Forks: **22** · Open issues/PRs: **1** · Last commit: [2026-12-12](https://github.com/amElnagdy/design-hillclimb/commit/b339976333ea47fb85fc8483bb823443a765912c) · Latest release: none · Last push: 2026-12-12 · Archived: no · [GitHub](https://github.com/amElnagdy/design-hillclimb)
- Assessment (2026-12-30): **quiet** — opened on December 12, 2026 and last changed the same day. The documentation was reviewed; no judge round was run.

## Best practices
- **Scenario:** Low budget → **How to use:** Ask for "report only" first and fix one problem all three judges found.
- **Scenario:** Fair comparison → **How to use:** Use the same fake data, language, window and error state each round.
- **Scenario:** Final decision → **How to use:** Try the winning screen with at least five real users and only a keyboard.

## Alternatives
- **impeccable** — If you want an agent to find known design faults with fewer calls.
- **axe-core** — If you want repeatable accessibility checks.
- **User testing** — If you need to learn whether the design really works.

## Verdict summary
- ✅ **Use:** If you will improve one important screen with model critiques and a fixed budget.
- ❌ **Skip:** If the screen is private, real user evidence is needed, or thirty model calls cost too much.
