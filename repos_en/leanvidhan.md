# leanvidhan — A Lean model of amendments to India’s Constitution

**Repo:** https://github.com/Kuberwastaken/leanvidhan · **Language:** Lean · **License:** Apache-2.0

## What does it do?
Leanvidhan presents India's 1949 Constitution and 106 amendments as 710 edits a computer can follow. You can see when words were added or removed. Lean 4 checks selected quotations against sources. The site also explores references between laws and effects of hypothetical changes.

## Use cases
- Trace the history of constitutional wording.
- Research references to old articles or repealed laws.
- See which parts of legal text a machine can verify.
- Try the textual effect of a change for teaching.

## Pros
- **Amendments can be replayed:** reconstruct dates between old and current text.
- **Quotation checks:** text differences are compared with sources.
- **A visual history:** colors show which amendment supplied words.
- **A limits section** and Apache 2.0 source license.

## Cons
- **Lean does not prove legal interpretation:** quotations may match while the meaning remains a human judgment.
- **No expert review:** the README states that lawyers and peer reviewers have not checked it.
- **Some findings are disputed:** the "proved" label for Article 168 awaits correction (#10), and missing or outdated results are reported (#11).
- **Its collection of central laws ends in 2023;** do not use it as current law.
- **Specific to India;** it does not directly analyze another constitution.

## Repo health
- **Data as of 2026-12-30:** Stars: **253** · Forks: **42** · Open issues/PRs: **7** · Last commit: [2026-12-14](https://github.com/Kuberwastaken/leanvidhan/commit/d2c49c54e5cf050c0edb88f1b5d9706bd50c44b0) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/Kuberwastaken/leanvidhan)
- Assessment (2026-12-30): **quiet research** — opened on December 8, 2026, last changed December 14. The documentation and corrections were reviewed; legal findings were not verified.

## Best practices
- **Scenario:** Citation → **How to use:** Open a site result separately in the official text and amendment Act.
- **Scenario:** Research → **How to use:** Distinguish "text matched exactly" from "legal conclusion proved".
- **Scenario:** Sourcing → **How to use:** Give the commit and data date, and check disputes in #10 and #11.

## Alternatives
- **India Code** — If you need current official law.
- **Git** — If word differences between two documents are enough.
- **A legal expert** — If you will decide on rights, a case or duties.

## Verdict summary
- ✅ **Use:** If you are researching the text history of India's Constitution and formal checking.
- ❌ **Skip:** If you need binding legal advice, fully current law or another country's law.
