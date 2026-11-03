# Structure Blueprint Template

Use this structure for `structure-blueprint-<topic-slug>.md`. Omit sections that are clearly irrelevant, but keep the law vs recommendation split and both traceability directions.

Output guidance:

- Stay compact: one line per fact, link instead of restating. Reference point: a feature of five or six new files typically lands near 100-150 lines with every section filled. Grow only when contracts genuinely need the space.
- Follow DRY/SSOT: link to the architecture plan, existing files, and symbols instead of restating them.
- Write contracts in the repository's language (TypeScript, Python, etc.), no method bodies.
- Show only touched branches of the tree; unmarked entries are existing context.

```markdown
# Structure Blueprint: <Topic>

Architecture plan: `architecture-plan-<topic-slug>.md`
Status: Ready for implementation
Created: <YYYY-MM-DD, the date the blueprint is written>

## Gate 1 Decisions

| Question | Decision |
| --- | --- |
| <Open structural question> | <Resolved choice; append "(assumption)" when the user did not explicitly confirm it> |

## Simplification

<Outcome of both passes from references/simplification.md. Reuse findings that shaped the structure, and the Compression pass log.>

Reused instead of new: <existing helper/method -> what it replaced in the plan>
Packed: <what was merged, removed, or flattened relative to the pre-pass structure>
Noticed but not applied: <candidate simplification - reason it was skipped>

## File Tree (Delta)

<Markers: [new], [modified: what changes]. Unmarked = existing context. One-line purpose per file.>

src/
  <area>/                 [new]
    <file>                [new]  <one-line purpose>
  <existing-area>/
    <file>                [modified: <what is added or changed>]

## Contracts

<Interfaces, types, and error shapes in the target language, no bodies.>

## Class Map

<Per class: implemented interface, constructor dependencies, config-sourced fields, public method signatures. Notation: `+` public, `-` private. Listed fields are law only as constructor dependencies and config sources; other private fields and internals stay implementer freedom.>

ClassName implements IInterface
  - field: Type            (from config: <key>)
  + method(arg: Type): ReturnType

## Patterns

<Rule = design-language bucket citation. Bucket B needs its justification recorded in Gate 1 Decisions; Bucket C needs an explicit user decision.>

| Where | Pattern | Axis of change | Rule |
| --- | --- | --- | --- |
| <Component> | <GoF pattern> | <What will vary and why the pattern earns its place> | <design-language A/B/C: pattern> |

<Explicitly name the classes that stay direct: "X is a plain class: no axis of change.">

## Config

<Read by = the consuming class; note the delivery path (constructor injection) when the repository has no config loader.>

| Key | Type | Default | Read by |
| --- | --- | --- | --- |

## Layers And Imports

<Layers from contracts to composition; who may import whom; explicit forbidden imports. This ordering doubles as the natural build order; no task list.>

## Tests

<Per test file: the behaviors it must cover, one line each ("empty file -> EmptyFile error [entry]"). No test code. Each behavior carries its level from $code-conventions 14: entry by default, internal for complex logic only, integration for glue between modules or non-trivial DB, queue, or external API logic. Error style follows the project's error model (exceptions by default per $code-conventions).>

## Traceability

<Blocks = Module Boundaries rows of the architecture plan (Building Block View rows when the plan has that section), plus questions it explicitly left open, plus Domain / DDD Check decisions when that check is Light or Full.>

| Architecture plan block | Files |
| --- | --- |

Reverse check: every [new] file above maps to a plan block.

## Law vs Recommendation

Law (stop and ask before changing): file tree, contracts, signatures, layers, patterns, config keys.
Recommendation (implementer freedom): method bodies, private helpers, internal shapes without external consumers.

## Handoff Notes For Implementation

- Implement with `$direct-writer`; the Layers And Imports order is its step order.
- Use `$karpathy-guidelines`.
- Follow `$design-language` for the class/function split and pattern discipline.
- Follow `$code-conventions` for typing, naming, config access, errors, async, and logging; the project's own conventions file refines and overrides it.
- When the plan's Domain / DDD Check is Light or Full, follow `$ddd-language` (domain/ purity, value-object form, aggregate rules).
- The change will be reviewed against `$thermo-nuclear-code-quality-review` and `$code-review-and-quality`.
- A new branch, flag, cast, or file not present in this blueprint signals a missed decision: stop and ask, do not add it silently.
- Keep method bodies within the contracts above; tests must cover the listed behaviors.
```
