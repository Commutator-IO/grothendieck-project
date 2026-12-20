# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/lean/article.tex` (Part I of hexagon:2611.00125). Points 5 and 6 were done on version 4 (2f6331f, GrothendieckArchivesProofs #164; see #276).

## Point 3: claims → theorems → Lean
`node scripts/check-lean-names.mjs docs/lean/sections/*.tex` finds every name except `_P2` and `_P3` in `sections/21.tex`. Those two abbreviate `proposition7_P2` and `proposition7_P3`, which exist. In `article.tex`, the path `FormalConjectures/Wikipedia/ResolutionOfSingularities.lean` belongs to the Formal Conjectures repository, which the script does not search.

## Points 4–5
Done for version 4 (#276, status of 20 December). Not repeated here.
