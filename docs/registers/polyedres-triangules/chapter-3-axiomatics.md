# Chapter 3 — Axiomatics: congruential, precongruential, graphs with homotheties (folder 79, pp. 102–177)

Folder 79, §§ VII–IX: « Structures triangulaires congruentielles » (pp. 102–128), the
reformulation as « structures précongruentielles » with the « fait mirifique » and the cyclotomic
character (pp. 129–158), « Graphes à homothéties » and their translation into group theory
(pp. 159–177). Three successive versions (« moutures ») of one axiomatics: which combinatorial
structures come from a module? Lean: `Grothendieck/Combinatorics/Folder79.lean`,
`Grothendieck/Combinatorics/Folder79Matrices.lean`, and `Grothendieck/GroupTheory/Folder83SL2.lean`
(folder 83, for the torus computation of p. 109). [Back to the register](README.md).

## 1. What the chapter does

One starts from a single triangulated 2-polyhedron `P₀ = (S, A₀, F₀)`, its group `G₀`, and the
commutant `Z` of `G₀` in the permutations of `S`, and twists one end of the edges,
`A_λ = {{s, λt}}`. Axioms `T₀1`–`T₀6`, then `To 1`–`To 7`, then `GH 1` say when the twisted
graphs are again polyhedra isomorphic to `P₀`, and give an exact sequence
`1 → G₀ → G → Z → 1` in which `Z` maps by `λ ↦ λ²`. The « fait mirifique » (p. 138):
`Z'_n = (ℤ/n)*/±1` acts canonically and faithfully on the polygon structures of any `n`-set
(pentagon ↔ pentagram), so the twist is read on the stars; the cyclotomic character
`χ : G → (ℤ/n)*` lifts `G → Z'_n`, and the stabiliser of a vertex splits. § IX translates a
graph with homotheties into the data of a group, a subgroup and an extension.

What Mathlib has: groups, subgroups, normalisers, quotients, permutations, `ZMod n` and its
units. What it lacks: 2-polyhedra and their twists as objects, the cartographic groups. The
Lean proves the abstract statements the page reduces to (the polygon action and its
faithfulness, the determination of `λ` by `ν`, the octahedral exception, commutativity of a
homothety group), the model computations (`λ²` on the unipotent group), the orders of `Z'_n`,
and answers one question of p. 113 by an example; the axiom systems themselves are definitions,
*not formalised*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `G₀`, `G₀⁺`, `Z`, `Z'`, `𝔷` | automorphism group, direct subgroup, commutant, its quotient | — |
| `A_λ`, `Γ_λ` | twisted graph | `Folder79.twistGraph` |
| `Et(s)`, `Pol(E)`, `T_ν`, `A₀^{(ν)}` | star, polygon structures, the twist by `ν` | `Folder79.star`, `Folder79.Pol`, `Folder79.twist` |
| `To 6` | the polygon of each star changes by a fixed `ν` | `Folder79.ToSix` |
| `χ`, « caractère cyclotomique » | `G → (ℤ/n)*` | — |
| `Ũ`, `B'`, `B̃''` | stabiliser of a vertex (dihedral), its extensions | — |

## 3. Results, in the order of the pages

Rows `79.103`–`79.169`. Outside the count: the long aside of pp. 146–149 between double
brackets is counted as one row (79.151), its struck lines are outside.

**§ VII (pp. 102–128).** The axioms are definitions. In the model the character `χ_s` of p. 109
is `λ ↦ λ²` (`page109_square`, any commutative ring; `torus_conj` of folder 83 over a field),
the obstacle the folder returns to until its last pages. The pair `{s, λs}` is never an edge
((31): `not_adj_scal` in the model, `homothety_adj` in the coset graph). « J'ignore s'il existe
une structure de 2-polyèdre régulier triangulé orientable qui ne soit [pas] décrite par sa
structure de graphe » (p. 113): there is one, the torus `{3,6}_(3,0)` on `(ℤ/3)²`, whose graph
has the triangle `{0, (1, 0), (2, 0)}` that is no face (`page113_torus`; its regularity is
classical, not proved). Commutativity of `Z'` (« plausible », p. 121) follows from the homothety
condition and faithfulness (`IsHomothetyGroup.comm`); the octahedron is the exception
(`octahedron_toSix`, and the double cone of p. 275).

