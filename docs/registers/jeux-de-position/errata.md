# Errata — false or incomplete statements

Every statement of folder 68 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-position-games.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. Both transcriptions agree
on each false statement, the facsimile confirms it, and none is struck.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 68.48 | 33 | Cor., « il faut »: with 1) « `∀ x ∈ G̃`, `∃ y ∈ R(x)`, `y ∈ P̃` », the pair `(G, P)` of winning and losing positions violates 1) at a terminal position winning for the player who would move (the game `true → false`, `G₀(false) = {false}`). | `page33_cor_fails` | 1) for non-terminal `x ∈ G̃` only, as 3) presupposes: `page33_cor`. |
| 68.69 | 44 | Cor.: (i)–(iv) equivalent, and `exp` a bijection from the nilpotent derivations onto the automorphisms that are differential operators. (ii) ⇏ (iv): on `ℚ[ε]`, `u(a + bε) = a + 2bε` has `J² = 0` and is not `exp Θ` for any nilpotent derivation (`u − id` fixes `ε`). | `page44_cor_fails` | (ii) ⇔ (iii) is `page44_cor`; (i) is not set up. The reading: (i)–(iii) equivalent, (iv) strictly stronger, `exp` a bijection onto the unipotent automorphisms (the condition `(u − id)^{n+1} = 0` of Prop. 2), which the interline above (iv) names. |
| 68.70 | 45 | First Cor.: with `N(A)` nilpotent, « les conditions précédentes » (i)–(iv) are equivalent to (v) `u = id` on `A_red`. The same `u` on `ℚ[ε]` (noetherian, `N(A)² = 0`) has (v) and not (iv). | `page45_cor_fails` | For (ii), (iii): (iii) ⇔ (v) and `J^{N+1} = 0` are `page45_cor`; (i) is not set up. The reading states it for (i)–(iii). |
| 68.72 | 45 | Cor. a): `Θ^{N+1} = 0` for every `K`-derivation with `Θ(A) ⊂ I`, `I^{N+1} = 0`. Fails on `A = ℚ[ε]`, `I = (ε)`, `N = 1`, `Θ(a + bε) = bε`: `Θ²(ε) = ε`. b) presupposes a). | `page45_fails` | Not proved here; the reading adds the condition of the struck margin (iii') of p. 44 (`u` the identity on `gr_I(A)`). |
| — | 18 | (2), Prop. c): `Σ_0^n`, `n ∈ ℕ*`, omitting the first inequality; as written c) is weaker than a) (`A(f') = (2, 0)`, `A(f) = (1, 1)`) | `page18_prec_ac` | `n ∈ ℕ` (equivalently `Σ_{i<n}`, `n ≥ 1`); see 68.25. |
| — | 9 | « à la fois `x_N ∈ G(j)`, et `x_N ∉ G(j)` » | — | `G₀(j')`, as the argument needs. |
| — | 35 | « NB `exp 1 = 0` » | — | `log 1 = 0`. |
| — | 43 | `𝔼_{Θ+Θ'} = 𝔼_Θ + 𝔼_{Θ'}` | — | The composition of the two automorphisms. |

Not counted false, and why: « ? Th 3 » (p. 12) is headed by a question mark, and it is true under
its margin's hypothesis as the facsimile reads it (`page12_th3`). It fails with « no infinite
partie » alone (`page12_no_infinite_not_enough`), which is our transcription's « ou » reading. Theorem 1
of p. 3 is true without its margin's hypothesis (`page3`); what needs it is the page's proof of
2° `⇐` (p. 5). Its 2°, as written, has on the right the `x ∈ C̄(j)` with `R(x) ⊂ G(j)`, where
`C̄(j) = C ∖ C(j)` (p. 2) contains `C₀`: every terminal position is on the right and none on the
left; the left side's « `∖ C̄₀(j)` » shows the non-terminal positions are meant, a slip read as
such. Exemple 2 of p. 35 holds: « mais avec `J` nilpotent » is inserted into it (facsimile). The
top-right NB of p. 44 on `gr_J(A)`, false for the same `u`, is struck (facsimile). The
bijections of p. 38, which the modern reading finds false without Lean, stay *not
formalised*.
