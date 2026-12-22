# Review of chapter 1 (folder 71): the Jordan curve theorem

- Date: 22 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `8f1f0d742bcdff916733e2c55af820e94eeeacd3` (GAP origin/main); register as of
  edition commit `b3c1e3e`
- Register: [chapter-1-jordan-curve.md](../chapter-1-jordan-curve.md)
- Sources read: our transcription `transcripts/71/batch-01.fr.tex`, `batch-02.fr.tex`,
  `batch-03.fr.tex` (pp. 1–47, whole); the second transcription, Book V, scans 003–048 of folder 71
  (scan = page + 1); the modern reading where the register cites it; the facsimile, viewed only, at
  pp. 5, 10, 11 and 29. Lean read, not compiled: `Grothendieck/Topology/Folder71.lean`,
  `Grothendieck/Topology/Folder71Polygons.lean`, `Grothendieck/GroupTheory/Folder71Hurwitz.lean`
  (the only files carrying `@[montpellier "71, …"]` on origin/main: 35 attributed declarations).

These are working leaves, several struck, and his marginal notes on another author's mémoire. Many
of the gaps below are his own: p. 5 ends on « vérifier … », its 6) carries the margin « vérifier
l'énoncé précis… », p. 13 stops on « Prouvons que », p. 29 breaks off at (ii). Four lines are *to
correct*, all for the reading of the page rather than for the Lean: three places where Book V and
the facsimile read something our transcription did not (pp. 5, 10, 11), and an erratum (p. 29)
that rests on a symbol the two transcriptions read differently.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 71.1 | *faithful* | p. 2. Book V has the same `Γ_1 = Γ_2 ∪ Γ_3` without primes and the same doubtful last member; the misprint entry in the errata is right. |
| 71.2 | *faithful with remarks* | p. 5. Book V reads the opening firmly (« qui est aussi la somme amalgamée »); the two « uncertain » flags of the register can cite it. Not formalised because gluing is not set up: accurate. |
| 71.3 | *faithful with remarks* | p. 5. The illegible word is « imm[ersion] » on the facsimile, and Book V reads « c'est une imm fermée en les pts de `∐C_i` ». The status *reading to check* can stay for the joining word (« i.e. » in ours, « c'est » in Book V), but the register's « illegible word, « fermée » uncertain » should become « closed immersion at the points of `∐C_i` (Book V, facsimile); joining word uncertain ». Missing from `review/transcriptions.md`. |
| 71.4 | *faithful* | p. 5, `five_check`, `five_check_iff`. The page's `C_i` is that of p. 7 (`Ū_i \ U_i`); `five_check` uses exactly `K̇ ⊆ ⋃ U_i` and pairwise disjointness, no more. |
| 71.5 | *to correct* | p. 5. The heading is not « Lemme d'immersion »: the facsimile and Book V read « 6) Énoncé d'invariance de `𝒳` par rapport au remplacement de `K` par `K* ⊂ K` … pourvu que » (« pourvu que » is legible). It is an invariance statement with conditions (`K̇* ⊆ ⋃U_i`, `C_i ⊆ Ū*_i ∩ Ū'*_i`, « il suffit que » `int K* ⊇ ⋃C_i`) and his own margin « vérifier l'énoncé précis… ». Not formalised stays right, but the label, the summary (« no statement is written ») and the README's « immersion lemma » should change, and the divergence go to `review/transcriptions.md` (M2). |
| 71.6 | *faithful* | p. 6, struck; `Σ_d` undefined. |
| 71.7 | *faithful with remarks* | p. 7, `five_closure`, `five_isLocallyClosed`. Prime: facsimile and Book V agree with the register. The page also assumes « `C_i ⊂ (K − Ū_i)⁻` »; the Lean drops it (more general, harmless), and the register should say so. `five_closure` needs no closedness of `K`; `five_isLocallyClosed` uses it. |
| 71.8 | *faithful* | p. 7. Book V underlines `U_i \ C_i` as written; *reading to check* is right. |
| 71.9 | *faithful with remarks* | p. 7, `five_W`. « `W ⊆ X_i` est une immersion ouverte »: the Lean proves the inclusion only; openness of `W` needs `K` closed, which `five_W` does not assume. Immediate, but « proved » should say the inclusion is what is proved. |
| 71.10 | *faithful with remarks* | p. 7. Book V reads the last line (« la somme amalgamée de tous les `X_i` sur `W` est un espace… », several words unsure); the register's « read only in part » can cite it. |
| 71.11 | *faithful* | p. 9, `pair_*`. Statements match a)–d) symbol for symbol; `pair_d_not_imp_a` (`U = V = ∅` in `Unit`) satisfies d) and not a). The mark after d) is in Book V as an insertion « ⇐ » or « ? »; not calling d) false is the right call. |
| 71.12 | *faithful* | p. 9, `exists_pair_iff`: « `∁Ū` dense dans `∁U` » is `Uᶜ ⊆ closure (closure U)ᶜ`. |
| 71.13 | *faithful with remarks* | p. 9, `three_*`. Counterexample checked against every hypothesis of the page, as read in both transcriptions: `K = {0}` closed, `U_K = K = K ∩ ℝ`, `U'_K = ∅ = K ∩ ∅`, `Ū_K = K \ U'_K`, `Ū'_K = K \ U_K`, the inserted common-frontier equality (`Ū_K \ U_K = Ū'_K \ U'_K`, both empty), `B ∩ C = ∅`; then `V = ℝ \ {0} ≠ ∁Ū = ℝ`. The page states 3) in a general space, so « false as written » stands. Remarks: Book V reads « deux ouverts rel. de `X` » (ours « de `K` »), irrelevant since `U_K ⊆ K`; Book V alone has the underbraces « diff. `C` » and « diff `B` » under `V ⊂ X_1 ⊂ V̄` (`X_1 \ V = C`, `V̄ \ X_1 = B`), both true from `three_V_eq` and `three_U_eq_compl_closure`, and worth a line. |
| 71.14 | *faithful with remarks* | p. 9, `three_cor*`. The links « closed in `X` ⟺ `B̄ ∩ C = ∅` » and « `K̇ ∩ C = ∅` suffices » are proved; « closed in `B ∪ C` » and « sommand topolog[ique] » (Book V) are not stated in Lean. The first is immediate (`B̄ ⊆ B ∪ C`); `review/transcriptions.md` says « the Lean proves every link », which overstates by these two. |
| 71.15 | *to correct* | p. 10. The exponent is **2**, not 3: on the facsimile the superscript of the heading and of the three computed lines is the same glyph as the index of `λ₂`, and as the clear `t²` of the first two lines (which our transcription itself reads `t²`). Book V reads « `t² = int(λ₀)` » (underlined) and `t²(λ₀)`, `t²(λ₁)`, `t²(λ₂)`. So the page computes `t²` and says so: `t_t` proves exactly its computation (`t² = int(λ₁λ₂) = int(λ₀⁻¹)`), and `t_cube_not_inner` answers a reading that is not on the page. What remains is that the heading writes `int(λ₀)` where his own computation gives `int(λ₀⁻¹)`, with his convention `int(g)x = gxg⁻¹` (the line `int(λ₁λ₂)λ₁ = λ₁λ₂λ₁λ₂⁻¹λ₁⁻¹`); in the free model they differ. Not to be called false (the group is not on the page and the heading is an aim). Action in M1. |
| 71.16 | *faithful with remarks* | p. 11, `three_false`, `three_pseudoPartition`. The same `K = {0}` meets `K̇ ∩ C = ∅` and gives `Ū ∩ W̄ = ∅ ≠ B` (with `W = V ∩ V' = ℝ \ {0} = ∁K`). The page's last line (`K = closure(U ∪ U')`, `Int K = U ∪ U' ∪ C`) is not stated in Lean but follows from the fields of `IsPseudoPartition` (by hand); the register could say « derivable », not proved. |
| 71.17 | *faithful with remarks* | p. 11, `four_iff`. a) matches both transcriptions. The definition of pseudo-partition is ours and contains the three closure equalities, so part of b) ⟹ a) is definitional; the register says the definition is ours, which is the needed caveat. A model exists (`ℝ`, `U = (−∞,0)`, `W = (0,1)`, `U' = (1,∞)`). |
| 71.18 | *to correct* | p. 11. The sentence is not « Je reviens aux données »: the facsimile and Book V read « Il revient au = [même] de se donner (pour `X` fixé) `U, U', W` satisfaisant les conditions équ. a) b) — `K`, et `U_K, U'_K` (fermé de `X`; ouverts de `K`) satisfaisant » the system. It is a stated equivalence of data, the converse of 3). With the correspondence of 3) it inherits the gap of 71.13: for `K = {0}`, `U_K = K`, `U'_K = ∅` the system holds, and the associated `U = U' = ∅`, `W = ℝ \ {0}` fail a) (`Ẇ = {0} ⊄ closure (U ∪ U') = ∅`; checked by hand). Recommend: correct the label and summary, record the reading in `review/transcriptions.md`, and mark it *suspect* (or *corrected* with the hypothesis `B ⊆ Ū`, `B' ⊆ Ū'` once a Lean statement exists), not « not formalised, partly illegible » (M3). |
| 71.19 | *faithful* | p. 12, struck. |
| 71.20 | *faithful* | p. 12, struck question. |
| 71.21 | *faithful* | p. 13. Book V's diagram has the same arrows. |
| 71.22 | *faithful* | p. 13, `theta_a_fortiori`: the « a fortiori » step and nothing more, as the register says. Book V reads « ou » before `E − Γ_2` and « a fortiori » inserted; same sense. |
| 71.23 | *faithful* | p. 13; the page stops at « Prouvons que ». |
| 71.24 | *faithful with remarks* | p. 16. Book V reads the index set as « ens : trois él. » (ours: « ensemble » uncertain, then illegible). If so, the register's caveat « for more than three arcs `Γ_i` is not a closed curve » answers a case the page excludes; add the divergence to `review/transcriptions.md`. |
| 71.25 | *faithful with remarks* | p. 16, `sixteen_b_*`. `sixteen_b_not_preconnected` adds `C` nonempty (harmless: `C` is a curve) and works in any space. `sixteen_b_isClopen` proves `U ⊆ ∁C` and `Ū ∩ ∁C = U` (relatively closed; open is a hypothesis): fine, but « `U` is then a component » of the margin is not proved, and needs a) — the register's « partial » covers it. |
| 71.26 | *faithful with remarks* | p. 18, `eighteen_*`. Both transcriptions agree on every symbol. The added hypothesis (`Γ \ Γ'`, `Γ' \ Γ` nonempty and preconnected instead of « `I` an arc not reduced to a point ») is stated in the register. No model in the file; an obvious one exists (two squares with a common side). `eighteen_dichotomy` does not need `Γ' \ Γ` nonempty; `eighteen_a_iff` does. Moise cited as lean-pool cites it, « not checked »: acceptable. |
| 71.27 | *faithful* | p. 18. Checked by hand in both cases: `Int Γ''`, `Ext Γ''` and the two seven-part partitions are right; Book V places the added `Ext Γ ∩ Ext Γ'` / `Ext Γ` insertions as ours. |
| 71.28 | *faithful* | p. 20. Book V « faut | faux »; *reading to check* is right. |
| 71.29 | *faithful with remarks* | p. 21. True. The Notes column gives no reason for « not formalised »; say « polygonal arcs and vertex sets not set up » (same for 71.35, 71.36, 71.40, 71.43, 71.44, M5). |
| 71.30 | *faithful* | p. 21. |
| 71.31 | *faithful* | p. 22. Book V places the inserted « si `D_x ⊂ D'_x` » as ours. |
| 71.32 | *faithful with remarks* | p. 29. Book V reads `Φ := S(Γ) ∩ (T − {s, s', s''})` with `T`, not `T̊`, and a clause « `S(Γ) ∩ ]s', s''[ ≠ ∅` » just before it, at the end of the struck passage; on the facsimile the sideways line is dense and I could not settle the ring over `T`. Unrecorded divergence; it bears on 71.33. The verdict « true for `s` a convex vertex » is plausible; checked only in outline. Book V also reads, on p. 36, his pencil repair « prendre le sommet de `Γ` [dans `T̊`] qui est à dist. max. de la droite `(s's'')` », which links 71.32 to 71.42–71.43. |
| 71.33 | *to correct* | p. 29, errata row 71.33. The erratum « the case where no vertex is inside `T` but `Γ` meets `]s', s''[` is not covered » rests on reading `T̊` in `Φ`; with Book V's `T` (and its clause on `S(Γ) ∩ ]s', s''[`), vertices on `]s', s''[` are in `Φ` and that case is the page's. Until the facsimile is settled, the erratum should be qualified « under our reading `T̊` » and the divergence recorded; « `t ≠ s` » allowing a neighbour of `s` stands in both readings (Book V: « `t ≠ s` » with an unsure prime). |
| 71.34 | *faithful with remarks* | p. 29. Book V reads the ring over `T` in (i) as struck, i.e. `Γ ∩ T = [s, s'] ∪ [s, s'']`, the register's corrected reading; record it in `review/transcriptions.md` as support. Book V also reads `[s', s']` in (ii), an evident slip. |
| 71.35 | *faithful with remarks* | p. 31. True. No reason given for not formalised (M5). |
| 71.36 | *faithful with remarks* | p. 31. True. No reason given (M5). |
| 71.37 | *faithful* | p. 31 (Book V writes `∂E(C)` for `∂E(Γ)`, a slip). |
| 71.38 | *faithful with remarks* | p. 31. True; and for lean-pool's `PolygonalCircle` it is already available (`exteriorRegion` is defined for every polygon), so « not formalised » could become a one-line *proved* (M5). |
| 71.39 | *faithful with remarks* | p. 32. Book V numbers the annotated lemma « VII », ours « VIII »; the mémoire's own later references (« corollaire à la démonstration du lemme VIII ») support ours. Record it. |
| 71.40 | *faithful with remarks* | p. 33. True given Lemme VII. No reason given (M5). |
| 71.41 | *faithful with remarks* | p. 35, `lemmeXI_false_three`. Faithful to the mémoire's Lemme XI with distinct vertices. Book V reads his ink insertion in the statement as « à `n > 3` | `≥ 3` côtés » (unsure); if `>`, the ink insertion is his correction answering the pencil, which would also help attribute the pencil. Worth a line in `review/transcriptions.md`. |
| 71.42 | *faithful* | p. 35; Book V has the same « faux » and the same repair. |
| 71.43 | *faithful with remarks* | p. 36. True. No reason given (M5). |
| 71.44 | *faithful with remarks* | p. 37. True. No reason given (M5). |

