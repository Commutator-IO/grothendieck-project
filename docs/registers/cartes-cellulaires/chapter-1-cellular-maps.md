# Chapter 1 — Cellular n-maps and the combinatorial cube (folder 76)

*n-cartes cellulaires*, notes in his hand, undated (the transcription gives « [vers 1977] »),
folder 76: 62 facsimile pages, of which 54 carry mathematics (pp. 1, 10, 14, 34, 44, 46, 48 are
blank, p. 43 is a cover). Lean: `Grothendieck/Combinatorics/Folder76.lean` (pp. 20–28, before
this register), `Grothendieck/Combinatorics/Folder76Orientations.lean` (p. 54, GAP #339),
`Grothendieck/Combinatorics/Folder76Hyperoctahedral.lean`, `Grothendieck/GroupTheory/Folder76FiniteGroups.lean`
(GAP #354), `Grothendieck/Geometry/Folder76Projective.lean` (GAP #355) and
`Grothendieck/Combinatorics/Folder76CubeFaces.lean` (GAP #343, with the answers to the review in
GAP #391), `Grothendieck/Combinatorics/Folder76CubeAutomorphisms.lean` and
`Grothendieck/Combinatorics/Folder76Characterisations.lean` (GAP #394, step 4 of #356), with the two-dart example of `Literature/Combinatorics/Alderliefste2612_00478TwoDarts.lean`
(a check of an AI-produced paper, checked by no person: a lead, never evidence). Issues #304
(folder 76) and #356, method of #203 and #235.
[Back to the register](README.md).

## 1. What the chapter does

Two drafts of one question, how to describe a cell decomposition of a space by finite sets with
operators, then a model case worked in full, the cube.

- **Cell complexes and sets with operators (pp. 2–13).** A cell complex as a graded poset
  `F_* = ∐ F_α` with incidences and axioms 1–4 (the « diamond »: two cells between cells two
  levels apart); its maximal flags `𝒜` with involutions `σ_α`, a set under the group `G_n` in
  which non-consecutive generators commute (the cartographic group); the functor `F_* ↦ 𝒜`
  fully faithful (p. 4), the manifold criterion (p. 6), filtered spaces (pp. 6–7), the
  « n-variété combinatoire » and « n-complexe combinatoire » (pp. 7–8), n-cartes coniques (p. 9),
  lattices of flags, multicones and « paracartes » (pp. 11–13). Page 5 is struck.
- **Flag geometries and semi-simplicial sets (pp. 15–33).** Posets whose lower sets are
  simplices; dimension functions; total orders on the simplices = semi-simplicial sets with
  condition (1) (pp. 17–20); when those orders come from one order on the vertices (pp. 21–24);
  Ex 1, the flags of a poset (p. 25); Ex 2, the flags of type `H` of a set under a group, and
  the Lemma of pp. 27–28; presheaves on the finite subsets of `ℕ` (pp. 30–33).
- **Cellular n-maps and the cartographic group (pp. 35–42).** Admissible filtrations, the
  categories `𝓕_n`, `𝓕_n°`, the functors `E_n`, `E_n°`, cascades, and Th. 1–7, stated and never
  proved.
- **Asides (pp. 45, 47).** Small sets as finite geometries and the orders of linear groups over
  `𝔽_q` through Bruhat cells; four « Sujets DEA ».
- **The combinatorial cube (pp. 49–62).** The cube `C(𝔹, σ)` of a finite set with a free
  involution (« maquette »), its faces as partial sections, its automorphisms (the hyperoctahedral
  group, a name not on the pages), flags, antipody, number of faces, orientations, regular
  polytopes, conjugacy classes of `Aut(C_n)`, the cube of dimension 3 and its four diagonals, the
  « cube gauche » (the quotient of the boundary by the antipody, a decomposition of `P(E)`).

Mathlib has posets, simplicial objects, group actions, finite fields and the cardinals of
`GL(n, 𝔽_q)`, `SL(n, 𝔽_q)` and of projective spaces over finite fields, determinants, convex sets.
It does not have regular CW complexes or the geometric realisation of a poset or of a
semi-simplicial set as a topological space, cellular or admissibly filtered spaces, isotopy
categories, recognition of manifolds and spheres, faces and flags of convex polytopes (lean-pool's
KalaiD5 has faces; GAP #343 uses it for the cube), Euler–Poincaré for polytopes, the
hyperoctahedral group with its signed cycle types, Chevalley groups and Bruhat cells, or
projective general linear groups. The Lean therefore proves: the combinatorics of pp. 20–28 in
general (before this register); the cube on its maquette, for every `n` (automorphisms, order,
centre, flags, the Proposition of p. 60, the orientation character, the action on the diagonals
and the Corollary `Aut⁺(C₃) ≃ 𝔖₄` of p. 61, the ten conjugacy classes of `Aut(C₃)` with the
page's margins); the faces of the convex cube `[−1, 1]ⁿ` (faces ↔ partial
sections with the order, facets, faces are cubes, `c_d`, Euler–Poincaré, the antipody, the
injection into `P(E)`); counts over finite fields of p. 45, with the Poincaré series for `GL₂`
and `GP(2)`; two counterexamples (pp. 50, 62), with the corrected form of p. 62; and, for p. 2 and
the second remark of p. 25, one direction of each characterisation with an example against the
other, as statements about a reading the page does not give as final. Most of pp. 2–19 and 35–42, written about topological spaces,
categories and functors that are only sketched, is *not formalised*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `F_*`, axiomes 1, 1′, 2, 2′, 3, 4 | graded poset of cells; diamond property | — |
| drapeau, drapeau maximal, `𝒜`, `σ_α` | chain, maximal chain (flag), flag set, flag-adjacency involutions | — |
| `G_n`, « groupe `n`-cartographique » (p. 36) | `⟨σ₀, …, σ_n ∣ σᵢ², (σᵢσⱼ)² for ∣i − j∣ ≥ 2⟩` | `Grothendieck.Alderliefste2612_00478.sigma` (an instance) |
| géométrie de drapeaux | simplicial poset (lower sets are simplices) | `Grothendieck.Folder76.Sommets.IsFlagGeom` |
| ens. quasi-simplicial satisfaisant (1) | semi-simplicial set whose faces of a simplex are distinct | `Grothendieck.Folder76.Sommets.NonSingular` |
| (a), (b), (c), (2°), (2 bis) | lower sets simplices; common majorant; total on `I_d`; transitivity of `≺`; horn filling | `Grothendieck.Folder76.Sommets.IsVertexOrder`, `Grothendieck.Folder76.Sommets.NonSingular.HornFill` |
| `D(H) = X/N_H`, drapeaux de type `H` | the flag presheaf of a `G`-set | `Grothendieck.Folder76.D`, `Grothendieck.Folder76.res` |
| `(𝔹, σ)`, maquette; `I = 𝔹/σ` | a set with a free involution; its orbits | `Grothendieck.Folder76Hyperoctahedral.antipody` (`𝔹 = Fin n × Bool`) |
| section partielle, `Spd`, `Fac(C)`, `Comb(C)` | partial section; face poset | `Grothendieck.Folder76CubeFaces.faceSet`, `Grothendieck.Folder76CubeFaces.faceEquiv` |
| `Aut((𝔹, σ))`, `𝔖_I · {±1}^I`, `G₀` | hyperoctahedral group `{±1}ⁿ ⋊ 𝔖_n` | `Grothendieck.Folder76Hyperoctahedral.signed` |
| `Drap(C)`, `Rep(C)` (« repères ») | complete flags of faces | `Grothendieck.Folder76Hyperoctahedral.IsFlag` |
| antipodisme, symétrie `σ` | central symmetry `-id` | `Grothendieck.Folder76Hyperoctahedral.antipody` |
| `Aut⁺(C)`, `Φ₀(C)/σ` | orientation-preserving automorphisms (kernel of the determinant); the diagonals | `Grothendieck.Folder76CubeAutomorphisms.autPlus`, `Grothendieck.Folder76CubeAutomorphisms.Diag` |
| cas « tordu » | a cycle of total sign `−1` (negative cycle) | — |
| cube gauche, `C̃ = ∂C/σ` | hemicube; `P(E)` with its cell decomposition | `Grothendieck.Folder76Projective.lines` |
| `GP(n, 𝔽_q)` | `PGL(n + 1, 𝔽_q)` | — |

Homonymies: `σ` (the involutions `σ_α` of flags, pp. 3–40, 54; the involution of the maquette,
pp. 49–62); `G_n` (p. 3: `n` generators; pp. 7 and 36: `n + 1` generators); `Φ` (the minimal
elements, pp. 15–19; the face poset `Fac(C)`, pp. 54–62); `δ` (a dimension function, p. 16; the
faces `δᵢ` of a simplex, pp. 22–24); `I` (an index set; the orbits `𝔹/σ`).

## 3. Results, in the order of the pages

Every labelled statement of the folder, and every unlabelled claim a later page uses, is a row of
the status table (§ 4), numbered `76.1` to `76.112`. Questions are rows when the page asks them
of a precise statement; programmes (« Il faudrait », « Examinons ») are not.

### I. Cell complexes and sets with operators (pp. 2–13): 76.1–76.25

Definitions and claims without proofs, about topological realisations that Mathlib does not have;
*not formalised*. The page itself marks « Vérifier » beside the characterisation of the posets
`F_*` by the chain condition (76.3): read as a characterisation, its necessary half is proved for
chain length (`page2_card_le`) and the reading's example `{a < b < c, d < c}` satisfies any chain
condition and is obtained for no `n` (`page2_reading`), *partial*, not counted false; the « il faut et il
suffit » for `|F_*|` to be a manifold (76.15) is, by the reading, too weak (the upper links must be
spheres too); neither is counted false without Lean. The commutation relations of p. 3 (76.8)
are right; `G_n` is presented without `σ_α² = 1`, which the `σ_α` satisfy.

### II. Flag geometries, semi-simplicial sets, orders on the vertices (pp. 15–33): 76.26–76.48

The combinatorial core is in `Folder76.lean`: condition (1) gives (a) (76.31, `isFlagGeom`);
(2 bis) gives the transitivity (2°) of `≺` (76.33, `trans_of_hornFill`), and `≺` is an order
(76.34, `not_prec_self`); the Proposition of pp. 23–24 holds with (2°), the order on `D₀` being
unique and recovered as `≺_*` (76.36–76.37, `vertexOrderEquiv`, `trans_iff_vertexOrder`,
`vertexOrder_unique`). The page's « (1) et (2) » has an uncertain second numeral in both
transcriptions; the boundary of a triangle satisfies (2°) and not (2 bis)
(`triangleBoundary_not_hornFill`), so (2°) is the reading kept. Ex 2 (pp. 26–28): `D_*` satisfies
(a) (76.42, `flagSS_isFlagGeom`), the relation `≺` is transitive for every `G`-set (76.43,
`prec_trans`), by the Lemma (76.44, `flag_lemma`, `mem_mul_of_split`), proved under the margin's
two hypotheses, weaker than the statement's. The first remark of p. 25 on Ex 1 (76.40) is *not
formalised*: it can be read as a necessary condition (right) or as a characterisation (false for
the boundary of a triangle), and the page does not say which. The second (76.41) is *partial*:
(a) + (d) ⟹ (a′) is proved (`page25_of_isFlagGeom`), and three minimal elements under one element
satisfy (a′) and (d) and not (a) (`page25_reading`); the page's (a′) breaks off, so this is a
statement about (a′) as far as it is written, not counted false.

### III. Cellular n-maps and the cartographic group (pp. 35–42): 76.49–76.58

Definitions and theorems stated without proof (Th. 1–4; Th. 5–7 named only), all *not
formalised*. For Th. 1 (76.54) the reading argues that the essential image is too large already
for `n = 2` (the two-dart example of Alayrangues, Daragon, Lachaud and Lienhardt, 2008), and
p. 42 takes the essential image up again as a programme (Th. 7). The Lean file
`Literature/…/Alderliefste2612_00478TwoDarts.lean` checks the combinatorial half of that example
against the conditions of an AI-produced paper (checked by no person); it bears on Th. 1 only
through that paper's theorem, which is not formalised, and is named in the Notes as a lead.

### IV. Asides (pp. 45, 47): 76.59–76.65

Page 45: the projective line over `𝔽_q` has `q + 1` points (76.59, `card_projectiveLine`: the sets
of 3, 4, 5 elements of the page); `card GL(2, 𝔽_q) = q(q − 1)²(q + 1) = q^N (q − 1)^r card ℙ¹(𝔽_q)`
(76.62, `page45_card_GL_two`); the boxed formula for `GP(2, 𝔽_q)` (76.60, `page45_card_GL_three`,
as `card GL(3, 𝔽_q)/(q − 1)`); the table (76.63–76.64). The Poincaré series
`P_{G/B} = (1 − T²)^r/∏(1 − T^{2d_λ})` is inverted (76.61, *corrected*): for `GL₂` at `T = √q` it
gives `1/(q + 1)` (`page45_poincare`); the page's own `P_{BG} · P_{G/B} = P_{BT}` and
« `(1 : P_{G/B}(√q))` » two lines later give the right quotient; the same holds for the page's
own example `GP(2)` (`page45_poincare_GP_two`). Page 47's question 3 (76.65) is not
formalised.

### V. The combinatorial cube (pp. 49–62): 76.66–76.112

- **Faces (pp. 49, 50, 53).** On the convex cube `[−1, 1]ⁿ` (GAP #343, #391): the nonempty
  closed faces are the faces of the partial sections, and the bijection reverses the order
  (76.66, `isFaceOf_cube_iff`, `faceSet_subset_faceSet_iff`); the elements of `𝔹` are the facets
  and `σF` is the unique facet not meeting `F` (76.67); the faces of a cube are cubes (76.72,
  `faceEmbed_injective_and_image`); the antipody on faces (76.79, 76.80), `c_d = C(n, d)2^{n−d}`
  and Euler–Poincaré (76.82, 76.83). All *proved*.
- **Automorphisms, flags, centre (pp. 50–53).** An automorphism of the maquette is a signed
  permutation (76.69, `eq_signed`), of order `2ⁿ n!` (`card_centralizer`); `Aut(C)` is simply
  transitive on the complete flags, of which there are `2ⁿ n!` (76.73, 76.74, `page51`,
  `card_flags`), the flags being maximal chains of partial sections; the centre is `{1, σ}` for
  every `n` (76.81, `page53_center`; the page argues for `n ≥ 3`). The NB of p. 50,
  « `Isom_proj` » for « `Isom_aff` », fails for the segment (76.71, `page50_proj_one`), *refuted*.
- **Orientation (pp. 54–56).** The antipody preserves the orientation iff `n` is even (76.85,
  `page54`). « Il y a exactement 2 telles partitions » (76.87) is proved for any connected flag
  structure having one orientation (`ncard_setOf_isOrientation`), not for the cube: *partial*.
- **Conjugacy classes (pp. 57–60).** The classical classification by two sequences `α_i^±` and
  the fixed faces (76.94–76.96) are right (the reading's check) and not formalised: Mathlib has
  cycle types of permutations, not signed cycle types. For `n = 3` the count is done by
  computation: `Aut(C₃)` has ten classes (76.100, `card_conjClasses_three`), and the ten
  automorphisms written on pp. 59–60 represent them, each with the sign and class size of the left
  margin and the order the page states (76.97–76.99, `page60_classes`); the twisted classes are
  the non-twisted ones composed with the antipody (`page59_60_antipody`). The fixed faces of
  76.97 are not formalised (*partial*).
- **The Proposition of p. 60** (76.101, `page60`): for `n ≥ 3`, `u x = ±x` on every vertex forces
  `u = ±1`; the hypothesis `n ≥ 3`, added between the lines, is needed (`page60_two`). « Donc »
  (76.102): the action on the diagonals `Φ₀(C)/σ` has kernel `{1, σ}` (`page60_ker`);
  `Aut⁺(C) ↪ Aut(Φ₀(C))` holds for every `n` (`page60_vertices`), and the finer injection into
  `Aut(Φ₀(C)/σ)` for `n ≥ 3` odd (`page60_odd`), `Aut⁺(C)` being the kernel of the orientation
  character `orient`. The Corollary of p. 61 (76.103): `Aut⁺(C₃) ≃ Aut_ens(Φ₀(C₃)/σ)`, a set of 4
  elements (`page61`, `page61Equiv`).
- **Cube gauche (pp. 61–62).** A face `F̄ ≠ C` injects into `P(E)` (76.106,
  `injOn_span_singleton`). The intersection formula of p. 61 is overwritten (76.108, *reading to
  check*). « `p(F̄) ⊂ p(F̄') ⇔ F̄ ⊂ F̄'` » (76.109) fails for two opposite facets (`page62`); the
  figure beside it identifies the opposite sides of the square, and the statement for faces up to
  `σ` is proved (`image_span_singleton_subset_iff`): *corrected*.

### Outside the count

The blank pages 1, 10, 14, 34, 44, 46, 48 and the cover p. 43; page 5 (struck
by one long stroke: exact sequences of automorphism groups); the struck lower half of p. 8 (the
categories `𝒞_n`); the struck first attempt (1) of p. 36; the struck c) of p. 19; the boxed and
struck Proposition of p. 53 (`F ∩ F′ ≠ ∅` or `F ∩ σF′ ≠ ∅`); the struck lines of pp. 50, 57, 59.
Programmes not counted: p. 29 a), b); p. 42 « Autres points »; p. 47 subjects 1), 2), 4).

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 76.1 | 2 | Axiome 1 (`I_α → F_{α+1}` surjective), Axiome 1′ « facultatif »; the order `⪯` on `F_*` by chains of incidences |  | — | not formalised | Definitions. |
| 76.2 | 2 | NB: `(F_α)`, `(I_α)` are recovered from the poset `F_*` (`F_i` the minimal elements of `F_* − F_0 − ⋯ − F_{i−1}`), « ce qui montre pourquoi `I_α → F_{α+1}` surjectif » | axiom 1 | — | not formalised | Right under axiom 1 (the reading). Graded posets are not set up. |
| 76.3 | 2 | the posets so obtained are « exactement » those with the chain condition and chains of length `≤ n` | | `Grothendieck.Folder76Characterisations.page2_card_le`, `Grothendieck.Folder76Characterisations.page2_reading` | partial | Marked « Vérifier » in the margin (both transcriptions); not counted false. Read as a characterisation: the necessary half is proved for chain length (`page2_card_le`: a poset built from levels `F_α` and incidences with Axiome 1 has its chains of at most `n + 1` elements); the other half fails for the reading's example `{a < b < c, d < c}` (`page2_reading`: no chain of four elements, every interval a chain, so any chain condition holds, and obtained for no `n`). « La condition des chaînes » is not specified by the page; the statement covers ascending, descending and Jordan–Dedekind. |
| 76.4 | 2–3 | drapeaux: non-empty chains, length, type; `D(F_*)` ordered by inclusion; `𝒜` the maximal flags |  | — | not formalised | Definitions. |
| 76.5 | 3 | Axiome 2: for `x_{α−2} < x_α`, exactly 2 elements `x_{α−1}` between them (`α ≥ 2`) |  | — | not formalised | The diamond property; an axiom. |
| 76.6 | 3 | Axiome 3: an `x₁ ∈ F₁` has exactly 2 vertices |  | — | not formalised | An axiom. |
| 76.7 | 3 | `σ_α(d)` changes the `α`-th member of a maximal flag, « caractérisé par » `x′_α ≠ x_α` (Axiome 2); Axiome 2′ and `σ_n` | axioms 2, 2′, 3 | — | not formalised | Well defined by the diamond property; not set up. |
| 76.8 | 3 | « relations de commutation évidentes » `σ_ασ_β = σ_βσ_α` for `∣β − α∣ ≠ 1`; `G_n` presented by them; the `σ_α` act without fixed point |  | — | not formalised | Right (the reading); `G_n` is presented without `σ_α² = 1`, which the `σ_α` satisfy (reading's footnote). |
| 76.9 | 3 | NB: each `F(x)`, `x ∈ F_α`, satisfies axioms 1–4 with `n` replaced by `α − 1` |  | — | not formalised | Lower intervals; not set up. |
| 76.10 | 3 | Axiome 4: `𝒜/G_n^{(α)} → F_α` bijective; surjectivity « claire par l'axiome 1 », injectivity reduced to connecting two flags with the same `x_α` by `σ_β`, `β ≠ α` |  | — | not formalised | An axiom, with its reduction. |
| 76.11 | 3 | `𝒜/G_n^{(δ)} → 𝒜_δ` « et on voudra que ce soit bijectif (conséquence de l'axiome 4 et des précédents ?) » |  | — | not formalised | A question; the reading leaves it open. |
| 76.12 | 4 | Prop: the functor `F_* ↦ 𝒜`, from complexes satisfying 1, 1′, 2, 2′, 3, 4 to `G_n`-sets, is fully faithful « (confirmé ?) » | axioms | — | not formalised | Hedged by the page; the essential image is asked for. |
| 76.13 | 4 | geometric realisation of `F_*`: the triangulation by finite chains |  | — | not formalised | Definition; realisations are not in Mathlib. |
| 76.14 | 6 | the elements of `F_*` are realised as conic parts of `∣F_*∣`, incidence becoming inclusion; an equivalence of categories « à dégager » |  | — | not formalised | Programme. |
| 76.15 | 6 | Prop: `∣F_*∣` a topological `n`-manifold ⇒ 1, 1′, 2, 2′, 3, 4; « il faut et il suffit » 1, 1′, 2, 2′, 3, 3′, 4 and `∣F(x)∣` a sphere for `α ≥ 3` (modulo Poincaré: simply connected, homology sphere for `α ≥ 5`) |  | — | not formalised | The reading finds the sufficiency false (the suspension of a torus: the upper links must be spheres too). Not counted false: nothing of it is in Lean. |
| 76.16 | 6–7 | filtered space `X₀ ⊂ ⋯ ⊂ X_n`, differences unions of open balls; its flags `𝒜` under `G_n`, the `σᵢ` free |  | — | not formalised | Definitions. |
| 76.17 | 7 | Prop: the functor from filtered `n`-manifolds to finite `G_n`-sets with free `σᵢ` is fully faithful; « Déterminer l'image essentielle… plus grande » |  | — | not formalised | The reading: only on the isotopy category. |
| 76.18 | 7 | « `n`-variété combinatoire finie »: a finite set with `n + 1` fixed-point-free involutions, non-consecutive ones commuting |  | — | not formalised | A definition. An instance (two darts, `n = 2`): `Grothendieck.Alderliefste2612_00478.sigma_mul_self`, `…sigma_smul_ne`, in the check of an AI-produced paper (checked by no person), not cited as a proof. |
| 76.19 | 7–8 | « `n`-complexe combinatoire fini »: `D_n → ⋯ → D₀`, `D_i` a special `G_{i−1}`-set, `G_{i−2}`-maps, composites `σ_{i−1}, …, σ_{j+1}`-invariant |  | — | not formalised | Definition (the cascade of p. 38). |
| 76.20 | 8 | the boundary of the `i`-decomposition is the `(i − 1)`-variété `δ_{i−1} = (D_n/(σ_n, …, σ_{i+1}); σ₀, …, σ_{i−1})` |  | — | not formalised | The `σ_j`, `j ≤ i − 1`, commute with the `σ_k`, `k ≥ i + 1`, and descend; that they stay free on the quotient is not automatic and not proved. The rest of p. 8 is struck. |
| 76.21 | 9 | `n`-carte conique: compact `X` with closed filtration, a) `X₀` finite, b) each component of `Z̄_i` a cone on `Ż_i^α ≠ ∅`, c) `Ż_i → X_{i−1}` finite, d) equisingular |  | — | not formalised | Definition; d) overwritten and partly illegible. |
| 76.22 | 11 | lattices of flags: `D_{01…i} → D_I` épi if `i = sup I`; `D_σ → D_σ′` épi if `σ = σ″ ∪ σ′`, `σ″ < σ′`; `n_i = Σ_{j<i} n_j + 1` |  | — | not formalised | Diagrams; the crossed arrow is `D₀₂ → D₂` (facsimile, #145). The formula for `n_i` is not explained. |
| 76.23 | 12 | `Φ(𝒞)` and `Φ(φ) : Φ(𝒞) → Top` by cones; if the `φ(f)` are finite so are the `Φφ(f)`; if `φ` is faithful (resp. fully faithful) so is `Φφ`, towards filtered spaces « mod isotopie » |  | — | not formalised | Claims on a construction only sketched. |
| 76.24 | 13 | paracartes, uniquedimensional, equidimensional stratifications, « spéciales » (restrictions `D(0, …, ĵ, …, i) ← D(0, …, i)` of degree 2) |  | — | not formalised | Definitions; the first formula is overwritten. |
| 76.25 | 13 | Question: is `D(…, j − 1, j, j + 1, …) → D(…, j − 1, j + 1, …)` always of degree 2 ?? |  | — | not formalised | A question. |
| 76.26 | 15 | géométrie de drapeaux; `D ≃ ∐_σ D(σ)`; flag geometries ⇔ pairs `(Φ, D : 𝔓_f^*(Φ)° → Ens)` with `card D({i}) = 1` |  | — | not formalised | The equivalence is not stated in Lean. |
| 76.27 | 15 | NB: strict flag geometries (`d = sup I_d`) ⇔ families of finite subsets closed under non-empty subsets ⇔ « ensembles simpliciaux » ⇔ `card D(σ) ≤ 1` |  | — | not formalised | « ensembles simpliciaux »: simplicial complexes. Not stated in Lean. |
| 76.28 | 16–17 | without `card D({i}) = 1`: a flag geometry with a dimension map `δ : Φ → I` injective on each `I_d`, and conversely; the box of p. 17 |  | — | not formalised | Not stated in Lean. |
| 76.29 | 17–18 | a compatible system of total orders on the simplices makes `n ↦ D[n]` a semi-simplicial set with condition (1); the box of p. 18 | | `Grothendieck.Folder76.Sommets.NonSingular.isCompatible_ord` | partial | The direction semi-simplicial ⇒ compatible orders is proved; the converse is `equivalence_page13` of `Folder104.lean`, outside this register. |
| 76.30 | 19 | `X = ∣D∣`, closed simplices `X(d)`, cells `∣F∣`, `∣F∣°`; a) the `∣F∣°` partition `X`, b) `∣F∣` is the closure of `∣F∣°`; question: do they form a stratification? |  | — | not formalised | Realisations are not in Mathlib. |
| 76.31 | 20–21 | (1) ⇔ the fibred category over `Δ` is ordered; then `D_d ≃ 𝔓^*(Δ_m)` (condition (a)); `∣D_*∣ ≃ lim ∣Δ_m∣` |  | `Grothendieck.Folder76.Sommets.NonSingular.isFlagGeom` | partial | (1) ⇒ (a) proved; the realisation not. |
| 76.32 | 21 | the compatible total orders of the `I_d` are the semi-simplicial structure; « on va examiner » when they come from one order on `D₀` |  | `Grothendieck.Folder76.Sommets.NonSingular.edge_ord_iff` | partial | One direction proved (the orders come from the faces). |
| 76.33 | 22 | (2°) `≺` is transitive « oui si » (2 bis) `D₂ → D₁ ×_{D₀} D₁` is surjective; proof | (1) | `Grothendieck.Folder76.Sommets.NonSingular.trans_of_hornFill` | proved | His proof. |
| 76.34 | 22 | `≼` is an order: `x ≺ y` and `y ≺ x` incompatible, since `x ≺ x` is impossible by (1) (margin) | (1), (2°) | `Grothendieck.Folder76.Sommets.NonSingular.not_prec_self`, `Grothendieck.Folder76.Sommets.NonSingular.trans_iff_vertexOrder` | proved | As in the margin. |
| 76.35 | 22 | the order of `I_d` is induced by `≼`; margin (b): `x ≺ y` ⇒ common majorant | (1), (2°) | `Grothendieck.Folder76.Sommets.NonSingular.trans_iff_vertexOrder` | proved | `ofVertex r = ord`: the simplex orders come from `≺`, which satisfies (b) and (c). |
| 76.36 | 23–24 | converse: a poset with (a) and an order on `D₀` with (b), (c) gives a semi-simplicial set with (1); the two classes correspond (« (1) et (2) ») |  | `Grothendieck.Folder76.Sommets.vertexOrderEquiv`, `Grothendieck.Folder76.Sommets.triangleBoundary_not_hornFill`, `Grothendieck.Folder76.Sommets.triangleBoundary_trans` | partial | The correspondence holds with (2°), not (2 bis) (the boundary of a triangle); the numeral after « (1) et » is uncertain in both transcriptions. The poset side is proved; the passage to a semi-simplicial set is `Folder104.lean`'s. |
| 76.37 | 23–24 | the order `≺` given in advance is recovered as `≺_*` |  | `Grothendieck.Folder76.Sommets.NonSingular.vertexOrder_unique` | proved | « `y₀ = δ₀(z₁)` » for `δ₁` on p. 24 is a misprint ([errata](errata.md)). |
| 76.38 | 24 | Rmq: the opposite order `ω°` also satisfies (b) and gives another semi-simplicial law (unless `D₁ = ∅`), with homeomorphic realisations |  | — | not formalised | The first part is immediate; realisations are not set up. |
| 76.39 | 25 | Ex 1: the flags of a poset `𝔛` satisfy (a), (b); `∣D_*∣ ≃ ∣𝔛∣` |  | — | not formalised | Order complexes; realisations are not set up. |
| 76.40 | 25 | « En fait » the `(D_*, ≺)` obtained are those satisfying moreover (d) `d = Sup(I_d)`, i.e. simplicial complexes with an order on the vertices total on each simplex |  | — | not formalised | Not counted false: « sont ceux pour lesquels » can be read as a necessary condition (right: the flags of a poset satisfy (d)) or as a characterisation (false: the boundary of a triangle with `0 < 1 < 2` satisfies (a)–(d) and is not the set of flags of a poset; the reading). The page does not take it back: « Donc il faut prendre … » restates the same class and breaks off (both transcriptions). Not formalised; `Grothendieck.Folder76.Sommets.triangleBoundary` would give the counterexample to the second reading. |
| 76.41 | 25 | « (a) + (d) équivaut (a′) + (d) », (a′) bounded finite sups exist |  | `Grothendieck.Folder76Characterisations.page25_of_isFlagGeom`, `Grothendieck.Folder76Characterisations.page25_reading` | partial | Left to right proved (`page25_of_isFlagGeom`: (a) + (d) ⟹ (a′), the supremum being the face spanned by all the vertices). Right to left fails for (a′) as far as it is written (`page25_reading`: three minimal elements under one element satisfy (a′) and (d), not (a); the reading's example). The page's (a′) breaks off (« existent… »), and « Sup (finis) majorés » is read for non-empty finite subsets: not counted false. |
| 76.42 | 26 | Ex 2: `D(H) = X/N_H`, a presheaf; `D_*` satisfies (a), `D_*(d) ≃ 𝔓(I_d)` | `σᵢσⱼ = σⱼσᵢ` for `j ≥ i + 2` | `Grothendieck.Folder76.flagSS_le_iff`, `Grothendieck.Folder76.flagSS_isFlagGeom` | proved | For the semi-simplicial set of flags of type `H`. |
| 76.43 | 27 | `x_i ≺ y_j` iff `i < j` and a common majorant; transitivity reduced to the surjectivity of `D({i, j, k}) → D({i, j}) ×_{D({j})} D({j, k})` | idem | `Grothendieck.Folder76.prec_trans`, `Grothendieck.Folder76.prec_iff_pair`, `Grothendieck.Folder76.prec_of_mem`, `Grothendieck.Folder76.not_prec_self`, `Grothendieck.Folder76.flagSS_prec_iff`, `Grothendieck.Folder76.flagSS_prec_trans`, `Grothendieck.Folder76.flagSS_vertexOrder` | proved | For every `G`-set, without `σᵢ² = 1`; `not_prec_self`, `prec_of_mem` give « `i < j` » and the common majorant, `flagSS_prec_iff`, `flagSS_prec_trans` the same on the semi-simplicial set of flags. |
| 76.44 | 27–28 | Lemme: `H ∩ H′` a final segment of `H`, an initial segment of `H′` ⇒ `D(H ∪ H′) → D(H) ×_{D(H∩H′)} D(H′)` surjective; Dém: `G_{K∪K′} = G_K · G_{K′}` | idem | `Grothendieck.Folder76.flag_lemma`, `Grothendieck.Folder76.mem_mul_of_split` | proved | Under the margin's two hypotheses (the last element of `H` is in `H′`; `H ∩ H′` initial in `H′`), weaker than the statement's. |
| 76.45 | 30 | a presheaf `D` on the finite subsets of `ℕ`; the poset `Θ(D)` and `Θ(D) → 𝔓_f(ℕ)` |  | — | not formalised | Definitions. |
| 76.46 | 31 | if the `D(A)` are finite and vanish off `[0, N]`, `Θ(D)` is finite and `∣D∣` a finite triangulation |  | — | not formalised | Immediate; realisations are not set up. |
| 76.47 | 31–32 | `σ^* : Θ_m(D) → Θ_n(D)` for strictly increasing `σ`, transitive: a semi-simplicial set |  | `Grothendieck.Folder76.flagSS` | partial | Proved for the presheaf of flags of a `G`-set (`flagSS`), not for an arbitrary presheaf. |
| 76.48 | 32–33 | the same with an ordered set `N` and its flags `Dr(N)` |  | — | not formalised | Sketched. |
| 76.49 | 35 | « filtration `n`-admissible »: a), b), by induction; the cases (0), (1) |  | — | not formalised | Definition; « `n`-admissible » for `(n − 1)`-admissible at the foot of p. 35 is a misprint ([errata](errata.md)). |
| 76.50 | 36 | morphisms of spaces with regular `n`-filtrations; `𝓕_n`, `𝓕_n°` |  | — | not formalised | Definitions. |
| 76.51 | 36 | `G_n`, the `n`-cartographic group: `σᵢ² = 1`, `σᵢσⱼ = σⱼσᵢ` for `j ≥ i + 2` |  | — | not formalised | A definition. An instance: `Grothendieck.Alderliefste2612_00478.commute_sigma_zero_two`, in the check of an AI-produced paper (checked by no person), not cited as a proof. |
| 76.52 | 36–37 | (1) `n = 1`: the fibres of `∂X̃₁ → π₀(X̃₁)` have 2 elements, whence `σ₀` free; for a 1-manifold, `∂X̃₁ → X₀` too, whence `σ₁` |  | — | not formalised | Right (a segment has two ends); spaces are not set up. |
| 76.53 | 37 | (2) `n ≥ 2`: `E_n(X_n) = E°_{n−1}(∂X̃_n)`; for an `n`-manifold the fibres of `E_{n−1}(∂X̃_n) → E_{n−1}(X_{n−1})` have 2 elements, whence `σ_n` |  | — | not formalised | « commute à `σ₁, …, σ_{n−2}` » for `σ₀, …` (the reading). |
| 76.54 | 38 | Th. 1: `E_n°` passes to the isotopy category and is fully faithful, « dont l'image essentielle est formée des `G_n`-ens. » on which the `σᵢ` act freely |  | — | not formalised | Stated, not proved; « Soit `n ≥ 1` » is added between the lines. The last words: ours strikes « librement » and « sans pts fixes », Book IV strikes only the second and inserts « librement »; on the facsimile « librement » is written above the struck « sans pts fixes » ([review/transcriptions.md](review/transcriptions.md)); for involutions the meaning is the same. The reading argues that the image is too large for `n ≥ 2` (the two-dart example, Alayrangues–Daragon–Lachaud–Lienhardt 2008), and p. 42 sets the essential image as a programme (Th. 7). Not counted false. A lead, not evidence: `Grothendieck.Alderliefste2612_00478.not_condS`, `…not_condR`, `…card_F_one` check the combinatorial half against an AI-produced paper (checked by no person), whose necessity theorem is not formalised. |
| 76.55 | 38 | the cascade `R_n(X_n) → ⋯ → R₀(X_n)` of sets with operators |  | — | not formalised | Construction. |
| 76.56 | 38–39 | Th 2: `𝓕_n` (isotopy) `→ (Casc)_n` fully faithful |  | — | not formalised | Stated, not proved. |
| 76.57 | 39 | Th. 3: for `X_n ∈ 𝓕_n°`, `R_{n−k}(X_n) ≃ E_n°(X_n)/(σ_n, …, σ_{n−k+1})` |  | — | not formalised | Stated, not proved. |
| 76.58 | 40–42 | `ψ_n : (Casc)_n → 𝓕_n` by multicône, `π₀(X̃_n) ≃ E_n/G_{n−1}`; Th 4–7 announced; NB: `X_n ≃ ψ_nφ_n(X_n)` amounts to homeomorphisms `X̃_i^α ≃ Cône(∂X̃_i^α)` rel boundary |  | — | not formalised | Announced only. |
| 76.59 | 45 | sets of 2, 3, 4, 5 elements as finite geometries: the projective lines over `𝔽₂`, `𝔽₃` (3 and 4 points), an « oriented » set of 5 the projective line over `𝔽₄` |  | `Grothendieck.Folder76FiniteGroups.card_projectiveLine` | partial | The counts `q + 1` are proved; « + orientation », the link with `𝔽₄` and the six points over `𝔽₅` are not. |
| 76.60 | 45 | boxed: `card G(𝔽_q) = q^N (q − 1)^r ∏_λ (q^{d_λ} − 1)/(q − 1)`, for `G = GP(2, 𝔽_q)` (`N = 3`, `r = 2`, `d_λ = 2, 3`) |  | `Grothendieck.Folder76FiniteGroups.page45_card_GL_three` | partial | Proved for `GP(2) = GL(3)/𝔽_q^*`, as `card GL(3, 𝔽_q) = (q − 1) ×` the box; Chevalley groups in general are not in Mathlib. The line « `Sl(3, 𝔽_q)` card … » gives the same number (`card SL(3) = card GP(2)`) and is covered. |
| 76.61 | 45 | `P_{G/B} = (1 − T²)^r/∏_λ(1 − T^{2d_λ})` |  | `Grothendieck.Folder76FiniteGroups.page45_poincare`, `Grothendieck.Folder76FiniteGroups.page45_poincare_GP_two` | corrected | Inverted: for `GL₂` at `T = √q` it gives `1/(q + 1)`, not the `q + 1` points of `ℙ¹`; the inverse quotient is right, as the page's `P_{BG} · P_{G/B} = P_{BT}` and the next line give. Refutation and corrected form proved for `GL₂`. For the page's own example `GP(2)` (`d_λ = 2, 3`) the written series gives `(1 − q)²/((1 − q²)(1 − q³))` against `card (G/B)(𝔽_q) = (q + 1)(q² + q + 1)`, from the page's formula and `card GL(3, 𝔽_q)`, and the inverse quotient is right (`page45_poincare_GP_two`). |
| 76.62 | 45 | `card G(𝔽_q) = q^N (q − 1)^r card (G/B)(𝔽_q)`, `card (G/B)(𝔽_q) = Σ_α q^{d(α)} = P_{G/B}(√q)` |  | `Grothendieck.Folder76FiniteGroups.page45_card_GL_two` | partial | Proved for `GL₂` (`N = 1`, `r = 2`, `G/B = ℙ¹`). |
| 76.63 | 45 | `card SL(2, 𝔽_q) = q(q − 1)(q + 1)`, `card GP(1) = (q + 1)q(q − 1)`, `card GL(2) = q(q − 1)²(q + 1)`, `card Aff(1) = q(q − 1)`, `card Aff(2) = q³(q − 1)²(q + 1)` |  | `Grothendieck.Folder76FiniteGroups.page45_card_SL_two`, `Grothendieck.Folder76FiniteGroups.page45_card_GL_two` | partial | `SL₂`, `GL₂` proved; `GP(1)` and the affine groups not (Mathlib has no `PGL` and no count of affine groups). |
| 76.64 | 45 | the table of orders for `q = 2, 3, 4, 5` |  | `Grothendieck.Folder76FiniteGroups.page45_table` | partial | Every entry is the value of the formulas above; the `GL₂`, `SL₂` rows are thereby proved, the `GP(1)`, `Aff` rows only as values. |
| 76.65 | 47 | Sujets DEA, 3): for `A` convex in a real projective space, is there a hyperplane not meeting it? |  | — | not formalised | A question; « convexe » is not defined there. |
| 76.66 | 49 | Proposition: `I′ ↦ F(I′)` is an order-reversing bijection from the partial sections of `𝔹` over `I` onto the non-empty faces of `C` |  | `Grothendieck.Folder76CubeFaces.isFaceOf_cube_iff`, `Grothendieck.Folder76CubeFaces.faceSet_subset_faceSet_iff` | proved | On the convex cube `[−1, 1]ⁿ`, faces as convex extreme subsets (lean-pool KalaiD5): the nonempty closed faces are the `faceSet s` of the partial sections `s` (`faceEquiv` is the bijection), and the face of `t` lies in the face of `s` iff `t` extends `s`. The page's `F(I′)` is the open face; `faceSet` is its closure. |
| 76.67 | 49 | margin NB: the elements of `𝔹` ↔ the facets; `σF` is the unique facet not meeting `F` (supporting hyperplanes parallel) |  | `Grothendieck.Folder76CubeFaces.faceSet_facetSection_injective`, `Grothendieck.Folder76CubeFaces.exists_facetSection`, `Grothendieck.Folder76CubeFaces.disjoint_faceSet_facetSection_iff` | proved | `(i, b) ↦` the facet of `{(i, b)}` is injective, and every facet (dimension `n − 1`, `rank_eq`, `card_facetSection`) is one of them; the facets not meeting the facet of `(i, b)` are exactly the facet of `(i, ¬b)`, which is `σF` (`flip_facetSection`). The parenthesis on the supporting hyperplanes, of uncertain reading, is not formalised. |
| 76.68 | 49 | Proposition: `p ↦ 𝒫(p)` is fully faithful from surjections (with isomorphisms) to posets; `𝔹` = the minimal elements of `𝒫 − {∅}`; `p(b) = p(b′) ⇔ b = b′` or `C_b ∩ C_{b′} = ∅` |  | — | not formalised | Right (the reading); not stated in Lean. |
| 76.69 | 50 | Corollaire: `Isom((𝔹, σ), (𝔹′, σ′)) → Isom_aff(C, C′) → Isom_ord(Comb C, Comb C′)` bijections; `Aut((𝔹, σ))` = commutant of `σ` in `𝔖_𝔹`, `≃ 𝔖_I · {±1}^I` |  | `Grothendieck.Folder76Hyperoctahedral.eq_signed`, `Grothendieck.Folder76Hyperoctahedral.card_centralizer` | partial | The description of the commutant is proved (signed permutations, `2ⁿ n!`; the signed permutation is determined by its data, `signed_injective`); the bijections `α`, `β` with affine and order isomorphisms are not (faces of polytopes). |
| 76.70 | 50 | Dém: `βα` bijective, `β` injective since an isomorphism is known on the extreme points |  | — | not formalised | The proof of 76.69. |
| 76.71 | 50 | NB: « Au lieu de `Isom_aff(C, C′)` on peut aussi écrire `Isom_proj(C, C′)` » |  | `Grothendieck.Folder76Projective.page50_proj_one` | refuted | False for `n = 1`: `t ↦ (2t + 1)/(t + 2)` maps `[−1, 1]` onto itself fixing `±1` and is not affine. Right for `n ≥ 2` (the vertices contain a projective frame; the reading), not formalised. Book IV marks « peut » struck in « on peut aussi écrire »; same assertion either way ([review/transcriptions.md](review/transcriptions.md)). |
| 76.72 | 50 | Corollaire: the faces of a cube are cubes |  | `Grothendieck.Folder76CubeFaces.faceEmbed_injective_and_image` | proved | The face of `s` is the image of the cube `[−1, 1]^d`, `d = #{i ∣ s i = none}` its dimension (`rank_eq`), by an injective affine map. The page says « facettes » for faces. |
| 76.73 | 51 | Prop: `Aut(C)` is simply transitive on `Drap(C)` (« régulier ») |  | `Grothendieck.Folder76Hyperoctahedral.page51` | proved | On the maquette: complete flags as maximal chains of partial sections. The passage to the flags of the convex cube is 76.66 (faces ↔ partial sections, order reversed: `isFaceOf_cube_iff`, `faceSet_subset_faceSet_iff`); the bijection of maximal chains with complete flags of faces is not stated as one Lean statement. His proof goes through the count and the Lemma (76.75). |
| 76.74 | 51 | a face of dimension `d` lies in `n − d` faces of dimension `d + 1`, so `card Drap(C) = 2ⁿ n!`, « qui est aussi l'ordre de `Aut(C)` » |  | `Grothendieck.Folder76Hyperoctahedral.card_flags`, `Grothendieck.Folder76Hyperoctahedral.card_centralizer` | proved | The two counts; the local count `n − d` is not stated separately. |
| 76.75 | 51 | Lemme: an automorphism of a convex polytope fixing a flag is the identity; proof by induction (a symmetry would exchange the half-spaces) | `C` convex polytope | — | not formalised | Faces of polytopes are not in Mathlib. For the cube it follows from `page51`. |
| 76.76 | 51–52 | Corollaire: `u ↦ u(D₀)`, `Isom(C₀, C) ≃ Drap(C)`; `Drap(C)` a right `G₀`-torsor, a left torsor under `Aut(C)` « qui est le commutant de `G₀` » |  | `Grothendieck.Folder76Hyperoctahedral.page51` | partial | For `C = C₀` on one maquette; isomorphisms between two cubes and the torsor structures are not set up. |
| 76.77 | 52 | the functor `C ↦ Drap(C)` from `n`-cubes to right `G₀`-torsors is an equivalence of categories |  | — | not formalised | Not set up. |
| 76.78 | 52 | NB: the standard cube `𝔹 = [1, n] × {±1}` with the flag of the constant section `1` restricted to `[1, i]`; `G₀ ≃ {±1}ⁿ · 𝔖_n ≃ Aut(C_n)`, « produit ½ direct » |  | `Grothendieck.Folder76Hyperoctahedral.eq_signed`, `Grothendieck.Folder76Hyperoctahedral.card_centralizer` | partial | The bijection with `𝔖_n × {±1}ⁿ`; the standard flag is the definition `stdFlag` (with `isFlag_stdFlag`); the semidirect group law is not stated. |
| 76.79 | 53 | the symmetry of the cube is `−id`; combinatorially `I′ ↦ σI′`; on the maquette `σ` |  | `Grothendieck.Folder76CubeFaces.neg_mem_faceSet_iff` | proved | `−x` is in the face of `s` iff `x` is in the face of `σs` (the two points over each `i` exchanged). |
| 76.80 | 53 | for every face `F ≠ C`, `F` and `σF` do not meet; for a facet, `σF` is a facet not meeting `F` |  | `Grothendieck.Folder76CubeFaces.neg_notMem_of_ne_cube`, `Grothendieck.Folder76CubeFaces.disjoint_faceSet_facetSection_iff` | proved | A face other than `C` does not meet its image under `σ`; for facets see 76.67. |
| 76.81 | 53 | the centre of `Aut(C)` is `{1, σ}` [NB for `n ≥ 3` the centre of `𝔖_I` is trivial]; `σ` the unique central element `≠ 1` |  | `Grothendieck.Folder76Hyperoctahedral.page53_center` | proved | For every `n` (the sign changes at one coordinate suffice; the page's argument is for `n ≥ 3`). That `σ` commutes with every automorphism is the helper `antipody_commute`. |
| 76.82 | 53 | `c_d = C(n, d) 2^{n−d}` faces of dimension `d` |  | `Grothendieck.Folder76CubeFaces.faceCountDim_eq` | proved | Faces of dimension `d` = faces of KalaiD5 rank `d + 1`. |
| 76.83 | 53 | boxed Euler–Poincaré `Σ₀ⁿ (−1)^d c_d = 1` |  | `Grothendieck.Folder76CubeFaces.sum_neg_one_pow_mul_faceCountDim` | proved | His computation (`(1 − 2)ⁿ`). The remark after the box, « valable en fait pour tt polyèdre convexe de dim `n` ! », is right (Euler's relation, counting `C` itself) and not formalised. |
| 76.84 | 54 | `ω_C = ω_E ≃ ω_I ∧ ⋀_{i∈I} 𝔹ᵢ`; `σ` acts on `ω_C` by `(−1)ⁿ` |  | — | not formalised | Contracted products of torsors are not set up; the sign is 76.85. |
| 76.85 | 54 | Prop: the antipody preserves the orientation iff `n` is even |  | `Grothendieck.Folder76Hyperoctahedral.page54` | proved | `det(−id) = (−1)ⁿ > 0` iff `n` even. |
| 76.86 | 54 | Cor: for `n` odd, `Aut(C) ≃ Aut⁺(C) × {±1}` |  | — | not formalised | The orientation character is now set up (`Grothendieck.Folder76CubeAutomorphisms.orient`, of index 2 by `two_mul_card_autPlus`, the antipody of sign `(−1)ⁿ` by `orient_antipody`), but the product decomposition is not stated in Lean. |
| 76.87 | 54 | NB, Indication, Solution: an orientation is a partition `D = D⁺ ⊔ D⁻` exchanged by every `σᵢ`; « il y a exactement 2 telles partitions » |  | `Grothendieck.Folder76Orientations.ncard_setOf_isOrientation` | partial | Proved for any connected flag structure with one orientation (with `isBalancedPartition_flagGraph_iff`, and `exists_isOrientation_of_involutions` for polygons); for the cube or a convex polytope the connectedness and the existence are not formalised. « `σᵢ` (`1 ≤ i ≤ n`) » for `0 ≤ i ≤ n − 1` is a misprint ([errata](errata.md)). |
| 76.88 | 55 | Prop: `Aut(C) → Aut_ord(Fac C) → Aut(Rep C)` injective, `Aut_ord(Fac C)` free on `Rep(C)`; proof by induction and a « argument topologique de connexité » | `C` convex polytope | — | not formalised | The connectivity is Balinski's theorem (the reading). Faces of polytopes are not in Mathlib. |
| 76.89 | 55–56 | Déf: régulier (`Aut_aff(C)` transitive, hence simply, on `Rep(C)`); homogène (constants `d_i`); `card Rep(C) = d₀ ⋯ d_{n−1}` (« car `d_n = 1` ») |  | — | not formalised | Indices confused on the page (both transcriptions differ: `Fac_{i+1}` / `Fac_{i−1}`); with `d_i` counted downward the formula is right (the reading). |
| 76.90 | 56 | régulier ⇒ homogène; `N ∣ N_c ∣ R`; `C` régulier ⇔ `N = R`, and then `N = N_c = d₀ ⋯ d_{n−1}` |  | `Grothendieck.Folder76Hyperoctahedral.card_centralizer`, `Grothendieck.Folder76Hyperoctahedral.card_flags` | partial | For the cube `N = R = 2ⁿ n!`; the general statement (a subgroup, then a free action) is not set up. |
| 76.91 | 56 | the orientation set `ω(C)` depends only on `Φ(C) = Fac(C)`; `Aut_ord(Φ(C)) → {±1}`; the antipody has signature `(−1)ⁿ` |  | `Grothendieck.Folder76Hyperoctahedral.page54` | partial | The last clause is proved; the rest is 76.87 and not set up for polytopes. |
| 76.92 | 57 | an automorphism decomposes `I` into orbits, `C = ∏ C_α`, `u = ∏ u_α`; reduction to `u_I` transitive |  | — | not formalised | Signed cycle decomposition; not in Mathlib. |
| 76.93 | 57–58 | two cases: a) two orbits, `𝔹 ≃ ε × I`, `u = id_ε × u_I`; b) « cas tordu », one orbit, determined by `n` |  | — | not formalised | On the facsimile (pp. 57–58) the formula reads `u = id_ε × u_I`, the first factor overwritten and an `id_I` struck before `u_I`, and p. 58 continues « où `u_ε` est la perm. non identique de `ε` ». In case a) `u` fixes both orbits, so the clause does not fit `u`; it fits `σ = u_ε × id_I`, which exchanges them, and may be left from a first version of the formula (a doubt; [review/transcriptions.md](review/transcriptions.md)). |
| 76.94 | 58 | the conjugacy classes of `Aut(C_n) = {±1}ⁿ · 𝔖_n` are given by two sequences `α_i^+`, `α_i^−` with `Σ i(α_i^+ + α_i^−) = n` |  | — | not formalised | Classical (signed cycle types; the reading). Mathlib has cycle types of permutations only. |
| 76.95 | 58–59 | fixed faces ↔ `u`-stable partial sections; their number is `3^{Σ α_i^+}` (`C` included) |  | — | not formalised | Right (the reading). « stables par `I` » for « par `u` ». |
| 76.96 | 59 | boxed: `Σ f_d t^d = ∏ (1 + 2t^i)^{α_i^+}`, `f_d` the fixed faces of codimension `d` |  | — | not formalised | Right (the reading); for `u = 1` it is `(1 + 2t)ⁿ`, the face count of 76.82. Book IV reads the exponent `α_n^+`. |
| 76.97 | 59 | `n = 3`, indecomposable: `e₁ → e₂ → e₃ → e₁`, a rotation of order 3 with 2 fixed proper faces; the twisted one, of order 6, its product with the antipody (« vaut chaque fois que `n` est impair ») |  | `Grothendieck.Folder76CubeAutomorphisms.page60_classes`, `Grothendieck.Folder76CubeAutomorphisms.page59_60_antipody` | partial | The two classes, their orders 3 and 6, the margins `+, 8`, `−, 8` (sign of the orientation character, class size), and the twisted one conjugate to the non-twisted one composed with the antipody: proved for `n = 3` by computation. The two fixed proper faces and the general NB (`n` odd) are not formalised. |
| 76.98 | 60 | `n = 3`, two cycles: the four classes, orders 2, 2, 4, 4, their geometric names; margins `−, 6`, `+, 6`, `+, 6`, `−, 6` |  | `Grothendieck.Folder76CubeAutomorphisms.page60_classes`, `Grothendieck.Folder76CubeAutomorphisms.page59_60_antipody` | proved | The four automorphisms as written represent four distinct classes, with the margins `−, 6`, `+, 6`, `+, 6`, `−, 6` (orientation sign, class size) and orders 2, 2, 4, 4; 2° and 4° are conjugate to 1° and 3° composed with the antipody. The geometric names (plane reflection, edge half-turn, face quarter-turn, rotatory reflection) are those of the linear maps written, not separately stated. |
| 76.99 | 60 | `n = 3`, three cycles: identity, coordinate plane reflection, coordinate axis half-turn, antipody; margins `+, 1`, `−, 3`, `+, 3`, `−, 1` |  | `Grothendieck.Folder76CubeAutomorphisms.page60_classes` | proved | The four automorphisms as written, with the margins `+, 1`, `−, 3`, `+, 3`, `−, 1` and orders 1, 2, 2, 2; the names are those of the linear maps written. |
| 76.100 | 60 | « En tout il y a 10 classes ? (`10 = 2 + 4 + 4`) » |  | `Grothendieck.Folder76CubeAutomorphisms.card_conjClasses_three`, `Grothendieck.Folder76CubeAutomorphisms.page60_classes` | proved | `Aut(C₃)` has ten conjugacy classes (480 commuting pairs, by `decide`, and the class equation), and the ten automorphisms of pp. 59–60 represent them (distinguished by orientation sign, class size and order). On the facsimile « 10 » is written over « 14 »; the mark after « classes » is small, a « ? » or a comma ([review/transcriptions.md](review/transcriptions.md)). The grouping `10 = 2 + 4 + 4` is by the number of cycles of `u_I`; the classification by `α_i^±` (76.94) is not used. |
| 76.101 | 60 | Prop: if `u x = ±x` for every vertex `x`, then « (si `n ≥ 3`) » `u` is the identity or the antipody |  | `Grothendieck.Folder76Hyperoctahedral.page60`, `Grothendieck.Folder76Hyperoctahedral.page60_two` | proved | For every `n ≥ 3`; the hypothesis, added between the lines, is needed (the exchange of coordinates of the square). |
| 76.102 | 60 | « Donc » `Aut(C)/(±1) ↪ Aut(Φ₀(C)/σ)`; for `n` odd `Aut⁺(C) ↪ Aut(Φ₀(C))` |  | `Grothendieck.Folder76CubeAutomorphisms.page60_ker`, `Grothendieck.Folder76CubeAutomorphisms.page60_vertices`, `Grothendieck.Folder76CubeAutomorphisms.page60_odd` | proved | The action of `Aut(C)` on the diagonals `Φ₀(C)/σ` is set up (`diagHom`); for `n ≥ 3` its kernel is `{1, σ}` (`page60_ker`, from `page60`). The second line, `Aut⁺(C) ↪ Aut(Φ₀(C))` for `n` odd, holds for every `n` (`page60_vertices`: `Aut(C)` is faithful on the vertices); the finer injection into `Aut(Φ₀(C)/σ)` that p. 61 uses is `page60_odd` (`n ≥ 3` odd). `Aut⁺(C)` is the kernel of the orientation character `orient` (determinant of `eᵢ ↦ ±e_{π i}`). |
| 76.103 | 61 | Corollaire: for `n = 3`, `Aut⁺(C) ≃ Aut_ens(Φ₀(C)/σ)`, a set of 4 elements |  | `Grothendieck.Folder76CubeAutomorphisms.page61` | proved | `page61`: `Aut⁺(C₃) → Aut_ens(Φ₀(C₃)/σ)` is bijective and `Φ₀(C₃)/σ` has 4 elements (`page61Equiv : Aut⁺(C₃) ≃* 𝔖(Φ₀(C₃)/σ)`); injectivity from `page60_odd`, `card Aut⁺(C₃) = 24` from `two_mul_card_autPlus` (index 2). |
| 76.104 | 61 | Corollaire: `C ↦ Φ₀(C)/σ` is an equivalence from oriented 3-cubes to sets of 4 elements (with isomorphisms) |  | — | not formalised | Not set up. |
| 76.105 | 61 | cube gauche: `∂C/σ ≃ E^*/ℝ^* = P(E)`, the real projective space of dimension `n − 1`; `C̃ = ∐_{F∈Φ**} p(F)` |  | — | not formalised | Topology of `P(E)` is not used in Mathlib this way. |
| 76.106 | 61 | NB: for `F ∈ Φ**`, `F̄ → P(E)` is injective |  | `Grothendieck.Folder76CubeFaces.injOn_span_singleton` | proved | Two points of `F̄` on one line through the origin are equal: a coordinate is constant `±1` on `F̄` (`exists_coord_of_ne_cube`). |
| 76.107 | 61 | NB: `F̄ ∩ F̄′ ≠ ∅` and `F̄ ∩ σF̄′ ≠ ∅` do not exclude each other; `p(F̄) ∩ p(F̄′)` not necessarily connected, connected if not both |  | — | not formalised | Right (the reading). |
| 76.108 | 61 | `p(F̄) ∩ p(F̄′) = ∅` if `F̄ ∩ F̄′ = F̄ ∩ σF̄′ = ∅`, else `[p(F̄) ∩ p(F̄′)] ∪ [p(F̄) ∩ p(F̄′)]` |  | — | reading to check | The second bracket is overwritten (both transcriptions; on the facsimile a stroke over the `∩` may be a `σ`); the reading writes `p(F̄ ∩ F̄′) ∪ p(F̄ ∩ σF̄′)`. |
| 76.109 | 62 | `[p(F̄) ⊂ p(F̄′)] ⇔ F̄ ⊂ F̄′` |  | `Grothendieck.Folder76Projective.page62`, `Grothendieck.Folder76CubeFaces.image_span_singleton_subset_iff` | corrected | As written it fails for two opposite facets (same image, not contained; `page62`). The figure beside it identifies the opposite sides `a`, `c` of the square; for faces up to `σ`, « `F̄ ⊂ F̄′` or `F̄ ⊂ σF̄′` », it is proved for all faces (`image_span_singleton_subset_iff`). |
| 76.110 | 62 | NB: a decomposition of `P_ℝ(E)` into topological cells, two of which meet in a cell or two disjoint cells; its poset is `Φ**/σ`, opposite to `Φ*/σ` |  | — | not formalised | A regular CW complex (the hemicube for `n = 3`; the reading). |
| 76.111 | 62 | `Aut(C)/σ → Aut_proj C̃ → Aut_ord(Φ(C̃))`: the first injective, the second evidently; is the composite surjective ? (`n ≥ 3`) |  | — | not formalised | A question; the reading answers yes for all `n ≥ 3` by its own argument. |
| 76.112 | 62 | for `n` odd, `(𝓗, σ)` is recovered as the oriented canonical cover of `C̃`, and every automorphism of `Φ(C̃)` comes from an oriented automorphism; « Cas `n` pair : à examiner… » |  | — | not formalised | Not set up. |

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 76 is in Book IV of the second transcription (scan number = our
   page + 1, checked on pp. 2, 6, 8, 22–25, 38, 45, 47, 49–62). The disagreements that bear on a
   statement are in [review/transcriptions.md](review/transcriptions.md). The facsimile was
   consulted for pp. 38, 50, 57, 58, 60, 61 and 62 (view only).
