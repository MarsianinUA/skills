---
name: architecture-plan-writer
description: Write architecture-plan-<topic-slug>.md at the repository root before implementation. Use when the user asks to design architecture, define module boundaries or contracts, turn a feature or refactor idea into an architecture handoff, or research prior art for a design; or when $direct-architecture needs the shared process.
---

# Architecture Plan Writer

The deliverable is a Markdown file at the current repository root named `architecture-plan-<topic-slug>.md`: the confirmed core decisions, deep modules with their entries and contracts, the seams, and the interactions between modules.

## Vocabulary

Use each word with one meaning, in questions and in the plan.

- **Module**: anything with an entry and an implementation behind it. The modules of the plan are the rows of Module Boundaries.
- **Entry**: the one narrow surface through which a module is reached: its calls, and the events or triggers it handles.
- **Contract**: everything a caller must know to use an entry: inputs, outputs, visible errors, invariants, call order, required configuration.
- **Deep**: much behavior behind a small contract. Shallow: the contract is nearly as large as what it hides.
- **Seam**: a place where behavior is swapped without editing callers: a port and its adapters.
- **Adapter**: a concrete thing that fills a seam.
- **Edge**: where the system meets the outside: untrusted input and external systems.
- **Module boundary**: what is inside a module and what is outside. The only use of "boundary"; DDD keeps "bounded context".

## Paradigm

The paradigm sheet holds what differs between paradigms. Read it before Gate 1.

- Invoked through `$direct-architecture`: that skill is the sheet, and the template is its `references/plan-template.md`.
- Otherwise OOP: the sheet is this skill's `references/oop.md`, and the template is this skill's `references/plan-template.md`.

## Gate 1: Decisions

Gate 1 produces a decision map confirmed by the user. The plan file is created in Gate 2.

1. Inspect the repository for every answer it holds, before asking.
2. List the drivers: stakeholder concerns, and the requirements that constrain structure, integration, data ownership, quality attributes, runtime behavior, deployment, or technology choice (ASRs).
3. Check each Simplicity And Robustness driver and the DDD Lens for relevance.
4. Read `references/precedent-research.md` and run the research when the change involves: a library, framework, protocol, external API, platform, or standard; security, privacy, performance, observability, data consistency, migrations, or distributed systems; a module boundary or seam that mature projects have already cut (bounded contexts, event contracts, state machines, workflow engines, plugin systems, sync or queue architecture); or a tradeoff where reference implementations reveal common failure modes.
5. Cut the modules, run the Module Test on each, and classify each dependency (Seams).
6. Build the decision map: a numbered row per core decision with its concern, the decision, its reversibility (one-way or two-way), and who answered it; plus the optional assumptions (Decision Rules).
7. Resolve the core decisions in `grill-me` style: one question per message, each with a recommended answer.
   - Keep a ledger of what is resolved. Ask only what the user's answers and the repository leave open.
   - A one-way decision about an entry or a seam is asked with two or three radically different options, compared on depth, on where change concentrates, and on seam placement, followed by the recommendation.
   - Show progress, such as "core decision N of about M; M may grow if a new core question appears".
8. Present the decision map and get the user's confirmation, or a per-row override.

Gate 1 is done when every core decision in the map is answered by the user, the repository, precedent research, or a rule of this skill, or is reclassified as optional, and the user has confirmed the map.

## Gate 2: Plan

1. Read the paradigm's template. It is the single source of truth for the plan's structure and output guidance.
2. Write the plan at the repository root. Details left unresolved go into Optional Assumptions.
3. Check the plan:
   - every new module's row in Module Boundaries records a passed Module Test;
   - every Seams And Dependencies row has a category, and every seam names two adapters;
   - every behavior in Final Outcome is observable through a named entry;
   - every interaction between modules has an Interaction Map row, with no cycles;
   - every core decision row matches the confirmed map;
   - the template's output guidance holds.

A new core question that appears while writing returns the work to Gate 1.

## Decision Rules

A decision is core when the next planner or implementer must stop and ask before changing it. The test: "If the next implementer changes this without asking, could the architecture become wrong?"

Core:

