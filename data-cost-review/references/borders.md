# Crossing a Border

## A process or a thread

Put these side by side in one case, with two sizes and `--seconds=40`: today's call; the same with only the fields the other side reads; and, as `baselines`, an empty process and the encoding alone. The gains usually come in this order:

1. Keep the process alive instead of starting it for each message.
2. Start it before the data is ready, and let it wait on its input. It keeps the isolation of a new process for each call.
3. Send less: fewer fields, or the sum computed where the data is.
4. Send columns instead of rows.
5. Change the channel.
6. Transfer or share an `ArrayBuffer`, when the data already lives in one.

Under 1 MB only the first two are usually visible.

- Measure on a build. A child that reads `.ts` files also pays for stripping types, 45 ms per start in one project.
- Time the whole way until the answer arrives: `postMessage` and `send` return much earlier.
- The table counts neither the memory nor the CPU of child processes. Take `ps -o rss= -p <pid>` of the child, alone and with as many at once as the code allows.
- Open a live process on first use and close it in `done`. Split its output by `\n` only: `node:readline` also splits at U+2028 and U+2029.
- Name what the variant loses: isolation, a memory limit, a kill on timeout, a fresh state.

The same 10 MB of rows with a live receiver, Apple M4, Node 26.14:

| Way | ms | the sender is blocked, ms |
| --- | --- | --- |
| JSON of rows | 55 | 15 |
| `serialization: 'advanced'`, or `postMessage(rows)` | 83 | 31 to 34 |
| JSON of columns | 29 | 14 |
| two fields of six, JSON of columns | 9 | 5 |
| binary columns, any channel | 7 to 8 | 3.5 |

A start costs about 70 ms for a process and 9 ms for a worker. Homebrew Node spends most of the 70 on itself, the official build may start faster. An idle child holds 47 MB, an idle worker 7 MB.

## A network service

Replace the other side with a stand-in that has a delay and the real request limit. Count round trips, bytes and refused requests as well as time. Give the gain as a formula of the delay, and mark the delay as assumed. Reading ahead or in parallel can break the request limit: test with several operations at once.

## A queue or a poll

Data that is written and then found by a timer waits half the interval on average and the whole interval at worst, on each side that polls. `compare.mjs` does not fit here. Simulate the real waiting code with a stand-in queue: start 40 calls at even steps over one interval, then several at once. Compare the mean, the 90th percentile and the share that hits the time limit. The length of the work comes from the timestamps of the queue table: give the user the query.

Compare a shorter interval, a signal with the poll kept as the fallback (`LISTEN` / `NOTIFY`), and emptying the queue in one run. Test a lost signal, and a signal that comes while a run is busy.

## A database

Measure the part in Node: parsing the answer, building entities, joining, serializing. When the winner moves work into the database, give the new query and the `EXPLAIN ANALYZE` the user should run. The verdict is "better, database not measured". Check in the migrations which indexes exist.
