# Review of chapter 3 (folder 79): axiomatics, congruential, pregroupal, graphs with homotheties

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `fc59cfe6725a05429c206fc0bf31fe98a163d1e9` (GrothendieckArchivesProofs
  origin/main). Register at edition commit `41cafb5`.
- Register: [chapter-3-axiomatics.md](../chapter-3-axiomatics.md), with
  [errata.md](../errata.md), [transcriptions.md](transcriptions.md) and the
  [README](../README.md).
- Sources read:
  - Our transcription, `transcripts/79/batch-06.fr.tex` to `batch-09.fr.tex`: pp. 101–158 whole,
    pp. 159–177 for their labels and formulas.
  - The second transcription (Book IV, AI-produced; scan = page + 1): pp. 108, 142, 149, 152,
    154 and 175.
  - The facsimile: not viewed.
  - The Lean: in `Folder79.lean` `IsHomothetyGroup` and `IsHomothetyGroup.comm`,
    `homothety_fixed`, `homothety_adj`, `not_adj_scal`, the polygon block (`cyc`, `twist`,
    `twist_twist`, `twist_neg`, `twist_eq_self_iff`, `twist_eq_twist_iff`, `polygonAction`),
    `star`, `twistGraph`, `star_twistGraph`, `ToSix`, `eq_of_toSix`,
    `eq_of_toSix_of_ne_four`, `eq_of_toSix_or_octahedron`, `double_cone` (statement),
    `octahedron_toSix`, `octAnti_comm`, `toSix_scal`; `Folder79Matrices.lean` (`page109_square`,
    `page113_torus`, `page142_fails`, `page142_right`); `torus_conj` in `Folder83SL2.lean`.
    Statements read, proofs where a verdict rests on them; nothing compiled.

The axioms of these pages are definitions, and the register keeps them *not formalised*,
which is right. His own open points are many: « plausible » (p. 122), « n'a pas l'air
tautologique » (p. 117), « serait-ce conséquence de `T₀1`, `T₀2`, `T₀3` ? » (margin p. 114),
« J'ignore s'il existe … » (pp. 114–115), « il faudra y revenir ailleurs » (p. 120), the
questions of p. 142 for `n = 7, 8, 10`. None is counted false, rightly.

The one verdict holds. p. 142: both transcriptions read `Z′_9 ≃ ℤ/4ℤ` and « ordre 4 pour `n = 9`
et 18 », unstruck. `(ℤ/9)*/±1` has order 3, and the other values of the line are right (checked
by hand for 7, 11, 13, 14, 16, 17, 19, 20, 22, 26, 34, 38). The « 12 » for `n = 15, 30` is
inserted in Book IV and read with doubt in ours; the register rightly does not count it.

