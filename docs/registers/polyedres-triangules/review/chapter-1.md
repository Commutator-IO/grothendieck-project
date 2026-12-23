# Review of chapter 1 (folder 79): the triangles of a module of rank 2, the cartographic group

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `fc59cfe6725a05429c206fc0bf31fe98a163d1e9` (GrothendieckArchivesProofs
  origin/main). Register at edition commit `41cafb5`.
- Register: [chapter-1-triangles-and-cartographic-group.md](../chapter-1-triangles-and-cartographic-group.md),
  with [errata.md](../errata.md), [transcriptions.md](transcriptions.md) and the
  [README](../README.md).
- Sources read:
  - Our transcription, `transcripts/79/batch-01.fr.tex` and `batch-02.fr.tex`: pp. 2–40 whole.
  - The second transcription (Book IV, AI-produced; scan = page + 1): pp. 10, 16, 17, 24 and 33
    (p. 24: the misprint (58) of the errata reads alike in both).
  - The facsimile: not viewed (no reading in this chapter needed it).
  - The Lean files `Folder79Matrices.lean` (whole) and, in `Folder79.lean`, every declaration
    cited by the chapter (`star_line`, `link_polygon`, `isPolygon_adj` with `starPt`,
    `onStar_adj`, `semilocal_dist_three`, `local_dist_three`, `zmod_dist_three`,
    `zmod_scal_dist_three`, `twist_edge`, `Adj`, `Vtx`, `Unimod`, `det2`). Statements read for
    every cited name, proofs where a verdict rests on them; nothing compiled.
  - Mathlib at the pinned version, for what it has: `Matrix.card_SL_field` (the order of
    `SL(n, 𝔽_q)`), no surjectivity of `SL(2, ℤ) → SL(2, ℤ/n)`, no presentation of `SL(2, ℤ)`.

These pages (pp. 2–37) are a first draft, linear algebra and counting, with few open points of
his own: « sûrement vrai » (p. 21, the connectedness over `ℤ`), « sauf erreur » and « à vérifier »
(pp. 29–30, the polyhedron of `Rep(M)'`), and the « identité remarquable, dont je ne connais pas
de démonstration par voie purement algébrique » (p. 36). The register counts none of them false,
which is right: none is.

Nothing in this chapter is false as written. I checked by hand every matrix identity of
pp. 27–36 against the page (the relations (70), `λ_∞λ₁λ₀ = 1`, `λ₁² = λ_∞³ = −1`, the images
(82) of `x, y, z` under `τ₀ʳ, τ₁ʳ, τ_∞ʳ`, the products (83)) and the counts (55)–(66), including
`χ = N′(1/n − 1/6)` and `g = 1, 3` for `n = 6, 7` (`N′ = 72, 168`). All hold, and the Lean
states them as the page writes them.

Scale of the review. Every row was read against the page. No row is *to correct*. Eight rows carry
remarks: references to give (M1), the Lean column of 79.9 (M2), what supports *partial* in
79.14 (M3), and Mathlib's prime case of the order of `SL(2, ℤ/n)` (M4).

