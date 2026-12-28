---
name: code-review-and-quality
description: Conduct a broad, read-only multi-axis code review before merging a change. Use when reviewing code written by an agent or human for correctness, readability, architecture, security, performance, and verification quality.
---

# Code Review

Read-only review of a change before merge. Report findings; edits belong to a separate `$simplify-code` pass.

Approve a change that improves the code health of the project and follows its conventions, even when you would have written it differently.

## Scope and intent

Review the named files or the branch diff against its base, with enough surrounding code to trace callers, contracts and state. When the caller gives only a scope, infer the intent from the code. An intent the code does not make clear is a question, not a guess. In that case the caller owns the checks: run none.

## What to look for

- Correctness: behavior against the task and against sibling code, edge and error paths, races, partial state, repeated calls.
- Tests: each one would fail if the behavior broke. Apply the do-not-keep list of `$code-conventions` section 14.
- Architecture: module boundaries, dependency direction, a new pattern where the project already has one.
- Simplicity: the reuse, quality and efficiency signals of `$simplify-code`.
- Security: input at trust boundaries, authorization, injection, secrets in code and logs.
- Performance: N+1, unbounded reads, repeated IO.
- A new dependency: what the existing stack lacks, its size, maintenance and license.

What the formatter and the linter enforce is out of scope.

## Findings

Report every finding, including the ones you are unsure about; the reader filters. Each one has:

- severity: **Critical** (security, data loss, broken behavior), **Required**, **Optional**;
- confidence: high, medium or low;
- file and line, what goes wrong with a concrete input, and the fix.

Unused code left by this change is Required. Dead code that was there before is listed separately.

End with a verdict: approve or request changes.
