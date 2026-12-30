# leanvidhan — A Lean model of amendments to India’s Constitution

**Repo:** https://github.com/Kuberwastaken/leanvidhan · **Language:** Lean · **License:** Apache-2.0

## What does it do?
Leanvidhan presents India's 1949 Constitution and 106 amendments as 710 edits a computer can follow. You can see when words were added or removed. Lean 4 checks selected quotations against sources. The site also explores references between laws and effects of hypothetical changes.

The project does two different jobs. First it begins with the 1949 text and applies every amendment in order. If the result differs from an official edition, it finds where, such as a line lost at a page break. Second, it searches present laws for states, offices or acts that no longer exist. The first compares text; the importance of the second often needs a lawyer.

You can also write an imagined amendment. The tool shows which references would point to nothing if an article disappeared. It does not decide whether a change is fair, constitutional or workable.

## Use cases
- Trace the history of constitutional wording.
- Research references to old articles or repealed laws.
- See which parts of legal text a machine can verify.
- Try the textual effect of a change for teaching.
- Help a journalist find which articles changed in an emergency period.
- Use its data plan as an example for another country's text history.
- Compare a lost word or line in a printed law with its source.

## Pros
- **Amendments can be replayed:** reconstruct dates between old and current text.
- **Quotation checks:** text differences are compared with sources.
- **A visual history:** colors show which amendment supplied words.
- **A limits section** and Apache 2.0 source license.
- **Numbers have records:** 2,321 problem places, 23 article differences and word counts are explained in findings rather than only headlines.
- **Official pages are linked:** proved print findings compare both quotations with the PDF page.
- **Ideas can be tested in a browser:** see affected references without installing Lean.
- **Old words remain:** removed text is counted in historic powers, unlike comparisons using only today's constitution.

## Cons
- **Lean does not prove legal interpretation:** quotations may match while the meaning remains a human judgment.
- **No expert review:** the README states that lawyers and peer reviewers have not checked it.
- **Some findings are disputed:** the "proved" label for Article 168 awaits correction (#10), and missing or outdated results are reported (#11).
- **Its collection of central laws ends in 2023;** do not use it as current law.
- **Specific to India;** it does not directly analyze another constitution.
- **More rules do not mean more real power:** rising from 39 to 109 rules does not prove an institution became three times stronger.
- **Sources end at different times:** the constitution and central-law collection do not share a final date, so do not join them as equal current sources.
- **Labels can mislead beginners:** "proved" may be correct for matching text while a reader hears legal certainty.
- **Some proposals were unreadable:** 206 of 272 downloaded bills were suitable, and missing ones may affect a pattern.

## Repo health
- **Data as of 2026-12-30:** Stars: **253** · Forks: **42** · Open issues/PRs: **7** · Last commit: [2026-12-14](https://github.com/Kuberwastaken/leanvidhan/commit/d2c49c54e5cf050c0edb88f1b5d9706bd50c44b0) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/Kuberwastaken/leanvidhan)
- Assessment (2026-12-30): **quiet research** — opened on December 8, 2026, last changed December 14. The documentation and corrections were reviewed; legal findings were not verified.

## Best practices
- **Scenario:** Citation → **How to use:** Open a site result separately in the official text and amendment Act.
- **Scenario:** Research → **How to use:** Distinguish "text matched exactly" from "legal conclusion proved".
- **Scenario:** Sourcing → **How to use:** Give the commit and data date, and check disputes in #10 and #11.
- **Scenario:** News use → **How to use:** Open the official PDF page and amending act for a wrong quotation. Do not cite only a leanvidhan image.
- **Scenario:** Current law → **How to use:** State the data date first. Check official sources before calling a law after 2023 invalid.
- **Scenario:** Separate labels → **How to use:** Use columns for text difference, researcher reading and expert view. Put disputed items such as #10 in the middle.
- **Scenario:** Another country → **How to use:** Model two versions of one short act first. Resolve official text and effective dates before a full constitution.
- **Scenario:** Teaching → **How to use:** Have students predict one article change, show broken references and discuss social effects separately.
- **Scenario:** Repeating → **How to use:** Fix data commit and Lean version. Match 710 edits and PDF hashes before using later numbers.

## Alternatives
- **India Code** — If you need current official law.
- **Git** — If word differences between two documents are enough.
- **A legal expert** — If you will decide on rights, a case or duties.
- **Akoma Ntoso** — If laws should live in standard machine-readable XML.
- **Catala** — If you want to program legal rules involving calculations such as taxes or benefits.

## Verdict summary
- ✅ **Use:** If you are researching the text history of India's Constitution and formal checking.
- ❌ **Skip:** If you need binding legal advice, fully current law or another country's law.
