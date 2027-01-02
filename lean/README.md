# Lean

The Lean proofs of the Grothendieck fonds (the folders, the Buffalo lectures of 1973, the open
problems) and the vendored Stacks files now live in
**[Commutator-IO/GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)**.
Look there for them, their build and their CI.

The proofs of Daniel Quillen's notebooks now live in
**[Commutator-IO/QuillenArchivesProofs](https://github.com/Commutator-IO/QuillenArchivesProofs)**
(moved on 6 December 2026), in topic directories.

Two libraries stay in this repository: `Bourbaki/` (the rédactions of the Bourbaki archive) and
`Carbon/` (the results cited by the carbon article, see below).

A third package, `bridges/`, holds the Lean proofs of the draft article `docs/bridges` («
New theorems from topos-theoretic bridges »): the generated theorems, stated and proved on top
of the bridges of lean-pool's `ToposTheoreticBridges`, which it requires at a fixed revision (its
own `lakefile.toml` and `lean-toolchain`, and a job of its own in `.github/workflows/lean.yml`).
Its files are in `bridges/Bridges/`, one per theme: monoids, preorders, combinatorics, essential
points, corners, finite monoids, Karoubi envelopes of monoids, topologies on `ℕ`, and quivers
(De Morgan and Boolean, Morita and essential points, the cyclic quiver).

```bash
cd lean/bridges && lake exe cache get && lake build
```

## Bourbaki

Lean 4 proofs, against mathlib, of statements made by a rédaction of the Bourbaki archive. A proof here says that what the reading states **holds together**,
not that it is what the page says: a perfectly formalised statement can be a perfectly
formalised misreading.

```bash
cd lean && lake exe cache get && lake build Bourbaki   # fails on any warning, so on any sorry
```

Mathlib is pinned to its release tag `v4.37.0` (`rev` in `lakefile.toml`, with the toolchain in
`lean-toolchain`), the tag lean-pool also pins, so that Lake resolves a single
Mathlib. To move the pin: set `rev` to the new tag or SHA (it must match what lean-pool and
matheconlib accept), copy `lean-toolchain` from that Mathlib revision, run `lake update mathlib` (it fetches the cache), then build the libraries one
at a time, since a process that imports Mathlib takes about 2 GB. A deprecation in Mathlib fails
the build; the compiler names the replacement.

The general lemmas the proofs need beyond Mathlib come from
[lean-pool](https://github.com/LeanPool/lean-pool)'s toolkits (`LeanPool.CategoryTheoryToolkit`,
`LeanPool.CommutativeAlgebraToolkit`, `LeanPool.LinearAlgebraCombinatoricsAndAnalysis`), required
in `lakefile.toml` at the revision `bridges/` uses; mathlib stays last there, so that its pin wins
over lean-pool's. Rédactions 162 and 334 prove their general lemmas themselves: lean-pool's
copies (`ContDiffIsMeagreImage`, `FrobeniusRangePow`) used names that Mathlib had deprecated when
these files were written, and lean-pool builds with warnings as errors.

Each file is a module, as Mathlib's are: it starts with `module`, imports with `public import`
and opens `@[expose] public section`, so that its definitions stay visible to the files that
import it. A file without `module` builds, but every import of Mathlib then gives a warning.

