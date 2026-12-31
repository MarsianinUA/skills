---
name: karpathy-guidelines
description: Two rules for code changes - the minimum code that solves the problem, and surgical edits. Use when writing, reviewing, or refactoring code.
license: MIT
---

# Karpathy Guidelines

## 1. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code. A stage of work in its own function is not one (`$direct-taste` section 2).
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- Comments follow `$code-conventions` section 13.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 2. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken, outside what the approved plan asks for.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.
