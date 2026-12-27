# Chapter 1 — Regular polygons and cyclotomic polynomials (folder 78)

*[Polygones réguliers et polynômes cyclotomiques]*, notes in his hand, dated by the inventory
« à partir de 1977 » (a letter received in Paris on 10 November 1977, p. 93, gives a terminus a
quo); folder 78, 129 pages, of which 125 are his mathematics. The folder belongs to the DEA course
of 1977–1978 on the « géométrie arithmétique des polygones réguliers » announced in folder 75
(p. 32).
Lean: `Grothendieck/NumberTheory/Folder78.lean` (pp. 84–113, before this register),
`Folder78Polygons.lean` (pp. 7–100, GAP #312), `Folder78Faithful.lean` (pp. 22–31, 97–106,
GAP #318), `Folder78Cyclotomic.lean` (pp. 117–128, GAP #312, #419, #423), `Folder78Flags.lean` (pp. 2–11, GAP #419,
#423), `Folder78Invariants.lean` (pp. 65–73, GAP #419, #423), `Folder78Contours.lean` (pp. 54–61,
GAP #431, #441), `Folder78Realisations.lean` (pp. 2–3, 22–33, 80–85, 112, GAP #455),
`Folder78Programme.lean` (pp. 2–3, 16–19, 29–30, 74–80, 86, GAP #472), `Folder78Psi.lean`
(pp. 12–15, 34–36, 42–44, GAP #482), `Folder78Pinned.lean` (pp. 13–16, 24, 52, GAP #492),
`Folder78Table.lean` (p. 120, GAP #498), `Folder78ContourCat.lean` (pp. 54–55, GAP #501), `Folder78Triples.lean` (p. 61, GAP #509), `Folder78Incidence.lean` (p. 50, GAP #511);
`Grothendieck/Geometry/Folder85Factorisation.lean` (`Ψ_n`, pp. 115–116); the Literature checks
`Literature/Geometry/Alderliefste2612_00011RotationOrders.lean` and
`Alderliefste2612_00011ParameterRings.lean` (pp. 95–124, an AI-produced paper, see § 5).
Issues #304 (folder 78) and #320, method of #203 and #235.
[Back to the register](README.md).

## 1. What the chapter does

One object, the regular polygon in an affine plane over an arbitrary field, then an arbitrary
ring, and one number, its invariant `α = ζ + ζ⁻¹`. Regularity is defined by symmetries: every
automorphism of the combinatorial polygon extends uniquely to an affinity (pp. 2–5); so every
triangle and every parallelogram is regular (p. 52). Two drafts lead to the same reduction. The
« Chap. I » (pp. 1–48) passes from polygons to affine representations of the dihedral group
(Props 1–4), drops faithfulness, then the relation `uⁿ = 1` itself (Prop 5, the `∞`-polygons),
studies the « étoilage » `ω ↦ ω^(r)` (Prop 6) and the regular systems of vertices (Prop 7), and
ends on a programme of descent over `ℤ[1/n]`. The « Cours Polygones réguliers II » (pp. 49–80)
starts again with polygons as sets of flags under `D_∞ = ℤ/2 * ℤ/2`, treats the algebraically
closed case with `p ∤ n` (normal form `u = diag(ζ, ζ⁻¹)`, invariant forms, the circumscribed
conic) and reformulates everything for the infinite polygon `Π_∞`. Pages 81–100 put the
universal realisation of `Π_∞` in coordinates: two parameters `(α, β)` with `αβ = β(β + 2) = 0`,
the « improper » case `β = −2`, and for `β = 0` the map `u_α(x, y) = (1 − y + αx, x)`, its
centre, the three cases `α ≠ ±2`, `α = −2` (a `2p`-gon on two parallel lines in characteristic
`p`) and `α = 2` (a `p`-gon on a parabola), the invariant conic `f_α`. Pages 101–107 return to
faithfulness, pp. 108–120 (« Polynômes cyclotomiques ») to the closure criterion
`u_α^n = id ⟺ F_n(α) = 0` over any ring, the semi-cyclotomic polynomial `Ψ_n` (minimal
polynomial of `2 cos(2π/n)`), its reduction modulo `p` and the order of a polygon in
characteristic `p`; pp. 121–129 are loose sheets on `ℤ[ζ_p]`, `ℤ[ζ + ζ⁻¹]` and ramification.

Most of the folder is elementary algebra and the computations are within Mathlib's reach; what
resists is its language (regular polygons, geometric realisations, morphisms of combinatorial
polygons, gerbes), which is set up in Lean only for regular polygons and the realisations of
`Π_∞` (`Folder78Flags`, `Folder78Realisations`). The Lean files therefore work in the universal
coordinates of pp. 81–100, to which every regular realisation reduces by the Proposition of
p. 83 (in Lean since GAP #455); rows that still need more are *partial*. Mathlib has the
cyclotomic polynomials and their reduction modulo `p`, rescaled Chebyshev polynomials, roots of
unity, the ring of integers of `ℚ(ζ_p)` and `(ζ − 1)^{p−1} ∼ p`, the dihedral groups, affine maps
and matrices. It lacks invariant theory of finite groups (`k[x, y]^{D_n}`), the maximal real
subfield `ℚ(ζ + ζ⁻¹)` and its ring of integers, group schemes such as `μ_n ⋊ ℤ/2` and their
torsors, étale fundamental groups (p. 129), and any notion of combinatorial polygon or regular
realisation.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| polygone `(S, ω)`, `ω = {u, u⁻¹}` (p. 2) | combinatorial polygon with its bi-circulation | — |
| polygone régulier (p. 2) | affinely regular polygon (definition by symmetries) | — |
| repère, épinglage (p. 10) | flag, pinning | — |
| `D_n`, `D_∞`, `σ₀`, `σ₁`, `u = σ₀σ₁` | dihedral groups; `σ₁` fixes `s₀`, `σ₀` fixes `a₀` (convention of pp. 77–120; Chap. I writes `σ`, `σ'`) | `Grothendieck.Folder78.σ₁` |
| `Ψ_r(ω)` (pp. 33–39), `ω^(r)` (p. 13) | « étoilage », `{u^r, u^{−r}}` | — |
| SR`n`S (p. 44) | regular system of `n` vertices | — |
| coordonnées `(s₀, s₁, s₋₁)` (p. 81) | the universal frame | — |
| `σ₀(x, y) = (1 − x + αy, (1 + β)y)` (p. 83) | | `Grothendieck.Folder78Polygons.σ0` |
| `u(x, y) = (1 − y + αx, x)` (p. 86) | rotation of invariant `α` | `Grothendieck.Folder78.u` |
| `s_n = u^n s₀` | vertices | `Grothendieck.Folder78.s` |
| `f_α = x² − x + y² − y − αxy` (p. 96) | invariant circumscribed conic | `Grothendieck.Folder78.fα` |
| `F_n` (p. 109) | `F_{2m} = S_{m−1}`, `F_{2m+1} = S_m + S_{m−1}` (rescaled Chebyshev of the 2nd kind) | `Grothendieck.Folder78.F` |
| `Ψ_n` (p. 114; called `F_n` on pp. 122–124) | minimal polynomial of `2 cos(2π/n)` | `Grothendieck.Folder85Factorisation.Psi` |
| `S_n` (p. 122), `S_0 = 1` | `C_n` of Mathlib (`C_0 = 2`) | Mathlib `Polynomial.Chebyshev.C` |
| `k'_n` (p. 115) | « anneau modulaire » | — |

`p` is the characteristic of `k`. « Propre » has two senses: for a polygon (p. 3) incidence of
images reflects incidence; for a realisation of `Π_∞` (p. 84) not the improper case `β = −2`.

## 3. Results, in the order of the pages

*Leaves outside the count.* Page 1 (cover « Polygones réguliers / Chap I »), p. 49 (cover « Cours /
Polygones réguliers / II »), p. 53 (blank letterhead), p. 93 (a typed letter to him, dated Paris,
10 November 1977, not his text), p. 108 (pink cover « Polynômes cyclotomiques »), p. 110 (an
unrelated typescript; only the two lines of his calculation at its foot are his, used in 78.104),
the lower half of p. 114 (the start of an unrelated letter, struck, upside down), p. 121 (a tensor
computation struck through, whose aim cannot be read). Not counted either: the struck
« Commentaires philosophiques » of pp. 68–69, the « Construction » of p. 48 (three symbols), the
Exercise of p. 61 (not done), the remarks on method of pp. 25–28 and the missing theory of étale
morphisms of polygons (p. 107), the draft of p. 126 (no conclusion), the NB of p. 58 (excluding the
orbits `D₁`, polygons with one side: a convention). P. 9, struck through as a whole, is counted
(78.12) because its three identities are legible in both transcriptions and true; p. 121, struck
too, is not, because its aim cannot be read. Small statements written beside a counted one are
given in that row's note and not counted apart (pp. 42, 109, 126).

**78.1 — Déf, re-Déf (p. 2).** A polygon is a finite `S ⊂ E` with `ω = {u, u⁻¹}`, two inverse circular permutations; it is regular if every element of the normaliser of `ω` in `𝔖_S` extends uniquely to an affinity. It suffices to ask it for generators: `u` and `σ_s`, or `σ_s` and `σ_a`; any two of `σ_s`, `σ_a`, `u = σ_a σ_s` generate. *Assumes:* `k` a field.
**Lean:** `Grothendieck.Folder78Flags.IsRegular`, `Grothendieck.Folder78Complements.IsRegular.of_generators`, `Grothendieck.Folder78Complements.page2_generators`, `Grothendieck.Folder78Complements.dihedral_generators`.
Status: *proved*. The definition is `Folder78Flags.IsRegular` (#423). GAP #521: it suffices to ask it for generators (`IsRegular.of_generators`: two generators that extend, one uniquely). Any two of `σ_s`, `σ_a`, `u = σ_a σ_s` generate `Aut(S, ω) ≅ D_n` (`page2_generators`, through `Folder78Psi.autEquiv`; `dihedral_generators` in `D_n`).

**78.2 — unimodularity (p. 2–3).** The rotations are asked to be unimodular; this is the same as asking `σ_a` (two words not read in our transcription; the modern reading supplies « or `σ_s` », conjugate) to be a reflection (to fix a line).
**Lean:** `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Realisations.IsRegular.exists_coords`, `Grothendieck.Folder78Realisations.det_of_conj`, `Grothendieck.Folder78Programme.IsRegular.reflection`, `Grothendieck.Folder78Programme.isReflection_of_coords`, `Grothendieck.Folder78Programme.σ₀_translation`, `Grothendieck.Folder78Pinned.page3_char_two`.
Status: *corrected*. For every finite regular polygon (`IsRegular.reflection`, GAP #472): at a vertex `s`, with `σ_s = σ₁` and `σ_a = σ₀` the affinities extending the symmetries in `s` and in the side `{s, us}`, of type `(α, β)`, the polygon is unimodular iff `β = 0`, and `σ_s` is always a reflection (its fixed points form a line, `IsReflection`). The verdict bears on `σ_a`: it is a reflection iff the polygon is unimodular, except in characteristic `2` with `α = 0` (the square). There `σ_a` is the translation by `s₁ − s₀` and has no fixed point (`σ₀_translation`), so the equivalence as written fails. `page3_char_two` (GAP #516) gives the square over `𝔽₂`, which is regular and unimodular and whose `σ_a` is not a reflection. The corrected form is his own (iv''') of p. 86: `σ_a` is a reflection, or a translation in the single case `p = 2`, `α = 0`. The projective reading announced on p. 3 (« en étudiant le pb dans un projectif »; p. 86: the translation is « encore une réflexion projective ») is not adopted: projectively the point symmetry `σ_a` of an improper `2p`-gon (78.3) also fixes a line pointwise, the line at infinity, and that polygon is not unimodular. For the improper `2p`-gons `σ_a` is a point symmetry (78.3).

**78.3 — exception (p. 3).** The unimodular restriction is automatic « sauf » for the regular polygons with `2p` sides in characteristic `p` odd, e.g. the hexagon in characteristic 3.
**Lean:** `Grothendieck.Folder78.imp_orderOf`, `Grothendieck.Folder78.imp_linPart_det`, `Grothendieck.Folder78.imp_vertex_eq_iff`, `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Realisations.IsRegular.card_of_not_unimodular`.
Status: *proved*. « sauf » checked on the facsimile by a reader (#35). A finite regular polygon that is not unimodular is the improper one of p. 85: the characteristic `p` is an odd prime and the polygon has `2p` vertices (`IsRegular.card_of_not_unimodular`, GAP #455, through the reduction of p. 83 and (v) of p. 84). The improper `2p`-gon exists and has `det = −1`.

**78.4 — NB, propre (p. 3–4).** Proper polygons (a vertex on a geometric side only if incident to it); regular unimodular polygons « sont aussi propres » (announced).
**Lean:** none.
Status: *not formalised*. Proved by the conic argument of pp. 101–105 (rows 78.99–78.100), not in Lean.

**78.5 — Δ (p. 4).** Uniqueness of the extension ⟺ `S` spans `E` ⟺ three consecutive vertices are not aligned (with his argument by regularity).
**Lean:** `Grothendieck.Folder78Flags.unique_iff_affineSpan`, `Grothendieck.Folder78Flags.IsRegular.affineSpan_eq_top`, `Grothendieck.Folder78Flags.IsRegular.not_collinear`, `Grothendieck.Folder78.affine_eq_of_frame`.
Status: *proved*. The definition of p. 2 is `Folder78Flags.IsRegular` (#423). Uniqueness of the extensions ⟺ `S` spans `E` affinely, for any affine space and any `S` with two distinct points (`unique_iff_affineSpan`; a transvection fixing `S` otherwise); three consecutive vertices of a regular polygon are not aligned (`IsRegular.not_collinear`), by his argument: otherwise the line `s₀s₁` is stable under `u`, so it contains every vertex. That three non-aligned points span a plane is immediate and not stated apart.

**78.6 — `P_ζ` (p. 6).** `E = ℂ`, `ζ` primitive `n`-th root, `s_i = ζ^i`, `σz = z̄`, `uz = ζz`: a regular `n`-gon `P_ζ`. *Assumes:* `n ≥ 3`.
**Lean:** `Grothendieck.Folder78Complex.page6`.
Status: *proved*. GAP #527: `ℂ` as a real affine plane, `ζ` primitive, `n ≥ 3`. The `ζ^j`, `j ∈ ℤ/n`, form a regular `n`-gon (`Folder78Flags.IsRegular`), with `z ↦ ζz` inducing `j ↦ j + 1` and `z ↦ z̄` inducing `j ↦ −j` (through `Folder78Pinned.isRegular`).

**78.7 — a) (p. 6).** `P_ζ ≅ P_ζ'` iff `ζ' = ζ^{±1}` iff `α(ζ) = α(ζ')`.
**Lean:** `Grothendieck.Folder78Complex.page6_iso`, `Grothendieck.Folder78Complex.add_inv_eq_add_inv_iff`.
Status: *proved*. « On vérifiera aisément ». GAP #527: `P_ζ ≅ P_ζ'` as polygons (`Folder78Flags.Iso`) iff `ζ' = ζ^{±1}` (`page6_iso`). For ⇒, the relation `d_{j+1} − α d_j + d_{j−1} = 0` between the sides is carried by the linear part. `ζ' = ζ^{±1}` iff `α(ζ) = α(ζ')` (`add_inv_eq_add_inv_iff`).

**78.8 — b) (p. 6).** Every regular polygon in a real affine plane is isomorphic to some `P_ζ`.
**Lean:** none.
Status: *not formalised*. Needs the classification by α (pp. 81–90) and `α = 2 cos(2πk/n)` over ℝ.

**78.9 — classes (p. 7).** Isomorphism classes of real regular polygons ↔ `(𝒯/{±1}) ∖ {1̄}`, `𝒯 ≅ ℚ/ℤ` the roots of unity.
**Lean:** `Grothendieck.Folder78Polygons.page7_neg_one`.
Status: *refuted*. The class of `−1` must be removed too: its powers give two points. Book IV writes `𝒯` additively (`0_𝒯`), same claim. `page7_neg_one` gives the arithmetic (`(−1)² = 1`, its class is not that of `1`); that this class would be a `2`-gon, excluded by the definition of p. 2 (`n ≥ 3`), is by hand.

**78.10 — four vertices (p. 7).** `s_{i+3} − s_i = r (s_{i+2} − s_{i+1})`, `r = 1 + (ζ + ζ⁻¹)` real, independent of `i`.
**Lean:** `Grothendieck.Folder78Polygons.four_consecutive`.
Status: *proved*. In any field, `ζ ≠ 0`; his computation.

**78.11 — complexification (p. 8).** Over ℂ, `u = diag(ζ, ζ⁻¹)`, `s_i = (ζ^i, ζ^{−i})`, `σ` the swap; typical over an algebraically closed field of characteristic prime to `n`, with the same classification as over ℝ.
**Lean:** `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.page62_alpha`.
Status: *proved*. Established on pp. 62–65. The normal form `u = diag(ζ, ζ⁻¹)`, `s_i = (ζ^i, ζ^{−i})`, `σ` the exchange is `page62` (#523): over any field, for `α = ζ + ζ⁻¹`, `ζ² ≠ 1`. Over an algebraically closed field every `α ≠ ±2` is of this form (`page62_alpha`). The classification by `α` is row 78.65.

**78.12 — loose sheet (p. 9).** `u(Tr v − v) = (Tr v) u − uv`, `Tr(u v̌) = Tr u Tr v − Tr uv`, `det(u + v) = det u + det v + Tr u Tr v − Tr uv`. *Assumes:* 2 × 2.
**Lean:** `Grothendieck.Folder78Polygons.mul_trace_sub`, `Grothendieck.Folder78Polygons.trace_mul_trace_sub`, `Grothendieck.Folder78Polygons.det_add`.
Status: *proved*. The whole sheet is struck through (both transcriptions: two long diagonals in ours, every formula marked deleted in Book IV, scan 010); kept in the count, unlike p. 121, because the three identities are legible and true. The rest of the sheet (trace-zero endomorphisms, `𝒪_ξ ⊂ √𝒥 ⊂ ℒ`) is too fragmentary to state.

**78.13 — Prop 1 (p. 10).** `Γ = Aut(S, ω)` acts simply transitively on the flags (repères).
**Lean:** `Grothendieck.Folder78Flags.prop1`.
Status: *proved*. Proved for a finite set `S` with `ω = {u, u⁻¹}`, `u` a cycle moving every point, an automorphism a permutation `g` with `gug⁻¹ ∈ ω`, a flag a pair `(s, v)`, `v ∈ ω` (#419): there is a unique automorphism sending one flag to another. Existence: `v`, `v'` have the same cycle type, hence are conjugate, and a power of `v'` corrects the vertex; uniqueness: an automorphism fixing a flag commutes with `v` and fixes `s`.

**78.14 — Cor 1 (p. 10).** `Isom(Π, Π') → Rep(Π')`, `θ ↦ θ(r₀)`, is bijective.
**Lean:** `Grothendieck.Folder78Flags.cor1`.
Status: *proved*. Formal from Prop 1 (#419): isomorphisms `θ : S ≃ S'` with `θuθ⁻¹ ∈ ω'`, `θ(s₀, v₀) = (θs₀, θv₀θ⁻¹)`.

**78.15 — Cor 2 (p. 11).** The same for isomorphic regular polygons `P`, `P'`.
**Lean:** `Grothendieck.Folder78Flags.cor2`.
Status: *proved*. Formal from Prop 1 and the uniqueness of extensions (#423): for `P` regular (`IsRegular`), `P ≅ P'` and a flag `r` of `P`, `θ ↦ θ(r)` is a bijection from `Isom(P, P')` (affine isomorphisms with the bijection they induce on the vertices, `Iso`) onto the flags of `P'`.

**78.16 — Scholie (p. 11).** Pinned regular `n`-gons are determined up to unique isomorphism; classes of pinned and unpinned correspond.
**Lean:** `Grothendieck.Folder78Flags.scholie`.
Status: *proved*. From Cor 2 (#423): if `P ≅ P'`, for flags `r` of `P` and `r'` of `P'` there is exactly one isomorphism carrying `r` to `r'`. That the classes of pinned and unpinned polygons correspond is immediate and not stated apart.

**78.17 — NB, question (p. 11).** Write « the » plane `E` and the vertices `s_i` in terms of `n` and a modulus `α`.
**Lean:** `Grothendieck.Folder78.vertex`, `Grothendieck.Folder78.u_zpow_apply`, `Grothendieck.Folder78Realisations.IsRegular.unimodular_vertex`.
Status: *proved*. Answered on pp. 111–112: in the frame `(s, us, u⁻¹s)` of any vertex, a finite unimodular regular polygon has the vertices `s_n = u_αⁿ(0, 0) = (F_nF_{n+1}(α), F_{n−1}F_n(α))` (`IsRegular.unimodular_vertex`, GAP #455); the others are the improper `2p`-gons (78.3).

**78.18 — (1)–(5) (p. 12–13).** `P` gives `Γ ⊂ Aff(E)`, `Γ ≅ D_n`, `S` an orbit; `Γ` does not determine `ω` (`ω` and `ω^(r)`, `(r, n) = 1`, have the same group).
**Lean:** `Grothendieck.Folder78Psi.page12`, `Grothendieck.Folder78Psi.page13`, `Grothendieck.Folder78Psi.autEquiv`, `Grothendieck.Folder78Psi.affEquiv`.
Status: *proved*. GAP #482: for a regular `n`-gon, the affinities inducing an automorphism of `(S, ω)` form a subgroup `Γ ⊂ Aff(E)` (`affGroup`), isomorphic to `Aut(S, ω)` by restriction (`affEquiv`) and to `D_n` (`autEquiv`, `u ↦ r 1`, a reflection fixing a vertex `↦ sr 0`; not canonical); `S` is an orbit (`page12`); `ω^(r)`, `(r, n) = 1`, has the same group, and `ω^(r) ≠ ω` unless `r ≡ ±1` (`page13`).

**78.19 — (6)–(9) (p. 13–14).** Conditions (6)–(9) on `(Γ, ω, S)` suffice to recover a regular polygon.
**Lean:** `Grothendieck.Folder78Pinned.page14`, `Grothendieck.Folder78Pinned.isRegular`, `Grothendieck.Folder78Pinned.eq_of_induces`.
Status: *proved*. GAP #492: `Γ ⊂ Aff(E)` with `u, σ ∈ Γ`, (6) `Γ = ⟨u⟩ ∪ σ⟨u⟩`, `σ² = 1`, `σuσ⁻¹ = u⁻¹`, (7) `u` of order `n`, (8), (9) the orbit `S = {uʲ s₀}` not in a line, and c) `S` stable under `Γ`: the vertices `uʲ s₀`, `j ∈ ℤ/n`, with `ω`, form a regular `n`-gon with vertex set `S`, and `Γ` is exactly its group (`page14`). The argument: a conjugate `u^{−m}σ` of `σ` fixes `s₀` (`isRegular`, `eq_of_induces`). In the plane (8) follows from (7) and (9).

**78.20 — (10) (p. 15).** `S` is a `Γ`-orbit iff some `σ_{s₀} ≠ 1` in `Γ` fixes `s₀`; it is unique a posteriori.
**Lean:** `Grothendieck.Folder78Psi.orbit_iff`.
Status: *proved*. GAP #482: for `Γ⁰ = ⟨u⟩` of index `2` in `Γ`, the elements outside `Γ⁰` inverting `u` ((6)), and `S = Γ⁰s₀` a `Γ⁰`-torsor ((8), c')), `S` is `Γ`-stable iff some `σ ≠ 1` of `Γ` fixes `s₀`, and such a `σ` is unique (`orbit_iff`); for an abstract action of `Γ`.

**78.21 — Prop 2 (p. 16).** A pinned regular `n`-gon in `E` is a pair `(φ, s₀)`, `φ : D_n → Aff(E)`, `σ s₀ = s₀`, `s₀, us₀, u²s₀` not aligned, `φ` faithful, `u` unimodular. *Assumes:* `n ≥ 3`.
**Lean:** `Grothendieck.Folder78Pinned.prop2`, `Grothendieck.Folder78Pinned.prop2_converse`.
Status: *proved*. GAP #492: from `(φ, s₀)` (`φ : D_n → Aff(E)` faithful, `σ s₀ = s₀`, `s₀, us₀, u²s₀` not aligned) to a regular `n`-gon pinned at `s₀`, unimodular iff `u` is (`prop2`, `n ≥ 3` follows); conversely a regular polygon pinned at a vertex gives such a `φ` (`prop2_converse`, through `Folder78Psi.autEquiv`, `affEquiv`).

**78.22 — « on verra » (p. 16–17).** `σ` and `σ'` are reflections with distinct lines; the admissible `s₀` form a torsor under the commutant `𝔊` of `φ(Γ)`.
**Lean:** `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Polygons.fixed_σ1_iff`, `Grothendieck.Folder78Polygons.existsUnique_centre_iff`, `Grothendieck.Folder78Programme.IsRegular.reflection`, `Grothendieck.Folder78Admissible.admissible_iff`, `Grothendieck.Folder78Admissible.page17`.
Status: *proved*. In the universal coordinates the two lines are `2x − αy = 1` and `x = y`. `σ₀` and `σ₁` are reflections for every finite unimodular regular polygon (`IsRegular.reflection`, #472). GAP #528, for a unimodular realisation in coordinates `(α, 0)`. `admissible_iff`: `x` is admissible (`σ₁ x = x`, `x, ux, u²x` not aligned) iff `x ∈ D*_σ`, i.e. `σ₁ x = x` and `σ₀ x ≠ x`; the alignment determinant at `(t, t)` is `(1 + (α − 2)t)²`. `page17`: the admissible points form a torsor under the commutant: `s₀` is admissible, the commutant preserves admissibility and acts simply transitively (`prop3_torsor`).

**78.23 — Prop 3 (p. 18–19).** 1°) if `D_σ ∩ D_σ' = {c}`, `c` is the only fixed point and `𝔊 = k*` (homotheties); 2°) if parallel, `𝔊 = T ≅ k`; in both cases `D*_σ` is a `𝔊`-torsor. *Assumes:* `σ, σ'` reflections, distinct lines.
**Lean:** `Grothendieck.Folder78Polygons.existsUnique_centre_iff`, `Grothendieck.Folder78Polygons.fixed_σ0_σ1_iff_fixed_u`, `Grothendieck.Folder78Realisations.IsRegular.unimodular_vertex`, `Grothendieck.Folder78Programme.prop3_centre`, `Grothendieck.Folder78Programme.prop3_parallel`, `Grothendieck.Folder78Programme.prop3_torsor`.
Status: *proved*. For every unimodular realisation, coordinates of type `(α, 0)` (GAP #472; `IsRegular.reflection` gives them for every finite unimodular regular polygon): if `α ≠ 2` the lines meet, their point `c` is the only point fixed by `σ₀` and `σ₁`, and `𝔊` is the group of homotheties of centre `c` and non-zero ratio (`prop3_centre`); if `α = 2`, `𝔊` is the group of translations by the vectors fixed by the linear part of `σ₁` (`prop3_parallel`); in both cases `𝔊` acts simply transitively on `D*_σ`, the points fixed by `σ₁` and not by `σ₀` (`prop3_torsor`). Computed in the coordinates (`commute_coords_iff`), not by his « formal » argument.

**78.24 — Cor 1 (p. 20).** Two pinned regular `n`-gons with isomorphic representations are isomorphic; classifying admissible affine representations of `D_n` is classifying regular `n`-gons.
**Lean:** none.
Status: *not formalised*. Page writes `□` for `D_n`.

**78.25 — Cor 2 (p. 20–21).** `Isom((E, φ), (E', φ')) →` pinned `n`-gons subordinate to `φ'`, `θ ↦ θ(P)`, is bijective.
**Lean:** none.
Status: *not formalised*. « ((19) disait que c'était une surjection) »: the reference is not found.

**78.26 — Prop 4 (a) (p. 22).** For `v` a rotation, `v_E = id ⟺ v(s₀) = s₀`. *Assumes:* (13).
**Lean:** `Grothendieck.Folder78.zpow_fix_iff`, `Grothendieck.Folder78.zpow_eq_one_iff`, `Grothendieck.Folder78Realisations.IsRealisation.zpow_eq_one_iff`.
Status: *proved*. For every regular realisation `(σ₀, σ₁, s₀)` of p. 80, `uⁿ = id ⟺ uⁿs₀ = s₀` (`IsRealisation.zpow_eq_one_iff`, GAP #455), his argument (`uⁿ` then fixes `s₀, s₁, s₋₁`, which span `E`); the data (13) give such a triple with `σ₁ = φ(σ)`, `σ₀ = φ(uσ)`. In the universal coordinates, every `i`.

**78.27 — Prop 4 (b) (p. 22).** `φ` faithful ⟺ faithful on rotations ⟺ `u^i s₀ = s₀ ⇒ i ≡ 0 (n)` ⟺ `u^d(s₀) ≠ s₀` for all `d ∈ ℕ*`, `d ∣ n`. *Assumes:* (13).
**Lean:** none.
Status: *reading to check*. As read, `d = n` is not excluded (and `u^n s₀ = s₀` always); ours notes an unread sign under `ℕ*` (perhaps « `d ≠ n` »), Book IV has none; the facsimile does not decide at our resolution. No proof of (b) on the page.

**78.28 — Prop 4 (c) (p. 22–23).** The kernel of `φ` is generated by `u^d`, `d ∣ n` with `n' = n/d ≥ 3` (inserted over a struck « `d ≥ 3` »). *Assumes:* (13).
**Lean:** `Grothendieck.Folder78Faithful.prop4c_fails`, `Grothendieck.Folder78Faithful.order_facts`.
Status: *corrected*. As written false (both transcriptions): for the triangle the kernel is `3ℤ`, `d = 3`, `n/d = 1`. His proof has `card S = n'` with kernel generated by `u^{n'}`: corrected form, `n'` the order of `u`, `n' ∣ n`, `n' ≥ 3`.

**78.29 — Cor 1 (p. 24).** For `v` not a rotation, `φ(v) ≠ id`.
**Lean:** `Grothendieck.Folder78Faithful.reflection_ne_one`, `Grothendieck.Folder78Realisations.IsRealisation.zpow_mul_ne_one`.
Status: *proved*. For every regular realisation (`IsRealisation.zpow_mul_ne_one`, GAP #455): the reflections are the `uⁿσ₁`; if one acted trivially, `uⁿ = σ₁` would fix `s₀`, so `uⁿ = id` by Prop 4 (a) and `σ₁ = id`, against `s₁ ≠ s₋₁`. Not his argument (it reverses the circular orders). Universal realisation: `reflection_ne_one`.

**78.30 — Cor 2 (p. 24).** In (c), `(φ', s₀)` defines a pinned `n'`-gon.
**Lean:** `Grothendieck.Folder78Pinned.cor2`.
Status: *proved*. GAP #492: `φ : D_n → Aff(E)` not necessarily faithful, `σ s₀ = s₀`, `s₀, us₀, u²s₀` not aligned: the order `n'` of `u` in `Aff(E)` divides `n`, `n' ≥ 3`, and `(φ', s₀)` is a pinned regular `n'`-gon (`cor2`); stated with the vertices `uʲ s₀`, `j ∈ ℤ/n'`, rather than through a factorisation `D_n → D_{n'}`.

**78.31 — Scholie (p. 24).** `(φ, s₀)` is a geometric realisation of `Π₀(n)` that is a `d`-sheeted covering of that of `Π₀(n')`.
**Lean:** none.
Status: *not formalised*. No morphisms of combinatorial polygons in Lean (he notes the gap himself, p. 107).

**78.32 — (15) (p. 27).** Faithfulness (15) need only be tested for `3 ≤ d ≤ [n/3]`; so it is automatic for `3 ≤ n ≤ 8`, the first `n` where it is not is `9`.
**Lean:** `Grothendieck.Folder78Polygons.page27_fails`, `Grothendieck.Folder78Polygons.faithful_of_prime_or_four`, `Grothendieck.Folder78Polygons.exists_not_faithful`.
Status: *corrected*. False at `n = 6`: `α = −1`, the triangle traversed twice (and the square twice at `n = 8`). Corrected: automatic exactly for `n` prime or `n = 4`. Book IV agrees (and adds « même »).

**78.33 — (17)–(22), Prop 5 (p. 29–30).** Regular realisations of `Π₀(∞)` in `E` ↔ triples `(σ_E, σ'_E, s₀)`: 1°) `σ² = σ'² = id`, 2°) `σ s₀ = s₀`, 3°) `s₀, s₁, s₂` not aligned; unimodular if 4°).
**Lean:** `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.IsRealisation`, `Grothendieck.Folder78Realisations.prop83`, `Grothendieck.Folder78Programme.homEquiv`, `Grothendieck.Folder78Programme.equivariantEquiv`, `Grothendieck.Folder78Programme.prop5`.
Status: *proved*. GAP #472: a homomorphism `φ_Γ : D_∞ → Aff(E)` is a pair of involutions (`homEquiv`, 1°); an equivariant `φ_S` from the vertices `D_∞/⟨σ⟩` is a point `s₀` with `σ_E s₀ = s₀` (`equivariantEquiv`, (21), 2°); and (19) « `S_E` not in a line » ⟺ (22) « `s₀, s₁, s₂` not aligned » (`prop5`, 3°). The triples are then classified by `(α, β)` in `Folder78Realisations.prop83`.

**78.34 — Scholie (p. 31).** This studies all pinned regular `n`-gons at once: `u_E` of finite order `n`, `n` the order of `u_E`; and the new `∞`-polygons.
**Lean:** `Grothendieck.Folder78Faithful.order_facts`, `Grothendieck.Folder78Realisations.IsRegular.unimodular_vertex`, `Grothendieck.Folder78Realisations.IsRegular.card_of_not_unimodular`.
Status: *proved*. For every finite regular polygon: if unimodular, its number `N` of vertices is the exact order of `u_α` (`F_m(α) = 0 ⟺ N ∣ m`, `IsRegular.unimodular_vertex`, GAP #455); otherwise `N = 2p`, the order of the improper `u` (`IsRegular.card_of_not_unimodular`, `imp_orderOf`). The `∞`-polygons are the realisations of `universal` of infinite order.

**78.35 — Remarque (p. 31–32).** Props 1–4 extend to `∞`-polygons (no divisibility in Prop 4); one should define general regular polygons from the start.
**Lean:** none.
Status: *not formalised*.

**78.36 — NB (p. 32–33).** The modulus `α ∈ k` is subject to no condition; the category of regular realisations of a combinatorial polygon is rigid (no automorphism but the identity).
**Lean:** `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.universal`, `Grothendieck.Folder78Realisations.IsRealisation.rigid`.
Status: *proved*. Any `α` with `β = 0` satisfies (22) and is realised (`universal`); a realisation has no automorphism but the identity (`IsRealisation.rigid`, GAP #455): it fixes `s₀`, `s₁ = σ₀s₀` and `s₋₁ = σ₁s₁`.

**78.37 — Prop 6 a) (p. 33).** `(S, Ψ_r(ω))` is a polygon iff `card S = n` is finite and `(r, n) = 1`.
**Lean:** `Grothendieck.Folder78Polygons.prop6a_fails`, `Grothendieck.Folder78Polygons.transitive_int_iff`, `Grothendieck.Folder78Polygons.transitive_zmod_iff`.
Status: *corrected*. False for `S` infinite: `r = ±1` works. Corrected: `(r, n) = 1` for `n` finite, `r = ±1` for `n` infinite. Both transcriptions.

**78.38 — Prop 6 b) (p. 33).** For `n` finite, `Ψ_r(ω) = Ψ_{r'}(ω)` iff `r' ≡ ±r (n)`; `Ψ_n = (ℤ/n)*/{±1}` acts freely on `Pol(S)`.
**Lean:** `Grothendieck.Folder78Polygons.prop6b`.
Status: *proved*. His proof is the paragraph marked (c). Book IV (scan 034) labels the parts differently: b) the composition rule (inserted), c) this criterion, so its « (c) » proves its c); see `review/transcriptions.md`.

**78.39 — Prop 6 c) (p. 33).** `Ψ_r(Ψ_{r'}(ω)) = Ψ_{rr'}(ω)`; `(ℤ/n)*` acts on `Pol(S)`.
**Lean:** none.
Mathlib: `zpow_mul`.
Status: *proved*. `(u^{r'})^r = u^{rr'}`. Book IV labels this part b), inserted.

**78.40 — Remarque (p. 34–35).** An oriented `n`-polygon structure is a `ℤ_n`-torsor structure; `(ℤ/n)*` acts freely on `Polor(S)`.
**Lean:** `Grothendieck.Folder78Psi.torsor_of_circular`, `Grothendieck.Folder78Psi.circular_of_torsor`, `Grothendieck.Folder78Psi.polor_free`.
Status: *proved*. GAP #482: `k ↦ uᵏ` makes `S` a `ℤ/n`-torsor, `n = card S` (`torsor_of_circular`), and conversely a simply transitive action of `ℤ/n`, `n ≥ 2`, comes from the circular permutation `1 +ᵥ ·` (`circular_of_torsor`); `uʳ = u` iff `r ≡ 1 (mod n)` (`polor_free`).

**78.41 — (26), (27) (p. 35–36).** `Ψ_r(P)` is again a regular `n`-gon; `Aut(Π) = Aut(Ψ_r(Π))` in `𝔖_S`; `Ψ_n` acts freely on `Polreg_n(E)`. *Assumes:* `(r, n) = 1`.
**Lean:** `Grothendieck.Folder78Psi.IsRegular.psi`, `Grothendieck.Folder78Psi.mem_omega_pow_iff`, `Grothendieck.Folder78Psi.omega_zpow_eq_iff`.
Status: *proved*. GAP #482: for `(r, n) = 1`, `(E, S, Ψ_r(ω))` is a regular polygon with the same embedding (`IsRegular.psi`), `g` normalises `ω` iff it normalises `Ψ_r(ω)` (`mem_omega_pow_iff`), and `Ψ_r(ω) = ω` iff `r ≡ ±1 (mod n)` (`omega_zpow_eq_iff`).

**78.42 — Question (p. 36–37).** Can `P ≅ Ψ_r(P)` for `r ≠ ±1`? Iff `Ψ_r(α) = α`; never if `(n, p) = 1`; if `p ∣ n` (`n = p` or `2p`) the `n`-gons are « non isom. » (ours) / « isom. » (Book IV).
**Lean:** none.
Status: *reading to check*. The two transcriptions differ on « non »; Book IV's « isom. » is what pp. 94–119 give (one class). Book IV (scan 038) goes on to name the exceptions, the triangle and hexagon in characteristic 3 and the square in characteristic 2, which supports its reading; the facsimile has not been read here.

**78.43 — étoilage of `D_∞` (p. 37–39).** `Ψ_r` is defined for every `r ∈ ℤ` on representations of `D_∞`; non-alignment may fail (e.g. `r = n`); question of the geometric meaning of the representation of invariant `Ψ_r(α)` in those cases.
**Lean:** none.
Status: *not formalised*. Question left open on the page.

**78.44 — quasi-polygons (p. 40–41).** Quasi-polygonal structures = torsors under a cyclic group of order `n`; the category of quasi-polygons of order `n` ≃ rank-1 affine bundles over `Spec ℤ/n`.
**Lean:** none.
Status: *not formalised*. No such category in Lean.

**78.45 — `Aff(S)` (p. 41).** `0 → Z → Aff(S) → (ℤ/n)* → 0`, split by a point; the inverse image `Aff^±(S)` of `{±1}` is a subgroup « d'indice deux » (ours, doubtful) / « d'ordre 2n » (Book IV).
**Lean:** none.
Status: *reading to check*. « d'ordre 2n » is true; « d'indice deux » would hold only for `φ(n) = 4`. The facsimile leans to « d'ordre 2n ».

**78.46 — « Vérifier » (p. 42).** A regular system of `n` vertices is an orbit of `(ℤ/n)*/{±1}` on the regular `n`-gons of `E`. NB beside it: `Aff(S, Z)` has other automorphisms than those of `Aff^±(S, Z)` unless `φ(n) = 2`, i.e. `n = 3, 4, 6`.
**Lean:** `Grothendieck.Folder78Psi.same_group_iff`, `Grothendieck.Folder78Psi.IsRegular.of_zpowers_eq`.
Status: *proved*. GAP #482: the polygon structures `ω'` on `S` with the same cyclic group `Z = ⟨u⟩` are the `Ψ_r(ω)`, `(r, n) = 1` (`same_group_iff`), all regular when one is (`IsRegular.of_zpowers_eq`), and `(ℤ/n)*/{±1}` acts freely (78.41): a regular system of `n` vertices is an orbit. The NB is true (`(ℤ/n)* = {±1}` exactly for `n = 3, 4, 6` when `n ≥ 3`), not counted apart.

**78.47 — stabiliser of `S` (p. 43).** The stabiliser `G` of the set `S` in `Aff(E)` is `Aut(E, S, ω)`, except for `α = 2` or `α = −2`, where, `G` seen as a group of permutations of `S`, it is `Aff(S, Z)` (margin « vérifier ! »).
**Lean:** `Grothendieck.Folder78Polygons.page43_check`, `Grothendieck.Folder78Polygons.page43_strip`.
Status: *partial*. For `α ≠ ±2` true by the reading's argument, not in Lean. For `α = 2`, `page43_check` is evidence for the exception: for the parabola `5`-gon over `𝔽₅`, `s_m ↦ s_{2m}` is affine, in `Aff(S, Z)` and not in `D₅`; that the whole `Aff(S, Z)` (the affine group of `𝔽_p` acting on the parabola) is induced is by hand. For `α = −2` his check fails: `page43_strip`, for the hexagon over `𝔽₃` the shear `(x, y) ↦ (2x + y, −x)` preserves `S` and is not in `Aff(S, Z)`; for every odd `p`, `S` is the `2p` points of two parallel `𝔽_p`-lines and the stabiliser induces a group of order `2p²(p − 1)`, against `2p(p − 1)` for `Aff(S, Z)` (by hand). Not called false: he flagged it.

**78.48 — `Z` from `Aff^±(S)` (p. 43–44).** `Z` is the largest cyclic normal subgroup `≠ G` of `G = Aff^±(S)`: the normal subgroup generated by `σ ∉ Z` contains `u²` (`u` a generator of `Z`), so is `G` if `n` is odd and otherwise `{±1}·ℤ/n'`, `n' = n/2`; it is not cyclic.
**Lean:** `Grothendieck.Folder78Psi.le_rotations`, `Grothendieck.Folder78Psi.normalClosure_sr`, `Grothendieck.Folder78Psi.normalClosure_sr_odd`, `Grothendieck.Folder78Psi.normalClosure_sr_even`, `Grothendieck.Folder78Psi.normalClosure_sr_eq_top_iff`.
Status: *proved*. On mathlib's `DihedralGroup n`, `n ≥ 3` (GAP #482; `autEquiv` identifies `Aut(S, ω)` with it): every cyclic normal subgroup consists of rotations (`le_rotations`), so `Z` is the largest; the normal subgroup generated by a reflection contains `u²` and is not cyclic (`normalClosure_sr`), is `D_n` iff `n` is odd (`normalClosure_sr_eq_top_iff`), and for `n` even misses `u` (`normalClosure_sr_even`, by the parity character). The facsimile and Book IV show « égal à G » and « si n impair, et sinon » inserted; our transcription leaves them unread (`review/transcriptions.md`).

**78.49 — « sauf erreur » (p. 44).** The quasi-polygonal structure of a regular system of vertices is unique.
**Lean:** none.
Status: *gap*. The case of `Aff(S)` is left (« faire dém… »); the reading completes it.

**78.50 — Principe, Prop 7 (p. 44–45).** A regular system of `n` vertices ⟺ `(Z, S)`, `Z ⊂ Aff(E)` cyclic of order `n`, `S` a `Z`-orbit, with 1) `S` not on a line, 2) some `σ ∈ Norm(Z)` acts on `Z` by `λ ↦ λ⁻¹` and fixes a point of `S`; « et éventuellement » 3) `Z` made of unimodular endomorphisms.
**Lean:** none.
Status: *not formalised*. Read on the facsimile (pp. 44–45) and in Book IV (scans 045–046): the line « laisse invariant un pt de S » is struck and the clause on `λ ↦ λ⁻¹` written above it is kept; 3) is « la condition unimodulaire ». Our transcription reverses the striking and reads « minimalité » (`review/transcriptions.md`). As finally written the statement is true: `{1, σ}·Z ≅ D_n` acts on `S`, which spans `E`, so `(S, {u, u⁻¹})` is a regular polygon, and the converse is the definition of p. 2. The earlier *suspect* verdict, which rested on our reading (where `σ = 1` satisfied 2)), is withdrawn. No notion of regular polygon in Lean.

**78.51 — Remarque (p. 45).** The automorphism group of a regular system is `Aff^±(S) ≅ D_n` or `Aff(S)`, according to `p` and `n`.
**Lean:** `Grothendieck.Folder78Polygons.page43_check`.
Status: *partial*. An extra symmetry beyond `D_n` exists for the parabola `5`-gon; the full `Aff(S)` not shown. Consistent with the exception of p. 43 (78.47).

**78.52 — descent, a) (p. 46–47).** Programme: regular systems form a gerbe over the prime field; a) a regular system over `ℤ[1/n]`: `Z₀ = μ_n ⊂ SL₂`, `σ₀` the swap, `s₀ = (1, 1)`, automorphism group scheme `μ_n ⋊ {±1}`, systems ↔ torsors. *Assumes:* `n ≥ 3`.
**Lean:** none.
Status: *not formalised*. Group schemes and torsors over `ℤ[1/n]` are not in Mathlib in this form.

