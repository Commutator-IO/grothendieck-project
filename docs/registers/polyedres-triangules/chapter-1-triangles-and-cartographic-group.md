# Chapter 1 — The triangles of a free module of rank 2, and the cartographic group (folder 79, pp. 2–37)

*2-polyèdres réguliers triangulés, et modules libres de rang 2 sur les anneaux `Λ = ℤ/nℤ` et
`Λ = ℤ`*, notes in his hand, dated by the inventory « à partir de 1980 » (p. 35 says « l'an
dernier » of a « formulaire 1981 », so at least these pages are of 1982 or later); folder 79,
pp. 2–37 of 295: the table of contents (p. 2), § I and the theorem of automorphisms with the
count (pp. 3–26), § II (pp. 26–37). Lean: `Grothendieck/Combinatorics/Folder79.lean` (before
this register) and `Grothendieck/Combinatorics/Folder79Matrices.lean` (this register).
[Back to the register](README.md).

## 1. What the chapter does

For `M` free of rank 2 over a commutative ring `Λ`, the triangles `{x, y, z}`, `x + y + z = 0`,
of vectors pairwise in basis, draw a triangulated surface: the vertices are `S_M = M*/±1`, the
edges the pairs `{ẋ, ẏ}` with `(x, y)` a basis, the faces the triangles; fixing a gauge
`e ∈ (det M)*` keeps the faces of type `x ∧ y = ±e`, the polyhedron `SP_M`. The star of a vertex
is an affine line over `Λ`, an `n`-gon for `Λ = ℤ/n`; `SL(M)/±1` is the group of direct
automorphisms (Théorème, p. 23); the count gives the tetrahedron, octahedron and icosahedron
for `n = 3, 4, 5`, a torus for `n = 6`, genus `≥ 2` after. § II identifies the triangulated
cartographic groups with `PSL(2, ℤ)` and `PGL(2, ℤ)` by explicit matrices, and reads the
automorphisms of a flag of `SP_M` as matrices.

What Mathlib has and the Lean uses: matrices, `SL(2, R)`, `ZMod n`, finite sets for counting.
What it lacks: combinatorial 2-polyhedra (maps) and their automorphism groups, the cartographic
groups and any presentation of `SL(2, ℤ)` or `PSL(2, ℤ)` by generators and relations, the order
of `SL(2, ℤ/n)` for `n` not prime (the prime case is `Matrix.card_SL_field`), the genus of a map; GAP #417 and #428 prove the order of `SL(2, ℤ/n)` with `N' = N/2` and `card M* = N/n`, and
the presentations of `PSL(2, ℤ)` and `PGL(2, ℤ)` (79.23, 79.36). The Lean therefore proves the linear
algebra on the page in coordinates (`M = R²`), the matrix identities of § II, and the counts for
small `n` by computation; the statements about polyhedra, their automorphism groups and
presentations are *partial* or *not formalised*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `M*`, `S_M = M*/±1`, `Rep(M)` | primitive (unimodular) vectors, ordered bases | `Folder79.Unimod`, `Folder79.Vtx` |
| `x ∧ y`, `(det M)*`, « jauge » `e` | determinant, its generators | `Folder79Matrices.wedge`, `Folder79.det2` |
| `P_M`, `SP_M`, `F_M`, `A_M` | the map of all types, of type `±e`; faces, edges | `Folder79.Adj` |
| `𝔊°_{3,∞}`, `𝔊_{3,∞}`, `ρ₀, ρ₁, ρ_∞`, `τ₀, τ₁, τ_∞` | oriented and non-oriented triangulated cartographic groups | — |
| `λ₀, λ₁, λ_∞`, `r₀, r₁, r_∞` | the matrices of (69), (72) | `lam0`, `lam1`, `lamInf`, `r0`, `r1`, `rInf` |
| `τ₀ʳ, τ₁ʳ, τ_∞ʳ` | automorphisms of a flag `r` | `r0`, `tau1`, `tauInf` |

## 3. Results, in the order of the pages

Rows `79.1`–`79.37`. Outside the count: the cover (p. 1, no transcription), the table of
contents (p. 2: his pagination, p. 1 of the author = p. 3 of the fonds, up to his p. 138 =
p. 270), the Lemme of p. 22 struck by a lattice of strokes, and the announcement of p. 26 that
the cases `n ≤ 6` will be taken up again.

