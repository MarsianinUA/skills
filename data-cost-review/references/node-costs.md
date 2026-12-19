# What Data Costs in Node

Measured on 2026-12-19 on one Apple M4 with Node 26.14.0 from Homebrew, warm code, flat rows of 4 to 6 fields. The last three rows of the table come from a NestJS service with TypeORM. Use these numbers to choose suspects. A finding needs its own measurement.

## The garbage collector

- You pay for what survives. A million objects that die at once cost 0.1 to 1.6 ms of collection.
- Everything alive costs again on every full collection, even when nobody touches it: 1 ms when empty, 17 ms with a million records.
- Overwriting a number in place makes no garbage. Replacing a record with a new one does.
- So: create less that survives, keep less alive, fix the shape of an object when it is created. Immutability is for correctness and costs extra objects; `readonly` costs and saves nothing at run time.

## Worth a suspicion

| Pattern | Instead | At this size | Costs |
| --- | --- | --- | --- |
| `{ ...acc, [key]: value }` in a loop or reduce | assign to a local object or `Map` | 1 000 items | 70 ms against 0.05 |
| `[...acc, item]` in a loop or reduce | `push` to a local array | 10 000 items | 67 ms against 0.04 |
| `out = out.concat(chunk)` in a loop | `push` | 100 000 items | 69 ms against 0.5 |
| a scan of one list for each item of another | an index built once | by the product of sizes | measure |
| `delete row.field` | a new literal without the field | 10 000 rows | 2 ms against 0.2, memory x5, later reads x12 |
| `structuredClone(rows)` | a copy by hand, or no copy | 10 000 rows | 8 ms against 0.2 |
| `JSON.parse(JSON.stringify(rows))` | the same | 10 000 rows | 4.4 ms against 0.2 |
| a `Uint8Array` inside JSON | send the bytes | any | 12 characters per byte |
| a short slice of a long text that is kept | `Buffer.from(slice).toString()` | 13 characters or more | the whole text stays alive |
| a process started for each message | a live process | each call | 70 ms against 0.02 |
| ORM entities with joins, 28 columns | raw rows, the 6 columns in use | 20 000 rows | 250 ms against 55 |
| a whole table loaded for one page | the page cut in SQL | 2 x 20 000 rows | 545 ms against an estimated 2 and the query |
| cached JSON parsed, then serialized again | the stored text sent as it is | 11 MB | 90 ms against 10 |

The first three grow with the square of the size, so they pass the bar wherever nothing limits the size. The last three need no strange code to appear, so look for them first in a server that reads a database.

## Usually not worth it

- A chain of `filter` and `map` against one loop, or a spread per row: 0.2 ms per call at 10 000 rows.
- A worker instead of a process for speed of transfer: cloning rows is slower than JSON (`borders.md`).
- Fewer bytes to a process that starts each time: the start hides them.
- Holes in an array. `+=` on a string in a loop: it beats an array with `join`.
