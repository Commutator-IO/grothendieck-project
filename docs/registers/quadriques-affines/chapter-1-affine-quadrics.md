# Chapter 1 — Affine quadrics, quadratic extensions (folder 77)

*Quadriques affines, extensions quadratiques*, notes in his hand, undated (the inventory gives
« à partir de 1977 »), folder 77: 157 facsimile pages, of which 145 are transcribed. Lean:
`Grothendieck/RingTheory/Folder77.lean` (pp. 68–71, 85, 89–98, 117–125, before this register),
`Grothendieck/LinearAlgebra/Folder77Conics.lean`, `Grothendieck/RingTheory/Folder77Extensions.lean`
and `Grothendieck/LinearAlgebra/Folder77Orthogonal.lean` (GAP #334, and #345 after the
fresh-reader review), `Grothendieck/RingTheory/Folder77Mixed.lean` (pp. 56–62 through the Lean of
folder 84, GAP #433; p. 48, #542), `Grothendieck/LinearAlgebra/Folder77Biregular.lean` (pp. 117–125,
GAP #544). Issues #304 (folder 77) and #335, method of #203 and #235.
[Back to the register](README.md).

## 1. What the chapter does

Six bundles, each under a cover in his hand whose words head the stations below. The thread is
the double cover that a quadratic form carries, and what happens to it at the prime `2`.

- **I (pp. 2–5)**, « Formes quadratiques de rg 2, droites projectives et revêtements quadr. »:
  ten categories over a scheme `S` said to be « canoniquement équivalentes » (regular binary
  forms, étale quadratic algebras with a module, tori of rank 1 with a torsor, conics with a
  divisor of degree 2, Azumaya algebras of rank 4 with an étale subalgebra, …); then the
  reflections of a conic and the boxed formula `σu*σ = u − Tr(uσ)σ`.
- **II (pp. 7–19)**, « Formes quadratiques inv. et quasi-inv. sous `D_∞`, `D_n` »: two drafts of
  the invariant conic circumscribed to a regular polygon of invariant `α = ζ + ζ⁻¹` (diagonal
  coordinates, pp. 7–12 and 17; the universal coordinates of folder 78, pp. 18, 13–16, 19); the
  `5 × 5` determinant of p. 12 and his question on its multiplicities.
- **III (pp. 21–63)**, « Extensions quadratiques », §§ 1–10: the affine envelope of a quadratic
  cover, a splitting and the sections `b`, `c`, the discriminant `𝔇 = b² − 4c`, symmetric powers
  of an affine line, the Theorem « algebra structures = divisors of degree 2 = forms with
  `q(e) = 1` », the norm; the canonical involution; the classification when `2` is invertible,
  in characteristic `2` (Artin–Schreier) and in the mixed case where `2` is only regular, in
  three successive drafts (pp. 52–57, 58–60, 61–63).
- **IV (pp. 65–87)**, « discriminant des formes quadratiques »: the determinant of the universal
  form as a sum over graphs; zero mod `2` in odd rank; `(−1)ⁿΔ = B² − 4C` in rank `2n`, `B` the
  hafnian; the ring version (Lemma p. 73, Proposition p. 77) up to the Proposition of p. 85;
  the struck rank-4 check of p. 87.
- **V (pp. 89–125)**, « Quadriques affines »: the sphere `Σ : q = −1` of a special quadratic
  module of rank 3 as the complement of the conic in the Weil restriction `X^{S[i]}` (§ 1);
  the twisted version and the sign (§ 1′, pp. 102–116, with the boxed identity of p. 116);
  biregular affine quadrics, their canonical symmetry and automorphism group (§ 1″).
- **VI (pp. 127–157)**, « Formes quadratiques. Fibrés en drapeaux quad., groupes orthogonaux »:
  the half-discriminant and regularity, `O` and `SO` in odd and even rank, isotropic flag
  schemes `Δ_H` (smooth, projective, connected fibres except one case), the Arf double cover and
  the Stein factorisation, isotropic splittings and stabilisers with their dimensions, `SO(q)`
  smooth with connected fibres, defined in even rank by the action on the Arf cover (the
  Dickson invariant).

Most of the folder works over a scheme with invertible modules, torsors and group schemes, and
that is what Mathlib lacks: quadratic algebras and forms over a scheme (and the affine envelope),
symmetric powers and Hilbert schemes of points of a line, `μ₂`- and Artin–Schreier torsors,
sheaf cohomology `H¹(S, L)`, Weil restriction, Azumaya algebras over a base and the exceptional
isomorphism `PGL₂ ≃ SO₃`, orthogonal group schemes, Grassmannians and isotropic flag schemes,
smoothness and connectedness of fibres, Stein factorisation, the Arf and Dickson invariants.
Mathlib has quadratic forms over a ring, `QuadraticAlgebra R a b` with its trace, norm,
involution and discriminant (`t² = bt − c` is `QuadraticAlgebra R (−c) b`), integrally closed
rings and fraction rings, étale algebras, matrices and determinants, elementary symmetric
functions. The Lean therefore checks the local content: identities between sections (which are
local, so a proof for a free algebra over a ring proves them), the affine case of the mixed-case
theorem, the ring statements of pp. 73–85, matrices and polynomials of parts II and V, and the
arithmetic of part VI. A row over a scheme whose affine or free case is in Lean is *partial*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| Module quadratique régulier, `δ'(q)` « discriminant divisé » | non-degenerate quadratic module, half-discriminant | `Grothendieck.Folder77.halfDisc` (universal) |
| revêtement / extension quadratique `Ω = Spec B` | quadratic cover / algebra (locally free of rank 2) | Mathlib `QuadraticAlgebra`, `Algebra.IsQuadraticExtension` |
| `Ľ = B/𝒪_S`, `E_Ω` « enveloppe affine » | the line `B/𝒪`, the affine line of linear forms equal to `1` at `e` | — |
| scindage `s`, `(b, c)`, `x² − bx + c = 0` | splitting, `t² = bt − c` | `QuadraticAlgebra R (−c) b` |
| `𝔇` (also `Δ`, `∂`, `ϑ`) | discriminant `b² − 4c` | `QuadraticAlgebra.discr` (`b² + 4a`) |
| `σ`, `u ↦ (tr u)e − u` | canonical involution | Mathlib `star` on `QuadraticAlgebra` |
| `Σⁿ(F)`, `σᵢ` | symmetric power of an affine line, elementary symmetric functions | Mathlib `Multiset.esymm` |
| `S₀ = V(2)`, `S₁ = V(4)`, `b₀`, `γ(b₀)` | reductions mod 2 and 4, square of a lift | — |
| `AQ_I`, `Δ`, `B` | universal form, its determinant, the hafnian | `Grothendieck.Folder77.polar`, `Grothendieck.Folder77.hafnian` |
| `(E, q, ω)` spécial, `γM`, `q_M = −det` | special quadratic module, pure part of a quaternion algebra | `Grothendieck.Folder77.qf` (field) |
| `Σ : q = −1`, `X`, `X^{S[i]}` | affine quadric (sphere), conic, Weil restriction | — |
| `(T, q, a)`, `π = φ(a, ·)`, `σ = id − π ⊗ a` | biregular affine quadric, canonical symmetry | `Grothendieck.Folder77.canSym` |
| `Δ_H(E, q)`, `Arf`, `Arf'`, `ε_q` | isotropic flag scheme, Arf cover, its `μ₂` twin, Dickson invariant | — |
| `O_D(q)`, `O_D(q)⁺`, `SO_D(q) = B_D(q)` | stabiliser of a flag, its unipotent part, parabolic | — |

`α = ζ + ζ⁻¹` in part II; `α` is also, on p. 35, the isomorphism `det V ≃ L` (`κ` in the reading).
The letters `E` and `Δ` change meaning from part to part (the reading lists the homonymies).

## 3. Results, in the order of the pages

Every labelled statement of the folder, and every unlabelled formula that a later page uses as a
result, is a row of the status table (§ 4), numbered `77.1` to `77.152` in the order of the
pages (p. 130 after p. 129, p. 87 after p. 86), with 77.77a added after the fresh-reader review
so that the later rows keep their numbers.

### I. Rank-2 forms, projective lines, quadratic covers (pp. 2–5): 77.1–77.7

The ten categories of pp. 2–3 (77.1) are asserted equivalent without proof; each is a category of
forms of an object with automorphism group `𝔾_m ⋊ ℤ/2` (the reading), which needs forms and
torsors over a scheme. On p. 3 he first says that `T^{∧2}` is Zariski-locally trivial, then
writes « faux » in the margin with forms over `ℝ` (77.2): he withdraws it, and the margin's point,
that `x² + y²` and `−(x² + y²)` are not equivalent over `ℝ`, is `margin_three`. The chain of
bijections of p. 5 (77.5) needs Azumaya algebras over a base. That `u ↦ σuσ⁻¹` is not a
reflection (77.6) is checked for `σ = diag(1, −1)` when `4 ≠ 0` (GAP #537). The boxed formula of p. 5,
`σu*σ = (σuσ)* = u − Tr(uσ)σ` for `σ` of trace `0` with `σ² = 1`, holds over any commutative
ring (77.7); it is the orthogonal reflection of `(M₂, det)` along `σ`.

### II. Invariant and quasi-invariant forms under `D_∞`, `D_n` (pp. 7–19): 77.8–77.23

The first draft diagonalises the rotation after adjoining `ζ` and finds the invariant forms
`az² + bxy` (77.8–77.11; over a field, a nonzero quasi-invariant form is invariant and is
`Cz² + Dxy` when `ζ⁴ ≠ 1`, and a non-degenerate one already when `ζ² ≠ 1`, so that the
invariant circumscribed conic `z² − xy` is unique, 77.13: GAP #537, #538), under « `ζ² − 1` inv., i.e. `(α² − 4)` inv. » (the facsimile: a `4`
corrected to `2` in the exponent, the factor `4` inked out). The page's determinant of their matrix, `δ(Q) = 2ab²`, is `−2ab²`
(77.12, *corrected*; the criterion « invertible iff `a`, `b` are » is unaffected). Page 12 sets up
the `5 × 5` determinant `Δ(ζ)` whose invertibility means « one conic through five vertices », sees
that it vanishes for `ζ³ = 1` and `ζ⁴ = 1`, and asks « Étudier la multiplicité dudit déterminant
? ». The answer is `Δ(ζ) = (α − 2)⁵(α + 2)²α(α + 1)²` exactly (`det_five`, 77.14): invertible
exactly when `α(α² − 4)(α + 1)` is, the divisibility he guessed. The second draft, in the
universal coordinates of folder 78, gives the values of a conic at `s₂`, `s₋₂` (77.20) and the
universal conic `q₀ = (x² − x) + (y² − y) − αxy` (77.21). There the page writes « si `α − 1`
inv. (i.e. pas de triangle) », while the factor in its own equations is `1 + α`: as written the
conclusion fails at the triangle `α = −1` (`page18_fails`), with `1 + α` it holds
(`conic_unique`). The homogenised form has `δ = −2(α + 2)` (77.16), factors as
`(x − ζy)(x − ζ⁻¹y)` (77.17), and its tangent plane along `D_ζ` is as on p. 19 (77.22). On
p. 15 the labels `f₂`, `f₃` of the frame are exchanged by overwriting, but two lines of the
inverse formulas keep the old labels, and the coefficient of `(0, 0, 1)` in `e₂` has the wrong
sign (77.18, facsimile). The struck passage of pp. 15–16 (pinned polygons, a group scheme of relative dimension 1)
is outside the count.

### III. Quadratic extensions (pp. 21–63): 77.24–77.69

The local identities of §§ 2–4 are proved with Mathlib's `QuadraticAlgebra`: trace and norm in a
splitting (77.28), the change of splitting `b' = b + 2τ`, `c' = c + τb + τ²` and the invariance of
`𝔇 = b² − 4c` (77.29–77.30), the polar form `tr ξ tr η − tr(ξη)` of the norm and `δ(N) = −𝔇`
(77.31), the basis `(1, t)` (77.32). The translation formula (33) for elementary symmetric
functions, `σᵢ(x + τ) = Σ C(n − p, i − p) τ^{i−p} σ_p(x)`, is `esymm_map_add` (77.34). The
scheme-level statements (affine envelope, `Σⁿ(F)` as an affine bundle, the obstructions in `H¹`,
Propositions 61 and p. 38) are not formalised. The Theorem of pp. 39–40 is checked in the free case:
a form with `q(e) = 1` is the norm of exactly one algebra structure with unit `e` (77.43). In rank
`n`, (74)–(75) for `R[T]/(f)` are proved over any ring, for `v` a unit (77.45, GAP #542). The
canonical involution, Hamilton–Cayley and `uσ(u) = N(u)` are in Mathlib (77.48); the
pseudo-reflection computation and the Proposition of p. 46 (`σ = id` iff `2 = 0` and `tr = 0`) are
proved (77.49–77.50). For `2` invertible, the canonical splitting `t − b/2` (77.51), the Theorem of
p. 48 over an affine base with `L` invertible (`page48_theorem`, 77.52), and `σ = −1` on `t − b/2`
(77.53); in characteristic `2`, `𝔇 = b²` and the involution is a translation (77.54–77.55). In the
mixed case the affine content is proved: uniqueness of `b₀` on a reduced `S₀` (77.58), the affine
correction `ϖ` (77.59), and the Theorem of p. 58 for `S` affine and `L` trivial — exactly one
isomorphism between two covers with the same `𝔇` and `b ≡ b'` mod 2 (`iso_unique`), the image `4 ∣
b² − 𝔇` (77.60–77.67, *partial*). Through the Lean of folder 84 (its p. 48), the same holds with `L`
invertible over an affine base (`page56_theorem`, `page58_full_faithful`, `page61_cor1`), and
Corollary 2 of p. 61 for `L` trivial and `A/2A` reduced (`page61_cor2`), all in `Folder77Mixed.lean`
(GAP #433); with `L` invertible, `φ(𝔇) = 𝔇'` alone lifts uniquely when `A/2A` is reduced
(`page61_cor2_invertible`, #542). The gluing over `S`, the density corollaries and Corollary 3 of p.
63 are not formalised.

### IV. The discriminant of quadratic forms (pp. 65–87): 77.70–77.82

The graph expansion itself (77.70) is not in Lean; its two consequences are, by other routes
and in every rank (`Folder77.lean`, before this register): `Δ ≡ 0 (mod 2)` in odd rank, so the
half-discriminant is defined over any base (77.71), and `(−1)ⁿΔ = B² − 4C` in rank `2n` with
`B` the hafnian, the opposite sign failing in ranks 2 and 4 (77.72). The Lemma of p. 73 (77.73)
and the Proposition of p. 77 (77.74) are proved in the page's generality — `A/2A` integrally
closed in its total ring of fractions, `Δ` and `v` regular mod 2, with the margin's weakening of
`v ∈ A*`; the hypothesis « réduit » is not used. On p. 81 the change of variable
`U = (T + b/2)/2u` squares to `Δ/16` (77.77, *corrected*: `U = (2T + b)/u`); the Lemma below it
is not struck (77.77a, *partial*: in the form the page finally asserts, `Δu²` with `A_Δ`
integrally closed in `(A_Δ)₂`, it is proved for `B_Δ` with a basis, `page81_lemma`; the exponent of
`Δ` is struck, and the struck form `Δ^ν u²` fails for `ν` even). The Proposition of
p. 85 is proved, without « noetherian » (77.80); its condition c) reads « finie étale »
(facsimile, #35), and `extension_across_two_counterexample_algEquiv` shows that « étale » cannot
be dropped. The struck rank-4 check of p. 87 (77.82) agrees with the determinant.

### V. Affine quadrics (pp. 89–125): 77.83–77.112

§ 1 sets up the sphere `Σ : q = −1` and the Weil restriction. The trace identities behind the
normalisation (4)/(8) (77.84) and (21 bis) `q([x, y]) = −4q(x)q(y) + φ(x, y)²` (77.86) hold over
any commutative ring for `2 × 2` matrices of trace `0`; the map `x + iy ↦ [x, y]/2q(x)`, its
fibres and surjectivity, and the Lemma of p. 98 are proved on points over a field of
characteristic `≠ 2` (77.85–77.91, *partial* except the Lemma). The twisted version § 1′
(pp. 102–112) is not formalised. In the sign check of pp. 113–115, `Tr(αβ) − [α, β] = 2βα`
(77.98). The boxed identity of p. 116 is false as written — the page's (3) has
`det(u − s) = s² + det u` for `det u − s²` — and true with `+(det u)(tr v)² + (det v)(tr u)²`
(77.99, *corrected*). § 1″: with (9) `π = φ(a, ·)` on p. 119 (not struck; only (11) of p. 120 is), the canonical
symmetry `σ = id − π ⊗ a` is an involutive isometry, a
symmetry of centre `a/2` when `2` is invertible and a transvection in characteristic 2
(77.107, 77.109); its uniqueness among reflections is checked for isometries of the form
`id − cπ ⊗ a` (77.108, *partial*); the example `M₂, det, 1` gives `π = Tr` (77.110). The
linear algebra of pp. 119–125 is in `Folder77Biregular.lean` (GAP #544): the Proposition of
p. 119 over a ring (77.102), the splittings of pp. 120–121 (77.104–77.105), `λ = 1` in rank
`≥ 3` over a field (77.106), and the symmetry (22) of p. 125 (77.111, *proved*). In
characteristic `2`, `[x, y] = φ(x, y)·1` (p. 101, 77.92). The announced structure
`G ≃ G⁰ × ℤ/2` (p. 125) is not established on the page.

### VI. Quadratic forms, flag bundles, orthogonal groups (pp. 127–157): 77.113–77.152

Group schemes, isotropic flag schemes, smoothness, Stein factorisation and the Arf and Dickson
invariants are not in Mathlib, and nearly every row is *not formalised*. What is proved is the
arithmetic the pages carry out, and on points (2.1)–(2.2) of p. 128, `𝔾_m ∩ O(q) = μ₂` and
`μ₂ ∩ SO(q) = 1` in odd rank (77.117, GAP #544): `δ'(λq) = λⁿδ'(q)` (77.113), the half-discriminants
`(−1)^ν` of the standard forms in odd and even rank (77.116, 77.122), also
`δ(q) = (−1)ⁿω_F^{⊗−2}` of p. 139 (77.133), `det(tg) = t(t²)^ν det g` behind the similitudes
(77.119), and the dimension count of pp. 152–153 (77.144, *partial*: the arithmetic is right
throughout; that these are the dimensions is the geometry). The Theorem of p. 154,
`SO(q) = O(q) ∩ SL(E)` smooth with connected fibres, is in odd rank (« Supposons `E` de rg
impair `N = 2n` », a slip for `2n + 1`; 77.146); p. 155 then opens the even case, where
`SO(q)` is defined by the action on the Arf cover « à cause de car. 2 ». Corollary 2 of p. 149,
« il existe loc. (ét) un isom. », is false as written in odd rank in residue characteristic 2,
where two regular forms of the same rank are only fppf-locally isomorphic, as p. 127 e) says
(77.142, *refuted*, `page149_fails`; fppf-locally it holds for the standard forms, `page149_fppf`). The even-rank theorem of pp. 156–157 is today Conrad's (*Reductive group
schemes*, App. C, C.2.11, C.3.1), by the even Clifford algebra rather than the Stein
factorisation.

### Outside the count

The covers of pp. 1, 6, 20, 64, 126 and the pink folder of p. 88 (titles only); the typed versos
pp. 70, 72, 74, 76, 78, 80, 82 (not his text, not transcribed); struck passages: pp. 15–16
(pinned polygons, the group scheme `G`), the foot of p. 24, the end of p. 29, p. 34 (first start),
p. 81 (the boxed `A_Δ*` and what follows it; the Lemma above is 77.77a), p. 97 (Remarque), the
char-2 attempt of p. 99, the rescaling frame at the top of p. 100 (the Remarque below it is open
and unlabelled: 77.92), the fragment at the head of p. 101, the boxed attempt of p. 111, p. 145, the
first Proposition and Corollary of p. 156. Margins that are only fragments (pp. 3, 4, 18, 46).

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 77.1 | 2–3 | ten categories `C₁(S)`–`C₁₀(S)` (regular rank-2 forms, étale `A` with `(V, ξ)`, `(U, T)`, `(X, Δ)`, `(P, X, D)`, `(E, C)`, `(E, Q, ω, V)`, `(M, A)`, forms of `PGL₂`/`SL₂` with a maximal torus, `𝔾_m ⋊ ℤ/2`-torsors) « canoniquement équivalentes » | `S` a scheme | — | not formalised | Asserted, no proof on the page. Each is the category of forms of an object with automorphism group `𝔾_m ⋊ ℤ/2` (the reading). Needs torsors and forms over a scheme, not in Mathlib. |
| 77.2 | 3 | `T^{∧2}` « loc. trivial au sens de Zariski »; margin « faux », with the forms `α(x² + y²)` and `xy` over `ℝ` |  | `Grothendieck.Folder77Conics.margin_three` | partial | He withdraws the claim himself; not counted false. Lean: `x² + y²` and `−(x² + y²)` are not equivalent over `ℝ` (no map sends one to the other); that this makes the torsor non-trivial is the reading's dictionary, by hand. The margin is partly illegible. |
| 77.3 | 3 | by Kummer `0 → μ₂ → U → U → 0`, trivialising `T^{∧2}` = reducing to `μ₂` = a double cover `X → X'`; the category becomes that of triples `(A, L, ε)`, `ε : L^{⊗2} ≃ 𝒪` |  | — | not formalised | Torsors over a scheme. Two margins on the action of `μ₂` are fragments. |
| 77.4 | 4 | three reflections `τ₀, τ₁, τ₂` of `X`, centres `hᵢ ∉ X`; hypotheses A)–D); NB the `τᵢ` lift uniquely up to sign to reflections of `M*` | `M` quaternion algebra over `S` | — | not formalised | Hypotheses (A–C) and a lifting claim; the end of D) is mostly struck and illegible (order of `τ₁τ₂ ≠ p` in characteristic `p`). The generators of the cartographic group of folders 86 and 88 (the reading). |
| 77.5 | 5 | the chain of bijections: reflections of `X` ↔ points of `C ∖ X` ↔ non-isotropic lines of `γM` ↔ étale divisors of degree 2 ↔ étale subalgebras of rank 2 ↔ `σ` with `σ² = 1`, `det σ = −1` | characteristic `≠ 2` (brace in the margin) | — | not formalised | Needs Azumaya algebras and conics over a base. The last condition is overwritten (« `det σ = −1` » replacing a first version). |
| 77.6 | 5 | `u ↦ σuσ⁻¹` is not a reflection of `M` (eigenvalues `1, −1`, each twice) |  | `Grothendieck.Folder77Conics.conj_diag`, `Grothendieck.Folder77Conics.conj_not_reflection` | partial | For `σ = diag(1, −1)`: conjugation fixes `1` and `σ`, negates the off-diagonal part, and when `4 ≠ 0` is not of the form `u ↦ u − ℓ(u)v` for any `ℓ`, `v` (GAP #537). A general `σ` with `σ² = 1`, `σ ≠ ±1` on each fibre is not reduced to the diagonal one in Lean. |
| 77.7 | 5 | boxed: `σ̃(u) = σu*σ = (σuσ)* = u − Tr(uσ)σ`, `u* = Tr u − u` | `σ` of trace 0, `σ² = 1` | `Grothendieck.Folder77Conics.reflection_formula`, `Grothendieck.Folder77Conics.reflection_formula'`, `Grothendieck.Folder77Conics.reflection_self` | proved | Over any commutative ring, `σ = [[p, q], [r, −p]]`, `p² + qr = 1`. `σ̃(σ) = −σ`: the orthogonal reflection of `(M₂, det)` along `σ` (the interpretation is the reading's). |
| 77.8 | 7 | Case I: `σ(x, y) = (y, x)`, `σ'(x, y) = (ζy, ζ⁻¹x)`, `u = diag(ζ, ζ⁻¹)` after adjoining `ζ`; eigenvalues (3) of `u` on `Sym²(Ě)` | `α² − 4` invertible | — | not formalised | The page writes `ζ², ζ⁻²` for `Ď₁^{⊗2}, Ď₂^{⊗2}`; on the dual it is `ζ⁻², ζ²`; nothing depends on it. |
| 77.9 | 7–8 | if `1, ζ^{±1}, ζ^{±2}` are distinct (or `ζ³ = 1` allowed), the `𝔻_∞`-invariant lines of `Sym²(Ě)` consist of invariant forms |  | `Grothendieck.Folder77Conics.quasi_invariant_ternary` | partial | Over a field, `ζ ≠ 0`, `ζ⁴ ≠ 1` (`ζ³ = 1` allowed, as on p. 8): a nonzero ternary form with `Q ∘ u = λQ`, `Q ∘ σ = μQ` has `λ = μ = 1` and is `Cz² + Dxy` (GAP #537). The representation `Sym²(Ě)` of `𝔻_∞` over a base is not set up. |
| 77.10 | 8–10 | the square (`α = 0`): two quasi-invariant non-invariant lines, `x² − y²` and `xy`; their values on the vertices; the conic `x² − y² = 0` is the two diagonals | `α = 0` | `Grothendieck.Folder77Conics.square_vertices`, `Grothendieck.Folder77Conics.quasi_invariant_square` | partial | At `(±1, ±1)`: `x² − y² = (x − y)(x + y)` vanishes (the two diagonals) and `xy` is `1` on `s₀, s₂`, `−1` on `s₁, s₃`; in the diagonal coordinates, for `ζ² = −1` and `2 ≠ 0`, the quasi-invariant lines are spanned by `xy`, `x² + y²`, `x² − y²` (GAP #537). The braced sentence « La première prend 2 valeurs constantes `≠ 0` » does not fit `x² − y²`, which vanishes at the vertices; not counted. |
| 77.11 | 10 | quasi-invariant non-degenerate forms are invariant, combinations of `z²` and `xy` | « `ζ² − 1` est inv. i.e. `(α² − 4)` inv. » | `Grothendieck.Folder77Conics.quasi_invariant_nondeg`, `Grothendieck.Folder77Conics.quasi_invariant_nondeg_of_sq`, `Grothendieck.Folder77Conics.det_tern` | partial | Read on the facsimile (fresh-reader review): the exponent `4` is corrected to `2` and the factor `4` before `(α² − 4)` is inked out, as Book IV reads; ours has `ζ⁴ − 1`, `4(α² − 4)`. Over a field, with `ζ² ≠ 1` as on the facsimile, a quasi-invariant form with half-discriminant `≠ 0` is invariant and is `Cz² + Dxy` (`quasi_invariant_nondeg_of_sq`, GAP #538; under `ζ⁴ ≠ 1`, `quasi_invariant_nondeg`, #537): when `ζ⁴ = 1` the extra forms `Ax² + By²` are degenerate. Over a base, not formalised. |
| 77.12 | 10 | (5)–(7): `Q = az² + bxy` has matrix `[[0, b, 0], [b, 0, 0], [0, 0, 2a]]`, `δ(Q) = 2ab²`, `δ'(Q) = ab²`, invertible iff `a, b` are |  | `Grothendieck.Folder77Conics.det_Q`, `Grothendieck.Folder77Conics.page10_fails` | corrected | The determinant of the matrix written is `−2ab²`, so `δ'(Q) = −ab²`; the criterion (invertible iff `a`, `b`) is unaffected. Both transcriptions read `2ab²`. The folder's `δ` is the plain determinant of the polar matrix (p. 13, `δ = −2(α + 2)`, `det_q0`; p. 128, `δ'(q₃) = −1`, `det_std_odd`), and the page says « de matrice … a le déterminant »; under the signed discriminant `(−1)^{n(n−1)/2} det` of rank 3 the value would be `2ab²`, a convention the folder does not use. |
| 77.13 | 10–11 | (8)–(9): `Q` vanishes on the vertices iff `a + b = 0`; a unique invariant circumscribed conic `z² − xy = 0`; affine `xy − 1`; the unique invariant form equal to `1` on the vertices is `xy` |  | `Grothendieck.Folder77Conics.Q_vertex`, `Grothendieck.Folder77Conics.circumscribed_unique`, `Grothendieck.Folder77Conics.circumscribed_unique_of_sq` | partial | The value `a + b` at `(ζⁱ, ζ⁻ⁱ, 1)` is in Lean; over a field with `ζ² ≠ 1`, a non-degenerate quasi-invariant form vanishing at the vertices is a nonzero multiple of `z² − xy` (`circumscribed_unique_of_sq`, GAP #538); at `z = 1` this is the affine `xy − 1` of p. 11, and on the translations the invariant forms are the multiples of `xy` (`quasi_invariant_binary`, 77.19). Over a base, not formalised. |
| 77.14 | 11–12 | NB: five points; the `5 × 6` system, two equal columns; `Δ(ζ)` vanishes for `ζ³ = 1`, `ζ⁴ = 1`, is divisible by `α(α² − 4)(α + 1)`; « Étudier la multiplicité dudit déterminant ? » | `α(α² − 4)(α + 1)` invertible | `Grothendieck.Folder77Conics.det_five` | proved | `Δ(ζ) = (α − 2)⁵(α + 2)²α(α + 1)²` (the question answered, over a field with `ζ ≠ 0`, hence in `ℤ[T, T⁻¹]`). The page's last identity `(ζ² + 1)(ζ² − 1)²(1 + ζ + ζ²) = α(α² − 4)(α + 1)` holds up to the unit `ζ⁻⁴`. |
| 77.15 | 13 | a polynomial of degree `≤ 2` vanishing on five consecutive vertices vanishes on all and is a multiple of the principal form | `α(α + 1)` invertible | `Grothendieck.Folder77Conics.conic_unique`, `Grothendieck.Folder77Conics.q0_invariant` | proved | In the universal coordinates of p. 18 (five vertices `s₋₂, …, s₂`); vanishing on all vertices follows from the invariance of `q₀` under the rotation `(x, y) ↦ (1 − y + αx, x)` by iteration, by hand (not a separate Lean statement). |
| 77.16 | 13 | (3)–(6'): `q₀ = x² + y² − αxy`, `δ₀ = α² − 4`; homogenised, matrix (5), `δ = −2(α + 2)`, `δ' = −(α + 2)` |  | `Grothendieck.Folder77Conics.det_q0` | proved | The circumscribed conic is smooth exactly off `α = −2` (case III). |
| 77.17 | 14 | (7)–(9): isotropic directions `ζ² − αζ + 1 = 0`; `q₀ = (x − ζy)(x − ζ⁻¹y)`, `q = q₀ − (x + y)z` | `ζ` invertible | `Grothendieck.Folder77Conics.q0_factor` | proved |  |
| 77.18 | 15 | the frame `f₁ = (1, ζ, 0)`, `f₂ = (1, 0, 1 − ζ)`, `f₃ = (0, 0, 1)` and the inverse formulas (NB) for `e₁, e₂, e₃`; « le plan `(e₁, e₂)` est invariant » | `ζ` invertible | — | not formalised | Facsimile (fresh-reader review): the indices `2`, `3` of `f₂`, `f₃` are overwritten in bold in the definitions and in the line of `e₁`, not in the next two lines, which keep the first labelling: `e₂ = ζ⁻¹f₁ − ζ⁻¹f₃ + (1 − ζ⁻¹)f₂`, `e₃ = f₂`, as Book IV reads (ours normalised them). In the final labelling `e₂ = ζ⁻¹f₁ − ζ⁻¹f₂ + (ζ⁻¹ − 1)f₃`, `e₃ = f₃`: the sign of the last term of `e₂` is a slip in either labelling (errata, misprint). A three-line change of basis; nothing later depends on it. The inserted plane is `(e₁, e₂)` (Book IV), spanned by `f₁` and `e₁`; ours reads `(e₁, e₃)`. |
| 77.19 | 17 | quasi-invariant forms on the translations: multiples of `xy` if `α` invertible; if `α = 0`, of `x² + y²` (values `2` and `α² − 2 = −2`) and `x² − y²` (degenerate conic); « il reste à étudier » `α = ±2` | `α² − 4` invertible | `Grothendieck.Folder77Conics.quasi_invariant_binary`, `Grothendieck.Folder77Conics.quasi_invariant_square`, `Grothendieck.Folder77Conics.square_values` | partial | Over a field: if `α` and `α² − 4` are invertible, a nonzero quasi-invariant binary form on the translations is a multiple of `xy`; for `ζ² = −1`, `2 ≠ 0`, of `xy`, `x² + y²` or `x² − y²`; at `(ζⁱ, ζ⁻ⁱ)` the values are `2(−1)ⁱ` and `0` (GAP #537). The page names only `x² ± y²` for `α = 0`. Over a base, not formalised. |
| 77.20 | 18 | through `s₀, s₁, s₋₁`: `d = 0`, `u = −a`, `v = −c`; `q(s₂) = (1 + α)(αa + b)`, `q(s₋₂) = (1 + α)(αc + b)` |  | `Grothendieck.Folder77Conics.conic_values` | proved | The page concludes « `v = −b` » on an overwritten coefficient; its form `c(y² − y)` needs `v = −c`. |
| 77.21 | 18 | « Si `α − 1` inv. (i.e. pas de triangle) » then `b = −αa = −αc`; if `α` invertible, `a = c` and `q = a q₀`, `q₀ = (x² − x) + (y² − y) − αxy`, « la conique universelle », invariant under the dihedral group |  | `Grothendieck.Folder77Conics.page18_fails`, `Grothendieck.Folder77Conics.conic_unique`, `Grothendieck.Folder77Conics.q0_invariant` | corrected | As written false: `α = −1` over `ℚ` (`α − 1 = −2` invertible), the conic `xy` passes through the five points with `b = 1 ≠ −αa = 0`. With `1 + α` invertible, as the line above and « pas de triangle » say, it holds. Both transcriptions read `α − 1`. |
| 77.22 | 19 | tangent plane along `D_ζ`: `A = 1 − ζ²`, `B = ζ − ζ⁻¹`, `C = −(1 + ζ)`; `H_ζ : z = (1 − ζ)(x − ζ⁻¹y)` | `α ≠ −2` | `Grothendieck.Folder77Conics.tangent_plane` | proved | The page writes first `B = ζ⁻¹(1 − ζ²)`, of the wrong sign, then the right factorisation. |
| 77.23 | 19 | `C` identified with the projective line of the affine line, extension of `E/H_ζ` by `H_ζ/D_ζ` |  | — | not formalised | The sentence is interrupted, and the run with it. |
| 77.24 | 21 | quadratic covers `Ω` ↔ quadratic algebras `B`; `Ľ = B/𝒪` invertible; extensions (2), (3); `E = Spec(Sym B/(e − 1))` | `S` a scheme | — | not formalised | Definitions over a scheme; Mathlib has `Algebra.IsQuadraticExtension` over a ring. |
| 77.25 | 21–22 | (5)–(6): canonical immersion `Ω ↪ E`, compatible with base change |  | — | not formalised | Affine bundles are not in Mathlib. |
| 77.26 | 22 | (9)–(10): `Hom_S(Ω, F) ≃ Homaff_S(E, F)`, the affine envelope |  | — | not formalised |  |
| 77.27 | 23 | (11)–(13): a splitting gives `b ∈ Γ(L)`, `c ∈ Γ(L^{⊗2})`, `s(u)s(v) = −cuv ⊕ s(buv)`; margin: `Ω = {x² − bx + c = 0}` in `𝕍̌(L)`, covers with a splitting ≃ triples `(L, b, c)` |  | `Grothendieck.Folder77Extensions.basis_t` | partial | With `L` trivial: Mathlib's `QuadraticAlgebra R (−c) b`. The equivalence with triples is not formalised. A margin worries about the sign convention; it is consistent with (24). |
| 77.28 | 23 | (14)–(15): `tr(λ ⊕ u) = 2λ + bu`, `N(λ ⊕ u) = λ² + λbu + cu²` |  | `Grothendieck.Folder77Extensions.trace_norm_splitting` | proved | Local identity. The first matrix of the page has `−bu`, the second `+bu`; the traces drawn need `+bu`. |
| 77.29 | 24 | (16)–(17): `s' = s + τ` gives `b' = b + 2τ`, `c' = c + τb + τ²` |  | `Grothendieck.Folder77Extensions.change_splitting` | proved |  |
| 77.30 | 24 | (18): `𝔇 = b² − 4c ∈ Γ(L^{⊗2})` independent of the splitting, the discriminant |  | `Grothendieck.Folder77Extensions.disc_change` | proved | Mathlib also has it (`QuadraticAlgebra.discr_changeGenerator`). |
| 77.31 | 25 | (19)–(22): `φ(ξ, η) = tr ξ tr η − tr(ξη)`, `φ(ξ, 1) = tr ξ`, and `δ(N_{Ω/S}) = −𝔇(Ω/S)` |  | `Grothendieck.Folder77Extensions.polar_norm`, `Grothendieck.Folder77Extensions.det_polar_norm` | proved | The page first wrote `−4𝔇` and struck the `4`. A struck first attempt at the foot of p. 24. |
| 77.32 | 26 | (23)–(26): a basis `(1, t)`: `t² − bt + c = 0`, `b = tr t`, `c = N(t)`, `𝔇 = (b² − 4c)s²` |  | `Grothendieck.Folder77Extensions.basis_t` | proved | The transcription's note that (13) and (24) differ in the sign of `c` does not hold: they agree. |
| 77.33 | 27 | a cover = a rank-1 affine bundle with a relative divisor of degree 2; `Div^{+n}_{E/S} ≃ E^n/𝔖ₙ` affine of rank `n`; (28)–(30) `Σⁿ𝕍̌(L) ≃ 𝕍̌(⊕ L^{⊗i})` by the elementary symmetric functions |  | — | not formalised | Symmetric powers of schemes / Hilbert schemes of points are not in Mathlib. |
| 77.34 | 28 | (31)–(33): the translation by `τ` acts by `φₙ(τ)ᵢ = Σ_{p+q=i} (n−p)!/((n−i)! q!) τ^q σ_p` |  | `Grothendieck.Folder77Extensions.esymm_map_add` | proved | For a multiset of `n` elements of any commutative ring, `i ≤ n`; the coefficient is `C(n − p, i − p)`. The line before (33) is sloppy (`(1 + τ)^{n−p}`). |
| 77.35 | 29 | (34)–(36): the affine structure on `Σⁿ(E)` by gluing; `φ₂(τ) = (σ₁ + 2τ, σ₂ + τσ₁ + τ²)`, linear part `(σ₁, σ₂ + τσ₁)` |  | `Grothendieck.Folder77Extensions.esymm_map_add` | partial | (35) is the case `n = 2` of (33); the gluing is not formalised. The rest of the page is struck. |
| 77.36 | 30–31 | Proposition: `Σ²(F)` is an affine bundle under `B̌ ⊗ L` (extension of `L` by `L^{⊗2}`), and (39) `Σ²(F)/𝕍(L^{⊗2}) ≃ 2F` |  | — | not formalised | Affine bundles over a scheme. |
| 77.37 | 31–32 | (40)–(43): `b̲ : Σ²(F) → 2F`, « trace universelle », `b̲(Ω(s₁, s₂)) = s₁ + s₂`, `b(s) = b̲ − 2s` |  | — | not formalised | In coordinates, Vieta's formula; the scheme-level morphism is not formalised. |
| 77.38 | 32–33 | a section of `Σ²(F)` = a section `b̲` of `2F` and a section of `Σ(b̲)`; obstructions `2 cl(F) ∈ H¹(S, L)`, `cl(Σ(b̲)) ∈ H¹(S, L^{⊗2})`, torsors under `H⁰` |  | — | not formalised | Sheaf cohomology on schemes. The page corrects « `= 0` » to « `≠ 0` » with « vide », same meaning. |
| 77.39 | 33 | (45)–(46): `Σ²(F)` is the affine bundle of `Sym²(B̌)`, extension of `𝒪` « par `V^{(1)} = B̌` » |  | — | not formalised | The kernel is `L ⊗ B̌`, as (45) says; « par `V^{(1)}` » in (46) is a slip of the page. |
| 77.40 | 34–35 | (47)–(59): the filtration of `Symⁿ(V)`, `V ≃ V̌ ⊗ det V`, `κ : det V ≃ L`, `B ≃ V ⊗ L⁻¹` |  | — | not formalised | A first start on p. 34 is struck. |
| 77.41 | 37 | Proposition 61: `Jₙ : Symⁿ(B) → Algaff(F)` injective, image the polynomials of degree `≤ n`, `Algaff(F) = lim Symⁿ(B)`, leading terms in `L^{⊗−n}` |  | — | not formalised |  |
| 77.42 | 38 | Proposition: `M_D` is a supplement of `Sym^{n−1}`; `Div^{+n} ≃ Σⁿ ≃ Scind`; (62) a divisor of degree `n` on `F` = a form of degree `n` on `B` with value `1` at `e` |  | — | not formalised |  |
| 77.43 | 39–40 | Theorem: a) algebra structures on `B` with unit `e` ↔ b) divisors of degree 2 ↔ c) sections of `Σ²(F)` ↔ d) quadratic forms with `q(e) = 1`; (65) `q = N_{B/𝒪}` | `B` locally free of rank 2, `e` nowhere zero | `Grothendieck.Folder77Extensions.norm_eq_form`, `Grothendieck.Folder77Extensions.norm_determines` | partial | a) ⇔ d) with a basis `(e, t)`: every form with `q(e) = 1` is the norm of exactly one structure; the direct converse `x² = tr(x)x − q(x)e` is Mathlib's `QuadraticAlgebra.sq_eq_trace_smul_sub_norm`. b), c) and the gluing are not formalised. |
| 77.44 | 40–42 | (66)–(70): rank `n`: `n`-forms with `f(e) = 1` ↔ algebras `Cₙ` with `g : B → Cₙ`, `f = N ∘ g` « sauf erreur » |  | — | not formalised | The page writes « `q(e_B) = 1_{C_n}` » for `g(e_B) = 1`. (73), marked « formule à prouver », is off by the sign `ε` (as written `f_n(e_B) = ε`); not counted. |
| 77.45 | 41–42 | (74): `N(u + vt) = (−v)ⁿ f(−u/v)`, `N(t) = (−1)ⁿ aₙ`; via `N(w) = Π ρᵢ(w)` for the split algebra | `f` monic | `Grothendieck.Folder77Extensions.norm_root_add`, `Grothendieck.Folder77Extensions.norm_root`, `Grothendieck.Folder77Extensions.charpoly_leftMulMatrix_root` | partial | Over any commutative ring, in `R[T]/(f)`, `f` monic: (74) `N(u + vt) = (−v)ⁿ f(−u/v)` for `v` a unit, and (75) `N(t) = (−1)ⁿ aₙ`, through the companion matrix as on the page (GAP #542). The middle, polynomial form for `v` not a unit is not stated. A line has `f(1 − u/v)` with the `1` overwritten. |
| 77.46 | 43 | Proposition: `b̲(q) : x ↦ φ(e, x) = tr(x)`, `b̲(q)(e) = 2`; it is the `b̲(Ω)` of § 5 |  | `Grothendieck.Folder77Extensions.polar_norm` | partial | `φ(ξ, 1) = tr ξ` with a basis (`polar_norm` at `η = 1`); the identification with § 5 is not formalised. |
| 77.47 | 44 | forms of given trace: a torsor under `q₀ = c₀π₁²`, (83) `c₀ ∈ Γ(L^{⊗−2})` |  | — | reading to check | The exponent is read « `⊗−2` » with a doubt; a form on `Ľ` is a section of `L^{⊗2}`, which pp. 55–56 use. |
| 77.48 | 45 | Proposition: `σ : u ↦ (tr u)e − u` is an involutive algebra automorphism, `u + σu = (tr u)e`; (86)–(87) `uσ(u) = N(u)e`, `u² − (tr u)u + N(u) = 0` |  | Mathlib (`QuadraticAlgebra.starAlgEquiv`, `QuadraticAlgebra.sq_sub_trace_smul_add_norm_eq_zero`) | proved | In Mathlib for `QuadraticAlgebra` (`starAlgEquiv`, `algebraMap_trace_eq_add_star`, `algebraMap_norm_eq_mul_star`, `sq_sub_trace_smul_add_norm_eq_zero`); local identities. |
| 77.49 | 45–46 | `−σ = id − tr ⊗ e` is a pseudo-reflection; `id + a ⊗ e` is involutive iff `a(e) = −2`, `σ² = id + (2 + ⟨a, π₁⟩) π₁ ⊗ a` |  | `Grothendieck.Folder77Extensions.pseudo_refl_sq` | proved | `(id + a⊗e)² = id + (2 + a(e)) a⊗e` for any linear form and vector; « involutive iff `a(e) = −2` » then needs, for « only if », `a ⊗ e` nowhere zero, which the page has (`a ≠ 0` on each fibre): by hand. The margin along the edge is mostly illegible. |
| 77.50 | 46 | Proposition: a pseudo-reflection is the identity iff `2 = 0` and its section vanishes; so `σ ≠ id` on a fibre iff the residue characteristic is not 2 or `tr ≠ 0` |  | `Grothendieck.Folder77Extensions.star_eq_self_iff` | proved | For the canonical involution of a free quadratic algebra: `σ = id` iff `b = 0` and `2 = 0`. |
| 77.51 | 47–48 | `2` invertible: `b̲ = tr` gives the origin `s₀ = ½b̲`, `B = 𝒪 ⊕ ker(tr)`; (90) `b(s₀) = 0`, (91) `𝔇 = −4c₀` |  | `Grothendieck.Folder77Extensions.two_inv_splitting` | proved | `t − b/2` has trace 0 and square `𝔇/4`. |
| 77.52 | 48 | Theorem: `2` invertible: quadratic algebras ≃ pairs `(L, 𝔇)`, `𝔇 ∈ Γ(L^{⊗2})`; (92) `Ω = ½Ω(𝔇)` |  | `Grothendieck.Folder77Extensions.two_inv_splitting`, `Grothendieck.Folder77Mixed.page48_theorem` | partial | `S` affine, `L` invertible, `2` invertible: every quadratic algebra is a cover `(L, b, c)`, every `𝔇` is the discriminant of the canonical cover `b = 0`, `c = −𝔇/4` (92), and isomorphisms of pairs `(L, 𝔇)` lift to unique isomorphisms of algebras (`page48_theorem`, GAP #542, folder 84's Theorem with `L/2L = 0`). The gluing over a non-affine `S` is not formalised. |
| 77.53 | 49 | Corollary: `μ₂` acts on `Ω(𝔇)` by `y ↦ −y`, inducing the canonical involution, (94) `σx = b − x`; `B = Sym(Ľ)/(w − ¼𝔇(w))` | `2` invertible | `Grothendieck.Folder77Extensions.page49_star_omega`, `Grothendieck.Folder77Extensions.page49_star_half` | partial | (94) `σt = b − t`, and with `2` invertible `σ(t − b/2) = −(t − b/2)`: the involution is `y ↦ −y` in the canonical splitting (GAP #542). The action of `μ₂` on `Ω(𝔇)` as a scheme and `B = Sym(Ľ)/(…)` are not formalised. The page writes « `(1 − 4∂)L^{−2}` » after a partly blackened (93). |
| 77.54 | 50 | `2 = 0`: `2F ≃ 𝕍̌(L)`, (97) `b̲ = tr ∈ Γ(L)` equal to `b(s)` for every splitting (99), (98) `𝔇 = b̲²` |  | `Grothendieck.Folder77Extensions.char_two_disc` | proved | Local identities. |
| 77.55 | 51 | (100) the class `γ ∈ H¹(S, L)` of `F`; the involution is the translation by `b̲`; a reflection iff `b̲` invertible iff `𝔇` invertible iff `Ω` étale | `2 = 0` | `Grothendieck.Folder77Extensions.char_two_star` | partial | The translation is in Lean; « étale » is not formalised. |
| 77.56 | 51–52 | (101) Artin–Schreier `0 → ℤ/2 → 𝕍̌(L) → 𝕍̌(L^{⊗2}) → 0`; covers of trace `b̲` ↔ sections of `C`; « il faudrait vérifier » the torsor structures agree | `2 = 0`, `b̲` invertible | — | not formalised | He flags the check himself. Folder 84 (pp. 56–57) states the same theorem. |
| 77.57 | 52–54 | mixed case: (105) `b₀ = b(s)∣S₀` is global and is the trace of `Ω₀`; `(F, b̲)` is rebuilt from `(L, b₀)` | `2` regular | `Grothendieck.Folder77Extensions.char_two_disc` | partial | `b + 2τ ≡ b` mod 2 in Lean; the reconstruction (several words uncertain on the page) is not. |
| 77.58 | 54–55 | (106): `b₀² = 𝔇₀` is necessary; it determines `b₀` if `S₀` is reduced |  | `Grothendieck.Folder77Extensions.sq_inj_char_two` | proved | `𝔇 = b² − 4c ≡ b²` mod 2; uniqueness of square roots in a reduced ring of characteristic 2. |
| 77.59 | 55–56 | (107)–(114): `Θ(q + ϖ) = Θ(q) − 4ϖ`; `ϖ` unique if it exists (4 regular), exists iff `a₁(𝔇) = 0` | `2` regular | `Grothendieck.Folder77Extensions.theta_translate`, `Grothendieck.Folder77Extensions.correction_unique` | proved | That `a₁(𝔇)` does not depend on `q₀` is the reading's (the page's sentence is hard to read). Local statements. |
| 77.60 | 56 | Theorem: `2` regular: quadratic covers ≃ triples `(L, 𝔇, b₀)` with a) `b₀² = 𝔇₀`, b) `a₁(𝔇) = 0` | `2` regular on `S` | `Grothendieck.Folder77Extensions.iso_unique`, `Grothendieck.Folder77Extensions.exists_c_iff`, `Grothendieck.Folder77Mixed.page56_theorem` | partial | Affine, `L` invertible: `page56_theorem` (folder 84's Theorem of its p. 48, GAP #433) — every quadratic algebra comes from a triple with `b₀² ≡ 𝔇 (mod 4)`, every triple occurs, isomorphisms of triples lift uniquely. `iso_unique`, `exists_c_iff` are the case `L` trivial in coordinates. b) implies a) (the reading). Gluing over a non-affine `S` not formalised. |
| 77.61 | 57 | Corollary 1: `(L, 𝔇, b₀)` with a), a cover over `U` with `U ∩ S₀` schematically dense in `S₀` ⇒ a cover over `S` |  | — | not formalised | The bracket « et `U ∩ S₁` dense dans `S₁` » follows from the rest, `2` being regular (the reading). |
| 77.62 | 57 | Corollary 2: `S₀` reduced and normal: existence iff over `Spec 𝒪_{S,s}` for the maximal points `s` of `S₀` … |  | — | not formalised | Stops on « … »; taken up as Corollary 3, p. 63. |
| 77.63 | 58 | Theorem a): `Ω ↦ (L, 𝔇, b₀)` is fully faithful | `2` regular | `Grothendieck.Folder77Extensions.iso_unique`, `Grothendieck.Folder77Mixed.page58_full_faithful`, `Grothendieck.Folder77Mixed.iso_unique_iff_translates` | partial | Affine: `L` trivial, between two covers with the same `𝔇` and `b ≡ b'` mod 2 there is exactly one isomorphism (`iso_unique`, the proof on the page); `L` invertible, an isomorphism `φ` of triples lifts to exactly one morphism `(φ, t)` (`page58_full_faithful`, through folder 84). `iso_unique_iff_translates`: the change of splitting is folder 84's translation with `t = −τ`. Gluing not formalised. |
| 77.64 | 58–60 | Theorem b): if `b₀` lifts (« `S` affine », « `H¹(S, L) → H¹(S ∖ S₀, L)` injectif »), `(L, 𝔇, b₀)` is in the image iff `𝔇 = b² − 4c` with `b` lifting `b₀` |  | `Grothendieck.Folder77Extensions.exists_c_iff`, `Grothendieck.Folder77Extensions.gamma_well_defined`, `Grothendieck.Folder77Mixed.page61_cor1` | partial | Affine case: `L` trivial (`exists_c_iff`) and `L` invertible (`page61_cor1`: `(L, 𝔇, b₀)` is in the image iff some lift `b` of `b₀` has `b² ≡ 𝔇 (mod 4)`). Page 60 writes « `(L, ∂, c₀)` » for `b₀`, and states the `H¹` condition twice in different forms; the reading states the condition itself (2 injective on `H¹(S, L)`). |
| 77.65 | 58–60 | Theorem c): in any case, the image is `𝔇₁ = γ(b₀)`, `γ : L₀ → L₁^{⊗2}` the square of a lift |  | `Grothendieck.Folder77Extensions.gamma_well_defined`, `Grothendieck.Folder77Extensions.exists_c_iff`, `Grothendieck.Folder77Mixed.page61_cor1` | partial | `γ` well defined and the affine case, `L` trivial and `L` invertible (`page61_cor1`); the gluing (« la condition devient locale par a) ») is not formalised. |
| 77.66 | 61 | Corollary 1: in the image if some `b₁ ∈ Γ(S₁, L₁)` lifts `b₀` with `b₁² = 𝔇₁`, and only if when `H¹(S₀, L₀) = 0` |  | `Grothendieck.Folder77Extensions.exists_c_iff`, `Grothendieck.Folder77Mixed.page61_cor1` | partial | Affine case: with `L` invertible, `(L, 𝔇, b₀)` is in the image iff a lift `b` of `b₀` has `b² ≡ 𝔇 (mod 4)` (`page61_cor1`; `H¹(S₀, L₀) = 0` on an affine base). The `H¹(S₀, L₀)` obstruction over a general `S` is not in Lean. |
| 77.67 | 61–62 | Corollary 2: `S₀` reduced: `Ω ↦ (L, 𝔇)` fully faithful, image the `(L, 𝔇)` with `𝔇₁` locally a square; the criteria with `b₁` and with `b, c` | `S₀` reduced | `Grothendieck.Folder77Extensions.iso_unique`, `Grothendieck.Folder77Extensions.sq_inj_char_two`, `Grothendieck.Folder77Mixed.page61_cor2`, `Grothendieck.Folder77Mixed.page61_cor2_invertible` | partial | Affine case: with `2` regular and `A/2A` reduced, for `L` trivial `A[U]/(U² + bU + c) ≃ A[U]/(U² + b'U + c')` iff `𝔇' = ε²𝔇` for a unit `ε` (`page61_cor2`, GAP #433), and for `L` invertible an isomorphism `φ : L ≅ L'` with `φ(𝔇) = 𝔇'` lifts to exactly one morphism of covers (`page61_cor2_invertible`, GAP #542): `b₀` is determined by `𝔇`, `Ω ↦ (L, 𝔇)` is fully faithful. The image (`𝔇₁` locally a square) and the criteria with `b₁` and `b, c` over `S` are not formalised. |
| 77.68 | 62 | NB: the condition splits into a) `𝔇₀ = b₀²` and b) `α(𝔇₁) = 0`, `β : L₀^{⊗2} ≃ Ker(L₁^{⊗2} → L₀^{⊗2})`; « la classe `∂(b₀) ∈ H¹(S₀, μ₂)` est nulle ! » |  | — | not formalised | The page writes `L₀`, `L₁` for their squares; the class `∂(b₀)` is not identified (the reading). |
| 77.69 | 63 | Corollary 3: `S₀` reduced and normal: `(L, 𝔇)` comes from a cover iff it does at the maximal points of `S₀` |  | — | not formalised | No proof on the page (the reading supplies one). The local version is the Proposition of p. 85 (77.80). |
| 77.70 | 65–67 | the universal form over `AQ_I = ℤ[Y_J]`, `Δ` its determinant; expansion over permutations, `ε_σ = (−1)^{ν₂ + ν*⁺}`; the sum over graphs `Δ = Σ_γ (−1)^{…} 2^{ν₁ + ν*} M_γ` |  | — | not formalised | The graph expansion itself is not in Lean (its consequences 77.71–77.72 are, by another route). The page's bound « 2 » in `ν*⁺`, `ν*` is `3` (and `4` for even cycles). |
| 77.71 | 68 | mod 2: `Δ ≡ Σ_{Γ₀} (Π Y_a)²`; `Δ ≡ 0 (mod 2)` if `card I` is odd, so `δ' = δ/2` is defined over any base |  | `Grothendieck.Folder77.two_dvd_det_polar`, `Grothendieck.Folder77.halfDisc`, `Grothendieck.Folder77.det_polar_eq`, `Grothendieck.Folder77.det_polarOf_eq` | proved | Every odd rank (skew-symmetric matrix of odd size, not the graphs). The even-rank part mod 2 follows from 77.72. |
| 77.72 | 68–71 | rank `2n`: `B` the sum over perfect matchings (hafnian); « on prévoit » `B² − (−1)ⁿΔ ≡ 0 (mod 4)`, i.e. `(−1)ⁿΔ = B² − 4C`; the false alarm « `≢ 0 (4)` ! » corrected |  | `Grothendieck.Folder77.hafnian`, `Grothendieck.Folder77.four_dvd_disc_sub_hafnian_sq`, `Grothendieck.Folder77.disc_even_rank`, `Grothendieck.Folder77.disc_rank_two`, `Grothendieck.Folder77.disc_rank_four`, `Grothendieck.Folder77.not_dvd_rank_two`, `Grothendieck.Folder77.not_dvd_rank_four` | proved | Every even rank, without Pfaffian; the opposite sign fails in ranks 2 and 4. The page counts ordered pairs of matchings with a factor 2 (twice each pair); its sentence « `2^{ν*}` fois » is right for ordered pairs. |
| 77.73 | 73 | Lemma: for `b₀ ∈ A/2A`, a unique `γ(b₀) ∈ A/4A` with `b² ≡ γ(b₀) (4)` for every lift `b`; `Δ = b² − 4c` iff a) `Δ₀ = b₀²` and b) `γ(b₀) = Δ mod 4` |  | `Grothendieck.Folder77Extensions.gamma_well_defined`, `Grothendieck.Folder77Extensions.exists_c_iff` | proved | `(b + 2x)² = b² + 4(x² + bx)` is the page's computation; if `A₀` is not reduced, « for one of the `b₀` ». The Lemma's « il f. et s. » with a), b) is assembled from the two Lean statements by hand (two lines). |
| 77.74 | 77 | Proposition: `2` regular, `A₀` reduced and integrally closed, `Δ₀` regular, `ν = 2d + 1`; `b'² − 4c' = Δ^ν v²` with `v` (« `∈ A*` », margin: `v₀` regular suffices) ⇒ `Δ = b² − 4c`; the converse is clear |  | `Grothendieck.Folder77Extensions.prop77` | proved | In the page's generality (integrally closed in the total ring of fractions, non-domain allowed) with the margin's `v₀` regular; « réduit » is not used. The proof is the page's (the root `b'₀/w₀` is integral). The hypotheses (a)–(d) are boxed on pp. 73–77; p. 75 gives « 2 régulier », « `v₀` régulier » for (d). |
| 77.75 | 77 | bracket « Exemple … `Δ` nombre premier … »  |  | — | reading to check | Mostly illegible; « est » or « non » uncertain. |
| 77.76 | 77–79 | `B_Δ` finite étale over `A_Δ` extending `A_{2Δ}[T]/(T² − Δ)`; if `Pic A_Δ = 0` (e) and `A_Δ` integrally closed in `A_{2Δ}` (f), `b² − 4c = Δu²` in `A_Δ` |  | — | not formalised | Through `Pic` and the units of `A_Δ`; superseded by p. 85. The page concludes `u ∈ A*` for `A_Δ*`; a passage on `(A_{2Δ})*` is struck. |
| 77.77 | 81 | « Au passage »: `b² − 4c = Δu²`, `u` invertible ⇒ `A_Δ[T]/(T² + bT + c)` étale, ≃ `A_{2Δ}[U]/(U² − Δ)` with `U = (T + b/2)/2u` |  | `Grothendieck.Folder77Extensions.page81_U`, `Grothendieck.Folder77Extensions.page81_U_fails` | corrected | As written `U² = Δ/16` (both transcriptions); `U = (2T + b)/u` gives `U² = Δ`. The Lemma below is 77.77a; the boxed `A_Δ* = A*Δ^ℤ` and what follows it are struck, not counted. |
| 77.77a | 81 | Lemma: there is an étale quadratic `B_Δ` over `A_Δ` restricting on `A_{2Δ}` to `A_{2Δ}[U]/(U² − Δ)` iff there are `b, c ∈ A_Δ` (« `ν ∈ ℕ` ») and `u ∈ A_Δ*` with `b² − 4c = Δ^? u²` | inserted « Supposons `A_Δ` int. clos dans `(A_Δ)₂` », replacing a struck « Si … les conditions (e) et (f) » | `Grothendieck.Folder77Extensions.page81_lemma`, `Grothendieck.Folder77Extensions.page81_lemma_if`, `Grothendieck.Folder77Extensions.page81_lemma_only_if`, `Grothendieck.Folder77Extensions.etale_of_isUnit`, `Grothendieck.Folder77Extensions.page81_lemma_struck_fails`, `Grothendieck.Folder77Extensions.page81_U` | partial | Facsimile (fresh-reader review): « Lemme » is underlined, not struck (ours read it struck); only the box and what follows are struck. The exponent of `Δ` is struck with nothing legible in its place, and the `ν` of « `ν ∈ ℕ` » looks crossed: ours reads `ν` written over it, Book IV deletes it. The version the page finally asserts (exponent `1`, the inserted hypothesis) is proved (`page81_lemma`, GAP #433): « if » needs no hypothesis and gives an étale `B_Δ` (`page81_lemma_if`, `etale_of_isUnit`); « only if » uses the integral closure (`u² = (b² − 4c)/Δ` is a unit of `A_Δ`, `u` integral). *Partial*: `B_Δ` is taken with a basis `(1, T)`, as on pp. 78–79 under (e) `Pic A_Δ = 0`. The struck form fails: with the exponent a free `ν`, « if » fails for `ν` even (`page81_lemma_struck_fails`: `ℤ`, `Δ = 3`, `T² + T` over `ℤ[1/6]`). Superseded by p. 85. |
| 77.78 | 83 | draft Proposition: `2` regular, `A₀` reduced and integrally closed, `Δ₀` regular; b), b′) equivalent; margin « il suffit étale aux points maximaux de `Spec A₀` » |  | — | reading to check | Head of the page struck; two words after « `A` » illegible, « ann. tot. » doubtful (revision of 4 December 2026, machine pass). Superseded by p. 85. |
| 77.79 | 84 | « on aura nécessairement » that the extension in b) is étale at the points of `A_Δ` |  | — | not formalised | One sentence; « on aura » doubtful. |
| 77.80 | 85 | Proposition: `A` noetherian, `2` regular, `A₀` a normal domain, `Δ ∉ 2A`: a) `Δ = b² − 4c` ⇔ b) a quadratic `B` with `B_Δ` étale and `B_{2Δ} ≃ A_{2Δ}[U]/(U² − Δ)` ⇔ c) a finite étale `B_Δ` with `(B_Δ)₂ ≃ A_{2Δ}[U]/(U² − Δ)`; `B_Δ` unique up to unique isomorphism |  | `Grothendieck.Folder77.prop85_tfae`, `Grothendieck.Folder77.prop85_a_imp_b`, `Grothendieck.Folder77.prop85_b_imp_c`, `Grothendieck.Folder77.prop85_c_imp_a`, `Grothendieck.Folder77.prop85_a_imp_c`, `Grothendieck.Folder77.prop85_a_iff_c`, `Grothendieck.Folder77.prop85_iso_unique`, `Grothendieck.Folder77.prop85_exists_unique_iso`, `Grothendieck.Folder77.B3_not_etale`, `Grothendieck.Folder77.extension_across_two_counterexample`, `Grothendieck.Folder77.extension_across_two_counterexample_algEquiv` | proved | Without « noetherian ». « finie étale » in c) is confirmed on the facsimile (#35): « étale » underlined, not struck. `extension_across_two_counterexample` answers the earlier reading (« étale » struck): without it c) does not imply a) (`Δ = 3` over `ℤ`); `extension_across_two_counterexample_algEquiv` (#345) states it with an isomorphism of `A_Δ`-algebras, as c) asks, and the GAP comments no longer say « étale » is struck. The page proves nothing; the proof follows the margin of p. 83 (localise at `2A`). |
| 77.81 | 86 | global version: `X`, `D` the locus of `Δ`, `X₀ = V(2)` integral and normal; extending `L` and the discriminant: « OK sur `V = X − X₀`. Mais pas sur les points de `X₀`. » |  | — | not formalised | Ends on an unfinished brace. |
| 77.82 | 87 | struck check in rank 4: graph types with coefficients `2⁴`, `−2²` (×6), `2²` (×4, 8 permutations), `1` (×3), `−2` (×3, 6 permutations); total `24 = 4!` | `card I = 4` | `Grothendieck.Folder77.disc_rank_four` | partial | The page is struck by one line and is a check. The rank-4 determinant is in Lean; the count by graph type is by hand (and by machine in the reading). An exponent in the last lines is illegible. |
| 77.83 | 89 | (1) special quadratic module `(E, q, ω)`, `δ'(q) = −ω^{⊗−2}`; a twisted quaternion algebra `M`, unique up to unique isomorphism, with `E ≃ γM`, `q ↦ −det`, `ω ↦ ω_M` | rank 3 | — | not formalised | Azumaya algebras over a base and the exceptional isomorphism are not in Mathlib. The exponent `−2` is the page's (checked on the facsimile, #35); « à `±` près » in the margin is doubtful. |
| 77.84 | 89–90 | (4) `φ_M([u, v], w) ω_M = 2u ∧ v ∧ w`, (8) `u ∧ v ∧ w = Tr(uvw) ω_M`, from `Tr([u, v]w) = 2 Tr(uvw)` | `u, v, w` of trace 0 | `Grothendieck.Folder77Conics.anticomm_trace`, `Grothendieck.Folder77Conics.trace_commutator_mul` | partial | The trace identities are in Lean (any commutative ring); the normalisation of `ω_M` as a section of `det` is not. |
| 77.85 | 91–92 | (10) `Σ : q = −1` = embeddings of `𝒪[i]` in `M`; the Weil restriction `X^{S[i]}`; (17) sections `x + iy` with `q(x) = q(y)`, `φ(x, y) = 0`; the action of `𝔾_m^{S[i]}`, `q(ax − by) = (a² + b²)q(x)` |  | `Grothendieck.Folder77.act_mem` | partial | Over a field of characteristic `≠ 2`, `E` the pure quaternions. The page's cross term `−2abφ(x, y)` is `−abφ(x, y)` with its convention; it vanishes here. |
| 77.86 | 93 | (21 bis): `q([x, y]) = −4q(x)q(y) + φ(x, y)²`; margin « attention au signe et au facteur 4 ! » |  | `Grothendieck.Folder77.qf_commutator`, `Grothendieck.Folder77Conics.commutator_det` | proved | Over any field of characteristic `≠ 2` for quaternion algebras (`qf_commutator`) and over any commutative ring for `M₂` (`commutator_det`). The page first writes it with `sin²`. |
| 77.87 | 93 | (22)–(23): `f̃(x + iy) = [x, y]/2q(x) ∈ Σ`, passing to the quotient `f : U → Σ` | `2` invertible | `Grothendieck.Folder77.ftilde_mem` | partial | Points over a field of characteristic `≠ 2`. |
| 77.88 | 94–97 | Proposition: `f : U → Σ` is an isomorphism (monomorphism and epimorphism) | `2` invertible | `Grothendieck.Folder77.sphere_quotient`, `Grothendieck.Folder77.ftilde_surjective`, `Grothendieck.Folder77.ftilde_fibre` | partial | Points over a field of characteristic `≠ 2`, no étale localisation; the scheme isomorphism is not formalised. |
| 77.89 | 97 | Corollary: `g = f⁻¹ : Σ ↪ X^{S[i]}` is an open immersion | residue characteristics `≠ 2` | — | not formalised | Schemes. |
| 77.90 | 98 | Proposition: `Σ ≃ X^{S[i]} ∖ X` |  | `Grothendieck.Folder77.hors_de_U` | partial | Via the Lemma (77.91). The page boxes it with tildes; the statement is on the quotients. A first version of the Lemma is struck. |
| 77.91 | 98 | Lemma: over an algebraically closed field of characteristic `≠ 2`, `x + iy` with `q(x) = q(y)`, `φ(x, y) = 0` is outside `Ũ` iff it is `(a + ib)x₀` with `q(x₀) = 0`; « O.K.… » |  | `Grothendieck.Folder77.hors_de_U` | proved | Over any field of characteristic `≠ 2`. `hors_de_U` concludes `x = c x₀`, `y = d x₀` without `c² + d² ≠ 0`, which the page has (`a + ib ∈ 𝔾_m`) and which follows from `x + iy` vanishing nowhere; the converse is immediate. |
| 77.92 | 101 | characteristic 2: `[x, y] = φ(x, y)H`, `H` a generator of the centre; the involution becomes constant, « rien à faire… ! » | `2 = 0` | `Grothendieck.Folder77Conics.page101`, `Grothendieck.Folder77Conics.polar_trace_zero` | partial | Over any ring of characteristic `2`, for `2 × 2` matrices of trace `0` (`q = −det`), `[x, y] = φ(x, y)·1`, `1` spanning the centre with `q(1) = 1` (GAP #544); with (21 bis) `q([x, y]) = φ(x, y)²`. That the involution becomes constant is the scheme-level reading, not formalised. The attempts of p. 99 (struck), p. 97 (struck) and the frame at the top of p. 100 are not counted. The « Remarque » below that frame on p. 100 is neither framed nor struck (facsimile); unlabelled and unused later, it is not counted either, and its normalisation is off: it solves `λ⁻³μ⁻² = −¼` as `−2^{−(3α+2β)} = −2²` and takes `λ = −1`, `μ = ½`, for which `−4λ⁻³μ⁻² = 16`; `μ = 2` gives `1` (errata, misprint). |
| 77.93 | 102–104 | `E` affine of rank 3, `Σ ⊂ E` projectively smooth, not a paraboloid ↔ `(P, Q, H)`; in residue characteristics `≠ 2`, the centre `o`, `Σ = {q = −1}` |  | — | not formalised | The exact sequence ends with « 1 » for 0. |
| 77.94 | 105 | `Ω` the `ω` with `ω^{⊗−2} = δ'(q)`, a `μ₂`-torsor; special orthogonal case `Ω = S[i]` (« attention au signe ! »); the symmetry `σ` fixes `o` and `H` |  | — | not formalised |  |
| 77.95 | 106 | the programme: `X^Ω ≃ Σ̂` compatible with `σ`, extending `X`; by descent, `f_ω : X × X → Σ̂` with a)–d) |  | — | not formalised |  |
| 77.96 | 107–109 | construction: `q = det` on `γM`, `X` the nilpotents, `Σ` the reflections; `Σ̂_M` the endomorphisms of rank `≤ 1`; `F_M : X_M × X_M ≃ Σ̂_M`; `v ↦ Tr v − v` the antipody |  | — | not formalised | The page writes « transformant `−q` en `q_M = −det` », margin « attention au signe », and then `q` en `det`, consistently. |
| 77.97 | 110–112 | `f_{q,ω} = θ_{q,ω} g_q`; `Σ ≃ G/T`, `G = SO(3)`; automorphisms commuting with `G`: `N(T)/T ≃ ℤ/2`; « Mais lequel des deux ? » | `S = Spec ℤ[½]` | — | not formalised | A boxed attempt is struck (p. 111, « TSVP »). |
| 77.98 | 113–115 | the sign: the isomorphism sends `(α, β)` to `−[α, β]/tr(αβ)` « et non `+[α, β]/tr(αβ)` »; `F_M(α, β) = tr(αβ)·1 − [α, β]`; `q_M([α, β]) = φ(α, β)²` | `α, β` nilpotent, distinct in each fibre | `Grothendieck.Folder77Conics.F_M_eq`, `Grothendieck.Folder77Conics.commutator_det` | partial | `tr(αβ) − [α, β] = 2βα` and the identity of p. 115 are in Lean; the sign of the isomorphism depends on the conventions of pp. 89 and 105 and is not checked. `F_M(α, α) = 2α² = 0`: the formula gives the isomorphism off the diagonal only (the reading). |
| 77.99 | 116 | boxed: `det[u, v] − (det u)(tr v)² − (det v)(tr u)² − 4(det u)(det v) + (tr uv)² − (tr uv)(tr u)(tr v) = 0` for all `2 × 2` matrices |  | `Grothendieck.Folder77Conics.page116_identity`, `Grothendieck.Folder77Conics.page116_fails` | corrected | False as written (`u = v = 1` over `ℤ`), whichever reading of the first sign (ours `−`, the second transcription hesitates); both read `−` before `(det v)(tr u)²`. The error comes from (3), `det(u − s) = s² + det u` for `det u − s²`. True with `+` in both places. |
| 77.100 | 117–118 | biregular affine quadrics: `(P, Q, H)`, (1) `0 → V → T → 𝒪 → 0`, `q` up to a unit; `Q` smooth ⟺ `q` regular, `H` not tangent ⟺ `q∣V` regular |  | — | not formalised | Definitions. |
| 77.101 | 118–119 | `T` of even rank: `𝔻 = V^⊥` invertible; `H` tangent at `p` iff `H = p^⊥`, `q(p) = 0`; non-tangent iff `q∣𝔻` vanishes on no fibre (margin « vérifier cette affirmation ! ») |  | — | not formalised |  |
| 77.102 | 119 | Proposition: a unique section `a` of `𝔻` and representative `q` with (8) `q(a) = 1`, (9) `π = φ(a, ·)`; `a` a basis of `𝔻`; (10) `π(a) = 2` |  | `Grothendieck.Folder77.piForm_self`, `Grothendieck.Folder77Biregular.page119_prop`, `Grothendieck.Folder77Biregular.page119_basis` | partial | Over a ring: with `φ` non-degenerate, `π = φ(a′, ·)` and `q(a′)` a unit (the non-tangency (6)), there is exactly one pair `(λ, a)`, `λ` a unit, with `λq(a) = 1` and `π = φ_{λq}(a, ·)` (`page119_prop`), and `a` is a basis of `𝔻 = V^⊥` when `π` is onto (`page119_basis`, GAP #544); (10) is `piForm_self` (tagged « 77, 119 » since #345). That `q` is a basis of `Ľ`, over `S`, is not formalised. In (9) the hatching strikes a first description of `E` around it; the condition left, with `π(x)` written over in thick ink, is `π(x) = φ(a, x)` (facsimile, both transcriptions), and p. 120 draws (10) from it at `x = a`. Only (11) of p. 120, which repeats it, is struck. |
| 77.103 | 120 | Scholie: `(P, Q, H)` ≃ `(T, q, a)`, `T` of rank `2ν`, `q` regular, `q(a) = 1` |  | — | not formalised | In characteristic 2 `a ∈ a^⊥` is the radical of `q∣V` (the reading). |
| 77.104 | 120 | N.B. a) residue characteristics `≠ 2`: `T = V ⊕ 𝔻`, `q(x + ta) = q₀(x) + t²`, `Q ∩ E : q₀(x) + 1 = 0`; ≃ `(V, q₀)` of rank `2ν − 1`; in characteristic 2, `𝔻 ⊂ V` |  | `Grothendieck.Folder77Biregular.page120_split`, `Grothendieck.Folder77Biregular.quad_add_smul`, `Grothendieck.Folder77Biregular.page120_E` | partial | With `2` invertible and `q(a) = 1`: `T = V ⊕ Ra` orthogonally, `q(v + ta) = q₀(v) + t²` (12), and on `E` (`π(y) = 1`) `q(y) = q₀(v) + ¼` (GAP #544): with (10) the equation is `q₀(x) = −¼` before rescaling; the page's `q₀(x) + 1 = 0` uses the normalisation `π(a) = 1` of p. 121. The equivalence with `(V, q₀)` and the characteristic-2 remark are not formalised. |
| 77.105 | 120–121 | `T` of odd rank `2ν + 1`: `T = V ⊕ 𝔻` (14), `π(a) = 1` (15), `q(a) = 1` (16), `q = q₀ + t²` (17), `Q ∩ E : q₀(x) = −1` (18), « sans restriction à la car. `≠ 2` » |  | `Grothendieck.Folder77Biregular.page121`, `Grothendieck.Folder77Biregular.quad_add_smul` | partial | In any characteristic, with (14) (`a ⊥ ker π`), (15) `π(a) = 1` and (16) `q(a) = 1`: unique decomposition `v + ta`, (17) `q(v + ta) = q₀(v) + t²`, (18) `q(v + a) = 0` iff `q₀(v) = −1` (GAP #544). That (13)–(14) give `a` and the normalisation (16), and the equivalence of categories that follows, are not formalised. |
| 77.106 | 122–123 | a reflection with fixed hyperplane `H`, `σ = id + π ⊗ c`, preserving `q` up to `λ`: `(λ − 1)q = π(q(c)π + φ(c, ·))`; rank `≥ 3` forces `λ = 1` and (19) `q(c)π + φ(c, ·) = 0` |  | `Grothendieck.Folder77.eq_of_isometry_fix`, `Grothendieck.Folder77Biregular.page123_sigma`, `Grothendieck.Folder77Biregular.page123_lambda` | partial | The case `λ = 1` in Lean (an isometry fixing `ker π` pointwise is `id − eπ ⊗ a`). Over a field, if `σ = id + π ⊗ c` multiplies `q` by `λ`, rank `≥ 3` and `q` regular give `λ = 1` (`page123_sigma`, GAP #544). Over `S` (`λ − 1` nilpotent on the fibres) not formalised. |
| 77.107 | 123 | (20) `σ(x) = x − π(x)a`, (21) `σ² = id` | `T` of even rank | `Grothendieck.Folder77.canSym`, `Grothendieck.Folder77.canSym_apply`, `Grothendieck.Folder77.canSym_isometry`, `Grothendieck.Folder77.canSym_canSym` | proved | Both transcriptions read the reason « `π(a) = 2` »; the modern reading's footnote, which said « `π(a) = 1` », is corrected. The page labels (20) « rg `E` pair » for `T` of even rank. |
| 77.108 | 123 | marginal Proposition: a unique reflection of `P` with fixed hyperplane `H` leaving `Q` invariant, `σ = id − π ⊗ a`, the canonical symmetry |  | `Grothendieck.Folder77.eq_of_isometry_fix`, `Grothendieck.Folder77.isometry_of_idem`, `Grothendieck.Folder77.eq_id_or_canSym` | partial | The isometries of the form `id − cπ ⊗ a` are `id − eπ ⊗ a`, `e` idempotent; a reflection (non-trivial on each fibre: « partout `≠ id` », added on the page) forces `e = 1`. `eq_of_isometry_fix` already proves that every isometry fixing `ker π` pointwise has the form `id − eπ ⊗ a` (it rederives (19)); what is missing is the step from a reflection of `P` to such an isometry: its lift is an isometry only up to a factor `λ`, and `λ = 1` (77.106) is not formalised. |
| 77.109 | 123 | in characteristic `≠ 2`, the symmetry of centre `a/2`; in characteristic 2, `a ∈ V` and `σ` is a transvection |  | `Grothendieck.Folder77.canSym_center`, `Grothendieck.Folder77.canSym_char_two` | proved |  |
| 77.110 | 124 | example `T = M₂`, `q = det`, `a = 1`: `π = Tr`, `π(a) = 2`, `V = γM` |  | `Grothendieck.Folder77.det_polar_one` | proved | The page writes the polar form with the opposite sign, hence `π = −Tr`, with « attention au signe ! ». |
| 77.111 | 125 | odd rank: (22) `σ(x) = x − 2π(x)a`, the symmetry about the origin |  | `Grothendieck.Folder77Biregular.oddSym`, `Grothendieck.Folder77Biregular.page125` | proved | With `T = V ⊕ Ra`, `π(a) = 1`, `q(a) = 1`, `a ⊥ V`: `σ(x) = x − 2π(x)a` is an involutive isometry (21), and `σ(v + a) = −(−v + a)`, the symmetry about the origin of `E` in homogeneous coordinates (GAP #544). An identity between sections, local. |
| 77.112 | 125 | § 3: `G = Aut(P, H, Q)`; odd rank: `G ≃ Aut(V, q₀)`, an extension of `ℤ/2` by `G⁺`; even rank: « on va montrer » `G ≃ G⁰ × ℤ/2` |  | — | not formalised | Announced; the page stops. In characteristic 2, `G⁺` needs the Dickson invariant of part VI. |
| 77.113 | 127 | 1. `δ'(λq) = λⁿδ'(q)` |  | `Grothendieck.Folder77Orthogonal.disc_smul` | proved | On the polar matrix, in coordinates. |
| 77.114 | 127 | a)–e) equivalent: `δ'(q)` invertible; `V(q)` a smooth relative divisor; open `GL`-orbit (dim `n(n+1)/2`); automorphism group of minimal dimension `n(n−1)/2`; locally the standard form (étale if `2` invertible or `n` even, fppf in general) |  | — | not formalised | Group schemes and smoothness over a base. |
| 77.115 | 127 | (1.3) forms with values in `L`: `δ'(q) ∈ (det E)^{−2} ⊗ L^{⊗n}`; `L^{⊗n} ≃ (det E)^{⊗2}` when `q` is regular |  | — | not formalised |  |
| 77.116 | 128 | 2. odd rank `n = 2ν + 1`: `qₙ = Σ xᵢyᵢ + z²`, `δ'(qₙ) = (−1)^ν` |  | `Grothendieck.Folder77Orthogonal.det_std_odd` | proved | `δ(qₙ) = 2(−1)^ν` in the basis `(x₁, y₁, …, z)`. |
| 77.117 | 128 | `𝔾_m ∩ O(q) = μ₂ = Centre O(q)`, `μ₂ ∩ SO(q) = 1`; Theorem: `O(q) = μ₂ × SO(q)`, `SO(q)` smooth with connected fibres, semi-simple for `n ≥ 3`, « simple si `n ≥ 7` » |  | `Grothendieck.Folder77Orthogonal.page128_scalar`, `Grothendieck.Folder77Orthogonal.page128_odd` | partial | On points over a ring: (2.1) `t·id ∈ O(q)` iff `t² = 1` when `q` takes a unit value; (2.2) in odd rank `t² = 1` and `det(t·id) = 1` give `t = 1` (GAP #544). The centre, the Theorem and the group schemes are not formalised. « simple si `n ≥ 7` » is true but not sharp: `SO_{2ν+1}` (type `B_ν`) is simple for `ν ≥ 1` (the reading). |
| 77.118 | 128 | (2.3) special orthogonal structure of index `ε`: `ω^{⊗−2} = εδ'(q)`; `Aut(E, q, ω) = SO(q)`; prototypes `qₙ`, `−qₙ`; `(q, ω) ↦ (−q, ω)` exchanges the indices |  | `Grothendieck.Folder77Orthogonal.disc_smul` | partial | `δ'(−q) = −δ'(q)` in odd rank (`disc_smul`, `λ = −1`); the rest not formalised. |
| 77.119 | 129 | 3. Proposition: odd rank, `O'(q) ≃ SO(q) × 𝔾_m`, `(g, t) ↦ (tg, t²)`, inverse `t = det u/λ^ν` |  | `Grothendieck.Folder77Orthogonal.det_smul_odd` | partial | `det(tg) = t(t²)^ν det g`, which gives the inverse; the isomorphism of group schemes is not formalised. |
| 77.120 | 129 | Corollary: quasi-orthogonal modules of odd rank ≃ `(E₀, q₀, ω₀, Δ)`, `L = Δ^{⊗2}`, `Δ = L^{⊗−ν} ⊗ det E` |  | — | not formalised | The computation of `det E₀` at the foot of the page has `L` for `Lⁿ`, with struck attempts. |
| 77.121 | 130 | Proposition (classification): regular `(E, q)` of rank `2ν + 1` ≃ `(E₀, q₀, ω₀, Δ, φ)`; NB `Aut V(q) ≃ O(q)/μ₂ ≃ SO(q)` smooth, connected, reductive |  | — | not formalised | Read before p. 129 (the reading's order). The page writes the second factor « `q₀ ⊗ L` ». |
| 77.122 | 131 | 4. even rank: `q_{2ν} = Σ xᵢyᵢ`, `δ'(q_{2ν}) = (−1)^ν`; `μ₂ ⊂ O(q) ∩ SL(E)`, « on ne l'appelle pas `SO(q)` à cause des car. 2 » |  | `Grothendieck.Folder77Orthogonal.det_std_even` | proved | The value of `δ'`; the remark is a convention. |
| 77.123 | 131 | Theorem: `O(q)` smooth, `O(q)/SO(q) ≃ ℤ/2`, `SO(q)` the neutral component, `μ₂ = Centre ⊂ SO(q)` | even rank | — | not formalised |  |
| 77.124 | 131 | Corollary: `X = V(q)`: `Aut(X) ≃ O(q)/μ₂` smooth, neutral component `SO(q)/μ₂`, components `ℤ/2` |  | — | not formalised | Needs rank `≥ 3` (in rank 2, `X` is two points; the reading). |
| 77.125 | 132 | Proposition: the maximal totally isotropic subspaces form a closed smooth subscheme of `Grass_ν(E)`, with geometric fibres of two connected components | even rank `2ν` | — | not formalised |  |
| 77.126 | 133 | Théorème ! a) `Δ_H(E, q) ↪ Drap_H(E)` closed, so projective; b) smooth with connected geometric fibres except `N = 2n`, `i_ν = n` (two components); margin: same for `Δ_H → Δ_K` |  | — | not formalised |  |
| 77.127 | 133–135 | smoothness: lift an isotropic `F₀` over a square-zero ideal; `Hom(F₀, E₀/F₀) → Quad(F₀)` onto, every quadratic form on a projective module is `B(x, x)` |  | — | not formalised | The page says « critère fonctoriel », used as the infinitesimal criterion. A first lifting by induction is struck (pp. 134–135). On a free module, every quadratic form comes from a bilinear form in Mathlib (`QuadraticMap.toBilin`). |
| 77.128 | 136 | Lemma 1: `F` totally isotropic direct summand: `E → Ě → F̌` onto, `F^⊥ ⊃ F` direct summand, compatible with base change, `F × E/F^⊥ → 𝒪` a duality |  | — | not formalised |  |
| 77.129 | 136 | Lemma 2: the fibres of `Δ_{d,d'} → Δ_d` are smooth, projective, geometrically connected, except `N` even and `d' = n` |  | — | not formalised | « on admet ici `d = 0` ». |
| 77.130 | 137 | Lemma 3: `F^⊥/F` regular of rank `N − 2d`; isotropic `G ⊃ F` ↔ isotropic subspaces of `F^⊥/F` |  | — | not formalised |  |
| 77.131 | 137 | Lemma 4: `Δ_{1}(E)` (the quadric) connected if `rg E ≥ 3`, two points if `rg E = 2` |  | — | not formalised |  |
| 77.132 | 138–139 | `ω_F ∈ Γ(det E)` for `F` Lagrangian; Lemma 5 (`S` affine): `F` has a totally isotropic supplement `G`, `q(x ⊕ y) = ⟨x, y⟩` |  | — | not formalised | The page writes « base de `E` » for a basis of `F`. |
| 77.133 | 139 | `δ(q) = (−1)ⁿ ω_F^{⊗−2}` |  | `Grothendieck.Folder77Orthogonal.det_std_even` | proved | In a basis adapted to `F ⊕ G`, `det_std_even` is the determinant of the hyperbolic Gram matrix; that it gives `δ(q) = (−1)ⁿω_F^{⊗−2}` is by hand (the order of the basis in `ω_F` does not matter for `ω_F²`). The page first writes `δ(q) = (−1)ⁿ(ω_F)²`, then boxes the right form. |
| 77.134 | 139–140 | Theorem 2 (`2` invertible): `Δ_{n} → Arf'`, `F ↦ ω_F`, smooth projective with connected geometric fibres; `O(q)` transitive on `Arf'` |  | — | not formalised |  |
| 77.135 | 141 | Lemma 6: `Δ^ω_{n−1,n} ≃ Δ_{n−1}`: each isotropic `F'` of rank `n − 1` lies in exactly one Lagrangian `F` with `ω_F = ω` |  | — | not formalised | The page writes « `F ⊂ F'` » for `F' ⊂ F`; margin: the argument is « indépendant de la question de car. ». |
| 77.136 | 142–143 | Théorème a)–d): `p_{H',H}` projective smooth surjective; fibres connected except `N` even and `d' < d = n`; `Arf(E, q)` étale of degree 2 and the Stein factorisation; `Δ_{n−1,n} ≃ Δ_{n−1} ×_S Arf` |  | — | not formalised |  |
| 77.137 | 143–144 | e): `Arf' ⊂ 𝕍̌(det E)`, `ω^{⊗2} = (−1)ⁿδ(q)^{−1}`, a `μ₂`-torsor; a unique `Arf → Arf'` over `F ↦ ω_F`; (7) `Arf' ≃ Arf ∧^{ℤ/2} μ₂`; `Arf ≃ Arf'` if `2` invertible |  | — | not formalised | The name Arf is on the page (« vecteurs d'Arf », p. 139, « des vecteurs » doubtful). |
| 77.138 | 144 | Théorème a), `N = 2n + 1`: `O(q) ≃ μ₂ × SO(q)`, `SO(q)` smooth connected, acting on each `Δ_H` homogeneously; Corollary: `O(q) → μ₂` is the determinant |  | — | not formalised | P. 145, struck: `SO(q) → Δ_H` smooth with connected fibres (not counted). |
| 77.139 | 146–148 | Proposition a)–c): `F^⊥` direct summand; `F × G → 𝒪` a duality, `G = E/F^⊥`; `Q = F^⊥/F` carries a regular form, `q_θ` on `F ⊕ G` regular, `E ≃ (F ⊕ θG) ⊥ Q_θ` | `F` totally isotropic direct summand | — | not formalised |  |
| 77.140 | 147–148 | Proposition d)–e): `S` affine: an isotropic splitting `θ_u = θ + u` exists, the `u` a torsor under `Alt(G)`; quotient identifications; e) `q = ⟨x, x'⟩ ⊥ Q_θ` on `F ⊕ F̌ ⊕ Q` |  | — | not formalised |  |
| 77.141 | 148 | Corollary: a flag `E₁ ⊊ … ⊊ E_ν = F` completes to `F ⊂ F^⊥ ⊊ E_{ν−1}^⊥ ⊊ … ⊊ E`; `E ≃ F ⊕ F̌ ⊕ Q` |  | — | not formalised | The page ends the completed flag with « `F` » for `E`. |
| 77.142 | 149 | Corollaries 1–3: same rank, `q_θ ≃ q_θ'`, `Rᵢ ≃ R'ᵢ`, `S` affine ⇒ an isometry `u` with `u(D) = D'` (Cor. 1); « Il existe loc. (ét) un isom. » `u` with `u(D) = D'` (Cor. 2); `Δ_H ≃ O(q)/Stab_D` homogeneous (ét) (Cor. 3) |  | `Grothendieck.Folder77Orthogonal.page149_fails`, `Grothendieck.Folder77Orthogonal.sq_of_isometry`, `Grothendieck.Folder77Orthogonal.not_sq_of_isSeparable`, `Grothendieck.Folder77Orthogonal.page149_fppf` | refuted | Corollary 2, drawn from Cor. 1 without `q_θ ≃ q_θ'`, is asserted as written (both transcriptions, not struck) and is false for `N` odd in residue characteristic 2: over `𝔽₂(t)`, `xy + z²` and `xy + tz²` (rank 3, half-discriminants `1` and `t`, `e₁` isotropic in both) have no isometry over any separable extension (`page149_fails`, #345). It holds if `2` is invertible or `N` is even; in general fppf-locally, as p. 127 e) says. Cor. 1 is true; so is Cor. 3 for one `E` (the two `Q` have the same half-discriminant), up to the same « (ét) ». The corrected form, for the standard forms of odd rank: `Σ xᵢyᵢ + az²` and `Σ xᵢyᵢ + a'z²` become isometric over the fppf cover `R[s]/(s² − a/a')` (free of rank 2, faithfully flat, of finite presentation), by an isometry fixing the hyperbolic part, so the flags in it (`page149_fppf`, GAP #433); the reduction of a general form to the standard one (p. 127 e)) is not formalised. |
| 77.143 | 150–152 | Corollaries 4–6: the `u` inducing given `uᵢ`, `u_Q` form a torsor under `O_D(q)⁺`; `Σ̄ ≃` the scheme of isomorphisms; Cor. 6: `O_D(q)⁺` smooth with connected fibres, as a scheme a vector bundle over affine `S` |  | — | not formalised | The « épi » `u ↦ (ȳ ↦ q̄(ȳ + uȳ))` is not linear; its zero locus is still, over affine `S`, a vector bundle of the page's dimension (the reading). |
| 77.144 | 152–153 | dimensions: `dim Σᵢ = dᵢ Σ_{j<i} dⱼ`, `dim Σ₀ = d(d − 1)/2 + dρ`, `dim O_D⁺ = Σ_{j<i} dᵢdⱼ + d(d − 1)/2 + dρ = d² + dρ − Σ dᵢ(dᵢ + 1)/2`, `dim O_D = d² + dρ + ρ(ρ − 1)/2 + Σ dᵢ(dᵢ − 1)/2`, `N(N − 1)/2 = 2d² + d(2ρ − 1) + ρ(ρ − 1)/2`, `dim Δ_H = d² + dρ − d − Σ dᵢ(dᵢ − 1)/2`; examples `dim Δ_{d} = d(d + 1)/2 + d(ρ − 1)`, `n(n + 1)/2 − n = n(n − 1)/2` |  | `Grothendieck.Folder77Orthogonal.sum_lt_mul`, `Grothendieck.Folder77Orthogonal.dim_formulas`, `Grothendieck.Folder77Orthogonal.dim_examples` | partial | The arithmetic of the page is right throughout (in Lean); that these are the dimensions is the geometry, not formalised. « `+ d(ρ − 1)` » on an overwritten sign is confirmed by the general formula. |
| 77.145 | 153–154 | odd rank: `SO_D(q) = O_D(q) ∩ SL(E)`; Proposition: `1 → O_D(q)⁺ → SO_D(q) → Π GL(Rᵢ) × SO(q_Q) → 1`, `SO_D` smooth with connected fibres |  | — | not formalised |  |
| 77.146 | 154–155 | Theorem: `SO(q)` `(= O(q) ∩ SL(E))` smooth with connected fibres; proof: an isotropic `F` of rank `n`, `F^⊥/F = Q` of rank 1, `SO(q_Q) = 1`, `SO_D(q)` an extension of `GL(F)`, `SO(q)/SO_D(q) ≃ Δ_{n}` | « Supposons `E` de rg impair `N = 2n` » (inserted) | — | not formalised | Odd rank: « impair » on the facsimile and in Book IV (ours has « im » uncertain), p. 153 has set `N = 2n + 1`, and the proof's `Q` of rank 1, `SO(q_Q) = 1` and the Corollary's `× μ₂` are odd-rank facts; « `N = 2n` » is a slip for `2n + 1` (errata, misprint). True: B. Conrad, *Reductive group schemes*, App. C, C.2.11 (with C.2.12). Group schemes are not in Mathlib. « Supposons enfin `N = 2n` » on p. 155 then opens the even case (77.149); it withdraws nothing. |
| 77.147 | 155 | Corollary: odd rank, `SO_D(q) = B_D(q)` smooth with connected fibres, `O_D(q) ≃ B_D(q) × μ₂` |  | — | not formalised |  |
| 77.148 | 155 | margin: Proposition (no proof): `SO(q)` transitive on `Δ_H` if `N` odd or `d < n`, on `Δ^ω_H` if `N = 2n`, `d = n`; Corollary: `2` invertible ⇒ `SO(q) = O(q) ∩ SL(E)` |  | — | not formalised | « et aussi si `S ≠ ∅` » cannot be placed. |
| 77.149 | 155–156 | `ε_q : O(q) → ℤ/2` by the action on `Arf(q)`, `SO(q) := Ker ε_q`; `η ∘ ε_q = det` | even rank | — | not formalised | The Dickson invariant (the name is the reading's). |
| 77.150 | 156 | Proposition: `ε_q∣O_D = ε_{q_Q} ∘ (O_D → O(q_Q))`; `SO_D` the preimage of `SO(q_Q)`, smooth with connected fibres |  | — | not formalised | A first Proposition and Corollary are struck. |
| 77.151 | 156–157 | Theorem: `(E, q)` regular of rank `2n`: `SO(q)` smooth with connected fibres (cqfd) |  | — | not formalised | B. Conrad, *Reductive group schemes*, App. C, C.2.11 and C.3.1, by the even Clifford algebra; the route here is the Stein factorisation. |
| 77.152 | 157 | Corollary: the `SO_D(q) = B_D(q)` (parabolic, Borel for a full flag) are smooth with connected fibres |  | — | not formalised | The rest of the sheet is blank. |

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 77 is in Book IV of the second transcription (scan number =
   our page + 1, checked on pp. 10, 12, 15, 18, 77, 81, 85, 116, 123). The disagreements that
   bear on a statement are in [review/transcriptions.md](review/transcriptions.md). Every
   statement called false here reads the same in both, and none of them is struck. The facsimile
   was not consulted when the register was written; the readings of pp. 85 and 89 were checked
   on it by a reader before (#35), and pp. 10, 15, 81, 100, 119, 149 and 154 were viewed for the
   answers to the fresh-reader review: they settle the frame of p. 15 (77.18) and correct our
   reading on pp. 10, 15, 81 and 119. In the Lemma of p. 81 (77.77a) the struck exponent of `Δ`
   stays doubtful on the facsimile; the row is *partial* (GAP #433), the form read as `Δu²` being
   proved and the struck form `Δ^ν u²` failing for `ν` even.
2. **Local and global.** Part III is written over a scheme with an invertible module `L`; the
   Lean proves the identities between sections (local) and the affine, free case of the
   classification theorems. A row whose statement is an equivalence of categories or uses
   `H¹(S, L)` is *partial* at best.
3. **The four corrections and the refutation.** The determinant of p. 10 (a sign),
   « `α − 1` » for `1 + α` on p. 18, the change of variable of p. 81 (a factor `16`) and the box
   of p. 116 (two signs, from a slip in its (3)) are slips in arguments that are right; the same
   page or the next one has the correct form or the facts that give it (the line above on p. 18;
   the true identity once `det(u − s) = det u − s²`). Corollary 2 of p. 149 (« loc. (ét) »,
   77.142) is false in odd rank in residue characteristic 2, where p. 127 e) itself has
   « fppf »; it is *refuted* (`page149_fails`), its corrected form proved for the standard forms of
   odd rank (`page149_fppf`), not in general. None of them
   changes a conclusion that the folder draws later, except that the homogeneity of Cor. 3 is
   then fppf, not étale, in that case.
4. **Statements he withdrew or doubted.** The Zariski triviality of p. 3 (margin « faux »),
   « il faudrait vérifier » (p. 52), « sauf erreur » (p. 42), « vérifier cette affirmation ! » (p. 119) and the
   question of p. 12 are marked as he marked them; none is counted false. The question of p. 12
   is answered (77.14). The Theorem of p. 154 is not withdrawn on p. 155: it is in odd rank
   (« impair `N = 2n` », a slip for `2n + 1`), and p. 155 passes to the even case (77.146).
5. **What is ours.** The reasons for the ten equivalences (p. 2), the proof of Corollary 3
   (p. 63) and of the Proposition of p. 85 (the existing Lean follows the margin of p. 83), the
   geometric reading of § 1 and the names hafnian, Stickelberger, Arf, Dickson are the reading's
   or the edition's, not the page's.
6. **Earlier Lean.** The declarations of `Folder77.lean` were written before this register,
   from the modern reading; they are entered here with the statement they prove, compared with
   the page. `extension_across_two_counterexample` answers a reading of p. 85 (« étale » struck)
   that the facsimile check of #35 overturned; it shows that « étale » cannot be dropped, and
   `extension_across_two_counterexample_algEquiv` (#345) gives it with the isomorphism of
   `A_Δ`-algebras that c) asks. Lean
   relevant to folder 84 (quadratic forms, the classification in the mixed case on its
   pp. 48–53) now gives 77.60, 77.63, 77.64 and 77.66 with `L` invertible over an affine base, and
   77.67 for `L` trivial: `Folder77Mixed.lean` (GAP #433) states the pages through it, without
   renaming anything; the rows stay *partial* for the gluing.
