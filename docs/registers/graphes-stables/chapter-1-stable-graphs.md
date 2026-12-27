# Chapter 1 — Stable graphs and the strata of `M̂_{g,ν}` (folder 147)

Folder 147, 189 pages, « Structure à l'infini des Mg,ν », undated. Page numbers are the
archivists'; the author numbers his leaves 1 to 90, and p. 2 is his table of contents. Lean:
`Grothendieck/AlgebraicGeometry/Folder147.lean` (GAP #39, #67, #85) and the files
`Grothendieck/Combinatorics/Folder147*.lean` (GAP #580, #586, #595). A machine reading, not checked
by a person. [Back to the register](README.md).

## 1. What the chapter does

A « courbe standard » is an algebraic curve with ordinary double points; its « maquette » is the graph
of its components, with their genera and the marked points. The folder shows that the numerical
invariants of the curve are read on the maquette, that the stable connected curves correspond to
the « MD-graphes », and that the strata of the Mumford–Deligne compactification are indexed by them
(pp. 3–33). It then studies the specialisation of these graphs by contraction of edges (pp. 34–50),
lists the graphs of modular dimension at most 2 with their automorphisms (pp. 51–60), and
describes the strata of `M̂_{0,4}`, `M̂_{1,1}`, `M̂_{0,5}`, `M̂_{1,2}` (pp. 60–74). The second half looks
for the structure at infinity of the fundamental groupoids (pp. 75–104), and to that end unfolds a
divisor with normal crossings (pp. 105–160) and, in a digression, stratifications (pp. 161–189).

The Lean covers the graphs. Mathlib has finite graphs, connected components and
permutation groups; it has no nodal curves, no algebraic stacks with their
moduli of curves, no divisors with normal crossings, no tubular neighbourhoods. Graphs with
half-edges, loops and multiple edges, with their contractions, are written in
`Folder147StableGraphs.lean` and `Folder147Contraction.lean`.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| courbe standard | nodal curve | — |
| maquette `(S, A, σ, o, I, g)` | weighted graph with legs | `Folder147.WeightedGraph` (half-edges `H = Ã ⊔ I`) |
| `Ã`, `A`; `I`; `Î_α` | half-edges and edges; marked points (legs); all the flags at `α` | `H`, `edges`; the fixed points of `inv`; the fibre of `origin` |
| `ω_α`, `ν_α`, `ν̂_α = ω_α + ν_α` | order, marked points, total weight of a vertex | `valence` for `ν̂_α` |
| 0-connexe | connected | `WeightedGraph.Connected` |
| stable; MD-graphe | stable graph; connected stable graph | `Stable`, `IsMD` |
| type numérique `(g, ν)` | genus and number of legs | `totalGenus`, `nu` |
| dimension modulaire `μ(G)`; ambiante `3(g − 1) + ν` | dimension of the stratum; of `M̂_{g,ν}` | `modularDim`, `ambientDim` |
| générisation `G′ → G`; écart | contraction of edges; number of contracted edges | `Generisation G′ G`; `contracted.card` |
| `Γ = Aut G`, `Γ^!` | automorphism group; those which fix the legs | `autGroup`, `fixLegs` |
| `M_{g,ν}`, `M^!_{g,ν}` | moduli stack with unordered, ordered points | — |
| `M_G`, `M_{[G]} = (M_G, Γ)`; `M̂_G` | product over the vertices, its quotient; the compactified product | — |
| `Π₁`, `Π` | fundamental groupoid | — |
| `P_d`, `D_d`, `D*_d` | normal torus bundle, normalised `d`-fold locus, its open stratum | — |

Two uses of one word. A « spécialisation » of `G` on p. 25 is a stratum in the closure of `M_{[G]}`; in the
Lean files it is a graph with a contraction onto `G`. That the two agree is the content of p. 30
(147.30), and is not proved. The numbers (65), (72), (77), (78) are each used twice on the pages; the table
says which is meant.

## 3. Results, in the order of the pages

### I. Standard curves, maquettes, MD-graphs (pp. 3–28) — 147.1 to 147.26

The numerical part is in `Folder147StableGraphs.lean`: a maquette is a `WeightedGraph S H`, whose
half-edges `H` are the arcs and the marked points together, with one involution whose fixed points
are the marked points (the form of folder 146, p. 127; `WeightedGraph.ofLegs` goes from the form of
p. 10 to it). The genus is defined as `∑ g_α + h₁`, with `h₁` the rank of the group of cycles; the
Euler–Poincaré formula of p. 12, the « NB » of p. 14, the Proposition of p. 15 and the modular
dimension (30) of p. 27 are proved for graphs. Whatever the page says of the curve `X`, of `M_G` or
of `M̂_{g,ν}` is outside Lean, and the rows that mix the two are *partial*.

### II. The gluing morphism and the closures (pp. 28–33) — 147.27 to 147.31

Nothing here is in Lean except what a graph can say. The page goes from the right remark in the
margin of p. 29 (the gluing morphism is a local immersion and not an immersion) to « encore une
immersion, fermée cette fois-ci » after division by `Γ` (p. 30), which the folder's own example of
pp. 69–70 contradicts (147.29).

### III. Morphisms of generisation, contraction (pp. 34–50) — 147.32 to 147.49

The heart of the Lean: `Folder147Contraction.lean` and `Folder147Factorisation.lean`. A
`Generisation G′ G` is given by the set of contracted edges, the map on vertices (whose fibres are
the components of the graph formed by the contracted edges), the bijection on the other half-edges
and the genus condition; the Proposition of pp. 46–47 and the counts of pp. 48–49 are proved for all
finite maquettes. The more general « morphismes généralisés » of pp. 34–38, 43–44, maps of
fundamental groupoids, are not formalised; they are elementary.

### IV. Modular dimension at most 2 (pp. 51–60) — 147.50 to 147.69

The classifications are complete in Lean, with the groups as groups: `Folder147DimensionZero.lean`,
`Folder147DimensionOne.lean`, `Folder147AutomorphismGroups.lean`. Out of Lean: the multiplicities
`M_G`, and the remark « sauf erreur » of p. 57 on the subgroups of `𝔖₄`.

### V. The strata in dimension at most 2 (pp. 60–74) — 147.70 to 147.99

Two kinds of Lean. `AlgebraicGeometry/Folder147.lean` checks the arithmetic of the classes of
pp. 62–64: an additive function on the pieces of the `j`-line is given by its values, and the
weights are those of the page. `Folder147BoundaryM05.lean`, `Folder147BoundaryConnected.lean` and
`Folder147BoundaryVertices.lean` prove the combinatorial versions of pp. 65, 68 and of the
Proposition of p. 71: the strata are replaced by labelled MD-graphes, and « se rencontrent » by « have
a common specialisation ». That these are the strata of the multiplicity, and that the strata are
connected, is assumed by the page and absent from Lean; these rows are *partial*. Only 147.98 is a
statement about graphs on the page itself.

### VI. The groupoids `Π M_G` and generisation (pp. 75–88) — 147.100 to 147.110

Written for the analytic multiplicities and their fundamental groupoids, with multinormal bundles
and germs; Lean has none of these. Two statements on graphs in the middle (pp. 86–87) are
consequences of `Folder147Factorisation.lean`, though not tagged with these pages.

### VII. Normalisation morphisms (pp. 89–104) — 147.111 to 147.122

Nothing is tagged. The combinatorial statements of pp. 94–101 are elementary: a strict
normalisation cuts edges into pairs of marked points, which is `WeightedGraph.keep` of
`Folder147Contraction.lean`. P. 104 is struck.

### VIII. Unfolding a divisor with normal crossings (pp. 105–139) — 147.123 to 147.143

A long construction in the analytic case, with assertions and no proofs: `D_d` (points of `X` with a
germ of an intersection of `d` branches), its principal covering `D_d^!` of group `𝔖_d`, the
category in analytic spaces that they form, the torus bundles `P_d`, and the specialisation
morphisms between the `Π₁P*_d`. Mathlib has complex manifolds but neither normal crossings
divisors nor the étale coverings used here. All rows *not formalised*.

### IX. Tubular neighbourhoods and gluing (pp. 140–160) — 147.144 to 147.157

The theorem of pp. 143–144 and the two « théorèmes de recollement » are stated without proofs;
their setting (tubular neighbourhoods as germs or topoi, homotopy colimits of topoi) is not in
Mathlib. The one-edge case of a graph of groups exists (`Monoid.PushoutI`, `HNNExtension`), not the
statements.

### X. Elementary pieces and stratifications (pp. 161–189) — 147.158 to 147.174

Model computations on `ℂ^n`, the normal bundles of flags, and the beginning of a theory of
stratified spaces. The set-theoretic statements are elementary and not started.

### Outside the count

The blank page 1 and the table of contents p. 2; the struck pages 82 and 104, the upper half of p. 83,
and the passages struck on pp. 126 and 148; the first version of « Cor. Main 2 » (p. 150) and the
Corollaire 4 (p. 151), struck; the « Programme » of p. 103 and the plans of pp. 74, 83 and 139; the
definitions of pp. 77–78, 94, 107, 110–111, 118, 137, 140–141, 156, 159–162 and 180; the redundancies
`D_{d,0} ≃ D_d` of p. 161; the unread prose of p. 66 and the margin of p. 168.

## 4. Status table

Lean names are given from `Folder147` on, inside the namespace `Grothendieck`. « — » in the column
« Assumes »: nothing beyond the statement and section 2.

| No. | Page | Statement | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 147.1 | 3 | A standard curve `X` has a unique completion `X̂`, projective, smooth at the points of `I = X̂ ∖ X`; the singular points of `X` and `X̂` are the same | `k` algebraically closed | — | not formalised | « Il est connu ». Nodal curves are not in Mathlib. |
| 147.2 | 4–5 | Standard curves over `k` (for isomorphisms) are equivalent to the systems (4): a smooth projective curve `Y`, two disjoint finite sets `Ã`, `I` of points, a free involution of `Ã` | `k` algebraically closed | — | not formalised | Gluing of points on curves is not in Mathlib. |
| 147.3 | 6–7 | The functor (6) from the relative systems (5) to relative schemes is at best fully faithful over a reduced base; in general one must keep the pair `(X̂, I)` | — | — | not formalised | Final version: the text of p. 6 says « pleinement fidèle », the margin « faux tel quel ! », and the margin of p. 7 (partly illegible) gives the restriction. His own correction, so not counted as an error. |
| 147.4 | 9–10 | Every finite graph, with given genera of the vertices and given marked points, is the maquette of a standard curve | `k` algebraically closed | — | not formalised | About curves. |
| 147.5 | 11 | Proposition a): two components of `X` are in the same connected component of `X` iff the vertices are in the same component of the graph; (11) `π₀(G_X) ≃ π₀(X)` | `X` standard | — | not formalised | About the curve. |
| 147.6 | 11 | Proposition b), (13), (14): `g(X̂) = ∑ g_α + (1 − card S + card A) = ∑ g_α + h₁` | `X` connected | `Folder147.WeightedGraph.Connected.totalGenus_add_card` | partial | For the graph: in Lean `g` is defined as `∑ g_α + h₁`, and the expression by the numbers of vertices and edges is proved. That it is `dim H¹(X̂, 𝒪)` is not. |
| 147.7 | 12 | Euler–Poincaré formula of the graph, `h₀ − h₁ = card S − card A`, with (15) `h₁ = rk H₁(G_X, ℤ)` | finite graph | `Folder147.WeightedGraph.h1_add_card` | proved | For any number of components; `h1` is the rank of the kernel of the boundary. |
| 147.8 | 12 | Corollaire: `g(X̂)` depends only on the maquette of `X` | `X` connected | — | not formalised | In Lean the genus is that of the maquette by definition (`totalGenus`); the statement is about the curve. |
| 147.9 | 13–14 | A standard curve is stable under four equivalent conditions: a) `Aut X` finite; b) every `(Y_α, Î_α)` anabelian, `2g_α + ν̂_α ≥ 3`, i.e. `ν̂_α ≥ 1` in genus 1 and `≥ 3` in genus 0; c) no non-zero vector field on `Y` vanishing on `I ∪ Ã`; d) the automorphism scheme finite étale | `k` algebraically closed | `Folder147.WeightedGraph.stable_iff` | partial | Only the numerical forms inside b) are compared (`Stable` against 1°) and 2°) of p. 14). a), c), d) concern the curve. |
| 147.10 | 14 | NB: a maquette is an MD-graph iff it is 0-connected, is not a single vertex of genus 1 and total weight 0, and its vertices of genus 0 have total weight `≥ 3` | — | `Folder147.WeightedGraph.isMD_iff` | proved |  |
| 147.11 | 15–16 | Proposition: the type `(g, ν)` of an MD-graph is anabelian, `2g + ν ≥ 3` | — | `Folder147.WeightedGraph.IsMD.three_le` | proved | Another proof: the page excludes `(1, 0)` and `g = 0, ν ≤ 2` by the ends of a tree and a circle; the Lean adds up the stability conditions. P. 15 is much corrected and the order of its lines conjectural; the statement is clear. |
| 147.12 | 17 | The `G`-épinglages of a standard curve of type `G` are the sections of a torsor under `Γ = Aut G` | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.13 | 18–20 | (21), (23): a `G`-épinglée standard curve is the same as one curve of type `(g_α, Î_α)` for each vertex, so `M_G ≃ ∏_α M_{g_α, Î_α}`, compatibly with base change and with `Γ` | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.14 | 19 | The stack (22) of the `G`-épinglées curves is representable by an « étendue schématique » iff `G` is stable; for `G` connected, iff `G` is an MD-graph | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.15 | 20 | (24): `(M_G, Γ) = M_{[G]}` is the modular multiplicity of the standard curves of type `[G]` | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.16 | 21 | NB: `M_{g,J} ≃ M^!_{g,ν}` for `card J = ν`, smooth of finite type over `ℤ`; so are `M_G` and `M_{[G]}` | `G` « semi-stable » on the page; stable is meant (the reading) | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.17 | 22–23 | The numerical type `(g, ν)` of an MD-curve is locally constant on the base | — | — | not formalised | Families of curves. |
| 147.18 | 23–24 | Théorème de Mumford–Deligne: `M̂_{g,ν}` is representable, smooth and proper over `Spec ℤ`; `M_{g,ν}` is open in it and dense fibre by fibre | `2g + ν ≥ 3` | — | not formalised | Quoted, not proved; far beyond Mathlib. |
| 147.19 | 24 | The geometric fibres of `M_{g,ν}` are connected in every characteristic, from characteristic 0 | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.20 | 24–25 | (25), (26): `M_{[G]} → M̂_{g,ν}` is an immersion; for the trivial graph it is the open immersion of `M_{g,ν}` | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.21 | 25 | The `M_{[G]}`, for the types `[G]` of numerical type `(g, ν)`, form a finite partition of `M̂_{g,ν}` | — | — | not formalised | Page 25 writes « graphes », the « MD » being struck. |
| 147.22 | 25–26 | Remarque: the closure of `M_{[G]}` is a finite union of `M_{[G′]}`; « spécialisation » is an order on the classes of MD-graphes of type `(g, ν)`, with a greatest element | — | — | not formalised | Stated on the closures. For graphs, the greatest element is the contraction of all the edges, a consequence of 147.41. |
| 147.23 | 26–27 | (27), (28): `dim M_G/ℤ = ∑ (3(g_α − 1) + ν̂_α) = 3(g − 1) + ν − s₁` | `G` an MD-graph | `Folder147.WeightedGraph.modularDim_eq_sum`, `Folder147.WeightedGraph.modularDim_eq` | partial | The equality of numbers is proved, for a connected graph; that they are dimensions of `M_G` and `M̂_{g,ν}` is not. |
| 147.24 | 27 | (29): the codimension of `M_{[G]}` in `M̂_{g,ν}` is the number `s₁` of edges | — | `Folder147.WeightedGraph.modularDim_eq` | partial | As the row before: `s₁ = ambientDim − modularDim`. |
| 147.25 | 27 | (30): the modular dimension `μ(G) = ∑ (3(g_α − 1) + ν̂_α) = 3∑ g_α − 3s₀ + ν + 2s₁ = (3(g − 1) + ν) − s₁` | `G` connected for the last form | `Folder147.WeightedGraph.modularDim_eq_sum`, `Folder147.WeightedGraph.modularDim_eq` | proved | Stability is not used. |
| 147.26 | 27–28 | The modular codimension is zero iff the MD-graph is trivial: one point, no edge | — | `Folder147.WeightedGraph.modularDim_eq_ambientDim_iff_unique` | proved | For a connected graph, without stability. |
| 147.27 | 28–29 | `M̂_G = ∏_α M̂_{g_α, Î_α}` represents the systems (31) of MD-curves `Y_α` with their marked points | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.28 | 29 | (36): gluing gives a morphism `M̂_G → M̂_{g,I}`, compatible with `Γ`; by the margin it is a local immersion but not an immersion | — | — | not formalised | Moduli multiplicities are not in Mathlib. The margin is partly illegible after « immersion ». |
| 147.29 | 30 | (37): the morphism `(M̂_G, Γ) → M̂_{g,ν}` is a closed immersion, so that the closure of `M_{[G]}` is smooth and proper over `ℤ` | — | — | suspect | Counterexample by the reading, from pp. 69–70: for `G` the loop on a vertex of genus 0 with two marked points, the closure `D_∘` of the stratum has two branches at `P₀` (the arrow `G₀ → P₀` of (83) is marked 2), so it is not smooth there. Not in Lean. See the errata. Read again on 27 December 2026 (machine pass). |
| 147.30 | 30 | The types `[G′]` which specialise `[G]` are those which come from the strata of `M̂_G` | — | — | not formalised | In `Folder147BoundaryVertices.lean` a specialisation of `G` is by definition an MD-graph with a generisation morphism to `G`. |
| 147.31 | 31–33 | (39), (40): replacing each vertex `α` of an MD-graph `G` by an MD-graph `G(α)` of type `(g_α, Î_α)` gives an MD-graph `G′`, specialised from `G` | — | — | ready | Finite combinatorics; the converse direction (fibres of a contraction) is 147.43. The condition 5°) of p. 33 counts only `I_α` and `Ã_α` at a vertex and leaves out the edges of `G(α)`: see the errata. |
| 147.32 | 34–35 | A morphism of graphs is determined by the functor `Π₁(f)`; the morphisms `G′ → G″` are the morphisms of groupoids `Π₁(G′) → Π₁(G″)` which send arcs to arcs | — | — | ready | Mathlib has free groupoids on quivers (`Quiver.FreeGroupoid`); graphs with a reversal are to be written. |
| 147.33 | 36 | The generalised morphisms (arcs go to arcs or to identities) are stable under composition | — | `Folder147.WeightedGraph.Generisation.comp`, `Folder147.WeightedGraph.Generisation.isComp_comp` | partial | Proved for the generisation morphisms of finite maquettes, genus condition included; the generalised morphisms themselves are not defined in Lean. |
| 147.34 | 37 | (44), (45): a generalised morphism is the same as a map `S′ ⊔ Ã′ → S″ ⊔ Ã″` compatible with the involutions and the origins, or a map on vertices, a stable part `B̃′ ⊂ Ã′` and a map `B̃′ → Ã″`; the arcs outside `B̃′` have ends with the same image (margin) | — | — | ready | The margin is partly illegible; the condition is needed. |
| 147.35 | 38 | The isomorphisms of the category of graphs with generalised morphisms are the ordinary ones | — | — | ready |  |
| 147.36 | 40 | NB, (48): a generalised morphism `G′ → G` of MD-graphes is a generisation (for a suitable `I′ ≃ I`) iff 1°) it is onto on vertices, bijective `B̃′ → Ã`, with connected fibres; 2°) `ν_α = ∑ ν′_β`; 3°) `g_α = ∑ g′_β + h₁(G′(α))` | — | `Folder147.WeightedGraph.stable_iff_component_stable` | partial | 1°) and 3°) are the definition `Generisation` in Lean, and that the fibres are then stable is `stable_iff_component_stable`. The choice of the bijection `I′ ≃ I` from the equalities 2°) is not there. The struck 4°) is indeed superfluous. |
| 147.37 | 41–42 | (49), (50): for a generisation `f : G′ → G` of ordinary graphs, `S ≃ π₀(G′_!)` and `Ã ≃ B̃′`; `G` and `f` are determined, up to isomorphism, by `G′` and the set of edges kept | — | `Folder147.WeightedGraph.Generisation.existsUnique_iso` | partial | For finite graphs (the page assumes them finite only from p. 44); the Lean carries marked points and genera as well. |
| 147.38 | 42–43 | (52): `G` is the amalgamated sum of `G′` and of the discrete graph `π₀(G′_!)` over `G′_!` in the category of generalised morphisms; it exists for every set of contracted edges | — | — | ready | The universal property; needs the generalised morphisms. |
| 147.39 | 43–44 | (55): every generalised morphism factors uniquely as a passage to the quotient followed by an ordinary morphism of graphs | — | — | ready |  |
| 147.40 | 44–46 | If `G′` is an MD-graph, the quotient `G = G′/C′` with the genera (56) is an MD-graph: it is connected and each `(g_α, ν̂_α)` is the type of the MD-graph `G′(α)` | — | `Folder147.WeightedGraph.Stable.contract`, `Folder147.WeightedGraph.IsMD.contract` | proved |  |
| 147.41 | 46–47 | Proposition, first part: for a set `C′` of edges of a maquette `G′` there is a generisation morphism `G′ → G` contracting exactly `C′`, unique up to a unique isomorphism | — | `Folder147.WeightedGraph.Generisation.ofContract`, `Folder147.WeightedGraph.Generisation.existsUnique_iso` | proved | P. 47 writes `B` for the contracted set; `C′` is meant. |
| 147.42 | 47 | Proposition: `π₀(G′) → π₀(G)` is bijective, so `G` is 0-connected iff `G′` is | — | `Folder147.WeightedGraph.pi0Equiv`, `Folder147.WeightedGraph.contract_connected_iff` | proved |  |
| 147.43 | 47 | Proposition: `G′` is stable iff the fibres `G′(α)` are, and then `G` is stable; if `G′` is an MD-graph, so are `G` and the `G′(α)` | — | `Folder147.WeightedGraph.stable_iff_component_stable`, `Folder147.WeightedGraph.Stable.contract`, `Folder147.WeightedGraph.IsMD.contract`, `Folder147.WeightedGraph.component_connected` | proved |  |
| 147.44 | 48 | Remarque: the generisations of `G′` form an ordered set, opposite to that of the parts `C′` of the set of edges, or isomorphic to that of the parts `B′` which are kept | — | `Folder147.WeightedGraph.Generisation.generalisationsEquiv`, `Folder147.WeightedGraph.Generisation.generalisationsEquivKept`, `Folder147.WeightedGraph.Generisation.existsUnique_isComp_iff` | proved | The Lean also gives the uniqueness of the factor. |
| 147.45 | 48 | `G′` has `2^{μ′}` generisations, `μ′` its number of edges | up to isomorphism | `Folder147.WeightedGraph.Generisation.exists_list`, `Folder147.WeightedGraph.Generisation.equivalent_iff` | proved |  |
| 147.46 | 48 | The « écart » `δ = card C′` takes all the values from 0 to `s₁(G′)`; it is 0 iff the morphism is an isomorphism | — | `Folder147.WeightedGraph.Generisation.exists_iso_of_contracted_eq_empty`, `Folder147.WeightedGraph.contract_card_edges` | partial | « Écart 0 ⇒ isomorphism » and `s₁(G) + δ = s₁(G′)` are proved. The converse, and that all values are taken, follow from `Generisation.ofContract` in a line and are not stated. |
| 147.47 | 49 | Every generisation morphism is a composite of morphisms of écart 1, in `δ!` ways up to isomorphism | — | `Folder147.WeightedGraph.Generisation.Factorisation.exists_list` | proved | The page does not say what an isomorphism of factorisations is; the Lean takes isomorphisms of the intermediate graphs compatible with the morphisms from `G`. |
| 147.48 | 49–50 | (57)–(59): `(M̂_G, Γ^!) → M̂_{g,I}` is an inclusion, and the `2^μ` generisations of `G` correspond one to one to the closed smooth submultiplicities `M̂_{[G′]}` which contain `M̂_{[G]}` | — | — | suspect | Depends on 147.29. The closures are not smooth in general, and two sets of edges exchanged by `Γ` give the same `M̂_{[G′]}` (the two edges of `P₀`, p. 69). True locally, branch by branch (the reading). The count `2^μ` itself is 147.45. Read again on 27 December 2026 (machine pass). |
| 147.49 | 50 | The strata at infinity of `M̂_{g,ν}` are those of a divisor with normal crossings | — | — | not formalised | « On y reviendra ». Moduli multiplicities are not in Mathlib. |
| 147.50 | 51 | For an MD-graph the conditions b) `s₁` equal to its maximum `3(g − 1) + ν`, c) maximal for generisation, d) every vertex of genus 0 with `ω_α ≤ 3` and `ν_α = 3 − ω_α`, are equivalent | — | `Folder147.WeightedGraph.Stable.modularDim_eq_zero_iff`, `Folder147.WeightedGraph.IsMD.edges_card_le`, `Folder147.WeightedGraph.IsMD.modularDim_eq_zero_iff_edges`, `Folder147.WeightedGraph.IsMD.modularDim_eq_zero_iff_maximal` | proved | « Son maximum » is `IsMD.edges_card_le`. |
| 147.51 | 51 | a) `dim M_G = 0` (equivalently `dim M̂_G = 0`) is equivalent to b), c), d) | — | `Folder147.WeightedGraph.Stable.modularDim_eq_zero_iff` | partial | With the number `μ(G)` in place of the dimension of `M_G`. |
| 147.52 | 51–52 | (60)–(62): in dimension 0, `M_G = M̂_G ≃ Spec ℤ`, `M_{[G]} ≃ BΓ`, and the quotient by `Γ^!` is `BΓ^!` | modular dimension 0 | — | not formalised | Moduli multiplicities are not in Mathlib. (62) writes `(M_{[G]}, Γ^!)` for `(M_G, Γ^!)`. |
| 147.53 | 52 | (63): the ambient dimension `3(g − 1) + ν` is `3(h₁(G) − 1) + ν` | modular dimension 0 | — | ready | One line from 147.50 (all `g_α = 0`). |
| 147.54 | 52–53 | (64), (65): in dimension 0 and ambient dimension `≤ 2` there are six MD-graphs, three trees (`ν = 3, 4, 5`) and three graphs with one cycle (`ν = 1, 2, 2`) | — | `Folder147.IsMD.classification`, `Folder147.type_eq`, `Folder147.not_iso_doubleEdge_loopTail` | proved | Another proof (a finite check on the ends of at most two edges). |
| 147.55 | 54 | (65): the groups of the three trees are `𝔖₃`, `D₄`, `D₄`, with `Γ^! = 1` | — | `Folder147.autTripod`, `Folder147.autSegment`, `Folder147.autChain`, `Folder147.fixLegs_tripod`, `Folder147.fixLegs_segment`, `Folder147.fixLegs_chain` | proved | `D₄` of order 8. |
| 147.56 | 54 | (66): the groups of the three graphs with a cycle are `ℤ/2`, `D₂`, `ℤ/2 × ℤ/2`, with `Γ^! ≃ ℤ/2` | — | `Folder147.autLoop`, `Folder147.autDoubleEdge`, `Folder147.autLoopTail`, `Folder147.fixLegs_loop`, `Folder147.fixLegs_doubleEdge`, `Folder147.fixLegs_loopTail` | proved |  |
| 147.57 | 54 | For `G` of modular dimension 0 and a `G`-épinglée MD-curve over a 0-connected base, the automorphism group of the curve is `Γ`, and the subgroup fixing the marked points `Γ^!` | — | — | not formalised | About curves. « 0-connexe » is read by the revision of 27 December. |
| 147.58 | 55 | (68), (69): `G` has modular dimension 1 iff one vertex is of type `(1, 1)` or `(0, 4)` and the others are of genus 0 and total weight 3 | — | `Folder147.WeightedGraph.Stable.modularDim_eq_one_iff`, `Folder147.WeightedGraph.Stable.vertexDim_eq_one_iff` | proved | For stable graphs, connected or not. |
| 147.59 | 56 | (70): the isolated vertices of dimension 1: genus 0 with four points, `Γ = 𝔖₄`, `Γ^! = 1`; genus 1 with one point, `Γ = Γ^! = 1` | — | `Folder147.modularDim_isolated`, `Folder147.autFourPoints`, `Folder147.fixLegs_fourPoints`, `Folder147.autGroup_genusOnePoint` | proved |  |
| 147.60 | 56 | The other cases: either all genera 0, all total weights 3 but one equal to 4, or one vertex of genus 1 which is an end (order 1, no marked point); in both, every vertex has order `≥ 1` | modular dimension 1, at least one edge | `Folder147.WeightedGraph.Stable.modularDim_eq_one_iff` | partial | The genera and total weights are proved; that every order is `≥ 1` (connectedness) is not stated. |
| 147.61 | 56 | (71): `M̂_G ≃ M̂_{g_{α₀}, Î_{α₀}}` | modular dimension 1 | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.62 | 57 | `Γ` acts trivially on `M̂_G` if `g_{α₀} = 1`, and through (72) `Γ → 𝔖_{Î_{α₀}} ≃ 𝔖₄` if `g_{α₀} = 0` | modular dimension 1 | `Folder147.WeightedGraph.IsMD.exists_forall_fixed`, `Folder147.WeightedGraph.starHom` | partial | Lean has the homomorphism (72): all automorphisms fix `α₀` and permute its half-edges. The action on the multiplicity is not there. |
| 147.63 | 57 | The image of `Γ` in `𝔖₄` « doit pouvoir être n'importe quel sous-groupe de `𝔖₄`, sauf erreur » | modular dimension 1, `g_{α₀} = 0` | — | conjecture | Neither proved nor refuted; the ambient dimension is not bounded. The two images of (73) are the only ones in Lean. |
| 147.64 | 57 | Ambient dimension 1 with modular dimension 1 is the case (70) of an isolated vertex | — | `Folder147.WeightedGraph.IsMD.classification_isolated` | proved | « Évidemment ». |
| 147.65 | 57 | (72, second use of the number): with one edge and ambient dimension 2 there are three MD-graphs, of types `(0, 5)`, `(1, 2)`, `(1, 2)` | — | `Folder147.IsMD.classification_one_edge`, `Folder147.type_eq_of_one_edge` | proved |  |
| 147.66 | 58 | (73): their groups are `𝔖₃ × 𝔖₂`, `𝔖₂ × 𝔖₂`, `𝔖₂`, with `Γ^! = 1, 𝔖₂, 1`; the images in `𝔖₄` of the first two are `𝔖₃` and `𝔖₂ × 𝔖₂` | — | `Folder147.autThreeTwo`, `Folder147.autLoopTwo`, `Folder147.autGenusOneTwo`, `Folder147.fixLegs_threeTwo`, `Folder147.fixLegs_loopTwo`, `Folder147.fixLegs_genusOneTwo`, `Folder147.range_starHom_threeTwo`, `Folder147.range_starHom_loopTwo`, `Folder147.starHom_loopTwo_injective` | proved | The end of the third line, struck, gives no image. |
| 147.67 | 58 | III: `G` has modular dimension 2 iff 1°) one vertex is of type `(0, 5)` or `(1, 2)`, or 2°) two vertices are each of type `(0, 4)` or `(1, 1)`, the others being of genus 0 and total weight 3 | — | `Folder147.WeightedGraph.Stable.modularDim_eq_two_iff`, `Folder147.WeightedGraph.Stable.vertexDim_eq_two_iff` | proved | In 1°) the page spells out the genus 1 case with order 1 or 2 only; the isolated vertex of type `(1, 2)` has order 0. The Lean speaks of the total weight and has it. |
| 147.68 | 58–59 | (74): `M̂_G` is `M̂^!_{0,5}`, `M̂^!_{1,2}`, `M̂^!_{0,4} × M̂^!_{0,4}`, `M̂^!_{0,4} × M̂^!_{1,1}` or `M̂^!_{1,1} × M̂^!_{1,1}`, and `Γ` acts trivially in the last case | modular dimension 2 | — | suspect | The last clause: two vertices of genus 1 joined by an edge (`g = 2`, `ν = 0`) have an automorphism which exchanges them, and it exchanges the factors (the reading). The five products are right. Read again on 27 December 2026 (machine pass). |
| 147.69 | 59 | NB: in the case `M̂_{0,4} × M̂_{0,4}`, `Γ → 𝔖₈` goes through `ℤ/2 · (𝔖₄ × 𝔖₄)` | modular dimension 2 | — | ready | The automorphisms preserve the pair `{α₀, α₁}`. |
| 147.70 | 60 | (76): `M̂^!_{0,4}` has three strata of codimension 1, one for each partition of the four labels into two pairs | — | — | ready | Combinatorially: `BoundaryDivisor.exists_cuts` and `BoundaryDivisor.Cuts.isomorphic` of `Folder147BoundaryConnected.lean` and `Folder147BoundaryM05.lean`, for four labels; the count is not stated. |
| 147.71 | 60 | (77): `M̂^!_{0,4} ≃ ℙ¹_ℤ` and `M^!_{0,4} ≃ ℙ¹_ℤ ∖ {0, 1, ∞}` | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.72 | 61 | (78): `M̂_{0,4}` has one point at infinity, the three of `M̂^!_{0,4}` being permuted transitively by `𝔖₄` | — | — | ready | The combinatorial version. The text writes « deux ? » points (flagged) where p. 60 has three. |
| 147.73 | 61–62 | `χ_!(M^!_{0,4}) = −1`, `χ_!(M̂^!_{0,4}) = 2`, `χ_!(M_{0,4}) = −1/24`, `χ_!(M̂_{0,4}) = 1/12` | — | — | not formalised | Orbifold Euler characteristics are not in Mathlib. The values are right; the last line of p. 61 is not (`−1 + 1/3 + 1/2` is `−1/6`): see the errata. |
| 147.74 | 62 | `[M^!_{0,4}] = T(1) − 2`, `[M_{0,4}] = ¼(T(1) − 1) − 1/24`, `[M̂_{0,4}] = ¼(T(1) − 1) + 1/12`, of augmentations `−1`, `−1/24`, `1/12` | over `ℤ[1/6]` (margin) | — | ready | The arithmetic, in the form of `class_M11_of_strata`; the Grothendieck group is « convenable » and not specified. « D'augmentations » is read by the revision of 28 November. |
| 147.75 | 62 | (77, second use): `M̂_{1,1}` has exactly one point at infinity, the loop on a vertex of genus 0 with one marked point | — | `Folder147.IsMD.classification`, `Folder147.type_eq` | partial | For graphs: an MD-graph of type `(1, 1)` with an edge has modular dimension 0 and is the loop. The multiplicity is not treated. |
| 147.76 | 62 | (78, second use): `M_{1,1} → (M^!_{0,4}, 𝔖₃)` is a gerbe of group `{±1}` in characteristic `≠ 2`, so `[M_{1,1}] = ½[U_{0,3}, 𝔖₃] = 2[M_{0,4}]` | over `ℤ[1/2]` | — | not formalised | The hats are struck on the page (reading of 27 December 2026, machine pass): the statement is over the open part, where it is standard. It would fail at infinity (the reading). The page writes the indices `1,4` for `0,4`. The coefficient 2 is read by Michel Hua on the facsimile (#266). Needs moduli stacks. |
| 147.77 | 63 | (79): `[M_{1,1}] = ½(T(1) − 1) − 1/12` and `[M̂_{1,1}] = ½(T(1) − 1) + 5/12`, « au moins au-dessus de `ℤ[½]` » | — | `Folder147.class_M11_of_strata_away_from_6`, `Folder147.class_M11_away_from_6` | partial | The arithmetic, over `ℤ[1/6]`, from the relations between the pieces. Over `ℤ[1/2]` formula (80) keeps the term `⅙ ζ₃`: the domain is `ℤ[1/6]`, as the margin of p. 62 says. |
| 147.78 | 63 | The `j`-line is cut by `S₀` (automorphisms `ℤ/4`) and `S₁` (`ℤ/6`), which meet only at the points `a₂`, `a₃` of characteristic 2 and 3, where the groups have order 24 and 12 | — | — | not formalised | The orders are « sauf erreur ». They are the weights of the Lean statements, not proved there. |
| 147.79 | 64 | `[U] = T(1) − 2 + ζ₂ + ζ₃` and `[S′₀] = [S′₁] = 1 − ζ₂ − ζ₃` | — | `Folder147.class_strata` | partial | From the three relations, for any additive function on the pieces; the function is not constructed. The Lean tag says p. 63. |
| 147.80 | 64 | (80): `[M_{1,1}] = ½(T(1) − 1) − 1/12 + ⅛ζ₂ + ⅙ζ₃` and `[M̂_{1,1}] = ½T(1) − 1/12 + ⅛ζ₂ + ⅙ζ₃` | — | `Folder147.class_M11`, `Folder147.class_M11_of_strata`, `Folder147.class_M11_bar`, `Folder147.class_M11_bar_of_strata` | partial | The arithmetic is right; the invariant, its additivity and the weights are hypotheses. `pointCount_M11` is ours. The Lean tags and docstrings say p. 63 for (80). |
| 147.81 | 65 | `M̂^!_{0,5}` has ten divisors at infinity, one for each part of two elements of `I` | `card I = 5` | `Folder147.BoundaryDivisor.existsUnique_cuts`, `Folder147.BoundaryDivisor.exists_cuts_pair`, `Folder147.BoundaryDivisor.Cuts.isomorphic`, `Folder147.card_pairs` | partial | For labelled graphs with one edge. |
| 147.82 | 65 | Each divisor is a `M̂^!_{0,4}` with three points at infinity; there are `30/2 = 15` points, the partitions of `I` of type `(2, 2, 1)` | `card I = 5` | `Folder147.pairGraph_isRegular`, `Folder147.card_edgeFinset_pairGraph` | partial | The numbers 3 and 15, on the graph of the pairs. The isomorphism with `ℙ¹_{I″}` is not treated. |
| 147.83 | 65 | Two divisors `I′ ≠ I″` meet iff `I′ ∩ I″ = ∅`, i.e. iff `I′`, `I″` and the rest form a partition of type `(2, 2, 1)` | `card I = 5` | `Folder147.BoundaryDivisor.Cuts.meets_iff_eq_or_disjoint` | partial | « Meet » is « have a common specialisation ». |
| 147.84 | 65–66 | The ten divisors and fifteen points correspond to the faces and edges of the « icosaèdre gauche » attached to an orientation of `I`, or dually to the vertices and edges of the dodecahedron | `card I = 5` | — | ready | P. 66 gives the rule, read on 27 December 2026 (machine pass): a divisor ↦ the triangle complementary to the pair, a point ↦ a « structure carrée » on four of the points; the edge lies on the face iff the complement of the triangle is one of the two pairs. By the numbers these solids are the quotients by the antipody (the reading). |
| 147.85 | 67 | Proposition: the divisor at infinity of `M̂_{0,I}` is a « courbe standard déployée » over `Spec ℤ` whose graph is isomorphic to the 1-skeleton of the « dodécaèdre gauche » defined by `I` | `card I = 5` | `Folder147.BoundaryDivisor.pairGraph_iso_petersen` | partial | In Lean (`Folder147BoundaryM05.lean`): the graph of the pairs is the Petersen graph, which is the 1-skeleton of the hemi-dodecahedron (`Folder69Petersen.hemi`, folder 69). The curve is not in Lean, and the theorem is not tagged with p. 67. The proposition is read in full since 27 December 2026 (machine pass). |
| 147.86 | 67 | That isomorphism is compatible with `𝔖⁺_I`, the automorphisms of the « dodécaèdre gauche », not with the whole of `𝔖_I` | `card I = 5` | — | not formalised | The paragraph is read since 27 December 2026 (machine pass): the isomorphism « tient compte » of the operations of `𝔖⁺_I`, « mais pas de celles de `𝔖_I` entier ». The page leaves the explanation open (« il faudrait le comprendre »). |
| 147.87 | 68 | (82): `M̂_{0,5}` has one divisor at infinity and one critical point; `𝔖_I` permutes transitively the ten divisors and the fifteen points | — | `Folder147.exists_perm_pair`, `Folder147.exists_perm_disjoint` | partial | Transitivity on the pairs and on the pairs of disjoint pairs; the quotient is not treated. |
| 147.88 | 69 | (83): the strata of `M̂^!_{1,2}`: two in codimension 1 (`G₀` the loop, `G₁` the segment with a vertex of genus 1), two in codimension 2 (`P₀`, `P₁`) | — | `Folder147.IsMD.classification_one_edge`, `Folder147.IsMD.classification`, `Folder147.type_eq` | partial | The four graphs are those of the two classifications. The arrows of the table (`G₀ → P₀` marked 2, `G₀ → P₁`, `G₁ → P₁`) are not in Lean. |
| 147.89 | 69 | `P₀` lies in both divisors `D_∘` and `D_-`, and the other point in `D_-` only | — | — | suspect | Read without doubt on 27 December 2026 (machine pass), and false: by the arrows of (83) `P₁` is in both and `P₀` in `D_∘` only, and p. 70 puts both points in `D_∘`. A slip; see the errata. |
| 147.90 | 69–70 | (84), (85): `D_∘ ≃ (M̂_{G₀}, Γ₀^!)`, that is `ℙ¹_ℤ` divided by `z ↦ z^{-1}` | — | — | not formalised | Moduli multiplicities are not in Mathlib. The page is heavily overwritten. |
| 147.91 | 70 | `𝔖_I` acts trivially on `M̂_{D_∘}`; its two points at infinity are `P₀` and `P₁` | `card I = 2` | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.92 | 70 | (86), (87): `T ↦ T + 1/T` gives `M_{D_∘} ≃ 𝔸¹_ℤ ∖ {2}` and `M̂_{D_∘} ≃ ℙ¹_ℤ` with a singularity of order 2 along `T = 2` only | — | — | suspect | The fixed points of `z ↦ z^{-1}` are `1` and `−1`: the section `T = −2` has a stabiliser of order 2 as well, and it lies in the open part, so (86) gives the coarse space (the reading). Read again on 27 December 2026 (machine pass). |
| 147.93 | 71 | `P₀` is the section at infinity and `P₁` the section 2 of `ℙ¹_ℤ` | — | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.94 | 71 | (88): `M̂_{D_1} ≃ M̂_{G₁} ≃ M̂_{1,1}` | — | — | not formalised | Moduli multiplicities are not in Mathlib. The end of the formula is struck: he would have to understand `M̂_{1,1}` better. |
| 147.95 | 71–74 | Proposition: if `dim M_G ≥ 2`, then `M_G^∞ = M̂_G ∖ M_G` is geometrically connected, fibre by fibre | `G` an MD-graph | `Folder147.BoundaryDivisor.joined`, `Folder147.BoundaryStratum.joined`, `Folder147.Specialisation.Divisor.joined`, `Folder147.Specialisation.Stratum.joined` | partial | The combinatorial version, for every MD-graph. The page itself takes as known that the `M̂^!_{g,ν}` and the divisors at infinity are connected. |
| 147.96 | 72 | For a factor of dimension `≥ 1` the boundary `M^∞_{g_α, ν̂_α}` is not empty | — | `Folder147.Specialisation.Divisor.nonempty_iff` | partial | For graphs, with the converse, which is ours. |
| 147.97 | 72 | (90): the divisors at infinity of `M̂_{g,I}` are a) the loop on a vertex of genus `g − 1` (if `g ≥ 1`), b) the segments `(g′, I′)–(g″, I″)` with `I = I′ ⊔ I″`, `g′ + g″ = g`, and two marked points at least at a vertex of genus 0 | `dim ≥ 2` | `Folder147.BoundaryDivisor.HasLoop.isomorphic`, `Folder147.BoundaryDivisor.exists_cuts`, `Folder147.BoundaryDivisor.Cuts.isomorphic`, `Folder147.BoundaryDivisor.card_formula` | partial | Uniqueness of a), existence and uniqueness of b) in genus 0, and `g′ + g″ = g`. The list for `g ≥ 1` is not stated. The page writes `g′ + g″ = 0`: see the errata. |
| 147.98 | 73 | (91), (92): for `g ≥ 1` every divisor b) has a common specialisation with the divisor a), a loop on one end of a segment | — | `Folder147.BoundaryDivisor.exists_hasLoop` | proved | A statement about graphs. |
| 147.99 | 73–74 | For `g = 0` every b) specialises to a chain (93), given by a total order on `I` up to exchanging the first two and the last two; two orders which differ by a transposition of consecutive elements have a common generisation in the boundary | `card I ≥ 6` | — | ready | His argument for `g = 0`. The Lean proof of the Proposition uses pairs of labels and chains of three vertices instead. |
| 147.100 | 76 | (95): `π₁(M_G) ≃ ∏_α π₁(M_{g_α, Î_α}) ≃ ∏_α Γ⁺_{g_α, Î_α}`, a product of Teichmüller groups | `G` an MD-graph | — | not formalised | The last two terms are written with `I_α`, `ν_α` for `Î_α`, `ν̂_α`. |
| 147.101 | 76 | (96): `π₁(M_G, Γ_G)` is an extension of `Γ_G` by `π₁(M_G)` | — | — | not formalised | The page repeats the middle term in place of the kernel. |
| 147.102 | 77 | (98), (99): for `G′ = G/C` the morphism `M̂_G → M̂_{G′}` factors through an immersion of `(M̂_G, Γ^!_{G,G′})`; likewise `(M_G, Γ^!_{G,G′})` | — | — | not formalised | His margin: « peut-être que des immersions locales » (flagged). The doubt is right for (98), by the example of 147.29; so not counted as an error. |
| 147.103 | 78–79 | (101)–(103): the punctured germ gives morphisms `ΠM_G ← ΠM*_{G,G′} → ΠM_{G′}`, the inclusion `(M_G, …) → M_{G,G′}` being an equivalence of groupoids | — | — | not formalised | The germs are defined on a page (78) covered with corrections. |
| 147.104 | 79–80 | `ΠM*_{G,G′}` is an extension of `Π(M_G, Γ^!_{G,G′})` by `ℤ^C`, `C` the set of contracted edges | — | — | not formalised |  |
| 147.105 | 80–81 | (105)–(107): transitivity for `G → G′ → G″`: a 2-cartesian square, and an extension of `ΠM_G` by a twisted `ℤ^{C ⊔ C′}` | — | — | not formalised | P. 82 and the upper half of p. 83 are struck. |
| 147.106 | 84–85 | (113)–(117): `S_AΠM_G`, for the coarsest generisation, is an extension of `ΠM_G` by `ℤ^{A(G)}`, compatible with `Γ`; each stable `C ⊂ A(G)` gives a quotient extension by `ℤ^C` | — | — | not formalised |  |
| 147.107 | 85–86 | (119)–(122): `S_AΠM_G` is functorial in `G` for the generisation morphisms, and `S_AΠM_G → ΠM_{G/C}` factors through `S_CΠM_G` | — | — | not formalised | P. 86 writes « spécialisation » once for « générisation ». |
| 147.108 | 86 | In the category of MD-graphs and generisation morphisms every morphism is an epimorphism | — | `Folder147.WeightedGraph.Generisation.IsComp.unique` | proved | For all finite maquettes. The category itself is not packaged. Not tagged with p. 86. |
| 147.109 | 87 | (123) (Simpl): the ordered set of the quotients of `G` is isomorphic to the set of parts of a finite set | — | `Folder147.WeightedGraph.Generisation.generalisationsEquivKept` | proved | Stated there as an axiom which the category of MD-graphs satisfies. Not tagged with p. 87. |
| 147.110 | 87–88 | (124), (125): axioms for a system `SΠM_G → ΠM_G`; the transitivity for a composite is then automatic | — | — | not formalised | Definitions; the claim is one line. |
| 147.111 | 90–93 | Filling the punctures `I ∖ I′` and normalising at the double points `A ∖ A′` gives, from a `G`-épinglée curve, a curve épinglée by the subgraph `G′` with edges `A′` and marked points `I′ ⊂ I ⊔ J̃` | — | — | not formalised | About curves. A sentence of p. 90 has the same letter twice, with retouched hats. |
| 147.112 | 95 | A compact space `X`, « étoilé » along a finite `S`, with `X ∖ S` a 1-manifold no component of which is a component of `X`, is a finite topological 1-complex, `S` containing the vertices of order `≥ 3` | — | — | not formalised | Partly flagged; needs the classification of 1-manifolds. |
| 147.113 | 95–96 | The graphs « à boucles aplaties » `(S, Â, σ, o)`, `σ` an involution with fixed points allowed, are the same as a graph `(S, Ã, σ, o)` with a set `I → S` | — | `Folder147.WeightedGraph.ofLegs` | partial | One direction, which is the definition of the graphs in Lean; that it is an equivalence is not stated. |
| 147.114 | 97–98 | The strict sub-MD-graphs of `G` correspond to the parts `C` of the set of edges: cut each edge of `C` in the middle, which turns it into two marked points | — | — | ready | The construction is `WeightedGraph.keep`. The sentence is partly flagged; p. 99 repeats it clearly. |
| 147.115 | 98 | Normalisation morphisms compose, strict ones compose to strict ones; the category of MD-graphs and strict normalisations has the ordinary isomorphisms, and its morphisms are monomorphisms | — | — | ready |  |
| 147.116 | 99 | For a strict normalisation morphism `G′ → G`, `G′` is stable iff `G` is | — | `Folder147.WeightedGraph.stable_iff_component_stable` | partial | For the model `keep C` of a strict normalisation; the morphisms are not defined in Lean. |
| 147.117 | 99 | If `S′ → S` is onto and `G′` is stable, then `G` is stable | normalisation morphism, not nec. strict | — | ready | The total weight can only grow. |
| 147.118 | 99–100 | (131), (132): a normalisation morphism `G′ → G` gives a morphism `M_G → M_{G′}`, contravariant in `G` | `G`, `G′` stable | — | not formalised | Moduli multiplicities are not in Mathlib. |
| 147.119 | 100 | Proposition a): for a strict normalisation morphism, (132) is an isomorphism; b) for `G` the sum of stable `G_α`, `M_G → ∏ M_{G_α}` is an isomorphism | — | — | not formalised | It is (23) again. Moduli multiplicities are not in Mathlib. The page writes `G → G′` in a). |
| 147.120 | 100–101 | Corollaire and (144): `Π₁M_G` is a contravariant functor; strict normalisations give equivalences, sums give products, and `Π₁M_G ≃ ∏_α Π₁M_{g_α, Î_α}` | — | — | not formalised |  |
| 147.121 | 101 | (145): `G′ → G` is a strict normalisation iff it induces an isomorphism on the total normalisations | — | — | ready | Partly flagged. |
| 147.122 | 102–103 | (146)–(148): for a general normalisation morphism, `Π₁M_G → Π₁M_{G′}` is determined by the morphisms `Π₁M_{g,I} → Π₁M_{g,I′}` for `I′ ⊂ I` | — | — | not formalised |  |
| 147.123 | 105 | (149): at `x ∈ D` the germs attached to `D` form an ordered set anti-isomorphic to the parts of the set `I(x)` of branches, and `D_{x,J}` has codimension `card J` | `D` normal crossings divisor of a smooth `X` | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.124 | 106–107 | The pairs of a point and a germ of codimension `d` form a multiplicity `D_d` with a local immersion `D_d → X` of codimension `d`, and a covering `D̃_d → D_d` with a morphism to `D_1` | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.125 | 108 | (153): for an ordered set `J` with a codimension function, `D_J` is smooth and `D_J → X` is a local immersion of codimension `d(J)`; it factors through `D` unless `d(J) = 0` | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.126 | 109 | (155): `D_J ≃ D_d^! ∧^{𝔖_d} H(J)`, `H(J)` the set of the embeddings of `J` into `𝔓([1, d])°` compatible with codimensions | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.127 | 109–112 | (157)–(163): the morphisms `D_J → D_{J′}` for `J′ ⊂ J` are known once the `D_{d,δ} → D_δ` are | — | — | not formalised | Partly flagged. Normal crossings divisors are not in Mathlib. |
| 147.128 | 112–113 | (165)–(168): `D_{d,d′} ×_{D_{d′}} D_{d′,d″} ≃ D_{d,d′,d″}`, and `D_{d,d″} → D_d × D_{d″}` is a monomorphism | `d > d′ > d″` | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.129 | 115 | An arrow of the category `𝒟` is determined by its source and its target: this follows from condition c) of (174) | — | — | not formalised | He first says it is not clear, then that it is a consequence. Condition c): the arrows with a given source are locally the ordered set `𝔓([1, d])`. |
| 147.130 | 116–117 | The structure is described by the `D_d`, the principal coverings `D_d^!` and the morphisms `D_{d,d′} → D_{d′}`, with the cartesian squares (175), (176) and the commutativity (177) | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.131 | 117 | Remarque: the axiomatics makes sense in a site, and the codimension function is contained in condition c), which implies a) and b) | — | — | not formalised |  |
| 147.132 | 119 | If `D_d → D_0` and `D_{d′} → D_0` are local immersions, so is `D_{d,d′} → D_{d′}`, of codimension the difference in the smooth case | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.133 | 120 | The axiomatics includes a plane curve which crosses itself, `X = E²`, `D_1` smooth connected, which no divisor of `X` describes | — | — | not formalised | The page gives `D_2 = ∅`, that is, the double point is not recorded. |
| 147.134 | 120–122 | (183)–(192): the twisted `T_d` on `D_d`, the tori `G_d = T_d ⊗ 𝔾_m` and, for `D_1 → D_0` a regular immersion of codimension 1, a `G_d`-torsor `P_d` such that `T_d` is the system of the `H₁` (or `π₁`) of its fibres | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.135 | 123–124 | (194)–(198): on `D_{d,d′}` a surjection `T_d → T_{d′}` (locally `ℤ^d → ℤ^{d′}`), a smooth epimorphism `G_d → G_{d′}`, and `P_{d′} ≃ P_d ∧^{G_d} G_{d′}` | `d ≥ d′` | — | not formalised | The two definitions under (198) are exchanged on the page. |
| 147.136 | 125 | (202): transitivity of these morphisms for `d ≥ d′ ≥ d″` | — | — | not formalised | « Essentiellement tautologiques ». |
| 147.137 | 126 | For a normal crossings divisor the unfolding induced on `D_d` comes from a normal crossings divisor `Θ_d` of `D_d`, of complement `D*_d` | — | — | not formalised | Normal crossings divisors are not in Mathlib. |
| 147.138 | 127–128 | (204)–(206): the `D_{d_0,…,d_r}` form a semi-simplicial analytic space, each a finite étale covering of `D_{d_0}`, `D_{d_0}^! ∧^{𝔖_{d_0}}` (flags of type `d_*`) | — | — | not formalised | The page passes from strict to large inequalities, and from `ℕ^r` to `ℕ^{r+1}`. |
| 147.139 | 128–130 | (209)–(214): `Π̃_{Δ_r} = Π₁P*_{Δ_r}` is an extension of `Π_{Δ_r} = Π₁D*_{Δ_r}` by the local system `T_{Δ_r}` | `π₂ = 0` (margins) | — | not formalised | The margins, flagged, give the hypothesis on `π₂`. |
| 147.140 | 131 | (216): for `α : Δ_r → Δ_{r′}` with `α(0) = 0`, a 2-cartesian square; `Π_{Δ_{r′}} → Π_{Δ_r}` is a finite covering | — | — | not formalised |  |
| 147.141 | 132–134 | (219): the `Π̃_{Δ_r}`, and not the `Π_{Δ_r}`, form a semi-simplicial groupoid, by « homomorphismes de spécialisation »; the only case at stake is an injective `α` with `α(0) ≠ 0` | `D` with normal crossings | — | not formalised | Announced on pp. 132–133; the construction is the Théorème of pp. 143–144. |
| 147.142 | 136 | (227)–(229): `Θ^{(d)}_{d′_*} ≃ D_{(d_0, d′_0, …, d′_r)}`, so `D_{d_*} → D_{d′_*}` is a finite étale morphism followed by an inclusion | — | — | not formalised | The exponents are overwritten. |
| 147.143 | 138–139 | (231), (234): for `D″ → D′ → Y` a specialisation morphism `Π₁P_{D″*} → Π₁P_{D′*}`, whose composite with `Π₁P_{D′*} → Π₁P_{D′}` is the evident one | — | — | not formalised | « On doit avoir commutativité ». Pp. 137–138 write several arrows and codimensions the wrong way round: see the errata. |
| 147.144 | 140–143 | (2.35)–(2.38): a local immersion `D′ → Y` has a tubular neighbourhood `V_{D′,Y}`, functorial for `D″ → D′ → Y`; hence `Π₁V*_{D″,Y} → Π₁V*_{D′,Y}`, transitive | — | — | not formalised |  |
| 147.145 | 143–144 | Théorème (2.39): for `Θ` a normal crossings divisor of `Y` and `D′ → Y` an immersion of codimension `d` through `Θ^{(d)*}`, `Π₁P_{D′*} ≃ Π₁V*_{D′,Y}`, by an equivalence defined up to a unique isomorphism | — | — | not formalised | No proof; the simplest case is referred to his notes on monodromy. |
| 147.146 | 145 | (2.40): for paracompact analytic spaces an embedding `V_{D′,Y} → N_{D′,Y}` inducing the identity on normal bundles should exist; it is false for multiplicities: `ℤ` acting on `E²_ℂ` by `(1 1; 0 1)`, with `E¹ ⊂ E²`, gives an extension of bundles which does not split | — | — | ready | Only the example: `ℂ²` as a `ℤ`-module has no invariant complement of `ℂ × 0`. The matrix is partly overwritten. The existence statement is not formalised. |
| 147.147 | 146–147 | (2.42), (2.43): a morphism between `Π₁V*_{D′,Y}` and `Π₁P_{D′*}`, better defined in the direction `Π₁P_{D′*} → Π₁V*_{D′,Y}` | — | — | not formalised |  |
| 147.148 | 149 | Théorème de recollement: the inductive limit of the topoi `V*_{d_0,…,d_r}`, `d_0 ≥ ⋯ ≥ d_r > 0`, is `V*_{Θ,X}`, by a homotopy equivalence | `Θ` with normal crossings | — | not formalised | He corrects « équivalence de topos » to « en fait, c'est une équivalence d'homotopie »: his final version. |
| 147.149 | 150 | Corollaire 1: the same for the structure at infinity `D_δ^{*∞}` of a `D_δ` with its divisor `Θ_δ` | — | — | not formalised |  |
| 147.150 | 151 | Corollary (2.46): `Π₁X^{*∞} ≃ lim(Π̃_1 ← Π̃_{2,1} → Π̃_2)` (inductive limit) | — | — | not formalised | The heading « Cor. Main 2 » is flagged; an earlier version is struck on p. 150. |
| 147.151 | 151 | One may leave out `Θ^{(3)}`: by a local analysis of the type « pureté » the first member of (2.46) does not change if `X` is replaced by `X ∖ Θ^{(3)}` | — | — | not formalised | « Sans inconvénient négliger `Θ^{(3)}`, i.e. que le premier mb. ne change pas », read on 27 December 2026 (machine pass; « mb. » flagged): the first member of (2.46). Needs the purity argument for `π₁`. |
| 147.152 | 151 | Corollaire 3, (2.47): if `X^{*∞} → X*` is a 1-equivalence, then `Π₁X ≃ lim(Π̃_1 ← Π̃_{2,1} → Π̃_2)` | — | — | suspect | The hypothesis and (2.46) give `Π₁X*`, not `Π₁X`: for `X = ℂ` and `Θ` a point, the limit is `Π₁(ℂ*)`. A slip of the pen; see the errata. |
| 147.153 | 152–153 | (2.48)–(2.52): the `Θ`-admissible parts `Σ` of `X` correspond to the systems of parts of the `π₀(D_d)` compatible in the sense of (2.51) | — | — | not formalised | The page is much corrected. |
| 147.154 | 153–154 | (2.53): the `D^Σ_{d_0…d_r}` form a semi-simplicial system, a sieve of the category `𝒟` | — | — | not formalised |  |
| 147.155 | 154 | Théorème de recollement, 2nd version: the inductive limit of the `V^{Σ*}_{Δ_r}` is `V*_{Σ,X}` | — | — | not formalised |  |
| 147.156 | 155 | For a curve `X` and a finite `Θ`, the punctured tubular neighbourhood is the sum of punctured discs, and `Π₁(X)` is an amalgamated sum of `Π₁(X ∖ Θ)` along them | — | — | not formalised | The groupoid van Kampen theorem is not in Mathlib in this form. |
| 147.157 | 158 | The topoi (2.58) reduce to the type (2.57) by replacing `X` by `X ∖ Σ′_0`, and the `V^Σ_{Σ′,Σ″}` to the case `Σ″ = X` | — | — | not formalised |  |
| 147.158 | 163 | (266): `ℂ ≃ ℂ* ⊔_{𝔻*} 𝔻`, the amalgamated sum of `ℂ*` and a disc along the punctured disc | — | — | ready | For a disc of given radius; Mathlib has gluing of topological spaces along open sets. |
| 147.159 | 168 | The topoi `V^{d′_0}_{d_*,d″_0}` and their canonical morphisms express all the canonical topoi of the stratification | — | — | conjecture | « Il me semble devenu plausible ». |
| 147.160 | 168 | (277): for `ℂ²` with its coordinate axes there are `4 × 4 = 16` elementary topoi, products of two of `ℂ*`, a point, `𝔻`, `𝔻*` | — | — | ready | A count; the list of the page has 16 terms. |
| 147.161 | 169–170 | (279)–(281): `ℂ × ℂ*`, `ℂ* × ℂ`, `ℂ² ∖ {0}` and `ℂ²` as amalgamated sums of the elementary pieces | — | — | ready | Products of 147.158 and the gluing of two open sets. |
| 147.162 | 172 | (282): the normal bundle of `D_{d_*}` in `D_0` has a decreasing filtration by the `N_{d_*,d_i}`, of rank `d_i`, from the whole bundle for `d_0` to 0 | `d_0 > ⋯ > d_r > 0` | — | suspect | Incompatible with the definition (283) on the same page: `N_{d_*,d_i}`, the normal bundle in `D_{d_i}`, has rank `d_0 − d_i` and is 0 for `d_0`. The filtration is increasing, as (287) needs (the reading). Read again on 27 December 2026 (machine pass). |
| 147.163 | 172–173 | (284), (285), (287), (288): the exact sequences of the normal bundles for `D_{d_*} → D_{d′_*} → D_{d″_*}` | — | — | not formalised | With (283) as definition they are right. |
| 147.164 | 174 | (289)–(291): the open set `N^{d′_0}_{d_*,d″_0}` is a torsor under a vector bundle over a torus bundle `N*` | — | — | not formalised |  |
| 147.165 | 175 | (292), (294): `V^{d′_0}_{d_*,d″_0}` is homotopy equivalent to the torus bundle `N*_{d_*;(d′_0,d″_0)}` restricted to `D*_{d_*}` | — | — | not formalised | « Heuristique ! ». The end of the page is flagged. |
| 147.166 | 176–177 | Scholie and (295): up to homotopy the pieces are bundles over the `D*_{d_*}` with fibre `(ℂ*)^{d′_0 − d″_0}`, and `Π₁` of the bundle is `Π₁V^{d′_0}_{d_*,d″_0}`; it is an extension of `Π₁D*_{d_*}` by a quotient of a `ℤ^r` | — | — | not formalised | Partly flagged. |
| 147.167 | 178–179 | Remarque: if the `D*_{d_*}` are `K(π, 1)`, the system of the `Π₁V` must determine the groupoid of `X`; it does not determine the homotopy type of `X` through locally constant sheaves: for `X = ℙ¹_ℂ` with one point the topos so obtained has no cohomology in degree `> 0`, unlike `S²` | — | — | not formalised | P. 178 first hopes for the homotopy type; p. 179 gives the counterexample. His own correction, so not counted as an error. |
| 147.168 | 181 | The global stratifications of the open sets of `X` form a presheaf, which is not a sheaf | — | — | not formalised | The conditions a)–e) of pp. 180–181 are partly flagged. |
| 147.169 | 182–183 | (297): the strata with their own topology form a space `D*_{Δ_0}` with a bijective local immersion to `X`, compatible with restriction to open sets; for a normal crossings divisor it is `∐ D*_d` | — | — | not formalised | « Bijective » is flagged. |
| 147.170 | 183 | If `X` is compact there are finitely many strata | — | — | ready | The family is locally finite: Mathlib's `LocallyFinite.finite_nonempty_of_compact`. |
| 147.171 | 184–186 | (301), (302): the strict local flags of length `r` form a space `D*_{Δ_r}` with a local immersion to `X`, open in the space `D_{Δ_r}` of all local flags; the `D_{Δ_r}` form a semi-simplicial space | — | — | not formalised |  |
| 147.172 | 187 | (303): `D_{Δ_2} ≃ D_{Δ_1} ×_{D_{Δ_0}} D_{Δ_1}`: a local stratification defines a topological category, of objects the local strata and of arrows the local flags | — | — | ready | On the underlying sets, chains of closures of strata at a point; the topology is generated by the strata. |
| 147.173 | 188 | (304): « premier sommet » `D_{Δ_r} → D_{Δ_0}` is finite étale over `D*_{Δ_0}` | — | — | not formalised | Partly illegible. |
| 147.174 | 188–189 | That the strata containing a given one form the set of parts of a finite set is special to normal crossings: for the plane cut by three arcs from a point, 7 strata contain the point, and 7 is not a power of 2 | — | — | ready | A finite count: the point, three arcs, three sectors. |

