# Rules for any text

This file names each fixed phrase by an English label, such as "the example marker". Its Russian wording is in references/words-ru.md § Fixed phrases and templates, under the same label. Its English wording is in references/words-en.md § Fixed phrases and templates.

## Sentence

- Merge two sentences about one thing into one short sentence. A start and an end are one sentence. Alternatives of one decision ("X, or else Y") stay one sentence.
- Split two reasons, or two facts joined by a comma, into two sentences or bullets. One duty carries one stated reason.
- Merge when the second sentence only repeats or completes the first. Split when each part has its own number, reason or actor.
- Give every sentence a subject and a verb. Verbless text belongs only in tables and diagrams.
- A semicolon ends only a list item. Inside a sentence, use a period instead.
- Name the actor, in the reader's word: "the bot user". Use the passive only when the actor is unknown or does not matter: "times are given in UTC".
- A conclusion gives its reason and a number: "Arkham does not fit, because it sees 2 of 7 markets".
- A refusal names the replacement: "no calls, only code".
- A sentence leaves the reader with no question. If it invites "what for?" or "which one?", rewrite it.
- State a mechanism as what happens, not as a failure scenario. A numbered step says only what happens at that step.
- State a consequence only up to its first direct effect.
  - When "Otherwise…" reads badly, state the purpose: "At start-up the bot fetches missed alerts at once, without waiting for the next signal".
- People act. A phase or a document does not. Rewrite "The MVP will not give" as who gets what, and when.
- The verb claims no more than was done or found.
  - Evidence verbs rise in strength: observed, suggests, shows, proves.
  - "Considered" fits when not every option was tested.
  - An action not yet confirmed takes the future tense: "will request".
- When something may fail, name the thing that fails, not the data it reads. For example, "the borrow APR alert may fail", not "the borrow APR may fail".
- Put included and excluded items in separate sentences.
- A sentence holds one condition. Stacked branches, double negations and nested parentheses become separate sentences.
- Keep "this", "then", "likewise" right next to what they point to.
- Spell out the condition behind "once", "up to 50", "only", "both" and "except".
- When each action has its own condition, write "each, while its own condition holds". "While A, B and C, X" reads as one joint condition.
- Replace a vague state verb ("waits") with the actor and the mechanism.
- Check an absolute word ("the only", "best", "everything needed") against the whole text.
  - "Best" needs a comparison, and "only" needs the alternatives ruled out.
  - Name the exception in place.
- Word a risk as what may happen, not as a promised loss. Word a capability as what is done, not as a refusal.
- Write an alternative as a full clause: "Or Bitquery gives the liquidations, and the protocol API gives the rates".
- Of two forms of one fact, take the shorter. Of two near-synonyms side by side, keep the more exact.
- Say what the reader should do, not only the trade-off.
- Say what happens when a time limit or a retention period runs out.
- Give the reason for a step that looks like friction. An unusual rule gets one clause that says why.
- Give one quantity one reason. Three reasons for one wait read as a contradiction.
- A justification nobody questions becomes the rule it implies. A history that taught a lesson becomes a rule with its consequence.
- Give facts, not ratings: "fast" becomes "in 2 seconds".
  - Say what a thing does, as a mechanism or a number.
  - A sentence that could stand unchanged in another project's docs says nothing. Cut it.
- Put the known first and the new last. The key word or number ends the sentence.
- Fix an ambiguity by reordering, not by adding qualifiers.
- Drop a repeated conjunction inside a sentence, such as a second "so that".
- Use the natural number of items. Three items picked for rhythm read as machine-written.

## Words and terms

- Prefer the domain's established term to a clumsy lay paraphrase, and keep the sentence simple. English domain terms stay English in Russian text.
- For a business reader outside the team, explain a technical thing by what it does.
  - The term goes in brackets: "Ready-made Morpho data (Subgraph)".
