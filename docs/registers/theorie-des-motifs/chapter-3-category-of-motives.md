# Chapter 3 — The category of motives, weights and levels (folder 12)

Handwritten notes, a typescript of his and some typed leaves, undated (the versos of pp. 116 and
118 carry dates of March 1968, which date the paper, not the folder), folder 12 (167 pages).
Lean: `Grothendieck/AlgebraicGeometry/Folder12ImmersionLevel.lean` (pp. 115, 117, 119),
`Folder12Weights.lean` (pp. 2, 14–16, 36–39, 50, 72, 89–90) and `Folder12Forms.lean` (pp. 6, 55, 68,
143–164). Issue #235, steps 0, 1 and 9 (GAP #303); answers to the review (GAP #307).
[Back to the register](README.md).

## 1. What the chapter does

The folder writes the theory of motives three times, at three altitudes, and keeps the dossiers
it spawned. (I) *Esquisse d'une théorie des motifs* (pp. 1–18, his §§ 1–14, no § 11): pure
motives over a field, the Tannakian formalism, the motivic Galois group, `π_1`, Frobenius, the
Hodge cocharacters, the Mumford–Tate group, the Hodge conjecture as `G = G_0`. (II) The plan
« Motifs » in 19 points (p. 20), carried out for motives over an arbitrary base (pp. 22–94):
operations, `ℓ`-adic realisation, Tate twists, independence of `ℓ`, weight and level filtrations,
Grothendieck rings, coniveau, the motivic Euler characteristic and birational invariants,
Galois characterisations, absolute cohomology and duality, rational points of abelian varieties
and Birch–Swinnerton-Dyer, positive forms, `L`-functions. Points 1–18 are treated; point 19 is
never written. (III) « Poids et niveaux » (pp. 95–136): weights and levels of the `ℓ`-adic
cohomology of arbitrary varieties, admissible `ℓ`-adic sheaves (Lemmes, Propositions,
Théorème 5.1), the case of an immersion; then smooth motives over a base (pp. 138–141) and the
abstract construction of a category of motives from correspondences: pseudo-abelian envelope,
grading, Tate object, level, duals, involutions, positive forms (pp. 142–166).

Almost everything in (I) and (II) is written « on veut que »: a list of requirements on a theory
that did not exist. Each such statement is a *conjecture* here, named. What is a theorem today is
said, with the reference; where a statement reduces to linear algebra or to the bookkeeping of
weights and levels, that core is proved in Lean (step 9) and the row says what is left. Part
(III) is mostly about `ℓ`-adic sheaves: the statements are theorems now (Deligne, Weil II and
Hodge III) and are *not formalised*, Mathlib having no étale cohomology. The abstract
construction of pp. 143–166 is category theory and linear algebra, within reach now.

Mathlib has: abelian, monoidal, rigid and braided categories; the Karoubi envelope
(`CategoryTheory.Idempotents.Karoubi`) and its universal property for idempotent complete
targets; semisimple rings and modules; Tannaka reconstruction for finite groups
(`RepresentationTheory/Tannaka.lean`) and Galois categories with fibre functors
(`CategoryTheory/Galois`); bilinear forms, adjoints, traces, characteristic polynomials;
quaternion algebras. It has no algebraic cycles, no Weil cohomology, no étale cohomology or
`ℓ`-adic sheaves, no Tannakian categories over a field of characteristic `0` with affine group
schemes, no reductive groups, no motivic cohomology.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `𝓜^+(k)`, `𝓜(k)` (p. 1) | effective motives, motives (pure, homological or numerical) | — |
| `𝓜^+(X)`, `𝓜(X)` (p. 22) | mixed motives over a base, effective and not | — |
| `ℚ(-1)` « anti-Tate », `ℚ(n)`, `M(n)` (pp. 1, 25) | Lefschetz motive, Tate twists; `ℚ(-1)` of weight `2` | — |
| `T_ℓ`, `T^ℓ`, `T_B`, `T_DR`, `T_Hdg` (pp. 1, 24) | realisations | — |
| niveau, type dimensionnel `D_i` (pp. 2, 34, 154) | level (coniveau of the motive) | `lv` in `Grothendieck.Folder12.PageBounds` |
| poids `𝓜^{+i}` (p. 30) | weight filtration | `wt` in `PageBounds` |
| `M^+(X)`, `M(X)`, `Σ^+(X)`, `ξ`, `σ_i(X)` (pp. 35–40) | Grothendieck rings on the simple twisted-constant motives, the Lefschetz class, the primitive classes | — |
| `L(K)`, `σ : L(K) → M^+(K)` (p. 42) | Grothendieck ring of varieties, motivic Euler characteristic | — |
| `γ_j(X)`, `\underline{γ}^i(X)` (pp. 44–47) | birational invariants (bipure components) | — |
| `G`, `y`, `i_1`, `i_2`, `ε` (pp. 5, 14–15) | motivic Galois group, weight cocharacter, Hodge cocharacters, Tate character | — |
| `RΓ_X`, `H^i(X, M)`, `Ext^i(X; M, N)` (p. 59) | absolute (motivic) cohomology | — |
| spécial de poids `i`, effectivement admissible (pp. 110–113) | `ℓ`-adic sheaves « of geometric origin » | — |
| `𝓜^#` (p. 143) | Karoubi (pseudo-abelian) envelope | — |
| `Φ_X`, `Ψ_M` (pp. 158–166) | systems of positive forms (polarisations) | — |

Conventions, as in the modern reading: `ℚ(-1)` is effective of weight `2` everywhere,
`M(n) = M ⊗ ℚ(n)`; on pp. 143–166 the Tate object is `Λ(-1)` of degree `p` (`p = 2` in geometry).
Page numbers are the archive's; his own pagination of pp. 1–18 is one less from p. 11 on.

## 3. Results, in the order of the pages

*Pages without his statements (not in the count).* Blank or absent: 10, 19, 102, 109, 123.
Typescripts by others, EGA galleys, a Bourbaki exposé, versos: 21, 60, 65, 67, 69, 71, 80, 82, 84,
125–137 (odd), 159, 161, 163, 165, 167. Personal or printed versos: 116, 118. Covers in his hand
(their words are headings): 95, 138, 142. Page 14's § 14 « Structure de positivité » is a title
only. Page 20 is the plan, a table of contents. Pages 96–97 (typed introduction), 98 (plan of the
paper), 99 and 101 (typed English leaves on cycle classes, author not named), and 120, 122 (two
typed leaves of a report on Deligne's work) state a programme or report others' results; they are
listed in § 5, not counted.

### I. Esquisse d'une théorie des motifs (pp. 1–18)

**12.1 — Effective motives over a field (p. 1, §§ 2–3).** `𝓜^+(k)` is a semisimple abelian
`⊗`-category, graded, with faithful multiplicative realisations `T_DR`, `T_Hdg`, `T_B`, `T^ℓ`, and
the `h^i(X)`.
**Lean:** none. Status: *conjecture* (Grothendieck's standard conjectures). Semisimplicity holds
unconditionally for numerical motives (Jannsen, Invent. Math. 107, 1992); faithfulness of the
realisations on them is the standard conjecture D.

**12.2 — `𝓜^{+1}(k)° ≃ Isab(k)` (p. 1, § 4).** Motives of weight `1` are abelian varieties up to
isogeny, `X ↦ Pic^{00}_X`, `A ↦ h^1(Â)`.
**Lean:** none. Status: *reading to check*. With the page's two formulas the functor is covariant;
both transcriptions read the exponent `°`. The equivalence itself is classical for the `h^1` of
curves and abelian varieties.

**12.3 — Base change between algebraically closed fields (p. 1).** For `k → k'` an extension of
algebraically closed fields, `𝓜^e(k) → 𝓜^e(k')` is fully faithful.
**Lean:** none. Status: *conjecture* (existence of the category; standard conjectures).

**12.4 — Universal property of `𝓜(k)` (p. 1, § 5).** `⊗`-functors `𝓜(k) → 𝓒` correspond to
functors `T : 𝒱(k)° → 𝓒` satisfying Künneth with `T(ℚ(-1))` invertible; they commute with internal
`Hom` automatically.
**Lean:** none. Status: *conjecture* (standard conjectures; the universal property of pure motives
as source of Weil cohomologies).

**12.5 — Level and its decomposition (p. 2, § 6).** Level `≤ i`, pure level; unique
decomposition `M = ∐ M_i`; for `M` of weight `n` the `i` have the parity of `n` and
`M = ∐ M'_i((n-i)/2)`.
**Lean:** `Grothendieck.Folder12.twistWeight`, `twistWeight_page_two`, `page_two_twist_ne`, `twistWeight_corrected`. Status: *corrected*.
With `ℚ(-1) = h²(ℙ¹)` of weight `2` (p. 1) and `M(m) = M ⊗ ℚ(m)`, the piece `M'_i((n-i)/2)` has
weight `2i - n`: for `M = ℚ(-1)` (`n = 2`, level `0`) it has weight `-2`. The twist is `(i-n)/2`.
Both transcriptions read `(n-i)/2`, and so does the facsimile as far as it can be read. The unique
decomposition and the parity are bookkeeping in the conjectural category, not formalised.

**12.6 — Level and dimension (p. 2).** Motives of level `≤ i` come, up to twist, from varieties of
dimension `≤ i`: `h(X)` has level `≤ dim X`; `h^i(X) ↪ h^i(Y)` for a linear section of dimension
`i`; for `i ≥ n = dim X`, `h^i(X)` has level `≤ 2n - i`.
**Lean:** none. Status: *conjecture* (standard conjecture of Lefschetz type for the motivic
statements; the cohomological weak and hard Lefschetz theorems are theorems).

**12.7 — Coniveau (pp. 2–3).** `Filt^j H^i(X̄, ℚ_ℓ)` (kernels to opens with complement of
codimension `≥ j`) is the realisation of the largest submotive of `h^i(X)` of level `≤ i - 2j`;
hence ranks independent of `ℓ`, graded pieces pure.
**Lean:** none. Status: *conjecture* (generalised Hodge conjecture in its motivic and `ℓ`-adic
form, with resolution and the standard conjectures). The page says the graded pieces are « purs de
poids `i - 2j` »: of level is meant.

**12.8 — Tannakian reconstruction (pp. 3–4, § 7).** A rigid `⊗`-category over `K` with a fibre
functor is `(Modf(G), oubli)` for an affine group `G`; `G ↦ (Modf(G), oubli)` is fully faithful;
finite type iff `G` of finite type; semisimple iff `G` pro-reductive.
**Lean:** none. Status: *not formalised*. Theorems (Saavedra Rivano, LNM 265, 1972;
Deligne–Milne, LNM 900, 1982; semisimple ⟺ pro-reductive in characteristic `0`). Mathlib has the
finite-group case only.

**12.9 — Tensor operations, twisting by torsors, gerbes (pp. 4–5).** `Λ`, `Sym` independent of
`F`; every fibre functor is `P ×^G F`, with group `ad(P)`; two fibre functors become isomorphic
over a finite extension (finite type); a fibre functor exists over a finite extension; description
by a gerbe.
**Lean:** none. Status: *not formalised*. Theorems (Saavedra; Deligne, « Catégories
tannakiennes », 1990, for existence in characteristic `0`).

**12.10 — Motives over a regular base (p. 5, § 8).** `𝓜(S)` through the generic fibre,
`𝓜(S) → 𝓜(η)` fully faithful, `f^*` for regular `S`.
**Lean:** none. Status: *not formalised*.
A construction he leaves « à expliciter »: `f^*` on motives over regular bases through the generic
fibre needs the specialisation of cycles over a regular base; Mathlib has no algebraic cycles.

**12.11 — Betti fibre functor, motivic Galois group (pp. 5–6).** A complex point gives a
pro-reductive `G` over `ℚ`; for different points the groups differ by a twist.
**Lean:** none. Status: *conjecture* (standard conjectures).

**12.12 — No fibre functor over `ℚ` in characteristic `p` (p. 6).** « Contre-exemple de Serre »,
supersingular elliptic curves.
**Lean:** `Grothendieck.Folder12.no_ringHom_quaternion`. Status: *partial*.
The algebraic core is proved: there is no ring map `ℍ[ℚ] → M_2(ℚ)` (an injective `ℚ`-linear map
between spaces of dimension `4` is onto, and a preimage of a nonzero nilpotent matrix would be a
nonzero nilpotent quaternion). That `End^0` of a supersingular elliptic curve over `F̄_2` is `ℍ[ℚ]`
(Deuring), and that a fibre functor over `ℚ` would make it act on `ℚ^2`, are not formalised. For
other `p` the algebra is the quaternion algebra over `ℚ` ramified at `p` and `∞`, also a division
algebra, and the same argument applies.

**12.13 — `ℓ`-adic fibre functors (p. 6).** A fibre functor over `ℚ_ℓ` at every geometric point of
characteristic `≠ ℓ`, hence over a finite extension `K/ℚ` on a subcategory of finite type, and a
reductive `G_K`.
**Lean:** none. Status: *conjecture* (standard conjectures).

**12.14 — Artin motives and `π_1` (pp. 6–8, § 9).** Fibre functors associated to a point;
continuous `ℚ`-representations of `π_1` of finite rank are motives (fully faithful); an
epimorphism `G → π_1(S, ξ)`, factoring through `lim G_α/G_α^0`; boxed `(*)`
`lim G_α/G_α^0 → π_1(S, ξ)`, an isomorphism by Tate (or Hodge).
**Lean:** none. Status: *conjecture* (Tate conjecture; Hodge conjecture in generic
characteristic `0`). Our transcription reads `(*)` as « isomorphisme » before the argument, the
second « épimorphisme », which agrees with the argument that follows.

**12.15 — Étale covers (pp. 8–9).** If `F` comes from a connected étale cover `S'`, `G' → G` is a
monomorphism onto the inverse image of the open subgroup; bijectivity of `(*)` for all `S` is
equivalent to the connectedness of the `G` over algebraically closed fields.
**Lean:** none. Status: *conjecture* (framework of 12.14).

**12.16 — `ρ_ℓ` and `η_ℓ` (pp. 9–11, § 10).** For `F` compatible with `T^ℓ_ξ`,
`ρ_ℓ : π_1 → G(ℚ_ℓ)`, `η_ℓ : G(ℚ_ℓ) → π_1`, boxed `η_ℓ ρ_ℓ = id`; a commutative triangle through
`G_α/G_α^0`.
**Lean:** none. Status: *conjecture* (framework). The box is formal once the data are given.

**12.17 — Tate's conjecture as an algebraic hull (p. 11).** With semisimplicity, the Tate
conjecture is equivalent to `G_α` being the Zariski closure of the image of `ρ_ℓ`; margin: Tate in
the form « ½-invariants are spanned by algebraic classes » plus the standard conjectures gives
semisimplicity.
**Lean:** none. Status: *conjecture* (Tate conjecture, semisimplicity of Galois).

**12.18 — Finite fields (pp. 11–12).** `Frob_{k,F}` is central, defined over `ℚ`, the image of
`Frob_k` by `ρ_ℓ`; Tate for `k` ⟺ `G` is the algebraic hull of `⟨Frob⟩`; so `G` is commutative,
an extension of `Ẑ` by a (pro)torus.
**Lean:** none. Status: *conjecture* (Tate conjecture over finite fields; known for abelian
varieties, Tate, Invent. Math. 2, 1966).

**12.19 — The family of Frobenius (pp. 12–13).** For `s` with finite residue field, `f_s` in the
invariant scheme `I_G(ℚ)` (`T/W` for `G` connected), compatible with `G → π_1` and `ρ_ℓ`.
**Lean:** none. Status: *conjecture* (framework, Tate).

**12.20 — Gradings and cocharacters (p. 14, § 12 a)).** A `⊗`-grading of type `M` of the fibre
functor is a homomorphism `D_K(M) → G`; it comes from a grading of the category iff central.
**Lean:** none. Status: *not formalised*. Tannakian theorem (Saavedra).

**12.21 — Weight and Hodge cocharacters (pp. 14–15).** `y : 𝔾_m → G`; `i_1`, `i_2` with
`i_1(λ) i_2(λ) = y(λ)`; over `ℂ`, `\overline{i_1(λ)} = i_2(λ)`.
**Lean:** `Grothendieck.Folder12.i₁_mul_i₂`, `barOp_i₁`, `page_fifteen_conj_ne`. Status: *corrected*.
On `h^1` of an elliptic curve (`V_ℂ = V^{1,0} ⊕ V^{0,1}`, `i_1(λ)` acting by `λ^p` and `i_2(λ)` by
`λ^q` on `V^{p,q}`), `i_1(λ) i_2(λ) = y(λ)` holds and the conjugate of `i_1(λ)` is `i_2(λ̄)`; the
page's `\overline{i_1(λ)} = i_2(λ)` fails at `λ = i`. His gloss (« les deux graduations … sont
conjuguées complexes l'une de l'autre ») is the corrected statement. Both transcriptions read the
page's form; it recurs in the last line of p. 16 (ours). The formula is false pointwise and true
read as an identity of conjugate cocharacters (`\bar{i_1} = i_2`, conjugation acting on the
morphism, `\bar χ(λ) = \overline{χ(\bar λ)}`), which is what his gloss says: the slip is
notational.

