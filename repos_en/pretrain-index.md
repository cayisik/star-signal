# pretrain-index — A source-linked index of model pretraining techniques

**Repo:** https://github.com/Sudhendra/pretrain-index · **Language:** TypeScript · **License:** CC0-1.0 (knowledge base and earlier code); new code contributions MIT

## What does it do?
pretrain-index is a searchable knowledge base that collects techniques used in pretraining large models, with sources. Its 360 records hold settings, differences between paper and code, and short test suggestions. Techniques are linked by relations such as "requires", "works well with" or "conflicts with". It can be read through a website, files, command line, API and MCP; it does not train models itself.

Each technique follows the same pattern: what it does, which setting changes, where paper and code differ, and how to build a short trial. Beside these records are 39 full model recipes, 25 lab folders, 14 troubleshooting guides and 17 open questions. You can therefore see the system around a method, not only one number.

Evidence levels run from T1 to T5. T1 means a repeated controlled experiment, T3 a method used in large models without separate testing, and T5 only a hypothesis.

## Use cases
- Find the original paper for a training technique.
- Check known conflicts between two techniques.
- Compare the training recipes of different models.
- Research a training problem from its symptom.
- Give an agent a sourced literature index.
- Show in a seminar how a method developed from earlier work.
- List unanswered questions with sources in a thesis proposal.
- Record a failed experiment beside a popular view.

## Pros
- **Levels of evidence are separate:** repeated experiments, single experiments, industry use, practitioner knowledge and hypotheses are not mixed.
- **A source location is required:** experimental results need a link and a table or section.
- **Scale is stated:** it shows that what helps a small model may reverse in a large one.
- **Many ways in:** Markdown, web, REST, MCP and a command line.
- **The knowledge base is CC0** and can be reused freely.
- **Negative results are welcome:** the project encourages reports of changes that failed and were removed, which can create a more balanced archive.
- **Relations can be searched:** 1,480 links separate methods that work together, evolved from, require or conflict with one another.
- **Hardware is included:** records may state platform and approximate cost per step, reminding readers not to move a paper result directly to their computer.
- **Files are readable by hand:** Markdown keeps content usable as text even if a site or API closes.

## Cons
- **The first content was written with AI help:** the project says errors are possible, so verify critical figures at the source.
- **A working link does not prove a claim:** automatic checks cover titles and addresses, not interpretation.
- **A 100-step test is limited:** it shows memory and setup errors, not success in long training.
- **Not a training system:** you set up data, code infrastructure and hardware separately.
- **There are two licenses:** the knowledge base and earlier code are CC0, new code contributions MIT.
- **Coverage can age quickly:** the field changes constantly.
- **T3 may be misunderstood:** use by a known lab does not prove that a method caused the result, because many settings may have changed together.
- **Terms are difficult for beginners:** this index is not a step-by-step course. New learners need a basic textbook first.
- **Wide coverage limits depth:** text, sound, video, robotics and biology share one place, so specialists must return to original data and experiment details.
- **A short trial may give false confidence:** 100 steps show only that code runs. Measure final success, validation data and total cost separately.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,840** · Forks: **481** · Open issues/PRs: **2** · Last commit: [2026-12-28](https://github.com/Sudhendra/pretrain-index/commit/ab901f2f8fed56422db7aa2863e53606418b7200) · Latest release: [v0.7.1](https://github.com/Sudhendra/pretrain-index/releases/tag/v0.7.1) (2026-12-23) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Sudhendra/pretrain-index)
- Assessment (2026-12-30): **active** — opened on December 19, 2026, with 0.7.1 released. There are few open contributions. The README and license information were reviewed; the records were not all verified one by one.

## Best practices
- **Scenario:** Literature search → **How to use:** Filter by evidence level first, then open the table and section citations of three chosen records in the original papers.
- **Scenario:** Experiment plan → **How to use:** Choose one variable, write the budget and success measure in advance and keep negative results too.
- **Scenario:** Agent use → **How to use:** Require the source address and evidence level in MCP answers.
- **Scenario:** Reproducing → **How to use:** Add the index commit you used to the report; records can change later.
- **Scenario:** Reading a paper → **How to use:** Start with the summary, then find the same number in the original table. Record data amount, model size and starting settings before comparing percentages.
- **Scenario:** Checking conflicts → **How to use:** Do not treat a "conflicts with" link as an absolute ban. Read the scale where it occurred and keep a control group.
- **Scenario:** Correcting a source → **How to use:** Send record name, paper table and correct sentence together. Saying only "this is wrong" makes updates harder.
- **Scenario:** Teaching → **How to use:** Choose T1, T3 and T5 examples on one topic. Ask students why the evidence differs before discussing the method name.
- **Scenario:** Team decision → **How to use:** Record a page's last change and your model size. Before moving an old small result to a larger job, have one owner approve the difference in conditions.

## Alternatives
- **inference-optimization** — If you are researching model serving speed rather than training.
- **Zotero** — If you want to manage your own papers with notes and references.
- **Megatron-LM** — If you need training software rather than an index.
- **Papers with Code archives** — If you want a general link between papers and published code.
- **Semantic Scholar** — If you will search papers and citation networks beyond this field.

## Verdict summary
- ✅ **Use:** If you want to survey pretraining techniques with their sources and evidence levels.
- ❌ **Skip:** If you want working training code, guaranteed settings, or answers that need no source checks.
