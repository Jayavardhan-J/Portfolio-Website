---
title: "Enrich portfolio content & descriptions — Implementation Plan"
design_ref: "docs/maestro/plans/2026-06-24-enrich-portfolio-content-design.md"
created: "2026-06-24T09:03:00Z"
status: "approved"
total_phases: 3
estimated_files: 9
task_complexity: "medium"
---

# Enrich Portfolio Content & Descriptions — Implementation Plan

## Plan Overview

- **Total phases**: 3
- **Agents involved**: copywriter, code-reviewer, tester
- **Estimated effort**: One cohesive content pass (≈9 files), then a parallel audit + build gate.

## Dependency Graph

```
Phase 1 (copywriter, write)
        ├──> Phase 2 (code-reviewer, audit)   ┐ parallel @ depth 1
        └──> Phase 3 (tester, build)          ┘
```

## Execution Strategy

| Stage | Phases | Execution | Agent Count | Notes |
|-------|--------|-----------|-------------|-------|
| 1 | Phase 1 | Sequential | 1 | All content enrichment (one voice) |
| 2 | Phase 2, Phase 3 | Parallel | 2 | Read-only audit + build gate, no file conflict |

## Phase 1: Enrich all content
### Objective
Densify copy and populate existing optional fields across all content surfaces, using only
documented facts, in the established terminal/quant voice.
### Agent: copywriter
### Parallel: No
### Files to Modify
- `src/data/projects.ts` — RLab/Kyatrade/DXFeed: denser blurbs, +1 highlight each, add `facts[]`.
- `src/data/profile.ts` — sharper `milestones[].detail`; densify `summary`; keep thesis/sub terse.
- `src/data/experience.ts` — concrete specifics in `roleHighlights`; polish `pipeline[].detail`.
- `src/data/skills.ts` — completeness vs résumé; tighten labels.
- `src/components/sections/About.tsx` — densify 3 paragraphs + 3 capability bodies.
- `src/components/sections/Contact.tsx` — sharpen intro/availability copy.
- `src/components/sections/Skills.tsx`, `Projects.tsx`, `Track.tsx` — sharpen `SectionHeader` `description`.
### Implementation Details
Strict facts only (source: résumé + NDX reference). Only the existing optional `Project.facts`
field is newly populated — no type/component/layout changes. Preserve TS structure exactly.
### Validation
- Output compiles against existing types (verified in Phase 3).
### Dependencies
- Blocked by: None — Blocks: 2, 3

## Phase 2: Factual & voice audit
### Objective
Confirm every new claim traces to the résumé/NDX reference (no fabrication) and the voice is
consistent across surfaces; confirm no type/structure changes.
### Agent: code-reviewer
### Parallel: Yes
### Files to Modify
- None (read-only review).
### Validation
- Findings classified; Critical/Major (e.g. any unsupported claim) block completion.
### Dependencies
- Blocked by: 1 — Blocks: None

## Phase 3: Typecheck & build
### Objective
Confirm the enriched content compiles and builds with no regressions.
### Agent: tester
### Parallel: Yes
### Files to Modify
- None (runs commands only).
### Validation
- `npx tsc --noEmit` clean; `npm run build` green.
### Dependencies
- Blocked by: 1 — Blocks: None

---

## File Inventory

| # | File | Phase | Purpose |
|---|------|-------|---------|
| 1 | `src/data/projects.ts` | 1 | Enrich secondary cards + facts grids |
| 2 | `src/data/profile.ts` | 1 | Milestone details + summary |
| 3 | `src/data/experience.ts` | 1 | Role highlights + pipeline detail |
| 4 | `src/data/skills.ts` | 1 | Completeness + labels |
| 5 | `src/components/sections/About.tsx` | 1 | Paragraphs + capability bodies |
| 6 | `src/components/sections/Contact.tsx` | 1 | Intro/availability copy |
| 7 | `src/components/sections/Skills.tsx` | 1 | Section description |
| 8 | `src/components/sections/Projects.tsx` | 1 | Section description |
| 9 | `src/components/sections/Track.tsx` | 1 | Section description |

## Risk Classification

| Phase | Risk | Rationale |
|-------|------|-----------|
| 1 | MEDIUM | Broad file touch, but copy-only with strict-fact constraint; reversible |
| 2 | LOW | Read-only audit |
| 3 | LOW | Read-only build verification |

## Execution Profile

```
Execution Profile:
- Total phases: 3
- Parallelizable phases: 2 (in 1 batch)
- Sequential-only phases: 1
- Estimated parallel wall time: ~1 writer pass + 1 parallel audit/build batch
- Estimated sequential wall time: ~1 writer pass + audit + build serially

Note: Native subagents run without user approval gates; tool calls auto-approved.
```
