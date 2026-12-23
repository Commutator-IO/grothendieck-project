# Review of chapter 4 (folder 79): antipodisms, pregraphs and gauges, the loose leaves

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `fc59cfe6725a05429c206fc0bf31fe98a163d1e9` (GrothendieckArchivesProofs
  origin/main). Register at edition commit `41cafb5`.
- Register: [chapter-4-pregraphs-and-leaves.md](../chapter-4-pregraphs-and-leaves.md), with
  [errata.md](../errata.md), [transcriptions.md](transcriptions.md) and the
  [README](../README.md).
- Sources read:
  - Our transcription, `transcripts/79/batch-09.fr.tex` to `batch-15.fr.tex`: pp. 178–189,
    195–196, 211–213, 241–247 and 272–295 whole; the labels and formulas of pp. 190–270 (every
    Lemme, Proposition, Corollaire, Exemple, NB and section title of pp. 178–270 located).
  - The second transcription (Book IV, AI-produced; scan = page + 1): pp. 182, 188, 242, 249
    and 277.
  - The facsimile: not viewed.
  - The Lean: in `Folder79.lean` `IsArc`, `IsHomothetyGroup`, `IsTorus`, `sigma_sq`,
    `homothetyEquiv` (statement), `IsHomothetyGroup.comm`, `homothety_fixed`, `homothety_adj`,
    `homothety_common_nbr`, `homothety_dist_ge_three`, `exists_twist_of_zpowers_rot`,
    `star_line`, `twist_index`, `same_star_iff`, `double_cone`, `matA_*`, `octAnti_comm`,
    `commutant_dist`, `zmod_scal_dist_three`; `Folder79Matrices.lean` (`page109_square`,
    `page195_commutant`, `page272_counts`); `big_cell_inj`, `torus_conj` in
    `Folder83SL2.lean`; the Literature check `Alderliefste2612_00009Distance.lean` (header and
    statements of `dist_le_three_iff`, `twist_triangle_iff`, `edgesInStars_iff`,
    `strict_conditions`, `dist_eq_three`). The paper it checks (hexagon:2612.00009) is
    AI-produced and checked by no person. The `PSL13` and `Flags` files were read by their
    declaration names only. Nothing compiled.

These pages are the most private of the folder: a recapitulation that stops in mid-course
(« Cas des graphes triangulants », p. 270), then pencil leaves. Many open points are his own:
« J'ignore si cette condition est toujours satisfaite ! » (p. 183), « il faudra y revenir »
(p. 186), « faux » on his own torsor claim (p. 212), « caduc » (p. 213), « à prouver »
(p. 293), the « ? » of pp. 272, 275, 280 and 290. None is counted false, which is right.

The main results hold as stated. The « kif-kif » of p. 188 and the distance 3 are proved in the
coset graph, with the octahedral exception (the double cone of p. 275). The equivalence (88)–(89)
of p. 247 is proved in both directions for any group. The vertex-by-star lemma of p. 276 is
proved over any commutative ring. The table of p. 272 agrees with the counts (I checked by hand
the lines `[SL′]`, `[GP(1, ℤ/n)]`, `[P(M)]`, `[F_M*]`, `[F_M°]` as well).