**§ VIII (pp. 129–158).** The « fait mirifique » is proved for any finite set (`polygonAction`,
`twist_twist`, `twist_eq_twist_iff`), and so is its use: under `To 6` the twisted structure and,
off the octahedron, `λ` itself are determined by `ν` (`eq_of_toSix`, `eq_of_toSix_of_ne_four`,
`eq_of_toSix_or_octahedron`); in the model `ν = μ` (`toSix_scal`). The list of orders of `Z'_n`
on p. 142 has `Z'_9 ≃ ℤ/4` and « ordre 4 pour `n = 9` et 18 »: the order is `3`
(`page142_fails`), *corrected*; « ordre 12 pour `n = 15` ou 30 », a doubtful reading, is `4`;
the other values are right (`page142_right`). That `Z'_n ≠ 1` exactly for `n ∉ {1, 2, 3, 4, 6}`
(p. 141) is proved for every `n` (`page141_nontrivial`). The aside of pp. 146–149 concludes,
with its reason (56), that the character `ε` is trivial: right, by hand.

**§ IX (pp. 159–177).** Definitions and the translation into group theory, not formalised; the
relation of p. 175 under « `ρ_∞` » is `(τ₁τ₀)³`, as (21) of p. 164 (read on the facsimile).

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 79.103 | 102–104 | triangular structure `(S, F)`, (T1) `S = ⋃ f`; `A` the pairs in a face; (T2) every edge in exactly two faces; the face graph `Γ` strict with vertices of order 3; `π = π₀(Γ)` partitions `F`, `A` | | — | not formalised | Definitions; « congruentielles » is not explained. NB p. 104: `R₂'` is the symmetric relation of `R₂`. |
| 79.104 | 104–105 | the incidences satisfy the axiom of 2-polyhedral structures (an edge has two vertices and two faces; an incident vertex and face have two common edges); the star `P(s) = ∐ Pᵢ(s)` is not connected | | — | not formalised | |
| 79.105 | 106 | (T3 a, b): each `(S, Fᵢ)` is a strict triangular structure (faces cover `S`, stars connected); NB `π ≠ ∅ ⟺ S ≠ ∅` | | — | not formalised | The abstract form of `P_M`. |
| 79.106 | 107 | (`T₀1`) `P₀` regular: `G₀` transitive on the repères `(s, t, u)` | | — | not formalised | Axiom. |
| 79.107 | 108 | (`T₀2`) `P₀` orientable, `G₀⁺` of index 2, simply transitive on oriented edges | | — | not formalised | The page writes « `P₀` est simplement transitif »: `G₀⁺` (reading). |
| 79.108 | 108–109 | `Z'` the commutant of `G₀⁺`, `Z' ≃ N/G⁺_{0s}`; `G⁺_{0s}` cyclic of order `n`, `≃ Λₙ ∧_{μ₂} μ₀`; margin: « le sens des deux symboles `μ₂` et `μ₀` est tout à fait différent ! » | | — | not formalised | |
| 79.109 | 109 | the character `χ_s : Z' → Λₙ*`; in the model `χ_s(λ̇) = λ²`, not injective: « il faut trouver un autre principe » | model | `page109_square`, `torus_conj` | proved | `diag(λ, λ⁻¹)` acts on `(1 t; 0 1)` by `t ↦ λ²t`, any commutative ring (`torus_conj`: folder 83, over a field). *Proved* concerns the formula; that `χ_s` is not injective depends on `n` and is by hand (for `n = 8`, `3² = 1²`; for `n = 5` the square map on `Z'_5` is injective), and the page hedges (« on ne doit pas s'attendre que (29) soit injectif »). |
| 79.110 | 110 | (31): for `λ ∈ Z'`, `{s, λs}` is never an edge (rotation argument) | | `not_adj_scal`, `homothety_adj` | proved | In the model for every type (`not_adj_scal`); in the coset graph, `λx` adjacent to `x` forces `x` to have one neighbour (`homothety_adj`). |
| 79.111 | 110 | (`T₀3`) for `λ ∈ Z'`: `{s, t} ∈ A₀ ⟺ {λs, λ⁻¹t} ∈ A₀`; NB one direction suffices | | — | not formalised | Axiom; in the model `(μx) ∧ (μ⁻¹y) = x ∧ y`. |
| 79.112 | 111 | (`T₀3'`): its translation into group theory; a pinned oriented regular 2-polyhedron ↔ `G₀⁺` with generators `ρ₀, ρ₁, ρ_∞`, `ρ₀ⁿ = ρ₁² = ρ_∞³ = 1` | | — | not formalised | Not a presentation: `ρ_∞ρ₁ρ₀ = 1` must be added (p. 27; reading). |
| 79.113 | 112 | (34'): with `G₀`, `ρ` may be the reflection `τ₀`; NB margin on the order of `ρ₀` | | — | not formalised | Margin largely uncertain. |
| 79.114 | 113 | `Γ_λ` (`A_λ`) is a strict graph (by (31)); `λ` maps the star of `s` in `Γ₀` onto its star in `Γ_λ`; vertices of order `n`; `G₀⁺` simply transitive on oriented edges of `Γ_λ` | | `star_twistGraph` | partial | The star statement is `star_twistGraph`. |
| 79.115 | 113 | (`T₀4`) « par acquit de conscience »: `F₀` is the set of triangles of `A₀`; margin: does it follow from the others? | | — | not formalised | In the model it holds ((178), `triangle_face`). |
| 79.116 | 113–114 | « J'ignore s'il existe une structure de 2-polyèdre régulier triangulé orientable qui ne soit [pas] décrite par sa structure de graphe »; without orientability, the « icosaèdre gauche », regular, 6 vertices, all 15 pairs edges, only some triples faces | | `page113_torus`, `torusFaces`, `torusNbr` | partial | His question, partly answered (the convention of the [README](README.md#status)): the torus `{3,6}_(3,0)` (9 vertices, 18 faces, every edge in two faces) has a graph triangle that is no face (Lean); its regularity (`{3,6}_(b,c)` is regular when `bc(b − c) = 0`: Coxeter and Moser, § 8.4, [References](README.md#references)) and orientability are classical, not proved. For this torus `G₀⁺ = (ℤ/3)² ⋊ C₆` and the rotation has no fixed vector, so the commutant `Z'` is trivial (the review's argument, by hand). The non-orientable example is the hemi-icosahedron (10 faces, « la moitié des 20 », read on the facsimile, #273). The margin of p. 114 reads « (38) devrait venir avant `T₀1`, `T₀2`, `T₀3` » (facsimile, #273), a remark on the order of the axioms, not a question. |
| 79.117 | 115 | (A1) every edge `{s, t}` has exactly two vertices adjacent to both ends; (A2) the star with its edges is a connected contour; NBs on uniqueness and `card A₀(s) ≥ 3` | | — | not formalised | Definitions. |
| 79.118 | 115–116 | for `Γ_λ`, (A1) reads `card(λ·Et₀(s) ∩ Et₀(t)) = 2` for `{s, t} ∈ A₀`, « n'a pas l'air tautologique » | | — | not formalised | |
| 79.119 | 116–117 | (`T₀5`) for all `λ ∈ Z'`, `Γ_λ ≃ Γ₀`, hence a regular `P_λ ≃ P₀` | | — | not formalised | Axiom. |
| 79.120 | 117–118 | (`T₀6`) `Z'` commutes with all of `G₀`; `G₀ → Aut(P_λ)` bijective if `S` finite (cardinality); `T₀1`–`T₀6`: « spéciales » | | — | not formalised | |
| 79.121 | 118–120 | `G₀⁺` is the direct group of `P_λ`: clear for `n` odd; for `n` even three index-2 subgroups a priori (abelianisation `𝔽₂ × 𝔽₂`), one contains `ρ₁`; « il faudra y revenir ailleurs » | | — | not formalised | Settled on pp. 149–150 (79.152). |
| 79.122 | 120–121 | equivalence of special structures (`λ` commuting with the group, `{s, t} ∈ A₀ ⟺ {s, λt} ∈ A₁`); a class `π` has common `G₀` and `Z' = Centr(G₀)` transitive on `π` | | — | not formalised | |
| 79.123 | 121–122 | « plausible »: `Z'` commutative; `(λμ)s`, `(μλ)s` have the same star, so commutative when a vertex is determined by its star | | `IsHomothetyGroup.comm` | partial | In the coset-graph setting commutativity follows from the homothety condition and faithfulness alone (p. 247 margin); here the setting differs. Pages very overwritten. |
| 79.124 | 122 | exception: the octahedron, opposite vertices with the same star; `Z' = {1, ε}`, `ε` the antipody, unique non-trivial central element of `G₀ ≃ 𝔖₄ × {±1}`; `π` a `Z'`-torsor except then | | `octahedron_toSix`, `zmod4_non_neighbours`, `double_cone` | partial | That the octahedron is the only exception among regular polyhedra with vertices of equal order is `double_cone` (p. 275); the group `𝔖₄ × {±1}` is not formalised. |
| 79.125 | 123–124 | the « double pyramide »: `Z' ≃ {1, σ} × {1, ε}` for `n` even `≥ 6`; for `n ≡ 0 (4)`, `n ≥ 8`, two structures related by « multiplication par `n/2 − 1` » on the equator; axioms `T₀3`, `T₀4` only | | `double_cone` | not formalised | Reading settled (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader): the lines on `Z'` (end of p. 123, « alors `P₀` est la double pyramide »), « To 3, To 4 », and on p. 125 « affines », « `n ≡ 0 (4)` et `≥ 8` », « `n/2 − 1` » read as entered. Not formalised: the centraliser of the group of the double pyramid in `𝔖_S` would need Lean. The double pyramid is regular only for `n = 4` (`double_cone`, cited for that only); `n/2 − 1` is a unit of order 2 mod `n` exactly when `4 ∣ n` (reading). |
| 79.126 | 125–126 | `G` the permutations preserving `π`; `G₀` the kernel of `G → 𝔖_π`, normal; `G/G₀ → Aff_{Z'}(π)`; `Z' ⊂ G` since `λ(A_{i₀}) = A_{λ²·i₀}`; margin « `det(λ id_M) = λ²`, `≠ λ` en général ! » | | — | not formalised | |
| 79.127 | 126–127 | (To 7) `Z'` central in `G`; `δ : G → Z'` with `δ` restricted to `Z'` is `λ²`; image all of `Z'` iff `T₀5`; `1 → G₀ → G → Z' → 1` | | — | not formalised | |
| 79.128 | 128 | in the model `G = GL(M)'`, `G₀ = GL^±(M)'`, `Z' = Z'_n`, `δ` the determinant mod `±1` | model | — | not formalised | |
| 79.129 | 129–130 | (To 1) `F₀` the faces of a connected 2-polyhedron; (To 2) `F₀` the triangles of `A₀`; regularity no longer required | | — | not formalised | |
| 79.130 | 130–131 | `Z* ⊂ Ẑ` the `λ` with a) `{s, t} ∈ A₀ ⟺ {λ⁻¹s, λt} ∈ A₀`, b) `Γ_λ ≃ Γ₀`; (To 3) the elements of `Z*` commute, iff `Z*` is a subgroup `Z`, commutative | | `IsHomothetyGroup.comm` | partial | Commutativity derived in the coset-graph setting (p. 247). |
| 79.131 | 131–132 | `π = {A_λ}` homogeneous under `Z`; `G`; `Cent(G) ⊂ Z ⊂ G ⊃ G₀`; `G/G₀ ↪ Aff_Z(π)`; (To 4) `Z` central; `1 → G₀ → G → Z → 1`, `χ'` = `λ²` on `Z` (double pyramid: `Z/{1, ε}`) | | — | not formalised | |
| 79.132 | 133 | NB: the axiomatics is « pas encore réduite au minimum »; perhaps more natural for graphs | | — | not formalised | |
| 79.133 | 134–136 | « précongruentielles symplectiques » (the word of pp. 132–135); equivalence (18) (isomorphic and twisted by a permutation commuting with `G₀`); a « structure triangulaire précongruentielle » is a class; the description by `F = ⋃ Fᵢ` with T1, T3 | | — | not formalised | The word was read « prégroupales » before the facsimile pass (#273), which reads « précongruentielles » on pp. 132–135 (anticipating the « congruentielles » of p. 135); our transcription still has « prégroupale » once on p. 136, next to a reader's check, left to a reader. |
| 79.134 | 136–137 | (To 5) all vertices of the same finite order `n ≥ 3` (« m° ») | | — | not formalised | « m° » for « même », read on the facsimile (#35). |
| 79.135 | 137 | the star of `s` for `A₀` is the same subset as the star of `λs` for `A_λ`; only the polygon structure changes | | `star_twistGraph`, `twist_star` | proved | Abstractly (`star_twistGraph`) and in the model (`twist_star`). |
| 79.136 | 137–138 | a structure with To 2 is determined by its stars and their `n`-gon structures; every edge in exactly two stars (one for the octahedron) | | — | not formalised | |
| 79.137 | 138 | the « fait mirifique »: for a finite `E` of `n ≥ 3` elements, `Z'_n` acts canonically and faithfully on `Pol(E)`; `T_ν ω = ω^ν`; `n = 5`: pentagon ↔ pentagram | `n ≥ 3` | `polygonAction`, `twist_twist`, `twist_eq_twist_iff`, `twist_neg` | proved | Faithful on each polygon: `twist ν P = twist ν' P` iff `ν = ±ν'`. The relation with Wilson's operator is the reading's, and not established. |
| 79.138 | 139 | (To 6): for every `λ ∈ Z` a `ν ∈ Z'_n` such that `A_λ` induces `α_{i₀,s}^ν` on every star; then `A_λ = A₀^{(ν)}`, and (off the octahedron) `λ` is determined: an injective homomorphism `Z ↪ Z'_n` | | `ToSix`, `eq_of_toSix`, `eq_of_toSix_of_ne_four`, `eq_of_toSix_or_octahedron`, `toSix_scal` | partial | Determination of `A_λ` and of `λ` by `ν` proved (`n ≠ 4`, or the octahedron); the homomorphism property is not separately formalised. In the model `ν = μ` (`toSix_scal`). |
| 79.139 | 139–140 | its image: the `ν` with `A₀^{(ν)}` again the edges of a 2-polyhedron, « une propriété remarquable, et qui pourrait être très forte, qui mérite d'être examinée pour son propre mérite » | | `toSix_scal` | partial | In the model every `ν` occurs; the abstract property is open. |
| 79.140 | 140 | NB: for the octahedron `Z = {1, ε}` | | `octahedron_toSix`, `commutant`, `exceptional_zmod_iff`, `octAnti_comm` | proved | `octahedron_toSix`: `σ ≠ 1` satisfies To 6 with `ν = 1`. That `Z = {1, ε}` also needs `Z ⊂ {1, σ}` (`commutant` with `exceptional_zmod_iff`, since `Z'_4 = 1`) and that `ε` centralises all of `G₀` (`octAnti_comm`, abstractly). |
| 79.141 | 141 | (37): the question arises only if `Z'_n ≠ 1`, `n ∉ {2, 3, 4, 6}`; first case `n = 5`, `Z'_5 ≃ ℤ/2` | | `page141_nontrivial`, `totient_le_two_iff`, `page142_right` | proved | For every `n`: `Z'_n ≠ 1` iff `φ(n) > 2` iff `n ∉ {1, 2, 3, 4, 6}` (`page141_nontrivial`, `totient_le_two_iff`; `n = 1` is the zero ring). `n = 5` the first case and `Z'_5 ≃ ℤ/2`: `page142_right`. |
| 79.142 | 141 | « On sait qu'il n'y a que l'icosaèdre … et l'icosaèdre géminé » with vertices of order 5; the operation passes from one icosahedron to the other in the bi-icosahedron; the icosahedron is `(S_M, F_M)` over `𝔽₅` | `n = 5` | — | not formalised | Right (`χ = V/6 > 0`: sphere with 12 vertices or projective plane with 6; uniqueness classical). |
| 79.143 | 141 | for the « géminé » icosahedron the commutant of `G₀` is trivial, `Z = 1`: the validity of `A₀ ↦ A₀^{(ν)}` depends on the axiomatics | | — | not formalised | |
| 79.144 | 142 | `n = 7`, `Z'_7 ≃ ℤ/3` generated by `ν = 2` (inverse 4): for every triangulated 2-polyhedron with vertices of order 7, is `A₀^{(2)}` again one? Same question for `n = 8`, `10` | | `page142_right` | not formalised | A question (the orders are checked). |
| 79.145 | 142 | the orders of `Z'_n`: `Z'_9 ≃ ℤ/4`, « ordre 4 pour `n = 9` et 18 », 3 for 7, 14, 4 for 16, 20, 5 for 11, 22, 6 for 13, 26, « (ordre 12 pour `n = 15` ou 30) », 8 for 17, 34, 9 for 19, 38; order `≥ 3` iff `n ≥ 13` or `n ∈ {7, 9, 11}` | | `page142_fails`, `page142_right` | corrected | `Z'_9`, `Z'_18` have order 3, `Z'_15`, `Z'_30` order 4; the rest is right (checked up to 40). Both transcriptions agree on « `ℤ/4` » and « ordre 4 pour `n = 9` et 18 »; « 12 » is a doubtful reading. [Errata](errata.md). |
| 79.146 | 142 | (38), (T 7): `Z → Z'_n` surjective, hence an isomorphism | | — | not formalised | Axiom. |
| 79.147 | 143 | (T 8) `P₀` regular orientable; translation into `G₀⁺ = ⟨ρ₀, ρ₁, ρ_∞⟩`, `ρ₀ⁿ = ρ₁² = ρ_∞³ = 1` (boxed (40)), `ρ₀` of order exactly `n`, index 2 in `G₀ = ⟨τ₀, τ₁, τ_∞⟩`, `ρ₀ = τ_∞τ₁`, … | | — | not formalised | |
| 79.148 | 144 | `π⃗ = ∐ μ(i)` a torsor under `Λₙ* = (ℤ/n)*`: `λ·ω = ω'` with `ω'_E = ω_E^λ` on every star; associativity immediate | | — | not formalised | |
| 79.149 | 144–145 | independence from the chosen star requires the « conventions d'orientation » of the `Pᵢ` on `G₀` to agree | | — | not formalised | |
| 79.150 | 146 | NB: `(G₀)_ab` generated by `τ̇₁, τ̇_∞` with `(τ̇₁τ̇_∞)ⁿ = 1` (`ρ̇_∞³ = 1` gives `τ̇₀ = τ̇₁`); order `≤ 2` if `n` odd, a quotient of `𝔽₂ × 𝔽₂` if `n` even | | — | not formalised | Right (by hand). |
| 79.151 | 146–149 | aside: are the three characters permuted? `n = 8`, `GL'(2, ℤ/8)^±`, `ℤ̂`; by reduction to `n = 4` the character is trivial | | — | not formalised | Right, by hand. The aside ends with its reason, (56) of p. 149: the « universal » value of the abelianisation is already reached at `n = 4`, « il est quand même évident a priori que `ε` se factorise par (56) » (both transcriptions; read on the facsimile, #273), so `ε` factors through `Z'_4 = {1}` and is trivial (`diag(λ, 1)` reduces modulo 4 into `GL^±(2, ℤ/4)`, where conjugation is inner). The struck lines of pp. 148–149 (the case `n = 8`) are another attempt, left out. |
| 79.152 | 149–150 | `G₀⁺` is the only index-2 subgroup of `G₀` containing `ρ₀`; `ρ₀ ∈ Aut⁺(P_{i₁})`: there is a unique `G₀⁺` with `G₀⁺ = Aut⁺(Pᵢ)` for all `i ∈ π` | | — | not formalised | Right (by hand); settles 79.121. |
| 79.153 | 150–151 | the « caractère cyclotomique » `χ : G → (ℤ/n)*`, `g(i, ω) = χ(g)·(i, ω)`, lifting `χ' : G → Z'_n`; kernel `G₀⁺`; `1 → G₀⁺ → G → (ℤ/n)* → 1`; `Z → (ℤ/n)*` by `λ²`; `G₀ = χ⁻¹(±1)` (octahedron: `Z` by `{1}`) | | — | not formalised | In the model `χ` is the determinant (reading). |
| 79.154 | 151–152 | NB: `Z ∩ G₀⁺ ≃ ₂((ℤ/n)*)/±1 ≃ 𝔽₂^ν`, `ν = ν(n) − 1 + ε`, `ε = 0, −1, +1` as `e₂ ∈ {0, 2}`, `= 1`, `≥ 3` | | — | not formalised | Right (reading's check by hand): `ν` is the `𝔽₂`-dimension of `₂((ℤ/n)*)/±1`. The second (65), « `₂Z ≃ 𝔽₂²`, `G₀⁺ ∩ Z ≃ 𝔽₂` pour `n = 2ᵉ`, `e ≥ 3` » (read alike in Book IV), is right for `₂((ℤ/2ᵉ)*)`; with `Z ≃ (ℤ/n)*/±1`, cyclic of order `2^{e−2}`, `₂Z ≃ 𝔽₂`: the slip of p. 154 (79.156) again, not counted. |
| 79.155 | 152–153 | (67)–(68): oriented faces and edges have a type in `π⃗`, compatible with incidence (cartesian squares) | | — | not formalised | |
| 79.156 | 153–155 | `1 → G⁺_{0s₀} → G_{s₀} → (ℤ/n)* → 1`; `G_{s₀}` transitive on `Et_F(s₀)`, stabiliser of a neighbour `{1, τ_∞}`; `T` the stabiliser of the `Z`-orbit `D₀`: `T ∩ G₀⁺ = 1`, `T ≃ (ℤ/n)*`, `G_{s₀} ≃ G⁺_{0s₀} ⋊ T` (glosses « unipotents », « Borel ») | | — | not formalised | The page writes « `Z ≃ (ℤ/n)*` » in a sentence saying that `Z` acts freely on `S`: the group meant is `Z ≃ (ℤ/n)*/±1` (and `T ≃ (ℤ/n)*`); [errata](errata.md). The stabiliser of `(s₀, t₀)` is « de « déterminant » égal à −1 » (facsimile, #273, as Book IV; our former reading « dit « diédral », égal à ±1 »), in agreement with `χ(τ_∞) = −1` of p. 156; « contenu dans `G₀⁺` » is then a slip for `G₀` ([errata](errata.md)). The `Z`-orbit `D₀` is a « voyage » (p. 154, facsimile). |
| 79.157 | 155 | (78): if one element of a `Z`-orbit `D` is a neighbour of `s₀`, all are, and `t ↦ τ_A({s₀, t})` is a bijection `D → π` | | — | not formalised | |
| 79.158 | 156 | **Remarque**: this decomposition is « formelle » from T1–T4 and T8, without the arithmetic axioms T5–T7 | | — | not formalised | |
| 79.159 | 156–158 | `Z ⊂ Centr(G₀)` given in advance with: for each `λ` an `f` centralising `Z` with `{s, t} ∈ A₀ ⟺ {f⁻¹s, f⁻¹λt} ∈ A₀`; `π` a torsor (except the octahedron); `1 → G₀ → G → Z → 1`, `χ'` is `λ²` on `Z` | | — | not formalised | The margin of p. 157, « cette condition implique que `Z` est commutatif », is the margin of p. 247 in an earlier form; it is `IsHomothetyGroup.comm` there (79.216). |
| 79.160 | 159–161 | (GH 1) graph with homotheties `(S, A₀, Z)`: a) `A_λ` well defined, b) isomorphic to `A₀`, c) by an isomorphism commuting with `Z`; `π`, `T_λ`; equivalence; « multigraphe à homothéties » | | — | not formalised | Definitions. |
| 79.161 | 161–162 | strict automorphisms `G`, `G₀`: `1 → G₀ → G → Z/𝔷 → 1`, `𝔷` the `λ` changing no star (trivial if a vertex is determined by its star); the set of stars does not depend on `Aᵢ` | | `star_twistGraph` | partial | The last clause is `star_twistGraph`. |
| 79.162 | 162–163 | regular graph (`G₀` transitive on oriented edges): `Z` acts freely, the `Aᵢ` pairwise disjoint, a type map `A → π` | | `homothety_fixed` | partial | Freeness in the coset graph: a `λ ≠ 1` commuting with `H` has no fixed point (`homothety_fixed`). |
| 79.163 | 163–164 | « prépolyédral » (its triangles make a 2-polyhedron); canonical generators `τ₀, τ₁, τ_∞` of `G₀` for a repère, `ρ₀` of order `n`, `G_{0s₀} = Ũ = ⟨τ₁, τ_∞⟩ ≃ 𝐃ₙ`; (21) `ρ_∞ = τ₁τ₀` | | — | not formalised | |
| 79.164 | 165–169 | (26) translation of a) `S` homogeneous under `G₀` with origin, b) `G ⊃ G₀` normal acting on `S`, c) `Z` central: `(G₀, Ũ)`, `B' = G_{s₀}`, the square `Ũ ⊂ G₀`, `B' ⊂ G` cartesian and cocartesian; `1 → Ũ → B' → Z' → 1` and an action of `B'` on `G₀` | | — | not formalised | Classical; `G` is `(G₀ ⋊ B')/Ũ` (reading). |
| 79.165 | 169–171 | `Z` in the commutant `N_{G₀}(Ũ)/Ũ` ↔ `Ũ ◁ B̃'' ⊂ N_{G₀}(Ũ)`, `B̃'' = {g ∣ gs₀ ∈ Zs₀}`; `Z` central in `G` ⟺ `B'` normalises `B̃''` and acts trivially on `Z` | | — | not formalised | |
| 79.166 | 171–173 | (50) the summary a)–c); recover `G`, `S ≃ G₀/Ũ ≃ G/B'`, `Z` as the image of `φ(g) = gψ(g)⁻¹`, a homomorphism trivial on `Ũ` (multiplicativity from `Z` commutative); margin p. 172: forgotten conditions on `θ`; NB p. 173: a unique homomorphism | | — | not formalised | The check of p. 173 is written « pour `g, g' ∈ B'` », for `B̃''` (reading). |
| 79.167 | 174–175 | the case of regular 2-polyhedra: `G₀` a quotient of `𝔊_{∞,3}`, with `(τ₁τ₀)³` under « `ρ_∞` » | | — | not formalised | The relation is `(τ₁τ₀)³` (facsimile, #273, as Book IV: the subscript is a small « o »), `ρ_∞ = τ₁τ₀` as in (21) of p. 164. Our former reading `(τ₁τ_∞)³` was the source of an errata line, withdrawn. |
| 79.168 | 175–176 | `Ũ ≃ 𝐃ₙ`; `B' ⊂ Aut(G₀ ⊃ B̃'' ⊃ Ũ)` containing the image of `B̃''`, trivial on `Z`; an isomorphism `Z' ≃ Z` making `Z → Z'` the squaring | | — | not formalised | |
| 79.169 | 176–177 | GH 1 depends only on the image of `f` in `G/G₀`; rewritten with `s = us₀`, `t = vs₀`, `t₀ = ρs₀` as a condition on cosets (62); « Donc la question à vérifier s'écrit » (unfinished) | | — | not formalised | Unfinished; § X opens on the next page. |

## 5. Divergences and doubts

1. **Two transcriptions.** p. 142 (the orders of `Z'_n`) and pp. 113–114 (the question)
   agree in both; pp. 132–135 (« précongruentielles »), 149, 154 and 175 were settled on the
   facsimile (#273): [review/transcriptions.md](review/transcriptions.md).
2. **False as written, Lean.** The orders of `Z'_9`, `Z'_18` (and, doubtful reading, `Z'_15`,
   `Z'_30`) on p. 142 (79.145): a passing list, the arguments do not use these values.
3. **Slips, by hand.** p. 108 (`P₀` for `G₀⁺`), p. 154 (`Z ≃ (ℤ/n)*` for `(ℤ/n)*/±1`, and
   « contenu dans `G₀⁺` » for `G₀`): [errata](errata.md). The former line of p. 175
   (`(τ₁τ_∞)³`) rested on our old reading and is withdrawn (facsimile, #273).
4. **His question answered.** p. 113 (79.116): an orientable example exists (`page113_torus`).
5. **What is ours.** Wilson's operator, the hemi-icosahedron, the torus `{3,6}_(3,0)` and the
   names Borel, coset graph are the reading's or the edition's, not the page's.
