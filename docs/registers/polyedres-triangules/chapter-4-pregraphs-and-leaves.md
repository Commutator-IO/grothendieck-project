# Chapter 4 — Generalised antipodisms, pregraphs and gauges, and the loose leaves (folder 79, pp. 178–295)

Folder 79, § X « Antipodismes généralisés, et présentation autoduale » (pp. 178–221), § XI
« Récapitulation » (pp. 222–270, where the continuous text stops, at his p. 138), and the loose
leaves (pp. 272–295): a table for `n = 2, …, 5`, « Un sommet est-il déterminé par son
étoile ? », and pencil drafts on `λ` and `λ²`. Lean: `Grothendieck/Combinatorics/Folder79.lean`,
`Grothendieck/Combinatorics/Folder79Matrices.lean`, `Grothendieck/GroupTheory/Folder83SL2.lean`
(folder 83), and the Literature checks `Literature/Combinatorics/Alderliefste2612_00009*.lean`
(pp. 187–188). [Back to the register](README.md).

## 1. What the chapter does

§ X takes the commutant `Z` of a group acting on a homogeneous space (the « antipodismes »),
asks which antipodisms are « homothéties » (H1), and finds the « fait mirifique » again by
another route; it then sees a graph as an incidence between vertices and stars, a « prégraphe »
`(S, S^∨, R)`, whose « jauges » `φ : S → S^∨` are exactly the homotheties. § XI recapitulates:
multigraphs with a group `Z` of homotheties, « voyages » (`Z`-orbits) and their torsors (a voltage
graph, in today's words), the isomorphy condition, homogeneity, and the description of a
homogeneous multigraph by a group `H`, a vertex stabiliser `U₀`, an edge reversal `σ` and a
« torus » `T_H` with `U₀ × T_H × U₁ → H` injective — the big cell of `SL₂` in the model. The
leaves end on « on ne voit ici que `λ²`, pas `λ` ! »: the multiplication by `λ` is seen on the
incidences between two stars, up to sign.

What Mathlib has: groups, quotients by subgroups, actions, normalisers, permutations. What it
lacks: incidence structures and pregraphs, maps, torsors in this form. The Lean proves the two
core statements of the chapter in the abstract coset graph `H/U₀` (homothety groups ↔ tori,
p. 247; the distance 3 of p. 188 and its octahedral exception), the double-cone lemma of
p. 275 and the vertex-by-star lemma of p. 276, the table of p. 272, and (Literature checks) that
condition a) of p. 187 is a real hypothesis; the definitions and groupoid equivalences of
§§ X–XI are *not formalised*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| antipodique, antipodisme, `S^U` | commutant of a transitive action, fixed points of a stabiliser | — |
| (H1) homothety | `{s, t} ∈ A₀ ⟺ {λs, λ⁻¹t} ∈ A₀` | `Folder79.IsHomothetyGroup` |
| prégraphe `(S, S^∨, R)`, jauge `φ` | incidence structure, polarity without absolute point | — |
| `H`, `U₀ = H_{s₀}`, `σ`, `T_H` | arc-transitive group, vertex stabiliser, arc reversal, torus | `Folder79.IsArc`, `Folder79.IsTorus`, `Folder79.homothetyEquiv` |
| voyages, covoyages, `D ∧ D' ≃ π` | `Z`-orbits; voltage graph | — |

## 3. Results, in the order of the pages

Rows `79.170`–`79.247`. Outside the count: the pages without transcription (271, 274, 281, 287,
289, 291), the Lemme of p. 194 under two crossing strokes, the Scholie of p. 213 marked
« caduc », the struck first draft p. 221, the struck attempt at the « formule familière »
(p. 268), the isolated sentence in blue ink on p. 282.

**§ X (pp. 178–221).** At p. 188, condition a) for the twisted graph (every edge of `A_λ` in a
star) is reduced to « `λ⁻¹s` à distance `≤ 3` de `s` » for one or every `s` (« c'est kif-kif »):
proved in the coset graph (`twist_triangle_iff`, `dist_le_three_iff`), with the distance exactly
3 unless `λ = 1` or `λ` is the antipody of the octahedron (`homothety_dist_three`,
`dist_eq_three`, `double_cone`); in the model, over any commutative ring, a map `≠ id` commuting
with `SL₂` moves every vertex to distance `≥ 2`, to 2 only for `σ`, and to 3 over a semi-local
ring otherwise (`commutant_dist`, `commutant_dist_three`). The Literature checks build a regular
triangulated surface of genus 14 (`PSL(2, 𝔽₁₃)`, links 7-gons) with an involution satisfying
(H1) at distance 7, whose twist has no triangle: a) is a hypothesis, as the page treats it. The
Proposition of p. 195 is `page195_commutant`; the torsor of invariant polygons (Corollaries 1–2)
is the polygon action of p. 138. On p. 212 he writes « faux » on his own claim that `Π_Z` is a
torsor under the centraliser; the Scholie of p. 213 is « caduc »; nothing of this is counted.

