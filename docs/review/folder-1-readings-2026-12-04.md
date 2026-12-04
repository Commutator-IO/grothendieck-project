# Readings of folder 1 to check on the facsimile (2026-12-04)

Folder 1, pp. 126, 133, 138 and 139 (batch 07): the questions that the machine revision pass of 4 December 2026 for #145 (eighth round, pp. 126, 127, 128, 130–139) left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/1.md`.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
No earlier readings file exists for folder 1; the questions of the pass of 14 November 2026 (pp. 124, 128–129, 136, 138, 143, 144, 146, 148) stay in the record. The 14 November question on p. 138 (« is there an r in the numerators? ») is answered by this round and is replaced by item 3 below.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-1-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/1/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. P. 126, the bound before formula (4)

- [ ] 1 p126 batch-07:237 | reading | statement of the theorem, « Si 0 < p ≤ … , alors l'expression S_p(A) = ‖A‖_p^p … satisfait à l'inégalité du triangle » | « ∞ », the same sign as in « ∞ ≥ p ≥ 1 » two lines above (a slip of the page, since (4) itself carries 0 < p ≤ 1) | « 1 », what (4) needs (the reading before this round, flagged) | P2

## 2. P. 133, the words before the two-factor inequality

- [ ] 1 p133 batch-07:368 | reading | line 2, before « ‖AB‖_{2^{n−1}} ≤ ‖A‖_{2^n} ‖B‖_{2^n} » | « soit, généralement » (« généralement » flagged) | « ou plus généralement » (the reading of 14 November 2026) | P3

## 3. P. 138, the homogeneity step

- [ ] 1 p138 batch-07:490 | reading | first formula, after A → λA, B → μB, the left side « (λμ)^r S_r(AB) » | a small r under a bar, a denominator: (λμ)^r / r · S_r(AB), as in the Inf below and as (14) gives | the bar an underline, no denominator (the reading before this round) | P2

## 4. P. 139, the word after « le minimum »

- [ ] 1 p139 batch-07:511 | reading | line 2, « d'où le minimum … ax = b^β a^{1−β} = a^α b^β » | « donc » (flagged; the shape of « donc » in « On trouve donc » on the next line) | « cherché » | P3
