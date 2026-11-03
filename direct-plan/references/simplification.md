# Simplification Passes

Two mandatory reflection passes. Pass 1 runs during Gate 1 discovery and looks at the EXISTING code. Pass 2 runs after every Gate 1 question is answered, before Gate 2 writing, and looks at OUR new structure in isolation.

Why they exist: added code is never free. Sometimes extra code simplifies the work, raises stability, or is what fully implements the task - but often it is an attempt to avoid rethinking the project. Without this reflection the codebase grows exponentially. Every element must pay for itself.

## Pass 1: Reuse And Consistency (existing code)

Run over the planned change while the repository is open, before finalizing Gate 1 questions. Findings become Gate 1 recommendations.

1. **Search before writing.** Does similar functionality already exist? Sweep shared/utility modules and the files adjacent to the change; name the concrete existing helper to call instead of new code.
2. **Hidden inline duplicates.** Does the plan hand-roll what existing utils already cover - string/path/env handling, type guards? Is any planned state derivable from existing state?
3. **Iterate before inventing.** Exhaust extension of the existing implementation before introducing a new pattern or technology; do not drastically change patterns when you can iterate on the existing ones.
4. **Extend, don't fork.** If an existing function almost fits, can it become somewhat general-purpose - the interface slightly wider, the implementation still shaped by current needs? Widen without adding a branch: a new case that needs a parameter plus a conditional is a new function on top of the old one, never a flag inside it (`$direct-principles` 4).
5. **Wrong-abstraction guard.** If reusing an existing abstraction requires adding a parameter plus a conditional inside it, that reuse degrades the abstraction - prefer duplication or inline-and-recut. "Duplication is far cheaper than the wrong abstraction."
6. **Rebuild when it pays.** Would our structure become simpler if the existing code were reshaped first? "Make the change easy (warning: this may be hard), then make the easy change." Threshold: only when it pays off within this change.
7. **Consistency over slightly-better.** Repeat the principles the project already adopted. When a new approach is only marginally better than the established one, take the established one: familiarity is paid-for cognitive load, novelty is not. If no other rule applies, maintain consistency with the existing code; familiarity is not the same as simplicity.
8. **Right altitude.** Are we layering a special case on shared infrastructure? Generalize the underlying mechanism instead. Pull complexity downward.

## Pass 2: Compression (our new structure)

Run when every Gate 1 question is answered and before writing the plan. Rethink the accumulated structure in isolation from the project: can it be packed?

1. **Design it twice.** Sketch at least one radically different shape of the structure and compare before committing; the first idea is rarely the best.
2. **Fewest elements.** For every type, function, file, and module: does it serve clarity of intent or remove duplication? If not, delete it.
3. **Module depth.** Is every interface simpler than its implementation? Kill shallow modules and pass-through functions: a function that only forwards its arguments is a layer to remove. Deep module = simple interface, complex functionality.
4. **YAGNI filter.** Is each capability for today's requirement or a presumptive feature? Count the cost of carry. Solve the problem that needs solving now.
5. **Abstraction threshold - duplicate lazily.** Count real uses right now: 1 -> write it concretely; 2 -> duplication is acceptable and compression becomes allowed ("I don't reuse anything until I have at least two instances"); 3 -> extract (Rule of Three). The boundary is right when it is obvious what varies - what the arguments would be.
6. **Pack the shape.** Derivable state, copy-paste with small variation, deep nesting (-> guard clauses), dead entities: name the simpler form that does the same job. The happy path frees working memory.
7. **Cut points and cognitive budget.** Module boundaries only where the interface to the rest is narrow ("good cut point has narrow interface with rest of system"). Every layer must hide complexity, not add indirection. If understanding a module requires holding more than ~4 facts, it is too entangled.
8. **Layer cost accounting.** A layer or an indirection always adds complexity: program complexity grows faster than the number of pieces. Keep a layer only where it removes more branching and volume across the structure than it adds; a module whose exports equal its internals is merged or removed (`$direct-principles` 8). Re-check every Function Map module against this.

## Guard Rules (both passes)

- Simplification never changes intended behavior: change how, not what.
- Clarity beats brevity; explicit beats compact.
- Never delete safety: validation, error handling, and security checks stay.
- Gate flow (returning conflicts with answered decisions, recording outcomes): SKILL.md, Compression Checkpoint.
