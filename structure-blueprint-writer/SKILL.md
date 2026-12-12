---
name: structure-blueprint-writer
description: Turn a finished architecture plan into a structure blueprint - delta file tree, class signatures, GoF pattern assignment - before implementation. Use when the user asks for a structure blueprint, to detail an architecture plan into folders, files, and classes, or to create structure-blueprint-<topic-slug>.md.
---

# Structure Blueprint Writer

Turn a finished architecture plan into a structure blueprint that an implementation pass can follow file by file. The deliverable is a Markdown file at the current repository root named `structure-blueprint-<topic-slug>.md`.

This skill is the phase between `$architecture-plan-writer` and code.

Apply the rules of `communication-style` to all user-facing prose in both gates and the final blueprint: read `../communication-style/SKILL.md`. The architecture plan, this workflow, and `references/blueprint-template.md` define the substance; these rules change wording only.

## Input

A finished `architecture-plan-<topic-slug>.md` at the repository root is required. If none exists, stop and suggest running `$architecture-plan-writer` first. The directory containing the architecture plan is the repository root for this skill; the blueprint is written next to it.

## Operating Mode

Work in two gates with a compression checkpoint between them. Do not skip the first gate.

### Gate 1: Discovery And Questions

Gate 1 produces only questions, recommendations, and the decision ledger.

1. Read the architecture plan fully. Its core decisions are law here; do not re-open them.
2. Inspect the repository: folder layout, naming conventions, test placement, config files, and existing canonical helpers the blueprint should reuse. Look for the project's own conventions (`agents/CONVENTIONS.md`, `CLAUDE.md`, `CONTRIBUTING`). Read `$design-language` (pattern buckets, code shape) and the `$code-conventions` Typing Core before forming recommendations; when the plan's Domain / DDD Check is Light or Full, also read `$ddd-language` (an absent section = None). Precedence: project conventions > `$code-conventions` > this skill's defaults and template; the Typing Core of `$code-conventions` may only be tightened, never weakened.
3. Run Pass 1 (Reuse And Consistency) from `references/simplification.md` over the planned change. Its findings become recommendations in the questions below.
4. Collect the structural decisions the plan left open: pattern choice, folder and file split (a planned file that implies more than 1000 lines is split here), naming, placement of shared types, layer and import rules, config keys, test layout. Anything in the Law list below that the plan does not fix is an open structural decision; the list above covers the common cases. A decision the plan explicitly leaves open is always resolved with the user in step 5; inspection and defaults only shape its recommendation.
5. Ask questions in grill-me style until those decisions are resolved:
   - Ask one question at a time.
   - Include your recommended answer with each question.
   - Keep a running ledger of resolved decisions and their implications; ask only what the ledger, the plan, and the repository leave open.
   - If the user explicitly delegates the open decisions ("skip the questions"), resolve them by your recommendations, mark each such row as an assumption in Gate 1 Decisions, and show the ledger to the user before entering Gate 2.
6. Escalation rule: if blueprint work reveals a contradiction or a missing architecture-level decision (boundary, ownership, error semantics), stop. Return the question to the user at the architecture level. Do not patch the architecture silently inside the blueprint. Ambiguity in applying an existing plan decision to a concrete signature is a normal Gate 1 question, not an escalation.

Gate 1 is complete when every open structural decision is answered by the user, answered by repository inspection, or classified as implementer freedom.

### Compression Checkpoint

After Gate 1 completes, run Pass 2 (Compression) from `references/simplification.md` over the accumulated structure, rethinking it in isolation from the project.

If a simplification would change a decision the user already answered, return to Gate 1 and ask, with the simpler variant as the recommendation. Never repack silently. A conflict with a decision the user made in full view of the simpler alternative is not re-asked: record it under Noticed but not applied, with the user's decision as the reason.

