# Direct Plan Template

Use this structure for `direct-plan-<topic-slug>.md`. Omit sections that are clearly irrelevant, but keep the law vs recommendation split, the build order, and both traceability directions.

Output guidance:

- Stay compact: one line per fact, link instead of restating. Grow only when contracts need the space.
- Follow DRY / SSOT: link to the architecture plan, existing files, and symbols instead of restating them.
- Write types and signatures in TypeScript, no bodies. Usage snippets are caller code only.
- Show only touched branches of the tree; unmarked entries are existing context.
- Prose: brief, simple, forgiving to a reader who does not know the codebase.

````markdown
# Direct Plan: <Topic>

Architecture plan: `architecture-plan-<topic-slug>.md`
Status: Ready for implementation
Created: <YYYY-MM-DD, the date the plan is written>

## Gate 1 Decisions

| Question | Decision |
| --- | --- |
| <Open structural question> | <Resolved choice; append "(assumption)" when the user did not explicitly confirm it> |

## Simplification

<Outcome of both passes from references/simplification.md.>

Reused instead of new: <existing helper or type -> what it replaced in the plan>
Packed: <what was merged, removed, flattened, or inlined relative to the pre-pass structure>
Noticed but not applied: <candidate simplification - reason it was skipped>

## File Tree (Delta)

<Markers: [new], [modified: what changes]. Unmarked = existing context. One-line purpose per file.>

src/
  <area>/                    [new]
    <feature>.ts             [new]  <one-line purpose>
    <feature>.schema.ts      [new]  <one-line purpose>
    <feature>.test.ts        [new]  <behaviors listed under Tests>
  <existing-area>/
    <file>.ts                [modified: <what is added or changed>]

## Data Shapes

<Exported types: readonly plain object types, discriminated unions with their `kind`, branded ids and enums, `deps` records, error shapes. Follows `$direct-principles` 7 and the Typing Core of `$code-conventions`. No bodies.>

```ts
export type <Name> = { readonly <field>: <Type> };
export type <Variant> = { readonly kind: '<a>'; readonly <field>: <Type> } | { readonly kind: '<b>'; readonly <field>: <Type> };
export type <Step>Deps = { readonly <name>: (<args>) => Promise<<Type>> };
```

## Function Map

<Per module: exported signatures with explicit types; the granularity ladder (each convenience call and the exported steps it is built from); the `deps` record it takes; the `$direct-principles` sections it satisfies. Non-exported functions are writer freedom and are not listed. Then 3-6 lines of caller code: how a caller assembles `deps` and calls the steps.>

### <module path>

- `export function <name>(<arg>: <Type>, deps: <Name>Deps): Promise<<Return>>` - <one line>
- Convenience: `<name>` = `<stepA>` -> `<stepB>` -> `<stepC>`; all three exported.
- Deps: `<Name>Deps` (<fields and where each comes from>)
- Principles: direct-principles <sections>

```ts
// caller
const deps = { db, now: () => new Date() };
const rows = parseFeed(raw);
const report = await persistRows(validateRows(rows), deps);
```

## State And Data Flow

<One line per piece of state: what it is, which function owns it, how it arrives (argument, deps field, load-time constant). Which modules form the pure core and which the imperative shell. Which values are derived and by which function. Follows `$direct-principles` 2 and 6.>

| State | Home | Arrives as | Core or shell |
| --- | --- | --- | --- |
| <what> | <function or module> | <argument / deps field / constant> | <core / shell> |

Derived: <value> = <function>(<inputs>)

## Config

<Read by = the function whose deps carry the value; note the delivery path when the repository has no config loader.>

| Key | Type | Default | Read by |
| --- | --- | --- | --- |

## Layers And Imports

<Layers from types and pure core to shell to composition; who may import whom; explicit forbidden imports.>

## Build Order

<Ordered steps for `$direct-writer`. Each step names its files, what it adds, and the check that proves it (typecheck, a named test, or a runnable check). Follows the layers: types and pure core first, shell next, composition last. Every [new] and [modified] file appears in exactly one step.>

| Step | Files | Adds | Check |
| --- | --- | --- | --- |
| 1 | <files> | <types and pure functions> | <typecheck; test file and behavior> |
| 2 | <files> | <shell functions> | <...> |
| 3 | <files> | <composition and wiring> | <...> |

## Tests

<Per test file: the behaviors it must cover, one line each ("empty feed -> EmptyFeed error [entry]"). No test code. Each behavior carries its level from `$code-conventions` 14: entry by default, internal for complex logic only, integration for glue between modules or non-trivial DB, queue, or external API logic. Error style follows the project's error model.>

## Domain / DDD

<When the architecture plan's Domain / DDD Check is Light or Full: bounded context -> folder and forbidden imports; ACL -> schema and mapper files; value object -> type and minting function; aggregate invariant -> guarding function; repository -> function module over a db handle. Otherwise "N/A".>

## Traceability

<Blocks = Module Boundaries rows of the architecture plan (Building Block View rows when the plan has that section), plus questions it explicitly left open, plus Domain / DDD Check decisions when that check is Light or Full.>

| Architecture plan block | Files |
| --- | --- |

Reverse check: every [new] file above maps to a plan block.

## Law vs Recommendation

Law (stop and ask before changing): file tree, exported types and signatures, deps records, state placement and the core/shell boundary, layers, config keys, build order, test behaviors and their levels.
Recommendation (writer freedom): function bodies, non-exported functions and types, the step split inside a function, local names.

## Handoff Notes For Implementation

- Implement with `$direct-writer`; the Build Order is its step list.
- Design rules: `$direct-principles`. Reading rules: `$direct-taste`. Typing, errors, async, config, logging, tests: `$code-conventions`; the project's own conventions override it.
- When Domain / DDD is Light or Full, keep `domain/` pure.
- The change meets the bar of `$thermo-nuclear-code-quality-review` and `$code-review-and-quality`.
- A new file, flag, class, or module-level state not in this plan signals a missed decision: stop and ask, do not add it silently.
````