**12.22 — `ε(y(λ)) = λ²` (p. 15, boxed).** The Tate character on the weight cocharacter.
**Lean:** `Grothendieck.Folder12.det_tate`. Status: *proved*.
`y(λ)` acts on the line `F(ℚ(-1))`, of weight `2`, by `λ²`, so `ε(y(λ)) = λ²`; the weight of `ℚ(-1)`
is the page's own premise (« Comme `ℚ(-1)` est de poids 2 »). The Lean statement is a one-line
consequence of that premise, put in as the operator; the page does no more.

**12.23 — Filtrations and unipotent torsors (pp. 15–16, c)).** If `F ≃ Gr F` over `K'` compatibly
with the filtrations, `P` has a canonical subtorsor under the unipotent `H`; `F` is obtained from
the graded `F'` by a torsor under `H(α)`.
**Lean:** `Grothendieck.Folder12.sub_one_pow_eq_zero`. Status: *partial*.
« `H`, `H'` sont unipotents » is proved: an endomorphism that preserves a finite filtration and
induces the identity on the graded pieces has `(g - 1)^n = 0`. The subtorsor `Q` and the group
`H(α)`, which he leaves to make explicit, are not formalised (affine group schemes and torsors are
not in Mathlib).

**12.24 — The Mumford–Tate group (pp. 16–18, § 13).** Polarisable Hodge structures form a
semisimple `⊗`-category; the smallest `ℚ`-subgroup `G` of `GL(V_0)` whose complexification
contains `i_1`, `i_2` is reductive; its invariants are the classes of bidegree `(0,0)`; it is the
Galois group of the Hodge structure.
**Lean:** none. Status: *not formalised*. Classical (Mumford 1966; Deligne, LNM 900, 1982).

**12.25 — Hodge conjecture as `G = G_0` (p. 18).** For `V` from a motive, the Mumford–Tate group
`G` lies in the motivic Galois group `G_0`, and the Hodge conjecture is `G = G_0`.
**Lean:** none. Status: *conjecture* (Hodge conjecture).

### II. The plan carried out (pp. 22–94)

**12.26 — Motives over a base (pp. 22–25, points 1–4).** `𝓜^+(X)` abelian `ℚ`-linear with
right exact `⊗`, `D^b`, `f^*` exact, `Rf_*` (proper, or `Y` excellent), projection formula,
transitivity, limits `𝓜^+(lim X_i) ≃ lim 𝓜^+(X_i)`, `T_ℓ` exact faithful compatible with all of
it, Künneth.
**Lean:** none. Status: *conjecture* (existence of an abelian category of mixed motives with the
six operations; triangulated versions exist: Voevodsky, Ayoub, Cisinski–Déglise).

**12.27 — The Tate object and purity (pp. 25–27, point 5).** `ℚ(-1) = R^2 f_*(1)` for `ℙ^1_X`,
`T_ℓ(ℚ(-1)) = ℚ_ℓ(-1)`; `R^{2d} f_*(1_X) ≃ ℤ_S(-d)` for `f` smooth projective with connected
fibres, `R^{2d} f_!` for `f` quasi-projective; `Ri^!(1_X) ≃ ℚ_Y(-d)` for `Y ⊂ X` smooth of
codimension `d`.
**Lean:** none. Status: *conjecture* (framework of 12.26; the `ℓ`-adic statements are theorems:
SGA 4 XVIII, absolute purity by Gabber). The page writes `ℤ_S(-d)` for `ℚ_S(-d)`, and purity needs
the shift `[-2d]`.

**12.28 — Inverting `ℚ(-1)` (pp. 27–28, point 6).** `M ↦ M(-1)` is fully faithful, not an
equivalence; `𝓜(X)` as the pseudo-colimit; every object is `M_n(n)`; `T_ℓ` extends.
**Lean:** none. Status: *conjecture* (the full faithfulness is the cancellation property;
Voevodsky's cancellation theorem in `DM`). The pseudo-colimit construction is formal.

**12.29 — Internal Hom (p. 28, point 7).** `Hom`, `RHom` with the adjunction, compatible with
`T_ℓ`.
**Lean:** none. Status: *conjecture* (framework of 12.26).

**12.30 — Independence of `ℓ` (p. 29, point 8).** `T_ℓ(M)` twisted-constant iff `T_{ℓ'}(M)` is,
with the same ranks.
**Lean:** none. Status: *conjecture* (independence of `ℓ` for motives over a base).

**12.31 — Traces are rational (pp. 29–30, boxed).** For `u ∈ End(M)` over a field,
`Tr T_ℓ(u) = Tr T_{ℓ'}(u) ∈ ℚ`, hence equal characteristic polynomials, because `Tr T_ℓ(u)` is the
image of the contraction `c(u) ∈ Hom(1_X, 1_X)` and `Hom(1_X, 1_X) = ℚ` for `X` connected.
**Lean:** none. Status: *conjecture*.
Standard conjecture C for `h^i(X)`; for algebraic correspondences over a finite field the
characteristic polynomials on each `H^i` are rational and independent of `ℓ` (Katz–Messing, Invent.
Math. 23, 1974). The argument (`Tr T_ℓ(u) = T_ℓ(c(u))`, `c(u) ∈ End(1_X) = ℚ`) is formal in a rigid
`⊗`-category with `End(1) = ℚ` and a `⊗`-functor to vector spaces; it is not formalised (Mathlib has
rigid categories but no categorical trace, and nothing giving the characteristic polynomial through
the traces of the `∧^i u`). Duals exist in `𝓜(X)`, not in `𝓜^+(X)` (the modern reading). The ink of
the first box is `Tr T_ℓ(u) = Tr T_ℓ(u')` (facsimile, 23 December 2026; the second transcription
reads it so): a slip of his for `T_{ℓ'}(u)`, which the line before defines and the second box
uses; the statement registered is the intended one (errata). Point 8 of the plan of p. 20 names
this subject: « pol. car. », the characteristic polynomials.

**12.32 — The weight filtration (pp. 30–33, point 9, 1°).** `𝓜^{+0} ⊂ 𝓜^{+1} ⊂ ⋯` exhaustive,
checked fibrewise or at closed points (by Frobenius), local; `R^j f_!` raises weights by `j`;
generation over an algebraically closed field by subquotients of `R^j f_!(1)`; multiplicative;
`ℚ(-1)` of weight `2`; `M ∈ 𝓜^{+i} ⟺ M(-j) ∈ 𝓜^{+i+2j}`; the extension to `𝓜(X)`; strictness;
thickness.
**Lean:** none. Status: *conjecture* (weight filtration on mixed motives).

**12.33 — The graded pieces (p. 33).** `𝓖_i(X) ≃ 𝓖_{i+2j}(X)` by twisting, « en particulier tous
équivalents à `𝓖_0(X)` »; `𝓖_i^+` a thick full subcategory.
**Lean:** none. Status: *conjecture*.
Weight filtration of mixed motives (12.32). Twisting by `ℚ(-j)` gives `𝓖_i ≃ 𝓖_{i+2j}`, so by
twisting every `𝓖_i` is equivalent to `𝓖_0` for `i` even and to `𝓖_1` for `i` odd; « en particulier
tous équiv. can. à `𝓖_0` » holds for even `i` only, if « can. » means by twisting. The page gives no
other equivalence `𝓖_1 ≃ 𝓖_0` and the folder's assumptions do not exclude one, so the line is not
called false. « équiv. can. » is doubtful in ours, plain in the second transcription.

**12.34 — The filtration by level `D_i` (pp. 34–35, b)).** The smallest thick filtration above
the weight filtration stable under `⊗ℚ(-1)`; stable under `f^*`; `R^j f_!` raises it by `j`,
`R^j f_*` with « ? »; `M ∈ D_i ⇒ M(-j) ∈ D_i` (« pas `D_{i+j}` !! »); `D_i ⊗ D_j ⊂ D_{i+j}`;
`Ext^i(D_j, D_k) ⊂ D_{j+k}`.
**Lean:** none. Status: *conjecture* (framework of 12.32).

