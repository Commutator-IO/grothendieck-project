# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/moduli/article.tex` (draft, not posted).

## Point 3: claims → theorems → Lean
- §6 maps every theorem to Lean names, and all 97 exist.
- What is not proved is listed in §6: the global form on schemes, the non-split χ-extensions, S̃ as a quotient, and the moduli statements.

## Point 4: reductions in prose
- **B**: Theorem 4.1(1) said « g² is scalar iff t = 0, that is, α = −2 ». α = −2 is t² = 0, which is not t = 0 over a non-reduced ring. Counterexample: over ℤ[ε]/(ε²), g = (ε 1; −1 0) has det 1, α = −2, and g² = εg − 1 is not scalar.
- The Lean (`isScalar_pow_iff`) never claimed the equivalence.
- Fixed in PR #291, in the article and in note-fr l. 263. The figure of note-fr, over ℂ, is unaffected.

## Point 5: adversarial pass
- Theorem 4.1(2): order 4 and order 6 at every point. Re-derived, including why g³, g⁵ cannot be scalar. Correct.
- The fixer theorem (folder 64, p. 48: 5(a − 1) = 0): correct.
- Theorem 3.1(2): the argument ±D² = Q¹⁶ checked through the Kronecker square of the trace form. Correct.
- No counterexample to the other statements.

## Compared with existing reviews
`peer-review-2026-11-07.md` does not mention the non-reduced case.
