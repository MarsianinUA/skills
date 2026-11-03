# Architecture Plan Template

Use this structure for `architecture-plan-<topic-slug>.md`. Omit sections that are clearly irrelevant, but keep the distinction between core decisions and optional assumptions, the Module Boundaries, and the Interaction Map.

Output guidance:

- Aim for about 350 lines. Shorter is better when the architecture remains clear; longer is acceptable when core contracts, decisions, or precedent research need the space.
- Follow DRY/SSOT: do not duplicate existing or external code, schemas, configs, docs, or long snippets. Link to files, symbols, docs, commits, issues, and source URLs instead.
- Include short interface shapes only when they define a contract that is not already available by link.

```markdown
# Architecture Plan: <Topic>

Status: Ready for implementation handoff
Created: <YYYY-MM-DD>
Repository root: `<absolute-or-repo-relative-path>`

## User Goal

<What the user wants to achieve, in product/domain terms.>

## Final Outcome

<What must be true when implementation is complete. Each behavior is observable through an entry named in Module Boundaries.>

## Repository Context

<Files, modules, conventions, and existing patterns inspected before planning.>

## Stakeholder Concerns And Architecture Drivers

<Concerns, constraints, quality attributes, and architecturally significant requirements (ASRs) that shape the plan.>

## Architecture Summary

<Short overview of the proposed shape: which modules appear or change, what each owns, and how they talk to each other.>

## Precedent Research

<Local and external sources checked. Include links to official docs, standards, mature implementations, community skills/rules, or exemplar projects only when they affect the plan. Say "Not needed" when search would add noise. Say "Not performed: <reason>" when search would help but was unavailable.>

Adopted:

- <Precedent or pattern and what part applies>

Rejected:

- <Option and why it does not fit>

## Core Architecture Decisions (ADR-style)

These decisions define the architecture. The implementer stops and asks before changing them.

| # | Concern / Driver | Decision | Reversibility | Rationale | Consequence |
| --- | --- | --- | --- | --- | --- |
| <Row number in the decision map> | <Concern or ASR> | <Chosen direction> | <One-way / Two-way> | <Reason> | <What this implies> |

Alternatives considered:

- <Decision>: <option not chosen, and why it does not fit>

## Module Boundaries

<One row per module that appears or changes. Every new module passes the Module Test of SKILL.md: one entry, deletion, separable, test surface.>

| Module | Purpose | Entry | Owns | Hides | Depends On | Module Test |
| --- | --- | --- | --- | --- | --- | --- |
| <Name> | <One sentence> | <The one surface it is reached by: its calls, events, or triggers> | <State / rules / knowledge> | <Mechanism and state callers never see> | <Allowed dependencies> | <Pass: where its complexity would reappear / Existing module> |

## Interaction Map

<One row per interaction between modules. No cycles.>

| From | To | Data passed | Form | Sync / async | Visible errors |
| --- | --- | --- | --- | --- | --- |
| <Module> | <Module> | <What crosses> | <Call / event> | <sync / async> | <What the caller may see> |

Cycles: <None / explain and justify>.

## Contracts

<Only contracts not already available by link. Drop a field that has nothing to say.>

### <Entry Or Contract Name>

- Purpose:
- Callers:
- Inputs:
- Outputs:
- Visible errors:
- Invariants:
- Call order:
- Required configuration:
- Compatibility constraints:

## Seams And Dependencies

<One row per dependency this plan adds or changes on a store or an external system, and one row per seam. Direct calls between modules of this plan stay in Depends On and the Interaction Map. Categories and the two-adapter rule: Seams in SKILL.md.>

| Module | Dependency | Category | Port | Adapters | Failure semantics |
| --- | --- | --- | --- | --- | --- |
| <Name> | <What it depends on> | <in-process / local stand-in / owned remote / external> | <Port name / None> | <The two adapters / None> | <What callers see when it fails; where foreign concepts are translated> |

## Simplicity And Robustness Strategy

Record only drivers relevant to this change; mark others "N/A: <reason>".
Link to the decision rows, modules, and contracts above instead of repeating them.

- Type model: <how illegal states are made unrepresentable; which sum types / value objects replace flag-bags / primitives>
- Edge validation: <where untrusted input is parsed into domain types; the total core vs the imperative shell>
- Error and atomicity model: <error representation and propagation across module boundaries; atomicity / idempotency guarantee>
- Dispatch model: <how variation is handled without boolean modes: typed dispatcher / table / polymorphism>
- State model: <states and allowed transitions; owners; impossible transitions are unrepresentable>
- Branching budget: branching is concentrated at <edge>; the core stays total and branch-light.

## Domain / DDD Check

DDD relevance: <None / Light / Full>

If relevant:

- Ubiquitous language: <terms that must mean the same thing across the plan>
- Bounded contexts: <where each model and language is valid>
- Aggregates or ownership units: <what owns consistency and lifecycle rules>
- Context map: <how contexts integrate, translate, or protect themselves>
- Anti-corruption layers (ACL): <where external concepts are translated before entering the core model>

## Optional Assumptions

- <Detail the implementer may change without asking>

## Risks And Open Questions

- <Risk/question and whether implementation can proceed despite it>

## Handoff Notes For Implementation

- When structure control is needed, run `$structure-blueprint-writer` next to detail this plan into a structure blueprint before implementation.
- Use `$karpathy-guidelines`.
- Satisfy the Simplicity And Robustness Strategy. The change will be reviewed against `$thermo-nuclear-code-quality-review` and `$code-review-and-quality`.
- Keep branching at the edge named there. A new branch, flag, or cast in the core signals a missing type or a gap in edge validation; stop and revisit the plan rather than adding it.
- Optional Assumptions may change without asking, unless the change affects a core decision.
- Prefer existing repository conventions over new abstractions.
- Treat this document as architectural guidance, not a step-by-step implementation checklist.
```
