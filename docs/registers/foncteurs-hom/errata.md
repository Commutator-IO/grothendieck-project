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
| — | 134 | Th. (iii): `𝒢_n^i → 𝒢_{n'}^i` « n'est pas un isomorphisme » for `n' ≥ n ≥ ∣i∣`; for `n' = n` it is the identity. | `page134_transition_not_iso` | `n' > n` (91.158). |

Not counted false, and why: Cor. 3 (i) of p. 11 asks `f'` a monomorphism (« mon », read again on the
facsimile on 27 December 2026; both transcriptions had « imm. »). It is not contradicted: the example
`𝔾_m ⊔ {0} → 𝔸¹` only shows that « immersion » would be too much. The first corollary of p. 13 says « un mono de
préschémas » (facsimile; our transcription first read « sous-préschéma »), so nothing there needs
a change. The corollary of p. 8 (91.11) does not ask `X` flat, which the Theorem of
p. 4 assumes, and the first corollary of p. 13 (91.20) does not ask `G` flat; both seem to need
it: with `G = ker(t : 𝔾_a → 𝔾_a) = Spec k[t, x]/(tx)` over `k[t]`, of finite presentation and not
flat, `G` satisfies R and the locus `Y = X` for the unit section is the open `D(t)`, and `P = G`
is formally principal homogeneous with no factorisation `P → S' → S` (`P → S'` faithfully flat
would make `G ×_S G → G` flat). By hand, not in Lean; implicit hypotheses (on p. 9 he adds
« plat » for `H`), not counted false.
The diagram (2) of p. 18 is said cartesian « grâce au fait que `M_{v₀} → M_{u₀}` est surjectif »;
the Lean proves it with `J → J_η` injective added, which the existence half uses, and no
counterexample without it was built; if « irrédondant » (doubtful) is confirmed on p. 17, the
hypothesis is the page's own (91.25). After the new reading of the folder (23 December 2026) every
line of the table stands as written on the page, and none is added: the writing `F'₁/F'` for the
quotient on p. 45 (91.60) is noted in its row only. The Remarque of p. 48 is his own negative statement, and is
confirmed (`page48_points_reduced`).
