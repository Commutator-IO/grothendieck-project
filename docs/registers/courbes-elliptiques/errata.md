# Errata — false or incomplete statements

The statements of folders 62 and 63 found false or incomplete so far: refuted and corrected ones,
the false parts of partial ones, the suspect ones with their evidence, and misprints that change
a statement. The number is that of the chapter's status table ([chapter 1](chapter-1-formulaire.md)
for 63, [chapter 2](chapter-2-generalites.md) for 62); the status itself is only in the chapter.
These are working notes: several failures carry his own question mark, and most slips of folder 62
are already found and checked in the modernised reading.
[Back to the register](README.md).

## 63

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 63.18 | 63, 70 | In `τ`, the middle term loses its factor 3 and the last term of the summand its sign (`+m\|τ\|²τ⁻¹`); the closed form of `α` inherits both (facsimile and both transcriptions). | `p70_page_middle_ne`, `p70_page_summand_ne` | `−3(\|ω₁\|²/ω₁²)(1 − \|τ\|²)/τ`, `… − m\|τ\|²τ⁻¹` (`p70_tau_middle`, `p70_tau_summand`). |
| 63.22 | 63, 74 | `4ρσ = 1 − αᾱ` (facsimile checked): one global sign, for every normalisation of the pairing. | `p74_page_false` | `4ρσ = c̄c(αᾱ − 1)`, `c = ∫ω∧η` (`p74_four_rho_sigma`); at `τ = i` for the curve, `α = 0`, `σ < 0` (by hand). |
| 63.23 | 63, 76 | « Ainsi `0 ≤ αᾱ ≤ 1` », whatever the sign of 63.22. | `p76_page_false` (in the setting of p. 72), `p76_bound_false` | No bound: `αᾱ ≥ 1` iff `σ ≥ 0`; for the curve `\|α\| → ∞` as `Im τ → ∞` (by hand, the reading). |
| 63.39 | 63, 99 | « tangentes … sont égales »: in the Hesse model the four tangents are distinct. | `tangents_distinct`, `involution_transvection` | Distinct tangents, one orbit of `G'`; the splitting `V₁ × V₂` is not `G'`-stable. *Suspect*: the Hesse model's `c₄` is taken as given. |
| 63.40 | 63, 99 | « d'indice 8 » for the 2-subgroup of `SL(2, 𝔽₃)` (ours and the facsimile; the second transcription « d'ordre 8 »): his slip, corrected by his next line `[G' : P'] = 3`. | `p99_sylow_two_index_ne_eight` | Order 8, index 3 (`p99_sylow_two`). |
| — | 63, 68 | Misprint: the sum of `η₂` is indexed « `a ≠ ω₁` ». | — | `a ≠ ω₂`. |