Counts: 17 faithful, 23 faithful with remarks, 4 to correct.

## Main comments

**M1 — Page 10 is about `t²`, not `t³`.**
*Location:* 71.15 (p. 10); errata row 71.15; issue #316 « Not called false … the heading
`t³ = int(λ₀)` »; docstrings of `Folder71Hurwitz.lean`.
*Observation:* the heading and the computed lines carry the exponent 2 (same glyph as the index of
`λ₂`; Book V reads `t²` throughout). The page then states `t² = int(λ₀)` and computes
`t² = int(λ₁λ₂) = int(λ₀⁻¹)`. The register's reading (heading `t³`, computation « that of `t ∘ t` »)
and the theorem `t_cube_not_inner` rest on our transcription's `t³`.
*Evidence:* facsimile p. 10 (viewed, rotated); Book V scan 011; `Grothendieck.Folder71.t_t`
(checked by hand: `t(t λ₂) = t λ₁ = (λ₁λ₂)λ₂(λ₁λ₂)⁻¹`).
*Action:* correct our transcription (`t³` → `t²`, five places) and add the row to
`review/transcriptions.md`; 71.15 becomes *proved* for the computation (`t_t`) with the remark
that the heading has `int(λ₀)` where the computation gives `int(λ₀⁻¹)` (an inverse, not called
false); drop or re-describe `t_cube_not_inner` in the register and in GAP (it is true but answers no
line of the page); update the errata row and #316's wording.

