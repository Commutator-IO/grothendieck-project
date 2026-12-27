# Where the two transcriptions differ

Our transcription (`transcripts/91/batch-*.fr.tex` in the edition) and the second, independent
transcription (Book I of an independent edition, page by page,
`raw/clean_book/I/pages/fr/91/91_scanPPP.tex`, scan number = our page + 1, the missing scans being
the blank pages; checked on pp. 4, 6, 37, 46, 48, 52, 103, 110, 133 and 134) are two machine
readings of the same pages, neither checked throughout by a person. Listed: the disagreements
found on a symbol, a hypothesis or a word that bears on a statement of the
[chapter](../chapter-1-hom-functors.md). The comparison was made for the statements given a
verdict; it is not a page-by-page collation of the folder.
After the fresh-reader review the places of pp. 9, 13, 21, 25 and 50–51 were read on the
facsimile (`archives/raw/91.pdf`, PDF page = our page + 1; viewed only, nothing kept), and
pp. 9, 13, 21 and 50–51 corrected in `transcripts/91/` with a `% Revised:` line (machine pass,
not checked by a reader). The whole folder was read again on the facsimile for issue 273 on
23 December 2026 (a machine pass too); « ours » below is the text after that pass, and « question
N » a reader question of [docs/review/revision-145/91.md](../../../review/revision-145/91.md).
[Back to the register](../README.md).

