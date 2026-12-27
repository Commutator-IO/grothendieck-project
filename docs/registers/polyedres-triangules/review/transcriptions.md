# Where the two transcriptions were compared

Our transcription (`transcripts/79/batch-*.fr.tex` in the edition) and the second, independent
transcription (Book IV of an independent edition, page by page,
`raw/clean_book/IV/pages/fr/79/79_scanPPP.tex`, scan number = our page + 1) are two machine
readings of the same pages; the second is AI-produced. The comparison was made for the
statements given a verdict (every corrected or refuted row, and the statements whose wording the
Lean follows closely); it is not a page-by-page collation of the folder, left to the review.
Folder 79 is on the issue-273 list of dense folders. After the fresh-reader review (which
compared the errata lines with Book IV), the places below were settled on the facsimile in the
pass of issue 273 (edition commits `d29b0db` for the review's places, then the batch passes
through `855a17b` and `db45f4e`; notes in `docs/review/revision-145/79.md`); our transcription
and the modern reading were corrected there, and the register follows them (answers of the
review, 23 December 2026). [Back to the register](README.md).

| No. | Page | Ours | Book IV | Kept |
|---|---|---|---|---|
| 79.26, 79.27 | 27 | (69): `λ₁ = (0 1; −1 0) = σ`, `λ_∞ = (1 −1; 1 0) = ρ⁻¹`, `λ₀ = (1 −1; 0 1) = ε₀`, the letters « sous réserve »; (72): `r_∞, r₀, r₁` | the same matrices, `σ` with a struck prime | The matrices, on which both agree; the letters stay doubtful. |
| 79.50 | 46 | « l'unique orbite de cardinal égal à `φ(n)/2 = card Z'_n` » | the same | Both: refuted (`page46_fails`). |
| 79.67 | 66 | « C'est \uncertain{ultra} *faux*, même sur `ℤ/nℤ` ou `ℤ` », « cela signifiant » | « C'est ultra faux » doubly underlined, « cela signifierait » | Both assert it; corrected (`page66_int`). |
| 79.86 | 83 | « tout automorphisme *additif* (non nécessairement `Λ`-linéaire) de `M` induit un automorphisme de `P̃_M` ! » | « tout autom. additif (pas néc. `Λ`-linéaire) de `M` induit un autom. de `P̃_M` ! » | Both; corrected (`page83_additive_fails`). |
| 79.96 | 93 | (*) `int(g)(1 t; 0 1) = (1 − act, a²t; −c²t, 1 + act)` | the same product, with `λ` for `t` in places | The formula (`page93_conj`). |
| 79.116 | 113 | « J'ignore s'il existe une structure de 2-polyèdre régulier triangulé orientable, qui ne … » (a first « orientable » struck) | the same, first « orientable » deleted | Both. |
| 79.145 | 142 | `Z'_9 ≃ ℤ/4ℤ`; « ordre 4 pour `n = 9` et 18 »; « (ordre 12 pour `n = 15` ou 30) » | the same, « ordre 12 » inserted, « 9 pour 19 et 38 » inserted | Both: the values for 9, 18 corrected; « 12 » a doubtful reading in both. |
| 79.47 | 44 | (110) e) with `{T_λ s, T_λ t}` (both ends) | `{s, T_λ̇ t}` struck, replaced by `{T_λ̇² s, t}` | Facsimile: the both-ends form is struck, `{T_λ̇² s, t}` written above (the exponent `2` uncertain, a reader's question; machine re-read of 27 December 2026, #360: undecidable on the crop, the reading stands). Errata line withdrawn. |
| 79.63 | 63 | `Sl'_Λ(M)/±1` (« se lit `Sl′_Λ(M)±1` ») | `Gl` written over `Sl`, exponent `±1` | Facsimile: `Gl` over `Sl`, `GL^±(M)/±1` (the `G` flagged). Errata line withdrawn. |
| 79.83 | 80–81 | « p. ex. `Λ` ½ local », both pages | the same | Facsimile: unstruck on both pages; false as written (`page80_semilocal_fails`), in the errata. |
| 79.100 | 98–99 | the sign after `ξ` in (65) and after `λ_{Γ,s}` in (66): an exponent, « un 4 ? » | `♮` | Machine re-read on the facsimile (27 December 2026, #360): `♮`, as Book IV; our transcription corrected. The Lean proves this statement. |
| 79.133 | 132–136 | « prégroupales » | « précongruentielles » (also on p. 136) | Facsimile: « précongruentielles » on pp. 132–135; our p. 136 still reads « prégroupale », next to a reader's check (a reader's question). |
| 79.151 | 149 | the end of the aside, partly illegible | « il est quand même évident a priori que `ε` se factorise par … `Z′_4 = {1}` » | Facsimile: as Book IV. Status *not formalised* (right, by hand). |
| 79.156 | 154 | the stabiliser of `(s₀, t₀)` « dit « diédral », égal à `±1` »; a `Z`-orbit « voisin » | « de « déterminant » égal à `−1` »; « rayon » | Facsimile: « déterminant », `−1`; the `Z`-orbit is a « voyage ». « contenu dans `G₀⁺` » in both: a slip for `G₀` (errata). |
| 79.167 | 175 | `(τ₁τ_∞)³` under « `ρ_∞` » | `(τ₁τ₀)³` | Facsimile: `(τ₁τ₀)³`. Errata line withdrawn. |
| 79.173 | 182 | « pairs » | « finis » | Facsimile: « finis ». Errata line withdrawn. |
| 79.177 | 188 | « donc la condition b) signifie aussi (31) a′) » | the same | Facsimile (#145): « b) », the letter before the exchange of a) and b) on p. 187; in the errata, not counted. |
| 79.206 | 228–234 | « rayons », « corayons » | « rayons », « corayons » | Facsimile: « voyages », « covoyages », the word of pp. 154 and 162. |
| 79.212, 79.213 | 242 | (69) `{{u(s₀), u(λt₀)}}`; (70 b) `u(s₀, t₀) = (s₀, λt₀)`, « a sign overwritten » | (69) `{{uλs₀, uλt₀}}`; (70 b) `(λ⁻¹s₀, λt₀)` | Facsimile: (70 b) `(λ⁻¹s₀, λt₀)`, (H1) for `λ⁻¹`; (69) as Book IV, the first element flagged. Errata line withdrawn. |
| 79.234 | 277 | `α + β ∈ Λ* ⟹ α + β ∈ ±(α − β)` | the same | Both, and the facsimile; the « `α − β` » of the errata came from an older reading in the modern file. Errata line withdrawn. |