**M2 — Page 5, 6) is an invariance statement.**
*Location:* 71.5, 71.3, 71.2 (p. 5); README « an immersion lemma announced »; chapter § 1.
*Observation:* « 6) Énoncé d'invariance de `𝒳` par rapport au remplacement de `K` par `K*`, … pourvu
que … »; and « `𝒳 → X` … une imm[ersion] fermée en les pts de `∐C_i` ».
*Evidence:* facsimile p. 5 (viewed); Book V scan 006.
*Action:* relabel 71.5 and rewrite its summary; replace the illegible word of 71.3; three rows in
`review/transcriptions.md`. Statuses can stay (not formalised; reading to check).

**M3 — Page 11, the last paragraph is an equivalence, with the gap of 3).**
*Location:* 71.18 (p. 11).
*Observation:* « Il revient au même de se donner » the open triple satisfying a), b) or the closed
`K` with `U_K, U'_K` satisfying the displayed system. Read with the correspondence of 3), the second
datum does not always give the first: `K = {0}` (as in `three_false`).
*Evidence:* facsimile p. 11 (viewed); Book V scan 012; checked by hand.
*Action:* correct label and summary; status *suspect* (counterexample not in Lean) or *corrected*
after a Lean statement with `B ⊆ Ū`, `B' ⊆ Ū'`; add an errata row; record the reading. These are
working notes and the equivalence is plainly meant under the nondegeneracy that 3) also misses; the
erratum should say it is the same missing hypothesis, not a second error.

