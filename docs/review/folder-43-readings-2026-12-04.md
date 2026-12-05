# Readings of folder 43 to check on the facsimile (2026-12-04)

Folder 43, pp. 74 (batch 04), 166, 167 and 169 (batch 09): the questions that the machine revision pass of 4 December 2026 for #145 left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/43.md` (section « Eighth round, 4 December 2026 »).
The questions of the earlier sittings are in `folder-43-readings-2026-11-24.md` (pp. 70 and 166) and `folder-43-readings-2026-11-27.md` (p. 72), which this file does not replace. The question on p. 166, margin condition 2°, is already open in the file of 24 November (its line is now 343): the pass of 4 December reads the four words there « provient d'un hom. » (flagged), and it is not repeated here.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-43-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading>`

`<line>` is the line of `transcripts/43/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. P. 74, the oblique margin notes

- [ ] 43 p74 batch-04:965 | reading | first margin note, top left, after « Le foncteur … en G est représentable, vrai … » | « fait pour H^j_A(G) = 0 si j < i lorsque A est régulier » | « fait pour H^i_A(G) = 0 si A est régulier, bon pour … » (earlier reading) | P2
- [ ] 43 p74 batch-04:968 | reading | second margin note, the underlined word after « proalgébriques » | « Tous les J_{A/k} sont des proalgébriques [short underlined word, illegible] sur k » | « Tout le … est des J_{A/k} proalgébriques commutatifs sur k » (earlier reading) | P3

## 2. P. 166, the lemma

- [ ] 43 p166 batch-09:369 | reading | the primitivity relation, first term | « π*(ξ) » | « μ*(ξ) » (earlier reading) | P3

## 3. P. 167, the circled insertion

- [ ] 43 p167 batch-09:425 | reading | circled insertion after « Il y a … multiplications possibles dans E », the second Hom | « Hom(G × G, Γ) ≃ Hom(S, Γ) ? » | « Hom(G × G, Γ) ≃ Hom(G, Γ) ? » (earlier reading) | P2

## 4. P. 169

- [ ] 43 p169 batch-09:481 | reading | second paragraph, after « une extension de G par Γ » | « n'a pas d'autom. non triviaux, on peut appliquer à Ext¹ … on obtient un foncteur en S' » | « … par la méthode …, en appliquant à Ext¹ … on obtient une fonction en S' » (earlier reading) | P2
- [ ] 43 p169 batch-09:506 | reading | last line, what the functor Ext¹(G_a, Z/pZ) is representable among | « préschémas parfaits » (present since the machine look of 2026-12-05: one word, no hyphen and no round o, two accents) | « pro-schémas parfaits » (the reading until then) | P1
- [ ] 43 p169 batch-09:509 | reading | oblique margin note facing the formula, the reference | « cf exposé Groth. au Séminaire Chevalley sur les groupes algébriques I (Exposé 7) » | « cf exposé Groth. … sur les isogénies (Exposé 7) » (earlier reading) | P2
