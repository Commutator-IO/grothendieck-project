# Chapter 1 — Generalised cubic complexes (folder 74)

*Complexes cubiques*, notes in his hand, undated (the inventory gives « à partir de 1976 »),
folder 74: 135 facsimile pages, of which 117 carry mathematics. Despite the title, these are not
cubical complexes: the « complexes cubiques » are the graph of the twenty-seven lines of a cubic
surface (two lines linked when they meet) and the family of graphs it belongs to, the
generalised quadrangles of order `(2, c)` for `c = 1, 2, 4` (a name the pages do not use).
Lean: `Grothendieck/Combinatorics/Folder74.lean` (pp. 92–103, 116, before this register),
`Grothendieck/Combinatorics/Folder74Loops.lean`, `Grothendieck/Combinatorics/Folder74Symmetries.lean`
and `Grothendieck/Combinatorics/Folder74Lines.lean` (GAP #348; answers to the fresh-reader
review, #351, #352), `Folder74Counts.lean` (#398), `Folder74Hexagons.lean` (#403),
`Folder74Transitive.lean` (#405), `Folder74Orders.lean` (#407), `Folder74Shadows.lean` (#409, #410)
and `Folder74Categories.lean` (#411), in the same directory, with the model of the 27 lines of
`Grothendieck/Geometry/Folder69.lean` and `Folder69SkewPairs.lean`. Issues #304 (folder 74) and
#349, method of #203 and #235.
[Back to the register](README.md).

## 1. What the chapter does

A graph in which every edge lies in exactly one triangle, and every vertex off a triangle is
linked to exactly one of its vertices (axioms 1 and 2 of p. 92). The finite non-degenerate ones
have `3(1 + 2c)` vertices, `c` being the number of triangles through a vertex minus one, and the
pages meet `c = 0` (a triangle, `T₋₁`), `c = 1` (the pavé `3 × 3`, `T₀`), `c = 2` (the fifteen
duads of a six-set, `T₁`, p. 59) and `c = 4` (the twenty-seven lines, `T₂`, the « graphe
cubique »). The leaves are loose and partly out of order.

- **Ternary relations and loops (pp. 1–16).** Relations `Γ ⊂ E₁ × E₂ × E₃` in which two
  coordinates determine the third, bitorsors, the functor from groups, and the homomorphism lemma
  of p. 5 that makes it fully faithful; the loop structure of a pointed relation (pp. 10–12); the
  group case and the same computation without associativity (pp. 13–15); p. 16 (small loops) is
  struck.
- **A graph on a group (p. 18)**, and **the twenty-seven in Schläfli's notation (pp. 20–30)**:
  triads, hexagons, the counts `27, 36, 40, 45, 72, 120, 720`, roots and the diagram `E₆`.
- **Central extensions (pp. 32–39)** of `Γ = Ker(V^I → V)`: the maps `z_ρ`, second differences
  and bi-additive `μ`, the universal module, the canonical extension for `dim V = 2` over `𝔽₂`.
- **The cubic graph (pp. 41–70)**: discrete and bidiscrete parts, triads « linked », « opposed »,
  « biliées », hexagons of triads, bitriangles (pavés), the description by three disjoint
  bitriangles (pp. 50–52), `T₁(B)` (p. 59), the distribution `ν_τ` (p. 64), pavés and triads.
- **Coverings and polygons (pp. 72–90)**: the diagram `Tria' → Hex → triHex`, hexagons as
  `(τ, ε, ε', φ)`, polygons with `3 ≤ n ≤ 6` sides and their groups, squares and hexagons in a
  pavé, products and coproducts of graphs, the self-dual pavé.
- **Generalised cubic complexes (pp. 92–105)**: the axioms around a triangle `t₀`, Props 1–5, the
  Scholie, the reduction to (I) a Latin square and (II) double covers.
- **Automorphisms (pp. 106–116)**: the symmetries `σ_t`, the group `G°` they generate, its
  transitivity, lemmas, the orders for `c = 1, 2`, and the elementary abelian case of p. 116.
- **The tower `T₋₁ ⊂ T₀ ⊂ T₁ ⊂ T₂` (pp. 117–123)**: counts of embedded and pinned substructures.
- **Last leaves (pp. 124–135)**: relations between the `σ_t`, `V = 𝔽₂^I` and the map `u` of
  p. 128, the axioms in terms of triangles, diagrams `A_n`, prisms, squares centred at a point.

Mathlib has simple graphs, their isomorphisms and products (`□`), finite groups, quadratic forms;
it does not have loops or quasigroups, bitorsors, central extensions in this generality, the
Picard lattice of a cubic surface or root systems of type `E₆` with their Weyl groups, generalised
quadrangles, nor the categories `(Ens)_{…}` of finite sets with structure the pages use throughout.
The Lean therefore proves the algebraic lemmas of pp. 5–39 and 128 as stated, the structure of a
graph satisfying axioms 1 and 2 around a triangle (pp. 92–106) and the transitivity of `G°`
(pp. 107–114) in general, and the statements on
the three graphs `c = 1, 2, 4` on explicit models: the pavé on `Fin 9`, the
duads on `Fin 15`, the 27 lines on `Fin 27` (`Folder69.C`), by a computation on one triad, base or
pavé carried to the others by the automorphisms, and by double counting. Of the equivalences of
categories of finite sets with structure, which fill most of pp. 46–60, two are proved, (17) and
(18) of pp. 58–59; the others are *not formalised*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| graphe, sommets « liés » | simple graph, adjacent vertices | Mathlib `SimpleGraph` |
| triangle, triade, base (hexaplet), bibase | triangle, independent 3-set, independent 6-set (a « six »), double-six | `Grothendieck.Folder74Lines.triangles`, `Grothendieck.Folder74Lines.triads` |
| complexe cubique généralisé, graphe trialitaire, axiomes 1, 2, (C) | generalised quadrangle of order `(2, c)` (collinearity graph) | `Grothendieck.Folder74.Axiom1`, `Grothendieck.Folder74.Axiom2`, `Grothendieck.Folder74.AxiomC` |
| `t₀`, `Ẽ_α`, `σ_α`, `E_α = Ẽ_α/σ_α`, `Γ̃`, `Γ` | base triangle, the neighbours of `α` off `t₀`, the involution, its quotient, upper triangles, the Latin square | `Grothendieck.Folder74.Config` |
| `c = card E_a`, `T_ν`, `c = 2^ν` | order `(2, c)`; `T₋₁, T₀, T₁, T₂` for `c = 0, 1, 2, 4` | — |
| bitriangle, pavé | the `3 × 3` grid (rook graph), Steiner trihedral pair (the reading) | `Grothendieck.Folder74.rook` |
| graphe cubique | the 27 lines of a cubic surface | `Grothendieck.Folder69.C` |
| `T₁(B)` | the duads of a six-set, linked when disjoint (`GQ(2, 2)`) | `Grothendieck.Folder74.duad` |
| `σ_t`, `G°`, `G` | the symmetry of a triangle, the group they generate, `Aut` | `Grothendieck.Folder74.Config.sym`, `Grothendieck.Folder74.symB` |
| `ν_τ(x)` | number of points of the triad `τ` linked to `x` | `Grothendieck.Folder74Lines.nu` |
| `ξᵢ, ξ'ᵢ, ξᵢⱼ` | Schläfli's `aᵢ, bᵢ, cᵢⱼ` | — |
| `ω(I)` | the two circular orders on a three-set | — |

Homonymies: « bibase » (p. 28: a double-six) and « bitriade » (p. 46: a hexagon), close in his hand, « triades liées » (p. 46;
p. 68 « parallèles »), `Γ` (a ternary relation, pp. 1–16; `Ker(V^I → V)`, pp. 32–39; the Latin
square, pp. 101–103), `I` (a three-set; a basis on p. 38; the triangles at a point on p. 127).

## 3. Results, in the order of the pages

Every labelled statement of the folder, and every unlabelled claim a later page uses, is a row of
the status table (§ 4), numbered `74.1` to `74.141`, with `74.82a` added after the fresh-reader
review. Pages 5 and 6 are taken in the order of the
argument (p. 5 continues p. 6).

### I. Ternary relations, bitorsors, loops (pp. 1–15): 74.1–74.13

The bitorsor pages are partly illegible (74.1–74.3). The functor `φ` from groups to ternary
relations is fully faithful (74.4) by the lemma of p. 5: three maps `u₁, u₂, u₃` with `uᵢ(1) = 1`
and `xyz = 1 ⇒ u₁(x)u₂(y)u₃(z) = 1` are one homomorphism (74.5, `page5`, his proof). His question
whether `φ` is an equivalence (74.6) is left open on the page. For a pointed relation, p. 10
writes `σ₂σ₁ = σ₃σ₂ = σ₁σ₃ = id`: these are not consequences of the conditions a)–c) written there
(`page10_needs_page8`, the relation `x + z = y` on `ℤ/3`), but of the hypothesis `u₁u₂u₃ = id`
admitted on p. 8 (74.8, *partial*). With them, p. 12 gets a loop: `e` a two-sided unit, `σx` a
two-sided inverse (74.9, `page12`). The group case of p. 13 is `page13` (74.11). The identities of
pp. 14–15 in a loop are not formalised. Page 16 is struck; its computations (loops of order 2 and
3 are groups) are nevertheless checked (`loop_three_assoc`), with a non-associative loop of
order 5 (`loop_five_not_assoc`).

### II–III. A graph on a group; the twenty-seven (pp. 18–30): 74.14–74.23

The claim of p. 18 stops at « c) » (74.14). On the 27 lines, the counts of p. 20 and p. 64 agree
(74.15, `page64`); 720 triads (74.16, `card_triads`) and 45 triangles (74.21, `card_triangles`) are
proved, and the 72 bases (74.21, `card_bases`) and 120 pavés (74.17, `card_paves`) are counted by
double counting against the triads (#349 step 3), as are the 36 double-sixes (`card_bibases`), the
120 hexagons of triads (`card_hexagons`) and the 40 trihexagons (`card_trihexagons`). The
stabilisers of a triad and of a pavé have orders 72 and 432 (74.16–74.17); that of a triad is
`𝔖₃ × 𝔖₃ × 𝔖₂` (74.16, `page25_triad_struct`), that of a pavé `(𝔖₃ × 𝔖₃ × 𝔖₃) · 𝔖₂`
(74.17, `page25_pave_struct`). The stabiliser of a trihexagon has order `1296 = 3⁴ 2⁴` and acts
faithfully on its nine bitriads (74.17, 74.53, `card_stabT`, `page25_bit9`).
The root computations of pp. 26–27 are read with doubt (74.18–74.19).

### IV–V. Central extensions; pentagons (pp. 32–44): 74.24–74.37

The second-difference lemma of p. 35 is proved as on the page (74.27–74.28: `μ` bi-additive, the
solutions a torsor under the homomorphisms), and so are p. 38's `μ(x, x) = −2λ(x)` (74.32) and the
quadratic form of p. 39 (74.34). The commutator formula of p. 33 (74.26) has, by the reading's
check, the opposite sign; the extensions themselves are not set up.

### VI. The cubic graph: triads, bitriangles (pp. 46–60): 74.38–74.60

On the 27 lines, every triad is linked to exactly two triads (`page47`), which partition the six
points linked to none of it (74.42), and the points linked to all of it form the opposite triad
(74.43). The description of p. 52 by pairs of a nine-set fibred in three is isomorphic to the
graph of the 27 lines (74.52, `page52`). `T₁(B)` of p. 59 satisfies the axioms with `c = 2` and has
six discrete five-sets, two through each point (74.59).

The Proposition of p. 46 and its consequences are proved: the graph of linked triads is a sum of
120 hexagons (74.40, `page46_1`), where opposite triads are opposite and biliées triads at distance
two (74.41); the construction of the hexagon (74.44, `page47_6`), the 240 triangles of biliées
triads (74.45, `page47_7`), their pavés (74.46–74.48), and the bijection from the hexagons to the
pavés (74.49, `page49_12`). For (17), the complement of a `T₁` is a bibase, and the categories of
the cubic graphs with a `T₁`, of those with a bibase, and `(Ens)₆ × (Ens)₂` are equivalent (74.58,
`page58_17`, `page58_17_equiv`); for (18), `B ↦ T₁(B)` is an equivalence (74.59, `page59_18`). The
groups of p. 50 are proved (74.50): `G̃ ≃ 𝔖_F × 𝔖_Q`, of order 36, onto the inner automorphisms of
`X̃`, its orbits, and `G̃°` of order 18 with the six triads of `H` as orbits (`page50_alpha`,
`page50_even`, `card_evenOn_pave`); the doubtful bracket on `𝔖_F`, `𝔖_Q` is proved in its natural
reading (`page50_simply`). The group of three disjoint pavés has four orbits on the triads, of 18,
162, 216 and 324 (74.60, `page60_orbits`), as the page has it after « trois » is struck; the contiguous
triads of each are counted by orbit (`page60_contig`), and the 18 are the triads in the `X_α` (74.54,
`orb_zero`), labelled by the couples `(i, α)` with their opposite, linked and biliées triads
(`page53_labels`, `page53_linked`, `page53_bilie`); the triangles of `X_α` are the bijections
`I_β → I_γ` (74.56, `page56_triangles`). The coorientations and the other equivalences of pp. 46–58 are not formalised.

### VII. Pavés and triads (pp. 61–70): 74.61–74.72

The distribution `ν_τ = 0, 1, 2, 3` on `6, 9, 6, 3` points (74.66, `page64`) is proved on the 27
lines, with the opposite triad, the six points `ν = 0` and the six points `ν = 2` forming
hexagons, and the nine `ν = 1` a pavé (`page64_bit`, `page64_hbar`). A triad lies in exactly one
pavé (74.64, `page63`), and there are 120 pavés (74.62, `card_paves`). The breakdown
`1 + 2 + 27 + 54 + 36` of the 120 relative to one pavé is proved (74.62, `page62`), with six
bitriangles per triangle of the pavé (74.63, `page63_triangle`), and so are the couples `(a, u)`
of p. 62, read as the 27 bitriangles meeting the pavé in a star (74.62, `page62_au`), and the type
III of p. 63, met by the two other pavés of the trihexagon in triangles too (74.63,
`page63_typeIII`), and in the model of p. 52 these are the transitive systems of isomorphisms between
the `I_α` (`page63_system`). The triangles of biliées triads are counted by orbit (74.61,
`page61_triangles`), and the inverse bijection hexagons → triads is proved (74.65,
`page64_inverse`).
The six triads of a hexagon have the same pavé (74.67, `page65`). Pages 68–70 are proved for one
pavé `X`: the shadows and their fibres (74.69), the two pavés of `S ∖ X` (74.71), the three `T₁`
containing `X` and the orbits of the symmetries of `X` (74.72). Point 3) of p. 68 is *corrected*
(74.70): the triads of `X` parallel to `t` are linked to its opposite, not to `t`. In 6) of
pp. 69–70 the shorter criterion (« ou seulement le triangle ») is false, and the bijections
`X₁ ≃ I₁ × I₀`, `X₂ ≃ I₂ × I₀` are proved (74.71, *corrected*, `page69_6`).

