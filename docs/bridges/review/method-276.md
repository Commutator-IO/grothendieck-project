# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Articles: `docs/bridges/article.tex` (the generator; English `en/`, French `fr/`) and `docs/bridges/notes.tex` (the companion on Grothendieck's notes). Drafts, not posted. Lean in lean-pool (`LeanPool/ToposTheoreticBridges`) and in `lean/bridges`.

## Point 3: claims → theorems → Lean
`node scripts/check-lean-names.mjs docs/bridges/en/*.tex docs/bridges/fr/*.tex` finds every Lean name. The one exception, `n_results`, is an API field and not a Lean name.

## Point 4: reductions in prose
No hit in the English or French sources.

## Point 5: adversarial pass (on the abstract's numbered outputs)
- (1) Quiver representations are De Morgan iff every vertex has at most one outgoing arrow. Re-derived: in a free category, two paths from a vertex have a common extension iff one is a prefix of the other. Correct.
- (2) Automata are De Morgan iff |Σ| ≤ 1. Correct: the free monoid is Ore iff it is commutative.
- (4) The case n = 1 re-derived: three topologies on ℕ, so 2¹ + 1 subtopoi. Consistent.
- (8) There are 2^{ω(n)} idempotents in (ℤ/n, ·), pairwise non-isomorphic since the monoid is commutative. Correct. The Dedekind count is not re-derived.
- (9) Correct: a compact metrisable extremally disconnected space is finite.
- The homotopical arch: « Ore ⇒ not a weak test category ». Its contrapositive, that Δ is not Ore, is checked directly.
- No overstatement found. The abstract's novelty sentences are hedged (« we did not locate in print »).

## Compared with existing reviews
There are no review files. The novelty filter is in `en/app-novelty.tex`.
