---
name: direct-taste
description: Direct-style code taste for TypeScript backend code - what makes a file easy for a stranger to read. Use when writing or reviewing code for readability in either paradigm: choosing a name, splitting or inlining a function, decomposing a condition, or wrapping a long line. Refines $code-conventions sections 2, 3 and 10; design rules live in $direct-principles (direct) and $design-language (OOP).
---

# Direct Taste

Rules for the reading surface of code: names, whitespace, function shape, expression size. Not performance, not patterns, not architecture (those are `$direct-principles` or `$design-language`).

## 0. Objective, Escape Hatch, Precedence

- Objective: minimize the time a reader who does not know the codebase needs to understand this code and change it. The test of good code: a reader can "intuit how to add more buttons without having to read anything beyond just this excerpt".
- Budget: "The average person can hold roughly four such chunks in working memory." A function, condition, or file that asks the reader to hold more is over budget. Inside a long sequential function (section 2) the budget applies per step: what the reader holds within the step, plus the named results of earlier steps that the step reads, each one chunk.
- "Clean" and "elegant" are proxies: "just concepts and guidelines that someone made up on the way to achieving a lower total cost for code". Judge by the objective above, never by how the code looks.
- Costs that count when weighing a fancier shape: harder to understand, more bug-prone, longer source, more complicated source.
- Escape hatch: "A Foolish Consistency is the Hobgoblin of Little Minds." A rule below yields when applying it makes the code harder to read.
- Precedence on a direct project: the project's own conventions, then this file, then `$code-conventions` on the reading topics (names, function shape, layout). The Typing Core of `$code-conventions` is untouched. On an OOP project the plan's Class Map fixes class and public method names, and `$design-language` with `$code-conventions` section 4 governs class shape; this file governs the names, layout, and bodies the writer chooses, with the same precedence.
- What the formatter and linter enforce is never argued in a review or a plan. `$code-conventions` section 10.
- This file is a reference, not an editing pass. Cleanup of finished code belongs to `$simplify-code`; the design questions (one caller, two instances, flags) to `$direct-principles`.

## 1. Names

`$code-conventions` section 2 holds casing, `is/has/can/should`, `fetch/map/assert`, one word per concept, the file role suffixes, and "name by intent, do not repeat the enclosing context". This section adds only what it lacks.

- The test: "A name should answer: what does this thing do, contain, or represent? If the reader needs to look at the implementation to answer that question, the name has failed."
- Length follows scope: `e`, `i`, `x` in a one-line callback; full words in a multi-line callback, a function body, and every export. "Use short names (`e`, `i`) only in short one-line callbacks / Use descriptive names in multiline callbacks (`event`, `index`, `item`)."
- "Treat abbreviations like acronyms in names as whole words, i.e. use `loadHttpUrl`, not `loadHTTPURL`."
- Red words in a type or function name mean the name has not been chosen yet: `Manager`, `Helper`, `Util`, `Handler`, `Base`, `Common`; standalone `data`, `result`, `temp`, `item`, `process`. Replace with what the thing does or holds. The file role suffixes `.util.ts` and `.helper.ts` of `$code-conventions` section 2 stay: the suffix names the file's role, the name inside the file still has to be specific. `Handler` and `handle*` are fine when the name says what is handled (`handleOrderCreated`); `DataHandler` is not.
- Hard to pick a name is a design signal: the thing is doing two jobs or has no clear job. Fix the design, then name it.
- Two behaviors get two names: `push_button()` and `highlight_button()`, not one name with a mode.
- Units live in numeric names: `timeoutMs`, `sizeBytes`, `retryCount`; not in options keys the caller already reads with a type.
- When compressing (`$direct-principles` 3), rename to the role the value plays now: a start coordinate that became a cursor is `atX`, not `x0`.
- The operations expressed most often get their own names and are used consistently, so the code reads in the vocabulary of the problem.
- An enum case does not repeat the enum: `Status.Active`, not `Status.StatusActive`. The general rule is in `$code-conventions` section 2.
- `catch (error)`, not `err`.

## 2. Function Shape

`$code-conventions` section 3 governs signatures: two positional parameters then an options object, no boolean flag parameters, one responsibility per exported function. This section governs the body.

- A sequential operation stays one function even when it is long: "if a lot of operations are supposed to happen in a sequential fashion, their code should follow sequentially." Conditions: the steps share state and their order is a correctness property.
- Bare `{ }` blocks for scoping are not used in TypeScript.
- A step becomes its own function when a second caller appears (`$direct-principles` 3, two instances), when it is pure and its name adds a concept the reader would otherwise reconstruct, or when it exceeds the working-memory budget of section 0; its result stays one named value.
- A function with one caller that only names a step is an inlining candidate; a helper that gives a concept a name is not: "removing a helper that gave a concept a name makes the call site harder to read."
- One responsibility per exported function stays law; the exception above is for internal step sequences.
- Variants that differ by data merge into one function with defaulted parameters; variants that differ by behavior get two names, never a flag. "If there are multiple versions of a function, consider making a single function with more, possibly defaulted, parameters." The defaulted parameters live in the `options` object (`$code-conventions` section 3).
- The signature carries the real inputs and outputs. A caller must see from the parameter list what the call reads and writes, not from documentation of a shared bag.
- Sibling functions signal errors and take parameters the same way; a reader learns the convention once.
- Explicit loops over copy-paste-modify: "I now strongly encourage explicit loops for everything." Four near-identical lines that differ by one character are a bug farm.
- A function that reads one or two pieces of module-level state takes them as parameters instead (`$direct-principles` 7); a method reads its constructor dependencies (`$design-language`).

```ts
export async function closeMonth(period: Period, deps: LedgerDeps): Promise<MonthReport> {
  const entries = await deps.ledger.listPosted(period);
  // ... (body shortened; each section is one screen in the real function)

  const bankLines = await deps.bank.listLines(period);
  const adjustments = matchBankLines(entries, bankLines);

  return buildMonthReport(period, entries, adjustments);
}
```

## 3. Comments

Comments follow `$code-conventions` section 13.

## 4. Layout And Expressions

`$code-conventions` section 10 holds guard clauses, `const` over `let`, newspaper layout, and formatter ownership. This section adds the numbers and the whitespace.

- One empty line between semantic blocks, none inside a block. "Sparse is better than dense."
- Nesting stops at three levels. Deeper means an early return or a named step: "We can focus on the happy path only, thus freeing our working memory from all sorts of preconditions."
- A condition with more than two clauses, or any expression the eye cannot take in at once, is split into named `const` lines. "Lines can often be shortened by factoring out local variables."
- "Avoid nested ternary operators - prefer switch statements or if/else chains for multiple conditions." One ternary per expression.
- Line width comes from the project's formatter; the default for a new project is 120: "80 columns is a historical terminal width, not a readability improvement." A complete call or condition stays on one line when it fits.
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

Run on the finished change before `$simplify-code`. No scores: a number an agent assigns to its own code is invented.

- Excerpt test: a reader who sees only this function or file knows how to add the next case. If they must open another file to find out, the missing knowledge is written where they look.
- Explanation test: the implementation is explained in two sentences. "If the implementation is hard to explain, it's a bad idea."
- Comparison test, for a rewrite: "Would a new team member understand this faster than the original?" If not, keep the original.
- Debugger test: step through the whole operation; every line is visited and every state change is seen. `$direct-principles` 5.
