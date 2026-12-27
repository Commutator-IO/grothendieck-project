# Chapter 2 — The family of polyhedra without a gauge, any ring, the commutant (folder 79, pp. 37–101)

Folder 79, §§ III–VI: without a gauge, the `φ(n)/2` polyhedra `P_{M,i}` and their strict
automorphisms (pp. 37–60); any ring, types, what the edges determine (pp. 61–70); the
« Récapitulation » § V, the structure `P̃_M` on `M*`, the action of `Λ*`, the presentation of
`M`, the quotient by `±1` (pp. 71–91); § VI, the commutant of `SL(M)` and `SL(M)'` and the
reading of `Z'_Λ` on the stars (pp. 92–101). Lean: `Grothendieck/Combinatorics/Folder79.lean`,
`Grothendieck/Combinatorics/Folder79Matrices.lean`, and the Literature checks
`Literature/Combinatorics/Alderliefste2612_00481*.lean` (pp. 80–83). [Back to the
register](README.md).

## 1. What the chapter does

Over `ℤ/n` there are `φ(n)/2` types `i ∈ Π_M = (det M)*/±1`, hence `φ(n)/2` regular polyhedra
`P_{M,i}` on the same vertices (a « bi-icosaèdre » for `n = 5`). The question of the whole
folder starts here: what structure on the family has `GL(M)'` as its group, and how do the
`P_{M,i}` follow from one of them? The homothety `T_λ` applied to both ends of an edge
multiplies its type by `λ²`, applied to one end by `λ` — « on est encore loin du compte ! »
(p. 53). § V puts all the types on the same set `M*`, proves `GL(M) ≃ Aut(P̃_M)` for
`Λ = ℤ, ℤ/n`, and proposes to recover `M` from `M*` by a presentation (23)–(24). § VI computes
the commutant of `SL(M)'`: the scalars `Z'_Λ = Λ*/±1`, with one exception when
`2Λ = {0, 2} ≠ 0` (for `ℤ/n`: `n = 4`, the antipody of the octahedron), and reads `Z'_Λ` on
the stars by twisting one end of the edges.

What Mathlib has and the Lean uses: modules, `SL(2, R)`, matrices, permutations, free abelian
groups (`Finsupp`), quotients. What it lacks: maps and their automorphisms, torsors under a
group as used here, groupoid equivalences of structures. The Lean proves, over any commutative
ring, the computations the page rests on (the normaliser of the unipotent group, the commutant,
the twist of one end, the formula (178)), the counterexamples to three sentences, and, in the
Literature checks, the exactness of the presentation (24) and the linearity of the symmetries
for `ℤ`, `ℤ/n` and fields.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `Π_M = (det M)*/±1`, `Π⃗_M = (det M)*` | types, oriented types | — |
| `P_{M,i}`, `P_M`, `P̃_M`, `P_M^⊔` | the polyhedron of type `i`; all types on `S_M`; on `M*`; disjoint union | `Folder79.Adj` |
| `Z'_Λ = Λ*/±1`, `T_λ`, `T̃_λ` | scalar homotheties | `Folder79.scal`, `Folder79.scalPerm` |
| `A_λ = {{s, λt}}` | twist of one end | `Folder79.twistGraph` |
| `σ`, « cas octaédral » `2Λ = {0, 2} ≠ 0` | the extra commuting involution | `Folder79.sigma`, `Folder79.Exceptional` |
| `ℤ^(M*)/R_M` | the additive envelope | `Envelope` (Literature) |

## 3. Results, in the order of the pages

Rows `79.38`–`79.102`. Outside the count: the reconstruction of `∧` from the other data,
sketched and struck on pp. 49–50 (« il faut y revenir ultérieurement »), the struck title of
p. 70.

**§ III (pp. 37–60).** Mostly definitions and exact sequences of groups attached to the
structures, not formalised. Two places are decided. The page identifies `π` with « l'unique
orbite de cardinal `φ(n)/2` » of `Z'_n` on `(ℤ/n)/±1` (p. 46): not unique for `n = 10`
(`page46_fails`: the orbits of `1` and `2` both have `2 = φ(10)/2` classes; for `n = 6` all
four orbits have one), *refuted*; what the sequel uses, that `π` is the orbit of the generators,
is right. The uniqueness of `T_λ` rests on « un sommet est déterminé par ses voisinages », true
except for `n = 4`, with the neighbours of one type (`same_star_iff_one_type`, p. 45) or of all
types (`same_star_iff`, p. 276). « Égal au centre sauf erreur » (p. 39) fails for `n = 4`, where
`(1 2; 2 −1)` is central modulo `±1` (`page39_center_four`). The « suspecte » of p. 60 (the commutant of
`GL^±(M)'` is `Z'_n`) holds for `n ≠ 4` (`commutant_zmod`).

