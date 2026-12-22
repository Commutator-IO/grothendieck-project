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
   walls; `X` cut along interior walls and reglued (the space `𝒳 → X`); an invariance
   statement for `𝒳` (6)) begun. Pages 6 and 12, struck, do the same combinatorially for a realised poset and a
   simplicial complex.
3. **Two J-polygons along an arc** (p. 18): exterior to each other or nested, and the glued
   J-polygon `Γ''`.
4. **The mémoire** (pp. 20–47, another hand; Théorème 1: every polygon is a J-polygon;
   Théorème 2: every polygon has three « bons sommets », two with interior triangle), with his
   notes on separate leaves (pp. 21, 29, 31) and his marks in its margins. The mémoire's own
   statements are not his and are outside the count; his marks and leaves are counted.

Page 10 is unrelated algebra (an endomorphism `t` of a group on `λ₀, λ₁, λ₂`, and its square).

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
(`G ×_H E`, `B_H → B_G`, `f^* f_!`), too uncertain to state. Also outside the count, as
corrections of the mémoire's definitions or notation rather than statements of his own: on p. 22
the insertions on Définition 1 (« non vides ! », the two components of `D_x − D_x ∩ Γ` « l'une
dans int Γ, l'autre dans Ext Γ », « `V` non rel. compact »); on p. 30 his correction of the
mémoire's b) to `S(∂E(Γ)) ⊆ S(Γ)` (true: the vertices of the hull are vertices of `Γ`); on p. 36
a pencil repair read by the second transcription only (take the vertex of `Γ` farthest from the
line `s's''`), which is the idea of 71.32. The NB of p. 28 is a statement and is counted
(71.31a).

**71.1 — The theta, inventory (p. 2).** Each region `V_k` is bounded by `Γ'_i, Γ'_j`; each open arc
`Γ''_k = Γ'_k \ ∂` bounds `V_i` and `V_j`; `Γ_k = Γ'_i ∪ Γ'_j = Γ''_i ∪ Γ''_j ∪ ∂`;
`U_3 = V_1 ∪ V_2 ∪ Γ''_3` with `U̇_3 = Γ_3`. True once the theta-curve theorem holds (the
complement of a plane theta has three components with these frontiers). The first line writes
`Γ_1 = Γ_2 ∪ Γ_3` without primes and its last member with doubtful indices (misprint, errata).
**Lean:** none (theta-curve theorem not in the libraries).

**71.2 — The cut space `𝒳` (p. 5).** `𝒳 ≃ W̄ ⊔_{∐B_i} ∐ Ū_i ≃ ∐_{(W)} X_i`, with `X_i ≃ 𝒳_i` open
in `𝒳`. Plausible and consistent with p. 7; the opening was uncertain in ours, and the second
transcription reads it firmly (« qui est aussi la somme amalgamée »). **Lean:** none
(topological gluing not set up).

**71.3 — `𝒳 → X` étale off the walls (p. 5).** Étale at the points of `𝒳 \ ∐C_i`, and a closed
immersion (« imm fermée ») at the points of `∐C_i`: the word illegible in ours is « imm[ersion] »
on the facsimile and in the second transcription. The joining word is uncertain (« i.e. » in ours,
« c'est » in the second transcription); it does not join equivalent statements. **Lean:** none.

**71.4 — The check of page 5.** « vérifier si … il n'y avait pas lieu d'exiger `⋃C_i ⊆ int K`
i.e. `C_i ∩ K̇ = ∅` »: the condition is not an extra hypothesis, it follows from `K̇ ⊆ ⋃U_i` and
the disjointness of the relatively open pieces; and the « i.e. » is right.
**Lean:** `Grothendieck.Folder71.five_check`, `Grothendieck.Folder71.five_check_iff`.

**71.5 — 6) Invariance of `𝒳` (p. 5).** « Énoncé d'invariance de `𝒳` » under the replacement of
`K` by `K* ⊂ K` (`U_i, U'_i` by their traces on `K*`), « pourvu que » `K̇* ⊆ ⋃U_i` and
`C_i ⊆ Ū*_i ∩ Ū'*_i` for all `i` (« il suffit que » `int K* ⊇ ⋃C_i`), several conditions struck;
his margin « vérifier l'énoncé précis… ». Read on the facsimile and in the second transcription;
ours had « Lemme d'immersion ». An invariance statement with its conditions, which he himself
marks as to be checked. **Lean:** none (the space `𝒳` is not set up).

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
the two-piece case of 3). The page also assumes `C_i ⊆ (K − Ū_i)⁻`; the Lean does without it
(more general). `five_closure` needs no closedness of `K`; `five_isLocallyClosed` uses it.
**Lean:** `Grothendieck.Folder71.five_closure`, `Grothendieck.Folder71.five_isLocallyClosed`.

