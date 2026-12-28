# Shapes of texts

This file names each fixed phrase by an English label, such as "the deviation template". Its Russian wording is in references/words-ru.md § Fixed phrases and templates, under the same label. Its English wording is in references/words-en.md § Fixed phrases and templates.

Where a kind's rule here differs from references/rules.md or a word list, the kind's rule wins.

## Any document that leaves the team

These rules hold for a client, a manager, a partner or an outside vendor. Each kind below adds its own rules.
- The opening depends on what the document asks of the reader.
  - A decision document opens with a section under the summary heading. It names each decision asked of the reader, numbered, as statements.
  - An overview of a deliverable opens with the deadline-and-result heading.
  - A descriptive brief has no summary section. A note the reader must act on may open with a short bottom-line heading.
- A limit states its time scope ("not in the MVP", "after acceptance"). It never reads as absolute or as "<party> cannot".
- A workaround is a concrete thing a user can do, plus the plain limit: "Through the Slack bot, a user can link a wallet to a client by hand. This cannot be derived from the chain."
- Leave out true details that would start an unwanted side discussion. Say nothing false.
- Describe the capability, not who performs it now. Leave out temporary arrangements and slang: "administrator mode", not "admin panel".
- Phrase your own side's motive diplomatically, as the result for the reader.
- Leave out vendor contracts, who signs or pays, your own price and internal pass-or-fail gates.
- Promise nothing that belongs to an SLA, such as an on-call engineer or response times. Write who will inform whom: "the Woof team will inform Foundation".
- A technical document has no commercial terms.
- The body has no identifiers, such as codes, snake_case, env, tool or table names. They appear only where the reader acts on them, or in an appendix.
- A decision document or a technical spec splits commitments into three groups. They are guaranteed, dependent on research, and the fallback if research fails.
- A deviation from the reader's brief takes the deviation template. A material limitation counts as one.
- The text has no question marks. Every sentence states a fact or a decision.
- Every table shows all its rows.
- Size is counted in Google Docs pages. A client document has at most 10 pages, and a brief has at most 5. Fewer is better.
- Client English uses plain words and short sentences. A native speaker would say it so to a colleague. It is neither blunt nor childish. Each sentence shows why it belongs in its section.
- Formatting follows § Formatting of Google Docs, docx and PDF.

### Decision document

The reader must choose.
- A decision section is one short paragraph. It opens with the problem, lists the options and gives the recommendation with its reason. It repeats no ask.
- Say the reader's-choice line once, in the summary section. Invent no default the sources leave open. A decision the reader has not yet made is never stated as fact.
- The summary section is the only list of decisions. Each decision gives its options, recommendation, deadline and the section that describes it.
- Each ask says why it is the reader's job. It also says how much of their effort it takes.
- Each reader's obligation names who does it and a deadline that fits the phase. Tell the owner which deadlines you inferred.
- Say who builds and runs each part.
- A handover checklist is sorted by deadline, one sub-heading per deadline.
- A decision table takes the decision table head.
  - Name the alternative outright, with its consequence and cost in full clauses.
  - Remove a row whose alternative is "none".
- The document ends with the handover checklist.

### Brief or business note

The reader learns what will be built and decides nothing.
- It is written at business level, with no technical detail, in about two pages.
- It has no subscription prices, no "no guarantees" caveat and no side caveats.
- A problem item makes sense without the rest of the text. It gives the problem, then the solution line. It uses no pointer like "the chosen path".
- Answer the reader's open questions in the sections they concern, as your default decisions.
  - The first section briefly describes what will be built.
  - Leave out sections like "you do / we do".

### Duties brief

The text sets duties for the other side.
- Write each duty by the duty template, in the present tense. Leave out status labels ("agreed"), tool names and field names.
- The list opens with the duties lead-in, which names who owes the duties.
- An imposed choice gets the reasons lead-in, then the reasons that persuade the reader. Each reason is one sentence. Leave out reasons that do not persuade.
- Write it for readers who are not very technical, in 3-5 Google Docs pages.
- A duty is worded the same way in every companion document. What the brief requires, the spec also requires.
- Keep a product duration only if the promise is false without it.

### Overview of a deliverable

It tells a manager what will be delivered, and when.
- The deadline-and-result heading gives the dates. Then the overview lists what the user will be able to do.
- It is 2-3 Google Docs pages long, in plain words, with task terms allowed.
- Describe mechanisms, not who operates them. Leave out a section on who does what.

### Technical spec for outside engineers

- It describes only the interface: what your side accepts, checks, returns, sends and guarantees.
  - It also shows how a valid call looks.
  - Leave out advice, good practice and lists of what the reader's app may do.
