# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/picard/article.tex` (draft, 14 December 2026, not posted).

## Point 3: claims → theorems → Lean
- Nothing is formalised. Proposition 2.1 assumes the identification of Picard stacks with stable 1-types. Proposition 3.2 assumes β = e and e² = 0.
- **B (points 3 and 8)**: the abstract said « we deduce that Ext¹ = Ext² = 0 and Ext³ ≅ ℤ/2, so the obstruction group is not zero », with no hypothesis, and §3 said « So the universal obstruction group is not zero ». Both rest on Proposition 3.2. Fixed in PR #291.

## Point 4: reductions in prose
No hit.

## Point 5: adversarial pass
- The long exact sequence of Proposition 3.2 re-derived. Ext³_{FunZ}(I, I) is the kernel of ·β on Ext²_{Fun}(I, I) = 𝔽e, so it is 𝔽 as soon as β = 0 or e² = 0. Non-vanishing therefore needs only e² = 0. Remark added in PR #291.
- If β = e and e² ≠ 0, all the groups vanish, which is the 1974 claim. The hypothesis e² = 0, which holds if the Yoneda algebra is a divided power algebra, is what decides.
- **A (point 6)**: the problems article (revision of 20 December) records the negative answer announced by Alderliefste (AI-produced, checked by no person): a flat ℤ/4-lift is forced, and the universal sheaf has none. It says the edition checked these steps. The draft of 14 December said only « Conjecture … is open ». PR #291 adds a dated note, with the reference hexagon:2612.04459v2, and updates the card. The conjecture on κ_I itself stays open.

## Compared with existing reviews
There are no review files for picard.