**71.8 — The pair `Int X_i`, `U_i \ C_i` (p. 7).** « `Int X_i` et `U_i \ C_i` sont ouverts de `X`
dont chacun est le complémentaire de l'adhérence de l'autre ». As read in ours `U_i \ C_i = U_i`,
not open in `X`; with the primes of 71.7 the partner should be `Int U'_i`. The indices are
overwritten throughout the page. **Lean:** none.

**71.9 — The exterior `W = X \ K` (p. 7).** `Ẇ = W̄ ∩ K = K̇ = ∐B_i`; `W ⊆ X_i` is an open
immersion; `Ẇ ∩ X_i = K̇ ∩ X_i = B_i`; the closure of `W` in `X_i` is `W ∪ B_i`. True (with
`X_i = X \ U'_i`). Of « immersion ouverte » the Lean proves the inclusion `W ⊆ X_i`; `W` is open
as soon as `K` is closed, which `five_W` does not assume.
**Lean:** `Grothendieck.Folder71.five_W`.

**71.10 — `X_i` as an amalgamated sum (p. 7).** `X_i = (W̄ ∩ X_i = W ∪ B_i) ⊔_{B_i} Ū_i`. As sets
this needs `K = Ū_i ∪ U'_i`, true in the two-piece case; the last line of the page is read only in
part in ours, and by the second transcription (« la somme amalgamée de tous les `X_i` sur `W` est
un espace… », several words unsure). **Lean:** none.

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
then asks when `B` is closed). The second transcription alone has underbraces under
`V ⊆ X_1 ⊆ V̄`, « diff. `C` » and « diff `B` » (`X_1 \ V = C`, `V̄ \ X_1 = B`), both true by
`three_V_eq` and `three_U_eq_compl_closure`.
**Lean:** `Grothendieck.Folder71.three_U_eq`, `Grothendieck.Folder71.three_V_eq`,
`Grothendieck.Folder71.three_U_eq_compl_closure`, `Grothendieck.Folder71.three_V_subset`,
`Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_corrected`.

**71.14 — Cor. (p. 9).** `X_1 = ∁U_K` is locally closed iff `B` is closed in `X`, iff `B` is closed
in `B ∪ C`, iff `B̄ ∩ C = ∅`; « il suffit » that `K̇ ∩ C = ∅`. True (the end of the page is heavily
struck; the second transcription reads the chain of « ou encore » in full, with « sommand
topolog[ique] » among the links). Lean proves the links « locally closed ⟺ `B` closed in `X` ⟺
`B̄ ∩ C = ∅` » and the sufficient condition; « closed in `B ∪ C` » (immediate, `B̄ ⊆ B ∪ C`) and
« sommand topologique » are not stated.
**Lean:** `Grothendieck.Folder71.three_cor`, `Grothendieck.Folder71.three_cor_closed_iff`,
`Grothendieck.Folder71.three_cor_of_disjoint`.

