---
name: design-language
description: Normative OOP-first design language for TypeScript/JavaScript backend code - when to use classes vs functions, which GoF patterns to apply and when (three buckets), and how code should look (naming, DI, config, errors). Use when designing code structure, choosing a design pattern, writing a structure blueprint, or reviewing structural decisions. Structure blueprints must cite rules from this file instead of ad-hoc taste.
---

# Design Language

Normative rules for how code is structured: paradigm, pattern selection, and code shape. A structure blueprint cites a rule from this file for every pattern decision; "I felt like it" is not a rationale. DDD building blocks (contexts, ACL, aggregates) live in `$ddd-language`, which applies only when the architecture plan's Domain / DDD Check is Light or Full. The direct counterpart of this file is `$direct-principles`; a project follows one or the other, and its architecture plan names which (no Paradigm line means OOP).

## Paradigm: OOP-First

Classes carry behavior and state. Functions live only in named buckets.

- **Class by default** for all runtime logic: services, features, controllers, repositories, drivers, stores, jobs, handlers, guards, entities, error classes, client adapters. DTOs are classes only where the framework requires decorated classes (NestJS HTTP boundary); transport shapes elsewhere are `type`s (`$code-conventions`).
- **Function only in these buckets**: config factories, helpers, utils, connection modules, pure data transformers (mappers like `*.request-to-query.ts` / `*.response-to-quote.ts`), validation schemas (zod), provider factories, error factories, policies, query functions inside a repository module, wrapper functions for cross-cutting concerns (Decorator as wrappers). A function outside these buckets is a design smell; a class inside them is usually ceremony.
- **Polymorphism via `interface` + `implements`**, not abstract classes. No `I` prefix (`ProtocolService`, not `IProtocolService`). Inheritance is rare (composition over inheritance); a base class needs justification, e.g. eliminating real duplication across implementations.
- **Dependencies through the constructor** (`private readonly`). Manual `new` of reusable clients and services only inside factories and the composition root. No service locators and no hidden static state: a decorator or helper that reaches for `SomeModule.getStore()` bypasses DI and hurts tests.
- **Composition root** wires everything: a module tree (NestJS) or a single wiring config. Registries are built there, not scattered.
- **Ports as types + tokens**: a boundary contract is an `interface`/`type` plus a `Symbol` or SCREAMING string DI token; the implementation is a class bound via the composition root.

```ts
// Port + token; implementation is a class, wiring happens in the composition root.
// A port may be a `type` when declaration merging is not needed ($code-conventions).
export const SYNC_GATEWAY = Symbol('SYNC_GATEWAY');
export type SyncGateway = {
  enqueuePhase(phase: Phase, trigger: Trigger): Promise<void>;
};
```

## Pattern Rules

Assign a pattern only under a real, named axis of change ("formats will be added", "protocols vary per chain"). No axis - direct class, and say so. Patterns are grouped in three buckets; the bucket is part of the citation.

### Bucket A: Default Tools

Use freely when the axis exists. Cite as `design-language A: <pattern>`.

**Strategy** - interchangeable algorithms or policies behind one interface: protocols, aggregators, export formats, retry policies. Dispatch through a `Map`, never an if/else or string `switch` cascade; an exhaustive `switch` over a closed discriminated union is the other sanctioned form (Bucket C, Visitor row). Classes as strategies when they have state or several methods.

```ts
interface AggregatorService {
  readonly name: Aggregator;
  quote(req: QuoteRequest): Promise<Quote>;
}

class SwapsService {
  private readonly aggregators = new Map<Aggregator, AggregatorService>();
  constructor(@Inject('AGGREGATORS') services: AggregatorService[]) {
    for (const s of services) this.aggregators.set(s.name, s);
  }
}
```

**Registry / Map-dispatch** (non-GoF) - key -> implementation table; replaces switch cascades; the base of plugin architectures. Prefer config-as-wiring with compile-time completeness:

```ts
export const syncJobRegistry = {
  [SyncJobName.Markets]: MarketsSyncJob,
  [SyncJobName.PriceFeeds]: PriceFeedsSyncJob,
} satisfies Record<SyncJobName, Type<SyncJob>>; // missing a job = typecheck error
```

**Factory Method / static factory** - pick an implementation by condition; hide the concrete class behind an interface; async initialization (constructors cannot be async):

```ts
class PgStore {
  private constructor(private readonly pool: Pool) {}
  static async create(url: string): Promise<PgStore> {
    const pool = new Pool({ connectionString: url });
    await pool.query('select 1');
    return new PgStore(pool);
  }
}
```

**Adapter / Driver** - third-party SDK or legacy API wrapped behind a domain contract; also `promisify` and adapting to `Symbol.asyncIterator`. The rest of the code imports the driver, never the SDK.

```ts
class ProvidersDriver {
  constructor(private readonly providers: Map<Chain, JsonRpcProvider>) {}
  getProvider(chain: Chain): JsonRpcProvider { /* ethers hidden here */ }
}
```

**Facade** - a narrow API over a subsystem: thin controller -> feature -> service; a module boundary exposing three methods over ten internals.

**Repository** - data access for one aggregate or read model isolated behind a small surface (`create/get/list`); the ORM never leaks past it. The default is a concrete class per read surface; an `interface` only under a named axis of change (the Anti-Overengineering Guard governs). Data-access internals may be pure query functions taking a `db` handle.