**12.35 — Twisted-constant motives (pp. 35–36, point 10).** `𝓜^+(X)_{spéc}` is abelian, stable
under extensions, of finite length, stable under `⊗` and `Hom`, with `Ext^i = 0` for `i > 0`.
**Lean:** none. Status: *conjecture*.
Abelian category of mixed motives (12.26), settled negatively for `Ext^1`: over a field `K` every
motive is twisted-constant, and `Ext^1(ℚ(-1), ℚ(0)) ≃ K^* ⊗ ℚ` (Kummer extensions, the 1-motives
`[ℤ → 𝔾_m]`; in Voevodsky's `DM`, `Hom(ℚ, ℚ(1)[1]) = K^* ⊗ ℚ`) is nonzero unless `K` is algebraic
over a finite field. The rest (abelian, stable under extensions, finite length, `⊗`, `Hom`) is the
framework. Ours marks « sont nuls » doubtful; the second transcription reads it plainly. Not
formalised: Mathlib has no mixed motives.

**12.36 — `ξ` is not a zero divisor (p. 36).** `M^+(X)` has the classes of simple objects as a
`ℤ`-basis, `x ↦ ξx` is induced by an injective map on them, so `ξ` is a non-zero-divisor and
`M(X) = M^+(X)[1/ξ]`; simplicity is preserved by twisting.
**Lean:** `Grothendieck.Folder12.mapDomain_injective_xi`. Status: *proved*.
Multiplication by `ξ` on `ℤ^{(Σ^+)}`, induced by an injective map of the basis, is injective. The
injectivity on simple classes is the page's own N.B. (twisting is an autoequivalence and `𝓜^+(X)` is
thick in `𝓜(X)`, from 12.28).

**12.37 — The grading of `M^+(X)` (pp. 37–38).** `Σ^+_i · Σ^+_j ⊂ ℤ^{(Σ^+_{i+j})}`, so `M^+(X)` is
graded with `ξ` of degree `1`; `M^{pair} = M_0(X)[ξ]`, `M^{impair}`, the multiplication
`M_1 ⊗ M_1 → M_0`, `u, v ↦ ξ^{-1} uv`.
**Lean:** `Grothendieck.Folder12.SimpleClasses`, `SimpleClasses.xi_weight`. Status: *corrected*.
The grading is by weight (`Σ^+_i` the simple classes of weight `i`,
`Σ^+_i · Σ^+_j ⊂ ℤ^{(Σ^+_{i+j})}`) and `ξ = cl ℚ(-1)` has weight `2` (p. 31), so degree `2`, not `1`
as p. 38 writes three times (both transcriptions). With degree `2` the rest of p. 38 is consistent:
`M^{pair} = M_0(X)[ξ]` (`ξ` invertible in `M(X)`) and `u, v ↦ ξ^{-1}uv` on `M_1`. In Lean the
weight `2` of `ℚ(-1)` is the field `wt_tw` of `SimpleClasses`, which encodes p. 31: `xi_weight`
shows the inconsistency between pp. 31 and 38, not a refutation from p. 38 alone.

**12.38 — Primitive classes and the filtration `D_i` on the ring (pp. 38–39).** `σ_i(X)`, the
partition `Σ_i = σ_i ∪ ξσ_{i-2} ∪ ⋯`, the table of `D_i(Σ^+) ∩ Σ^+_j`, and
`D_i/D_{i-1} ≃ ℤ^{σ_i + ξσ_{i-2} + ⋯}`.
**Lean:** `Grothendieck.Folder12.SimpleClasses.weight_iff`, `page_thirtynine_table_ne`, `mem_D_weight_iff`, `level_eq_iff`, `page_thirtynine_quotient_ne`. Status: *corrected*.
In a model with exactly the page's data (simple classes, weights, `ξ ·` injective and raising the
weight by `2`, `ℚ(0)` of weight `0`): the partition `Σ_i = σ_i ∪ ξσ_{i-2} ∪ ⋯`, written with degree
`2`, holds; the table `D_i(Σ^+) ∩ Σ^+_j = ξ^{j-i}σ_i ∪ ⋯ ∪ ξ^jσ_0` (`j > i`), written with degree
`1`, fails at `i = 0`, `j = 1` (`ξ ∈ ξσ_0` has weight `2`); a class of weight `j` has level `≤ i`
iff it is `ξ^a p` with `p ∈ σ_k`, `k ≤ i`, `k + 2a = j`; and `D_i/D_{i-1}` has basis `∐_a ξ^a σ_i`,
not `σ_i + ξσ_{i-2} + ⋯` (which is `Σ_i`): `ξ` has level `0` and is not in `σ_0`. Both
transcriptions agree. A further slip: the page defines `σ_i(X) = Σ^+_i(X) - ⋃_{α ≥ 0}
ξ^α Σ^+_{i-2α}(X)` (both transcriptions; Book II reads `α ≥ 0` over a struck `0 < j < i`); with
`α = 0` the union contains `Σ^+_i` and `σ_i` is empty. `SimpleClasses.prim` takes `α ≥ 1`
(« not of the form `ξx` »), as its docstring now says (GAP #307).

**12.39 — Determination of the ring (pp. 39–40).** The family `(σ_i)` determines the additive
structure, both filtrations and `ξ ·`; the multiplication needs maps
`σ_i × σ_j → ℤ^{(…)}`; `σ^0`, `σ^1` to be made explicit « plus bas ».
**Lean:** `Grothendieck.Folder12.SimpleClasses.exists_prim_decomposition`, `prim_decomposition_unique`, `level_eq_iff`. Status: *partial*.
The first sentence of the N.B. is proved: every simple class is `ξ^a p` with `p` primitive,
uniquely, of weight `wt p + 2a` and level `wt p`, so the `σ_i` determine `Σ^+`, both filtrations and
`ξ ·`. The multiplication maps `σ_i × σ_j → ℤ^{(…)}` and the `σ^0`, `σ^1` announced « plus bas » are
never written.

**12.40 — Duality and `λ`-operations on the ring (p. 40).** `x ↦ x̌ ξ^i` is an involution of
`σ_i`; « il résultera de la théorie projective » that it is the identity, i.e. `∨` on `M_i` is
`x ↦ ξ^{-i} x`; the `λ^i` through finite groups such as `𝔖_p`.
**Lean:** none. Status: *conjecture* (self-duality up to twist of pure motives, from a
polarisation: standard conjecture of Hodge type).

**12.41 — Coniveau spectral sequence (pp. 41–42, 57, point 11).** For `X` smooth, the coniveau
spectral sequence (`E_1`, the margin insists) comes from motives; the piece `≥ p` of `H^i` has
level `≤ i - 2p`, and should be exactly that part; p. 57 (cancelled): `gr^p H^n` of pure level
`n - 2p`.
**Lean:** none. Status: *conjecture* (generalised Hodge conjecture, coniveau form). Page 41
writes « type dimensionnel `n - p` », where its own bound gives `n - 2p`.

**12.42 — A birational invariant (p. 42, box).** For `U ⊂ X` dense, `H^i(X) → H^i(U)` is an
isomorphism modulo `D_{i-1}`; the component in `D_i/D_{i-1}` is a birational invariant.
**Lean:** none. Status: *conjecture* (framework of 12.32).

**12.43 — The motivic Euler characteristic (pp. 42–43, point 12).** A ring homomorphism
`σ : L(K) → M^+(K)`, `[X] ↦ Σ (-1)^i cl H^i_c(X)`; virtual Betti numbers « demandés par Serre ».
**Lean:** none. Status: *conjecture* (motives assumed); settled in characteristic `0` for Chow
motives (Gillet–Soulé, J. reine angew. Math. 478, 1996; Guillén–Navarro Aznar, Publ. IHÉS 95,
2002).

**12.44 — Questions on `L(K)` (pp. 43, 51).** Is `L_i(K) → D_i(M^+(K))` surjective, bijective
modulo torsion (« rien n'est connu » for `i = 1`)? Is `L_i/L_{i-1} → ℤ^{σ_i(K)}` injective,
surjective (p. 51, cancelled)? The class in `L(K)` of a surface knows its Albanese up to isogeny.
**Lean:** none. Status: *not formalised*.
Questions (« rien n'est connu » for `i = 1`; p. 51 cancelled) on the Grothendieck ring of varieties,
which Mathlib does not have; not settled here.

**12.45 — The invariants `γ_j(X)` (pp. 44–46).** `γ_n(X) + ξγ_{n-1}(X) + ⋯` from Serre's
`β_k(X)`, `n`-birational; for `X` smooth projective, `γ_j(X)` is the bipure component of `H^j(X)`;
for `X` smooth, `i ≤ n`, `H^i(X) → H^i(U)` is injective mod `D_{i-2}`, bijective mod `D_{i-1}`.
**Lean:** none. Status: *conjecture* (framework of 12.32–12.34).

**12.46 — The objects `\underline{γ}^i(X)` (p. 47).** The largest bipure submotive of
`lim_U H^i(U)`: functorial, zero for non-dominant maps, injective for dominant ones.
**Lean:** none. Status: *conjecture* (framework). The injectivity of `H^i(X) → H^i(X')` for
`X' → X` proper surjective between smooth varieties, used here, is a theorem.

**12.47 — Questions of fidelity (pp. 47–48).** Should every system of maps
`\underline{γ}_i(R) → \underline{γ}_i(R')` come from `R ↪ R'(δ_1, …, δ_N)`? 1) If two curves have
jacobians related by a map with finite kernel, is there a dominant `C' × 𝔸^N ⇢ C`? 2) If
`\underline{γ}_i = 0` for `i > 0` (all cohomology algebraic), is the variety unirational?
**Lean:** none. Status: *not formalised*.
Two questions with « ?? », not assertions. Both have negative answers, also in characteristic `0`
(by hand): for two non-isomorphic curves of the same genus `≥ 2` with isogenous jacobians there is
no dominant `C' × 𝔸^N ⇢ C` (it is constant along `𝔸^N`, and a dominant `C' → C` between curves of
the same genus `≥ 2` is an isomorphism by Riemann–Hurwitz); an Enriques surface has all its
cohomology algebraic and is not unirational (in characteristic `0` a unirational surface is
rational, by Castelnuovo). Curves, jacobians and surfaces are not in Mathlib. Such pairs of curves
exist, even with isomorphic (unpolarised) jacobians, in genus `2` over `ℚ`: E. W. Howe, « Infinite
families of pairs of curves over Q with isomorphic Jacobians », arXiv math/0304471 (checked: pairs
of geometrically non-isomorphic genus-2 curves, infinitely many over `ℚ`); published in
J. London Math. Soc. (2) 72 (2005) (journal reference unchecked).

**12.48 — Remarque: ruled varieties (p. 49).** Modulo ruled varieties, `gr_n L(K) ≃ ℤ^{σ_n(K)}`?
If `\underline{γ}_n(X) = 0`, is `X` ruled? (Margin: « Non en car. `p > 0` », `E × E`, `E`
supersingular.)
**Lean:** none. Status: *not formalised*.
A question (« ?? »), answered no by his margin in characteristic `p > 0` (`E × E`, `E`
supersingular); an Enriques surface answers it no in characteristic `0` too (by hand). Not in
Mathlib.

**12.49 — The ranges for `X` smooth (p. 50).** `H^i_c(X)` and `H^i(X)` in the stated pieces of the
weight and level filtrations; the weights of `H^i(X, M)`, `M` pure of weight `ρ`, lie in
`[ρ + i, ρ + inf(2i, 2n)]`.
**Lean:** `Grothendieck.Folder12.page_fifty_weight_le`. Status: *partial*.
The upper bound `ρ + 2 inf(i, n)` on the weights of `H^i(X, M)` is a count from the page's « mieux »
lines (weights of the pieces as hypotheses, `H^i = 0` for `i > 2n`). The lower bound `ρ + i` is not
a count: it is Deligne's theorem on the weights of the cohomology of a smooth variety. The page
writes the index of `Gr` as `i`, not `α`.

**12.50 — `M^+(X) → M^+_ℓ(X)` is bijective (p. 52, point 13).** For `X` of finite type over `ℤ`.
**Lean:** none. Status: *conjecture* (Tate conjecture with semisimplicity).

**12.51 — Weight and effectivity by Frobenius (pp. 52–53).** `cl(E) ∈ M_i(X)` iff the Frobenius
eigenvalues at closed points have absolute value `N(x)^{i/2}` (« conjectures de Weil »); for `E`
simple, effective iff the characteristic polynomials of `Frob_x^{-1}` have integer coefficients
(« Conjectures de Tate ! »).
**Lean:** none. Status: *conjecture* (Tate conjecture; the purity of weights is Deligne's theorem,
Weil I, 1974; for effectivity only « ⇒ » is known).

**12.52 — Level by Frobenius (pp. 53–54).** `E ∈ D_i` iff `S_i`: for `i = 0`, `E` of even degree
`2β` with `E(β)` effective, the `ρ(x)/N(x)^β` algebraic integers, hence roots of unity (margin),
`π_1` acting through a finite quotient; for `i ≥ 1` likewise after the largest twist; the level
components « purement combinatoire en termes de Frobenius » (struck).
**Lean:** none. Status: *conjecture* (Tate conjecture). The margin's step, algebraic integers all of
whose conjugates have absolute value `1` are roots of unity, is Kronecker's theorem, in Mathlib.

**12.53 — Tate conjecture and commutation theorems (pp. 55–56, point 14).**
`𝒜^i(X) ⊗ ℚ_ℓ ≃ H^{2i}(X̄, ℚ_ℓ(i))^Π`; `𝒰^i(X)` semisimple (« via Hodge »); `𝒰^i ⊗ ℚ_ℓ` is the
commutant of `Π` and the enveloping algebra of `Π` the commutant of `𝒰^i`; N.B. a), b).
**Lean:** none. Status: *conjecture* (Tate conjecture, semisimplicity; Hodge standard conjecture
for the semisimplicity of `𝒰^i`).

