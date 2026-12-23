# Review of chapter 1 (folder 76): cellular n-maps and the combinatorial cube

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `68b9a96ed5f25ee298a4e32db86a27631e0d8de4` (GrothendieckArchivesProofs
  origin/main, the merge of GAP #343 at 10:59 UTC during this review; the review began on
  `ced1e6d`, and the only change to folder 76 between the two is `Folder76CubeFaces.lean`, read
  on the branch `folder76-cube-faces` at `f3f58c2`, identical to the merged file). Register at
  edition commit `3f9ae87` (unchanged up to `c1000ef`).
- Register: [chapter-1-cellular-maps.md](../chapter-1-cellular-maps.md), with
  [errata.md](../errata.md), [transcriptions.md](transcriptions.md) and the [README](../README.md).
- Sources read:
  - Our transcription, `transcripts/76/batch-01.fr.tex` to `batch-04.fr.tex`: pp. 2, 6, 15–28,
    38–42 and 45–62 whole, the labels of every other page.
  - The second transcription (Book IV), `76_scanPPP.tex` (scan = page + 1): pp. 25, 38, 50, 51,
    58, 60 and 62.
  - The facsimile `archives/batches/76/`: pp. 38 (Th. 1), 50 (the NB), 57–58 (case a)), 61 and
    62 (the formula and the figure). Viewed only; every crop deleted.
  - The Lean files `Folder76.lean`, `Folder76Orientations.lean`, `Folder76Hyperoctahedral.lean`,
    `Folder76FiniteGroups.lean`, `Folder76Projective.lean`, `Folder76CubeFaces.lean` and
    `Literature/Combinatorics/Alderliefste2612_00478TwoDarts.lean` (a check of an AI-produced
    paper, read as such, never as evidence). Statements read for every cited name, proofs read
    where a verdict rests on them; nothing compiled. No declaration outside these files carries
    `@[montpellier "76, …"]`.

These are private working notes, about 1977, two drafts and a model case. Many open points are
his own: « (fini ??) » and « Vérifier » on p. 2, « (confirmé ?) » on p. 4, « (compact ??) » on
p. 6, the « ?? » of p. 13, the question marks of pp. 3, 19, 45, 60 and 62, Th. 1–7 stated and
never proved, and p. 42, where he sets the essential image of Th. 1 as a programme. The register
keeps all of these out of the false count, which is right.

The three falsities hold as written. On each, both transcriptions agree and nothing is struck,
and the counterexample satisfies every hypothesis of the page: p. 45 (the page's own
`P_{B_G} · P_{G/B} = P_{B_T}` gives the inverse; the page's own case `GP(2)` fails too), p. 50 (a
maquette with `card 𝔹 = 2` is allowed), p. 62 (two opposite facets, `n ≥ 1`). For p. 62 the
figure and the next NB show that he meant cells, i.e. faces up to `σ`. The register says so and
keeps *refuted as written*, which is the rule. Proving the `σ`-form would make it *corrected*.

The hypothesis `n ≥ 3` is written three times: inside the bracketed NB of p. 53 (about the centre
of `𝔖_I`, not a hypothesis of the claim), between the lines of the Proposition of p. 60, and in
the title « Automorphismes des cubes gauches (`n ≥ 3`) » of p. 62. Nothing like it is on pp. 51
or 54. The register is right on each: `page53_center`, `page51` and `page54` hold for every `n`,
and `page60_two` shows that p. 60 needs its hypothesis.

Scale of the review. Every row was read against the page. Three rows are *to correct*. 76.54 has
the status *partial* where nothing of Th. 1 is proved. 76.40 gives an inaccurate reason for not
counting p. 25 false. 76.66 would become *proved* when #343's rows move, but the order reversal
of p. 49 is not in the Lean. Sixteen rows carry remarks. Most concern what #343 does and does not
give now that it is merged (M1), and conventions that differ from the other registers (M4).

