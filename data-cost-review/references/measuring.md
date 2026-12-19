# Measuring

`scripts/compare.mjs` runs each variant in its own processes, proves that the results are equal, and shows its own noise by running today's code twice. It ends within its time limit and leaves out a variant that fails or cannot finish. Read its header: it lists what a case file exports. Runs take turns by themselves, and the waiting is outside the limit. Keep other heavy work off the machine.

## The whole operation

Run the real services, mappers and serialization, with a stand-in for only the outermost edge: the model, the `fetch`, the connection of the database driver, the `get` and `set` of the cache client. A class needs no container: build it by hand, `new Service(new Repository(standIn))`.

- Answer from invented rows in the driver's own raw format, so that its parsing and the mapping of the ORM are measured too. In one project they were 80% of a request, and no loop in the code showed it.
- For `pg` the edge is the socket, `new Pool({ stream: () => new FakeSocket() })`, because a fake `query` skips the parsing. Answer in a later tick (`setImmediate`). A query without parameters comes as a single `Q` message, the simple protocol. Answer it too, or the process ends without an error.
- Add the serialization that the framework does.
- One case file gives the whole and its parts: today's operation as the variant, each part as a baseline. For the longest block of the event loop use `monitorEventLoopDelay({ resolution: 1 })` from `node:perf_hooks`.
- Write down what the stand-in ignores: the time of the other side, filters, order, ties. An "equal result" proves nothing about these, so compare the query text of each variant with today's by eye.

## Load the real function

Take the first way that works:

1. **The existing build.** Import the built file by absolute path; its packages and aliases resolve by themselves. For CommonJS use `createRequire('<project>/package.json')`. If the sources are newer, transpile the files in scope and compare them with the build: an old build is measured without a warning.
2. **ESM sources with `scripts/project-hooks.mjs`.** Pass the project's source condition (`imports` in `package.json`), or its aliases silently lead to the old build.
3. **CommonJS sources with the project's own loader**: `<project>/node_modules/.bin/tsx --tsconfig <its tsconfig> compare.mjs <case>`, or `ts-node` with `tsconfig-paths`. Use `await import(...)`: a static named import fails on a name that the file re-exports.
4. **A copy of the function** in the case file. Say so in the finding.

## Build the case

- **Input.** Take the shape from fixtures and types: the same fields, string lengths, share of nulls, number of different shapes. A library may write into its input, so hand it a copy.
- **Size.** The usual and the largest that the limits allow. Where nothing limits the data, add ten times the largest, if one call stays under a second.
- **Lifetime.** `hold` returns exactly what production still holds after the call, and `live` says for how many calls at once. When production keeps the input anyway, return `[input, result]`: otherwise a result that points into the input is charged for all of it.
- **Variants.** Each returns finished plain data, so use up an iterator inside the variant. One that changes or remembers its input needs `freshInput`. To change lines inside a project file, generate a copy with those lines replaced, and fail when the replacement did not apply.
- **Checks.** Inputs that you did not use to write the variant and where results could differ: empty, one item, duplicates, null, `undefined`, dates, very large numbers, another order.

## Read the table

- `time` and `cpu` compare with today's code: `x0.5` is half, `same` is within 10%, `unclear` means the noise hides the answer.
- Much less time with the same `cpu` means that the work moved after the call or to another thread. The `cpu` column is rough: trust it only for a gap of two times or more. With `freshInput`, `cpu ms` and `gc ms` also count the building of each input, the same in every row: compare their differences, not their ratios.
- `created`, `peak` and `kept` describe one call. Differences under 10 KB are noise.
- `first call ms` is the price for code that runs once, such as a nightly job. Its winner can differ from the warm one.
- Multiply by the calls in one operation and divide by the whole operation. That share decides. Ratios carry over to the server, milliseconds do not.
- A result that surprises gets a second case built to break it.

## Who keeps it alive

A yes-or-no test without noise, run with `--expose-gc`:

```js
let ref;
const kept = (() => {
  const raw = makeInput(1000);
  ref = new WeakRef(raw);
  return realFunction(raw); // only what production keeps
})();
for (let i = 0; i < 5; i++) {
  await new Promise((resolve) => setTimeout(resolve, 10));
  globalThis.gc();
}
console.log('input still alive:', ref.deref() !== undefined, typeof kept);
```

Usual holders: a closure that shares a scope with the large value, a short slice of a long string, a cache, a list of past steps. Copy or reference: ask `===`.
