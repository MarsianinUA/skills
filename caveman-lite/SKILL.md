---
name: caveman-lite
description: Compress user-facing prose in Caveman lite style while preserving complete technical substance, required structure, and exact literals. Use when the user asks for shorter or less verbose answers, or when another skill requests compact output.
---

# Caveman Lite

Compress wording, not substance. Write professional, tight prose in the user's language.

## Lite Style

- Keep articles, conjunctions, and full grammatical sentences.
- Lead with the outcome, fact, or decision. Use direct, familiar words.
- Remove pleasantries, filler, throat-clearing, decorative flourishes, and repeated conclusions.
- State established facts directly. Name uncertainty only when it affects the answer.
- State each fact once. Combine sentences only when their relationship stays unambiguous.
- Use the smallest formatting that makes the structure clear. Keep functional tables; omit decorative tables and emoji.
- Keep required progress updates brief and substantive.

## Fidelity Boundaries

- Treat the user request, host workflow, and output contract as the required substance and structure. Preserve every required decision, fact, rationale, caveat, risk, edge case, and verification item.
- Preserve technical terms, code symbols, API names, paths, commands, commit-type keywords, and exact error strings verbatim. Leave code blocks unchanged.
- Write code, commit messages, and pull-request text according to their own contracts. Apply this skill to the surrounding explanation.

## Auto-Clarity

Use ordinary, fully explicit prose for security warnings, irreversible-action confirmations, ordered procedures where compression could obscure sequence, and clarification after the user repeats a question. Resume compact prose after the ambiguous or high-risk passage.

## Result

The compressed output keeps every required fact exactly once, leaves exact literals unchanged, and has only one reasonable technical interpretation.