**12.54 — « Le deuxième énoncé + injectivité … entraîne tout » (p. 55).** **Lean:** `Grothendieck.Folder12.commutant_commutant`. Status: *partial*.
With `𝒰^i ⊗ ℚ_ℓ` acting semisimply on `H^i` (« via Hodge »), the second statement (the enveloping
algebra of `Π` is the commutant of `𝒰^i`) gives the first: a map commuting with the commutant of
`𝒰^i ⊗ ℚ_ℓ` is the action of one of its elements (double commutant, through Mathlib's Jacobson
density theorem), and injectivity identifies `𝒰^i ⊗ ℚ_ℓ` with the commutant of `Π`. That `Π` then
acts semisimply is not formalised.

**12.55 — Passage to `𝔤_ℓ`, and a question (p. 56).** Invariants under the Lie algebra of the
`ℓ`-adic image are `𝒜^i(X̄) ⊗ ℚ_ℓ`; how to characterise the image of `𝔤_ℓ` in `End(H^i)`?
« Cela doit être une sous-algèbre de Lie réductive ».
**Lean:** none. Status: *conjecture* (Tate conjecture; reductivity is known for abelian varieties
over number fields, Faltings 1983).

**12.56 — The Lie motive (p. 58).** The image of `𝔤_ℓ` in `M̌_ℓ ⊗ M_ℓ` comes from a motive
`𝔤_M` independent of `ℓ`; the « pro-motif fondamental ».
**Lean:** none. Status: *conjecture* (motivic Galois group; Mumford–Tate-type conjecture).

**12.57 — Its algebraic part (p. 58).** Over a finite field it is all of it (`ℤ(0)`); in every
other case « je pense qu'il est nul ».
**Lean:** none. Status: *conjecture*.
His « je pense ». If « partie algébrique » means the part spanned by algebraic classes, it is
settled negatively in the expected framework: the Lie algebra contains the homotheties, image of the
central weight cocharacter, which are invariant; for abelian varieties over number fields the
`ℓ`-adic Lie algebra contains them (Bogomolov, C. R. Acad. Sci. Paris 290, 1980). Not formalised (no
motivic Galois group).

**12.58 — Absolute cohomology: requirements (pp. 59–62, point 15).** `RΓ_X : D^b(𝓜^+(X)) → D^b(Ab)`
commuting with limits, transitivity `RΓ_X = RΓ_Y Rf_*` and Leray; `H^i = 0` for `i < 0`,
`H^0 = Hom(ℚ_X(0), M)`; `Ext^i(X; M, N) = H^i(X, RHom(M, N))`, `Ext^1` classifying extensions
(hoped), doubts on effaceability; two spectral sequences.
**Lean:** none. Status: *conjecture* (motivic cohomology formalism, Beilinson).

**12.59 — Comparison with `ℓ`-adic cohomology (pp. 62–63, 4°).** `H^i(X, M) ⊗ ℚ_ℓ ≃
H^i(X, T_ℓ M)`, and for `Ext`, for `X` of finite type over `ℤ`, with `H^*(X, M)` finite-dimensional;
over an algebraically closed field `H^i(k, M) = 0` for `i > 0`.
**Lean:** none. Status: *conjecture* (Tate–Beilinson conjectures on motivic cohomology over finite
fields; Beilinson's conjectures in general).

**12.60 — Tate's theorem reformulated (pp. 63–64, boxed).**
`a^i(X) ⊗ ℚ ≃ Im[H^{2i}(X, ℚ(i)) → H^{2i}(X, ℚ_ℓ(i))]`; off degree `2i` the image is `0` by
weights.
**Lean:** none. Status: *conjecture* (Tate conjecture).

**12.61 — The table over `F̄_p` (pp. 64, 70).** `H^i(X, ℚ(j)) = 0` except for `i = 2j`
(`a^j(X) ⊗ ℚ`, canonically) and `i = 2j + 1` (`a^j(X) ⊗ ℚ`, not canonically).
**Lean:** none. Status: *conjecture*.
Tate conjecture and his absolute cohomology. The table conflicts with p. 63 (`H^i(k, M) = 0` for
`i > 0` over an algebraically closed field), which with Leray gives `H^{2j+1}(X, ℚ(j)) = 0` over
`F̄_p`; p. 70 obtains the table as the limit of the `H^i(X_{k_n}, ℚ(j))` and writes « sous la
limite, `= H^i(X̄, ℚ(j))` », a continuity the framework of p. 63 does not give (his N.B. of p. 70
rescales the isomorphism by `1/n`). An inconsistency between pages of a conjectural framework, not a
refutation; the modern reading leaves it open.

**12.62 — Absolute duality (pp. 66–68).** For `X` regular of dimension `n` of finite type over `ℤ`,
dualising complex `ℚ(n)[2n+1]`; `H^i(X, M)` dual to `Ext_c^{2n+1-i}(X; M, ℚ(n))`, and
`H^i_c` dual to `Ext^{2n+1-i}`; reduction to `Spec ℤ`, and to `Spec F_p` in the geometric case.
**Lean:** none. Status: *conjecture* (motivic Artin–Verdier duality; the étale version is a
theorem).

**12.63 — The check over `F_p` (p. 68).** `H^i(Ẑ, V)` and `H^{1-i}(Ẑ, V^*)` are dual, as the
invariants and coinvariants of one endomorphism (`H^1(F_p, ℚ(0)) ≃ ℚ`).
**Lean:** `Grothendieck.Folder12.finrank_ker_eq_finrank_coker_dual`, `finrank_coker_eq_finrank_ker_dual`, `dualMap_sub_one`. Status: *partial*.
With `H^0(Ẑ, V) = Ker(F - 1)` and `H^1(Ẑ, V) = Coker(F - 1)` (the invariants and coinvariants of the
page), the crossed pairs have equal dimensions, and `(F - 1)^* = F^* - 1`. The cup-product pairing
itself is not stated.

**12.64 — Hochschild–Serre over a finite field (p. 70).** For `X` projective smooth geometrically
connected over `F_q`, `H^i(X, ℚ_ℓ(j)) = 0` except `i = 2j, 2j+1`, both `a^j(X) ⊗ ℚ_ℓ` by Tate (and
semisimplicity for `2j+1`); passage to the limit.
**Lean:** none. Status: *conjecture* (Tate conjecture, semisimplicity; the vanishing is Deligne's
theorem).

**12.65 — The weight count over `F_p` (p. 72).** For `M` pure of weight `ρ` on `S` smooth of
finite type over `F_p`: `H^i(S, M_ℓ) = 0` unless `-2i ≤ ρ ≤ -i + 1` (`i ≥ 2`), `-2 ≤ ρ ≤ 1`
(`i = 1`), `ρ = 0` (`i = 0`).
**Lean:** `Grothendieck.Folder12.window`, `window_iff`, `page_seventytwo_ne`, `page_seventytwo_weaker`. Status: *corrected*.
The union of the two windows is `-2i ≤ ρ ≤ 1 - i` for every `i ≥ 1` (the page's line for `i ≥ 2`
holds for `i = 1`); for `i = 1` the page's « i.e. » `-2 ≤ ρ ≤ 1` is not equivalent to it (`ρ = 1`),
the sharp range being `-2 ≤ ρ ≤ 0`. The vanishing the page states (outside `[-2, 1]`) is weaker and
still holds. Both transcriptions and the facsimile read `1`, unstruck. The weights of the two outer
terms are hypotheses (Deligne). `window_iff` states the corrected form at `i = 1`, so it no longer
carries the page attribute (GAP #307); the page's claim is `page_seventytwo_ne`.

**12.66 — Rational points of abelian varieties (pp. 73–74, point 16).**
`A(S) ⊗ ℚ ≃ H^1(S, T_{mot}(A))`, `H^0 = 0` by weights; the Kummer sequence; boxed:
`H^1(S, A)(ℓ)` finite for `ℓ` prime to `S` (true for `S = Spec F_q`, Lang).
**Lean:** none. Status: *conjecture* (finiteness of the `ℓ`-part of the Tate–Šafarevič group). The
page gives `T_{mot}(A)` weight `1`; `R^1 f_* ℚ(1)` has weight `-1`.

**12.67 — Over `F_p`: the diagram (D) (pp. 75–78).** The conjecture becomes `H^1(S̄, Ā)(ℓ)^π`
finite (boxed), and roughly, through jacobians, `H^2(S, 𝔾_m) → H^2(X, 𝔾_m)` surjective modulo
finite groups (« ?? »).
**Lean:** none. Status: *conjecture* (same; the Brauer form is of Artin–Tate type). The modern
reading: the last vertical arrow of (D) is surjective with finite kernel, not bijective.

**12.68 — `H^2(S, T_ℓ(A)) ≠ 0` (p. 77).** `H^i(S, A)(ℓ)` finite for `i ≥ 3`; for `S` a proper
curve and `A = J × S`, `H^2(S, T_ℓ(A)) ≃ End(J) ⊗ ℚ_ℓ ≠ 0`.
**Lean:** none. Status: *not formalised* (étale cohomology). Contradicts p. 81 (12.70).

**12.69 — Birch–Swinnerton-Dyer (p. 79).** The conjecture means
`rank_{ℚ_ℓ} H^1(S̄, V_ℓ(Ā))^π = rank_ℤ A(K)`, « essentiellement équivalente » to BSD.
**Lean:** none. Status: *conjecture* (Birch–Swinnerton-Dyer; function-field case: Tate's
Bourbaki talk 306, 1966).

**12.70 — A curve over a finite field (p. 81).** For `A` over `C/F_q`: `H^i(C, A) = 0` for
`i ≥ 2`, `H^1(C, A) = 0` « sans doute »; `H^1(U, A) = H^1(K_x, A)` dual to `H^0(K_x, A^*)`, finite.
**Lean:** none. Status: *not formalised*.
Étale cohomology of abelian schemes is not in Mathlib. The vanishing of `H^2(C, A)` contradicts his
own p. 77 (12.68: `H^2(S, T_ℓ(A)) ≠ 0` for `A = J × S`); « sans doute » `H^1(C, A) = 0` is a guess,
the expected statement being finiteness (a Tate–Šafarevič group); `H^1(K_x, A)` is finite in its
prime-to-`p` part only.

**12.71 — Calculations on `ℚ_ℓ(1)` (p. 83).** `H^i(X, ℚ_ℓ(1))` for `i ≤ 3` in terms of units,
`Pic` and `T_ℓ` of the Brauer group; is it `0` for `i ≥ 4`?
**Lean:** none. Status: *not formalised* (Kummer theory in étale cohomology).

**12.72 — Artin's conjecture (p. 83).** The Brauer group of `X` proper over `ℤ` is finite (true
for a projective smooth curve over `F_p`, false after removing points).
**Lean:** none. Status: *conjecture* (Artin's conjecture on the finiteness of the Brauer group;
open in general).

**12.73 — Positive forms: the axioms (pp. 85–87, point 17).** For `M` semisimple pure of weight
`ρ` over `k` algebraically closed: `𝓛^s(M)`, a closed convex cone `𝓛^+(M)` of « pseudo-amples »
forms, axioms (i)–(viii).
**Lean:** none. Status: *conjecture* (polarisation of pure motives; standard conjecture of Hodge
type). The axioms hold for polarisations of Hodge structures.

**12.74 — Positive forms: consequences (pp. 87–88).** `𝓛^s(M) ≃ 𝓛^s(M(n))` respects the cones; for
`ρ = 0` an ample form is definite positive on `Γ_k M`; reduction to isotypic pieces `I ⊗_A V`.
**Lean:** none. Status: *conjecture*.
Axioms (i)–(viii) of 12.73. The consequences are formal from the axioms, checked by hand: (vi) and
(viii) give the compatibility of `𝓛^s(M) ≃ 𝓛^s(M(n))` with the ample cones; the definiteness on
`Γ_k M` for `ρ = 0` uses (iv) and (vii) (the page cites (iv) and, doubtfully, (vi)); orthogonality
of the isotypic pieces needs them self-dual up to twist (the modern reading).

**12.75 — `L`-functions: the algebraic dictionary (pp. 89–90, point 18).** `L : R(ℕ, k) →
1 + t k[[t]]`, `(V, f) ↦ 1/det(1 - tf)`, a `λ`-ring map after `φ(t) ↦ 1/φ(-t)`; « lorsque `k` est
corps, l'hom. précédent est injectif »; `Λ = L'/L = Σ Tr(f^n) t^{n-1}`, invertible by `exp ∫` in
characteristic `0`, « alors injectif ».
**Lean:** `Grothendieck.Folder12.MonicIrr`, `lFun`, `charpolyRev_zero`, `L_single_X`, `page_ninety_not_injective`, `not_injective_comp`. Status: *refuted*.
On the basis of `R(ℕ, k)` given by the monic irreducible `P` (p. 89), `L` sends `P` to `1/Q`,
`Q(t) = t^d P(1/t) = det(1 - tf)`; for `P = t`, the module `(k, 0)`, `Q = 1`, so `L` kills a basis
element and is not injective; nor is `Λ = L'/L`, which factors through it. His proof recovers `P`
from `Q`, which loses the factors `t`. Injective on the classes with `f` invertible, the only case
used later (by hand). Both transcriptions and the facsimile read « injectif », unstruck.
The letter in `k[·]` and `R(·; k)` is overwritten, `ℤ` and `ℕ` superposed: on the facsimile three
times on p. 89 (`k[·]`-modules twice, `R(·; k)`) and once on p. 90 (`R(·, k)`); Book II records
both orders at the three places of p. 89 (« ℤ struck, ℕ » or « ℕ struck, ℤ ») and reads `ℕ` on
p. 90; ours reads `ℕ` throughout. With `ℤ` (modules over `k[t, t^{-1}]`, `f` invertible) the
injectivity is true. `ℕ` is taken because the page says « munis d'un endomorphisme `f` », writes
`k[t]` in clear and takes all monic irreducible `P ∈ k[t]` (`t` included) as a basis, and because
`R(ℕ, k)` is written plain on p. 91 (and p. 92) in both transcriptions; on that reading the
refutation stands.

**12.76 — Lefschetz–Weil–Grothendieck (pp. 91–92).** `L(X, F)` is equivalent to
`χ(F) ∈ R(ℕ, ℚ_ℓ)`; under Weil it decomposes into the `h^i(F)` of weight `i`; for `X` complete
smooth and `F` pure of weight `ρ`, `h^i(F) = (-1)^ρ cl H^{i-ρ}(X̄, F̄)`.
**Lean:** none. Status: *not formalised*. The trace formula (SGA 4½, « Rapport ») and Weil I are
theorems. The sign `(-1)^ρ` is the modern reading's.

**12.77 — Birational content of `L` (pp. 92–93).** `L(X, F)` modulo functions of weight
`≤ 2n - 2 + ρ` is a birational invariant, equivalent to `cl H^{2n}_c - cl H^{2n-1}_c`; for
`F = ℚ_ℓ`, the coarse birational `ζ` amounts, modulo Tate, to `π_0(X̄)` as a Frobenius-set and the
Albanese.
**Lean:** none. Status: *conjecture* (Tate conjecture for the last part). The page's weights of
`H^{2n}_c`, `H^{2n-1}_c` must be shifted by `ρ`.

**12.78 — A programme (p. 94).** For `f : X → Y` smooth proper and `F` twisted-constant, does
`L(X, F)` modulo the `L(f^{-1}(Y'), F)` recover the fundamental birational invariants of the generic
fibre?
**Lean:** none. Status: *not formalised*.
A programme, with his « ?? »; `ℓ`-adic `L`-functions are not in Mathlib.

### III. Weights and levels; abstract constructions (pp. 95–166)

**12.79 — A counterexample (p. 100).** Two crossing lines `T ⊂ ℙ²`, `T' = {a, b}`: is
`H^1_c(X) → H^1_c(Ỹ)` injective (« inj ? »)?
**Lean:** none. Status: *not formalised*. The modern reading computes: no (the weight-`0` class
dies on the normalisation).

**12.80 — Tables for `H^1`, `H^2` (p. 103).** Weights and levels in the proper and smooth cases;
semisimplicity of the pure pieces; `H^2_!` mixing weights « dans le mauvais sens ».
**Lean:** none. Status: *not formalised* (theorems of Deligne, Hodge III and Weil II).

**12.81 — Proposition 1 (p. 104).** `X` smooth quasi-projective of dimension `n`: `H^i_c(X)` has
weights in `[0, i]`, the weight-`i` part the image in `H^i(X')`; for `i ≥ n` level `≤ 2n - i`,
weights `≥ 2(i - n)`, the piece of weight `2(i - n) + k` of level `≤ k`.
**Lean:** none. Status: *not formalised*. A theorem (Deligne, Hodge III, 1974; Weil II, 1980).
The count is within reach as in `Folder12ImmersionLevel.lean`.

**12.82 — Corollaire 1 (p. 105).** By duality `H^i(X)` has weights in `[i, 2n]`, the levels as
listed.
**Lean:** none. Status: *not formalised* (as 12.81).

**12.83 — Non-proper, non-separated, singular (pp. 105–107, A) (2)–(4)).** For `X` arbitrary,
`H^i(X)` effective of weight `≤ 2 inf(i, n)` and level `≤ inf(i, n)`; `H^i_c` of weight `≤ i`.
**Lean:** none. Status: *not formalised* (theorem: Deligne, Hodge III, 8.2.4 over `ℂ`; Weil II).
The margin asks whether the level is `≤ 2n - i` in the non-separated case.