**78.53 — b), c) (p. 47–48).** b) a regular system over `ℤ` for `n` an odd prime or `4`; c) over `ℤ[1/2]` for `n = 2p`; over `𝔽_p` there is a split one.
**Lean:** `Grothendieck.Folder78Polygons.orderOf_u_two`, `Grothendieck.Folder78.strip_orderOf`, `Grothendieck.Folder85Factorisation.Psi_four`.
Status: *partial*. Questions. Over `𝔽_p` the parabola `p`-gon and the strip `2p`-gon exist; `k'_4 = ℤ` (p. 116) answers b) for `n = 4`. The rest open on the page.

**78.54 — réalisation fidèle (p. 50).** A faithful realisation has `φ_S`, `φ_A` injective and its image is a polygon; if adjacent vertices have distinct images, `φ_A` is determined by `φ_S`, which is arbitrary.
**Lean:** `Grothendieck.Folder78Incidence.phiA_of_phiS`, `Grothendieck.Folder78Incidence.IsFaithful`, `Grothendieck.Folder78Incidence.faithful_spec`, `Grothendieck.Folder78Incidence.page50_digon`.
Status: *corrected*. GAP #511, on the contours `(S, A, R)` of `Folder78ContourCat`, lines being affine subspaces with a direction of dimension 1. If `φ_S` separates adjacent vertices, `φ_A` compatible with incidence exists and is unique: the line through the images of the two ends (`phiA_of_phiS`). A faithful realisation (`IsFaithful`) has `φ_S`, `φ_A` injective and `φ_S(s) ∈ φ_A(a) ⟺ R(s, a)`, so its image is a copy of `Π` (`faithful_spec`). This assumes that two distinct vertices share at most one edge (`n ≥ 3`). The claim fails for the digon (`n = 2`), a polygon on the page (p. 55 excludes only the monogon, p. 56 has `n ≥ 2`). There every realisation by lines is faithful, but `φ_S` and `φ_A` are never both injective (`page50_digon`, `digon_realisation`, GAP #516). The corrected form is `faithful_spec` for `n ≥ 3`.

