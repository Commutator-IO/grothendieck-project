# An argument of folder 134-1 to check (2026-12-19, review page #35)

Folder 134-1, p. 5 (batch 01): the letter to Deligne of 27 August 1974, « tout hom. M → ₂N provient d'un champ de Picard convenable », with the obstruction in Ext³ said to vanish by a « universal » argument (Problem 10 of the problems note, hexagon:2611.00125v3, pp. 449–450).
The modernised reading (`transcripts/134-1/134-1.modern.tex`, the footnote on the « argument universel ») reconstructs the statement by hand for M free and passes to general M « par une résolution ». The problems note already doubts that step. A machine note of 19 December 2026 (Gemini 4 Neon, KokunoYumeto/grothendieck-montpellier-archive, `research/hua_open_problems/HUA-Q10`, checked by no person) claims four counterexamples, all with M not constant: the presheaf topos on {0, 𝔽₂, 𝔽₂²}, 𝐆_a on the big site of an affine 𝔽₂-scheme, BG for G = (ℤ/2)³ acting on 𝔽₂⁴, and a locally constant sheaf on (ℝP²)³. If it holds, the footnote of the reading is wrong past the free case.
`scripts/review-queue.mjs` reads every file named `folder-<cote>-readings-<date>.md`; the type « argument » puts the question to mathematicians.

`- [ ] <cote> p<pages> batch-<NN>:<line> | argument | <the step> | <what the edition uses> | <what would replace it> | P<n>`

## 1. The passage from M free to general M

- [ ] 134-1 p5 batch-01:167 | argument | the footnote of the reading on the « argument universel »: realise σ by hand on the split stack M × BN for M free (antisymmetric b with b(eᵢ, eᵢ) = q(eᵢ)), then « le cas général s'en déduit par une résolution »; is the passage to general M valid, or does the obstruction in Ext³(M, N) survive (HUA-Q10: an extension 0 → N/2N → E → ₂M → 0 with 2 = ι σ̄ π is necessary, and fails on the four examples)? | the reading's reconstruction (free case by hand, then a resolution) | the free and constant case only, with the obstruction non-zero in general, as HUA-Q10 claims and as Grothendieck's letter to Breen of 5 February 1975 allows | P0