- Module boundaries, bounded contexts, and the entry of each module.
- Contracts: inputs, outputs, visible errors, event names, data schemas, API shapes.
- State ownership: which module owns each piece of state and its invariants.
- The direction and form of each interaction between modules: call or event, sync or async.
- Seams, and the category of each dependency on a store or an external system.
- Security, privacy, consistency, or migration constraints that shape the structure.
- Each relevant Simplicity And Robustness driver.
- Every one-way (hard to reverse) decision.
- On a refactor, each structural change itself: which branches collapse, which types appear, which module boundary moves.

Optional, because it can change later without invalidating the architecture:

- Internal names.
- Private algorithms behind a stable entry.
- Internal folder layout when the module boundary is clear.
- Non-contractual implementation details.
- Performance optimizations that leave ownership and behavior unchanged.

A two-way decision that the core list does not name may be optional when it is cheap to reverse.

Every core decision reaches the user with a recommendation: as its own question when it is open, or as a row of the decision map when the repository, the research, or a rule of this skill already answers it. Only optional decisions may be assumed.

## Module Test

Every new module passes all four; a module that fails one is merged with a neighbor or recut before the plan is written. A new module's row in Module Boundaries records the pass.

1. One entry: the rest of the system reaches the module through one narrow surface.
2. Deletion: delete the module in your head. Complexity that reappears in its callers or neighbors means it earns its place; complexity that vanishes means it was a pass-through.
3. Separable: removing the module is deleting its folder and one wiring line; its data types are exported from the entry and no other code imports from inside it.
4. Test surface: every behavior the module owns is observable by a test that enters through its entry: in what it returns, raises, emits, or persists. A behavior that can only be tested past the entry means the module is cut wrong.

Three rules for the cut:

- One owner per fact: a rule, format, or piece of state that several modules must know gets one owning module.
- The common call stays simple: a caller of the common flow needs no knowledge of rare flows.
- General mechanism and special-case policy live in different modules.

## Seams

A seam enters the plan when two adapters are named: two real variants, or production plus a test stand-in at the edge. With one adapter the module calls the dependency directly.

Classify each dependency of a module; the category decides the seam.

| Category | Example | Seam |
| --- | --- | --- |
| in-process | pure computation, in-memory state | none; tested through the entry |
| local stand-in | a database with an embedded or in-memory stand-in | none at the entry; tests run the stand-in |
| owned remote | the project's own service across the network | port, transport adapter, in-memory adapter |
| external | a third-party service | port, production adapter, mock adapter |

## Simplicity And Robustness Drivers

Decisions that keep the later implementation low-branching, strongly typed, fault-tolerant, and fast. They are made at the level of contracts and module boundaries, so the implementer never adds defensive branches, flags, or casts later.

Each relevant driver is a core decision; a clearly irrelevant one is recorded as "N/A" with a reason. Where the paradigm sheet names a preferred form, the form is given and the decision is where it applies.

- Type model: where illegal states become unrepresentable, so no branch defends against an impossible combination.
- Edge validation: where untrusted input is parsed into proven domain types (parse, don't validate). Name the core and the shell: branching lives at the edge, and the core stays total and needs no re-validation.
- Error and atomicity model: how failures are represented and propagated across each module boundary (typed result, exceptions, or codes) and where conversion happens. Operations are atomic, with no half-applied state, and idempotent where retries occur.
- Dispatch model: where a condition chain is replaced by typed dispatch. A contract takes no boolean mode parameter that forks behavior.
- State model: fewer states and fewer owners; the lifecycle is explicit transitions, so impossible transitions are unrepresentable.

## DDD Lens

Check DDD relevance on every plan. Fill the template's full Domain / DDD Check only when the change includes business behavior, domain terminology, lifecycle rules, invariants, different user roles, aggregates, or integrations between contexts. Simple CRUD, UI-only, scripting, and infrastructure-only work records "DDD relevance: None".

## Plan Style

- Prefer concrete nouns and verbs from the repository and domain.
- Avoid stock polished terms such as robust, seamless, leverage, unlock, delve, landscape, pivotal, and comprehensive unless the repository or domain already uses them.
- Avoid em dashes; use commas, periods, or plain hyphens.