- Leave out quirks of other people's tools, such as versions, platform pitfalls and library defaults.
- Two lines go under the title: the version with its date, and what is binding. The second is the binding line.
- Describe data types in two tables, under the field and the value table heads. One example JSON follows. Leave out server types.
- Code is limited to shell (`openssl`, `curl`), raw HTTP and JSON.
  - A few examples of about 20 lines may show one call of a well-known library.
  - Each opens with the example label, naming the language and the library.
  - Run every example before you add it.
  - Leave out hand-written protocol code. Longer examples go to an appendix.
- Every table and code block has the block intro line. Mark invented values with the example marker. Where a value is undefined, there is no example.
- Placeholders are UPPER_CASE, followed by the placeholder line. Omitted code is marked by a comment.
- All limits go in one table, under the limits table head.
- A constant the reader must send appears as a value in its table or example. Prose does not repeat it as a label.
- The parts go in this order: an overview with who builds what, authentication and requests.
  - Limits, errors, flows, webhooks and the handover list follow.
  - Include a first working call in 5 steps.
  - Add one data reference, one error catalogue, and test values in tables.
- A flow's steps show what the user meets.
- Internal server checks the user never meets go in a checks table under the steps. Examples are the signature, token expiry and role.
- A step never claims "only then" when another check follows it.
- A brief may sell a choice. The spec gives every requirement its own reason.
- A companion document keeps the first one's section order and title form. It reuses the first document's diagrams unchanged.

### Check report

It tells a client or a manager what was checked. Examples are a due diligence and a provider check.
- An accepted item states the decision taken. An unchecked item gets the bare unchecked status.
- A coverage file holds a title, one legend line and the table. Up to 3 conclusions follow.

### Reply to review comments on your document

- Keep your positions and clarify the wording the reviewers found unclear.
- Reply inside the client's document only when asked.
- A reply has the review-reply head and your position.
  - A verbatim quote of the brief with its place and a condition follow.
  - The condition is the review-reply condition.

## Documents for the team and the owner

### Plan or architecture document

- A plan, an architecture doc or an agent doc names no prices or tariffs. It also has no cost analysis. Say what is used.
- Each contract is a code block, because the owner wants interfaces as code.
- A lite version reads in 10-15 minutes and keeps the full version's headings and order.
  - It has no code blocks and explains terms at first use.
  - Copy every fact change in the full version into the lite version.
- Internal repo docs always match the code. Docs already delivered stay as delivered.

### Document for the owner

- Documents for the owner are in Russian. Research artifacts for agents are in English.
- A plan for the owner may be a temporary .md in the repo root. An agreed short plan goes to a file the owner can come back to.

### Agent docs: AGENTS.md, README, skills

- Follow these rules plus the researched conventions of the file type.
- A skill's SKILL.md stays under 500 lines. Detail that only some runs need goes to a file in references/.
- A README holds the shortest project description, in English.

### Task or gap card for another team

- It says only what is missing and why. It is short enough to paste as a task description.
- One line tells a first-time reader what filling the gap gives them. Its examples come from the client's own requests.
- Current behaviour appears only as far as it shows the gap. Leave out internal mechanisms, retention times and edge cases.
- It has no "Where to change" or "What to consider" sections, and no items for accepted limits or obvious things.
- A task list or an estimate keeps the original task IDs, in ascending order. Names and fields may change.

### Spreadsheet the owner reads

Text fits the cells, and everything is on one tab.

## Messages

The first line of a message says what the reader must decide or do. A message that asks nothing opens with its news.

### Slack message

- It is paste-ready, 2-4 short sentences long.
  - It holds the essence plus one link (an issue, a run, a source).
  - Deliver it in chat, not as a file.
- It has no PR links or file paths.
- The link format follows the destination. In Slack each link takes a name line, then the bare URL. ClickUp takes `[title](url)`, and a PR URL there stays bare.
- A forwardable research summary includes links to its sources. This structure worked: the verdict, then the research summary heads.
- A preview of a demo or feature opens with what will exist and where: "For the demo, Slack will have a separate channel with a test bot".
  - A scenario like "The user writes the bot a question" reads formal.
- Drop the project's name. The team and the manager know which project it is.

### Message the owner sends under their name

Write in the owner's chat voice, with their words and "we". Their own messages are the model.

A message may leave the team: forwarded by the manager or translated for the client. It then names the parties like a document: "Woof's test bot". "We" stays for messages that stay inside the team.

### Message to another team

It says what went wrong and what you found. Leave out conclusions, guesses and fix instructions.

### Request to a manager

The manager forwards it to whoever pays or acts. It contains only the ask and what the owner needs back. A purchase takes this form:
- It opens with @mentions.
  - Then one line gives what it is for, the price and the link.
  - The ask word follows.
  - After it come the readers' own tasks: create the account, pay, send the key.
