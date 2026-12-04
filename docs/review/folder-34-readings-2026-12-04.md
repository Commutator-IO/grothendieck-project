# Readings of folder 34 to check on the facsimile (2026-12-04)

Folder 34, pp. 153–155 (batch 08) and 175–180 (batch 09): the questions that the machine revision pass of 4 December 2026 for #145 left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/34.md`.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
The questions of the pass of 28 November 2026 (p. 167, batch 09) are in `folder-34-readings-2026-11-28.md` and are not repeated here.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-34-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/34/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. P. 154, Théorème 5.6 and Remarque 5.7 a)

- [ ] 34 p154 batch-08:662 | reading | Théorème 5.6, « est localement 1-asphérique pour 𝕃 … ℙ − {p} » : the sign | « = » (an equals sign with a small stroke under it) | « ≠ » (the earlier reading) | P1
- [ ] 34 p154 batch-08:652 | reading | « On sait que cette condition est vérifiée … intersections complètes de dim ≥ 3 en x » : the words « X(h) sont des », gone over with a thick stroke | kept, gone over only (flagged) | struck | P2
- [ ] 34 p154 batch-08:670 | reading | Remarque 5.7 a), first words | « Il semble qu'il devrait être possible » | « Je doute qu'il doive être possible » (the earlier reading) | P2
- [ ] 34 p154 batch-08:673 | reading | end of 5.7 a), « cela résulterait d'une … affirmative … SGA 1 XIV 6.3 » | « solution », « à » (both flagged) | « réponse » | P3

## 2. P. 153, Corollaire 5.4 and 5.5

- [ ] 34 p153 batch-08:594 | reading | Corollaire 5.4, the two vanishing intervals | first display « i ∉ [n−d+1, n+1] », second « i ∉ [n−d+1, n+d+1] » | the reverse (the earlier reading) | P1
- [ ] 34 p153 batch-08:593 | reading | Corollaire 5.4 and « En particulier, si d = 0 » : the Φ underlined twice (first and third display) and once (second and fourth) | two different objects | one object, the underlining not significant | P2
- [ ] 34 p153 batch-08:621 | reading | 5.5, the addition above « loc. 1-acyclique » | « pour 𝕃 » | « pour fixer les idées » (the earlier reading) | P2

## 3. Pp. 176–179, the proof of Théorème 1.4

- [ ] 34 p176 batch-09:359 | reading | the boxed note in the upper left corner, last line, « grâce à a), b) et … de Hensel » | « Lemme » (flagged) | another word | P3
- [ ] 34 p177 batch-09:376 | reading | « comme X…_ȳ est irréductible de dim ≥ 2 » : the exponent (1) | struck (X_ȳ) | live (X^(1)_ȳ, the earlier reading) | P2
- [ ] 34 p178 batch-09:385 | reading | head of § 3, « Nous allons … le lemme clef suivant » | « admettre pour l'instant » (verb flagged) | « d'abord prouver 1.4 en admettant » (the earlier reading) | P3
- [ ] 34 p178 batch-09:395 | reading | Lemme 3.1 (ii), « et les D_i de … nulles » | « car. génériques » (flagged) | « composantes » (the earlier reading) | P2
- [ ] 34 p179 batch-09:406 | reading | Remarque 3.2.1, « en prenant la limite des … de U induits par … », first word of the third line | « revêtements », gone over (flagged) | a struck word | P3
