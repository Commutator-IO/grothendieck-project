# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/polytopes/article.tex` (draft, not posted).

## Point 3: claims → theorems → Lean
- Every theorem has Lean names in §7, and all 30 exist. Theorem 3.2(3) is `orderOf_rho_eq_iff`, over a field of characteristic 0.
- **B (points 3 and 8)**: the abstract said « All statements are formalised in Lean » and stated the automorphism group as the group scheme 𝔾ₘ × 𝒰_ρ. Theorem 4.3 is proved on points only. §7 lists as not proved the normal form, the criterion for arbitrary p in positive characteristic, and the scheme 𝒰_ρ. Fixed in PR #291: the abstract now speaks of « on points » and names what is not formalised.

## Point 4: reductions in prose
« likewise » (l. 385, the hemi-icosahedron): checked. No other hit.

## Point 5: adversarial pass
- Theorem 3.1(3) recomputed: the iterates of s_k, and the orders 3, 4, 5 exactly over every nonzero ring. Correct.
- Theorem 3.2(2)–(3): the degree argument T = cΦ_p, and the simple roots in characteristic 0. Correct.
- No counterexample found.

## Compared with existing reviews
`peer-review-2026-11-07.md` fixed the smoothness statement. It did not flag the « All statements » sentence.
