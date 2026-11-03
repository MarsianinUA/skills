---
name: direct-architecture
description: Write architecture-plan-<topic-slug>.md for a direct (data-and-functions, non-OOP) project before implementation. Use when the user asks to design architecture, define module boundaries or contracts, turn a feature or refactor idea into a handoff for $direct-plan, or research prior art for a design on a direct project.
---

# Direct Architecture

Run the process of `$architecture-plan-writer` with the direct paradigm. This file is its paradigm sheet; the template is this skill's `references/plan-template.md`.

## Direct Sheet

- Principles: in Gate 1 step 1, read the project's principles file (`agents/PRINCIPLES.md`, or a principles section in `CLAUDE.md` / `AGENTS.md` / `CONTRIBUTING`); when there is none, `$direct-principles` applies in full.
- Paradigm decision: direct is a core decision, confirmed once per plan and recorded as the first row of the decision map and of Core Architecture Decisions. A project with an existing OOP structure needs the user's explicit choice.
- Entry data: data crossing an entry is a plain readable type (`$direct-principles` 4); the entry hides mechanism and state.
- Type model forms: discriminated unions in place of a bag of optional fields plus boolean flags; branded types or enums in place of primitives.
- Dispatch model forms: a discriminated union plus one exhaustive switch, or a Map from key to function; no polymorphic interface hierarchies (`$direct-principles` 7).
- State model forms: state arrives as arguments; module-level values are load-time constants (`$direct-principles` 2).
- Core and shell: a pure core and an imperative shell.
- Prose: brief, simple, forgiving to a reader who does not know the codebase.
- Contracts in words: a data shape is named and described; its TypeScript form belongs to `$direct-plan`.
- DDD: `$direct-plan` translates the DDD decisions into folders, types, and functions without classes.