**71.15 — An endomorphism `t` and its square (p. 10, unrelated to the rest).** `t(λ₀) = λ₀`,
`t(λ₁) = λ₁λ₂λ₁⁻¹ = λ₀⁻¹λ₂λ₀`, `t(λ₂) = λ₁`; heading « `t² = int(λ₀)` »; the computation under it
gives `t² = int(λ₁λ₂)` on `λ₁` and `λ₂`, with `int(λ₁λ₂) = int(λ₀⁻¹)`. The exponent is 2
throughout (facsimile: the same glyph as the index of `λ₂` and as the clear `t²` of the two pencil
lines above; the second transcription reads `t²`); our transcription's `t³` is a misreading. The
group is not named; the two expressions for `t(λ₁)` agree when `λ₀λ₁λ₂ = 1` (inferred). In the
free group on `λ₁, λ₂` with `λ₀ = (λ₁λ₂)⁻¹` the computation is right: `t² = int(λ₁λ₂) =
int(λ₀⁻¹)`. The heading writes `int(λ₀)` where, with his own convention `int(g)x = gxg⁻¹` (the
line `int(λ₁λ₂)λ₁ = λ₁λ₂λ₁λ₂⁻¹λ₁⁻¹`), the computation gives `int(λ₀⁻¹)`; in the free model they
differ (checked by hand). Not called false: the heading is an aim and the group is not on the
page. This is the Hurwitz action of a braid generator, whose square acts by conjugation.
`Grothendieck.Folder71.t_cube_not_inner` (`t³` not inner in the free model) answered the earlier
reading `t³`; it is no statement of the page and has lost its page attribute (GAP #326).
**Lean:** `Grothendieck.Folder71.t_l0`, `Grothendieck.Folder71.t_l1`, `Grothendieck.Folder71.t_l2`,
`Grothendieck.Folder71.l1_conj_eq`, `Grothendieck.Folder71.t_t`.

**71.16 — 3) continued: six pieces (p. 11).** Under `K̇ ∩ C = ∅`, with `B' = U'_K ∩ K̇`,
`U' = Int U'_K`, `V' = X \ Ū'_K`, `W = V ∩ V' = ∁K`: `U, U', W` open disjoint, `B, B', C` closed
disjoint, a pseudo-partition of `X`; `Ū ∩ Ū' = C`, `Ū ∩ W̄ = B`, `W̄ ∩ Ū' = B'`, `U̇ = B ∪ C`,
`U̇' = B' ∪ C`, `Ẇ = B ∪ B'`, `K = closure(U ∪ U') = ∁W`, `Int K = U ∪ U' ∪ C`. **False as
written** for the same reason as 71.13 (`K = {0}`: `Ū ∩ W̄ = ∅ ≠ B = {0}`); corrected with
`B ⊆ Ū`, `B' ⊆ Ū'`. The first relation starts with `Ū*` (slip, both readings agree on the rest).
The last line (`K = closure(U ∪ U')`, `Int K = U ∪ U' ∪ C`) is not stated in Lean; it is derivable
from the fields of `IsPseudoPartition` (by hand).
**Lean:** `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_pseudoPartition`.

**71.17 — 4) Pseudo-partitions (p. 11).** For three open `U, U', W`: a) pairwise disjoint, dense
union, each frontier in the closure of the other two, `Ū ∩ Ū' ∩ W̄ = ∅` ⟺ b) with
`C = Ū ∩ Ū'`, `B = Ū ∩ W̄`, `B' = W̄ ∩ Ū'` the six sets form a pseudo-partition. The word is not
defined on the page; the definition (a partition, `U, U', W` open, `Ū = U ∪ B ∪ C`,
`Ū' = U' ∪ B' ∪ C`, `W̄ = W ∪ B ∪ B'`) is the reading's, from the relations the page lists.
True under it.
**Lean:** `Grothendieck.Folder71.IsPseudoPartition`, `Grothendieck.Folder71.four_iff`.

**71.18 — « Il revient au même de se donner » (p. 11).** It comes to the same to give (for `X`
fixed) `U, U', W` satisfying the equivalent conditions a), b), or `K` closed with `U_K, U'_K`
relatively open satisfying `Ū_K = K \ U'_K`, `Ū'_K = K \ U_K`, `C ∩ K̇ = ∅`, where
`C = Ū_K ∩ Ū'_K = K \ (U_K ∪ U'_K)`. Read on the facsimile and in the second transcription; ours
had « Je reviens … données », partly illegible. An equivalence of data, the converse of 3). Read
with the correspondence of 3) (`U = Int U_K`, `U' = Int U'_K`, `W = ∁K`), the second datum does
not always give the first: `K = {0}` in `ℝ`, `U_K = K`, `U'_K = ∅` satisfy the system, and
`U = U' = ∅`, `W = ℝ \ {0}` fail a) (`Ẇ = {0}` is not in `closure(U ∪ U') = ∅`). It is the
missing hypothesis of 3) (71.13), not a second error: these are working notes, and the equivalence
is meant under the same nondegeneracy. Corrected with `B ⊆ Ū`, `B' ⊆ Ū'`: the six sets then form a
pseudo-partition, hence a) by 71.17. The direction from `U, U', W` to the closed set
(`K = ∁W`, `U_K = U ∪ B`) is not formalised.
**Lean:** `Grothendieck.Folder71.eleven_same_data_false`,
`Grothendieck.Folder71.three_pseudoPartition`, `Grothendieck.Folder71.four_iff`.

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
`Γ_k = Γ°_i ∪ Γ°_j ∪ ∂`. The index set is « ens : trois él. » in the second transcription and,
probably, on the facsimile (ours: « ensemble » uncertain, then illegible): the page takes three
arcs, and the general formulas are written for that `I`. **Lean:** none (arcs and their
complementary regions not set up).