**12.84 — B) Twisted coefficients (pp. 106–107).** For `F = R^j f_* ℚ_ℓ`, `f` smooth projective:
degeneration by Deligne, `H^i(X, F)` a piece of `H^{i+j}(Y)`, weights in `[i + j, 2n + 2j]`.
**Lean:** none. Status: *not formalised* (Deligne, Publ. IHÉS 35, 1968). Three margin questions;
the weights are `≥ j` since `≥ i + j`.

**12.85 — C) Effective coefficients of weight and level `j` (p. 108).** `H^i(X, F)` of weight
`≤ inf(2i, 2n)`, level `≤ inf(i, n)`.
**Lean:** none. Status: *not formalised*.
He marks the claim « ? » in the margin and breaks off. As written the bounds lack `j`: for `X` a
point, `H^0(X, F) = F` has weight `j` (by hand); the modern reading's `+ 2j`, `+ j` are the forms p.
119 asks about with « ? » (12.98). `ℓ`-adic sheaves are not in Mathlib.

**12.86 — Lemme 2.2 (p. 110).** « Spécial de poids `i` » is stable under sums, tensor products
(weights add), pull-backs, `F ↦ F̌(-i)`; `ℚ_ℓ(-i)` is special of weight `2i`.
**Lean:** none. Status: *not formalised*. d) needs the relative hard Lefschetz theorem (Deligne,
Weil II).

**12.87 — Corollaire 2.3 (p. 110).** `F` special of weight `i`, `n ≥ i`: `F̌(-n)` special of
weight `2n - i`.
**Lean:** none. Status: *not formalised*.

**12.88 — Proposition 3.3 (p. 111).** « Effectivement admissible à poids dans `P` »: stable under
constructible subsheaves, quotients, sums, extensions, tensor (`P + P'`), base change; d) duality
`F̌(-n)` with weights in `2n - P`.
**Lean:** none. Status: *not formalised*. Both transcriptions write `2n - P = {n - i}`; the
reading takes `{2n - i}` and the twist `(-n)`. Statement 3.2 of the same page, which he arrows to
precede the Proposition, is 12.120.

**12.89 — Proposition 4.2 (p. 112).** The same with levels `≤ ν`; d) for `n = ν + k + h`.
**Lean:** none. Status: *not formalised*. The twist in d) is overwritten; read `(-n)`.

**12.90 — Théorème 5.1 (pp. 112–113).** `f` separated of finite presentation, fibres of
dimension `≤ n`, `F` strictly special of weight `j`: `R^i f_! F` effectively admissible, weights
`≤ i + j`, levels `≤ inf(i + j, 2n - i + j)`; for `i ≥ n` weights in `[2(i - n), i + j]`, the
weight `2(i - n) + k` of level `≤ k`.
**Lean:** none. Status: *not formalised*. A theorem today (Deligne, Weil II, and the
decomposition theorem of 1968, which gives a direct summand where the page has « quotient d'un
sous-faisceau »).

**12.91 — Corollaire 5.2 (p. 113).** Under the « semi-simplicité » part of Tate's conjectures, the
same for `F` effectively admissible of weight `≤ j`.
**Lean:** none. Status: *conjecture* (semisimplicity of Frobenius, Tate).

**12.92 — Corollaire 5.3 (p. 113).** Without Tate: `R^i f_!` of an effectively admissible sheaf is
effectively admissible.
**Lean:** none. Status: *not formalised*.

**12.93 — Corollaire 5.4 (p. 114).** Over a field, `X` smooth: `R^i f_* F` effectively admissible,
weights in `[i + j, 2n + 2j]`, levels `2n - i + j, …, 0` (`i ≤ n`: weights `i + j, …, 2(i + j)`).
**Lean:** none. Status: *not formalised*.

**12.94 — The immersion: bounds on `E_2` (p. 115).** For `f = h ∘ g`, `g` an open immersion with
normal-crossings complement, `h` proper: `E_2^{p0}` of weight `≤ p`, level
`≤ inf(p, 2n - 2 - p)`; `E_2^{pq}` of weight `≤ p + 2q`, level `≤ inf(p, 2n - 2q - p)`;
margin `p + 2q ≤ 2n`.
**Lean:** `Grothendieck.Folder12.PageBounds` (the bounds as hypotheses). Status: *not formalised*.
The geometry (purity, the spectral sequence, the factorisation by resolution) is not in Lean; the
structure records the page's bounds as assumptions.

**12.95 — The summary line (p. 115).** « niveau `≤ Inf(i, 2n - 2 - i)` » for `R^i f_*`.
**Lean:** `Grothendieck.Folder12.not_summary_bound`, `level_zero_general`. Status: *refuted*. For
`n = 2`, `E_2^{1,1}` satisfies the page's bounds with level `1`, where the line gives `0`. Page 119
has `n - 1`, not `n - 2`. `not_summary_bound` is a counterexample in the model of the page's own
bounds; that the line is false geometrically is shown by hand (not formalised, no étale
cohomology in Mathlib): `X` the affine cone over a smooth plane cubic `E` minus its vertex
(regular, `n = 2`), `f` the open immersion into the cone, `i = 2`. The stalk of `R^2 f_* ℚ_ℓ` at
the vertex is `H^2` of the punctured neighbourhood, a `𝔾_m`-bundle over `E` of nonzero degree, so
by the Gysin sequence it is `H^1(E)(-1)`, of weight `3` and level `1`, where the line gives `0`
(in the factorisation of p. 115, `Y'` the blow-up of the vertex, `Z = E`, it is `E_2^{1,1}`). It
agrees with the boxed `inf(i, n - 1) = 1` of p. 119. *Refuted* rests on the Lean counterexample in
the bounds model, with this geometric case by hand.

