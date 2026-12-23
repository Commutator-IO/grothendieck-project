# Errata — false or incomplete statements

Every statement of folder 77 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-affine-quadrics.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. Each false statement is a
slip in an argument that is right: the same page, or the next, has the correct form or the facts
that give it. Both transcriptions agree on each of them, and none is struck.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 77.12 | 10 | (6)–(7): the matrix `[[0, b, 0], [b, 0, 0], [0, 0, 2a]]` of `Q = az² + bxy` is given `δ(Q) = 2ab²`, `δ'(Q) = ab²`. | `page10_fails` | `δ(Q) = −2ab²`, `δ'(Q) = −ab²` (`det_Q`); invertible iff `a`, `b` are, as the page says. |
| 77.21 | 18 | « Si `α − 1` inv. (i.e. pas de triangle) » then `b = −αa = −αc`: fails at `α = −1` (`α − 1 = −2` invertible), the conic `xy`. | `page18_fails` | `1 + α` invertible, the factor in the page's own equations (`conic_unique`). |
| 77.77 | 81 | `U = (T + b/2)/2u` makes `A_Δ[T]/(T² + bT + c)` into `A_{2Δ}[U]/(U² − Δ)`: it gives `U² = Δ/16`. | `page81_U_fails` | `U = (2T + b)/u` (`page81_U`). |
| 77.99 | 116 | Box: `det[u, v] − (det u)(tr v)² − (det v)(tr u)² − 4(det u)(det v) + (tr uv)² − (tr uv)(tr u)(tr v) = 0`: fails at `u = v = 1`, either sign before `(det u)(tr v)²`. | `page116_fails` | `+ (det u)(tr v)² + (det v)(tr u)²` (`page116_identity`); the slip is `det(u − s) = s² + det u` in (3), for `det u − s²`. |
| — | 2 | `C₅`: « `X` conique lisse de `X` ». | — | « de `P` ». |
| — | 7 | (3): `ζ², ζ⁻²` for `Ď₁^{⊗2}`, `Ď₂^{⊗2}`. | — | `ζ⁻², ζ²` on the dual; nothing depends on it. |
| — | 12 | `(ζ² + 1)(ζ² − 1)²(1 + ζ + ζ²) = α(α² − 4)(α + 1)`. | — | Up to the unit `ζ⁻⁴`. |
| — | 18 | « `v = −b` » on an overwritten coefficient. | — | `v = −c`, as the form drawn from it. |
| — | 19 | `B = ζ⁻¹(1 − ζ²)` before the right factorisation. | — | `−ζ⁻¹(1 − ζ²)`; the equation drawn is right. |
| — | 23 | The first matrix of `μ_u` has `−bu`. | — | `+bu`, as the second matrix and (14). |
| — | 33 | (46): `Σ²(F)` an extension of `𝒪` « par `V^{(1)} = B̌` ». | — | By `L ⊗ B̌`, as (45). |
| — | 41 | « a) `q(e_B) = 1_{C_n}` ». | — | `g(e_B) = 1_{C_n}`. |
| — | 60, 62 | « `(L, ∂, c₀)` » for `(L, ∂, b₀)`; `L₀`, `L₁` for `L₀^{⊗2}`, `L₁^{⊗2}`. | — | |
| — | 66 | The bound in `ν*`, `ν*⁺` read « 2 ». | — | Cycles of length `≥ 3` (even ones `≥ 4`). |
| — | 68 | Ordered pairs of matchings with the factor 2. | — | Unordered pairs; the conclusion is unchanged. |
| — | 79 | « `u ∈ A*` ». | — | `u ∈ A_Δ*`. |
| — | 92 | Cross term `−2abφ(x, y)` in `q(ax − by)`. | — | `−abφ(x, y)` with `q(x + y) = q(x) + q(y) + φ(x, y)`; it vanishes there. |
| — | 120 | N.B. a): `Q ∩ E : q₀(x) + 1 = 0` with `π(a) = 2`. | — | `q₀(x) = −¼`, i.e. `−1` after `q₀ ↦ 4q₀`; the page uses the normalisation `π(a) = 1` of p. 121. |
| — | 124 | The polar form of `det` with the opposite sign, so `π = −Tr` (« attention au signe ! »). | `det_polar_one` | `π = Tr`. |
| — | 129 | `L` for `Lⁿ` in the computation of `det E₀`. | — | |
| — | 138, 141, 148 | « base de `E` » for a basis of `F`; « `F ⊂ F'` » for `F' ⊂ F`; the completed flag ends with « `F` » for `E`. | — | |
| — | 154 | `F^⊥/F = Q` « de rg 1 » in even rank. | — | `Q = 0`. |