## 5. Divergences and doubts

1. **Graphs and curves.** Lean proves nothing about a curve or a moduli stack. Where the page passes from
   one to the other (« la dimension de `M_G` », « les diviseurs à l'infini se rencontrent »), the row is
   *partial* even if the arithmetic or the combinatorics is complete.
2. **The definition of a generisation.** The page defines the generisation morphisms by the gluing of
   pp. 32 and 38 and then characterises them by (48); the Lean starts from (48). The equivalence
   (147.36) is what is missing between the two, with the choice of the marked points.
3. **Genus.** In Lean `totalGenus` is `∑ g_α + h₁`; on the page it is the arithmetic genus of the curve and
   (14) is a proposition.
4. **What is false.** Seven rows are *suspect*, on arguments of the modernised reading which are not in
   Lean; the main one, that the closure of a stratum is smooth (147.29), is contradicted by the folder's
   own example of p. 69. See [errata.md](errata.md).
5. **Readings.** Pp. 65–67 and 69 are overwritten; they were read again on 27 December 2026 (a machine
   pass, not checked by a reader), and no row is *reading to check* any more. The word is « gauche », not
   « grand »: « icosaèdre gauche », « dodécaèdre gauche », as in folder 69.
6. **Tags.** The Lean tags and docstrings of `class_M11`, `class_strata` and `class_M11_of_strata` place
   formula (80) on p. 63; it is on p. 64. `IsComp.unique` and `generalisationsEquivKept` also prove statements of
   pp. 86 and 87, for which they have no tag.
7. **What is ours.** The names stable graph, half-edge, leg, Petersen graph; the counts of strata as
   labelled graphs; the point count `pointCount_M11`.
