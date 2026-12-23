# Errata — false or incomplete statements

Every statement of folder 76 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-cellular-maps.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. Both transcriptions agree
on each false statement, and none is struck.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 76.61 | 45 | `P_{G/B} = (1 − T²)^r/∏_λ(1 − T^{2d_λ})` is inverted: for `GL₂` (`r = 2`, `d_λ = 1, 2`) at `T = √q` it gives `1/(q + 1)`, while `card (G/B)(𝔽_q) = card ℙ¹(𝔽_q) = q + 1 = P_{G/B}(√q)` by the page's own next lines. For the page's example `GP(2)` it gives `(1 − q)²/((1 − q²)(1 − q³))` against `(q + 1)(q² + q + 1)`. | `page45_poincare`, `page45_poincare_GP_two` | `P_{G/B} = ∏_λ(1 − T^{2d_λ})/(1 − T²)^r`, as the page's `P_{BG} · P_{G/B} = P_{BT}` and « `(1 : P_{G/B}(√q)) = (1 − q)^r/∏(1 − q^{d_λ})` » give; proved for `GL₂` and `GP(2)`. |
| 76.71 | 50 | « Au lieu de `Isom_aff(C, C′)` on peut aussi écrire `Isom_proj(C, C′)` »: for `n = 1` the homography `t ↦ (2t + 1)/(t + 2)` maps the segment onto itself, fixes its ends, and is not affine, while the maquette has only `±id`. | `page50_proj_one` | For `n ≥ 2` (the vertices of the cube contain a projective frame; the reading, not formalised). |
| 76.109 | 62 | `p(F̄) ⊂ p(F̄′) ⇔ F̄ ⊂ F̄′`: two opposite facets have the same image in `P(E)` and are not contained one in the other. | `page62`, `image_span_singleton_subset_iff` | `p(F̄) ⊂ p(F̄′) ⇔ F̄ ⊂ F̄′` or `F̄ ⊂ σF̄′`, i.e. the statement for faces up to `σ`, the cells of `C̃`; the figure beside it on the page identifies the opposite sides of the square. Proved for all faces of the cube. |
| — | 24 | `x₀ = δ₀(z₁)`, `y₀ = δ₀(z₁)`. | — | `y₀ = δ₁(z₁)`, as on p. 23. |
| — | 35 | the attaching map pulls back an « `n`-admissible » filtration on `∂X̃_n`. | — | `(n − 1)`-admissible, as in b). |
| — | 37 | `σ_n` « commute à `σ₁, …, σ_{n−2}` ». | — | `σ₀, …, σ_{n−2}`. |
| — | 54 | the `σᵢ` (`1 ≤ i ≤ n`) on the flags. | — | `0 ≤ i ≤ n − 1`: the last member `C` of a flag is fixed. |
| — | 58 | the fixed faces are the partial sections « stables par `I` ». | — | stable under `u`. |

Not counted false, and why: the characterisation of the posets `F_*` by the chain condition
(p. 2, 76.3) is marked « Vérifier » by him (read as a characterisation, it fails for the poset
`{a < b < c, d < c}`, `page2_reading`); the second remark of p. 25 (76.41) fails one way for its
condition (a′) as far as it is written (`page25_reading`), and (a′) breaks off on the page; the
manifold criterion of p. 6 (76.15) is doubted by the reading but not refuted in Lean; the first remark of
p. 25 (76.40) is right as a necessary condition and false only if read as a characterisation, and
the page does not say which; the essential image of Th. 1 (p. 38, 76.54) is doubted by the reading
and taken up again by the page itself as a programme (p. 42, Th. 7), and nothing of Th. 1 is in
Lean; the centre of p. 53 is right for every `n` (the page argues for `n ≥ 3`); the injection `Aut⁺(C) ↪ Aut(Φ₀(C))` of p. 60 is true, if weaker than the one the next
page uses. The intersection formula of p. 61 is overwritten and stays *reading to check*.