**71.25 — `C` separates the surface (p. 16).** `C` simple closed curve in a connected surface
`E`: a) `card π_0(E − C) = 2` (NB: always `≤ 2`); b) there is an open `U` with `U̇ = C` and
`Ū ≠ E`, i.e. `V = E − Ū ≠ ∅`; c) two points on either side of `C` in a small disc centred on `C`
are in different components; margin: `U` is then a component. True (the reading; for a general
curve the local two-sidedness is the local Schoenflies theorem). Slips: « `U ⊂ C` » for `U ⊂ E`,
« `V = U − Ū` » for `E − Ū`, `y` for `x''` in c), `X` for `E`; « `Ū ≠ E \ C` » in ours,
« `U ≠ E \ C` » in the second transcription (the latter is meant). Formalised: b) ⟹ `E \ C`
disconnected, `U` open and closed in `E \ C` (`sixteen_b_isClopen` proves `U ⊆ ∁C` and
`Ū ∩ ∁C = U`, relative closedness; openness is a hypothesis; `sixteen_b_not_preconnected` adds
`C` nonempty); for polygons b) holds. The margin « `U` is then a component » is not proved: it
needs a).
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

**71.31a — NB on the mémoire's Lemme V (p. 28, ink, margin).** Under the hypotheses of Lemme V
(`C` convex, `y ∈ ]s, s'[` with `s, s' ∈ C`, `y` visible from `x ∉ C` through `ℝ² − C`), `s, s'`
lie on an edge of `C`, and `x` and `C` are on either side of the line `D = (ss')`. Two words are
illegible in ours. True when `C` has nonempty interior (the segment lies in a supporting line at
`y`, and a small half-disc at `y` on the side of `C` lies in `C`); in the degenerate case `C` a
segment, which the mémoire's « ensemble convexe » (hull of a finite set) allows, `C ⊆ D` and « de
part et d'autre » fails. Not called false: two words are illegible and the mémoire uses the lemma
for polygons with interior. Added after the review (M6). **Lean:** none.

**71.32 — The vertex farthest from `s's''` (p. 29, pencil).** If
`Φ = S(Γ) ∩ T̊ − {s, s', s''} ≠ ∅` and `t ∈ Φ` maximises the distance to the line `s's''`, then
`]s, t[ ⊆ Int Γ` (`T` the triangle `s, s', s''`). **Reading:** the second transcription reads
`Φ := S(Γ) ∩ (T − {s, s', s''})`, closed `T`, with a clause « `S(Γ) ∩ ]s', s''[ ≠ ∅` » at the end
of the struck passage just before; on the facsimile (viewed, rotated) no ring is visible over the
`T` and a parenthesis is plausible, but the sideways line is dense and crossed by the strokes of
the struck passage: not settled. True for `s` a convex vertex in both readings (no edge can cross
`]s, t[` without an endpoint in the small triangle cut off by the parallel through `t`; with the
closed `T`, when every vertex of `Φ` is on `]s', s''[`, no edge enters `T̊` and `]s, t[ ⊆ T̊`); the
lemma used to triangulate polygons. **Lean:** none.

