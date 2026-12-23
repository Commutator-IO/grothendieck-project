# Review of chapter 2 (folder 79): the family of polyhedra, any ring, the commutant

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `fc59cfe6725a05429c206fc0bf31fe98a163d1e9` (GrothendieckArchivesProofs
  origin/main). Register at edition commit `41cafb5`.
- Register: [chapter-2-family-of-polyhedra.md](../chapter-2-family-of-polyhedra.md), with
  [errata.md](../errata.md), [transcriptions.md](transcriptions.md) and the
  [README](../README.md).
- Sources read:
  - Our transcription, `transcripts/79/batch-02.fr.tex` (pp. 37–40) to `batch-05.fr.tex`:
    pp. 37–101 whole.
  - The second transcription (Book IV, AI-produced; scan = page + 1): pp. 24, 40, 44, 63, 66,
    80, 81, 98, 99 and 101 (the places of the verdicts and of every errata line of the
    chapter).
  - The facsimile: not viewed.
  - The Lean: in `Folder79.lean` the commutant block (`scal` to `zmod4_non_neighbours`),
    `same_star_iff`, `matA_*`, `star_line`, `triangle_face`, `link_polygon`, `twist_*`,
    `star_twistGraph`; `Folder79Matrices.lean` whole; in the Literature checks
    `Alderliefste2612_00481Symmetries.lean` the statements of `exists_linearEquiv_component`,
    `linear_of_connected`, `det_type_iff`, `isUnitTriSym_piecewise`, `linear_iff_connected`,
    `field_symmetry`, `int_symmetry`, `zmod_symmetry` and the definitions `IsTriSym`,
    `IsUnitTriSym`. The paper they check (hexagon:2612.00481) is AI-produced and checked by no
    person; it is read as a source of Lean statements, never as evidence. Nothing compiled.

These pages are where the question of the folder is set: what structure on the family of the
`φ(n)/2` polyhedra has `GL(M)′` as its group. Many open points are his own: « sauf erreur »
(pp. 39, 80, 81), « à vérifier » (pp. 51, 81, 98, 99), « on suspecte » (p. 60), « présomption »
(p. 92), « il faudrait montrer » (p. 82), « à expliciter » (p. 46), « à élucider » (p. 68), the
Question of p. 44 (margin). The register counts none of them false, which is right.

