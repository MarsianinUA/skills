---
name: code-conventions
description: Global conventions for writing clean, laconic TypeScript backend code. Core rule - explicit argument and return types at module boundaries. Covers naming, functions, classes, imports, config, errors, async, logging, aesthetics, dependencies, comments, and a NestJS section. Use when writing or reviewing TypeScript backend code, or when implementing from a structure blueprint. A project's own conventions file refines and overrides this global baseline.
---

# Code Conventions

Global baseline for TypeScript backend code.

## 0. Scope And Precedence

- This file is the global minimum. A project's own conventions (`agents/CONVENTIONS.md`, `CLAUDE.md`, `CONTRIBUTING`) refine, extend, and override it. Exception: the Typing Core may only be tightened, never weakened.
- Decisions this file leaves to the project: explicit return types on ALL functions (`explicit-function-return-type`) vs boundaries only; `exactOptionalPropertyTypes`; the concrete `naming-convention` lint config; throw vs Result at internal boundaries; class-validator vs zod.

## 1. Typing Core

The reason this file exists: contracts arrive typed and stay typed.

Boundaries are explicit, insides may infer:

- Every exported function, exported async method, public class method, and handler declares explicit argument types AND an explicit return type.
- Inside a file, local helpers and variables may rely on inference. Do not annotate the trivially inferred (literals, `new` expressions).

No `any`:

- `any` is banned. Untrusted data enters as `unknown` and is narrowed or schema-parsed before use - parse, don't validate: raw input crosses the boundary once, into proven domain types.
- Downstream of the boundary, code trusts the proven type: the same check is not repeated in internal functions, and a check for one value lives in one place.
- No non-null assertions (`!`) unless the invariant is enforced locally and obvious.

Nominal arguments:

- Domain arguments take nominal types: an enum parameter (not `string` - a bare literal must fail compilation), a named alias or branded type (`Address`, `UserId`) instead of repeated inline annotations. Contract types are exported.
- Reference enum members (`Chain.Ethereum`), never their raw values - in arguments, properties, and test fixtures alike.

Optionality discipline:

- `?:` is reserved for function/method inputs where the caller legitimately omits the key. Emitted shapes (DTOs, responses, persisted rows) use `: T | null` - the key is present, the value may be null. `undefined` must not leak into serialized payloads.
- `??` over `||` when `0` / `""` / `false` are legitimate values.

Type constructs:

- `type` for transport/DTO shapes, unions, intersections, mapped types, normalized adapter results; `interface` for object contracts meant to be implemented or extended, especially where declaration merging matters - a port may stay a `type` + token when no merging is needed.
- Discriminated unions + `never`-exhaustiveness for variant data; literal discriminants (`kind`) are part of the type - the enum-member rule above applies to enums, not to union discriminants.
- A closed set of named values is an `enum`, or an `as const` object with a derived type when a runtime map of the values is also needed - not a bare string-literal union alias (`type Field = 'sku' | 'price'`): a literal union gives the set no single home. Variant objects with a literal `kind` are covered by the discriminated-union rule above.
- Type annotations over `as` assertions; `satisfies` when checking against a type must not widen inference.
- Lowercase primitives (`string`, `number`, `boolean`), never boxed. Callbacks whose result is ignored: `() => void`, not `() => any`; don't make callback parameters optional without need. Overloads: specific before general; prefer optional params or unions over extra overloads.
- `readonly` for immutable fields, `as const` for literal maps.
- Prefer existing named types. Build a narrowed or compound type (`Pick`, `Omit`, intersection, mapped type) only for a real boundary or a concept with its own meaning; keep the original object and its type through internal data flow, and when a model must be split, extract a named base type and extend it.

tsconfig minimum: `strict` (the default since TypeScript 6), `noUncheckedIndexedAccess`, `noImplicitOverride`, `verbatimModuleSyntax` in ESM projects or `isolatedModules` in CommonJS ones, `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`. Lint base: `no-explicit-any`, `no-floating-promises`, `await-thenable`, `explicit-module-boundary-types`.

## 2. Naming

