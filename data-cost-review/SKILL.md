---
name: data-cost-review
description: Review finished TypeScript / Node.js code for what its data costs in copies, changes, memory and transfer between processes, with every finding measured in a small script.
disable-model-invocation: true
---

# Data Cost Review

Judge finished code by the life of its data: who owns it, who copies or changes it, who keeps it alive, how it crosses to another process. Reading the code gives suspects. Only a measurement turns a suspect into a finding.

Report only. Project files stay read-only, for subagents too. Scripts and invented data live in a temp directory outside the repository. The running application, databases, network services, `.env` and production data stay untouched.

The review takes 30 minutes unless the user names another limit, and every script runs under a time limit of its own. Take the suspects through steps 4 to 6 in parallel.

## 1. Fix the Scope

Review the module or files the user names, otherwise the branch diff against its base. Read the project's conventions, architecture decisions, the tests of this code and its history (`git log -p` on the functions): they explain copies that look wasteful and bugs already fixed once. Note the pinned Node version (`.nvmrc`, `engines`, `Dockerfile`).

Done when you can name the operations in scope, such as "answer one question" or "read one page of history".

## 2. Trace the Data

Follow every list, payload, cache and long-lived object from where it is made to where it dies. Keep one entry for each in a ledger, `data-cost-<topic-slug>.md` in the temp directory:

- its owner, and each place that copies, changes or deletes it, with file and line;
- each holder, and until when it holds;
- each border it crosses (process, thread, network, queue, database) and in what encoding;
- **frequency × size**: how often the operation runs, the usual and the largest size, with the source: fixtures, config limits, code.

Ask the user once for all missing sizes and for the time a person waits for the whole answer, with the exact query or log line, and go on with marked estimates.

Read `references/node-costs.md` for the patterns that cost most and those that rarely matter. Then ask, and write each suspect into the ledger:

- What is loaded, parsed or sent, and then never read?
- Does something small keep something large alive?
- Which copy protects a reader, and which protects nobody?
- Who changes data that another holder still reads?
- What is scanned, sorted, built or serialized again for each item or call?
- Where does finished data lie and wait for a timer, a poll or a batch?
- What grows without a limit?
- What runs many times at once, and what does one more cost in memory?

Done when every entry has an owner, holders, frequency and size, each with a source or marked as an estimate, and every question has an answer.

## 3. Set the Bar

Read `references/measuring.md`. Run the whole operation on its real code, with a stand-in for only the outermost edge, then each part alone.

A suspect passes the bar when removing its whole cost would change the operation by at least one of these, at the usual size or at the largest one the limits allow. A bar that the project or the user sets replaces them.

- 10% of the time a person waits for the whole answer, with the model, the network and the database in it. Less than 20 ms never counts;
- 50 ms of a blocked event loop;
- 10% of the memory limit, or 50 MB when the limit is unknown;
- growth that nothing stops, in the code or in the real world. Say at which size the bar is reached.

Close a suspect under the bar as "not worth it", with its number. A cost that lies wholly in a database or a service is "not measured", with the query or the log line that would show it. Of the others the three most costly go on, and the rest are "not measured".

Done when every suspect is closed or goes to step 4.

## 4. Find the Alternatives

Read before you try. Give each suspect to its own subagent for 5 minutes. It studies exactly what carries the cost, first in the installed source of the library, then in the official docs: Node of the project's version, v8.dev, the framework, the database or protocol.

It returns at least three variants that differ in kind, each with its source, the expected effect, and the project rule or recorded decision it would break. It also names the tempting variant that is wrong here, and why. Kinds to look for:

- do not do it: a reference, an index, fewer columns, a new field in its own array beside the rows;
- do it once, later, or for less data;
- another data shape, or another place: in SQL, in the source, on the other side;
- a built-in API, a library option or a runtime setting made for this case.

When a suspect crosses a border, read `references/borders.md` meanwhile and add its variants.

Done when every suspect has its variants, your own included, minus those that the Node version or a hard rule of the project excludes, with the reason. One that only goes against an old decision stays, with that as its price.

## 5. Try Them

Write one case file per suspect for `scripts/compare.mjs`, by "Build the case" in `references/measuring.md`, and run it.

- **A single function:** screen all variants with `--seconds=10`, then confirm the best one or two with the default 60 seconds, when their gain can pass the bar.
- **Whole services, or a call over 20 ms:** one run of 60 seconds with all variants, at the size where the suspect passed the bar.
- **A border:** as `references/borders.md` says, with a script of your own where `compare.mjs` does not fit.
- When a number is assumed, try values on both sides of every limit in the code, such as a timeout.

A suspect gets 10 minutes. Without a clear answer by then it is "not measured", with the reason.

Done when every suspect has one verdict: "better", by a gain that itself passes the bar; "better, <border> not measured"; "not worth it"; or "not measured".

## 6. Refute

Give each "better" to a fresh subagent for 5 minutes: the claim, the script, the folders it may read and what the stand-in ignores, without your reasoning. It tries to make the gain disappear with a new test of its own: another size, lifetime, order or input. It also looks for a test, rule, recorded decision or old fix that the change would break.

Its correction is a new claim: run it on the same inputs before you accept it.

Done when every "better" survived, was corrected, or moved to "not worth it".

## 7. Report

Write to the user by `../communication-style/SKILL.md`; the shape below wins over its shape for findings. A report without findings is a good result.

```markdown
**<Operation>: <the main result in one sentence>**

Assumed: <sizes, the time a person waits, the bar>. Measured on <machine, Node version; production version when it differs>.

**Findings**
<n>. **<What the data does>**, `<file:line>`
   - Runs: <frequency>, on <usual and largest size>
   - Now / after: <time and memory of the whole operation, and the share of this part>
   - Change: <the winning idea in one or two sentences, with its source>
   - Also tried: <variant: result>
   - Price: <readability, a contract, an old decision to reopen>

**Needs your decision**: <a risk that depends on a number or a choice only the user has>

**Checked, not worth it**: <place: number, reason>, one line each

**Not measured**: <place: what is missing>
```

Order findings by gain in the whole operation. Link the scripts.

Changes are a separate task: offer `$casual-plan-3` for the findings the user picks, and stop.

## Mutation and Results

- Filling an array or object that the function has just made is local: recommend it freely when it wins.
- Changing an argument, a cached value or anything with a second holder changes a contract. Name every reader who could see it, under "Price".
- Changing the result, even in the last digit of a formula, goes under "Needs your decision".