**M4 — `review/transcriptions.md` misses several divergences that bear on statements.**
*Location:* pp. 5, 10, 11, 16, 29, 32, 35.
*Observation:* besides M1–M3: p. 16 index set « trois él. » (Book V); p. 29 `T` / `T̊` in `Φ` and
the clause on `S(Γ) ∩ ]s', s''[` (71.32, 71.33), and the struck ring in (i) (71.34); p. 32 lemma
number VII / VIII (71.39); p. 35 « `n > 3` » / « `n ≥ 3` » (71.41). Also the « Lean proves every
link » of the p. 9 Cor. row overstates (71.14).
*Evidence:* Book V scans 017, 030, 033, 036; checked by hand.
*Action:* add the rows; qualify errata row 71.33 by the reading.

**M5 — Reasons for « not formalised ».**
*Location:* status table rows 71.29, 71.35, 71.36, 71.38, 71.40, 71.43, 71.44 (empty Notes).
*Observation:* the brief and #316 ask for a reason on each such row. The reasons are uniform
(polygonal arcs, convex hulls as polygons, visibility not set up in GAP or lean-pool). 71.38 is
within reach: lean-pool defines `exteriorRegion` for every `PolygonalCircle`.
*Evidence:* reading of `Folder71Polygons.lean` and its imports' names; checked by hand.
*Action:* fill the Notes column; optionally state 71.38 in Lean.