| Source | File | Scope | Found |
|---|---|---|---|
| Bourbaki 288 | `Bourbaki/Redaction288.lean` | Rédaction n° 288 (1958), Cor. 2, PDF pp. 32–33: currying C(X × Y, Z) ≃ₜ C(X, C(Y, Z)) is a homeomorphism for the compact-open topologies when Y is locally compact and every point of a compact subset K of X has small neighbourhoods in K that are compact (true for X locally compact, R1, hence Hausdorff); curry is continuous under the hypothesis on X alone | holds with E preregular and F locally compact in mathlib's sense, no Hausdorff hypothesis on F; mathlib's `Homeomorph.curry` asks X locally compact; the page uses E Hausdorff exactly where the proof covers a compact M ⊆ E × F by compact rectangles; whether E Hausdorff can be dropped is not decided |
| Bourbaki 457 | `Bourbaki/Redaction457.lean` | Rédaction n° 457 (Oct. 1965), Cor. 6 of Prop. 14, PDF pp. 32–33, refuted: for any field k, the k-algebra A of functions on the Cantor set ℕ → Bool depending on finitely many coordinates (the locally constant ones) is integral, each element a root of a separable polynomial split over k, has [A : k] ≤ ℵ₀, and has at least 𝔠 k-algebra maps into any nonzero k-algebra Ω (evaluations at points), so [A : k] ≠ card P(A) | the page's proof only shows P(A) infinite, which its N.B. and a reader's margin concede; the identification of A with locally constant functions, [A : k] = ℵ₀, P(A) ≃ C, and the true finite-degree case are not formalised |
| Bourbaki 205 | `Bourbaki/Redaction205.lean` | Rédaction n° 205 (n.d.), Exercise 2, p. 45: discrete fibres and unique lifting of maps from the square characterise coverings | false as typed, over [0, 1]: a union of sheets accumulating on a segment has discrete fibres and unique lifts from connected spaces but is not locally injective; the correct statement (add local homeomorphism) is textbook |
| Bourbaki 239 | `Bourbaki/Redaction239.lean` | Rédaction n° 239 (June 1956), p. 86: is every soft sheaf fine? | answered no: on [0, 1], U ↦ C(U, 𝕋) is soft but not fine (not fine over any connected space); candidate, MathOverflow 423444 unanswered |
| Bourbaki 128 | `Bourbaki/Redaction128.lean` | Rédaction n° 128 (Mar. 1950), Commentaires, Props. A, A′, B: bounded semilinear maps from a first-countable space are continuous; a Baire space is barrelled | already in mathlib (`LinearMap.continuous_of_locally_bounded`, `BaireSpace.instBarrelledSpace`); the file only cites them |
| Bourbaki 321 | `Bourbaki/Redaction321.lean` | Rédaction n° 321 (1959), Props. 2, 4, 5, pp. 4–5: pullback / pushout squares in an abelian category iff the biproduct sequence is exact; a pullback with an epi side is a pushout, and dually; base change of epis | holds; the dual of Prop. 4 as typed (bottom arrow mono) is false, the intended arrow is the top one |
| Bourbaki 402 | `Bourbaki/Redaction402.lean` | Rédaction n° 402 (June 1964), § 5 n° 1, Def. 1, Props. 1–2 and corollaries, pp. 10–11: localizable distances (infimum of the lengths of W-chains for every neighbourhood W of the diagonal) | holds; connectedness follows and is not needed; the ε-chain variant of the facing note is strictly weaker (ℚ) |
| Bourbaki 438 | `Bourbaki/Redaction438.lean` | Rédaction n° 438 (Mar. 1965), Lemma 1, p. 35: one triangle identity and the other composite invertible give an adjunction | holds, by idempotence (shorter than the page); probably Johnstone, Elephant A1.1.1, unchecked |
| Bourbaki 448 | `Bourbaki/Redaction448.lean` | Rédaction n° 448 (Aug. 1965), Remark p. 20: can the hypothesis on the D(i) be dropped for free objects over a diagram? | answered no: a cofree (and a free) object over a diagram whose value is not cofree (free) pointwise |
| Bourbaki 453 | `Bourbaki/Redaction453.lean` | Rédaction n° 453 (Sept. 1965), step a): under axiom (AG) on τ, universes form a chain | holds for any family of sets satisfying (AG); step b) and the artinian conclusion not formalised |
| Bourbaki 461 | `Bourbaki/Redaction461.lean` | Rédaction n° 461 (Feb. 1966), § 2.6, pp. 65–77: semi-cartesian squares, Def. 3, Props. 13–15, Cors. 1, 2, 4 | holds; Prop. 13 in an equivalent form of the edition; Prop. 15 under weaker hypotheses; Props. 16 (Cor. 1), 17, 17 bis not formalised; candidate (Freyd 1964, Mitchell 1965 to check) |
| Bourbaki 469 | `Bourbaki/Redaction469.lean` | Rédaction n° 469 (May–June 1966), errata p. 52: for C nonempty, const : A ⥤ (C ⥤ A) creates limits and colimits; A inherits limits, a zero object, abelianness | holds; the abelian corollary takes A preadditive; candidate |
| Bourbaki 476 | `Bourbaki/Redaction476.lean` | Rédaction n° 476 (Oct. 1966), Exercises 2 and 3, p. 6: orientations of trees, period of a quiver | both false as typed (infinite star; a three-vertex quiver without strong connectivity); trees with a ray proved |
| Bourbaki 582 | `Bourbaki/Redaction582.lean` | Rédaction n° 582 (June 1972), n° 3, p. 12: Schur indices over ℝ | the typed (m, e) = (2, 2) for ℂ and ℍ is false; (2, 1) and (1, 2) from the dimensions |
| Bourbaki 596 | `Bourbaki/Redaction596.lean` | Rédaction n° 596 (May 1974), § 10, Prop. 3 a): every class in a Grothendieck group is a difference | holds for any additive map whose image generates; modules and K(C) not formalised |