Scale of the review. Every row was read against the page or its labels. Five rows are *to
correct*. Three errata lines (pp. 182, 242, 277) rest on readings of ours that Book IV does not
share, and on p. 277 our own transcription does not share them either (M1). The Note of 79.233
misdescribes `same_star_iff` (M2). 79.236 calls a hedge *proved* when the Lean answers it the
other way (M3). Five rows carry remarks.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 79.170 | *faithful* |  |
| 79.171 | *faithful with remarks* | pp. 180–181. The page's c) is « les `G_s` sont fermés et n'ont qu'un nombre fini de composantes connexes »: the finiteness is on the stabilisers. The Label (« `G` a real Lie group with closed stabilisers and finitely many components ») can be read as finiteness on `G`, and then the claim fails: in the connected affine group of `ℝ`, the stabiliser `U = ℤ` (integer translations) has a dilation conjugate `2ℤ ⊊ ℤ`. Reword. |
| 79.172 | *faithful* |  |
| 79.173 | *to correct* | p. 182. The Notes and the errata treat « pairs » as his slip for « finis ». Book IV reads « Dans le cas où les ordres des sommets sont finis » at this place. The slip may be a misreading of ours. Enter the divergence in [transcriptions.md](transcriptions.md), view the facsimile, and drop the errata line if Book IV is right (M1). |
| 79.174 | *faithful with remarks* | pp. 183–184. *Not formalised* with `η_H1` in the Lean column. `η_H1` is an instance from a check of an AI-produced paper and bears on the question only as an example. Move it to the Notes, so that the Lean column of a *not formalised* row stays empty (M4). |
| 79.175 | *faithful* |  |
| 79.176 | *faithful* |  |
| 79.177 | *faithful with remarks* | pp. 187–188. Right, and in the setting of the page (`H` arc-transitive, (H1), polygonal stars). Two remarks. (i) Both transcriptions read « donc la condition b) signifie aussi (31) a′) », where (31) is condition a): a slip worth one line in the errata, not counted. (ii) The Lean column lists sixteen declarations of the `PSL(2, 𝔽₁₃)` example (`η_smul`, `genus_eq`, `card_aut`, …). They are not statements of the page but the evidence that a) is a real condition. Keep `twist_triangle_iff`, `dist_le_three_iff`, `edgesInStars_iff`, `strict_conditions` in the column and move the example to the Notes (M4). |
| 79.178 | *faithful with remarks* | p. 188. Right. « For `ℤ/n` this is Singerman–Strudwick's Theorem 9 (reading) »: give a full bibliographic reference, or drop the attribution. The same names appear without reference in the docstrings of `zmod_dist_three` and `zmod_scal_dist_three`. |
| 79.179 | *faithful* |  |
| 79.180 | *faithful* |  |
| 79.181 | *faithful* |  |
| 79.182 | *faithful* |  |
| 79.183 | *faithful* |  |
| 79.184 | *faithful* |  |
| 79.185 | *faithful* |  |
| 79.186 | *faithful* |  |
| 79.187 | *faithful* |  |
| 79.188 | *faithful* |  |
| 79.189 | *faithful* |  |
| 79.190 | *faithful* |  |
| 79.191 | *faithful* |  |
| 79.192 | *faithful* |  |
| 79.193 | *faithful* |  |
| 79.194 | *faithful* |  |
| 79.195 | *faithful* |  |
| 79.196 | *faithful* |  |
| 79.197 | *faithful* |  |
| 79.198 | *faithful* |  |
| 79.199 | *faithful* |  |
| 79.200 | *faithful* |  |
| 79.201 | *faithful* |  |
| 79.202 | *faithful* |  |
| 79.203 | *faithful* |  |
| 79.204 | *faithful* |  |
| 79.205 | *faithful* |  |
| 79.206 | *faithful* |  |
| 79.207 | *faithful* |  |
| 79.208 | *faithful* |  |
| 79.209 | *faithful* |  |
| 79.210 | *faithful* |  |
| 79.211 | *faithful* |  |
| 79.212 | *faithful* |  |
| 79.213 | *to correct* | p. 242. The errata line takes (70 b) as written `u(s₀, t₀) = (s₀, λt₀)`, with « a sign overwritten before `s₀` », and as a slip. Book IV reads (70 b) as `u(s₀, t₀) = (λ⁻¹s₀, λt₀)`. That is (H1) for `λ⁻¹`, equivalent since `Z` is a group, and consistent with (72) and with `T_H` of p. 245. If Book IV is right, (70 b) needs no correction, and `IsHomothetyGroup` (`(λs₀, λ⁻¹t₀)`) is the page's condition up to `λ ↔ λ⁻¹`. Book IV also reads (69) as `{{uλs₀, uλt₀}}` against our `{{u(s₀), u(λt₀)}}`. Enter both divergences, view the facsimile, and revise the errata line and the Note (M1). |
| 79.214 | *faithful* |  |
| 79.215 | *faithful* |  |
| 79.216 | *faithful* |  |
| 79.217 | *faithful* |  |
| 79.218 | *faithful* |  |
| 79.219 | *faithful* |  |
| 79.220 | *faithful* |  |
| 79.221 | *faithful* |  |
| 79.222 | *faithful* |  |
| 79.223 | *faithful* |  |
| 79.224 | *faithful* |  |
| 79.225 | *faithful* |  |
| 79.226 | *faithful* |  |
| 79.227 | *faithful* |  |
| 79.228 | *faithful* |  |
| 79.229 | *faithful* |  |
| 79.230 | *faithful* |  |
| 79.231 | *faithful* |  |
| 79.232 | *faithful* |  |
| 79.233 | *to correct* | p. 276. The Notes say « Over any commutative ring (semi-local not needed), with the neighbours of one type only ». `same_star_iff` assumes, as the page's (*) does, the neighbours of every type: `∀ z, IsUnit (det2 x z) → det2 x' z = ± det2 x z`. Its proof uses only the `z = y + s x` with `x ∧ z = 1`, so the one-type form is true, but it is not what the declaration states. Either correct the Note to « every type, as (*) », or add the one-type statement to the Lean, which 79.49 (p. 45, « ou seulement pour un `i` ») would also use (M2). |
| 79.234 | *to correct* | pp. 276–277. The Notes and the errata say the page writes « `α − β ∈ ±(α − β)` » and correct it to `α + β ∈ ±(α − β)`. Both transcriptions read `α + β ∈ Λ* ⟹ α + β ∈ ±(α − β)` on p. 277 (ours: « `\alpha+\beta\in\pm(\alpha-\beta)` »; Book IV the same). The misprint comes from an older reading quoted in `79.modern.tex` (« page 277 écrite `α − β ∈ ±(α − β)` »). Drop the errata line and the Note, and correct the modern reading's footnote (M1). |
| 79.235 | *faithful* |  |
| 79.236 | *to correct* | p. 279. *Proved* is not a fitting verdict. The sentence is a hedge in the other direction: « il n'est pas vrai nécessairement qu'il n'y a pas d'autres éléments que `u`, `u′ = a(u)` ayant même étoile ». The Lean answers it: there are none, over any commutative ring (`same_star_iff`). What is proved is the negation of what he allows for. Use the treatment of a question answered (as for p. 113 in 79.116), for example *not formalised* with « answered: none, `same_star_iff` », or say explicitly in the Notes that *proved* refers to the answer (M3). |
| 79.237 | *faithful* |  |
| 79.238 | *faithful with remarks* | p. 280. *Proved* covers « Sommet déterminé par son étoile ? Pas vrai pour `ℤ/4` » (`zmod4_non_neighbours`, `same_star_iff`). The pencil Dém. on the same page, 1) and 2) give an `A₀`-chain `s, u, v, t`, is right by hand and not in the Lean. Say so in the Notes, or make the row *partial*. |
| 79.239 | *faithful* |  |
| 79.240 | *faithful* |  |
| 79.241 | *faithful* |  |
| 79.242 | *faithful* |  |
| 79.243 | *faithful* |  |
| 79.244 | *faithful* |  |
| 79.245 | *faithful* |  |
| 79.246 | *faithful* |  |
| 79.247 | *faithful* |  |

Counts: 68 *faithful*, 5 *faithful with remarks*, 5 *to correct* (79.173, 79.213, 79.233,
79.234, 79.236).

## Main comments

**M1. Three errata lines of this chapter are not borne out by the second reading.**
- Location: 79.173 (p. 182), 79.213 (p. 242), 79.234 (p. 277); [errata.md](../errata.md);
  `transcripts/79/79.modern.tex` (the footnote on p. 277).
- Observation: on p. 277 neither transcription has the misprint. On pp. 182 and 242, Book IV
  reads the form the register gives as the correction (« finis »; `(λ⁻¹s₀, λt₀)`). The other
  errata line of the chapter, p. 249 (labels of `T₀`, `T₁`), reads alike in both. The same
  holds in chapters 2 and 3 (pp. 44, 63, 175: see chapter 2, M7).
- Evidence: our transcription pp. 182, 242, 277; Book IV scans 183, 243, 278.
- Action: for each, a line in [transcriptions.md](transcriptions.md) and a look at the
  facsimile; until then the errata lines should say « our reading » rather than state his slip.
  p. 277 needs no facsimile: drop it.

**M2. `same_star_iff`: every type in the statement, one type in the proof.**
- Location: 79.233 (Notes), 79.49 (p. 45), 79.52 (p. 49).
- Observation: the page has the one-type form on p. 45 and p. 49 and the every-type form (*) on
  p. 276. The Lean states the every-type form. The Note of 79.233 says the contrary.
- Evidence: the statement of `same_star_iff`; its proof (`H'` uses only `y + s • x`).
- Action: correct the Note; better, add `same_star_iff_one_type` (the proof is the same), and
  cite it in 79.49, 79.52 and 79.233.

