# Errata — false or incomplete statements

Every statement of folder 68 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-position-games.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. Both transcriptions agree
on each false statement, the facsimile confirms it, and none is struck.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 68.48 | 33 | Cor., « il faut »: with 1) « `∀ x ∈ G̃`, `∃ y ∈ R(x)`, `y ∈ P̃` », the pair `(G, P)` of winning and losing positions violates 1) at a terminal position winning for the player who would move (the game `true → false`, `G₀(false) = {false}`). | `page33_cor_fails` | 1) for non-terminal `x ∈ G̃` only, as 3) presupposes: `page33_cor`. |
| 68.72 | 45 | Cor. a): `Θ^{N+1} = 0` for every `K`-derivation with `Θ(A) ⊂ I`, `I^{N+1} = 0`. Fails on `A = ℚ[ε]`, `I = (ε)`, `N = 1`, `Θ(a + bε) = bε`: `Θ²(ε) = ε`. b) presupposes a). | `page45_fails` | Not proved here; the reading adds the condition of the struck margin (iii') of p. 44 (`u` the identity on `gr_I(A)`). |
| — | 9 | « à la fois `x_N ∈ G(j)`, et `x_N ∉ G(j)` » | — | `G₀(j')`, as the argument needs. |
| — | 35 | « NB `exp 1 = 0` » | — | `log 1 = 0`. |
| — | 43 | `𝔼_{Θ+Θ'} = 𝔼_Θ + 𝔼_{Θ'}` | — | The composition of the two automorphisms. |

Not counted false, and why: « ? Th 3 » (p. 12) is headed by a question mark, and it is true under
its margin's hypothesis as the facsimile reads it (`page12_th3`). It fails with « no infinite
partie » alone (`page12_no_infinite_not_enough`), which is our transcription's « ou » reading. Theorem 1
of p. 3 is true without its margin's hypothesis (`page3`); what needs it is the page's proof of
2° `⇐` (p. 5). The statements the modern reading finds false without Lean (pp. 38, 44) stay
*not formalised*.
