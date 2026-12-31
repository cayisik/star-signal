# CorridorKey2.0 — A local video tool that extracts foreground color and opacity separately from green and blue screen footage

**Repo:** https://github.com/nikopueringer/CorridorKey2.0 · **Language:** Python · **License:** Corridor Key Licence 2.0 (CC BY-NC-SA 4.0 with additional terms)

## What does it do?

Imagine an actor turning quickly in front of a green screen. The backdrop shows between strands of hair, movement blurs the strands, and green light reflects onto the shoulders. A hard cut around the actor loses the finer strands. Widen the outline slightly and a green halo appears against the new background. CorridorKey 2.0 estimates both the opacity of the foreground at each pixel and the color of that foreground. The first output is called an alpha matte. The second lets an artist correct the color of the hair independently while keeping the matte intact.

Zachary Harris developed the model with Niko and Corridor Digital. It offers three ways to work. For a simple shot of a single presenter, feed it the footage directly. For a shot with two people, prepare a first-frame mask showing the person you want in white and everything else in black. The model processes overlapping groups of frames and carries its earlier prediction into the next group. If you already have rough masks drawn for every frame, supply them as a video. This lets the artist guide subject selection while evaluating how the model interprets the edges.

Setup requires Git, FFmpeg and a CUDA build of PyTorch. The team tested PyTorch 2.9.1 with torchvision 0.24.1. After installing those packages and the dependencies in `requirements.txt` in a virtual environment, run `python scripts/download_weights.py` to download about 5 GB. The main weights come from [Hugging Face](https://huggingface.co/nikopueringer/CorridorKey2.0). NVIDIA C-RADIO, Microsoft MoGe-2 and Google DeepMind RVM come from their respective publishers. Subsequent runs use local files. Once setup is complete, the Windows and Linux launchers walk you through the options.

For a first test, run `python infer.py --input shot.mp4 --output_dir test --num_frames 100 --start_mode middle --outputs alpha fg checker` to sample 100 frames from the middle of the shot. Check the alpha for holes in the jacket, the foreground for residual green and the checkerboard preview for edge movement. Then play the same segment over the intended background. Where dark hair meets a bright sky, playback can reveal flicker that is easy to miss in a still.

## Use cases

- **Advertising.** Test how windblown hair and motion blur look against a replacement background in a short segment before asking the client for approval.
- **Virtual studios.** Extract the presenter and alpha once and reuse both across multiple sets.
- **Visual effects teams.** Supply an artist’s rough frame-by-frame mask as guidance and identify the frames that still need manual cleanup.
- **Batch processing.** Process a folder of clips from a day’s shoot. Place first-frame masks beside the footage using the launcher’s naming convention, `<clip>FrameHint.png`.

## Pros

- **Adjustable guidance.** Simple shots need no prepared matte. For difficult shots, add a first-frame hint to the same command and compare the two results.
- **Preserved resolution.** By default, the network adds padding internally and crops it away on output. Matching the original dimensions makes the layers easier to align.
- **Flexible delivery.** EXR output can put foreground and alpha in separate sequences. The `cutout` option combines color corrected for screen spill and alpha in one file.
- **Local processing.** Once the weights are ready, footage can stay on the workstation. The normal video path streams long clips without keeping the entire file in memory.

## Cons

- **Limited hardware support.** The documented path requires an NVIDIA RTX 30 series card or newer. The stated minimum is 4 GB of VRAM through 1440p and 6 GB for 4K. The main branch has no supported Apple Silicon setup.
- **Memory savings may affect quality.** At 1440p on a 4 GB card, the first stage can drop to a single frame. Less information from adjacent frames can reduce consistency along hair and fabric edges.
- **Manual color management.** The program does not use video color tags to convert LogC, PQ or HLG. Choosing EXR output cannot recover highlight detail already lost during input preparation.
- **Distribution restrictions.** You can use the resulting footage commercially. The [license](https://github.com/nikopueringer/CorridorKey2.0/blob/master/LICENSE) prohibits paid API access. Integration into commercial software requires a separate written agreement. Published derivatives must be freely accessible, retain the CorridorKey name and carry the same license.
- **Additional cost for large organizations.** If the relevant corporate group exceeded US $20 million in total gross revenue in its last completed fiscal year, it must purchase a plugin seat for each person using the tool.

## Repo health

- **Data as of 2026-12-31:** Stars: **2438** · Forks: **279** · Open issues/PRs: **20** · Last commit: [2026-10-15](https://github.com/nikopueringer/CorridorKey2.0/commit/485f5e9ab759ead6138cc990776184b59d6ea971) · Latest release: No GitHub Release
- Assessment: Stale. GitHub lists 20 open pull requests and no open issues. The latest commit updated contact details. Proposed changes for [Apple Silicon support](https://github.com/nikopueringer/CorridorKey2.0/pull/23) and [automatic memory estimation](https://github.com/nikopueringer/CorridorKey2.0/pull/11) remain unmerged. The latter reports an out-of-memory error on the first run with a 32 GB RTX 5090. This review covers the code at `485f5e9` and its documentation. We did not run the model or independently measure speed or image quality.

## Best practices

- **Scenario:** An actor emerges from behind a pillar. → **How to use:** Start with `--hint_first_frame actor.png`. If selection switches to another person, try `--hint_video mask.mp4`. On overlapping frames, the [runtime](https://github.com/nikopueringer/CorridorKey2.0/blob/485f5e9ab759ead6138cc990776184b59d6ea971/corridorkey/runtime.py#L488-L500) gives its previous prediction priority. Add `--no_carry_hint` to use the artist’s mask as guidance on every pass.
- **Scenario:** Frames in an EXR sequence appear out of order. → **How to use:** The [reader](https://github.com/nikopueringer/CorridorKey2.0/blob/485f5e9ab759ead6138cc990776184b59d6ea971/corridorkey/video_io.py#L65-L70) sorts filenames alphabetically. To keep `10.exr` from appearing before `2.exr`, use consistent padding such as `0002.exr` and `0010.exr`.
- **Scenario:** A 4K shot runs out of memory. → **How to use:** Close other GPU applications. Retry the segment where automatic selection failed with `--low_vram --hann_chunk 2 --hann_stride 1`. Inspect edges for flicker before processing the entire shot.
- **Scenario:** Editorial needs a linear EXR sequence. → **How to use:** Process linear source frames with `--frame_dir_linear --frame_dir_fps 24 --output_format exr --outputs cutout`. Match the frame rate to the source. Set the reader to interpret color as straight, with no alpha premultiplication. Otherwise translucent edges may darken.

## Alternatives

- **After Effects Keylight** — Try this first for evenly lit screens when you want to tune edges manually within an existing composition.
- **DaVinci Resolve Fusion Delta Keyer** — A good fit for teams keeping color corrections and masking in the same Fusion project.
- **Official CorridorKey plugin** — If you prefer to avoid managing Python environments, check support for your editing application and hardware before purchasing.

## Verdict summary

- ✅ **Use:** If you have a compatible NVIDIA GPU and want to adjust opacity and foreground color separately in shots with fine hair or motion blur.
- ❌ **Skip:** If you need to run the main branch on Apple Silicon alone or plan to offer paid inference without a separate agreement.