The checkpoint is complete when Pass 2 has run and its outcome - what was packed and what was noticed but not applied, with reasons - is recorded for the blueprint's Simplification section, or an open conflict has returned to Gate 1.

### Gate 2: Blueprint Writing

Enter this gate only after Gate 1 and the Compression Checkpoint are complete.

1. Read `references/blueprint-template.md`. Treat it as the single source of truth for document structure and output guidance.
2. Write the blueprint.
3. Run the self-check below and fix failures before finishing.

If a new structural question appears while writing, stop and return to Gate 1.

## Law vs Recommendation

Law, stop and ask before changing:

- The delta file tree and each file's purpose.
- Public contracts, types, and method signatures.
- Layer rules and forbidden imports.
- Assigned patterns.
- Config keys, types, and defaults.

Recommendation, implementer freedom:

- Method bodies and algorithms.
- Private helpers and the internal structure of a class.
- Internal shapes not yet consumed outside their module.

## Depth

Fix public signatures with types, fields, interfaces, and constructor dependencies. If an algorithm seems to need a step-by-step description, that logic belongs to the implementer; capture only the contract and the behaviors the tests must cover.

Contracts and the class map follow the Typing Core of `$code-conventions`: explicit argument and return types on every public signature; nominal types for domain arguments (enums, branded aliases - not bare `string`); `?:` only on inputs; emitted shapes use `: T | null`.

## Pattern Discipline

`$design-language` is the normative catalog: paradigm (OOP-first, functions only in named buckets), three pattern buckets (A default tools, B justify before use, C degenerate in JS/TS), and code shape rules (naming, DI, config, errors). Gate 1 recommendations for patterns, class/function split, and naming come from it.

Assign a pattern only under a named axis of change; where no axis exists, specify a direct class and say so explicitly. Every pattern row in the blueprint cites its design-language bucket; a Bucket B pattern records its justification in Gate 1 Decisions; a Bucket C pattern requires an explicit user decision. The blueprint is judged by the same anti-overengineering bar as the implementation (`$karpathy-guidelines`, `$thermo-nuclear-code-quality-review`).

## Self-Check Before Delivery

- Every pattern row names its axis of change and cites its `$design-language` bucket; Bucket B justification recorded, Bucket C user decision recorded.
- The tree, class map, and contracts follow the `$design-language` code shape rules (role-suffix file names, constructor DI, config through constructors, error factories, enums for closed value sets, constants in dedicated files or config).
- No thin wrappers, pass-through classes, or single-implementation interfaces without a named axis; a user-decided exception is recorded in Gate 1 Decisions and in Simplification.
- No planned file implies more than 1000 lines; oversized files are split in the blueprint.
- Traceability holds both ways: every plan block (Module Boundaries row, or Building Block View row when the plan has that section, plus any question the plan explicitly left open) maps to files; every `[new]` file maps back to a block.
- Every file in the tree has a one-line purpose.
- The tree is a delta with `[new]` / `[modified]` markers.
- The config table lists key, type, default, and reader for every new key.
- Test files are in the tree; each lists the behaviors it must cover with a level (`entry`, `internal`, `integration`, per `$code-conventions` 14).
- The Simplification section records both passes: reuse findings, what was packed, what was noticed but not applied.
- Every citation of a Gate 1 decision (in Simplification, Patterns, or Law) resolves to a Gate 1 Decisions row that states that decision.
- When the plan's Domain / DDD Check is Light or Full: every bounded context maps to a folder plus forbidden-import rules, every ACL row to schema and mapper files in the tree, every named aggregate to an invariant-owning class in the Class Map (`$ddd-language`); N/A when the check is None or absent.
- What the plan fixes stays fixed and what a plan block hides stays hidden: no contract, config key, or test behavior re-opens either.
- Contracts follow the `$code-conventions` Typing Core; no blueprint rule conflicts with the project's own conventions.

## Blueprint Style

Use concrete nouns from the repository and domain. Follow the shared output rule above for all other prose style.
