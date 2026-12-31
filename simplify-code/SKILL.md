---
name: simplify-code
description: Simplify a completed repository change while preserving exact behavior, public contracts, and project conventions. Use after an implementation is complete and initially verified, or when the user asks to simplify, clean up, reduce, or de-bloat a scoped diff without redesigning it.
---

# Simplify Code

Refine a completed implementation. Reduce its code and complexity without reducing the task.

This is a post-implementation checkpoint, not permission to redesign requirements.

## Report-Only Mode

When the caller asks for report-only mode (a blind pass spawned by `$direct-writer`), run sections 1-3 and 6, edit nothing and run no checks: the caller owns them. The baseline is the diff, existing tests, and public contracts; there is no plan. For each proposal return: file and line, the change, and why it preserves behavior.

## 1. Fix The Scope And Baseline

Resolve scope in this order:

1. Use the file, directory, symbol, or change set named by the user.
2. Otherwise, use the current branch diff against its base branch.
3. If no base is available, use staged and unstaged changes against `HEAD`, including untracked files.
4. Outside Git, use files modified for the current task.

Stop and request a scope if these rules produce no concrete change set.

Treat the user's requirements, the approved plan and decision ledger when present, existing tests, and existing public contracts as the baseline. Run the narrow relevant checks before simplifying. Fix an incomplete or failing implementation as implementation work; do not disguise it as simplification.

## 2. Understand Before Cutting

Read the changed code in context. Trace its callers, callees, exports, state and data flow, error paths, tests, and repository conventions.

For each piece of new code, stop at the first solution that fully satisfies the baseline:

1. Reuse an existing canonical implementation in the repository.
2. Use the language or runtime standard library.
3. Use a native platform feature.
4. Use an already-installed dependency.
5. Keep the minimum custom implementation that remains necessary.

The ladder selects how to implement an approved requirement, never whether to omit it.

## 3. Review Reuse, Quality, Efficiency And Tests

### Reuse

Find duplicated helpers, hand-rolled standard operations, near-copies, parallel type definitions, and logic placed outside its canonical owner. Reuse only when the existing abstraction preserves behavior and remains coherent; do not deform it with flags or special-case branches merely to remove duplication.

### Quality

Find redundant or derivable state, dead entities created by the change, pass-through wrappers, functions that neither perform a stage of work nor remove repeated code (`$direct-taste` section 2), other single-use abstractions, names and unexplained numbers that break `$code-conventions` section 2, unnecessary parameters, repeated conditionals, deep nesting, leaky boundaries, stringly-typed values, casts, and comments outside `$code-conventions` section 13. Prefer direct, explicit code over dense expressions.

### Efficiency

Find repeated computation or IO, duplicate requests, N+1 work, missed concurrency between independent operations, recurring no-op updates, unbounded structures, unnecessary existence pre-checks, and operations broader than the result requires. Do not trade clarity or behavior for speculative optimization.

### Tests

Apply the keep rule of `$code-conventions` section 14 to every test this change added: it stays, merges into an existing test, or is deleted. Replace new mocks, fixtures, and builders that duplicate existing ones.

## 4. Apply Only Safe Simplifications

Apply accepted edits sequentially and keep them inside the resolved scope.

Preserve exactly:

- every approved requirement and user-visible behavior;
- public exports, module interfaces, signatures, schemas, and integration contracts;
- return values, serialized output, error behavior, side effects, and ordering;
- validation, security controls, data-loss protection, and accessibility;
- project conventions and architecture decisions.

Remove imports, variables, helpers, and files only when this change made them unused. Report unrelated pre-existing dead code instead of deleting it.

Do not apply a proposal that changes a significant decision, crosses a public boundary, or cannot be proven behavior-preserving. Record it under `Noticed but not applied`, state the required change and risk, and obtain explicit approval before proceeding.

## 5. Verify The Result

Run the same checks used for the baseline, then run the project's typecheck and lint when configured. Run tests scoped to the changed paths first; broaden them when a shared or widely imported component changed.

Compare the final diff against every approved requirement and the decision ledger. Confirm that public contracts did not drift. If a check fails, fix or revert the responsible simplification; never weaken a test, assertion, type, or contract to make the pass succeed. Deleting a test under the keep rule of `$code-conventions` section 14 is not weakening; a test is never deleted because it fails.

## 6. Report

Report:

- simplifications applied;
- `Noticed but not applied` candidates and why they need approval;
- tests merged or deleted, with the reason for each;
- checks run and their results;
- confirmation that every task requirement remains implemented.

If there was nothing safe to simplify, say so and leave the code unchanged.
