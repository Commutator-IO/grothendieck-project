# Chapter 1 — The Jordan curve theorem (folder 71)

*Théorème de Jordan : notes manuscrites* (archive dating « à partir de 1976 »), folder 71
(47 pages, 35 of them transcribed). His working leaves (pp. 2, 5–7, 9–13, 16, 18, 21, 23, 27, 29,
31) and a mémoire in another hand, signed and dated « 15 juillet 1976, Montpellier », paginated
I–XIX (pp. 20–47), which he read pen in hand.
Lean: `Grothendieck/Topology/Folder71.lean` (pp. 5, 7, 9, 11, 13, 16),
`Grothendieck/Topology/Folder71Polygons.lean` (pp. 16, 18, 35),
`Grothendieck/GroupTheory/Folder71Hurwitz.lean` (p. 10).
Issue #304 (recommended list), tracked in its own issue (see the README).
[Back to the register](README.md).

## 1. What the chapter does

The folder is about the Jordan **curve** theorem — a simple closed curve, or a polygon, cuts the
plane into an inside and an outside — not about Jordan's theorem on finite subgroups of `GL_n`.
It holds three strands of his own and his reading of the mémoire:

1. **The theta** (pp. 2, 13, 16): three arcs `Γ'_1, Γ'_2, Γ'_3` joining two points `∂ = {x, y}`,
   the closed curves `Γ_k = Γ'_i ∪ Γ'_j`, the regions `V_k`; page 13 states a) ⟺ a') ⟺ b) ⟺ c)
   (three regions near `x`; three regions; the three `Γ_k` are « courbes de Jordan »; two of them
   are) and proves c) ⟹ a). Page 16 has three equivalent forms of « `C` separates the surface ».
2. **A numbered sequence 1)–6) in general topology** (pp. 9, 11, 7, 5, in that order; 2) is not in
   the folder): two open sets each the exterior of the other (regular open sets); a closed `K` cut
   into two relatively open pieces; « pseudo-partitions » of `X` into three open sets and three
   walls; `X` cut along interior walls and reglued (the space `𝒳 → X`); an « immersion lemma »
   announced. Pages 6 and 12, struck, do the same combinatorially for a realised poset and a
   simplicial complex.
3. **Two J-polygons along an arc** (p. 18): exterior to each other or nested, and the glued
   J-polygon `Γ''`.
4. **The mémoire** (pp. 20–47, another hand; Théorème 1: every polygon is a J-polygon;
   Théorème 2: every polygon has three « bons sommets », two with interior triangle), with his
   notes on separate leaves (pp. 21, 29, 31) and his marks in its margins. The mémoire's own
   statements are not his and are outside the count; his marks and leaves are counted.

Page 10 is unrelated algebra (an endomorphism `t` of a group on `λ₀, λ₁, λ₂`).

**What Mathlib has and lacks.** Mathlib has the general topology of pages 9, 11, 7 and 5
(closures, interiors, locally closed sets, connected components) and free groups (page 10). It
has no Jordan curve theorem, no polygons, no arcs with their two local sides, no theta-curve
theorem, no convex hull of a polygon as a polygon. The **polygonal** Jordan theorem is proved in
lean-pool (`ClassificationOfSurfaces.Moise.PolygonalJordan`, after Moise, *Geometric Topology in
Dimensions 2 and 3*, ch. 2; the reference as cited there, not checked here), a dependency of
GAP; page 18 and the margin of page 35 are proved from it. A topological Jordan curve theorem is
also in Tau Ceti (`TauCeti.Analysis.Complex.PlaneSeparation`), not built in GAP and not used here.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `U̇` for an open `U` | frontier `Ū \ U` | `closure U \ U` |
| `K̇` for a closed `K` | frontier `K \ int K` | `K \ interior K` |
| `∁` | complement | `ᶜ` |
| `U, V` with `U = ∁V̄`, `V = ∁Ū` (p. 9) | regular open set and its pseudo-complement | — |
| « pseudo-partition » (p. 11, undefined) | three open sets and three walls, no triple point | `Grothendieck.Folder71.IsPseudoPartition` (our definition) |
| `X_i = X \ U'_i` (p. 7) | `X` minus the other pieces | `(⋃ j ∈ {i}ᶜ, U j)ᶜ` |
| « courbe de Jordan » (p. 13) | simple closed curve satisfying the Jordan conclusion (« J-courbe » in the reading) | — |
| J-polygone (mémoire, déf. 1) | polygon with interior, exterior and two local sides | `PolygonalCircle` with `interiorRegion`, `exteriorRegion` (lean-pool) |
| `Int Γ`, `Ext Γ` | bounded and unbounded components | `Grothendieck.Folder71.JordanSplit` |
| bon sommet | ear (triangle inside) or mouth (triangle outside) | — |

## 3. Results, in the order of the pages