The three verdicts hold as written. p. 46: both transcriptions read « l'unique orbite de
cardinal égal à `φ(n)/2` », unstruck; for `n = 10` the classes of `1` and `2` give two orbits of
two classes in `(ℤ/10)/±1` (checked by hand: `{±1, ±3}`, `{±2, ±4}`). pp. 66–67: both read « ultra
faux » with « même sur … `ℤ` », and over `ℤ` three vectors pairwise in basis do satisfy
`z = ±x ± y` (`page66_int`, by Cramer's rule). p. 83: both read « tout autom. additif »; over
`𝔽₂ × 𝔽₂`, which is not absolute as the sentence requires, `addAut` does not even preserve `M*`.

Scale of the review. Every row was read against the page. Four rows are *to correct*: 79.83,
where the example « p. ex. `Λ` ½ local » is false as written and the Notes say the contrary
(M1); 79.95, *proved* where half of the Proposition has no Lean (M2); and 79.47 and 79.63,
whose errata lines (misprints of his) rest on readings of ours that Book IV does not share
(M7). Nine rows carry remarks.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 79.38 | *faithful* |  |
| 79.39 | *faithful* |  |
| 79.40 | *faithful with remarks* | p. 39. The conclusion is right: for `n = 4` the class of `A = (1 2; 2 −1)` is central in `GL(2, ℤ/4)′` while `Z′_4 = 1`. But conjugating by `diag(1, −1)` alone, as in the Notes, does not show it. A proof: `A = I + 2X` with `X ≡ (0 1; 1 1)` of order 3 in `GL(2, 𝔽₂) ≅ 𝔖₃`, so `gXg⁻¹ ≡ X` or `X + I` mod 2, and `gAg⁻¹ = A` or `−A` (as `−A ≡ A + 2I`). One `decide` over the 96 elements of `GL(2, ℤ/4)` would close it in Lean (M3). |
| 79.41 | *faithful* |  |
| 79.42 | *faithful* |  |
| 79.43 | *faithful* |  |
| 79.44 | *faithful* |  |
| 79.45 | *faithful* |  |
| 79.46 | *faithful* |  |
| 79.47 | *to correct* | p. 44. The errata line (« e) with `T_λ` on both ends ») rests on our reading alone, and Book IV reads e) otherwise: « `{s, T_λ̇ t}` » struck, replaced by « `{T_λ̇² s, t}` ∈ `A_{Σ(λ̇i)}` ». The two readings agree on neither side of the equivalence, and the comparison is not in [transcriptions.md](transcriptions.md). On our reading the slip classification is right, and can be checked. As written, existence holds (any `g ∈ GL(M)` of determinant `λ` sends `A_{Σ(i)}` to `A_{Σ(λi)}`), uniqueness fails (compose with `GL^±(M)′`), and the proof on p. 45 is about one end, as (125) of p. 49. Enter the divergence, view the facsimile of p. 44, and keep the errata line only if the page bears it out (M7). |
| 79.48 | *faithful* |  |
| 79.49 | *faithful with remarks* | p. 45. The page first states uniqueness for one type `j` (« `{s, u} ∈ A_{Σ(j)} ⟺ {s, u′} ∈ A_{Σ(j)}` »), then for all types (113); p. 49 repeats « ou seulement pour un `i` ». `same_star_iff` assumes the neighbours of every type. Its proof uses only the neighbours `y + sx` of one type (`x ∧ z = 1`), so the one-type form holds too, but it is not the statement. Say so, or state the one-type form. |
| 79.50 | *faithful* |  |
| 79.51 | *faithful* |  |
| 79.52 | *faithful* |  |
| 79.53 | *faithful* |  |
| 79.54 | *faithful* |  |
| 79.55 | *faithful* |  |
| 79.56 | *faithful* |  |
| 79.57 | *faithful* |  |
| 79.58 | *faithful* |  |
| 79.59 | *faithful* |  |
| 79.60 | *faithful* |  |
| 79.61 | *faithful with remarks* | p. 60. (155) is about `Commut(GL^±(M)′)`. For `n ≠ 4` it follows from `commutant_zmod` (a larger group has a smaller commutant, and the scalars commute with `GL`). For `n = 4`, that `σ` commutes with `GL^±(M)′` (not only `SL(M)′`, which is `sigma_act`) is by hand, from 79.40: `σ` is induced by `A`, central modulo `±1`. Say « by hand » (M3). |
| 79.62 | *faithful* |  |
| 79.63 | *to correct* | p. 63. The errata line (« the stabiliser of a type identified with `SL(M)/±1` ») rests on our reading, which itself notes « se lit « `Sl′_Λ(M)±1` » ». Book IV reads the same place as `Gl` written over `Sl` (« `\rlap{S}G l` »), with exponent `±1`: that is `GL^±(M)`, the correct group. The page may carry his own correction. Enter the divergence in [transcriptions.md](transcriptions.md), view the facsimile, and drop the errata line if Book IV is right (M7). |
| 79.64 | *faithful* |  |
| 79.65 | *faithful* |  |
| 79.66 | *faithful* |  |
| 79.67 | *faithful* |  |
| 79.68 | *faithful* |  |
| 79.69 | *faithful with remarks* | pp. 68–69. Even with a sure reading this would not be a statement to count: it is hedged throughout (« il semblerait », « je suppose », margin « à élucider »). `page74_char_two` (his own (15)) shows the expected « nettement plus fine » fails for every ring with `2 = 0`. Once the reading is checked, *not formalised* with that note is the natural status. |
| 79.70 | *faithful* |  |
| 79.71 | *faithful* |  |
| 79.72 | *faithful* |  |
| 79.73 | *faithful* |  |
| 79.74 | *faithful* |  |
| 79.75 | *faithful* |  |
| 79.76 | *faithful with remarks* | pp. 75–76. The page calls the group generated by the `τᵢʳ` « le sous-groupe de `Sl(2, ℤ)` »; the `τᵢʳ` have determinant `−1`, so it is `GL(2, ℤ)`, which contains `SL(2, ℤ)` (`SpecialLinearGroup.SL2Z_generators` in Mathlib, since `−λ₁ = S` and `λ₀ = T⁻¹`). The argument is unaffected. The surjectivity `SL(2, ℤ) → SL(2, Λ₀)` is used as known: same reference as 79.28. |
| 79.77 | *faithful* |  |
| 79.78 | *faithful* |  |
| 79.79 | *faithful* |  |
| 79.80 | *faithful with remarks* | p. 77. *Proved* is right: `IsTriSym` is the structure `F̃_M` with the antipody and no partition, which the margin of p. 77 says suffices, and `int_symmetry`, `zmod_symmetry` give existence and uniqueness. The cited declarations are tagged `79, 81–82`, not 77; and they come from a check of an AI-produced paper, which the Notes should say as 79.84 does (M4). |
| 79.81 | *faithful* |  |
| 79.82 | *faithful* |  |
| 79.83 | *to correct* | pp. 80–81. The example « p. ex. `Λ` ½ local » of « `Λ*` engendre `Λ` additivement » is written on both pages, unstruck, in both transcriptions, and is false: over `Λ = 𝔽₂ × 𝔽₂`, semi-local, `Λ* = {(1, 1)}` generates `{0, (1, 1)}`. The conclusion fails there too. The coordinatewise swap of the two factors is semi-linear, so it preserves bases and triangles (`page83_semilinear`), and with `T` trivial it is an automorphism of `(S̃_M, F̃_M, T)` that no `Λ`-linear map induces. The Notes say the contrary: « true for semi-local rings, where `SL₂` is generated by elementary matrices ». But the per-component linearity (`exists_linearEquiv_component`, `linear_iff_connected`) assumes that the units generate `R` (`hR`), which `𝔽₂ × 𝔽₂` does not satisfy. Record the false aside, in the Notes and in the errata, and restrict « semi-local » to semi-local rings with at most one residue field `𝔽₂` (M1). |
| 79.84 | *faithful with remarks* | pp. 81–82. *Proved* is right for `ℤ`, `ℤ/n` and fields. The page asks « il faudrait montrer » with no restriction on `Λ` (p. 79: « pour `Λ` quelconque »), and `exact_iff` says that (24) is exact exactly when the basis graph is connected. Since the page asks rather than asserts, nothing is false, but the Notes should say for which `Λ` the row is *proved* (M4). |
| 79.85 | *faithful* |  |
| 79.86 | *faithful with remarks* | p. 83. Right, and the hypotheses are met (`𝔽₂ × 𝔽₂` is not absolute). `page83_semilinear`, cited for the corrected form, carries no `@[montpellier]` tag, unlike every other declaration of the file. Tag it `79, 83`. |
| 79.87 | *faithful* |  |
| 79.88 | *faithful* |  |
| 79.89 | *faithful* |  |
| 79.90 | *faithful* |  |
| 79.91 | *faithful* |  |
| 79.92 | *faithful* |  |
| 79.93 | *faithful* |  |
| 79.94 | *faithful* |  |
| 79.95 | *to correct* | p. 92. *Proved* overstates. The Proposition has two halves. On `M*` the commutant of `SL(M)` is `Λ*`, true for every `Λ` and argued on p. 93, but not in the Lean: 79.97 is *partial* for this reason. On `S_M` the « présomption » is not what holds when `2Λ = {0, 2} ≠ 0` (`commutant`). The identification `Z ≃ N_G(H)/H` for a homogeneous space is not formalised either. Make it *partial* (the `S_M` half settled by `commutant`, the presumption right outside the exceptional case), or add the `M*` statement to the Lean and keep *proved* for what is then covered (M2). |
| 79.96 | *faithful* |  |
| 79.97 | *faithful* |  |
| 79.98 | *faithful* |  |
| 79.99 | *faithful* |  |
| 79.100 | *faithful with remarks* | pp. 97–100. Book IV reads the sign after `ξ` in (65) and after `λ_{Γ,s}` in (66) as `♮`, a mark for the class in `Λ*/±1`, not an exponent. That supports the register's « no exponent ». The clause « c'est l'isomorphisme inverse de l'isomorphisme obtenu p. 47′ » of (67) is not addressed. The facsimile could settle the sign (M5). |
| 79.101 | *faithful* |  |
| 79.102 | *faithful* |  |

