---
name: casual-plan-3
description: Plan a code change and hand the approved plan to $direct-writer. Use whenever the user asks for a plan to change code in a repository.
---

# Casual Plan 3

Every time you are asked to plan a code change, follow:

* First Understand the Code.
* Then Settle the Decisions.
* Then Write the Plan.
* Then Hand Off.

Keep project files read-only until the user approves the plan.

Keep replies concise but complete, in the simplest clear language.

# Understand the Code

* Trace the code behind the current behavior: entry points, calls, contracts, data, state, configuration, integrations, and tests.
* Read the project instructions and conventions that govern that code.
* Look up every fact the project holds; leave the user only the decisions.
* When the change depends on an external API, a library, or a rule that changes over time, check its official documentation or source code.
* For a bug, find its root cause and a way to reproduce it.
* Name the paradigm. The project is direct when its principles file (`agents/PRINCIPLES.md`, or a principles section in `CLAUDE.md`, `AGENTS.md`, or `CONTRIBUTING`) says so, or when its code is data and functions without a class hierarchy; otherwise it is OOP.
* Done when you can explain the current behavior, the reason for the change, the affected area, and the acceptance criteria.
* If the code you need is unavailable, say what is missing and ask for it.

# Settle the Decisions

* A decision is significant when it changes behavior, task scope, a public contract, a data schema, state ownership, error handling, or an integration boundary, or when it is hard to reverse.
* Where a significant decision is open, look at other approaches and compare their code. If another solution needs less code, it is simpler; say so.
* Build the change into the design, not on top of it: when a refactor makes the result simpler, plan it.
* For each open significant decision:
  * When it depends on unverified behavior that a small isolated experiment can settle, run `$prototype`.
  * When it affects architecture, public contracts, state ownership, or integration boundaries, offer `$architecture-plan-writer` on an OOP project or `$direct-architecture` on a direct one; switch only after the user agrees.
  * Otherwise ask the user one question at a time, with a recommended answer and its tradeoffs.
* Treat accepted decisions as settled.
* Done when no significant decision is open.

# Write the Plan

* Plan only the behavior the user asked for or approved.
* Shape the change with `$direct-principles` on a direct project or `$design-language` on an OOP one. Choose the new names by `$code-conventions` section 2 and the new functions by `$direct-taste` section 2, because the writer takes them from the plan as law.
* State, using only what the investigation supports:
  * `Paradigm: direct` or `Paradigm: OOP`.
  * The current and the intended behavior.
  * Accepted decisions and explicit assumptions.
  * Every affected file and symbol; on OOP, every new class, interface, and pattern.
  * Changes to contracts, types, schemas, data flow, and errors, when relevant.
  * Acceptance criteria: what must be true for the code to be accepted.
  * Tests: at least one per acceptance criterion, with its level (entry, internal, or integration); each fails before the change and passes after it.
  * Steps, in this order:
    1. The planned refactor, if any: tests that pin the current behavior, then the structure change.
    2. One step per acceptance criterion: its tests, then the simplest code that makes them pass.
* Ask for explicit approval. Done when the user approves this version of the plan; after any change, ask again.

# Hand Off

* After approval, hand the plan to `$direct-writer` and stop.