**M3. Verdicts on hedges and questions.**
- Location: 79.236 (*proved*), against 79.116 (*partial*, a question answered), 79.174 (*not
  formalised*, a question).
- Observation: the register has no single convention for « he wonders whether …; the Lean
  answers ». Here *proved* labels the negation of his sentence.
- Evidence: the three rows.
- Action: fix one convention in the README (e.g. *not formalised*, « answered: … ») and apply it.

**M4. The Lean column of rows that rest on the Literature example.**
- Location: 79.174, 79.177.
- Observation: the declarations of the `PSL(2, 𝔽₁₃)` example come from the check of an
  AI-produced paper. They show that (H1) does not imply condition a), and they are not
  statements of the page. In the Lean column they make a *not formalised* row look formalised
  (79.174) and bury the four declarations that do prove 79.177.
- Evidence: the docstrings of `Alderliefste2612_00009Distance.lean`.
- Action: move them to the Notes (« an example: … »).

**M5. Completeness.**
- Location: pp. 178–295.
- Observation: every labelled statement located on pp. 178–270 (the Proposition and Corollaires
  1–2 of pp. 195–196, the Exemples of p. 203, the Lemme in the margin of p. 212, the Lemme of
  p. 220, the Ex. of p. 234, the NBs of pp. 185, 231 and 233, the section titles of
  pp. 235, 238 and 270) has its row, and the leaves of pp. 272–295 are covered. Not entered,
  rightly: the struck Lemme of p. 194, the « caduc » Scholie of p. 213, the blue-ink sentence of
  p. 282. The « fragment » computations of p. 282 (`card A = N/2`, `ν(N/2)/3` faces) fall
  under 79.239–79.240; they could be named there.
