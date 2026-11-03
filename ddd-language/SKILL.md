---
name: ddd-language
description: Tactical DDD rules for structure blueprints and implementation - translating a finished architecture plan's bounded contexts, ACLs, ubiquitous language, and aggregates into folders, files, classes, and types. Use when writing a structure blueprint or implementing from one and the plan's Domain / DDD Check is Light or Full. Strategic DDD (contexts, context map, language, ownership) stays with $architecture-plan-writer.
---

# DDD Language

Tactical Domain-Driven Design rules for the phases after the architecture plan: structure blueprints and implementation.

## When This File Applies

Apply this file only when the architecture plan's "Domain / DDD Check" section says Light or Full. If the section is absent or says None, this file does not apply: CRUD, simple pipelines, and infrastructure work get no DDD structure (the plan writer enforces the same bar). Light and Full are handled identically here: translate whichever DDD rows the plan filled.

## Phase Boundaries

Strategic DDD is decided in the architecture plan and is law downstream: bounded contexts, context map and ACL placement, ubiquitous language, aggregates as ownership units (see `$architecture-plan-writer`, DDD Lens). The blueprint translates those decisions into structure; conflicts go back per the escalation rule of `$structure-blueprint-writer`. Subdomain classification (core / supporting / generic) is not recorded by the pipeline - a named gap, not a rule.

| Plan decision (closed there) | Structural form in the blueprint | Blueprint section |
| --- | --- | --- |
| Bounded context | module folder + forbidden-import rules at its boundary | Layers And Imports |
| ACL / integration boundary | schema + mapper files at the boundary, parsing into this context's own contract type | File Tree, Contracts |
| Ubiquitous language | file, class, and type names taken from the plan's terms | all sections |
| Aggregate / ownership unit | the class that owns the invariant, Bucket B (+ repository for the root) | Class Map |

For the implementer, one rule of its own: `domain/` stays pure - no IO, no framework imports; schemas, mappers, policies, math, and enums only.

## Bucket A: Default Tools

Cite as `ddd-language A: <rule>`.

- **Slice as context.** A bounded context lands as a vertical slice: one module folder owning its vocabulary, entered only through its public surface.
- **domain/ application/ infrastructure/ split** inside an integration-backed slice: `domain/` = pure logic (schemas, mappers, `*.policy.ts`, math utils, enums); `application/` = orchestration (jobs, handlers, inbox services); `infrastructure/` = providers, publishers, SDK wrappers.
- **ACL = parse, don't validate + mappers.** The anti-corruption layer is the existing boundary rule of `$code-conventions` (untrusted input crosses once, into proven domain types), made structural: a schema file parses, a mapper file translates into the context's own contract type; external shapes never leak past them.
- **Value object = Typing Core nominal type + factory.** A VO is a branded type or enum per the `$code-conventions` Typing Core plus an `assert*`/parse function that is the only place the type is minted. Not a class.
- **Policy = pure function in domain/.** A domain rule that fits one function stays in the design-language policy bucket and lives in `domain/`.
- **Repository per read surface.** A concrete class wrapping the data access of one aggregate or read model; an interface only under a named axis of change - the `$design-language` anti-overengineering guard governs.
- **The language surface is code.** No glossary file: types, enums, DB names, and queue subjects carry the ubiquitous language; renames follow the plan's terms.

## Bucket B: Justify Before Use

The blueprint records the justification in Gate 1 Decisions. Cite as `ddd-language B: <rule> - <justification>`.

- **Aggregate root class** - a class owning a real multi-entity invariant, guarded in its constructor and methods. Allowed only for an ownership unit the plan's Domain / DDD Check names; the justification cites that plan row - a blueprint does not invent aggregates. Design rules: keep aggregates small; reference other aggregates by id, not by object; one transaction mutates one aggregate; cross-aggregate consistency is eventual, via events.
- **In-process domain events** - the role: aggregates announce past-tense facts and other parts react, replacing direct cross-aggregate calls. The mechanism stays `$design-language` A (Observer via EventEmitter). The default for signalling state change is a NATS integration message; choose in-process events only with a recorded reason.

## Bucket C: Explicit User Decision Required

Not in a blueprint without the user's yes.

- **CQRS buses and split read/write models; event sourcing.** The Command pattern of `$design-language` B (queues, undo, audit) is untouched; command/query bus architecture, separate read/write domain models, and event sourcing are C.
- **Class-based value objects.** Entities as classes are fine (`$design-language` paradigm); a VO is never a class - it is a nominal type + factory (Bucket A).
- **Per-entity scaffolds.** A repository/factory/DTO triple for every noun: not every noun is an entity, not every entity is an aggregate root, and only roots get repositories.
