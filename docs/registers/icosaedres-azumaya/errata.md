# Errata — false or incomplete statements

The statements of folder 83 found false or incomplete, and the misprints that change a statement.
The number is that of the [chapter's](chapter-1-icosahedra-azumaya.md) status table (`—` for a
statement outside the count); the status itself is only in the chapter. Every row below reads the
same in both transcriptions.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 83.2 | 83, 2, 5, 11 | `det(u + v) = det u + det v + Tr uv` (`= Tr uv` on `S`): `Tr u Tr v` is missing; for `u = v`, `det 0 = 0` and `Tr u² = 1`. | `Grothendieck.Folder83Icosahedron.det_add_page_false`, `Grothendieck.Folder83Icosahedron.det_add` | `det(u + v) = 1 + Tr(uv)` on `S`; the table of p. 15 is right. |
| 83.27 | 83, 27 | Both boxed products of the big cell: `λ'⁻²` instead of `λ'²` (e.g. `α = α' = β' = 0`, `β = 1`, `λ = 1`, `λ' = 2`). | `Grothendieck.Folder83SL2.product_formula`, `Grothendieck.Folder83SL2.product_formula_page_false`, `Grothendieck.Folder83SL2.product_formula_singular` | `e'(β' + λ'²β/s)`, and `e'(β' − λ'²β − αβ²λ'²λ⁻²)` when `α'β = −1`. |
| 83.35 | 83, 34 | (34) `ρ(β) = u(β)ρ'`, read as a product or as a conjugate, fails for `β = 2`. | `Grothendieck.Folder83SL2.rho_cube`, `Grothendieck.Folder83SL2.rho_page_false` | `ρ(β) = [[0, β], [−β⁻¹, −1]]` holds. |
| 83.66 | 83, 69 | `Tr ρ = 1`, `ρ⁻¹ = 1 − ρ` for the rotation of order 3 of a triangle: its trace is `−1`; trace `1`, determinant `1` and order 3 force `2 = 0`. | `Grothendieck.Folder83Rank4.rot_trace_ne_one`, `Grothendieck.Folder83Rank4.two_eq_zero_of_trace_one` | `Tr r = −1`, `r⁻¹ = −1 − r`; the page's formulas are those of `−r⁻¹`, of order 6. |
| 83.67 | 83, 69–70 | `τ = ±(1 − 2ρ)` with `ρ` of order 3. | `Grothendieck.Folder83Rank4.tau_triangle` | `τ = −(1 + 2r)`. |
| 83.68 | 83, 70 | Boxed: a `ρ` with `det ρ = 1`, `ρ³ = 1` and `u + v + w = 1 − 2ρ`: none exists over `ℚ` (traces). | `Grothendieck.Folder83Rank4.no_rho_page70`, `Grothendieck.Folder83Rank4.tau_triangle` | `u + v + w = −(1 + 2r)` fixes `r` and the orientation. |
| 83.76 | 83, 77 | A polynomial `P(δx, δy, δ(xy))` with `(x*y)² − P x*y + 1 = 0`: two pairs with the same `δ`'s need `P = 3` and `P = 27`. | `Grothendieck.Folder83Rank4.no_commutator_polynomial` | `κ` is not a polynomial in the three `δ`'s; only `κ²`-type expressions are. |
| 83.78 | 83, 77 | `δ(xⁿyᵐ)` a polynomial in `δx, δy, δ(xy)`: fails for `(1, −1)` (`−3` and `45` at the same `δ`'s). | `Grothendieck.Folder83Rank4.no_delta_inv_polynomial` | — |
| 83.91 | 83, 92 | Matrix of `Tr(αβ)`: bottom-right `t² − cc'`. | `Grothendieck.Folder83.traceForm_eq`, `Grothendieck.Folder83Rank4.traceForm_page_ne` | `t² − 2cc'` (`Grothendieck.Folder83.traceForm_eq`). |
| 83.95 | 83, 96 | « `Tr(ux) = 0 ⟺ x` normalise `B_u` [i.e. `[x, u] = 0`] »: the gloss fails for `u = E₁₂`, `x = E₁₁`. | `Grothendieck.Folder83Rank4.trace_E12_mul_eq_zero_iff`, `Grothendieck.Folder83Rank4.not_commute_of_trace_eq_zero` | `Tr(ux) = 0` iff `x` stabilises `Im u`. |
| 83.101 | 83, 101–102 | The discriminants of `φ` and `ψ` agree on every `B ∋ 1`: false in rank 2 (`1` and `−1` for `u = diag(1, 0)`); on `V ⊂ A^♮` the forms are opposite. | `Grothendieck.Folder83Rank4.discs_ne_rank_two`, `Grothendieck.Folder83Rank4.disc_phi_two`, `Grothendieck.Folder83Rank4.disc_psi_two`, `Grothendieck.Folder83Rank4.disc_psi_three` | They differ by `(−1)^{rk B − 1}`; equal in rank 3. |
| 83.156 | 83, 188 | Boxed `ττ' = Π` without `−4cc'c''`: `x = y = z = 1` gives `4` against `8`. | `Grothendieck.Folder83Rank4.tau_mul`, `Grothendieck.Folder83Rank4.tau_mul_page_false` | `ττ' = Π − 4cc'c''`; `π_s` on p. 204 inherits the error. |
| 83.168 | 83, 218 | `det [[M, 1], [1, M]] = det [[27, 1], [1, 27]] = 728`. | `Grothendieck.Folder83Rank4.cube_det`, `Grothendieck.Folder83Rank4.cubeBlock_det` | `det(M² − 1) = 512`; non-zero and prime to 3, as concluded. |

Doubted on the page, not counted among the false statements: 83.75 (p. 77), `δ(xy) + δ(xy⁻¹) =
δ(x)δ(y) + 2(δ(x) + δ(y))`, which the margin restricts to commuting `x, y` (« ??? », « À vérifier ! »).
It holds for commuting `x, y` (`Grothendieck.Folder83Rank4.page77_relation_of_commute`); in
general it needs `+ 2(κ − 2)`, `κ = Tr(xyx⁻¹y⁻¹)`
(`Grothendieck.Folder83Rank4.delta_relation_defect`), and fails for two transvections
(`Grothendieck.Folder83Rank4.page77_relation_false`).

A convention point, not counted among the false statements: 83.43 (p. 43), the boxed (7)
`ρ_{ikjl} = 1 − ρ_{ijkl}`, whose margin asks for a check (« Faire vérification »). For four lines
of a plane (`V = F²`, `Vᵢ = F`), with the definitions of pp. 40 and 42 (`u_{(i₁,i₂)(i₃,i₄)}` from
`φ_{i₁}, φ_{i₂}, φ_{i₃}`, `ρ_{ijkl} = u_{ijlk}⁻¹u_{ijkl}`), (7) holds for `ρ⁻¹`, not for `ρ`
(`Grothendieck.Folder83Rank4.rhoQ_relations`,
`Grothendieck.Folder83Rank4.rhoQ_page43_boxed_fails`); it holds for `ρ` if `u` is built from
`{i₁, i₂, i₄}`, and the classical cross-ratio is `ρ⁻¹`.

Misprints that change a statement:

| No. | Page | Misprint | Right |
|---|---|---|---|
| 83.80 | 83, 80 | Hamilton–Cayley (2) « `= 1` » | `= 0` |
| 83.82 | 83, 81 | `vu ≡ uv` mod `k + ku + kv` | `vu ≡ −uv` |
| 83.30 | 83, 31 | (15) second line `e₀(λ⁻²γ)` | `e₁(λ⁻²γ)` |
| 83.23 | 83, 20 | `ρᵢ²` | `ρᵢ⁻²` |
| 83.130 | 83, 138 | constant term of `Q` written `b²b' + b'²b − 4cc'` | `b²c' + b'²c − 4cc'` |
| 83.139 | 83, 151 | third term `f⁰(σ₁x₁ − x₁, α₁)` | `α₂` |