Scale of the review. Every row was read against the page. Four rows are *to correct*: 79.141
(*proved* rests on a check up to `n = 40`), 79.151 (the argument of the aside is legible in
both transcriptions), 79.156 (the Note names the wrong group, and a divergence of the two
readings on p. 154 is not entered), 79.167 (an errata line that Book IV's reading does not
bear out). Four rows carry remarks.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 79.103 | *faithful* |  |
| 79.104 | *faithful* |  |
| 79.105 | *faithful* |  |
| 79.106 | *faithful* |  |
| 79.107 | *faithful* |  |
| 79.108 | *faithful* |  |
| 79.109 | *faithful with remarks* | p. 109. The formula `χ_s(λ̇) = λ²` is `page109_square`. That `χ_s` is not injective is by hand and depends on `n`: for `n = 8`, `3² = 1²` with `3 ≠ ±1`, while for `n = 5` the map `Z′_5 → 𝔽₅*`, `λ ↦ λ²`, is injective. The page hedges (« on ne doit pas s'attendre que (29) soit injectif »), so *proved* concerns the formula. Say so. |
| 79.110 | *faithful* |  |
| 79.111 | *faithful* |  |
| 79.112 | *faithful* |  |
| 79.113 | *faithful* |  |
| 79.114 | *faithful* |  |
| 79.115 | *faithful* |  |
| 79.116 | *faithful with remarks* | pp. 114–115. The answer is right, and goes further than the Note says. For `{3,6}_(3,0)`, `G₀⁺ = (ℤ/3)² ⋊ C₆`, and the rotation `(x, y) ↦ (x − y, x)` has no fixed vector (`det(r − I) = 1`), so `N(H) = H` and the commutant `Z′` is trivial. Then `T₀3` holds vacuously and `T₀4` fails: the torus also answers the margin « serait-ce conséquence de `T₀1`, `T₀2`, `T₀3` ? » (by hand). For the regularity of `{3,6}_(b,c)` when `bc(b − c) = 0`, give H. S. M. Coxeter and W. O. J. Moser, *Generators and Relations for Discrete Groups*, § 8.4. |
| 79.117 | *faithful* |  |
| 79.118 | *faithful* |  |
| 79.119 | *faithful* |  |
| 79.120 | *faithful* |  |
| 79.121 | *faithful* |  |
| 79.122 | *faithful* |  |
| 79.123 | *faithful* |  |
| 79.124 | *faithful* |  |
| 79.125 | *faithful* |  |
| 79.126 | *faithful* |  |
| 79.127 | *faithful* |  |
| 79.128 | *faithful* |  |
| 79.129 | *faithful* |  |
| 79.130 | *faithful* |  |
| 79.131 | *faithful* |  |
| 79.132 | *faithful* |  |
| 79.133 | *faithful* |  |
| 79.134 | *faithful* |  |
| 79.135 | *faithful* |  |
| 79.136 | *faithful* |  |
| 79.137 | *faithful* |  |
| 79.138 | *faithful* |  |
| 79.139 | *faithful* |  |
| 79.140 | *faithful with remarks* | p. 140. `octahedron_toSix` shows that `σ ≠ 1` satisfies To 6 with `ν = 1`, not that `Z = {1, ε}`. The equality needs `Z ⊆ {1, σ}` (`commutant` with `exceptional_zmod_iff`: the commutant of `SL(2, ℤ/4)′` is `{1, σ}`, since `Z′_4 = 1`) and that `ε` centralises all of `G₀` (`octAnti_comm`, abstractly). Cite these too. |
| 79.141 | *to correct* | p. 141. *Proved* with `page142_right`, which checks `φ(n)/2 = 1 ⟺ n ∈ {3, 4, 6}` for `3 ≤ n ≤ 40` only. The page's « i.e. si `n ∉ {2, 3, 4, 6}` » is for every `n`, and `n = 2` is outside the check (in `ℕ`, `φ(2)/2 = 0`). Either *partial* with « checked for `n ≤ 40`; in general `φ(n) ≤ 2 ⟺ n ∈ {1, 2, 3, 4, 6}`, by hand », as 79.14 and 79.39 do with the same lemma, or prove the general statement (Mathlib has `Nat.totient_eq_one_iff`, not the case `φ(n) = 2`). That `n = 5` is the first case and `Z′_5 ≃ ℤ/2` is covered by the check (M3). |
| 79.142 | *faithful* |  |
| 79.143 | *faithful* |  |
| 79.144 | *faithful* |  |
| 79.145 | *faithful* |  |
| 79.146 | *faithful* |  |
| 79.147 | *faithful* |  |
| 79.148 | *faithful* |  |
| 79.149 | *faithful* |  |
| 79.150 | *faithful* |  |
| 79.151 | *to correct* | pp. 146–149. The Note says the aside « closes on its conclusion without a readable argument ». Both transcriptions read the argument of (56), p. 149: the abelianisation of `GL′(2, ℤ/n)^±` already takes its « universal » value `𝔽₂ × 𝔽₂` at `n = 4`, so `ε` factors through `(ℤ/4)*/±1 = Z′_4 = {1}` and is trivial. Book IV has « il est quand même évident a priori ». The argument is right (by hand: `diag(λ, 1)` reduces mod 4 into `GL^±(2, ℤ/4)`, where conjugation is inner). Rewrite the Note. The status can become *not formalised*, « right, by hand », unless a reading on the struck lines still needs the facsimile (M1). |
| 79.152 | *faithful* |  |
| 79.153 | *faithful* |  |
| 79.154 | *faithful with remarks* | pp. 151–152. Checked: `ν = ν(n) − 1 + ε` is the `𝔽₂`-dimension of `₂((ℤ/n)*)/±1`, and (65) follows. The row leaves out the second (65) (« `₂Z ≃ 𝔽₂²`, `G₀⁺ ∩ Z ≃ 𝔽₂` pour `n = 2ᵉ`, `e ≥ 3` », read alike in Book IV). The second half is right. The first is right for `₂((ℤ/2ᵉ)*)`; with `Z ≃ (ℤ/n)*/±1`, as on pp. 150–151, `Z` is cyclic of order `2^{e−2}` and `₂Z ≃ 𝔽₂`. This is the notation slip of p. 154 (79.156) again, so it is not counted. Mention it in the Notes. |
| 79.155 | *faithful* |  |
| 79.156 | *to correct* | pp. 153–155. (i) The Note « The page writes « `Z ≃ (ℤ/n)*` »: it is `T` (reading) » is wrong. The sentence of p. 154 says that `Z` acts freely on `S`, which `T` cannot (it fixes `s₀`). The intended correction is `Z ≃ (ℤ/n)*/±1`, as the [errata](../errata.md) line says (`Z ≃ (ℤ/n)*/±1`, and `T ≃ (ℤ/n)*`). Align the Note with the errata. (ii) A divergence not entered in [transcriptions.md](transcriptions.md): of the stabiliser of `(s₀, t₀)`, ours reads « dit « diédral », égal à `±1` », Book IV « de « déterminant » égal à `−1` ». Book IV agrees with `χ(τ_∞) = −1` of p. 156. Both read « contenu dans `G₀⁺` », which contradicts determinant `−1` (a slip for `G₀`). Enter it, and view the facsimile (M2). |
| 79.157 | *faithful* |  |
| 79.158 | *faithful* |  |
| 79.159 | *faithful* |  |
| 79.160 | *faithful* |  |
| 79.161 | *faithful* |  |
| 79.162 | *faithful* |  |
| 79.163 | *faithful* |  |
| 79.164 | *faithful* |  |
| 79.165 | *faithful* |  |
| 79.166 | *faithful* |  |
| 79.167 | *to correct* | pp. 174–175. The errata line (« `(τ₁τ_∞)³` under « `ρ_∞` » ») rests on our reading. Book IV reads `(τ₁τ₀)³` under `ρ_∞`, which is (21) of p. 164 and needs no correction. The divergence is not in [transcriptions.md](transcriptions.md). Enter it, view the facsimile, and drop the errata line if Book IV is right (chapter 2, M7). |
| 79.168 | *faithful* |  |
| 79.169 | *faithful* |  |

Counts: 59 *faithful*, 4 *faithful with remarks*, 4 *to correct* (79.141, 79.151, 79.156, 79.167).

## Main comments

**M1. The aside of pp. 146–149 has a legible end.**
- Location: 79.151.
- Observation: the conclusion « le caractère `ε` est trivial » comes with its reason, (56): the
  abelianisation is universal at level 4 and `Z′_4 = 1`. The struck lines of pp. 148–149 are
  another attempt (the case `n = 8`), rightly left out.
- Evidence: our transcription p. 149; Book IV scan 150 (« il est quand même évident a priori que
  `ε` se factorise par … `Z′_4 = {1}` »).
- Action: rewrite the Note; consider *not formalised* (right, by hand). A Lean check is cheap:
  `(GL(2, ℤ/4)^±/±1)_ab ≃ 𝔽₂ × 𝔽₂` by `decide`, and the reduction argument by hand.

**M2. p. 154: the group in the Note, and a divergence of readings.**
- Location: 79.156; [transcriptions.md](transcriptions.md); also our transcription, p. 156 (« D
  un voisin »), where Book IV reads a « rayon » (an orbit of `Z`), the word that p. 154 defines.
- Observation: see the row. The two readings differ on two words of p. 154 that bear on the
  argument (« diédral » / « déterminant », « ±1 » / « −1 »), and on « voisin » / « rayon » of
  pp. 154–156. Book IV's readings fit the argument of pp. 155–156.
- Evidence: Book IV scan 155.
- Action: correct the Note; enter the divergences; view the facsimile of pp. 154 and 156.

**M3. Statements about every `n` checked up to `n = 40`.**
- Location: 79.141 (*proved*), against 79.14 and 79.39 (*partial*) and 79.145 (whose Note says
  « checked up to 40 »).
- Observation: the same lemma `page142_right` carries *proved* in one row and *partial* in two
  others, for claims of the same shape. The general fact (`φ(n) ≤ 2 ⟺ n ∈ {1, 2, 3, 4, 6}`) is
  short to prove from `Nat.totient_eq_one_iff` and the multiplicativity of `φ`.
- Evidence: the statement of `page142_right` (`∀ n ∈ Finset.Icc 3 40`).
- Action: prove the general lemma, or make the three rows agree (*partial*, « checked for
  `n ≤ 40` »).

**M4. Completeness.**
- Location: pp. 102–177.
- Observation: every axiom (`T1`–`T3`, `T₀1`–`T₀6`, `To 1`–`To 7`, `T 7`, `T 8`, `GH 1`), every
  Remarque, NB and Question has a row. Not entered: the second (65) of p. 152 (see 79.154); the
  margin of p. 117 on `n ≥ 6`, mostly illegible; the margin of p. 157 « cette condition implique
  que `Z` est commutatif ». The last is the margin of p. 247 in an earlier form, and could go in
  the Notes of 79.159 with `IsHomothetyGroup.comm`.
- Evidence: our transcription, pp. 101–158 whole, pp. 159–177 by label.
- Action: add the two Notes.

## Answers

23 December 2026, GAP [#395](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/395)
(squash-merged as `c0af4a2`) and the edition commit that adds this section. Each point was checked
against the page, Book IV and the Lean on GAP `origin/main`; the places of the facsimile are
those of the pass of issue 273 (commits `d29b0db` to `db45f4e`, notes in
`docs/review/revision-145/79.md`), whose verdicts the register takes; no page was viewed again for
these answers. The references are collected in the [README](../README.md#references), and the
convention for questions and hedges the Lean answers is stated there
([Status](../README.md#status)).
Status changes in this chapter: 79.151 *reading to check* → *not formalised*
(chapter: not formalised 49 → 50, reading to check 2 → 1).

| Item | Answer |
|---|---|
| 79.141, M3 | Accepted, by a Lean statement: `totient_le_two_iff` (`φ(n) ≤ 2` iff `n ∈ {1, 2, 3, 4, 6}`, every `n > 0`) and `page141_nontrivial` (`79, 141`: `Z'_n ≠ 1` iff `n ∉ {1, 2, 3, 4, 6}`). *Proved* kept, now for every `n`; 79.14 and 79.39 cite `totient_eq_two_iff`, so the three rows agree. 79.145 is a list of values and stays « checked up to 40 ». |
| 79.151, M1 | Accepted. The end of the aside reads « il est quand même évident a priori que `ε` se factorise par (56) » (facsimile, #273, as Book IV); the Notes give the argument, right by hand; *reading to check* → *not formalised*. No Lean check added. |
| 79.156, M2 | Accepted. (i) The Note now says `Z ≃ (ℤ/n)*/±1`, as the errata. (ii) The facsimile reads « de « déterminant » égal à −1 » (Book IV's reading); « contenu dans `G₀⁺` » is then a slip for `G₀`, added to the errata line of p. 154; the `Z`-orbit is a « voyage ». Both in [transcriptions.md](transcriptions.md). |
| 79.167 | Accepted, settled on the facsimile: `(τ₁τ₀)³` under `ρ_∞`. Row corrected; errata line withdrawn. |
| 79.109 | Accepted: the Notes say that *proved* is the formula and that non-injectivity depends on `n`. |
| 79.116 | Accepted in part. Coxeter and Moser § 8.4 is cited for the regularity; the trivial commutant `Z'` of the torus is in the Notes as the review's argument, by hand. The margin of p. 114 now reads « (38) devrait venir avant `T₀1`, `T₀2`, `T₀3` » (facsimile, #273): it is not a question, so the torus does not « answer » it; the Notes say so. *Partial* kept, under the README's convention. |
| 79.140 | Accepted: `commutant`, `exceptional_zmod_iff` and `octAnti_comm` added to the Lean column. |
| 79.154 | Accepted: the second (65) is in the Notes, with the same slip, not counted. |
| M4 | Accepted: the margin of p. 157 is in the Notes of 79.159. The name of § VIII's structures is now « précongruentielles » (facsimile, pp. 132–135) in the title, § 1 and 79.133; p. 136 of our transcription still reads « prégroupale », next to a reader's check, and is left to a reader. |
