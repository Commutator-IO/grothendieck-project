# Readings of folder 123 to check on the facsimile (2026-12-04)

Folder 123, pp. 11, 12 and 13 (batch 01) and pp. 28, 30 and 34 (batch 02): the questions that the machine revision pass of 4 December 2026 for #145 left to a reader.
That pass read the pages again on the facsimile and was not checked by a reader; its record is `docs/review/revision-145/123.md`.
Each bullet is one place where the transcription now has one reading and the facsimile decides between it and another; nothing here has been checked by a person.
The older file `folder-123-readings-2026-11-24.md` covers p. 10 (batch 01); none of its questions is repeated here.
Same format as `folder-149-readings-2026-11-11.md`; `scripts/review-queue.mjs` reads every file named
`folder-<cote>-readings-<date>.md`, one item per open box, with the id `reading-123-<batch>-<line>`.

`- [ ] <cote> p<pages> batch-<NN>:<line> | reading | <where> | <our reading> | <alternative reading> | P<n>`

`<line>` is the line of `transcripts/123/batch-<NN>.fr.tex` on 4 December 2026 (a letter after the number tells apart two questions on one line).
Tick a box when its answer is applied; the transcription then gains a `% Revised` line naming the issue that carried the answer.

## 1. P. 11, the Lemme and its proof

- [ ] 123 p11 batch-01:634 | reading | Lemme, last term of the statement Pic(B) = Pic(B^reg) = Pic(T) = … | « H¹(k, M̲) » (a k gone over in thick ink, M underlined) | « H¹(Γ, M) » (the earlier reading) | P3
- [ ] 123 p11 batch-01:668 | reading | « la fibre générique de 𝔅 sur D (S …) » | « irréd. » (flagged) | « réduit » (the earlier reading) | P2
- [ ] 123 p11 batch-01:671 | reading | « car 𝔅 a une section sur D (la section …) » | « nulle » (flagged) | « unité » (the earlier reading) | P3

## 2. P. 12, Remarques a) to c)

- [ ] 123 p12 batch-01:703 | reading | a), « Si S est régulier, on peut mettre un … à droite » | « zéro » (flagged) | « une flèche » (the earlier reading) | P3
- [ ] 123 p12 batch-01:722 | reading | the insertion « et H¹(ξ, M) = 0 (p. ex. T non tordu) » in the interline between b) and c) | attached by a brace to « c) Supposons S normal », a hypothesis of c) | the end of b), which would put the condition on the injectivity and the ampleness criterion without normality (the earlier text) | P1

## 3. P. 13, the conclusion

- [ ] 123 p13 batch-01:788 | reading | « Cela montre qu'on … trouver une résolution X̃ de f », the two small words after « qu'on » | « ne peut » (flagged) | « ne peut pas », or « peut » (which would invert the conclusion the finding quotes) | P1

## 4. P. 28, the extensions induced by μ and 𝔷

- [ ] 123 p28 batch-02:397 | reading | « les deux extensions induites … par 𝔷 … dans W′ et dans W » | « sont contenues respectivement » (flagged) | « se réalisent canoniquement » (the earlier reading) | P3

## 5. P. 30, T ∩ T′ = 0 and the « À prouver »

- [ ] 123 p30 batch-02:444 | reading | « Car tout élément de T qui … D est l'élément neutre », under T ∩ T′ = 0 | « centralise » (a c and two ascenders; the reason for T ∩ T′ = 0 that the finding and the Lean card now cite) | « normalise » (the earlier reading, which contradicts the foot of the page) | P2
- [ ] 123 p30 batch-02:456 | reading | « À prouver … i.e. hψ (…, au choix, les hα_i) sont … à coeff. entiers … α_i + ψ » | « sont comb. lin. à coeff. entiers des éléments α_i + ψ » (flagged; a sketch of T ∩ N(D) = μ_h by a lattice index) | « sont complétées à coeff. entiers définissant α_i + ψ » (the earlier reading) | P2

## 6. P. 34, the scheme of classes and the outer automorphisms

- [ ] 123 p34 batch-02:594 | reading | « Il … à une représentation du groupe E des automorphismes extérieurs » | « Il est associé à » (flagged) | « Il revient au même : » (the earlier reading) | P3
- [ ] 123 p34 batch-02:631 | reading | the last lines, in brown ink, after « donc en fait, » | « ou bien l'opération de E est triviale, ou elle se fait pour un autre cas » (small words flagged) | « à travers l'opération sur … . Si E est trivial, on a à faire pour un autre cas » (the earlier reading) | P2
