# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/dualities/article.tex` (draft, not posted). Lean in `lean/bridges/Bridges/Dualities/`.

## Point 3: claims → theorems → Lean
- The 23 names cited and the 7 file paths all exist, in this repository's `lean/` or in Mathlib as pinned. `birkhoffOrderIso_apply` is proved by `rfl` after `coe_injective`, which bears out « definitionally ».
- Not re-checked: the claim that `#print axioms densityOrderIso` gives only `propext` and `Quot.sound`. There is no Lean toolchain in this session. Run it before posting.

## Point 4: reductions in prose
No hit.

## Point 5: adversarial pass
The definitions of §2 and the registry table are consistent with the abstract. The rows marked « to do » are not claimed. No overstatement found.

## Compared with existing reviews
There are no review files.
