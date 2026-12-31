---
name: direct-taste
description: Direct-style code taste for TypeScript backend code - what makes a file easy for a stranger to read. Use when writing or reviewing code for readability in either paradigm: choosing a name, splitting or inlining a function, decomposing a condition, or wrapping a long line. Refines $code-conventions sections 2, 3 and 10; design rules live in $direct-principles (direct) and $design-language (OOP).
---

# Direct Taste

Rules for the reading surface of code: names, whitespace, function shape, expression size. Not performance, not patterns, not architecture (those are `$direct-principles` or `$design-language`).

## 0. Objective, Escape Hatch, Precedence

- Objective: minimize the time a reader who does not know the codebase needs to understand this code and change it. The test of good code: a reader can tell how to add the next case from this excerpt alone.
- Budget: a reader holds about four chunks in working memory. A function, condition, or file that asks the reader to hold more is over budget. Inside a long function (section 2) the budget applies per step: what the reader holds within the step, plus the named results of earlier steps that the step reads, each one chunk.
- "Clean" and "elegant" are proxies for a lower total cost. Judge by the objective above, never by how the code looks.
- Costs that count when weighing a fancier shape: harder to understand, more bug-prone, longer source, more complicated source.
- Escape hatch: a rule below yields when applying it makes the code harder to read.
- Precedence on a direct project: the project's own conventions, then this file, then `$code-conventions` on the reading topics (names, function shape, layout). The Typing Core of `$code-conventions` is untouched. On an OOP project the plan's Class Map fixes class and public method names, and `$design-language` with `$code-conventions` section 4 governs class shape; this file governs the names, layout, and bodies the writer chooses, with the same precedence.
- What the formatter and linter enforce is never argued in a review or a plan. `$code-conventions` section 10.
- This file is a reference, not an editing pass. Cleanup of finished code belongs to `$simplify-code`; the design questions (two instances, flags) to `$direct-principles`.

## 1. Names

`$code-conventions` section 2 holds where a name comes from (the domain term first, then what the thing does or holds), no extra words, one name per thing, named constants for numbers, casing, `is/has/can/should`, `fetch/map/assert`, and the file role suffixes. This section adds only what it lacks.

- The test: a name says what the thing does, contains, or represents. If the reader needs the implementation to learn that, the name has failed.
- Length follows scope: `e`, `i`, `x` in a one-line callback; full words in a multi-line callback, a function body, and every export.
- Abbreviations are whole words: `loadHttpUrl`, not `loadHTTPURL`.
- Red words in a type or function name mean the name has not been chosen yet: `Manager`, `Helper`, `Util`, `Handler`, `Base`, `Common`; standalone `data`, `result`, `temp`, `item`, `process`. Replace with what the thing does or holds. The file role suffixes `.util.ts` and `.helper.ts` of `$code-conventions` section 2 stay: the suffix names the file's role, the name inside the file still has to be specific. `Handler` and `handle*` are fine when the name says what is handled (`handleOrderCreated`); `DataHandler` is not. A term of the domain is not a red word: an `item` of an order.
- Hard to pick a name is a design signal: the thing is doing two jobs or has no clear job. Fix the design, then name it.
- Two behaviors get two names: `push_button()` and `highlight_button()`, not one name with a mode.
- Units live in numeric names: `timeoutMs`, `sizeBytes`, `retryCount`; not in options keys the caller already reads with a type.
- When compressing (`$direct-principles` 3), rename to the role the value plays now: a start coordinate that became a cursor is `atX`, not `x0`.
- The operations expressed most often get their own names and are used consistently, so the code reads in the vocabulary of the problem.
- An enum case does not repeat the enum: `Status.Active`, not `Status.StatusActive`. The general rule is in `$code-conventions` section 2.
- `catch (error)`, not `err`.

## 2. Function Shape

`$code-conventions` section 3 governs signatures: two positional parameters then an options object, no boolean flag parameters. This section governs which functions exist, and the body.

- A method performs one stage of work: it takes what the previous stage left and ends in a result or an effect that has a name in the domain. One caller is enough. An operation of several stages is a method that calls them in order.
- A helper removes repeated code. When to extract: the reuse threshold of `$direct-principles` 3.
- A function that is neither is not created, and its code stays at the call site. A name for a line or for a condition is a `const`, not a function. Functions that the conventions or the framework require, such as error factories and handlers, are outside this rule.
- The steps inside one stage stay together in their order, even when the function is long.
- Bare `{ }` blocks for scoping are not used in TypeScript.
- Variants that differ by data merge into one function with defaulted parameters; variants that differ by behavior get two names, never a flag. The defaulted parameters live in the `options` object (`$code-conventions` section 3).
- The signature carries the real inputs and outputs. A caller must see from the parameter list what the call reads and writes, not from documentation of a shared bag.
- Sibling functions signal errors and take parameters the same way; a reader learns the convention once.
- Explicit loops over copy-paste-modify. Four near-identical lines that differ by one character are a bug farm.
- A function that reads one or two pieces of module-level state takes them as parameters instead (`$direct-principles` 7); a method reads its constructor dependencies (`$design-language`).

```ts
export async function closeMonth(period: Period, deps: LedgerDeps): Promise<MonthReport> {
  const entries = await deps.ledger.listPosted(period);
  const bankLines = await deps.bank.listLines(period);
  const adjustments = matchBankLines(entries, bankLines);

  return buildMonthReport(period, entries, adjustments);
}
```

`matchBankLines` and `buildMonthReport` are stages, so each is a function with one caller. Sorting the lines by date is a part of matching, so it stays inside `matchBankLines`.

## 3. Comments

Comments follow `$code-conventions` section 13.

## 4. Layout And Expressions

`$code-conventions` section 10 holds guard clauses, `const` over `let`, newspaper layout, and formatter ownership. This section adds the numbers and the whitespace.

- One empty line between semantic blocks, none inside a block.
- Nesting stops at three levels. Deeper means an early return, or a stage that belongs in its own function (section 2), so the happy path stays flat.
- A condition with more than two clauses, or any expression the eye cannot take in at once, is split into named `const` lines.
- One ternary per expression. Several conditions take a `switch` or an `if`/`else` chain.
- Line width comes from the project's formatter; the default for a new project is 120. A complete call or condition stays on one line when it fits.
- Order inside a file: newspaper layout per `$code-conventions` section 10. Minor-first versus major-first is of no consequence in itself; the rule stands for consistency.

```ts
// Before: one line, four facts to hold.
if (order.status === 'paid' && order.items.length > 0 && order.shippedAt === null && !order.isOnHold) { ... }

// After: each clause named, the guard reads as a sentence, the happy path stays flat.
const isPaid = order.status === 'paid';
const hasItems = order.items.length > 0;
const isUnshipped = order.shippedAt === null && !order.isOnHold;
const isReadyToShip = isPaid && hasItems && isUnshipped;
if (!isReadyToShip) return;
```

## 5. Reading Tests

Questions to hold while writing or reviewing, not a separate pass over finished code. No scores: a number an agent assigns to its own code is invented.

- Excerpt test: a reader who sees only this function or file knows how to add the next case. If they must open another file to find out, the missing knowledge is written where they look.
- Explanation test: the implementation is explained in two sentences. If it cannot be, the design is wrong.
- Comparison test, for a rewrite: a new team member understands it faster than the original. If not, keep the original.
- Debugger test: step through the whole operation; every line is visited and every state change is seen. `$direct-principles` 5.
