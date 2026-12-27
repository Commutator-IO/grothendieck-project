# Chapter 2 — Teichmüller groupoids and special configurations (folder 148)

Folder 148, 71 pages, « Teichmüller (1983) »; p. 1 is dated 29.11.83, p. 40 « Oct. 1983 ». Page numbers
are the archivists'. Lean: `Grothendieck/Combinatorics/Folder148.lean` (GAP #39, #67, #93),
`Grothendieck/Combinatorics/Folder148Chart.lean` (GAP #39, #67),
`Grothendieck/Combinatorics/Folder148Elliptic.lean` (GAP #595). A machine reading, not checked by a
person. [Back to the register](README.md).

## 1. What the chapter does

The folder is a bundle of separate sheets: Teichmüller groups of surfaces whose boundary circles have a
toric structure (pp. 1–3); the two elliptic curves with extra automorphisms and their
decompositions (pp. 4–14); maps attached to four points and to elliptic curves (pp. 17–27); special
systems of five points on the sphere (pp. 30–38); the definition of the topological Teichmüller
groupoids, their graphs, and the elementary operations of marking, cutting and gluing (pp. 40–64,
69–70); the cutting of a triangulated map into trousers (pp. 65–71).

Mathlib has finite permutation groups, the circle `AddCircle`, its homotopy and fundamental group,
and spaces of continuous maps with the compact-open topology. It has no mapping class groups, no
classification of surfaces, no moduli of pointed curves.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| structure torique sur `T_i` | torsor under the unit circle `𝕌` | — |
| `T(X)`, `S_*T(X)`, `SRT(X)` | mapping class group; with a marked point on each boundary circle; with rotations of the boundary | — |
| courbe anharmonique de type carré, hexagonal | elliptic curve with `j = 1728`, `j = 0` | `𝕋 × 𝕋` with `Folder148.rotFour`, `Folder148.rotSix` |
| décomposition cellulaire | cellular map | permutations of `Folder148.Dart n m`; cells are orbits |
| structure « spéciale » sur cinq points | five points whose configuration has an automorphism | the list `Folder148Chart.orders` |
| `Σ̃ = ∂X ⊔ Σ`; cercles de raccord, de découpage | boundary circles, cutting curves | — |
| `R`, sommets de rigidification (de marquage) | marked points on the circles | `Folder148.Marking r`, lifted to `ℝ` |
| graphe bipondéré | graph with legs, genera and edge weights | — |
| `R_a`, torseur sous `ℤ/r(a)` | cyclically ordered set of marked points | `ZMod r`, by `Marking.pt` |
| recollement | gluing along an orientation-reversing homeomorphism | `Folder148.circleGluings` |
| pantalon | pair of pants | — |

One letter for several uses. `S` is the set of the vertices of a graph on pp. 46–64, a torsor on pp. 4–14 and the
set of marked points on p. 70. `ℝ^I` on pp. 1–3 is a group of rotations of the boundary, `R` on p. 45 a finite
set. The number of an operation is not the same on pp. 40, 41, 53–58 and 60; the table follows p. 60.

## 3. Results, in the order of the pages

### I. Teichmüller groups with toric structure (pp. 1–3) — 148.1 to 148.7

Dated 29 November 1983 in the margin. For a compact oriented surface `X` whose boundary circles are
torsors under the unit circle `𝕌`, the group `SRT(X)` of isotopy classes that keep the toric
structures. Nothing is in Lean; the extensions of p. 1 need the mapping class group of a surface with
boundary.

### II. The two exceptional elliptic curves (pp. 4–14) — 148.8 to 148.18

His pages 1 to 6. The Lean (`Folder148Elliptic.lean`) works on the torus `(ℝ/ℤ)²` with the
automorphism `i` or `ω = −ζ̄`, and takes a cell decomposition as a pair of permutations of the
oriented edges, the cells being the orbits. The fixed points are *proved*; the numbers of cells are
proved for this model, whose identification with the decompositions of the topological torus is a
definition, so these rows are *partial*.

### III. Maps attached to `M_{0,4}` and `M_{1,1}` (pp. 17–27) — 148.19 to 148.29

Listing paper covered with sketches; numbers in overwritten ink. Nothing is in Lean, apart from
`Folder140_2Klein.lean` (GAP, folder 140-2) on the four-group.

### IV. Five points on a sphere (pp. 30–38) — 148.30 to 148.50

`Folder148Chart.lean` checks the arithmetic of the chart of p. 30 and of the tally of p. 32 from the
orders of the groups and the numbers written on the page; the structures are not defined there. The
classification of pp. 33–35 is not in Lean. The parameters of pp. 36–38 are, for any field.

### V. The Teichmüller groupoids and their graphs (pp. 40–54) — 148.51 to 148.63

His pages 1 to 11, with the listing sheets that prepare them (pp. 40–42) and a later start on the same
definitions (pp. 69–70). An object of `S_*TD^±_top` is a compact oriented surface with cutting circles and
marked points, an arrow an isotopy class. The graphs are those of folder 147 with a weight on the
edges, but `WeightedGraph` is not attached to these pages.

### VI. Marking, cutting, gluing (pp. 55–64) — 148.64 to 148.71

His pages 12 to 21. `Folder148.lean` proves the point on which the gluing rests: the
orientation-reversing homeomorphisms between two circles with `r ≥ 1` marked points which realise a
given anti-isomorphism of torsors form a contractible space. That is a statement about circles; the
page asserts uniqueness for the glued surface, so the rows are *partial*.

### VII. Trousers and triangulated maps (pp. 66–71) — 148.72 to 148.78

A sheet of sketches with a system of three equations. `Folder148Elliptic.lean` has its solution.

### Outside the count

The blank pages 5, 7, 9, 11, 13, 15, 21 and 29; the pages of drawings without a statement 20, 31, 67, 68 and
71; the title leaves pp. 16, 28, 39 and 65; the isolated counts of cells of pp. 26 (6, 9, 2) and 27 (4, 6, 2)
and the unread sentence of p. 23 on the maps of type (1, 1); the table of p. 24 (types of pieces by modular dimension); the struck
parametrisation of p. 34 and the struck lines of p. 44; the programme of p. 32; the lists of operations of
pp. 40, 41 and 60 and the list of the « douze avatars » of p. 42, which are plans and definitions; the three
inequalities of p. 40; the objects and arrows of the groupoids on pp. 43, 45, 46 and 70, definitions; the
question of p. 62 and the restarts of pp. 61–63.

## 4. Status table

Lean names are given from `Folder148` on, inside the namespace `Grothendieck`. « — » in the column
« Assumes »: nothing beyond the statement and section 2.

| No. | Page | Statement | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 148.1 | 1 | `SRT(X)` has a filtration in three steps, of quotients `S_*T^!(X)`, `𝕌^I`, `𝔖_I`, with `I = π₀(∂X)` | `X` connected for the last quotient (the reading) | — | not formalised | Mapping class groups are not in Mathlib. The page says « dévissage ». |
| 148.2 | 1 | `SRT^!(X) = ℝ^I · S_*T^!(X)`, a subgroup `ℝ^I ⊃ ℤ^I` being defined canonically | — | — | not formalised | Mapping class groups are not in Mathlib. For a disc or an annulus `ℤ^I` does not embed in `S_*T^!(X)` (the reading). |
| 148.3 | 1 | (*): `SUT(X) = SRT(X)/ℤ^I` is an extension of `T(X)` by `𝕌^I`; NB: `SUT(X) ≃ T(X) ×_{𝔖_I} Aut((T_i))` | — | — | not formalised | Mapping class groups are not in Mathlib. |
| 148.4 | 1–2 | A marking `s ∈ ∏ T_i` defines a splitting `φ_s` of (*), and `S_*T(X, s)` is the inverse image of `φ_s(T(X))` in `SRT(X)` | — | — | not formalised | Mapping class groups are not in Mathlib. P. 1 has the product form `S_*T(X, s) ∧ ℝ^I ≃ SRT(X)`, an exponent of `T` being struck: a product of subgroups, in which `ℝ^I` is central for the pure parts only (the reading). |
| 148.5 | 2 | For `s′ = u·s`: `φ_{s′} = int(u) ∘ φ_s`, and `S_*T(X, s′) = int(ũ) S_*T(X, s)` for a lift `ũ ∈ ℝ^I` of `u` | — | — | not formalised | Mapping class groups are not in Mathlib. |
| 148.6 | 2 | `∏ T_i`, a torsor under `𝕌^I`, is realised, « not faithfully it is true », as a set of splittings of (*), by the inner automorphisms of `𝕌^I` | — | — | not formalised | Mapping class groups are not in Mathlib. Read again on 27 December 2026: « (pas fidèlement il est vrai) »; the page knows that `s ↦ φ_s` is not injective. |
| 148.7 | 3 | For a multimarking, `n_i` points on each `T_i`, `S_*T(X, s) = S_*T(X, s⁰) · ∏ (1/n_i)ℤ_i` in `SRT(X)`, containing `ℤ^I` | — | — | not formalised | Mapping class groups are not in Mathlib. One must keep in `S_*T(X, s⁰)` the elements whose permutation respects `i ↦ n_i` (the reading). |
| 148.8 | 4 | The anharmonic curves of square type are equivalent to the oriented combinatorial squares, torsors `S` under `ℤ/4 ≃ μ₄(ℂ)`, by `S ↦ (ℂ/ℤ[i]) ∧ S = V_S/Γ_S` | — | — | not formalised | Twisting an elliptic curve by a torsor is not in Mathlib in this form. |
| 148.9 | 4–6 | Of the three elements of order 2 of `X_S`, one, `η_S`, is fixed by `μ₄`, and the two others are exchanged by `i` | — | `Folder148.square_torsion_fixed` | proved | On `(ℤ/2)²`, the points of order 2 in the basis `1, i`. |
| 148.10 | 6 | The points of `X_S` fixed by `i` are `e` and `η_S` | — | `Folder148.square_fixed` | proved | The exponent « i-fix » is uncertain, the definition beside it is clear. |
| 148.11 | 6 | `X_S` has a decomposition with one vertex, two edges, one face; its inverse image by multiplication by 2 has 4 vertices, 8 edges, 4 faces | — | `Folder148.square_cells` | partial | The numbers, in the combinatorial model. |
| 148.12 | 6 | `X_S/±1` is a sphere divided into two square faces along an equator with four edges | — | `Folder148.square_quotient_cells`, `Folder148.square_quotient` | partial | The numbers 4, 4, 2 only; that the two faces meet along one equator, and that the quotient is a sphere, are not stated. |
| 148.13 | 8 | The curves of hexagonal type are equivalent to the oriented hexagons, torsors under `ℤ/6 ≃ μ₆(ℂ)`, by `S ↦ (ℂ/ℤ[ζ]) ∧ S = V_S/Γ_S` | — | — | not formalised | As 148.8. The page calls the lattice `V_S` once. |
| 148.14 | 10 | `ℤ/6` acts transitively on the elements of order 2, `±1` trivially: they form a torsor under `ℤ/3` | — | `Folder148.hexagon_torsor` | proved |  |
| 148.15 | 10 | That torsor is `S/±1`, by sending `s` to the image of the middle of `[0, s]` | — | — | ready | One line: the middles of `[0, s]` and `[0, −s]` differ by `s`. |
| 148.16 | 10–12 | `ℤ/3` has three fixed points on `X_S`, the origin and two opposite points of order 3; `ℤ/6` has only the origin | — | `Folder148.hexagon_fixed_sq`, `Folder148.hexagon_fixed` | proved | The descriptions as barycentres of the six triangles and as inscribed triangles are not in the statement. |
| 148.17 | 12 | `X_S` has a decomposition with one vertex, three edges (the diagonals of the hexagon, or the points of order 2) and two triangles, one around each fixed point of `ζ` other than `e` | — | `Folder148.hexagon_cells` | partial | The numbers, in the model. |
| 148.18 | 14 | The doubled decomposition has 4 vertices, 12 edges and 8 triangles; its quotient by `±1` has 4 vertices and 6 edges which join them two by two: the oriented tetrahedron, with a fixed vertex, of automorphism group `ℤ/3` | — | `Folder148.hexagon_cells`, `Folder148.hexagon_quotient_cells`, `Folder148.hexagon_quotient`, `Folder148.tetrahedron_adjacent`, `Folder148.tetrahedronStabilizer_equiv` | partial | All the combinatorics is there; the topological identification is not. |
| 148.19 | 17 | A subdivision of the tetrahedron with `4 + 6 + 12 = 22` vertices, 48 edges and `4·7 = 28` faces (24 triangles, 4 hexagons) | — | — | ready | A finite count. Read again on 27 December 2026: « s₁ = 12 + 4·9 = 48 », the 9 and the 48 written over other figures, as Euler's formula needs. The page calls it « barycentrique », the drawing is another subdivision (the reading). |
| 148.20 | 17 | Four points `I` on the sphere carry 3 square structures, 2 tetrahedral ones, 6 « bipantalonniques » and 6 « pantaloniques » ones | — | — | ready | A count for a set of four elements, once the last two types are defined: « ajustées » = a square and a codiagonal, or a frame of `J`; « de guingois » = a square and an orientation of `I`. |
| 148.21 | 17 | Four types of elementary paths between these base points, in numbers `2·3·4`, `2·2·3`, `2·2·3`, `2·2·3`, and two (or three) composite ones | — | — | not formalised | The paths are drawn, not defined. Read again on 27 December 2026: a) quarter twist, b) sixth of a turn, c) pole to hole, d) pole to equator, each « et inv. »; e) hole to hole, f) half twist, g) full twist. |
| 148.22 | 18 | The barycentric subdivision of the tetrahedron contains those of the three square maps attached to it | — | — | ready | « Associées » squares: one for each pair of opposite edges. |
| 148.23 | 19 | `0 → V(J) → 𝔖_I → 𝔖_J → 1`, `J` the set of the three partitions of `I` into pairs | `card I = 4` | `Folder140_2AffinePlane.toThree_surjective`, `Folder140_2AffinePlane.mem_ker_toThree` | proved | For `I = {0, 1, 2, 3}`; the kernel is `InV` of `Folder140_2Klein.lean`. |
| 148.24 | 19 | `ω_I ≃ ω_J`: the orientations of `I` and of `J` correspond; tetrahedron with a diagonal ↔ square with a codiagonal, `ω_I × J ≃ J × ω_I` | `card I = 4` | — | ready | `𝔖₄ → 𝔖₃` respects the signature. |
| 148.25 | 19 | Diagram: `T_{0,4}`, extension of `𝔖₄` by `T^!_{0,4} ≃ π_{0,3}`, its quotient `T′_{0,4}`, extension of `𝔖₃`, and `T_{1,1} ≃ SL₂(ℤ)`, extension of `𝔖̃₃` by a subgroup `≃ π_{0,3}` | — | `Folder148FourPoints.kerToPermEquiv`, `Folder148FourPoints.toPerm_surjective`, `Folder148FourPoints.kerToPGLEquiv`, `Folder148FourPoints.square` | partial | For the group `Aut(Π_{1,1})/Π_{0,4}` in place of `T_{0,4}` and `PGL(2, ℤ)` in place of `T′_{0,4}`, with the elements which reverse the orientation: the first two rows and their square. The last row is not formalised: « 𝔖̃₃ ≃ SL₂(ℤ/4ℤ)/— » does not name the subgroup; the quotient must have order 12, and `SL₂(ℤ/4)/±1` has order 24 (the reading). |
| 148.26 | 22 | 4 hexagons and 4 vertices give 8 triangles, 4 vertices of order 6 and 12 edges; for the square curve 4 squares, 8 edges, 4 vertices | — | `Folder148.hexagon_cells`, `Folder148.square_cells` | partial | The numbers of the two doubled decompositions; the four hexagons are struck. |
| 148.27 | 23 | For four points of type `(0, 4)` there are 17 canonical maps, 2 tetrahedral, 3 square, 6 « assemblages de T droits » and 6 « gauches » | — | — | ready | A count for a set of four elements, once the maps are defined. Read again on 27 December 2026: the page corrects 14 into 17; « (14 = 3×4 + 2) » is left from the first count. |
| 148.28 | 25 | Connected cellular maps with vertices of order 3 or 1 ↔ oriented triangulated maps, coverings of `ℙ¹` ramified only at `0, 1, ∞`; `σ_i² = (σ₀σ₂)² = (σ₀σ₁)³ = 1` | — | — | suspect | « Revêtements » is clear and not struck (read again on 27 December 2026). As written the two equivalences do not hold: the maps not oriented are the sets with an action of `PGL₂(ℤ)`, and only the oriented ones are coverings, those with indices dividing 3 and 2 over two of the points (the reading). The page then writes « ℝ-courbes algébriques » and « σ₀, σ₁, σ₂ ss pts fixes ». |
| 148.29 | 26 | Doublings: `(10, 16, 4)` gives `(16, 32, 8)` and `(6, 8, 4)` gives `(8, 16, 8)`, in vertices, edges, faces, for coverings ramified at 4 vertices | — | — | ready | `V′ = 2V − 4`, `E′ = 2E`, `F′ = 2F`; the covering itself is not named on the page. |
| 148.30 | 30 | The nine types of special structures on five points, with their groups `G = Aut⁺`: `𝔻₅, 𝔖₃, ℤ/4`; `ℤ/2, ℤ/2, 1`; `ℤ/2, 1, ℤ/2`, and `120/card G` structures of each type | — | `Folder148Chart.orders`, `Folder148Chart.counts_eq` | partial | The orders of the groups are a list given in Lean; neither the structures nor the groups are defined. |
| 148.31 | 30 | The numbers: `12 + 20 + 30 = 62`, `60 + 60 + 120 = 240`, `60 + 120 + 60 = 240`, in all 542 | — | `Folder148Chart.vertices` | proved | Arithmetic. |
| 148.32 | 30 | NB: all these structures except `I₄` are real, i.e. have an anti-automorphism | — | — | not formalised | The groups `G̃` are listed on the page. An edition computation exists (`computations/148-m05-special-structures`). |
| 148.33 | 30 | `τ⁰_r = tw_{1/6} : II₁(J, E) → II₁(u_ω(r))` with `u_ω = ω × (−1)` on `J × E` | `card J = 3`, `card E = 2` | — | not formalised | The sign was read a second time on the facsimile. The definition of the structure `II₁` is by a drawing. |
| 148.34 | 32 | The tally of the arrows, `180 + 420 + 1020 = 1620 = 5·60 + 11·120`, in 14 types | — | `Folder148Chart.arrows_eq` | proved | Arithmetic; the numbers of the types are those of the page. `5·60 + 11·120` is not stated in Lean. |
| 148.35 | 32 | Each type of arrows is counted twice, by its sources and by its targets | — | — | ready | The equalities of products hold; « 3 × 40 » in the line of `γ^{1′}_r` is a slip (errata). For some types the ends of the arrows drawn do not agree with the factors. |
| 148.36 | 33 | Special systems: if `(Σ, K)`, `card K = 5`, has an automorphism `g` of maximal order `ν > 1`, then `K = K^g ⊔` orbits of order `ν`, and `2 ≤ ν ≤ 5` | `k` algebraically closed of characteristic 0 | — | ready | An element of finite order of `PGL₂(k)` has two fixed points and acts freely elsewhere. |
| 148.37 | 33 | (1) `ν = 5`: `K` is an orbit, one case up to isomorphism, group `𝔻₅`; (2) `ν = 4`: `K = {P} ⊔ μ₄`, group `ℤ/4`, equivalent to the oriented squares; (3) `ν = 3`: `K = J ⊔ {two poles}`, group `𝔻₃`, equivalent to the sets with 3 elements | — | — | ready | GAP has the finite subgroups of the projective line in `Folder71Hurwitz.lean` (folder 71), not this classification. |
| 148.38 | 34 | (4) `ν = 2`: `K^g = {P}`, and `K ∖ {P}` is a union of two orbits: a family with one parameter | — | — | ready | The explicit parameter of p. 34 is struck; see 148.43. |
| 148.39 | 34 | If `K ∖ {P}` is tetrahedral, `P` is one of the 6 vertices of the associated octahedron | `ν = 2` | — | ready | The fixed points of the three involutions of the four-group. |
| 148.40 | 34 | An antiautomorphism `σ` of `Σ` which stabilises `K` has a fixed point in `K`, since its order is even, and is of order 2 | `k = ℂ` | — | suspect | False (the reading): `σ(z) = ζ₅/z̄` stabilises `μ₅`, has order 10 and no fixed point. An odd power of `σ` is a real structure, which is what the sequel uses. The page is clear (read again on 27 December 2026). |
| 148.41 | 34–35 | The real structures `σ` with `σ(K) = K` have `card K^σ = 5, 3` or `1`; each case has real dimension 2, and they contain the pentagonal, the bitetrahedral and the pyramidal case | `k = ℂ` | — | not formalised | The three values are immediate by parity; the dimensions concern moduli. The second member of `M^!_{0,5} ≃ Sym^*_2(M_{0,3})` is uncertain. |
| 148.42 | 35 | The strata of `M̂_{0,5}` of modular dimension 2, 1, 0 are 1, 10, 15 in number, with 12, `60 + 120`, 60 special realisations; 30 pyramidal and 20 bitetrahedral structures | — | `Folder147.card_pairs`, `Folder147.card_edgeFinset_pairGraph`, `Folder148Chart.vertices` | partial | The numbers 10 and 15 come from folder 147, p. 65, on pairs of labels; the others are those of 148.30 and 148.31. |
| 148.43 | 37 | A system with an involution, one of whose fixed points is marked, is a line `L₁` and a pair `{ξ, η}` of distinct points of `L₂^* = (L₁^{⊗2})^*`; it is given by `e = ξη` and `ξ + η`, with `(ξ + η)² − 4ξη ≠ 0` | — | — | ready | P. 37 comes before p. 36: the two faces of one leaf, inverted by the archivists' order (checked by Michel Hua, as the transcription notes). |
| 148.44 | 36 | `λ = (ξ + η)²/ξη = ξ/η + η/ξ + 2`, and the condition is `λ ≠ 4` | `ξ, η ≠ 0` | `Folder148.lambda_eq`, `Folder148.lambda_ne_four_iff` | proved | For any field. |
| 148.45 | 36 | `λ` determines the situation up to a non-unique isomorphism | — | `Folder148.lambda_eq_iff` | proved | In coordinates: the isomorphisms are the `c ≠ 0` acting by `c²` on `L₂`, over an algebraically closed field. |
| 148.46 | 36 | With `ξ₀η₀ = 1` and `μ = ξ₀ + η₀`: `ξ₀`, `η₀` are the solutions of `z² − μz + 1 = 0`, distinct iff `μ ≠ ±2` | — | `Folder148.mu_roots` | proved |  |
| 148.47 | 36 | `I` is the set of the solutions of `z⁴ − μz² + 1 = 0` | — | `Folder148.marked_points` | proved | As `z² = ξ₀` or `z² = η₀`. |
| 148.48 | 36 | `I = {±√(½(μ ± √(μ² − 4)))} = {±√(μ′ ± √(μ′² − 1))}` with `μ′ = μ/2` | — | — | ready | The quadratic formula twice. |
| 148.49 | 38 | Changing `e₁` into `ζe₁`, `ζ⁴ = 1`, changes `μ` into `ζ²μ`, that is `μ` or `−μ` | — | `Folder148.mu_change` | proved |  |
| 148.50 | 38 | The modular multiplicity of the rigidified structures is `ℙ¹ ∖ {0, ±2, ∞}`; it maps to `M_{0,5}` | — | — | suspect | The conditions of p. 36 exclude `±2` and `∞` only; at `μ = 0` the points are distinct and `K` is the pyramidal configuration (the reading). The 0 is clear on the page (read again on 27 December 2026) and has no reason given; he may mean to leave out the square case. |
| 148.51 | 40 | The twist functor `τ_r`, `r ∈ ℚ`, of a marked cutting circle is defined from operations 4) and 5), and `τ_r = id` for `r ∈ ℤ`; the isomorphism of twist is a new structure | — | — | not formalised | Mapping class groups are not in Mathlib. Read again on 27 December 2026: « Le foncteur-twist … Mais l'isom de twist … est une nouvelle structure »: the page separates the functor, which is the identity for `r ∈ ℤ`, from the isomorphism, a power of the Dehn twist (the reading). |
| 148.52 | 43 | The signature `T^±_top → [±1]` has fibre `T^+_top` | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. His margin (flagged) restricts it to connected surfaces. |
| 148.53 | 45–46 | `π₀(S_*TD_top) → π₀(S_*TD^±_top)` is bijective, and is described by the bipondered graphs | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. |
| 148.54 | 46 | A bipondered graph is an ordinary graph, without free edges, with a finite set `A_ℓ` of free edges and a map `A_ℓ → S` | — | — | ready | The definition `Folder147.WeightedGraph.ofLegs` is one direction, without the weights of the edges. |
| 148.55 | 47 | The functor `Γ : S_*TD^±_top → (Gra bipond)` is bijective on `π₀` and surjective on the `π₁` | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. « 0-isomorphisme » is uncertain. |
| 148.56 | 48 | `X` is connected iff its graph is; `π₀(X) ≃ π₀(Γ)` | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. |
| 148.57 | 48 | (margin) The genus of a component is `g = ∑ g_s + rk H¹(Γ)` | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. The same formula defines `totalGenus` in folder 147 (147.6). The margin is hard to read. |
| 148.58 | 48 | The connected objects without cutting circles are classified by `(g, ν)` | `R = ∅` | — | not formalised | The classification of surfaces with boundary is not in Mathlib. |
| 148.59 | 49 | The orderings `u_ω : ω(a) → Circ(R_a)` with `u_{ω′} = u_ω^{-1}` are the same as torsors `R_a` under `ℤ/r(a) ∧ ω(a)` | `r(a) ≥ 1` | — | ready | For `r(a) = 0`, `R_a` is empty and is not a torsor (the reading); p. 60 takes care of it. |
| 148.60 | 50 | The data `(R_a, u)` are equivalent to a set of flags `R⃗` with an action of `D_∞ = ⟨σ₀, σ₁⟩` and a map `R⃗ → A⃗` compatible with `D_∞ → {±1}`, with an orientation on the free edges | — | — | ready | Stated as more convenient, not proved; a polygon is its set of flags. |
| 148.61 | 51–53 | The operation of erasing markings `R′ ⊂ R` commutes with the functor to the graphs with flags, where it removes a part `R⃗′` stable under `D_∞` | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. |
| 148.62 | 53 | Erasing cutting circles `Σ′` contracts the corresponding edges of the graph, a morphism « de généralisation » | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. On graphs the contraction is `Folder147.WeightedGraph.contract`; how the weights follow is left open on the page. |
| 148.63 | 54 | Filling holes `A′_ℓ` removes the free edges; the weights of the vertices do not change | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. |
| 148.64 | 55 | An over-marking, `r′(b)` new points on each interval `b` of `Σ^+ ∖ R`, gives an object defined up to a unique isomorphism, with a part `R′ ⊂ R₁` whose erasing gives back `(X, Σ, R)` | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. « À isom. unique près » is in the interline. |
| 148.65 | 56 | The uniform partial erasing is a restriction of the torsor `R_a` from `ℤ_a/r` to `ℤ_a/r′`, `r′ ∣ r`; the uniform over-marking an extension from `ℤ_a/r` to `ℤ_a/dr` | — | — | ready | The restriction is to the subgroup of order `r′`, the extension along `ℤ/r → ℤ/dr` (the reading). |
| 148.66 | 57 | Cutting along `Σ′` replaces an edge of the graph by two free edges; it can be reversed up to a finite ambiguity when the circles are marked | — | — | not formalised | Surfaces with their isotopy classes of homeomorphisms are not in Mathlib. Several words are not read. |
| 148.67 | 58–59 | Gluing `C_a` to `C_{a′}`, `r(a) = r(a′) ≥ 1`, is well determined, up to a unique isomorphism, by an anti-isomorphism of the torsors `R_a`, `R_{a′}` under `ℤ/r` | — | `Folder148.contractibleSpace_circleGluings`, `Folder148.isPathConnected_gluings`, `Folder148.gluings_nonempty`, `Folder148.exists_antiIso`, `Folder148.gluingsHomeomorph`, `Folder148.antiIso_eq` | partial | Lean has the circles: the gluing maps for a given anti-isomorphism form a non-empty contractible space, and each gluing map defines one. The surface and the groupoid are not formalised. The Lean tags say pp. 55–58; the statement is on pp. 58–59. |
| 148.68 | 59 | For the gluing to be well determined the circles must be marked, `A′ ⊂ A^+` | — | `Folder148.circleReversingHomotopyEquiv`, `Folder148.circleReversing_fundamentalGroup` | partial | Without marked points the space of gluing maps has the homotopy type of a circle, of fundamental group `ℤ`. That the generator gives the Dehn twist is not formalised. The Lean tags say p. 49. |
| 148.69 | 60 | The partial uniform erasing of exponent `d_a = r_a/r′_a` has `d_a` choices | `r′_a ∣ r_a`, `d_a > 1` | — | ready | The orbits of the subgroup of order `r′_a` in a torsor under `ℤ/r_a`. |
| 148.70 | 61 | « Petit théorème de dévissage »: `S_*TD^±_top`, with its functors and the operations 1° to 7° except 4° and 5°, is reconstituted from the groupoids `S_1T^±_{g,ν}`, `T^±_{g,ν}` and the functors between them | — | — | gap | « Il faudrait expliciter »: wished for, without proof; the margin says that it does not quite suffice for all the operations. The index of `S` is doubtful. |
| 148.71 | 64 | One must be able to determine models of the groupoids `Π₁(X, R)` and their dependence on `(X, R)` | — | — | gap | « On doit pouvoir »; the end of p. 63 is illegible in part, and the sentence ends in dots. |
| 148.72 | 66 | A trouser subdivided in the standard way, with set of holes `J`, corresponds to a « triangle pondéré » `π : J → ℕ` | `card J = 3` | — | not formalised | The subdivided surface is not in Lean; the formula of `π(j)` is garbled on the page (errata). |
| 148.73 | 66 | `β + γ = α′`, `γ + α = β′`, `α + β = γ′` give `α = (β′ + γ′ − α′)/2`, and so on | — | `Folder148.existsUnique_nat_iff` | partial | Existence and uniqueness in `ℕ`, under the parity and triangle conditions; the formulas themselves are not stated. |
| 148.74 | 66 | NB: `α′, β′, γ′` are possible iff `α′ + β′ + γ′` is even | — | `Folder148.exists_int_iff`, `Folder148.existsUnique_nat_iff` | partial | Right for integers. For numbers of edges, in `ℕ`, the triangle inequalities are needed too, and Lean proves it. Not entered as refuted: the NB does not say which solutions are meant. |
| 148.75 | 66 | The map on the sphere has 3 vertices, of orders `α′, β′, γ′`, `α + β + γ` edges, and `α + β + γ − 1` faces, 2 of them triangles | `α, β, γ ≥ 1` | `Folder148.faces_count` | partial | The numbers of faces and Euler's formula; the map is not constructed. |
| 148.76 | 66 | The number of bigons is `(α − 1) + (β − 1) + (γ − 1) = α + β + γ − 2` | — | `Folder148.bigons_count_fails`, `Folder148.faces_count` | corrected | The sum is `α + β + γ − 3`, which is what the total of the next line needs. Read on the facsimile (GAP #595). |
| 148.77 | 66 | Oriented maps cut into trousers in the standard way ↔ generalised « maquettes pantaloniques »: marked vertices of order 3 (and vertices not marked, of order 1), with weights on the flags such that `α_s + β_s = α_t + β_t` on each edge `st`, and an anti-isomorphism of the torsors under `ℤ/γ` | — | — | not formalised | The decompositions of maps are not in Lean. Read again on 27 December 2026: « maquette pantalonique gén. », « drapeaux de types 0, 1 », « sommets topologiques non marqués d'ordre 1 ». The block is crossed by long strokes and may be struck. |
| 148.78 | 69–70 | `π₀(T_top) ≃ π₀(T^±_top)`; the fibre of `ST^±_top → [±1]` is `ST_top`, a full subgroupoid of `STD_top` | — | — | not formalised | As 148.52 and 148.53. The line of p. 69 is not finished. |

## 5. Divergences and doubts

1. **Models.** The cells of pp. 6–14 are orbits of permutations of oriented edges. That these permutations
   describe the decompositions of the torus is a definition in Lean, so the rows on cells are *partial*,
   the rows on points *proved*.
2. **The chart of five points.** `Folder148Chart.lean` starts from the orders of the groups and the numbers of
   arrows written on the page. It proves the sums, and nothing on the structures.
3. **Gluing.** The page states that the glued surface is determined up to a unique isomorphism; Lean
   proves that the gluing maps of two circles which realise the given anti-isomorphism form a
   contractible space (148.67), and that without marked points there remains a fundamental group `ℤ`
   (148.68). The passage from the maps to the surfaces is missing.
4. **Tags.** These theorems are tagged pp. 49 and 55–58; the statements are on pp. 58–59 (D, « opérations
   de recollement »), and p. 49 only introduces the torsors `R_a`. The first header of `Folder148.lean` still
   lists as not formalised the passage to the circle and the case `r = 0`, which the second part of the
   same file proves.
5. **The number of bigons.** 148.76 is *corrected*: the number of the page was read on the facsimile (GAP
   #595) and differs from the sum it stands for by one.
6. **Readings.** Pp. 1, 2, 17, 19, 23, 25, 34, 38, 40 and 66 were read again on the facsimile on
   27 December 2026 (a machine pass, not checked by a reader; `docs/review/revision-145/148.md`); no row is
   *reading to check* any more. The margins of pp. 52 and 63 are partly illegible.
7. **What is ours.** The names mapping class group, Dehn twist, medial subdivision; the triangle
   inequalities of p. 66; the comparison of the chart of p. 30 with the census of p. 35.