**71.33 — Cor Main (p. 29).** Either `]s', s''[ ⊆ Int Γ` or there is a vertex `t ≠ s` with
`]s, t[ ⊆ Int Γ`. True for `n ≥ 4` and `s` as in 71.34. « `t ≠ s` » is enough: `]s, t[ ⊆ Int Γ`
already excludes the two neighbours of `s` (`]s, s'[` is an edge), so `t` gives a diagonal. Under
our reading `T̊` in 71.32 the derivation from 71.32 leaves out the case where no vertex is inside
`T` but `Γ` meets `]s', s''[` (then take `t` a vertex on it, the reading's completion); under the
second transcription's closed `T` that case is in `Φ` (an edge meeting `]s', s''[` has an endpoint
in `T`, since it cannot cross `[s, s']` or `[s, s'']`) and nothing is missing. For a triangle the
alternative fails (no diagonal), but the lemma below is stated for `n ≥ 4`. **Lean:** none.

**71.34 — Lemma (p. 29).** A polygon with `n ≥ 3` sides has a non-flat vertex `s` where the sector
of angle `> π` is exterior; if `Γ` is a J-polygon and `n ≥ 4`, (i) if `Γ ∩ T̊ = [s, s'] ∪ [s, s'']`
then `]s', s''[ ⊆ Int Γ`; (ii) broken off. As written (i) cannot hold (`[s, s']` is not in `T̊`);
the `T̊` is rewritten over a blackened word, and the reading takes `Γ ∩ T`; the second
transcription reads the ring over `T` in (i) as struck, i.e. `Γ ∩ T`, which supports it (it also
has `[s', s']` in (ii), a slip). **Lean:** none.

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
no J-hypothesis. True. The second transcription numbers the lemma « VII » (twice on the same
page); ours « VIII », supported by the mémoire's own later reference to « lemme VIII ».
**Lean:** none.

**71.40 — « donc `D_t ∩ ext Γ ≠ ∅` (cf. lemme VII) » (p. 33, ink, boxed).** From
`D_t ∩ ext ∂E(Γ) ≠ ∅` and the mémoire's Lemme VII (`ext ∂E(Γ) ⊆ ext Γ`). A one-line deduction,
true given Lemme VII (true for polygons). **Lean:** none.

**71.41 — « faux pour n = 3 ! » (p. 35, pencil).** On the mémoire's Lemme XI (a J-polygon has
vertices `s, s'` with `s'` visible from `s` through the interior). True: two distinct vertices of
a triangle are joined by an edge. The hand of the pencil marks of pp. 35–36 is not distinguished
with certainty from his ink (he also inserts « à `n ≥ 3` côtés » in ink, and « OPS `Γ` non convexe
(sinon c'est clair grâce à …) »). In that insertion the sign is blackened on the facsimile, read
« `>` or `≥` » by the second transcription: undecided. If `>`, the ink insertion is his correction
answering the pencil.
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
| 71.3 | 5 | `𝒳 → X` étale | | — | reading to check | « imm[ersion] fermée » (facsimile, second transcription); joining word uncertain. |
| 71.4 | 5 | check `C_i ∩ K̇ = ∅` | | `Grothendieck.Folder71.five_check`, `Grothendieck.Folder71.five_check_iff` | proved | Follows from `K̇ ⊆ ⋃U_i`. |
| 71.5 | 5 | 6) énoncé d'invariance | | — | not formalised | Space `𝒳` not set up; conditions partly struck, « vérifier l'énoncé précis ». |
| 71.6 | 6 | filtration, `Σ_d` | | — | not formalised | Page struck; `Σ_d` undefined. |
| 71.7 | 7 | 5) `X_i` loc. fermé | | `Grothendieck.Folder71.five_closure`, `Grothendieck.Folder71.five_isLocallyClosed` | partial | `X \ U'_i` (facsimile); `= X_i \ C_i` not formalised. |
| 71.8 | 7 | pair `Int X_i`, `U_i \ C_i` | | — | reading to check | Indices overwritten. |
| 71.9 | 7 | `W`, `Ẇ ∩ X_i = B_i` | | `Grothendieck.Folder71.five_W` | proved | « Immersion ouverte »: the inclusion is what is proved. |
| 71.10 | 7 | `X_i` amalgamated | | — | not formalised | Gluing; last line partly read. |
| 71.11 | 9 | 1) a)–d) | `U, V` open | `Grothendieck.Folder71.pair_a_iff_b`, `Grothendieck.Folder71.pair_b_eq`, `Grothendieck.Folder71.pair_a_iff_c`, `Grothendieck.Folder71.pair_a_imp_d`, `Grothendieck.Folder71.pair_d_not_imp_a`, `Grothendieck.Folder71.pair_d_dense_imp_a` | partial | d) ⟹ a) fails; added mark after d): not called false. |
| 71.12 | 9 | 1) partner | | `Grothendieck.Folder71.exists_pair_iff` | proved | Regular open sets. |
| 71.13 | 9 | 3) `U`, `V` | | `Grothendieck.Folder71.three_U_eq`, `Grothendieck.Folder71.three_V_eq`, `Grothendieck.Folder71.three_U_eq_compl_closure`, `Grothendieck.Folder71.three_V_subset`, `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_corrected` | corrected | `V = ∁Ū`, `U̇ = B ∪ C` false (`K = {0}`); true with `B ⊆ Ū`. |
| 71.14 | 9 | Cor. | | `Grothendieck.Folder71.three_cor`, `Grothendieck.Folder71.three_cor_closed_iff`, `Grothendieck.Folder71.three_cor_of_disjoint` | proved | « Closed in `B ∪ C` », « sommand » not stated (immediate). |
| 71.15 | 10 | `t`, `t² = int(λ₀)` | `λ₀λ₁λ₂ = 1` (inferred) | `Grothendieck.Folder71.t_l0`, `Grothendieck.Folder71.t_l1`, `Grothendieck.Folder71.t_l2`, `Grothendieck.Folder71.l1_conj_eq`, `Grothendieck.Folder71.t_t` | proved | Exponent 2 (facsimile); `t² = int(λ₀⁻¹)` as computed; heading's `int(λ₀)` not called false. |
| 71.16 | 11 | 3) six pieces | `K̇ ∩ C = ∅` | `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_pseudoPartition` | corrected | Needs `B ⊆ Ū`, `B' ⊆ Ū'`. |
| 71.17 | 11 | 4) a) ⟺ b) | | `Grothendieck.Folder71.IsPseudoPartition`, `Grothendieck.Folder71.four_iff` | proved | Definition of pseudo-partition ours. |
| 71.18 | 11 | « Il revient au même » | | `Grothendieck.Folder71.eleven_same_data_false`, `Grothendieck.Folder71.three_pseudoPartition`, `Grothendieck.Folder71.four_iff` | corrected | Same gap as 71.13 (`K = {0}`); true with `B ⊆ Ū`, `B' ⊆ Ū'`. |
| 71.19 | 12 | `D(d) ≅ E(d)` | | — | not formalised | Page struck. |
| 71.20 | 12 | `Σ(K, L)` | | — | not formalised | Definition and struck question. |
| 71.21 | 13 | a) ⟺ a') | tame arcs | — | not formalised | Sides of arcs not in the libraries. |
| 71.22 | 13 | b) ⟹ c) ⟹ a) | | `Grothendieck.Folder71.theta_a_fortiori` | partial | The « a fortiori » step. |
| 71.23 | 13 | a) ⟹ b) | | — | not formalised | Begun on the page. |
| 71.24 | 16 | index set `I` | | — | not formalised | Arcs not set up; « trois él. »; slips `V_1 = U_1 ∩ U_2`, `U_j`/`V_j`. |
| 71.25 | 16 | `C` separates | surface | `Grothendieck.Folder71.sixteen_b_not_preconnected`, `Grothendieck.Folder71.sixteen_b_isClopen`, `Grothendieck.Folder71.sixteen_b_polygon` | partial | b) ⟹ disconnected; b) for polygons; « `U` component » not proved. |
| 71.26 | 18 | Proposition, a) or b) | J-polygons | `Grothendieck.Folder71.JordanSplit`, `Grothendieck.Folder71.eighteen_dichotomy`, `Grothendieck.Folder71.eighteen_exclusive`, `Grothendieck.Folder71.eighteen_a_iff`, `Grothendieck.Folder71.eighteen_b_iff` | partial | `Γ \ I` connected assumed. |
| 71.27 | 18 | `Γ''` | | — | not formalised | Needs `Γ''` as a polygon. |
| 71.28 | 20 | « faux » on Rem. 1 | | — | reading to check | « faux » / « faut ». |
| 71.29 | 21 | two arcs | | — | not formalised | Polygonal arcs and vertex sets not set up. |
| 71.30 | 21 | NB pair | | — | not formalised | Immediate. |
| 71.31 | 22 | `π_0` bijective | | — | not formalised | Local structure at a vertex. |
| 71.31a | 28 | NB on Lemme V | `C` with interior | — | not formalised | Convex sets and visibility not set up; fails for `C` a segment, not called false. |
| 71.32 | 29 | farthest vertex | convex vertex | — | not formalised | Classical; `T̊` / `T` in `Φ` unsettled, true in both. |
| 71.33 | 29 | Cor Main | `n ≥ 4` | — | not formalised | Visibility not set up; case `Φ = ∅` missing only under our reading `T̊`. |
| 71.34 | 29 | Lemma (i), (ii) | | — | reading to check | `T̊` over a blackened word. |
| 71.35 | 31 | two polygons | | — | not formalised | Polygonal arcs not set up. |
| 71.36 | 31 | `∂E(Γ)`, NB on `t` | | — | not formalised | Convex hull of a polygon as a polygon not set up. |
| 71.37 | 31 | Cor. exterior diagonal | | — | not formalised | No J-hypothesis. |
| 71.38 | 31 | NB `Ext Γ` | | — | not formalised | Within reach (lean-pool's `exteriorRegion`), not done. |
| 71.39 | 32 | « (J-) », « inutile » | | — | not formalised | = 71.37. |
| 71.40 | 33 | `D_t ∩ ext Γ ≠ ∅` | Lemme VII | — | not formalised | Convex hull and Lemme VII not set up. |
| 71.41 | 35 | « faux pour n = 3 » | | `Grothendieck.Folder71.lemmeXI_false_three` | proved | Pencil, hand uncertain. |
| 71.42 | 35 | « faux », choice of `s` | | — | not formalised | Verdict right. |
| 71.43 | 36 | « pas un ens. convexe » | | — | not formalised | Convex hulls of finite sets not set up. |
| 71.44 | 37 | `Ext ∂E(Γ) ⊆ Ext Λ^i` | | — | not formalised | Convex hull of a polygon not set up. |

## 5. Divergences and doubts

1. **Which Jordan theorem.** The folder title and every leaf concern the Jordan curve theorem.
   Nothing in it is about Jordan's theorem on finite linear groups.
2. **What Lean proves, and its hypotheses.** Pages 9, 11, 7, 5 are proved in an arbitrary
   topological space, as on the page. The definition of « pseudo-partition » (71.17) and the
   reading `U'_i = ⋃_{j≠i} U_j` (71.7, 71.9) are ours. Page 18 is proved for lean-pool's
   `PolygonalCircle`, from its polygonal Jordan theorem, under the hypothesis that `Γ \ Γ'` and
   `Γ' \ Γ` are connected and nonempty, which the page's « arc not reduced to a point » gives but
   which is not derived. Page 10 is proved in the free group on `λ₁, λ₂` with `λ₀ = (λ₁λ₂)⁻¹`, a
   model the page does not write. Hypotheses dropped by the Lean (more general): `C_i ⊆ (K − Ū_i)⁻`
   on p. 7 (71.7).
3. **False on the page, in Lean:** 71.13, 71.16 and 71.18 (`K = {0}` in `ℝ`; one missing
   hypothesis, that every point of `B` be adherent to `U`). **Not called false although Lean shows
   the literal form fails:** 71.11 d) (a mark added after it). **Not called false, by hand:** the
   heading `int(λ₀)` of 71.15 against the computed `int(λ₀⁻¹)` (an aim; the group is not on the
   page); the NB 71.31a for `C` a segment.
4. **Transcriptions and facsimile** (`review/transcriptions.md`): p. 7 `X \ U'_i` (facsimile and
   second transcription) against ours `X \ U_i`; p. 9 the mark after d); p. 16 `Ū ≠ E \ C` /
   `U ≠ E \ C` and « trois él. »; p. 20 « faux » / « faut ». After the review, read on the
   facsimile against ours: p. 5 « Énoncé d'invariance » and « imm[ersion] fermée »; p. 10 the
   exponent 2; p. 11 « Il revient au même ». Unsettled: p. 29 `T̊` / `T` in `Φ`; p. 35 `>` / `≥`.
5. **What is left:** the theta-curve theorem for polygonal arcs (71.1, 71.21, 71.23, 71.27), which
   lean-pool's polygonal Jordan theorem and its local sector lemmas should reach; the convex-hull
   lemmas of pp. 29 and 31 (71.32–71.38); the gluing space `𝒳` (71.2, 71.3, 71.5, 71.10). The
   fresh-reader review and its answers are in [review/chapter-1.md](review/chapter-1.md).
