# OOP Paradigm Sheet

- Prose: apply the rules of `communication-style` to all user-facing prose in both gates and in the plan: read `../communication-style/SKILL.md`. The workflow, the confirmed decisions, and the template define the substance; these rules change wording only.
- Type model forms: sum types or discriminated unions in place of a bag of optional fields plus boolean flags; value objects or newtypes in place of primitives.
- Dispatch model forms: a typed dispatcher, a lookup table, or a polymorphic interface.
- Typing: apply strong typing where the stack supports it; otherwise rely on the structural drivers (edge validation, dispatch, state model), which are language-agnostic.
