# inference-optimization — A searchable library of language model inference optimizations

**Repo:** https://github.com/lxe/inference-optimization · **Language:** JavaScript · **License:** CC0-1.0

## What does it do?
inference-optimization is a searchable resource on running language models faster with fewer resources. Each record, gathered from papers, software and experiments, describes implementation, measurements, conditions and trade-offs. Failed attempts are included. It can be read in a browser, as Markdown or through a public API; it does not speed up a model by itself.

Records do more than say "faster". They include hardware, model and bottleneck. Applying one technique without knowing whether memory, text creation or user load slows you can mislead you.

Read files on the web or as Markdown. A local browser builds SQLite search from those files, so rebuild its index after a change. This library does not alter your model server.

## Use cases
- Look for a technique suited to your hardware.
- Learn the trade-offs of caching and quantization.
- Find the conditions behind a speed claim.
- Give a research agent a sourced technical index.
- Prepare to separate network, model and queue delay.
- Find the model and card behind a published speed claim.
- Turn past team experiments into a short decision note.

## Pros
- **Negative results are included:** you can avoid repeating a path that failed.
- **A hardware filter:** search for specific cards such as the H200.
- **Readable files:** the Markdown copy works even if the site closes.
- **The CC0 license** frees original content and code for reuse.
- **Technique and source stay separate:** someone can update explanation and hardware notes without changing the original paper.
- **Search uses several facts:** the API filters by hardware, model, class and source together rather than making you scan hundreds of files.
- **Missing links are not invented:** an unclear PR or source stays open, showing a researcher that more work is needed.
- **Plain text remains:** if the web page stops, you can keep the index in Git and see changes by line.
- **Failure is useful too:** a rejected experiment explains when not to repeat it or when another condition may be worth trying.
- **It connects to other tools:** the public API returns JSON, so your source list or research agent can use the same filters.

## Cons
- **Results cannot be compared directly:** models, batch sizes and hardware may differ.
- **Not a serving tool;** install vLLM or another engine separately.
- **Third-party rights remain:** CC0 does not cover cited papers and code.
- **A short README:** the number of records and verification method are not detailed on the main page.
- **Local search needs Node.js 22.12+,** and the index must be rebuilt when Markdown changes.
- **The most-starred idea may not solve your problem:** search helps, but you must first measure which part of your system is slow.
- **Sources change:** an old paper or commit number may not describe today's program.
- **It is not a full recipe:** a short entry does not contain every step for safe, equal-quality work on a live server.
- **Percentages do not add up:** two changes reducing the same delay do not create the sum of both listed gains.

## Repo health
- **Data as of 2026-12-30:** Stars: **608** · Forks: **104** · Open issues/PRs: **1** · Last commit: [2026-12-22](https://github.com/lxe/inference-optimization/commit/b1bb9ce37775a35651ed3dbb9c5c7b1ef251afd1) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/lxe/inference-optimization)
- Assessment (2026-12-30): **usable and recent** — opened on December 9, 2026, last changed December 22. The README was reviewed; technical records were not checked one by one.

## Best practices
- **Scenario:** Choosing a technique → **How to use:** Measure your bottleneck first; if memory is the problem, do not look only at speed.
- **Scenario:** Verifying → **How to use:** Check the model, hardware, batch and latency type in the original experiment.
- **Scenario:** Trial → **How to use:** Make one change and compare quality and speed together on the same prompts.
- **Scenario:** First measurement → **How to use:** Divide response time into sending, preparation and first word. Find the largest part before trying the strangest idea in the library.
- **Scenario:** Filtering → **How to use:** Record hardware, model size and simultaneous requests. The same graphics card name alone does not make a result fit your work.
- **Scenario:** Source check → **How to use:** Look for quality, memory and errors beside speed in the original table. Do not repeat a result from the short summary alone.
- **Scenario:** Small trial → **How to use:** Change one setting, repeat 50 requests three times and record both middle and worst times. Keep weight and code version.
- **Scenario:** Team report → **How to use:** Write why an unsuccessful method was dropped and when. A new person should not repeat the same long trial without knowing.
- **Scenario:** Local index → **How to use:** Run `npm run catalog` after changing Markdown, then check that search truly shows the new record.
- **Scenario:** Keeping quality → **How to use:** Compare short, long and multilingual answers blindly. Do not mark a gain successful if equal speed comes with less correct answers.
- **Scenario:** Old links → **How to use:** Open sources used by your team every three months. Find the original paper version or commit instead of moving to a new page with a similar title.

## Alternatives
- **pretrain-index** — If you want pretraining techniques rather than model serving.
- **vLLM documentation** — If you will set up and tune one engine.
- **Nsight Systems** — If you will measure where time goes in your own workload.
- **vLLM Performance Dashboard** — If you want published measurements for selected vLLM settings.
- **MLPerf Inference** — If you need broad hardware comparison under standard conditions.

## Verdict summary
- ✅ **Use:** If you want to see the source of a speed technique and the conditions where it fails.
- ❌ **Skip:** If you expect a package that speeds up a model automatically or a guaranteed gain on your hardware.