*Pages without statements (not in the count).* Pages 1, 4, 15, 17, 19 (blank separators);
3 and 14 (typed thesis notices, 19 April 1977); 8 (a printed bank leaflet, January 1978); 23 and
27 (drawings only, his hand: a star polygon doubled by a parallel contour; a sketch for the
mémoire's Lemme IV); 25, 34, 40, 45 (versos of the mémoire). The mémoire's pages 20, 22, 24, 26,
28, 30, 32, 33, 35–39, 41–44, 46, 47: its definitions and Lemmes I–XXI are not his and are not
counted; only his marks on them are. Outside the count also: the pencil marks of pp. 46–47
(insertion « (non consécutifs si n ≥ 4 », « so what », a slanted note read in part « faux, si on
… choisit »), whose hand is not established; the pencil « plan » and dashed box of p. 20 (an
unidentified hand); the pencil circle of p. 43; the pale pencil sketch of p. 10
(`G ×_H E`, `B_H → B_G`, `f^* f_!`), too uncertain to state.

**71.1 — The theta, inventory (p. 2).** Each region `V_k` is bounded by `Γ'_i, Γ'_j`; each open arc
`Γ''_k = Γ'_k \ ∂` bounds `V_i` and `V_j`; `Γ_k = Γ'_i ∪ Γ'_j = Γ''_i ∪ Γ''_j ∪ ∂`;
`U_3 = V_1 ∪ V_2 ∪ Γ''_3` with `U̇_3 = Γ_3`. True once the theta-curve theorem holds (the
complement of a plane theta has three components with these frontiers). The first line writes
`Γ_1 = Γ_2 ∪ Γ_3` without primes and its last member with doubtful indices (misprint, errata).
**Lean:** none (theta-curve theorem not in the libraries).

**71.2 — The cut space `𝒳` (p. 5).** `𝒳 ≃ W̄ ⊔_{∐B_i} ∐ Ū_i ≃ ∐_{(W)} X_i`, with `X_i ≃ 𝒳_i` open
in `𝒳`. Plausible and consistent with p. 7; « peut aussi s'identifier à » and « somme amalgamée »
are uncertain readings. **Lean:** none (topological gluing not set up).

**71.3 — `𝒳 → X` étale off the walls (p. 5).** Étale at the points of `𝒳 \ ∐C_i`, « i.e. » an
[illegible] « fermée » at the points of `∐C_i`. The second clause has an illegible word and an
uncertain one; the « i.e. » does not join equivalent statements. **Lean:** none.

**71.4 — The check of page 5.** « vérifier si … il n'y avait pas lieu d'exiger `⋃C_i ⊆ int K`
i.e. `C_i ∩ K̇ = ∅` »: the condition is not an extra hypothesis, it follows from `K̇ ⊆ ⋃U_i` and
the disjointness of the relatively open pieces; and the « i.e. » is right.
**Lean:** `Grothendieck.Folder71.five_check`, `Grothendieck.Folder71.five_check_iff`.

**71.5 — 6) Lemme d'immersion de `𝒳` (p. 5).** Announced; `K` is replaced near its border by a
smaller `K*` with conditions, several struck; no statement is written. **Lean:** none.

**71.6 — Filtration by an ordered set (p. 6, page struck).** `X_i = ⋃_{φ(M(e)) ≤ i} |E_e|`, spaces
`Σ_d(𝒳)` for flags `d` of `I`, `π_0(Σ_d) = D(d)`. `Σ_d` is never defined. **Lean:** none.

**71.7 — 5) `X_i` locally closed (p. 7).** `K` closed, `(U_i)` pairwise disjoint relatively open
in `K`, `K̇ ⊆ ⋃U_i`, `B_i = K̇ ∩ U_i`, `C_i = Ū_i \ U_i`; `X_i = X \ U'_i` is locally closed,
`Int X_i = X − Ū'_i = X_i \ C_i`, `X̄_i = X_i ∪ B'_i` with `B'_i = K̇ \ B_i`. **Reading:** our
transcription has `X \ U_i`, noting an accent « not retained »; the facsimile shows `X \ U'_i`
clearly, and the second transcription reads `U'_i` and `Ū'_i`. `U'_i` is not defined on the page;
read as `⋃_{j≠i} U_j` (the other pieces), the closure formula of the page is right (under the
reading `X \ U_i` it would not be: the modern reading corrects it to `X_i ∪ B_i`). True for
locally closed and the closure; `= X_i \ C_i` holds with `C'_i = Ū'_i \ U'_i`, which is `C_i` in
the two-piece case of 3).
**Lean:** `Grothendieck.Folder71.five_closure`, `Grothendieck.Folder71.five_isLocallyClosed`.

**71.8 — The pair `Int X_i`, `U_i \ C_i` (p. 7).** « `Int X_i` et `U_i \ C_i` sont ouverts de `X`
dont chacun est le complémentaire de l'adhérence de l'autre ». As read in ours `U_i \ C_i = U_i`,
not open in `X`; with the primes of 71.7 the partner should be `Int U'_i`. The indices are
overwritten throughout the page. **Lean:** none.