Counts: 52 *faithful*, 9 *faithful with remarks*, 4 *to correct* (79.47, 79.63, 79.83, 79.95).

## Main comments

**M1. « p. ex. `Λ` ½ local » (pp. 80–81) is false as written.**
- Location: 79.83; errata.
- Observation: the parenthesis gives semi-local rings as an example of rings additively
  generated by their units. `𝔽₂ × 𝔽₂` is semi-local, its only unit is `1`, and the conclusion
  drawn on p. 81 fails for it (the factor swap). The aside is not used later. The main claim is
  under his « sauf erreur » / « à vérifier ». A semi-local ring is generated by its units exactly
  when no two of its residue fields are `𝔽₂`.
- Evidence: our transcription and Book IV, pp. 80 and 81 (both « p. ex. `Λ` ½ local », not
  struck); `page83_semilinear`; the hypothesis `hR` of `exists_linearEquiv_component`.
- Action: add the aside to the errata as false as written (it is cheap in Lean: `decide` on the
  units of `ZMod 2 × ZMod 2` and the swap); rewrite the Notes of 79.83 so that « semi-local » is
  not given as sufficient.

**M2. 79.95 is not *proved*.**
- Location: 79.95, 79.97.
- Observation: the `M*` half of the Proposition (commutant of `SL(M)` on `M*` is `Λ*`, for any
  `Λ`) and the general `Z ≃ N_G(H)/H` have no Lean; only the normaliser (`page93_normaliser`)
  and the `S_M` half (`commutant`) do. The two rows give inconsistent verdicts on the same half.