**12.96 — The tables by rows (p. 117).** Weights and levels of `E_2^{i-q, q}` for `i ≤ n - 1` and
`i ≥ n`.
**Lean:** `Grothendieck.Folder12.exists_weight_eq`, `exists_level_eq`, `weight_eq_two_mul`,
`level_add_one_eq`. Status: *partial*. The maxima are attained; the lower bounds of the weights and
the pairing of weights with levels column by column (overwritten on the page) are not formalised.

**12.97 — The box (p. 119).** Constituents of `R^i f_* ℚ_ℓ` have weight `≤ 2 inf(i, n)` and level
`≤ inf(i, n - 1)`.
**Lean:** `Grothendieck.Folder12.weight_le`, `level_le_sharp`, `level_le`, `boxed`. Status:
*partial*. The count is proved from the bounds of p. 115; the geometric inputs and the passage
from `E_2` to the abutment (a constituent comes from some `E_2^{p,q}`, not on the sheets) are
hypotheses. The bound itself is a theorem over `ℂ` (the modern reading's proof by Durfee's weight
spectral sequence and Hodge III 8.2.4).

**12.98 — Extensions with « ? » (p. 119).** For `F` special of weight `j`, « poids
`≤ 2 Inf(i, n) + j ?` », level `+ j`; the relative case, « peut-on le remplacer par `n - 1` … ? ».
**Lean:** none. Status: *not formalised*.
Two questions with « ? » (the bounds with `+ j` for `F` strictly special of weight `j`; the relative
case, and whether `n` can become `n - 1`), not decided here. The count of p. 119 itself is 12.97.

**12.99 — Point 2) (p. 121).** For `F = R^d φ_* ℚ_ℓ` from a square over `X → Y`, `R^i f_* F` is a
piece of `R^{i+j}(fφ)_* ℚ_ℓ` « par Deligne »; bounds on weight and level.
**Lean:** none. Status: *not formalised*.

**12.100 — Admissible sheaves of type `≤ d`; Lemme 1 (p. 124).** Locally a finite filtration with
pieces sums of `R^n g_* ℚ_ℓ`, `g` projective smooth with fibres of dimension `≤ d`; Lemme 1: a thick
abelian subcategory.
**Lean:** none. Status: *reading to check*.
The pieces of the definition: ours reads `gr^i` isomorphic to « sommes directes » of sheaves
`R^n g_*(ℚ_ℓ)` (doubtful, a margin insertion), the second transcription to a « quotient ess. const.
… d'un sous-quotient » of such a sheaf. With direct sums the stability under subobjects is not
justified; with sub-quotients the definition is the modern reading's and Lemme 1 follows by its
sketched proof. `ℓ`-adic sheaves are not in Mathlib.

**12.101 — Lemme 2 (p. 124).** Stable under inverse images, « trivial ».
**Lean:** none. Status: *not formalised*.

**12.102 — Lemme 3 (pp. 126–132).** `f` of relative dimension `≤ d'`, `F` of type `≤ d`:
`R^i f_! F` of type `≤ d + d'`, by induction, Artin's good neighbourhoods and resolution.
**Lean:** none. Status: *not formalised* (`ℓ`-adic; resolution).

**12.103 — Proposition 1 (pp. 132–136).** `i : U → X` open, `X` excellent of dimension `≤ d`, `F`
`d'`-admissible: `R^n i_* F` is `(d + d' - 1)`-admissible. The proof reduces to `R^n j_* ℚ_ℓ`,
« qui reste à traiter…!! ».
**Lean:** none. Status: *reading to check*.
The index is overwritten: ours « `d + d' - 1` », doubtful; the second transcription `d + d' - 1`
corrected from `- 2` (or `d + d' 1`). On the facsimile (23 December 2026) a `2` is struck and a `1`
written above it; the label is « Proposition 1 » (an underlined `1`; the second transcription read
« 4 », now « 1 » or « 4 »). With `- 1` it
fails over a finite field for `F = ℚ_ℓ` (by hand: a curve minus a point, where
`R^1 i_* ℚ_ℓ = ℚ_ℓ(-1)` has type `1`, not `0`); `d + d'` is what purity gives. The proof stops at «
qui reste à traiter…!! ». `ℓ`-adic sheaves and purity are not in Mathlib.

**12.104 — Smooth isomotifs and smooth motives (pp. 139–140).** Definitions; motives over `S` →
motives over `K` fully faithful, `Hom` finitely generated, abelian; the functor to smooth isomotifs
exact, essentially surjective, with kernel the finite groups unramified over each `S[1/ℓ]`; `⊗`,
`Hom`; `R^i f_*(ℤ_X)`.
**Lean:** none. Status: *conjecture* (motives assumed; the independence of `ℓ` for
non-ramification is conjectural in general).

**12.105 — Group schemes and good reduction (pp. 140–141).** The functor `𝔓(A)` from proper smooth
commutative group schemes to smooth motives is fully faithful; its essential image asks whether
`T_ℓ(A)` unramified for all `ℓ` forces good reduction: yes in dimension `1` and in characteristic
`0`, perhaps not for `S` regular local of dimension `2` of mixed characteristic; « Pb » on
pull-backs of smooth motives.
**Lean:** none. Status: *not formalised*.
A question on good reduction: yes for `S` of dimension `1` (the Néron–Ogg–Šafarevič criterion,
Serre–Tate, Ann. of Math. 88, 1968), and he expects it in characteristic `0`; « peut-être pas » for
`S` regular local of dimension `2` of mixed characteristic, not decided here. The « Pb » on
pull-backs of smooth motives stays open on the page. Abelian schemes are not in Mathlib.

**12.106 — The pseudo-abelian envelope (pp. 143–145).** `𝓜^#` of pairs `(X, π)`, `π² = π`;
`X ↦ (X, id)` fully faithful; for `𝓒` with images of projectors,
`Fonc_add(𝓜^#, 𝓒) ≃ Fonc_add(𝒱, 𝓒)`, quasi-inverse `ψ(H)(X, π) = Im H(π)`.
**Lean:** `Grothendieck.Folder12.toKaroubi_full_faithful`, `restriction_isEquivalence`. Status: *partial*.
Mathlib's Karoubi envelope is `𝓜^#` (a morphism `(X, π) → (X', π')` is an `f` with `π' f = f = f π`,
equivalent to the page's quotient); `X ↦ (X, id)` is fully faithful and, for a target with images of
projectors, restriction along it is an equivalence, with quasi-inverse `Im H(π)`. Stated for all
functors; the restriction to additive functors on both sides is not formalised.

**12.107 — Semisimplicity (pp. 145–147).** If the `Fl(X, X)` are finite-dimensional semisimple,
`𝓜` is abelian semisimple: (i) chain conditions; (ii) every morphism is `A ⊕ B → B ⊕ C`,
`(a, b) ↦ (b, 0)`; p. 146: for `u` in a semisimple ring there is `v` with `vu = π`, `uv = ϖ`
idempotents.
**Lean:** `Grothendieck.Folder12.exists_regular`, `page_one_forty_six`. Status: *partial*.
The ring lemma of p. 146 is proved as written: in a semisimple ring every `u` has `v` with `vu = π`,
`uv = ϖ` idempotents, `πv = v`, `uπ = u`, `ϖu = u`, `vϖ = v`, `uπ' = 0`, `ϖ'u = 0` (from `uvu = u`,
through a complement of the left ideal `Ru`). That `𝓜^#` is then abelian semisimple (Jannsen's
lemma, Invent. Math. 107, 1992) is not formalised. The page states (ii) for monomorphisms with a
formula that is not a monomorphism; it is the normal form of any morphism.

**12.108 — Tensor structures (p. 148).** Biadditive functors extend to the envelopes; a symmetric
associative unital `⊠` gives `⊗`; in characteristic `0`, `⊗^n`, `∧^n`, `S^n` as images of
idempotents of `ℚ[𝔖_n]`.
**Lean:** `Grothendieck.Folder12.isIdempotentElem_symmetriser`. Status: *partial*.
In characteristic `0` the symmetriser of `ℚ[𝔖_n]` is idempotent, so `S^n(M)` is the image of a
projector; the extension of biadditive functors to the envelopes and the other Schur functors are
not formalised.

**12.109 — Faithfulness (p. 149).** For `T` exact: faithful ⟺ `T(M) = 0 ⇒ M = 0` ⟺ conservative
⟺ injective on the `End(M)`.
**Lean:** none. Status: *not formalised*.
True for an exact functor between abelian categories (faithful ⟺ kills no nonzero object ⟺
conservative; injectivity on every `End(M)` gives it on `Hom(M, N)` inside `End(M ⊕ N)`), by hand;
not formalised. The sentence after the brace breaks off.

**12.110 — The example of varieties (pp. 149–151).** Correspondences of degree `0` modulo
`ℓ`-adic homological equivalence; if hom = num and the Hodge inequality hold, the `End` are
Castelnuovo–Weil algebras, `𝓜` is semisimple; `T_ℓ` exact, faithful, conservative; Hodge, De Rham,
Betti functors; Künneth makes `T_ℓ` a `⊗`-functor.
**Lean:** none. Status: *conjecture* (standard conjectures D and of Hodge type; the
`⊗`-compatibility needs the commutativity constraint modified by Koszul signs, i.e. the Künneth
conjecture C). Semisimplicity holds for numerical motives without conjecture (Jannsen).

**12.111 — Grading and the Tate object (pp. 151–153).** Central projectors `π_i` give
`𝓜 = ∏ 𝓜^i`, a graded `λ`-ring; `Λ(-1)` of degree `p` with `M ↦ M(-1)` fully faithful; `𝓜̃` the
pseudo-colimit, periodic of period `p`.
**Lean:** none. Status: *not formalised*.
The abstract construction (central projectors `π_i`, the graded `λ`-ring, the Tate object of degree
`p`, the pseudo-colimit `𝓜̃`) is formal but not formalised (gradings and pseudo-colimits of Karoubi
envelopes are not in Mathlib). In geometry the `π_i` are the Künneth projectors (standard conjecture
C).

**12.112 — Level, third version (p. 154).** Level `≤ i - kp` is a thick subcategory;
`𝓜^i ≃ 𝓟^i × 𝓟^{i-p}(-1) × 𝓟^{i-2p}(-2) × ⋯`, `𝓟^j` the primitive motives; the products through
the projections.
**Lean:** none. Status: *not formalised*.
The decomposition by primitive motives follows from thickness and the full faithfulness of the twist
in a semisimple category; not formalised. The page writes `K_{i,k}` for `K_{i+j,k}`. Its shadow on
classes (`ξ^a p`, `p` primitive) is 12.38–12.39.

**12.113 — Duals and bilinear forms (pp. 155–156).** `M^* = Hom(M, Λ(-i))` of degree `i`;
`Hom(M, N(-i)) ≃ M^* ⊗ N`; `M̌ = Hom(M, Λ(0))`; `B(M, N) ≃ Hom(M, N^*) ≃ Hom(N, M^*)`;
`M → N^*` mono ⟺ `N → M^*` epi, the same for `M = N` (« ? » on the page).
**Lean:** `Grothendieck.Folder12.injective_iff_surjective_flip`, `injective_iff_surjective_self`. Status: *partial*.
For finite-dimensional vector spaces (a realisation), `M → N^*` is injective iff `N → M^*` is
surjective, and for `M = N` injective iff surjective: the « ? » is answered yes. The statement in
`𝓜` (lengths in a semisimple category with duals) is not formalised.

**12.114 — Involutions (p. 157).** `u' = α̃^{-1} ∘ ^t u ∘ β̃`; `(u ± v)' = u' ± v'`,
`(uv)' = v'u'`, `1' = 1`, `u'' = u` for forms of the same type; `End(M)` an involutive
`ℚ`-algebra; changing forms, `u'' = A^{-1} u' B`.
**Lean:** `Grothendieck.Folder12.adj`, `adj_add`, `adj_mul`, `adj_one`, `adj_adj`, `adj_change`. Status: *partial*.
For Gram matrices `α`, `β` of nondegenerate forms, `u' = α^{-1} ᵗu β` satisfies
`(u + v)' = u' + v'`, `(uv)' = v'u'`, `1' = 1`, and `u'' = u` when both forms are symmetric or both
alternating (`ᵗα = εα`, `ᵗβ = εβ`, `ε² = 1`; for mixed types `u'' = -u`, by hand); the change of
forms gives `A^{-1} u' B`. The transpose through `M^* = Hom(M, Λ(-i))` in `𝓜` is not formalised.