**§ I (pp. 3–20).** The linear algebra is proved over any commutative ring: `x ∧ y = y ∧ z =
z ∧ x` for a triangle (`page3_wedge`), the two faces on an edge when `2 ≠ 0` (`page9_faces`),
the star as an affine line and its polygon (`star_line`, `link_polygon`), the diameter `≤ 3`
of `SP_M` over a semi-local ring (`semilocal_dist_three`, the stable range one that the page
cites as known), attained for `ℤ/n`, `n ∉ {1, 2, 3, 4, 6}` (`zmod_scal_dist_three`). The
connectivity of the star iff `Λ = Λ₀` is checked for `ℤ/n` only in the direction « polygon »
(`isPolygon_adj`). « Un seul type » iff `n ∈ {3, 4, 6}` is proved for every `n`
(`totient_eq_two_iff`).

**The theorem and the count (pp. 21–26).** The step that carries injectivity, « an automorphism
of `M` that fixes the three vertices of a face is `± id` », is `page21_stab`. The orders of
`SL(2, ℤ/n)` and `GL(2, ℤ/n)` and of `M*` are computed for small `n` (`page272_counts`:
`[M*] = 8, 12, 24, 24, 48` for `n = 3, …, 7`, hence `4, 6, 12, 12, 24` vertices); with every
vertex of order `n` and every face a triangle, the Euler characteristics are `2, 2, 2, 0, −4`
(by hand), the trichotomy of p. 26.

