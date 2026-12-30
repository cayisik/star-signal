# BarkLM — Prototype that estimates canine intent from barks and facial images

**Repo:** https://github.com/GudevPatrik/BarkLM · **Language:** Jupyter Notebook · **License:** MIT

## What does it do?
BarkLM is a prototype that tries to estimate possible intents such as play, attention, hunger or anxiety from a dog's bark and face. A Raspberry Pi detects barking and gives a small local estimate. With an API key, sound and an optional face image go to an OpenAI model. The sentence is not a real translation; it is a human summary of a prediction.

The device has seven small steps. A microphone hears sound, a detector finds a bark, features are measured and an optional camera follows the face. A small Raspberry Pi model makes a fast guess. With internet and a key, sound goes to an OpenAI model. The last step turns probabilities for eight intents into a human sentence.

That sentence is the most enjoyable and easiest part to misunderstand. "Will you play with me?" does not mean a dog thinks those words. Behind it are only a play probability and excitement value. Staying silent when unsure is therefore a good design choice.

## Use cases
- Study a device architecture for sound and images.
- Try bark detection on a Raspberry Pi.
- Run a multi-device panel with fake events.
- Design data for dog sound research.
- Study the accuracy gap between synthetic and real sound in a thesis.
- Learn how one panel follows several small devices.
- Prepare reliable label rules with animal behavior experts.

## Pros
- **It shows uncertainty:** it can say it is unsure rather than force a sentence.
- **A local fallback:** the small model still estimates offline.
- **A demo without hardware:** try six fake devices and 400 events.
- **Parts can be replaced,** and the source is MIT.
- **Modules are separate:** microphone, detection, face, model and screen live in different files, so you may use only bark finding.
- **Results name their source:** offline answers say `barknet-edge`, rather than looking like cloud results.
- **Changes can roll out gradually:** trying a new model on a few devices first is useful for small fleet projects.
- **Hardware history is visible:** photos show early cables and one microphone instead of presenting a safe finished harness.

## Cons
- **Accuracy on real dogs is unproven:** the high published result covers only the local model on 800 synthetic clips.
- **The OpenAI route was not measured:** no GPT-6.3 Astra score is in the experiment.
- **Not a pain or disease tool:** do not delay a veterinarian because of its label.
- **Sound and images from home may go to the cloud;** check consent and retention before adding an API key.
- **A rig on a dog may be uncomfortable;** cables, heat and weight need supervision.
- **Intent labels are uncertain from the start:** hunger and attention may sound alike. If experts disagree, model accuracy also becomes unclear.
- **A story may look like evidence:** a field log and dog's name do not replace controlled research.
- **Face tracking may not suit all breeds:** long hair, hanging ears or dark faces can disturb its 46 points.
- **An open microphone records people too:** home speech is sensitive even if a project only wants barks.

## Repo health
- **Data as of 2026-12-30:** Stars: **229** · Forks: **15** · Open issues/PRs: **0** · Last commit: [2026-12-15](https://github.com/GudevPatrik/BarkLM/commit/2b1b0fd655a0493cfc540cdc66c43a4d8f29985f) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/GudevPatrik/BarkLM)
- Assessment (2026-12-30): **quiet prototype** — the GitHub repo was created December 19, 2026, while its last commit is dated December 15; there is no release. The documentation was reviewed; it was not tried on a dog.

## Best practices
- **Scenario:** Trying code → **How to use:** Use demo events and synthetic sound without an API key.
- **Scenario:** Real research → **How to use:** Keep one dog only in training or test, and have several experts observe intent labels.
- **Scenario:** Dog safety → **How to use:** Do not force the device, keep sessions short and remove it at signs of discomfort.
- **Scenario:** Panel trial → **How to use:** Start with six fake devices and test disconnects, late events and wrong model versions. Real dog recordings are not needed for this software check.
- **Scenario:** Labelling → **How to use:** Show ten clips separately to three behavior experts. Keep disagreements as uncertain instead of forcing one class.
- **Scenario:** Independent test → **How to use:** Exclude dogs, homes and microphones used in training. Another day from the same dog does not prove success on a new one.
- **Scenario:** Privacy → **How to use:** Turn the microphone off with a visible button and keep short records. Remove speech before cloud use and show what leaves.
- **Scenario:** Device safety → **How to use:** Keep battery and wires away from a dog's mouth. Use it briefly under supervision and remove it for heat or scratching.
- **Scenario:** Health limit → **How to use:** See a vet for limping, appetite loss or sudden barking even if "pain" does not appear. Do not wait because an app says no.

## Alternatives
- **YAMNet** — If general sound classification is enough.
- **ELAN** — If experts will label dog behavior in video.
- **A veterinarian / behavior expert** — If there is pain, fear or a sudden change.
- **DeepLabCut** — If you want to track animal body points in research video.
- **BirdNET** — If you study bird species in field recordings rather than dog intent.

## Verdict summary
- ✅ **Use:** If you will critically study a multimodal prediction prototype for teaching or research.
- ❌ **Skip:** If you want a reliable translation of your dog or a health decision.