- Explain an unfamiliar term at its first use, inside the sentence. Cut a standalone dictionary sentence ("MCP is an open standard…").
- When a term has two readings, name both and pick one with a reason.
- Your reading of the reader's terms goes in one table. Its columns are the term, your reading and what changes if they mean otherwise.
- Define coined terms and the reader's own terms before first use, even in a summary.
- A glossary belongs only in a big document (references/process.md § A big document), such as a plan or a spec.
  - It holds definitions only, one term per line, only terms the body uses.
  - No term is defined through itself or through more jargon.
- Use one word for one thing across the whole text. Search for the other variants until none is left.
- Split a word that means two things in the text into two words.
- Replace a word that means something else to this reader.
  - The common cases are in references/words-ru.md § Words that mislead and references/words-en.md § Words that mislead.
- Use a thing's real name, not "special" or "separate". Name a state by what it is: "change request", not an invented "proposal".
- Define a status word ("tracked") by what happens.
- Say what a thing belongs to and who may act on it: "notes on an entity or a wallet".
- Call the actor by the plan's word: "user", not "person" or "employee".
- Keep the reader's own word unless it misleads. When you rename, write why.
- Qualify a vendor's own label as theirs: never a bare "verified" for vendor data. Name your own breakdown of the reader's document as yours.
- The first mention of a vendor says what kind of service it is: "Chainlink price oracles".
- Name the reader's source document in full once, then by a short name: "Product Overview, hereafter the brief".
- Spell out an abbreviation at first use: "BD (Business Development)". Write the meaning beside a code from the reader's own list.
- Write a code value as its meaning in words: "a correction note", not `correction`.
- Use no noun the reader cannot identify and no qualifier that falsely narrows.
- Name the common subject of a message once, in the heading or the first bullet.
  - Later bullets drop it.
  - A bullet whose subject differs from the common one names that subject in full.
  - It never refers back to the bullet above with "its" or "the same".
- Quote only verbatim text, in full, with no "…" inside. A paraphrase is not a quote.

### Bare references

- Write the content, never a bare pointer such as "Checks 4, 5 and 8", "item 12" or "per §2.3".
  - Internal labels like GO/NO-GO or "Baked in" are bare too.
  - Say what is checked or done, on what data and why.
  - A number may follow in brackets, after the content.
- A count over an internal list is a bare reference too. Name the things instead of "51 of 55 items".
- A reference to a numbered diagram or appendix of the same document is fine.

## Numbers and time

- A number stands next to its subject and says what it measures.
- Unpack a part of a whole, the bad part first. Say what happens to the rest: "Of 76 debts, it misses 7, gets the amount wrong for 55 and right for 14."
- Say what happens in reality, not the measurement: "shows loans that do not exist" or "understates amounts, by at most 43%".
- A claim about quantity is a count, not "often" or "more".
- Give numbers in whole units: "32 days", not "31.5 days". Mark an approximate number with "about", the same word throughout. The Russian word is in references/words-ru.md § Grammar and typography. Prose has no ≈ or ~.
- A derived figure shows its arithmetic and is marked as needing confirmation. An unmeasured number is not given. Say when it will be measured.
- A price says what is bought, for what period, monthly or one-off, and its date: "Polling positions once an hour costs about $3,249 a month, by the price lists of 6 November".
  - An add-on price is tied to its use, never added with "plus".
