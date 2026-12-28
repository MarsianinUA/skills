# English word list: fixed phrases and tells

The fixed phrases come first. From § Filler on, each row is `tell → replacement`. A tell is a word or a construction that marks careless or machine-made text.

Marks open each row:
- `S`, strong: one occurrence is enough reason to fix it.
- `W`, weak: fix it only next to a second tell in the same paragraph.
- `g`: the tells are exact phrases, so a search finds them. A row without `g` is a pattern found by reading.

Fix a match only where it has the row's meaning and meets the row's condition. "Delete" means drop the words and keep the sentence.

The steps for running the list are in references/process.md § Cleanup pass. The rules in § Grammar and typography have no marks and apply everywhere.

## Fixed phrases and templates

This section gives the English wording of the phrases that the rule files name. Chat and Russian-only messages use the Russian wording instead. Angle brackets mark what you fill in.

### Any text

- The inference marker is "my inference".
- The example marker is "for example".
- The recommended mark is "(recommended)", as in "1. Dune (recommended).".
- The out-of-scope list is titled "Out of scope".
- The parts table head is "Part | Who | What it does".
- The diagram caption is "Diagram N. Name."
- The solution line is "Solution: …".

### Documents and messages

- The deadline-and-result heading is "Deadline and result".
- The bottom-line heading is "Bottom line".
- The summary heading is "Summary".
- The deviation template is "Brief: … / Design: … / Why: …".
- The reader's-choice line is "the choice is <party>'s".
- The decision table head is "Recommended | Alternative | Why it is worse".
- The duty template is "<party> does X. Otherwise Y".
- The duties lead-in is "What <party> needs to do:".
- The reasons lead-in is "X, for <N> reasons:".
- The binding line is "Rules in the text and tables are binding. Examples show one possible way."
- The field table head is "Field | Type | What it carries".
- The value table head is "Value | Meaning".
- The example label is "Example".
- The block intro line is "This is what … looks like:".
- The placeholder line is "Replace the following:".
- The limits table head is "What | Limit | Over the limit".
- The unchecked status is "not checked".
- The review-reply head is "Section N, topic".
- The review-reply condition is "If <party> wants it otherwise, change the brief first".
- The prevailing-version line is "If the versions differ, the English version prevails".

## Filler

- `S g` it is important to note that; it's worth noting; it should be noted; notably; importantly; interestingly → delete, keep the fact
- `S g` at its core; in reality; fundamentally; at the end of the day; when it comes to; here's the thing; the truth is; it turns out; let me be clear; let's dive in; let's break this down → delete, state the point
- `S g` additionally, moreover, furthermore, in addition, at the start of a sentence → "also", "and", or nothing
- `S g` that said; that being said; with that in mind; going forward → delete, or "from now on"
- `S g` in conclusion; in summary; to sum up; overall; ultimately; looking ahead, as a closing line → delete; end on the last fact or the next step
- `S g` in this section we will…; as we'll see; let me walk you through; the table below compares; as you can see; see above; the same, as a pointer → delete, or name the item in full
- `W g` actually, really, just, simply, basically, literally, genuinely, truly, quite, very, extremely, absolutely, obviously, clearly → delete; if the strength matters, give the number
- `S g` successfully, as in "successfully deployed" → delete; the verb says it
- `S g` please, in a document; please note; be advised → delete
- `W` data, info, details, item, record, factor, as a filler noun where a specific noun exists → the specific noun

## Officialese and corporate words

- `S g` utilize, leverage → use; facilitate → help; numerous → many
- `S g` in order to; for the purpose of; in an effort to → to
- `S g` due to the fact that; in view of the fact that → because; despite the fact that → although
- `S g` in the event that → if; has the ability to, is able to → can; prior to → before
- `S g` approximately → about
- `S g` impact, as a verb → affect
- `S g` ensure → make sure, or name the check
- `S g` best practices → the practice itself: "pin versions"
- `W g` with regard to; with respect to; regarding; in terms of → about, on, or rephrase
- `W g` demonstrate, exhibit, indicate → show
- `W g` provide → give, send; enable, permit → let
- `W g` functionality → features; methodology → method
- `W g` additional → more, extra
- `W g` prioritize → rank, or say what goes first
- `W g` implement, outside code → build, do
- `W g` deliver, drive, tackle, streamline, empower, about abstract things → the plain verb: make, cause, fix, simplify, let

## AI vocabulary and puffery

Each row is a case of facts, not ratings (references/rules.md § Sentence). Replace a rating word not listed here with the fact too.