**M6 — Completeness: his marks with mathematical content not in the count.**
*Location:* pp. 22, 28, 30, 36 (mémoire pages).
*Observation:* the register counts some of his marks (71.28, 71.31, 71.39–71.44) but not: p. 28,
the margin « NB `s, s'` appartiennent à une arête de `C`, et … `x` et `C` sont de part et d'autre de
cette droite » on Lemme V (a statement; true when `C` has nonempty interior, false in the degenerate
case `C` a segment, which the mémoire's convention allows; checked by hand); p. 30, his correction of
b) to `S(∂E(Γ)) ⊆ S(Γ)` (true); p. 22, the insertions on Définition 1 (« non vides ! », the two
components « l'une dans int Γ, l'autre dans Ext Γ », « `V` non rel. compact ») — corrections of a
definition rather than statements; p. 36, the pencil repair of 71.32 read by Book V.
*Evidence:* our transcription pp. 22, 28, 30; Book V scans 023, 029, 031, 037.
*Action:* add the p. 28 NB as a statement (71.45 or with a renumbering), with the remark on its
nondegeneracy; mention pp. 22, 30, 36 under 71.31, 71.36–71.38 and 71.32, or say in the chapter's
preamble why such marks are left out.

**M7 — Small Lean remarks (no change of status).**
*Location:* 71.7, 71.9, 71.16, 71.25.
*Observation:* the page's hypothesis `C_i ⊂ (K − Ū_i)⁻` (p. 7) is dropped (the Lean is more
general); « immersion ouverte » is proved as an inclusion only (`five_W`, no closedness of `K`);
the last line of p. 11 is derivable from `IsPseudoPartition` but not stated; `sixteen_b_isClopen`
proves relative closedness, not that `U` is a component.
*Evidence:* `five_closure`, `five_W`, `three_pseudoPartition`, `sixteen_b_isClopen` (read).
*Action:* one clause each in the chapter.

`python3 scripts/check_register.py --gap <detached worktree of GAP origin/main 8f1f0d7>`: OK.

## Answers