- A total says what it includes. Name an excluded item only when the reader would otherwise count it in.
- Next to a cost floor, give the likely cost. A range names its likely value: "about $275-700, likely about $600-700". Two bases never merge into one range.
- A count states the threshold that defines it: "147 loans of $1,000 or more". A ratio names its base.
- Say what kind of number it is. Kinds are a system setting, a promise, a requirement, a sizing assumption and an example.
- A promised time says who promises it, for what, and from which moment to which.
- A limit names exactly what it limits, with its calculation: "reading new addresses not yet in the database, up to 100 a day per user".
- A threshold states its window and its start.
- A time window gives its date and clock time. A date in the current year has no year.
- A load is a share, given as a percentage per day. A worst-case number states its conditions.
- Define time words ("the past day", the timezone) and units. Write units out: "percentage point", not "pp".
- State the rounding of values the reader consumes. State the order of operations for a computed value. Define a derived metric as a formula plus its edge case.
- One quantity has one count, the same everywhere. Duplicates and out-of-scope items do not inflate it.
- Counts match their lists, and the arithmetic visibly adds up. Recount by script after every edit.
- Give each count its own row and name what it counts: "ready now, 11", then "after the check, 12". Slash-coded counts ("11 / 12 / 27") are out.
- Cut a count that affects no decision ("61 tests"). A count is fine when its items are listed right there.
- Your own poll interval is not the vendor's latency. An estimate names its basis and who will refine it.
- State a limitation as its consequence for the user, with an example.
- Leave time estimates and durations out of plans, manager notes, option lists and plan summaries. Keep timings of the system itself.
- Timings of a mechanism belong in the technical document. A brief gives a number only as a short example.

## Paragraphs and lists

- Three facts of one kind make a list. Steps make a numbered list. A comparison makes a table.
- A bare list of names goes inline, comma-separated. Items with content of their own go in a list.
- Items that are themselves the argument need no reason each.
- A lead-in that stops mid-sentence reads together with each item as one sentence. No item repeats it. A lead-in that only restates its heading is cut.
- An item under any other lead-in is a full sentence with its subject and verb.
- A paragraph or a bullet holds one topic. Split anything that mixes topics.
- A bullet is at most 2 lines long, about 160 characters.
- A list whose items are cited by number is numbered.
- Group items by what the reader does with them, not by the code.
- Keep the strongest items and drop those that repeat another.
- A property shared by a few rows becomes one sentence.
- Retell a sample dialogue as one sentence of prose.
- A process is numbered steps in real order, told from the user's side. Every check the user meets is a step.
- A label has 1-4 words: a folder, a row or column head. Things of one kind look the same everywhere.
- In a folder tree, folders and files differ at a glance.

## Tables

- One plain sentence before the table says what it holds. Headers are plain words and need no "Row:" formula.
- A cell holds one fact in at most 10 words, on one line.
  - Next to short neighbours it holds about 3 words.
  - It has no colon, does not repeat its header, and names the thing.
  - Detail goes under the table.
- A cell states its fact with a verb where it needs one.
- Every cell of a column holds the same kind of value. The header names the measured quantity: "Time to alert (from block to Slack post)".
- Status marks are binary: ✅ or ❌ with a reason of 1-4 words.
  - ❔ means not checked. A lone hyphen (-) means not relevant.
  - "Partly" and ⚠️ are out.
  - The legend takes at most one line.
- Two statuses never share one mark. The same data gets the same status in every row. The legend wording never changes.
- One row covers a whole need. A source that misses part of it gets ❌ and names what is missing.
- In a coverage table the summary column may name a combination of sources.
- Drop a column where nearly every cell is the same. Say the value once above the table and the exceptions under it.
- Merge rows that are identical across options into one line.
- A long flat table gets group header rows.
- An outcome cell starts with what the user will see.
- Every table keeps the same column and option order, recommended option first.
- Merging rows never applies one row's condition to the other.
- A table compares or serves a lookup. A two-column "term | description" table becomes a list.
- Under a table come only detail, exceptions and reasons, one sentence per row.
- Each decision axis (cost, coverage, timing) gets one merged table. Other places point to it.
- A table has at most 4 columns. It must fit the reader's editor, Zed for the owner. Put a wide matrix in an appendix or a research file.
- A yes-or-no coverage check is a table. Items that each need a decision or have several problems become sections.

## Diagrams and code blocks