- `S g` crucial, delve, enduring, enhance, fostering, garner, interplay, intricate, landscape (abstract), pivotal, showcase, tapestry (abstract), testament, underscore, vibrant → the plain word or the fact
- `S g` align with, bolster, meticulous, highlight as a verb, deep dive, multifaceted, realm, myriad, plethora, embark, elevate, supercharge, paramount, transformative, unprecedented, resonate, synergy → the plain word or the fact
- `S g` seamless, unlock, comprehensive, overarching, mission-critical, optimal → the concrete word from the domain
- `W g` robust, key, major, massive, meaningful, compelling, ecosystem outside a technical sense → the concrete word from the domain, or the fact
- `S g` serves as, stands as, functions as, acts as → is
- `S g` boasts; features, as a verb → has
- `S g` substrate → base; wedge in → add; vector → way, method; endgame → the last phase; evacuate, in code → move out; gold-plating → more than the job needs
- `S g` ratchet, as a metaphor → the mechanism's name, or "a limit that only tightens"
- `S g` locus, vantage, nexus, primitive (noun), harness (metaphor), surface ("API surface"), bedrock, scaffolding (metaphor), modality, paradigm, north star, flywheel → the concrete word
- `S g` pivotal moment, testament to, evolving landscape, setting the stage for, indelible mark, deeply rooted, plays a key role, paves the way, a new era, sets a new standard, cannot be overstated → what happened
- `S g` nestled, breathtaking, groundbreaking, renowned, stunning, must-visit, state-of-the-art, cutting-edge, industry-leading, battle-tested, blazing fast → a neutral description, with a number or a date
- `S g` the future looks bright; take X to the next level; unlock the full potential; paradigm shift; this changes everything → the specific plan, or what changes, with a number
- `S g` the stakes are high; the implications are significant; the consequences are real → name the implication
- `S g` navigate challenges; lean into; double down; game-changer; circle back; on the same page → handle; accept; commit; important; return to; agreed
- `S` healthy, strong, reasonable, well within range, as a verdict on a number → the baseline: "below the plan's 2%"
- `W g` significantly, quickly, and any adverb propping a weak verb → the measured number, or a stronger verb

## Hedges and disclaimers

- `S g` experts believe, industry reports suggest, some critics argue; a list of outlets → the named source and what it said
- `S` despite challenges… continues to thrive → the specific fact
- `S` could potentially possibly be argued that it might; you may be able to → may, can, or a plain statement
- `W g` to be fair; arguably; perhaps; it seems; it appears; it's also possible that → delete unless the doubt is real; then one hedge, once
- `S g` while specific details are limited; based on available information; not publicly available; not widely documented; as of my last update → the check that settles it, or "the sources do not give X"
- `S g` should, might, could, we will, in a client doc or an agent rule → a plain statement, or an imperative
- `S g` you may want to consider; it might be worth considering; one option could be to → the imperative with its reason
- `S g` I think; I believe; we believe; in my opinion → state it; mark your own inference with the inference marker
- `S g` to be clear; don't get me wrong; this is not to say; some might say; one might be tempted to → delete; if it holds a claim, state the claim
- `S g` although further work is needed; though this may not hold elsewhere; but results may vary, as a caveat tail → the limit inside the claim, with its number, or delete
- `S g` proves; best; only, without the evidence, the comparison or the alternatives ruled out → the verb the evidence supports

## Chatbot phrases and sycophancy

- `S g` I hope this helps; let me know if…; would you like me to…; is there anything else; of course; certainly; as an AI; found the smoking gun → delete
- `S g` great question; you're absolutely right; good catch; excellent point → the answer itself
- `S g` here is a summary of…; below is… → delete, start with the content
- `S g` I hope this message finds you well; I am writing to; I would like to take this opportunity to; thanks in advance → delete, start with the point
- `S g` revised for clarity; improved readability; while preserving the original meaning, in an edit, commit or PR summary → what changed, in the code's or the text's terms
- `S g` [Your Name]; [Date]; 2025-XX-XX; utm_source=chatgpt.com; oaicite; turn0search0; contentReference → delete, or fill in

## Constructions

- `S g` not just X, but Y; it's not X, it's Y; X isn't the problem, Y is; not because X, but because Y; X doesn't just A, it B → state Y. Keep the contrast when both sides state a fact or the reader believes X
- `S` from X to Y with no common scale → list the items
- `S g` highlighting…, ensuring…, reflecting…, showcasing…, fostering…, emphasizing…, underscoring…, contributing to…, as a sentence tail → delete, or a sentence with its own subject
- `S g` no longer; replaces the old; was added to replace; used to be N, now M → the current state only
- `S g` a noun with a light verb: make a decision; carry out a review; conduct an analysis; give consideration to; take action to → the verb: decide, review, analyze, consider
- `S g` it is planned to; it is proposed to; it is assumed that; it is necessary to → the named actor and the verb: "Woof will…"
- `S` a staged reveal: a question the text answers ("The result? X."), or a colon reveal ("The best part: it learns.") → a plain statement
- `S g` what makes this hard is…; what this means is…; the hard part is…; this is where X comes in; the key point is; this distinction matters → name the thing: "The constraint is…", "X does Y"
- `S g` without sacrificing; without compromising; without losing; without requiring → the cost, or the measured result
- `S` dramatic fragments and one-line closers: "No X. No Y."; "Not always. Not perfectly."; "That's it."; a last line that restates its paragraph → one sentence with a claim, or delete
- `S` false agency: "the data tells us", "the decision emerges", "the market rewards" → name who acts
- `S` an invented label coined in the text: "the X gap", "the X tax", "the X trap" → the mechanism in plain words, or define it at first use
- `S g` respectively → name each pair in full
- `S g` think of it as…; it's like a…; imagine a world where…, as an unasked analogy → delete

