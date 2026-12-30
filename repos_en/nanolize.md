# nanolize — Agent tools for simplifying codebases and producing Blender scenes

**Repo:** https://github.com/NVlabs/nanolize · **Language:** Python · **License:** Apache-2.0

## What does it do?
nanolize is a three-part agent toolkit published by an NVIDIA research team. The main tool rewrites a codebase with less code and compares the behavior you want to keep with the original. The `nano-coding` skill helps an agent write lean code from the start. Nano Code2Video manages agents that turn a scene brief into Blender code and a film.

The three paths are independent. The lightest copies one `SKILL.md` file into an agent folder and needs no background service. To shrink an existing repo, install the command line tool with Python 3.11+ and Git. The film harness is heaviest and needs Blender 4.5 LTS, FFmpeg, Slurm and shared storage. Before paid work, the README recommends a two-second CPU trial with stand-in agents.

"Nano" here does not mean a small AI model. The goal is to do the same work with shorter and clearer code. Its value depends on how well you describe behavior that must not disappear.

## Use cases
- Simplify a bloated project in a separate worktree.
- Reduce needless layers written by an agent in a new project.
- Shrink the script behind a code-generated video without breaking the picture.
- Bring a sample project down to a readable size for teaching.
- Produce a Blender film on a Slurm cluster.
- Compare which of two agent-written versions is easier to read.
- Plan model spending and graphics hours before making a film.

## Pros
- **It leaves your files alone:** the rewrite happens in an isolated worktree.
- **It compares behavior:** you choose the capabilities to keep; for video, picture and sound are checked.
- **Skills can be used separately:** copy them without a cluster or background service.
- **Strong published results:** an average 45.3% fewer tokens is reported across 9 Python repos and 58.8% across 14 multi-language ones.
- **It does not hide the cost:** model and GPU use for the sample films is given in a table.
- **There is a four-second example:** a marble rolling across a desk tests the whole setup before a large film.
- **Several agents are covered:** separate skill paths are written for Claude Code, Codex, Gemini/Antigravity and Cursor.
- **Work gathers in its own copy:** the film harness asks for a separate checkout and does not mix with main repo history.
- **The skill is easy to undo:** `nano-coding` is only a copied instruction file; remove its folder if you dislike it, and it adds no runtime dependency.

## Cons
- **Take care on macOS:** a user reports that a job opened hundreds of processes and crashed the system three times in a day; the item is open ([#114](https://github.com/NVlabs/nanolize/issues/114)).
- **Film production can be very expensive:** a 30-second example shows about $704 in model cost and a 422-second film $15,585, excluding GPU charges.
- **A heavy film setup:** it needs Linux, Slurm and four CUDA GPUs on one node.
- **Only the behavior you choose is preserved:** a feature you did not test can disappear silently.
- **Late failure on large repos:** past a 32 MiB record limit a job may fail after 20-34 minutes ([#116](https://github.com/NVlabs/nanolize/issues/116)).
- **No releases are published,** and agent sessions are billed separately.
- **Showcase results are not one attempt:** the table includes support sessions, several runs and manual edits for one production.
- **Copying is expensive on macOS:** a Linux-only `cp` option fails, so each check may copy `node_modules` (#117).
- **Even a filename may stop work:** a tracked file containing a colon breaks the structure index (#115); scan names first.
- **Fewer tokens do not guarantee easier care:** short code may be more abstract, and the team must be able to explain it.
- **The cost table is a real warning:** the 30-second "The Rooftop Pear Tree" used $8,534 in model spending. A short video does not mean a small budget.

## Repo health
- **Data as of 2026-12-30:** Stars: **4,563** · Forks: **373** · Open issues/PRs: **30** · Last commit: [2026-12-30](https://github.com/NVlabs/nanolize/commit/8e7d3a89d32c5876847bc0dd93efb474f0e287f9) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/NVlabs/nanolize)
- Assessment (2026-12-30): **active** — opened on December 4, 2026, with fixes continuing. The savings come from the team's own examples. The documentation and reports were read; the tool was not run.

## Best practices
- **Scenario:** Cheapest start → **How to use:** Install only the `nano-coding` skill and look at the before/after difference on a small task.
- **Scenario:** Existing repo → **How to use:** Run `nanolize doctor`, supply a clean Git copy and select one by one the behaviors that must not be lost.
- **Scenario:** macOS → **How to use:** Until the item is closed, keep parallelism low, close other heavy work or run it on a Linux machine.
- **Scenario:** Video project → **How to use:** Do not settle for one size; use `sizes=all` for vertical and horizontal delivery and `accept=exact` for identical output.
- **Scenario:** Behavior list → **How to use:** Write command output, error messages, data format and offline behavior separately; do not trust main tests alone.
- **Scenario:** Budget → **How to use:** Run one module first, record tokens and estimate the full repo from it; do not leave sessions unattended.
- **Scenario:** Acceptance → **How to use:** Run the new version in a shadow environment for a week and compare speed and error logs before merging.
- **Scenario:** Preparing tests → **How to use:** Save five outputs from real user flows before rewriting. Reject simplification if new code passes unit tests but breaks these outputs.
- **Scenario:** Cluster use → **How to use:** Review shared folder permissions before agents run, keep `site.json` out of the repo and read the estimate before the paid `supply` command.

## Alternatives
- **ponytail** — If you only want a light skill that makes an agent write less code.
- **cinecode** — If you want to make a short film in code without a cluster.
- **Manual refactoring** — If you want to see every step in a critical project with weak tests.
- **repomix** — If you only want smaller agent context without changing code.
- **knip** — If finding unused files and dependencies in JavaScript is enough.

## Verdict summary
- ✅ **Use:** If you want to shrink a well-tested project in a measured way or teach an agent leaner habits.
- ❌ **Skip:** If you have no tests, plan to run the film setup on one laptop, or cannot limit agent spending.
