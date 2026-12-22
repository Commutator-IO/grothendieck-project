# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/lemma9/article.tex` (hexagon:2612.02550v2). Posted on Hexagon; the second article of the Built page in posting order, after Part I.

## Point 3: claims → theorems → Lean
- Abstract « the relation holds exactly for p ∈ {0, 1} » → Proposition 1 → `rel14_iff_zero_or_one` (odd case `rel14_iff`, `rel14_unit_iff`, `dihedral_witness`; even case `rel14_iff_of_even`, `dihedral_witness_even`). All 13 names exist.
- « the two ranges do not contain each other » → §3, proved in prose, with explicit witnesses (p = −1, e). Not in Lean.
- The change of variables (§3) and the passage from F̂₂ to its finite quotients: not formalised, and the note says so (« Whose is what »).
- `Rel14` quantifies over finite groups in `Type`. That is enough, since a pair of elements of a finite group is the image of a continuous map from F̂₂.

## Point 4: reductions in prose
« trivially » twice (the relation for p = 0 and for p = 1): both immediate. No other hit.

## Point 5: adversarial pass
- Proposition 1 (a) and (b) recomputed in D_N: image r^{1−p} for p odd and r^{−p} for p even. Correct.
- §1 reduction (13) ↔ (14): even σ gives a cyclic rotation, odd σ the inverse for −p. Correct, and the page's order of factors is rightly said to be wrong for σ = 1.
- §3 witnesses: 1 − 2e has components 1 and −1, so it is a unit; e is even and not a unit. Correct.
- Remark: e acts as 0 on the 2-part and as 1 on the odd part of a nilpotent group, and as 4 in S₃, where the image is r^{−1} ≠ 1. Correct.
- **C**: in §3, « Lochak and Schneps exclude it (n = −e) » could be read as « outside their range », which is the opposite of the point being made. Reworded in PR #291. The parenthesis on p = 0 is reworded with it.
- **C**: the abstract said the Lean check covers odd p only, but `rel14_iff_zero_or_one` covers the even case too. The abstract now says so (PR #291).
- No counterexample found; the strongest statement (every p ∈ Ẑ) is proved.

## Compared with existing reviews
There are no review files for lemma9. The findings row of folder 145 already holds the range comparison. The note-fr already says « covers both ranges »; nothing to propagate.
