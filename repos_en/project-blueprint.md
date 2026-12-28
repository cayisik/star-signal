# Project Blueprint — An agent skill for documenting scope and delivery before coding

**Repo:** https://github.com/ZeeMaicee/project-blueprint · **Language:** Perl · **License:** MIT

## What does it do?
Project Blueprint turns an idea or existing codebase into a phased implementation plan. It links requirements to sources and asks for reviewer approval at each stage.

## Use cases
- Scope a new product.
- Record Figma decisions.
- Document a legacy system.
- Sequence tasks for a coding agent.

## Pros
- Generates AGENTS.md.
- Checks consistency across documents.
- Gives reviewers ownership of the requirements checklist.
- Lean and Custom can omit irrelevant documents.

## Cons
- Four approval stages take time.
- The full set can overwhelm small tasks.
- Documents need upkeep as code changes.
- Security checklists cannot establish runtime safety.

## Repo health
- **Data as of 2026-12-28:** Stars: **137** · Forks: **16** · Open issues/PRs: **2** · Last commit: [2026-12-26](https://github.com/ZeeMaicee/project-blueprint/commit/4bf1d99297130ce349aa3412e739edf26985b0ea) · Latest release: [v1.11.0](https://github.com/ZeeMaicee/project-blueprint/releases/tag/v1.11.0) (2026-12-24) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/ZeeMaicee/project-blueprint)
- Assessment (2026-12-28): active. Record the template version alongside the plan.

## Best practices
- **Scenario:** Headless service → **How to use:** Mark document 09 N/A in Lean mode and record why.
- **Scenario:** Existing design → **How to use:** Map color and type decisions in 09-uiux-spec.md to the original design.
- **Scenario:** Stage close → **How to use:** Review validate-docs.sh output alongside the review-digest.sh summary.

## Alternatives
- **GitHub Issues** — for individual bug tracking.
- **ADRs** — for recording architectural rationale alone.

## Verdict summary
- ✅ **Use:** If people and agents need a shared phased plan tied to requirements.
- ❌ **Skip:** If you have a small fix or nobody to review stages.
