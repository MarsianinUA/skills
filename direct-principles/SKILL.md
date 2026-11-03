---
name: direct-principles
description: Direct-style design principles for TypeScript backend code - plain readonly data, functions, and modules instead of class hierarchies. Use when a project is direct (data-oriented, functions-first, non-OOP), when deciding class vs function, when shaping data, module boundaries, granularity, or debuggability, and when writing or reviewing a detailed plan or implementation for such a project, and on an OOP project for the method-level rules (sections 2, 3, 5, 6) while implementing under $direct-writer. The non-OOP counterpart of $design-language; plans and code cite rules from this file instead of ad-hoc taste.
---

# Direct Principles

Normative rules for direct code: plain data, functions, and modules, with no class hierarchy in the middle. The non-OOP counterpart of `$design-language`; a project follows one or the other, and its architecture plan names which. A detailed plan or an implementation cites a rule from this file ("direct-principles 4") instead of taste.

Motto: write simple code, write fast code, write short code. "Fast" means the Efficiency axis of `$simplify-code` section 3 (repeated work, IO, N+1, missed concurrency) judged across the whole execution path, with no speculative optimization.

Pipeline: what we want to achieve is the architecture plan; what the structure looks like in code is the detailed plan; code implementation is the writer. This file is the design vocabulary of the last two stages.

## 0. Scope And Precedence

- Direct is the paradigm: data is plain, logic is functions, a module is the unit.
- Classes only where the platform demands them: `Error` subclasses, framework DI providers (NestJS), resource handles with a lifecycle (pool, client). Those classes follow `$code-conventions` sections 4 and 12.
- A project's own principles file (`agents/PRINCIPLES.md`, or a principles section in `CLAUDE.md` / `AGENTS.md` / `CONTRIBUTING`) refines and overrides this file. Exception: the protective floor in section 6 may only be tightened. No project file = this file applies in full.
- On a direct project this file governs function granularity (sections 4, 5, 8); `$code-conventions` section 3 governs signatures.
- On an OOP project `$design-language` governs the paradigm and the patterns, and the plan's Law fixes classes, contracts, patterns, and layers. This file then governs the writer's freedom: method bodies, private helpers, internal shapes. Sections 2, 3, 5 and 6 apply there as written, and the Anchors act on what the writer adds, never on what the plan fixes. Sections 1, 4, 7 and 8 describe the direct form of structure; on an OOP project `$design-language` and `$code-conventions` section 4 take their place.
- Typing, naming, errors, async, config, imports: `$code-conventions`. Simplification passes: `$simplify-code` and `direct-plan/references/simplification.md`. Cite them instead of restating them here.

## 1. Code And Data

- Code lives in functions; data lives in plain data. "Separate code from data in a way that the code resides in functions whose behavior does not depend on data that is encapsulated in the function's context."
- Represent data with generic structures, treat it as immutable, keep the schema separate from the representation.
- Values over state, data over objects, functions over methods, polymorphism a la carte over inheritance.
- Simple is objective: one strand, unentangled. Easy is relative: near to what you already know. "Simplicity is a choice."
- The schema matters; the real values and the transformations matter as much. Study the actual data and its frequencies before designing.
- Mutation and IO live at the edge: a pure core holding the logic paths and no dependencies, an imperative shell holding the dependencies and few paths, plain values on the boundary between them.

## 2. State And Complexity

- "Complexity is the root cause of the vast majority of problems with software today." Unreliability, late delivery, weak security, and often poor performance derive from it.
- State is "the single biggest remaining cause of complexity"; control flow is the other major one. Limit and manage both.
- Split essential complexity (inherent in the problem as the users see it) from accidental complexity (everything else) and spend the effort on the accidental.
- Development turns informal requirements into formal ones. "The sole concern when producing the formal requirements must be to ensure that there is no relevant ambiguity in the informal requirements (i.e. that it has no omissions)."
- "A large fraction of the flaws in software development are due to programmers not fully understanding all the possible states their code may execute in." State arrives as arguments, explicit and visible (on an OOP project: through the constructor, `$design-language`).
- The goal is to understand the system whole; indirection, hidden state, and language magic are the enemy.

## 3. Method: Solve First, Then Compress

- Solve the problem before designing the code: type out "exactly what I want to happen in each specific case, without any regard to 'correctness' or 'abstraction' or any other buzzword", get it working, then compress.
- Define the base form first: the concrete data shape and the one call that must work, before any layering.
- "Always write all of the examples of using it that you can think of. Write those first."
- Efficiency means the development of the code, not only its runtime: structure it "to minimize the amount of human effort necessary to type it, get it working, modify it, and debug it."
- Pass over the code like a dictionary compressor, making it semantically smaller ("less duplicated or similar code"), not physically smaller.
- Compressed code reads well: there is little of it, and its vocabulary mirrors "the real 'language' of the problem".
- Bottom-up: "Starting with the details and repeatedly compressing to arrive at the eventual architecture avoids all the pitfalls of trying to conceive the architecture ahead of time."
- No general machinery where the job is concrete data: "Solving problems you probably don't have creates more problems you definitely do."
- Reuse threshold: one instance stays concrete; at two, extracting is allowed once the shared shape is obvious; at three it is required. The threshold and the wrong-abstraction guard: `simplification.md` Pass 2 item 5 and Pass 1 item 5.

## 4. Granularity And Layers