### VIII–IX. Coverings, polygons, squares (pp. 72–90): 74.73–74.88

The diagram of coverings of p. 72 is proved: the 360 pairs `Tria'` of opposite triads
(`page72_tria'`), the degrees 2, 3, 3, 2 of `tria → Tria' → Hex` and `tria → Trtria → Hex`, and
the cartesian square (74.73, `page72_diagram`). The diagrams of coverings attached to a hexagon
or a square, and their stabilisers in `D₄`, `D₆ ≃ 𝔖₂ × 𝔖₃`, are not formalised, nor the Question
of p. 83 on graphs with an « enveloppe » (74.82a). The squares of a pavé, their centres and the sides cut by the points of
`Y` are proved (74.82, `page81_squares`, `page82_opp`), and so are the anti-squares and their four
pavés (74.83, `page84_antisquares`, `page85_four`). The Proposition of p. 86, the pavé is self-dual, is
proved (74.85, `page86`); so are opposition as a fixed-point-free involution and the products and
coproducts of doublets and segments of p. 87, for two factors (74.84, 74.86, `page86_opposition`,
`page87_segments`).

### X. Generalised cubic complexes (pp. 92–105): 74.89–74.107

The axioms of p. 92 and the structure around a triangle: Props 1–5, the Scholie, the Latin square
and its double covers, were proved before this register in `Folder74.lean` (#26, finding
`74-gq2t-latin-square-reduction`) and are entered here against the page (74.90–74.106). Axiom (C)
is `axiomC_iff` (74.89). The sentence of p. 97 holds with the bracketed (**) and the margin's
condition (Ka), which the page braces to (*) and (**) (`page97`); without (Ka) it fails
(`ka_needed`, 74.96). That axiom 2 for the upper triangles is automatic (p. 100) is `ax2_upper`
(74.103). The counts of p. 104 are on a page
barred by strokes, outside the count; they are restated on p. 120 (74.126).

### XI. Automorphisms (pp. 106–116): 74.108–74.122

