---
name: direct-plan
description: Turn a finished architecture plan into a direct plan - delta file tree, data shapes, exported function signatures, state placement, build order - before implementation on a direct (data-and-functions, non-OOP) project. Use when the user asks for a detailed plan or a direct plan, to detail an architecture plan into modules, files, types and functions, or to create direct-plan-<topic-slug>.md. The non-OOP counterpart of $structure-blueprint-writer.
---

# Direct Plan

Turn a finished architecture plan into a plan that `$direct-writer` can follow file by file and step by step. The deliverable is a Markdown file at the repository root named `direct-plan-<topic-slug>.md`.

This skill is the phase between the architecture plan and code: what the structure looks like in code. The design vocabulary is `$direct-principles`; the reading rules are `$direct-taste`; typing and conventions are `$code-conventions`.

Prose in questions and in the plan: brief, simple, forgiving to a reader who does not know the codebase.

## Input

A finished `architecture-plan-<topic-slug>.md` at the repository root is required. If none exists, stop: suggest the architecture skill for a change that touches boundaries, contracts, or state ownership, or `$casual-plan-3` for a small change. The directory containing the architecture plan is the repository root for this skill; the plan is written next to it.

A plan written for `$structure-blueprint-writer` (classes, GoF buckets) belongs to the OOP pipeline. Say so and stop.

## Operating Mode

Work in two gates with a compression checkpoint between them. Do not skip the first gate.

### Gate 1: Discovery And Questions

Gate 1 produces only questions, recommendations, and the decision ledger.

1. Read the architecture plan fully. Its core decisions are law here; do not re-open them.
2. Read the project's conventions and principles (`agents/CONVENTIONS.md`, `agents/PRINCIPLES.md`, `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING`). Read `$direct-principles` (sections 0, 4, 7, 8) and the Typing Core of `$code-conventions` before forming recommendations; when the plan's Domain / DDD Check is Light or Full, also read the DDD Translation section below. Precedence: project files > `$direct-principles` and `$code-conventions` > this skill's defaults and template. The Typing Core and the protective floor of the Anchors may only be tightened.
3. Inspect the repository: folder layout, naming, test placement, config files, existing helpers and types the plan should reuse.
4. Run Pass 1 (Reuse And Consistency) from `references/simplification.md` over the planned change. Its findings become recommendations in the questions below.
5. Collect the structural decisions the architecture plan left open:
   - module and file split (a planned file that implies more than 1000 lines is split here);
   - data shapes, and which variants become a discriminated union;
   - where each piece of state lives, and which module-level values exist (load-time constants only);
   - the boundary between the pure core and the imperative shell;
   - the granularity ladder: which steps are exported next to each convenience call;
   - the contents of each `deps` record;
   - names and the home of shared types;
   - import rules between modules;
   - config keys;
   - test layout;
   - the place of every class the platform demands (`$direct-principles` 0).
   A decision the architecture plan explicitly leaves open is always resolved with the user; inspection and defaults only shape its recommendation.
6. Ask one question at a time, each with a recommended answer. Keep a running ledger of resolved decisions and their implications; ask only what the ledger, the plan, and the repository leave open. If the user delegates ("skip the questions"), resolve by recommendation, mark each such row "(assumption)", and show the ledger before Gate 2.
7. Escalation: a contradiction with the architecture plan, or a missing architecture-level decision (module boundary, state owner, error semantics), goes back to the user at the architecture level. Do not patch the architecture inside this plan. Ambiguity in applying an existing decision to a concrete signature is a normal Gate 1 question.

Gate 1 is complete when every open structural decision is answered by the user, answered by repository inspection, or classified as writer freedom.

### Compression Checkpoint

After Gate 1, run Pass 2 (Compression) from `references/simplification.md` over the accumulated structure, rethinking it in isolation from the project.

If a simplification would change a decision the user already answered, return to Gate 1 and ask, with the simpler variant as the recommendation. Never repack silently. A conflict with a decision the user made in full view of the simpler alternative is recorded under Noticed but not applied, with the user's decision as the reason.

The checkpoint is complete when Pass 2 has run and its outcome is recorded for the plan's Simplification section, or an open conflict has returned to Gate 1.

### Gate 2: Plan Writing

1. Read `references/plan-template.md`. It is the single source of truth for document structure and output guidance.
2. Write the plan.
3. Run the self-check below and fix failures before finishing.