**78.55 — metric viewpoint (p. 51).** With a metric over ℝ: the displacements preserving `P` have a fixed point (centre of gravity), are rotations, `S` and `A` are torsors; all isometries act simply transitively on flags.
**Lean:** none.
Status: *not formalised*. Classical Euclidean geometry.

**78.56 — choice of definition (p. 52).** Without a metric: the metric is recovered up to homothety, sometimes degenerate; all triangles and all parallelograms are regular; the degenerate cases are « les seuls cas vraiment nouveaux ».
**Lean:** `Grothendieck.Folder78Pinned.triangle_isRegular`, `Grothendieck.Folder78Pinned.parallelogram_isRegular`, `Grothendieck.Folder78Pinned.IsRegular.map`.
Status: *partial*. GAP #492: every triangle (type `α = −1`) and every parallelogram (type `α = 0`) of an affine plane is a regular polygon (`triangle_isRegular`, `parallelogram_isRegular`). The recovery of the metric up to homothety and its degenerate cases `α = ±2` (rows 78.96–78.97) are not in Lean.

**78.57 — Prop (p. 55).** Contours ≃ `𝔊₁`-sets on which `σ₀`, `σ₁` act without fixed point and `σ₀x ≠ σ₁x` (« tautologie »).
**Lean:** `Grothendieck.Folder78Contours.admissible_iff`, `Grothendieck.Folder78ContourCat.Contour`, `Grothendieck.Folder78ContourCat.AdmSet`, `Grothendieck.Folder78ContourCat.functor`, `Grothendieck.Folder78ContourCat.prop55`.
Status: *proved*. The contours are taken on the `𝔊₁`-set side in #431 (`Admissible`, `admissible_iff`: the conditions as `Card {x, σx, ux} = 3`). GAP #501 proves the equivalence of categories itself. `Contour` is `(S, A, R)` with `R ⊂ S × A` and `R → A`, `R → S` of degree 2. Its morphisms (`Contour.Hom`; the page does not define them, and these are the only choice for which `(S, A, R) ↦ R` is a functor to `𝔊₁`-sets) are pairs `S → S'`, `A → A'` that respect `R` and are injective on the two flags at a vertex and along an edge, i.e. whose map of flags commutes with `σ₀`, `σ₁`. `AdmSet` is the admissible `𝔊₁`-sets with equivariant maps. `functor` sends `(S, A, R) ↦ R`, and it is faithful, full and essentially surjective (`contourOf`: `S = R/σ₁`, `A = R/σ₀`), hence an equivalence (`prop55`).

