# Method of #276, points 3–5 (20 December 2026)

Reviewer: Claude Opus 5.5, by machine, under the method of issue #276. Severity: A = a claim the article cannot support as it stands; B = an overstatement or missing hypothesis; C = wording or clarity. Point 3 was run with `node scripts/check-lean-names.mjs` against GrothendieckArchivesProofs `origin/main` (46bf140), lean-pool and Mathlib as pinned. Point 5 is an adversarial pass done before reading the article's own review files, which were compared afterwards.

Article: `docs/cicm/article.tex` (CICM submission).

## Point 3: claims → theorems → Lean
- Counts come from `fig-counts.tex`, frozen at c6590c3 and 25fa38f on 5 December. Lean names: all found. The exceptions, `leanchecker`, `lean4lean` and `Suggested.lean`, are tools and a Tau Ceti file, not GrothendieckArchivesProofs names.
- The claim « trivialising exponents for every n … modulo a dictionary » matches the tangent article and the findings. So does « already in print for n even » (Edidin–Hu).

## Point 4: reductions in prose
- « proved by the same argument » (l. 96, Kleiman 1968) is a comparison with print, not a step of proof.
- « well-known conjectures » (l. 106): fine.

## Point 5: adversarial pass
**C (cross-article)**: the abstract says the inventory dates the fonds « from 1953 to 1991 », while the RHM article says « écrites entre 1949 et 1991 ». See `docs/rhm/review/method-276.md`. No other issue found.