**§ II (pp. 26–37).** All the matrix identities are checked in `SL(2, ℤ)` and `GL(2, ℤ)`:
the relations (70), `λ_∞λ₁λ₀ = 1` (not only modulo `±1`), `λ₁² = λ_∞³ = −1` (p. 36,
`page27_relations`, `page27_orders`); the flag automorphisms `τ₀ʳ = r₀`, `τ₁ʳ = −r₁`,
`τ_∞ʳ = −r_∞`, antisymplectic, their products `λ₀, −λ₁, −λ_∞`, and `(−λ_∞)³ = 1` for the
choice (88) (`page33_flags`). The isomorphisms `𝔊°_{3,∞} ≃ PSL(2, ℤ)`, `𝔊_{3,∞} ≃ PGL(2, ℤ)`,
which he calls an « identité remarquable, dont je ne connais pas de démonstration par voie
purement algébrique », and the presentation (84) of `SL(2, ℤ)` are not formalised: Mathlib has
the generation of `SL(2, ℤ)` by `S` and `T`, not a presentation.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 79.1 | 3 | `x + y + z = 0`: `(x, y)` basis ⟺ `(y, z)` ⟺ `(z, x)`; `B(M) ≃ Rep(M)`, `𝔖₃` acts freely, `B(M) ≃ Isom(V'_Λ, M)` | | `page3_wedge` | partial | The equivalence of the three basis conditions is `page3_wedge`; the identification with `Isom(Λ³/Λ, M)` is not formalised. |
| 79.2 | 4–5 | `x ∧ y = y ∧ z = z ∧ x ∈ (det M)*`, depends only on the circular order, `α_A(ω⁻¹) = −α_A(ω)` | | `page3_wedge`, `wedge_swap` | proved | |
| 79.3 | 5 | with a gauge `e` and `2 ≠ 0`, the triangles of type `±e` get a canonical orientation `ω_A` (`α_A(ω_A) = e`) | `2 ≠ 0` | — | not formalised | A definition; `e ≠ −e` because `e` is a unit and `2 ≠ 0`. |
| 79.4 | 6 | every element of `M*` lies in a triangle; first definition of `M*` (non-vanishing at every point of `Spec Λ`), equal to the definition by bases if `Pic(Λ) = 0` | `Pic(Λ) = 0` | — | not formalised | With the definition by bases (kept from p. 9 on) it is immediate: `{x, y, −x − y}`. Picard groups of rings are not used in the Lean. |
| 79.5 | 6 | two elements of `M*` lie in at most one triangle | | — | not formalised | Immediate (`z = −x − y`). |
| 79.6 | 7–8 | `2 ≠ 0`: `−id` acts freely on `M*`; `F_M → 𝔓₃(S_M)` injective (else `2z = 0`); faces cover `S_M` | `2 ≠ 0` | `page9_faces` | partial | The margin of p. 8 corrects the union over `𝔓₃(S_M)` to one over the faces (outside the count). The `2z = 0` argument is the one of `page9_faces`. |
| 79.7 | 9–10 | **Proposition**: every edge `{ẋ, ẏ}` lies in exactly two faces, `{ẋ, ẏ, (x + y)˙}`, `{ẋ, ẏ, (x − y)˙}`; `P_M` is a triangulated 2-polyhedron in the weak sense | `2 ≠ 0` | `page9_faces` | proved | Margin p. 10: the connectivity condition is missing (pp. 14–17). |
| 79.8 | 10 | **Remarque**: `Λ` semi-local ⟹ for `x, y ∈ M*` there is `z` with `(x, z)`, `(y, z)` bases; distance `≤ 2` in `P_M`, `P_M` connected | semi-local | `semilocal_dist_three` | partial | The Lean has the gauged form (distance `≤ 3` in `SP_M`, 79.17); the two-step form for `P_M` is right by the same Chinese-remainder argument (by hand). |
| 79.9 | 11–13 | the faces of type `±e` form `SP_M`; the two faces on an edge have the type of the edge; `SP_M` is a triangulated polyhedron, every edge in two faces | gauge `e` | `page9_faces`, `det2_neg_right`, `twist_edge` | partial | The sign argument of p. 12 compares `x ∧ y` with `x ∧ (−y)`: linearity in the second argument (`det2_neg_right`), not the exchange of the arguments. `twist_edge` bears on this row only at `μ = −1` (the type `±e` of an edge does not depend on the signs of `x, y`). The polyhedron as an object is not formalised. |
| 79.10 | 14–15 | the neighbours of `ẋ` in `SP_M` form the affine line `L_x = {y ∣ x ∧ y = e}`, homogeneous under `Λx` | | `star_line` | proved | |
| 79.11 | 15 | two neighbours `ẏ, ż` (`y, z ∈ L_x`) form a face with `ẋ` iff `y − z = ±x` | `2 ≠ 0` | `link_polygon` | proved | `link_polygon` with `μ = 1`: `y + kx ∼ y + k'x` iff `k − k' = ±1`. |
| 79.12 | 16 | the components of the star are the classes `y + Λ₀x`, the set of components « `L_x ∧_Λ Λ/Λ₀` » | | — | not formalised | The set is `L_x/Λ₀x`, a torsor under `Λ/Λ₀` (reading). |
| 79.13 | 16–17 | the star of every vertex of `SP_M` is connected iff `Λ = Λ₀` (`ℤ`, or `ℤ/n`, `n ≥ 3`); an `n`-gon for `ℤ/n`, an infinite line for `ℤ` | | `isPolygon_adj`, `link_polygon` | partial | The `n`-gon for `ℤ/n` is `isPolygon_adj`; the converse (`Λ ≠ Λ₀` ⟹ not connected) is not formalised. |
| 79.14 | 16–17 | **Remarque**: in `P_M` (all types) the stars are connected iff there is one type, `Λ* = {±1}`: `Λ = ℤ` or `ℤ/n`, `n ∈ {3, 4, 6}` | | `totient_eq_two_iff` | partial | Very overwritten (struck and interlinear additions); Book IV reads the Remarque as ours in substance. Only the arithmetic step is in Lean: `φ(n) = 2` iff `n ∈ {3, 4, 6}`, for every `n` (`totient_eq_two_iff`; `page142_right` checks it up to `40`). The claim on the stars of `P_M` has no Lean. |
| 79.15 | 17–18 | `SP_M` unchanged by `e ↦ −e`, stable under `GL^±(M)`; the face orientations agree along edges: canonical orientation `μ`, `g` sends `μ` to `det(g)μ` | | — | not formalised | Orientations of maps are not in Mathlib. |
| 79.16 | 19 | connectivity: chains `z₀, …, z_N` with `zᵢ ∧ z_{i+1} = ±e`; `z = λx + λy` gives `x ∧ z = z ∧ y = e` | `e = λ x ∧ y` | `semilocal_dist_three` | partial | The construction `z = λ(x + y)` is a step of the Lean proof. |
| 79.17 | 19–20 | `Λ` semi-local: two vertices of `SP_M` are at distance `≤ 3` (« on sait que » for the common partner), attained for the icosahedron | semi-local | `semilocal_dist_three`, `local_dist_three`, `zmod_dist_three`, `zmod_scal_dist_three` | proved | Any commutative ring with finitely many maximal ideals, any gauge; the stable range one of a semi-local ring, which the page cites as known, is `exists_isUnit_mul_add`. The bound is attained for `ℤ/n` with a unit `μ ≠ ±1` (`zmod_scal_dist_three`, the reading's addition), which exists exactly for `n ∉ {1, 2, 3, 4, 6}` (`page141_nontrivial`). For `ℤ/n` the distance `3` between `ẋ` and `μẋ` and the diameter `3` (`n ≥ 5`) are Theorems 9 and 11 of Singerman and Strudwick ([References](README.md#references)). |
| 79.18 | 21 | for `Λ = ℤ`, `SP_M` connected, « sûrement vrai » | `Λ = ℤ` | — | not formalised | True (Euclid's algorithm, the Farey parents; reading): consecutive Farey fractions have determinant `±1`, Hardy and Wright, ch. III ([References](README.md#references)). |
| 79.19 | 21–22 | an automorphism of `M` that fixes the three vertices of a face is `± id` | | `page21_stab` | proved | For any linear map with `Ax = ax`, `Ay = by`, `A(x + y) = c(x + y)` and `(x, y)` a basis: `A = c·id`. |
| 79.20 | 22 | (51): the oriented edges of `SP_M` are the symplectic bases `x ∧ y = e` modulo `±1`, on which `SL(M)'` is simply transitive | | — | not formalised | Immediate. |
| 79.21 | 23 | **Théorème**: `Λ = ℤ` or `ℤ/n` (`n ≥ 3`): `SL(M)' ≃ Aut⁺(SP_M)`, `GL^±(M)' ≃ Aut(SP_M)`; `SP_M` connected, oriented, regular in both senses | | `page21_stab` | partial | The injectivity step is `page21_stab`; automorphisms of maps are not formalised. For `ℤ` it needs 79.18. Modern names (Farey tessellation, the map of `X(n)`) are the reading's. |
| 79.22 | 24 | (58): `SA⃗_M ≃ Rep(M)'` | | — | not formalised | Read `Repsp(M, e)'`, as (51) (reading); a misprint, see [errata](errata.md). |
| 79.23 | 24–25 | `N = card SL(2, ℤ/n) = ∏ p(p² − 1)p^{3(νₚ−1)} = n³∏(1 − 1/p²)`, `N' = N/2`, `card M* = N/n` | `n = ∏ p^{νₚ}` | `page24_card_SL_prime_pow`, `page24_card_SL_mul`, `page24_card_SL`, `page24_card_SL_primeFactors`, `page24_card_SL_six_seven`, `page24_card_SL'`, `page24_card_mStar`, `page24_card_mStar_div`, `page272_counts` | proved | `N` for every `n ≠ 0` (GAP #417): `card SL(2, ℤ/p^ν) = p(p² − 1)p^{3(ν−1)}`, multiplicative in `n` by the Chinese remainders, so `N = ∏ p(p² − 1)p^{3(νₚ−1)}`, and `N ∏ p² = n³ ∏ (p² − 1)` (the page's `n³∏(1 − 1/p²)` cleared of denominators); `N = 144, 336` for `n = 6, 7` (`page24_card_SL_six_seven`). For `n = p` prime, (54) is also Mathlib's `Matrix.card_SL_field`. GAP #428: `N' = card (SL(2, ℤ/n)/{±1}) = N/2` for `n ≥ 3` (`page24_card_SL'`); `card M* · n = N` for every `n ≥ 1` (`page24_card_mStar`), from `SL(2, R) ≃ M* × R` (first column, and the place of the second on the line `x ∧ y = 1`) over any commutative ring. `page272_counts` checks the values for `n ≤ 7`. |
| 79.24 | 25 | `SP_M` has `N'/n` vertices, `N'/2` edges, `N'/3` faces; vertices of order `n`, faces of order 3 | `n ≥ 3` | `page272_counts`, `isPolygon_adj` | partial | Vertices `= card M*/2` computed for `n ≤ 7`; the orders from 79.13. |
| 79.25 | 25–26 | `χ = N'(1/n − 1/6)`, `g = 1 + (N'/2)(1/6 − 1/n)`: `g = 0` iff `n ≤ 5`, `g = 1` iff `n = 6`, `g ≥ 2` iff `n ≥ 7` | | `page272_counts` | partial | Right; for `n = 3, …, 7` the counts give `g = 0, 0, 0, 1, 3` (by hand from the Lean counts). The table of the reading is the reading's. |
| 79.26 | 26–27 | (68)–(69): `φ : 𝔊°_{3,∞} ⥲ SL(2, ℤ)'`, `ρ₁ ↦ λ₁`, `ρ_∞ ↦ λ_∞`, `ρ₀ ↦ λ₀` « mod `±1` » (« suivant un formulaire ») | | `lam0`, `lam1`, `lamInf`, `page27_relations`, `page27_orders` | partial | The relations hold (so `φ` is a homomorphism); bijectivity is 79.36. The letters `σ`, `ρ⁻¹`, `ε₀` beside the matrices are read with doubt. |
| 79.27 | 27 | (70)–(72): `𝔊_{3,∞} ⥲ GL(2, ℤ)'`, `τ_∞ ↦ r_∞`, `τ₀ ↦ r₀`, `τ₁ ↦ r₁`; `ρ_∞ = τ₁τ₀`, `ρ₀ = τ_∞τ₁`, `ρ₁ = τ₀τ_∞` | | `r0`, `r1`, `rInf`, `page27_relations`, `page27_orders` | partial | `rᵢ² = 1`, `(r₀r_∞)² = −1`, `(r₁r₀)³ = −1`, and (70) on the matrices; bijectivity not formalised. |
| 79.28 | 28–30 | `Rep(M)'` is a `GL(2, ℤ)'`-set: a triangulated structure, `SP_M` « sauf erreur » for `ℤ`, `ℤ/n`; connected and regular since `SL(2, ℤ) → SL(2, ℤ/n)` is onto; in general isomorphic regular components with group `SL(2, Λ₀)'` (« à vérifier ») | | — | not formalised | The surjectivity of `SL(2, ℤ) → SL(2, ℤ/n)` is classical and used without proof: Shimura, Lemma 1.38 ([References](README.md#references)); not in Mathlib. The parenthesis on general `Λ` carries his « à vérifier ! ». |
| 79.29 | 31–33 | a direct flag `r = (s, a, f)` is a basis `x ∧ y = e` up to sign; the neighbouring flags `τ₀ʳr = (t, s, u)`, `τ₁ʳr = (s, u, t)`, `τ_∞ʳr = (s, t, u')` | | — | not formalised | The flag combinatorics. |
| 79.30 | 33 | `τ₀ʳ, τ₁ʳ, τ_∞ʳ` are induced by the antisymplectic maps of matrices `r₀`, `(1 −1; 0 −1) = −r₁`, `(1 0; 0 −1) = −r_∞` | | `tau1`, `tauInf`, `page33_flags` | proved | `page33_flags` checks the images of `x` and `y` under `τ₁ʳ`, of `y` under `τ_∞ʳ`, and the determinants `−1`; the image of `x` under `τ_∞ʳ` and the exchange of `x, y` by `r₀` follow from the definitions. |
| 79.31 | 33–34 | `ρ₀ʳ = τ_∞ʳτ₁ʳ ↦ λ₀`, `ρ₁ʳ = τ₀ʳτ_∞ʳ ↦ −λ₁`, `ρ_∞ʳ = τ₁ʳτ₀ʳ ↦ −λ_∞` | | `page33_flags` | proved | |
| 79.32 | 34 | up to signs « on tombe pile sur les formules du formulaire 1981 », obtained « par voie topologico-transcendante » | | — | not formalised | The formulary is not in the folder. |
| 79.33 | 34 | (84): `SL(2, ℤ) = {ρ, σ ∣ ρ³ = σ² = ρ⁻³}`, `ρ = λ_∞⁻¹`, `σ = λ₁`, « le plus naturel possible » | | `page27_orders` | partial | The relations hold (`λ_∞³ = λ₁² = −1`, `λ_∞⁶ = 1`); as read, `ρ³ = ρ⁻³` gives `ρ⁶ = 1`, the amalgam `ℤ/4 *_{ℤ/2} ℤ/6`, which presents `SL(2, ℤ)` (Serre, I.4.2, [References](README.md#references)); that presentation is not in Mathlib (it has `SpecialLinearGroup.SL2Z_generators`, generation by `S, T`). The last member is noted « sous réserve » in ours; Book IV reads it the same. |
| 79.34 | 35 | (85)–(88): homomorphisms from `Π_{0,3}` and `Π²_{0,3}`; with `ρ₀` unipotent, two choices: (87) the formulary's (`λ_∞` of order 6) and (88) the geometric one (`−λ_∞` of order 3); « l'an dernier j'ai choisi délibérément » the first | | `page27_orders`, `page33_flags` | partial | The orders `6` and `3` are checked; that these are the only choices is not formalised. |
| 79.35 | 36 | `r₀, r₁, r_∞`, `λ₀, λ₁, λ_∞` satisfy the relations of the cartographic groups, and `λ_∞³ = λ₁² = −1` | | `page27_relations`, `page27_orders` | proved | |
| 79.36 | 36–37 | `𝔊°_{3,∞} → SL(2, ℤ)'` and `𝔊_{3,∞} → GL(2, ℤ)'` are isomorphisms, « identité remarquable, dont je ne connais pas de démonstration par voie purement algébrique » | | `page36_presentation`, `pslEquiv`, `page36_presentation_GL`, `pglEquiv` | proved | Oriented half (GAP #417): `ρ₁ ↦ λ̇₁`, `ρ_∞ ↦ λ̇_∞` is an isomorphism from the free product `{λ̇₁, λ̇_∞ ∣ λ̇₁² = λ̇_∞³ = 1}` onto `SL(2, ℤ)'` (`PSL(2, ℤ) ≅ ℤ/2 * ℤ/3`, Serre, *Arbres, amalgames, SL₂*, I.4.2, [References](README.md#references)), by the classical ping-pong on the upper half-plane (not the « voie purement algébrique » he asks for); this is `𝔊°_{3,∞} ≅ SL(2, ℤ)'` with `ρ₀` eliminated by `ρ_∞ρ₁ρ₀ = 1`. Unoriented half (GAP #428): `τᵢ ↦ ṙᵢ` is an isomorphism from `{τ₀, τ₁, τ_∞ ∣ τᵢ² = (τ₀τ_∞)² = (τ₁τ₀)³ = 1}` onto `GL(2, ℤ)' = PGL(2, ℤ)` (the centre of `GL(2, ℤ)` is `±1`, `mem_center_GL_int`), deduced from the oriented half: `ρ₁ = τ₀τ_∞`, `ρ_∞ = τ₁τ₀` generate the words of even length, and the determinant separates the others. Page 27 writes `(τ₀τ₁)³`, page 36 `(ṙ₁ṙ₀)³`, the same relation. |
| 79.37 | 37 | universality: for `M = ℤ²` and a direct flag `r₀` of `SP_M`, every triangulated oriented 2-polyhedral structure `P` with a flag `r` receives a unique homomorphism `SP_M → P`, `r₀ ↦ r` | | — | not formalised | The sentence breaks off on « tel que ». |

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 79 is in Book IV of the second transcription (scan number = our
   page + 1). The places of this chapter that carry a verdict agree (pp. 27, 33): see
   [review/transcriptions.md](review/transcriptions.md).
2. **False as written.** None in this chapter; the misprint (58) of p. 24 is in the
   [errata](errata.md).
3. **What is ours.** The names Farey tessellation, `X(n)`, Klein map, the table of `n = 3, …, 7`,
   the genus values, and the remark that the bound `3` is attained are the reading's or the
   edition's, not the page's.
4. **Earlier Lean.** `semilocal_dist_three`, `star_line`, `link_polygon` and `isPolygon_adj`
   were written before this register from the modern reading; they are entered with the
   statement they prove, compared with the page.