**Observer via EventEmitter** - domain events and lifecycle hooks through Node's `EventEmitter`/`EventTarget`. Never hand-roll an Observer class hierarchy. The mechanism lives here; events as DDD aggregate coordination are `$ddd-language` B.

**Builder** - multi-step construction of a complex object or query (QueryBuilder with chaining, or a declarative options object).

**Chain of Responsibility as middleware** - validation -> auth -> rate limit -> handler pipelines; the Express/Koa/NestJS mainstream form. Do not build the classical linked-handler class chain when a middleware array does the job.

**State** - an explicit finite state machine when behavior depends on status and there are 3+ states with rules about transitions (order/payment/connection lifecycle). Fewer states - a discriminated union field is enough.

**Decorator as wrappers** - cross-cutting concerns (logging, metrics, cache, retry) via higher-order wrapper functions or TS `@decorators` on methods. Never the classical GoF object-chain form (see Bucket C).

```ts
const withRetry = <T>(fn: () => Promise<T>, attempts: number): (() => Promise<T>) =>
  async () => { /* retry loop around fn */ };
```

### Bucket B: Justify Before Use

Legitimate, but the blueprint must record the justification in Gate 1 Decisions. Cite as `design-language B: <pattern> - <justification>`.

- **Template Method** - conflicts with composition-over-inheritance; allowed for a stable framework base class (`BaseRepository`, `BaseProtocolService`) that eliminates real, observed duplication across implementations. If the varying steps can be injected as strategies instead, inject them.
- **Command** - queues, undo/redo, audit logs, CQRS command objects (buses and split read/write models are `$ddd-language` C), serialized operations. For "just call the action" it is ceremony.
- **Proxy (GoF class)** - lazy init, caching or protecting proxy. Never the native JS `Proxy`: hidden behavior, weak typing, slower on hot paths.
- **Composite** - only a genuinely tree-shaped domain: catalogs, org structures, ASTs, nested rules.
- **Bridge** - two independently growing axes of variation (protocol x storage). One axis - plain dependency injection suffices.
- **Mediator** - orchestration of many interacting components (sagas, workflow coordinators). Simple cases - an event bus.
- **Object Pool** - expensive resources; prefer ready-made (`pg.Pool`, `piscina`); hand-rolled only after measurements.
- **Memento** - state snapshots/undo; in backend usually displaced by event sourcing (itself `$ddd-language` C) or DB versioning.
- **Iterator** - never a custom iterator class; implementing `Symbol.iterator` / `Symbol.asyncIterator` on your own collection or cursor is the legitimate form.

### Bucket C: Degenerate Or Harmful In JS/TS

Do not put these in a blueprint in their classical form; use the replacement. Citing a Bucket C pattern requires an explicit user decision.

| Classical pattern | Why it degrades | Use instead |
| --- | --- | --- |
| Singleton (manual) | Module cache already gives one instance; manual singletons are global state that hurts tests | ESM/CJS module export, or DI singleton-scope provider |
| Abstract Factory (class hierarchy) | Degenerates in JS | Object literal / Map of factory functions |
| Prototype (GoF cloning) | Language covers it | `structuredClone`, spread, a `clone()` method |
| Visitor | Double dispatch is alien to JS | Discriminated union + exhaustive `switch` with `never`-check, or Map-dispatch |
| Flyweight | Rarely pays off in backend code | Only with memory measurements; a Map cache of immutable objects |
| Interpreter | Almost always over-engineering | A parser library or a declarative DSL object |
| Decorator (object chains) | Breaks object shape, unreadable | Wrapper functions, `Symbol`/`WeakMap` metadata, TS `@decorators` |
| Native JS `Proxy` | Hidden behavior, weak typing, slower on hot paths | A GoF proxy class (Bucket B) with an explicit interface |
| Service Locator | Hidden dependencies | Constructor DI; context object passed explicitly |

```ts
// Visitor replacement: discriminated union + exhaustiveness check
type Node = { kind: 'text'; value: string } | { kind: 'link'; href: string };
const render = (n: Node): string => {
  switch (n.kind) {
    case 'text': return n.value;
    case 'link': return `<a href="${n.href}">...</a>`;
    default: { const exhaustive: never = n; return exhaustive; }
  }
};
```

## Code Shape

Code-writing rules live in `$code-conventions` (single source of truth): typing discipline, naming, config access, errors, async, logging, aesthetics. For blueprints the load-bearing rules are: role-suffix file names (`<feature>.<role>.ts`, kebab-case folders); the `*.util.ts` vs `*.helper.ts` split; constructor DI with config values passed in through constructors; error factories in `errors/`; explicit argument and return types on every public signature with nominal domain types; `?:` only on function inputs, emitted shapes use `: T | null`; closed value sets as enums, not string-literal union aliases; constants in `*.constant.ts` files or config, never loose in runtime files.

## Anti-Overengineering Guard

The same bar as `$karpathy-guidelines`:

- A pattern without a named axis of change is a thin wrapper. Delete it from the design.
- A pattern is a complexity purchase: patterns always add complexity locally, and pay off only when they remove more branching and volume across the structure than they add. If the direct form is the same size, take the direct form.
- A single-implementation interface is fine only when the axis is named and expected (the plan says "formats will be added").
- Do not introduce a class where a bucket function is idiomatic (a mapper does not need to be a `MapperService`).
- Do not introduce a registry/factory class when a `Map` literal in the composition root does the job.
- "Keep patterns simple. Do not over-engineer for the sake of the pattern name."