If a new structural question appears while writing, stop and return to Gate 1.

## Law vs Recommendation

Law, the writer stops and asks before changing:

- The delta file tree and each file's purpose.
- Exported types, exported function signatures, `deps` records.
- Where state lives; the boundary between core and shell.
- Layer rules and forbidden imports.
- Config keys, types, defaults.
- The build order.
- The behaviors the tests must cover, each with its level.

Recommendation, writer freedom:

- Function bodies and algorithms.
- Non-exported functions and types.
- The split of steps inside a function (`$direct-taste` 2).
- Local names.

A new file, flag, class, or module-level state that the plan does not name is a missed decision, not writer freedom.

## Depth

Fix exported signatures with explicit argument and return types, `deps` record types, and data types. No bodies. If an algorithm seems to need a step-by-step description, that logic belongs to the writer; capture only the contract and the behaviors the tests must cover. The writer types out the concrete case first and compresses later (`$direct-principles` 3); the plan leaves it room to do so.

Write the usage code first: for every module with new exports, the Function Map carries 3-6 lines of caller code showing how the caller assembles `deps` and calls the steps. If the usage reads badly, the export is wrong; fix it in the plan, not in the code.

Contracts follow the Typing Core of `$code-conventions`: explicit types on every exported signature; nominal types for domain arguments; `?:` only on inputs; emitted shapes use `: T | null`. Data shapes follow `$direct-principles` 7: readonly plain types, discriminated unions, `deps` records, derived data computed.

## Structure Discipline

`$direct-principles` is the normative catalog. Every module in the Function Map cites the sections it satisfies:

- 1 and 7 for data shapes and function form.
- 2 and 6 for state placement: state arrives as arguments, module-level values are load-time constants, derived data is computed.
- 4 and 8 for the granularity ladder: every convenience export is reconstructible from exported steps; a registration or config object has a one-shot call beside it.
- 0 for every class: the platform demand that requires it is named, or the class is removed.

A layer or an indirection costs more than it looks: program complexity grows faster than the number of pieces. Keep a layer only where it removes more branching and volume than it adds; a module whose exports equal its internals is merged or removed (`$direct-principles` 8).

## DDD Translation

Applies only when the architecture plan's Domain / DDD Check is Light or Full. Take Bucket A of `$ddd-language` in direct form:

- Bounded context = module folder plus forbidden-import rules. As is.
- `domain/` pure (schemas, mappers, policies, math, enums); `application/` orchestration; `infrastructure/` IO. As is.
- ACL = a schema file that parses plus a mapper file into the context's own type. As is.
- Value object = nominal type plus the one function that mints it. As is.
- Policy = pure function in `domain/`. As is.
- Repository = a module of functions over a `db` handle, not a class.
- Aggregate invariant = the function that creates or changes the value guards it; no root class. Cross-aggregate consistency stays eventual, through the integration mechanism the architecture plan names.

Buckets B and C of `$ddd-language` do not apply.

## Self-Check Before Delivery

- Every module in the Function Map cites `$direct-principles` sections; every class names the platform demand.
- Every convenience export has its steps exported beside it; every registration or config object has a one-shot call.
- Every piece of state has a named home; no module-level mutable value; derived data is computed, not stored.
- Every exported signature has explicit types per the Typing Core; no `any`, no boolean flag parameters.
- Every usage snippet matches the signatures in its section (checked by reading).
- No planned file implies more than 1000 lines.
- Traceability holds both ways: every architecture plan block maps to files; every `[new]` file maps back to a block.
- Every file in the tree has a one-line purpose; the tree is a delta with `[new]` / `[modified]` markers.
- The config table lists key, type, default, and reader for every new key.
- Build Order covers every `[new]` and `[modified]` file exactly once, each step with its check, in layer order.
- Test files are in the tree; each lists the behaviors it must cover with a level (`entry`, `internal`, `integration`, per `$code-conventions` 14); non-trivial logic has a runnable check.
- The Simplification section records both passes: reuse findings, what was packed, what was noticed but not applied.
- Every citation of a Gate 1 decision resolves to a ledger row.
- DDD rows are present when the check is Light or Full, N/A otherwise.
- What the architecture plan fixes stays fixed: no contract, config key, or test behavior re-opens it.