- Folders kebab-case; files `[feature].[type].ts` with a role suffix (`.service`, `.controller`, `.repository`, `.mapper`, `.schema`, `.config`, `.constant`, `.enum`, `.util`, `.helper`, ...).
- `*.util.ts` = pure, context-free transforms on primitives; `*.helper.ts` = domain-aware assembly. Do not merge them into a catch-all.
- `PascalCase` types/classes/interfaces/enums; `camelCase` values/functions/methods; `CONSTANT_CASE` module-level constants and DI tokens. No `I` prefix on interfaces, no `_` prefixes, no Hungarian notation.
- Booleans start with `is/has/can/should`; never negative names (`isNotActive`).
- Behavior in names: `fetch/load/sync` for async boundary work, `map*` for pure transforms, `assert*` for throwing checks. Don't name an async external call `get*` when `fetch*` communicates the boundary.
- Take the term established in the domain. When there is none, name the thing by what it does or holds.
- No extra words: the shortest complete name that fits project conventions. Do not repeat the enclosing class, nearby fields, or argument names (`Status.Active`, not `Status.StatusActive`).
- One thing has one name across the codebase: no synonym in another file, no second variable for a value that already has a name.
- A number whose meaning is not obvious becomes a named constant; its home is in section 6. Numbers that explain themselves (`0`, `1`, an index step) stay inline.

## 3. Functions And Methods

- A method performs one stage of work, and a helper removes repeated code. A function that does neither is not created: `$direct-taste` section 2.
- Up to two positional parameters carry the data. Everything optional or defaulted goes into one `options` object, destructured with defaults in the signature, never a conditional on presence inside the body. On a direct project an explicit `deps` record is the last parameter (`$direct-principles` 7).
- No boolean flag parameters: a flag means the function does more than one thing - split it.

## 4. Classes

- Small, high cohesion, low coupling; composition over inheritance.
- Member order: fields (readonly where possible) -> constructor -> methods.
- Polymorphism over `instanceof` chains on class hierarchies; variant data is a discriminated union with an exhaustive `switch` (section 1).
- Dependencies through the constructor; provider tokens for wiring; no manual `new` of reusable clients outside factories and the composition root. Patterns and the class/function split: `$design-language`.

## 5. Modules And Imports

- Import order: node built-ins (explicit `node:*`) -> external deps -> workspace/absolute -> relative. One path style per file.
- `import type` / `export type` for type-only imports. In NestJS, DTO classes and classes injected by constructor type keep a value import: a type-only one is erased at runtime.
- Narrow, intentional barrels only; no giant catch-all `index.ts`.
- Framework-agnostic core (types, utils, adapters) stays free of framework imports; runtime wiring lives in the app.

## 6. Config And Constants

- `process.env` is read only in config files and env helpers; runtime code never touches it.
- Config values enter classes through constructors (cached into `private readonly` fields or private getters) or via provider factories.
- Native `.env` loading (`process.loadEnvFile` / `--env-file`), no dotenv. `@nestjs/config` loads `.env` through dotenv unless `ignoreEnvFile: true` is set.
- Every named value has one of three homes: a user-tunable setting goes to config (`*.config.ts`); universal dimensions and unit values (time units, math scale factors) go to a constants file in the shared layer; domain identity keys (cache namespaces, queue and job names, protocol subjects) and domain numbers (limits, thresholds, codes) go to a `*.constant.ts` / `*.constants.ts` file next to their domain.
- A constant lives in its home, never loose at the top of a runtime file. Module-private defaults declared inside a `*.config.ts` and assembled into its exported config are config, not an exception.

## 7. Errors

- Extend the built-in `Error`; distinguish operational errors (expected, handled) from programmer bugs.
- Typed adapter errors at integration boundaries; raw provider/framework errors never leak into a public contract.
- Stable error envelope with a numeric internal code in per-domain ranges; HTTP statuses are not internal codes.
- One normalization point at the boundary (global filter -> `{ code, message, details }`).
- Error creation goes through PascalCase factory functions living in `errors/` - not inline `throw new` with ad-hoc payloads, and not inside service files.
- Never swallow a caught error: an empty catch or a log-only catch hides failures - handle it or rethrow.
- Bulk operations: `Promise.allSettled`; every failure is logged and reported in the result (count or ids), so partial failure neither kills the whole response nor disappears.

## 8. Async

- async/await over callbacks and raw `.then` chains.
- `await` before `return` inside try/catch - a returned bare promise escapes the catch and truncates the stack trace.
- No floating promises: every promise is awaited, returned, or explicitly voided with a reason; handle unhandled rejections at process level.
- `await` only thenables.

## 9. Logging

- Log at runtime/job boundaries with context (method/path or source/job); useful, not noisy.
- Never log secrets: authorization headers, cookies, tokens, signatures, API keys, passwords. Keep a redaction list; adding a secret-bearing field updates the redaction config in the same change.
- No `console.*` in application code - use the project logger.
- One request ID per inbound request, generated once (`crypto.randomUUID()`), propagated via `AsyncLocalStorage`.

## 10. Aesthetics And Brevity