- Numbered click steps follow, with the exact UI labels.
  - The steps start at sign-up and end at the thing the readers send back.
  - Check them live in the owner's browser before the draft reaches the owner.
- At the end comes the send-back heading. It lists only what the owner needs to go on, usually the key alone.
- Leave out the owner's own account or setup.
  - Leave out how to hand the result over, and terms nobody asked for.
  - A volume figure appears only inside the step that asks for it.

An explanatory ask is for access to something that already exists. Examples are a colleague's key or a repository.

The ask is one paragraph that says:
- why access is needed;
- what you will do with it;
- what is ready.

The access-ask lead-in and a list follow. Leave out "Please do it".

### Letter to an outside vendor

- It holds one ask. Leave out volume promises and side questions.
- Prepare it as a filled draft for the owner to send.

### Knowledge-base pin

A knowledge-base pin is a pinned Slack message with links to the team's current documents.
- It holds segments, each with one short line on what it covers. It is in English.
- It has no emoji and no "current" labels. Outdated docs are dropped.
- Propose the layout to the owner first.

### Text the owner says aloud

A standup text holds only things the owner understands.

## Reports

### Findings report for the owner

Its rules are in references/chat.md § Findings and reviews.

### Daily status for the owner

- It has two blocks under the daily status heads.
- Each block holds 2-3 bullets in first person past: "Finished the edits… opened 2 PRs".
- Bullets give product outcomes in a few words, with task terms allowed. Leave out task codes, timings and checks (review, stop-slop).
- Work in progress is one past-tense bullet of what is done so far: "Top-50. Analysed the task, made a plan and started the build."
- It ends with the next task from the task list, by name, looked up now. The rest of today's work is not the next task.

### Weekly or sprint report for a manager

- Two research agents collect the facts. One reads git and PRs, and the other reads sessions and the task tracker.
- A public report for non-technical readers is in English and in plain words.
  - "Done" bullets take one past-tense sentence each.
  - "Next sprint" bullets take one future-tense sentence each.
  - It has no hours, PR numbers, jargon or names.
- The internal report is Russian bullets: short, plain, past passive, about 8-10.
  - It has no task codes, sections, function or tool names or numbers.
  - It also has no verification details or schedule claims ("we are ahead of schedule").
  - Task words are fine in simple sentences.
- Say exactly what happened, in full bullets rather than many small ones.

## PR and commit text

### PR title

It names the code change from its 2-4 main effects, as `<type>(<scope>): <subject>`: `feat(mcp-server): look up an untracked wallet in get_entity_profile, with lookups_poll`.

### Commit message

A commit message is one line, `<type>(<scope>): <subject>`, with no trailers.

### Review comments on a colleague's PR

- A comment is in English: 2-3 plain sentences, gentle and hedged. It is written for a reader who does not know the codebase.
- Say what to change and why. On old code, say it predates the PR. Link the convention section.
- Give each comment its file and line.

### Review file for PR comments

A review meant for PR comments is a file in the repo root. Nothing in the PR changes unless the owner asks.

## Translation

The purpose decides the kind.
- For a text the owner will check or paste, translate one to one.
  - Examples are a sheet or task rows.
  - Sentence by sentence, the items, order and amounts stay the same.
  - Re-read the source right before you translate.
  - Explanations go in a separate reply, only if asked.
- For publication, to a client or a repo, content and order stay one to one.
  - The wording reads as if written in English: idiomatic, neither blunt nor primitive.
  - Add no clause, source or sum the original lacks.
  - Then apply references/words-en.md.
- Edits go to the Russian file first, and the English is redone after. Russian is the source.
- When both versions go out, state which prevails with the prevailing-version line.
- A file pair follows the existing pair's suffixes, such as `.ru.md` and `.en.md`.
- A Google Doc's title is in the language of its text.

Three kinds of English text start in Russian. They are a client document, a vendor letter and a public report. README files, PR text, commits and agent docs are written in English directly. The three kinds run these steps:
1. Write a Russian draft, in chat or in a `.ru.md`.
2. The owner reads and edits it.
3. Write native English, by the publication bullet of this section.
4. A fresh agent reviews the idiom, which spends none of the main chat's context.
5. Run the cleanup pass and the fact check, by references/process.md.
6. Put the text into Google Docs.
7. Re-read the Doc against the md.

## Formatting of Google Docs, docx and PDF

- The font is Arial throughout.
  - Body, tables and lists take 11 pt, subheadings 13 pt, section headings 17 pt.
  - The title takes 17 pt unless the owner says otherwise.
- The document has a meaningful title, with the last-updated date right after it. Linked docs get the date too.
- Status, version and the prevailing-version line go in a header under the title.
- Code blocks and diagrams use Consolas or Courier New, 9 pt, single spacing, no wrapping. Pad each code line with one space.
- Diagrams in Google Docs are box-drawing text.
