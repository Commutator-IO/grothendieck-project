# Chapter 1 — Hom functors, Weil restriction, constructible sets, Greenberg–Néron (folder 91)

*Autour de Néron / Greenberg-Néron. Foncteurs Hom (méthodes non-projectives)*, notes in his hand
with one typed letter (11.9.1967), undated (the inventory gives « à partir de 1964 – vers 1970 »),
folder 91: 142 facsimile pages, of which 110 carry text (pp. 1 and 80 are covers, pp. 3, 14, 29,
32, 59, 82, 84, 85, 87, 89, 91, 93, 95, 97, 99, 101, 102, 111, 116, 118, 120, 122, 124, 126, 128,
129, 132, 136, 138, 140, 142 blank or unrelated typed versos). Lean, before this register:
`Grothendieck/AlgebraicGeometry/Folder91HomUnramified.lean` (pp. 19–21),
`Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionEtale.lean` (p. 53), and the statements
`OpenProblems/Findings/Folder91.lean`, `OpenProblems/Findings/Folder91Res.lean` (pp. 4–9, 25,
53–58); for this register (GAP #367): `Grothendieck/AlgebraicGeometry/Folder91LaurentUnits.lean`
(pp. 133–134, 141), `Grothendieck/Topology/Folder91ConstructibleTopology.lean` (pp. 103–110) and
`Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionPoints.lean` (pp. 4, 6, 37, 46, 48, 52);
then (GAP #439) `Grothendieck/AlgebraicGeometry/Folder91FlatFactorisation.lean` (p. 11) and
`Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionFunctor.lean` (p. 43); (GAP #541)
`Grothendieck/AlgebraicGeometry/Folder91SchemeLemmas.lean` (pp. 43, 76); (GAP #545) pp. 81–83 and
105–110 in `Grothendieck/Topology/Folder91ConstructibleTopology.lean`; (GAP #547) p. 121 there and
p. 137 in `Folder91LaurentUnits.lean`; (GAP #549) pp. 6, 81, 83; (GAP #552) pp. 104, 121.
Issues #304 (folder 91) and #368, method of #203 and #235.
[Back to the register](README.md).

## 1. What the chapter does

One problem, the existence of « spaces of maps » — `Hom_S(X, Y)`, the Weil restriction
`Π_{T/S} X/T` (`f_*(X/T)`), the Greenberg functor — taken without projective hypotheses, in
four drafts, then two side subjects.

- **Subfunctors of the base (pp. 2–13).** The locus of `S` where `Y = X` for `Y → X` a
  monomorphism of finite type and `X` flat (p. 4), checked against the conditions 1°–8° of a
  general representability criterion (not on the pages); the locus where a coherent `E` is flat
  (p. 10); where `X → S` is faithfully flat (pp. 11–13); condition R on group schemes (p. 8) and
  the corollaries for centralisers, transporters, normalisers (p. 9) and quotients `G/N` (p. 13).
- **`Hom_S(X, Y; φ)` and the method of « points radiciels » (pp. 15–31).** The open subfunctor
  of `u` where composition with `φ : Z → X` is unramified (`M_v → M_u` surjective, EGA III
  7.7.6), the Theorem of p. 16 (representable by unramified morphisms), its obstruction
  computation (pp. 17–24, two steps « admis »), the Theorem of p. 25 on `Π_{X/S} P/X` with
  closed subschemes `Z_i`, Corollaries 1–9 (Matsumura's `Aut`, `Isom`), and the typed letter of
  11.9.1967 (pp. 30–31) that announces them.
- **Weil restriction along a finite morphism (pp. 33–58).** Two plans (pp. 33, 36), Nagata's
  counterexample to descent (pp. 34–35), vector bundles (p. 37), a question on flat pull-backs
  (p. 38), existence by gluing over affine opens containing the multisections (pp. 39–42),
  permanence (affine, projective, quasi-projective, ample `det f_*(L)`, finite type, pp. 43–48),
  smoothness and étaleness, dimension and degree of fibres (pp. 49–53), the criterion of p. 53
  for `f_*` to preserve finite étale covers, principal bundles and the relative `π₀`
  (pp. 54–58).
- **« Set up » (pp. 60–79).** A functor `W` « de nature locale » from `S`-schemes to
  `W(S)`-schemes and its right adjoint `W^a`; base change along `S' → S` (Weil restriction) and
  the Greenberg functor as cases; existence in the affine case, gluing (Lemmas 1–4), Th. 1 and
  1 bis, immersions, separation, finite type.
- **« Schémas localement compacts » (pp. 80–121).** Constructible maps, « ensembles
  schématiques », the constructible topology (pp. 103–110), `A^cons` (p. 114), compact schemes
  (p. 121), plans.
- **« Greenberg – Néron » (pp. 123–141).** Thick points of pro-schemes (pp. 125–127), rational
  maps on Greenberg schemes (pp. 130–131), the ind-scheme `A((t))^*` (pp. 133–134), pro-schemes
  (p. 135), jet groups (pp. 137–141).

Mathlib has schemes, their morphisms and the usual properties (flat, étale, finite, proper,
immersions), the functor of points, fibre products, power series and their units, the
constructible and locally constructible sets of a space and the constructible topology of a
spectral space, flatness and base change of modules, determinants. The Stacks library used by
GAP has algebraic spaces and the Weil restriction along a finite locally free morphism as an
algebraic space (`Folder91WeilRestrictionEtale.lean`). Neither has: representability theorems
for `Hom`-functors or for the subfunctors of pp. 4–13 (Artin's criterion, which the pages call
« le critère général », is not formalised), the modules `M_u` of EGA III 7.7.6, obstruction
theory in `Ext¹`, Weil restriction as a *scheme* with its permanence properties, ample sheaves on
`f_*(X/T)`, the Greenberg functor, ind- and pro-schemes, Néron models. The Lean therefore proves
the affine or pointwise core of a few steps: the flatness step of pp. 4 and 6, the points of the
Weil restriction on pp. 37, 48 and 52, the determinant criterion of p. 46, the constructible
topology of pp. 103–110, and the Theorem of p. 134 on `A((t))^*`, on points — its most
interesting result: `𝒢_0 × {ν} → 𝒢_n` is an open immersion exactly for `ν = ±n`, the
obstruction being the point `t^ν (1 + ε t⁻¹)` over `R[ε]`.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `Π_{X/S} Y/X`, `f_*(X/T)`, `φ_{S'/S}(𝔛)`, `W^a(X)` | Weil restriction `Res_{T/S}(X)` (functor `S' ↦ Hom_T(S' ×_S T, X)`) | `OpenProblems.Findings.Folder91.weilRestriction` |
| `Hom_S(X, Y; φ)` | the open subfunctor where `u ↦ u φ` is unramified | — |
| `M_u`, `M_v` | the coherent modules of EGA III 7.7.6 | — |
| condition R | every open subgroup of `G_T` containing the special fibre, `T` local, is `G_T` | `OpenProblems.Findings.Folder91.SatisfiesConditionR` |
| `V̌(F)` | the vector bundle whose sheaf of sections is `F` (the reading's choice; the sign is not defined in the folder) | — |
| `ν(s)`, `ν_s` | number of geometric points of `T_s` | `OpenProblems.Findings.Folder91.geometricPointCount` |
| `f^ét_*(T)` | relative `π₀` of `T/S` | — |
| `W` « spécial » (margin of p. 66) | `W(B) = Hom(Λ, B)`, `Spec Λ` a ring scheme affine over `S` | — |
| `W` « de nature locale », `W^a` | a functor preserving open immersions and open covers; its right adjoint | — |
| partie loc. constructible, constructible | `IsLocallyConstructible`, `IsConstructible` (EGA 0_III 9.1) | Mathlib |
| `X^cons`, topologie constructible | the topology generated by the locally constructible sets | `Grothendieck.Folder91ConstructibleTopology.consTop` |
| partie analytique | closed subset of `X^cons` (pro-constructible) | — |
| `Γ_n`, `𝒢_n`, `φ_n^ν` | units `f` of `A((t))` with `f, f⁻¹ ∈ t^{-n} A[[t]]`; `u ↦ t^ν u` | `Grothendieck.Folder91LaurentUnits.gammaN`, `Grothendieck.Folder91LaurentUnits.phi` |
| point épais | « thick » point of a pro-scheme | — |
| simple | smooth (« lisse ») | — |

Homonymies: `F` (the functor of p. 4; the coherent sheaf `E` of p. 10, which he writes `F`); `ν`
(the separable degree of `T_s`, pp. 50–53; the index of `φ_n^ν`, p. 134); `W` (a ring scheme,
p. 60; the functor `W`, pp. 60–79; the ring scheme it generates, p. 64); `φ` (the map `Z → X`,
pp. 15–31; `φ_{S'/S}`, pp. 74–76; the rational map of p. 130; the transition maps of p. 125).

## 3. Results, in the order of the pages

Every labelled statement of the folder, and every unlabelled claim with a proof or a later use,
is a row of the status table (§ 4), numbered `91.1` to `91.163`. Questions are rows when the page
asks them of a precise statement; plans and lists of subjects are not.

### I. Subfunctors of the base (pp. 2–13): 91.1–91.21

Representability statements whose proofs check, one by one, conditions 1°–8° of a criterion that
is not on the pages (Artin's, in the form of Murre's talk the letter names): *not formalised*.
Two steps are pure commutative algebra and are proved on the affine pieces: 4°–6° of p. 4, the
injectivity of `𝒪_{X_A} → 𝒪_{X_A} ⊗_A A'` for `X_A` flat and `A → A'` injective, and the
conclusion `X_{A'} = Y_{A'} ⇒ X_A = Y_A` (91.3, `page4_injective`, `page4_closed_eq`); 7° of
p. 6, the schematic closure argument, for a quasi-compact `U` (91.4, `page6_closed_eq`,
`page6_closed_eq_cover`, GAP #541, *partial*: on `Spec B`, for `Y` closed). Condition R (p. 8) and the corollary of p. 9 for centralisers are stated in
`OpenProblems.Findings.Folder91` (`SatisfiesConditionR`, and `CentraliserRepresentablePage9` with
`G` locally noetherian as on the page; the earlier `CentraliserRepresentable` asks `S` locally
noetherian instead, a stronger claim), not proved. In Cor. 3 of p. 11 the reading replaces
« `f'` imm. » by « monomorphism » and gives the example `𝔾_m ⊔ {0} → 𝔸¹`; in Lean (GAP #439,
`Folder91FlatFactorisation.lean`) it is of finite presentation, satisfies (ii) and admits no
factorisation (i) or (i bis) with `f'` an immersion (`page11_not_i`, `page11_not_i_bis`): the
statement as written fails for `𝔾_m ⊔ {0} → 𝔸¹` (91.19, *partial*, not counted *refuted*, § 5.2).
The first corollary of p. 13 already says « un mono de préschémas » (facsimile; our transcription
first read « sous-préschéma »). The corollaries of pp. 8 and 13 do not ask `X` (resp. `G`) flat
and seem to need it (a non-flat `G = ker(t : 𝔾_a → 𝔾_a)` over `k[t]`, by hand, not in Lean);
not counted false (§ 5.2).

### II. `Hom_S(X, Y; φ)` (pp. 15–31): 91.22–91.43

The Theorem of p. 16 is *partial* through the earlier `Folder91HomUnramified.lean`: the rigidity
form of p. 21 (formal unramifiedness on the affine core, `eq_of_comp_eq_of_rigid`, 91.29), the
cartesian square (2) of pp. 18–19 under the added hypothesis `J → J_η` injective
(`exists_unique_lift_of_surjective`, 91.25), and without it for `S` « irrédondant » read as « no
embedded associated point » (`page18_cartesian`, GAP #439; the word is reader question 1), while 91.28 is *not formalised*: in
`obstruction_vanishes_of_admitted` every step of pp. 19–20 is a hypothesis (the two « admis »,
the relation `ξ'' = δ ξ'''` from the Ext sequence and `η'' = 0`), and the proof is a
substitution. The Theorem of p. 25 is stated as `ResRepresentableBySchemePage25` (conclusion
(i), with the page's hypotheses; the earlier `ResRepresentableByScheme` differs in three of
them), not proved; its Corollaries 1–9
and the letter are *not formalised* (representability of `Hom`, Matsumura's theorem).

### III. Weil restriction along a finite morphism (pp. 33–58): 91.44–91.74

Proved on points: the left exactness of `f_*` of p. 43, `f_*(T/T) = S` and the (fibre) product
formulas, for the functor of points in any category with finite wide pullbacks (91.55,
`page43_leftExact`, `Folder91WeilRestrictionFunctor.lean`, GAP #439); the Question in the margin of
p. 43, properness descends along `T/S` finite faithfully flat, by fpqc descent and without « `S`
loc. noeth. » (91.58, `page43_question`, `Folder91SchemeLemmas.lean`, GAP #541, *partial*:
projectivity not); the Proposition of p. 37, `Res(V̌(F)) = V̌(f_* F)` (91.47, `page37_points`,
with `V̌(F)` the bundle of sections); the determinant criterion of p. 46 (91.61,
`page46_bijective_iff_isUnit_det`); the Remarque of p. 48 — for `T = Spec k[ε]`,
`Res_{T/S}(T ×_S T) = Hom_S(T, T)` has, over every reduced ring, exactly the points `ε ↦ sε`, a
line, while `T ×_S T → T` is finite, of fibre dimension `0` (91.65, `page48_line`,
`page48_points_reduced`);
the « trivial » step of p. 52, `Res(𝔸^d_T)` has the points of `𝔸^{nd}` (91.69,
`page52_finrank`). Through the earlier `Folder91WeilRestrictionEtale.lean`: for `T → U` finite
locally free, `Res_{T/U}(T')` is an algebraic space, étale over `U` when `T'` is étale, and
`Res(g)` is étale for `g` étale (Stacks 05YF, 05XR, 05YD); this is (ii) of p. 49 for `T/S`
finite locally free (91.66, *partial*) and the étale half of Corollary 3 of p. 53 (91.71,
*partial*, the equivalence itself stated as `WeilRestrictionFiniteEtaleTFAE`). Corollary 1 of pp. 50–51 bounds numbers of connected
components (`≤ n^ν`), not dimensions (our transcription corrected on the facsimile). Corollary 2 of
p. 51 reads `D(s) = n D'(s)` where its own conclusion asks `D'(s) = n D(s)` (a slip, errata).

### IV. « Set up »: a functor of local nature and its adjoint (pp. 60–79): 91.75–91.98

All *not formalised* but the Lemme of p. 76 (91.93, `page76_lemma`, `Folder91SchemeLemmas.lean`,
GAP #541, through the quasi-compactness of `|𝔛|ⁿ`): the Greenberg functor and Weil restriction as
schemes are not in Mathlib.
The conclusion of Corollary 2 of p. 78, first illegible, is read (`W^a(f)` separated, 91.96). The
hypotheses of Th. 1 bis, its Corollary 1 and the Proposition of p. 77 are conditions on finite
parts of the fibres (91.90, 91.91, 91.94), and the affine case of p. 66 supposes that `W(B)` is
`Hom(Λ, B)` (« suppose » doubtful, 91.82).

### V. Constructible maps and the constructible topology (pp. 80–121): 91.99–91.145

The constructible topology is in Mathlib for spectral spaces, and the page's Définition 1 is set
up as `consTop` (the topology generated by the locally constructible sets). Proved: the local
characterisation of constructible sets of p. 81 and its corollary (91.99, `page81`; 91.100,
`page81_cor`, GAP #545) and its Exemple on schemes (91.101, `page81_example`, GAP #549); p. 83
(91.102, *partial*: (i) ⇒ (ii) with the base quasi-compact, `page83`, GAP #545, #549); Prop. 1 (0) and
(i) (91.119, `page103_0`; 91.120, `page103_i`); Prop. 1 (ii), `X^cons` totally separated for
`X` `T₀` with a base of retrocompact open sets, and conversely (91.121, `page103_ii_converse`,
GAP #439); Prop. 1 (iii), through the Lemme of p. 104 for « constructible » with the base
quasi-compact (91.122, `page103_iii`; 91.123, `page104_a`, `page104_b`, GAP #447; in general and « (loc.) », `page104_b_general`,
`page104_a_loc`, `page104_b_loc`, GAP #552);
under the page's hypotheses, Corollaries 1–3 of pp. 105–107 (91.124–91.127), Prop. 2 of p. 107
with its hypothesis on pairs of open sets (91.128, 91.129), the Proposition and Corollaries of
p. 108 (91.130–91.132), Corollaries 1–3 of p. 109, `f` quasi-compact ⇔ `f^cons` proper
(91.133, 91.134; 91.135, *partial*: (iii) ⇐ only for `Y` quasi-compact), and Corollary 1 of
p. 110 for quasi-separated schemes (91.137), all GAP #545; the Théorème of p. 110, `X^cons`
compact for `X` affine (91.136, `page110_theorem`); Corollary 2 (i) and (ii) of p. 110 for
quasi-compact quasi-separated schemes and spectral spaces (91.138, 91.139); Corollary 2 (iv) of
p. 110 (91.141, *partial*: for « analytic » as closed in `X^cons`, the identification of (iii)
not). A compact scheme is totally disconnected and its constructible sets are its clopen sets
(91.145, `page121_i`, `page121_iii`, GAP #547), and affine (`page121_ii`, GAP #552). Constructible maps, « ensembles schématiques » and `A^cons` (p. 114) are
*not formalised*.

### VI. Greenberg–Néron (pp. 123–141): 91.146–91.163

The Theorem of p. 134 is proved on points, with `Γ_n(A) = {(F, G) ∈ A[[t]]² : F G = t^{2n}}`
(`f = t^{-n} F`, `g = t^{-n} G`): `Γ_0 = A[[t]]^*` is the set of series with invertible constant
term (91.155, `isUnit_iff_isUnit_coeff_zero`, `gammaN_zero`); `φ_n` lands in `Γ_n`, is injective
on points over every non-zero ring and surjective on field-valued points (91.156,
`phi_mem`, `phi_injective`, `page134_surjective_field`; *partial*: « immersion fermée » is not
formalised); (ii): for `ν = ±n` the image of `φ_n^ν` is exactly the basic open set where `G`
(resp. `F`) is invertible, bijectively on points over every ring (`page134_open_end_right`,
`page134_open_end_left`), and for `-n < ν < n` the point `t^ν (1 + ε t⁻¹)`, over any ring with
`ε ≠ 0 = ε²`, lies in `Γ_n` over `t^ν` and is not in the image of `φ_n` (`page134_not_open`) —
the page's dichotomy, which needs exactly `ν - 1 ≥ -n` and `-ν - 1 ≥ -n` (91.157); (iii), written `n' ≥ n` (for `n' = n` the map is the identity): for
`n' > n` the point `t^ν (1 + ε t^{-(n' - ∣ν∣)})` of `Γ_{n'}` over `t^ν` is not in `Γ_n`
(91.158, `page134_transition_not_iso`). The page adds « ayant même espace top.
sous-jacent » to the inductive system: on field-valued points `Γ_n` and `Γ_{n'}` have the same
`ν`-components, and the difference is all in nilpotents, which is what the Lean exhibits. The
expansion of p. 141 is checked (91.163, `page141_composition`), and so is p. 137: when
`𝔪^{N+1} = 0`, `λ_f` depends only on `f mod (t)^{N+1}`, by the boxed formula (91.161, `page137`,
GAP #547). Thick points,
pro-schemes and jet groups are *not formalised*. Propositions 1 and 2 of pp. 130–131 are
*reading to check*: whether the thickness of `φ̄(x̄)` is assumed or concluded, and a bracketed
hypothesis on `S`, turn on doubtful words (91.150, 91.152).

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 91.1 | 4 | Th.: `f : X → S` flat of finite type, `S` loc. noetherian, `Y → X` of finite type; `Π_{X/S} Y/X` representable iff it commutes with adic limits of Artin rings; by a (closed) subscheme of `S` if `Y → X` is a (closed) immersion | | — | not formalised | Representability (criterion not on the pages). The reading: the representing object is a monomorphism of finite type; « fermé » for `Y` closed by EGA IV 18.12.6. |
| 91.2 | 4 | margin: it suffices that `Y → X` be a monomorphism | 91.1 | — | not formalised | |
| 91.3 | 4 | Dém. 4°–6°: for `A → A'` injective (Artin rings), `X_{A'} = Y_{A'}` implies `X_A = Y_A`, since `𝒪_{X_A} → 𝒪_{X_A} ⊗_A A'` is injective (`X_A` flat) | `X` flat | `page4_injective`, `page4_closed_eq` | proved | For `Y` closed in `X`: on `X_A = Spec B`, `Y_A = Spec B/I`, any `A → A'` injective (the page's Artin rings not needed). The Theorem takes any monomorphism `Y → X` of finite type; the page's argument (the injectivity of `𝒪_{X_A} → 𝒪_{X_A} ⊗_A A'`) is the closed case. |
| 91.4 | 4, 6 | 7°: the square `F(T) → F(T₀)`, `F(U) → F(U₀)` is cartesian; `X_U = Y_U ⇒ X = Y` when `T` is the schematic closure of `U` and `X_T` flat (`F(U) ≠ ∅` suffices for `Y` closed) | `X` flat | `page6_closed_eq`, `page6_closed_eq_cover`, `page6_immersion` | partial | Proved on `Spec B` for every quasi-compact `U = D(s₁) ∪ … ∪ D(sₙ)` (`A → ∏ A_{sᵢ}` injective; `page6_closed_eq_cover`, GAP #541), which covers the page's `T` local noetherian; `U = D(s)` first (`page6_closed_eq`). The square for `Y → X` an immersion that is not closed (`page6_immersion`, GAP #549): `F(T₀) ≠ ∅` puts every point of `X_T` in `Y_T`, so the immersion is closed. `X_T` not affine, and a monomorphism that is not an immersion (the margin of p. 4), not formalised. Book I ends 7° with « propre » where ours reads « fermé » (review/transcriptions.md). |
| 91.5 | 6 | 8°: for `T` irreducible with `J² = 0` and `F(T₀) ≠ ∅`, a dense open `U` with `F_U` representable (generic freeness, EGA IV 11) | | — | not formalised | |
| 91.6 | 7 | (L): commutation with adic limits ⇔ for `T` local noetherian (complete, alg. closed residue field) with `Y_T` containing an open neighbourhood of the special fibre of `X_T`, `X_T = Y_T` | 91.1 | — | not formalised | |
| 91.7 | 7 | Cor.: case `X` proper over `S`: O.K. | 91.6 | — | not formalised | |
| 91.8 | 7 | `X` a group, `Y` a subgroup: `Y_T` contains a neighbourhood of the unit section, so `Y_T → X_T` is an étale monomorphism, an open immersion; reduction to discrete valuation rings | 91.6 | — | not formalised | |
| 91.9 | 7 | Cor.: the condition ⇔ for `T` a DVR and `Y_T` an open and closed subgroup containing the special fibre, `Y_T = X_T`; true if a) fibres connected, b) finite subschemes `G_i` with `⋃ G_{i,s̄} G⁰_{s̄} = G_{s̄}` | 91.8 | — | not formalised | In b) the group is called `G`. |
| 91.10 | 8 | Définition: condition R; for `G` of finite type over `S` loc. noetherian, test on DVRs | | `SatisfiesConditionR` | not formalised | Definition, stated in Lean (nothing to prove); the DVR reduction not formalised. |
| 91.11 | 8 | Cor.: `X` of finite type over `S` loc. noetherian satisfying R, `Y` a closed subgroup: `Π_{X/S} Y/X` is a closed subscheme of `S` | 91.10 | — | not formalised | The Theorem of p. 4 asks `X` flat, the corollary does not; without it the conclusion seems to fail (`X = ker(t : 𝔾_a → 𝔾_a)` over `k[t]`, `Y` the unit section: the locus is `D(t)`, by hand). An implicit hypothesis, not counted false (§ 5.2). |
| 91.12 | 9 | Cor.: `u : H → G`, `H` flat of finite type satisfying R: `Cent_G(u)` representable (closed if `G` separated); `Transp_G(u, K)`; `Transp_G(H, K)`, `Norm_G(H)` | 91.10 | `CentraliserRepresentablePage9` | not formalised | The centraliser part stated in Lean with `G` loc. noetherian as on the page, not proved (finding `91-centraliser-condition-R`). The earlier `CentraliserRepresentable` asks `S` loc. noetherian and nothing of `G`, a stronger claim (`G` loc. noetherian makes `S` so). The insertion for `K` reads « de t.f. sur `K` » on the facsimile (transcription corrected); « `u` un monom. » / « une imm » not settled (review/transcriptions.md). |
| 91.13 | 10 | Th.: `E` coherent on `X` of finite type over `S` loc. noetherian; the subfunctor « `E_{S'}` flat » is representable iff it commutes with adic limits | | — | not formalised | He writes `F` for `E` (note on the page). |
| 91.14 | 10 | 4°–6°: `A → A'` injective, `A'` finite over `A` local Artin: `E_{A'}` flat ⇒ `E_A` flat (EGA IV 11) | 91.13 | — | not formalised | |
| 91.15 | 10 | 7°: `E_{T₀}` and `E_U` flat ⇒ `E_T` flat (EGA IV 11) | 91.13 | — | not formalised | |
| 91.16 | 11 | 8°, and the meaning (L) of the condition; margin N.B.: one may take `dim T = 1`, then `T_réd` the spectrum of a DVR | 91.13 | — | not formalised | The N.B. also asks `T` « irrédondant » and « `Ass 𝒪_T` réduit », both doubtful, with one word unread (question 1, 2). |
| 91.17 | 11 | Cor. 1: O.K. if `f` proper | 91.13 | — | not formalised | |
| 91.18 | 11 | Cor. 2: O.K. for `E = 𝒪_X`, `X` a group satisfying R | 91.10 | — | not formalised | |
| 91.19 | 11–12 | Cor. 3: `f` of finite presentation; (i) `f = f' f''`, `f''` faithfully flat, `f'` imm.; (i bis) `f''` flat; (ii) `pr₁ : X ×_S X → X` flat — equivalent; the factorisation unique, `S'` of finite presentation | | `page11_not_i`, `page11_not_i_bis`, `page11_ii`, `page11_lofp` | partial | The statement as written fails for `𝔾_m ⊔ {0} → 𝔸¹` (GAP #439): over a field, `X = Spec(k[t, t⁻¹] × k[t]/(t)) → 𝔸¹` is of finite presentation, satisfies (ii) (`f` is a monomorphism, `page11_mono`, so `pr₁` is an isomorphism) and has no factorisation with `X → S'` flat and `S' → S` an immersion: neither (i) nor (i bis) as written. Not counted *refuted*: « imm » in (i), unflagged in both transcriptions and doubly underlined, is not certain to be his final word — Book I reads (i bis) « imm » or « mono », the « monom. » / « imm. » of p. 9 is unsettled, the proof of p. 12 gives a monomorphism and the next corollary (p. 13) says « mono ». With « monomorphism » (the reading) the example satisfies (i) with `S' = X`; (ii) ⇒ (i) in general and the uniqueness are not formalised. |
| 91.20 | 13 | Cor.: `P` formally principal homogeneous under `G`: `P → S` factors through a monomorphism `S' ↪ S` with `P → S'` faithfully flat, `S'` unique, of finite presentation | 91.19 | — | not formalised | The page says « un mono de préschémas » (facsimile and Book I; our transcription first read « sous-préschéma », corrected): nothing to correct. `G` flat seems needed and is not asked (`P = G = ker(t : 𝔾_a → 𝔾_a)` over `k[t]`, by hand); not counted false (§ 5.2). |
| 91.21 | 13 | Cor.: `u : G → H` of finite presentation with `N = Ker u` flat: `G/N` exists | 91.19 | — | not formalised | |
| 91.22 | 15 | a) the subfunctor of `Hom_S(X, Y)` where it is unramified over `Hom_S(Z, Y)` is open: `M_v ⊗ k(s) → M_u ⊗ k(s)` surjective, open by Nakayama | `f, h` flat proper, `g` of finite type | — | not formalised | `M_u`, `M_v` of EGA III 7.7.6 are not in Mathlib. |
| 91.23 | 16 | Théorème: `Hom_S(X, Y; φ) → Hom_S(Z, Y)` is representable (by unramified morphisms) | 91.22 | — | partial | Through 91.25 and 91.29 (the affine core; 91.28 adds no mathematics); representability not formalised (finding `91-hom-unramified-rigidification`). |
| 91.24 | 16 | Cor.: if `Hom_S(Z, Y)` is representable, so is `Hom_S(X, Y; φ)`, unramified over it | 91.23 | — | not formalised | |
| 91.25 | 17–19 | the diagram (2) of `Hom(M_{u₀}, J)`, … is cartesian, since `M_{v₀} → M_{u₀}` is surjective | | `exists_unique_lift_of_surjective`, `page18_cartesian` | partial | Proved with `J → J_η` injective added (the reading's « `J` torsion-free »), which the existence half needs (`exists_not_lift_of_not_injective`: with `M_u = 0` and `J → J_η` not injective the square is not cartesian). `page18_cartesian` (GAP #439) proves it with nothing added when « irrédondant » (p. 17) means « every associated prime of `𝒪_S` is the generic point »: then `J → J_η` is injective for every ideal `J` (`injective_of_associatedPrimes`). Kept *partial*: the word is reader question 1, still open (first read « irréductible »). The Lean tag of `exists_unique_lift_of_surjective` says p. 19; the claim is on p. 18. |
| 91.26 | 18 | the obstruction `∂(u₀) ∈ Ext¹_{𝒪_{P₀}}(I_{Γ₀}, 𝒪_{Γ₀} ⊗ J)`, killed by `π^{n+1}`, comes from `Hom(I_{Γ₀}, 𝒪_{Γ₀} ⊗ J_n)` | | — | not formalised | |
| 91.27 | 19 | `ξ'' ∈ Ext¹_{A₀}(M_{u₀}, J)`, vanishing iff `u₀` extends; « nous admettrons » that `η''` is the image of `ξ''` | 91.26 | — | not formalised | The admitted step. |
| 91.28 | 19–20 | with « nous admettrons que `η' = ξ'''` », `η' = 0` gives `ξ''' = 0`, « OK » | 91.27 | — | not formalised | `obstruction_vanishes_of_admitted` takes every step as a hypothesis: the two admitted steps, `ξ'' = δ ξ'''` (which the page derives from the Ext sequence of `0 → N → M_{v₀} → M_{u₀} → 0`) and `η'' = 0` (« car `v₀` se prolonge »), with `δ`, `ρ` arbitrary additive maps; its proof is a substitution. Nothing of pp. 19–20 is proved. |
| 91.29 | 21 | Pb: drop properness and the modules `M` by the rigidity hypothesis `Hom(…, 𝒪_{X₀} ⊗ G) → Hom(…, 𝒪_{Z₀} ⊗ G)` injective for all `G` | | `eq_of_comp_eq_of_rigid` | partial | Formal unramifiedness under the rigidity hypothesis, on the affine core; the rest of p. 21 is struck. The page has `u₀^*(Ω¹_{Y₀/S₀})`, `v₀^*(Ω¹_{X₀/S₀})` (facsimile; our transcription first read `ω°`, corrected), the Lean's form; `X₀` in the target, presumably `Y₀`. A « Pb », a programme. |
| 91.30 | 22–24 | liftings ↔ splittings of `0 → 𝒪_{Γ₀} ⊗ J → E → I_{Γ₀} → 0`; conditions 1°), 2°): `λ` vanishes on `R = R₁ + R₂`; `Coker ρ` represents, commutes with flat base change; hence 7° and 8° | | — | not formalised | SGA 3 III 4.2 in the margin. |
| 91.31 | 24 | Cor. 1: `k` alg. closed (margin: separably closed suffices), `X` proper, `P/X` loc. of finite type: `Π_{X/k} P/X` representable, loc. of finite type; ess. quasi-projective if `P/X` (or only its fibres) quasi-projective | 91.32 | — | not formalised | « Corollaire 1 » is the heading on the facsimile; the first line of p. 25, « Corollaires 1 à 7 contenus dans le suivant », says that Cor. 1–7 (91.31, 91.34–91.39) follow from the Theorem of p. 25, and is not a second Cor. 1. The margin reads « sép. clos suffit » on the facsimile, as in Book I (our transcription: « déjà … difficile », left for a reader, question 36). |
| 91.32 | 25 | Théorème: `X` proper flat of f.p., `Z₁, …, Zₙ` closed, flat of f.p., with (a) `Π_{Z_i/S}` representable, (b) `X` normally flat along `Z_i`, (c) the closure `x̄` of every associated point of a geometric fibre meets `⋃ Z_i`: (i) `Π_{X/S} P/X` representable, loc. of f.p.; (ii) quasi-affine over `∏ Π_{Z_i/S}`; (iii) quasi-projective | | `ResRepresentableBySchemePage25` | not formalised | « Corollaires 1 à 7 contenus dans le suivant » (first line of the page). (i) stated in Lean with the page's hypotheses, not proved; no proof on the pages (finding `91-res-representable-by-scheme`). The earlier `ResRepresentableByScheme` asks `x` itself over some `Z_i` in (c), drops « plats et de présentation finie » for the `Z_i` and adds `P` separated: neither stronger nor weaker than the page. « ouverte » in (ii) uncertain; « séparé » in (i) and the circled addition of (ii) differ between the transcriptions (review/transcriptions.md). |
| 91.33 | 26 | Pb: are the connected components of `Π_{X/k} P/X` of finite type over `k`? | | — | not formalised | A question. |
| 91.34 | 26 | Cor. 2: `X` proper over a field `k`, a point `x'_i ∈ x̄_i` radicial over `k` for each `x_i ∈ Ass 𝒪_X`: `Π_{X/k} P/X` representable; e.g. `X` « irrédondant » with a rational point | 91.32 | — | not formalised | |
| 91.35 | 26 | Cor. 3: representable after a finite separable extension `k'/k` | 91.34 | — | not formalised | |
| 91.36 | 26 | Cor. 4: `P/X` with quasi-projective fibres, `X/k` proper: exists, ess. quasi-projective | 91.32 | — | not formalised | |
| 91.37 | 26 | Cor. 5: `X` proper flat over `S` noetherian integral: representable over a finite étale `U' → U ≠ ∅` | 91.32 | — | not formalised | `U' = U` if a fibre satisfies the condition of Cor. 2. |
| 91.38 | 27 | Cor. 6: geometric fibres integral and a section along which `X/S` is smooth: representable; ess. quasi-projective if `P` restricted to the section is quasi-projective over `S` | 91.32 | — | not formalised | « lisse » is now read without doubt; the letter says « smooth ». |
| 91.39 | 27 | Cor. 7: `X → S` smooth proper: locally representable for the étale topology; for fpqf, `X` proper flat without embedded associated cycles | 91.32 | — | not formalised | |
| 91.40 | 27 | Cor. 8: `X`, `Y` proper over `k`: `Isom_k(X, Y)` and `Aut_k(X)` representable | 91.32 | — | not formalised | Matsumura's theorem (named in the letter). |
| 91.41 | 28 | Cor. 9: `X/S` proper flat, `S` noetherian integral: `Aut_S(X) ×_S U'` representable for `U' → U` finite étale surjective; « plausible » that `U' = U` | 91.32 | — | not formalised | « cf. Raynaud » in pencil. |
| 91.42 | 30–31 | letter: `Hom_S(X, Y; φ) → Hom_S(Z, Y)` representable by unramified separated morphisms loc. of f.p. (`Y` separated) | | — | not formalised | Typed letter of 11.9.1967; same as 91.23. |
| 91.43 | 31 | letter: `Hom_S(X, Y)` is not always representable, even for `X` a quadratic extension of `S = Spec k`, `Y` proper non-projective | | — | not formalised | |
| 91.44 | 34 | `f_*(X/T) = Hom_{T/S}(T/S, X/S)` and the other formulas; for `X` with descent data and `f_*(X)` existing, `X₀ = f_*(X) ×_{g_*(X ×_S T)} f_*(X)` | | — | not formalised | |
| 91.45 | 34–35 | Nagata's example: `X` smooth with `ℤ/2` acting freely, `X/G` not existing; the Galois descent datum on `X ⊗_k L / L` is not effective: a closed orbit of `G` in `X` lies in no affine open, nor does its inverse image in `X ⊗_k L` | | — | not formalised | The argument of p. 35 is now read in the main, with doubtful words (questions 7, 8). |
| 91.46 | 35 | Cor.: `Hom_{/K}(Spec L, X_{(L)})` does not exist | 91.45 | — | not formalised | |
| 91.47 | 37 | Proposition: `f : T → S` finite locally free, `F` locally free: `f_*(V̌(F)) = V̌(f_*(F))`, compatible with base change | | `page37_points` | proved | The identity holds on points with no hypothesis (any `A → B`, any `B`-module; « finite locally free » not used, functoriality by construction, not stated). On points, `T = Spec B`, `S = Spec A`, with `V̌(F)` the bundle of sections of `F` (the reading's choice); with EGA's `V(F) = Spec Sym F` the formula would not hold (the reading), so the sign is read this way. |
| 91.48 | 38 | `F'₁ ⊂ f^*(F)` coherent: there is a smallest coherent `F₁ ⊂ F` with `f^*(F₁) ⊃ F'₁` (« je dis que »); reduced to: `⋂ F_i = 0` makes every sheaf contained in `⋂ f^*(F_i)` zero, with the question « est-il vrai que `⋂ f^*(F_i) = 0` ? » | `f` flat proper, `Y` local noetherian | — | not formalised | Announced, not proved: the sketch stops on a « (?) ». The reduction is read on the facsimile with doubtful words (« ramené », « nul », question 6). |
| 91.49 | 39 | Prop. 2: `f_*(X/T)` exists and every realisation of `X_s/T_s` over a finite extension lies in some `U_i`: `f_*(X/T)` is the union of the `f_{i*}(U_i/T)` | | — | not formalised | « remplace prop. 2 » beside 2 bis. |
| 91.50 | 39–41 | Prop. 2 bis: the multisections of `X_s/T_s` over finite extensions of `k(s)` lie each in one `U_i`, and the `f_{i*}(U_i/T)` exist: `f_*(X/T)` exists (gluing) | | — | not formalised | « multisections » now read in the statement (question 5), the condition of the Theorem of p. 41. |
| 91.51 | 41 | Théorème: `T` finite locally free over `S`, every multisection of `X_s` over `T_s` over a finite extension in an affine open: `f_*(X/T)` exists, union of the `f_*(U_i/T)` | 91.50 | — | not formalised | The order of (i)–(ii) is proposed (note on the page). |
| 91.52 | 42 | Cor. 1: the conditions hold if (i) `T/S` is « … injectif » (radicial?), (ii) `S` is covered by opens `S_i` such that finite parts of `X∣S_i` lie in affine opens (e.g. `X` quasi-projective over `S`) | 91.51 | — | not formalised | In (i) a word is unread and « injectif » doubtful. |
| 91.53 | 42 | Cor. 2: `X'` closed in `X`: `f'_*(X')` exists, closed in `f_*(X)` | 91.51 | — | not formalised | |
| 91.54 | 43 | `X/T` affine ⇒ `f_*(X/T)` affine; projective, proper (`f` separable); quasi-projective | | — | not formalised | |
| 91.55 | 43 | `f_*` left exact: `f_*(T/T) = S`, products, fibre products | | `page43_leftExact`, `page43_terminal`, `page43_prod`, `page43_pullback` | proved | On functors of points (GAP #439): `f_*(X/T)(S') = Hom_T(S' ×_S T, X)`, the Yoneda embedding of `Over T` followed by base change, preserves finite limits in any category with finite wide pullbacks (schemes included); `f_*(T/T) = S`, products and fibre products. The finiteness of `T/S` is not used; representability not formalised (§ 5.3). |
| 91.56 | 43 | `f_*` preserves open immersions, open covers, closed immersions | | — | not formalised | |
| 91.57 | 43 | `f_*` preserves affine morphisms; projective ones if `T/S` separable; quasi-projective ones | | — | not formalised | |
| 91.58 | 43 | margin (*): descent of properness/projectivity along `T/S`; Question: `T/S` faithfully flat finite, `Y ×_S T` proper ⇒ `Y` proper? « Oui » for `S` loc. noetherian (Chow) | | `page43_question` | partial | The Question, and the margin for « propre », proved without « `S` loc. noeth. » (GAP #541): universally closed, locally of finite type and separated (through the diagonal, an immersion that is closed once universally closed) descend along surjective flat quasi-compact morphisms. Descent of « projectif » (with `det f_*(L)` ample) not formalised. |
| 91.59 | 44 | Proposition: `L` ample (very ample) for `g` ⇒ `det f_*(L)` ample (very ample) for `f_*(X/T) → f_*(Y/T)` | | — | not formalised | |
| 91.60 | 45–46 | B): the subscheme `G_*` of `G` where `F'/F'₁` is locally free of rank `k` over `A'`; 1°) stability under `B`: equations `φ_{iλμ} = 0` | | — | not formalised | The page writes the quotient as `F'₁/F'` at this place, the inverse of the `F/F₁` of its hypothesis and of p. 46; « on s'intéresse à savoir si » doubtful (question 13). |
| 91.61 | 46 | 2°): `ξ = (ξ₁, …, ξ_k)` is a `B`-basis of `M` iff `det(u_ξ)` is invertible | `B^k`, `M` free over `A` of the same rank | `page46_bijective_iff_isUnit_det` | proved | For any `B`-linear `u : B^k → M` (`u = u_ξ`, `ξᵢ = u(eᵢ)`) and `A`-bases indexed by the same finite set. |
| 91.62 | 46–47 | `M_x` free over `B_x` iff some `ξ ∈ M^k` has `det(u_ξ)` invertible at `x`; the open `U = ⋃ U_ξ`; local freeness is a pointwise condition | 91.61 | — | not formalised | |
| 91.63 | 47–48 | `g : X/T → Y/T` of finite type ⇒ `f_*(g)` of finite type (`S` loc. noetherian): every multisection lies in an affine open, and finitely many `U_i` with `⋃ U_i^ν = ⋃ U^ν` suffice | « sous les réserves habituelles » | — | not formalised | « Prouvons », « suffisent » and « noethérien » doubtful (question 10). |
| 91.64 | 48 | `X = Spec(F)`, `F` locally free: `f_*(X/T) = Spec(f_* V F)` | | — | reading to check | On the facsimile a letter `V` stands before `F` in the formula, as Book I reads (our transcription, first `Spec(f_*(F))`, is corrected, the letter flagged). What `V` means inside a `Spec` is not said (question 35); the reading takes it as 91.47 (`V̌`). |
| 91.65 | 48 | Remarque: the dimension of the fibres of `f_*(X/T)/S` is not in general `≤ ν` times that of `X/T`; Ex.: `T` radicial, `X = T ×_S T`, `Hom_S(T, T)` of dimension `> 0` | | `page48_line`, `page48_points_reduced` | proved | For `T = Spec k[ε]` (the struck formula on the page, both transcriptions): over every reduced `R` the points of `Hom_S(T, T)` are exactly `ε ↦ sε`, `s ∈ R` (a line), while `X → T` is finite, so that `ν` times its fibre dimension is `0` (on pp. 44–48 `ν` is the rank of `T/S`, here 2). |
| 91.66 | 49 | Proposition (Théorème ?): (i) `g` smooth ⇒ `f_*(g)` smooth; (ii) `T/S` of finite type, `g` étale ⇒ `f_*(g)` étale | `g` of finite type; `f_*(X/T)`, `f_*(Y/T)` exist, loc. of finite type over `S`; `S`, `T` loc. noetherian | `isEtale_weilRestrictionMap` | partial | (ii) for `T/S` finite locally free, on algebraic spaces (Stacks 05YD); the page asks `T/S` of finite type with `f_*(X/T)`, `f_*(Y/T)` existing; (i) not formalised. The declaration is tagged « 91, 53 » (91.71), where the same statement is the étale half of (ii); cited here under that tag. |
| 91.67 | 50–51 | Cor. 1: `ν` the largest number of « composantes connexes absolues » of the `T_s`, `n` the analogous maximum for `X/Y`; the analogous maximum for `f_*(X/T) → f_*(Y/T)` is `≤ n^ν` | 91.66 | — | not formalised | Read on the facsimile (as Book I); our transcription first read « rangs des anneaux locaux artiniens », « dimension relative », « `≤ nν` », corrected, with the modern reading. A bound on numbers of geometric points in the étale case (ii), refined by Cor. 1 bis. The struck passage of p. 51 (`d' ≤ nd`, `n = deg(T/S)`) is outside the count. |
| 91.68 | 51–52 | Cor. 2: `T/S` of constant degree `n`: `D(s) = n D'(s)`; if all components of fibres of `g` have dimension `d`, those of `f_*(g)` have dimension `nd` | 91.66 | — | not formalised | `D(s) = n D'(s)` as written; the conclusion asks `D'(s) = n D(s)` (errata). |
| 91.69 | 52 | Dém.: the fibres of `f_*(T[t₁, …, t_d]/T)` have dimension `nd`, « ce qui est trivial » | `T/S` of degree `n` | `page52_finrank` | proved | On points: `(R ⊗_A B)^d` is free of rank `nd` over `R` for `B` free of rank `n`. The reduction to `T → S` « radiciel et surjectif » has a doubtful word (question 12: « géométriquement injectif »?); the Lean does not use it. |
| 91.70 | 53 | Cor. 1 bis: `g` étale, proper of degree `λ`: `f_*(g)_s` proper of degree `λ^{ν_s}` | 91.67 | — | not formalised | Proof: there are exactly `λ^{ν_s}` points over a point of `f_*(Y/T)` (now read, « il suffit de prouver »). |
| 91.71 | 53 | Cor. 3: equivalent (i) `ν(s)` loc. constant; (ii) `f_*` preserves finite étale morphisms; (iii) `f_*(T'/T)` finite étale for `T'` finite étale; (iv) `f_*(T ⊔ T)` finite étale over `S` | 91.67 | `isAlgebraicSpace_weilRestriction`, `isAlgebraicSpace_isEtale_weilRestriction`, `isEtale_weilRestrictionMap`, `WeilRestrictionFiniteEtaleTFAE` | partial | Algebraicity and étaleness proved (Stacks 05YF, 05XR, 05YD); finiteness and the equivalence stated, not proved (finding `91-weil-restriction-finite-etale-criterion`). P. 54 adds that the property « `ν(s)` loc. constant » is stable under composition and base change (« invariant » doubtful): not formalised. |
| 91.72 | 54 | Cor. 4: `T/S` finite, `g` surjective ⇒ `f_*(g)` surjective | 91.66 | — | not formalised | |
| 91.73 | 54–55 | Proposition: `f_*` sends formally principal bundles to formally principal bundles, and, for `T/S` finite, simple principal bundles to simple principal bundles; a principal covering of group `G` (finite) to one of group `f_*(Y/T) ×_S f_*(T × G/T)` | | — | not formalised | « formellement » (twice) is now read; « simples » and « sous réserve » that `T/S` be finite are doubtful (question 9), as are the hypotheses on the groups in the third sentence. |
| 91.74 | 55–58 | the étale covering `f^ét_*(T)`: `Hom_S(f^ét_*(T), S') = Hom_S(T, S')` for `S'` finite étale; `T → f^ét_*(T)` surjective and geometrically injective (`T/S` finite); converse | | `RelativeConnectedComponents` | not formalised | Stated in the reading's form (needs `ν` loc. constant), not proved; « géométriquement injectif » read on the enlargement. |
| 91.75 | 60 | `W` « de nature locale » (i)–(iii); Ex. I (base change), I′ (`S'` finite locally free), II (a ring scheme `W`) | | — | not formalised | Definitions. The title is « Set up général », the last word doubtful (question 11). |
| 91.76 | 61 | Ex. III (`S' = Spec 𝒜`, a universal homeomorphism, `Λ = V(𝒜̌)`), III′ (as II, with an augmentation `W → S[t]` of rings such that `𝒪_{W(T)} → 𝒪_T` is surjective with nilpotent kernel; margin: Greenberg functors) | | — | not formalised | Definitions. Two words of the margin doubtful (question 18). |
| 91.77 | 62 | the right adjoint `W^a`: `Hom_S(T, X) ≅ Hom_{W(S)}(W(T), 𝔛)`; bijectivity tested on affine `T` | | — | not formalised | |
| 91.78 | 63 | (i) `W^a` commutes with finite projective limits; (ii) `W^a(𝔛) ×_S T = W^a_T(𝔛 ×_{W(S)} W(T))`; `W^a` preserves group and ring schemes | 91.77 | — | not formalised | |
| 91.79 | 64 | the ring scheme `𝕎 = W^a(W(S)[t])` generating `W`: `W` in Ex. II, `V(𝒜̌)` in Ex. I | 91.78 | — | not formalised | |
| 91.80 | 64–65 | for `𝔛` closed in `W(S)[t₁, …, t_r]` cut by `F_j`, `W^a(𝔛)` exists: the inverse image of the zero section by `Λ^r → Λ^s` | 91.79 | — | not formalised | |
| 91.81 | 65–66 | the morphism `W^a(𝔛) → W'^a(𝔛 ×_{W(S)} W'(S))`, a bifunctor | 91.77 | — | not formalised | |
| 91.82 | 67 | Proposition: `W` sends affines to affines and, over an affine open of ring `A`, `W(B) = Hom_A(Λ, B)`, `Λ` the ring of a ring scheme affine over `S`; then `𝔛` affine over `W(S)` ⇒ `W^a(𝔛)` exists and is affine | 91.80 | — | not formalised | The formula for `W(B)` is a hypothesis on the page (« on suppose qu'on a », verb doubtful, question 14), not a consequence of the first condition; the margin of p. 66 calls such a `W` « spécial ». It holds in case I′ and in case II with `W` affine over `S` (p. 67). |
| 91.83 | 67–68 | Cor. (`S` affine): `𝔛` generated by `s` elements over `W(S)`, `W` by `r` over `S`: `W^a(𝔛)` generated by `sr`; general `𝒞 = colim 𝒞_i`: `W^a(Spec 𝒞) = Spec(colim W^a(𝒞_i))` | 91.82 | — | not formalised | The `s` is doubtful (question 19); Book I has the two letters exchanged, as in the proof, where `r` is the number of generators of `𝔛`. The product `sr` is the same. The two struck corollaries of p. 68 are outside the count. |
| 91.84 | 69–70 | Lemme 1, condition (α): `U` open in `X = W^a(𝔛)` represents the open `𝔘` | | — | not formalised | « un `W(𝔘′)` » where `W^a(𝔘)` is meant (note on the page). |
| 91.85 | 70–73 | Lemme 2, condition (β): `W^a(𝔛)` exists, union of the `W^a(𝔛_i)`, by gluing | | — | not formalised | |
| 91.86 | 73 | Lemme 3: (β) holds if `∣T∣ ≅ ∣W(T)∣` (cases II′, III) | 91.85 | — | not formalised | « C'est trivial. » |
| 91.87 | 73 | Lemme 4: (α) holds in cases I′, II* | 91.84 | — | not formalised | « C'est trivial » for II*; for I′ because a finite morphism is closed (« sans hyp. noeth. », « sans » doubtful). |
| 91.88 | 74 | Cor.: (α) holds in case I if `S'` is proper over `S` and `W^a(𝔛)` loc. noetherian, by the same argument as for I′ | | — | not formalised | |
| 91.89 | 74 | Théorème 1: Greenberg special, or `S' → S` finite locally free radicial: `W^a(𝔛)` exists for every `𝔛`; `W^a` of local nature | 91.85–91.87 | — | not formalised | Finding `91-local-functor-right-adjoint` (matched). « spécial » is defined in the margin of p. 66 (91.82). At the foot of p. 76 a remark warns that `W^a` is not local in all cases, since it does not always exist (end of the sentence doubtful, question 17): it does not touch the two cases of the Theorem. |
| 91.90 | 74–75 | Théorème 1 bis (case I′): (i) open `𝔘` ⇒ `φ_{S'/S}(𝔘)` open in `φ_{S'/S}(𝔛)`; (ii) `𝔛 = ⋃ 𝔛_i` such that every finite part of a fibre `𝔛_s` lies in one `𝔛_i`, and the `φ_{S'/S}(𝔛_i)` exist ⇒ `φ_{S'/S}(𝔛)` exists, union of the `φ_{S'/S}(𝔛_i)` | | — | not formalised | « partie finie » is written above a struck word (question 15). The proof (p. 75) uses only the sections of `𝔛_s` over `S'_s` defined over an extension of `k(s)`, a weaker hypothesis, that of 91.50. |
| 91.91 | 75–76 | Cor. 1: every part with `≤ n(s)` elements of a fibre `𝔛_s` in an affine open of `𝔛` (e.g. `𝔛/S` quasi-projective) ⇒ `φ_{S'/S}(𝔛)` exists, union of the `φ_{S'/S}(𝔘)`, `𝔘` affine open | 91.90 | — | not formalised | `n(s)`: the « rang géom. » of `S'/S` (margin of p. 75; the words after it doubtful). |
| 91.92 | 76 | Cor. 2: every finite part of `𝔛` in an affine open, `𝔛` of finite type over `S'`, `S` loc. noetherian ⇒ `φ_{S'/S}(𝔛)` of finite type | 91.91 | — | not formalised | |
| 91.93 | 76 | Lemme: `S` noetherian, `𝔛` of finite type, `(𝔛_i)` a family of opens; if every `E` with `card E ≤ n` lies in some `𝔛_i`, a finite subfamily has the same property | | `page76_lemma` | proved | The page uses `𝔛 ×_S ⋯ ×_S 𝔛` noetherian; the Lean uses that `|𝔛|ⁿ` is quasi-compact (Tychonoff), which is all the proof needs (GAP #541). |
| 91.94 | 77 | Proposition: `W` of type I′ or Greenberg special, `f : 𝔛 → 𝔜` a closed immersion; in case I′, every finite part of a fibre `𝔜_s` lies in an affine open of `𝔜`: `W^a(f)` exists and is a closed immersion | | — | not formalised | The condition on finite parts replaces « `W^a(𝔜)` existe », struck (question 16). « On est ramené au cas affine. » |
| 91.95 | 77–78 | Cor.: `𝔜` quasi-projective over `S'`, `f` an immersion ⇒ `W^a(f)` an immersion | 91.94 | — | not formalised | The prime of `S'` is blotted (Book I: `S^*` or `S'`). |
| 91.96 | 78 | Cor. 2: finite parts of `𝔛` in affine opens, `f` separated ⇒ `W^a(f)` separated, provided `W^a(𝔜)` exists in case I′ | 91.94 | — | not formalised | The conclusion, first illegible, is read on the facsimile and in Book I (« il en est de même de `W^a(f)` »). Proof: 91.94 for `𝔛 → 𝔛 ×_𝔜 𝔛`. |
| 91.97 | 78 | Proposition: `W` as in 91.94, `𝔜` loc. noetherian, `f` of finite type; in case I′, for every affine open `𝔘` of `𝔜`, finite parts of `f⁻¹(𝔘)` in an affine open (e.g. `f` quasi-projective): `W^a(f)` of finite type | | — | not formalised | A margin on the « Greenberg spécial » case is mostly unread. |
| 91.98 | 79 | Proposition: the same for an affine morphism | 91.97 | — | not formalised | |
| 91.99 | 81 | `X` quasi-compact, every point with a fundamental system of retrocompact neighbourhoods: `Z` constructible ⇔ `Z` quasi-compact and locally constructible at each of its points (both directions argued) | | `page81` | proved | With « fundamental system of retrocompact (open) neighbourhoods » as a base of retrocompact open sets; both directions (GAP #545). The hypotheses on `X` are the first lines of the page, now read. Mathlib has the sufficiency for quasi-separated spaces with a base of quasi-compact opens (`IsLocallyConstructible.isConstructible_of_subset_of_isCompact`), other hypotheses than the page's. |
| 91.100 | 81 | Cor.: `Z` locally closed: constructible ⇔ quasi-compact and each `x ∈ Z` has an open neighbourhood `U` with `Z ∩ U` closed and constructible in `U`, i.e. `U − Z ∩ U` retrocompact in `U` | 91.99 | `page81_cor`, `page81_cor_retrocompact` | proved | Both forms of the local condition (GAP #545). |
| 91.101 | 81 | Exemple: `X` a qcqs scheme, `Z` locally closed: constructible ⇔ quasi-compact and locally cut by finitely many equations on affines | 91.100 | `page81_example` | proved | « Défini par un nb fini d'équations »: `Z ∩ U = U ∩ V(f₁, …, fₙ)` for finitely many sections over the affine open `U` (GAP #549). |
| 91.102 | 83 | every point of `X` with a fundamental system of retrocompact open neighbourhoods, `T ⊂ X` closed irreducible: (i) some `Z ⊂ T`, open and non-empty in `T`, is constructible in `X` ⇔ (ii) some quasi-compact open `U` of `X` meets `T` with `U − U ∩ T` quasi-compact | | `page83_ii_i`, `page83_i_ii`, `page83` | partial | (ii) ⇒ (i), with `Z = U ∩ T` (GAP #545); (i) ⇒ (ii) and the equivalence with the base of retrocompact opens taken quasi-compact, as the Lemme of p. 104 does (GAP #549); the irreducibility of `T` is used in neither direction. Without a quasi-compact base, (i) ⇒ (ii) is not formalised. (ii) is now complete; no proof, the leaf is torn below. « ouverte » in (i) is doubtful in our transcription (question 20; first read « partout dense »), plain in Book I. |
| 91.103 | 86 | atomic schemes → functors on fields, fully faithful; `X ↦ ∣X∣` faithful on reduced schemes | | — | not formalised | |
| 91.104 | 86 | Déf.: constructible map (pseudo-morphism) `∣X∣ → ∣Y∣` | | — | not formalised | Definition. |
| 91.105 | 88 | Déf.: « ensemble schématique » (a quasi-compact quasi-separated prescheme, with constructible maps as morphisms), the chain of functors; N.B.: they all commute with finite projective limits | 91.104 | — | not formalised | Definition; the N.B. not formalised. |
| 91.106 | 88 | Lemme: `X` qcqs, a finite family of constructible sets covering `X` is refined by a partition into affine locally closed constructible parts | | — | not formalised | |
| 91.107 | 88 | Proposition: `X` qcqs; `f` constructible ⇔ a finite partition into affine locally closed constructible parts on which `f` is morphic | 91.106 | — | not formalised | (iii) struck. |
| 91.108 | 90 | Proposition: `f` constructible map ⇒ `f⁻¹(E)` constructible for `E` constructible | 91.107 | — | not formalised | The proof is now read: partition of `X`, « th. de Chevalley », and the case of a quasi-compact quasi-separated morphism, « c'est connu ». |
| 91.109 | 90 | Cor.: the notion of constructible part is invariant | 91.108 | — | not formalised | |
| 91.110 | 90–92 | Proposition: `X`, `Y` quasi-compact quasi-separated: `f` an isomorphism of ensembles schématiques ⇔ finite partitions `X_i`, `Y_i` into locally closed constructible parts (affine if one likes) with `f : X_i ≅ Y_i` | 91.107 | — | not formalised | |
| 91.111 | 92 | Cor. 0: `X` noetherian ⇒ `Y` noetherian | 91.110 | — | not formalised | The modern reading notes that it holds for the underlying space, not for the scheme (`Spec k` is isomorphic, as ensemble schématique, to a non-noetherian local scheme with residue field `k`). The margin calls an ensemble schématique « noethérien » when it is defined by a noetherian `X`. |
| 91.112 | 92 | Cor. 1: every ensemble schématique is isomorphic to `∣X∣`, `X` affine | 91.110 | — | not formalised | |
| 91.113 | 92 | Cor. 2: every morphism of ensembles schématiques is isomorphic to a morphism of affine schemes, seen as a constructible map | 91.110 | — | not formalised | « schémas affines » now read (first read « ens. schématiques », of no content). The struck Cor. 3 is outside the count. |
| 91.114 | 94 | morphisms of finite type, isomorphic to finite type morphisms of affine schemes; transitivity; fibre products (and finite limits) exist and commute with qcqs schemes `→` ens. schématiques | | — | not formalised | |
| 91.115 | 96 | question: `X = lim X_i`, `X_i` quasi-separated with affine transition morphisms from some `i` on: `Cons X ≅ lim Cons(X_i)`? | | — | not formalised | A question, with « ??? ». |
| 91.116 | 98 | quasi-schematic sets of finite type over a noetherian one form a « catégorie géométrique (?) » | | — | not formalised | |
| 91.117 | 100 | « Tout épimorphisme est un morphisme de descente »; axioms 1)–4), 1′)–4′), « axiome géométrique » | | — | not formalised | In 2), 2′) « graphe », « cographe d'équivalence » doubtful (question 21; first read « groupoïde »; Book I has « graphe »). He ends the « axiome géométrique » on « ??? ». |
| 91.118 | 103 | Définition 1: the constructible topology `X^cons`; analytic parts are its closed sets | | `consTop` | not formalised | Definition, set up in Lean (nothing to prove). |
| 91.119 | 103 | Prop. 1 (0): the constructible parts form a base of `X^cons` | base of retrocompact opens | `page103_0` | proved | With the base of retrocompact opens, as on the page (GAP #439): every point of a locally constructible `E` lies in a constructible `E ∩ V`, `V` in the base. |
| 91.120 | 103 | Prop. 1 (i): `X^cons → X` is continuous | base of retrocompact opens | `page103_i` | proved | |
| 91.121 | 103 | Prop. 1 (ii): `X` `T₀` ⇒ `X^cons` separated (= totally disconnected), and conversely | base of retrocompact opens | `page103_ii`, `page103_ii_totallySeparated`, `page103_ii_converse` | proved | Direct half as on the page (a clopen set separating two points); the converse (GAP #439) needs no hypothesis on `X`, and `X^cons` `T₀` already gives `X` `T₀` (`page103_ii_converse_of_t0`). |
| 91.122 | 103 | Prop. 1 (iii): for `E` constructible, `(T_E)^cons` is induced by `T^cons` | base of retrocompact opens | `page103_iii_open`, `page103_iii` | proved | For `E` constructible (GAP #447, `page103_iii`), through the Lemme of p. 104, with the base of retrocompact opens taken quasi-compact, as the proof of the Lemme reads the hypothesis of the Proposition (« qu'on peut si on veut [grâce à l'hyp. préliminaire de la prop.] supposer qu.-cpt »). Earlier (GAP #439) for `E` open and retrocompact, the page's struck first draft (`page103_iii_open`). |
| 91.123 | 104–105 | Lemme: a) `F` (loc.) constructible ⇒ `F ∩ E` (loc.) constructible in `E`; b) for `F ⊂ E`, constructible in `E` ⇔ in `X` | 91.119 | `page104_a`, `page104_b`, `page104_b_general`, `page104_a_loc`, `page104_b_loc` | proved | With the base quasi-compact, as the page's proof takes it (« qu'on peut … supposer qu.-cpt »). « Constructible » (GAP #447): a) `page104_a`, through `isRetrocompact_preimage` and « `E` est rétrocompact dans `X` » (`isCompact_inter_of_isConstructible`); b) `page104_b` for `X` quasi-compact, then in general `page104_b_general` (GAP #552), along the page: `E` a finite union of `Uᵢ − Vᵢ`, a) in `E`, and the reduction to `X = U`, `E = ∁V` (`isConstructible_image_of_range_eq_sdiff`, Mathlib's Stacks 09YD, 09YG). « (loc.) »: `page104_a_loc`, `page104_b_loc` (GAP #552). |
| 91.124 | 105 | Cor. 1 (iv) `U_i^cons` quasi-compact, (v) for `E` closed in `X^cons`: `E` quasi-compact in `X^cons` ⇔ in `X` ⇔ contained in finitely many `U_i`, (vi) `X^cons` loc. compact ⇔ `T₀` (compact ⇔ `T₀` and qc) | 91.119; the `U_i` quasi-compact for the constructible topology | `page105_iv`, `page105_v`, `page105_v'`, `page105_vi`, `page105_vi_compact` | proved | « loc. compact » as Hausdorff and locally compact (Bourbaki) (GAP #545); the last equivalence of (v) asks the `U_i` quasi-compact. |
| 91.125 | 106 | Cor. 2: `X` qc, `T₀`, base of retrocompact opens qc for `T^cons`: `E` closed in `X^cons` ⇔ compact | | `page106_cor2`, `page106_cor2_b` | proved | b) also in the « i.e. » form: finite subcovers of covers by constructible sets (GAP #545). |
| 91.126 | 106 | without `X` qc: `E` closed in `X^cons` ⇔ locally compact | | `page106_local` | proved | « `E` loc. compact » read as: each `E ∩ U_i` quasi-compact for the constructible topology, with `X` `T₀` and the hypotheses of 91.124 (GAP #545). |
| 91.127 | 106–107 | Cor. 3: (a) `E`, `X − E` analytic ⇔ (b) clopen in `X^cons` ⇔ (c) constructible | hyp. of 91.125 | `page106_cor3`, `page106_cor3_b`, `page110_cor2_ii` | proved | Under the page's hypotheses (those of 91.125) (GAP #545); earlier for spectral spaces (`page110_cor2_ii`). |
| 91.128 | 107 | Prop. 2 (i): `f⁻¹` of (loc.) constructible is (loc.) constructible | `f⁻¹` of retrocompact opens retrocompact | `page107_prop2_i`, `page107_prop2_i_loc` | proved | « loc. constructible » with the page's hypothesis on pairs of open sets `V ⊆ U` (`page107_prop2_i_loc`, GAP #545); « constructible » with the hypothesis for `U = Y` (`page107_prop2_i`, Mathlib's `IsConstructible.preimage`, Stacks 005I). The margin « hyp. tjrs vérifiée pour un morphisme de préschémas » (question 23) says that the hypothesis always holds for schemes, as it does (a quasi-compact open immersion stays so after base change); our first transcription and Book I have « trop restrictive », the contrary. |
| 91.129 | 107 | Prop. 2 (ii): `f` continuous `X^cons → Y^cons`, i.e. the inverse image of an analytic part is analytic | 91.128 | `page107_prop2_ii` | proved | GAP #545. The margin on the hypothesis is in 91.128. Two inserted « loc. » are struck. |
| 91.130 | 108 | Prop.: base of qc opens `U_i`: `f` qc ⇔ the `f⁻¹(U_i)` qc | | `page108_prop`, `page108_prop_subspace` | proved | The continuity of `f` is not needed; « Donc » for subspaces too (GAP #545). |
| 91.131 | 108 | Cor.: the `U_i` retrocompact ⇔ all qc opens retrocompact | 91.130 | `page108_cor` | proved | GAP #545. |
| 91.132 | 108 | Cor. (the `U_i` as in 91.131): equivalent (a) `f⁻¹(U)` retrocompact for every retrocompact open `U`; (b) `f⁻¹(U_i)` retrocompact; (c) if `X'` has a base of quasi-compact opens `U'_j`, the `f⁻¹(U_i) ∩ U'_j` quasi-compact | 91.131 | `page108_cor2`, `page108_cor2_c` | proved | GAP #545. In (a) « rétrocompact » now read (first read « quasi-compact »). The margin begins a proof of (b) ⇒ (a). |
| 91.133 | 109 | Cor. 1: `f` quasi-compact ⇔ `f^cons` proper; margin c): ⇔ `f` sends analytic parts to analytic parts and has quasi-compact fibres | `X`, `Y` `T₀`, with bases of retrocompact opens, quasi-compact for the constructible topology | `page109_cor1`, `page109_cor1_c` | proved | Margin c) in Bourbaki's form (*Top.* I § 10.2, Th. 1): `f^cons` continuous, closed, with quasi-compact fibres (GAP #545). The N.B. says that in general `f` does not send constructible parts to constructible parts (question 24; our first transcription and Book I read otherwise). |
| 91.134 | 109 | Cor. 2: `Y`, hence `X`, quasi-compact: (a) `f` preserves constructible parts ⇔ (b) sends them to unions of constructible parts ⇔ (c) `f^cons` open; true if `f` bijective | 91.133 | `page109_cor2_a_c`, `page109_cor2_b_c`, `page109_cor2_bijective` | proved | GAP #545. |
| 91.135 | 109 | Cor. 3: (i) `f(X)` analytic; (ii) `E ⊂ f(X)` analytic ⇔ `f⁻¹(E)`; (iii) `f` surjective: constructible ⇔ `f⁻¹` constructible | 91.133 | `page109_cor3_i`, `page109_cor3_ii`, `page109_cor3_iii`, `page109_cor3_iii_compact` | partial | (i), (ii) and (iii) ⇒; (iii) ⇐ for `Y` quasi-compact (GAP #545). (iii) ⇐ for `Y` not quasi-compact is not formalised and is doubtful: constructibility is not local there, and a disjoint union of quasi-compact pieces whose constructible sets need more and more pieces, mapped onto from a discrete space, looks like a counterexample (a sketch, not checked in Lean; not counted false). (iii) writes `f⁻¹(Y)` (note on the page). |
| 91.136 | 110 | Th.: `X` affine ⇒ `X^cons` compact | | `page110_theorem` | proved | Via Mathlib's `compactSpace_withConstructibleTopology` (Stacks 0901), after `consTop_eq_constructibleTopology`. |
| 91.137 | 110 | Cor. 1: `X` quasi-separated ⇒ `T₀`, a base of retrocompact opens compact for `X^cons`; `X^cons` loc. compact | | `page110_cor1` | proved | Through the affine open sets and the Théorème on each of them (GAP #545). |
| 91.138 | 110 | Cor. 2 (i): `X` quasi-compact quasi-separated (« quasi-noethérien »): `X^cons` compact | | `page110_cor2_i`, `page110_scheme` | proved | For every qcqs scheme, and every spectral space. |
| 91.139 | 110 | Cor. 2 (ii): the constructible parts are the clopen parts of `X^cons` | | `page110_cor2_ii` | proved | Same hypotheses. |
| 91.140 | 110 | Cor. 2 (iii): analytic parts = images of quasi-compact morphisms (monomorphisms) | | — | not formalised | |
| 91.141 | 110 | Cor. 2 (iv): if `E` and `X − E` « ont cette propriété » (that of (iii)), they are constructible | | `page110_cor2_ii` | partial | Now read (first partly illegible; Book I agrees). By (iii) the property is « analytic », i.e. closed in `X^cons`: `E` and `X − E` closed is `E` clopen, and the Lean gives constructible. Left out: (iii) itself (91.140), images of quasi-compact morphisms. |
| 91.142 | 112 | Déf.: geometric and constructible maps `E → Y`; Ex.: `E = ⋃ E_i` any family of loc. constructible parts: `f` constructible ⇔ every `f∣E_i` is; if `E` is qcqs, ⇔ a partition into constructible loc. closed parts on which `f` is a morphism; `App cons((X, E), (Y, F))` | | — | not formalised | Definition, with the claim of the Ex. (not formalised). The partition is « globale », doubtful (question 27; first read « finie »). |
| 91.143 | 113 | `App cons((X, E), (X', E')) ≅ Hom(Cons(X, E), Cons(X', E'))`; fully faithful functors | 91.142 | — | not formalised | The target `Ind(Cons Aff)′` is glossed « systèmes inductifs immersifs » (doubtful; first read « injectifs »). |
| 91.144 | 114 | `A^cons = colim_𝔓 A_𝔓`, injective transitions; `Spec A^cons ≅ X^cons` | | — | not formalised | Finding `91-constructible-ring-Acons` (matched). |
| 91.145 | 121 | `X` compact scheme (qc, separated topologically): (i) totally disconnected; (ii) affine; (iii) constructible = clopen | | `page121_i`, `page121_ii`, `page121_iii`, `page121_scheme` | proved | (i) and (iii) (GAP #547), for a quasi-compact Hausdorff space with a base of quasi-compact opens; (iii) holds in any quasi-compact Hausdorff space. (ii) `page121_ii` (GAP #552): affine opens are closed, a finite cover made disjoint, clopen parts of an affine are affine (idempotents), a finite disjoint union of affines is affine. Begun before the leaf, which breaks off after (iii). A bracket in (iii) says that `Cons X → X` is a « hom. » (question 33). |
| 91.146 | 125 | thick points: (Ep), (Ep)′; « (Ep)′ implique (Ep) » | `𝔛` essentially affine | — | not formalised | |
| 91.147 | 125 | (Ep)″: `x̄` constructible (`X_i` noetherian) ⇔ `x̄ = φ_i⁻¹(x̄_i)` | | — | not formalised | |
| 91.148 | 127 | the implications (Ep)′ ⇒ (Ep), (Ep)′ ⇒ (Ep)‴, (Ep)″ ⇒ (Ep)′ (M.L., `Σ = ℕ`), (Ep)″ ⇒ (Ep)‴, (Ep)‴ ⇒ (Ep) « ??? » | | — | not formalised | Boxed; the last with his « ??? ». |
| 91.149 | 130 | `V` a complete DVR, perfect residue field; `φ : X_K → Y_K`, `Y` proper: the map `φ̄ : X̄ → Ȳ` on Greenberg schemes, `k(φ̄(x̄)) → k(x̄)^{perf}` | | — | not formalised | Margin: for `Y` not proper and `φ` only a rational map, a map « non partout définie » `X̄ → Ȳ`. |
| 91.150 | 130 | Proposition 1: `x̄` thick, `φ` dominant generically separable, `ȳ = φ̄(x̄)`: `ȳ` thick (as conclusion, or as hypothesis), `k(ȳ) ⊂ k(x̄)`, and `x̄_red → ȳ_red` is morphic of finite index on a dense constructible open | 91.149 | — | reading to check | The insertion after `φ(x̄)` decides the statement: « si `ȳ` existe, et est épais » (present text) makes thickness a hypothesis, « existe, il est épais » (Book I, and what the last pass saw) a conclusion. Question 28; question 29 for the foot (« morphisme » or « promorphisme »). The finding `91-greenberg-rational-maps-constructible` waits for questions 28, 29 and 31, and is unchanged. |
| 91.151 | 131 | Cor.: functoriality of the thick points `Ép(X̄)`, with their residue fields, under dominant generically separable rational maps of proper `K`-schemes | 91.150 | — | not formalised | Speaks for the first reading of 91.150 (thickness a conclusion), without settling it. |
| 91.152 | 131 | Proposition 2: `S` constructible, `X_K` and `Y_K` smooth, `φ̄(S)` existing (e.g. `Y` proper), [« tel que `l(V, x)` y soit bornée »]: `φ̄(S)` constructible, a finite partition on which `φ` is morphic of finite index | 91.149 | — | reading to check | The bracketed hypothesis is doubtful (« l », « bornée », question 31; first read « `(V, x)` y soit bonne »; Book I « borné »): a bound on `S`, or not, changes the statement, and `l` is not defined on the pages. The finding `91-greenberg-rational-maps-constructible` waits for it. |
| 91.153 | 131 | Cor.: functoriality of `Cons(X̄)`, `X_K` smooth, for the same maps | 91.152 | — | not formalised | |
| 91.154 | 133 | `Γ : A ↦ A((t))^*` is ind-representable by `𝒢 = lim 𝒢_n`, `𝒢_n` affine, closed in `Spec ℤ[(a_i, b_i)_{i ≥ -n}]` | | — | not formalised | Representability; the points are `gammaN`. |
| 91.155 | 133 | `Γ₀ : A ↦ A[[t]]^*` is represented by `𝔾_m × Spec ℤ[(a_i)_{i ≥ 1}]` | | `isUnit_iff_isUnit_coeff_zero`, `gammaN_zero` | proved | On points: a series is a unit iff its constant term is. |
| 91.156 | 134 | Th. (i): `φ_n : 𝒢'_n → 𝒢_n` is a surjective closed immersion | | `phi_mem`, `phi_injective`, `page134_surjective_field` | partial | Lands in `Γ_n`; injective on points over every non-zero ring; surjective on field-valued points. « immersion fermée » not formalised. |
| 91.157 | 134 | Th. (ii): an open immersion on `𝒢₀ × {ν}` for `ν = ±n`, not for `-n < ν < n`, even after any base change `S ≠ ∅` | | `page134_open_end_right`, `page134_open_end_left`, `page134_not_open` | proved | On points: for `ν = ±n` a bijection onto the basic open where `G` (resp. `F`) is a unit, over every ring; for `-n < ν < n` the point `t^ν (1 + ε t⁻¹)` over a ring with `ε ≠ 0 = ε²` (`R[ε]`, any `R ≠ 0`) lies over `t^ν` and is not in the image. The step from points to « open immersion » is the standard one, not formalised. |
| 91.158 | 134 | Th. (iii): `𝒢_n^i → 𝒢_{n'}^i` (`n' ≥ n ≥ ∣i∣`) is not an isomorphism, after any base change `S ≠ ∅`; margin: `𝒢_n` is the disjoint union of the open `𝒢_n^i`, irreducible, the images of the `φ_n^i` | | `page134_transition_not_iso` | proved | The page writes `n' ≥ n` (both transcriptions); for `n' = n` the map is the identity, and `n' > n` is meant (errata, misprint). « il suffit de regarder sur les corps premiers » means base change to a prime field, not field-valued points (on those `Γ_n`, `Γ_{n'}` agree). For `n' > n`, the point `t^ν (1 + ε t^{-(n' - ∣ν∣)})` of `Γ_{n'}` over `t^ν` is not in `Γ_n`; the margin not formalised. The margin is as in Book I (question 32; first read « isomorphes aux images »); the immersions are said to have the same underlying space. |
| 91.159 | 135 | `Hom_{Pro}(𝒴, 𝔛) ≅ Hom_S(lim 𝒴, lim 𝔛)` for `𝔛 ∈ Pro″`, `𝒴 = (Y_j) ∈ Pro′`, the `Y_j` quasi-compact | | — | not formalised | |
| 91.160 | 135 | Remarque: the projective systems of algebraic schemes of Serre and Néron are practically always in `Pro″`, and are better read as schemes over `k` | 91.159 | — | not formalised | |
| 91.161 | 137 | `λ_f` is known from `f mod (t)^{N+1}` when `𝔪^{N+1} = 0` (the boxed formula) | | `page137`, `page137_powerSeries`, `page137_boxed` | proved | With `𝔪 ^ (N + 1) = 0`, the value on `𝔪ⁿ` depends only on the terms of total degree `≤ N`, and the boxed formula (GAP #547). |
| 91.162 | 139 | `G_{n,N} = Aut` of the augmented algebra `ℤ[t]/(t)^{N+1}`; `Γ_n = Grb(G_{n,N})` acts on `𝔪^n` when the infinitesimal level is `≤ N` | | — | not formalised | The computation below is unfinished. |
| 91.163 | 141 | the composition `a′₀ + a′₁ s + a′₂ s²`, `s = a₀ + a₁ t + a₂ t²`, expanded (boxed up to `t²`, i.e. modulo `t³`) | | `page141_composition` | proved | The first lines, « espace affine sous 𝒯⁰ ⊗ V_i » (question 34), are a list, not a statement. |

Outside the count: the covers pp. 1 and 80; the blank or unrelated versos listed at the head of
the chapter; p. 2 (a list of subjects); the struck p. 5; the struck corollary of p. 6 (taken up
on p. 7); the struck definition and corollary of p. 8 (taken up on p. 9); p. 10 « Variantes »
and « Variante » (headings); the struck Prop. of p. 21; the plans of pp. 33 and 36; the struck
first Cor. 1 of p. 51; the struck Prop. of p. 54; the struck corollaries of p. 68; the struck
start of p. 88; the struck Cor. 3 of p. 92; the remark at the foot of p. 76 (in the Notes of 91.89); the struck Corollaire 1 of p. 108 with its proof (the first half of
the page) and the struck marginal Cor. at its foot; the struck p. 115; the plans of pp. 117 and 119 (with the adjunction formulas
written as a programme); the title p. 123; the unfinished computation of p. 139.

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 91 is in Book I of the second transcription (scan number = our
   page + 1, the missing scans being the blank pages; checked on pp. 4, 6, 37, 46, 48, 52, 103,
   110, 133 and 134). The disagreements that bear on a statement are in
   [review/transcriptions.md](review/transcriptions.md). After the review, the
   places that bear on 91.12, 91.20, 91.29, 91.32 and 91.67 (pp. 9, 13, 21, 25, 50–51) were read
   on the facsimile; pp. 9, 13, 21 and 50–51 are corrected in the transcription. The whole folder
   was then read again on the facsimile (issue 273, 23 December 2026, a machine pass not checked
   by a reader), and this chapter follows that text. « Question N » in the Notes is reader question
   N of the « Issue #273 » sections of
   [docs/review/revision-145/91.md](../../review/revision-145/91.md) (1–34), or of the section on the register after them (35, 36); all are open, except
   4 (p. 25, first line), closed on the machine side. No verdict rests on a word they ask about.
   91.150, 91.152 and the finding `91-greenberg-rational-maps-constructible` wait for questions
   28, 29 and 31.
2. **What is false, and what is not.** No statement is refuted. The Remarque of p. 48 is his own
   negative statement, and the Lean confirms his example. Not counted false: Cor. 3 (i) of p. 11
   (« `f'` imm. », where the reading puts « monomorphism »; the statement as written fails for
   `𝔾_m ⊔ {0} → 𝔸¹`, in Lean since GAP #439, 91.19 *partial*: Book I reads (i bis) « imm » or
   « mono », p. 9's « monom. » / « imm. » is unsettled, the proof of p. 12 gives a monomorphism
   and the first corollary of p. 13 already says « mono », so « imm. » is not certain to be his
   final word); the flatness that the
   corollaries of p. 8 (`X`) and p. 13 (`G`) leave implicit (counterexamples by hand with
   `ker(t : 𝔾_a → 𝔾_a)` over `k[t]`, not in Lean; on p. 9 he adds « plat » for `H`); `D(s) = n D'(s)` of p. 51, a
   slip that its own conclusion corrects (errata); the « (2) est cartésien » of p. 18, proved
   with an added hypothesis, which is the page's when « irrédondant » (p. 17, question 1) means
   « no embedded associated point » (`page18_cartesian`, GAP #439; 91.25 stays *partial* while
   the word is open).
3. **Points, not schemes.** The rows proved « on points » (91.47, 91.55, 91.65, 91.69, 91.155–91.158)
   prove the statement for the functors of points (with values in rings, or reduced rings, or
   fields, as each row says). The passage to the scheme statement (representability, « immersion
   ouverte », « dimension ») is the standard Yoneda argument and is not formalised; the docstrings
   say so.
4. **What is ours.** The names Weil restriction, spectral space, pro-constructible, relative
   `π₀`, the coordinates `(F, G)` for `Γ_n` and the points `t^ν (1 + ε t⁻¹)` are the reading's or
   the edition's, not the page's.
5. **Earlier Lean.** `Folder91HomUnramified.lean`, `Folder91WeilRestrictionEtale.lean` and the
   two `OpenProblems` files predate this register (findings `91-hom-unramified-rigidification`,
   `91-weil-restriction-finite-etale-criterion`, `91-centraliser-condition-R`,
   `91-res-representable-by-scheme`); their eleven `@[montpellier "91, …"]` declarations are
   entered with the statement they prove or state (91.10, 91.12, 91.25, 91.28, 91.29, 91.32,
   91.66, 91.71, 91.74), compared with the page; after the review, 91.12 and 91.32 cite the
   page-faithful `CentraliserRepresentablePage9` and `ResRepresentableBySchemePage25` (GAP #392)
   and 91.28 names `obstruction_vanishes_of_admitted` in its Notes only. The new reading of the
   folder contradicts no Lean statement cited here. Two module docstrings
   were brought into line with it (GAP #400, no statement changed): p. 9, « de t.f. sur `K` », in
   `OpenProblems/Findings/Folder91.lean`; p. 27, « lisse » no longer uncertain, in
   `OpenProblems/Findings/Folder91Res.lean`. `Solution/Folder91.lean` restates
   `exists_unique_lift_of_surjective` for the challenge and is not cited.