- Early returns / guard clauses; keep nesting shallow - the happy path reads top-to-bottom without indentation.
- `const` over `let`, never `var`; arrow functions for callbacks; no side effects at module top level beyond declarations.
- Newspaper layout: caller above callee, functions close to where they are used; a file reads top-down.
- Formatting is the machine's job: Prettier + ESLint at the repo root, never debated in review, no per-package drift.

## 11. Dependencies

- Before adding a package, check the platform: global `fetch`, `crypto.randomUUID()`, `structuredClone()`, `Object.groupBy()`, `node:crypto`, `node:perf_hooks`. Import built-ins explicitly from `node:*`.
- Not added without written justification: axios/node-fetch/got, uuid, dotenv, lodash-style utility belts. Exceptions documented in an ADR or PR summary.

## 12. When NestJS

Applies only when the project uses NestJS; everything else in this file applies regardless.

- The project picks one validation for the HTTP boundary: DTO classes with class-validator and a global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`, or zod schemas in `@Body({ schema })` with the built-in `StandardSchemaValidationPipe` (NestJS 12+).
- zod for env/config, cross-service contracts, and shared types with inference; class-validator never inside framework-agnostic packages.
- Every controller handler declares its status explicitly via `@HttpCode(HttpStatus.<Status>)`; long operations return `202` + tracking id instead of holding the request.
- `ConfigService.getOrThrow<T>('ns.key')` in runtime code, never `process.env`.
- Module = feature; app layout `config/` -> `infrastructure/` (cross-cutting + composition root, `APP_*` providers) -> `modules/`. Export from a module only what other modules actually resolve.
- Providers are singletons; `Scope.REQUEST` only with explicit justification - prefer `AsyncLocalStorage` for request context.

## 13. Comments

- Write code without comments. Add them once, at the end, after the change is done and its checks pass.
- The one exception is the ceiling marker of `$direct-principles` 6.
- Only the complex logic that section 14 tests at the `internal` level gets a comment.
- The comment is 2-5 example lines, input -> output, with real short values: the main case, an edge case, an error. A large object shows only the fields that matter. No words besides the error text:

  // ['arbitrum', 'base']     -> [{ network: 'arbitrum', fromBlock: 120 }, { network: 'base', fromBlock: 40 }]
  // ['arbitrum', 'arbitrum'] -> Error: duplicate "arbitrum"

- A comment the change made wrong is fixed or deleted in the same change. Commented-out code is deleted.

## 14. Tests And Commits

- A new behavior gets a test; a new function or class does not. The test enters through the module entry (its exported surface) and checks what comes out: the return value, the error, the emitted or persisted data.
- The kind of code picks the level:
  - `entry` by default: everything a caller can observe through the module entry;
  - `internal` for complex logic inside the module (recursion, tree walks, parsers, type juggling, money, security): a unit test on that function;
  - `integration` for glue between modules, or non-trivial query logic against a DB, queue, or external API: a test that runs the real parts together;
  - trivial code (constants, config values, pass-throughs, plain mappers) gets no test of its own; the `entry` test covers it;
  - code that is complex and full of glue at once is split first, then each part is tested at its level.
- Read the existing coverage before adding a test. A new case of an existing scenario extends that test with data or assertions; similar scenarios share a parameterized test and setup; existing mocks, fixtures, and builders come first. A separate test when the behavior, the setup, or the diagnosis of a failure differs; short tests keep failures easy to diagnose.
- Mock only at the system boundary: network, time, randomness, third-party services. The project's own modules run for real.
- Do not keep: a test that restates a constant or a config value (a change detector), a test that asserts a mock, a test that computes its expected value the way the code does, a test that repeats a behavior already covered at the entry.
- Scaffolding is free while writing. Before finishing, each test the change added stays only if it adds confidence or explains a behavior; otherwise it merges into an existing test or is deleted. The test lines the change adds stay at about the code lines it adds or fewer (`git diff --numstat`; fixtures count as tests, docs count as neither); when they grow past that, merge and delete the added tests.
- An existing test in the way of the change: when it is correct, fix the code and never weaken its assertion; when it is on the do-not-keep list, delete it and name it in the report with the reason. A do-not-keep test that is not in the way stays untouched and is reported as debt. A test is never deleted because it fails.
- A bug fix starts with the test that reproduces it at the entry, when practical.
- The second integration test of the same seam may extract a shared harness; the third must.
- Typecheck cleanliness first. Descriptive test names (no `works`, no `test1`); arrange/act/assert.
- Conventional commits on explicit request; agents never commit automatically.
