# Process: checks, flows and briefs

A fresh agent is a subagent that gets only its brief (§ Briefs for subagents), never this conversation.

## Checks by stakes

Each row gives the checks that one kind of text needs.

| Text | Checks |
|---|---|
| Chat reply | Chat steps |
| Internal text for the owner, the team or agents | Self-check |
| Text that leaves the team | Self-check, cleanup pass, fact check |
| Spec for outside engineers | Self-check, cleanup pass, fact check, cold read |
| Any rework of form | Its kind's checks, then the loss check |
| Any list of findings | Validator, before the owner sees it |

Translations and forwarded text count as text that leaves the team. So does a document for the manager. A chat message or a weekly report to the manager stays inside until forwarded. Reviews and audits are lists of findings. Scored review rounds run only when the owner asks.

Some events add a check:
- After a change to a big document, run the coherence check.
- When the owner doubts an answer, a fresh agent re-checks it.
- When the owner calls a text badly written, a fresh agent rewrites all of it. It works from the owner's criteria. The writer does not patch it.

## Cleanup pass

The cleanup pass is the last editing pass on text that leaves the team. When the owner asks to unslop a text, run this pass.
- A fresh agent runs it, not the writer. It gets a brief by § Briefs for subagents.
- It runs the word list of the text's language in three steps:
  1. Search the text for the phrases of every `g` row. Then read it for the other rows.
  2. Fix strong tells on sight, and weak ones only in clusters, as the marks say.
  3. Run the list again on the rewritten sentences. A fix often brings in a new stock phrase.
- It fixes every break of references/rules.md. It keeps facts, numbers, scope and the owner's choices.
- It asks what still makes the text read as machine-written, and fixes that.
- A finished text the owner wrote and gave for review gets findings, not edits. Each finding gives the quote, the pattern and a short fix. The owner edits.

## Fact check

A fresh agent runs it where § Checks by stakes lists it. It runs after the cleanup pass and after each rewrite.
- Trace every figure, date and claim to a primary file, never to a digest.
  - Where files disagree, the newer wins and the plan wins over all.
  - The owner's decisions count as sources.
- Read qualifiers and scope, not only numbers. Numbers rarely go wrong. These do:
  - claims stronger than the source;
  - facts lost while shortening;
  - meaning shifted by rewording or by merged rows;
  - new claims without a source, and the writer's inference stated as fact;
  - a verb stronger than the evidence, or a past tense for an unsent request;
  - a count without its threshold;
  - impossible deadlines and broken pointers;
  - a new option not carried through.
- The output is a table per section: `# | Claim | Verdict | Primary file and place | Change`.
  - Verdicts are confirmed, corrected, softened, removed.
  - A list follows of what is still not confirmed by a primary file.
- For a translation, it also checks parity with the source: dates, counts, sections and rows.
- After an edit round, the check compares the backup with the new text. It ranks the changes in meaning by severity. Each finding gets its exact fix as ready text.

## Cold read

A cold read tests a spec that outside engineers will build from.
1. A fresh agent reads only the document and its brief.
   - It plans the whole build and marks every guess.
   - Findings fall into blocker, contradiction, requirement gap, unclear, examples and excess.
2. An agent with the source plan gives each finding a verdict.
   - Verdicts are fix, reword, plan silent, out of scope, belongs in the companion brief, keep.
   - It invents nothing.
3. What the plan does not answer becomes questions for the owner, by references/chat.md § Questions to the owner.
4. A new fresh agent with the same brief reads again. Repeat until it reports no blocker, contradiction or requirement gap.

Drop findings and fixes about how the reader builds their own app.

## Loss check

After any rework of form, compare each fact of the old version with the new. List the lost facts. Restore each one, or get the owner's word to drop it.

In one rework, 10 of about 650 facts were lost.

## Validator

