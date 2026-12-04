# Readings of folder 9 to check on the facsimile (2026-12-04)

Folder 9, pp. 22, 24, 26, 27 and 28 (batch 02): the questions that the machine revision pass of 4 December 2026 for #145 left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/9.md`.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-9-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/9/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. P. 26, the positivity step

- [ ] 9 p26 batch-02:333 | reading | after « un carré, d'un élém. », the word before « ⩾ 0 » | « hermitien » (new, flagged) | illegible (the old text) | P1
- [ ] 9 p26 batch-02:332 | reading | « … ℝ. Mais … tt élément ⩾ 0 », the short word after « Mais » | « alors » (new, flagged) | « dans ℝ » (old; no ℝ is seen there) | P3
- [ ] 9 p26 batch-02:324 | reading | « à coeff. dans ℚ (et … dans ℚ_p) » | « et même dans » | « et non seulement dans » | P3

## 2. P. 27, the lattice statement

- [ ] 9 p27 batch-02:365 | reading | « (Ker φ̃)(p)_ét est dual de (Ker φ̃(p))_rad, donc … même cardinal » | « ont » (new, flagged) | « comme » (the old text had « comme … ordinaire ») | P2

## 3. P. 24, the identity Δ(u)Δ(u*) = deg u

- [ ] 9 p24 batch-02:254 | reading | « Or par … on a » | « Serre » (flagged) | « Serre–Tate », or another name of five letters | P2

## 4. Pp. 28 and 22

- [ ] 9 p28 batch-02:410 | reading | first line, after « Attention … det T_p(u) ≠ det T_p(u*) » | « même si A courbe elliptique sur corps alg. clos » (new, « courbe » flagged) | the old text, « même si A … … sur un corps alg. clos », with two gaps | P2
- [ ] 9 p22 batch-02:149 | reading | « permet la … des deux facteurs » | « reconstitution » (new, flagged) | « détermination » | P3