`python3 scripts/check_register.py --gap <detached worktree of GAP origin/main at 68b9a96>` prints
OK. For *n-cartes cellulaires* it finds 7 Lean files (with `Folder76CubeFaces.lean`), 194
declarations, 56 citations and 112 statements: 12 proved, 1 corrected, 2 refuted, 19 partial,
69 not formalised, 1 reading to check and 8 ready, as in the README.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 76.1 | *faithful* |  |
| 76.2 | *faithful* |  |
| 76.3 | *faithful* |  |
| 76.4 | *faithful* |  |
| 76.5 | *faithful* |  |
| 76.6 | *faithful* |  |
| 76.7 | *faithful* |  |
| 76.8 | *faithful* |  |
| 76.9 | *faithful* |  |
| 76.10 | *faithful* |  |
| 76.11 | *faithful* |  |
| 76.12 | *faithful* |  |
| 76.13 | *faithful* |  |
| 76.14 | *faithful* |  |
| 76.15 | *faithful* |  |
| 76.16 | *faithful* |  |
| 76.17 | *faithful* |  |
| 76.18 | *faithful with remarks* | p. 7. A definition, *not formalised*, but the Lean column cites `sigma_mul_self`, `sigma_smul_ne` of the two-dart Literature file: one instance (`n = 2`) taken from a check of an AI-produced paper. Better in the Notes column (« an instance: … »), so that the Lean column of a *not formalised* row stays empty (M4). |
| 76.19 | *faithful* |  |
| 76.20 | *faithful* |  |
| 76.21 | *faithful* |  |
| 76.22 | *faithful* |  |
| 76.23 | *faithful* |  |
| 76.24 | *faithful* |  |
| 76.25 | *faithful* |  |
| 76.26 | *faithful* |  |
| 76.27 | *faithful* |  |
| 76.28 | *faithful* |  |
| 76.29 | *faithful* |  |
| 76.30 | *faithful* |  |
| 76.31 | *faithful with remarks* | pp. 20–21. Faithful. `IsFlagGeom` and `isFlagGeom` carry `@[montpellier "76, 20"]`; condition (a) is written on p. 21 (our transcription, `\page{21}`), (1) on p. 20. Minor (M4). |
| 76.32 | *faithful* |  |
| 76.33 | *faithful* |  |
| 76.34 | *faithful* |  |
| 76.35 | *faithful* |  |
| 76.36 | *faithful* |  |
| 76.37 | *faithful* |  |
| 76.38 | *faithful* |  |
| 76.39 | *faithful* |  |
| 76.40 | *to correct* | p. 25. The Notes say « The page takes it back ». Neither transcription supports that: after (d), « Donc il faut prendre » restates the same class (simplicial complexes with a vertex order total on each simplex), and the line breaks off on « (sur les simplexes seulement… ». The true reason not to count it false is that « sont ceux pour lesquels » can be read as the necessity alone (right) or as a characterisation (false: the boundary of a triangle with `0 < 1 < 2` has (a)–(d) and is not a flag complex). Rewrite the note; `triangleBoundary` is already in `Folder76.lean` if a refutation is wanted (M3). |
| 76.41 | *faithful* |  |
| 76.42 | *faithful* |  |
| 76.43 | *faithful* |  |
| 76.44 | *faithful* |  |
| 76.45 | *faithful* |  |
| 76.46 | *faithful* |  |
| 76.47 | *faithful* |  |
| 76.48 | *faithful* |  |
| 76.49 | *faithful* |  |
| 76.50 | *faithful* |  |
| 76.51 | *faithful with remarks* | p. 36. As 76.18: a definition, the Lean column cites the two-dart instance (`commute_sigma_zero_two`). Move to the Notes (M4). |
| 76.52 | *faithful* |  |
| 76.53 | *faithful* |  |
| 76.54 | *to correct* | p. 38. Status *partial* is not justified: no part of Th. 1 (passage to the isotopy category, full faithfulness, essential image) is proved. The cited `not_condS`, `not_condR` are facts about a two-element `G₂`-set in a check of an AI-produced paper; they bear on Th. 1 only through that paper's necessity theorem, which is not formalised. That makes the row *not formalised*, with the two-dart file named in the Notes as a lead, not evidence. Also missing from the row: the interlinear « Soit `n ≥ 1` », and the transcription divergence on the last words (ours strikes both « librement » and « sans pts fixes »; Book IV strikes only « sans pts fixes » and inserts « librement »; the facsimile shows « librement » above the struck words). Same meaning either way for involutions. Note too that p. 42 (« caractérisons l'image essentielle », Th. 7) takes the essential image up again as an open programme: one more reason not to count it false (M2). |
| 76.55 | *faithful* |  |
| 76.56 | *faithful* |  |
| 76.57 | *faithful* |  |
| 76.58 | *faithful* |  |
| 76.59 | *faithful* |  |
| 76.60 | *faithful with remarks* | p. 45. Faithful. The line « `Sl(3, 𝔽_q)` card … `b = q³(q − 1)² Σ b_{2i} q^i` » is not mentioned; it is the same number as the box (`card SL(3) = card GP(2)`), so no new row is needed, but the Notes could say it is covered. |
| 76.61 | *faithful with remarks* | p. 45. Verdict right: both transcriptions read `(1 − T²)^r` above `∏(1 − T^{2d_λ})`, unstruck, and the page's own `P_{B_G} · P_{G/B} = P_{B_T}` (with the arrow between `(1/(1 − T²))^r` and `∏ 1/(1 − T^{2d_λ})`) gives the inverse. Two remarks. (i) The test case `GL₂` (`r = 2`, `d_λ = 1, 2`) is in the page's scope (its table uses `card GL(2) = q(q − 1)²(q + 1)`, the formula with those values), but the page's own example is `GP(2)` (`d_λ = 2, 3`), where the written series gives `(1 − q)²/((1 − q²)(1 − q³))` against `(q + 1)(q² + q + 1)` points (by hand); citing that case too would stay closer to the page. (ii) *Corrected* rests on one instance of the corrected form (`GL₂` at `√q`); say « corrected form proved for `GL₂` » in the Notes (M6). |
| 76.62 | *faithful* |  |
| 76.63 | *faithful* |  |
| 76.64 | *faithful* |  |
| 76.65 | *faithful* |  |
| 76.66 | *to correct* | p. 49. The row cites `isFaceOf_cube_iff` and `faceEquiv` (GAP #343, merged during this review as `68b9a96`) for « an order-reversing bijection from the partial sections onto the non-empty faces ». The Lean gives a bijection onto the non-empty *closed* faces (the Notes say so) but states nothing on the order: neither declaration says that a larger partial section gives a smaller face. When #343's rows move, this one is *partial* unless a lemma `faceSet t ⊆ faceSet s ↔ s ≤ t` is added. `isFaceOf_cube_iff` is tagged `"76, 52–53"`, and the module doc puts faces ↔ partial sections on pp. 52–53; the Proposition is on p. 49. `faceEquiv` is untagged (M1, M4). |
| 76.67 | *faithful with remarks* | p. 49 (margin). The Notes are honest (« Uniqueness not there »), but the README plans to move all eight #343 rows to *proved*: this one is *partial* (existence of a disjoint opposite facet, `neg_notMem_of_ne_cube`; uniqueness and the « hyperplans d'appui parallèles » are not stated) (M1). |
| 76.68 | *faithful* |  |
| 76.69 | *faithful* |  |
| 76.70 | *faithful* |  |
| 76.71 | *faithful with remarks* | p. 50. Verdict right: the page takes any finite `𝔹` with a free involution, so `card 𝔹 = 2` (`n = 1`) is allowed; `t ↦ (2t + 1)/(t + 2)` has determinant `3`, its pole `−2` is off the segment, and `page50_proj_one` states the bijection, the fixed ends and the non-affinity. Book IV marks « peut » as struck in « on peut aussi écrire », against the « agreement » recorded in review/transcriptions.md; on the facsimile (viewed, not kept) « peut » looks written, not struck. It does not change the assertion; record the divergence (M5). |
| 76.72 | *faithful with remarks* | p. 50. No declaration of #343 states that a face is a cube: `faceSet s` is *defined* as the product of the sides, and `rank_eq` gives its dimension. That is the content, but « proved » needs a statement (e.g. an affine equivalence of `faceSet s` with `cube d`, `d = #{i | s i = none}`), or the row is *partial* when #343's rows move (M1). |
| 76.73 | *faithful with remarks* | p. 51. Proved on the maquette, as the Notes say. The passage to the flags of the convex cube goes through 76.66, whose Lean gives the bijection but not the order (see 76.66): the identification « maximal chains of partial sections = complete flags of faces » is therefore not yet a Lean statement. Acceptable as *proved* with that sentence in the Notes (M1). |
| 76.74 | *faithful* |  |
| 76.75 | *faithful* |  |
| 76.76 | *faithful* |  |
| 76.77 | *faithful* |  |
| 76.78 | *faithful* |  |
| 76.79 | *faithful* |  |
| 76.80 | *faithful* |  |
| 76.81 | *faithful* |  |
| 76.82 | *faithful* |  |
| 76.83 | *faithful with remarks* | p. 53. Faithful. The page adds « (valable en fait pour tt polyèdre convexe de dim `n` !) », a true claim (Euler's relation counting `C` itself) that the register does not record; #343's module doc lists it as not formalised. Mention it in the Notes or as a row (completeness). |
| 76.84 | *faithful* |  |
| 76.85 | *faithful* |  |
| 76.86 | *faithful* |  |
| 76.87 | *faithful with remarks* | p. 54. *Partial* is right. The three cited declarations carry no `@[montpellier]` attribute (the file says it is not attached to p. 54), unlike every other Lean-column citation of a proved or partial row in the other registers (M4). |
| 76.88 | *faithful* |  |
| 76.89 | *faithful* |  |
| 76.90 | *faithful* |  |
| 76.91 | *faithful* |  |
| 76.92 | *faithful* |  |
| 76.93 | *faithful with remarks* | pp. 57–58. Facsimile viewed (not kept): « `u_ε` est la [autom. struck] perm. non identique de `ε` » is what is written, and on p. 57 the formula is « `u = ?_ε × [id_I struck] u_I` », the first factor overwritten (`id` over another letter, or the reverse). Since both orbits are `u`-stable, `u` acts on `ε` by the identity; « la perm. non identique de `ε` » fits `σ`, which exchanges the two orbits, so the clause may describe `σ = u_ε × id_I` rather than contradict `u`. No verdict depends on it; *not formalised* stands (M7). |
| 76.94 | *faithful* |  |
| 76.95 | *faithful* |  |
| 76.96 | *faithful* |  |
| 76.97 | *faithful* |  |
| 76.98 | *faithful* |  |
| 76.99 | *faithful* |  |
| 76.100 | *faithful with remarks* | p. 60. Right. Book IV reads « En tout il y a 10 classes , » without the « ? » that ours has; the register quotes the « ? ». Record the divergence (M5). |
| 76.101 | *faithful* |  |
| 76.102 | *faithful* |  |
| 76.103 | *faithful with remarks* | p. 61. « `24 = 24` from `card_centralizer` »: `card_centralizer` gives `card Aut(C) = 48`; `card Aut⁺(C) = 24` needs the orientation character, not set up (76.86), and `page54` for `−1 ∉ Aut⁺(C₃)`. Injectivity of `Aut⁺(C₃) → Aut(Φ₀(C)/σ)` follows from `page60` with `page54`. Reword the Notes (M9). |
| 76.104 | *faithful* |  |
| 76.105 | *faithful* |  |
| 76.106 | *faithful with remarks* | p. 61. When #343's rows move this is *partial*, not proved: `neg_notMem_of_ne_cube` gives `F̄ ∩ σF̄ = ∅`; injectivity of `F̄ → P(E)` also needs that a line through `0` meets `∂C` only in `±x` (two points of `∂C` on one ray coincide, the sup norm being `1` on both), which is not stated (M1). |
| 76.107 | *faithful* |  |
| 76.108 | *faithful* |  |
| 76.109 | *faithful with remarks* | p. 62. Verdict right as written: both transcriptions and the facsimile read `[p(F̄) ⊂ p(F̄′)] ⇔ F̄ ⊂ F̄′`, unstruck, with `F̄` the closed face as on p. 61 (where `F̄ ∩ σF̄′` is written), and two opposite facets satisfy every hypothesis (`page62`, `n ≥ 1`). The figure (the square, the arcs « `a, c` » and « `b, d` ») shows he knew `p(F̄) = p(σF̄)`, and the next NB works with `Φ**/σ`: the intended statement is surely for cells, i.e. up to `σ`. The register says so. The corrected form (`F̄ ⊂ F̄′` or `F̄ ⊂ σF̄′`) is a few lines from #343's faces; proving it would make the row *corrected*, like p. 45 (M8). |
| 76.110 | *faithful* |  |
| 76.111 | *faithful* |  |
| 76.112 | *faithful* |  |

Counts: 93 *faithful*, 16 *faithful with remarks*, 3 *to correct* (76.40, 76.54, 76.66).

## Main comments

**M1. GAP #343 is merged; the eight *ready* rows do not all become *proved*.**
- Location: 76.66, 76.67, 76.72, 76.79, 76.80, 76.82, 76.83, 76.106; README (« pending GAP PR
  #343 », « they move … to *proved* once it is merged »).
- Observation: #343 was merged as `68b9a96` during this review; the merged
  `Folder76CubeFaces.lean` is the branch file read here, and lean-pool is now pinned upstream
  (`107e1d5`). Four rows become *proved* as cited: 76.79 (`neg_mem_faceSet_iff`), 76.80
  (`neg_notMem_of_ne_cube`), 76.82 (`faceCountDim_eq`), 76.83
  (`sum_neg_one_pow_mul_faceCountDim`). Four do not. 76.66 has no order reversal. 76.67 has no
  uniqueness. 76.72 has no statement that a face is a cube, only the definition of `faceSet`.
  76.106 lacks the radial step from `F̄ ∩ σF̄ = ∅` to injectivity into `P(E)`.
- Evidence: the statements of `isFaceOf_cube_iff`, `faceEquiv`, `rank_eq`,
  `neg_notMem_of_ne_cube`.
- Action: move the four complete rows to *proved* (names to the Lean column), and the other four
  to *partial*, unless short lemmas are added (order: `faceSet t ⊆ faceSet s ↔ s ≤ t`; face ≃
  cube; uniqueness of the disjoint facet; injectivity into `P(E)`). Update the README and
  issue 356, step 3.

**M2. Th. 1 of p. 38 (76.54) is *not formalised*, not *partial*.**
- Location: 76.54, § 3 III, README and issue 356 (« *Partial*: … Th. 1 of p. 38 (two-dart
  example, combinatorial half) »).
- Observation: *partial* means that part of the statement is proved. Here the Lean proves that
  one `G₂`-set fails two conditions of an AI-produced paper. It bears on Th. 1 only through that
  paper's theorem, which is not formalised, and it is not evidence. The row also omits the
  interlinear « Soit `n ≥ 1` » and the divergence on « librement » / « sans pts fixes ».
- Evidence: `not_condS`, `not_condR` (statements read); p. 38 in both transcriptions and on the
  facsimile; p. 42 (Th. 7, « caractérisons l'image essentielle »).
- Action: status *not formalised* (totals: partial 18, not formalised 70). Keep the two-dart file
  in the Notes as a lead. Add « Soit `n ≥ 1` », and p. 42 as his own reopening of the question.

**M3. 76.40: the page does not take back its claim.**
- Location: 76.40, § 3 II (« taken back by the page itself »), errata « Not counted false ».
- Observation: after (d), both transcriptions read « Donc il faut prendre les multiplicités
  [Book IV: maquettes] simpliciales avec une structure d'ordre … induisant un ordre total sur
  chaque simplexe ». That is a restatement, not a retraction. The claim is ambiguous: the
  necessity of (d) is right, and the characterisation fails for the boundary of a triangle.
- Evidence: checked by hand (the boundary of a triangle with `0 < 1 < 2` satisfies (a)–(d);
  every flag complex of a three-element chain contains the 2-simplex).
- Action: rewrite the note with the ambiguity as the reason not to count it false; optionally
  refute the characterisation reading with `triangleBoundary`.

**M4. Conventions that differ from the other registers (written without proof-rules.md).**
- Location: chapter § 3–4, Lean files.
- Observation:
  (a) In the Lean column, untagged declarations are cited for proved or partial rows:
  `signed_injective` (76.69), `antipody_commute` (76.81), `stdFlag` (76.78), and the three
  `Folder76Orientations` theorems (76.87; that file has no `@[montpellier]` at all).
  (b) Six tagged declarations are cited nowhere: `Folder76.not_prec_self` (the `G`-set one),
  `prec_of_mem`, `flagSS_prec_iff`, `flagSS_prec_trans`, `triangleBoundary_trans`, `card_F_one`.
  The other reviews check that every tagged declaration is cited.
  (c) Lean names in the Lean column of *not formalised* rows (76.18, 76.51): instances from the
  Literature check.
  (d) Tags that miss the page: `isFaceOf_cube_iff` « 76, 52–53 » for the Proposition of p. 49
  (and the module doc of `Folder76CubeFaces.lean` says pp. 52–53); `IsFlagGeom`, `isFlagGeom`
  « 76, 20 » for (a) of p. 21.
  (e) *ready* is used for rows whose Lean sat on an open PR, with the names in the Notes; in the
  other registers *ready* means not started. Moot now that #343 is merged (M1).
  (f) The list outside the count follows the status table as a paragraph. *Complexes cubiques*
  puts it under « ### Outside the count » in § 3, and *Polyèdres réguliers* in § 3. Minor.
  Statuses, the errata format (No., Page, What fails, Lean, Corrected form; « — » for misprints;
  the « Not counted false » paragraph) and the README totals follow the other registers.
- Evidence: `grep` of `@[montpellier "76` on origin/main against the citations of the chapter.
- Action: tag or stop citing (a). Cite or justify (b). Move (c) to the Notes. Retag (d) (a new
  attribute value, nothing renamed). Optionally align (f).

**M5. Three transcription divergences not in review/transcriptions.md.**
- Location: review/transcriptions.md.
- Observation: p. 38 Th. 1: ours strikes « librement » and « sans pts fixes »; Book IV strikes
  only the second and inserts « librement »; the facsimile shows « librement » written above the
  struck words. p. 50 NB: Book IV marks « peut » struck; on the facsimile it looks written. p. 60:
  Book IV has no « ? » after « 10 classes ». None changes a verdict. The p. 50 line contradicts
  the « agreement » recorded for « the NB on `Isom_proj` ».
- Evidence: Book IV scans 039, 051, 061; facsimile pp. 38, 50.
- Action: add three rows; amend the p. 50 agreement.

**M6. p. 45: say which instance is proved.**
- Location: 76.61, errata.
- Observation: the refutation and the corrected form are both for `GL₂` at `T = √q`. The page's
  worked case is `GP(2)` (`d_λ = 2, 3`), where the written series gives
  `(1 − q)²/((1 − q²)(1 − q³))` against `(q + 1)(q² + q + 1)` flags.
- Evidence: `page45_poincare`; checked by hand for `GP(2)`.
- Action: say « corrected form proved for `GL₂` » in the Notes. Optionally add the `GP(2)` case
  (`card GL(3)` is there already).

**M7. p. 58 (76.93): « perm. non identique » confirmed; a reading that removes the conflict.**
- Location: 76.93, review/transcriptions.md.
- Observation: the facsimile confirms the words. On p. 57 the first factor of
  `u = ·_ε × u_I` is overwritten, and the struck factor is `id_I`, not `id_ε`. Both orbits are
  `u`-stable, so `u_ε = id`. The non-identical permutation of `ε` is what `σ` induces, so the
  clause may be about `σ`.
- Evidence: facsimile pp. 57–58 (viewed, deleted).
- Action: replace « contradicts » by this reading, as a doubt; nothing else changes.

**M8. p. 62: up to `σ`.**
- Location: 76.109, errata.
- Observation: as written, with `F̄` the closed face (as on p. 61), the equivalence fails, and the
  page asserts it unstruck. The figure (`a, c` on one arc) and the NB on `Φ**/σ` show that he
  meant cells. *Refuted* is right by the rule.
- Evidence: `page62`; facsimile p. 62.
- Action: prove the `σ`-form from #343's faces and make the row *corrected*, like p. 45.

**M9. 76.103: « `24 = 24` from `card_centralizer` ».**
- Location: 76.103 (and 76.102).
- Observation: `card_centralizer` gives `48`. `Aut⁺(C)` is not defined in Lean (76.86).
- Evidence: statement of `card_centralizer`.
- Action: reword: injectivity from `page60` and `page54`; the count of `Aut⁺` is by hand.

**M10. The doubtful list (pp. 2, 6, 25, 38) is rightly not counted false.**
- Location: 76.3, 76.15, 76.40, 76.41, 76.54; errata.
- Observation: p. 2: the reading's poset (`d < c`, `a < b < c`) loses `d < c` when rebuilt, and
  satisfies the chain condition if that means Jordan–Dedekind (the page does not define it). He
  wrote « Vérifier » himself. p. 6: the suspension of a torus, as a regular cell complex, has
  sphere boundaries, the diamond property and two cells on each codimension-one cell, and is not
  a manifold. The sufficiency also invokes an axiom « 3′ » that p. 3 does not define. p. 25:
  see M3; the reading's example for 76.41 (three minimal elements under one element) satisfies
  (a′) + (d) and not (a), checked by hand. p. 38: see M2. All are asserted, unstruck. None is
  refuted in Lean, which is the register's criterion, applied as in the other registers.
- Evidence: checked by hand.
- Action: none, beyond M2 and M3. 76.40 and 76.41 would be cheap refutations in Lean.

**M11. Completeness.**
- Location: pp. 45, 53.
- Observation: two unlabelled claims are not in the register: the `SL(3, 𝔽_q)` line of p. 45
  (the same number as the box, so covered) and « valable en fait pour tt polyèdre convexe de dim
  `n` ! » after the Euler–Poincaré box of p. 53 (true, not formalised). No labelled statement is
  missing: every Prop., Cor., Lemme, Déf., Th., Rmq, Ex., Question and Axiome of pp. 2–62 has its
  row, and the struck Proposition of p. 53 is rightly outside the count.
- Evidence: our transcription, labels of every page; pp. 45–62 read whole.
- Action: add the remark of p. 53 to 76.83's Notes.

## Answers

23 December 2026, GAP [#391](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/391)
(squash-merged as `cc1ae43`) and the edition commit that adds this section. Each point was checked
against both transcriptions, the Lean on GAP `origin/main` and, for pp. 38, 50, 57 and 60, the
facsimile (viewed only, nothing kept). Transcription points are in `review/transcriptions.md` for
the next revision of `transcripts/76/`, which is not edited from the register; the modern reading
`76.modern.tex` is corrected where the review shows it wrong (pp. 25, 38, 50, 57–58, 60, 61, and
its summary of Th. 1, which still said « right only for `n ≤ 2` »).

| Item | Answer |
|---|---|
| 76.54, M2 | Accepted. *Partial* → *not formalised*: nothing of Th. 1 is in Lean, and the two-dart file is a check of an AI-produced paper (checked by no person), named in the Notes as a lead with `card_F_one`, never as evidence. The row now has « Soit `n ≥ 1` », the divergence on the last words, and p. 42 (Th. 7) as his own reopening of the essential image. On the facsimile « librement » is written above the struck « sans pts fixes », unstruck, as Book IV reads. Section III, errata « Not counted false » and the modern reading (footnote and header summary) follow. |
| 76.40, M3 | Accepted. Both transcriptions read « Donc il faut prendre … » as a restatement of the same class, breaking off; the page takes nothing back. The note now gives the ambiguity (necessary condition, right; characterisation, false for the boundary of a triangle) as the reason it is not counted false. No refutation added: the page does not assert the characterisation reading as finally written. The modern reading's « se reprend » is corrected. |
| 76.66, M1 | Accepted, by a Lean statement. New `faceSet_subset_faceSet_iff` (`76, 49`): the face of `t` lies in the face of `s` iff `t` extends `s`, so the bijection of `isFaceOf_cube_iff` / `faceEquiv` reverses the order. `isFaceOf_cube_iff` is retagged `76, 49` (was `52–53`; nothing renamed), and the file's module doc names p. 49. *Ready* → *proved*; the Notes say faces are closed in Lean where the page's `F(I′)` is the open face. |
| 76.67, M1 | Accepted, by Lean statements. `facetSection`, `faceSet_facetSection_injective` and `exists_facetSection` (`76, 49`): the elements of `𝔹` are the facets; `disjoint_faceSet_facetSection_iff` (`76, 49`): the facets not meeting the facet of `(i, b)` are exactly that of `(i, ¬b)`, which is `σF` (`flip_facetSection`). *Ready* → *proved*; the parenthesis on the supporting hyperplanes (uncertain reading) is not formalised and said so. |
| 76.72, M1 | Accepted, by a Lean statement. `faceEmbed_injective_and_image` (`76, 50`): the face of `s` is the image of `[−1, 1]^d`, `d = #{i ∣ s i = none}`, by an injective affine map (`faceEmbed`). *Ready* → *proved*. |
| 76.106, M1 | Accepted, by a Lean statement. `injOn_span_singleton` (`76, 61`): for a face `F̄ ≠ C`, `x ↦ ℝx` is injective on `F̄` (a coordinate is constant `±1` on `F̄`, `exists_coord_of_ne_cube`). *Ready* → *proved*. The modern reading gave only `F̄ ∩ σF̄ = ∅` as the reason; it now adds that two points of `∂C` on one line are equal or opposite. |
| 76.79, 76.80, 76.82, 76.83, M1 | Accepted: *ready* → *proved* with `neg_mem_faceSet_iff`, `neg_notMem_of_ne_cube`, `faceCountDim_eq`, `sum_neg_one_pow_mul_faceCountDim` in the Lean column. |
| 76.73 | Accepted: the Notes say that the passage to the flags of the convex cube goes through 76.66, whose order is now in Lean, and that the bijection of maximal chains with complete flags is not one Lean statement. *Proved* kept. |
| 76.109, M8 | Accepted, by a Lean statement. `image_span_singleton_subset_iff` (untagged, a correction): `p(F̄) ⊂ p(F̄′)` iff `F̄ ⊂ F̄′` or `F̄ ⊂ σF̄′`, for all faces of the cube. *Refuted* → *corrected*, with `page62` as the refutation of the form written; errata and modern reading updated. |
| M4 (a) | Accepted. `signed_injective` (76.69), `stdFlag` (76.78) and `antipody_commute` (76.81) are helpers and move to the Notes; those rows keep their tagged statements. For 76.87, `ncard_setOf_isOrientation` is now tagged `76, 54`, as the page's count under the two hypotheses it needs (connected flag graph, one orientation), and its file's doc says so; `isBalancedPartition_flagGraph_iff` and `exists_isOrientation_of_involutions` move to the Notes. *Partial* kept. |
| M4 (b) | Accepted for five: `Folder76.not_prec_self`, `prec_of_mem`, `flagSS_prec_iff`, `flagSS_prec_trans` are cited in 76.43 (they prove « `i < j` and a common majorant » and its semi-simplicial form), `triangleBoundary_trans` in 76.36 (with `triangleBoundary_not_hornFill`). `card_F_one` belongs to the two-dart check of an AI-produced paper and is named in the Notes of 76.54 only; its tag (like those of the five other declarations of that file) is the Literature file's own and is not cited as a proof. |
| M4 (c) | Accepted: the Lean columns of 76.18 and 76.51 are now « — », the two-dart instances in the Notes. |
| M4 (d) | Accepted: `isFaceOf_cube_iff` now `76, 49`; `IsFlagGeom`, `isFlagGeom` now `76, 20–21` ((1) and `D_d ≃ 𝔓^*(Δ_m)` on p. 20, (a) written on p. 21). |
| M4 (e) | Moot: no row is *ready* now. |
| M4 (f) | Accepted: the list is under « ### Outside the count » at the end of § 3. |
| M5 | Accepted, with one disagreement. Three rows added to `review/transcriptions.md` (pp. 38, 50, 60) and the p. 50 agreement amended. On the facsimile: p. 38 as the review says; p. 50, a horizontal stroke runs through « peut », which may be the pen line of the word or a striking (the review read it as written): left undecided; p. 60, the mark after « 10 classes » is small and can be read either way, and « 10 » is written over a « 4 ». The rows 76.54, 76.71, 76.100 point to them; no verdict changes. |
| M6, 76.61 | Accepted: « refutation and corrected form proved for `GL₂` » in the Notes and errata, and the `GP(2)` case by hand (`(1 − q)²/((1 − q²)(1 − q³))` against `(q + 1)(q² + q + 1)`). Not added in Lean. |
| M7, 76.93 | Accepted. On the facsimile p. 57 reads `u = id_ε × [id_I struck] u_I`, the first factor overwritten, and p. 58 « perm. non identique » (after a struck « autom. »). The Notes, `review/transcriptions.md` and a new footnote of the modern reading give the review's reading as a doubt: the clause fits `σ = u_ε × id_I`, not `u`. |
| M9, 76.103 | Accepted: injectivity from `page60` and `page54`; `card_centralizer` gives `48`, and `card Aut⁺(C) = 24` is by hand. |
| M10 | No action asked; none taken. |
| M11, 76.60, 76.83 | Accepted: the `SL(3, 𝔽_q)` line is said covered in 76.60; the remark « valable … pour tt polyèdre convexe » is in 76.83's Notes (right, not formalised). |
| 76.18, 76.51 | See M4 (c). |
| 76.31 | See M4 (d). |
| 76.87 | See M4 (a). |
| 76.100, 76.71 | See M5. |

New totals for folder 76: proved 20, corrected 2, refuted 1, partial 18, not formalised 70,
reading to check 1, ready 0; 112 rows. `python3 scripts/check_register.py --gap` on a detached
worktree of GAP `origin/main` (`cc1ae43`, which contains #391): OK for this register (7 Lean
files, 213 declarations, 64 citations, 112 statements).

### Step 4 (23 December 2026)

GAP [#394](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/394) (squash-merged as
`1ae9a5c`) takes up what the answers above left open:

- M9, 76.103: the map is now set up. `Folder76CubeAutomorphisms.lean` defines the orientation
  character `orient` (the determinant of `eᵢ ↦ ±e_{π i}`, `orient_eq_one_iff` for the real
  determinant), `Aut⁺(C)` as its kernel (index 2), and the action of `Aut(C)` on `Φ₀(C)/σ`.
  76.102 (`page60_ker`, `page60_vertices`, `page60_odd`) and 76.103 (`page61`) are *proved*.
- 76.97–76.100: `card_conjClasses_three` (ten classes) and `page60_classes` (the ten
  automorphisms written on pp. 59–60, with the margins' signs and class sizes and the page's
  orders), `page59_60_antipody`. 76.98–76.100 *proved*, 76.97 *partial* (its fixed faces are not
  formalised). The general classification 76.94–76.96 stays *not formalised*.
- M6, 76.61: the `GP(2)` case is in Lean (`page45_poincare_GP_two`); *corrected* kept.
- 76.3 and 76.41: one direction of each characterisation proved and an example against the other
  (`page2_card_le`, `page2_reading`, `page25_of_isFlagGeom`, `page25_reading`), as statements about
  a reading: p. 2 is marked « Vérifier », and the (a′) of p. 25 breaks off. *Not formalised* →
  *partial*; neither is counted false. 76.40 is not touched (M3).
- M5: the transcription points of pp. 38, 57, 58, 60 are applied to `transcripts/76/`; the
  « peut » of p. 50 stays undecided on the facsimile and is a reader question.

New totals: proved 25, corrected 2, refuted 1, partial 19, not formalised 64, reading to check 1;
112 rows.

