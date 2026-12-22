# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/carbon/article.tex` (French; English abstract), a draft.

## Point 3: claims → theorems → Lean
The Lean statements are cited as `\lean{File}{name}`, and the checker reads both arguments. All 52 names exist in `lean/Carbon`. The one exception, `inference_geo`, is an API field and not a Lean name.

## Point 4: reductions in prose
No hit.

## Point 5: adversarial pass
The headline arithmetic was recomputed:
- 180 kg × 0.52/0.3 ≈ 312 kg, and 2.1 t × 0.52/0.4 ≈ 2.7 t.
- 180 kg / 9,414 pages ≈ 19 g per page, with a range of 2 to 220 g.
- A mean of 2.9 Wh against a 90th percentile of 2.7 Wh.

All consistent. No overstatement found beyond those already handled in `review/peer-review-2026-12-12.md`.