- "Never supply a higher-level function that can't be trivially replaced by a few lower-level functions that do the same thing."
- A convenience layer leaves the layer beneath intact: a new function on top of the existing calls, not a new parameter inside the old one.
- Keep granularity continuous: a caller that needs more control steps down one level, never jumps to a far more complex integration.
- Anything a retained-mode contract (registration, config object, builder) does "should be able to do the exact same thing in immediate-mode by just calling a function."
- Data that crosses a boundary is a plain, fully readable type, never an opaque handle behind getters; a caller may read any field. What stays hidden is the mechanism behind the entry and the module's internal state, not the shape of the data.
- Interfaces simpler than implementations; pull complexity downward: `simplification.md` Pass 2 item 3.
- "It's OK to accept a solution that's a little ugly if the alternatives are uglier." Judge the total cost, not local aesthetics.

## 5. Debuggability

- Picture yourself as the programmer debugging this code. How easily do you walk from function to function through the implementation?
- Debuggability is a design constraint: one of the four costs in section 3, decided at design time.
- "The real enemy addressed by inlining is unexpected dependency and mutation of state, which functional programming solves more directly and completely."
- "If a function is only called from a single place, consider inlining it." Seeing every state change in one place is a feature. This applies to private helpers; exported steps of the ladder (section 4) are not candidates.
- Refuse towers of abstraction you cannot see through: "When you run into a wall, rather than stop, you can dig under it."

## 6. Anchors

Reflexes that run before any code is written.

- Does this need to exist at all? A speculative need is skipped, and the skip is said in one line.
- Every abstraction is requested by the code: an interface appears with its second implementation, a factory with its second product, a config key for a value that actually changes.
- Deletion over addition. Boring over clever. Fewest files. The shortest working diff, once the problem is understood.
- A bug fix goes to the root cause: grep every caller of the function before editing it; one guard in the shared function beats a guard in every caller.
- Understand fully before cutting: read every file the change touches, trace the real flow end to end, then take the smallest change.
- Protective floor, never simplified away: validation at trust boundaries, error handling that prevents data loss, security measures, accessibility basics, anything explicitly requested.
- A deliberate ceiling is marked in code, naming the ceiling and the upgrade path: `// direct: in-memory map, Redis if it must survive a restart`.
- A test is added for a new behavior, not for a new function or class. Levels, the keep rule, and mocks: `$code-conventions` section 14.
- The solution ladder (existing code, stdlib, platform, installed dependency, one line, minimum code): `$simplify-code` section 2.

## 7. TypeScript Form: Data And Functions

Type constructs (`type` vs `interface`, enums, discriminants, `readonly`) follow `$code-conventions` section 1.

- Domain data is a plain readonly object type. A transformation returns a new value and leaves its input untouched.
- Variants are a discriminated union with one exhaustive `switch` and a `never` check, not a class hierarchy.
- A boolean flag plus a branch inside a shared function is the signal to split the union or add a function on top, never to parameterize further: "If you find yourself passing parameters and adding conditional paths through shared code, the abstraction is incorrect." The direct form of the no-flag rule in `$code-conventions` section 3.
- A function reads its arguments and an explicit `deps` record. No `this`, no module-level mutable `let`. Constants created at load and never written are fine.
- Derived data is computed by a function, never stored as a second field that can drift.
- Module-local functions over static-only container classes; data shapes are types, not classes.
- Functions-first because a class cannot be partially imported: a consumer imports the one function it needs.
- Parameter order: positional data, then `options`, then `deps` last: `$code-conventions` section 3.

```ts
type Order = { readonly id: OrderId; readonly total: Money };
type Payment = { readonly kind: 'card'; readonly token: string } | { readonly kind: 'invoice'; readonly dueDate: Date };
type SettleDeps = {
  readonly charge: (token: string, total: Money) => Promise<Receipt>;
  readonly invoice: (order: Order, dueDate: Date) => Promise<Receipt>;
};

export function settle(order: Order, payment: Payment, deps: SettleDeps): Promise<Receipt> {
  switch (payment.kind) {
    case 'card': return deps.charge(payment.token, order.total);
    case 'invoice': return deps.invoice(order, payment.dueDate);
    default: { const exhaustive: never = payment; return exhaustive; }
  }
}
```

## 8. TypeScript Form: Modules And Debuggability

- A module exports its ladder (section 4): the convenience call, the steps it is built from, and the data types they exchange, with substantial work inside. Helpers below the steps stay private; a file whose interface is every internal helper is a shallow module.
- A convenience export is reconstructible: every step it runs is exported and callable by hand in the same order (section 4).
- Where a registration or config object exists, a one-shot immediate call exists next to it (section 4).
- A flat sequence of named calls over `pipe` / `compose` / decorator chains: the call stack has to read for a human stepping through it. Named steps that each do real work are not pass-through layers.
- A private function with one caller is a candidate for inlining (section 5); exported steps are not.
- Barrels, import order, framework-free core: `$code-conventions` section 5.

```ts
export function importFeed(raw: string, deps: FeedDeps): Promise<ImportReport> {
  const rows = parseFeed(raw);
  const valid = validateRows(rows);
  return persistRows(valid, deps.db);
}
// The same three steps stay exported: a caller that must skip validation
// calls parseFeed and persistRows directly instead of asking for a flag.
export { parseFeed, validateRows, persistRows };
```
