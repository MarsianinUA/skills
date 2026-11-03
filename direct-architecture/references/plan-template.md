# Direct Architecture Plan Template

Use this structure for `architecture-plan-<topic-slug>.md` on a direct project. Omit sections that are clearly irrelevant, but keep the distinction between core decisions and optional assumptions, the Module Boundaries, the Interaction Map, and the Steps.

Output guidance:

- Match the length to the essence: shorter when it stays clear, longer only when contracts, decisions, or precedent research need the space.
- Follow DRY/SSOT: do not duplicate existing or external code, schemas, configs, docs, or long snippets. Link to files, symbols, docs, commits, issues, and source URLs instead.
- Abstract in code: no code snippets. A contract is described in words (inputs, outputs, errors, invariants); its TypeScript form belongs to `direct-plan-<topic-slug>.md`.
- Precise in steps: every step names what changes, which modules it touches, and what must be true afterwards.

```markdown
# Architecture Plan: <Topic>

Paradigm: direct
Status: Ready for detailed planning
Created: <YYYY-MM-DD>
Repository root: `<absolute-or-repo-relative-path>`

## User Goal

<What the user wants to achieve, in product/domain terms.>

## Final Outcome

<What must be true when the change is complete. Each behavior is observable through an entry named in Module Boundaries.>

## Repository Context

<Files, modules, conventions, principles file, and existing patterns inspected before planning.>

## Stakeholder Concerns And Architecture Drivers

<Concerns, constraints, quality attributes, and architecturally significant requirements (ASRs) that shape the plan.>

## Architecture Summary

<The essence in about ten lines: what is built, how it fits the existing system, which modules appear or change, and how they talk to each other.>

## Precedent Research

<Local and external sources checked. Include links only when they affect the plan. Say "Not needed" when search would add noise. Say "Not performed: <reason>" when search would help but was unavailable.>

Adopted:

- <Precedent and what part applies>

Rejected:

- <Option and why it does not fit>

## Core Architecture Decisions (ADR-style)

These decisions define the architecture. The planner and the writer stop and ask before changing them.

| # | Concern / Driver | Decision | Reversibility | Rationale | Consequence |
| --- | --- | --- | --- | --- | --- |
| 1 | Paradigm | direct | One-way | <why for this project> | `$direct-principles` governs; `$design-language` does not apply |
| <Row number in the decision map> | <Concern or ASR> | <Chosen direction> | <One-way / Two-way> | <Reason> | <What this implies> |

Alternatives considered:

- <Decision>: <option not chosen, and why it does not fit>

## Module Boundaries

<One row per module that appears or changes. Every new module passes the Module Test of `$architecture-plan-writer`: one entry, deletion, separable, test surface.>

| Module | Purpose | Entry | Owns | Hides | Depends On | Module Test |
| --- | --- | --- | --- | --- | --- | --- |
| <Name> | <One sentence> | <The one surface it is reached by: its calls, events, or triggers> | <State / rules / knowledge> | <Mechanism and state callers never see> | <Allowed dependencies> | <Pass: where its complexity would reappear / Existing module> |

## Interaction Map

<One row per interaction between modules. Data passed is plain values named in domain terms. No cycles.>

| From | To | Data passed | Form | Sync / async | Visible errors |
| --- | --- | --- | --- | --- | --- |
| <Module> | <Module> | <What crosses> | <Call / event> | <sync / async> | <What the caller may see> |

Cycles: <None / explain and justify>.

## Contracts

<Only contracts not already available by link. In words, no code. Drop a field that has nothing to say.>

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

<One row per dependency this plan adds or changes on a store or an external system, and one row per seam. Direct calls between modules of this plan stay in Depends On and the Interaction Map. Categories and the two-adapter rule: Seams in `$architecture-plan-writer`.>

| Module | Dependency | Category | Port | Adapters | Failure semantics |
| --- | --- | --- | --- | --- | --- |
| <Name> | <What it depends on> | <in-process / local stand-in / owned remote / external> | <Port name / None> | <The two adapters / None> | <What callers see when it fails; where foreign concepts are translated> |

## Simplicity And Robustness Strategy

Record only drivers relevant to this change; mark others "N/A: <reason>".
Link to the decision rows, modules, and contracts above instead of repeating them.

- Type model: <which unions and branded types replace flag-bags and primitives>
- Edge validation: <where untrusted input is parsed into domain types; the pure core vs the imperative shell>
- Error and atomicity model: <error representation and propagation across module boundaries; atomicity / idempotency guarantee>
- Dispatch model: <which condition chains become a union plus exhaustive switch, or a Map; no mode flags>
- State model: <states and allowed transitions; owners; state arrives as arguments; impossible transitions are unrepresentable>
- Branching budget: branching is concentrated at <edge>; the core stays total and branch-light.

## Domain / DDD Check

DDD relevance: <None / Light / Full>

If relevant:

- Ubiquitous language: <terms that must mean the same thing across the plan>
- Bounded contexts: <where each model and language is valid>
- Aggregates or ownership units: <what owns consistency and lifecycle rules>
- Context map: <how contexts integrate, translate, or protect themselves>
- Anti-corruption layers (ACL): <where external concepts are translated before entering the core model>

## Steps

<Ordered architecture milestones, not tasks. Each step leaves the system working. `$direct-plan` turns these into a Build Order with files and checks.>

| Step | Does | Touches | True afterwards |
| --- | --- | --- | --- |
| 1 | <What appears or is switched> | <Modules and seams> | <Old path still works; new module has no callers; ...> |
| 2 | <...> | <...> | <...> |

## Optional Assumptions

- <Detail the planner may change without asking>

## Risks And Open Questions

- <Risk/question and whether detailed planning can proceed despite it>

## Handoff Notes For Detailed Planning

- Run `$direct-plan` next: it turns Module Boundaries and Contracts into files, types, signatures, and a Build Order; the Steps here become its milestones.
- Implement with `$direct-writer`. Design rules: `$direct-principles`; reading rules: `$direct-taste`; typing, errors, async, config, logging, tests: `$code-conventions`.
- Satisfy the Simplicity And Robustness Strategy and the bar of `$thermo-nuclear-code-quality-review` and `$code-review-and-quality`.
- Keep branching at the edge named there. A new branch, flag, or cast in the core signals a missing type or a gap in edge validation; stop and revisit the plan rather than adding it.
- Optional Assumptions may change without asking, unless the change affects a core decision.
- Prefer existing repository conventions over new abstractions.
- Treat this document as architectural guidance; the file-level plan is `direct-plan-<topic-slug>.md`.
```