**78.58 — Cor (p. 56).** Combinatorial polygons = homogeneous spaces of `D_∞` with no stabiliser containing `σ₀`, `σ₁` or `u`; the stabilisers are the `nℤ`, `2 ≤ n ≤ ∞`.
**Lean:** `Grothendieck.Folder78Contours.subgroup_iff`, `Grothendieck.Folder78Contours.stabilizer_eq`, `Grothendieck.Folder78Contours.admissible_Pi`.
Status: *proved*. His proof (conjugates of `u^mσ`). In Lean (#431): the subgroups of `D_∞` no conjugate of which contains `σ`, `u` or `σu` are the `⟨uⁿ⟩`, `n ≠ 1`, `n = 0` standing for `n = ∞` (`subgroup_iff`); every stabiliser of an admissible `𝔊₁`-set is one of them (`stabilizer_eq`), and `Π_n = D_∞/⟨uⁿ⟩` is admissible (`admissible_Pi`).

**78.59 — Cor 2 (p. 57).** `Isom(Π, Π') → Rep(Π')` bijective.
**Lean:** `Grothendieck.Folder78Contours.cor2`, `Grothendieck.Folder78Contours.existsUnique_iso`, `Grothendieck.Folder78Contours.stabilizer_normal`.
Status: *proved*. For transitive admissible `𝔊₁`-sets `Π ≅ Π'` and a flag `r` of `Π` (#431): `φ ↦ φ(r)` is a bijection from the equivariant bijections onto the flags of `Π'` (`cor2`). The « théorème sur les espaces homogènes réguliers »: two flags with the same stabiliser are exchanged by a unique isomorphism (`existsUnique_iso`), and the stabilisers are normal (`stabilizer_normal`).

**78.60 — Cor 3 (p. 58).** An `n`-gon with a flag is defined up to unique isomorphism, canonically `≅ Π_n`.
**Lean:** `Grothendieck.Folder78Contours.cor3`.
Status: *proved*. A polygon with a flag whose stabiliser is `⟨uⁿ⟩` is isomorphic to `Π_n = D_∞/⟨uⁿ⟩` by a unique isomorphism sending the class of `1` to the flag (#431); the `n` of a polygon is read on the stabiliser (78.58).

**78.61 — Cor 4 (p. 58).** `Aut(Π_n) ≅ D_n` canonically; `Aut(Π) ≅ D_n` non-canonically.
**Lean:** `Grothendieck.Folder78Contours.autEquiv`, `Grothendieck.Folder78Contours.cor4`.
Status: *proved*. `Iso R R` is made a group (#441). `autEquiv n : Aut(Π_n) ≃* DihedralGroup n` is canonical: an automorphism is the right multiplication by its value `φ(1)` at the class of `1`, `φ ↦ φ(1)⁻¹` is an isomorphism onto `D_∞/⟨uⁿ⟩` (`autPi`), and `quotEquiv` identifies `D_∞/⟨uⁿ⟩` with mathlib's `DihedralGroup n` (the reduction `toDn` has kernel `⟨uⁿ⟩`). `cor4` gives `Aut(Π) ≃* D_n` for any `n`-gon, through Cor 3; the isomorphism is not canonical.

**78.62 — § 6 orientations (p. 59–60).** Orientations `R⁺`; a combinatorial polygon has exactly two, the two orbits of the rotations.
**Lean:** `Grothendieck.Folder78Contours.orientation_iff`, `Grothendieck.Folder78Contours.orientation_ne`, `Grothendieck.Folder78Contours.IsOrientation.eq`.
Status: *proved*. An orientation is `R⁺` with `σ₀R⁺ = σ₁R⁺ = R⁻` (`IsOrientation`). For a polygon (#431), the orientations are exactly the two orbits of the rotations `⟨u⟩` (`orientation_iff`), which are distinct (`orientation_ne`), as on p. 60. The equivalent form b) (`R⁺ ≃ S`, `R⁺ ≃ A`) and the product formula b) for disjoint unions are not stated.

**78.63 — Prop (7.) (p. 60–61).** `1 → G⁺ → G → {±1} → 1` split by any element of `G⁻` (all of order 2); a) `G⁺` cyclic of order `n`, inverted by `G⁻`; b) `R` a `G`-torsor, `S`, `A` `G⁺`-torsors; c) `u_ω`; d) equivalence with triples (cyclic group, pair of inverse generators, torsor). *Assumes:* `3 ≤ n ≤ ∞`.
**Lean:** `Grothendieck.Folder78Contours.prop7_sign`, `Grothendieck.Folder78Contours.prop7_a`, `Grothendieck.Folder78Contours.prop7_b_flags`, `Grothendieck.Folder78Contours.prop7_b`, `Grothendieck.Folder78Contours.prop7_c`, `Grothendieck.Folder78Triples.Poly`, `Grothendieck.Folder78Triples.Triple`, `Grothendieck.Folder78Triples.functor`, `Grothendieck.Folder78Triples.prop7_d`.
Status: *proved*. `G⁺ = autPlus`, the kernel of the action of `G = Aut(Π)` on the orientations (#441). The elements of `G⁻` exchange the two orientations and `G⁻` is not empty (`prop7_sign`). a) `G⁺` is cyclic of order `n` (`Nat.card = 0` for `n = ∞`), and the elements of `G⁻` have order 2 and invert `G⁺` (`prop7_a`). b) `R` is a `G`-torsor (`prop7_b_flags`), and `S = R/σ₁`, `A = R/σ₀` are `G⁺`-torsors (`prop7_b`). c) `u_ω` exists and is unique, `u_{-ω} = u_ω⁻¹`, `u_ω` generates `G⁺`, and `u_ω ≠ u_{-ω}` for `n ≥ 3` (`prop7_c`). d) (GAP #509): for `n = 0 ∨ 3 ≤ n`, the functor `Π ↦ (G⁺, {u_ω, u_{-ω}}, S)` (`functor`) from `n`-polygons (admissible transitive `𝔊₁`-sets with stabilisers `⟨uⁿ⟩`, and their isomorphisms; `Poly`) to triples (a group of order `n`, the pair `{g, g⁻¹}` of a generator, a torsor; group isomorphisms preserving the pair with an equivariant bijection; `Triple`) is faithful, full and essentially surjective. The polygon of a triple has flags `S × {u, u⁻¹}` with `σ₁(s, p) = (s, p⁻¹)`, `σ₀(s, p) = (p s, p⁻¹)`. So it is an equivalence (`prop7_d`). The Exercise of p. 61 is not done (not counted).

**78.64 — normal form (p. 62–63).** `k` algebraically closed, `p ∤ n`: the barycentre is fixed; the eigenvalues of `u` are distinct (`ζ = ζ'` would make `u` a homothety), `ζ' = ζ⁻¹`; `u = diag(ζ, ζ⁻¹)`, `σ₁` the swap, `s_i = (ζ^i, ζ^{−i})`.
**Lean:** `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.page62_alpha`, `Grothendieck.Folder78Normal.page62_barycentre`, `Grothendieck.Folder78Polygons.fixed_u_iff`.
Status: *proved*. His argument is complete (the reading adds the excluded case `{1, −1}`). GAP #523, in the universal coordinates. `page62`: for `α = ζ + ζ⁻¹`, `ζ² ≠ 1`, an explicit affine `e` takes `u_α` to `diag(ζ, ζ⁻¹)`, `σ₁` to the exchange, `s_i` to `(ζ^i, ζ^{−i})` and the centre, the only fixed point (`fixed_u_iff`), to the origin. `page62_alpha`: over an algebraically closed field, `α ≠ ±2` gives distinct eigenvalues `ζ ≠ ζ⁻¹`. `page62_barycentre`: the barycentre is the origin.

**78.65 — Proposition (p. 64–65).** a) every pinned regular `n`-gon is some `Π_{ζ,k}`; b) classes ↔ pairs `{ζ, ζ⁻¹}` of primitive `n`-th roots ↔ `α` with both roots of `ζ² − αζ + 1` primitive; c) origin = barycentre = unique fixed point, axes = eigenlines. *Assumes:* alg. closed, `p ∤ n`, `3 ≤ n < ∞`.
**Lean:** `Grothendieck.Alderliefste2612_00011.orderOf_u_eq_iff`, `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.page62_barycentre`, `Grothendieck.Folder78Classification.page64`, `Grothendieck.Folder78Orders.page114_alpha`, `Grothendieck.Folder78Orders.page65_b`, `Grothendieck.Folder78Orders.pairEquiv`, `Grothendieck.Folder78Realisations.iso_iff`.
Status: *proved*. In the universal coordinates, exact order `n` ⟺ `Ψ_n(α) = 0` and `N_n ≠ 0` in `k` (`N_n = 1` for `n` an odd prime or `4`, `2` for `n = 2p`, `n` otherwise), which under `p ∤ n` is `Ψ_n(α) = 0` (Literature check of hexagon:2612.00011). c): `Folder78Normal.page62`, `page62_barycentre` (#523). a): `Folder78Classification.page64` (#530). Over an algebraically closed field, with `n` invertible in `k`, every finite regular polygon pinned at a vertex has affine coordinates with `s_i = (ζ^i, ζ^{−i})`, `ζ` a primitive `n`-th root of unity. The proof: unimodular, since the improper polygon has `2p` vertices; then the universal coordinates; `α ≠ ±2`, since `u_{±2}` force `n = 0` in `k`; then the normal form. b) (GAP #531, in the Grothendieck tree): `u_α` has order `n` iff `Ψ_n(α) = 0` (`page114_alpha`). The roots of `Ψ_n` are the `ζ + ζ⁻¹`, `ζ` primitive, and both roots `ζ, ζ⁻¹` are then primitive (`page65_b`). `pairEquiv` is the bijection from pairs `{ζ, ζ⁻¹}` to roots of `Ψ_n`. The classes of realisations correspond to the `α` by `iso_iff` (p. 83).

**78.66 — invariant forms (p. 65).** `F ∘ u = F` iff `c_{αβ} = 0` unless `β − α ≡ 0 (n)`; `σ`-invariance is symmetry.
**Lean:** `Grothendieck.Folder78Invariants.rot_eq_self_iff`.
Status: *proved*. Over a field, `ζ` a primitive `n`-th root of unity (#419): `F ∘ u = F` iff `n ∣ β − α` for every monomial `x^α y^β` of `F`. That `σ`-invariance is symmetry is immediate and not stated apart.

**78.67 — basis (p. 66).** The invariant polynomials have a basis formed of `1` and the `φ_{a,i} = (xy)^a(x^{in} + y^{in})`, `a ∈ ℕ`, `i ∈ ℕ*`. *Assumes:* `n ≥ 1`.
**Lean:** `Grothendieck.Folder78Polygons.page66_fails`.
Status: *refuted*. `xy` is invariant and not in their span: the `(xy)^a` are missing (both transcriptions). The ring of invariants drawn next is right.

**78.68 — invariant ring (p. 66).** `k[x, y]^D = k[xy, xⁿ + yⁿ]` (via `X^i + Y^i = S_i(X + Y, XY)`).
**Lean:** `Grothendieck.Folder78Invariants.invariants_eq_adjoin`.
Status: *proved*. Over a field, `ζ` a primitive `n`-th root of unity, every `n ≥ 1` (#423): `F` is invariant under `u` and `σ` iff it lies in the subalgebra generated by `xy` and `xⁿ + yⁿ`; his argument, `(xⁿ)^i + (yⁿ)^i` a polynomial in `xⁿ + yⁿ` and `(xy)ⁿ` (`pow_add_pow_mem`).

**78.69 — NB (p. 66–67).** The computation works for every `n ∈ ℕ*` and over every base ring, best over `ℤ`; for `n` infinite the invariants are `k[xy]`.
**Lean:** none.
Status: *not formalised*. Over a ring with a given `ζ` one needs the `ζ^d − 1` non-zero-divisors; the group-scheme form `μ_n ⋊ ℤ/2` avoids it (reading).

**78.70 — Corollaire (p. 67).** The invariant polynomials of degree ≤ 2 are the `a xy + b`; one invariant quadratic form `xy`, one invariant circumscribed conic `xy − 1 = 0` (margin: « ne marche que si `n ≥ 5` »). *Assumes:* `n ≥ 3`.
**Lean:** `Grothendieck.Folder78Invariants.corollaire`, `Grothendieck.Folder78Invariants.circumscribed`.
Status: *proved*. For `n ≥ 3`, over a field, `ζ` a primitive `n`-th root of unity (#419): a polynomial of total degree ≤ 2 invariant under `u` and `σ` is `axy + b` (`corollaire`; invariance under `u` alone already forces it), and those vanishing at every vertex `(ζ^i, ζ^{−i})` are the multiples of `xy − 1` (`circumscribed`). Follows from the eigenvalues `ζ^{±1}`, `ζ^{±2} ≠ 1`; the margin's `n ≥ 5` is not needed for this statement.

**78.71 — `q₀` (p. 67–68).** For an unpinned regular polygon, a unique invariant `q₀` with `q₀(s) = 1`, non-degenerate; side length `q₀(s₁ − s₀) = 2 − α`; normalising by the sides is better.
**Lean:** `Grothendieck.Folder78Cyclotomic.zeta_sub_one_mul`, `Grothendieck.Folder78Complements.page67`.
Status: *proved*. In the universal coordinates, `α ≠ 2`, `c` the centre (#521, `page67`). `(2 − α)f_α + 1 = q₀(x − c)`, with `q₀(v) = (2 − α)(v₁² − αv₁v₂ + v₂²)`. It is `1` on every vertex, and the only invariant polynomial of degree ≤ 2 equal to `1` at `s₀` and `0` at `c`. Side length `q₀(s₁ − s₀) = 2 − α`. `q₀` is non-degenerate when `α² ≠ 4`; for `α = 2` there is no centre, and for `α = −2` `q₀ = 4(v₁ + v₂)²` is degenerate. `(ζ − 1)(ζ⁻¹ − 1) = 2 − α` is `zeta_sub_one_mul`.

**78.72 — Remarque (p. 69–70).** Asking only vertex-transitivity would give more (`u` with eigenvalues of orders `d, d'`, `n = lcm`); an invariant non-degenerate metric whose automorphisms are rotations « sauve la mise ».
**Lean:** none.
Status: *not formalised*.

**78.73 — semi-invariants (p. 71–73).** `k[x, y]^{G⁺} = k[W, U, V]`, `UV = Wⁿ`; components `⟨x^d, y^{n−d}⟩`; in degree ≤ 2: only `a + bxy` invariant under `G` for `n ≥ 5` and `n = 3`; for `n = 4` the quasi-invariants `x² ± y²` (they change sign under `u`), and `x² − y² = 0` is circumscribed.
**Lean:** `Grothendieck.Folder78Invariants.eigen_injective`, `Grothendieck.Folder78Invariants.four_quasi`, `Grothendieck.Folder78Invariants.rot_eq_self_iff_mem_adjoin`.
Status: *partial*. In degree ≤ 2 (#419): for `n ≥ 5` the eigenvalues `ζ^{−2}, …, ζ²` of `u` are distinct (`eigen_injective`); for `n = 4`, `u` and `σ` change the sign of `x² − y²`, which vanishes at the vertices `(i^m, i^{−m})` (`four_quasi`); the invariants for `n = 3` and `n ≥ 5` are 78.70. The ring `k[x, y]^{G⁺} = k[xy, xⁿ, yⁿ]` (`rot_eq_self_iff_mem_adjoin`, #423). Not formalised: the relation `UV = Wⁿ` as a presentation, the components `⟨x^d, y^{n−d}⟩`, and `x² + y²` for `n = 4`.

**78.74 — programme (p. 74–76).** Two `Π`-isomorphic realisations are isomorphic by a unique isomorphism; `Π_n` is a quotient of `Π_∞`; steps a)–c), « c) essentiellement triviale ».
**Lean:** `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.iso_iff`, `Grothendieck.Folder78Realisations.IsRealisation.rigid`, `Grothendieck.Folder78Programme.piMap_quotient`, `Grothendieck.Folder78Programme.vert_periodic_iff`.
Status: *proved*. Two realisations of `Π_∞` of the same type `(α, β)` are isomorphic (`iso_iff`), by a unique isomorphism (`IsRealisation.rigid`, GAP #455). `Π_n` is a quotient of `Π_m` for `n ∣ m`, as `D_∞`-sets (`piMap_quotient`, GAP #472). Step a) is the classification by `(α, β)` (78.81); step b): a realisation factors through `Π_n` iff `uⁿ = 1` (`vert_periodic_iff`), iff `F_n(α) = 0` in the unimodular case (`IsRegular.unimodular_vertex`); step c), for arbitrary polygons, is the reduction `IsRegular.exists_coords`.

**78.75 — (2), (3), (8) (p. 77–78).** `φ_rep` passes to the quotient iff `σ₁s₀ = s₀` and `σ₀a₀ = a₀`.
**Lean:** `Grothendieck.Folder78Programme.homEquiv`, `Grothendieck.Folder78Programme.vertex_passes_iff`, `Grothendieck.Folder78Programme.side_passes_iff`.
Status: *proved*. GAP #472: (1) ⟺ (2) (`homEquiv`); `g ↦ g s₀` passes to `S(Π_∞) = Rep/σ₁` iff `σ₁ s₀ = s₀` (`vertex_passes_iff`), `g ↦ g a₀` passes to `A(Π_∞) = Rep/σ₀` iff `σ₀ a₀ = a₀` (`side_passes_iff`).

**78.76 — Lemme (p. 79).** Given (2), (3), (8): (a) the `s_n` span `E` ⟺ (b) `s₀, s₁, s₋₁` affinely independent ⟺ (c) `φ_S`, `φ_A` not constant.
**Lean:** `Grothendieck.Folder78Programme.lemma79`, `Grothendieck.Folder78Programme.side_eq_line`.
Status: *proved*. His proof (`lemma79`, GAP #472), with (a) read as « the `s_n` span `E` »; « non constant » as `∃ n, s_n ≠ s₀`, `∃ n, a_n ≠ a₀`. (9), `a₀ = dr(s₀, s₁)`, is `side_eq_line`.

**78.77 — Proposition (p. 80).** Regular realisations of `Π_∞` in `E` ↔ triples `(σ₀, σ₁, s₀)`: a) involutions, b) `σ₁s₀ = s₀`, c) `s₀, s₁ = σ₀s₀, s₋₁ = σ₁s₁` an affine frame.
**Lean:** `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.IsRealisation`, `Grothendieck.Folder78Realisations.prop83`, `Grothendieck.Folder78Programme.prop80`, `Grothendieck.Folder78Programme.side_eq`.
Status: *proved*. GAP #472: the data `(σ₀, σ₁, s₀, a₀)` with (2), (3), (8) and the conditions of the Lemme correspond 1-1 to the triples `IsRealisation σ₀ σ₁ s₀` (`prop80`: a triple determines `a₀ = dr(s₀, s₁)`); `a_n = dr(s_n, s_{n+1})`, (13) (`side_eq`). Classified by `(α, β)` in `prop83` (GAP #455).

**78.78 — Ex. (p. 82).** For `s_i = (ζ^i, ζ^{−i})`: `s₂ − s₋₁ = (1 + ζ + ζ⁻¹)(s₁ − s₀)`. *Assumes:* `ζ ≠ ±1`.
**Lean:** `Grothendieck.Folder78Polygons.four_consecutive`.
Status: *proved*. Each coordinate is the identity of p. 7 (for `ζ` and `ζ⁻¹`).

**78.79 — Proposition (i)–(v) (p. 82–84).** (i) `β = 0`; (ii), (ii′) `s₂ − s₋₁ = (1 + α)(s₁ − s₀)`, parallel; (iii), (iii′) the same for all `n`; (iv) `det σ₀ᵥ = −1`, (iv′) `det uᵥ = 1`, (iv″) `Tr σ₀ᵥ = 0`; (v) not the improper case. *Assumes:* (22).
**Lean:** `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.four_vertices`.
Status: *proved*. (iii′) is written as (iii) on the page. Over a field; (iii) for all `n ∈ ℤ` when `β = 0`.

**78.80 — (17)–(22) (p. 83).** `σ₀(x, y) = (1 − x + αy, (1 + β)y)`, `σ₁(x, y) = (y, x)`; `σ₀² = id` ⟺ `αβ = 0`, `β(β + 2) = 0`.
**Lean:** `Grothendieck.Folder78Polygons.σ0_sq_iff`.
Status: *proved*. Page 81 writes `s₂ = (0, 1)` for `s₋₁` (both transcriptions).

**78.81 — Proposition (p. 83).** Regular realisations of `Π_∞` over `k` ↔ `(α, β)` with (22).
**Lean:** `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.prop83`, `Grothendieck.Folder78Realisations.iso_iff`, `Grothendieck.Folder78Realisations.universal`, `Grothendieck.Folder78Realisations.IsRealisation.frameEquiv_conj`.
Status: *proved*. A realisation (the triple of p. 80) has, in the frame `(s₀, s₁, s₋₁)`, coordinates of a unique type `(α, β)`, which satisfies (22) (`prop83`, `IsRealisation.frameEquiv_conj`); two realisations are isomorphic iff their types agree (`iso_iff`); every pair satisfying (22) is realised on `k²` (`universal`). GAP #455.

**78.82 — cas impropre (p. 84–85).** Unique up to isomorphism (char ≠ 2): `u(x, y) = (1 − y, −x)`, `u²` the translation by `(1, −1)`; char 0: infinite order, faithful; char `p > 0`: `u` of order `2p`, a faithful `2p`-gon.
**Lean:** `Grothendieck.Folder78.ui`, `Grothendieck.Folder78.imp_zpow_apply`, `Grothendieck.Folder78.imp_orderOf`, `Grothendieck.Folder78.imp_vertex_eq_iff`, `Grothendieck.Folder78.imp_noncollinear`, `Grothendieck.Folder78.imp_linPart_det`, `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.imp_side_incidence`.
Status: *proved*. Uniqueness: (v) forces `α = 0`, `β = −2`. « on vérifie aisément », faithfulness in the sense of p. 50: `imp_side_incidence` (the sides lie on `y = −m` and `x = m + 1`, and a vertex on such a line is one of the two ends of that side), with distinct vertices (`imp_vertex_eq_iff`) and order `2p` (`imp_orderOf`). The projective explanation is not in the folder.

**78.83 — Scholie (p. 85).** A proper regular realisation of `Π_∞` is described by `α ∈ k`, arbitrary (« invariant numérique »).
**Lean:** `Grothendieck.Folder78Polygons.σ0_sq_iff`.
Status: *proved*. `β = 0` satisfies (22) for every `α`.

**78.84 — (27) (p. 86).** The fixed points of `σ₀` are the line `2x − αy − 1 = 0`, except `p = 2`, `α = 2 (= 0)`, where there is none and `σ₀` is the translation by `e₁`.
**Lean:** `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Polygons.σ0_char_two`, `Grothendieck.Folder78Polygons.fixed_σ0_char_two`.
Status: *proved*.

**78.85 — (28) (p. 86).** The fixed points of `σ₁` are the line `x = y`.
**Lean:** `Grothendieck.Folder78Polygons.fixed_σ1_iff`.
Status: *proved*.

**78.86 — (iv‴), (iv⁗), NB (p. 86–87).** The proper case is characterised by: `σ₀` an affine reflection or (only for `p = 2`, `α = 0`) a translation; `σ₀ᵥ` a reflection `≠ id`; in the improper case `σ₀` is a point symmetry, `σ₀ᵥ = −id`.
**Lean:** `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Complements.page86`, `Grothendieck.Folder78Programme.IsRegular.reflection`.
Status: *proved*. `σ₀ᵥ = [[−1, α], [0, 1 + β]]` (`page86`, #521). In the proper case `β = 0` it is an involution whose fixed vectors form a line, a reflection `≠ id`, unless `2 = 0` and `α = 0`; then `σ₀ᵥ = id` and `σ₀` is a translation. In the improper case `σ₀ᵥ = −id`. For `σ₀` itself see `IsRegular.reflection` (#472).

**78.87 — (29) (p. 87).** Fixed points of `G` = of `G⁺` = of `u`: `x₀ = y₀ = 1/(2 − α)`, existing, unique, iff `α ≠ 2` (the centre).
**Lean:** `Grothendieck.Folder78Polygons.fixed_σ0_σ1_iff_fixed_u`, `Grothendieck.Folder78Polygons.fixed_u_iff`, `Grothendieck.Folder78Polygons.existsUnique_centre_iff`.
Status: *proved*.

**78.88 — (30) (p. 87–88).** `uᵥ = [[α, −1], [1, 0]]`, `det = 1`, `Tr = α`; eigenvalues `ζ² − αζ + 1 = 0`, discriminant `α² − 4`, `ζζ' = 1`.
**Lean:** `Grothendieck.Folder78.linPart_det`, `Grothendieck.Folder78Polygons.linPart_trace`.
Status: *proved*. The characteristic polynomial of a 2 × 2 matrix is `X² − Tr X + det`.

**78.89 — « seuls cas nouveaux » (p. 89).** For `α ≠ ±2` with `ζ ∈ k` one recovers `φ^ζ`; over an algebraically closed field the only new cases are `α = ±2`, which come back « indirectement » anyway.
**Lean:** none.
Status: *not formalised*.

**78.90 — cas I (p. 90–91).** `α ≠ ±2`: centre and eigenlines give the type `Π_ζ`; a unique non-degenerate invariant form; the order of `u` is that of `ζ`, prime to the characteristic.
**Lean:** `Grothendieck.Alderliefste2612_00011.pow_u_eq_one_iff`, `Grothendieck.Folder78Complements.page67`, `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.orderOf_not_dvd_char`.
Status: *proved*. The centre and the eigenlines give the type `Π_ζ`: `page62` (#523, row 78.64). The unique non-degenerate invariant form is `page67` (#521, row 78.71). The order of `u` is that of `ζ`, `u_{ζ+ζ⁻¹}^N = id ⟺ ζ^N = 1`: `pow_u_eq_one_iff` (Literature). It is prime to the characteristic: `orderOf_not_dvd_char` (#523).

**78.91 — cas II (p. 94–95).** `α = −2`, `p ≠ 2`: `uᵥ = −(id + v₀)`, `v₀² = 0`; centre `(1/4, 1/4)`; `s_{2n} = s₀ + na`, `s_{2n+1} = (−s₀ − a/2) − na`; char 0 an `∞`-polygon, char `p` order `2p`, a proper `2p`-gon.
**Lean:** `Grothendieck.Folder78.strip_vertex`, `Grothendieck.Folder78.strip_zpow_eq_one_iff`, `Grothendieck.Folder78.strip_F_eq_zero_iff`, `Grothendieck.Folder78.strip_orderOf`, `Grothendieck.Folder78.strip_vertex_eq_iff`, `Grothendieck.Folder78.strip_noncollinear`, `Grothendieck.Folder78.linPart_det`.
Status: *proved*. The signs of p. 95's last line are blots; Lean states the vertices in the original coordinates (two parallel lines). Both transcriptions give `s₀ = (1/4, 1/4)` in the centred coordinates `X = x − 1/4`, the centre's old coordinates: it is `−(1/4, 1/4)`, so `s_{2n} = s₀ − na`, `s_{2n+1} = (−s₀ + a/2) + na` (errata). As written, the formulas describe the orbit of `(1/2, 1/2)`, the image of the polygon under the symmetry at the centre: on the same two lines, and the same set in characteristic `p`.

**78.92 — car. 2 (p. 95).** For `p = 2`, `α = −2 = 0 = 2` is the square, of order `4`, without centre.
**Lean:** `Grothendieck.Folder78Polygons.orderOf_u_two_char_two`, `Grothendieck.Folder78Polygons.existsUnique_centre_iff`.
Status: *proved*.

**78.93 — cas III (p. 95).** `α = 2`: `uᵥ = id + v₀`, no centre, `u_Ê = id + w`, `w³ = 0`, `w² ≠ 0`; order `p` for `p ≥ 3`, the square for `p = 2` (and, the edition's, infinite order in char 0).
**Lean:** `Grothendieck.Folder78Polygons.orderOf_u_two`, `Grothendieck.Folder78Polygons.orderOf_u_two_char_two`, `Grothendieck.Folder78Polygons.u_two_zpow_eq_one_iff_charZero`.
Status: *proved*. Through `F_n(2)`; the nilpotent `w` is not in Lean. Infinite order in characteristic 0 (`u_two_zpow_eq_one_iff_charZero`) is not on p. 95: the edition adds it, as the analogue of p. 85.

**78.94 — § 6 (p. 96–97).** The invariant functions of degree ≤ 2 are `a f_α + b`, `f_α = x² − x + y² − y − αxy`; `f_α` is characterised by a) vanishing on `S`, b) `f₀(s_i − s_{i−1}) = 1`.
**Lean:** `Grothendieck.Folder78.conic_invariant`, `Grothendieck.Folder78Complements.page96`, `Grothendieck.Folder78Complements.page96_char`.
Status: *proved*. GAP #521, over any commutative ring, in the universal coordinates: a polynomial of degree ≤ 2 is invariant under `u_α` and `σ₁` iff it is `a f_α + b` (`page96`). `f_α` is the one vanishing at `s₀` whose quadratic part is `1` on `s₁ − s₀` (`page96_char`). It vanishes on `S` (`conic_invariant`).

**78.95 — margin (p. 97).** « si `α ≠ 0, 1` (i.e. … `n ≥ 5` côtés) » the canonical conic is the only circumscribed conic.
**Lean:** `Grothendieck.Folder78Polygons.page97_fails`.
Status: *refuted*. False at `α = −1` (the triangle): the circle `f₀ = 0` also passes through it. `α = 1` is the hexagon. Correct condition: at least five distinct vertices. Both transcriptions.

**78.96 — § 7 (p. 97–98).** `δ(f₀) = 4 − α² = (2 − α)(2 + α)`, zero iff `α = ±2`; `f₀ = (Y − ζX)(Y − ζ'X)`, isotropic directions = eigenlines of `uᵥ`.
**Lean:** `Grothendieck.Folder78Faithful.disc_f0`, `Grothendieck.Folder78Faithful.f0_factor`.
Status: *proved*.

**78.97 — § 8 (p. 98–99).** The matrix of `2f_α` has determinant `−2(α + 2)`; `C(f_α)` is non-singular iff `α ≠ −2`; for `α = 2` a parabola; `f₋₂ = (x + y)(x + y − 1)`. *Assumes:* char ≠ 2.
**Lean:** `Grothendieck.Folder78Faithful.disc_f`, `Grothendieck.Folder78Faithful.two_fα_eq`, `Grothendieck.Folder78.strip_conic`.
Status: *proved*. The page does not treat characteristic 2 apart.

**78.98 — § 9 (p. 100).** `f₂ = v² − w` (`v = x − y`, `w = x + y`), `u(v, w) = (v + 1, 1 + 2v + w)`, `u(v, v²) = (v + 1, (v + 1)²)`: on the parabola `u` is `v ↦ v + 1`.
**Lean:** `Grothendieck.Folder78Polygons.parabola`, `Grothendieck.Folder78Polygons.parabola_u`, `Grothendieck.Folder78Polygons.parabola_vertex`.
Status: *proved*. The vertices `(m, m²)` are the reading's (`parabola_vertex`).

**78.99 — Proposition (1st version) (p. 101–103).** The image `Π₀` of a proper regular realisation is a regular geometric polygon, its group is the image of `Aut(Π)`, `Π → Π₀` a morphism: a)–e) (a side contains exactly two image vertices, by the circumscribed conic; …).
**Lean:** none.
Status: *not formalised*. The singular conic `α = −2` is treated only on p. 105.

**78.100 — Proposition (« ancienne ») (p. 104–105).** For a proper regular realisation: a) faithful ⟺ b) `φ_S` injective ⟺ b′) `φ_A` injective ⟺ c) `Aut(Π) → Aff(E)` injective ⟺ d) `Aut⁺(Π) → Aff(E)` injective.
**Lean:** `Grothendieck.Folder78Faithful.order_facts`.
Status: *partial*. b) ⟺ d) in the universal coordinates (vertices distinct ⟺ order); a) needs the conic, not in Lean.