**12.115 — Axioms on the fundamental forms (p. 160).** Sets `Φ_X` of forms `φ_i` on
`\underline{h}^i(X)`: (i) sums, (ii) tensor products, (iii₀) positive on `h^0`, (iii)
`Tr(s_u^{(i)} u^{(i)}) ≥ 0` with equality only if `u^{(i)} = 0`.
**Lean:** none. Status: *conjecture* (Weil's positivity, from the standard conjecture of Hodge
type; a theorem in characteristic `0`). The page writes `u^{(i)} : h^i(Y) → h^i(Y)` for
`h^i(Y) → h^i(X)`.

**12.116 — Riemann algebras and the sign (p. 158).** The `End(h^i(X))` are algebras with positive
involution, hence semisimple; `φ_i ↦ ε_i φ_i` keeps (i), (iii); (iii₀) and (ii) force
`ε_i = ε^i`; the sign is fixed by the polarisations of abelian varieties.
**Lean:** `Grothendieck.Folder12.sign_eq_pow`, `isSemisimpleRing_of_trace_pos`. Status: *partial*.
A finite-dimensional `ℚ`-algebra with `Tr(u'u) > 0` for `u ≠ 0` is semisimple (for `x` in the
radical, `x'x` is nilpotent, of trace `0`), and signs with `ε_iε_j = ε_{i+j}` are `ε_i = ε_1^i`.
That the `End(h^i(X))` are Riemann algebras is axiom (iii) of p. 160 (12.115, conjecture); fixing
the sign by the polarisations of abelian varieties is not formalised. Lean's trace is that of left
multiplication on `A` and `σ` is any map (not assumed an involution); the page's positivity is a
trace on `h^i`, in a faithful representation. The same proof works there (a nilpotent `x'x` has
trace `0` in any representation), but that version is not the one stated.

**12.117 — (iii bis) and equivalent forms (p. 162).** (iii) ⟺ the form induced by `φ_{2i}` on
`Hom(Λ(-i), h^{2i}(X))` is definite positive (given (ii), (iii₀), duality); for `φ, ψ ∈ Φ_X` with
`ψ̃ = φ̃ A`, `Tr(u u' A) ≥ 0`, so `A` is in the positive cone: the same Riemannian structure.
**Lean:** `Grothendieck.Folder12.nonneg_quadratic_of_trace`. Status: *partial*.
Over `ℝ`, with the transpose as involution, `Tr(u u' A) ≥ 0` for every `u` and `A` self-adjoint
force `ᵗv A v ≥ 0` for every `v`: `A` is in the closed positive cone. The equivalence (iii) ⟺ (iii
bis) and a general Riemann algebra are not formalised. The page writes `φ_i` for `φ_{2i}`. The
hypothesis `Aᵀ = A` of `nonneg_quadratic_of_trace` is not used by the proof (`Tr(vvᵀA) = vᵀAv` for
any `A`); the statement is kept as it is.

**12.118 — Forms on an effective motive (p. 164).** For `M` embedded by `λ`, `μ` in `h^i(X)`,
`h^i(Y)`, the induced forms are definite and equivalent:
`Tr (μuλ')'(μuλ') = Tr u'u`; hence a class `Ψ_M`.
**Lean:** `Grothendieck.Folder12.trace_adj_comp`. Status: *partial*.
The page's computation `Tr (μuλ')'(μuλ') = Tr u'u` is proved for matrices (`λ'λ = id`, `μ'μ = id`
for the induced forms, cyclicity of the trace). Definiteness of `φ_0`, `ψ_0` and their equivalence
rest on axiom (iii) (12.115, conjecture).

**12.119 — Twists and non-effective motives (p. 166).** `B(M(-1), M(-1)) ≃ B(M, M)`; that
`Ψ_{M(-1)}` corresponds to `Ψ_M` « doit pouvoir se faire », reduced by (ii) to
`1 ∈ Ψ_{Λ(-1)}`; hence positive forms on all motives. The folder ends here.
**Lean:** none. Status: *conjecture*.
Axioms of p. 160 (12.115). The reduction by (ii) to `1 ∈ Ψ_{Λ(-1)}` is formal, and « la vérification
dans le cas classique est triviale »; the general verification is announced (« doit pouvoir se faire
»), not written.

### Statements registered after the review (numbered after 12.119)

Added in answer to the review (M6), numbered after the last row so that the numbers already cited
stay valid.

