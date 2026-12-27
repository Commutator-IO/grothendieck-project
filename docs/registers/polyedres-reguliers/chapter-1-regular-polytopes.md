# Chapter 1 — Regular polyhedra and hyperpolyhedra (folder 72)

*Polyèdres réguliers et hyperpolyèdres réguliers (Calculs en dimension quelconque)*, notes in his
hand, undated (the inventory gives « à partir de 1978 »; the typed university documents filed
among the leaves are of May–July 1978); folder 72, 112 facsimile pages, of which 93 carry his
mathematics. Lean: `Grothendieck/Geometry/Folder72.lean` (pp. 37–41, 79–105, before this register)
and `Grothendieck/Geometry/Folder72Continuants.lean` (GAP #346; `page81_fails` added by #350,
answering the fresh-reader review), `Grothendieck/Geometry/Folder72Expansion.lean` (GAP #434:
the expansion of p. 48, the halves `L'`, the centre on pp. 52–53) and
`Grothendieck/Geometry/Folder72Antipode.lean` (GAP #539: the orthogonal `u_λ`, the plane
`⟨s₀, c̃⟩`, the antipodism of p. 53) and `Grothendieck/Geometry/Folder72InvariantForm.lean`
(GAP #546: the invariance criterion of p. 16, the canonical form of `E` of p. 39),
`Grothendieck/Geometry/Folder72Subspaces.lean` (GAP #550: the two chains of pp. 79–81, the
count `2(n + 2)`, the Remarque of p. 81) and `Grothendieck/Geometry/Folder72Flags.lean` (GAP
#551: the flag `ℰᵢ` of pp. 96–100). Issue #304 (folder 72) and #347, method of #203 and #235.
[Back to the register](README.md).

## 1. What the chapter does

A regular polytope of rank `n + 1` is realised by `n + 1` (pseudo-)reflections `τ₀, …, τₙ` of a
projective bundle `X = P(E)` of relative dimension `n + 1` over a base scheme `S`, the
non-consecutive ones commuting, and a start point `s₀`; the vertices are the images of `s₀`.
Everything is linear algebra over `S`, so that the degenerations (centre at infinity, `ρ → 0`;
characteristic `2`) are seen in one family. The stations, under the covers in his hand:

- **pp. 2–20**, « `n`-polyèdres réguliers et représentations de `𝔊ₙ` dans `O(n+1)`
  (dictionnaire) »: a string of equivalent categories of realisations (projective, affine,
  vector, at infinity, orthogonal), kernels and the antipodism (first state, pp. 5–9),
  duality (p. 10), twisting by torsors (pp. 11–12); a fresh start (pp. 13–18): the categories
  `C₀`–`C'''₀`, the canonical basis `aᵢ` and the invariant quadratic form `f_V`; the case `n`
  even and polyhedra of space (pp. 19–20).
- **pp. 22–25**: the antipodism, second state; the reconstruction of the bases.
- **pp. 27–29**, « Forme hermitienne invariante pour un hyperpolyèdre régulier »: the unitary
  variant.
- **pp. 32–35**, « Détermination de `(τᵢ)` par `(ρᵢ)` »: pseudo-spherical data, the
  Proposition « ?? » of p. 33, the reconstruction of `τᵢ` from two rotations.
- **pp. 37–42**, « `𝒰_ρ ≃ Aut(X, (τᵢ))` »: the group scheme deforming `𝔾_m` into `𝔾_a`, the
  Théorème of p. 38, the Proposition of p. 42.
- **pp. 44–54**, « Calculs de discriminants etc. »: the Gram matrix, his tridiagonal
  determinants `Δₙ`, `δₙ` and continuants `Lₖ`, the centre `c̃` with `ρ = π(c̃)`, `σ`,
  discriminants and smoothness, the plane `⟨s₀, c̃⟩`.
- **pp. 56–60**, « Calculs antérieurs »: the pairing determinant, the dual bases (p. 60).
- **pp. 62–70**: the dual system, the boxed identity `σσ' = β + γρ`, the dual vertices `tᵢ`.
- **pp. 72–77**, « Calculs centrés en `σ` (si centre à dist. finie, i.e. `ρ` inv.) »:
  circumsphere and midsphere.
- **pp. 79–82**, « Sous-espaces invariants »: the Théorème of p. 79 and its corollaries.
- **pp. 84–94**, « Groupes engendrés par des pseudo-réflexions projectives… »: realisations of a
  regular `n`-carte, non-degeneracy, the torsor of flags, universal coordinates, the lifting
  lemma.
- **pp. 96–105**, « Groupes engendrés par des pseudo-réflexions vectorielles »: the Théorème
  (A) ⇔ (B) of p. 96, its corollaries, the existence of the start vector (pp. 102–105).
- **pp. 107–112**, « Classes de Stiefel-Whitney et classe de Brauer de la forme invariante ».

The folder has no counts of faces or flags and no list of Schläfli symbols: the polytope enters
only through the numbers `βᵢ` (for reflections, `βᵢ = 4cos²(π/pᵢ)`, the reading's
identification). What Mathlib lacks for the folder: categories of realisations over a scheme,
projective bundles and their pseudo-reflections, group schemes (`𝒰_ρ`, `O(q)`, `SO(q)`),
torsors and twisting, hermitian forms set up for this, the continuant and the determinant of a
tridiagonal matrix (now `det_tri` here), half-discriminants, Stiefel-Whitney classes of
quadratic forms, étale cohomology `H¹(S, ℤ/2)`, `H²`, Brauer groups of schemes. What it has and
the Lean uses: matrices and determinants with Laplace expansion, linear maps and duals, modules,
local rings, submodules over a field, `ℝ` and trigonometry. The Lean therefore proves the
linear algebra over an arbitrary commutative ring in coordinates (the realisation `(s₀, a₀, …,
aₙ)` of `Folder72.lean`, rigid by its p. 96 theorem) and all of the determinant computations of
pp. 45–56 and 62–66 for every `n`; a statement over a base scheme whose affine, free case is in
Lean is *partial*.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `𝔊ₙ`, `G` (`τᵢτⱼ = τⱼτᵢ`, `i, j` non consecutive) | string Coxeter group (with `τᵢ² = 1`) | — |
| `n`-hyperpolyèdre combinatoire épinglé, `n`-carte régulière, quasi-polyèdre | abstract regular polytope of rank `n + 1` with a base flag | — |
| `τᵢ = id + a'ᵢ ⊗ aᵢ`, centre `hᵢ`, cocentre `Hᵢ`, `λᵢ`, `μᵢ = λᵢ − 1` | pseudo-reflection, its eigenvalue | `Folder72.τ` |
| `⟨a_{i−1}, a'ᵢ⟩ = 1`, `⟨aᵢ, a'ᵢ⟩ = μᵢ`, `⟨a_{i+1}, a'ᵢ⟩ = βᵢ = αᵢ + 2` | Cartan-type matrix of the string | `Folder72.F` |
| `s₀ = a₋₁`, `s_{i+1} = τᵢsᵢ`, `aᵢ = s_{i+1} − sᵢ` | vertices of the base flag | `Folder72.e`, `Folder72.sv` |
| `Lₖ(B₁, …, B_{k−1})`, `L'ₖ` (halved for `k` odd), `ρᵢⱼ` | continuant | `Folder72Continuants.L`, `Folder72Continuants.L'` |
| `Δₙ(C₀, …, C_{n−1})`, `δₙ(B₀, …)`, `B = β₀ⁿβ₁ⁿ⁻¹⋯β_{n−1}` | tridiagonal determinant | `Folder72Continuants.Δ`, `Folder72Continuants.Bf` |
| `c̃` (also `σ̃`, `c'`, `π`), `ξᵢ`, `ρ = π(c̃)`, `σ = ξ₀` | centre vector, its coordinates | `Folder72.ct`, `Folder72.ρ` |
| `f`, `f_V`, `f_E` (`f^ε`), `φ`, `ψ`, `cᵢ = f(aᵢ)` | invariant form, polar form | `Folder72Continuants.fV`, `Folder72Continuants.gramV`, `Folder72Continuants.gramE` |
| `𝒰_ρ`, `λ *_ρ λ'`, `u_λ = id + λπ ⊗ c̃` | the group scheme of p. 37 | `Folder72.U`, `Folder72.u` |
| `D₀ = H₁ ∩ ⋯ ∩ Hₙ`, `c`, `d`, `D₀**` | line of start points | `Folder72.startPoints` |
| `Z'ᵢ = H₀ ∩ ⋯ ∩ Hᵢ`, `Z*ᵢ = Lin(h_{i+1}, …, hₙ)` | invariant subspaces | `Folder72.Zp`, `Folder72.Zs` |
| `ℰᵢ`, (A), (B), `λᵢ` of p. 96 (`νᵢ` in the reading) | the flag of submodules, conditions | `Folder72.CondA`, `Folder72.CondB`, `Folder72.ν` |
| `w_*`, `∂`, `ε = ∂(−1)`, `ηᵢ` | Stiefel-Whitney classes, Kummer coboundary | — |

His letters move from page to page (`σ`, `σ'`, `π`, `π'`, `λᵢ`); the reading
(`transcripts/72/72.modern.tex`) fixes one letter per object, and the rows below use its letters,
`c̃` for the centre vector and `σ^∨ = L_n(β₀, …, β_{n−2})` for his `σ'` of pp. 60–70.

## 3. Results, in the order of the pages

Every labelled statement of the folder, and every unlabelled formula that a later page uses as a
result, is a row of the status table (§ 4), numbered `72.1` to `72.191` in the order of the
pages (the reading's order 80, 82, 81 for the proof of p. 79 is not followed: the rows keep the
page order). Outside the count: the covers (pp. 1, 26, 31, 36, 43, 55, 71, 78, 83, 95, 106), the
blank p. 21, the typed documents pp. 59, 61, 63, 65, 67, 69 (not his), p. 30 (no transcription),
the struck passages (top of p. 8, the bracketed case `β = ρ = 0` of p. 7, p. 57 under its cross,
the struck first d) of p. 80, p. 92, the bottom of pp. 54 and 62), and the programme « Dégager »
of p. 94.

### I. The dictionary (pp. 2–20): 72.1–72.40

The equivalences of categories of pp. 2–4 and 13–16 are asserted over a base scheme and are
*not formalised*: they need projective bundles, pseudo-reflections and invertible modules over
`S`. Their vector content is in Lean: the margin of p. 13 (« `C` catégorie rigide », classes ↔
`(λ₀, α₀, …, λₙ)`) is `pinned_classification` and `pinned_rigid` (72.18), from the theorem of
p. 96. The canonical basis of p. 15 is the coordinate model of `Folder72.lean` (72.21). The
invariant form of p. 17 is written with `+` before the cross terms, against the page's own
`φ(aᵢ, a_{i+1}) = −c_{i+1}` two lines above and pp. 44, 60: as written it is not invariant
(`page17_fails`, `n = 1`), with `−` it is invariant under every `τᵢ` for every `n`
(`fV_invariant`; 72.28, *corrected*). « `(τᵢτ_{i+1})² = id` » of p. 18 is a lapsus for `≠`, as
his gloss in the same line says (72.31, not counted false). The equivalence b) ⇔ b′)
(irreducibility) of p. 18, which he marks « ? », needs `ρ ≠ 0` as well (72.32, decided by
`irreducible_on_C_iff`). On p. 16 both transcriptions and the facsimile read « si `n ≥ 2`
(mais non si `n = 2`) »: the parenthesis contradicts the `n ≥ 2` it qualifies and the margin « (car `n ≥ 2` !) », and is most
likely a slip for `n = 1` (the margin of p. 75 says the lifting fails for `n = 1`; pp. 75–76
write « `n ≠ 2` » for `n ≥ 2`); not counted false (72.24, *not formalised*).

### II. The antipodism (pp. 22–25), hermitian forms (pp. 27–29), rotations (pp. 32–35): 72.37–72.60

The orthogonality equation `λ(σ + λσ̃ρ̃) = 0` for `u_λ = id + λπ ⊗ c̃` and its solutions
`λ = −1/ρ̃` (`n` even), `−2/ρ` (`n` odd) are `antipode_even`, `antipode_odd` (scalar step;
72.38–72.42). The case c) of p. 23 (`n` odd, characteristic `2`), heavily overwritten, is read
in full by the second transcription and agrees with the fragments of ours and with the facsimile;
the Corollaire of p. 23 is complete in both (72.42). The hermitian sheets (72.45–72.51) are not
formalised. The Proposition of p. 33,
marked « ?? » and « (?) », and its sequel on p. 34 are *conjecture* (72.56, 72.57). The last line
of p. 35, `βᵢ = αᵢ + 2 = 2(2cos²θᵢ + 1) = 4cos 2θᵢ`, is false (`page35_fails`; p. 33 has the right
`αᵢ = 2cos 2θᵢ`, `page35_corrected`; 72.60).

### III. `𝒰_ρ` (pp. 37–42): 72.61–72.72

On points over any commutative ring and for `E` free, everything is in `Folder72.lean`: the group
law, `𝒰_ρ → 𝔾_m` an isomorphism iff `ρ` is a unit (`forall_surjective_iff`), the Théorème of
p. 38 in its linear form (`centraliserEquiv`), the torsor `D₀**` (`mem_startPoints_iff`,
`u_e0_injective`, `u_u_e0`). The group scheme, its smoothness and the projective form over a base
are not (*partial*).

### IV. Discriminants (pp. 44–60): 72.73–72.112