| No. | Page | Ours | Book I | Kept |
|---|---|---|---|---|
| 91.1 | 4 | « th. de représentabilité par morphismes non \uncertain{nécessairement} séparés » | « par morphismes non ramifiés séparés » | Does not bear on the statement; not formalised either way. |
| 91.4 | 6 | the strong form of 7° makes the functor « fermé » (last word, conjectural line) | « propre » | Both say what the strong form of 7° is for when `Y` is closed; the Lean (`page6_closed_eq`) is the 7° step itself, not this word. |
| 91.12 | 9 | insertion for `K`: « \uncertain{de t.f. sur `S`} » | « de t.f. sur `K` » | Book I (facsimile: the last sign is a `K`; whether « de t.f. » is struck or underlined is not settled). Transcription corrected. The hypothesis on `K` belongs to the transporter part, not formalised. |
| 91.12 | 9 | « si `u` est un monom. » | « et `u` une imm » | « mon », underlined, on an enlarged crop (27 December 2026, machine): ours, against Book I. Bears on `Transp_G(H, K)`, not formalised. |
| 91.19 | 11 | « `f'` imm. », twice (corrected) | « imm »; (i bis) « imm » or « mono » | « mon » in both lines (27 December 2026, machine). Transcription corrected; the corollary is not contradicted. |
| 91.20 | 13 | « il existe un sous-préschéma `S' ↪ S` » | « il existe un mono de préschémas `S' ↪ S` » | Book I (facsimile: a short word followed by « de préschémas »). Transcription corrected. |
| 91.29 | 21 | rigidity map with `ω°(Ω¹_{Y₀/S₀})`, `ω°(Ω¹_{X₀/S₀})` | `u₀^*(Ω¹_{Y₀/S₀})`, `v₀^*(Ω¹_{X₀/S₀})` | Book I (facsimile), the form of `eq_of_comp_eq_of_rigid`. Transcription corrected. Both have `X₀` in the second term, presumably `Y₀`. |
| 91.32 | 25 | (i) « loc. de présentation finie et \struck{séparé} sur `S` » | « … finie et séparé sur `S` » | Not settled on the facsimile: dark marks over the first letters of « séparé », a striking or an overwriting. It is in the conclusion; `ResRepresentableBySchemePage25` states « représentable » only. |
| 91.32 | 25 | (ii) circled addition « (\uncertain{sur} `S` et quasi-séparé) » | « Supposons `S` est quasi-séparé » | Not settled: on the facsimile the circled words start with a struck word, then `S`, a struck word and « quasi-séparé ». Bears on (ii), not formalised. |
| 91.61 | 46 | `M` « projectif de rang `k` » | « rang `k∣n` » | `k`, as the base `(m_i)_{1 ≤ i ≤ kν}` and `B^k → M` require. |
| 91.64 | 48 | `f_*(X/T) = Spec(f_* \uncertain{V}F)` (first read `Spec(f_*(F))`) | `Spec(f_* V F)` | Book I: relu sur le fac-similé (alignment of 23 December 2026, machine), a letter `V` stands before `F`. Done: transcription corrected on 23 December 2026. What `V` means there is question 35; *reading to check*, the reading takes the formula of p. 37. |
| 91.65 | 48 | struck `T = Spec k[E]/\ill{}` | struck `T = Spec k[ε]/ε²` | Both strike a formula for `T` of the form `k[ε]/(ε²)`; the Lean takes `T = Spec k[ε]`. |
| 91.67 | 50–51 | Cor. 1: « maximum des rgs [rangs] des anneaux locaux artiniens », « dimension relative », « `≤ nν` » | « maximum des nbs de composantes connexes absolues », « maximum analogue », « `≤ n^ν` » | Book I (facsimile: « absolues » and the exponent `ν` legible). Transcription and modern reading corrected. |
| 91.69 | 52 | « on se ramène au cas où `T` est local, i.e. `T → S` radiciel et surjectif » | « `T` connexe, i.e. `T → S` géométriquement injectif » | Not settled (question 12). Same reduction (`k` algebraically closed); `page52_finrank` does not use it. |
| 91.154 | 133 | `a_i = 0`, `b_i = 0` pour `i < -n` | « pour `i < n` » | Ours, confirmed by the new reading, as `Spec ℤ[(a_i, b_i)_{i ≥ -n}]` two lines below requires (both). |
| 91.158 | 134 | inductive system of immersions « ayant même espace top. sous-jacent »; margin « d'ailleurs irréductibles, qui sont les images des `φ_n^i` » (first read with gaps, and « isomorphes aux images ») | « ayant même top. sous-jacent »; the same margin | Agreed since the new reading (question 32 for the margin). It fits the Lean: the field-valued points of `Γ_n` and `Γ_{n'}` agree componentwise (`page134_surjective_field`) and the difference is in nilpotents (`page134_transition_not_iso`). Not formalised either way. |

Places where the new reading of the folder and Book I meet or differ, on a word that bears on a
row:

| No. | Page | Ours | Book I | Kept |
|---|---|---|---|---|
| 91.31 | 24 | margin of Cor. 1: « (déjà \ill{} \uncertain{difficile} !) » | « sép. clos suffit! » | Book I: relu sur le fac-similé (alignment, machine), « sép. clos suffit », tied by a line to « alg. clos ». Done as question 36: the line is next to an answered place, so the transcription is left for a reader. |
| 91.31–91.39 | 25 | « Corollaires 1 à 7 contenus dans le suivant » | « Corollaire 1 … contenu dans le suivant » | Ours (facsimile, question 4 closed on the machine side). « Corollaire 1 » of p. 24 stands on the facsimile. |
| 91.73 | 54 | « fibrés formellement principaux » | « faibles / faiblement », not settled | Ours (question 9); the rest of the sentence agrees. |
| 91.82 | 66 | « on \uncertain{suppose} qu'on a » `W(B) = Hom(Λ, B)`; margin « spécial » | the same | Agreed (question 14). |
| 91.83 | 67 | `𝔛` by `\uncertain{s}` generators, `W` by `r` | `𝔛` by `r`, `W` by `s` (or `v`) | Not settled (question 19); the product is the same. |
| 91.90, 91.91, 91.94, 91.96 | 74–78 | « partie finie »; « ayant `≤ n(s)` éléments »; finite parts of the `𝔜_s`; « il en est de même de `W^a(f)` » | the same | Agreed (questions 15, 16). |
| 91.95 | 77 | « quasi-projectif sur `\uncertain{S'}` » | `S^*` or `S'` | `S'`, as p. 76 has it. |
| 91.102 | 83 | (i) « \uncertain{ouverte} non vide » | « ouverte non vide » | Agreed (question 20). |
| 91.128, 91.129 | 107 | margin « hyp. tjrs vérifiée » | « hyp. trop restrictive » | Contrary meanings; ours after the new reading, question 23 open. The statement does not depend on it, and the hypothesis does hold for schemes. |
| 91.133 | 109 | N.B. « en général ne transforme pas » | « en particulier transforme » | Contrary meanings; question 24 open. Not a hypothesis of a row. |
| 91.141 | 110 | (iv) « si `E` et `X − E` ont cette propriété, ils sont constructibles » | the same | Agreed. |
| 91.142 | 112 | « partition \uncertain{globale} » | « globale » | Agreed (question 27). |
| 91.150 | 130 | « si `ȳ = φ(x̄)` existe, et est épais »; « morphisme d'indice fini » | « existe, il est épais »; « promorphisme » | Not settled (questions 28, 29); *reading to check*. |
| 91.152 | 131 | « tel que `\uncertain{l}(V, x)` y soit \uncertain{bornée} » | « tel que `ℓ(W, x)` y soit borné » | Not settled (question 31); *reading to check*. |

Agreements checked on the places that carry a verdict: p. 4 (4°–6°: « `𝒪_{X_A} → 𝒪_{X_A} ⊗_A A'`
est injectif », `X_A` flat), p. 6 (`T` schematic closure of `U`, `X_T` flat, `Y_T` closed
containing `X_U`), p. 37 (the boxed `f_*(V̌(F)) = V̌(f_*(F))`, `V̌` underlined in both), p. 46
(`det(u_ξ)` invertible), p. 48 (the Remarque, « purement radiciel », `X = T ×_S T`,
`Hom_S(T, T)` of dimension `> 0`), p. 52 (« ce qui est trivial »), p. 103 (Définition 1, Prop. 1
(0)–(iii), the proof of (ii) by `U`, `V = X − U`), p. 110 (Th., Cor. 1, Cor. 2 (i)–(iv)),
pp. 133–134 (`Γ_0 = 𝔾_m × Spec ℤ[(a_i)_{i ≥ 1}]`, `φ_n^ν(Σ a_i tⁱ) = t^ν Σ a_i tⁱ`, (i)–(iii) of
the Théorème, « pour `ν = ±n` », « `-n < ν < +n` », « même après changement de base quelconque
`S → Spec ℤ`, `S ≠ ∅` »).