2. **What is false, and what is not.** Three statements are false as written, unstruck and read
   the same in both transcriptions: the Poincaré series of p. 45 (inverted, *corrected*), the NB of
   p. 50 for the segment (*refuted*, right for `n ≥ 2`), and « `p(F̄) ⊂ p(F̄′) ⇔ F̄ ⊂ F̄′` » of
   p. 62 (false as written; the statement up to `σ`, which the figure beside it shows, is proved:
   *corrected*).
   Not counted false: the characterisation of p. 2 (marked « Vérifier »), the manifold criterion
   of p. 6, the two remarks of p. 25 and Th. 1 of p. 38, which the reading finds false or too
   strong but which are not refuted in Lean; the « (si `n ≥ 3`) » of p. 60, which is needed and
   proved needed; the centre of p. 53, which holds for every `n`.
3. **Models.** The cube is taken on its maquette `𝔹 = Fin n × Bool`: automorphisms are the
   permutations commuting with `σ`, vertices the sections, complete flags the maximal chains of
   partial sections. That these are the affine automorphisms, vertices and flags of the convex
   cube `[−1, 1]ⁿ` is the page's own Proposition and Corollary (76.66, 76.69): faces ↔ partial
   sections, with the order, is `Folder76CubeFaces.lean` (GAP #343, #391); the affine side of the
   Corollary (`Aut((𝔹, σ)) ≃ Aut_aff(C)`) is not formalised.
4. **What is ours.** The names hyperoctahedral group, signed cycle type, hemicube, regular CW
   complex, Balinski's theorem, simplicial poset, and the answers to the questions of pp. 60 and
   62, are the reading's or the edition's, not the page's.
5. **Earlier Lean.** `Folder76.lean` (pp. 20–28) and `Folder76Orientations.lean` (p. 54) predate
   this register (finding `76-flag-presheaf-gset-lemma`, and GAP #339); they are entered with the
   statement they prove, compared with the page. `Folder76Orientations.lean` is, by its own note,
   not attached to p. 54 for the cube: 76.87 is *partial*.