All the determinants are proved for every `n` over any commutative ring. `det_tri`: the
determinant of a tridiagonal matrix is its continuant (Laplace expansion along the first row);
his recursion `Δₙ = 2C₀Δ_{n−1} − C₁²Δ_{n−2}` (boxed, pp. 45, 48), the values of pp. 45, 48 and
49, the symmetry of `Lₖ` (p. 49), the factorisation `δₙ(β) = β₀ⁿ ⋯ β_{n−1} Lₙ(β₁, …)` and its
bordered form (pp. 48–51), the boxed recursion of p. 51 and its mirror, the congruence
`L_{2m} ≡ B₁B₃⋯ mod 2` (p. 50); the coordinates of the centre, boxed on p. 51,
`ξ_{n−i} = Lᵢ(β_{n−1}, …, β_{n−i+1})`, hence `ρ = π(c̃) = L_{n+1}(β₀, …)` and `σ = Lₙ(β₁, …)`, in
the coordinates of `Folder72.lean` (`ξ_eq_L`, `ρ_eq_L`, `σ_eq_L`); the discriminants
`δ(f_V) = Bρ` and `δ(f_E) = −Bσ` (`disc_V`, `disc_E`). The determinant of p. 56 is written `ρ`;
it is `(−1)^{n+1}ρ` (`page56_fails`, `det_pairing`; 72.106, *corrected*, a sign that matters
only for `n` even). In `Folder72Expansion.lean` (GAP #434): the expansion over sets of
non-consecutive indices (p. 48; `K_expand`, `Δ_expand`, `L_expand`), the halves `L'` with their
relations (p. 51) and congruence (p. 50), the values `ψ(c̃) = −σπ` and `f(c̃) = −σ̃ρ̃` (p. 52;
`psi_ct`, `fE_ct`, over any commutative ring), and the form on the plane `⟨s₀, c̃⟩`,
`g(λ, μ) = −σλμ − σ'ρ'μ²` (p. 53; `fE_plane`). Not in Lean: the remark « il n'y a pas de
cancellation », the halved determinants `δ'ₙ`, and the case analysis of `g` (pp. 53–54).

### V. The dual system (pp. 62–70) and centred computations (pp. 72–77): 72.113–72.139

The boxed `σσ' = β + γρ` of p. 62 (again p. 66, and used on p. 6) is the Desnanot–Jacobi identity
for the tridiagonal matrix of `ρ` and is proved for every `n` (`desnanot_jacobi`; 72.114, 72.120).
The dual vertices `tᵢ`, `Θ` and the recentred vectors of pp. 62–70 are not formalised; p. 70 is
the least sure page (signs overwritten). The scalar steps of the circumsphere (p. 74,
`λ = f_V(s̃₀) = σ̃ρ̃/ρ²`) and of the midsphere (p. 77, `4ρ̃σ̃ − ρ²`) are in Lean (`circumsphere`,
`midsphere_even`, `midsphere_odd`); for the cube they give `R² = 3/4` and the ratio `2/3` of the
squares of the mid- and circumradius (`cube_check`, the reading's check).

### VI. Invariant subspaces (pp. 79–82): 72.140–72.152

The Théorème of p. 79 is proved over any field for any `μᵢ`, characteristic `2` included,
following his proof (`invariant_iff`), with the margin's `βᵢ = 0 ⇔ Z*ᵢ ⊂ Z'ᵢ` (`Zs_le_Zp_iff`);
p. 81 writes `h_{i+1} ∉ Hᵢ` for `∈` (`page81_fails`; 72.148, *corrected*). The two chains, their
coincidences `Z'ᵢ = Z*_{i−1}`, the count `2(n + 2)` of Cor (b) and the Remarque of p. 81 are in
`Folder72Subspaces.lean` (72.142–72.144, 72.150). Corollary (c) of p. 80
states first the
sufficient condition « tous les `βᵢ ≠ 0` » (proved, `invariant_iff_of_ne_zero`), then « Il faut
et s. » a weaker condition, which fails for `n = 2` under either reading of its bound
(`page80c_fails`: over `𝔽₂`, reflections, `β = (1, 0)`, the line `Z'₁ = H₀ ∩ H₁` through `c` is a
fifth invariant subspace; 72.146, *refuted*); it is the right condition for `n = 1`, and for
`n ≥ 2` the theorem gives « all `βᵢ ≠ 0` » (by hand). The irreducibility criterion of p. 82,
labelled e) on the facsimile, reads « il f. et s. que `ρ` et les `βᵢ` … soient `≠ 0` »: our
transcription drops `ρ`, the second one and the facsimile (viewed for this register) have it, and
it is then exactly `irreducible_on_C_iff` (72.151).

### VII. Realisations, flags, universal coordinates (pp. 84–94): 72.153–72.167

The non-trivial implication c) ⇒ e) of the Proposition of pp. 84–85 and Corollary (F) are the
vector theorem of p. 96 (Lean); the faces (b), d)) and the projective statements are not
formalised. On p. 85 our transcription has « Reste à prouver que `s_{i+1} ∈ Xᵢ` », the second
one « Il faut prouver qu'on ne peut avoir `s_{i+1} ∈ Xᵢ` » (72.156, kept: the argument needs
`∉`). The universal coordinates (pp. 91, 93) are `boxForm` and its lemmas; the underbrace
« `αᵢ − λᵢ` » of p. 93 is off by one (`box_ne_underbrace`; 72.166, *corrected*). The lifting lemma
of p. 94 (rank `≥ 3`) is not formalised.

### VIII. Vector pseudo-reflections (pp. 96–105): 72.168–72.178

The Théorème of p. 96, (A) ⇔ (B), is proved in Lean as on the page, his induction followed, in
the strict sense of « libre » (`condAs_iff_condBs`, any module), and for `E` free of rank `n + 2`
with bases (`condA_iff_condB`, the Remarque of p. 102); `not_condAw_imp` shows that the weak
sense (independence only) does not suffice. The Proposition of pp. 102–103 (local existence of
`s₀`) is proved over a local ring (`exists_condB'_iff`, `exists_condA_iff`). (14) is written
`ℰᵢ = k(s₀, …, s_{i−1})` for `k(s₀, …, sᵢ)` (an index slip; p. 98 has it right). The flag
`ℰᵢ`, (14)–(16), the Corollaire (A′) ⇔ (B′) of p. 97 and (21)–(23), (25′) of Corollaire 2 are in
`Folder72Flags.lean` (72.170, 72.171, 72.173, 72.174); (15) for `j < i` needs `τⱼ` invertible,
as a pseudo-reflection of the theorem is.

### IX. Stiefel-Whitney classes and Brauer class (pp. 107–112): 72.179–72.191