- Evidence: the statements of `commutant` (on `Vtx R = M*/±1`) and `page93_normaliser`.
- Action: *partial*, or prove the `M*` statement (the proof of `commutant` adapts, without the
  sign case).

**M3. The case `n = 4` of pp. 39 and 60.**
- Location: 79.40, 79.61.
- Observation: both conclusions are right (`A = (1 2; 2 −1)` is central in `GL(2, ℤ/4)` modulo
  `±1`, so `σ` commutes with all of `GL(M)′`), but the Notes' justification checks one
  conjugation only, and the Lean has `σ` commuting with `SL(M)′` only.
- Evidence: by hand, as in the note of 79.40.
- Action: replace the justification, or add one `decide` lemma (`∀ g ∈ GL(2, ℤ/4),
  g A g⁻¹ = ± A`).

**M4. The Literature checks: tags and scope.**
- Location: 79.80, 79.83, 79.84.
- Observation: the declarations are tagged `79, 81–82` and are cited for p. 77 as well. They
  formalise an AI-produced paper, checked by no person; their Lean proofs stand on their own,
  which is how the register uses them. 79.84 is *proved* for `ℤ`, `ℤ/n`, fields only.
- Evidence: the docstrings of `Alderliefste2612_00481Symmetries.lean`.
- Action: in the Notes of 79.80, the same sentence as 79.84 on the provenance; in 79.84, « for
  `ℤ`, `ℤ/n` and fields; in general exact iff the basis graph is connected ».

**M5. The sign of (65)–(66).**
- Location: 79.100.
- Observation: our transcription hesitates (« un 4 ? »), Book IV reads `♮`. With `♮` as a mark
  the statement is the one the Lean proves (`λ_{Γ,s} = ±μ`); with an exponent `k` the map of
  (66) would be `λ ↦ λᵏ`, an isomorphism only for `k` prime to the exponent of `Z′_n`.
- Evidence: Book IV, scans 99–100.
- Action: view the facsimile of pp. 98–99, and enter the comparison in
  [transcriptions.md](transcriptions.md).

**M6. Completeness.**
- Location: pp. 37–101.
- Observation: no labelled statement is missing. Unnumbered claims not entered, rightly: the NB
  of p. 61 (four lifts of an oriented edge, not two), the margin of p. 95 on the structure of an
  exceptional ring (« l'image inverse de l'extension `ℤ/4ℤ` de `𝔽₂` par `𝔽₂` »), the struck
  passages of pp. 43, 49–50, 61, 79 and 100. The first two could go in the Notes of 79.88 and
  79.98.
- Evidence: our transcription, pp. 37–101 read whole.
- Action: optional.

**M7. The errata's misprints were read on our transcription only.**
- Location: errata lines of pp. 44 (79.47) and 63 (79.63); for the other chapters, pp. 175
  (79.167), 182 (79.173), 242 (79.213) and 277 (79.234).
- Observation: [transcriptions.md](transcriptions.md) compares the two readings for the rows
  with a verdict, not for the misprints. Checked here against Book IV: pp. 24, 40, 101, 108 and
  154 read alike (the misprint stands). On pp. 44, 63, 175, 182, 242 and 277, Book IV reads the
  correct form or another text. A misprint « of his » that the other reading does not show may
  be a misreading of ours.
- Evidence: Book IV scans 45, 64, 176, 183, 243, 278.
- Action: compare the remaining errata lines with Book IV, enter each divergence in
  [transcriptions.md](transcriptions.md), and settle them on the facsimile before keeping them as
  his slips.

