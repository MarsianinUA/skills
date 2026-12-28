---
name: prototype
description: Build a throwaway prototype to answer a design question with evidence instead of speculation. Use when a decision rests on untested behavior of an API, library, or language, when two plausible approaches need a tiebreaker, when the user should see a live example rather than a description, or when another skill's recommendation or question needs evidence.
license: MIT
---

A prototype is throwaway code that answers a question. This skill extends whichever skill or workflow is active: where the host skill ($architecture-plan-writer, $grill-me, $structure-blueprint-writer) would recommend or ask from speculation, it answers from evidence instead.

## When to prototype

- A recommendation rests on untested behavior: an API quirk, a library edge case, a performance guess.
- Two plausible designs disagree and a small program can break the tie.
- A question to the user lands better as a live example: build the example first, then ask, showing real output.

## How

Give an experiment that needs several runs to a subagent, so the main loop stays free. Run a small one yourself. Whoever runs it:

1. Writes the smallest code that can answer the question, in a temp directory.
2. Runs it in a disposable container: `docker run --rm -v <dir>:/app -w /app <stack image>` (node:lts, python:3-slim, ...). The host machine stays clean. In Git Bash on Windows, prefix the command with `MSYS_NO_PATHCONV=1` and write `<dir>` as `C:/...`; otherwise `/app` turns into a Windows path.
3. Iterates until the question is answered or proven unanswerable, printing the full relevant state after every step - the output is the evidence.
4. Returns: the question, the code that ran, the observed output verbatim, pitfalls and surprises met along the way, and a one-line verdict.

## Rules

- Throwaway from the first line: the smallest code that runs, state held in memory only.
- The answer is the only artifact. Fold it into the host skill's output (plan, blueprint, review, question to the user) and delete the code.