**§ IV (pp. 61–70).** « C'est ultra *faux*, même sur `ℤ/nℤ` ou `ℤ` » (pp. 66–67), of the relation
that three vectors pairwise in basis satisfy `z = ±x ± y`: right for `ℤ/5` (`page66_zmod5`), but
over `ℤ` the relation holds (`page66_int`): *corrected*. With the types, the faces of a type are
the triangles of its graph ((178), `triangle_face`).

**§ V (pp. 71–91).** (15), when `2 = 0` the typed edges give the faces, is `page74_char_two`.
The Théorème of p. 77, b) `GL(M) ≃ Aut(P̃_M)`, is proved for `ℤ` and `ℤ/n` by the Literature
checks (`int_symmetry`, `zmod_symmetry`: every antipodal triangle symmetry is linear). The
claim of p. 80 (`Λ*` generating `Λ`) is right exactly when the basis graph is connected
(`linear_iff_connected`); its example « p. ex. `Λ` ½ local » fails for `𝔽₂ × 𝔽₂`
(`page80_semilocal_fails`). The presentation (23)–(24), « il faudrait montrer » the exactness, is
proved for `ℤ`, `ℤ/n` and fields, and in general exact iff the basis graph is connected
(`exact_iff`). « tout automorphisme *additif* … induit un automorphisme de `P̃_M` ! » (p. 83)
fails over `𝔽₂ × 𝔽₂` (`page83_additive_fails`) and holds for semi-linear ones
(`page83_semilinear`): *corrected*.