`python3 scripts/check_register.py --gap <detached worktree of GAP origin/main at fc59cfe>`
prints OK. For *polyèdres triangulés* it finds 10 Lean files, 615 declarations, 229 citations
and 247 statements: 39 proved, 3 corrected, 1 refuted, 52 partial, 145 not formalised and
7 reading to check, as in the README. The *to correct* rows of chapters 2–4 would change these
totals when applied (79.95, 79.141 to *partial*; 79.151, 79.236 to *not formalised*).

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 79.1 | *faithful* |  |
| 79.2 | *faithful* |  |
| 79.3 | *faithful* |  |
| 79.4 | *faithful* |  |
| 79.5 | *faithful* |  |
| 79.6 | *faithful* |  |
| 79.7 | *faithful* |  |
| 79.8 | *faithful* |  |
| 79.9 | *faithful with remarks* | pp. 11–13. The anticommutativity of (33) compares `x ∧ y` with `x ∧ (−y)`: that is linearity in the second argument (`det2_neg_right`), not `wedge_swap` as the Notes say. `twist_edge` in the Lean column is the twist lemma of pp. 96–101; it bears on this row only at `μ = −1` (the type `±e` of an edge does not depend on the signs of `x, y`). Say so, or cite `det2_neg_right` instead (M2). |
| 79.10 | *faithful* |  |
| 79.11 | *faithful* |  |
| 79.12 | *faithful* |  |
| 79.13 | *faithful* |  |
| 79.14 | *faithful with remarks* | pp. 16–17. Book IV reads the Remarque of p. 16 as ours in substance (the star of `ẋ` in `P_M` has the star in `SP_M` as components). *Partial* rests only on `page142_right`, an arithmetic check (`φ(n)/2 = 1` iff `n ∈ {3, 4, 6}`, `3 ≤ n ≤ 40`); the polyhedral claim (stars of `P_M` connected iff one type) has no Lean. The Notes' « in general it is `φ(n) ≤ 2` » should read `φ(n) = 2` (for `n ≥ 3`) (M3). |
| 79.15 | *faithful* |  |
| 79.16 | *faithful* |  |
| 79.17 | *faithful with remarks* | pp. 19–20. Right: `semilocal_dist_three` is the page's (47) for any gauge, with the stable range one that the page cites as known. That `zmod_scal_dist_three` gives the bound attained for `n ∉ {1, 2, 3, 4, 6}` also needs a unit `μ ≠ ±1` of `ℤ/n`, which exists exactly for those `n` (`φ(n) > 2`; by hand). The docstrings cite « Singerman and Strudwick, Theorems 9 and 11 » with no bibliographic entry; if the register keeps the attribution, give the reference. |
| 79.18 | *faithful* |  |
| 79.19 | *faithful* |  |
| 79.20 | *faithful* |  |
| 79.21 | *faithful* |  |
| 79.22 | *faithful* |  |
| 79.23 | *faithful with remarks* | pp. 24–25. `page272_counts` gives `[M*]` for `n = 6, 7`, not `N`: the values `N = 144, 336` in the Notes are by hand (`N = n · [M*]`). For `n` prime the formula is in Mathlib (`Matrix.card_SL_field`, with `card_GL_field`); « not in Mathlib » holds for `p^ν`, `ν ≥ 2`, and for composite `n` (M4). |
| 79.24 | *faithful* |  |
| 79.25 | *faithful* |  |
| 79.26 | *faithful* |  |
| 79.27 | *faithful* |  |
| 79.28 | *faithful with remarks* | pp. 28–30. « The surjectivity is classical and used without proof »: give a reference, e.g. G. Shimura, *Introduction to the Arithmetic Theory of Automorphic Functions* (1971), Lemma 1.38. It is not in Mathlib at the pinned version (M1). The parenthesis of p. 30 on general `Λ` carries his « à vérifier ! ». |
| 79.29 | *faithful* |  |
| 79.30 | *faithful with remarks* | p. 33. `page33_flags` evaluates `τ₁ʳ` on `x` and `y` and `τ_∞ʳ` on `y`; the image of `x` under `τ_∞ʳ` and that `r₀` exchanges `x` and `y` follow from the definitions without being stated. Harmless; « Images of `x, y` … checked » is slightly more than the theorem states. |
| 79.31 | *faithful* |  |
| 79.32 | *faithful* |  |
| 79.33 | *faithful with remarks* | p. 33. Book IV reads the last member of (84) as ours (`ρ³ = σ² = ρ⁻³`), so the doubt can be lifted. As read, the presentation is right: `ρ³ = ρ⁻³` gives `ρ⁶ = 1`, so it is `⟨ρ, σ ∣ ρ³ = σ², σ⁴ = 1⟩`, the amalgam `ℤ/6 *_{ℤ/2} ℤ/4` (M1). |
| 79.34 | *faithful* |  |
| 79.35 | *faithful* |  |
| 79.36 | *faithful with remarks* | pp. 36–37. « Serre's trees » needs a checkable reference: J.-P. Serre, *Arbres, amalgames, SL₂*, Astérisque 46 (1977), ch. I, § 4.2 (`PSL(2, ℤ) ≅ ℤ/2 * ℤ/3`); `PGL(2, ℤ)` as the extended triangle group follows (M1). |
| 79.37 | *faithful* |  |

Counts: 29 *faithful*, 8 *faithful with remarks*, 0 *to correct*.

## Main comments

**M1. References for the classical facts.**
- Location: 79.18, 79.28, 79.33, 79.36 (and 79.76 in chapter 2, which uses the same two facts).
- Observation: the Notes name the classical results (Farey parents, surjectivity of
  `SL(2, ℤ) → SL(2, ℤ/n)`, the presentation of `PSL(2, ℤ)`) without a reference one can check.
- Evidence: Serre, *Arbres, amalgames, SL₂*, I.4.2; Shimura (1971), Lemma 1.38; Mathlib has
  `SpecialLinearGroup.SL2Z_generators` (generation by `S, T`), not a presentation.
- Action: add these references to the Notes of the four rows.