**71.9 — The exterior `W = X \ K` (p. 7).** `Ẇ = W̄ ∩ K = K̇ = ∐B_i`; `W ⊆ X_i` is an open
immersion; `Ẇ ∩ X_i = K̇ ∩ X_i = B_i`; the closure of `W` in `X_i` is `W ∪ B_i`. True (with
`X_i = X \ U'_i`).
**Lean:** `Grothendieck.Folder71.five_W`.

**71.10 — `X_i` as an amalgamated sum (p. 7).** `X_i = (W̄ ∩ X_i = W ∪ B_i) ⊔_{B_i} Ū_i`. As sets
this needs `K = Ū_i ∪ U'_i`, true in the two-piece case; the last line of the page is read only in
part. **Lean:** none.

**71.11 — 1) Two open sets each the exterior of the other (p. 9).** For open `U, V`: a)
`U = ∁V̄`, `V = ∁Ū`; b) `U ∩ V = ∅`, `∁(U ∪ V) ⊆ Ū ∩ V̄` (« d'où égalité »); c) `U ∩ V = ∅`,
`X = closure(U ∪ V)`, `U̇ = V̇`; d) `Ū ∩ V̄ = U̇ = V̇`, « conditions équivalentes ». a) ⟺ b) ⟺ c)
and a) ⟹ d) hold, with equality in b). d) ⟹ a) fails: in a point, `U = V = ∅`. It holds with
`U ∪ V` dense. **Not called false:** after `V̇` in d) the facsimile has a small mark in a bluer
ink, absent from ours, read « ⇐ » or « ? » by the second transcription; it may restrict d) to
one direction.
**Lean:** `Grothendieck.Folder71.pair_a_iff_b`, `Grothendieck.Folder71.pair_b_eq`,
`Grothendieck.Folder71.pair_a_iff_c`, `Grothendieck.Folder71.pair_a_imp_d`,
`Grothendieck.Folder71.pair_d_not_imp_a`, `Grothendieck.Folder71.pair_d_dense_imp_a`.

**71.12 — 1) The partner (p. 9).** `U` and `V` determine each other; for `U` given a partner
exists iff `∁Ū` is dense in `∁U` (i.e. `U` is a regular open set). True.
**Lean:** `Grothendieck.Folder71.exists_pair_iff`.

**71.13 — 3) A closed set in two pieces (p. 9).** `K` closed, `U_K, U'_K` relatively open with
`Ū_K = K \ U'_K`, `Ū'_K = K \ U_K`, `C = Ū_K ∩ Ū'_K`, `B = U_K ∩ K̇` (« puisque » / « si »
`B ∩ C = ∅`): `U = U_K \ B = Int U_K`; `V = X \ Ū_K = (X \ U_K) \ C = Int X_1`; `U = ∁V̄`,
`V = ∁Ū`; `U̇ = V̇ = Ū ∩ V̄ = ∁(U ∪ V) = B ∪ C`; `V ⊆ X_1 ⊆ V̄`. **False as written** in
`V = ∁Ū` and the frontier formulas: for `K = {0}` in `ℝ`, `U_K = K`, `U'_K = ∅`, every hypothesis
of the page holds (and `B ∩ C = ∅`, `K̇ ∩ C = ∅`), `U = ∅`, and `V = ℝ \ {0} ≠ ∁Ū = ℝ`. A less
degenerate example (the reading's): the closed disc with a hair `[1, 2] × {0}`. The other
formulas are true, `U = ∁V̄` without further hypothesis. Corrected: all hold once every point of
`B` is adherent to `U` (e.g. `K` the closure of its interior). His « `B` … donc rel. fermé dans
`X` » (« relativement » uncertain) is true as « locally closed », not as « closed » (the Cor.
then asks when `B` is closed).
**Lean:** `Grothendieck.Folder71.three_U_eq`, `Grothendieck.Folder71.three_V_eq`,
`Grothendieck.Folder71.three_U_eq_compl_closure`, `Grothendieck.Folder71.three_V_subset`,
`Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_corrected`.

**71.14 — Cor. (p. 9).** `X_1 = ∁U_K` is locally closed iff `B` is closed in `X`, iff `B` is closed
in `B ∪ C`, iff `B̄ ∩ C = ∅`; « il suffit » that `K̇ ∩ C = ∅`. True (the end of the page is heavily
struck; the second transcription reads the chain of « ou encore » in full).
**Lean:** `Grothendieck.Folder71.three_cor`, `Grothendieck.Folder71.three_cor_closed_iff`,
`Grothendieck.Folder71.three_cor_of_disjoint`.

**71.15 — An endomorphism `t` (p. 10, unrelated to the rest).** `t(λ₀) = λ₀`,
`t(λ₁) = λ₁λ₂λ₁⁻¹ = λ₀⁻¹λ₂λ₀`, `t(λ₂) = λ₁`; heading « `t³ = int(λ₀)` »; the computation under
that heading gives `int(λ₁λ₂)` on `λ₁` and `λ₂`, with `int(λ₁λ₂) = int(λ₀⁻¹)`. The group is not
named; the two expressions for `t(λ₁)` agree when `λ₀λ₁λ₂ = 1` (inferred). In the free group on
`λ₁, λ₂` with `λ₀ = (λ₁λ₂)⁻¹`: `t ∘ t = int(λ₁λ₂) = int(λ₀⁻¹)` — the line « `t³(λ₂) = t(λ₁)` »
shows that `t ∘ t` is what is computed — and `t³` is not inner, so not `int(λ₀)`. The heading is
not called false (the group is not on the page). This is the Hurwitz action of a braid generator,
whose square acts by conjugation.
**Lean:** `Grothendieck.Folder71.t_l0`, `Grothendieck.Folder71.t_l1`, `Grothendieck.Folder71.t_l2`,
`Grothendieck.Folder71.l1_conj_eq`, `Grothendieck.Folder71.t_t`,
`Grothendieck.Folder71.t_cube_not_inner`.

**71.16 — 3) continued: six pieces (p. 11).** Under `K̇ ∩ C = ∅`, with `B' = U'_K ∩ K̇`,
`U' = Int U'_K`, `V' = X \ Ū'_K`, `W = V ∩ V' = ∁K`: `U, U', W` open disjoint, `B, B', C` closed
disjoint, a pseudo-partition of `X`; `Ū ∩ Ū' = C`, `Ū ∩ W̄ = B`, `W̄ ∩ Ū' = B'`, `U̇ = B ∪ C`,
`U̇' = B' ∪ C`, `Ẇ = B ∪ B'`, `K = closure(U ∪ U') = ∁W`, `Int K = U ∪ U' ∪ C`. **False as
written** for the same reason as 71.13 (`K = {0}`: `Ū ∩ W̄ = ∅ ≠ B = {0}`); corrected with
`B ⊆ Ū`, `B' ⊆ Ū'`. The first relation starts with `Ū*` (slip, both readings agree on the rest).
**Lean:** `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_pseudoPartition`.