## Calques

Each row is a Russian expression translated word for word into English. The Russian original is in brackets.

- `S g` on your side (на вашей стороне) → outside <party>'s system, and <other party> manages it
- `S g` fix, meaning "set", "record" or "agree" (фиксировать) → set, record, agree
- `S g` within the framework of (в рамках) → within, under, as part of
- `S g` realize, realization, meaning "build" (реализовать) → build, ship
- `S g` actual, meaning "current" (актуальный) → current, up to date
- `S g` allows to; makes it possible to (позволяет) → "X does Y", or "<someone> can Y"
- `S g` the obtained results; obtained that (полученные результаты) → the results; found that
- `S g` is absent; is present; in the absence of (отсутствует, присутствует) → there is no; has; without
- `S g` of the order of (порядка) → about
- `S g` increase of; change of; decrease of (увеличение чего) → increase in; change in; decrease in
- `S g` study the possibility of (исследовать возможность) → test whether
- `S g` the given; the specified; the above-mentioned; aforementioned (данный, указанный) → this, the, or the name
- `S g` on a daily basis (на ежедневной основе); at the current moment (на текущий момент) → daily; now
- `S g` personal cabinet (личный кабинет) → account page
- `W g` essentially, meaning "significantly" (существенно); virtually, practically, meaning "almost" (практически); besides, meaning "also" (кроме того) → the number; almost; also
- `W g` complex, meaning "complete" (комплексный); control, meaning "check" (контроль) → complete, end-to-end; check
- `S g` the Company; the Client; the Platform, as generic nouns (Компания, Заказчик) → lowercase, unless a contract defines the term

## Words that mislead

- `S g` ack, acknowledge, meaning "delivered" → mark delivered
- `S g` we, us, our, they, the client, in a document with named parties → the party's name
- `S g` apply the review, review round, R149, handoff, in PR titles, bodies and branch names → the code effect
- `S g` must, required, in lowercase, meant as binding in a spec → MUST in capitals, with one boilerplate line near the top
- `S g` since, as, meaning "because"; once, meaning "after"; while, meaning "although" → because; after, when; although
- `S g` and/or → or; "X, Y or both"
- `S g` address, about a problem → the actual verb: fix, discuss
- `W g` associated with; linked to; tied to → the relation: runs, pays for, calls
- `S g` every, always, never, all, doing vague work → the count or the scope

## Grammar and typography

- Keep the small words that express a contrast or an addition: "at once", "also".
- A noun stack holds at most three nouns. An "of" chain holds at most two "of". Break a longer one into a clause with a verb.
- Name the right agent: "Woof needs Arkham credits", not "Arkham needs".
- State a fact as a statement, not an instruction: "Woof does not need a wallet list from Foundation."
- Use the usual term and idiom: "static IPs", "stands in until".
- System behaviour takes the present simple: "the bot sends an alert". "Will" stays for a pending action.
- Two full clauses take a period, "and" or "but" between them, never a bare comma.
- Where a Russian dash stood for a verb, repeat the verb: "Arkham sees 2 markets, and Dune sees 7".
- An arrow in prose becomes words: "then", "leads to". Tables and diagrams keep their arrows.
- List every item, or use "such as" with no "etc.".
- Thousands take a comma: "100,000". A percent sign follows the number with no space: "35%". "Million" and "billion" stay singular after a number.
- A quote keeps the source's own punctuation and its Oxford comma.

## Current-model tells, dated

This block follows Graphite "AI Tells" (September 2026) and Wikipedia "Signs of AI writing" (mid-2026). It was checked on 12 December 2026. Claude Opus 5.6 came out on 21 December 2026, and on 28 December Wikipedia had no data on it.

A multiple compares the tell's rate with human text. Review this block at each model release.

- `S g` X matters because; matters more than (Claude Opus 5, 132 times the human rate) → the consequence itself
- `S g` rather than merely; less like X, more like Y (Claude Opus 5, 160 and 105 times the human rate) → state Y
- `S g` every single; enormously; single most (Claude Opus 5) → the count, or "most" with its basis
- `W g` deliberate, steady, measured, as praise (Claude Opus 5) → the property or the number
- `S` a metaphor in place of the term: "a dial worth turning" (Claude Opus 5) → the term: "a parameter worth varying"
- `W g` challenge, clearer, dependable, echoed, practical, quietly, universally (GPT-6) → the plain word
- `W g` may provide; can provide; not necessarily (GPT-6) → "gives", or the condition under which it does not
- `S g` should be treated as X rather than Y; does not by itself establish; should not be confused with, where nobody would confuse them (mid-2026 models) → what it is and what it shows