- Every fenced block (diagram, code, card) is at most 80 characters wide. A block for Google Docs at 9 pt is at most 78.
- Paste-ready prose in a code block keeps its lines unwrapped.
- A diagram uses box-drawing frames (┌─┐│└┘) and ASCII arrowheads (──>, v). A box holds a name of 1-3 words and at most 3 short lines.
- Inside a diagram use plain ASCII and Cyrillic: ~, <=, x instead of ≈, ≤, ×. A diagram has no emoji and no ✅.
- An arrow shows a real path. Mark an example with the example marker.
- Draw a diagram only when it shows more than one sentence could. Present content that is really a table as a table. A diagram whose facts fit prose becomes prose.
- Details go in a table or a numbered list under the diagram.
  - A table under the parts table head works better than numbered arrows.
  - Text under it adds only what the picture cannot show, in at most 2 lines.
- The main diagram shows the main decision and who owns each box, without implementation counts.
- Time on a diagram is cumulative and in one unit. The condition goes in the caption.
- Number all diagrams in one scheme. The diagram caption goes above the block.
- A tag on each lane ("COLLECTOR", "BOT") shows who acts at that step.
- A diagram has at most 21 lines.
- Build diagrams with a script so frames line up, and re-measure after every edit.

## Content and structure

- The structure answers the incoming request. Sections answer its questions in its order.
- Write only the current stage. Leave later stages out of the text.
- Run the deletion test on every sentence, row and box. Ask what the reader loses without it.
  - If the reader would build wrong, keep it.
  - If the reader could not decide later, keep the reason.
  - If the reader loses nothing, delete it.
  - If another reader needs it, move it.
- These kinds of text fail the test:
  - a rejected option, an option listed but not used, decision history;
  - change history ("no longer", "replaces the old one");
  - a negative nobody would assume, a caveat against a misreading the text does not create;
  - a justification nobody questions, a rebuttal of an unraised objection;
  - a repetition, prose restating a table, code or diagram, meta text ("In this section…");
  - a definition of a term used once, detail that binds nothing, a closed risk.
- Keep a negative statement only in these roles, as a rule where it applies:
  - a scope boundary;
  - a guard against a likely costly mistake;
  - a limit the reader must know;
  - a reason for the next decision.
- Drop a caveat or a total that nobody asked for ("without hosting and LLM").
- Each fact has one home and is said once there.
  - The home section comes before the sections that use it.
  - A part handed over on its own repeats what it needs, word for word.
- Facts each reader needs are reachable from that reader's section.
- Merge a thin section into the section that already covers its topic.
- A text for people links only to its sources and to the documents it names. It does not say whom it is for or why.
- A doc for agents links to the home of each fact instead of repeating it.
- A step for the reader takes the fewest actions and links straight to the place.
- A message, card or PR title states the news with a verb, under 10 words.
- A section heading inside a document stays a topic phrase.
  - It has one topic and matches its content.
  - A document has no catch-all appendix. Appendices go in order of first mention.
- All exclusions go in one out-of-scope list, and nothing in scope goes there. An out-of-scope feature gets no "how it works".
- Decision-relevant facts never appear only in an appendix or under an unrelated heading.
- The body describes the main variant. Describe all differences of the alternative in one block.
- Detail the reader cannot act on goes to a later spec, promised once. Appendices never outweigh the body.
- Every cross-reference resolves. Re-check them after moving sections. A cut is made everywhere in one pass, with no stubs.
- Add a new option to every place the reader acts on. Such places are the contract row, the phase and the totals.
- Keep scope statements when you cut text.
- Subjects whose facts differ are not grouped in one sentence.
- State how it works now. Leave out comparisons with a version the reader saw before and arguments with past reviewers.
- A promise states its limits, and a test claim says no more than was tested.
  - Say plainly what the reader will not get.
  - Mark unverifiable items as open, and say where missing information will appear.
  - A vague placeholder ("date to be confirmed", "after the MVP") gets a date, or the item goes out of scope.
- Every statement matches the plan and the code. Describe only what exists, and remove inherited claims that are untrue.
- A listed problem shows its harm and answers the reader's obvious objection. A category names its members, in about 2 sentences.
- What a text says about rejected options depends on the kind of document.
  - A plan keeps only what was chosen.
  - A check report names what was checked, what was rejected and why.
  - A findings report follows references/chat.md § Findings and reviews.