**78.101 — Corollaire (p. 105).** For `v ∈ Aut⁺(Π)`, `s ∈ S`: `vs = s` ⟺ `φ(v) = id`.
**Lean:** `Grothendieck.Folder78.zpow_fix_iff`, `Grothendieck.Folder78.zpow_eq_one_iff`.
Status: *partial*. Universal realisation.

**78.102 — Corollaire (p. 106).** `card φ(S) = card φ(A) = card φ(Aut⁺) =` order of `u` `= n`, `n ∣ N`, `n ≥ 3`, the smallest divisor through which `φ` factors, the only one with a faithful quotient. *Assumes:* `3 ≤ N ≤ ∞`.
**Lean:** `Grothendieck.Folder78Faithful.order_facts`.
Status: *partial*. Vertices and order in Lean; quotients `Π_(n)` are not (« le plus grand » corrected to « le plus petit » on the page).

**78.103 — `F_n` (p. 109).** `F_{2m} = (T^{2m} − 1)/(T² − 1) · T^{−(m−1)}`, `F_{2m+1} = (T^{2m+1} − 1)/(T − 1) · T^{−m}`, `F₀ = 0`, `F_{−n} = −F_n`, polynomials in `U = T + T⁻¹`; `(F_n, F_{n+2}) = (1)`.
**Lean:** `Grothendieck.Folder78.F`, `Grothendieck.Folder78.F_even_closed`, `Grothendieck.Folder78.F_odd_closed`, `Grothendieck.Folder78.F_zero`, `Grothendieck.Folder78.F_neg`, `Grothendieck.Folder78.isCoprime_F`.
Status: *proved*. The sign of `F_{−n} = −F_n` is faint on the page. Written beside, not counted apart: `d°F_n = [(n − 1)/2]` and the values `F_{2m}(2) = m`, `F_{2m+1}(2) = 2m + 1`, `F_{2m}(−2) = (−1)^{m−1}m`, `F_{2m+1}(−2) = (−1)^m`, all true; the values at `2` are `Grothendieck.Folder78Polygons.F_even_eval_two` and `Grothendieck.Folder78Polygons.F_odd_eval_two`, the rest by hand.

**78.104 — Prop. (p. 109).** `X_n − U X_{n−1} + X_{n−2} = 1`, `X_n = F_nF_{n+1}`, for all `n ∈ ℤ`.
**Lean:** `Grothendieck.Folder78.F_identity`.
Status: *proved*. Via Cassini's identity for Chebyshev polynomials; his proof by `(T − 1)(T² − 1)T^{n−1}` and a second by roots (p. 111).

**78.105 — sommets (p. 111).** `s_n = u_α^n(s₀) = (F_nF_{n+1}(α), F_{n−1}F_n(α))`; `u^n` sends `(s₀, s₁, s₋₁)` to `(s_n, s_{n+1}, s_{n−1})`.
**Lean:** `Grothendieck.Folder78.vertex`, `Grothendieck.Folder78.u_zpow_apply`.
Status: *proved*.

**78.106 — matrix of `u^n` (p. 111).** The matrix of `u_α^n`; the kept (second) version has third column `(F_{n+1}F_{n+1}, F_{n−1}F_{n+1})` as read in ours, `(F_{n+1}F_{n+1}, F_{n−1}F_n)` in Book IV (scan 112).
**Lean:** `Grothendieck.Folder78.u_zpow_apply`.
Status: *reading to check*. Indices overwritten and doubtful; the struck first version `(F_nF_{n+1}, F_{n−1}F_n)` is the right one (Lean). In Book IV's reading only the first entry of the kept column is wrong.

**78.107 — Théorème (p. 112).** Over any ring `k`, `α ∈ k`, `n ∈ ℤ`: a) `u_α^n = id` ⟺ b) `s_n = s₀` ⟺ b_i) `u_α^n s_i = s_i` ⟺ d) `F_n(α) = 0`.
**Lean:** `Grothendieck.Folder78.zpow_eq_one_iff`, `Grothendieck.Folder78.vertex_eq_iff`, `Grothendieck.Folder78.zpow_fix_iff`.
Status: *proved*. His proof by Bézout; « `F_n(α) = 1`, cqfd » for `= 0`.

**78.108 — Bézout (p. 113).** `A_nF_{n−1} + B_nF_{n+1} = 1` with `B_n = F_n`, `A_n = F_{n−2} − UF_{n−1}`.
**Lean:** `Grothendieck.Folder78.page_A_four_fails`, `Grothendieck.Folder78.F_bezout`.
Status: *corrected*. Fails at `n = 4`; `A_n = F_{n−2} − UF_n`.

**78.109 — `Φ_n` (p. 114).** `Φ_n ∈ ℤ[T]` monic of degree `φ(n) = n∏(1 − 1/p)`, `Tⁿ − 1 = ∏_{d∣n} Φ_d`; in characteristic `p ∤ n` its roots are the primitive `n`-th roots of unity.
**Lean:** none.
Mathlib: `Polynomial.cyclotomic.monic`, `Polynomial.natDegree_cyclotomic`, `Polynomial.prod_cyclotomic_eq_X_pow_sub_one`, `Polynomial.isRoot_cyclotomic_iff`.
Status: *proved*.

**78.110 — `Ψ_n` (p. 114).** A realisation `α = ξ + ξ⁻¹` factors into a faithful realisation of `Π_n` iff `Φ_n(ξ) = 0` iff `Ψ_n(α) = 0`, `Ψ_n(T + T⁻¹) = T^{−φ(n)/2}Φ_n(T)`. *Assumes:* `p ∤ n`, `n ≥ 3`.
**Lean:** `Grothendieck.Folder85Factorisation.compAddInv_Psi`, `Grothendieck.Folder78Orders.page114`, `Grothendieck.Folder78Orders.page114_alpha`, `Grothendieck.Alderliefste2612_00011.orderOf_u_eq_iff`.
Status: *proved*. GAP #531, in the Grothendieck tree, for `ξ ≠ 0` and `n ≥ 3` invertible in `k` (`p ∤ n`). `page114`: `u_{ξ+ξ⁻¹}` has exact order `n` ⟺ `ξ` is a primitive `n`-th root of unity ⟺ `Φ_n(ξ) = 0` ⟺ `Ψ_n(ξ + ξ⁻¹) = 0`. The order is read off the normal form `diag(ξ, ξ⁻¹)`, and `ξ = ±1` is excluded by the vertices of `u_{±2}`. `page114_alpha` is the same over an algebraically closed field, for `α`. The Literature check `orderOf_u_eq_iff` (hexagon:2612.00011) covers every characteristic, with `N_n`.

**78.111 — `k'_n` (p. 114–115).** For `n` neither prime nor twice a prime, the modular ring of faithful realisations of `Π_n` is `ℤ[1/n][U]/Ψ_n`.
**Lean:** `Grothendieck.Alderliefste2612_00011.homEquiv`, `Grothendieck.Alderliefste2612_00011.homEquivPn`, `Grothendieck.Alderliefste2612_00011.mem_Pn_of`, `Grothendieck.Alderliefste2612_00011.mem_Pn_iff`.
Status: *partial*. The representing-ring statement is proved in Literature with the paper's `N_n` (reduced rings); « anneau modulaire » is not defined on the page.

**78.112 — `n = p` (p. 115).** Every regular realisation of `Π_p` over a field is faithful; `Ψ_p = F_p`; `k'_p = ℤ[U]/F_p`. *Assumes:* `p` odd prime.
**Lean:** `Grothendieck.Folder85Factorisation.Psi_prime_eq_F`, `Grothendieck.Folder78Polygons.faithful_of_prime_or_four`.
Status: *partial*. Faithfulness and `Ψ_p = F_p` in Lean; the modular ring without inverting `p` is not.