**71.17 — 4) Pseudo-partitions (p. 11).** For three open `U, U', W`: a) pairwise disjoint, dense
union, each frontier in the closure of the other two, `Ū ∩ Ū' ∩ W̄ = ∅` ⟺ b) with
`C = Ū ∩ Ū'`, `B = Ū ∩ W̄`, `B' = W̄ ∩ Ū'` the six sets form a pseudo-partition. The word is not
defined on the page; the definition (a partition, `U, U', W` open, `Ū = U ∪ B ∪ C`,
`Ū' = U' ∪ B' ∪ C`, `W̄ = W ∪ B ∪ B'`) is the reading's, from the relations the page lists.
True under it.
**Lean:** `Grothendieck.Folder71.IsPseudoPartition`, `Grothendieck.Folder71.four_iff`.

**71.18 — « Je reviens aux données » (p. 11).** From `U, U', W` satisfying a), b): `K`, `U_K`,
`U'_K` with `Ū_K = K \ U'_K`, `Ū'_K = K \ U_K` and `C ∩ K̇ = ∅` « car »
`C = K \ (U_K ∪ U'_K)`. The first sentence is partly illegible; the converse is written out by
the reading. **Lean:** none.

**71.19 — `D(d) ≅ E(d)` (p. 12, page struck).** A commuting square of bijections
`α_d : π_0Σ_d(𝒳) → E(d) = {e | φ(M(e)) = d}`, and the formulas for `∂X_i`. `Σ_d` undefined.
**Lean:** none.

**71.20 — Cutting a simplicial complex (p. 12, struck).** `Σ(K, L) = K̃`,
`K̃_0 = lim→_{σ ∈ K \ L} σ`; the question « `|K̃| ≅? Σ(|K|, |L|)` », struck, with a « ? » over the
`∼`. A definition and a question. **Lean:** none.

**71.21 — a) ⟺ a') (p. 13).** The three sectors `v_1, v_2, v_3` at `x` lie in distinct regions of
`E − Γ` ⟺ `E − Γ` has three regions. Stated, no argument on the page; true for polygonal (tame)
arcs by transport of sides along the arcs (the reading's argument). **Lean:** none.

**71.22 — b) ⟹ c) « trivial », c) ⟹ a) (p. 13).** His argument: two points on either side of
`Γ'_3` lie in distinct regions of `E − Γ_1`, « a fortiori » of `E − Γ`; likewise across `Γ'_1`,
`Γ'_2`. True; the index of « `E − Γ_2` » in the first sentence is uncertain. Formalised: the « a
fortiori » step (components of `E \ Γ` are finer than those of `E \ Γ_1`). The local
two-sidedness of an arc is not.
**Lean:** `Grothendieck.Folder71.theta_a_fortiori`.

**71.23 — a) ⟹ b) (p. 13).** « Prouvons que `Γ_3` (p. ex.) est courbe de Jordan », and the page
stops. The reading supplies the argument from the formulas of pp. 2 and 16. True for polygonal
arcs (theta-curve theorem). **Lean:** none.