Nothing is fixed before the validator runs. It covers reviews, audits and research rounds.
- A fresh agent re-checks each finding against the code or the source.
- It keeps findings that occur in normal use and in fairly common cases. It drops findings that do not confirm, are weakly evidenced, or need an exotic case.
- Every finding left unfixed gets a one-line reason.

## Coherence check

A fresh agent reads the whole document. It checks that the logic holds and that terms and numbers agree. Every cross-reference must resolve.

A report gets a separate pass for logic, readability and a single possible reading.

## Scored review rounds

- Each round, two fresh agents on two models review in parallel.
  - They share one prompt and get no target score.
  - They score criteria 1-10. For a client document these are clarity, simplicity, structure and redundancy.
  - They rank issues by impact.
  - Each issue has its place, a quote of at most 15 words, and a fix.
  - A top 10 closes the review.
- Fresh reviewers bring back dashes, "we", footnotes and multi-line legends, and re-argue settled choices. Filter their fixes through this skill's rules.
- Trust an issue that both models raise independently.
- A strict reviewer always finds something, and fixes create the next round's findings. Stop when both top-10 lists are polish only.
- Before each round, check the kinds of issue that come back every time:
  - terms used before their definition;
  - cells that need a verb and lack one, and repeated facts;
  - engineer detail and mismatched headings;
  - catch-all appendices;
  - contradicting numbers and length.
- Recount numbers by script before each round.
- Measure the real length. Page estimates are off by up to 3 pages.

## Working on a text with the owner

- Fix a remark at once, in place.
  - A remark about a word or a form holds from its place down.
  - Fix every similar place below it.
  - Leave the text above, because the owner has read it.
- The owner's hand edits are the current version of the text. Re-read the place from disk before every edit. Never restore over them from a backup.
- Rough notes the owner inserts during joint editing are a draft. Polish them to fit the document.
- While the owner composes a text, run no side checks or experiments.
- After a decision, sync documents by changing only lines that already mention it. Add nothing. A client spec changes only when the interface changes.
- The owner reads the change before a commit. The summary before a commit is written for that reading.
- Propose the layout first for a new visual artifact.

## Briefs for subagents

Every brief for an agent that writes, cleans, checks or reviews text contains:
- the path to this skill's SKILL.md, the pass it runs and the kind of text;
- the reader, and what they do with the text;
- the sources, with paths;
- the fixed choices not to reopen;
- the reply format: at most 15 lines, in a fixed list. A longer result goes to a file that the brief names.

Write the brief in English, in plain sentences.

The owner may ask you to brief another agent that will work with them directly. Write that brief in Russian. It takes the owner's own brief form, in references/words-ru.md § Fixed phrases and templates. It says to discuss first and edit nothing, and it gives the path to references/chat.md.

## A big document

A big document is over 3 Google Docs pages long.

1. Research first.
   - Before the text sets a technical decision for another side, study the usual practice.
   - Before a new kind of repo doc, research its conventions.
2. Subagents collect the facts.
3. Build one skeleton. The writer may shorten a section, not lengthen it. The skeleton holds:
   - one takeaway line per subsection;
   - the page cap as a word budget per section, with the reason for the order;
   - open questions for the owner, by references/chat.md § Questions to the owner.
4. Write the text.
5. Measure the real length in Google Docs pages. Done when it fits the cap in references/genres.md.

## Long edits

A long edit changes a big document (§ A big document).

- Back up the file before every long edit.
- One decisions file per pass settles every review item. Its verdicts are applied, partly, skipped with its reason and moot.
- Split passes into correctness and form.
- Facts, numbers and scope are protected unless the decisions file lists the change.
  - Make a cut in the body for each addition to the body.
  - If a size target needs a protected fact cut, stop.
  - Give the owner a ranked table of possible cuts.
- Tightening follows all content edits and comes before the cleanup pass.
  - It removes filler and repeats, merges sentences and keeps the depth.
  - Code, diagrams and tables are protected.