**78.113 — `n = 2p` (p. 116).** `Φ_{2p}(T) = Φ_p(−T)`, `Ψ_{2p}(U) = (−1)^{(p−1)/2}Ψ_p(−U)`; in char `p` the roots of `Ψ_{2p}` are `−2`, the `2p`-gon; in every char `≠ 2` « n. et s. »; `k'_{2p} = ℤ[1/2][U]/Ψ_{2p}`. *Assumes:* `p` odd prime.
**Lean:** `Grothendieck.Folder78Cyclotomic.Phi_two_mul_prime`, `Grothendieck.Folder78Cyclotomic.Psi_two_mul`, `Grothendieck.Alderliefste2612_00011.Psi_two_mul_mod_p`, `Grothendieck.Folder78Reductions.Psi_separable`.
Status: *partial*. « 2p » (not « 2 ») read on the facsimile (#145) and in Book IV. The identities `Φ_{2p}(T) = Φ_p(−T)` and `Ψ_{2p}(U) = (−1)^{p'}Ψ_p(−U)` are `Phi_two_mul_prime` and `Psi_two_mul` (#419, stated on p. 123); `Ψ_{2p} ≡ (U + 2)^{p'}` mod `p` is `Psi_two_mul_mod_p`; distinct roots in characteristic `≠ 2, p` is `Psi_separable` (#519). The modular ring `k'_{2p}` is not defined in Lean.

**78.114 — `n = 4` (p. 116).** `Φ₄ = T² + 1`, `Ψ₄ = U = F₄`; in char 2 the only zero `0 = −2` is the square; `k'_4 = ℤ`: one regular realisation of `Π₄` over any ring, faithful over a field.
**Lean:** `Grothendieck.Folder85Factorisation.Psi_four`, `Grothendieck.Folder78.zpow_eq_one_iff`.
Status: *partial*. `u_α⁴ = id ⟺ α = 0` over any ring follows from `F₄ = U`; realisations over rings are not defined in Lean.

**78.115 — Proposition (p. 117).** `Φ_{p^r n'} ≡ Φ_{n'}^{φ(p^r)} mod p`, `(p, n') = 1`.
**Lean:** `Grothendieck.Folder78Cyclotomic.Phi_mod_p`.
Status: *proved*. His induction on `r + n'` (formula (2) corrected in place to a tautology); Lean through Mathlib's `cyclotomic_mul_prime_pow_eq`.

**78.116 — Corollaire (p. 118–119).** `k` of char `p > 0`, `Ψ_n(α) = 0`, `n = p^r n'`: the polygon of invariant `α` has order `n'` if `n' ≥ 3`, `2p` if `n' = 2` (so `p ≠ 2`), `p` if `n' = 1`.
**Lean:** `Grothendieck.Folder78Cyclotomic.page118_fails`, `Grothendieck.Folder78Cyclotomic.orderOf_u_map`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_two_lt`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_one`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_two`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_one_char_two`, `Grothendieck.Folder78Polygons.orderOf_u_two`, `Grothendieck.Folder78Polygons.orderOf_u_two_char_two`, `Grothendieck.Folder78.strip_orderOf`.
Status: *corrected*. False for `p = 2`, `n' = 1`: order `4` (the square, his own p. 95). The four cases are proved over an algebraically closed field (Literature) and carried to any field by `orderOf_u_map`. The proof stops at « une racine de 1 ». The Literature lemmas assume `n ≥ 3`; the cases `n = 1, 2` of his corrected `n ≥ 1` (`α = 2`, `α = −2`) are `orderOf_u_two`, `orderOf_u_two_char_two` and `strip_orderOf`.

**78.117 — table (p. 120).** `φ(n)` even for `n ≥ 3`; `φ(n) ≤ 2`: `n = 1, 2, 4, 3, 6`, `α = 2, −2, 0, −1, 1`; `φ(n) = 4`: `n = 8, 12, 5, 10`; `φ(n) = 6`: `n = 9, 7, 18, 14`, with their equations; the cubics are « non résolubles par radicaux carrés » (Book IV; ours leaves the qualifier unread), i.e. not constructible.
**Lean:** `Grothendieck.Folder78Table.totient_table`, `Grothendieck.Folder78Table.totient_primePow`, `Grothendieck.Folder78Table.alpha_table`, `Grothendieck.Folder78Reductions.page120_not_constructible`.
Status: *proved*. GAP #498: `φ(n)` even for `n ≥ 3`, `φ(n) = 1, 2, 4, 6` exactly for `n = 1, 2`; `3, 4, 6`; `5, 8, 10, 12`; `7, 9, 14, 18` (`totient_table`, via `φ(n) ≤ 6 ⇒ n ≤ 26`); `φ(p^r) ≥ 6` except `p^r = 2, 4, 8, 3, 5` (`totient_primePow`); for `ζ` a primitive `n`-th root of unity in any field, `α = ζ + ζ⁻¹` takes the values and satisfies the equations of the table (`alpha_table`). GAP #519: the cubics are not solvable by square roots, `page120_not_constructible`: for `n = 7, 9`, `α` lies in no subfield of `ℂ` of degree `2^k` over `ℚ` (true with Book IV's qualifier; « non résolubles » alone would not be, Cardano). The regular polygons over ℚ (triangle, square, hexagon) are a reading.

**78.118 — `Φ_n`, `Ψ_n` (his `F_n`) (p. 122).** `Φ_n(T) = T^{φ(n)/2}Ψ_n(T + T⁻¹)` (`n ≠ 1, 2`), degrees, `Ψ₁ = U − 2`, `Ψ₂ = U + 2`, and the table of `Ψ₁, …, Ψ₁₀`, `Φ₁, …, Φ₁₀`.
**Lean:** `Grothendieck.Folder85Factorisation.compAddInv_Psi`, `Grothendieck.Folder85Factorisation.two_mul_natDegree_Psi`, `Grothendieck.Folder85Factorisation.Psi_four`, `Grothendieck.Folder85Factorisation.Psi_prime_eq_F`, `Grothendieck.Folder78Reductions.table122`.
Status: *proved*. The page calls `F_n` what pp. 114–120 call `Ψ_n`. The ten entries `Ψ₁, …, Ψ₁₀` of the table are `table122` (#519); the `Φ₁, …, Φ₁₀` follow from `Φ_n(T) = T^{φ(n)/2}Ψ_n(T + T⁻¹)`.

**78.119 — `Ψ_p` (p. 122).** `Ψ_p = S₀ + S₁ + ⋯ + S_{p'}`, `S₀ = 1`, `S_n(T + T⁻¹) = Tⁿ + T⁻ⁿ`. *Assumes:* `p = 2p' + 1` prime.
**Lean:** `Grothendieck.Folder78Cyclotomic.Psi_prime_eq_sum`.
Status: *proved*.

**78.120 — `Uⁿ` (p. 122).** `Uⁿ = Σ_{0 ≤ i ≤ [n/2]} C(n, i) S_{n−2i}(U)`, whence the `S_n` by recursion. *Assumes:* `n ≥ 1`.
**Lean:** `Grothendieck.Folder78Cyclotomic.X_pow_eq_sum`.
Status: *proved*. Right as written because `S₀ = 1` (the transcription's note asking for `½C(n, n/2)` is wrong). Proved over `ℤ` (#419), `S₀ = 1`, `S_j` the rescaled Chebyshev polynomials for `j ≥ 1`; it holds for `n = 0` too.

**78.121 — `Ψ_{2p}` (p. 123).** `Φ_{2p}(T) = 1 − T + ⋯`, `Ψ_{2p}(T) = (−1)^{p'}Ψ_p(−T) = (−1)^{p'}(S₀ − S₁ + ⋯ + (−1)^{p'}S_{p'})`.
**Lean:** `Grothendieck.Folder78Cyclotomic.Phi_two_mul_prime`, `Grothendieck.Folder78Cyclotomic.Psi_two_mul`, `Grothendieck.Folder78Cyclotomic.Psi_two_mul_eq_sum`.
Status: *proved*. The letter before `(−T)` reads `Φ_p` where the formula needs `Ψ_p` (ours); Book IV the same. Proved for `p = 2p' + 1` an odd prime (#419): `Φ_{2p} = Σ_{i<p} (−T)^i`, `Ψ_{2p}(T) = (−1)^{p'}Ψ_p(−T)` and the sum in the `S_j`.

**78.122 — `Φ_n` mod `p` (p. 123).** Over an algebraically closed field of char `p`, the roots of `Φ_n` are the primitive `n'`-th roots, multiplicity `φ(p^r)`; `Φ_n ≡ Φ_{n'}^{φ(p^r)}`; `Φ_{p^r} ≡ (T − 1)^{φ(p^r)}`.
**Lean:** `Grothendieck.Folder78Cyclotomic.Phi_mod_p`.
Status: *proved*. The page writes `(n, n') = 1` for `(p, n') = 1`.

**78.123 — `Ψ_n` mod `p` (p. 123–124).** `Ψ_n ≡ Ψ_{n'}^{φ(p^r)}` if `n' ≠ 1, 2`; `Ψ_n ≡ Ψ_{n'}^{φ(p^r)/2}` if `n' = 1, 2`: `(T ∓ 2)^{φ(p^r)/2}` for `n = p^r`, `2p^r`. *Assumes:* `n ≥ 3`.
**Lean:** `Grothendieck.Folder78Reductions.Psi_mod_prime_pow`, `Grothendieck.Folder78Reductions.Psi_prime_pow_mod`, `Grothendieck.Folder78Reductions.Psi_two_mul_prime_pow_mod`, `Grothendieck.Alderliefste2612_00011.Psi_mod_p`, `Grothendieck.Alderliefste2612_00011.Psi_two_mul_mod_p`.
Status: *proved*. For every `r ≥ 1` (#519): 1) `Psi_mod_prime_pow`, 2) `Psi_prime_pow_mod` (`p^r ≠ 2`) and `Psi_two_mul_prime_pow_mod` (`p` odd); Literature has `r = 1`. « `p^r ≠ 2` i.e. `n ≠ 4` » should exclude `n = 2`, already excluded by `n ≥ 3`. His first exponent `φ(p^r)` (p. 123) is corrected by him on p. 124.

**78.124 — « en particulier » (p. 124).** `F_p ≡ (T − 1)^{p'}`, `F_{2p} ≡ (T + 1)^{p'} mod p`. *Assumes:* `p` odd prime.
**Lean:** `Grothendieck.Folder78Cyclotomic.page124_fails`, `Grothendieck.Alderliefste2612_00011.Psi_mod_p`, `Grothendieck.Alderliefste2612_00011.Psi_two_mul_mod_p`.
Status: *corrected*. False at `p = 3`; the general formula of the same page gives `T ∓ 2`. Both transcriptions read `T − 1`, `T + 1`. It fails at every odd `p` (`1 ≢ 2 mod p`); `page124_fails` takes `p = 3`.

**78.125 — `A_p`, `B_p` normal (p. 125).** `A_p = ℤ[T]/Φ_p` and `B_p = ℤ[U]/Ψ_p` are normal.
**Lean:** `Grothendieck.Folder78Normality.page125`, `Grothendieck.Folder78Normality.An_equiv_ringOfIntegers`, `Grothendieck.Folder78Normality.isIntegrallyClosed_of_fixed`.
Mathlib: `IsPrimitiveRoot.integralPowerBasis`.
Status: *proved*. GAP #533, for every `n ≥ 3`. `A_n = ℤ[T]/Φ_n ≃ 𝓞(ℚ(ζ_n))` (`An_equiv_ringOfIntegers`, through Mathlib's integral power basis), so `A_n` is normal. `B_n = A_n^σ` (`page128_fixed`, row 78.132), and the invariants of an involution of an integrally closed domain are integrally closed (`isIntegrallyClosed_of_fixed`), so `B_n` is normal (`page125`).

**78.126 — ramification (p. 125).** `A_p`, `B_p` are étale over `ℤ` outside `p` (distinct roots), ramified at `p` (one root in char `p`).
**Lean:** `Grothendieck.Folder78Cyclotomic.Phi_mod_p`, `Grothendieck.Folder78Reductions.Psi_separable`, `Grothendieck.Folder78Reductions.page125_etale`.
Status: *proved*. `page125_etale` (#519): over every field of characteristic `≠ p`, `Φ_p` and `Ψ_p` are separable (`A_p`, `B_p` are free of finite rank over `ℤ`, with étale fibres outside `p`); mod `p`, `Φ_p = (T − 1)^{p−1}` and `Ψ_p = (U − 2)^{(p−1)/2}`. `Psi_separable`: a double root `ζ + ζ⁻¹` of `Ψ_n` would be a double root `ζ` of `Φ_n`.

**78.127 — `(ζ − 1)^{p−1} = pε` (p. 125).** `N(ζ − 1) = Φ_p(1) = p`, `(ζ − 1)^{p−1} = pε` with `ε` a unit, `(ζ − 1)` maximal with residue field `𝔽_p`.
**Lean:** none.
Mathlib: `IsCyclotomicExtension.Rat.associated_zeta_sub_one_pow_prime`, `Polynomial.eval_one_cyclotomic_prime`, `IsPrimitiveRoot.zeta_sub_one_prime'`.
Status: *proved*. « totalement ramifié » is the reading's word.

**78.128 — `2 − α` (p. 125–127).** `(ζ − 1)(ζ⁻¹ − 1) = 2 − α`.
**Lean:** `Grothendieck.Folder78Cyclotomic.zeta_sub_one_mul`.
Status: *proved*. The question whether `B[T]/(T² − αT + 1) → A` is an isomorphism is answered on p. 128 (row 78.132).

**78.129 — `B_{p^r}` (p. 126–127).** `(α − 2)^{φ'} = pε'`, `N(α − 2) = ±Ψ_{p^r}(2) = ±Φ_{p^r}(1) = ±p`, `Φ_{p^r}(1) = p`. *Assumes:* `p^r ≠ 2`.
**Lean:** `Grothendieck.Folder78Cyclotomic.Psi_prime_eval_two`, `Grothendieck.Folder78Ramification.page126`, `Grothendieck.Folder78Ramification.page127`, `Grothendieck.Folder78Ramification.assoc_root_sub_one_pow`, `Grothendieck.Folder78Normality.page125`.
Mathlib: `Polynomial.eval_one_cyclotomic_prime_pow`.
Status: *proved*. GAP #535, `p^r ≠ 2`. `page127`: `Ψ_{p^r}(2) = Φ_{p^r}(1) = p`. `page126`: in `B_{p^r}`, `(α − 2)^{φ'} = pε'` with `ε'` a unit and `φ' = deg Ψ_{p^r}`, and `|N(α − 2)| = p`. The proof works in `A_{p^r}`, where `(ξ − 1)^{φ(p^r)}` is associated to `p = ∏(1 − η)` (`assoc_root_sub_one_pow`) and `α − 2 = ξ⁻¹(ξ − 1)²`. The unit is fixed by `σ`, so it lies in `B_{p^r}` (`page128_fixed`). The page also says `A_{p^r}`, `B_{p^r}` are normal (« normaux ou Dedekind » in ours, « anneaux de Dedekind » in Book IV): true, as rings of integers; not counted apart, not in Lean (Mathlib lacks the ring of integers of `ℚ(ζ + ζ⁻¹)`); since #533 they are, by `Folder78Normality.page125` (every `n ≥ 3`).

**78.130 — « `F_p(2) = p` ? » (p. 127).** His question, and the check `Ψ₇(2) = 8 + 4 − 4 − 1 = 7`. *Assumes:* `p` odd prime.
**Lean:** `Grothendieck.Folder78Cyclotomic.Psi_prime_eval_two`, `Grothendieck.Folder78Cyclotomic.Psi_seven_eval_two`.
Status: *proved*. Yes. Ours reads « F_5 » beside `8 + 4 − 4 − 1`, Book IV (scan 128) « F_7 »; the sum is `Ψ₇(2)`, so Book IV's reading is kept (`review/transcriptions.md`).

**78.131 — `A_{n'} ⊗ A_{n''}` (p. 128).** For `(n', n'') = 1`, `A_{n'} ⊗ A_{n''} ≅ A_n`, `μ*_{n'n''} ≅ μ*_{n'} × μ*_{n''}`, `μ*_n/{±1} = Spec B_n`; normality of `A_n` « par hypothèse de récurrence ».
**Lean:** none.
Status: *gap*. A tensor product of normal rings need not be normal; it is here because the ramification is disjoint, which the page does not say (perhaps p. 129). `ℤ[ζ_n]` normal is classical.

**78.132 — `A` over `B` (p. 128).** `A = ℤ[T, T⁻¹] = B[S]/(S² − US + 1)` free over `B = ℤ[U]` with basis `1, T`, `A^σ = B`; `A_n = B_n ⊕ B_nT`, `B_n = A_n^σ` (`n ≠ 1, 2`).
**Lean:** `Grothendieck.Folder78Cyclotomic.exists_eq_ofU_add_T_mul`, `Grothendieck.Folder78Cyclotomic.eq_zero_of_ofU_add_T_mul`, `Grothendieck.Folder78Cyclotomic.invert_eq_self_iff`, `Grothendieck.Folder78Cyclotomic.exists_eq_iota_add`, `Grothendieck.Folder78Cyclotomic.eq_zero_of_iota_add`, `Grothendieck.Folder78Cyclotomic.iota_injective`, `Grothendieck.Folder78Conjugation.page128_fixed`.
Status: *proved*. His proof (apply `σ`; `B_n` torsion-free). In Lean (#419), with `B = ℤ[U] → A`, `U ↦ T + T⁻¹`: every element of `A` is `F(U) + TG(U)` (`exists_eq_ofU_add_T_mul`), uniquely (`eq_zero_of_ofU_add_T_mul`, his proof by `σ`), and `A^σ = B` (`invert_eq_self_iff`). The quotients, with `A_n = ℤ[T]/Φ_n`, `B_n = ℤ[U]/Ψ_n` and `B_n → A_n`, `U ↦ ξ + ξ⁻¹` (#423): `A_n = B_n + B_nξ` (`exists_eq_iota_add`), the sum is direct and `B_n ⊂ A_n` for `n ≥ 3` (`eq_zero_of_iota_add`, `iota_injective`, through `A_n ⊂ ℂ` rather than `σ`). `B_n = A_n^σ` (#525): `sigmaA`, `ξ_n ↦ ξ_n⁻¹`, is complex conjugation on `A_n ⊂ ℂ`, and its fixed points are `B_n` for `n ≥ 3` (`page128_fixed`).

**78.133 — question (p. 129).** `X`, `X'` normal covers of `S` totally ramified at one point each, `s ≠ s'`, étale elsewhere: is `X ×_S X'` connected? (diagram of `π₁`, inertia `I ⊂ H_s ⊂ G × G'`).
**Lean:** none.
Status: *not formalised*. The argument stops; no étale fundamental group in Mathlib.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 78.1 | 2 | Déf, re-Déf | `k` a field | `Grothendieck.Folder78Flags.IsRegular`, `Grothendieck.Folder78Complements.IsRegular.of_generators`, `Grothendieck.Folder78Complements.page2_generators` | proved | Definition (#423); generators suffice, any two of `σ_s`, `σ_a`, `u` generate (#521). |
| 78.2 | 2–3 | unimodularity |  | `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Realisations.IsRegular.exists_coords`, `Grothendieck.Folder78Realisations.det_of_conj`, `Grothendieck.Folder78Programme.IsRegular.reflection`, `Grothendieck.Folder78Programme.isReflection_of_coords`, `Grothendieck.Folder78Programme.σ₀_translation`, `Grothendieck.Folder78Pinned.page3_char_two` | corrected | False as written for the square in characteristic 2 (`page3_char_two`, #516); corrected form (iv''') of p. 86. « or `σ_s` » not read in our transcription. |
| 78.3 | 3 | exception |  | `Grothendieck.Folder78.imp_orderOf`, `Grothendieck.Folder78.imp_linPart_det`, `Grothendieck.Folder78.imp_vertex_eq_iff`, `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Realisations.IsRegular.card_of_not_unimodular` | proved | « sauf » checked on the facsimile by a reader (#35). Non-unimodular ⇒ `2p` vertices, `p` odd (#455). |
| 78.4 | 3–4 | NB, propre |  | — | not formalised | Proved by the conic argument of pp. |
| 78.5 | 4 | Δ |  | `Grothendieck.Folder78Flags.unique_iff_affineSpan`, `Grothendieck.Folder78Flags.IsRegular.affineSpan_eq_top`, `Grothendieck.Folder78Flags.IsRegular.not_collinear`, `Grothendieck.Folder78.affine_eq_of_frame` | proved | The definition of p. 2 is `Folder78Flags.IsRegular` (#423). Uniqueness of the extensions ⟺ `S` spans `E` affinely, for any affine space and any `S` with two distinct points (`unique_iff_affineSpan`; a transvection fixing `S` otherwise); three consecutive vertices of a regular polygon are not aligned (`IsRegular.not_collinear`), by his argument: otherwise the line `s₀s₁` is stable under `u`, so it contains every vertex. That three non-aligned points span a plane is immediate and not stated apart. |
| 78.6 | 6 | `P_ζ` | `n ≥ 3` | `Grothendieck.Folder78Complex.page6` | proved | `P_ζ` is a regular `n`-gon of the real plane `ℂ` (#527). |
| 78.7 | 6 | a) |  | `Grothendieck.Folder78Complex.page6_iso`, `Grothendieck.Folder78Complex.add_inv_eq_add_inv_iff` | proved | `P_ζ ≅ P_ζ'` iff `ζ' = ζ^{±1}` iff `α(ζ) = α(ζ')` (#527). |
| 78.8 | 6 | b) |  | — | not formalised | Needs the classification by α (pp. |
| 78.9 | 7 | classes |  | `Grothendieck.Folder78Polygons.page7_neg_one` | refuted | The class of `−1` must be removed too: its powers give two points. |
| 78.10 | 7 | four vertices |  | `Grothendieck.Folder78Polygons.four_consecutive` | proved | In any field, `ζ ≠ 0`; his computation. |
| 78.11 | 8 | complexification |  | `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.page62_alpha` | proved | The normal form over any field containing `ζ`, `ζ² ≠ 1` (#523). |
| 78.12 | 9 | loose sheet | 2 × 2 | `Grothendieck.Folder78Polygons.mul_trace_sub`, `Grothendieck.Folder78Polygons.trace_mul_trace_sub`, `Grothendieck.Folder78Polygons.det_add` | proved | The whole sheet is struck through (both transcriptions); kept in the count, unlike p. 121, because the three identities are legible and true. |
| 78.13 | 10 | Prop 1 |  | `Grothendieck.Folder78Flags.prop1` | proved | Proved for a finite set `S` with `ω = {u, u⁻¹}`, `u` a cycle moving every point, an automorphism a permutation `g` with `gug⁻¹ ∈ ω`, a flag a pair `(s, v)`, `v ∈ ω` (#419): there is a unique automorphism sending one flag to another. Existence: `v`, `v'` have the same cycle type, hence are conjugate, and a power of `v'` corrects the vertex; uniqueness: an automorphism fixing a flag commutes with `v` and fixes `s`. |
| 78.14 | 10 | Cor 1 |  | `Grothendieck.Folder78Flags.cor1` | proved | Formal from Prop 1 (#419): isomorphisms `θ : S ≃ S'` with `θuθ⁻¹ ∈ ω'`, `θ(s₀, v₀) = (θs₀, θv₀θ⁻¹)`. |
| 78.15 | 11 | Cor 2 |  | `Grothendieck.Folder78Flags.cor2` | proved | Formal from Prop 1 and the uniqueness of extensions (#423): for `P` regular (`IsRegular`), `P ≅ P'` and a flag `r` of `P`, `θ ↦ θ(r)` is a bijection from `Isom(P, P')` (affine isomorphisms with the bijection they induce on the vertices, `Iso`) onto the flags of `P'`. |
| 78.16 | 11 | Scholie |  | `Grothendieck.Folder78Flags.scholie` | proved | From Cor 2 (#423): if `P ≅ P'`, for flags `r` of `P` and `r'` of `P'` there is exactly one isomorphism carrying `r` to `r'`. That the classes of pinned and unpinned polygons correspond is immediate and not stated apart. |
| 78.17 | 11 | NB, question |  | `Grothendieck.Folder78.vertex`, `Grothendieck.Folder78.u_zpow_apply`, `Grothendieck.Folder78Realisations.IsRegular.unimodular_vertex` | proved | Every finite unimodular regular polygon has `s_n = (F_nF_{n+1}(α), F_{n−1}F_n(α))` in the frame of a vertex (#455). |
| 78.18 | 12–13 | (1)–(5) |  | `Grothendieck.Folder78Psi.page12`, `Grothendieck.Folder78Psi.page13`, `Grothendieck.Folder78Psi.autEquiv`, `Grothendieck.Folder78Psi.affEquiv` | proved | `Γ ≅ Aut(S, ω) ≅ D_n`, `S` an orbit, same group for `ω^(r)` (#482). |
| 78.19 | 13–14 | (6)–(9) |  | `Grothendieck.Folder78Pinned.page14`, `Grothendieck.Folder78Pinned.isRegular`, `Grothendieck.Folder78Pinned.eq_of_induces` | proved | `page14` (#492): regular, vertex set `S`, group `Γ`; (8) follows from (7), (9) in the plane. |
| 78.20 | 15 | (10) |  | `Grothendieck.Folder78Psi.orbit_iff` | proved | `orbit_iff` (#482), with uniqueness. |
| 78.21 | 16 | Prop 2 | `n ≥ 3` | `Grothendieck.Folder78Pinned.prop2`, `Grothendieck.Folder78Pinned.prop2_converse` | proved | `prop2`, `prop2_converse` (#492). |
| 78.22 | 16–17 | « on verra » |  | `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Polygons.fixed_σ1_iff`, `Grothendieck.Folder78Polygons.existsUnique_centre_iff`, `Grothendieck.Folder78Admissible.admissible_iff`, `Grothendieck.Folder78Admissible.page17` | proved | Admissible `s₀` = `D*_σ`, a torsor under the commutant (#528). |
| 78.23 | 18–19 | Prop 3 | `σ, σ'` reflections, distinct lines | `Grothendieck.Folder78Polygons.existsUnique_centre_iff`, `Grothendieck.Folder78Polygons.fixed_σ0_σ1_iff_fixed_u`, `Grothendieck.Folder78Realisations.IsRegular.unimodular_vertex`, `Grothendieck.Folder78Programme.prop3_centre`, `Grothendieck.Folder78Programme.prop3_parallel`, `Grothendieck.Folder78Programme.prop3_torsor` | proved | For every unimodular realisation (#472): `k*` (homotheties of centre `c`) if `α ≠ 2`, translations `T` if `α = 2`, `D*_σ` a torsor; by computation in coordinates. |
| 78.24 | 20 | Cor 1 |  | — | not formalised | Page writes `□` for `D_n`. |
| 78.25 | 20–21 | Cor 2 |  | — | not formalised | « ((19) disait que c'était une surjection) »: the reference is not found. |
| 78.26 | 22 | Prop 4 (a) | (13) | `Grothendieck.Folder78.zpow_fix_iff`, `Grothendieck.Folder78.zpow_eq_one_iff`, `Grothendieck.Folder78Realisations.IsRealisation.zpow_eq_one_iff` | proved | For every regular realisation, his argument (#455); the data (13) give the triple `σ₁ = φ(σ)`, `σ₀ = φ(uσ)`. |
| 78.27 | 22 | Prop 4 (b) | (13) | — | reading to check | As read, `d = n` is not excluded (and `u^n s₀ = s₀` always); ours notes an unread sign under `ℕ*` (perhaps « `d ≠ n` »), Book IV has none; the facsimile does not decide at our resolution. |
| 78.28 | 22–23 | Prop 4 (c) | (13) | `Grothendieck.Folder78Faithful.prop4c_fails`, `Grothendieck.Folder78Faithful.order_facts` | corrected | As written false (both transcriptions): for the triangle the kernel is `3ℤ`, `d = 3`, `n/d = 1`. |
| 78.29 | 24 | Cor 1 |  | `Grothendieck.Folder78Faithful.reflection_ne_one`, `Grothendieck.Folder78Realisations.IsRealisation.zpow_mul_ne_one` | proved | For every regular realisation (#455), through Prop 4 (a); not his argument (it reverses the circular orders). |
| 78.30 | 24 | Cor 2 |  | `Grothendieck.Folder78Pinned.cor2` | proved | `cor2` (#492). |
| 78.31 | 24 | Scholie |  | — | not formalised | No morphisms of combinatorial polygons in Lean (he notes the gap himself, p. |
| 78.32 | 27 | (15) |  | `Grothendieck.Folder78Polygons.page27_fails`, `Grothendieck.Folder78Polygons.faithful_of_prime_or_four`, `Grothendieck.Folder78Polygons.exists_not_faithful` | corrected | False at `n = 6`: `α = −1`, the triangle traversed twice (and the square twice at `n = 8`). |
| 78.33 | 29–30 | (17)–(22), Prop 5 |  | `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.IsRealisation`, `Grothendieck.Folder78Realisations.prop83`, `Grothendieck.Folder78Programme.homEquiv`, `Grothendieck.Folder78Programme.equivariantEquiv`, `Grothendieck.Folder78Programme.prop5` | proved | `homEquiv`, `equivariantEquiv`, `prop5` (#472): the realisations `(φ_Γ, φ_S)` of `Π₀(∞)` correspond to the triples. |
| 78.34 | 31 | Scholie |  | `Grothendieck.Folder78Faithful.order_facts`, `Grothendieck.Folder78Realisations.IsRegular.unimodular_vertex`, `Grothendieck.Folder78Realisations.IsRegular.card_of_not_unimodular` | proved | Number of vertices = exact order of `u_α` for every finite unimodular regular polygon, `2p` otherwise (#455). |
| 78.35 | 31–32 | Remarque |  | — | not formalised |  |
| 78.36 | 32–33 | NB |  | `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.universal`, `Grothendieck.Folder78Realisations.IsRealisation.rigid` | proved | `α` free (`universal`); rigidity for every realisation (`IsRealisation.rigid`, #455). |
| 78.37 | 33 | Prop 6 a) |  | `Grothendieck.Folder78Polygons.prop6a_fails`, `Grothendieck.Folder78Polygons.transitive_int_iff`, `Grothendieck.Folder78Polygons.transitive_zmod_iff` | corrected | False for `S` infinite: `r = ±1` works. |
| 78.38 | 33 | Prop 6 b) |  | `Grothendieck.Folder78Polygons.prop6b` | proved | His proof is the paragraph marked (c), which is c) in Book IV's labelling. |
| 78.39 | 33 | Prop 6 c) |  | Mathlib: `zpow_mul` | proved | `(u^{r'})^r = u^{rr'}`. |
| 78.40 | 34–35 | Remarque |  | `Grothendieck.Folder78Psi.torsor_of_circular`, `Grothendieck.Folder78Psi.circular_of_torsor`, `Grothendieck.Folder78Psi.polor_free` | proved | `torsor_of_circular`, `circular_of_torsor`, `polor_free` (#482). |
| 78.41 | 35–36 | (26), (27) | `(r, n) = 1` | `Grothendieck.Folder78Psi.IsRegular.psi`, `Grothendieck.Folder78Psi.mem_omega_pow_iff`, `Grothendieck.Folder78Psi.omega_zpow_eq_iff` | proved | `IsRegular.psi`, `mem_omega_pow_iff`, `omega_zpow_eq_iff` (#482). |
| 78.42 | 36–37 | Question |  | — | reading to check | The two transcriptions differ on « non »; Book IV's « isom. |
| 78.43 | 37–39 | étoilage of `D_∞` |  | — | not formalised | Question left open on the page. |
| 78.44 | 40–41 | quasi-polygons |  | — | not formalised | No such category in Lean. |
| 78.45 | 41 | `Aff(S)` |  | — | reading to check | « d'ordre 2n » is true; « d'indice deux » would hold only for `φ(n) = 4`. |
| 78.46 | 42 | « Vérifier » |  | `Grothendieck.Folder78Psi.same_group_iff`, `Grothendieck.Folder78Psi.IsRegular.of_zpowers_eq` | proved | `same_group_iff`, `IsRegular.of_zpowers_eq` (#482); the NB not counted apart. |
| 78.47 | 43 | stabiliser of `S` |  | `Grothendieck.Folder78Polygons.page43_check`, `Grothendieck.Folder78Polygons.page43_strip` | partial | The page excepts `α = ±2`: evidence for `α = 2` (`page43_check`); for `α = −2` his flagged check fails (`page43_strip`), not called false. |
| 78.48 | 43–44 | `Z` from `Aff^±(S)` |  | `Grothendieck.Folder78Psi.le_rotations`, `Grothendieck.Folder78Psi.normalClosure_sr`, `Grothendieck.Folder78Psi.normalClosure_sr_odd`, `Grothendieck.Folder78Psi.normalClosure_sr_even`, `Grothendieck.Folder78Psi.normalClosure_sr_eq_top_iff` | proved | `le_rotations`, `normalClosure_sr*` (#482): as written, with the insertions of the facsimile. |
| 78.49 | 44 | « sauf erreur » |  | — | gap | The case of `Aff(S)` is left (« faire dém… »); the reading completes it. |
| 78.50 | 44–45 | Principe, Prop 7 |  | — | not formalised | As finally written (facsimile, Book IV) 2) asks `σ` to invert `Z` and fix a point of `S`, and the statement is true; *suspect* withdrawn. |
| 78.51 | 45 | Remarque |  | `Grothendieck.Folder78Polygons.page43_check` | partial | An extra symmetry beyond `D_n` exists for the parabola `5`-gon; the full `Aff(S)` not shown. |
| 78.52 | 46–47 | descent, a) | `n ≥ 3` | — | not formalised | Group schemes and torsors over `ℤ[1/n]` are not in Mathlib in this form. |
| 78.53 | 47–48 | b), c) |  | `Grothendieck.Folder78Polygons.orderOf_u_two`, `Grothendieck.Folder78.strip_orderOf`, `Grothendieck.Folder85Factorisation.Psi_four` | partial | Questions. |
| 78.54 | 50 | réalisation fidèle |  | `Grothendieck.Folder78Incidence.phiA_of_phiS`, `Grothendieck.Folder78Incidence.IsFaithful`, `Grothendieck.Folder78Incidence.faithful_spec`, `Grothendieck.Folder78Incidence.page50_digon` | corrected | False for the digon (`page50_digon`, #516); corrected form `faithful_spec` for `n ≥ 3`; `phiA_of_phiS` proved. |
| 78.55 | 51 | metric viewpoint |  | — | not formalised | Classical Euclidean geometry. |
| 78.56 | 52 | choice of definition |  | `Grothendieck.Folder78Pinned.triangle_isRegular`, `Grothendieck.Folder78Pinned.parallelogram_isRegular`, `Grothendieck.Folder78Pinned.IsRegular.map` | partial | Triangles (`α = −1`) and parallelograms (`α = 0`) regular (#492); the metric recovery not in Lean. |
| 78.57 | 55 | Prop |  | `Grothendieck.Folder78Contours.admissible_iff`, `Grothendieck.Folder78ContourCat.Contour`, `Grothendieck.Folder78ContourCat.AdmSet`, `Grothendieck.Folder78ContourCat.functor`, `Grothendieck.Folder78ContourCat.prop55` | proved | Equivalence contours ≃ admissible `𝔊₁`-sets (#501); morphisms of contours chosen, the only ones making `(S, A, R) ↦ R` a functor. |
| 78.58 | 56 | Cor |  | `Grothendieck.Folder78Contours.subgroup_iff`, `Grothendieck.Folder78Contours.stabilizer_eq`, `Grothendieck.Folder78Contours.admissible_Pi` | proved | His proof; stabilisers of admissible `𝔊₁`-sets are the `⟨uⁿ⟩`, `n ≠ 1` (#431). |
| 78.59 | 57 | Cor 2 |  | `Grothendieck.Folder78Contours.cor2`, `Grothendieck.Folder78Contours.existsUnique_iso`, `Grothendieck.Folder78Contours.stabilizer_normal` | proved | `φ ↦ φ(r)` bijective; regular homogeneous spaces (#431). |
| 78.60 | 58 | Cor 3 |  | `Grothendieck.Folder78Contours.cor3` | proved | `Π ≅ Π_n` by a unique isomorphism fixing a flag (#431). |
| 78.61 | 58 | Cor 4 |  | `Grothendieck.Folder78Contours.autEquiv`, `Grothendieck.Folder78Contours.cor4` | proved | `Aut(Π_n) ≃* D_n` canonically, `Aut(Π) ≃* D_n` (#441). |
| 78.62 | 59–60 | § 6 orientations |  | `Grothendieck.Folder78Contours.orientation_iff`, `Grothendieck.Folder78Contours.orientation_ne`, `Grothendieck.Folder78Contours.IsOrientation.eq` | proved | The two orientations are the rotation orbits (#431); form b) not stated. |
| 78.63 | 60–61 | Prop (7.) | `3 ≤ n ≤ ∞` | `Grothendieck.Folder78Contours.prop7_sign`, `Grothendieck.Folder78Contours.prop7_a`, `Grothendieck.Folder78Contours.prop7_b_flags`, `Grothendieck.Folder78Contours.prop7_b`, `Grothendieck.Folder78Contours.prop7_c`, `Grothendieck.Folder78Triples.Poly`, `Grothendieck.Folder78Triples.Triple`, `Grothendieck.Folder78Triples.functor`, `Grothendieck.Folder78Triples.prop7_d` | proved | `G⁺ = autPlus`, the kernel of the action of `G = Aut(Π)` on the orientations (#441). The elements of `G⁻` exchange the two orientations and `G⁻` is not empty (`prop7_sign`). a) `G⁺` is cyclic of order `n` (`Nat.card = 0` for `n = ∞`), and the elements of `G⁻` have order 2 and invert `G⁺` (`prop7_a`). b) `R` is a `G`-torsor (`prop7_b_flags`), and `S = R/σ₁`, `A = R/σ₀` are `G⁺`-torsors (`prop7_b`). c) `u_ω` exists and is unique, `u_{-ω} = u_ω⁻¹`, `u_ω` generates `G⁺`, and `u_ω ≠ u_{-ω}` for `n ≥ 3` (`prop7_c`). d) the equivalence with triples (#509). The Exercise of p. 61 is not done (not counted). |
| 78.64 | 62–63 | normal form |  | `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.page62_alpha`, `Grothendieck.Folder78Normal.page62_barycentre` | proved | `u = diag(ζ, ζ⁻¹)`, `s_i = (ζ^i, ζ^{−i})`, centre = barycentre = origin (#523). |
| 78.65 | 64–65 | Proposition | alg. closed, `p ∤ n`, `3 ≤ n < ∞` | `Grothendieck.Folder78Classification.page64`, `Grothendieck.Folder78Orders.page65_b`, `Grothendieck.Folder78Orders.pairEquiv`, `Grothendieck.Folder78Normal.page62` | proved | a) `page64` (#530); b) `page65_b`, `pairEquiv` with `iso_iff` (#531); c) `page62` (#523). |
| 78.66 | 65 | invariant forms |  | `Grothendieck.Folder78Invariants.rot_eq_self_iff` | proved | Over a field, `ζ` a primitive `n`-th root of unity (#419): `F ∘ u = F` iff `n ∣ β − α` for every monomial `x^α y^β` of `F`. That `σ`-invariance is symmetry is immediate and not stated apart. |
| 78.67 | 66 | basis | `n ≥ 1` | `Grothendieck.Folder78Polygons.page66_fails` | refuted | `xy` is invariant and not in their span: the `(xy)^a` are missing (both transcriptions). |
| 78.68 | 66 | invariant ring |  | `Grothendieck.Folder78Invariants.invariants_eq_adjoin` | proved | Over a field, `ζ` a primitive `n`-th root of unity, every `n ≥ 1` (#423): `F` is invariant under `u` and `σ` iff it lies in the subalgebra generated by `xy` and `xⁿ + yⁿ`; his argument, `(xⁿ)^i + (yⁿ)^i` a polynomial in `xⁿ + yⁿ` and `(xy)ⁿ` (`pow_add_pow_mem`). |
| 78.69 | 66–67 | NB |  | — | not formalised | Over a ring with a given `ζ` one needs the `ζ^d − 1` non-zero-divisors; the group-scheme form `μ_n ⋊ ℤ/2` avoids it (reading). |
| 78.70 | 67 | Corollaire | `n ≥ 3` | `Grothendieck.Folder78Invariants.corollaire`, `Grothendieck.Folder78Invariants.circumscribed` | proved | For `n ≥ 3`, over a field, `ζ` a primitive `n`-th root of unity (#419): a polynomial of total degree ≤ 2 invariant under `u` and `σ` is `axy + b` (`corollaire`; invariance under `u` alone already forces it), and those vanishing at every vertex `(ζ^i, ζ^{−i})` are the multiples of `xy − 1` (`circumscribed`). Follows from the eigenvalues `ζ^{±1}`, `ζ^{±2} ≠ 1`; the margin's `n ≥ 5` is not needed for this statement. |
| 78.71 | 67–68 | `q₀` |  | `Grothendieck.Folder78Cyclotomic.zeta_sub_one_mul`, `Grothendieck.Folder78Complements.page67` | proved | `q₀`, unique, side `2 − α`, non-degenerate for `α² ≠ 4` (#521). |
| 78.72 | 69–70 | Remarque |  | — | not formalised |  |
| 78.73 | 71–73 | semi-invariants |  | `Grothendieck.Folder78Invariants.eigen_injective`, `Grothendieck.Folder78Invariants.four_quasi`, `Grothendieck.Folder78Invariants.rot_eq_self_iff_mem_adjoin` | partial | In degree ≤ 2 (#419): for `n ≥ 5` the eigenvalues `ζ^{−2}, …, ζ²` of `u` are distinct (`eigen_injective`); for `n = 4`, `u` and `σ` change the sign of `x² − y²`, which vanishes at the vertices `(i^m, i^{−m})` (`four_quasi`); the invariants for `n = 3` and `n ≥ 5` are 78.70. The ring `k[x, y]^{G⁺} = k[xy, xⁿ, yⁿ]` (`rot_eq_self_iff_mem_adjoin`, #423). Not formalised: the relation `UV = Wⁿ` as a presentation, the components `⟨x^d, y^{n−d}⟩`, and `x² + y²` for `n = 4`. |
| 78.74 | 74–76 | programme |  | `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.iso_iff`, `Grothendieck.Folder78Realisations.IsRealisation.rigid`, `Grothendieck.Folder78Programme.piMap_quotient`, `Grothendieck.Folder78Programme.vert_periodic_iff` | proved | Uniquely isomorphic iff same type (#455); `Π_n` a quotient of `Π_m`, factorisation iff `uⁿ = 1` (#472). |
| 78.75 | 77–78 | (2), (3), (8) |  | `Grothendieck.Folder78Programme.homEquiv`, `Grothendieck.Folder78Programme.vertex_passes_iff`, `Grothendieck.Folder78Programme.side_passes_iff` | proved | `homEquiv`, `vertex_passes_iff`, `side_passes_iff` (#472). |
| 78.76 | 79 | Lemme |  | `Grothendieck.Folder78Programme.lemma79`, `Grothendieck.Folder78Programme.side_eq_line` | proved | His proof (#472); the page writes « affinement indépendants » for « engendrent ». |
| 78.77 | 80 | Proposition |  | `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.IsRealisation`, `Grothendieck.Folder78Realisations.prop83`, `Grothendieck.Folder78Programme.prop80`, `Grothendieck.Folder78Programme.side_eq` | proved | `prop80`, `side_eq` (#472): the data `(φ_G, φ_S, φ_A)` ↔ the triples. |
| 78.78 | 82 | Ex. | `ζ ≠ ±1` | `Grothendieck.Folder78Polygons.four_consecutive` | proved | Each coordinate is the identity of p. |
| 78.79 | 82–84 | Proposition (i)–(v) | (22) | `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.four_vertices` | proved | (iii′) is written as (iii) on the page. |
| 78.80 | 83 | (17)–(22) |  | `Grothendieck.Folder78Polygons.σ0_sq_iff` | proved | Page 81 writes `s₂ = (0, 1)` for `s₋₁` (both transcriptions). |
| 78.81 | 83 | Proposition |  | `Grothendieck.Folder78Polygons.σ0_sq_iff`, `Grothendieck.Folder78.affine_eq_of_frame`, `Grothendieck.Folder78Realisations.prop83`, `Grothendieck.Folder78Realisations.iso_iff`, `Grothendieck.Folder78Realisations.universal`, `Grothendieck.Folder78Realisations.IsRealisation.frameEquiv_conj` | proved | `prop83`, `iso_iff`, `universal` (#455): one-to-one on isomorphism classes. |
| 78.82 | 84–85 | cas impropre |  | `Grothendieck.Folder78.ui`, `Grothendieck.Folder78.imp_zpow_apply`, `Grothendieck.Folder78.imp_orderOf`, `Grothendieck.Folder78.imp_vertex_eq_iff`, `Grothendieck.Folder78.imp_noncollinear`, `Grothendieck.Folder78.imp_linPart_det`, `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Polygons.imp_side_incidence` | proved | Uniqueness: (v) forces `α = 0`, `β = −2`. |
| 78.83 | 85 | Scholie |  | `Grothendieck.Folder78Polygons.σ0_sq_iff` | proved | `β = 0` satisfies (22) for every `α`. |
| 78.84 | 86 | (27) |  | `Grothendieck.Folder78Polygons.fixed_σ0_iff`, `Grothendieck.Folder78Polygons.σ0_char_two`, `Grothendieck.Folder78Polygons.fixed_σ0_char_two` | proved |  |
| 78.85 | 86 | (28) |  | `Grothendieck.Folder78Polygons.fixed_σ1_iff` | proved |  |
| 78.86 | 86–87 | (iv‴), (iv⁗), NB |  | `Grothendieck.Folder78Polygons.prop82`, `Grothendieck.Folder78Complements.page86` | proved | `σ₀ᵥ` a reflection `≠ id` (proper, except `2 = 0`, `α = 0`), `−id` (improper) (#521). |
| 78.87 | 87 | (29) |  | `Grothendieck.Folder78Polygons.fixed_σ0_σ1_iff_fixed_u`, `Grothendieck.Folder78Polygons.fixed_u_iff`, `Grothendieck.Folder78Polygons.existsUnique_centre_iff` | proved |  |
| 78.88 | 87–88 | (30) |  | `Grothendieck.Folder78.linPart_det`, `Grothendieck.Folder78Polygons.linPart_trace` | proved | The characteristic polynomial of a 2 × 2 matrix is `X² − Tr X + det`. |
| 78.89 | 89 | « seuls cas nouveaux » |  | — | not formalised |  |
| 78.90 | 90–91 | cas I |  | `Grothendieck.Alderliefste2612_00011.pow_u_eq_one_iff`, `Grothendieck.Folder78Complements.page67`, `Grothendieck.Folder78Normal.page62`, `Grothendieck.Folder78Normal.orderOf_not_dvd_char` | proved | Type `Π_ζ` (#523), invariant form (#521), order (Literature), prime to `p` (#523). |
| 78.91 | 94–95 | cas II |  | `Grothendieck.Folder78.strip_vertex`, `Grothendieck.Folder78.strip_zpow_eq_one_iff`, `Grothendieck.Folder78.strip_F_eq_zero_iff`, `Grothendieck.Folder78.strip_orderOf`, `Grothendieck.Folder78.strip_vertex_eq_iff`, `Grothendieck.Folder78.strip_noncollinear`, `Grothendieck.Folder78.linPart_det` | proved | The signs of p. |
| 78.92 | 95 | car. 2 |  | `Grothendieck.Folder78Polygons.orderOf_u_two_char_two`, `Grothendieck.Folder78Polygons.existsUnique_centre_iff` | proved |  |
| 78.93 | 95 | cas III |  | `Grothendieck.Folder78Polygons.orderOf_u_two`, `Grothendieck.Folder78Polygons.orderOf_u_two_char_two`, `Grothendieck.Folder78Polygons.u_two_zpow_eq_one_iff_charZero` | proved | Through `F_n(2)`; the nilpotent `w` is not in Lean. |
| 78.94 | 96–97 | § 6 |  | `Grothendieck.Folder78.conic_invariant`, `Grothendieck.Folder78Complements.page96`, `Grothendieck.Folder78Complements.page96_char` | proved | The invariants of degree ≤ 2 are `a f_α + b`, any ring (#521). |
| 78.95 | 97 | margin |  | `Grothendieck.Folder78Polygons.page97_fails` | refuted | False at `α = −1` (the triangle): the circle `f₀ = 0` also passes through it. |
| 78.96 | 97–98 | § 7 |  | `Grothendieck.Folder78Faithful.disc_f0`, `Grothendieck.Folder78Faithful.f0_factor` | proved |  |
| 78.97 | 98–99 | § 8 | char ≠ 2 | `Grothendieck.Folder78Faithful.disc_f`, `Grothendieck.Folder78Faithful.two_fα_eq`, `Grothendieck.Folder78.strip_conic` | proved | The page does not treat characteristic 2 apart. |
| 78.98 | 100 | § 9 |  | `Grothendieck.Folder78Polygons.parabola`, `Grothendieck.Folder78Polygons.parabola_u`, `Grothendieck.Folder78Polygons.parabola_vertex` | proved | The vertices `(m, m²)` are the reading's (`parabola_vertex`). |
| 78.99 | 101–103 | Proposition (1st version) |  | — | not formalised | The singular conic `α = −2` is treated only on p. |
| 78.100 | 104–105 | Proposition (« ancienne ») |  | `Grothendieck.Folder78Faithful.order_facts` | partial | b) ⟺ d) in the universal coordinates (vertices distinct ⟺ order); a) needs the conic, not in Lean. |
| 78.101 | 105 | Corollaire |  | `Grothendieck.Folder78.zpow_fix_iff`, `Grothendieck.Folder78.zpow_eq_one_iff` | partial | Universal realisation. |
| 78.102 | 106 | Corollaire | `3 ≤ N ≤ ∞` | `Grothendieck.Folder78Faithful.order_facts` | partial | Vertices and order in Lean; quotients `Π_(n)` are not (« le plus grand » corrected to « le plus petit » on the page). |
| 78.103 | 109 | `F_n` |  | `Grothendieck.Folder78.F`, `Grothendieck.Folder78.F_even_closed`, `Grothendieck.Folder78.F_odd_closed`, `Grothendieck.Folder78.F_zero`, `Grothendieck.Folder78.F_neg`, `Grothendieck.Folder78.isCoprime_F` | proved | The sign of `F_{−n} = −F_n` is faint on the page. |
| 78.104 | 109 | Prop. |  | `Grothendieck.Folder78.F_identity` | proved | Via Cassini's identity for Chebyshev polynomials; his proof by `(T − 1)(T² − 1)T^{n−1}` and a second by roots (p. |
| 78.105 | 111 | sommets |  | `Grothendieck.Folder78.vertex`, `Grothendieck.Folder78.u_zpow_apply` | proved |  |
| 78.106 | 111 | matrix of `u^n` |  | `Grothendieck.Folder78.u_zpow_apply` | reading to check | Indices overwritten and doubtful; the struck first version `(F_nF_{n+1}, F_{n−1}F_n)` is the right one (Lean). |
| 78.107 | 112 | Théorème |  | `Grothendieck.Folder78.zpow_eq_one_iff`, `Grothendieck.Folder78.vertex_eq_iff`, `Grothendieck.Folder78.zpow_fix_iff` | proved | His proof by Bézout; « `F_n(α) = 1`, cqfd » for `= 0`. |
| 78.108 | 113 | Bézout |  | `Grothendieck.Folder78.page_A_four_fails`, `Grothendieck.Folder78.F_bezout` | corrected | Fails at `n = 4`; `A_n = F_{n−2} − UF_n`. |
| 78.109 | 114 | `Φ_n` |  | Mathlib: `Polynomial.cyclotomic.monic`, `Polynomial.natDegree_cyclotomic`, `Polynomial.prod_cyclotomic_eq_X_pow_sub_one`, `Polynomial.isRoot_cyclotomic_iff` | proved |  |
| 78.110 | 114 | `Ψ_n` | `p ∤ n`, `n ≥ 3` | `Grothendieck.Folder85Factorisation.compAddInv_Psi`, `Grothendieck.Folder78Orders.page114`, `Grothendieck.Folder78Orders.page114_alpha` | proved | Order `n` ⟺ `ξ` primitive ⟺ `Φ_n(ξ) = 0` ⟺ `Ψ_n(α) = 0`, `n` invertible (#531). |
| 78.111 | 114–115 | `k'_n` |  | `Grothendieck.Alderliefste2612_00011.homEquiv`, `Grothendieck.Alderliefste2612_00011.homEquivPn`, `Grothendieck.Alderliefste2612_00011.mem_Pn_of`, `Grothendieck.Alderliefste2612_00011.mem_Pn_iff` | partial | The representing-ring statement is proved in Literature with the paper's `N_n` (reduced rings); « anneau modulaire » is not defined on the page. |
| 78.112 | 115 | `n = p` | `p` odd prime | `Grothendieck.Folder85Factorisation.Psi_prime_eq_F`, `Grothendieck.Folder78Polygons.faithful_of_prime_or_four` | partial | Faithfulness and `Ψ_p = F_p` in Lean; the modular ring without inverting `p` is not. |
| 78.113 | 116 | `n = 2p` | `p` odd prime | `Grothendieck.Folder78Cyclotomic.Phi_two_mul_prime`, `Grothendieck.Folder78Cyclotomic.Psi_two_mul`, `Grothendieck.Alderliefste2612_00011.Psi_two_mul_mod_p`, `Grothendieck.Folder78Reductions.Psi_separable` | partial | Identities and reduction mod `p` in Lean; `k'_{2p}` not defined. |
| 78.114 | 116 | `n = 4` |  | `Grothendieck.Folder85Factorisation.Psi_four`, `Grothendieck.Folder78.zpow_eq_one_iff` | partial | `u_α⁴ = id ⟺ α = 0` over any ring follows from `F₄ = U`; realisations over rings are not defined in Lean. |
| 78.115 | 117 | Proposition |  | `Grothendieck.Folder78Cyclotomic.Phi_mod_p` | proved | His induction on `r + n'` (formula (2) corrected in place to a tautology); Lean through Mathlib's `cyclotomic_mul_prime_pow_eq`. |
| 78.116 | 118–119 | Corollaire |  | `Grothendieck.Folder78Cyclotomic.page118_fails`, `Grothendieck.Folder78Cyclotomic.orderOf_u_map`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_two_lt`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_one`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_two`, `Grothendieck.Alderliefste2612_00011.orderOf_u_of_one_char_two`, `Grothendieck.Folder78Polygons.orderOf_u_two`, `Grothendieck.Folder78Polygons.orderOf_u_two_char_two`, `Grothendieck.Folder78.strip_orderOf` | corrected | False for `p = 2`, `n' = 1`: order `4` (the square, his own p. |
| 78.117 | 120 | table |  | `Grothendieck.Folder78Table.totient_table`, `Grothendieck.Folder78Table.totient_primePow`, `Grothendieck.Folder78Table.alpha_table`, `Grothendieck.Folder78Reductions.page120_not_constructible` | proved | Finite computations (#498); the cubics not constructible (#519). |
| 78.118 | 122 | `Φ_n`, `Ψ_n` (his `F_n`) |  | `Grothendieck.Folder85Factorisation.compAddInv_Psi`, `Grothendieck.Folder85Factorisation.two_mul_natDegree_Psi`, `Grothendieck.Folder85Factorisation.Psi_four`, `Grothendieck.Folder85Factorisation.Psi_prime_eq_F`, `Grothendieck.Folder78Reductions.table122` | proved | The page calls `F_n` what pp. 114–120 call `Ψ_n`; the whole table in Lean (#519). |
| 78.119 | 122 | `Ψ_p` | `p = 2p' + 1` prime | `Grothendieck.Folder78Cyclotomic.Psi_prime_eq_sum` | proved |  |
| 78.120 | 122 | `Uⁿ` | `n ≥ 1` | `Grothendieck.Folder78Cyclotomic.X_pow_eq_sum` | proved | Right as written because `S₀ = 1` (the transcription's note asking for `½C(n, n/2)` is wrong). Proved over `ℤ` (#419), `S₀ = 1`, `S_j` the rescaled Chebyshev polynomials for `j ≥ 1`; it holds for `n = 0` too. |
| 78.121 | 123 | `Ψ_{2p}` |  | `Grothendieck.Folder78Cyclotomic.Phi_two_mul_prime`, `Grothendieck.Folder78Cyclotomic.Psi_two_mul`, `Grothendieck.Folder78Cyclotomic.Psi_two_mul_eq_sum` | proved | The letter before `(−T)` reads `Φ_p` where the formula needs `Ψ_p` (ours); Book IV the same. Proved for `p = 2p' + 1` an odd prime (#419): `Φ_{2p} = Σ_{i<p} (−T)^i`, `Ψ_{2p}(T) = (−1)^{p'}Ψ_p(−T)` and the sum in the `S_j`. |
| 78.122 | 123 | `Φ_n` mod `p` |  | `Grothendieck.Folder78Cyclotomic.Phi_mod_p` | proved | The page writes `(n, n') = 1` for `(p, n') = 1`. |
| 78.123 | 123–124 | `Ψ_n` mod `p` | `n ≥ 3` | `Grothendieck.Folder78Reductions.Psi_mod_prime_pow`, `Grothendieck.Folder78Reductions.Psi_prime_pow_mod`, `Grothendieck.Folder78Reductions.Psi_two_mul_prime_pow_mod` | proved | Every `r ≥ 1` (#519); Literature has `r = 1`. |
| 78.124 | 124 | « en particulier » | `p` odd prime | `Grothendieck.Folder78Cyclotomic.page124_fails`, `Grothendieck.Alderliefste2612_00011.Psi_mod_p`, `Grothendieck.Alderliefste2612_00011.Psi_two_mul_mod_p` | corrected | False at `p = 3`; the general formula of the same page gives `T ∓ 2`. |
| 78.125 | 125 | `A_p`, `B_p` normal |  | `Grothendieck.Folder78Normality.page125`, `Grothendieck.Folder78Normality.An_equiv_ringOfIntegers` | proved | `A_n`, `B_n` integrally closed domains for every `n ≥ 3` (#533). |
| 78.126 | 125 | ramification |  | `Grothendieck.Folder78Cyclotomic.Phi_mod_p`, `Grothendieck.Folder78Reductions.page125_etale` | proved | Separable outside `p`, one root mod `p` (#519). |
| 78.127 | 125 | `(ζ − 1)^{p−1} = pε` |  | Mathlib: `IsCyclotomicExtension.Rat.associated_zeta_sub_one_pow_prime`, `Polynomial.eval_one_cyclotomic_prime`, `IsPrimitiveRoot.zeta_sub_one_prime'` | proved | « totalement ramifié » is the reading's word. |
| 78.128 | 125–127 | `2 − α` |  | `Grothendieck.Folder78Cyclotomic.zeta_sub_one_mul` | proved | The question whether `B[T]/(T² − αT + 1) → A` is an isomorphism is answered on p. |
| 78.129 | 126–127 | `B_{p^r}` | `p^r ≠ 2` | `Grothendieck.Folder78Ramification.page126`, `Grothendieck.Folder78Ramification.page127`, `Grothendieck.Folder78Normality.page125` | proved | `(α − 2)^{φ'} = pε'`, `ε'` a unit, `|N(α − 2)| = p`, `Ψ_{p^r}(2) = Φ_{p^r}(1) = p` (#535); normal (#533). |
| 78.130 | 127 | « `F_p(2) = p` ? » | `p` odd prime | `Grothendieck.Folder78Cyclotomic.Psi_prime_eval_two`, `Grothendieck.Folder78Cyclotomic.Psi_seven_eval_two` | proved | Yes. |
| 78.131 | 128 | `A_{n'} ⊗ A_{n''}` |  | — | gap | A tensor product of normal rings need not be normal; it is here because the ramification is disjoint, which the page does not say (perhaps p. |
| 78.132 | 128 | `A` over `B` |  | `Grothendieck.Folder78Cyclotomic.exists_eq_ofU_add_T_mul`, `Grothendieck.Folder78Cyclotomic.eq_zero_of_ofU_add_T_mul`, `Grothendieck.Folder78Cyclotomic.invert_eq_self_iff`, `Grothendieck.Folder78Cyclotomic.exists_eq_iota_add`, `Grothendieck.Folder78Cyclotomic.eq_zero_of_iota_add`, `Grothendieck.Folder78Cyclotomic.iota_injective`, `Grothendieck.Folder78Conjugation.page128_fixed` | proved | His proof (apply `σ`; `B_n` torsion-free). In Lean (#419), with `B = ℤ[U] → A`, `U ↦ T + T⁻¹`: every element of `A` is `F(U) + TG(U)` (`exists_eq_ofU_add_T_mul`), uniquely (`eq_zero_of_ofU_add_T_mul`, his proof by `σ`), and `A^σ = B` (`invert_eq_self_iff`). The quotients, with `A_n = ℤ[T]/Φ_n`, `B_n = ℤ[U]/Ψ_n` and `B_n → A_n`, `U ↦ ξ + ξ⁻¹` (#423): `A_n = B_n + B_nξ` (`exists_eq_iota_add`), the sum is direct and `B_n ⊂ A_n` for `n ≥ 3` (`eq_zero_of_iota_add`, `iota_injective`, through `A_n ⊂ ℂ` rather than `σ`). `B_n = A_n^σ` (#525): `sigmaA`, `ξ_n ↦ ξ_n⁻¹`, is complex conjugation on `A_n ⊂ ℂ`, and its fixed points are `B_n` for `n ≥ 3` (`page128_fixed`). |
| 78.133 | 129 | question |  | — | not formalised | The argument stops; no étale fundamental group in Mathlib. |

## 5. Divergences and doubts

1. **What Lean proves, and where.** Everything is stated in the universal coordinates of
   pp. 81–100 (`u_α`, `s_n`), over any commutative ring where the page allows it, over a field
   where it needs division. The reduction of an arbitrary regular polygon to these coordinates
   (the Proposition of p. 83, with Prop. 5 of p. 30 and the Proposition of p. 80) is not in Lean;
   rows that need it are *partial*. The counterexamples carry the page they answer
   (`page7_neg_one` « 78, 7 », …), the corrected forms carry no attribute when they are not on
   the page (`faithful_of_prime_or_four`, `exists_not_faithful`, `transitive_int_iff`,
   `transitive_zmod_iff`) and « 78, 23 » for `order_facts`, which is his proof's statement.
2. **False on the page** (both transcriptions; see [errata.md](errata.md)): the classification
   of p. 7 (class of `−1`); Prop. 4 (c), p. 22; the test « `3 ≤ d ≤ [n/3]` », p. 27; Prop. 6 a),
   p. 33 (infinite polygons); the basis of p. 66; the margin of p. 97 (`α ≠ 0, 1`); `A_n` of
   p. 113; the Corollary of pp. 118–119 for `p = 2`; `(T ∓ 1)^{p'}` of p. 124. Each is refuted
   in Lean and, except p. 7 and p. 66 and p. 97, corrected. All are slips of statement in an
   argument that is right: the proofs on the page, or the same page, give the correct form.
3. **Not called false although doubtful.** P. 43 (stabiliser of `S`): the page excepts
   `α = ±2`, where it finds `Aff(S, Z)`, and his margin says « vérifier ! »; `page43_check` is
   evidence for `α = 2`, and for `α = −2` the check fails (`page43_strip`: the stabiliser is
   larger than `Aff(S, Z)`); p. 22, Prop. 4 (b): a sign under `ℕ*` is unread (perhaps
   « `d ≠ n` »); p. 41: « d'indice deux » (ours) against « d'ordre 2n » (Book IV, true, and the
   facsimile leans to it); pp. 36–37: « non isom. » (ours) / « isom. » (Book IV); p. 111: the kept
   version of the matrix of `uⁿ`. Two places were settled on the facsimile by the review: p. 44,
   the normal closure of a reflection (« égal à G si n impair » inserted, 78.48 right as
   written), and Prop. 7 of pp. 44–45 (78.50), once *suspect* on our reading, true as finally
   written: the struck line is « laisse invariant un pt de S », and the kept clause makes `σ`
   invert `Z` and fix a point of `S`.
4. **His own corrections, kept.** P. 3 « sauf » (checked on the facsimile by a reader, #35);
   p. 106 « le plus grand » corrected to « le plus petit »; p. 118 `n ≥ 3` corrected to `n ≥ 1`;
   p. 123's exponent `φ(p^r)` corrected on p. 124 to `φ(p^r)/2`; p. 117 formula (2) corrected in
   place to a tautology.
5. **Sources used for the Lean.** His argument first: pp. 7, 9, 82–100, 109–113, 117 and 127 are
   formalised along the page. Where the order of `u_α` in characteristic `p` is needed for a
   general `n` (78.65, 78.90, 78.110–78.111, 78.116, 78.123–78.124), the register cites Literature
   checks of hexagon:2612.00011 v3 (AI-produced, checked by no person, by its own statement), which
   follow the paper's route, not his; they are cited as checks, not as sources for what he states.
   The literature named in the reading for affinely regular polygons (Korchmáros–Szőnyi 2008 for
   the parabola `p`-gon) was read for the edition's findings `78-strip-2p-gon` and
   `78-parabola-p-gon`; nothing else is cited here, and the reading's other references (Lehmer
   1933, Bachmann–Schmidt) are unchecked.
6. **Findings of the edition.** `78-closure-criterion-over-rings` (78.107, proved),
   `78-strip-2p-gon` (78.3, 78.82, 78.91: existence proved, the uniqueness of p. 3 not),
   `78-parabola-p-gon` (78.93, 78.98: proved; the `p` rational points of the parabola are the
   reading's, `parabola_vertex`).
