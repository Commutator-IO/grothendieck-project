# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/rhm/article.tex` (hexagon:2612.00859v1), a history article in French. The author's pending choices are in `docs/rhm/hexagon-propositions.md`.

## Point 3: claims → theorems → Lean
- Appendix B has three statements, B.1 (folder 37), B.2 (folder 80) and B.3 (folder 118). Each cites its Lean file and names, and all 18 names exist: `Jn_spanRank`, `Mn_finitePresentation`, `no_finitePresentation_inducing`, `six_*`, `isWeq_*`, `g_not_imp_c`, `condition_c_iff_subsingleton` and the others.
- The numerical claims of the abstract match the body: 178 folders; 16,074 pages; 164 folders and 9,414 pages transcribed; 111 of 153 datings; 21 folders dated by hand (14 + 7, §4.1). They were not recomputed from the registry.

## Point 4: reductions in prose
Hits for « de même », « immédiat », « trivial ». Each one checked:
- l. 650, the case analysis for b and c: correct.
- l. 662, « la réciproque est immédiate »: an equivariant bijection is in 𝒲_A. Correct.
- The other hits are not mathematical.

## Point 5: adversarial pass
- **B.1** recomputed. The forms λ_i give EL = 1, so J_n needs n + 1 generators. Schanuel then bounds the generators of J_n by p + 1. Correct.
- **B.2** recomputed: the 20 determinants of the six lines. Exactly three concurrent triples ({AB, CA, a}, {AB, BC, b}, {BC, CA, c}); every 5-subset contains one; no two vertices cover the six lines. Correct.
- **B.3** (i) and (ii) re-derived in the truncated model. Correct. For groupoids, the truncated model is exact, since nerves of groupoids are 1-types.
- **C**: the abstract says the hand-dated folders are « presque toutes de 1981 à 1986 », while §4.1 says 17 of the 21. « dix-sept d'entre elles » would be exact. Left to the author.
- **C (cross-article)**: the abstract dates the fonds 1949–1991 and Table A.1 starts at 1953 (folder 1). The CICM article says the inventory dates the fonds 1953–1991. One of the two needs a source or an alignment. Left to the author.
- **Policy, for the author**: l. 245, l. 337 and l. 666 rest the confirmation of (g) ⇏ (c) on a MathOverflow answer (`cisinski2026mo`). The edition's rule now excludes MathOverflow citations, and item 4.e of `hexagon-propositions.md` already asks to re-read this reference. The mathematical claim does not need it: B.3 (ii) is proved here and in Lean (`g_not_imp_c`). Proposal: drop the citation and rest the claim on B.3. Not changed: the article is on Hexagon and the choice is the author's.
- No false statement found.

## Compared with existing reviews
`hexagon-propositions.md` (items 4.e, 4.g, 4.h) covers the MathOverflow citation and the novelty sentences. It does not cover the 1949/1953 mismatch or the « presque toutes ».
