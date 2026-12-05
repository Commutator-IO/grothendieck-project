# Readings of folder 72 to check on the facsimile (2026-12-04)

Folder 72, p. 37 (batch 02), p. 80 (batch 04), pp. 82, 87, 88, 91, 93, 97, 100 (batch 05) and pp. 101–105 (batch 06): the questions that the machine revision pass of 4 December 2026 for #145 (eighth round) left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/72.md`.
The older file `folder-72-readings-2026-11-28.md` covers pp. 38, 79 and 96; no question of it is repeated here.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-72-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/72/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. Pp. 91–93 and 101–102, the places a finding or a Lean card rests on

- [ ] 72 p91,93 batch-05:594 | reading | the box of p. 93 (and the parenthesis after « λ_{i,i+2} = … = λ_{i,n+1} » on p. 91, line 543), the coefficient of s′_{i+2} + … + s′_{n+1} in a′_i | « 1 + α_i » (the « 1 + » flagged), which agrees with the matrix entry 1 + α_i − λ_i | « α_i » alone, the « 1 + » being a struck first attempt | P1
- [ ] 72 p101 batch-06:108 | reading | the restriction of (a′_i, a′_{i+1}) used for the surjectivity in the proof of (24) | « k a_{i−1} ⊕ k a_i » (flagged), with ⟨a_{i−1}, a′_i⟩ in the matrix and the determinant | « k a_{i+1} ⊕ k a_i », with ⟨a_{i+1}, a′_i⟩ (the earlier reading) | P0
- [ ] 72 p102 batch-06:120 | reading | Remarque, (9′) | « (s_i) for 0 ≤ i ≤ n+1 forment une base de E » (the letter flagged) | « (a_i) for 0 ≤ i ≤ n+1 forment une base de E » | P1

## 2. Pp. 80 and 82, invariant subspaces

- [ ] 72 p80 batch-04:925 | reading | corollary (c), the « Il faut et s. » line | « β_i ≠ 0, 0 < i < n−1 » (flagged) | « β_i ≠ 0, 0 ≤ i < n−1 » (the earlier reading) | P2
- [ ] 72 p82 batch-05:133 | reading | first word of the page, completing « Ces sous- » at the foot of p. 80 | « espaces » (flagged) | another word | P3

## 3. Pp. 87–88, the torsor of flags

- [ ] 72 p87 batch-05:441 | reading | B), the parenthesis after « il existe loc. » | « (Zar.) » (flagged) | another abbreviation | P3
- [ ] 72 p88 batch-05:461 | reading | D), the words written over « (c)·(d) » and over the first Δ₀ | « id sur » (over Δ₀ flagged), as in the Scholie | « rel. sur » (the earlier reading) | P2

## 4. Pp. 97 and 100, the Corollaries

- [ ] 72 p97 batch-05:778 | reading | last line, the insertion over « (Si n ≥ 1 » | « i.e. n ≠ 0 » (the ≠ flagged) | « i.e. n ≥ 0 » | P2
- [ ] 72 p100 batch-05:858 | reading | head of Corollaire 2, the parenthesis after « Sous les conditions du [struck]) » | « (équivalentes à les conditions du Th. + 2° corollaire) » (« équivalentes à » flagged) | « (reformulation des conditions du Th. 1 2° corollaire) » | P2

## 5. P. 37, and the letter of pp. 101–105

- [ ] 72 p37 batch-02:605 | reading | « hyperpolyèdre régulier (conv.) pseudo-sphérique … de dim. n », the inserted « (conv.) » | attached after « régulier » | attached after « de dim. » by the long stroke (« de dim. (conv.) n ») | P3
- [ ] 72 p101-105 batch-06:137 | reading | the letter of the pseudo-reflections, « z_i = id + a′_i ⊗ a_i » on p. 102 and throughout batch 06 | z_i | τ_i, his letter for the same pseudo-reflections on pp. 96–100 | P3
