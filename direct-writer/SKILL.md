---
name: direct-writer
description: Implement an approved plan - write the code step by step under $direct-taste, $code-conventions and the plan's design vocabulary ($direct-principles on a direct project, $design-language on an OOP project), verify each step, then have $simplify-code and $code-review-and-quality check the diff in fresh subagents, apply their findings, and report. Use when the user asks to implement, build, or code an approved plan: a direct-plan-<slug>.md, a structure-blueprint-<slug>.md, or a plan approved under $casual-plan-3, in either paradigm.
---

# Direct Writer

Turn an approved plan into code. The plan is law: every changed line traces to a plan step, and nothing is added beyond it. This skill only writes. Planning belongs to the plan skills, cleanup to `$simplify-code`, review to the review skills.

## 1. Input

Accept one of:

- `direct-plan-<slug>.md` or `structure-blueprint-<slug>.md` at the repository root.
- A plan approved in this conversation under `$casual-plan-3`.
- A plan the user wrote or pasted and explicitly approved.

Without an approved plan, stop. Ask for a short plan (what changes, where, how to verify; three lines are enough) and the user's explicit approval. A bare request is not a plan.

The plan names the paradigm: a `direct-plan-*` file or a `Paradigm: direct` line means direct; a `structure-blueprint-*` file or a `$design-language` citation means OOP; a casual plan states its paradigm, and a plan that names none follows the paradigm rule in `$casual-plan-3` (Understand the Code). Section 2 picks the design vocabulary from it.

A structure blueprint carries no step list: its Layers And Imports order is the step order, one file per step, each test file beside the file it covers.

Keep project files read-only until the plan is accepted as input.

## 2. Supporting Skills

In both paradigms:

- `$direct-taste`: which functions exist, their shape, layout, the reading of names. Before a step adds a function, name the stage it performs or the repetition it removes (its section 2).
- `$code-conventions`: names and constants (its section 2), typing, errors, async, config, logging, tests. The project's own conventions file overrides it.
- `$karpathy-guidelines`: the minimum code, surgical changes.
- `$simplify-code` (report-only) and `$code-review-and-quality`: once, after every step is implemented and the narrow checks pass, each in a fresh subagent (section 6).
- `$prototype`: when a step depends on unverified behavior of an API, library, or runtime and a small isolated experiment settles it.

By the plan's paradigm:

- Direct: `$direct-principles` in full: what may exist at all, the Anchors, the TypeScript form. Before a step adds a class, a flag, a wrapper, a registry, or module-level state, check it there.
- OOP: `$design-language` for the class/function split and the patterns the plan assigns; `$ddd-language` when the plan's Domain / DDD Check is Light or Full; `$direct-principles` sections 2, 3, 5 and 6 inside the writer's freedom (method bodies, private helpers, internal shapes), per its section 0. A class, interface, pattern, or file the plan does not name is a missed decision: stop and ask (section 4).

## 3. Read Before Writing

1. Read the whole plan. List its steps, the tests each step owns, its decisions, and its verification items.
2. Read the project's conventions and principles (`agents/CONVENTIONS.md`, `agents/PRINCIPLES.md`, `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING`). They override the global files.
3. Trace the code each step touches: callers, callees, contracts, state, tests. Grep every caller of a function before changing it.
4. Name the existing helpers, types, and tests the plan expects to reuse before writing anything new.

Complete when every plan step maps to concrete files and symbols, and the current behavior of that code can be explained from evidence.

## 4. Step Loop

For each plan step, in the plan's order:

1. Write the tests the plan gives this step. Run them and see each fail for the reason you expect.
2. Write the simplest code that makes them pass, under the rules of section 2. Type out the concrete case first; compress only when a second instance exists (`$direct-principles` 3).
3. Run the narrow checks for the touched files: typecheck, the related tests, the linter when configured.
4. Fix defects before starting the next step. A failing step does not carry into the next one.

A refactor step changes structure, not behavior, in its own order:

1. Pin the current behavior: reuse the tests that cover it, or write them. Run them and see them pass.
2. Change the structure.
3. Run the same tests and the narrow checks; they pass.

When an honest test is impractical, write none and record why for the report.

Stop and ask when a step needs a new significant decision, or shows that a plan assumption was wrong. A decision is significant when it changes behavior, scope, a public contract, a data schema, state ownership, error handling, an integration boundary, or is hard to reverse. Report the finding with a recommended answer. Do not patch the plan silently.

Mark a deliberate ceiling in the code: `// direct: <ceiling>, <upgrade path>` (`$direct-principles` 6).

Complete when every plan step is implemented, each new test was seen failing before its code, and the narrow checks pass.

## 5. Tests

Tests follow `$code-conventions` section 14: a test per new behavior at the module entry, the level by the kind of code, reuse before adding, mocks only at the boundary, the do-not-keep list, scaffolding pruned in the Finish passes (section 6), a reproducing test for a bug fix. The plan's Tests section is law, including each behavior's level.

## 6. Finish

1. Blind passes. Spawn two fresh subagents at once (Codex: `spawn_agent` without forking the context; Claude Code: the Agent tool). A subagent sees the changed code only: never the plan, the conversation, or the reasons for the change. Send each one exactly this, nothing more:
   - `Use $simplify-code in report-only mode. Scope: <changed files>; diff against <base>.`
   - `Use $code-review-and-quality. Scope: <changed files>; diff against <base>.`
   The passes only read; the checks run here, in step 4. Never run these passes in this context. If a subagent cannot be spawned, stop and report the scope, so the user can run them in a new session.
2. For each finding: apply it, or reject it with a one-line reason. A finding that would change the plan, a user decision, or a requirement is recorded as noticed but not applied, and waits for the user. One round: the fixes do not go back for another review.
3. Add the comments of `$code-conventions` section 13.
4. Run the related tests again, then typecheck, linter, and build when configured. Run broader checks when shared or widely imported code changed.
5. Compare the result with the plan, step by step.

Complete when both subagent reports are in, every finding is applied or rejected with a reason, the checks pass, the test volume of `$code-conventions` 14 holds, and every plan step is accounted for.

## 7. Report

Keep the report brief, simple, and forgiving to a reader who does not know the codebase. Code first, prose after; when the explanation grows longer than the code, cut the explanation.

- Implemented: one line per plan step.
- Blind passes: whether both subagents ran; findings applied; findings rejected, with reasons; noticed but not applied.
- Tests: lines of code and lines of tests this change added; tests merged or deleted; do-not-keep tests left as debt.
- Red first: for each new test, the failure it showed before the code; each test not written because an honest one was impractical, and why.
- Checks run and their results.
- Unverified items and why.
- Deviations from the plan, and every ceiling marked `// direct:`.
