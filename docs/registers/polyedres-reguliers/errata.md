# Errata — false or incomplete statements

Every statement of folder 72 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-regular-polytopes.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. Each false statement is a
slip in an argument that is right: the same page, or the next, has the correct form or the facts
that give it. Both transcriptions agree on each of them, and none is struck.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 72.28 | 17 | `f_V⁰ = Σ (β₀⋯β_{i−1})xᵢ² + Σ (β₀⋯βᵢ)xᵢx_{i+1}`: with `+` the form is not invariant (`n = 1`, `β₀ = 1`: `τ₀` sends `a₁` of value `1` to `a₀ + a₁` of value `3`). | `page17_fails` | `−` before the cross terms, as c) on the same page and pp. 44, 60 (`fV_invariant`, every `n`). |
| 72.60 | 35 | `βᵢ = αᵢ + 2 = 2(2cos²θᵢ + 1) = 4cos 2θᵢ` (at `θ = 0`: `6 ≠ 4`). | `page35_fails` | `αᵢ = βᵢ − 2 = 4cos²θᵢ − 2 = 2cos 2θᵢ`, as p. 33 (`page35_corrected`); the page swaps the names. |
| 72.106 | 56 | `det` (tridiagonal, `−2` on the diagonal) `= L_{n+1}(β₀, …, β_{n−1}) = ρ`: wrong for `n` even (`n = 2`, `β = 0`: `−8`). | `page56_fails` | `(−1)^{n+1}ρ` (`det_pairing`). |
| 72.146 | 80 | Cor. (c), « Il faut et s. »: `βᵢ ≠ 0` (`0 < i < n − 1`), `β₀ = 0 ⇒ μ₀ = 0`, `β_{n−1} = 0 ⇒ μₙ = 0` for `∅, X, {c}, C` to be the only invariant subspaces: for `n = 2`, over `𝔽₂`, reflections, `β = (1, 0)`, `Z'₁ = H₀ ∩ H₁` is a fifth one (either reading of the bound). | `page80c_fails` | For `n ≥ 2`: all `βᵢ ≠ 0` (sufficient: `invariant_iff_of_ne_zero`; necessary from `invariant_iff`, by hand). The page's condition is right for `n = 1`. |
| 72.148 | 81 | `Zᵢ ⊂ Z'ᵢ` « équivaut aussi à `h_{i+1} ∉ Hᵢ` i.e. `βᵢ = 0` » (`n = 1`, `β = 0`: the inclusion holds and `h₁ ∈ H₀`). | `page81_fails`, `Zs_le_Zp_iff` | `h_{i+1} ∈ Hᵢ`, as the margin of p. 79. |
| 72.166 | 93 | The underbrace « `αᵢ − λᵢ` » under the cross term of `τᵢτ_{i+1}`. | `box_ne_underbrace` | `1 + αᵢ − λᵢ`, as the matrix next to it (`box_matrix`). |
| 72.181 | 108 | `w_*(f_{V_{n+1}}(β₀, …)) = [1 + ∂(ρ̃_{0,n−1}ρ̃_{1,n−1})] w_*(f_{V_n}(β₁, …))`: the form induced on `𝒪(a₁, …, aₙ)` is `β₀ · f_{V_n}(β₁, …)`, the scaling by `β₀` is dropped. | `page109_counterexample` (arithmetic only) | `f_V ≃ ⟨ρ̃σ̃⟩ ⊥ β₀ · f_{V_n}(β₁, …)` when `σ` is invertible (the reading); the classes follow by hand. |
| 72.183 | 109 | `w_*(f_V) = ∏(1 + ηᵢ + η_{i+1})`: for `n = 2`, `β = (−1, 1)` over `ℝ` all the classes vanish (`ρ̃ = 4`, `σ̃ = 3`, `β₁ = 1`), so the formula gives `1`, while `f_V ≃ ⟨1, −1, −4⟩` has `w₂ = ∂(−1)² ≠ 0`. False by hand; Lean checks the arithmetic, not the cohomology (Mathlib has no Stiefel-Whitney classes). | `page109_counterexample`, `page110_diagonal` | `w_*(f_V) = ∏ᵢ (1 + ∂(β₀⋯β_{i−1}) + ηᵢ + η_{i+1})` when all `ρ̃ᵢ` are invertible (the reading); for `n = 2` the second computation of p. 110 is right. |
| 72.186 | 110 | The first `n = 2` computation, `(1 + η₀ + η₁)(1 + η₁ + η₂)`: the case `n = 2` of 72.183, same counterexample. | `page109_counterexample` | The second computation of the same page (72.187, `page110_diagonal`). |
| 72.189 | 111 | « `ε, η₀, η₁, η₂` forment une base » of `H¹(S₀, ℤ/2)`: `∂2` is missing (by hand, the reading; not in Lean). | — | Basis `ε, ∂2, η₀, η₁, η₂` (dimension 5). |
| — | 13 (margin) | `Γ(S, 𝒪_S)^{2n−1}` (our reading). | — | `2n + 1`, the number of terms of the list (the second transcription reads `2n + 1`); the `λᵢ` must be units (`model_isUnit_iff`), so the parameter space is `(𝒪*)^{n+1} × 𝒪ⁿ`. |
| — | 16 | « si `n ≥ 2` (mais non si `n = 2`) », both transcriptions and the facsimile. | — | Probably `n = 1` (margin of p. 75; the same « `2` » for « `1` » as the « `n ≠ 2` » of pp. 75–76); the restriction is `n ≥ 2`. |
| — | 10 | « `β₀, βₙ` inversibles ». | — | `β₀, β_{n−1}`. |
| — | 18 | c′) « `(τᵢτ_{i+1})² = id` », his gloss « ne commute pas ». | — | `≠ id`. |
| — | 27 | the line `d₃` has `d₀`. | — | `d̄₀`, as the general line. |
| — | 48 | `δₙ = B L_{n−1}(B₁, …)`. | — | `Lₙ(B₁, …)` (leading term `2ⁿ`), as pp. 50–51. |
| — | 52 | `δ_ε = Bσ` (72.99). | `disc_E` | `−Bσ`, as p. 45 (`δ(f) = −Fₙ`); invertibility, which is what the folder uses, is unaffected. |
| — | 49 | the term « `B₃B₄` » subtracted in `L₄`. | `L_four` | It does not exist; the result `16 − 4(B₁ + B₂ + B₃) + B₁B₃` is right. |
| — | 60 | `ρᵢⱼ = L_{j−i+1}(βⱼ, …, βᵢ)`; `ρ₂,₂a'₃` in the line of `a*₁`. | — | `L_{j−i+2}`; `a'₄`. |
| — | 73 | 3°) « `Lᵢ ⊂ H_{i+1}` ». | — | `Lᵢ ⊄ H_{i+1}` (condition 4) of p. 14). |
| — | 82 | e), the « i.e. » gloss: `φ_V` non-degenerate iff `f_V` smooth and, « si `n` impair », characteristic `≠ 2` (both transcriptions). | — | « si `n` pair »: `V` has rank `n + 1`, and in characteristic `2` the polar form of a form of odd rank is degenerate (72.151). |
| — | 75–76 | « `n ≠ 2` » for the lifting. | — | `n ≥ 2`. |
| — | 96 | (14) `ℰᵢ = k(s₀, …, s_{i−1})`. | — | `k(s₀, …, sᵢ)`, as p. 98. |
| — | 101 | the commutator `τᵢτ_{i+1} − rτ_{i+1}τᵢ` without the term in `(1 − r)`; « `∈ k*` » under `⟨a_{i+1}, a'ᵢ⟩ = βᵢ`. | `pair_surjective` | The conclusion (24) holds without `βᵢ` invertible. |
| — | 107 | margin « `σ = βₙ` », `ξ₀ = Lₙ(β₁, …, βₙ)`. | — | `β_{n−1}`. |