The diagonalisations are right and proved: `f_V(β) ≃ ⟨1, β(4 − β)⟩` (p. 108, `page108`) and, for
`n = 2`, `⟨1, β₀β₁, β₀ρ̃⟩` (p. 110, the computation « sans hypothèse parasite »,
`page110_diagonal`). The recursion of p. 108 and the product formula of p. 109,
`w_*(f_V) = ∏(1 + ηᵢ + η_{i+1})`, drop the factor `β₀` by which the induced form is scaled: for
`n = 2`, `β = (−1, 1)` over `ℝ`, all their classes vanish (`ρ̃ = 4`, `σ̃ = 3`, `β₁ = 1`) while
`f_V ≃ ⟨1, −1, −4⟩` has `w₂ = ∂(−1)² ≠ 0` (the reading's counterexample;
`page109_counterexample` checks its arithmetic, the step to `w₂` is by hand since Mathlib has no
Stiefel-Whitney classes; 72.181, 72.183, 72.186, *partial*, listed in the errata). On p. 111 « `ε, η₀, η₁,
η₂` forment une base » of `H¹(S₀, ℤ/2)` misses `∂2` (by hand, the reading), and the « plausible »
independence of the ten products, marked « ? », fails (`ηᵢ² = εηᵢ`); neither is in Lean.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 72.1 | 2–3 | `C_pr`, `C'_pr` (systems `(X, (τᵢ), X_*)` with a)–c)), `C_aff`, `C_vect`, `C^∞_pr`, `C^∞_vect`, `C^∞_pr.orth`; which are autodual (« non autodual sauf si `ρ` inv. ») | `S` a scheme | — | not formalised | Categories of realisations over a scheme. |
| 72.2 | 2 | NB: `C_pr`, `C'_pr` come by rigidification from categories `C̃` of projective representations of `𝔊ₙ` | | — | not formalised | Circled margin. |
| 72.3 | 2 | NB: instead of `X_*` it suffices to give one `Xᵢ`, e.g. `s₀ = X₀` with `(s₀, (hᵢ))` spanning `X` | | — | not formalised | Partly illegible; the flag is recovered by Corollary (F) of p. 85 (72.156). |
| 72.4 | 2 | `τ₀` may not be an affine pseudo-reflection, its projective extension is (hyperplane possibly at infinity); margin « car `β₀ = μ₀ = 0` ! » | | — | not formalised | |
| 72.5 | 2 | margin: `s₀` superfluous if `τ₀^C` strict, i.e. `μ₀, β₀` not both zero | | — | not formalised | |
| 72.6 | 3 | `L₀ ≃ L₁^∨ ≃ L₁ ≃ ⋯ ≃ Lₙ = L`; rigidification = a basis of `L` | | — | not formalised | Invertible modules; again p. 14 (72.20). |
| 72.7 | 3 | RemNB: for strict orthogonal reflections, `hᵢ ∉ H_{i+1}` on every fibre ⇔ `τᵢτ_{i+1} ≠ τ_{i+1}τᵢ` ⇔ `ρᵢ² ≠ id` | | — | not formalised | The margin NB above it (`β₀β₁` inv., no invariant hyperplane) is largely illegible; cf. the Remarque of p. 81 (72.150). |
| 72.8 | 4 | `C^∞_vect.orth`, `C̃^∞_vect.orth`; rigidification by `a₀` with `f(a₀) = 1`, the sections a `μ₂`-torsor | | — | not formalised | |
| 72.9 | 4 | the chain `C_pr ≈ ⋯ ≈ C^∞_vect.orth`, cut by « `n ≥ 2` (explicités variante si `n = 1` !) » and « si de plus les `λᵢ = −1` » | | — | not formalised | Asserted without proof. The `n ≥ 2` is the lifting lemma of p. 94 (72.167). |
| 72.10 | 5 | a) `Ker(Aut(E, V, f) → Aut X)` = homotheties preserving `f` = `μ₂`; `G₀` acts faithfully on `X`; b) the kernel to `Aut V` is `id + π' ⊗ a`, preserving `π` iff `ρa = 0`, `π'` iff `a ∈ V`, `f` iff `f(a)π' + ψ(a) = 0`, so `βa = σ'f(a)π` | | — | not formalised | Provisional notation (`β`, `σ'` of pp. 5–9); `σσ' = β + γρ` used on p. 6 is 72.114. |
| 72.11 | 6 | Prop: over an integral ring, if `β` or `ρ ≠ 0`, the only `u` inducing the identity on `V` is `id`, except `β ≠ 0`, `n` even, char. 2, `ρ'` inv., where the other one is the antipodism | integral ring | — | not formalised | The reading gives the reason (the antipodism fixes `c̃` exactly in characteristic `2`). |
| 72.12 | 7 | `u = ε id + π' ⊗ a` preserves `π`, `π'`, `f` iff (boxed) `(1 − ε)π = ρa`, `⟨a, π'⟩ = 1 − ε`, `f(a)π' + εψ(a) = 0` | | — | not formalised | |
| 72.13 | 8–9 | Prop (corps de base): if `β` or `ρ` inv., the only automorphisms of `(E, f, π, π')` inducing `id` on `C` are `id` and the antipodism `id − (1/ρ̃)π' ⊗ π` (`n` even), `id − (2/ρ)π' ⊗ π` (`n` odd, `id` in char. 2) | field | `Folder72Continuants.antipode_even`, `Folder72Continuants.antipode_odd` | partial | The scalar equations; the classification of the automorphisms is not in Lean. The upper half of p. 8 is struck, the Prop is not. |
| 72.14 | 10 | `ρ` inv. ⇒ the pairing `V × V'` is perfect, `C`, `C'` dual; if `β` inv. (`f∣V` non-degenerate), `(C, Q_C) ≃ (C', Q_{C'})` commuting with `𝔊` | | `Folder72Continuants.det_pairing`, `Folder72Continuants.disc_V` | partial | The pairing matrix has determinant `(−1)^{n+1}ρ`, the Gram matrix `Bρ`: both statements on determinants are in Lean; the projective duality is not. |
| 72.15 | 10 | the dual polytope: keep `(C, Q_C)`, reverse `τᵢ ↦ τ_{n−i}`; no pinning needed since `β₀`, `βₙ` inv. | | — | not formalised | `βₙ` for `β_{n−1}` (misprint). |
| 72.16 | 11–12 | realisations of a combinatorial `Π` = full subcategory of `C_pr` factoring through `𝔊_Π`, twisting `R_Π ∧^{𝔊_Π} X`; for type `𝔊₀`, product with `𝔊₀`-torsors | | — | not formalised | « commutant », « `𝔊_S` » read with doubt. |
| 72.17 | 13 | `C₀` = groupoid of non-degenerate projective realisations ≃ triples `(X, (τᵢ), s₀)` with 1)–5); NB 1′) follows from 1)–5) | | `Folder72.condA_iff_condB` | partial | The vector form of the conditions is (A) ⇔ (B) of p. 96. |
| 72.18 | 13 | margin: `C₀` is rigid, its isomorphism classes ↔ `Γ(S, 𝒪_S)^{2n−1}` via `(λ₀, α₀, λ₁, …, α_{n−1}, λₙ)` | | `Folder72.pinned_classification`, `Folder72.pinned_rigid`, `Folder72.model_condB`, `Folder72.model_isUnit_iff`, `Folder72.invariants_eq` | partial | Proved on the vector side over any commutative ring (`λᵢ` units). The exponent: ours `2n − 1` (uncertain), the second transcription `2n + 1`; the list has `2n + 1` terms (review/transcriptions.md). The margin's count is loose: the `λᵢ` must be units for `τᵢ` to be an automorphism (`model_isUnit_iff`), so the parameters are `(𝒪*)^{n+1} × 𝒪ⁿ`, not `Γ(S, 𝒪_S)^{2n+1}`; a quick NB, not counted false. |
| 72.19 | 13–14 | `C''`: triples `(V, φ^V, L₀)` with 1)–4); NB 1), 2) ⇒ `Lᵢ ⊂ Hⱼ` for `i, j` non consecutive | | — | not formalised | |
| 72.20 | 14 | from 4) and 1): `Lᵢ ≃ L'^∨_{i+1}`, `L'ᵢ ≃ Lᵢ^∨`, the chain to `L`, `V ≃ L ⊗ 𝒪ⁿ⁺¹`; `C'₀` = rigidified triples | | — | not formalised | Invertible modules. |
| 72.21 | 15 | canonical basis `(a₀, …, aₙ)`, `τᵢ = id + aᵢ^∨ ⊗ aᵢ`, `⟨aᵢ, a_{i+1}^∨⟩ = 1`, and `aᵢ^∨ = a*_{i−1} + (λᵢ − 1)a*ᵢ + βᵢa*_{i+1}` (ends adjusted) | `V` free | `Folder72.F`, `Folder72.pinned_classification` | partial | The coordinate model of `Folder72.lean` is this basis. The coefficient of `a*_{i−1}` is a doubtful sign on the page; it is `1`. |
| 72.22 | 15 | margin: `a₀^∨ = 0` iff `λ₀ = 1`, `β₀ = 0`; `τ₀` strict iff `(λ₀ − 1)𝒪 + β₀𝒪 = 𝒪` | | — | not formalised | Immediate. |
| 72.23 | 15 | Scholie: `C → C'₀` is an equivalence | | — | not formalised | |
| 72.24 | 16 | `C'₀ → C''₀` is an equivalence « si `n ≥ 2` (mais non si `n = 2`) »: unique lifting of the pseudo-reflections | | — | not formalised | Lifting of pseudo-reflections over a base (the lemma of p. 94, rank `≥ 3`). Both transcriptions and the facsimile have the parenthesis; it contradicts the `n ≥ 2` it qualifies and the margin « (car `n ≥ 2` !) ». Probably a slip for `n = 1` (margin of p. 75); not counted false. |
| 72.25 | 16 | Rescholie: `n ≥ 2` ⇒ `C₀ ≈ C'₀ ≈ C''₀` | | — | not formalised | |
| 72.26 | 16 | invariant forms `≠ 0` on fibres ↔ invariant hyperquadrics; `λᵢ = −1` necessary for an invariant `f` with `f(aᵢ)` inv.; invariance ⇔ `f_V(aᵢ)aᵢ^∨ + ψ_V(aᵢ) = 0` ⇔ `φ(aᵢ, aⱼ) = −cᵢ⟨aⱼ, aᵢ^∨⟩`, so `φ(aᵢ, aⱼ) = 0` for `i, j` non consecutive | | `Folder72Continuants.quad_invariant_iff`, `Folder72Continuants.quad_invariant_iff_of_field`, `Folder72Continuants.polar_of_invariant`, `Folder72Continuants.pairing_self_of_invariant`, `Folder72Continuants.fV_invariant` | partial | The criterion (over any commutative ring as soon as `aᵢ^∨` takes the value `1`, over a field for `aᵢ^∨ ≠ 0`), `φ(aᵢ, aⱼ) = −cᵢ⟨aⱼ, aᵢ^∨⟩` and `λᵢ = −1` (`⟨aᵢ, aᵢ^∨⟩ = −2` when `f(aᵢ)` is a unit) are in Lean (GAP #546); the correspondence with invariant hyperquadrics of `C` is not (projective bundles). |
| 72.27 | 17 | b), c): `φ(aᵢ, aᵢ) = 2cᵢ`, `φ(aᵢ, a_{i+1}) = −c_{i+1}`, `c_{i+1} = βᵢcᵢ`, `cᵢ = β₀⋯β_{i−1}c₀` | | `Folder72Continuants.fV_invariant`, `Folder72Continuants.c_succ`, `Folder72Continuants.gramV` | proved | |
| 72.28 | 17 | `f_V` multiple of `f_V⁰ = Σ (β₀⋯β_{i−1})xᵢ² + Σ (β₀⋯βᵢ)xᵢx_{i+1}` | | `Folder72Continuants.page17_fails`, `Folder72Continuants.fV_invariant` | corrected | The cross terms carry `−`, by c) of the same page and pp. 44, 60; with `+` not invariant (`n = 1`). Both transcriptions read `+`. The uniqueness (« multiple ») is not in Lean. |
| 72.29 | 17 | hence a unique invariant hyperquadric `Q_C`, `G → Aut(C, Q_C)` | | — | not formalised | Over a field, from 72.26 by hand. |
| 72.30 | 18 | `C'''₀`: quadruples `(C, Q_C, φ^C, h₀)` with a)–c); margin: `τ₀^C` strictly orthogonal iff `β₀(s) ≠ 0` or char. `k(s) ≠ 2` | | — | not formalised | |
| 72.31 | 18 | NB: for strict orthogonal `τᵢ` (`βᵢ` inv.), c) ⇔ c′) « `(τᵢτ_{i+1})² = id` dans chaque fibre, i.e. `τᵢ` ne commute pas à `τ_{i+1}` » | | — | not formalised | `= id` is a lapsus for `≠` (his gloss in the same line, p. 3); both transcriptions. Not counted false. |
| 72.32 | 18 | b) ⇔ b′) irreducibility of `C_s` for all `s`; « suffisance claire, pour la nécessité il faut travailler un peu », margin « ? » | | `Folder72.irreducible_on_C_iff`, `Folder72.invariant_le_Vh_iff` | partial | Irreducible iff all `βᵢ ≠ 0` and `ρ ≠ 0`: b) ⇒ b′) fails when `ρ = 0`. His « ? » is justified; not counted false. Witness: `{4,4}` over `ℝ`, `β = (2, 2)`, `ρ = L₃(2, 2) = 0` with both `βᵢ` units. |
| 72.33 | 19 | A) `n` even: `O(f_V) ⊃ SO(f_V) × μ₂`, `SO ↪ Aut(C, Q_C)`, the action factors through `SO(f_V)` by `ψ(τᵢ) = −τᵢ^V` | | — | not formalised | Orthogonal group schemes. |
| 72.34 | 19 | Ex `n = 2`: `f_V` smooth iff `β₀`, `β₁` and `β₀ + β₁ − 4 = α₀ + α₁` inv. | | `Folder72Continuants.disc_V`, `Folder72Continuants.L_three` | partial | `δ(f_V) = β₀²β₁ρ`, `ρ = 8 − 2(β₀ + β₁)`; smoothness via the half-discriminant `β₀²β₁ρ̃` (by hand). |
| 72.35 | 19 | `SO(f_V) ≃ Aut(Q_C)`; the data = a conic bundle `Y` with the action of `τ₀^Y, τ₁^Y, τ₂^Y` | | — | not formalised | `SO₃ ≃ PGL₂` over a base. |
| 72.36 | 20 | 1) `τᵢ^C ≠ 1` on fibres; 2) `h₀, h₁, h₂` independent ⇔ no invariant divisor of degree 2 on the geometric fibres of `Y`, margin « c'est sans doute ce qui exclut le cas diédral »; 3) `ρ_f² ≠ id`, `ρ_s² ≠ id` | | — | not formalised | The translation 2) is his, without proof. |
| 72.37 | 22 | (1)–(2): automorphisms of `X` over `id_C` commuting with the `τᵢ` are `u = id + λπ ⊗ c̃` | | `Folder72.commute_iff` | partial | `commute_iff`: the endomorphisms commuting with the `τᵢ` are `c + tπ ⊗ c̃`. |
| 72.38 | 22 | (3)–(4): `u` orthogonal ⇔ `λ(λσ̃ρ̃ + σ) = 0`, i.e. `λσ̃(λρ̃ + 1) = 0` (`n` even), `λσ̃(λρ̃ + 2) = 0` (`n` odd) | | `Folder72Continuants.u_orthogonal_iff`, `Folder72Continuants.u_orthogonal_iff_even`, `Folder72Continuants.u_orthogonal_iff_odd`, `Folder72Continuants.fE_u` | proved | On points over any commutative ring, from `ψ(c̃) = −σπ` and `f(c̃) = −σ'ρ'` (GAP #434): `f(u_λx) = f(x) − λπ(x)²(σ + λσ'ρ')` (GAP #539). |
| 72.39 | 22 | (5): `u` a reflection ⇔ `λρ = −2` | | `Folder72.det_u` | partial | `det u_λ = 1 + ρλ`. |
| 72.40 | 22–23 | Proposition 1) `σ̃ = 0` ⇒ all such pseudo-reflections are orthogonal; 2) `σ̃` inv. ⇒ orthogonal iff `λρ̃ + 1 = 0` (`n` even), `λρ + 2 = 0` (`n` odd) | | `Folder72Continuants.u_orthogonal_of_sigma_eq_zero`, `Folder72Continuants.u_orthogonal_iff_even_of_isUnit`, `Folder72Continuants.u_orthogonal_iff_odd_of_isUnit` | proved | On points, `λ` a unit (`u ≠ id` on fibres) (GAP #539). « nulles » read with doubt at the end of 1). |
| 72.41 | 23 | a) `n` even: a `u ≠ id` on fibres exists iff `ρ̃` inv., then `u = id − π ⊗ c'` (6), the antipodism; b) `n` odd: iff `ρ̃` inv., `λ = −2/ρ` (7); c) `n` odd, `S` of characteristic `2`: for such a `u` to exist `ρ (= ρ′ = ρ̃)` must be nilpotent, and `ρ = 0` suffices; then every pseudo-reflection that is the identity on `V` and commutes with `G` is orthogonal; margin: the condition is `ρ′ = 0` when `S` is reduced | | `Folder72Continuants.u_orthogonal_iff_even_of_isUnit`, `Folder72Continuants.u_orthogonal_iff_odd_of_isUnit`, `Folder72Continuants.antipode_even`, `Folder72Continuants.antipode_odd` | partial | a), b): scalar step. c) is a heavily overwritten passage, read in the second transcription and, since the revision of 27 December 2026 on the facsimile, in ours (« nilpotent », « suffit que `ρ = ρ′` », the margin « `ρ′ = 0` » for `S` reduced); c) is not formalised. |
| 72.42 | 23 | Corollaire: `σ̃ρ̃` inv. (the page's `σ′ρ′`; `c ∉ Q_X` on every fibre) and `2` inv. on `S` if `n` odd ⇒ then and only then there is a unique `G`-automorphism, `≠ id` on every fibre, inducing the identity on `C` and preserving `Q_C`: the antipodism | | `Folder72Continuants.antipode_even`, `Folder72Continuants.antipode_odd` | partial | The scalar step, as in 72.72; the automorphisms of `X` over a base are not in Lean. Complete in both transcriptions. |
| 72.43 | 24 | NB: the antipodism is defined intrinsically as soon as `ρ̃` is invertible; it is the identity iff `n` odd and `S` of characteristic `2`, hence `≠ id` on every fibre iff `n` even or `2` inv. on `S` | | — | not formalised | |
| 72.44 | 24–25 | reconstruction of the bases from `s₀` (`⟨aᵢ, a'_{i+1}⟩ = 1`, `a₋₁ = s₀`); `F = ⋂_{i≥1} Hᵢ ⊄ H₀`, `⟨s, a'₀⟩ = 1` an affine line in `F` parallel to `Δ_c` | | `Folder72.mem_D0_iff`, `Folder72.mem_startPoints_iff` | partial | |
| 72.45 | 27 | invariance of a hermitian form under unitary pseudo-reflections (boxed): `cᵢ⟨aⱼ, a'ᵢ⟩ − μᵢφ(aⱼ, aᵢ) = 0`, `λᵢλ̄ᵢ = 1`; `dᵢ = cᵢ/μᵢ = φ(a_{i−1}, aᵢ)` | | — | not formalised | Hermitian forms not set up. |
| 72.46 | 27 | `d_{i+1} = β̄ᵢd̄ᵢ` and the alternating products `d₂ᵢ`, `d₂ᵢ₊₁`, `dₙ`; `f(a₁), f(a₂), …` | | — | not formalised | Line `d₃` has `d₀` for `d̄₀` (misprint). |
| 72.47 | 27 | `βᵢ ∈ k₀` ⇒ `μᵢ/μ₀ ∈ k₀` (`i` even), `μᵢ/μ̄₀ ∈ k₀` (`i` odd) | | — | not formalised | |
| 72.48 | 28 | rank 2: `Tr τ₀τ₁ = λ₀ + λ₁ + β`, `det = λ₀λ₁` | | — | not formalised | |
| 72.49 | 28 | `A(τ₀τ₁) = (Tr)²/det − 2` takes the values `−2, −1, 0, 1, α, α'` (« solutions réelles ») | | — | not formalised | The `2cos(2πk/p)`, `p = 2, 3, 4, 6, 5` (the reading). |
| 72.50 | 29 | `A(τ₀τ₁)` in terms of `θ₀, θ₁` | | — | not formalised | Partly struck. |
| 72.51 | 29 | boxed `βᵢ = ξᵢμᵢμ̄_{i+1}`; `c_{i+1} = N(μ_{i+1})ξᵢcᵢ` ⇒ `ξᵢ ∈ k`; `cₙ = N(μ₁⋯μₙ)ξ₀⋯ξ_{n−1}` | | — | not formalised | Indices of `N` in the right column shifted. |
| 72.52 | 32 | pseudo-spherical data `(V, f_V, (Lᵢ), a₀)` with a)–d) ↔ regular hyperpolyhedra with `β` invertible | | — | not formalised | |
| 72.53 | 32 | boxed: `φ(aᵢ, a_{i+1}) = −f(a_{i+1})` defines the bases `aᵢ` inductively; `a'ᵢ = −ψ(aᵢ)/f(aᵢ)` | | — | not formalised | |
| 72.54 | 33 | `φ(aᵢ, a_{i+1}) = −β₀⋯βᵢ`, `f(aᵢ) = β₀⋯β_{i−1}`; `φ²/f(aᵢ)f(a_{i+1}) = βᵢ = 4cos²θᵢ`; `αᵢ = βᵢ − 2 = 2cos 2θᵢ`, « l'invariant de `τᵢτ_{i+1}` » | | `Folder72Continuants.fV_invariant`, `Folder72Continuants.page35_corrected` | proved | |
| 72.55 | 33 | `τ₀ = ρ₀τ₁`, `τ₂ = τ₁ρ₁`, `τ₀τ₂ = ρ₀ρ₁ = σ`, `σ² = 1`, `τ₀² = id` | | — | not formalised | Words in the group; immediate. |
| 72.56 | 33 | « ?? Prop »: restriction `Hom^!(G₂, Aut X) → Hom^!(G₂⁺, Aut X)`, `φ ↦ φ∣G₂⁺`, bijective « (?) » | `X` of rank `N ≥ 1` | — | conjecture | Marked « ?? » and « (?) » by him. |
| 72.57 | 34 | « ? » `N = 2`: a unique conic invariant under `φ⁺`, invariant under `φ`; « peut-être faut-il … hyp. conique lisse » | | — | conjecture | |
| 72.58 | 35 | smoothness of the form on `L(a_{i−1}, aᵢ, a_{i+1})` ⇔ `α_{i−1} + αᵢ` inv.; on `L(a_{i−1}, aᵢ)` ⇔ `2 − α_{i−1}` inv. | `βᵢ` inv. | `Folder72Continuants.disc_V`, `Folder72Continuants.L_two`, `Folder72Continuants.L_three` | partial | Sub-forms of `f_V` for `n = 1, 2`, up to units; half-discriminants by hand. |
| 72.59 | 35 | if `βᵢ`, `2(α_{i−1} + αᵢ)`, `α_{i−1} − 2`, `αᵢ − 2` inv., `τᵢ` is recovered from `ρ_{i−1}, ρᵢ`: the reflection along `(V^{ρ_{i−1}} + V^{ρᵢ})^⊥ = L(a_{i−1}, aᵢ) ∩ L(aᵢ, a_{i+1})` | `n ≥ 2` | — | not formalised | |
| 72.60 | 35 | `βᵢ = αᵢ + 2 = 2(2cos²θᵢ + 1) = 4cos 2θᵢ` | | `Folder72Continuants.page35_fails`, `Folder72Continuants.page35_corrected` | corrected | False (`θ = 0`: `6 ≠ 4`); names swapped with p. 33, where `αᵢ = 2cos 2θᵢ` is right. Both transcriptions. |
| 72.61 | 37 | `𝒰_ρ = Spec 𝒪_S[T]_{(1+ρT)}` with `λ *_ρ λ' = λ + λ' + λλ'ρ` is a group scheme; `λ ↦ 1 + λρ`, `𝒰_ρ → 𝔾_m`, a homomorphism, an isomorphism iff `ρ` inv. | | `Folder72.U`, `Folder72.toUnitsEquiv`, `Folder72.U_zero`, `Folder72.forall_surjective_iff` | partial | On points over any commutative ring; the scheme and its smoothness not. |
| 72.62 | 37 | `ρ = L_{n+1}(μ₀, λ₀, …, μₙ) = ⟨π, π'⟩` | | `Folder72Continuants.ρ_eq_L`, `Folder72.ρ_one` | partial | For reflections `ρ = L_{n+1}(β₀, …, β_{n−1})` (`ρ_eq_L`); for general `μᵢ` only `n = 1` (`ρ_one`). The page's arguments mix letters. |
| 72.63 | 38 | `𝒰_ρ` acts faithfully on `E`, `E'` by `u_λ = id + λπ' ⊗ π` (transposed actions), fixing `π`, `π'`, the `τᵢ` | | `Folder72.u_mul`, `Folder72.u_comm`, `Folder72.det_u` | partial | On points. |
| 72.64 | 38 | Théorème: `𝒰_ρ → Aut(E, φ^E)`, `𝒰_ρ → Aut(X, φ^X)` (*) and `𝔾_m × 𝒰_ρ → Aut(E, φ^E)` (**) are isomorphisms | | `Folder72.commute_iff`, `Folder72.isUnit_iff`, `Folder72.centraliserEquiv` | partial | Linear form, on points, `E` free; the projective form and the group scheme not. No proof on the page. |
| 72.65 | 38–39 | `D₀** = D₀ ∖ {c, d}` is a `𝒰_ρ`-torsor, trivialised by `s₀` | | `Folder72.mem_startPoints_iff`, `Folder72.u_e0_injective`, `Folder72.u_u_e0` | partial | |
| 72.66 | 39 | canonical invariant `f` on `E` (`f(a₋₁) = 0`, `f(a₀) = 1`); `u_λ` orthogonal ⇔ `λ(σ + λσ̃ρ̃) = 0` (**) | « `μᵢ = 2` » | `Folder72Continuants.fE_τ`, `Folder72Continuants.fE_unique`, `Folder72Continuants.u_orthogonal_iff`, `Folder72Continuants.antipode_even`, `Folder72Continuants.antipode_odd` | proved | The canonical `f` of `E`: invariant under the `τᵢ` of `E` (`fE_τ`) and the only invariant quadratic form with `f(s₀) = 0`, `f(a₀) = 1` (`fE_unique`, any commutative ring; GAP #546); (**) is `u_orthogonal_iff` (GAP #539). `μᵢ = 2` (read with doubt) for `−2`. |
| 72.67 | 40 | 1) `n` even, `σ`, `ρ̃` inv.: the only invertible solution is `λ = −1/ρ̃`, the antipodism | | `Folder72Continuants.u_orthogonal_iff_even_of_isUnit`, `Folder72Continuants.antipode_even` | proved | On points, `λ` a unit (GAP #539). |
| 72.68 | 40 | equivalent: `𝒰_ρ` preserves `f^E`; preserves `Q_X`; `σ = 0`; and if `ρ̃ = 0`, d) a local section `≠ 1` preserving `f^E` | | — | not formalised | |
| 72.69 | 41 | β) `n` odd: `σ̃(2 + λρ) = 0`; `σ`, `ρ` inv. ⇒ a unique `u ≠ 1` respecting `f`: `id − (2/ρ)π' ⊗ π` | | `Folder72Continuants.u_orthogonal_iff_odd_of_isUnit`, `Folder72Continuants.antipode_odd` | proved | On points, `λ` a unit (GAP #539). Prose largely illegible. |
| 72.70 | 41 | equivalent: a) `2σ̃ = σ = 0` and `σ̃ρ = 0`; b) `𝒰_ρ` respects `f`; c) `Q_X`; d) if `ρ = 0` | | — | not formalised | Partly illegible. |
| 72.71 | 42 | Ex `n = 1`: `ρ = 4 − β = 2 − α`, `σ = 2`, `σ̃ = 1`; 1°) `ρ` inv.: a unique `u ≠ 1` respecting the conic, the antipodism; 2°) equivalent: `ρ = 0` and char. 2; `𝒰_ρ` respects `f`, `Q_X`; d) | | `Folder72Continuants.L_two`, `Folder72.ρ_one` | partial | |
| 72.72 | 42 | Proposition: 1) `σρ̃` inv. ⇒ a unique section of `𝒰_ρ`, everywhere `≠ 1`, respecting `f^E` (`Q_X`): the antipodism; 2) equivalent a) `σ = 0` and `σ̃ρ̃ = 0`; b) `𝒰_ρ` respects `f^E`; c) `Q_X`; d) (if `σ̃ρ̃ = 0`) a local section `≠ 1` respecting `f^E` | | `Folder72Continuants.antipode_even`, `Folder72Continuants.antipode_odd` | partial | Scalar step of 1); 2) not in Lean. |
| 72.73 | 44 | `f` characterised by invariance, `f(s₀) = 0`, `f(a₀) = 1`; `f(aᵢ) = (α₀ + 2)⋯(α_{i−1} + 2)`; the list of `φ(aᵢ, aⱼ)`, `φ(sⱼ, aᵢ)`; `f(sᵢ) = 0`, `φ(sᵢ, sⱼ) = −(α₀ + 2)⋯(α_{i−1} + 2)` (`i < j`) | | `Folder72Continuants.fV_invariant`, `Folder72Continuants.gramE` | partial | `gramE` is the Gram matrix of the page; the values `φ(sⱼ, ·)` are not stated in Lean. |
| 72.74 | 44 | `τᵢ` strictly orthogonal ⇔ `(α₀ + 2), …, (α_{i−1} + 2) ∈ k*`; all ⇔ `αᵢ + 2 ∈ k*` | | — | not formalised | Immediate (`cᵢ` a unit). |
| 72.75 | 45 | the matrix of `f` in `(aᵢ)_{−1≤i≤n}`; `δ(f) = −Fₙ(c₀, …, c_{n−1})` | | `Folder72Continuants.gramE`, `Folder72Continuants.disc_E` | proved | His `cᵢ` shifted by one (« attention au décalage »). |
| 72.76 | 45 | `Fₙ = 2c₀F_{n−1} − c₁²F_{n−2}`; `F₁ = 2c₀`, `F₂ = c₁(4c₀ − c₁)`, `F₃ = 2c₂(4c₀c₁ − c₀c₂ − c₁²)` | | `Folder72Continuants.Δ_succ_succ`, `Folder72Continuants.Δ_values` | proved | |
| 72.77 | 46 | a tridiagonal determinant: only `σ` with `σ(i) ∈ {i − 1, i, i + 1}` contribute, products of disjoint transpositions `(i, i+1)`; the formula in the symmetric case `c_{i,i+1} = −c_{i+1}`, `c_{ii} = 2cᵢ` | | `Folder72Continuants.det_tri` | partial | `det_tri` proves the recursion, not the expansion over permutations; the page's bounds float and omit `p = 0`. |
| 72.78 | 47 | the pairings `⟨aᵢ, a'ⱼ⟩` (`1`, `λⱼ − 1`, `−λⱼ + 1 + αⱼ`, `0`); `a'ⱼ` in the dual bases; `sⱼ = a₋₁ + ⋯ + a_{j−1}` | | `Folder72.box_self`, `Folder72.box_succ`, `Folder72.box_pred`, `Folder72.box_far` | partial | The same coordinates as p. 93. |
| 72.79 | 47 | `f(Σξᵢaᵢ) = Σ c_{i−1}ξᵢ² − Σ cᵢξᵢξ_{i+1}` | | `Folder72Continuants.gramE`, `Folder72Continuants.fE`, `Folder72Continuants.two_mul_fE` | partial | Taken as the definition of `gramE`; `fE` is the form as written, `two_mul_fE` shows that `gramE` is the matrix of its polar form (GAP #434). |
| 72.80 | 47 | the coordinates of `c'`: `ξₙ = 1`, `ξ_{n−1} = 2`, `ξ_{n−2} = −(α_{n−1} − 2)`, `ξ_{n−3} = −2(α_{n−1} + α_{n−2})`, `ξ_{n−4} = −4 − 2(α_{n−1} + 2α_{n−2} + α_{n−3}) + α_{n−1}α_{n−3}` (boxed) | reflections | `Folder72Continuants.ξ_eq_L`, `Folder72Continuants.L_two`, `Folder72Continuants.L_three`, `Folder72Continuants.L_four` | proved | |
| 72.81 | 47 | `π(c') = ρ ∈ ℤ[A]`, `c = c'/ρ`; `f(c') = σ` (his `σ` here), `2f(c') = −ξ₀ξ₋₁`, `ψ(c') = −ξ₀a*₋₁` | | `Folder72Continuants.ρ_eq_L`, `Folder72Continuants.psi_ct`, `Folder72Continuants.two_mul_fE_ct`, `Folder72Continuants.σ_eq_L`, `Folder72Continuants.fE_smul` | proved | Reflections (`λᵢ = −1`, as the page says). `ψ(c') = −ξ₀a*₋₁` is `psi_ct`, `2f(c') = −ξ₀ξ₋₁` is `two_mul_fE_ct` (`ξ₀ = σ_eq_L`, `ξ₋₁ = ρ`), `f(c) = σ/ρ²` follows from `fE_smul`; `ρ, σ ∈ ℤ[A]` are continuants (GAP #434). His `σ` here is `f(c')`, the `−σ'ρ'` of p. 52. |
| 72.82 | 48 | `Δ_{n+2}(0, 1, c₀, …)` = the determinant of order `n` | | `Folder72Continuants.disc_E` | proved | `= −Δₙ`; a blot may cover the sign. |
| 72.83 | 48 | boxed: `Δₙ(C₀, …) = 2C₀Δ_{n−1}(C₁, …) − C₁²Δ_{n−2}(C₂, …)` | | `Folder72Continuants.Δ_succ_succ` | proved | |
| 72.84 | 48 | `Δ'ₙ` (halved for `n` odd), `δₙ`, `δ'ₙ`; `Δ'ₙ = C_{n−1}Δ̄'ₙ`; `Δ₁, Δ₂, Δ₃`, `Δ'₃`, `Δ̄'₃` | | `Folder72Continuants.Δ_values`, `Folder72Continuants.L'`, `Folder72Continuants.two_mul_L'_odd` | partial | The halved determinants `Δ'ₙ`, `δ'ₙ` are not in Lean; the halves `L'` of the continuants are (GAP #434). |
| 72.85 | 48 | `Δₙ = Σ_p (−1)^p 2^{n−2p} Σ ∏_{J'} Cᵢ ∏_{J''} Cⱼ²` over `p` disjoint pairs; margin « Il n'y a pas de cancellation de termes » | | `Folder72Continuants.Δ_expand`, `Folder72Continuants.K_expand` | partial | The expansion is proved for every `n` over any commutative ring (GAP #434); the margin (the monomials are distinct) is not stated. |
| 72.86 | 48 | `δₙ(B₀, …) = B₀ⁿB₁ⁿ⁻¹⋯B_{n−1} L_{n−1}(B₁, …, B_{n−1})`, `L_{n−1} = Σ (−1)^p 2^{n−2p} Σ_{J} B_J` over sets without consecutive integers | | `Folder72Continuants.Δ_cprod`, `Folder72Continuants.L_expand` | proved | The expansion is `L_expand` (GAP #434). `L_{n−1}` here is the `Lₙ` of pp. 50–51 (leading term `2ⁿ`): index slip; the second transcription is unsure between them. |
| 72.87 | 49 | `L₁ = 2`, `L'₁ = 1`, `L₂ = 4 − B₁ = −(α₁ − 2)`, `L₃ = 8 − 2(B₁ + B₂)`, `L₄ = (α₁ − 2)(α₃ − 2) − 4(α₂ + 2)` | | `Folder72Continuants.L_one`, `Folder72Continuants.L_two`, `Folder72Continuants.L_three`, `Folder72Continuants.L_four` | proved | The term « `B₃B₄` » subtracted in `L₄` does not exist; the result keeps exactly `B₁B₃`. |
| 72.88 | 49 | NB: `L_{n−1}(B₁, …, B_{n−1}) = L_{n−1}(B_{n−1}, …, B₁)` | | `Folder72Continuants.L_symm` | proved | |
| 72.89 | 49 | bordered: `Δ_{n+1}(1, c₀, …) = 2Δₙ − c₀²Δ_{n−1} = δ_{n+1}(1, B₀, …) = B₀ⁿ⋯B_{n−1}L_{n+1}(B₀, …, B_{n−1})` | | `Folder72Continuants.Δ_bordered`, `Folder72Continuants.Δ_succ_succ` | proved | |
| 72.90 | 49 | `δ₂(1, B₀) = 4 − α₀²`, `δ'₃(1, B₀, B₁) = −B₀²B₁(α₀ + α₁)`, `δ₄(1, B₀, B₁, B₂) = B₀³B₁²B₂[(α₀ − 2)(α₂ − 2) − 4(α₁ + 2)]` | | `Folder72Continuants.Δ_bordered`, `Folder72Continuants.L_two`, `Folder72Continuants.L_three`, `Folder72Continuants.L_four` | proved | `δ'₃` is half of `δ₃`. |
| 72.91 | 50 | `δₙ = B Lₙ(B₁, …)`, `δ_{n+1}(1, B₀, …) = B L_{n+1}(B₀, …)`, and the primed forms | | `Folder72Continuants.Δ_cprod`, `Folder72Continuants.Δ_bordered`, `Folder72Continuants.L'` | partial | Primed forms not in Lean (`δ'ₙ` is not defined; `L'` is, GAP #434). |
| 72.92 | 50 | `L_{2m}(B₁, …, B_{2m−1}) ≡ B₁B₃⋯B_{2m−1} mod 2` | | `Folder72Continuants.L_even_mod_two` | proved | |
| 72.93 | 50 | `L'_{2m+1} ≡ (B₂B₄⋯B_{2m} + B₁B₃⋯B_{2m−1}) + Σ (B₁⋯B_{2i−1})(B_{2i+2}⋯B_{2m})` mod 2 | | `Folder72Continuants.L'_odd_mod_two` | proved | The `m + 1` sets of `m` non-consecutive indices of `[1, 2m]` (GAP #434). |
| 72.94 | 50 | `δ'_{2m} ≡` a square, `δ'_{2m+1}`, `δ_{2m+2}(1, …) ≡` a square mod 2 | | `Folder72Continuants.delta'_even_mod_two`, `Folder72Continuants.delta'_odd_bordered_mod_two`, `Folder72Continuants.delta'_odd_mod_two`, `Folder72Continuants.delta_even_bordered_mod_two`, `Folder72Continuants.Bf_even_mul` | proved | On the products `B · L'` of the top of the page (GAP #548). The first line `δ'_{2m+1}` has the arguments of `δ'_{2m+1}(1, B₀, …)`; in the line `δ'_{2m+1}(B₀, …, B_{2m})` the page writes `B_{2i+1}` for the `B_{2i+2}` of its line `L'_{2m+1}`. |
| 72.95 | 51 | `δₙ = B[2L_{n−1}(B₂, …) − B₁L_{n−2}(B₃, …)]` and boxed `Lₙ(B₁, …) = 2L_{n−1}(B₂, …) − B₁L_{n−2}(B₃, …)` | | `Folder72Continuants.L_succ_succ`, `Folder72Continuants.Δ_cprod` | proved | |
| 72.96 | 51 | `L'_{2m} = 4L'_{2m−1}(B₂, …) − B₁L_{2m−2}(B₃, …)`, `L'_{2m+1} = L_{2m}(B₂, …) − B₁L'_{2m−1}(B₃, …)` | | `Folder72Continuants.L'_even_rec`, `Folder72Continuants.L'_odd_rec` | proved | GAP #434. |
| 72.97 | 51 | `c̃`: `ξₙ = 1`, `ξ_{n−1} = 2`, `ξ_{i−1} = 2ξᵢ − βᵢξ_{i+1}`; `ξ_{n−2} = 4 − β_{n−1}`, `ξ_{n−3} = 8 − 2(β_{n−1} + β_{n−2})`; boxed `ξ_{n−i} = Lᵢ(β_{n−1}, …, β_{n−i+1})` | reflections | `Folder72Continuants.ξ_eq_L`, `Folder72.y_rec`, `Folder72Continuants.L_succ_succ'` | proved | In the coordinates of `Folder72.lean` (index `k` there is `ξ_{k−1}`). |
| 72.98 | 51 | `ρ = ξ₋₁ = π(c̃) = L_{n+1}(β_{n−1}, …, β₀) = L_{n+1}(β₀, …, β_{n−1})`; `σ = ξ₀ = −φ(c̃, a₋₁) = Lₙ(β₁, …, β_{n−1})` | reflections | `Folder72Continuants.ρ_eq_L`, `Folder72Continuants.σ_eq_L`, `Folder72Continuants.L_symm` | proved | |
| 72.99 | 52 | `δ_ε = Bσ`, `δ_V = Bρ`, `δ'_ε = Bσ'`, `δ'_V = Bρ'` | | `Folder72Continuants.disc_V`, `Folder72Continuants.disc_E` | proved | `δ(f_E) = −Bσ` (p. 45); p. 52 drops the minus sign that p. 45 writes (`δ(f) = −Fₙ`). Not a convention: the signed discriminant of a form of rank `n + 2` would carry `(−1)^{(n+2)(n+1)/2}`, which depends on `n` mod 4. A misprint (errata); what the folder uses, that `δ_ε` is a unit iff `Bσ` is, does not see the sign. Halves not in Lean. |
| 72.100 | 52 | `c' = 2c = c̃/ρ'` (`n` even), `2c̃/ρ` (`n` odd); `ψ(c̃) = −σπ`; `f(c̃) = −½σρ = −σ'ρ'`; `f(c') = −σ'/ρ'` | reflections | `Folder72Continuants.psi_ct`, `Folder72Continuants.fE_ct`, `Folder72Continuants.fE_c'`, `Folder72Continuants.two_mul_L'_odd`, `Folder72Continuants.L'_even` | proved | `f(c̃) = −σ'ρ'` over any commutative ring (the division by `2` done in `ℤ[β]`); `ρ = 2ρ'` for `n` even and `ρ' = ρ` for `n` odd give the two forms of `c'` (GAP #434). |
| 72.101 | 52 | `f_ε` smooth ⇔ `βᵢ` and `σ'` inv. (⇔, if 2 inv. or `n` even, `ψ(c̃) ≠ 0`); `f_V` smooth ⇔ `βᵢ` and `ρ'` inv. (⇔ `π(c̃) ≠ 0` …); birégulier ⇔ `βᵢ` and `f(c̃)` inv. | | `Folder72Continuants.disc_V`, `Folder72Continuants.disc_E` | partial | Smoothness through half-discriminants, not in Mathlib. « birégulier » read with doubt. |
| 72.102 | 53 | antipodism `a = −id + π ⊗ c'`, defined iff `ρ'` inv.; `⟨c', π⟩ = 2`, so `−a` a reflection except char. 2 with `n` odd; commutes with the `τᵢ`, fixes `c'`; `a(s₀) = c' − s₀ = s̃₀` | | `Folder72Continuants.antipode`, `Folder72Continuants.antipode_pi`, `Folder72Continuants.antipode_fixes`, `Folder72Continuants.antipode_s0`, `Folder72Continuants.antipode_sq`, `Folder72Continuants.antipode_comm`, `Folder72Continuants.antipode_det`, `Folder72Continuants.fE_antipode_even`, `Folder72Continuants.fE_antipode_odd` | partial | On points, `c' = κc̃` with `κρ = 2` (GAP #539): `⟨c', π⟩ = 2`, `a(c') = c'`, `a(s₀) = c' − s₀`, `a² = id`, `a` commutes with the `τᵢ` and preserves `f`, `det(−a) = −1`. « Defined iff `ρ'` inv. » (over a base) and the exception in characteristic `2` are not stated. |
| 72.103 | 53 | NB: fixed points of `a` in `E`: the line of `c'` (2 inv.), `V` (char. 2); in `P(E)`: `P(V) ∪ {c'}`; `s₀ ≠ s̃₀` | | `Folder72Continuants.antipode_fixed_iff_of_two`, `Folder72Continuants.antipode_fixed_iff_of_char_two` | partial | The fixed vectors in `E`, over a field (GAP #539); the fixed points in `P(E)` and `s₀ ≠ s̃₀` are not stated. |
| 72.104 | 53–54 | `g(λ, μ) = f(λs₀ + μc̃) = −σλμ − σ'ρ'μ²`; 1) `n` even: `= 0` iff `σ = 0`; `≠ 0` on fibres ⇔ `σ` inv. ⇔ `Q_X ∩ D₀` étale of degree 2 ⇔ `Q_X ⊅ D₀` ⇔ `ψ(c̃) ≠ 0`; margin: zeros `∥ (−ρ', 1)`, `s̃₀` | | `Folder72Continuants.fE_plane`, `Folder72Continuants.fE_plane_even` | partial | `g(λ, μ) = −σλμ − σ'ρ'μ²` (GAP #434) and, `n` even, `g = −σμ(λ + ρ'μ)`, whose zeros are `μ = 0` and the direction `(−ρ', 1)` of the margin (GAP #539); « `= 0` iff `σ = 0` » from it by hand; the étale cover is not formalised. |
| 72.105 | 54 | A) 2 inv.: the same with `ρ/2`, the second zero `a s₀`; B) char. 2: `g = σ'ρ'μ²`, `≡ 0` iff `σ'ρ' = 0`, `≠ 0` iff `σ'`, `ρ'` inv.; `D₀` tangent to `Q_X` | | `Folder72Continuants.fE_plane_odd` | partial | `n` odd: `g = −σ'μ(2λ + ρμ)`, so `g = −σ'ρ'μ²` in characteristic `2` (GAP #539); A) and « `D₀` tangent to `Q_X` » are not stated. The struck paragraph at the bottom is outside the count. |
| 72.106 | 56 | the determinant of the tridiagonal matrix (`−2` on the diagonal, `1`, `βᵢ`) is `L_{n+1}(β₀, …, β_{n−1}) = ρ` | | `Folder72Continuants.page56_fails`, `Folder72Continuants.det_pairing` | corrected | It is `(−1)^{n+1}ρ` (`n = 2`, `β = 0`: `−8 ≠ 8`). Both transcriptions. |
| 72.107 | 56 | `V → V' → V^∨`: `aᵢ ↦ (β₀⋯β_{i−1})a'ᵢ ↦ cᵢ(a*_{i−1} − 2a*ᵢ + βᵢa*_{i+1})`; the factor `β₀ⁿβ₁ⁿ⁻¹⋯β_{n−1}` | | `Folder72Continuants.disc_V` | partial | |
| 72.108 | 58 | the pairings `⟨aᵢ, a'ⱼ⟩` as a two-row graph; `V ≃ 𝒪ⁿ⁺¹ ≃ V'` | | `Folder72.box_self`, `Folder72.box_succ`, `Folder72.box_pred` | partial | Pencilled half-sheet. |
| 72.109 | 60 | `ρᵢⱼ = L_{j−i+2}(βᵢ, …, βⱼ) = L_{j−i+1}(βⱼ, …, βᵢ)`; `ρ = ρ_{0,n−1}`, `σ = ρ_{1,n−1}`, `σ' = ρ_{0,n−2}`, `γ = ρ_{1,n−2}`; `ρ_{i,i−1} = 2`, `ρ_{i,i−2} = 1` | | `Folder72Continuants.L_symm` | partial | `L_{j−i+1}` for `L_{j−i+2}` (index slip). |
| 72.110 | 60 | boxed `a*ᵢ = a'_{i+1} + 2a'_{i+2} + ⋯ + ρ_{i+1,n−1}a'_{n+1}`; `π = a*₋₁`, `a*₀ = −ψ(s₀)` | | `Folder72Continuants.L_succ_succ'` | partial | Checked by evaluation on the `aₖ` (the coefficient is `L_{k+1} − 2Lₖ + β L_{k−1} = 0`, by hand); two index slips in the lines of `a*₁`, `a'*₂`. |
| 72.111 | 60 | boxed `a'*ⱼ = a_{j−1} + 2a_{j−2} + ⋯`; `a'*_{n+1} = c̃ = aₙ + 2a_{n−1} + ⋯ + σa₀ + ρa₋₁`; boxed `⟨π, π'⟩ = ρ` | reflections | `Folder72Continuants.ξ_eq_L`, `Folder72Continuants.ρ_eq_L`, `Folder72Continuants.σ_eq_L` | proved | The coordinates of `c̃`. The boxed `a′*ⱼ` follows from the same lemma with top index `j` (`y` does not depend on `n`); identifying `vec j` with the dual basis vector `a′*ⱼ` is by hand. |
| 72.112 | 60 | `ψ(aᵢ) = −(β₀⋯β_{i−1})a'ᵢ`, `f(aᵢ)`, `f(a₋₁) = 0`, `φ(aᵢ, a_{i+1}) = −β₀⋯βᵢ`, `ψ'(π) = −σπ'`, `f(π) = −σ̃ρ̃` | | `Folder72Continuants.fV_invariant`, `Folder72Continuants.gramE` | partial | `f(π)` (= `f(c̃)`) not in Lean. |
| 72.113 | 62 | dual system: `ψ'(a'ⱼ) = −(β_{n−1}⋯βⱼ)aⱼ`, `f'(a'ⱼ) = β_{n−1}⋯βⱼ`, `f'(a'_{n+1}) = 0`, `ψ'(π') = −σ'π`, `f'(π') = −σ̃ρ̃`; `ψ'ψ(aᵢ) = βaᵢ`, `ψ'ψ(π) = σσ'π`, `ψ'ψ = β id + γπ' ⊗ π` | | — | not formalised | |
| 72.114 | 62 | boxed `σσ' = β + γρ` | | `Folder72Continuants.desnanot_jacobi` | proved | Every `n`, any commutative ring; it is also the identity used on p. 6. |
| 72.115 | 62 | `sᵢ`, `s'ᵢ`; boxed `⟨sᵢ, π'⟩ = 1`, `⟨π, s'ᵢ⟩ = 1`; `φ(t₀, sᵢ) = γ` (`i ≤ n`), `β + γ` (`i = n + 1`); `φ(π, sᵢ) = −σ`; `σt₀ + γπ` orthogonal to the `sᵢ` | | — | not formalised | The coefficients of `t₀` disagree between two lines (read with doubt). |
| 72.116 | 62 | the denominator of `ψ⁻¹` is `βσ`: `Θψ = βσ id`, `ψΘ = βσ id`, `Θ(π') = −βπ` | | — | not formalised | The primes of `Θ`, `Θ'` are crossed on the page. |
| 72.117 | 64 | `⟨sᵢ, s'ⱼ⟩ = 0` (`i < j`), `1` (`i = j`); `tᵢ = Θ(s'ᵢ)`, `⟨tᵢ, π⟩ = −β`, `tᵢ = τᵢt_{i+1}`; boxed `t_{n+1} = ⋯ + 0·a₀ − βa₋₁`; boxed `Θ(a'ⱼ) = −σ(β_{n−1}⋯βⱼ)aⱼ`; `tᵢ = t_{n+1} − σ[…]` | | — | not formalised | |
| 72.118 | 64 | NB: `tᵢ = 0` iff `σ = γ = 0` (and then `β = 0`); `β` inv. ⇒ `−tᵢ/β ∈ E` | | `Folder72Continuants.desnanot_jacobi` | partial | `σ = γ = 0 ⇒ β = 0` is `σσ' = β + γρ`. |
| 72.119 | 64 | `φ(t_{n+1}, sᵢ) = 0` (`i ≤ n`), `φ(t_{n+1}, aₙ) = βσ`; `f(t_{n+1}) = βσγ/2 = βσ̃γ̃` | | — | not formalised | |
| 72.120 | 66 | `σσ' − β = (2 − α₁)ρ` (a first case) and boxed `σσ' − β = L_{n−1}(β₁, …, β_{n−2})ρ` | | `Folder72Continuants.desnanot_jacobi` | proved | The exponent of `ρ` in the box is overwritten in our transcription; on the facsimile it is a « ? » (the second transcription reads `ρ^?`); `desnanot_jacobi` takes `ρ` to the power `1`, as the case `n = 2` of p. 68 and the box of p. 62 (72.114). The top of the page, box included, is crossed by two long pencil diagonals (facsimile, both transcriptions); kept in the count since the identity is that of p. 62, unstruck. |
| 72.121 | 66 | `ψ'ψ = β id + γσ̃' ⊗ σ̃`, `γ = L_{n−1}(β₁, …)` « ? »; `⟨t_{n+1}, π'⟩ = −β`; `u = s₀ + s₁`, `v = t_n + t_{n+1}`: `f(u) = −1`, `f(v) = βσ(2γ − σ)` | | — | not formalised | Values checked by hand (the reading). |
| 72.122 | 68 | Ex `n = 1`: `ρ = 4 − β`, `σ = σ' = 2`, `γ = 1`, `2βψ⁻¹ = 2ψ' + π ⊗ π`, `t₂ = a₁ − βa₋₁`, `f(t₂) = β` | | `Folder72Continuants.L_two`, `Folder72Continuants.desnanot_jacobi` | partial | |
| 72.123 | 68 | Ex `n = 2`: `ρ = −2(α₀ + α₁)`, `σ = 2 − α₁`, `σ' = 2 − α₀`, `Θ = (2 − α₁)ψ' + 2π ⊗ π`, `t₃ = 2a₂ + β₁a₁ + 0·a₀ − β₀β₁a₋₁`, `f(t₃) = (4 − α₁²)(2 + α₀)` | | `Folder72Continuants.L_two`, `Folder72Continuants.L_three`, `Folder72Continuants.desnanot_jacobi` | partial | |
| 72.124 | 70 | `ρ` inv.: `E ≃ V ⊕ Δ₀`, `p_λ(x) = x/λ − c`; boxed `−ρs̃₀ = σa₀ + ρ'_{n−1,2}a₁ + ⋯ + 2a_{n−1} + aₙ` | | `Folder72Continuants.ξ_eq_L` | partial | `−ρs̃₀ = c̃ − ρs₀`, whose coordinates are `ξ_eq_L`. |
| 72.125 | 70 | `ũ = s̃₀ + ½a₀`; `t̃ᵢ`; boxed `−(ρβ/σ)t̃_{n+1} = σ'a'*_{n+1} − ρa'*ₙ` | | — | not formalised | The least sure page: overwritten signs, `p_{−β}` written `p_β`, the coefficient of `a_{n−1}` does not follow its own computation. Not counted false. |
| 72.126 | 72 | `aᵢ^∨` in the dual basis (`λᵢ` general); `(*)` `s̃₀ = −(1/ρ)(ξ₀a₀ + ⋯ + ξₙaₙ)`, `ξᵢ = L_{n−i}(β_{n−1}, …, β_{i+1})`, `ξ₀ = σ` | reflections | `Folder72Continuants.ξ_eq_L`, `Folder72Continuants.σ_eq_L` | proved | |
| 72.127 | 72 | C) invariant forms: a locally free module of rank 1; normalised by `f_V(a₀) = 1`: `f_V(aᵢ)`, `φ` | | `Folder72Continuants.fV_invariant` | partial | Rank 1 not in Lean. |
| 72.128 | 73 | A) reformulation when `ρ` is invertible: 1°) pseudo-reflections, 2°) `V = ⊕Lᵢ`, `⋂Hᵢ = 0`, 3°) « `Lᵢ ⊂ H_{i+1}` » | | — | not formalised | 3°) is `Lᵢ ⊄ H_{i+1}` (condition 4) of p. 14): misprint. |
| 72.129 | 73 | B) `s̃₀` a basis of `D₀ = ⋂_{i≥1} Hᵢ`; boxed `⟨s̃₀, a'₀⟩ = 1` fixes `a₀`, then `aᵢ`, `a'ᵢ` | | `Folder72.mem_D0_iff` | partial | |
| 72.130 | 74 | `δ(f_V) = Bρω_V^{⊗−2}`; `f` smooth iff the `βᵢ` are inv. (`ρ` inv.) | | `Folder72Continuants.disc_V` | proved | |
| 72.131 | 74 | `λ = f_V(s̃₀) = σ'ρ'/ρ² = σ'/4ρ'` (`n` even), `σ'/ρ'` (`n` odd); the circumscribed sphere `f_V − λ = 0`, smooth if `βᵢ`, `σ'` inv. | | `Folder72Continuants.circumsphere`, `Folder72Continuants.cube_check` | partial | Scalar step; for the cube `λ = 3/4` (the reading's check). |
| 72.132 | 74 | (D) `(V, f_V, φ^V)` with orthogonal reflections, 2°), 3°), `f∣L₀ ≠ 0`, comes from the situation above: choose `a₀` with `f_V(a₀) = 1` | | — | not formalised | |
| 72.133 | 75 | the indeterminacy: a principal `μ₂`-cover; `s₀` given by `(*)`; « Rien n'empêche … que `f_V(s₀) = 0` » | | — | not formalised | |
| 72.134 | 75 | (E) `φ^C : G → Aut(C, Q_C)` with 1)–3): for « `n ≠ 2` » it comes locally from `(V, f_V, (τᵢ^V))` as in (D), `V` mod `⊗ L`, `f_V` mod a unit; margin: for `n = 1` a reflection of `P(V)` does not come from one of `V` | | — | not formalised | « `n ≠ 2` » where the restriction is `n ≥ 2` (the reading). |
| 72.135 | 76 | non-degenerate realisations with centre at finite distance ≃ triples `(C, Q_C, φ^C)` with 1°)–3°); NB `n ≠ 2`; for `n = 2`, `Q_C` deduced canonically | | — | not formalised | Announced without proof. |
| 72.136 | 77 | `f_V(s̃₀) = −σ'ρ'/ρ² + σ/ρ = ¼σ'/ρ'` (`n` even), `σ'/ρ'` (`n` odd) | | `Folder72Continuants.circumsphere` | partial | From `ρσ = 2ρ'σ'`; the values `f(c)`, `φ(s₀, c)` are not in Lean. |
| 72.137 | 77 | `s'₀ = −ρs̃₀`, boxed `f_V(s'₀) = ρ'σ'`; `φ_V(s̃₀, aᵢ) = −1, 0, …`; `φ_V(s'₀, aᵢ) = ρ, 0, …`; `s'ᵢ = s'₀ − ρ(a₀ + ⋯ + a_{i−1})` | | — | not formalised | |
| 72.138 | 77 | `f_V(s'₀ + s'₁) = 4ρ'σ' − ρ² = 4ρ'(σ' − ρ')` (`n` even), `ρ'(4σ' − ρ')` (`n` odd) | | `Folder72Continuants.midsphere_even`, `Folder72Continuants.midsphere_odd` | partial | Scalar step. |
| 72.139 | 77 | the homothety from the circumsphere to the sphere through the `s'₀ + s'₁`: `λ = 2√(1 − ρ'/σ')` (`n` even), `2√(1 − ρ'/4σ')` (`n` odd) | | `Folder72Continuants.midsphere_even`, `Folder72Continuants.midsphere_odd` | partial | The midsphere interpretation is the reading's. |
| 72.140 | 79 | Théorème: `Z` invariant ⇔ `Z ∈ {∅, X, {c}, C}` or `∃ i ≤ n − 1`, `βᵢ = 0`, `Z = Z'ᵢ` or `Z = Z*ᵢ` | field | `Folder72.invariant_iff` | proved | Vector form, any `μᵢ`, characteristic 2 included; his proof (pp. 81–82) followed. |
| 72.141 | 79 | margin: `βᵢ = 0 ⇔ Zᵢ ⊂ Z'ᵢ` (codim 1) | | `Folder72.Zs_le_Zp_iff` | proved | |
| 72.142 | 79 | the two chains `Z*ₙ ⊂ ⋯ ⊂ Z*₋₁ = C`, `Z'ₙ ⊂ ⋯ ⊂ Z'₋₁ = X` (« sans hyp. sur aucun des `βᵢ` »), all inclusions strict of codim 1 | | `Folder72.Zpm_eq_sup`, `Folder72.Zsm_eq_sup`, `Folder72.Zpm_lt`, `Folder72.Zsm_lt`, `Folder72.Zpm_top`, `Folder72.Zsm_top`, `Folder72.finrank_Zpm`, `Folder72.finrank_Zsm` | proved | Each step strict and adding one line, over any nonzero commutative ring; dimensions over a field (GAP #550; `Zpm j = Z'_{j−1}`, `Zsm j = Z*_{j−1}`). The NB above writes `Z₋₁ = X`, `Z'₋₁ = C` against the chain (`Z*₋₁ = C`, `Z'₋₁ = X`). |
| 72.143 | 79–80 | in each dimension `0 ≤ d ≤ n` exactly two of the spaces, `Z'_{n−d}` and `Z*_{n−d−1}`, equal iff `μᵢ = 0` and `βᵢ = β_{i−1} = 0` (`i = n − d`, one condition dropping at the ends); margin: `ρ ≠ 0` ⇒ all distinct | | `Folder72.Zpm_succ_eq_Zsm_iff`, `Folder72.Zpm_succ_ne_Zsm_of_ρ`, `Folder72.Zl_injective_iff`, `Folder72.Zl_injective_of_ρ` | proved | Any commutative ring for the coincidence; the margin (`ρ ≠ 0` ⇒ all distinct) over a field (GAP #550). |
| 72.144 | 80 | Cor (b): at most `2(n + 2)` invariant subspaces; exactly `2(n + 2)` iff all `βᵢ = 0` and all `μᵢ ≠ 0` | | `Folder72.ncard_invariant_le`, `Folder72.ncard_invariant_eq_iff`, `Folder72.invariant_iff` | proved | From the theorem of p. 79 and 72.143 (GAP #550). |
| 72.145 | 80 | Cor (c): always `∅, X, {c}, C`; only these if all `βᵢ ≠ 0` | | `Folder72.invariant_iff_of_ne_zero` | proved | |
| 72.146 | 80 | Cor (c), continued: « Il faut et s. » `βᵢ ≠ 0` (`0 < i < n − 1`), `β₀ = 0 ⇒ μ₀ = 0`, `β_{n−1} = 0 ⇒ μₙ = 0`; for reflections, `β ≠ 0` (char. `≠ 2`), `βᵢ ≠ 0` for `0 < i < n − 1` (char. 2) | | `Folder72Continuants.page80c_fails` | refuted | Fails for `n = 2` under either reading of the bound (`<` or `≤`): over `𝔽₂`, `β = (1, 0)`, `Z'₁ = H₀ ∩ H₁` is a fifth invariant subspace. Right for `n = 1`; for `n ≥ 2` the theorem gives « all `βᵢ ≠ 0` » (by hand). The conjunct `β₀ = 0 ⇒ μ₀ = 0`, vacuous for `β₀ = 1`, is left out of the Lean statement. Why the page fails: under `β₀ = μ₀ = 0` (resp. `β_{n−1} = μₙ = 0`) it accounts for `Z′₀ = C` (resp. `Z*_{n−1} = {c}`) and forgets `Z*₀` (resp. `Z′_{n−1}`), still invariant and new once `n ≥ 2`. The first clause (72.145) is not struck. Both transcriptions. |
| 72.147 | 80 | d) the stable subspaces of `C` other than `C`, `∅` ↔ the `i` with `βᵢ = 0`, `Z*ᵢ`; margin « si `c ∉ C` i.e. `ρ ≠ 0` »; « Ces sous-[espaces] forment un drapeau » (p. 82) | field | `Folder72.invariant_le_Vh_iff`, `Folder72.invariant_le_Vh_iff_of_ne_zero` | proved | With the margin's `ρ ≠ 0`: `invariant_le_Vh_iff` also lists the `Z′ᵢ ⊂ C`, which drop out because `c̃ ∈ Z′ᵢ ∖ C` when `ρ ≠ 0` (by hand). The first d), struck, is outside the count. |
| 72.148 | 81 | `Zᵢ ⊂ Z ⊂ Z'ᵢ`; `Zᵢ ⊂ Z'ᵢ` « équivaut aussi à `h_{i+1} ∉ Hᵢ` i.e. `βᵢ = 0` » | | `Folder72.page81_fails`, `Folder72.Zs_le_Zp_iff` | corrected | The `∉` form refuted (`page81_fails`: `n = 1`, `μ = β = 0` over `ℚ`); `∈`, not `∉` (`βᵢ = ⟨a_{i+1}, a'ᵢ⟩`, `F_e_succ_succ`); the margin of p. 79 is right. Both transcriptions. |
| 72.149 | 81 | margin: for fixed `i`, equivalent a) `Zᵢ ⊂ Z'ᵢ`; b) `Zᵢ` invariant; c) `Z'ᵢ` invariant; d) `βᵢ = 0` | field | `Folder72.Zs_le_Zp_iff`, `Folder72.Zs_invariant_iff`, `Folder72.Zp_invariant_iff`, `Folder72.Zp_invariant`, `Folder72.Zs_invariant` | proved | a) ⇔ d), b) ⇔ d), c) ⇔ d) for `i < n`, over any commutative ring (GAP #543). |
| 72.150 | 81 | Remarque (`n ≥ 2`): no invariant hyperplane of `C` ⇔ `β₀ ≠ 0` and not (`β₁ = 0` and `μ₁μ₀ − β₀ = 0`) (if `β₀` or `μ₀ ≠ 0`) | | `Folder72.no_invariant_hyperplane_iff`, `Folder72.no_invariant_hyperplane_iff'`, `Folder72.Zp_one_le_Vh_iff` | proved | Over a field (GAP #550). With `β₁ = 0`, `H₀ ∩ H₁ ⊂ C` iff `μ₁μ₀ − β₀ = 0` without the proviso « si `β₀` ou `μ₀ ≠ 0` » (`Zp_one_le_Vh_iff`, any commutative ring). |
| 72.151 | 82 | e) `G` acts irreducibly on `C` ⇔ `ρ` and the `βᵢ` are `≠ 0`, i.e. `φ_V` non-degenerate (`f_V` smooth, `2` inv., if `n` even) | field | `Folder72.irreducible_on_C_iff` | proved | The facsimile and the second transcription have « `ρ` et les `βᵢ` » and the label e); ours, which read « c) … tous les `βᵢ` », is corrected (revision of 27 December 2026). `irreducible_on_C_iff` reads « `n = 0` or `ρ ≠ 0` »; the folder has `n ≥ 1` (p. 2), so nothing changes. The « i.e. » clause (`φ_V` non-degenerate) is `disc_V` by hand, for reflections only. Its inner parenthesis attaches « car. `≠ 2` » to `n` impair in both transcriptions; for `φ_V` it is `n` even (`V` of odd rank `n + 1`, where `φ_V` is alternating in characteristic `2`); the row gives the corrected parity (errata, misprint). |
| 72.152 | 82 | Dém.: `Z` invariant by `τᵢ` ⇔ `hᵢ ∈ Z` or `Z ⊂ Hᵢ`; `Z ⊂ Hᵢ ⇒ Z ⊂ H_{i−1}`; `hⱼ ∈ Z ⇒ h_{j+1} ∈ Z`; cases a), a′), b) | field | `Folder72.invariant_iff`, `Folder72.stable_iff_of_field` | proved | |
| 72.153 | 84 | a realisation of a regular `n`-carte: `φ_X : G → Aut X`, a flag with `τᵢXⱼ = Xⱼ` (`i ≠ j`), the `τᵢ` reflections; `R → Drapeaux(X)` | | — | not formalised | |
| 72.154 | 84–85, 87 | Prop. (A, p. 87): over a field, equivalent a), a′), b), c), d), e), e′), f) (α, α′, β, δ) | field | `Folder72.condA_iff_condB`, `Folder72.pinned_classification` | partial | c) ⇔ e) ⇔ f) in vector form is the theorem of p. 96; b), d) (faces) and the projective form not. |
| 72.155 | 85 | NB (5): `τⱼsᵢ = sᵢ` for `j > i` | | `Folder72.ps_sv_of_lt` | proved | From the commutations (7) and `τⱼs₀ = s₀` (8), by induction (GAP #540). |
| 72.156 | 85 | Cor. (F): `Xᵢ = Lin(s₀, …, sᵢ)` (`0 ≤ i ≤ n + 1`); proof by induction | | `Folder72.condA_iff_condB` | partial | Our transcription « Reste à prouver que `s_{i+1} ∈ Xᵢ` », the second « Il faut prouver qu'on ne peut avoir `s_{i+1} ∈ Xᵢ` »: the second is the argument. |
| 72.157 | 86 | the lattice: `c = ⋀Hᵢ`, `C = ⋁hᵢ`, `d`, `D`, `Xᵢ = Xₙ ∧ Z_{i+1} = X₀ ∨ Y_{i−1}`, `X'ᵢ`, `X''ᵢ`; the duality `hᵢ ↔ Hᵢ`, `c ↔ C`, `d ↔ D` | | — | not formalised | Without sentences. |
| 72.158 | 87 | B) a flag exists locally iff α), α′), β) | | `Folder72.exists_condB'_iff`, `Folder72.exists_condA_iff` | partial | Over a local ring, vector form. |
| 72.159 | 87 | C) `(Xᵢ) ↦ s₀` a bijection `Dr(τ_*) → ` sections of `D₀**`; `(X_*) ↦ X_{i₀}` onto `D_{i₀}**`; margin: `Xᵢ = Xⱼ ∧ Hⱼ ∧ ⋯`, `Xⱼ = Xᵢ ∨ hᵢ ∨ ⋯` | | `Folder72.mem_startPoints_iff` | partial | |
| 72.160 | 88 | D) `g → Aut(D₀, (c)·(d))` an isomorphism; `D₀**` a `g`-torsor; margin: `g` smooth commutative of relative dimension 1, fibres `𝔾_m` (`c ≠ d`), `𝔾_a` (`c = d`) | | `Folder72.centraliserEquiv`, `Folder72.toUnitsEquiv`, `Folder72.U_zero` | partial | The same group as `𝒰_ρ` (the reading); on points. |
| 72.161 | 88 | Scholie: `(τ_*, X_*)` a rigidification; the category of non-degenerate `(τ_*)` ≃ `(τ_*, X_*)` with a `g`-torsor; centre at finite distance: × invertible modules | | — | not formalised | |
| 72.162 | 88–90 | E) for a regular quasi-polyhedron `Π`: changing `r` conjugates the system; `Aut(X, φ_G) ≃ Aut(D₀, (c)·(d))`; equivalence with pairs (realisation, torsor); `c = d`: translations | | — | not formalised | |
| 72.163 | 91 | universal coordinates: `ℰ = ⊕ksᵢ → 𝒪_S`; `a'ᵢ` triangular in the `s'ₖ`; boxed `aᵢ = s_{i+1} − sᵢ`; `λ_{i,i+2} = ⋯ = λ_{i,n+1}` (`1 + αᵢ`), `λ_{i,i+1} = λᵢ` | | `Folder72.pinned_classification`, `Folder72.model_condB`, `Folder72.boxForm` | partial | `1 + αᵢ` read on the facsimile (#35). The page « 92 », struck, is outside the count. |
| 72.164 | 93 | boxed: `τᵢ = id + a'ᵢ ⊗ aᵢ`, `aᵢ = s_{i+1} − sᵢ`, `a'ᵢ = s'ᵢ + λᵢs'_{i+1} + (1 + αᵢ)(s'_{i+2} + ⋯ + s'_{n+1})`, `a'ₙ = s'ₙ + λₙs'_{n+1}` | | `Folder72.boxForm`, `Folder72.boxVec`, `Folder72.box_self`, `Folder72.box_succ`, `Folder72.box_pred`, `Folder72.box_far`, `Folder72.box_start` | proved | |
| 72.165 | 93 | `τᵢ² = 1` ⇔ `⟨aᵢ, a'ᵢ⟩ = −2` ⇔ `λᵢ = −1` (boxed) | | `Folder72.τ_sq_eq_one_iff` | proved | In the coordinate model, over any commutative ring (GAP #540). |
| 72.166 | 93 | `τᵢτ_{i+1} = id + a'ᵢ ⊗ aᵢ + a'_{i+1} ⊗ a_{i+1} + ⟨a_{i+1}, a'ᵢ⟩a'_{i+1} ⊗ aᵢ`, underbrace « `αᵢ − λᵢ` »; the `2 × 2` matrix with `1 + αᵢ − λᵢ` | | `Folder72.box_matrix`, `Folder72.box_ne_underbrace`, `Folder72.box_alt_reading` | corrected | The underbrace is off by one (`1 + αᵢ − λᵢ`, as the matrix); with the coefficient read `αᵢ` alone the box and the matrix would disagree (`box_alt_reading`). |
| 72.167 | 94 | Lemme a): `rk ℰ ≥ 3`: every pseudo-reflection of `P(ℰ)` comes from a unique one of `ℰ`, proper if it is; b) centre in `C = P(V)`: identity on `ℰ/V`; the action on `X ∖ C` is that on `π⁻¹(1)` | | — | not formalised | No proof on the page; the programme « Dégager » that follows is outside the count. |
| 72.168 | 96 | Théorème 1°): (5) `sᵢ ∈ ℰᵢ`; (6) `sᵢ ≡ λ_{i−1}a_{i−1}` mod `ℰ_{i−1}` if `a'ᵢ∣ℰ_{i−1} = 0` | | `Folder72.sv_eq_sum`, `Folder72.d_eq_ν` | proved | His proof (p. 97). |
| 72.169 | 96 | 2°) (A) [(7), (8), (9)] ⇔ (B) [(10), (11), (12), (13) `λₙ ∈ k*`] | `k` a ring | `Folder72.condAs_iff_condBs`, `Folder72.condA_iff_condB`, `Folder72.not_condAw_imp` | proved | In the strict sense of « libre »: p. 98 passes from « `s_{n+1}` libre mod `ℰₙ` » to « `aₙ` libre mod `ℰₙ` » and `λₙ ∈ k*`, which holds only in that sense, and p. 103 corrects « libre » to « strictement libre »; any module; with bases for `ℰ` free of rank `n + 2`; the weak sense fails (`not_condAw_imp`). His induction (pp. 98–99) followed. |
| 72.170 | 96 | 3°) (14) `ℰᵢ = k(s₀, …, s_{i−1})`, (15) `τⱼℰᵢ = ℰᵢ` (`j ≠ i`), (16) `τᵢℰᵢ ≠ ℰᵢ` (`k ≠ 0`) | | `Folder72.Ef_eq_span_sv`, `Folder72.sv_mem_Ef`, `Folder72.map_ps_Ef_of_lt`, `Folder72.map_ps_Ef_of_gt`, `Folder72.map_ps_Ef_le_of_gt`, `Folder72.map_ps_Ef_self_ne` | proved | (14): `k(s₀, …, sᵢ)` (index slip; p. 98 has it right). (15) for `j < i` with `τⱼ` invertible, as the theorem's pseudo-reflections are (`μⱼ = −1` gives `τⱼaⱼ = 0`); without it only `τⱼℰᵢ ⊂ ℰᵢ` (`map_ps_Ef_le_of_gt`). Under (B′), any commutative ring (GAP #551). |
| 72.171 | 97 | Corollaire: (A′) [(15), (15′)] ⇔ (B′) [(17), (18), (19)], implying (14) | | `Folder72.condA'_iff_condB'`, `Folder72.Ef_eq_span_sv`, `Folder72.condB_iff_condB'`, `Folder72.condB'_iff_of_basis` | proved | (15′) « libre » read as a basis, as in (Ā) (GAP #551). Number (15) used twice on the page. |
| 72.172 | 97–99 | Dém. of 2°): (A″) ⇔ (B″) by induction on `n`, « cqfd » | | `Folder72.condA_iff_condB` | proved | |
| 72.173 | 100 | 3°): proofs of (15), (16) (`τᵢℰᵢ = ℰ_{i−1} + kaᵢ`) | | `Folder72.map_ps_Ef_of_lt`, `Folder72.map_ps_Ef_of_gt`, `Folder72.map_ps_Ef_self_ne`, `Folder72.map_ps_Ef_succ_self`, `Folder72.map_ps_Ef_zero` | proved | The term in `a_{i−1}` is omitted: `τᵢℰᵢ = ℰ_{i−1} + k τᵢa_{i−1}` (`map_ps_Ef_succ_self`), not `ℰ_{i−1} + kaᵢ`; the conclusion is the same (GAP #551). |
| 72.174 | 100 | Corollaire 2: (21) `Hᵢ = ℰ^{τᵢ} = Ker a'ᵢ`, `hᵢ = Im(τᵢ − id) = kaᵢ`; (22) `ℰᵢ ⊂ Hⱼ` (`i < j`); (23) `ℰᵢ ∩ Hᵢ = ℰ_{i−1}`; (25) `⟨aᵢ, a'_{i+1}⟩ ∈ k*`; (25′) `hᵢ ⊄ H_{i+1}` | | `Folder72.ker_ps_sub_one`, `Folder72.range_ps_sub_one`, `Folder72.Ef_le_ker`, `Folder72.Ef_inf_ker_succ`, `Folder72.Ef_zero_inf_ker`, `Folder72.isUnit_pair`, `Folder72.pair_zero`, `Folder72.span_av_not_le_ker` | proved | (21)–(23) (GAP #551), (25) (`isUnit_pair`, under (B′) `isUnit_pair'`) and (25′) (GAP #553), any commutative ring. |
| 72.175 | 100–101 | (24) `τᵢτ_{i+1} ≠ τ_{i+1}τᵢ` even modulo `k*` (`k ≠ 0`); the commutator; the surjectivity of `(a'ᵢ, a'_{i+1})` by the triangular matrix on `ka_{i−1} ⊕ kaᵢ` | | `Folder72.pair_surjective`, `Folder72.pair_det`, `Folder72.surjective_of_triangular` | partial | The surjectivity is in Lean; the commutator formula lacks the `(1 − r)` term, and « `∈ k*` » is marked under `βᵢ`, not assumed (the reading). |
| 72.176 | 102 | Remarque: `ℰ` locally free of rank `n + 2`: (Ā) ⇔ (B̄) with (9′) `(sᵢ)` a basis, (12′) `(aᵢ)_{−1≤i≤n}` a basis; ⇔ (A), (B), (26) `ℰ_{n+1} = ℰ`; same for the corollary | | `Folder72.condA_iff_condB`, `Folder72.free_of_condA` | partial | For `ℰ` free (over a local ring the same); not for a locally free non-free module. |
| 72.177 | 102–103 | Proposition: `ℰ` loc. free of rank `n + 2`, pseudo-reflections `zᵢ`: an `s₀` satisfying (Ā), (B̄) exists locally iff a) `(aᵢ)` strictly free, a′) `(a'ᵢ)` strictly free, b) `⟨aᵢ, a'ⱼ⟩ = 0` (`i < j`, `j ≠ i + 1`), c) `⟨aᵢ, a'_{i+1}⟩ ∈ k*` | local ring | `Folder72.exists_condB'_iff`, `Folder72.exists_condA_iff`, `Folder72.exists_condB'_of_strict`, `Folder72.exists_completion` | proved | « localement » read as over a local ring. |
| 72.178 | 103–105 | Dém.: necessity of a′) by the triangular matrix of diagonal `c₋₁, …, cₙ`, `Δ = λₙcₙ ∈ k*`; sufficiency: `F` of rank 2, the lines `D` and `Δ = Ker(F → L)`, « il en existe toujours localement, ok » | | `Folder72.exists_condB'_iff`, `Folder72.condB'_iff_of_basis` | proved | |
| 72.179 | 107 | `f_V` smooth and `2` inv. ⇔ `δ(f_V) = (β₀ⁿ⋯β_{n−1})ρ` and `2` inv.; margin: `f∣𝒪(a₁, …, aₙ)` smooth needed | | `Folder72Continuants.disc_V` | partial | The margin's « `σ = βₙ` » is a slip of letters. |
| 72.180 | 107 | the orthogonal of `𝒪(a₁, …, aₙ)` = that of `a'₁, …, a'ₙ`; `s̃₀ = −(1/ρ)Σξᵢaᵢ`, `ξᵢ = L_{n−i}(β_{i+1}, …) = ρ_{i+1,n−1}`, `ξ₀ = σ`; `f_V(s̃₀) = σ̃ρ̃/ρ²`, `∂(f_V(s̃₀)) = ∂(ρ̃σ̃)` | | `Folder72Continuants.ξ_eq_L`, `Folder72Continuants.circumsphere` | partial | `ξ₀ = Lₙ(β₁, …, βₙ)` for `β_{n−1}` (slip). |
| 72.181 | 108 | `w_*(f_{V_{n+1}}(β₀, …)) = [1 + ∂(ρ̃_{0,n−1}ρ̃_{1,n−1})] w_*(f_{V_n}(β₁, …))`, iterated if all `ρ̃_{i,n−1}` inv. | `2`, `βᵢ`, `δ` inv. | `Folder72Continuants.page109_counterexample`, `Folder72Continuants.page110_diagonal` | partial | False as written: the induced form is `β₀ · f_{V_n}(β₁, …)`, the factor `β₀` is dropped (same counterexample as 72.183). Stiefel-Whitney classes are not in Mathlib; the arithmetic is in Lean. Lean: evidence against, not a partial proof. |
| 72.182 | 108 | `n = 1`: `a₀^⊥ = k(βa₀ + 2a₁)`, `f(βa₀ + 2a₁) = β(4 − β)`, `w_*(f_V(β)) = 1 + ∂(β(4 − β))` | | `Folder72Continuants.page108` | partial | The diagonalisation `⟨1, β(4 − β)⟩` is proved; the step to `w_*` (product formula for diagonal forms) by hand. Right. |
| 72.183 | 109 | `w_*(f_V) = ∏_{i≤n−2}(1 + ∂(ρ̃_{i,n−1}ρ̃_{i+1,n−1}))(1 + ∂(β_{n−1}(4 − β_{n−1})))` = `∏(1 + ηᵢ + η_{i+1})` | `ρ̃_{i,n−1}`, `βᵢ` inv. | `Folder72Continuants.page109_counterexample`, `Folder72Continuants.page110_diagonal` | partial | False as written (the reading): `n = 2`, `β = (−1, 1)` over `ℝ`, the formula gives `1`, but `f_V ≃ ⟨1, −1, −4⟩`, `w₂ = ∂(−1)² ≠ 0`. Lean checks the arithmetic (`ρ̃ = 4`, `σ̃ = 3`, `β₁ = 1`, `f_V(a₁) = −1`, the diagonal form); the step to `w₂` is by hand, by the product formula for diagonal forms (A. Delzant, C. R. Acad. Sci. Paris 255 (1962), 1366–1368). Lean: evidence against, not a partial proof. Both transcriptions. |
| 72.184 | 109 | margin NB: `w_{n+1}(f_V) = 0` | | — | not formalised | Right: `f_V(a₀) = 1` splits off `⟨1⟩` (by hand). |
| 72.185 | 109 | `w_*(f_E) = (1 + ε + η₀ + η₁) w_*(f_V)` (`V^⊥ = 𝒪c̃`, `f(c̃) = −ρ̃σ̃`) | | — | not formalised | The extra factor is right; `w_*(f_V)` inherits 72.183. |
| 72.186 | 110 | `n = 2`, first: `w_*f_V = (1 + η₀ + η₁)(1 + η₁ + η₂)` (`η₀ = ∂ρ̃`, `η₁ = ∂σ̃`, `η₂ = ∂β₁`), « hyp. parasite » `σ̃` inv. | | `Folder72Continuants.page109_counterexample` | partial | False as written, the case `n = 2` of 72.183 (same counterexample). Lean: evidence against, not a partial proof. |
| 72.187 | 110 | `n = 2`, second (orthogonal basis `a₀`, `a₂`, `u`): `w_*(f_V) = (1 + η₀ + η₂)(1 + η₀ + η₁)`, `w₁ = η₁ + η₂`, `w₂ = η₀² + (η₀η₁ + η₁η₂ + η₂η₀)` (`η₀ = ∂β₀`, `η₁ = ∂β₁`, `η₂ = ∂[−(α₀ + α₁)]`) | | `Folder72Continuants.page110_diagonal` | partial | The diagonalisation `⟨1, β₀β₁, β₀ρ̃⟩` is proved; the classes follow by the product formula (by hand). Right. |
| 72.188 | 111 | `c(f_V) = w₂ + w₁²`, n. and s. for the conic to be that of `x² + y² + z²`; `Br(f_V) = c(f_V) − c(X² + YZ) = (ε + η₀ + η₁ + η₂)² + (η₀η₁ + η₁η₂ + η₂η₀)`, the Brauer class of the conic bundle | | — | not formalised | Brauer groups of schemes, Clifford invariants: not in Mathlib. |
| 72.189 | 111 | on `S₀ = Spec ℤ[β₀, β₁]_{2β₀β₁(4−β₀−β₁)}`, `ε, η₀, η₁, η₂` form a basis of `H¹(S₀, ℤ/2)` | | — | not formalised | False as written (the reading, by hand): `∂2` is missing, `H¹` has dimension 5 (units `±2^a β₀^b β₁^c ρ̃^d`, Picard group zero). By the Kummer sequence and `H¹(S₀, 𝔾_m) = Pic S₀ = 0` (`ℤ[β₀, β₁]` localised is factorial; Milne, *Étale cohomology*, Princeton 1980, III.4), `H¹(S₀, ℤ/2) = 𝒪*(S₀)/2`. He has `∂2` himself on p. 112. Étale cohomology not in Mathlib. |
| 72.190 | 111–112 | « Il est plausible » that the ten products `ε², ηᵢ², εηᵢ, ηᵢηⱼ` are independent in `H²(S₀, ℤ/2)` « ? » | | — | conjecture | Settled negatively (the reading): `ηᵢ² = εηᵢ`, the identity `(a)(a) = (a)(−1)` (Milnor, *Algebraic K-theory and quadratic forms*, Invent. Math. 9 (1970), Lemma 1.2, for fields; on `S₀` the same identity for Kummer classes, by hand). The « ? » is ours only. |
| 72.191 | 112 | Pb.: compute the total Stiefel-Whitney classes of the generic smooth form over `ℤ[(cᵢⱼ)]_{2δ'}`; NB: `H¹` generated by `ε`, `∂2`, `η = w₁(f)`, the first two vanish over `ℚ(√−1, √2)`, so no multiplicative expression of `w₂, w₃, …` | | — | not formalised | A problem; the conclusion assumes `w₂` not a multiple of `w₁²` over `ℂ` (the reading). |

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 72 is in Book IV of the second transcription (scan number =
   our page + 1, checked on pp. 13, 16, 17, 18, 35, 49, 56, 80, 81, 82, 85, 109, 111, 112). The
   disagreements that bear on a statement are in [review/transcriptions.md](review/transcriptions.md).
   The facsimile was viewed for p. 82 (`ρ` present in the irreducibility criterion) and, for the
   answers to the review, pp. 16, 23 and 66; pp. 91, 93, 101 and 102 were checked on it by a
   reader before (#35).
2. **False as written, Lean.** p. 17 (sign of the cross terms, 72.28), p. 35 (trigonometry,
   72.60), p. 56 (sign of the determinant, 72.106), p. 80 (c) second clause (72.146, refuted),
   p. 81 (`∉`, 72.148, `page81_fails`), p. 93 (underbrace, 72.166). Each is a slip in an argument
   that is right on
   the same page or the next.
3. **False as written, by hand.** The Stiefel-Whitney recursion and product formula of
   pp. 108–110 (72.181, 72.183, 72.186): Lean checks the arithmetic of the counterexample, not
   the cohomology; the basis claim of p. 111 (72.189). They are in the errata.
4. **Statements he withdrew or doubted.** The « ? » of p. 18 (72.32, justified), the « ?? »
   Proposition of p. 33 and p. 34 (conjecture), the « plausible … ? » of p. 111 (conjecture,
   false), the question marks of p. 66; none is counted false.
5. **What is ours.** The Schläfli symbols and `βᵢ = 4cos²(π/pᵢ)` (`beta_cos`), the sign of `ρ`
   for the regular polytopes and tessellations (`schlafli_polygon`, `schlafli_three`,
   `schlafli_four`: positive for the five Platonic solids and the 4-dimensional `{3,3,3}`,
   `{4,3,3}`, `{3,4,3}`, `{5,3,3}`, zero for `{4,4}`, `{3,6}`, `{6,3}`, `{4,3,4}`, negative for
   the hyperbolic `{3,5,3}`), the cube checks, the names continuant, Desnanot–Jacobi, midsphere,
   Sekiguchi–Oort–Suwa, and the attribution of the Stiefel-Whitney classes of quadratic forms to Delzant (1962) are the
   reading's or the edition's, not the page's: no `@[montpellier]` attribute on them. The name
   « Stiefel-Whitney » itself is his (cover p. 106, p. 107).
6. **Earlier Lean.** The declarations of `Folder72.lean` were written before this register, from
   the modern reading; they are entered with the statement they prove, compared with the page.