**71.24 — The theta with an index set (p. 16).** Arcs `Γ'_α` indexed by `I`, `B ≅ I × {0, 1}`,
`U_i = Γ̊_i ∪ ⋃_{j≠i} U_j`, `V_i = ⋂_{j≠i} V_j` (as written, `U_j`, `V_j` under the signs; the
reading takes `V_j`, `U_j`); for `I = {1, 2, 3}`: `U_k = V_i ∪ V_j ∪ Γ°_k`, `V_3 = U_1 ∩ U_2`,
`V_2 = U_3 ∩ U_1`, `V_1 = U_1 ∩ U_2` (for `U_2 ∩ U_3`, slip, both transcriptions),
`Γ_k = Γ°_i ∪ Γ°_j ∪ ∂`. For more than three arcs `Γ_i` is not a closed curve and the page does
not say what it is. **Lean:** none.

**71.25 — `C` separates the surface (p. 16).** `C` simple closed curve in a connected surface
`E`: a) `card π_0(E − C) = 2` (NB: always `≤ 2`); b) there is an open `U` with `U̇ = C` and
`Ū ≠ E`, i.e. `V = E − Ū ≠ ∅`; c) two points on either side of `C` in a small disc centred on `C`
are in different components; margin: `U` is then a component. True (the reading; for a general
curve the local two-sidedness is the local Schoenflies theorem). Slips: « `U ⊂ C` » for `U ⊂ E`,
« `V = U − Ū` » for `E − Ū`, `y` for `x''` in c), `X` for `E`; « `Ū ≠ E \ C` » in ours,
« `U ≠ E \ C` » in the second transcription (the latter is meant). Formalised: b) ⟹ `E \ C`
disconnected, `U` open and closed in `E \ C`; for polygons b) holds.
**Lean:** `Grothendieck.Folder71.sixteen_b_not_preconnected`,
`Grothendieck.Folder71.sixteen_b_isClopen`, `Grothendieck.Folder71.sixteen_b_polygon`.

**71.26 — Proposition: two J-polygons along an arc (p. 18).** `Γ ∩ Γ' = I` a polygonal arc not
reduced to a point: either a) `Γ − I ⊆ Ext Γ'`, `Γ' − I ⊆ Ext Γ` (⟺ `Int Γ' ⊆ Ext Γ`,
`Int Γ ⊆ Ext Γ'`), or b) `Γ − I ⊆ Ext Γ'`, `Γ' − I ⊆ Int Γ` or the inverse (⟺ `Int Γ' ⊆ Int Γ`,
`Ext Γ ⊆ Ext Γ'`), the cases excluding each other. Stated without proof; true. Formalised for
polygons, from the polygonal Jordan theorem: the dichotomy, the exclusion and both
equivalences, under the hypothesis that `Γ \ Γ'` and `Γ' \ Γ` are nonempty and connected
(which is what « `I` an arc not reduced to a point » gives; that implication is not formalised).
`Γ ≠ Γ'` is needed (else `I` is not an arc), as the reading notes.
**Lean:** `Grothendieck.Folder71.JordanSplit`, `Grothendieck.Folder71.eighteen_dichotomy`,
`Grothendieck.Folder71.eighteen_exclusive`, `Grothendieck.Folder71.eighteen_a_iff`,
`Grothendieck.Folder71.eighteen_b_iff`.

**71.27 — The glued polygon `Γ''` (p. 18).** `Γ'' = (Γ ∪ Γ') − (I − ∂I)` is a J-polygon, with
`Int Γ'' = Int Γ ∪ Int Γ' ∪ (I − ∂I)`, `Ext Γ'' = Ext Γ ∩ Ext Γ'` in case a),
`Int Γ'' = Int Γ ∩ Ext Γ'`, `Ext Γ'' = Ext Γ ∪ Int Γ' ∪ (I − ∂I)` in case b), and the two
partitions of `E` into seven parts. True (theta-curve theorem). **Lean:** none (needs `Γ''` as a
polygon: cutting and regluing vertex lists).

**71.28 — « faux » on the mémoire's Remarque 1 (p. 20, ink).** At « II) si … » of the Remarque
that two points of a polygon cut it into « un seul couple d'arcs ». Ours reads « faux », the
second transcription « faut » or « faux ». If « faux », it is right about the couple (only the
unordered pair is determined, his NB of p. 21). **Lean:** none.

**71.29 — The two arcs (p. 21).** `Γ¹_{xy} ∩ Γ²_{xy} = {x, y}`, `Γ¹ ∪ Γ² = Γ`,
`S'(Γ¹) ∪ S'(Γ²) = S(Γ) \ {x, y}` (interior vertices; `x, y` vertices, or made so). True.
**Lean:** none.

**71.30 — NB: the pair, not the couple (p. 21).** Only the set `{Γ¹_{xy}, Γ²_{xy}}` is determined,
not the ordered couple. True (swap the two). Then the two operations: adding vertices; dividing a
polygon by two vertices into two polygonal lines, and regluing. **Lean:** none.