- Quote the reader's source only when the quote settles a dispute or a scope claim.
- Section order can persuade: the reader's side first, then yours. Then the amounts compare without "a little" or "just".
- A section may open by restating the reader's requirement in your words, without citing it.

## Naming the parties

Whose text it is decides how the parties are named.
- A document for a client, a manager or an outside reader names each party.
  - It never says "we" or "they".
  - For example, the parties are Woof (us) and Foundation (the client).
- A message under the owner's name follows references/genres.md § Message the owner sends under their name.
- A system overview names neither party. It describes the mechanism: "Swagger is up".
- Introduce your company to an outside reader once, with a link.
- Every duty names who carries it: "The bot is responsible for the conversation context". No sentence leaves unclear where one side's duty ends.
- Bullets under a provider's heading may stay subjectless: "Does not see liquidations".
- Internal text for agents may use "we" freely. Pronouns for things ("it" for an API) are fine everywhere.

## Tone

- Keep the owner's soft chat phrasing, such as "if we got it wrong, we will fix it", out of every document.
- Who owns the decision decides the form:
  - your own technical decision is stated as fact;
  - a duty set for the reader states its consequence: "needed, because otherwise…";
  - a decision that belongs to the reader is options with the recommended mark: "1. Dune (recommended).".
- While a choice is open, no option is labelled "main" or "fallback". Only full-quality variants are listed.
- A status is binary: "collecting" or "not collecting".
- State established facts directly. Name uncertainty only where it changes the answer.
- Frame positively and open with what can be done. Pair each problem with its solution or options. Call a solved problem solved.
- A reassuring sentence is literally true.
- State the worst consequence of the risky option next to the choice.
- Do not ask again what the text already asks.

## Punctuation and typography

- A colon goes before a list, a quote or an example.
  - It also follows a generalizing word ("as follows", "the following") and a label inside a fixed phrase or template.
  - Elsewhere use a period or a conjunction.
  - A label line like "Deadline: …" becomes a sentence.
- Parentheses hold a term or a short gloss. They never replace a dash around a clause and never nest.
- Bold marks only a diagram caption or a table total. A bold lead word on every line marks machine-written text.
- Headings are in sentence case.
- A text has no decorative emoji. ✅ and ❌ in tables are data.
- A text has no footnotes. Put a condition or a source in the cell or sentence it qualifies.
- English text and code take straight quotes. Russian quotes follow references/words-ru.md.

## Shortening and editing

- Keep every required decision, fact, reason, caveat, risk, edge case and verification item.
- Exact literals stay verbatim.
  - They include technical terms, code symbols, API names, paths, commands, commit types and error strings.
  - Code blocks stay unchanged.
- Shortness never comes from dropping verbs, subjects, connectors or small words. Restore them, even if the sentence grows.
- Keep qualifiers and scope: "about each applied change", not "about each change".
- A wall of text needs a new shape, not fewer words. The shape is a list, a table or steps. Rewriting means restructuring, never dropping facts.
- A clarity fix or a simplification keeps the original size: one line stays one line.
- Security warnings, confirmations of irreversible actions and ordered procedures get full explicit sentences.

## Self-check

1. The first line gives the gist, and the sections follow the request's order. The first lines of paragraphs alone give the whole argument.
2. Each sentence passes the read-aloud test and has a subject and a verb.
3. Sentences, paragraphs and dashes fit the caps in SKILL.md § Principles.
   - Bullets and labels fit § Paragraphs and lists.
   - Cells fit § Tables.
   - Fenced blocks fit § Diagrams and code blocks.
4. You ran the text's word list by the three numbered steps of references/process.md § Cleanup pass, re-scan included.
5. No bare reference remains, by § Bare references.
6. Every term the reader may not know is explained at its first use.
7. Parties are named by § Naming the parties.
8. Every number and claim has a source. Words that claim coverage or completion ("only", "always", "all", "done") are true. Counts match their lists.
9. The deletion test passes on every sentence, and each fact is said once.
10. The text meets its shape in references/genres.md.
