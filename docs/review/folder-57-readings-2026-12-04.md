# Readings of folder 57 to check on the facsimile (2026-12-04)

Folder 57, pp. 43–49 (batch 03), 98–99 (batch 05), 226–228 (batch 12), 247–259 (batch 13) and 261–271 (batch 14): the questions that the machine revision pass of 4 December 2026 for #145 left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/57.md`.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
The questions of the pass of 28 November 2026 (p. 42, batch 03) are in `folder-57-readings-2026-11-28.md` and are not repeated here.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-57-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/57/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. Pp. 43–49, rigid groups and the rigidity theorem

- [ ] 57 p43 batch-03:81 | reading | second Proposition, the word inserted after « le morphisme G →n G est » | « non ramifié » (flagged), as in the Lemma of p. 44 | « surjectif » (the earlier reading) | P2
- [ ] 57 p45 batch-03:136 | reading | Théorème de rigidité, the small light word inserted after « G un schéma en groupes » | « comm. » (flagged), which the finding and the edition take as the hypothesis G commutative | another word, the theorem then stated for any G of finite type | P1
- [ ] 57 p46-47 batch-03:156 | reading | Cor. 2 (i) « les fibres de S′ → S sont … connexes », and the same abbreviation on p. 47, line 186 | « géom. » (flagged in both places) | « absol. » (absolument connexes, the same meaning) | P3
- [ ] 57 p49 batch-03:214a | reading | Cor. 4, the two words after « morphisme de préschémas » | « loc. noeth. » (flagged) | « absol. connexes » | P2
- [ ] 57 p49 batch-03:214b | reading | Cor. 4, « On suppose que f est fid. plat et de type fini, … que S′ et S sont des spectres de corps » | « ou » (flagged) | « et » (the earlier reading) | P2

## 2. Pp. 98–99, the generic hyperplane section

- [ ] 57 p98 batch-05:307 | reading | Theorem, the condition on G after « affine » | « sans composantes 𝐆_m » | « sans composantes conn. » (the earlier reading) | P1
- [ ] 57 p98 batch-05:335 | reading | last line, after « au cas des cor. 3 et 4. » | « En car. p = 0, » (« En » flagged), characteristic 0 left to the specialisation argument of p. 99 | « En car. p > 0, » (the earlier reading) | P2
- [ ] 57 p99 batch-05:358 | reading | after « les deux flèches écrites sont injectives [ » | « les noyaux s'identifiant, soit aux diviseurs additifs … » (flagged) | « correspondant aux éléments à dérivées nulles, soit aux diviseurs relatifs … » (the earlier reading) | P2

## 3. Pp. 226–271, the analytic Picard group and its completion

- [ ] 57 p228 batch-12:226 | reading | Theorem (iii), « supp R¹f_*(O_X^*) ⊂ (y) »: the overtyped asterisk | cancelled, O_X, as the « i.e. H¹(X, O_X) » and (iii) of p. 226 want | kept, O_X^* | P2
- [ ] 57 p261 batch-14:26 | reading | first line, « Démonstration … dans le cas algébrique … RR analytique » | « calquée sur celle qui sont dans le cas algébrique n'utilisant … RR analytique » (flagged) | « algébrique … sans outils de RR analytique » (the earlier reading) | P3
- [ ] 57 p265 batch-14:77 | reading | proof of Cor. 2.2, the two words inserted above « module » (for 𝓔 on X̂ and for L on X) | « inv. » in both places | « ample » (the earlier reading) | P2
- [ ] 57 p267 batch-14:86 | reading | Cor. 2.4, the words after « Soit A » | « comme ci-dessus » (flagged), with no « normale » on the page | « une algèbre analytique … normale » (the earlier reading) | P2