**§ XI (pp. 222–270).** The equivalence (89) of p. 247 — groups of homotheties ↔ subgroups
`T_H` that `σ` inverts, that normalise `U₀`, with `U₀ × T_H × U₁ → H` injective — is proved in
both directions (`homothetyEquiv`), including the direction partly illegible on p. 247, and the
margin « résulte des autres » (commutativity) is `IsHomothetyGroup.comm`. The condition (70 b)
is written `u(s₀, t₀) = (λ⁻¹s₀, λt₀)` on p. 242 (facsimile), (H1) for `λ⁻¹`: the Lean uses
`(λs₀, λ⁻¹t₀)`. The model's big cell is `big_cell_inj` (folder 83, over a field).

**Leaves (pp. 272–295).** The table of p. 272 is right where legible (`page272_counts`); the
double cone (p. 275) and the vertex-by-star lemma (pp. 276–277, any commutative ring, the
semi-local hypothesis not needed) are proved; the drafts' `λ(y ∔ ζ) = λy ∔ λ²ζ` is
`twist_index`, and the boxed `λ²` on the unipotent group is `page109_square`.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 79.170 | 178–180 | `S` homogeneous under `G`, `Z` its commutant: `G`-equivalent points (same stabiliser), `Z` free, the classes are the `Z`-orbits; `Z ≃ N_G(U)/U`; maps commuting with `G` ↔ `S^U` (14), right translation reversing products | | — | not formalised | Classical. |
| 79.171 | 180–181 | (16): `Zs₀ = S^U` if `S` finite, or the stabilisers finite, or `G` a real Lie group whose stabilisers `G_s` are closed with finitely many connected components | | — | not formalised | The finiteness of components is on the stabilisers, as on the page (c)); read on `G`, the claim would fail (in the affine group of `ℝ`, `U = ℤ` has the conjugate `2ℤ ⊊ ℤ`). |
| 79.172 | 181–182 | definitions: antipodic, strictly antipodic, antipodisms | | — | not formalised | |
| 79.173 | 182 | for a connected regular 2-polyhedron with vertices of finite order, antipodisms and strict ones agree; `Z` is the group of antipodisms | | — | not formalised | The page reads « finis » (facsimile, #273, as Book IV; our former reading « pairs » was the source of an errata line, withdrawn). |
| 79.174 | 183–184 | (H1) homothety: `{s, t} ∈ A₀ ⟺ {λs, λ⁻¹t} ∈ A₀`, i.e. `λEt(t) = Et(λ⁻¹t)`; « J'ignore si cette condition est toujours satisfaite ! » | | — | not formalised | His question, not answered in general. An example only: the Literature check of an AI-produced paper (hexagon:2612.00009, checked by no person) builds an involution satisfying (H1) (`η_H1`), which says nothing on the general case. |
| 79.175 | 184–185 | (24), (24'): (H1) on one oriented edge: `ρ(a)a ∈ Ũ₁Ũ₀`; the same in `G₀⁺`; NB the oriented case is « plus sympathique » | | — | not formalised | |
| 79.176 | 185–187 | strict homothety (`A_λ ≃ A₀`): same stars as subsets with antipodic centres; the rotations around `s` are the unique cyclic subgroup of order `n` of `G_{0s} ≃ 𝐃ₙ`; the two polygon structures differ by `ν ∈ Z'_n` independent of the vertex: (29) `A_λ = ⋃_E A_{E,0}^{(ν)}` | | `exists_twist_of_zpowers_rot`, `toSix_at_smul` | proved | Two polygon structures on `n` points with the same rotation group differ by a twist; under transitivity `ν` does not depend on the vertex. |
| 79.177 | 187–188 | (30)–(32): for the twist to be triangulated: a) every edge of `A_λ` in a star, b) each star a polygon for `A_λ`; a) ⟺ a″) `λ⁻¹s` at distance `≤ 3` from `s`, « pour un `s ∈ S`, ou tout `s ∈ S`, c'est kif-kif » | | `twist_triangle_iff`, `dist_le_three_iff`, `edgesInStars_iff`, `strict_conditions` | proved | Literature checks of an AI-produced paper (hexagon:2612.00009, checked by no person; the Lean proofs stand alone): the reduction and « kif-kif » in the coset graph, in the page's setting (`H` arc-transitive, (H1), polygonal stars). The paper's example shows that a) is a real condition, and is not a statement of the page: on `PSL(2, 𝔽₁₃)`, 156 vertices, genus 14, regular on 2184 flags, orientable, an involution `η` reversing the orientation satisfies (H1) at distance 7 and a) fails (`isPolygon`, `η_smul`, `η_H1`, `dist_η`, `twist_no_triangle`, `faces_eq`, `O_smul`, `isOrientation_O`, `η_reverses`, `aut_eq`, `flag_regular`, `preserves_iff`, `card_aut`, `genus_eq`, `not_edgesInStars`, `not_strict`). « donc la condition b) signifie aussi (31) a′) » (p. 188, both transcriptions and the facsimile): the letter of the order of (30) before he swapped a) and b) on p. 187; [errata](errata.md), not counted. |
| 79.178 | 188 | the distance is exactly 3, except `λ = 1` (0) or the antipody of the octahedron (2): not 1 by (31), and 2 means the same star, only for the octahedron | | `homothety_fixed`, `homothety_adj`, `homothety_common_nbr`, `homothety_dist_ge_three`, `homothety_dist_le_two`, `homothety_dist_three`, `homothety_dist_le_two_eq`, `octAnti_isHomothety`, `dist_eq_three`, `commutant_dist`, `commutant_dist_three`, `zmod_scal_dist_three`, `sigma_common_nbr` | proved | In the coset graph `H/U₀` (`σ² ∈ U₀`, arc-transitive), « same star ⟹ octahedron » by the double cone (79.230); in the model over any commutative ring, the exception being `σ` (`n = 4`). For `ℤ/n` the distance `3` between `ẋ` and `μẋ` is Theorem 9 of Singerman and Strudwick ([References](README.md#references)). |
| 79.179 | 189 | examination of b) begun, left there | | — | not formalised | |
| 79.180 | 190–193 | every edge in two triangles, stars contours of order `≥ 3`, `G₀` transitive on oriented edges, simply transitive on triangular repères: the structures `Aᵢ` with the same group and stars are known by the contour on one star `E₀`, invariant under `D_{E₀} ≃ 𝐃ₙ`, cyclic part `Λ_{E₀}` | | — | not formalised | |
| 79.181 | 195 | **Proposition**: `E` a torsor under a cyclic `Λ_E ⊂ 𝔖_E` of order `n`: the oriented contour structures invariant under `Λ_E` are the `u ∈ Λ_E` (the commutant of a simply transitive commutative group is itself) | | `page195_commutant` | proved | |
| 79.182 | 195 | **Corollaire 1**: the invariant oriented polygons (`u` a generator) form a torsor under `(ℤ/n)*` | | `exists_twist_of_zpowers_rot`, `polygonAction` | partial | Two polygons with the same rotation group differ by a unit; the torsor as such is not stated. |
| 79.183 | 196 | **Corollaire 2**: the invariant non-oriented contours are `(Λ_E ∖ {0, σ})/±1`, the polygons a torsor under `Z'_n`, given by `{ω₀^ν, ω₀^{−ν}}`; margin: the exclusion is « inutilement restrictive » | | `polygonAction`, `twist_eq_twist_iff` | partial | « Contour » in the broad sense (union of cycles) is not formalised. |
| 79.184 | 196–197 | the systems of contours invariant under `G₀` ↔ elements of `(Λ_{E₀} ∖ {0, σ})/±1`; `A = ⋃ A_E` stable, transitive on oriented edges; which one comes from a structure of the type sought? | | — | not formalised | Margin p. 197 largely uncertain. |
| 79.185 | 198–199 | a strict graph as a symmetric relation `R₀` without diagonal; `S^∨` the stars, `R ⊂ S × S^∨`; « séparé »: `φ₀ : s ↦ R₀(s)` bijective, `R₀ = (id × φ₀)⁻¹(R)`; NBs on loops | | — | not formalised | |
| 79.186 | 199–200 | equivalence of groupoids: separated graphs ↔ `(S, S^∨, R, φ₀)` with injective incidences, `φ₀` symmetric and antireflexive | | — | not formalised | |
| 79.187 | 200–201 | duality `(S^∨, S, ᵗR, φ₀⁻¹)`, the dual graph canonically isomorphic to the graph by `φ₀` | | — | not formalised | `φ₀` a polarity without absolute point (reading). |
| 79.188 | 201–203 | « jeu nouveau »: a prégraphe without `φ₀`, all symmetric antireflexive bijections `φ` (jauges); `φ = φ₀ ∘ λ` is a jauge iff `{s, t} ∈ A₀ ⟺ {λ⁻¹s, λt} ∈ A₀` and `{s, λs} ∉ A₀`: the homotheties | | — | not formalised | |
| 79.189 | 203–205 | **Exemples**: `M, M^∨` in duality, `S = M*/±1`, `S^∨`, `R = {⟨x, x̌⟩ = ±1}`; `ψ_e`, `Φ_e`; the star in `A_e`; separated except in the « cas octaédral généralisé » `2Λ = {0, 2} ≠ 0` (semi-local; `ℤ/n`, `n ≠ 4`) | | `same_star_iff` | partial | Separation is the vertex-by-star lemma, on any commutative ring (79.233). |
| 79.190 | 205 | `Z'_Λ` acts freely on `S`, `S^∨`, `(s, š) ∈ R ⟺ (λs, λ⁻¹š) ∈ R`; `φ_e` depends on `±e`; `Φ_{λe} = λ⁻¹Φ_e` | | — | not formalised | |
| 79.191 | 206 | (55), boxed: `φ_{λ̇·α}(s) = λ̇φ_α(s) = φ_α(λ̇s)`, the gauges indexed by `(det M^∨)*/±1` | | — | not formalised | Right (by hand). |
| 79.192 | 207–209 | homotheties of a prégraphe: pairs `(λ_S, λ_{S^∨})`, each determining the other when separated; a « un peu vicieux » subset of `𝔖_S × 𝔖_{S^∨}`, not a subgroup | | — | not formalised | |
| 79.193 | 209–210 | new normalisation: automorphisms `(λ, λ̌)` and `φ = λ̌φ₀ = φ₀λ⁻¹`; scalars act on `M^∨` contragrediently; the boxed `Z_S × Π → Π` struck | | — | not formalised | |
| 79.194 | 210–211 | (66): two homotheties of a separated graph compose to one if they commute; a commutative `Z`, the set `Π_Z` of compatible jauges, on which `Z` acts freely | | `IsHomothetyGroup.comm` | partial | In the coset-graph setting the commutativity is a consequence (p. 247). |
| 79.195 | 211–212 | `Π_Z` a torsor under the centraliser `𝒢` of `Z`, « Ouf »; then « torseur » circled and « faux » | | — | not formalised | His own « faux »: only the freeness of `Z` on `Π_Z` stands (reading). Not counted false. |
| 79.196 | 212 | margin, oblique: « Lemme »: for a `Z`-jauge `φ₀` and `g ∈ Aut(Γ)` with `g^∨φ₀ = φ₀g_S⁻¹` (an `A_{φ₀}`-homothety), equivalent: a) the same for every `T_λφ₀`, `λ ∈ Z`; b) `g^∨φ₀` is again a `Z`-jauge; c) `g ∈ Cent(Z)` | | — | not formalised | Read (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader); one gap left, « tout(es) » doubtful. Right (by hand: each condition says that `g` commutes with every `λ ∈ Z`, the computation before (68)). |
| 79.197 | 214–216 | loops: `A_λ` may have loops; example `S^∨ = S`, `R` the diagonal: jauges = involutions, `Π_Z` the involutions normalising `Z` and inducing `λ ↦ λ⁻¹`; for `S` a `Z`-torsor, `φ_λ(z) = λ − z`, with a fixed point iff `λ ∈ 2Z` | | — | not formalised | Right (by hand). |
| 79.198 | 216–218 | `Π ∧^Z (S!) ⥲ S^∨`, `(φ, s) ↦ φ(s)`; it commutes with `g` iff `φ` does; the largest such group `𝒢₀ = {g ∣ φg_S = g_{S^∨}φ}`; margin: `GL^±(M)` in the example | | — | not formalised | `ǔΦ_e = det(u)⁻¹Φ_e u` (reading's check). |
| 79.199 | 218–219 | autoduality `(S^∨, S, ᵗR, ᵗZ, Π⁻¹)`, `S ≃ Π ∧^Z (S^∨!)`; transport `g(φ) = g_{S^∨}φg_S⁻¹`; for `g ∈ Z`, `g(φ) = T_{g²}φ` | | — | not formalised | The square again. |
| 79.200 | 220 | **Lemme** (« Retour sur la condition d'isomorphie »): for `f ∈ 𝔖_S`, equivalent conditions; the `f` with `f(A_{φ₀}) = A_φ`, `φ ∈ Π`, form a subgroup `G` of the centraliser of `Z`, `1 → 𝒢₀ → G → Z`, `δ(λ) = λ²` | | — | not formalised | |
| 79.201 | 222–224 | prégraphe `Γ`; associated maps; jauge, strict if bijective ↔ isomorphisms `Γ ≃` its dual; `A_φ` with loops; equivalences of groupoids for graphs and prégraphes separated in `S^∨` (bi-separated); `𝒜 = Aut(Γ)` the permutations sending star to star | | — | not formalised | |
| 79.202 | 224–225 | (21)–(23): homotheties of `A_φ` ↔ `λ`-jauges `λ_{S^∨}φ = φλ_S⁻¹`; compatible with `λ` and `μ` ⟹ with `λμ` iff `λμ = μλ`; a group with a compatible strict jauge is commutative | | — | not formalised | |
| 79.203 | 225–226 | `Z` commutative acts freely on the `Z`-jauges `Π_Z` by `T_λφ = λ_{S^∨}φ`, twisting the graph into `{{s, λt}}` | | — | not formalised | |
| 79.204 | 226 | (29): `g ↦ g_{S^∨}φ₀` is a bijection from the `g` of the centraliser for which `φ₀` is a `g`-jauge onto `Π_Z` | | — | not formalised | Injective; surjectivity is what p. 212 struck as « faux », and nothing here establishes it (reading). |
| 79.205 | 226–227 | a multigraph with group `Z` is a sub-`Z`-torsor `π ⊂ Π_Z`; `S^∨ ≃ π ∧^Z (S!)` and dually | | — | not formalised | |
| 79.206 | 228–230 | voyages (`Z`-orbits in `S`) and covoyages (in `S^∨`); all `φ ∈ π` induce the same `φ^♭ : S/Z → S^∨/Z`; `Z` free | | — | not formalised | « voyages », « covoyages » (facsimile, #273; read « rayons », « corayons » before), the word of pp. 154 and 162. |
| 79.207 | 230–232 | (41), (41'), (41''), (44), (48) equivalent: a star meets a voyage in at most one point; `A₀ ∩ A_λ = ∅` for `λ ≠ 1`, a type map; adjacency between incident voyages a bijection reversing torsor structures, `D ∧^Z D' ≃ 𝟏`; `τ(λs, μs') = λμτ(s, s')`, `D ∧ D' ≃ π`; NBs pp. 231, 233 | | — | not formalised |  |
| 79.208 | 233–234 | sheet « 119 bis »: a graph with homotheties (`Z` free, (41)) ↔ a graph `γ^♭` on the voyages, a `Z`-torsor `S` over it, isomorphisms `p₁*S ∧ p₂*S ≃ 𝟏` (`≃ π` for a multigraph) | | — | not formalised | A voltage graph and its regular cover (reading). |
| 79.209 | 234 | **Ex.**: `M` free of rank 2: `S^♭ = M*/Λ* ⊂ P(M)(Λ)` (equality if `Pic Λ = 0`); `γ^♭` joins points distinct at every point of `Spec Λ`; fibre `Λ*/±1`; c) from `det M ≃ D ⊗ D'` | | — | not formalised | For `ℤ`, the Farey graph (reading). |
| 79.210 | 235–237 | « prégraphe multijaugé » `(Γ, Z, π)`: `G` acts on `π` by translations; `1 → G₀ → G → Z`, `δ(λ) = λ²`; a)–d) equivalent: `δ` onto, `G` transitive on `π`, each `A_λ ≃ A₀` commuting with `Z`, GH 1: the « condition d'isomorphie » | | — | not formalised | The page ends with « condition d'homogénéité »; the title and p. 221 say « d'isomorphie », followed here. |
| 79.211 | 238–240 | homogeneous: `G₀` transitive on `R`, `S`, `S^∨`; then `Z` free and (41) holds | | — | not formalised | |
| 79.212 | 240–242 | (64): pinned situation `(γ₀, H, (s₀, t₀), Z)`, `H` transitive on oriented edges, `Z` commutative commuting with `H`; `G` normalises `H`, centralises `Z`, sends `A₀` to an `A_λ`; `H ◁ G`; (69) `A_λ` | | `IsArc` | partial | The coset graph `H/U₀` of the Lean. (69) is read `{{uλs₀, uλt₀}}` on the facsimile (#273), the first element uncertain (our former reading `{{u(s₀), u(λt₀)}}`); not formalised. |
| 79.213 | 242 | (70): a) `H` transitive on `S`, commuting with `Z`; b) for every `λ` a `u ∈ H` with `u(s₀, t₀) = (λ⁻¹s₀, λt₀)`; (72) `Z` faithful on `π` | | `IsHomothetyGroup` | partial | (70 b) reads `(λ⁻¹s₀, λt₀)` (facsimile, #273, as Book IV; our former reading `(s₀, λt₀)` with « a sign overwritten » was the source of an errata line, withdrawn): (H1) for `λ⁻¹`, equivalent since `Z` is a group, and consistent with (72) and `T_H` of p. 245. `IsHomothetyGroup` states it with `(λs₀, λ⁻¹t₀)`, in the coset graph; the data in general are not formalised. |
| 79.214 | 242–244 | `U₀ = H_{s₀}`, `U₁ = H_{t₀} = σU₀σ⁻¹`, `𝔷_H = U₀ ∩ U₁`, `σ² ∈ 𝔷_H`; a homogeneous graph with an oriented edge ↔ `(H, U₀, σ)` with `⋂ uU₀u⁻¹ = 1`; simply transitive: `𝔷_H = 1`, `σ` unique, `σ² = 1` | | `IsArc`, `sigma_sq` | partial | `σ² = 1` when `U₀ ∩ U₁ = 1` (`sigma_sq`); the equivalence of data is not formalised. Arc-transitive graphs as coset graphs (Sabidussi; reading). |
| 79.215 | 244–246 | `T_H = {u ∣ ∃λ, us₀ = λs₀, ut₀ = λ⁻¹t₀}`, `1 → 𝔷_H → T_H → Z → 1`; `T_H` normalises `U₀, U₁`, `T_H ∩ Uᵢ = 𝔷_H`, `T_HU₀` the stabiliser of the voyage, `T_HU₀ ∩ T_HU₁ = T_H`, `σ` induces inversion on `T_H` | | `IsTorus`, `homothetyEquiv` | partial | For `𝔷_H = 1` (79.216); the general extension is not formalised. |
| 79.216 | 246–247 | (89): if `𝔷_H = 1`, the data of `Z` ⟺ a subgroup `T_H` with a) `σ` inverts it, b) it normalises `U₀`, c) `U₀ × T_H × U₁ → H` injective; margin « résulte des autres » | `σ² ∈ U₀`, `U₀ ∩ U₁ = 1` | `homothetyEquiv`, `IsHomothetyGroup`, `IsTorus`, `IsHomothetyGroup.comm`, `big_cell_inj` | proved | Both directions, any group `H`, including the half-illegible converse of p. 247; commutativity of `Z` follows. The isomorphism `T_H ≃ Z` of (81') is not separately stated. In the model c) is the uniqueness of the big-cell decomposition (`big_cell_inj`, folder 83, over a field; reading). |
| 79.217 | 248–251 | `T_G` the stabiliser of the voyages `D₀ = Zs₀`, `D₁ = Zt₀`, an extension of `Z × Z` by `𝔷 = G_{(s₀,t₀)}`; `T₀` (fixing `s₀`), `T₁`; `T_G = T₀T₁ = T₀Z = ZT₁`, `T₀ ∩ T₁ = T₀ ∩ Z = 𝔷`; `σ` exchanges `T₀, T₁` | | — | not formalised | The labels `Ker δ₀`, `Ker δ₁` are exchanged against the definitions (reading); [errata](errata.md). |
| 79.218 | 251–253 | `T_G ∩ H = T_H`; `T_G` centralises `T_H`, normalises `U₀, U₁`; `G_{D₀} = T_GU₀`, `G_{s₀} = T₀U₀`, `G₀ = 𝔷·H`, `G = T₀·H = T₁·H` (semi-direct); `U₀ × T_G × U₁ → G` injective | | — | not formalised | « `T'₀` » read with doubt, `T₁` by symmetry (reading). |
| 79.219 | 253–255 | `Z̃ = G/H`, `0 → 𝔷 → Z̃ →^c Z`, `c` onto iff the isomorphy condition holds; the `3 × 3` diagram (113) | | — | not formalised | |
| 79.220 | 255–258 | `T_G` an extension of `Z̃` by `T_H ≃ Z`, split by `T₀` and `T₁` (`u₀, u₁`), `u₁(λ̃) = u₀(λ̃)u(c(λ̃))`, commutative; if `Z̃` commutative `T_G ≃ (T₀ × T₁)/𝔷` | | — | not formalised | |
| 79.221 | 258–260 | `c' : Z → Z̃`, `c ∘ c' = (λ ↦ λ²)`; boxed `λ = u(λ)u₀(c'(λ)) = u(λ⁻¹)u₁(c'(λ))`; wishes (131) `z² = 1` on `𝔷`, (133) `c'(c(λ̃)) = λ̃²`; in general only `c(λ̃) ≡ u₀(λ̃)u₁(λ̃)` mod `𝔷` | | — | not formalised | In the model (131)–(133) hold (reading's check). |
| 79.222 | 261–264 | in terms of `(H, U₀, T_H, σ)`: `T₀` ↔ the automorphisms of `H` normalising `U₀`, centralising `T_H`, sending `σ` into `σT_H`; `ḡ(σ) = σu(δ(g))`; `c'₀` with `c₀(c'₀(t)) = t⁻²` since `tσt⁻¹ = σt⁻²`; `𝔷` ↔ those centralising `σ` too | | — | not formalised | |
| 79.223 | 264–268 | (163): `N_H = T_H ∪ σT_H` of index 2 (degenerate case `σ ∈ T_H`); a homogeneous non-degenerate multigraph with a marked vertex and voyage ↔ `(H, U₀, T_H, N_H)` with a)–d) | | — | not formalised |  |
| 79.224 | 268–269 | « On aimerait vérifier aussi la formule familière » `B_H ∩ N_H = T_H` (⟺ `σ ∉ B_H`); the attempt is struck; margin very uncertain | | — | not formalised | The `B`, `N`, `T`, `U` of Tits systems (reading). |
| 79.225 | 270 | « triangulant » graph; a multigraph is triangulating if each structure is; one suffices under the isomorphy condition, « mais il n'est pas dit qu'il en soit ainsi dans tous les cas » | | — | not formalised | The continuous text stops here (his p. 138). |
| 79.226 | 272 | table: `[SL(2, ℤ/n)] = 6, 24, 48, 120`, `[GL(2, ℤ/n)] = 6, 48, 96, 480`, `[M*] = 3, 8, 12, 24`, `[S_M] = 3, 4, 6, 12`, for `n = 2, …, 5` | | `page272_counts` | proved | The counts of `SL`, `GL`, `M*` (hence `S_M`) are computed. |
| 79.227 | 272 | the groups `SL(2, ℤ/n)' = 𝔖₃, 𝔄₄, 𝔖₄, 𝔄₅`, `PGL(2, ℤ/n) = 𝔖₃, 𝔖₄, 𝔖₄ × {±1}, 𝔖₅` (written `GP(1, ℤ/n)`, two « ? »), the types trièdre, tetrahedron, octahedron, icosahedron | | — | not formalised | Right (classical, and 79.92 for `n = 4`; reading). |
| 79.228 | 272 | `[P(M)] = 3, 4, 6, 6`, `[F_M*] = 1, 4, 8, 40`, `[F_M°] = 1, 4, 8, 20` | | — | not formalised | Reading settled (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader): the face lines are overwritten, but the final figures are legible and are those entered. Right (reading: tetrahedron, octahedron, icosahedron; two icosahedra for `n = 5`); the face counts are not in Lean. |
| 79.229 | 273 | verso: « `(ℤ/nℤ)^{2*}` » only | | — | not formalised | Not a statement; kept for the leaf. |
| 79.230 | 275 | 1) `P` connected (« connexe », not « convexe »), `s ≠ s'` with the same star `E`: `S = {s, s'} ∪ E`, `P` the double cone on the polygon `E` | | `double_cone` | proved | |
| 79.231 | 275 | NB: the tips of order `n`, the others of order 4; all of the same order ⟹ `n = 4`, the octahedron, opposite vertices | | `double_cone` | proved | `double_cone`: `n = 4` and the graph `K_{2,2,2}`. |
| 79.232 | 275 | the involution `a` exchanging vertices with the same star (« qui mérite le nom d'antipodisme ? ») is an automorphism | | — | not formalised | For the octahedron, `octAnti_isHomothety` (p. 188) treats its antipody. |
| 79.233 | 276 | 2) algebra: `Λ` semi-local, `u, u' ∈ M*`, `u ∧ x` invertible ⟹ `u' ∧ x ∈ {±u ∧ x}`: `u' = ±u` unless `2Λ = {0, 2} ≠ {0}` (boxed), `4 = 0`, `Λ` a `ℤ/4`-algebra, extension of `Λ/2Λ` by a square-zero line `2Λ`, the « connexion » `χ` | | `same_star_iff`, `same_star_iff_one_type`, `Exceptional`, `exceptional_zmod_iff` | proved | Over any commutative ring (semi-local not needed). `same_star_iff` assumes, as (*), the neighbours of every type; its proof uses one type, and `same_star_iff_one_type` states that form (p. 45). |
| 79.234 | 276–277 | the proof: `u, u'` collinear in each residue field; a basis `(e, f)` with `u = e + f`, `u' = e ± f`; `u' = e − f` forces characteristic 2; `α + β ∈ Λ* ⟹ α + β ∈ ±(α − β)` | | `same_star_iff` | partial | The Lean proof is not the page's. The page writes `α + β ∈ ±(α − β)` (both transcriptions; the facsimile, #273); the former errata line « `α − β` » came from an older reading quoted in the modern file, and is withdrawn. |
| 79.235 | 277 | **Remarque**: in the exceptional case `u' = u + ξ`, `ξ ∈ 2M ∖ {0, 2u}`; an involution `a` of `S_M` without fixed point, `Etᵢ(a(u)) = Etᵢ(u)`, `a ∈ GL'(M)^±` of determinant `−1`; for `ℤ/4` the antipody of the octahedron, « d'algèbre linéaire » | `2Λ = {0, 2} ≠ 0` | `matA_mulVec`, `matA_det`, `matA_sq`, `sigma_sigma`, `sigma_ne_scal`, `zmod4_non_neighbours` | proved | The matrix `(1 2; 2 −1)` induces `a = σ`, determinant `−1`, square `1`. |
| 79.236 | 277 | « il n'est pas vrai nécessairement qu'il n'y a pas d'autres éléments que `u`, `u' = a(u)` ayant même étoile que `u` » | | `same_star_iff` | proved | A hedge the Lean answers (the convention of the [README](README.md#status)): there are none, type by type: the only other vertex with the neighbours of `u̇` is `a(u̇)`, and only in the exceptional case (`same_star_iff`, any commutative ring; the identification with `a` is the edition's). *Proved* refers to this answer; he does not assert the contrary, so nothing is counted false. |
| 79.237 | 278–279 | the proof continued; NB p. 279 « Dans tous les cas, on a … » | | — | not formalised | |
| 79.238 | 280 | pencil: connectivity conditions (chain of length 4); « Sommet déterminé par son étoile ? Pas vrai pour `Λ = ℤ/4` (octaèdre) » | | `zmod4_non_neighbours`, `same_star_iff` | proved | *Proved* covers « Pas vrai pour `Λ = ℤ/4` » (`zmod4_non_neighbours`, `same_star_iff`). The pencil Dém. of the same page (1) and 2) give an `A₀`-chain `s, u, v, t`) is right by hand and not in the Lean. |
| 79.239 | 282–286 | drafts: the star of `s = ẋ` a `Λ`-torsor by `y ∔ ζ = y + ζx`, that of `λ⁻¹s` by `y' ∔ ζ = y' + ζλ⁻¹x` | | `star_line` | proved | |
| 79.240 | 286–288 | `λ(y ∔ ζ) = λy ∔ λ²ζ`, « on ne voit ici que `λ²`, pas `λ` ! » | | `twist_index` | proved | `μ(y + kx) = μy + (μk)x`, i.e. `λ²ζ` steps of `λ⁻¹x`. |
| 79.241 | 290 | `ν(λ)² = λ²` ⟹ boxed `ν(λ) ∈ (ℤ/n)*` | | — | not formalised | Reading settled (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader): the overwritten sign is the `ν` of `ν(λ⁻¹)`, repeated on the next line; the first `ν` is clean; the box as entered. Right (by hand: `λ²` is a unit). |
| 79.242 | 292 | boxed: `λ` acts on `𝒰₀` by `λ²`; `λ : Et(s) ⥲ Et(λ⁻¹s)` transforms `ω_s` | | `page109_square`, `torus_conj` | proved | |
| 79.243 | 292–293 | boxed: `λ·(a ∔ ζ) = λa + λ²ζ`, « à prouver » on p. 293 | | `twist_index` | proved | |
| 79.244 | 293–294 | boxed: the incidence `y ∧ y' ∈ {±e}` with `y'₀ = λy₀` gives `λζ − λ⁻¹ζ' ∈ {±1}`, `ζ' = λ²ζ ± λ`: the multiplication by `λ` is seen on the incidences, up to sign | | — | not formalised | Right (by hand: `(y₀ + ζx) ∧ (λy₀ + ζ'λ⁻¹x) = (λ⁻¹ζ' − λζ)e`). |
| 79.245 | 294 | boxed `λζ − λ⁻¹ζ' + θ ∈ ±1` | | — | not formalised | Reading settled (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader): `θ` in its four places; it is the constant term of the product, which « dépend des origines choisies », and « ops `θ = 0` » removes it, giving 79.244. Right (by hand, as 79.244, with `θe = y₀ ∧ y'₀`). |
| 79.246 | 294 | boxed `Et(s) →^λ Et(λ⁻¹s)`; counts `N/2` edges, `N/n` stars; `diag(λ⁻¹, λ)` normalises the unipotent groups and acts by `λ²` | | `page109_square`, `page272_counts` | partial | The `λ²` is `page109_square`; the counts for small `n`. |
| 79.247 | 295 | a definition of `ν(A₀, λ)` left unfinished | | — | not formalised | The folder ends here. |

## 5. Divergences and doubts

1. **Two transcriptions.** No verdict of this chapter rests on a reading where the two
   transcriptions differ. Where they differed at an errata line (pp. 182, 242, 277) or a word
   (pp. 228–234, « voyages »), the facsimile settled it (#273); see
   [review/transcriptions.md](review/transcriptions.md).
2. **False as written.** None counted false in this chapter. His own « faux » of p. 212 and
   « caduc » of p. 213 are his.
3. **Slips.** p. 188 (« condition b) » for a)), p. 249 (labels of `T₀`, `T₁`):
   [errata](errata.md). The former lines of pp. 182 (« pairs »), 242 ((70 b)) and 277
   (`α − β`) rested on readings of ours that the facsimile does not bear out (#273) and are
   withdrawn.
4. **Literature.** The checks `Alderliefste2612_00009*` formalise an AI-produced paper; they are
   a check, not evidence, and are cited for their Lean proofs only.
5. **Folder 83.** Leaves numbered « 114 » and « 135 », in the notation of § XI of this folder,
   are filed in folder 83 (its pp. 22–28, outside its count); `big_cell_inj` and `torus_conj`
   are folder 83's declarations.
