---
title: "Enrich portfolio content & descriptions"
created: "2026-06-24T06:19:43Z"
status: "approved"
authors: ["TechLead", "User"]
type: "design"
design_depth: "deep"
task_complexity: "medium"
---

# Enrich Portfolio Content & Descriptions — Design Document

## Problem Statement

Content across the portfolio has grown unevenly. The TradePro card is deeply detailed, but the
three secondary project cards (RLab, Kyatrade, DXFeed) are thin, milestone/About/experience copy
is terse, and substantial *already-documented* detail from the résumé and the NDX dashboard
reference never reached the page. We need a balanced enrichment pass that raises every surface to
a consistent richness by surfacing real detail — not padding — in the established terminal/quant
voice.

## Requirements

### Functional
1. **REQ-1** — Enrich all content surfaces (projects, profile/milestones, experience, skills,
   About, Contact, section descriptions). Balanced, not concentrated. *Traces To: REQ-1.*
2. **REQ-2** — Use only facts documented in the résumé + NDX reference. No invented numbers or
   claims. "Richer" = denser real detail per line. *Traces To: REQ-2.*
3. **REQ-3** — Light structure via existing optional fields only (`facts` grids + extra
   highlights on secondary cards). No new components, types, or layout. *Traces To: REQ-3.*

### Non-Functional
1. **REQ-N1** — Voice consistency: one cohesive terminal/quant voice across every surface.
2. **REQ-N2** — Zero regressions: `tsc --noEmit` clean and `npm run build` green; no layout breaks.

### Constraints
- Single source of truth: `Jayavardhan_Jogottu_Resume.docx`, `ndx_dashboard_data_reference.html`.
- Preserve the deliberately terse hero thesis/sub.

## Approach

### Selected Approach
**In-place enrichment via existing fields.** Rewrite copy denser/sharper and populate the existing
optional `facts` arrays + additional highlights on the secondary project cards. A single writer
agent does the whole pass for voice cohesion; a reviewer audits factual traceability; a tester
confirms the build.

*Rationale:* maximizes richness with minimal surface area — no component/type/layout changes means
near-zero regression risk, and a single writer keeps one voice. *Traces To: REQ-3, REQ-N1, REQ-N2.*

### Alternatives Considered
- **New UI presentation (metrics rows, expandable detail, skills-group notes)** — Pros: more
  expressive. Cons: new components/layout work + regression risk. **Rejected because** out of the
  chosen format scope (REQ-3).
- **Persuasive/expressive rewrite** — Pros: warmer, recruiter-facing. Cons: risks overclaiming and
  dilutes the terse aesthetic. **Rejected because** conflicts with REQ-2 (strict facts).

### Decision Matrix
| Criterion | Weight | In-place (existing fields) | New presentation | Persuasive rewrite |
|---|---|---|---|---|
| Factual fidelity (REQ-2) | 35% | 5: strict, source-traced | 5 | 3: framing risk |
| Regression risk (REQ-N2) | 25% | 5: no layout change | 2: new components | 4 |
| Voice consistency (REQ-N1) | 20% | 5: one writer | 4 | 3 |
| Richness gain (REQ-1) | 20% | 4: facts + denser copy | 5 | 4 |
| **Weighted total** | | **4.75** | 3.85 | 3.45 |

## Architecture

Content-only; no runtime architecture change. Data flow unchanged:

```
src/data/*.ts (profile, projects, experience, skills)  ─┐
src/components/sections/*.tsx (copy + SectionHeader desc)├─→ existing components → rendered UI
résumé + NDX reference (ground truth) ──(informs)───────┘
```

Key interface touched: `Project.facts?: { k: string; v: string }[]` (existing optional field) now
populated for RLab/Kyatrade/DXFeed.

## Agent Team

| Phase | Agent(s) | Parallel | Deliverables |
|-------|----------|----------|--------------|
| 1 | copywriter | No | Enriched copy across all content files |
| 2 | code-reviewer | Yes (with 3) | Factual-traceability + voice-consistency audit |
| 3 | tester | Yes (with 2) | `tsc --noEmit` + `npm run build` green |

## Risk Assessment

| Risk | Severity | Likelihood | Mitigation |
|------|----------|------------|------------|
| Fabricated/unsupported claim | HIGH | LOW | Phase 2 audits every claim vs source; block on any |
| Voice drift across surfaces | MEDIUM | LOW | Single writer (Phase 1) + Phase 2 consistency check |
| TS type/build break from edits | MEDIUM | LOW | Phase 3 tsc + build gate; only existing fields used |
| Over-long copy vs terse aesthetic | LOW | MEDIUM | "Denser signal, not more words" voice spec |

## Success Criteria

1. Secondary project cards (RLab/Kyatrade/DXFeed) reach TradePro-level richness (denser blurb,
   ≥4 highlights, populated `facts` grid).
2. Every new claim is traceable to the résumé or NDX reference (Phase 2 verified).
3. `tsc --noEmit` clean and `npm run build` green; no layout regressions on spot-check.
4. Voice reads consistent with the established terminal/quant tone across all surfaces.