- Evidence: our transcription as listed above.
- Action: optional.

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
| 79.173, 79.213, 79.234, M1 | Accepted, settled on the facsimile (#273): p. 182 reads « finis »; p. 242 (70 b) reads `(λ⁻¹s₀, λt₀)`, (H1) for `λ⁻¹` (and (69) `{{uλs₀, uλt₀}}`, its first element flagged); p. 277 reads `α + β`. The three errata lines are withdrawn, the rows and § 3 say what the page has, the docstring of `IsHomothetyGroup` says it too (GAP #395), and the modern reading was already corrected by the pass. 79.213 stays *partial* (the definition is formalised in the coset graph only). |
| 79.233, M2 | Accepted, by a Lean statement: `same_star_iff_one_type` (one type, p. 45); the Note now says that `same_star_iff` assumes every type, as (*). Cited in 79.49, 79.52 and 79.233. |
| 79.236, M3 | Answered by a convention, now in the [README](../README.md#status): a question or hedge the Lean answers is *proved* (complete answer) or *partial*, whatever the direction, with the answer in the Notes — as 68.81 (*proved*, his « Existence … ? ») and 10.126 (*partial*, answered « no » in part). 79.236 keeps *proved*, its Notes saying that it is the answer (no other vertex) to a hedge he does not assert; 79.116 (*partial*) and 79.174 (*not formalised*, unanswered) fit the same rule. |
| 79.174, 79.177, M4 | Accepted: `η_H1` leaves the Lean column of 79.174, and the sixteen declarations of the `PSL(2, 𝔽₁₃)` example leave that of 79.177; both Notes name them as an example from the check of an AI-produced paper, checked by no person. |
| 79.177 (i) | The letter « b) » of p. 188 is the one of (30) before he exchanged a) and b) on p. 187 (facsimile, #145); one line in the errata, not counted. |
| 79.171 | Accepted: the row says that the stabilisers are closed with finitely many components. |
| 79.178 | Accepted: Singerman and Strudwick, Theorem 9, with the full reference (README). |
| 79.238 | Accepted: the Notes say that the pencil Dém. is right by hand and not in Lean; *proved* covers the « Pas vrai pour `ℤ/4` ». |
| M5 | Not taken: the computations of p. 282 are drafts under 79.239–79.240 and do not change them. The word « rayons » of pp. 228–234 is now « voyages » / « covoyages » (facsimile, #273) in § 1, § 2 and the rows 79.206–79.223. |
