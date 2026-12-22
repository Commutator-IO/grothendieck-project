# Errata — false or incomplete statements

The statements of folder 71 found false or incomplete so far, and the misprints that change a
statement. The number is that of the [chapter's](chapter-1-jordan-curve.md) status table (`—` for a
statement outside the count); the status itself is only in the chapter.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 71.13 | 71, 9 | 3): `V = ∁Ū` and `U̇ = V̇ = Ū ∩ V̄ = ∁(U ∪ V) = B ∪ C`, for `K` closed cut into two relatively open pieces. Fails for `K = {0}` in `ℝ`, `U_K = K`, `U'_K = ∅` (every hypothesis of the page holds, and `B ∩ C = ∅`); less degenerate: the closed disc with a hair. | `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_corrected` | True when every point of `B = U_K ∩ K̇` is adherent to `U = Int U_K`, e.g. when `K` is the closure of its interior. |
| 71.16 | 71, 11 | 3) continued: the six relations of the pseudo-partition (`Ū ∩ W̄ = B`, …) under `K̇ ∩ C = ∅`. Same example: `Ū ∩ W̄ = ∅ ≠ B = {0}`. | `Grothendieck.Folder71.three_false`, `Grothendieck.Folder71.three_pseudoPartition` | With `B ⊆ Ū` and `B' ⊆ Ū'`. |
| 71.18 | 71, 11 | « Il revient au même de se donner » the triple `U, U', W` satisfying a), b) or `K` closed with `U_K, U'_K` satisfying `Ū_K = K \ U'_K`, `Ū'_K = K \ U_K`, `C ∩ K̇ = ∅`. With the correspondence of 3), the second datum need not give the first: `K = {0}`, `U_K = K`, `U'_K = ∅` satisfy the system, and `U = U' = ∅`, `W = ℝ \ {0}` fail a) (`Ẇ = {0} ⊄ closure(U ∪ U')`). The same missing hypothesis as 71.13, not a second error. | `Grothendieck.Folder71.eleven_same_data_false`, `Grothendieck.Folder71.three_pseudoPartition` | With `B ⊆ Ū`, `B' ⊆ Ū'` (then a pseudo-partition, hence a) by 71.17). |
| 71.11 | 71, 9 | 1): d) `Ū ∩ V̄ = U̇ = V̇` is listed among « conditions équivalentes » but does not imply a) (`U = V = ∅` in a point). Not called false: a small mark after d), in another ink, may restrict it (« ⇐ » or « ? » in the second transcription). | `Grothendieck.Folder71.pair_d_not_imp_a`, `Grothendieck.Folder71.pair_d_dense_imp_a` | d) with `U ∪ V` dense. |
| 71.15 | 71, 10 | The heading « `t² = int(λ₀)` » (exponent 2 on the facsimile; our transcription's `t³` is a misreading): the computation under it gives `t² = int(λ₁λ₂) = int(λ₀⁻¹)` with his own convention `int(g)x = gxg⁻¹`; in the free model `int(λ₀) ≠ int(λ₀⁻¹)`. Not called false: the heading is an aim and the group is not on the page. | `Grothendieck.Folder71.t_t` | `t² = int(λ₀⁻¹)`. |
| 71.1 | 71, 2 | Misprint: `Γ_1 = Γ_2 ∪ Γ_3` without primes, and the last member of the first line with doubtful indices. | — | `Γ_1 = Γ'_2 ∪ Γ'_3 = Γ''_2 ∪ Γ''_3 ∪ ∂` (page 13). |
| 71.24 | 71, 16 | Misprints: `V_1 = U_1 ∩ U_2` (as `V_3`); `U_j` under `⋃` and `V_j` under `⋂` in the formulas with an index set (both transcriptions). | — | `V_1 = U_2 ∩ U_3`; `V_j`, `U_j`. |
| 71.25 | 71, 16 | Misprints: « `U ⊂ C` », « `V = U − Ū` », `y` for `x''` in c). | — | `U ⊂ E`, `V = E − Ū`, `x''`. |
| 71.33 | 71, 29 | Cor Main, only under our reading `T̊` in `Φ` (71.32): its derivation from 71.32 does not cover the case where no vertex is inside `T` but `Γ` meets `]s', s''[`. Under the second transcription's closed `T` that case is in `Φ`; the facsimile does not settle it. The statement itself is true; « `t ≠ s` » is enough, since `]s, t[ ⊆ Int Γ` excludes the neighbours of `s`. | — | Under `T̊`: take `t` a vertex on `]s', s''[` in the missing case (the reading). |
| 71.34 | 71, 29 | (i) reads `Γ ∩ T̊ = [s, s'] ∪ [s, s'']`, impossible since the two edges are not in `T̊`; `T̊` is rewritten over a blackened word. | — | `Γ ∩ T` (the reading). |
| — | 71, 10 | Our transcription reads the exponent `t³` (heading and three computed lines); the facsimile and the second transcription have `t²`. | — | Transcription to correct (`review/transcriptions.md`). |
| — | 71, 7 | Our transcription drops the prime of `X_i = X \ U'_i`; read without it, `X̄_i = X_i ∪ B'_i` would be false (the closure adds `B_i`). With the prime (facsimile, second transcription) it is right. | — | Transcription to correct (`review/transcriptions.md`). |