## 62

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 62.13 | 62, 9 | `Φ` lacks the term `eyz²`; « `P(𝓔₃) ≃ P³_S` » (exponent doubtful). | — | `+ eyz²`; a plane. |
| 62.27 | 62, 18 | `j = −27c²/(b³ − 27c²)`, the boxed `b³/c² = 27(j − 1)/j` and the cubic `x³ + 27((j−1)/j)(x+1)`: one error, the value of `Δ` taken from p. 20; the boxes follow exactly from it. | `p18_page_j_false`, `p18_page_cubic_false` | `j = 27c²/(4b³ + 27c²)`, `b³/c² = 27(1 − j)/4j`, `h = 27(1 − j)/4j` (`p18_corrected`, `p18_cubic_corrected`). |
| 62.29 | 62, 20 | « `Δ = b³ − 27c²` ? » (his question mark); and `Δ = ∏f′(xᵢ)`, which is `−disc`. | `p20_page_false` | `∏(3xᵢ² + b) = 4b³ + 27c²` (`p20_prod`); `Δ = −(4b³ + 27c²)`, as `jc` uses. |
| 62.64 | 62, 59 | « deux périodes distinctes » and a non-real ratio. | `p59_exp_periods` | His own addition: a primitive pair. |
| 62.81 | 62, 63 | « `σ z` est une fonction paire ». | `p63_sigma_even_false` | Odd (p. 81; `p81_sigma`). |
| 62.82 | 62, 64 | Jacobi's formula with `e^{+2(n₁η₁+n₂η₂)z}` (the sign is clear on the facsimile). | `p64_jacobi_exponent_fails`, `p64_jacobi_exponent_fails_simple` | `e^{−2(n₁η₁+n₂η₂)z}` (`p64_jacobi`). |
| 62.90 | 62, 68 | The periods of `dn`, « `2ω₃, 4ω₁, 4ω₂` » (two indices overwritten), against the page's own table, where `2ω₃` changes the sign. (The table of `cn` is right; its exchange of `ω₂` and `ω₃` was our transcription's.) | `p68_dn_list_fails` | `2ω₂, 4ω₁, 4ω₃` (`p71_table`, `p94_periods`). |
| 62.95 | 62, 69 | `ρ = k/√(1 − k²)` for `cn`. | `p69_rho_page_false` | `ρ = ik/√(1 − k²)` (`p69_rho_corrected`). |
| 62.96 | 62, 70 | Misprints: `k₁² = (e₃ − e₁)(e₃ − e₁)`; `σ(ω₁ + ω₂)` in `sn₁ω₃`. | — | `(e₃ − e₁)(e₂ − e₁)` (`p70_sn₁`); `σ(ω₁ + ω₃)` (`p70_values`). |
| 62.97 | 62, 71 | Residues of `cn₁`, `dn₁` at `ω₁`: `±i√(e₃ − e₁)`, `±i√(e₂ − e₁)`. | `p71_residue_fails` | `±i/√(e₃ − e₁)`, `±i/√(e₂ − e₁)` (`p71_residues`). |
| 62.98 | 62, 72 | (1) `sn'² = (1 − z²)(1 − k²z²)`. | — | `sn z` for `z` (`p72_sn`). |
| 62.99 | 62, 72 | (5) `sn(z + 2ω₂) = sn z`, against the next sentence. Doubtful on the facsimile: a short stroke touching the `s` may be the sign. | `p72_period_fails` | `−sn z` (`p72_period_corrected`). |
| 62.113 | 62, 80 | (8) `ζ = u⁻¹ − (c₂/3)u³ − ⋯` (index overwritten). | — | `c₁/3` (`p80_zeta`). |
| 62.116 | 62, 82 | (16) `e^{2ηᵢ(u+ωᵢ)+2iπ}`. | `p82_sigma_page_false` | `+iπ`, as (26) (`p82_sigma_corrected`). |
| 62.121 | 62, 84 | `Aₙ₊₁ = −hⁿAₙ`, `h = e^{iπω₂/ω₁}`, for the Fourier coefficients of `σ` (the exponent is clear on the facsimile). | `p84_recurrence_exponent_fails` | `Aₙ₊₁ = −h²ⁿAₙ` (`p84_recurrence`). |
| 62.127 | 62, 86 | (8) without the factor `t`, read with a product before the ratio (the sign looks like a `+`): the formula as read fails at `t = i`, where the ratio is 1 and (10) gives `i`, with `Θ(½\|i) > 0`. | `p86_eq8_fails` (= `p86_eq8_false`) | The ratio times `t` (`p86_eq8_corrected`, from (10) and (11)). |
| 62.130 | 62, 88 | « si donc `Re T ≯ 1`, alors on a `Re 1/T > 1` [ou `Re T > 1`] » (« on a » uncertain, the alternative added): as written it fails for complex `T`, e.g. `T = ½ + 10i`. | `p88_reduction_fails` (= `p88_reduction_false`) | True for real `T > 0` (`p88_reduction_real`). |
| 62.131 | 62, 88 | The cosine form of `Θ₂` without `(−1)ⁿ` (so on the page, per the transcription): false at `v = 0`, `t = i`. | `p88_Θ₂_page_false` | `1 + 2Σ(−1)ⁿ e^{n²iπt} cos 2nπv` (`p88_Θ₂_cos`). |
| 62.132 | 62, 89 | (15) `½` before `e₃` (so on the page; the index of the last `Θ` of the line is illegible). | `p89_e₃_half_fails` (with `Θ₂`), `p89_e₃_half_fails_all` (with any of `Θ₁`, `Θ₂`, `Θ₃`) | `⅓` (`p89_e_fourth_powers`). |
| 62.133 | 62, 90 | `eᵢ = ℘ωᵢ = ωᵢ⁻² + Σ(ωᵢ + 2ω)⁻²` without the `−(2ω)⁻²` terms. | — | Mittag-Leffler's sum. |
| 62.134 | 62, 90 | `g₂ = 4(e₂e₃ + e₃e₁ + e₁e₂)`. | `p90_page_false` | `−4(…)` (`p90_g`). |
| 62.138 | 62, 92 | `J(i) = 0` (`g₂ = 0`), `J(½ + i√3/2) = 1` (`g₃ = 0`). | `p92_J_hexagonal`, `p92_J_square` | Swapped: `J(ρ) = 0`; `J(i) = 1` (`g₃ = 0` on the square lattice, `p92_g₃_square`, and `g₂ ≠ 0` since `Δ ≠ 0`, `disc_ne_zero`); the converse, `p92_g₂_g₃_zero`. |
| 62.141 | 62, 93 | `k = 1`: `dn = 1/th`. | `p93_dn_page_false` | `1/ch` (`p93_dn_corrected`). |
| 62.142 | 62, 93 | Zeros of `cn`, `dn` « `2m'iK` »; in the margin, for `k < 1` and `u` real, « pas de zéros » for `sn`, against the table. | `p94_margin_sn_fails` (the margin) | `2m'iK'` (`p71_zeros_poles`); the zeros `2mK` (`p94_real`). |
| 62.143 | 62, 94 | `dn(u + K'') = ik' sn u/cn u` (so on the facsimile; numerator overwritten). | `p94_dn_shift_fails` | `−ik' sn u/cn u` (`p94_shifts`). |