**71.31 — Margin of Remarque 2 (p. 22).** If `D_x ⊆ D'_x` are discs centred at `x ∈ Γ` meeting
only the edges through `x`, `π_0(D_x − D_x ∩ Γ) → π_0(D'_x − D'_x ∩ Γ)` is bijective. True (both
are two sectors at a vertex, two half-discs on an edge). **Lean:** none.

**71.32 — The vertex farthest from `s's''` (p. 29, pencil).** If
`Φ = S(Γ) ∩ T̊ − {s, s', s''} ≠ ∅` and `t ∈ Φ` maximises the distance to the line `s's''`, then
`]s, t[ ⊆ Int Γ` (`T` the triangle `s, s', s''`). True for `s` a convex vertex (no edge can cross
`]s, t[` without an endpoint in the small triangle cut off by the parallel through `t`); the
lemma used to triangulate polygons. **Lean:** none.

**71.33 — Cor Main (p. 29).** Either `]s', s''[ ⊆ Int Γ` or there is a vertex `t ≠ s` with
`]s, t[ ⊆ Int Γ`. True for `n ≥ 4` and `s` as in 71.34, with `t` non-adjacent to `s` (« `t ≠ s` »
allows `t = s'`, an edge) and, when `Φ = ∅` but `Γ` meets `]s', s''[`, `t` a vertex on it (the
reading's completion). For a triangle the alternative fails (no diagonal), but the lemma below
is stated for `n ≥ 4`. **Lean:** none.

**71.34 — Lemma (p. 29).** A polygon with `n ≥ 3` sides has a non-flat vertex `s` where the sector
of angle `> π` is exterior; if `Γ` is a J-polygon and `n ≥ 4`, (i) if `Γ ∩ T̊ = [s, s'] ∪ [s, s'']`
then `]s', s''[ ⊆ Int Γ`; (ii) broken off. As written (i) cannot hold (`[s, s']` is not in `T̊`);
the `T̊` is rewritten over a blackened word, and the reading takes `Γ ∩ T`. **Lean:** none.

**71.35 — Two distinct polygons (p. 31).** `Γ ⊄ Γ'`, `Γ' ⊄ Γ`, and `Γ ∩ Γ'` is a finite union of
disjoint arcs, possibly points. True (a proper closed subset of a circle is not a circle;
finitely many segments). **Lean:** none.

**71.36 — The convex hull (p. 31).** `Γ' = ∂E(Γ)`, `Γ` non-convex: the endpoints `Φ` of the
components of `Γ ∩ Γ'` are vertices of `Γ`; for `s ∈ Φ` there is `t ∈ Φ`, `t ≠ s`, with
`]s, t[ ⊆ Γ' ∩ ∁Γ`, hence `⊆ Ext Γ`; margin NB: `t` unique unless `s` is an isolated point of
`Γ ∩ Γ'`, then exactly two. True, with no Jordan hypothesis (the reading checks each step).
**Lean:** none.

**71.37 — Cor. (p. 31).** A non-convex polygon has distinct vertices `s, s'` with
`]s, s'[ ⊆ Ext Γ ∩ ∂E(Γ)`: an exterior diagonal, for any polygon. True. **Lean:** none.

**71.38 — NB: `Ext Γ` for every polygon (p. 31).** `Ext Γ` is defined for every polygon, not
necessarily a J-polygon. True: the complement of a compact plane set has exactly one unbounded
component (and by the polygonal Jordan theorem every polygon is a J-polygon). **Lean:** none.

**71.39 — « (J-) », « inutile » on the mémoire's Lemme VIII (p. 32, ink).** He brackets the
J- of « J-polygone non convexe » and calls the lemma useless: what it gives is 71.37, which needs
no J-hypothesis. True. **Lean:** none.

**71.40 — « donc `D_t ∩ ext Γ ≠ ∅` (cf. lemme VII) » (p. 33, ink, boxed).** From
`D_t ∩ ext ∂E(Γ) ≠ ∅` and the mémoire's Lemme VII (`ext ∂E(Γ) ⊆ ext Γ`). A one-line deduction,
true given Lemme VII (true for polygons). **Lean:** none.

**71.41 — « faux pour n = 3 ! » (p. 35, pencil).** On the mémoire's Lemme XI (a J-polygon has
vertices `s, s'` with `s'` visible from `s` through the interior). True: two distinct vertices of
a triangle are joined by an edge. The hand of the pencil marks of pp. 35–36 is not distinguished
with certainty from his ink (he also inserts « à `n ≥ 3` côtés » in ink, and « OPS `Γ` non convexe
(sinon c'est clair grâce à …) »).
**Lean:** `Grothendieck.Folder71.lemmeXI_false_three`.

**71.42 — « faux » on `]s', s''[ ⊆ int Γ`; « il faut prendre `s` comme dans la dém. du lemme
VIII » (p. 35).** In the mémoire's proof of Lemme XI, `s` taken as in the statement of Lemme VIII
need not have interior angle `< π`, and then `]s', s''[` can lie outside. His verdict is right
(the reading); his own repair is 71.32–71.34. **Lean:** none.

**71.43 — « ce n'est pas un “ens. convexe” ! » (p. 36, pencil).** On the hull of
`(T̊ ∪ ]s', s''[) ∩ Γ`, an infinite set: under the mémoire's convention (hull of a finite set) it is
not an « ensemble convexe », so its Lemmes IV and V do not apply as stated. True. **Lean:** none.

**71.44 — `Ext(∂E(Γ)) = ℝ² − E(Γ) ⊆ Ext(Λ^i)` (p. 37, pencil, boxed).** On the mémoire's Lemme
XIII, replacing a disc argument. True: `ℝ² − E(Γ)` is connected, unbounded and misses `Λ^i`.
**Lean:** none.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 71.1 | 2 | theta inventory | arcs | — | not formalised | Theta-curve theorem not in the libraries; first line misprinted. |
| 71.2 | 5 | `𝒳` amalgamated | | — | not formalised | Gluing not set up. |
| 71.3 | 5 | `𝒳 → X` étale | | — | reading to check | Illegible word, « fermée » uncertain. |
| 71.4 | 5 | check `C_i ∩ K̇ = ∅` | | `Grothendieck.Folder71.five_check`, `Grothendieck.Folder71.five_check_iff` | proved | Follows from `K̇ ⊆ ⋃U_i`. |
| 71.5 | 5 | 6) lemme d'immersion | | — | not formalised | Announced, not stated. |
| 71.6 | 6 | filtration, `Σ_d` | | — | not formalised | Page struck; `Σ_d` undefined. |
| 71.7 | 7 | 5) `X_i` loc. fermé | | `Grothendieck.Folder71.five_closure`, `Grothendieck.Folder71.five_isLocallyClosed` | partial | `X \ U'_i` (facsimile); `= X_i \ C_i` not formalised. |
| 71.8 | 7 | pair `Int X_i`, `U_i \ C_i` | | — | reading to check | Indices overwritten. |
| 71.9 | 7 | `W`, `Ẇ ∩ X_i = B_i` | | `Grothendieck.Folder71.five_W` | proved | |
| 71.10 | 7 | `X_i` amalgamated | | — | not formalised | Gluing; last line partly read. |
| 71.11 | 9 | 1) a)–d) | `U, V` open | `Grothendieck.Folder71.pair_a_iff_b`, `Grothendieck.Folder71.pair_b_eq`, `Grothendieck.Folder71.pair_a_iff_c`, `Grothendieck.Folder71.pair_a_imp_d`, `Grothendieck.Folder71.pair_d_not_imp_a`, `Grothendieck.Folder71.pair_d_dense_imp_a` | partial | d) ⟹ a) fails; added mark after d): not called false. |
| 71.12 | 9 | 1) partner | | `Grothendieck.Folder71.exists_pair_iff` | proved | Regular open sets. |
| 71.13 | 9 | 3) `U`, `V` | | `Grothendieck.Folder71.three_U_eq`, `Grothendieck.Folder71.three_V_eq`, `Grothendieck.Folder71.three_U_eq_compl_closure`, `Grothendieck.Folder71.three_V_subset`, `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_corrected` | corrected | `V = ∁Ū`, `U̇ = B ∪ C` false (`K = {0}`); true with `B ⊆ Ū`. |
| 71.14 | 9 | Cor. | | `Grothendieck.Folder71.three_cor`, `Grothendieck.Folder71.three_cor_closed_iff`, `Grothendieck.Folder71.three_cor_of_disjoint` | proved | |
| 71.15 | 10 | `t`, `t³ = int(λ₀)` | `λ₀λ₁λ₂ = 1` (inferred) | `Grothendieck.Folder71.t_l0`, `Grothendieck.Folder71.t_l1`, `Grothendieck.Folder71.t_l2`, `Grothendieck.Folder71.l1_conj_eq`, `Grothendieck.Folder71.t_t`, `Grothendieck.Folder71.t_cube_not_inner` | partial | `t ∘ t = int(λ₀⁻¹)`; heading not called false. |
| 71.16 | 11 | 3) six pieces | `K̇ ∩ C = ∅` | `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_pseudoPartition` | corrected | Needs `B ⊆ Ū`, `B' ⊆ Ū'`. |
| 71.17 | 11 | 4) a) ⟺ b) | | `Grothendieck.Folder71.IsPseudoPartition`, `Grothendieck.Folder71.four_iff` | proved | Definition of pseudo-partition ours. |
| 71.18 | 11 | « Je reviens » | | — | not formalised | Partly illegible; converse by the reading. |
| 71.19 | 12 | `D(d) ≅ E(d)` | | — | not formalised | Page struck. |
| 71.20 | 12 | `Σ(K, L)` | | — | not formalised | Definition and struck question. |
| 71.21 | 13 | a) ⟺ a') | tame arcs | — | not formalised | Sides of arcs not in the libraries. |
| 71.22 | 13 | b) ⟹ c) ⟹ a) | | `Grothendieck.Folder71.theta_a_fortiori` | partial | The « a fortiori » step. |
| 71.23 | 13 | a) ⟹ b) | | — | not formalised | Begun on the page. |
| 71.24 | 16 | index set `I` | | — | not formalised | Slips `V_1 = U_1 ∩ U_2`, `U_j`/`V_j`. |
| 71.25 | 16 | `C` separates | surface | `Grothendieck.Folder71.sixteen_b_not_preconnected`, `Grothendieck.Folder71.sixteen_b_isClopen`, `Grothendieck.Folder71.sixteen_b_polygon` | partial | b) ⟹ disconnected; b) for polygons. |
| 71.26 | 18 | Proposition, a) or b) | J-polygons | `Grothendieck.Folder71.JordanSplit`, `Grothendieck.Folder71.eighteen_dichotomy`, `Grothendieck.Folder71.eighteen_exclusive`, `Grothendieck.Folder71.eighteen_a_iff`, `Grothendieck.Folder71.eighteen_b_iff` | partial | `Γ \ I` connected assumed. |
| 71.27 | 18 | `Γ''` | | — | not formalised | Needs `Γ''` as a polygon. |
| 71.28 | 20 | « faux » on Rem. 1 | | — | reading to check | « faux » / « faut ». |
| 71.29 | 21 | two arcs | | — | not formalised | |
| 71.30 | 21 | NB pair | | — | not formalised | Immediate. |
| 71.31 | 22 | `π_0` bijective | | — | not formalised | Local structure at a vertex. |
| 71.32 | 29 | farthest vertex | convex vertex | — | not formalised | Classical. |
| 71.33 | 29 | Cor Main | `n ≥ 4` | — | not formalised | `t` non-adjacent; case `Φ = ∅`. |
| 71.34 | 29 | Lemma (i), (ii) | | — | reading to check | `T̊` over a blackened word. |
| 71.35 | 31 | two polygons | | — | not formalised | |
| 71.36 | 31 | `∂E(Γ)`, NB on `t` | | — | not formalised | |
| 71.37 | 31 | Cor. exterior diagonal | | — | not formalised | No J-hypothesis. |
| 71.38 | 31 | NB `Ext Γ` | | — | not formalised | |
| 71.39 | 32 | « (J-) », « inutile » | | — | not formalised | = 71.37. |
| 71.40 | 33 | `D_t ∩ ext Γ ≠ ∅` | Lemme VII | — | not formalised | |
| 71.41 | 35 | « faux pour n = 3 » | | `Grothendieck.Folder71.lemmeXI_false_three` | proved | Pencil, hand uncertain. |
| 71.42 | 35 | « faux », choice of `s` | | — | not formalised | Verdict right. |
| 71.43 | 36 | « pas un ens. convexe » | | — | not formalised | |
| 71.44 | 37 | `Ext ∂E(Γ) ⊆ Ext Λ^i` | | — | not formalised | |