22 December 2026, GAP [#326](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/326)
(squash-merged as `b6e786c`) and the edition commit that adds this section. Each claim was checked
on the facsimile (pp. 5, 10, 11, 16, 29, 35, viewed only), in both transcriptions and in the Lean.
Transcription corrections are recorded in `review/transcriptions.md` (« relu sur le fac-similé »)
for the next revision of `transcripts/71/`, which goes through the transcription review queue and
is not edited from the register.

| Item | Answer |
|---|---|
| 71.5, M2 | Accepted. The facsimile reads « 6) Énoncé d'invariance de `𝒳` par rapport au remplacement de `K` par `K* ⊂ K` … pourvu que »; label, summary and § 1 of the chapter now say « invariance statement », with his margin « vérifier l'énoncé précis… ». *Not formalised* kept (the space `𝒳` is not set up). The README never said « immersion lemma »; § 1 of the chapter did, and is corrected. |
| 71.3, M2 | Accepted: « imm[ersion] fermée » is legible; the joining word (« i.e. » / « c'est ») stays undecided, so *reading to check* stays. |
| 71.2 | The second transcription's firm opening is cited. |
| 71.15, M1 | Accepted. The superscript of the heading and of the three computed lines is the glyph of the index of `λ₂` and of the clear `t²` of the pencil lines; and the line `tᵏ(λ₂) = t(λ₁)` only fits `k = 2`. Four places in ours (heading, `t(λ₀)`, `t(λ₁)`, `t(λ₂)` lines), not five. *Partial* → *proved*: `t_t` is exactly the page's computation `t² = int(λ₁λ₂) = int(λ₀⁻¹)`. The heading's `int(λ₀)` against the computed `int(λ₀⁻¹)` (his convention `int(g)x = gxg⁻¹`) is said, and not called false. `t_cube_not_inner` lost its page attribute and its docstring now says it answered the earlier reading (#326); it is out of the row. Errata row, #316 and the Lean docstrings corrected. |
| 71.18, M3 | Accepted. « Il revient au même de se donner » (facsimile, second transcription). New `eleven_same_data_false` (`@[montpellier "71, 11"]`, #326): `K = {0}`, `U_K = K`, `U'_K = ∅` satisfy the page's system, and the triple of 3) fails a) (`Ẇ = {0} ⊄ closure(U ∪ U') = ∅`). *Not formalised* → *corrected*, the correction being `three_pseudoPartition` (with `B ⊆ Ū`, `B' ⊆ Ū'`) and then `four_iff`; the converse direction is not formalised. The errata row says it is the gap of 3), not a second error. |
| 71.33 | Accepted in part. The facsimile does not settle `T̊` / `T` in `Φ` (no ring visible over the `T`, a parenthesis plausible, the line crossed by the strokes of the struck passage). The errata row now holds only under our reading `T̊`; under the closed `T` the « missing » case is in `Φ`, since an edge meeting `]s', s''[` cannot cross `[s, s']` or `[s, s'']` and so has an endpoint in `T`. Disagreement: the review says « `t ≠ s` allowing a neighbour of `s` stands in both readings »; it is no defect, since `]s, t[ ⊆ Int Γ` already excludes the neighbours (`]s, s'[` is an edge). That clause is removed from the errata and the chapter. |
| 71.32 | The reading divergence is in the row and in `review/transcriptions.md`; true in both readings (with the closed `T`, when every vertex of `Φ` lies on `]s', s''[` no edge enters `T̊`). |
| 71.34 | The second transcription's struck ring in (i) is recorded as support for `Γ ∩ T`. |
| 71.7, 71.9, 71.16, 71.25, M7 | One clause each: the dropped hypothesis `C_i ⊆ (K − Ū_i)⁻` (also in § 5); « immersion ouverte » proved as the inclusion; the last line of p. 11 derivable, not stated; `sixteen_b_isClopen` relative closedness, « `U` component » not proved. |
| 71.10, 71.13 | The second transcription's last line of p. 7 and its underbraces on p. 9 are cited (the latter true by `three_V_eq`, `three_U_eq_compl_closure`). |
| 71.14 | `review/transcriptions.md` no longer says « the Lean proves every link »; « closed in `B ∪ C` » and « sommand » are named as not stated. |
| 71.24 | « ens : trois él. » is probable on the facsimile too; the caveat on more than three arcs is dropped. |
| 71.39, 71.41 | Recorded: VII / VIII (ours kept); `>` / `≥` undecided (the sign is blackened on the facsimile). |
| M4 | All the listed divergences now have a row in `review/transcriptions.md`. |
| M5 | Reasons filled for 71.29, 71.35, 71.36, 71.38, 71.40, 71.43, 71.44 (and 71.24). 71.38 is noted as within reach of lean-pool's `exteriorRegion`; not done here. |
| M6 | New row 71.31a (*not formalised*): the NB of p. 28 on Lemme V, true when `C` has interior; for `C` a segment « de part et d'autre » fails, not called false (two words illegible, and the mémoire uses the lemma for polygons with interior). Numbered with a suffix so that 71.32–71.44 keep their numbers. The marks of pp. 22, 30 and the pencil repair of p. 36 are named in the preamble of § 3 as corrections of the mémoire's definitions or notation, outside the count. |

New totals for folder 71: proved 7, corrected 3, partial 5, not formalised 26, reading to check 4;
45 rows (44 + 71.31a). `python3 scripts/check_register.py --gap` on a detached worktree of GAP
`origin/main` (`63ef24c`, which contains #326): OK for this register.
