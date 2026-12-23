# Errata — false or incomplete statements

Every statement of folder 91 found false as written, and the misprints that change a statement.
The number is that of the [chapter](chapter-1-hom-functors.md)'s status table (`—` for a
misprint outside the count); the status itself is only in the chapter. No statement of the folder
is refuted in Lean.
[Back to the register](README.md).

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 91.68 | 51 | `D(s) = n D'(s)`, while the conclusion drawn from it (fibres of `f_*(g)` of dimension `nd` when those of `g` have dimension `d`) asks the converse. | — | `D'(s) = n D(s)` (the reading, stated for `T_s` local). |
| 91.13 | 10 | « `F_{S'}` non plat » for the coherent sheaf named `E`. | — | `E_{S'}`; he says so himself in 4°. |
| 91.84 | 69 | « est un `W(𝔘′)` ». | — | `W^a(𝔘)`. |
| 91.135 | 109 | « constructible ssi `f⁻¹(Y)` l'est ». | — | `f⁻¹(E)`. |
| — | 72 | `W(T_i) → W(X_i) → X_i`. | — | `→ 𝔛_i`. |

Not counted false, and why: Cor. 3 (i) of p. 11 asks `f'` an immersion, and the two corollaries
of p. 13 a « sous-préschéma »; the reading puts « monomorphism » and gives `𝔾_m ⊔ {0} → 𝔸¹`,
which satisfies (ii) and has no factorisation (i) through an immersion — not refuted in Lean.
The diagram (2) of p. 18 is said cartesian « grâce au fait que `M_{v₀} → M_{u₀}` est surjectif »;
the Lean proves it with `J → J_η` injective added, which the existence half uses, and no
counterexample without it was built. The Remarque of p. 48 is his own negative statement, and is
confirmed (`page48_points_reduced`).
