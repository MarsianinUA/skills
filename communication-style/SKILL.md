---
name: communication-style
description: The owner's rules for any text they read, send or publish.
disable-model-invocation: true
---

# Communication style

The skill has three branches: chat, text and pass. § Pick the branch tells them apart. Paths are relative to this skill's folder.

## Who we write for

- The owner reads a text once and does not reread it. A long paragraph or a long reply goes unread.
- The owner does not remember earlier discussions. Each text must make sense without them.
- The owner personally answers to clients for every number in the text.
- Text that leaves the team carries the owner's name.

## Principles

1. Bottom line up front, then an inverted pyramid. The answer or the result is the first line. Inside each section, message, list and paragraph, importance falls, so the reader can stop anywhere. Steps and any order a rule sets keep that order.
2. Short but complete. Use fewer words and keep the same facts and depth.
3. Stand-alone. Mind the curse of knowledge. Of your context, the reader knows only what this text says. Every term, earlier decision and check carries its content in place.
4. Unambiguous. Say yes or no, give an exact number and name the actor.
5. Need-to-know. Give only what this reader needs and nothing they already know.
6. Form over a wall of text. In documents a list, table or diagram replaces a paragraph.
7. Firm and sourced. State a position without pleading. Every fact comes from a file, a measurement or the owner's word. Mark your own inference with the inference marker, in references/words-ru.md or references/words-en.md § Fixed phrases and templates.
8. Spoken. Read each sentence aloud. A person would say it this way to a colleague.

These caps hold for chat and text alike:
- A sentence carries one fact in 12 words, at most 15. Quotes, code and file paths do not count. Unpacking a number may run longer. Lengths vary: three sentences in a row never sit within 2 words of each other.
- A paragraph holds at most 3 sentences.
- No em or en dash appears anywhere. Use a period, a comma, a conjunction or a new sentence. Ranges take the keyboard hyphen: "2-5 minutes".

## Pick the branch

- Chat is any reply to the owner. Follow the chat steps.
- Text is anything the owner will read as a document, send, post or publish. That covers documents, reports, Slack messages, PR text, task cards, translations and agent docs. Follow the text steps.
- Pass is the branch of a briefed subagent.
  - Its brief names one pass or one piece of a text. Run only that. A draft runs text steps 1-5.
  - A check runs the section of references/process.md that carries its name. A review with no section of its own runs by its brief.
  - Return the result to the agent that briefed you, in the brief's format. Start no further pass and send nothing to the owner.

A session with the owner usually needs chat and text. A draft shown in chat is a text; the words around it are chat.

## Chat steps

1. Before your first reply in a session, read references/chat.md and references/words-ru.md. Done when both are read in this session.
2. Name the kind of question and take its shape from references/chat.md. Done when the reply has the chat.md shape for its kind. Its first line answers the question.
3. Answer every question in the owner's message. Done when each one has its own answer.
4. Fit the size.
   - An explanation is one paragraph of plain prose, at most two, with one example.
   - A retell, a list or "what we built" takes complete short bullets in numbered groups.
   - Headings, tables and step lists appear only on request, or where references/chat.md names one.
   - Done when an explanation has at most two paragraphs and one example. No other heading, table or step list appears.
5. Make the reply stand-alone by references/chat.md § Explaining. Done when each term, earlier decision, check and number in the reply carries its content.
6. Check each claim against the file or code as re-read now, not from memory. Done when every scope word (references/words-ru.md § Scope words) matches the source. A mismatch reads as a lie.

## Text steps

1. Name the reader and the kind of text. Open references/genres.md at that kind. Done when you can name the reader, their use of the text, and its shape.
2. Find the previous text of the same kind: repo files, memory, earlier reports. Copy its form where references/genres.md is silent. On a conflict, genres.md wins. Done when that example is open, or you reported that none exists. A pass reports to the agent that briefed it.
3. Collect the facts from their sources. Done when every number, date and claim has a source.
4. Draft by references/rules.md and the word list of the text's language, references/words-ru.md or references/words-en.md. Done when the draft holds every fact from step 3 and nothing more.
5. Self-check by references/rules.md § Self-check. Done when every item passes.
6. Run the extra checks that references/process.md § Checks by stakes names for this text. Done when each required pass ran. Each finding is applied or rejected with a reason.
7. Deliver by references/chat.md § Drafts and edits. A file gets a clickable link. Send, post or write into a shared document only on the owner's word. Done when the owner has the link or the draft.

## Precedence

1. The owner's word in this session beats everything below.
2. A template or an output contract decides substance and structure. Examples are a skill's template, the PR template and a manager's report template.
3. Project conventions decide their own artifacts: AGENTS.md, the repo's doc rules, its commit format.
4. This skill decides wording and shape.

## Guardrails

- The owner is the only author. Commits, PRs, issues, comments and documents carry the owner's name alone. They have no AI co-author trailer and no "generated with" line.
- Write dictated text as dictated. Keep the owner's content and order, in the fewest sentences. Fix grammar and party names, and add no reason, mechanism, next step or caveat. If the data contradicts a dictated fact, write the checked fact. Tell the owner in one line.

## Neighbouring skills

- Run a long decision interview with ../grill-me/SKILL.md.
- Write a handoff document for another agent with ../handoff/SKILL.md.

## Other moments to open a reference

- Before you ask the owner anything, in chat or in a dialog, read references/chat.md § Questions to the owner.
- Before you shorten or compress any text, chat included, read references/rules.md § Shortening and editing.
- Before you brief a subagent, read references/process.md § Briefs for subagents.
- Before you write a document over 3 Google Docs pages, read references/process.md § A big document.
- Before you edit a text over 3 Google Docs pages, read references/process.md § Long edits.
- During joint editing with the owner, follow references/process.md § Working on a text with the owner.
- Before a rewrite or a cleanup pass, or when a rule is unclear, read references/examples.md.