## Answers

23 December 2026, GAP [#395](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/395)
(squash-merged as `c0af4a2`) and the edition commit that adds this section. Each point was checked
against the page, Book IV and the Lean on GAP `origin/main`; the places of the facsimile are
those of the pass of issue 273 (commits `d29b0db` to `db45f4e`, notes in
`docs/review/revision-145/79.md`), whose verdicts the register takes; no page was viewed again for
these answers. The references are collected in the [README](../README.md#references), and the
convention for questions and hedges the Lean answers is stated there
([Status](../README.md#status)).
Status changes in this chapter: 79.95 *proved* → *partial*; 79.97 *partial* → *proved*
(totals of the chapter unchanged).

| Item | Answer |
|---|---|
| 79.47, M7 | Accepted, settled on the facsimile (#273): the both-ends form of e) is struck and `{T_λ̇² s, t}` is written above it (Book IV's reading), moving one end as p. 45 and (125). The errata line rested on the struck form and is withdrawn; the Notes say what the page has. The small exponent (read `2`, uncertain) would give `λ²` by (99): left to a reader (question 11 of the pass), not counted. Status *partial* kept. |
| 79.63, M7 | Accepted, settled on the facsimile: `Gl` written over `Sl`, exponent `±1`, i.e. `GL^±(M)/±1`, the right group. Row and Notes corrected; errata line withdrawn. |
| 79.83, M1 | Accepted. The facsimile confirms « p. ex. `Λ` ½ local » on pp. 80 and 81, unstruck. New `page80_semilocal_fails` (`79, 80–81`): over `𝔽₂ × 𝔽₂` the only unit is `1`, the factor swap on the coordinates preserves `∧` up to the swap (bases and triangles), and no `Λ`-linear map fixing the standard basis induces it. In the errata as false as written; the Notes no longer say « true for semi-local rings » and give the right condition (at most one residue field `𝔽₂`, by hand). Status *partial* kept (the main claim is under « sauf erreur »). |
| 79.95, M2 | Accepted, by a Lean statement and a status change. New `commutant_unimod` (`79, 92–94`): a map of `M*` commuting with `SL(2, R)` is a scalar of `R*`, any commutative ring, no exception (and `commutant_unimod_converse`). Both halves of the Proposition are now in Lean; the identification `Z ≃ N_G(H)/H` is not, so *proved* → *partial*. |
| 79.97 | Follows from M2: `commutant_unimod` is A) of p. 93; *partial* → *proved*. The two rows now agree. |
| 79.40, 79.61, M3 | Accepted, by a Lean statement. `page39_center_four` (`79, 39`): every `g = (a b; c d)` over `ℤ/4` of determinant `±1` has `gA = Ag` or `gA = −Ag`, `A = (1 2; 2 −1)`, by `decide`. The Notes of 79.40 replace the one-conjugation argument; those of 79.61 say that `σ` commutes with `GL^±(M)'` because `A` is central modulo `±1` (the passage to `σ` by hand). Both *partial*, as hedged statements right except for `n = 4`. |
| 79.49 | Accepted, by a Lean statement: `same_star_iff_one_type` (`79, 45, 49, 276–277`), the one-type form, now cited in 79.49 and 79.52 beside `same_star_iff`. |
| 79.69 | Accepted as a note; the reading « jauge » was not reopened (not among the places of the pass), so *reading to check* stays, with the review's remark in the Notes. |
| 79.76 | Accepted: the Notes say that the group generated is `GL(2, ℤ)`, with Mathlib's `SL2Z_generators`, and give Shimura for the surjectivity. |
| 79.80, 79.84, M4 | Accepted: both Notes say that the declarations come from the check of an AI-produced paper, checked by no person, and are tagged `79, 81–82`; 79.84 says for which `Λ` it is *proved* (`ℤ`, `ℤ/n`, fields; in general iff the basis graph is connected). |
| 79.86 | Accepted: `page83_semilinear` is now tagged `79, 83`. |
| 79.100, M5 | The facsimile pass of #273 did not settle the sign (its question 21). The comparison (ours « un 4 ? », Book IV `♮`) is now in [transcriptions.md](transcriptions.md) and in the Notes, with what an exponent would change; *proved* kept for the statement without exponent. The clause « inverse … p. 47′ » is said to be not formalised. |
| M6 | Accepted for 79.98 (the margin of p. 95 on the exceptional rings, as read on the facsimile); the NB of p. 61 is not added (no statement of its own). |