**M2. The Lean column of 79.9.**
- Location: 79.9.
- Observation: the sign argument of (33)–(34) is `x ∧ (−y) = −(x ∧ y)`; `wedge_swap` exchanges
  the arguments. `twist_edge` belongs to pp. 96–101 and applies here only with `μ = −1`.
- Evidence: statements of `wedge_swap`, `det2_neg_right`, `twist_edge`.
- Action: name `det2_neg_right` in the Notes, or explain `twist_edge` at `μ = −1`.

**M3. What carries *partial* in 79.14.**
- Location: 79.14 (and 79.39, 79.90 of chapter 2, which cite `page142_right` the same way).
- Observation: `page142_right` is the arithmetic `φ(n)/2 = 1 ⟺ n ∈ {3, 4, 6}` for `n ≤ 40`; the
  claim about the stars of `P_M` is not in the Lean. *Partial* is defensible only as « the
  arithmetic step, for `n ≤ 40` ». The general fact `φ(n) = 2 ⟺ n ∈ {3, 4, 6}` is elementary.
- Evidence: statement of `page142_right`.
- Action: say « the arithmetic step only, for `n ≤ 40` » in the Notes; correct « `φ(n) ≤ 2` ».

**M4. The order of `SL(2, ℤ/p)`.**
- Location: 79.23, chapter § 1 (« the order of `SL(2, ℤ/n)` for composite `n` »).
- Observation: Mathlib's `Matrix.card_SL_field` gives `p(p² − 1)` for `n = p` prime, so (54)
  for `ν = 1` and one prime factor is a citation away; the gap is `p^ν`, `ν ≥ 2`, and the
  Chinese-remainder product.
- Evidence: `Mathlib/LinearAlgebra/Matrix/GeneralLinearGroup/Card.lean`.
- Action: say so in the Notes of 79.23; the values `N = 144, 336` are by hand.

**M5. Completeness.**
- Location: pp. 2–37.
- Observation: every numbered formula that states something, every Proposition, Remarque,
  Théorème and NB of pp. 3–37 has its row. Not entered, rightly: the action of `GL(M)` on `M*`
  of p. 7 (a remark used in 79.15), the struck Lemme of p. 22, the announcement of p. 26, and
  the « formulaire 1981 », absent from the folder.
- Evidence: our transcription, pp. 2–40 read whole.
- Action: none.

## Answers

23 December 2026, GAP [#395](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/395)
(squash-merged as `c0af4a2`) and the edition commit that adds this section. Each point was checked
against the page, Book IV and the Lean on GAP `origin/main`; the places of the facsimile are
those of the pass of issue 273 (commits `d29b0db` to `db45f4e`, notes in
`docs/review/revision-145/79.md`), whose verdicts the register takes; no page was viewed again for
these answers. The references are collected in the [README](../README.md#references), and the
convention for questions and hedges the Lean answers is stated there
([Status](../README.md#status)).
Status changes in this chapter: none.

| Item | Answer |
|---|---|
| 79.9, M2 | Accepted: the Notes name `det2_neg_right` (now in the Lean column) for the sign of p. 12 and say that `twist_edge` bears on the row only at `μ = −1`. |
| 79.14, M3 | Accepted, and the general fact is now in Lean: `totient_eq_two_iff` (`φ(n) = 2` iff `n ∈ {3, 4, 6}`, every `n`) replaces `page142_right` in the Lean column; the Notes say that only the arithmetic step is formalised and no longer say « `φ(n) ≤ 2` ». *Partial* kept (the stars of `P_M` have no Lean). The same for 79.39 (chapter 2). |
| 79.17 | Accepted: the unit `μ ≠ ±1` exists exactly for `n ∉ {1, 2, 3, 4, 6}`, now `page141_nontrivial`; Singerman and Strudwick, *The Farey maps modulo N* (Acta Math. Univ. Comenianae 89, 2020), Theorems 9 and 11, checked against the paper, are in the README's references and in the docstrings. |
| 79.18, 79.28, 79.33, 79.36, M1 | Accepted: Hardy and Wright ch. III (79.18), Shimura Lemma 1.38 (79.28), Serre I.4.2 (79.33, 79.36), in the Notes and the README. 79.33: Book IV reads the last member as ours; the Notes say so, the « sous réserve » note of our transcription stays. |
| 79.23, M4 | Accepted: the Notes say that `N = 144, 336` is by hand, and that Mathlib has the prime case (`Matrix.card_SL_field`); § 1 says the same. |
| 79.30 | Accepted: the Notes say what `page33_flags` checks and what follows from the definitions. |
| M5 | Nothing to do. |