**12.120 — 3.2 (p. 111).** (`S` quasi-compact, « sép. » doubtful in ours, « qu. sép. » in Book II.)
`F` is effectively admissible with weights in `P` iff there is a partition of `S` into subschemes
`S_i ↪ S`, immersions of finite presentation, with `F|S_i` admitting a filtration whose successive
quotients are special of weight in `P`. Numbered 3.2 (over a struck 3.2 on the Proposition), inside
the proof of 3.3 (« Notons d'ailleurs »), arrowed by him to precede Proposition 3.3; it is used for
d). A labelled characterisation, not a definition.
**Lean:** none. Status: *not formalised* (`ℓ`-adic sheaves are not in Mathlib; no proof is written
on the page).

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 12.1 | 1 | § 2–3 | | — | conjecture | Standard conjectures; Jannsen for numerical motives. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.2 | 1 | § 4 | | — | reading to check | Variance; exponent `°`. |
| 12.3 | 1 | § 4 | | — | conjecture | Standard conjectures. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.4 | 1 | § 5 | | — | conjecture | Universal property of pure motives. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.5 | 2 | § 6 | | `Grothendieck.Folder12.page_two_twist_ne`, `twistWeight_corrected` | corrected | Twist `(i-n)/2`, not `(n-i)/2`. |
| 12.6 | 2 | § 6 | Lefschetz | — | conjecture | Lefschetz standard conjecture. [map: S1](conjectures.md#s1-standard-conjecture-of-lefschetz-type) |
| 12.7 | 2–3 | § 6 | resolution, standard conj. | — | conjecture | Generalised Hodge conjecture (coniveau). [map: H2](conjectures.md#h2-generalised-hodge-conjecture) |
| 12.8 | 3–4 | § 7 | | — | not formalised | Saavedra; Deligne–Milne. |
| 12.9 | 4–5 | § 7, Cor. | | — | not formalised | Deligne 1990. |
| 12.10 | 5 | § 8 | | — | not formalised | « à expliciter »; no cycles in Mathlib. |
| 12.11 | 5–6 | § 8 | | — | conjecture | Standard conjectures. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.12 | 6 | § 8 | | `Grothendieck.Folder12.no_ringHom_quaternion` | partial | No ring map `ℍ[ℚ] → M_2(ℚ)`; Deuring not formalised. |
| 12.13 | 6 | § 8 | | — | conjecture | Standard conjectures. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.14 | 6–8 | § 9, `(*)` | Tate, Hodge | — | conjecture | `(*)` epi, iso under Tate. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.15 | 8–9 | § 9, NB | | — | conjecture | [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.16 | 9–11 | § 10 | | — | conjecture | Box formal given the data. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 12.17 | 11 | § 10 | | — | conjecture | Tate conjecture. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.18 | 11–12 | § 10 | | — | conjecture | Tate over finite fields. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.19 | 12–13 | § 10 | | — | conjecture | [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.20 | 14 | § 12 a) | | — | not formalised | Tannakian theorem. |
| 12.21 | 14–15 | § 12 | | `Grothendieck.Folder12.barOp_i₁`, `page_fifteen_conj_ne` | corrected | `\overline{i_1(λ)} = i_2(λ̄)`. |
| 12.22 | 15 | § 12 b), box | | `Grothendieck.Folder12.det_tate` | proved | |
| 12.23 | 15–16 | § 12 c) | | `Grothendieck.Folder12.sub_one_pow_eq_zero` | partial | `H` unipotent; `H(α)` not built. |
| 12.24 | 16–18 | § 13 | | — | not formalised | Mumford; Deligne. |
| 12.25 | 18 | § 13 | | — | conjecture | Hodge conjecture. [map: H1](conjectures.md#h1-hodge-conjecture) |
| 12.26 | 22–25 | 1)–4) | | — | conjecture | Mixed motives. [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.27 | 25–27 | 5) | | — | conjecture | `ℤ_S` for `ℚ_S`; purity shift. [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.28 | 27–28 | 6) | | — | conjecture | Cancellation. [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.29 | 28 | 7) | | — | conjecture | [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.30 | 29 | 8) | | — | conjecture | Independence of `ℓ`. [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.31 | 29–30 | 8), boxes | `End(1) = ℚ` | — | conjecture | Conjecture C; Katz–Messing over finite fields. [map: S2](conjectures.md#s2-standard-conjecture-of-künneth-type) |
| 12.32 | 30–33 | 9) 1° | | — | conjecture | Weight filtration. [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.33 | 33 | 9) | | — | conjecture | By twisting only even `i`; not called false. [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.34 | 34–35 | 9) b) | | — | conjecture | [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.35 | 35–36 | 10) | | — | conjecture | Settled negatively (Kummer, `DM`). [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.36 | 36 | 10) | | `Grothendieck.Folder12.mapDomain_injective_xi` | proved | |
| 12.37 | 37–38 | 10) | | `Grothendieck.Folder12.SimpleClasses.xi_weight` | corrected | `ξ` of degree `2`. |
| 12.38 | 38–39 | 10) | | `Grothendieck.Folder12.SimpleClasses.page_thirtynine_table_ne`, `mem_D_weight_iff`, `level_eq_iff` | corrected | Table and quotient recomputed; `⋃_{α ≥ 0}` for `α ≥ 1` in the definition of `σ_i` (`prim`). |
| 12.39 | 39–40 | 10), N.B. | | `Grothendieck.Folder12.SimpleClasses.prim_decomposition_unique` | partial | Additive part only. |
| 12.40 | 40 | 10) | | — | conjecture | Hodge standard conjecture. [map: S3](conjectures.md#s3-standard-conjecture-of-hodge-type) |
| 12.41 | 41–42, 57 | 11) | `X` smooth | — | conjecture | Generalised Hodge conjecture; `n - p` for `n - 2p`. [map: H2](conjectures.md#h2-generalised-hodge-conjecture) |
| 12.42 | 42 | 11), box | | — | conjecture | [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.43 | 42–43 | 12) | | — | conjecture | Settled in char. 0 (Gillet–Soulé; Guillén–Navarro Aznar). [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.44 | 43, 51 | 12), questions | | — | not formalised | Questions. |
| 12.45 | 44–46 | 12) | | — | conjecture | [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.46 | 47 | 12) | | — | conjecture | [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.47 | 47–48 | Question, Ex. | | — | not formalised | Questions; negative answers by hand. |
| 12.48 | 49 | Remarque | | — | not formalised | Question; Enriques surface. |
| 12.49 | 50 | | `X` smooth | `Grothendieck.Folder12.page_fifty_weight_le` | partial | Upper bound only. |
| 12.50 | 52 | 13) | | — | conjecture | Tate conjecture. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.51 | 52–53 | 13) | | — | conjecture | Weil (Deligne); Tate. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.52 | 53–54 | 13), box | | — | conjecture | Kronecker step in Mathlib. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.53 | 55–56 | 14) | | — | conjecture | Tate conjecture. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.54 | 55 | 14) | | `Grothendieck.Folder12.commutant_commutant` | partial | Double commutant. |
| 12.55 | 56 | 14), Question | | — | conjecture | Tate; Faltings for abelian varieties. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.56 | 58 | | | — | conjecture | Motivic Lie algebra. [map: G](conjectures.md#g-motivic-galois-groups-and-open-image) |
| 12.57 | 58 | | | — | conjecture | Settled negatively (homotheties; Bogomolov). [map: G](conjectures.md#g-motivic-galois-groups-and-open-image) |
| 12.58 | 59–62 | 15) | | — | conjecture | Motivic cohomology. [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.59 | 62–63 | 15) 4° | | — | conjecture | Tate–Beilinson. [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.60 | 63–64 | box | | — | conjecture | Tate conjecture. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.61 | 64, 70 | table | | — | conjecture | Inconsistent with p. 63; not refuted. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.62 | 66–68 | dualité absolue | | — | conjecture | Motivic Artin–Verdier. [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.63 | 68 | | | `Grothendieck.Folder12.finrank_ker_eq_finrank_coker_dual` | partial | Dimensions. |
| 12.64 | 70 | | | — | conjecture | Tate; Deligne for vanishing. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.65 | 72 | | | `Grothendieck.Folder12.window_iff`, `page_seventytwo_ne` | corrected | `i = 1`: `ρ ≤ 0`, not `≤ 1`. |
| 12.66 | 73–74 | 16), box | | — | conjecture | Finiteness of Ш(ℓ). [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.67 | 75–78 | (D), box | | — | conjecture | Brauer form. [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.68 | 77 | NB | | — | not formalised | `H^2 ≠ 0`. |
| 12.69 | 79 | | | — | conjecture | Birch–Swinnerton-Dyer. [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.70 | 81 | | | — | not formalised | Contradicts p. 77. |
| 12.71 | 83 | | | — | not formalised | Kummer theory. |
| 12.72 | 83 | | | — | conjecture | Artin's conjecture (Brauer). [map: A](conjectures.md#a-absolute-cohomology-and-arithmetic) |
| 12.73 | 85–87 | 17), axioms | | — | conjecture | Hodge standard conjecture. [map: S3](conjectures.md#s3-standard-conjecture-of-hodge-type) |
| 12.74 | 87–88 | 17) | axioms | — | conjecture | Formal from 12.73. [map: S3](conjectures.md#s3-standard-conjecture-of-hodge-type) |
| 12.75 | 89–90 | 18) | | `Grothendieck.Folder12.page_ninety_not_injective`, `not_injective_comp` | refuted | `L(k, 0) = 1`; `ℕ`/`ℤ` overwritten on pp. 89–90, `ℕ` read (with `ℤ` injective). |
| 12.76 | 91–92 | 18) | Weil | — | not formalised | Trace formula. |
| 12.77 | 92–93 | 18) | | — | conjecture | Tate. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.78 | 94 | 18) | | — | not formalised | Programme. |
| 12.79 | 100 | « inj ? » | | — | not formalised | Answer no. |
| 12.80 | 103 | | | — | not formalised | Deligne. |
| 12.81 | 104 | Proposition 1 | resolution, Weil | — | not formalised | Hodge III, Weil II. |
| 12.82 | 105 | Corollaire 1 | | — | not formalised | |
| 12.83 | 105–107 | A) (2)–(4) | | — | not formalised | Hodge III 8.2.4. |
| 12.84 | 106–107 | B) | | — | not formalised | Deligne 1968. |
| 12.85 | 108 | C) | | — | not formalised | His « ? »; bounds lack `j`. |
| 12.86 | 110 | Lemme 2.2 | | — | not formalised | Relative hard Lefschetz. |
| 12.87 | 110 | Corollaire 2.3 | | — | not formalised | |
| 12.88 | 111 | Proposition 3.3 | | — | not formalised | `2n - P` slip. |
| 12.89 | 112 | Proposition 4.2 | | — | not formalised | |
| 12.90 | 112–113 | Théorème 5.1 | | — | not formalised | Weil II, decomposition. |
| 12.91 | 113 | Corollaire 5.2 | Tate (semisimplicity) | — | conjecture | Semisimplicity of Frobenius. [map: T1](conjectures.md#t1-tate-conjecture) |
| 12.92 | 113 | Corollaire 5.3 | | — | not formalised | |
| 12.93 | 114 | Corollaire 5.4 | | — | not formalised | |
| 12.94 | 115 | `E_2` bounds | | `Grothendieck.Folder12.PageBounds` | not formalised | Hypotheses in Lean. |
| 12.95 | 115 | summary line | | `Grothendieck.Folder12.not_summary_bound`, `level_zero_general` | refuted | `E_2^{1,1}`, `n = 2`; geometric case by hand (punctured cone over a plane cubic). |
| 12.96 | 117 | tables | | `Grothendieck.Folder12.exists_weight_eq`, `exists_level_eq`, `weight_eq_two_mul`, `level_add_one_eq` | partial | Maxima only. |
| 12.97 | 119 | box | `PageBounds`, abutment | `Grothendieck.Folder12.weight_le`, `level_le_sharp`, `level_le`, `boxed` | partial | Count proved; geometry assumed. |
| 12.98 | 119 | « ? » | | — | not formalised | Questions. |
| 12.99 | 121 | 2) | | — | not formalised | |
| 12.100 | 124 | Lemme 1 | | — | reading to check | « sommes directes » / « sous-quotient ». |
| 12.101 | 124 | Lemme 2 | | — | not formalised | |
| 12.102 | 126–132 | Lemme 3 | resolution | — | not formalised | |
| 12.103 | 132–136 | Proposition 1 | | — | reading to check | Index overwritten; `- 1` fails by hand. |
| 12.104 | 139–140 | motifs lisses | | — | conjecture | [map: X](conjectures.md#x-mixed-motives-over-a-base) |
| 12.105 | 140–141 | | | — | not formalised | Question; Néron–Ogg–Šafarevič in dim. 1. |
| 12.106 | 143–145 | enveloppe | | `Grothendieck.Folder12.toKaroubi_full_faithful`, `restriction_isEquivalence` | partial | Mathlib `Karoubi`; all functors. |
| 12.107 | 145–147 | | semisimple `End` | `Grothendieck.Folder12.page_one_forty_six` | partial | p. 146 lemma; Jannsen not formalised. [map: S5](conjectures.md#s5-semisimplicity-of-motives) |
| 12.108 | 148 | | char. 0 | `Grothendieck.Folder12.isIdempotentElem_symmetriser` | partial | `S^n` only. |
| 12.109 | 149 | | | — | not formalised | True; by hand. |
| 12.110 | 149–151 | Exemple | hom = num, Hodge | — | conjecture | Standard conjectures C, D, Hodge. [map: S5](conjectures.md#s5-semisimplicity-of-motives) |
| 12.111 | 151–153 | | | — | not formalised | Abstract; conjecture C in geometry. [map: S2](conjectures.md#s2-standard-conjecture-of-künneth-type) |
| 12.112 | 154 | Niveau | | — | not formalised | `K_{i+j,k}`. |
| 12.113 | 155–156 | Duals | | `Grothendieck.Folder12.injective_iff_surjective_flip`, `injective_iff_surjective_self` | partial | Vector spaces; « ? » yes. |
| 12.114 | 157 | Involutions | | `Grothendieck.Folder12.adj_mul`, `adj_adj`, `adj_change` | partial | Matrices. |
| 12.115 | 160 | axioms | | — | conjecture | Hodge standard conjecture. [map: S3](conjectures.md#s3-standard-conjecture-of-hodge-type) |
| 12.116 | 158 | | | `Grothendieck.Folder12.isSemisimpleRing_of_trace_pos`, `sign_eq_pow` | partial | Riemann ⇒ semisimple. [map: S5](conjectures.md#s5-semisimplicity-of-motives) |
| 12.117 | 162 | (iii bis) | | `Grothendieck.Folder12.nonneg_quadratic_of_trace` | partial | Over `ℝ`. |
| 12.118 | 164 | | | `Grothendieck.Folder12.trace_adj_comp` | partial | The trace identity. |
| 12.119 | 166 | | | — | conjecture | Axioms of p. 160. [map: S3](conjectures.md#s3-standard-conjecture-of-hodge-type) |
| 12.120 | 111 | 3.2 | | — | not formalised | `ℓ`-adic sheaves. |

Totals: proved 2, corrected 5, refuted 2, partial 16, not formalised 37, conjecture 55, reading to
check 3; 120 statements.

## 5. Divergences and doubts

1. **False on the page, in Lean** (step 9 and before). 12.95 (p. 115, the summary line,
   `not_summary_bound` in the model of the page's bounds; geometrically false by hand, the punctured
   cone over a plane cubic); 12.75 (p. 90, `L` « injectif »: the class of `(k, 0)` has `L = 1`,
   `page_ninety_not_injective`). Corrected, with the original refuted and the correction proved:
   12.5 (p. 2, the twist `(n-i)/2`), 12.21 (p. 15, `\overline{i_1(λ)} = i_2(λ)`), 12.37–12.38
   (pp. 38–39, `ξ` of degree `1` and the table built on it), 12.65 (p. 72, the « i.e. » at
   `i = 1`). For 12.65, 12.75 and 12.5 the facsimile was read (no crop committed): the formulas are
   written as transcribed and not struck.
2. **Hypotheses Lean adds.** `PageBounds` (12.94–12.97) records the bounds of p. 115 as
   hypotheses; `boxed` assumes that a constituent of `R^i f_*` comes from some `E_2^{p,q}` with
   `p + q = i`, which is not on the sheets; subtraction on `ℕ` is truncated (it only weakens the
   hypotheses). In step 9 every geometric input is a hypothesis or a model: the weights of the
   pieces of `H^i` (12.49, 12.65), the endomorphism algebra of a supersingular curve (12.12), the
   semisimple action of `𝒰^i ⊗ ℚ_ℓ` (12.54), `h^1` of an elliptic curve as the Hodge structure of
   12.21, the classes of simple motives with weight and twist (`SimpleClasses`, 12.36–12.39), the
   realisation by vector spaces or matrices for the forms of pp. 156–164 (12.113–12.118).
3. **Not called false, although suspected at step 0.** 12.33 (`𝓖_i ≃ 𝓖_0` for odd `i`: no twist
   gives it, no other equivalence is excluded); 12.47, 12.48 (questions with « ?? », answered no by
   hand); 12.61 (an inconsistency between pages of a conjectural framework); 12.85 (his own « ? »);
   12.100 and 12.103 (the readings differ or are overwritten: *reading to check*). Two of his
   conjectures are settled negatively by known theorems, not in Lean: 12.35 (`Ext^1 ≠ 0`, Kummer
   extensions) and 12.57 (the homotheties, Bogomolov).
4. **What Mathlib lacked.** No algebraic cycles, Weil or étale cohomology, `ℓ`-adic sheaves,
   motives or mixed motives, affine group schemes and Tannakian categories in characteristic `0`,
   abelian schemes, the Grothendieck ring of varieties; no categorical trace in rigid categories;
   no extension of additive functors to the Karoubi envelope restricted to additive functors. Used
   from Mathlib: the Karoubi envelope (`toKaroubi`, `karoubiUniversal`), Jacobson's density theorem
   (double commutant), Artinian rings and their nilpotent radical, quaternions, `charpolyRev`, dual
   maps, `GroupAlgebra.average`.
5. **Conjectures named**: standard conjectures (Lefschetz B, Künneth C, D, Hodge type), Tate
   conjecture with semisimplicity, Hodge conjecture, generalised Hodge conjecture (coniveau), the
   formalism of mixed motives (abelian category, weight filtration, independence of `ℓ`,
   cancellation), Beilinson's and Tate–Beilinson conjectures on motivic cohomology, motivic
   Artin–Verdier duality, finiteness of Ш, Birch–Swinnerton-Dyer, Artin's conjecture on the
   Brauer group, the Mumford–Tate-type statement of p. 58. Settled since: the motivic Euler
   characteristic in characteristic `0` (12.43); Weil (Deligne), used in 12.51, 12.64, 12.76;
   everything in 12.80–12.93 except 12.91.
6. **Inconsistencies inside the folder**: p. 63 against pp. 64 and 70 (12.61); p. 77 against p. 81
   (12.68, 12.70); p. 31 (`ℚ(-1)` of weight `2`) against p. 38 (`ξ` of degree `1`, settled in
   Lean: 12.37); p. 39, the partition (degree `2`) against the table (degree `1`) on the same page
   (12.38).
7. **Transcriptions.** The two agree on every slip listed above. They differ on p. 8 (the boxed
   `(*)`: « isomorphisme » in ours, « épimorphisme » in the second, which the argument supports),
   on p. 132 (« Proposition 1 » / « Proposition 4 », the facsimile has `1`; and the overwritten
   index), on p. 29 (the first box: the ink is `T_ℓ(u')`, his slip, which ours had silently
   corrected), on p. 20 (points 5 and 8: `ℚ_ℓ(-n)` and « pol. car. » on the facsimile, against
   ours), on p. 36 (« sont
   nuls » doubtful in ours), on p. 124 (« sommes directes » in ours, « sous-quotient » in the
   second, 12.100) and on p. 33 (« équiv. can. » doubtful in ours); after the review, also on pp. 1,
   6, 14, 16, 115 (words with no effect on a status) and on pp. 89–90, the overwritten `ℕ`/`ℤ`
   (12.75, `ℕ` read); see `review/transcriptions.md`.
8. **Not compared line by line.** The second transcription was read on pp. 1, 2, 6, 8, 11, 15, 20, 29,
   30, 33, 36, 38, 39, 72, 89, 90, 124, 132, 146, 154, 157, and searched for the key formulas on
   pp. 111, 115, 119, 124, 126; on the other pages only the scan alignment (scan = page + 1,
   checked on pp. 1, 2, 29, 33, 115, 154) was checked. A reviewer should compare the rest.