## Carbon

The machine-checked statements cited by the carbon article (`docs/carbon`, issue #272).
`Carbon/PriceCap.lean` imports [matheconlib](https://github.com/matheconlib/matheconlib), required
in `lakefile.toml` at the pinned commit `782b052`: Pigou's theorem, the support of a convex damage
by its marginal damage and the least-cost property of a cap price apply matheconlib's statements
(matheconlib/matheconlib#359, #382, #383 and #388, merged), under the names the article cites. The
converse of the cap and Weitzman's comparison with finitely many weighted shocks keep their local
proofs (matheconlib has no converse, and its Weitzman, #398, is a worked example stated with a
probability measure). `Carbon/TopShare.lean` and `Carbon/InferenceTable.lean` still restate the
Lorenz-curve results of matheconlib/matheconlib#595, which is open; they will import them once it
merges.

```bash
cd lean && lake exe cache get && lake build Carbon
```

| File | Scope |
|---|---|
| `Carbon/TopShare.lean` | top shares of a weighted finite population: from a median `m`, a 90th percentile `r` and a mean `μ > 0`, the top tenth holds at least `1 − (m/2 + 2r/5)/μ` of the total and the top half at least `1 − (m/2)/μ`; a three-point distribution attains the top-decile bound |
| `Carbon/InferenceTable.lean` | the five rows of Table 1 of OpenAI's *Inference Water and Energy Use* (December 2026): the top tenth of queries uses at least 57 % of the energy (top half at least 94 %), 58.6 % of the direct water, 55.8 % of the indirect water, 60.7 % of it without hydropower and 55 % of the emissions, each bound attained |
| `Carbon/PriceCap.lean` | steering a footprint: Pigou (private optima at a price that supports the damage, e.g. its marginal damage, maximise welfare; a linear damage `δ T` at the price `δ`); a cap on the total (a price with complementary slackness gives a least-cost allocation; at a least-cost allocation, emitters with positive quantities have equal marginal benefits, and with concave benefits that value is a decentralising price); Weitzman 1974 in its quadratic form with a finite mean-zero shock (the best price beats the best quantity by `σ²(c₂ − b₂)/(2c₂²)`, so a price is better exactly when marginal cost is steeper than marginal benefit) |
| `Carbon/BreakEven.lean` | social break-even: net value `v h − s E` of `h` researcher-hours worth `v` against emissions `E` at the social cost of carbon `s` is positive exactly when `h > s E / v`; the threshold grows with `s` and `E` and falls with `v` |
| `Carbon/Estimate.lean` | the arithmetic of the article, in exact rationals from `computations/carbon/headline.txt` and `activity.txt`: products of ordered low / central / high brackets are ordered, so low ≤ central ≤ high is proved; tokens 167 / 195 / 414 M, 83 – 2 100 kWh and 17 – 830 kg over the window, 100 – 5 200 kWh and 20 – 2 100 kg (≈ 180) for the project, total ≈ 610 kWh and ≈ 180 kg; continuous integration, the Mistral cross-check, the share of a researcher-year, grams per page, 0.52 kg/kWh, water, active tokens; Quinet's ≈ 185 €/t in 2026, the damage ≈ 33 € and the threshold `33 / v` hours; the raw totals, bars and shares of figure `fig:jetons`; the table by activity adds up within rounding. Two printed figures do not follow: 10 kWh for continuous integration (10.6) and 390 € for the high damage (384) |
| `Carbon/Session.lean` | sessions and rebound: `n` turns that each re-read the accumulated context `c₀ + k i` read `n c₀ + k n(n − 1)/2` tokens from the cache; splitting `m r` turns into `m` sessions of `r` saves exactly `k r² m(m − 1)/2` and divides the quadratic term by at least `m`; the mean turn of figure `fig:tour` (490 000 read, 4 900 written, 680 produced) costs 6 805 output-equivalent tokens, 72 % of them cache reads; in a stylised constant-elasticity model `Q(p) = A p^(−ε)` with a price proportional to the energy per unit of service, an efficiency gain lowers the energy used exactly when `ε < 1`, raises it exactly when `ε > 1` (Jevons) and leaves it unchanged when `ε = 1` |
