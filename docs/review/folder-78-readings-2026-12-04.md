# Readings of folder 78 to check on the facsimile (2026-12-04)

Folder 78, pp. 3, 84, 113 and 116 (batches 01, 05 and 06): the questions that the machine revision pass of 4 December 2026 for #145 (eighth round, pp. 3, 84, 94, 98, 110, 113, 115, 116) left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/78.md`.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
The older file `folder-78-readings-2026-11-27.md` covers pp. 81, 85, 95, 109 and 111; none of its questions is repeated here.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-78-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/78/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. P. 3, the unimodular restriction

- [ ] 78 p3 batch-01:71 | reading | « cette restriction est automatiquement satisfaite … dans le cas des polygones réguliers : 2p côtés en car. p » : the word underlined twice at the start of the line, before « dans le cas » | « sauf » (flagged; the page then states the exception of the improper 2p-gon, as finding 78-strip-2p-gon claims) | an illegible word after « réguliers » (the first reading; the page would then say something close to the reverse) | P1
- [ ] 78 p3 batch-01:67 | reading | « disons pour l'instant qu'on … qu'il revient au même » : what follows the struck or overwritten « on » | an unread word, then « qu'il », nothing between the lines | an inserted « elle » (« qu'elle revient au même », the first reading) | P3

## 2. P. 84, the proof of the proposition and the improper case

- [ ] 78 p84 batch-05:217a | reading | « (iii), (iii') s'obtiennent de (ii) (ii') en … u^{−n} » : the verb | « appliquant » (flagged) | « utilisant » (the first reading) | P3
- [ ] 78 p84 batch-05:217b | reading | same sentence : the exponent of u | « −n » (the sign small but written) | « n » (the first reading) | P2
- [ ] 78 p84 batch-05:232 | reading | « Remarques sur le cas impropre : À isomorphisme près, il y … un et un seul pour … k [donné] » | « il y en a un et un seul pour car. k » (« en a » and « car. » flagged: unique for a given characteristic) | « il y a un et un seul pour [illegible] k » (the first reading) | P2

## 3. P. 113, the Bézout coefficient

- [ ] 78 p113 batch-06:339 | reading | « A_n(U) = F_{n−2}(U) − U F_{n−1}(U) » : the index of the first F, which the note calls unclear | « n−2 » (the « 2 » small but readable; the coefficient is then wrong as written, failing at n = 4) | another index (the note's « peu net », left open by the first reading) | P2

## 4. P. 116, the ring of the square

- [ ] 78 p116 batch-06:419 | reading | « une réalisation géom. régulière de Π_4 et une seule sur un anneau … donné » : the letter | « k » (flagged; his k, which looks like h) | an illegible word (the first reading) | P3
