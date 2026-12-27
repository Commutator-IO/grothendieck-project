# Errata — false or incomplete statements

Every statement of folder 74 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-cubic-complexes.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. The two transcriptions agree
on each false statement, except that ours omits words of pp. 68–70, where the second one and the
facsimile agree; none is struck.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 74.70 | 68 | 3): the two triads of the pavé `X` parallel to `t` are the two triads of `S` « linked to `t` ». They are not linked to `t` but biliées to it (each of their elements is linked to two elements of `t`). | `page68_3_fails` | They are the two triads linked to the opposite triad `t̄`, and their union is the set of the lines outside `t̄` linked to no element of `t̄` (`page68_3`); the last clause of 3), written with `τ`, says so. |
| 74.71 | 69–70 | 6): for `σ` to be in `I'₁ ∪ I'₂` it suffices that the triads of the triangle of biliées triads containing it lie in `S ∖ X` (« ou seulement le triangle »). Fails for `σ = t̄`, `t` a triad of `X`. | `page70_triangle_fails` | The first criterion of the same sentence, by the whole hexagon of `σ`, is right (`page70_hexagon`). |
| 74.109 | 106 | Prop. b) (« C'est ± évident »: the proof is hedged, not the statement): the image of `t ↦ σ_t` is the set of involutive automorphisms `u` with `card S^u = 3`. Fails for `c = 1` (the transpose of the pavé fixes a triad), `c = 2` (the double transposition `(01)(23)` on duads fixes the triangle `01, 23, 45`), `c = 4` (540 involutions of `W(E₆)` fixing a triangle, besides the 45 `σ_t`). | `page106b_fails_c1`, `page106b_fails_c2`, `page106b_fails_c4` | An automorphism fixing `t` pointwise and moving every other vertex to a vertex linked to it is `σ_t` (`Config.eq_sym_of_fix_adj`); injectivity of `t ↦ σ_t` holds by a). |
| 74.115 | 110 | Cor.: the even products of vertical symmetries are transitive on the upper triangles `Γ̃`, under `c ≠ 1`. Fails for `c = 2` (four of the eight upper triangles of the duad graph are stable under every vertical symmetry). | `page110_fails_c2` | True for `c ≥ 3` (`Config.page110`). |
| 74.125 | 119 | `c_{0,γ} = c²(c+1)(c−1)(2c+1)/6` gives `0` and `360` for `c = 1, 4`, against `1` and `120` in the table below it. | `page119_120` | `c_{0,γ} = c'_{0,γ}/72 = c²(c+1)(2c+1)/6`. |
| 74.127 | 120 | The closed formulas `c(c+1)(2c+1)/6` (embedded bitriangles) and `c(c+1)(2c+1)(c−1)/30` (embedded `T₁`) give `5, 30` and `18`, against `10, 120` and `36` in the same table. | `page119_120` | `c²(c+1)(2c+1)/6` and `c²(c−1)(c+1)(2c+1)/60` (the latter is p. 119's). |
| — | 53 | The two triads biliées with `τ_{i,α}`: « `τ_{j,β}`, `τ_{k,β}` », the indices of the linked ones (*sic* in the transcription). | `page53_bilie` | `τ_{j,α}`, `τ_{k,α}`, as the hexagon of p. 55 shows. |
| — | 72 | « 720 : `Hex` » in the list of cardinalities. | — | 120: `Hex` is « ≃ ens. des pavés », and the diagram on the same page gives `Tria' (360) →³ Hex →³ triHex (40)`. |
| — | 92 | Triangle: « `t ∈ 𝔓₃(A)` ». | — | `𝔓₃(S)`. |
| — | 93 | Prop. 1 ends « lié à `α` ». | — | Linked to `s` (the third vertex of the triangle on `{α, s}`). |
| — | 119 | `c_{0,γ} = (1/72) c_{0,γ}`. | — | `(1/72) c'_{0,γ}`. |

Not counted false, and why: the identities `σ₂σ₁ = id`, … of p. 10 (74.8) come from the hypothesis
admitted on p. 8 (`page10_needs_page8`, `page10_needs_page8_sigma` show a)–c) alone do not give
them); the sentence of p. 97 (74.96) holds with the bracketed (**) and the margin's condition (Ka),
braced to (*) and (**) (`page97`; `ka_needed` without (Ka)); p. 128 (74.133) is right as the
facsimile reads it, and so is the order « `3⁴ 2⁴` » of p. 52 (74.53). The hexagon of types of p. 60 b)
(74.60) is not counted either. The types are matched with the orbits by a reading, the only one
under which the sentence on contiguous triads holds. Under that matching the pattern is `(I, II, I,
I, II, I)` (`page60_contig`), which differs from the drawing as read, `(I, II, II, I, II, II)`; the
hexagon of p. 61 has four I and two II. The corrections the modern
reading makes without Lean (pp. 26, 27, 33, 87) are noted in their rows.