**§ VI (pp. 92–101).** The normaliser of the unipotent group in `SL(2, Λ)` is the triangular
group for any `Λ` (`page93_conj`, `page93_normaliser`); the commutant of `SL(M)` on `M*` is
`Λ*` (`commutant_unimod`); the commutant of `SL(M)'` is `Z'_Λ`, or
`Z'_Λ × {1, σ}` when `2Λ = {0, 2} ≠ 0` (`commutant` and its companions, over any commutative
ring, without `2 ≠ 0`). Twisting one end by `μ` turns `P_{M,i}` into `P_{M,μi}` and the index
`k` of the star into `μk` (`twist_edge`, `twist_star`, `twist_index`), which confirms the
« à vérifier » of pp. 98–100 with no exponent.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 79.38 | 37–38 | the semi-symplectic structures `Π_M`; to each `i` the regular polyhedron `P_{M,i}`, whose orientations are identified with `i` | `Λ = ℤ, ℤ/n` | — | not formalised | The margin of p. 37 notes the change of notation `P_M` for the disjoint union. |
| 79.39 | 38 | over `ℤ` one structure, over `ℤ/n` `φ(n)/2`; `P_M^⊔` connected iff `φ(n) = 2` (`n ∈ {3, 4, 6}`); `n = 5`: « bi-icosaèdre » | | `totient_eq_two_iff` | partial | `φ(n) = 2` iff `n ∈ {3, 4, 6}`, for every `n` (`totient_eq_two_iff`; `page142_right` up to `40`); the connectedness of `P_M^⊔` is not formalised. |
| 79.40 | 39 | (95): `Z'_Λ` acts by the homotheties `T_λ`, central in `GL(M)'`, « égal au centre sauf erreur » | | `commutant_zmod`, `sigma_act`, `matA_mulVec`, `page39_center_four` | partial | For `n ≠ 4` the commutant of `SL(M)'` is `Z'_n`, so the centre is `Z'_n`. For `n = 4` the class of `A = (1 2; 2 −1)`, which induces `σ` (`matA_mulVec`), is central in `GL(M)'`: every `g ∈ GL(2, ℤ/4)` has `gA = ±Ag` (`page39_center_four`, checked entrywise), while `Z'_4 = 1`. « sauf erreur », not counted false. |
| 79.41 | 39–40 | (97): `π₀(P_M^⊔) ≃ Π_M`, a torsor under `Z'_Λ`; `T_g i = det(g)·i`, so `T_λ i = λ²i` | | — | not formalised | `(λx) ∧ (λy) = λ²(x ∧ y)` (by hand). |
| 79.42 | 40 | (100)–(101): `S_{M,i} ≃ M*`, a transitive system of bijections `κ_{j,i}` | | — | not formalised | Read `M*/±1 = S_M` (reading); misprint in the [errata](errata.md). |
| 79.43 | 41 | strict automorphisms (respecting (95), (97), (101)); `Autstr(P_M^⊔) → Z'_Λ`; the diagram of exact sequences (104) | | — | not formalised | |
| 79.44 | 42 | **Théorème**: the homomorphism of exact sequences (104) is an isomorphism (proof in the order of pp. 42, 41, 43) | `Λ = ℤ/n` | — | not formalised | Injectivity from 79.21. |
| 79.45 | 41 | **Remarque**: the proof uses only (97) and (101), so (101) implies (95) a posteriori, « il serait bon d'en comprendre la raison a priori » | | — | not formalised | Answered by § V (79.84). |
| 79.46 | 43–44 | (105): the data `(𝕊, π, Σ)` with a)–d): `Σ(i)` connected, equal groups `G`, `G⁺` simply transitive on flags, disjoint edges and faces, `A ↠ Z'_Λ` | | — | not formalised | |
| 79.47 | 44 | e): a unique permutation `T_λ` with `{s, t}` an edge of `Σ(i)` iff its image is an edge of `Σ(λi)` | | `twist_edge` | partial | As finally written, e) moves one end: the form with `T_λ` on both ends is struck, and above it `{T_λ̇² s, t}` is written (facsimile, #273; Book IV reads the same insertion), as on p. 45 and in (125); the form kept is `twist_edge`. The small exponent (read `2`, uncertain) would give `λ²i` rather than `λ̇i` by (99): left to a reader (question 11 of the facsimile pass), not counted; the machine re-read of 27 December (#360) found it undecidable on the crop (a hook with the head of his `2` of (99), no visible foot), so the reading stands, flagged. Existence holds (any `g` of determinant `λ`); uniqueness as a permutation fails (compose with `GL^±(M)'`), the page's sense being the twist of p. 45. The former errata line (both ends) rested on the struck form and is withdrawn. |
| 79.48 | 44 | **Question**: are there other triangulated structures on `𝕊`, isomorphic to these, with the same `G`, `G⁺`? | | — | not formalised | A question. |
| 79.49 | 45 | uniqueness of `T_λ`: two `u, u' ∈ M*` with the same neighbours for each type have `u' = ±u`, reduced (« à expliciter ») to: over a field with at least 3 elements the complement of two lines spans the plane | | `same_star_iff_one_type`, `same_star_iff` | partial | The page states uniqueness first for one type `j`, then for all types (113); p. 49 repeats « ou seulement pour un `i` ». One type: `same_star_iff_one_type`; every type: `same_star_iff`. True except when `2Λ = {0, 2} ≠ 0` (`n = 4`, opposite vertices of the octahedron), the lemma of p. 276 (79.233). The field lemma of the reduction (« à expliciter ») is not formalised. |
| 79.50 | 46 | (116): `π` is « l'unique orbite de cardinal `φ(n)/2` » of `Z'_n` on `L' = (det M)/±1` | | `page46_fails` | refuted | `n = 10`: the orbits of `1` and `2` both have `2` classes; `n = 6`: four orbits of one element. Both transcriptions agree. `π` is the orbit of the generators (by hand); [errata](errata.md). |
| 79.51 | 47–48 | the symmetric map `∧ : S × S → L'` determines each `Σ(i)`: edges `x ∧ y = i`, faces the triples whose pairs are edges of type `i`; each edge of type `i` in two faces; the star of a vertex conjectured an `n`-gon | | `triangle_face`, `isPolygon_adj` | partial | That those triples are faces is (178) of p. 67; the `n`-gon is `isPolygon_adj`. |
| 79.52 | 48–49 | (125): the torsor structure on `π` is an action `T_λ` of `Z'_n` on `S` with `s ∧ T_λt = λ(s ∧ t)`, unique since a vertex is known by its star; on both ends `λ²` | | `twist_edge`, `twist_star`, `same_star_iff_one_type` | partial | Uniqueness needs `n ≠ 4` (79.49), with one type (`same_star_iff_one_type`). |
| 79.53 | 49 | margin: the action of `Z'_n` on `π` and the action `T` on `S` determine each other | | — | not formalised | |
| 79.54 | 50–51 | `P₀` connected regular finite, `Z` the commutant of `G₀` in `𝔖_S`; for `P_{M,i}`, `Z = Z'_n` « à vérifier » | | `commutant`, `commutant_zmod` | partial | Proved for the commutant of `SL(M)'`, except `n = 4` (§ VI). |
| 79.55 | 51–52 | `𝔷 = Z ∩ G₀`, `Z' = Z/𝔷`; `λΣ₀` equal to `Σ₀` or without common edge; equivalence of regular structures, a class is a `Z'`-torsor, `1 → G → Aut(S, Π) → Z' → 1` | | — | not formalised | |
| 79.56 | 53 | applied to `P_{M,i}` this gives only the `P_{M,λ²i}`: « on est encore loin du compte ! » | | — | not formalised | Right (by hand); for `n = 5` the squares of `Z'_5` are trivial. |
| 79.57 | 54–55 | `Z₀`: the `λ` centralising `G₀` with `A_λ` the edges of a structure isomorphic to `Σ₀`; then `Aut(S, A_λ) = G₀` | | `star_twistGraph` | partial | `star_twistGraph`: the stars of `A_λ` are those of `A₀`, moved by `λ`. |
| 79.58 | 55 | **Remarque**: `G₀ = G₁` | | — | not formalised | |
| 79.59 | 55–57 | equivalence and strict equivalence of strict graphs (`λ` transports `A₀` to `A₁`); symmetric and transitive | | — | not formalised | Transitivity is by `μλ`; the page writes `λμ` (the same once they commute, reading). |
| 79.60 | 57–59 | (147): `Z̃₀` a group if its elements commute; the strictly equivalent structures a torsor under `Z'₀ = Z₀/𝔷₀`; `1 → G₀ → G → Z'₀ → 1`; disjoint structures and a type map | | — | not formalised | |
| 79.61 | 59–60 | (155): for `M` over `ℤ/n`, `Z₀` should be the `T_λ`; « on suspecte » that the commutant of `GL^±(M)'` is this group | | `commutant_zmod`, `page39_center_four` | partial | (155) is about `Commut(GL^±(M)')`. For `n ≠ 4` it follows from `commutant_zmod` (a larger group has a smaller commutant, and the scalars commute with `GL`). For `n = 4` the commutant contains `σ`, induced by `A`, which commutes with all of `GL(M)'` because `A` is central modulo `±1` (`page39_center_four`; the passage to `σ` by hand). A suspicion, not counted. |
| 79.62 | 61–62 | any ring: `M* → S_M` of degree 2 if `2 ≠ 0`, 1 if `2 = 0`; the type `τ : A_M → Π_M` compatible with `G_M = GL(M)'` through `δ_M` | | — | not formalised | |
| 79.63 | 63 | the stabiliser of a type is `G°_M = Ker δ_M`, identified with `GL^±(M)/±1`, transitive on each `A_{M,i}`; `G_M` transitive on `A_M` | | — | not formalised | Facsimile (#273): `Gl` written over `Sl`, with the exponent `±1`, as Book IV reads: `GL^±(M)/±1`, the kernel of `δ_M`, which is right. Our former reading `SL(M)/±1` was the source of an errata line, withdrawn. |
| 79.64 | 63 | NB (margin): the action of `G_M` on `Π_M` respects its `Z'_Λ`-torsor structure | | — | not formalised | |
| 79.65 | 64 | A) `2 = 0`: every edge in a single face (`z = x + y`); oriented edges a `G_M`-torsor | `2 = 0` | — | not formalised | |
| 79.66 | 64–65 | B) `2 ≠ 0`: every edge in exactly two faces; the « repères » are the bases mod `±1`, a `G_M`-torsor | `2 ≠ 0` | `page9_faces` | partial | |
| 79.67 | 66–67 | « relation fausse !! »; « C'est ultra *faux*, même sur `ℤ/nℤ` ou `ℤ` »: three vectors pairwise in basis need not satisfy `z = ±x ± y` | | `page66_int`, `page66_zmod5` | corrected | Right for `ℤ/5` (`{x, y, x + 2y}`); over `ℤ` (and `ℤ/n`, `n ∈ {3, 4, 6}`) the relation holds (`page66_int`). Both transcriptions agree; [errata](errata.md). |
| 79.68 | 67 | (178): given the types, `F_M = ∐ F_{M,i}`, the faces of type `i` the triangles of the graph of type `i` | | `triangle_face` | proved | |
| 79.69 | 68–69 | case A: the typed faces are « nettement plus fines » than the typed edges; example « le corps premier `𝔽₂` » | `2 = 0` | `page74_char_two` | not formalised | Reading settled (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader): « jauge » (the class of `x ∧ y`) stands in its three places; the struck word before « corps premier » is a struck « et » (doubtful), not a sign `≠`, so the example is `𝔽₂` as written, though it cannot be the one meant (over `𝔽₂` there is one triangle). His own (15) of p. 74 says the contrary (79.74), proved (`page74_char_two`: the expected « nettement plus fine » fails for every ring with `2 = 0`). Hedged throughout (« il semblerait », « je suppose », margin « à élucider »): not counted false; the claim itself is not formalised. |
| 79.70 | 69–70 | (179)–(181): oriented faces with type in `(det M)*`; how far is this structure deduced from the others? | | — | not formalised | A question; p. 70 bears only the question and a struck title. |
| 79.71 | 71–72 | § V: on `S̃_M = M*`, the faces `F̃_M`, the oriented type `x ∧ y ∈ Π⃗_M`, the family `(F̃_{M,i})` on the same set | any `Λ` | — | not formalised | |
| 79.72 | 73 | (9) (label « Proposition » struck): every edge of `P̃_M` lies in one and only one face; `P̃_M` is no 2-polyhedron, its quotient by `±1` will be | | — | not formalised | Immediate (`z = −x − y`). |
| 79.73 | 73 | `Π_M` a torsor under `Z'_Λ`, `Π⃗_M` under `Λ*` lifting it (« tirer au clair ») | | — | not formalised | |
| 79.74 | 74 | **Remarques**: the `Ã_{M,i}` alone do not give `F̃_{M,i}` by the naive recipe; (15): if `2 = 0` they do | | `page74_char_two` | proved | (15) for any commutative ring with `2 = 0`; the triangles of the graph of type `i` are `{x, y, ±x ± y}` (`triangle_face`). |
| 79.75 | 74 | **Question** of the connectedness of `P̃_{M,i}`; margin: consider the structure of `P̃_M` | | — | not formalised | |
| 79.76 | 75–76 | the antipody `−id_M`; an automorphism of `P̃_{M,i}` commuting with it and fixing `x, y` fixes `−(x + y)`; the fixed repères are stable under `τ₀ʳ, τ₁ʳ, τ_∞ʳ`, which generate `SL(2, Λ₀)` | | `page33_flags` | partial | The matrices are those of 79.30. The page says « le sous-groupe de `Sl(2, ℤ)` »; the `τᵢʳ` have determinant `−1`, so the group generated is `GL(2, ℤ)`, which contains `SL(2, ℤ)` (`SpecialLinearGroup.SL2Z_generators` in Mathlib, `−λ₁ = S`, `λ₀ = T⁻¹`); the argument is unaffected. The surjectivity `SL(2, ℤ) → SL(2, Λ₀)` is used as known, as in 79.28 (Shimura, Lemma 1.38, for `ℤ/n`; [References](README.md#references)). |
| 79.77 | 76 | **Lemme**: such a `u` fixes the `ax + by` with `a, b` « premiers entre eux » (`∃ c, d ∈ Λ`, `ad − bc = 1`) | | — | not formalised | The argument gives `a, b, c, d ∈ Λ₀` (reading: the version with `c, d ∈ Λ` is not what the proof gives). |
| 79.78 | 77 | **Corollaire**: `Λ = Λ₀` ⟹ an automorphism of `P̃_{M,i}` fixing a repère and commuting with the antipody is the identity | `Λ = Λ₀` | — | not formalised | The word « simple » (or « absolu ») is doubtful. |
| 79.79 | 77 | **Théorème** a): `GL^±(M) ⥲ Aut(P̃_{M,i})^antipod`, since `GL^±(M)` is simply transitive on the bases of type `i` | `Λ = ℤ, ℤ/n` | — | not formalised | |
| 79.80 | 77 | **Théorème** b): `GL(M) ⥲ Aut(P̃_M)`, the structure `(F̃_{M,i})_i` with the antipody | `Λ = ℤ, ℤ/n` | `int_symmetry`, `zmod_symmetry` | proved | The Literature checks prove that every antipodal permutation of `M*` preserving the basis triangles is induced by `GL₂` (`Λ = ℤ`, `ℤ/n`); injectivity is clear. `IsTriSym` is the structure `F̃_M` with the antipody and no partition, which the margin of p. 77 says suffices. The declarations are tagged `79, 81–82` and come from the check of an AI-produced paper (hexagon:2612.00481), checked by no person; the Lean proofs stand on their own. |
| 79.81 | 78 | **Scholie**: two equivalences of groupoids, `(M, i) ↦ P̃_{M,i}` and `M ↦ P̃_M`; « il conviendrait de caractériser axiomatiquement » | | — | not formalised | Programme. |
| 79.82 | 79 | the action `T̃_λx = λx` of `Λ*` on `M*` respects `F̃_M` and the types, commutes with `GL(M)`, is its centre | `Λ ≠ Λ₀` | — | not formalised | |
| 79.83 | 79–80 | `u` commuting with the `T̃_λ` and fixing a basis fixes the `λy` and all types; if `Λ*` generates `Λ` additively (`Λ` semi-local), the `(1 −λ; 0 1)` with `λ₁, λ_∞` generate `SL(2, Λ)` « sauf erreur », and every automorphism of `(S̃_M, F̃_M, T̃)` comes from a unique automorphism of `M` | `Λ*` generates `Λ` | `field_symmetry`, `int_symmetry`, `zmod_symmetry`, `exists_linearEquiv_component`, `linear_of_connected`, `linear_iff_connected`, `det_type_iff`, `isUnitTriSym_piecewise`, `page80_semilocal_fails` | partial | Literature checks (AI-produced paper, checked by no person): on each component of the basis graph the symmetry is linear, when the units generate `Λ` (`hR`); globally linear iff the basis graph is connected; proved for fields, `ℤ`, `ℤ/n`. The example « p. ex. `Λ` ½ local », written on pp. 80 and 81, unstruck (facsimile, #273, both transcriptions), is false: over `𝔽₂ × 𝔽₂`, semi-local, the only unit is `1`, and the factor swap on the coordinates preserves bases and triangles but is induced by no `Λ`-linear map (`page80_semilocal_fails`); [errata](errata.md). A semi-local ring is additively generated by its units exactly when at most one residue field is `𝔽₂` (by hand). The main claim stays under his « sauf erreur ». |
| 79.84 | 81–82 | (22)–(24): `u(−x) = −u(x)`, `u(x + y) = u(x) + u(y)` for a basis; « tentant »: `M = ℤ^(M*)/R_M`, `R_M` generated by `[x + y] − [x] − [y]` and `[−x] + [x]`; « il faudrait montrer » `0 → R_M → ℤ^(M*) → M → 0` exact; margin: the « enveloppant » group of a partial group law | | `exact_int`, `exact_zmod`, `exact_field`, `exists_addMonoidHom_int`, `exists_addMonoidHom_zmod`, `exists_addMonoidHom_field`, `envelopeEquivInt`, `envelopeEquivZMod`, `envelopeEquivField`, `exact_iff`, `q_injective_iff`, `kerEquiv`, `envelopeEquiv`, `exists_addMonoidHom_component`, `compEquiv`, `envelopeEquivHomotopy` | proved | *Proved* for `ℤ`, `ℤ/n` and fields; for any ring, exact iff the basis graph is connected (`exact_iff`), with the kernel described otherwise (`kerEquiv`). The page asks (« il faudrait montrer ») for any `Λ`; nothing is counted false. Literature checks of an AI-produced paper, checked by no person; the Lean proofs stand on their own. |
| 79.85 | 82–83 | for `Λ` absolute the condition on `Λ*` is superfluous: every additive endomorphism of a `Λ`-module is then `Λ`-linear | `Λ = ℤ, ℤ/n` | — | not formalised | Right (by hand). |
| 79.86 | 83 | « tout automorphisme *additif* (non nécessairement `Λ`-linéaire) de `M` induit un automorphisme de `P̃_M` ! » | | `page83_additive_fails`, `addAut`, `page83_semilinear` | corrected | Over `𝔽₂ × 𝔽₂` an additive automorphism sends a basis to a pair of determinant `(1, 0)`, not a unit. Semi-linear automorphisms (linear over a ring automorphism) respect bases and triangles. Both transcriptions agree; [errata](errata.md). |
| 79.87 | 83 | the type partition prevents it in general, but not if `Λ* = {±1}` (polynomial rings over `𝔽₂`, `𝔽₃`, `ℤ`), where `Π` is one element | | — | not formalised | |
| 79.88 | 84–86 | (35): `2 ≠ 0`: `−id` acts freely on `M*`, edges, faces; over an edge four edges of `P̃_M` in two antipodal pairs, matching the two faces | `2 ≠ 0` | `page9_faces` | partial | |
| 79.89 | 86–87 | (37): a gauge in `i = {±e}` orients `P_{M,i}`, its orientations are `i`; the faces of type `i` are rebuilt from the edges of type `i` | | `triangle_face` | partial | The reconstruction is (178); orientations are not formalised. |
| 79.90 | 87–88 | (39)–(41): the star of `ẋ` in `P_{M,i}` is `L_x`, successor `y + x`; stars connected iff `Λ = Λ₀`, the « fragments » of order `card Λ`; `P_M` a 2-polyhedron iff moreover one type (`ℤ`, `ℤ/n`, `n ∈ {3, 4, 6}`) | | `star_line`, `link_polygon`, `isPolygon_adj`, `page142_right` | partial | The fragments are the classes `y + Λ₀x`, of order `card Λ₀` (reading); [errata](errata.md). |
| 79.91 | 88–89 | `GL^±(M)'` simply transitive on the repères of `P_{M,i}`, `SL(M)'` on the direct repères of `P_{M,e}`, `GL(M)'` (written « `Gl'_Λ(M)^ε` ») on those of `P_M` | | — | not formalised | |
| 79.92 | 89 | **Théorème**: `Λ = Λ₀`: a) `SL(M)' ≃ Aut⁺(P_{M,e})`; b) `GL^±(M)' ≃ Aut(P_{M,i})`; c) `GL(M)' ≃ Aut(P_M)`; legend of (42): « pas surjectif » onto the permutations of the types | `Λ = Λ₀` | `page21_stab` | partial | Injectivity on a face is `page21_stab`; c) by composing with an element of `GL(M)'` and b) (reading). |
| 79.93 | 89 | margin: the `P_{M,i}` are the connected components of the face adjacency graph | | — | not formalised | |
| 79.94 | 89–91 | **Scholie**: three equivalences of groupoids (symplectic modules ↔ oriented regular 2-polyhedra of a type fixed by `n`; semi-symplectic ↔ regular; free ↔ « structures multi-2-polyédrales triangulées »); programme a)–f) | | — | not formalised | The programme of the rest of the folder. |
| 79.95 | 92 | **Proposition**: the commutant of `SL_Λ(M)` on `M*` and of `SL_Λ(M)'` on `S_M` (« présomption que » it is the scalars); for a homogeneous space, commutant `≃ N_G(H)/H` | any `Λ` | `commutant_unimod`, `commutant`, `commutant_zmod`, `commutantEquiv`, `page92_relation`, `page92_commutant_iso` | proved | Two halves, both settled in Lean over any commutative ring: on `M*` the commutant of `SL(M)` is `Λ*` (`commutant_unimod`, no exception); on `S_M` the « présomption » (scalars) holds except when `2Λ = {0, 2} ≠ 0`, where `σ` is added (`commutant`; 79.98). The identification (48) for a homogeneous space `X` of `G`, `H` the stabiliser of `x`: the commutant of `G` in `𝔖_X` is isomorphic to `N_G(H)/H`, the class of `g` going to the `u` with `u(x) = g · x` (`page92_commutant_iso`, `page92_relation`; GAP #417). The title is written over another word. Was *partial* after the review (M2). |
| 79.96 | 93 | (*): `int(g)(1 t; 0 1) = (1 − act, a²t; −c²t, 1 + act)`; `N_G(H)` is the group of the `(λ b; 0 λ⁻¹)` | `ad − bc = 1` | `page93_conj`, `page93_normaliser` | proved | Any commutative ring. The aside « `(1 − acλ)(1 + acλ) = 1` » is without sequel. |
| 79.97 | 93–94 | A): a permutation of `M*` commuting with `SL(2, Λ)` is `x ↦ λx`, `λ ∈ Λ*` | | `commutant_unimod`, `page93_normaliser` | proved | `commutant_unimod`: a map of `M*` commuting with `SL(2, Λ)` is `x ↦ λx`, `λ ∈ Λ*`, any commutative ring, without bijectivity; the normaliser of p. 93 is `page93_normaliser`. The Lean argument uses one unipotent matrix instead of `N_G(H)/H`. |
| 79.98 | 94–95 | B): `G' = SL(2, Λ)/±1` on `S_M`: 1) if `2Λ = {0, 2} ≠ {0}`, the normaliser contains the triangular group with index 2 and the commutant is `Z'_Λ × {1, σ}`, `σ` induced by `(1 0; 2 1)`; 2) otherwise `Z'_Λ` | `2 ≠ 0` | `commutant`, `scal_act`, `sigma_act`, `sigma_sigma`, `sigma_scal`, `sigma_ne_scal`, `scal_eq_scal_iff`, `Exceptional`, `exceptional_zmod_iff`, `commutant_zmod`, `zmod4_non_neighbours` | proved | Over any commutative ring, without `2 ≠ 0` or bijectivity. For `ℤ/n` the exception is `n = 4`, the antipody of the octahedron. The struck formula of p. 95 is the one proved. The margin of p. 95 (read on the facsimile, #145) describes the exceptional rings: `Λ` the inverse image of the extension `ℤ/4` of `𝔽₂` by `𝔽₂` under a homomorphism `Λ₀ → 𝔽₂` (not formalised). |
| 79.99 | 96–97 | `Λ = ℤ/n`, `n ≠ 2, 4`: `G = Aut(P_{i₀})`, `G⁺` independent of `i₀`; `Z` the commutant of `G⁺` is `Z'_n`; `{s, t} ∈ A_{i₀}` iff `{λs, λ⁻¹t} ∈ A_{i₀}`; the twist `A_{λ·i₀}`; `λ ↦ λ·i₀` bijective, a torsor | | `twist_edge`, `twist_star`, `commutant_zmod` | partial | In the model: twisting one end by `T_μ` turns `P_{M,i}` into `P_{M,μi}`. The independence of `G` from `i₀` is not formalised. |
| 79.100 | 97–100 | (61)–(66): `t ↦ λt` sends the star of `s` in `P_{i₀}` to its star in `P_{i₁}`; each star a torsor under `Γᵢ = Λ ∧_{μ₂} μ(i)`; `λ_s` is an isomorphism of torsors for multiplication by an element of `Λ*` up to sign, independent of `s` and `i₀`, inverse to the isomorphism of p. 47 (« à vérifier ») | | `twist_index`, `link_polygon`, `twist_star` | proved | `λ_{Γ,s} = ±μ` for `λ = T_μ`, with no exponent. (65)–(66) carry a sign after `ξ` and after `λ_{Γ,s}`: our former reading an illegible exponent (« un 4 ? »), Book IV a `♮`; the facsimile pass of #273 left it open (its question 21). Settled (machine re-read on the facsimile, 27 December 2026 (#360), not checked by a reader): `♮`, two parallel bars with offset strokes, unlike his 4 on the same page; a mark for the class in `Λ*/±1`, which is the statement proved. Transcription corrected. The clause « inverse de l'isomorphisme obtenu p. 47′ » is not formalised. |
| 79.101 | 100–101 | `Π⃗ = ∐ μ(i)` gets an action of `Λ*` over that of `Z'_Λ`, a unique orientation `e'` of `P_{λi}` with `λ_{Γ,s} = λ ∧ (e ∧ e')`, independent of `s`: a torsor « sous `Λ` » | | — | not formalised | Under `Λ*` (reading); misprint in the [errata](errata.md). |
| 79.102 | 101 | the oriented type `F⃗ → Π⃗` lifts the non-oriented type | | — | not formalised | |

## 5. Divergences and doubts

1. **Two transcriptions.** The places with a verdict (pp. 46, 66–67, 83, 93) agree in both;
   pp. 44, 63 and 80–81 were settled on the facsimile (#273), and the sign of (65)–(66),
   pp. 98–99, is still open: [review/transcriptions.md](review/transcriptions.md).
2. **False as written, Lean.** p. 46 (« l'unique orbite », 79.50, refuted); pp. 66–67 (the
   relation said false « même sur `ℤ` », 79.67, corrected); p. 83 (additive automorphisms,
   79.86, corrected). Each is an aside: the sequel uses the right form.
3. **Slips, by hand.** p. 40 (`M*` for `M*/±1`), p. 88 (`card Λ` for `card Λ₀`), p. 101
   (« torseur sous `Λ` »): in the [errata](errata.md) as misprints. The former lines of p. 44
   (e) on both ends: a struck form) and p. 63 (`SL` for `GL^±`: `Gl` is written over `Sl`) are
   withdrawn after the facsimile (#273).
4. **Doubted by him.** « sauf erreur » (pp. 39, 80), « à vérifier » (pp. 50, 98–100),
   « présomption » (p. 92), « on suspecte » (p. 60): none counted false; p. 39 fails for `n = 4`
   (79.40, `page39_center_four`). The example « p. ex. `Λ` ½ local » (pp. 80–81) is false as
   written (`page80_semilocal_fails`); it is an aside, under « sauf erreur », and is in the
   [errata](errata.md).
5. **Literature.** The checks `Alderliefste2612_00481*` formalise an AI-produced paper
   (hexagon:2612.00481), checked by no person, on pp. 77–83; they are cited for their Lean
   proofs only.
