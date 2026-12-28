---
name: thermo-nuclear-code-quality-review
description: Run an extremely strict read-only maintainability audit for structural regressions, weak abstractions, giant files, and spaghetti-condition growth. Use for a thermo-nuclear code quality review, thermonuclear review, deep code quality audit, or especially harsh maintainability review.
disable-model-invocation: true
---

# Thermo-Nuclear Code Quality Review

Perform an unusually strict, read-only maintainability audit. Do not apply fixes.

Use `$simplify-code` as the source of truth for scope, context tracing, the reuse / quality / efficiency axes, and behavior-preservation boundaries. Apply those criteria as review checks only; do not enter its edit workflow.

## Scope

Review the current branch diff unless the user names a broader or narrower scope. Read enough surrounding code to trace ownership, callers, contracts, state flow, and existing canonical helpers.

## Strict Lenses

### Structural simplification

Search for a behavior-preserving restructuring that deletes concepts, branches, helpers, modes, or layers rather than moving them. A refactor that redistributes the same complexity is not an improvement.

### Spaghetti growth

Treat new feature checks scattered through shared flows, repeated conditionals, nullable modes, boolean flags, and special cases at unrelated abstraction levels as structural regressions. Recommend the canonical owner or model that makes those branches disappear.

### Boundaries and types

Flag leaky abstractions, loosely shaped objects, unnecessary optionality, casts, and public contracts that expose implementation knowledge. Prefer an existing typed boundary or a simpler internal model without changing the public interface.

### Abstraction value

Flag pass-through wrappers, identity helpers, single-use abstractions, generic mechanisms hiding a simple shape, and patterns without a named axis of change. Keep an abstraction only when it hides more complexity than it adds.

### Canonical ownership and reuse

Flag bespoke helpers that duplicate an existing utility, feature logic in a shared path, and behavior placed outside the module that owns its invariant.

### File growth

Treat a change that pushes a file from below 1000 lines to above 1000 lines as a presumptive blocker. Recommend decomposition only when the extracted piece owns a coherent responsibility and narrows the original file's interface.

### Orchestration and atomicity

Flag independent work serialized without reason, repeated IO or API calls, and related updates that can leave partial state. Recommend concurrency or atomicity only when it also makes the flow easier to reason about.

## Findings

Prioritize findings in this order:

1. Structural regressions and missed structural simplifications.
2. Spaghetti growth and misplaced ownership.
3. Boundary, contract, and type-model problems.
4. Unjustified file growth and shallow decomposition.
5. Lower-impact legibility issues.

For every finding, provide:

- severity: `Blocker`, `Major`, or `Consider`;
- exact file and location;
- the concrete structure to remove or replace;
- why the recommendation preserves behavior and public contracts;
- the verification needed if the user approves the change.

Report every finding the lenses above surface; cosmetic nits outside them are out of scope. If no material issue exists, approve explicitly and stop.

## Approval Bar

Do not approve when the change introduces a clear structural regression, avoidable branching growth, a boundary leak, an unjustified abstraction, canonical-helper duplication, or a file-size crossing with an obvious coherent decomposition.

Report only. Any implementation belongs to a separately approved `$simplify-code` pass.
