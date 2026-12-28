---
name: grill-design
description: Settle a software design in rounds of five drawn variants, each built on your earlier choices.
disable-model-invocation: true
---

# Grill Design

Each round puts one decision of the design tree to the user as 5 drawn variants, or as many as the user names, built on everything chosen so far. Topics are module links, interfaces, behavior such as failure rules, data shapes, and folders.

Project files stay read-only, for subagents too, until the user approves the assembled design.

Write to the user by `../communication-style/SKILL.md`, in chat and not through the question dialog, so the user can answer freely.

## 1. Research

Read the Rules below. Study the code at hand, the official docs, and how mature repositories solve the problem. Give each of these that needs wide reading to its own subagent.

Start the ledger, `grill-design-<topic-slug>.md` in a temp directory outside the repository. It holds the facts with sources, settled choices exactly as drawn, the user's conditions, rejected variants with reasons, and open topics.

Done when you can draw how the code works today, the ledger lists the open decisions in dependency order, and every fact that limits the first round has a source.

## 2. Build the Round

- Reread the ledger, then invent the variants yourself. They differ in kind, not in detail. When fewer honest ones exist, show those and name the constraint that rules out more.
- A subagent checks them against the code: would each work here, do the types fit, is each claim true. Skip the check when every claim already has a source in the ledger.
- In the first round, a second subagent works alongside the checker. It designs and checks its own variants without seeing yours. Show the best of both sets.

Done when every claim in the round is checked or sourced. Send the round in this shape:

```markdown
**Round <N>: <topic>**

<The question in plain words.> For example, <one concrete case where the choice matters>.

**The same in all variants**
<what does not change, drawn once>

**<n>. <Idea>** <"(recommended)" on one variant>
<ASCII diagram, interface in code, folder tree, or mock of the visible result: whichever shows the difference best>
<at most three short sentences, with the gain and the price>

**I recommend <n>**: <reason>.

Settled: <choices>. Open: <topics>. Next I propose <topic, or the assembled design when nothing is open>.
```

## 3. Settle the Answer

- **A bare pick.** The decision is settled.
- **A pick with a change, a mix, or the user's own idea.** Return one merged design, drawn and checked. It is settled when the user accepts it.
- **No pick.** Build a new round on the same question. What the user liked, required or objected to holds in every variant.
- **A rejected assumption that all variants shared.** Return to step 1 from that point and build a fresh set.
- **A question or a doubt.** Answer it, then ask for the choice again.
- **A new topic.** It becomes the next round, and the current decision stays open.

Update the ledger after each answer. When a choice breaks an earlier one, show the conflict and ask which one changes.

Repeat from step 2 until the user says it is enough or settles the last open topic.

## 4. Assemble and Review

1. Combine all choices into one drawn design in the ledger. A topic still open enters with your recommendation, marked as an assumption.
2. A subagent that took no part in the rounds reviews the design, on another model where the harness offers one. Give it the ledger and the Rules. It looks for gaps where choices from different rounds meet, and for current behavior the design would break.
3. Check each finding against the code and apply the confirmed ones. One that would change a settled choice goes to the user instead, as a question with your recommendation.
4. Show in chat the corrected design, the corrections, and each point where you disagree with the reviewer, with the reason.

Done when the user explicitly approves this version. After any change, ask again.

## 5. Hand Off

Offer `$casual-plan-3`, with the approved design as its accepted decisions, and stop.

## Rules

The sections named here judge every variant and the assembled design. The gates, interviews and document files of their skills stay unused. A rule shapes your recommendation, and the user's choice outranks it.

- `$architecture-plan-writer`: Vocabulary, Decision Rules, Module Test, Seams, Simplicity And Robustness Drivers, `references/oop.md`.
- `$structure-blueprint-writer`: Depth, Pattern Discipline, `references/simplification.md` (Pass 1 in step 1, Pass 2 in step 4).
- Direct project (`$casual-plan-3` defines it): `$direct-architecture` Direct Sheet replaces `oop.md`, with interfaces still drawn in code; `$direct-plan` Depth, Structure Discipline and `references/simplification.md` replace the line above.