## 5. Divergences and doubts

1. **Which Jordan theorem.** The folder title and every leaf concern the Jordan curve theorem.
   Nothing in it is about Jordan's theorem on finite linear groups.
2. **What Lean proves, and its hypotheses.** Pages 9, 11, 7, 5 are proved in an arbitrary
   topological space, as on the page. The definition of « pseudo-partition » (71.17) and the
   reading `U'_i = ⋃_{j≠i} U_j` (71.7, 71.9) are ours. Page 18 is proved for lean-pool's
   `PolygonalCircle`, from its polygonal Jordan theorem, under the hypothesis that `Γ \ Γ'` and
   `Γ' \ Γ` are connected and nonempty, which the page's « arc not reduced to a point » gives but
   which is not derived. Page 10 is proved in the free group on `λ₁, λ₂` with `λ₀ = (λ₁λ₂)⁻¹`, a
   model the page does not write.
3. **False on the page, in Lean:** 71.13 and 71.16 (`K = {0}` in `ℝ`; the missing hypothesis is
   that every point of `B` be adherent to `U`). **Not called false although Lean shows the literal
   form fails:** 71.11 d) (a mark added after it), 71.15 (the group is not on the page).
4. **Transcriptions and facsimile** (`review/transcriptions.md`): p. 7 `X \ U'_i` (facsimile and
   second transcription) against ours `X \ U_i`; p. 9 the mark after d); p. 16 `Ū ≠ E \ C` /
   `U ≠ E \ C`; p. 20 « faux » / « faut ».
5. **What is left:** the theta-curve theorem for polygonal arcs (71.1, 71.21, 71.23, 71.27), which
   lean-pool's polygonal Jordan theorem and its local sector lemmas should reach; the convex-hull
   lemmas of pp. 29 and 31 (71.32–71.38); the gluing space `𝒳` (71.2, 71.3, 71.10). A fresh-reader
   review of this chapter has not been done.
