# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/surf/article.tex` (draft, 15 December 2026, not posted).

## Point 3: claims → theorems → Lean
- Propositions 3.1 and 3.2 → `eq_zero_of_even`, `pow_zsmul_eq_zero_of_even`, `eq_zero_of_comp_of_even` and `dvd_forall_pow_mul_sub_one_iff`. All exist. Nothing on abelian schemes is formalised, and the article says so.
- The argument of §4, the conjecture and Corollary 5.2: not formalised, and not checked by a specialist. The article says so.

## Point 4: reductions in prose
No hit. Two implicit reductions:
- §4 « suppose first that L is relatively ample of index 0 », with the reduction listed in the Remark as a point to check.
- Corollary 5.2 applied the conjecture to δ_a, δ_b, which for every D are indefinite or one of them is negative. No a ∈ 𝒪_D has a and 1 − a both totally positive, since a − a′ ∈ ℤ√D.

## Point 5: adversarial pass
- **B**: the conjecture and the abstract were stated for every δ with χ(δ) even, χ = 0 included. §4 needs χ ≠ 0 and starts from an ample L, and Problem p:surf states it for polarisations only.
  - Fixed in PR #291: the conjecture and the abstract now say « polarisation ».
  - The proof of Corollary 5.2 now replaces a by a − 2m, so that −δ_a and δ_b are polarisations and c_{δ_a} = −c_{−δ_a}.
  - note-fr is updated the same way.
- **B (point 8)**: the abstract's « A consequence is that … Pic¹_C is trivial » read as a theorem, and the Built card had « Consequence: ». Both are now conditional on the argument (PR #291).
- **A (point 6)**: the findings row of folder 59 (`src/content/findings.ts`, read 23 November) records that, over a field of characteristic ≠ 2, the statement follows from Poonen–Rains, Prop. 3.6(f), plus a two-line step done in a machine pass (χ even ⇒ rank δ(A[2]) ≤ 4). Laga (2025) states the polarised case. The draft of 15 December and Problem p:surf both said no criterion beyond Poonen–Stoll was found, and the draft proposes a test over ℚ that, if the route holds, cannot fail.
  - PR #291 adds a dated note to the draft and a sentence to Problem p:surf, both flagging the unchecked step, and updates the card.
  - **Left to the author**: rewrite the draft around this, or check Poonen–Rains and the step. What remains open would be the statement over a base and in characteristic 2.

## Compared with existing reviews
There are no review files for surf.
