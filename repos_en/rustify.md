# rustify — a Mac app for comparing Rust ports with the original program

**Repo:** https://github.com/erkamyaman/rustify · **Language:** Rust · **License:** MIT

## What does it do?
Rustify is a desktop app that helps move an existing function, command line program or HTTP server to Rust. It can first measure where the program spends time. Then it gives the job to your chosen AI tool, runs old and new versions on the same inputs and compares results. Work stays in a separate checkout.

The app separates two questions: is moving worthwhile, and does the new version do the same work? Assess runs a realistic job once and shows each function's share. If a function uses one tenth of total time, even making it instant speeds the whole by about 11% at most. This simple limit can prevent weeks of needless rewriting.

For a move, the old program's answers are recorded. An agent writes Rust in a separate copy, Rustify builds it and repeats the inputs. If output differs, the agent gets up to two more attempts. A person must still read `work/rust-port` and decide.

## Use cases
- Measure whether moving to Rust could really help speed.
- Rewrite a small command line tool.
- Compare old and new API replies.
- Study a migration task without starting an agent.
- Separate startup and calculation time in a Python script.
- Try turning a Go or Ruby tool into one Rust program.
- Review the prepared task as a team before using an agent.

## Pros
- **It starts with measurement:** it can advise keeping code when the slow part is small.
- **Same-input replay:** output and HTTP status differences are found.
- **Original code is separate:** an agent writes in another checkout.
- **It can prepare a task without AI;** the license is MIT.
- **Six source languages work:** start from Python, JavaScript, TypeScript, Go, Java or Ruby.
- **JSON comparison can change:** ignore spacing and key order while still checking values and array order, reducing false differences.
- **Outgoing data is visible:** the app shows a Pro request before sending it and says function and file names stay local.
- **A first answer is free:** the terminal `worth-it` command may say to keep the original without a Pro key.

## Cons
- **A match is not full proof:** only supplied inputs are tested.
- **Programs run with your permissions:** do not start commands from an untrusted repo.
- **Cancellation is incomplete:** stopping a workload and its children remains open ([#15](https://github.com/erkamyaman/rustify/issues/15)).
- **The ready Mac package targets Apple silicon;** signing and Linux desktop tests are unfinished.
- **Pro scoring sends measurements outside;** use it only if needed. A coding agent may also charge.
- **History may disappear:** saving runs after restart is still a request (#26), so copy important results.
- **Programs with effects may repeat them:** recording can truly send mail, charge money or delete files twice.
- **Someone must know Rust:** if nobody can maintain code that passes, speed becomes another burden.

## Repo health
- **Data as of 2026-12-30:** Stars: **258** · Forks: **29** · Open issues/PRs: **5** · Last commit: [2026-12-27](https://github.com/erkamyaman/rustify/commit/c4d28a24c9056ce149c654444708aeb6792036c5) · Latest release: [v0.4.1](https://github.com/erkamyaman/rustify/releases/tag/v0.4.1) (2026-12-23) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/erkamyaman/rustify)
- Assessment (2026-12-30): **active, early stage** — opened on December 17, 2026, with 0.4.1 released and last changed December 27. The documentation and items were reviewed; no port was made.

## Best practices
- **Scenario:** Decision → **How to use:** Measure a real workload in Assess; a function using 10% of total time cannot double the whole program's speed.
- **Scenario:** Command line → **How to use:** Record empty, broken, large and non-English input, and compare errors too.
- **Scenario:** Safety → **How to use:** Run untrusted repos in a container without network or secrets.
- **Scenario:** Choosing inputs → **How to use:** Add three broken, two empty and one large case to twelve normal examples. Replace personal data with invented values.
- **Scenario:** Speed limit → **How to use:** Compare the Assess ceiling with your goal. If you need 1.3x and the ceiling is 1.1x, look at database or network instead.
- **Scenario:** HTTP service → **How to use:** Test headers, timeouts and simultaneous requests as well as status. Two good replies do not prove equal services.
- **Scenario:** Agent budget → **How to use:** Create only `TASK.md` first. Reduce wide scope to one command, then run it with your account and watch cost.
- **Scenario:** Moving over → **How to use:** Run old and new programs in shadow for a week. Record differences while users still receive old results.
- **Scenario:** Review → **How to use:** Look for `unwrap`, fixed paths and hidden errors in Rust. An input missed in tests may close the live program.

## Alternatives
- **hyperfine** — If you only compare two command speeds before porting.
- **Criterion.rs** — If you will measure existing Rust functions in detail.
- **A small manual move** — If one slow function is easier with your own tests.
- **PyO3** — If only one slow Python function should become a Rust module.
- **py-spy** — If you want to see where a running Python process spends time without moving it.

## Verdict summary
- ✅ **Use:** If you want to measure and then test moving a small program with clear behavior to Rust.
- ❌ **Skip:** If you would run untrusted code or treat passing tests as proof of all behavior.