`σ_t` is an automorphism with fixed set `t`, for every graph satisfying axioms 1 and 2
(74.108, `Config.page106a`). Proposition b) (74.109) is *corrected*: an involutive automorphism with
exactly three fixed points need not be a `σ_t`. The transpose of the pavé (`c = 1`, its fixed
points are a triad), the double transposition `(01)(23)` on the duads (`c = 2`, fixing the
triangle `01, 23, 45`), and, among the involutions of `W(E₆)` fixing a triangle of the 27 lines,
540 that are not one of the 45 `σ_t` (`c = 4`, a machine count outside Lean; one is
`page106b_fails_c4`): each moves a vertex to a vertex not linked to it, which no `σ_t` does. The
true characterisation is `Config.eq_sym_of_fix_adj`. The page hedges the proof (« C'est ± évident »), not the statement.
The Theorem of p. 107 (74.111, `page107`) is proved by his two lemmas (74.113–74.114) for every
graph satisfying axioms 1 and 2 with at least three triangles at each vertex; for `c = 1` no
product of `σ_t` sends a row edge to a column edge (`page107_c1`), the exception his margin makes,
and there `G° ≃ 𝔖₃ × 𝔖₃` has index 2 (74.120, `page115_c1`). For `c = 2`, `G = G°` has order 720
and is simply transitive on the pinned bitriangles (74.119, `page115_simply`). The Corollary of
p. 110 (74.115) is *corrected*: it fails for `c = 2` and holds for `c ≥ 3`, the hypothesis of
Lemma 1 of p. 111 (74.116), whose margin says that `c = 1, 2` are excluded. Lemma 2 of p. 113 is
not formalised (74.117);
p. 116 is in `Folder74.lean` (74.121).

### XII. The tower and its counts (pp. 117–123): 74.123–74.129

The counts `c'_{β,γ}` of p. 119 divided by `72` and `720` give the table of pp. 119–120 (`1, 10,
120` bitriangles, `1, 36` copies of `T₁`). Two closed formulas of p. 120 lack a factor `c`, and
`c_{0,γ}` on p. 119 has an extra factor `c − 1`; each disagrees with the table written beside it
(74.125, 74.127, `page119_120`, *corrected*).

### XIII. Last leaves (pp. 124–135): 74.130–74.141

The map `u(x) = x + δη(x)` of p. 128 is injective exactly when `card I = 1 + 2^ν` is even, i.e.
`ν = 0`, as the page says (74.133, `page128_injective_iff`): our transcription read
`ν ≠ 0` until 24 December 2026. On the 27 lines there is no band of three squares, hence no
pentagonal or hexagonal prism, but there are cubes (74.140, `page135_band`, `page135_prisms`,
`page135_cube`). The axioms in terms of triangles (p. 130) and the diagrams `A_n` (pp. 132–134)
are not formalised.

### Outside the count

Not his mathematics: pp. 2, 4, 7, 9, 11, 17, 19, 24, 31, 34, 36, 40, 42, 45 (blank or covers with a
pencilled number), 67 (a typed seminar programme), 71 (blank separator), 91 (cover « (33 p) »), 126
(cover « (9p) »), 122 (a printed examination cover; only his arithmetic `128 × 405 = 51840`), the
upper half of p. 41. Struck: the whole of p. 16 (checked anyway, `loop_three_assoc`), the
whole of p. 28 (barred in pencil, settled by Michel on the facsimile, 24 December 2026), with its
Proposition, once 74.20: the ordered triads (« parties 3-libres ») are conjugate; a triad `J` lies in
exactly two bases `I`, `I'` (proved, `page28_two_bases`, GAP #398), and one bibase contains
`(I ∖ J) ∪ (I' ∖ J)`; the first
b) of p. 10, the end of (8) on p. 47, the first (9) of p. 48, the NB of p. 49, the end of (14) on
p. 53, the bracket of p. 61, p. 104 (the counts in `c`, restated on p. 120), Prop. 6 of p. 100,
passages of pp. 108–110, p. 112, the « corollaire plus fort » of p. 114.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 74.1 | 1 | I: a ternary relation `Γ ⊂ E_i × E_j × E_k` in which any two coordinates determine the third (« Axiome »); the category `𝒞` |  | — | not formalised | A definition with its axiom; the axiom is that of a Latin square (the reading). Nothing to prove. |
| 74.2 | 1 | II: `E_i` bitorsors under `G_j`, `G_k`; for `x ∈ ∏ E_i`, the three conditions a₁)–a₃) on the diagonal action are « équivalentes » | `I` of cardinal 3 | — | not formalised | The introducing line is overwritten; bitorsors and the diagonal action are not set up. Statement partly illegible. |
| 74.3 | 1–3 | the conditions say `τ_{j,i}(x_k)τ_{i,k}(x_j)τ_{k,j}(x_i) = id`; the existence of `x` is equivalent to the outer isomorphisms `τ̃_{ij}` forming a transitive system; the orbit `Γ` satisfies the condition of I |  | — | not formalised | The connecting prose of pp. 1 and 3 is largely illegible (both transcriptions); outer isomorphisms of groups are not in Mathlib. |
| 74.4 | 6 | Prop.: the functor `φ : 𝒞' → 𝒞` is fully faithful (identifies `𝒞'` with a full subcategory); faithfulness « claire » |  | — | partial | Fullness is reduced on pp. 6 and 5 to the homomorphism lemma (74.5), which is proved; the categories themselves are not set up. The leaves are out of order: p. 5 continues p. 6. |
| 74.5 | 5 | the three maps `u₁, u₂, u₃ : G → G'` with `uᵢ(1) = 1` and `xyz = 1 ⇒ u₁(x)u₂(y)u₃(z) = 1` are one and the same group homomorphism (cqfd) | `G`, `G'` groups | `Grothendieck.Folder74Loops.page5` | proved | His proof (`x = 1`, then `y`, `z`), as on the page. |
| 74.6 | 5 | Question: is the functor `φ` an equivalence? |  | — | not formalised | A question. The reading answers no (a loop that is not a group gives an object of `𝒞` that is not a group's); a non-associative loop of order 5 is `loop_five_not_assoc`, but the functor is not set up. |
| 74.7 | 8–10 | admitting `u₁u₂u₃ = id` (boxed), a transitive system of isomorphisms between the `E_i`, identifying them with a pointed set `(G, e)` |  | — | not formalised | The hypothesis is admitted (« Admettons »); the system of isomorphisms is not set up. |
| 74.8 | 10 | conditions a) (three unique completions), b) `(e, e, e) ∈ Γ`, c) `σ₁, σ₂, σ₃`; « On a » `σ₂σ₁ = σ₃σ₂ = σ₁σ₃ = id`, hence `σ₁ = σ₂ = σ₃ = σ`, `σ² = id`; `(x, y, z) ∈ Γ ⇔ z = σ(x.y)` | the admission of p. 8 | `Grothendieck.Folder74Loops.page10_needs_page8`, `Grothendieck.Folder74Loops.page10_needs_page8_sigma` | partial | The identities are not consequences of a)–c) alone: `x + z = y` on `ℤ/3` satisfies a)–c) with `σ₁ = id`, `σ₂ = −id` (`page10_needs_page8_sigma` states it with `Γ` and with every `σ₁, σ₂` defined by c)). They are the hypothesis `u₁u₂u₃ = id` admitted on p. 8 (the reading); not counted false. A first, struck b) is outside the count. |
| 74.9 | 12 | a) left and right translations bijective; b) `σ⁻¹e = e.e`; c) ⇒ `σe = e`, `e` a two-sided unit, `σx` a right, hence two-sided, inverse | `σ² = id` | `Grothendieck.Folder74Loops.page12` | proved | As on the page. |
| 74.10 | 12 | `(xy)z = x(yz)` ?? ; `(x, y, z) ∈ Γ ⇒ z = σ(x.y) ⇔ (x.y).z = e ⇔ z.(x.y) = e` |  | — | not formalised | Associativity is the question the next pages pursue; the equivalences are immediate from 74.9 and the Latin property, not stated in Lean. |
| 74.11 | 13 | (A) group case `Γ = {xyz = 1}`, `(a, b, c) ∈ Γ`: `fᵢ(x) = x⁻¹aᵢ⁻¹`, `g₁g₂g₃ = (f₃f₂f₁)² = id`, `σ₂x = bx⁻¹b`; box `σ(xy) = σy σx`; `(σ₁x, f₁⁻¹z, f₁y)` preserves `Γ` | `G` a group | `Grothendieck.Folder74Loops.page13` | proved | The corner computations of the page are overwritten; the formulas proved are those it reaches. |
| 74.12 | 14 | (B) the same computation without associativity; box `c((ax)b⁻¹) = (b⁻¹(xc))a`; margin `σ(xy) = σx σy`, translations |  | — | not formalised | An identity in a loop, not set up. In a group it is immediate (74.11). The margin's `σ(xy) = σx σy` is an anti-automorphism by p. 13 (the reading). |
| 74.13 | 15 | box `((bz)(xb))c = b((zx)(bc))`, from `(ab)c = 1`, `(xy)z = 1` |  | — | not formalised | Very overwritten page in two inks. At `z = 1` it is the left Moufang identity (the reading's remark); loops are not set up. |
| 74.14 | 18 | graph on `S = {e} ⊔ Y ⊔ ∐ X_λ` from a group `V`, `I ⊂ V`, quotients `V_λ`; « Je dis qu'il n'y a que les cas » a) `V ≃ 𝔽₂^{r+1}`, `r ∈ {0, 1, 2}`, b) `I` a basis, c) (empty) |  | — | not formalised | Asserted without proof; the list stops at « c) »; « i ∈ V_λ » for `I_λ` (transcription's doubt). Not set up. |
| 74.15 | 20 | for a triad `ξ₁ξ₂ξ₃` of the 27: 6 points linked to none, 6 to exactly two, 9 to exactly one (and three more) | the cubic graph | `Grothendieck.Folder74Lines.page64` | proved | The same counts as p. 64 (74.66); the second line of the page is partly illegible. |
| 74.16 | 25, 66 | 720 triads (« 3-baies »), stabiliser `𝔖₃ × 𝔖₃ × 𝔖₂` of order 72 | the cubic graph | `Grothendieck.Folder74Lines.card_triads`, `Grothendieck.Folder74Orders.page25_triad`, `Grothendieck.Folder74Groups.page25_triad_struct` | proved | The number 720 and the order 72 of the stabiliser (GAP #407); its structure `𝔖₃ × 𝔖₃ × 𝔖₂`, the permutations of `τ` and of `τ̄` and whether the two triads next to `τ` in its hexagon are exchanged (GAP #464). |
| 74.17 | 25 | the 720 triads group into 120 hexagons, which group by threes into 40 « trihexagones »; grids `3 × 3` with stabiliser of order 432, 120 of them; systems of 9 bitriades | the cubic graph | `Grothendieck.Folder74Counts.card_paves`, `Grothendieck.Folder74Hexagons.card_hexagons`, `Grothendieck.Folder74Hexagons.card_trihexagons`, `Grothendieck.Folder74Orders.page25_pave`, `Grothendieck.Folder74Stabilisers.page25_pave_struct`, `Grothendieck.Folder74Trihexagon.card_stabT`, `Grothendieck.Folder74Trihexagon.card_bit9`, `Grothendieck.Folder74Trihexagon.page25_bit9`, `Grothendieck.Folder74Trihexagon.page25_bit9_struct` | proved | The 120 grids `3 × 3`, the 120 hexagons, the 40 trihexagons (each pavé, hence each hexagon, in exactly one; GAP #403), the order 432 of the stabiliser of a grid (GAP #407) and its structure `(𝔖₃ × 𝔖₃ × 𝔖₃) · 𝔖₂`: a subgroup of index 2, the elements keeping each family of triangles, isomorphic to `𝔖₃ × 𝔖₃ × 𝔖₃` by their action on the rows, the columns and the three diagonals `τ ∪ τ̄` (GAP #496). The system of the 9 bitriades of a trihexagon (the three diagonals of each of its pavés): its stabiliser has order `1296 = 6³ · 6` and acts faithfully on them, by triples (GAP #506). Its image is the whole group of the partitioned nine-set: an isomorphism onto the permutations of `Fin 3 × Fin 3` keeping the fibres of the first projection, of order `6 · 6³ = 1296` (GAP #520). |
| 74.18 | 26 | `r₆ = η − ξ₁ − ξ₂ − ξ₃`, `r₀ = 2η − ξ`, `(2η − ξ)·ξ_j = 2`; `𝔖₃ × 𝔖₃ × 𝔖₃ ⊂ W` | Picard lattice of the cubic surface | — | not formalised | With the intersection form of folder 69 the product is `1` (the reading); the letters `η`, `ξ` are uncertain. Picard lattices are not set up. |
| 74.19 | 27 | the hexagon of roots; `r₄₅₆ = 3(r₁ + r₂ + r₃) + 2r₄ + r₅ + r₆`; `r₁, r₂, r₄, r₅, r₀, r₆` generate a subgroup « d'indice 3 » in `W`; the diagram `E₆` |  | — | reading to check | Coefficients read with doubt (the reading has `r₁ + 2r₂ + 3r₃ + 2r₄ + r₅ + r₆`, and index 3 for the lattice, not in `W`); not formalised. |
| 74.21 | 28–29 | 27 vertices, 45 triangles, 36 bitriads (double-sixes), 40 trihexagons; 72 bases | the cubic graph | `Grothendieck.Folder74Lines.card_triangles`, `Grothendieck.Folder74Counts.card_bases`, `Grothendieck.Folder74Hexagons.card_bibases`, `Grothendieck.Folder74Hexagons.card_trihexagons` | proved | All five numbers: 45 triangles, 72 bases, 36 bibases (every base lies in exactly one, with its opposite), 40 trihexagons (GAP #398, #403). P. 28 is barred in pencil; the strokes pass to the right of the column `27, 36, 40, 45`. |
| 74.22 | 28 | `A(i)` four-sets, `P(i)` torsors under `𝔽₂^{A(i)}`, `0 → k → V'(i) → V(i) → 0`, `V` of dimension 3 over `𝔽₂` |  | — | not formalised | Scattered notes; no statement can be extracted. |
| 74.23 | 29 | the number of 3-bases (pairs of neighbours at 60°) is `36 · C(6, 3) = 720`; `A₂`-planes `720/6 = 120`; the frame triads ↔ hexagons, hexagons of triads ↔ bitriangles, `A₂` ↔ blocks of triads |  | — | not formalised | Root-system dictionary of the reading; not set up. |
| 74.24 | 32 | NB `Σ φᵢ(x) = 0`; exact sequences `0 → V^ω → (V^ω)^I → Γ → 0` and `0 → V^ω → (V^ω)^I → V^I → V → 0` | `V` commutative, `card I = 3` | — | not formalised | Immediate; not stated in Lean. |
| 74.25 | 33 | `Z` central ⇒ `z(x, ρ, i₀)` independent of `i₀`; `z_{ρ̄} = −z_ρ` |  | — | not formalised | Central extensions are not set up. |
| 74.26 | 33 | Prop.: for `j = ρi`, `[ψᵢ(x), ψ_j(y)] = z_ρ(x) + z_ρ(y) − z_ρ(x + y)`; the relation `(*)` on `z_ρ` |  | — | not formalised | The reading finds the opposite sign (checked in a Heisenberg model outside Lean); the `φ`/`ψ` of the formula are not distinguished on the page, and `(*)` is very overwritten. Not counted false. |
| 74.27 | 35 | `Δ_{u,v}λ` constant; box `λ(x+u+v) − λ(x+u) − λ(x+v) + λ(x) = μ(u, v)`, `μ(u, v) = λ(u+v) − λ(u) − λ(v)` bi-additive | `λ(0) = 0` | `Grothendieck.Folder74Loops.page35_biadditive` | proved | Symmetric and additive in the first variable, hence bi-additive. |
| 74.28 | 35 | for fixed `μ` the `λ` form a torsor under the `f` with `f(0) = 0`, `Δf = 0`, i.e. under the homomorphisms |  | `Grothendieck.Folder74Loops.page35_hom`, `Grothendieck.Folder74Loops.page35_torsor` | proved |  |
| 74.29 | 35 | over `ℤ/n` with basis `(eᵢ)`: a symmetric `μ` comes from a quadratic form iff `μ(eᵢ, eᵢ) ∈ 2Z` |  | — | not formalised | The sentence stops there. Right if 4 ∤ `n`; for 4 ∣ `n` sufficient, not necessary (`μ(x, y) = xy` on `ℤ/4` with values in `ℤ/2`). Not set up. |
| 74.30 | 37 | for `z_ρ` satisfying the relations there is an extension `Γ̃^{(z_ρ)}` with lifts `ψᵢ`, unique up to unique isomorphism; the universal `𝔷_V = ℤ^{(V)}/relations`; the margin on the choice of `ρ` |  | — | not formalised | Stated without proof; central extensions not set up. |
| 74.31 | 38 | `𝔷_V` and `V + Γ²_ℤ(V)` (the universal module of polynomial maps of degree `≤ 2` without constant term) |  | — | not formalised | An extension, not a direct sum (the reading: Passi's `I/I³`). Not set up. |
| 74.32 | 38 | Ex. `V` over `𝔽₂`: `λ(2x) = 2λ(x) + μ(x, x)`, so `μ(x, x) = −2λ(x) ∈ 2Z` | `λ(0) = 0`, `2x = 0` | `Grothendieck.Folder74Loops.page38` | proved |  |
| 74.33 | 38 | for `V = 𝔽₂^I`: `𝔷 = V + Γ²_ℤ(V) ≃ (ℤ/4)^I + (ℤ/2)^{P₂(I)}` |  | — | not formalised | A struck `+ ℤ/4` is outside. The reading finds the result right; the universal module is not set up. |
| 74.34 | 39 | `dim V = 2`: `q = 0` at `0`, `1` elsewhere, is a quadratic form (canonical) | `V = 𝔽₂²` | `Grothendieck.Folder74Loops.page39` | proved | `q = x₁² + x₁x₂ + x₂²`, polar form `x₁y₂ + x₂y₁`. |
| 74.35 | 39 | hence a canonical central extension of `Γ(V)` by `𝔽₂` with `ψ_{i₀}(x)ψ_{i₁}(x)ψ_{i₂}(x) = z ≠ 0` |  | — | not formalised | The page stops; extensions not set up. |
| 74.36 | 41 | to a set `E` of 5 elements, « canoniquement », a combinatorial dodecahedron (whence an icosahedron) whose faces are the 12 polygonal structures on `E` |  | — | not formalised | Fragment on the lower half of a leaf whose upper half is not mathematics. Not possible as stated: the automorphism group would be `𝔖₅`, and it is `𝔄₅ × {±1}`. |
| 74.37 | 44 | `15 · 6 · 4 · 2 · 1 = 720 = 6!`; `10P = 720`, `P = 72`, `P₀ = 12` |  | — | not formalised | Counts of pentagon structures on a five-set; the objects are not named on the page. |
| 74.38 | 46 | a bidiscrete graph has a unique decomposition unless `card A = 2` (then `A₂ ⊔ A₂`, a choice ↔ a bijection between the segments) |  | `Grothendieck.Folder74Hexagons.page46_decomposition` | partial | Any graph: the decomposition is unique unless `card A = 2`, and then there is another one (GAP #403). That a choice amounts to a bijection between the two segments is not stated in Lean. |
| 74.39 | 46 | NB in a cubic graph bases and bibases are the hexaplets and bihexaplets; NB the category of bidiscrete graphs of order `n` is `(Ens)₂ × (Ens)_n` |  | — | not formalised |  |
| 74.40 | 46 | Proposition (1): for « linked » (disjoint, discrete union), the graph of triads is a disjoint sum of hexagons; margin `card Tri = 720`, `card Hex = 120` | the cubic graph | `Grothendieck.Folder74Hexagons.page46_1`, `Grothendieck.Folder74Hexagons.card_hexagons`, `Grothendieck.Folder74Lines.card_triads`, `Grothendieck.Folder74Lines.page47` | proved | The connected components of the graph of linked triads are 6-cycles; 120 of them (GAP #403). |
| 74.41 | 46–47 | (2) two triads are opposite iff they are opposite in a hexagon, and each has exactly one opposite; (3) two triads are « biliées » iff they are on one hexagon and neither equal, linked nor opposite, iff distinct and both linked to a third | the cubic graph | `Grothendieck.Folder74Hexagons.page46_2`, `Grothendieck.Folder74Hexagons.page46_3` | proved | GAP #403. « opposées »: every element of one linked to every element of the other (margin of p. 46); « biliées »: disjoint, with bidiscrete union. Our « W-liées » is a misreading of these two words ([review](review/transcriptions.md)). The point numbering repeats (3). |
| 74.42 | 47 | (4) a): the two triads `τ', τ''` linked to `τ` satisfy `τ' ⊔ τ'' = L(τ)`, the points linked to no point of `τ`; `L(τ)` is a bitriad | the cubic graph | `Grothendieck.Folder74Lines.page47`, `Grothendieck.Folder74Lines.page64` | proved | Two disjoint linked triads inside the six points with `ν = 0`. |
| 74.43 | 47 | (5) `τ̄ = E(τ)`, the points linked to all of `τ`, is a triad (« opposée ») | the cubic graph | `Grothendieck.Folder74Lines.page64` | proved | The three points with `ν = 3` are pairwise not linked. |
| 74.44 | 47 | (6) the triads « biliées » to `τ` are `L(τ'') ∖ τ`, `L(τ') ∖ τ`; the hexagon of triads `τ τ' τ̄'' τ̄ τ̄' τ''` | the cubic graph | `Grothendieck.Folder74Hexagons.page47_6` | proved | With (4) and (5) (GAP #403). |
| 74.45 | 47 | (7) for « biliées », the triads form a sum of triangles; the passage to the opposite triangle is a fixed-point-free involution on them; hexagons ↔ orbits; margin `card Tritria = 240` | the cubic graph | `Grothendieck.Folder74Hexagons.page47_7` | proved | « Equal or biliées » is an equivalence with 240 classes of three triads; the opposites of a triangle form another triangle, and a hexagon is the union of the two (GAP #403). For the involution our transcription has « W-liés », read « opposé ». |
| 74.46 | 48 | (8) for a triangle of linked triads, `Γ ⊂ ∏ τᵢ` (pairwise non-linked) projects bijectively on each `τᵢ` | the cubic graph | `Grothendieck.Folder74Hexagons.page48_8` | proved | GAP #403, for a triangle of « biliées » triads: the graph of linked triads, a sum of hexagons, has no triangle. A first (8) on p. 47 ends struck; outside the count. |
| 74.47 | 48 | (9) `X = ∐ τᵢ` is a bitriangle, `X → I × J` bijective; (10) a triangle of « biliées » triads ↔ a bitriangle with a coorientation | the cubic graph | `Grothendieck.Folder74Hexagons.page48_9` | partial | (9): `X` is a pavé (GAP #403), which gives the coordinates `I × J`; (10), the correspondence with the pavés with a coorientation, is not in Lean. A first (9) is struck. |
| 74.48 | 49 | (11) `X` is the unique bitriangle containing a `τᵢ`; two disjoint triads are « biliées » iff contained in a bitriangle | the cubic graph | `Grothendieck.Folder74Hexagons.page48_9`, `Grothendieck.Folder74Hexagons.page49_11` | proved | GAP #403. An NB above is struck. |
| 74.49 | 49 | (12) a) `X̃ = S ∖ X ∖ X̄` (9 points) is a bitriangle, and hexagon ↦ `X̃` is bijective | the cubic graph | `Grothendieck.Folder74Hexagons.page49_12` | proved | GAP #403; `X̃` is the set of the lines in none of the six triads. |
| 74.50 | 50 | (12) b) α) `G̃` generated by the `σ_t` (`t ∈ Tri(X̃)`) ≅ the inner automorphisms of `X̃`; β) orbits of size 6 on `X ⊔ X̄`; `G̃ ≃ 𝔖_F × 𝔖_Q`; c) `G̃°` with orbits the six triads of `H` | the cubic graph | `Grothendieck.Folder74Shadows.page70_8`, `Grothendieck.Folder74Groups.page50_alpha`, `Grothendieck.Folder74Groups.page50_SFQ`, `Grothendieck.Folder74Groups.card_symOn_pave`, `Grothendieck.Folder74Groups.page50_swap`, `Grothendieck.Folder74Groups.page50_even`, `Grothendieck.Folder74Stabilisers.card_evenOn_pave`, `Grothendieck.Folder74Stabilisers.page50_simply` | proved | α) restriction is an isomorphism of `G̃` onto the inner automorphisms of `X̃`, `G̃ ≃ 𝔖_F × 𝔖_Q` of order 36 (GAP #464); β) the orbits `τ ∪ τ̄` (GAP #409, with p. 70, 8)); c) `σ_t` exchanges `τ` and `τ̄`, the orbits of `G̃°` are the six triads of `H` (GAP #464), and `G̃°` has order 18 (GAP #496). The bracket of β) is read with doubt (« simplement transitifs »); its natural reading, that the group generated by the symmetries of the triangles of one family is simply transitive on each orbit, is proved (`page50_simply`, GAP #496). |
| 74.51 | 50–51 | (11) for three disjoint bitriangles: a) `X_α ≃ I_β × I_γ`, `S ≃ ∐_α ∏_{β ≠ α} I_β`; c), d) the adjacency within and between the `X_α` |  | `Grothendieck.Folder74.page52` | partial | The model the rules give is isomorphic to the 27-line graph (74.52); the derivation from three disjoint bitriangles is not in Lean. The numbering repeats (11). |
| 74.52 | 52 | `S` = pairs `A ⊂ I` with `p` injective on `A`, `A, B` linked iff `p(A) = p(B)`, `A ∩ B = ∅` or `p(A) ≠ p(B)`, `A ∩ B ≠ ∅` | `I → Λ` of type `(3, 3, 3)` | `Grothendieck.Folder74.page52` | proved | The graph is isomorphic to the graph of the 27 lines (`Folder69.C`). |
| 74.53 | 52 | (12) cubic graphs with three disjoint bitriangles ≃ `(Ens)_{(3,3,3)}`; automorphism group `𝔖₃ · (𝔖₃ × 𝔖₃ × 𝔖₃)` of order « 3⁴ 2⁴ » (« presque » a Sylow); pairs `(Δ, X)` ≃ `(Ens)₃ × (Ens)_{3,3}` | the cubic graph | `Grothendieck.Folder74Trihexagon.card_stabT`, `Grothendieck.Folder74Trihexagon.stabT_trans` | partial | The stabiliser of three disjoint bitriangles has order `1296 = 3⁴ 2⁴` and is transitive on them (GAP #506). The order reads « 3⁴ 2⁴ » after « qui est d'ordre » on the facsimile and in Book IV (ours: « 3 · 6⁴ », doubtful, with « 3⁴ 2⁴ » put in the margin): `6⁴ = 1296`, right as written. Categories not set up. |
| 74.54 | 53 | (13) the 18 triads in the `X_α` ↔ `(i, α)` with `p(i) ≠ α`; opposite, linked, « biliées » triads; the hexagons ↔ `Λ` |  | `Grothendieck.Folder74Labels.page53_labels`, `Grothendieck.Folder74Labels.page53_opp`, `Grothendieck.Folder74Labels.page53_linked`, `Grothendieck.Folder74Labels.page53_bilie`, `Grothendieck.Folder74Labels.page53_hexagon`, `Grothendieck.Folder74Orbits.orb_zero` | proved | In the model of p. 52: `(i, α) ↦ τ_{i,α}` is a bijection onto the 18 triads contained in an `X_α`; the opposite triad `τ_{i,β}`, the two linked triads `τ_{j,β}`, `τ_{k,β}`, the hexagons ↔ `Λ` (GAP #534). The two biliées triads are `τ_{j,α}`, `τ_{k,α}`; the page repeats `τ_{j,β}`, `τ_{k,β}` (*sic* in the transcription; misprint row in `errata.md`). « W-liées » was a misreading of « opposées » (transcription revised 24 December). |
| 74.55 | 53, 55 | (14) (pairs bitriangle + coorientation) ↔ ordered pairs of `Λ` (struck end); `H ≃ I_γ × Λ_γ`; triangles of « biliées » triads ↔ frames of `Λ`, `T̄_{αβγ} = T_{βαγ}`; the group of « − » and « ∼ » is `𝔖₃` |  | — | not formalised | The last lines of p. 53 are struck; the middle line of p. 55 is not read. |
| 74.56 | 56–57 | (15) triangles of `X_α` ↔ bijections `I_β → I_γ`; the symmetry of `t_φ` acts on `Λ` by the transposition `(β γ)` and trivially on `π(X_α)` |  | `Grothendieck.Folder74System.page56_triangles` | partial | In the model of p. 52, `φ ↦ {x_β, φ(x_β)}` is a bijection from the bijections `I_β → I_γ` onto the triangles of `X_α` (GAP #536). The action of the symmetry of `t_φ` is not in Lean. The middle of p. 57 is not read closely (transcription). |
| 74.57 | 57–58 | (16) the `T₁` containing a bitriangle `X` are the `X ∪ 𝒳ᵢ`; categories of `(S ⊃ 𝒳 ⊃ X)` ≃ `(Ens)_{3,3} × (Ens)₂`, of `(S ⊃ 𝒳 ⊃ X ⊃ t)` ≃ `(Ens)₃ × (Ens)₂ × (Ens)₂` | the cubic graph | `Grothendieck.Folder74Shadows.page70_7`, `Grothendieck.Folder74Shadows.page70_three` | partial | The first sentence of (16): the embedded `T₁` containing `X` are the unions of `X` and one of the three orbits (GAP #409, with p. 70, 7)). The two equivalences of categories are not in Lean. |
| 74.58 | 58 | (17) `S ∖ 𝒳` is a bibase for a `T₁` `𝒳`: bijection `T₁`'s ↔ bibases (double-sixes); the categories of the `T₂` with a bibase, of the `T₂` with a `T₁`, and `(Ens)₆ × (Ens)₂` are equivalent | the cubic graph | `Grothendieck.Folder74Categories.page58_17`, `Grothendieck.Folder74Categories.card_T1`, `Grothendieck.Folder74Categories.page58_17_compl`, `Grothendieck.Folder74Categories.page58_17_equiv` | proved | GAP #411. The complement is a bijection from the 36 embedded `T₁` to the bibases, and an equivalence of categories; `(B, E) ↦ (B × E) ⊔ P₂(B)` is an equivalence from `(Ens)₆ × (Ens)₂`. The morphisms are bijections and isomorphisms, which the page leaves implicit. The third category, illegible in our transcription, is read on the facsimile ([review](review/transcriptions.md)). |
| 74.59 | 59 | (18) `T₁(B)` on `P₂(B)`, linked iff disjoint, is a `T₁`; `B ↦ T₁(B)` an equivalence `(Ens)₆ ≃ T₁`; quasi-inverse: the discrete 5-sets, each point in exactly two; bitriangles ↔ partitions `(3, 3)` of `B` | `card B = 6` | `Grothendieck.Folder74.duad_axioms`, `Grothendieck.Folder74.page59`, `Grothendieck.Folder74Orders.autDuad`, `Grothendieck.Folder74Categories.page59_18` | partial | `B ↦ T₁(B)` is an equivalence of categories (`page59_18`, GAP #411), and `Aut T₁(B) ≃ 𝔖₆` (`autDuad`, GAP #407); axioms 1, 2 for the duad graph and the six discrete 5-sets, two through each point. The quasi-inverse as a functor and the bitriangles ↔ partitions `(3, 3)` are not in Lean. |
| 74.60 | 60 | 19) a) the group `G ≃ 𝔖₃ · 𝔖₃³` has four orbits on the triads (in an `X_α`, types I, II, III; « trois » corrected to « quatre »); b) contiguous triads, the type of hexagons |  | `Grothendieck.Folder74Orbits.page60_orbits`, `Grothendieck.Folder74Orbits.orb_zero`, `Grothendieck.Folder74Orbits.orb_two`, `Grothendieck.Folder74Orbits.orb_one_three`, `Grothendieck.Folder74Types.page60_contig` | partial | a) Four orbits, of 18 (the triads in an `X_α`), 162, 216 (one line in each `X_α`) and 324 (GAP #520). b) The two triads contiguous to one of each orbit, by orbit (GAP #524). The four orbits agree with the page, where « trois » is struck and « quatre » written (facsimile). The types I, II, III are matched with the orbits 324, 162, 216 by a reading, not in Lean: it is the only matching under which the page's sentence on contiguous triads holds. Under that matching the hexagon of triads comes out `(I, II, I, I, II, I)`, which differs from the page's drawn hexagon as read, `(I, II, II, I, II, II)` (two opposite I, checked on the facsimile). The hexagon drawn on p. 61, with four I and two II, agrees with the Lean pattern. Not counted false; see `errata.md`. |
| 74.61 | 61 | a triangle of « biliées » triads is formed of triads of one `X_α`, or two of type I and one of type II, or of type III; the intersections with the `X_α` |  | `Grothendieck.Folder74Types.page61_triangles` | partial | The two triads « biliées » with a triad of each orbit, by orbit (GAP #524): a triangle of biliées triads is three triads of one `X_α`, two of orbit 324 and one of orbit 162, or three of orbit 216. The intersections with the `X_α` are not in Lean. A bracketed passage is struck. |
| 74.62 | 62 | bitriangles ↔ couples `(a, u)`; for a given `X`: `1 + 2 + 27 + 54 + 36 = 120` bitriangles by position relative to `X` | the cubic graph | `Grothendieck.Folder74Counts.card_paves`, `Grothendieck.Folder74Positions.page62`, `Grothendieck.Folder74Positions.page62_cases`, `Grothendieck.Folder74Positions.page62_star`, `Grothendieck.Folder74Positions.page62_doublet`, `Grothendieck.Folder74Couples.page62_au`, `Grothendieck.Folder74Couples.page62_au_inj` | proved | The breakdown `1 + 2 + 27 + 54 + 36` of the 120 bitriangles by their intersection with `X` (itself, empty, the two triangles through a point, a doublet, a triangle), the five classes covering all, three per point and three per doublet (GAP #444). The couples `(a, u)` (`a ∈ X`, `u` a diagonal `τ ∪ τ̄` of `X`) correspond bijectively to the 27 bitriangles meeting `X` in the star of a point: `a`, its four neighbours in `X` and the four points of `u` not linked to `a` (GAP #503). The page's first sentence is read through this construction; the reading is doubtful. |
| 74.63 | 63 | type III: six bitriangles per triangle of `X_α`; « Étudier plus généralement » a), b) | the cubic graph | `Grothendieck.Folder74Positions.page63_triangle`, `Grothendieck.Folder74Couples.page63_typeIII`, `Grothendieck.Folder74System.page63_system`, `Grothendieck.Folder74System.page63_typeIII_sys` | proved | Six bitriangles meet a pavé in a given triangle of it (GAP #444); a bitriangle of type III meets each pavé of the trihexagon in a triangle (GAP #503). In the model of p. 52, three bijections between the `I_α`, one triangle in each `X_α`, form a bitriangle iff the system is transitive, and every bitriangle of type III is of this form (GAP #534). « Étudier plus généralement » a), b) is a programme, not a statement. |
| 74.64 | 63 | (20) the unique bitriangle containing a triad `τ` is `τ` and the 6 points linked to exactly two points of `τ`; the rest is a hexagon; triads ↔ hexagons | the cubic graph | `Grothendieck.Folder74Lines.page64`, `Grothendieck.Folder74Counts.page63`, `Grothendieck.Folder74Lines.page64_hbar` | partial | A triad lies in exactly one pavé, made of `τ` and the six lines linked to exactly two of its lines (`page63`, GAP #398); these six form a hexagon (`page64_hbar`). The bijection triads ↔ hexagons is not in Lean. |
| 74.65 | 64 | the inverse bijection (hexagon ↦ the points linked to one of its points); « autre procédé » with `τ̄` |  | `Grothendieck.Folder74SmallHexagons.page64_inverse` | partial | The inverse bijection: τ is the set of the lines outside the hexagon `lev2 τ` linked to exactly four of its lines, each not linked to an opposite pair, the three giving the three diagonals (GAP #524). The « autre procédé » with `τ̄` is not in Lean. |
| 74.66 | 64 | `ν_τ(x) = 0, 1, 2, 3` for 6, 9, 6, 3 points: a hexagon `h(τ)`, a bitriangle `bit(τ)`, a hexagon `h̄(τ)`, the opposite triad `τ̄` | the cubic graph | `Grothendieck.Folder74Lines.page64`, `Grothendieck.Folder74Lines.page64_bit`, `Grothendieck.Folder74Lines.page64_hbar` | proved | Counts and opposite triad; the hexagons `h(τ)` (`page64`) and `h̄(τ)` (`page64_hbar`) as 2-regular triangle-free six-sets, that is `6`-cycles; `bit(τ)` a pavé `3 × 3`, by an explicit labelling of its nine points by the cells of the grid that carries the adjacency (`page64_bit`, #351). |
| 74.67 | 65 | `bit(τ) = bit(τ̄) = bit(τ') = bit(τ'') = bit(τ̄') = bit(τ̄'')` | the cubic graph | `Grothendieck.Folder74Hexagons.page65` | proved | And only these six triads have that pavé (GAP #403). Margin « détailler tout ça ». |
| 74.68 | 66 | numbers: pinned hexagons `2⁷ · 3³ · 5`, hexagons = bitriads `2⁶ · 3 · 5`; bitriads conjugate; `A₄ ⇔ A₅ ⇔ P₆ ⇔` pinned bitriangle; `27 · 16 · 10 = 6 · 720`; `45 × 16 = 720` = triads; 120 bitriangles | the cubic graph | `Grothendieck.Folder74Lines.card_triads`, `Grothendieck.Folder74Counts.card_paves`, `Grothendieck.Folder74Hexagons.card_hexagons`, `Grothendieck.Folder74Hexagons.base_transitive` | partial | Several lines struck. The 720 triads (74.16), the 120 bitriangles (GAP #398) and the 120 hexagons of triads (GAP #403) are in Lean, and the automorphisms are transitive on the bases (`base_transitive`); the pinned hexagons, the hexagons of the graph and the conjugacy statements are not. |
| 74.69 | 68 | 1) for `x ∉ X` (a pavé), the shadow `Omb_X(x)` is a triad of `X`; `φ_X : S ∖ X → Tria(X)` surjective; 2) its fibres are the opposite triads | the cubic graph | `Grothendieck.Folder74Shadows.page68_1`, `Grothendieck.Folder74Shadows.page68_2` | proved | GAP #409. The fibre over a triad `t` of `X` is the unique triad opposite to `t`. |
| 74.70 | 68 | 3) the two triads of `X` parallel to `t` are the two triads of `S` linked to `t`; 4) the six triads of a pavé and their opposites: the opposites form a pavé, three parallel triads and their opposites a hexagon of linked triads | the cubic graph | `Grothendieck.Folder74Shadows.page68_3`, `Grothendieck.Folder74Shadows.page68_3_fails`, `Grothendieck.Folder74Shadows.page68_4` | corrected | 3) says that the two triads of `X` parallel to `t` are « linked to `t` » (facsimile): false, they are biliées to `t`; they are linked to the opposite triad `t̄`, as the last clause of 3), written with `τ`, has it. 4) is proved as on the page (GAP #409). |
| 74.71 | 69 | 5) `X₁`, `X₂` are the only pavés in `S ∖ X`, a partition, ↔ the two families of triads of `X`; 6) `X₁ ≃ I₁ × I₀`, `X₂ ≃ I₂ × I₀` | the cubic graph | `Grothendieck.Folder74Hexagons.page69_5`, `Grothendieck.Folder74Shadows.page69_5_families`, `Grothendieck.Folder74Shadows.page70_hexagon`, `Grothendieck.Folder74Shadows.page70_triangle_fails`, `Grothendieck.Folder74Positions.page69_6`, `Grothendieck.Folder74Positions.page69_equiv` | corrected | 5) is proved (GAP #403, #409). In 6) the criterion by the whole hexagon (`σ` is in `I'₁ ∪ I'₂` iff its hexagon lies in `S ∖ X`) is proved; the page adds « ou seulement le triangle » of biliées triads, which is false (`page70_triangle_fails`, [errata](errata.md)). The bijections `X₁ ≃ I₁ × I₀`, `X₂ ≃ I₂ × I₀` are proved (`page69_6`, `page69_equiv`, GAP #444), `I₁` being the fibres of the shadow map in the pavé and `I₀` the three diagonals `σ ∪ σ̄` of the hexagon with `bit = X`. |
| 74.72 | 70 | 7) a) `X ∪ π⁻¹(i)` is a `T₁`, and `I₀` ↔ the `T₁` containing `X`; 8) these are the orbits of the group of the symmetries of `X` | the cubic graph | `Grothendieck.Folder74Shadows.page70_7`, `Grothendieck.Folder74Shadows.page70_three`, `Grothendieck.Folder74Shadows.page70_8` | proved | GAP #409. |
| 74.73 | 72 | 720 `Hex`, 720 `hex`, 720 `tria`, 40 `triHex`, 360 `Tria'`, 240 `Trtria`; the diagram of coverings of degrees 2 and 3 | the cubic graph | `Grothendieck.Folder74Hexagons.card_hexagons`, `Grothendieck.Folder74Hexagons.card_trihexagons`, `Grothendieck.Folder74Hexagons.page47_7`, `Grothendieck.Folder74Lines.card_triads`, `Grothendieck.Folder74OppPairs.page72_tria'`, `Grothendieck.Folder74SmallHexagons.page64_inverse`, `Grothendieck.Folder74Coverings.page72_diagram` | proved | « 720 » for `Hex` is a slip of the list: `Hex` is « ≃ ens. des pavés », and the diagram on the same page gives `Tria' (360) →³ Hex →³ triHex (40)`, so 120 (misprint row in `errata.md`). In Lean: 120 `Hex`, 40 `triHex`, 240 `Trtria`, 720 `tria`, 360 `Tria'` with each triad in one pair (GAP #534), and `hex ≃ tria` by the inverse of p. 64. The diagram of coverings: fibres of 2, 3, 3, 2 for `tria → Tria'`, `Tria' → Hex`, `tria → Trtria`, `Trtria → Hex`, commuting, and the square cartesian (« cart »), GAP #536; `Hex → triHex` of degree 3 is `card_trihexagons`. |
| 74.74 | 72 | NB the diagram follows from `Tria' → Hex → triHex` (an associated covering) |  | — | not formalised |  |
| 74.75 | 73 | `hex ≃ tria`: a unique pavé `P ⊃ h`, `t'' = P − h` the third parallel triad, its points ↔ the diagonals of `h` |  | `Grothendieck.Folder74SmallHexagons.page73_hex` | proved | For a small hexagon made of two disjoint triads (GAP #524). |
| 74.76 | 74–75 | combinatorial hexagons ≃ `(Ens)₃ × (Ens)₂` (diagonals, inscribed triangles), `Or(h)` ↔ orientations of `τ`; for a triad, `h ↔ (I_γ, I_α ∖ {i})`, `H ↔ (I_α, {0, 1})`; no universal relation between `ω(H)` and `ω(h)` |  | — | not formalised |  |
| 74.77 | 75–76 | a hexagon is `(τ, ε, ε', φ : ε ∧ ε' ≃ ω(τ))`, vertices `τ × ε`, sides `τ × ε'`; duality `(τ, ε', ε, −φ ∘ σ)`; `Aut(h) ⊂ Aut(τ) × (±1)²` is `{αβ = sg(u)}`; NB all squares are cartesian |  | — | not formalised |  |
| 74.78 | 77 | `H_s = H_d × H_t`, `H_{s*} = H_d × H_{t*}`, cardinalities `3, 2, 2, 2, 6, 6, 12`; `𝔖₃ × 𝔖₂` has 3 subgroups of index 2, 3 of index 3, 3 of index 6 |  | — | not formalised | The subgroups of order 2 are 7 in 3 classes (the page says so on pp. 79–80). |
| 74.79 | 78 | `Pol₃ ≃ (Ens)₃` (duality ≅ identity), `Pol₄ ≃ (Ens)_{2,2}`, `Cube_d ≃ (Ens)_{2,…,2}`; `C_r` a `D₄`-torsor, the stabilisers give the 8 classes of subgroups of `D₄` |  | — | not formalised |  |
| 74.80 | 79 | `P₆ ≃ P₃ × (Ens)₂ ≃ (Ens)₃ × (Ens)₂` (a hexagon is a bitriad); box `H_d ≃ H_{d*}` |  | — | not formalised |  |
| 74.81 | 79–80 | the cube of coverings of the hexagon ↔ the subgroups of `D₆ ≃ 𝔖₂ × 𝔖₃` (order 12): classes of index 3, 2, 4, and three classes of order 2 |  | — | not formalised |  |
| 74.82 | 81–82 | I) squares of a pavé ↔ points (their centre); a pair of non-linked points lies in a unique triad; `Car_d ≃ tria pt`, `Car_s ≃ tria ép`, `Car_{d*}`, `Car_{s*}`; points of `Y` linked iff opposite sides | a pavé | `Grothendieck.Folder74Squares.page81_squares`, `Grothendieck.Folder74Squares.page81_centre`, `Grothendieck.Folder74Squares.page81_triad`, `Grothendieck.Folder74Squares.page82_sides`, `Grothendieck.Folder74Squares.page82_opp` | partial | Proved on the pavés of the 27 lines (GAP #510): the squares (induced 4-cycles) are the `X ∖ star X a`, with centre `a`; two non-linked points lie in a unique triad of `X`; each point of `Y` is linked to a side of the square, and two points of `Y` are linked iff their sides are opposite. The isomorphisms `Car_d ≃ tria pt`, `Car_s ≃ tria ép` are not in Lean. |
| 74.82a | 83 | Question: which finite graphs have an « enveloppe » pseudo-trialitaire? Examples drawn (point, segment, square, hexagon, pentagon, two segments) |  | — | not formalised | A question, unstruck in both transcriptions; « pseudo trialitaire » (Book IV, and the facsimile) for our « pavée trilatère ». Added after the fresh-reader review, numbered with a suffix so that 74.83–74.141 keep their numbers. |
| 74.83 | 84–85 | squares ↔ anti-squares (bijective); `Pav(C)° ≃ Pav(C*)`; `Pl(Pav(C), 𝒳) ≃ Pl(C, 𝒳)`; a square ↔ a pointed pavé; NB an anti-square lies in four pavés | a pavé | `Grothendieck.Folder74Squares.page84_antisquares`, `Grothendieck.Folder74Squares.page85_four`, `Grothendieck.Folder74Squares.page85_square` | partial | Proved on the pavés of the 27 lines (GAP #513): the anti-squares of `X` are the `star X a ∖ {a}`, so `C ↦ X ∖ (C ∪ {centre})` is bijective; such an anti-square lies in exactly four pavés, a square in only one. `Pav(C)° ≃ Pav(C*)` and the universal property are not in Lean. Several words of p. 84 illegible. |
| 74.84 | 86 | NB opposition is a fixed-point-free involution on graph structures for `card ≥ 2`; `(∏Γᵢ)° = ∐°Γᵢ°` |  | `Grothendieck.Folder74Opposite.page86_opposition`, `Grothendieck.Folder74Opposite.page86_margin` | partial | The opposite graph is the complement, the product Mathlib's box product, the coproduct `(Γ₁° × Γ₂°)°` (GAP #536). Opposition is an involution without fixed point for `card ≥ 2`; the margin is proved for two factors, not for a family. |
| 74.85 | 86 | Prop.: a pavé is self-dual (isomorphic to the coproduct of two triads) |  | `Grothendieck.Folder74.page86` | proved | Our transcription ends with « ? », the second transcription without it. |
| 74.86 | 87–88 | coproducts and products of doublets and segments; three square structures on a four-set ↔ its partitions `(2, 2)` |  | `Grothendieck.Folder74Opposite.page87_doublets`, `Grothendieck.Folder74Opposite.page87_segments` | partial | The coproduct of two doublets is the two diagonals, the product of two segments the square, their coproduct `K₄` (GAP #536): with the definition of p. 86 the square drawn under « coproduit » is the product (the reading). The three square structures on a four-set are not in Lean. |
| 74.87 | 88 | orientation of a square: `φ_βφ_α = −id`, `or(C) ≃ D* × D` |  | — | not formalised |  |
| 74.88 | 89–90 | the diagrams of sets of squares and hexagons of a pavé, with degrees and groups |  | — | not formalised | Diagrams in pencil; arrows partly read. |
| 74.89 | 92 | NB the conjunction of axioms 1 and 2 is axiom (C) |  | `Grothendieck.Folder74.axiomC_iff` | proved | `𝔓₃(A)` for `𝔓₃(S)` in the definition of triangle (slip of the pen). |
| 74.90 | 92 | (1) `S ≃ t₀ ⊔ ∐_{α ∈ t₀} Ẽ_α` | axiom 1, axiom 2 for `t₀` | `Grothendieck.Folder74.Config.toV_injective`, `Grothendieck.Folder74.Config.toV_surjective` | proved |  |
| 74.91 | 93 | Prop. 1 (« 2 » on the page): for `s ∈ Ẽ_α`, a unique `s' ∈ Ẽ_α` linked to `s`; Cor.: `σ_α` a fixed-point-free involution |  | `Grothendieck.Folder74.Config.sig`, `Grothendieck.Folder74.Config.sig_unique`, `Grothendieck.Folder74.Config.sig_sig`, `Grothendieck.Folder74.Config.sig_ne` | proved | The page ends on « lié à α » where « lié à s » is meant (transcription note). |
| 74.92 | 94 | Prop. 2: `t ∈ Ẽ_β` is not linked to both `s` and `σ_α s` |  | `Grothendieck.Folder74.Config.prop2` | proved |  |
| 74.93 | 95 | Prop. 3: a triangle with a transverse edge has three transverse edges and meets each `Ẽ_α` once |  | `Grothendieck.Folder74.Config.prop3` | proved |  |
| 74.94 | 95–96 | Prop. 4: `Γ̃ → Ẽ_α × Ẽ_β` injective with image the linked pairs |  | `Grothendieck.Folder74.Config.ut_exists`, `Grothendieck.Folder74.Config.ut_unique` | proved |  |
| 74.95 | 96 | Scholie: the graph with `t₀` is recovered from a), b), c) satisfying (*), (**) and the margin's condition (Ka) |  | `Grothendieck.Folder74.Config.scholieIso`, `Grothendieck.Folder74.Config.scholie_forward` | proved | The margin is only partly legible; (Ka) is the edition's reconstruction (finding of #26). |
| 74.96 | 97 | data a), b), c) satisfying (*) give a graph satisfying axiom 1 and axiom 2 for `t₀` | the bracketed (**) of p. 96 and the margin's (Ka), braced to (*) and (**) | `Grothendieck.Folder74.Scholie.page97`, `Grothendieck.Folder74.Scholie.scholie_converse`, `Grothendieck.Folder74.ka_needed` | proved | `page97` (#352): under (**) and (Ka) (which gives (*)), axiom 1, and axiom 2 for `t₀`, as on the page. `scholie_converse` assumes more, `β_Γ̃` (`Beta`: (**) together with the existence half of Prop. 5, p. 98), and gives axiom 2 for every triangle. Without (Ka) the sentence fails (`ka_needed`, a Latin square of order 2 with trivial covers, which satisfies `β_Γ̃`). |
| 74.97 | 97 | `T ≃ {t₀} ⊔ ∐ E_α ⊔ Γ̃` (base, vertical, upper triangles), `E_α = Ẽ_α/σ_α` |  | `Grothendieck.Folder74.Scholie.upper_triangle` | partial | The upper triangles of the built graph are the elements of `Γ̃`, under `β_Γ̃` and (Ka) (`β_Γ̃` is more than the page's bracketed conditions, see 74.96); the full description of `T` is not stated. |
| 74.98 | 98 | Prop. 5: `t ∈ Ẽ_β` is linked to `s` or `σ_α s` (exactly one, with Prop. 2) |  | `Grothendieck.Folder74.Config.prop5` | proved |  |
| 74.99 | 98 | Cor.: `s, t` linked ⇒ `σ_α s, σ_β t` linked; Cor.: `Γ̃` stable under `σ_P̃` |  | `Grothendieck.Folder74.Config.adj_sig_sig`, `Grothendieck.Folder74.Config.sigUT` | proved |  |
| 74.100 | 99 | Cor.: `Ẽ_β(s)` is a section of `Ẽ_β → E_β`; « linked » is a bijection `u_s^{γ,β} : Ẽ_β(s) → Ẽ_γ(s)` |  | `Grothendieck.Folder74.Config.E_equiv` | partial | Lean gives `E_β ≃ E_γ` through the Latin square, not the bijection between the two sections. |
| 74.101 | 99 | Cor.: `Ẽ_α ≠ ∅ ⇒ card E_β = card E_γ`; then all `Ẽ_α` (and `E_α`) have the same cardinal |  | `Grothendieck.Folder74.Config.E_equiv`, `Grothendieck.Folder74.Config.card_Et` | proved |  |
| 74.102 | 99 | NB the trivial cases (all `Ẽ_α` empty; a star of triangles) satisfy axioms 1 and 2 |  | — | not formalised | Immediate. |
| 74.103 | 100 | Axiom 3 (the `Ẽ_α` nonempty: at least two triangles through every vertex); axiom 2 for upper triangles « est automatique » |  | `Grothendieck.Folder74.Scholie.ax2_upper`, `Grothendieck.Folder74.Scholie.axiom2` | partial | The claim (unstruck) is `ax2_upper`: axiom 2 for every upper triangle of the graph built from data with `β_Γ̃` (axiom 2 for the vertical triangles, Prop. 5) and (Ka) (axiom 1); `axiom2` for all triangles. It does not use Axiom 3, which is a definition. Prop. 6 and its proof are struck (outside the count); the « Résolution » stops. |
| 74.104 | 101–102 | α) the `Ẽ_α` quotients of `Γ̃`; `Γ̃` is the pull-back of each double cover `Ẽ_α → E_α`; a transitive system of isomorphisms between the pull-backs |  | `Grothendieck.Folder74.Config.pullback`, `Grothendieck.Folder74.Config.transition`, `Grothendieck.Folder74.Config.transition_trans` | proved |  |
| 74.105 | 102 | `β_Γ̃ ⇔ β_Γ`: `Γ → E_α × E_β` bijective (a Latin square) |  | `Grothendieck.Folder74.Config.latin`, `Grothendieck.Folder74.LatinCover.beta` | proved |  |
| 74.106 | 102–103 | the classification splits into I) the Latin squares `(Γ → Γ_α)` and II) their double covers satisfying `(γ) = (Ka)` |  | `Grothendieck.Folder74.LatinCover.converse`, `Grothendieck.Folder74.Config.latinCover` | proved | As a reduction; neither problem is solved on the page. |
| 74.107 | 105 | the degenerate cases a) isolated points, b) a triangle, c) stars and chains of triangles |  | — | not formalised | The page stops. |
| 74.108 | 106 | Prop. a): `σ_t` is an automorphism and `t` is its set of fixed points | axioms 1, 2 | `Grothendieck.Folder74.Config.page106a`, `Grothendieck.Folder74.Config.symIso` | proved |  |
| 74.109 | 106 | Prop. b): `t ↦ σ_t` is injective with image the involutive automorphisms `u` with `card S^u = 3` (« C'est ± évident ») |  | `Grothendieck.Folder74.page106b_fails_c1`, `Grothendieck.Folder74.page106b_fails_c2`, `Grothendieck.Folder74.page106b_fails_c4`, `Grothendieck.Folder74.Config.eq_sym_of_fix_adj` | corrected | False for `c = 1, 2, 4`: the transpose of the pavé, the double transposition `(01)(23)` on duads, 540 involutions of `W(E₆)` fixing a triangle. Injectivity holds (by a)). Corrected: an automorphism fixing `t` pointwise and moving every other vertex to a linked vertex is `σ_t`. Both transcriptions agree on b); not struck. He hedges the proof (« C'est ± évident », facsimile and Book IV; ours dropped the `±`), but b) stays written as part of the Proposition, so the hedge does not withdraw it. For `c = 1` the pavé satisfies axioms 1 and 2 (`rook_axioms`), and `rookConfig` is a `Config` on it, so the clause on every `Config` is not empty (#351). |
| 74.110 | 106 | `int(g) σ_t = σ_{g(t)}`, so `G°` (generated by the `σ_t`) is normal | axioms 1, 2 | `Grothendieck.Folder74.page106_int`, `Grothendieck.Folder74.inner_normal` | proved | GAP #405. |
| 74.111 | 107 | Theorem: `G°` is transitive on ordered edges, vertices, triangles; margin: except `c = 1` (the bitriangle), where `G° ≃ 𝔖₃ × 𝔖₃` has index 2 in `G` and is not transitive on `T` | axioms 1, 2 | `Grothendieck.Folder74.page107`, `Grothendieck.Folder74Orders.page115_c1`, `Grothendieck.Folder74.page107_c1`, `Grothendieck.Folder74.page107_c2`, `Grothendieck.Folder74.page107_c4`, `Grothendieck.Folder74.sym_eq_symB9` | proved | For every graph satisfying axioms 1 and 2 with at least three triangles at each vertex (his `c ≠ 1`), finite or not, by his Lemmas 1 and 2 (GAP #405). The margin's exception: `page107_c1` (not transitive) and `page115_c1` (`G° ≃ 𝔖₃ × 𝔖₃`, index 2; GAP #407). The words of at most three symmetries for `c = 2, 4` were proved before (#348). |
| 74.112 | 107 | Cor.: the `σ_t` are conjugate and form one conjugacy class of `G°` (or `G`) | axioms 1, 2, `c ≠ 1` | `Grothendieck.Folder74.page107_cor` | proved | One class of `G°` and of `G`, under `c ≠ 1` as in the Theorem (GAP #405). |
| 74.113 | 107 | Lemma 1: a) linked `s, t` ⇒ `t = σ_t s` for some `t`; b) two points are joined by a path of length 2 | axioms 1, 2 | `Grothendieck.Folder74.page107_lemma1a`, `Grothendieck.Folder74.page107_lemma1b` | proved | GAP #405. |
| 74.114 | 107–109 | Lemma 2 (`c ≠ 1`): for `s, t` linked to `a`, `s ≠ t` not linked, a product `σ_τσ_σ` of two commuting symmetries fixes `a, b, c` and sends `s` to `t`; « Recette » | axioms 1, 2 | `Grothendieck.Folder74.page107_lemma2` | proved | The product fixes `a, b, c` and exchanges `s` and `t` (GAP #405). Several passages struck (pp. 108–109). |
| 74.115 | 110 | Cor.: `ℋ°` (even products of vertical symmetries) transitive on `Γ̃`, by `VU s = t` | axioms 1, 2 | `Grothendieck.Folder74.page110_fails_c2`, `Grothendieck.Folder74.Config.page110` | corrected | Fails for `c = 2`, allowed by the standing hypothesis `c ≠ 1` of pp. 107–108: on the duad graph four of the eight upper triangles are stable under every vertical symmetry (`page110_fails_c2`). True when the `E_α` have at least three elements (`Config.page110`, `c ≥ 3`; GAP #405). This half is not struck on the facsimile (a bar in the margin); the lower half is. |
| 74.116 | 111, 113 | Lemma 1 (`c` finite `≠ 1, 2`): `s₁ ∈ Ẽ_a`, `u, v ∈ Ẽ_b` with `u` linked to `s, s₁`, `v` to `s₁, t` (margin « c'est faux si `c = 1, 2` ») |  | `Grothendieck.Folder74.Config.page111_lemma1`, `Grothendieck.Folder74.page111_c1_c2` | proved | His proof; finiteness is not needed. The margin's remark is proved too: the lemma fails for `c = 1` and `c = 2` (GAP #405). P. 112 is struck. |
| 74.117 | 113–114 | Lemma 2: `π = σ_{w₁}σ_{v₂}` exchanges `w₁`, `w₂`; Cor.: `𝒢_b` (an `𝔽₂`-vector space) transitive on `Ẽ_a`, by products of four symmetries |  | `Grothendieck.Folder74.Config.page113_cor` | reading to check | The Corollary is proved for `c ≠ 1, 2` (GAP #405), from Lemma 1. Lemma 2 is not in Lean: the indices of `π` are overwritten; nor is `𝒢_b` as an `𝔽₂`-vector space. The « corollaire plus fort » of p. 114 is struck (outside the count). |
| 74.118 | 115 | pinned triangles `trep = 6(1+2c)(1+c)`; pinned bitriangles `bitrep = 12c²(1+2c)(1+c)`; bitriangles `= bitrep/72 = c²(1+2c)(1+c)/6` |  | `Grothendieck.Folder74.page119_120`, `Grothendieck.Folder74Orders.card_pinned_duad`, `Grothendieck.Folder74Counts.card_paves` | partial | The closed values `1, 10, 120` (an evaluation of the formulas); in the graphs, `bitrep = 720` for `c = 2` (GAP #407) and the 120 bitriangles for `c = 4`. The general counts, and `trep`, are not in Lean. |
| 74.119 | 115 | NB `c = 2`: an automorphism inducing the identity on a pinned bitriangle is the identity; `G = G°` simply transitive on pinned bitriangles, of order `720` |  | `Grothendieck.Folder74Orders.page115_simply`, `Grothendieck.Folder74Orders.innerDuad_eq_top`, `Grothendieck.Folder74Orders.card_aut_duad`, `Grothendieck.Folder74Orders.card_pinned_duad`, `Grothendieck.Folder74.page115` | proved | GAP #407. `Aut ≃ 𝔖₆` (`autDuad`), generated by the `σ_t`. |
| 74.120 | 115 | NB `c = 1`: `G° ≃ 𝔖₃ × 𝔖₃` of index 2 in `G ≃ 𝔖₂.(𝔖₃ × 𝔖₃)` of order 72 |  | `Grothendieck.Folder74Orders.page115_c1` | proved | `G°` isomorphic to `𝔖₃ × 𝔖₃`, of index 2 in `G`, of order 72 (GAP #407). |
| 74.121 | 116 | `xyz = 1` preserved by `φ_a` for every `a` forces `a² = 1`, so `G` commutative, an `𝔽₂`-vector space, and then the condition holds | `G` a group | `Grothendieck.Folder74.p116`, `Grothendieck.Folder74.p116_comm` | proved | The page is barred by one stroke, which does not seem to cancel the formulas. |
| 74.122 | 116 | `φ_aφ_b = (x, y+c, z+c)`; `𝒢_a, 𝒢_b, 𝒢_c` normal `𝔽₂`-subspaces; `𝒢` transitive on `Γ̃`; `𝒢_a` ≅ even subsets of `E_a` |  | — | not formalised |  |
| 74.123 | 117–118 | (1) `c'_{βγ} = N_β c_{βγ}`, (2) `c'_{βγ} = c'_{αγ} ν_{αβγ}`, `N_γ = N_β N_{βγ}`; `c_{−1,γ} = (1+c)(1+2c)`, `c'_{−1,γ} = 6(1+c)(1+2c)` | the tower `T₋₁ ⊂ T₀ ⊂ T₁ ⊂ T₂` | — | not formalised | Orbit-counting identities; the tower is not set up. |
| 74.124 | 118 | `ν_{−1,0,γ} = 2c²`, `ν_{0,1,γ} = c − 1`, `ν_{1,2,γ} = c − 2`; the table of `c'_{βγ}` |  | — | not formalised | The table agrees with the closed formulas of p. 119 (by hand). |
| 74.125 | 119 | `c'_{0,γ} = 12c²(1+c)(1+2c)`, `c'_{1,γ}`, `c'_{2,γ}`; `c_{0,γ} = c²(c+1)(c−1)(2c+1)/6`, `c_{1,γ} = c²(c−1)(c+1)(2c+1)/60`; the table `1, 6, 15, 45 / 1, 10, 120 / 1, 36` |  | `Grothendieck.Folder74.page119_120` | corrected | `c_{0,γ}` as written gives `0` and `360` for `c = 1, 4` against the table's `1`, `120`: the factor `(c − 1)` is extra (and `c_{0,γ}` stands for `c'_{0,γ}` on the right). Both transcriptions agree. The refutation rests on the page's own derivation (`c'_{0,γ}/72`) and its table, not on a count in a graph (at `c = 1` the formula gives 0 pavés in a pavé, false on its face). |
| 74.126 | 120 | the table for `c = 0, 1, 2, 4`: triangles at a vertex `c+1`, vertices `3(1+2c)`, edges `3(c+1)(1+2c)`, triangles, vertical `3c`, transversal `2c²`, anti-linked `4c`, orders of `Aut` `6, 72, ·, 51840` |  | `Grothendieck.Folder74.Config.card_V`, `Grothendieck.Folder74.Config.card_Et`, `Grothendieck.Folder74.Config.card_UT`, `Grothendieck.Folder74.Config.card_Gam`, `Grothendieck.Folder74Lines.card_triangles`, `Grothendieck.Folder74Orders.page115_c1`, `Grothendieck.Folder74Orders.card_aut_duad`, `Grothendieck.Folder74Orders.card_aut_c27` | partial | Vertices, `Ẽ_a` (`2c`), transversal triangles `Γ̃` (`2c²`) and `Γ` (`c²`) in general, the 45 triangles for `c = 4`, and the orders of `Aut`: `72, 720, 51840` for `c = 1, 2, 4` (GAP #407); edges and triangles in general not. The entry for `c = 2` is overwritten, `720` or `360`: the order is 720. `Config.card_V` is tagged « 74, 120 » (#351; it was tagged with the struck p. 104). |
| 74.127 | 120 | closed formulas: embedded `T₀` (bitriangles) `c(c+1)(2c+1)/6`, embedded `T₁` `c(c+1)(2c+1)(c−1)/30`, with the values `0, 1, 10, 120` and `0, 0, 1, 36` |  | `Grothendieck.Folder74.page119_120` | corrected | The formulas give `5, 30` (for `c = 2, 4`) and `18` (for `c = 4`): a factor `c` is missing; corrected `c²(c+1)(2c+1)/6` and `c²(c−1)(c+1)(2c+1)/60` (p. 119's). The second transcription shows a struck `c` before the first formula. As for 74.125, the refutation rests on the table beside the formulas, not on counts in Lean. The last table (pinned) differs from p. 118's. |
| 74.128 | 121 | diagram `V → Γ → E_i/2 = V`, `Γ̃ → Ẽ_i`, `{±1}`; `τ₂τ₁ = τ₃τ₂ = τ₁τ₃ = id`; `σ_xσ_yσ_x⁻¹σ_y⁻¹ = σ_{σ_x y}σ_y⁻¹` |  | — | not formalised | Scattered notes; the reading of the diagram is uncertain. |
| 74.129 | 123 | the categories of `τ_α` with a substructure `τ_β`: `(Ens)₃, (Ens)_{3,3}, (Ens)₆, (Ens)₃ × (Ens)₂, (Ens)_{2,2,2}`, « Trialité », …; systems `τ_α ⊂ τ_β ⊂ τ_γ` |  | — | reading to check | Several entries overwritten; the reading takes the `(0, 2)` entry as `(Ens)_{3,3} × (Ens)₃`; the second table was read on a small preview. |
| 74.130 | 124 | `σ_{t₀}σ_t = σ_tσ_{t'} = σ_{t'}σ_{t₀} = π_a`, `π³ = id`; the commutators equal `π⁻¹`; `𝔖_I` acting on `S ∖ X` | the triangles of the page's figure | — | not formalised | For the page's labelling; the passage is rapid and mostly illegible. |
| 74.131 | 125 | box `σ_tσ_sσ_u = σ_{t₀}` on `Ẽ_a ∖ {s, s'}`; `σ_uσ_tσ_s = σ_t`; « short-cut !! »; `σ_tσ_y ≠ σ_yσ_t`, `σ_uσ_z = σ_zσ_u` |  | — | not formalised |  |
| 74.132 | 127–128 | `T_ν` (`c = 2^ν`), `I` the triangles at `a`, `V = 𝔽₂^I` acting through the `σ_t`; `φ : Y → E = ∏ Xᵢ`; `(σ_g)_E = ρ(g + δη(g))` |  | — | not formalised |  |
| 74.133 | 128 | `u(x) = x + δη(x)`: its kernel contains `z` iff `card I` is odd; `card I = 1 + 2^ν` is odd except for `ν = 0`; « Si `ν = 0`, `u` est injectif donc iso » |  | `Grothendieck.Folder74Loops.page128_injective_iff` | proved | `u` injective iff `card I` even. The facsimile and both transcriptions read « Si `ν = 0` » and « cas du pavé », which p. 129 (« b) Si `ν ≠ 0` ») confirms. |
| 74.134 | 129 | a) `φ` bijective (`card E = 4`); b) `ν ≠ 0` (stops) |  | — | not formalised | The argument breaks off. |
| 74.135 | 130 | axioms a)–d) for `(X, T)` in terms of triangles; a configuration iff d) |  | — | not formalised |  |
| 74.136 | 130–131 | for a configuration, `X ⊂ 𝔓₃(X')` (the dual) satisfies a)–d) |  | — | not formalised |  |
| 74.137 | 132 | cube ↔ pointed cube; `(Ens)_{2,2,2}`, `(Ens)₂ × (Ens)₄`; `𝔖₃ · (±1)³ ≃ 𝔖₂ × 𝔖₄` |  | — | not formalised | Classical (the hyperoctahedral group of rank 3). |
| 74.138 | 133 | cubic graphs with a diagram `A₂` ≃ sets of 8 elements with a fixed-point-free involution ≃ 4-cubes ≃ torsors under `𝔖₄ · (±1)⁴ ≃ W_{B₄}`; `A₃ ≃ (Ens)₂ × (Ens)₄`; `A₄ ≃ (Ens)₂ × (Ens)₃`; `A₅` ≃ pinned triad |  | — | not formalised | The index in `A₅` is overwritten. |
| 74.139 | 134 | triangular prisms ≃ pavé + triangle ≃ `(Ens)₂ × (Ens)₃ × (Ens)₃`; cubic graphs with a « bicarré » ≃ `Tors((±1)³)`; `½(720 · 6 · 3) = 2⁴ · 3⁴ · 5` |  | — | not formalised | The left half of the page is rapid. |
| 74.140 | 135 | a band of three squares does not exist in a cubic graph; hence no pentagonal or hexagonal prisms, but square prisms (cubes) | the cubic graph | `Grothendieck.Folder74Bands.page135_band`, `Grothendieck.Folder74Bands.page135_prisms`, `Grothendieck.Folder74Bands.page135_cube` | proved | On the graph of the 27 lines (GAP #534): no eight lines are linked as a band of three squares, even with repetitions; hence no induced prism on a pentagon or a hexagon, while an induced cube exists. Checked by a kernel search, not by the page's argument, which is partly illegible. |
| 74.141 | 135 | a cubic graph with a marked point ≃ a five-set `I` and a torsor under `(𝔽₂^I)'` (dimension 4), the points not linked to `a`; squares centred at `a`; cubic graphs + squares ≃ `Carré × (Ens)₃` |  | — | not formalised | The bracket is not closed. |

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 74 is in Book IV of the second transcription (scan number =
   our page + 1, checked on pp. 5, 10, 12, 16, 28, 52, 64, 83, 86, 106, 107, 119, 120, 128). The
   disagreements that bear on a statement are in [review/transcriptions.md](review/transcriptions.md).
   The facsimile was consulted for pp. 28, 46–47, 52, 57–58, 68–70, 83, 106, 110, 113 and 128: it
   settles the readings `ν = 0`
   (p. 128), « `3⁴ 2⁴` » (p. 52), « C'est ± évident » (p. 106) and « pseudo trialitaire »
   (p. 83). P. 28 is barred in pencil (Michel, on the facsimile, 24 December 2026).
2. **What is false, and what is not.** Point 3) of p. 68, the shorter criterion of 6)
   (pp. 69–70) and the Corollary of p. 110 for `c = 2` are false as the facsimile reads, and not
   struck; each is refuted and corrected in Lean. Proposition b) of p. 106 and the closed formulas of
   pp. 119–120 are false as written, read the same in both transcriptions and are not struck;
   each is refuted and corrected in Lean. The identities of p. 10 rest on a hypothesis admitted
   on p. 8, and the sentence of p. 97 on the margin's condition braced to (*) and (**): neither
   is counted false. Corrections the reading makes without Lean (p. 26 `(2η − ξ)·ξ_j`, p. 27
   `r₄₅₆` and « indice 3 », p. 33 the sign of the commutator, p. 87 the coproduct of two segments)
   are noted in their rows, not counted false: the readings of pp. 26 and 27 are doubtful, and the
   others are not checked here. The « 720 » for `Hex` on p. 72 contradicts the page's own diagram
   and is a misprint row in [errata.md](errata.md); the order of p. 52, once read « `3⁴ 2⁴` », is
   right.
3. **General and particular.** The structure around a triangle (pp. 92–106) is proved for any
   graph satisfying axioms 1 and 2, and so are the statements about `G°` of pp. 106–114, with his
   hypotheses on `c`. The counts of embedded substructures and the orders of the groups are proved
   on the three graphs of the folder, on explicit models; for an abstract `c` they are *partial*. That `c ∈ {1, 2, 4}` for the finite non-degenerate cases (the classical list of
   generalised quadrangles of order `(2, c)`) is the reading's link, not stated on the pages.
4. **What is ours.** The names generalised quadrangle, Steiner trihedral pair, Cremona–Richmond
   configuration, Moufang identity, the answer to the question of p. 5 and the orders of `G°`
   for `c = 4` (`25 920`, by machine) are the reading's or the edition's, not the page's.
5. **Earlier Lean.** The declarations of `Folder74.lean` were written before this register, from
   the modern reading (finding `74-gq2t-latin-square-reduction`, #26); they are entered here with
   the statement they prove, compared with the page. Its autotopism count for the Klein group
   (`card_klein_autotopisms`) serves folder 69 and answers no statement of folder 74.
