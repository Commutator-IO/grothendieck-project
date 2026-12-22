# Where the two transcriptions differ

Our transcription (`transcripts/71/batch-*.fr.tex` in the edition) and the second, independent
transcription (Book V of an independent edition, `raw/clean_book/V/pages/fr/71/71_scanPPP.tex`,
scan = our page + 1, checked on pp. 7, 9, 13) are two machine readings of the same pages, neither
checked throughout by a person. Listed: the disagreements on a symbol, a hypothesis or a word that
bears on a statement of [chapter 1](../chapter-1-jordan-curve.md), and what the facsimile shows
where it was consulted (view only). The second transcription also transcribes the mémoire in
full; ours summarises it, by the edition's rule for other people's text. Rows marked « relu sur
le fac-similé » were read on the facsimile after the fresh-reader review (22 December 2026); they
are notes for the next revision of `transcripts/71/`, which goes through the transcription review
queue and is not corrected from here.
[Back to the register](../README.md).

| Folder, page | Ours | Second transcription | Kept, and why |
|---|---|---|---|
| 71, 5 (71.2) | « peut aussi s'identifier à », « somme amalgamée » uncertain | « qui est aussi la somme amalgamée » | Second (firm reading of the opening). |
| 71, 5 (71.3) | « i.e. une \ill{} \uncertain{fermée} » | « c'est une imm fermée » | Relu sur le fac-similé: « imm[ersion] fermée » certain; joining word (« i.e. » / « c'est ») undecided. |
| 71, 5 (6), 71.5) | « \uncertain{Lemme} d'immersion de `𝒳` \ill{} \uncertain{remplaçant} au voisinage de `K` … \uncertain{on suppose} que » | « Énoncé d'invariance de `𝒳` par rapport au remplacement de `K` par `K* ⊂ K` … pourvu que » | Relu sur le fac-similé: second. Also `K̇* ⊂ ⋃U_i` (ours `U_i`) and the margin « vérifier l'énoncé précis… » (ours: two words illegible). |
| 71, 7 (5), 71.7, 71.9) | `X_i = X \ U_i`; an accent « lisible par endroits … n'est pas retenu » | `X_i = X \ U'_i`, `Int X_i = X − Ū'_i` | Second: the facsimile shows the prime clearly at « `X_i = X \ U'_i` ». With it the page's `X̄_i = X_i ∪ B'_i` is right. |
| 71, 9 (1) d), 71.11) | « d) `Ū ∩ V̄ = U̇ = V̇`. » | the same, with an inserted « ⇐ » or « ? » | Undecided: the facsimile has a small added mark after `V̇` in a bluer ink. d) is therefore not called false. |
| 71, 9 (3), 71.13) | « Alors on a, \uncertain{puisque} `B ∩ C = ∅` » | « Alors on a, posant si `B ∩ C = ∅` » (« si … » inserted) | No effect: the counterexample satisfies `B ∩ C = ∅`. |
| 71, 9 (Cor., 71.14) | end of page heavily struck, read in part | the chain « fermé dans `X`, ou encore … sommand topolog…, ou encore fermé ds `B ∪ C`, ou encore `B̄ ∩ C = ∅` » read in full | Second, for the content. The Lean proves locally closed ⟺ `B` closed ⟺ `B̄ ∩ C = ∅` and the sufficient condition; « closed in `B ∪ C` » (immediate) and « sommand topologique » are not stated. |
| 71, 10 (71.15) | `t³` in the heading and in the three computed lines | `t²` throughout, the heading underlined | Relu sur le fac-similé: second. The superscript is the glyph of the index of `λ₂` and of the clear `t²` of the pencil lines above, which ours reads `t²`; and the line « `tᵏ(λ₂) = t(λ₁)` » only fits `k = 2`. Four places to correct. |
| 71, 11 (71.18) | « Je reviens \ill{} \ill{} données (\ill{} \ill{}) : » | « Il revient au = de se donner (pour `X` fixe) », with « fermé de `X` » inserted | Relu sur le fac-similé: second (« Il revient au [même] de se donner (pour `X` fixe) »). « car » (ours) / « où » (second) before `C = …`: undecided, no effect. |
| 71, 16 (71.24) | `α ∈ I` « \uncertain{ensemble} \ill{} » | « ens : trois él. » | Second, probable on the facsimile (viewed at low resolution): the index set has three elements. |
| 71, 16 (b), 71.25) | « `Ū ≠ E \ C` »; « `V = U − Ū` » | « `U ≠ E \ C` »; « `V = Ū − U` » | Second for the first (it is what is meant); neither for the second (`V = E − Ū`). |
| 71, 16 (c), 71.25) | « `x'` et `y` » | « `x` et `y` » | Neither: `x'` and `x''` (the reading). |
| 71, 20 (margin at « II) si … », 71.28) | « faux » | « faut » or « faux » | Undecided: *reading to check*. |
| 71, 28 (NB on Lemme V, 71.31a) | « `s, s'` appartiennent : \ill{} \ill{} \uncertain{arête} de `C` » | « appartiennent à une même arête de `C` », « appartiennent » and « arête » unsure | Second, for the sense; not checked on the facsimile. |
| 71, 29 (71.32, 71.33) | `Φ := S(Γ) ∩ T̊ − {s, s', s''}`; struck passage read in part | `Φ := S(Γ) ∩ (T − {s, s', s''})`, closed `T`, and a clause « `S(Γ) ∩ ]s', s''[ ≠ ∅` » at the end of the struck passage | Undecided. On the facsimile (viewed, rotated) no ring is visible over the `T` and a parenthesis is plausible, but the line is crossed by the strokes of the struck passage. The errata row of 71.33 holds only under ours. |
| 71, 29 (Lemma (i), 71.34) | `Γ ∩ T̊` in (i), `T̊` rewritten over a blackened word | the ring over `T` in (i) struck: `Γ ∩ T`; `[s', s']` in (ii) | Second for (i) (supports the reading's `Γ ∩ T`); `[s', s']` a slip. |
| 71, 31 (Lemma, 71.35) | « deux polygones distincts » with a struck start | « distinct » inserted | Same sense. |
| 71, 32 (71.39) | the annotated lemma numbered « VIII » | « VII » (the number also of the preceding lemma on the same page) | Ours: the mémoire's own later reference « corollaire à la démonstration du lemme VIII ». |
| 71, 35 (71.41) | inserted « à `n ≥ 3` côtés » | « à `n > 3` » or « `≥ 3` » (unsure) | Undecided: on the facsimile the sign is blackened. If `>`, the ink insertion answers the pencil « faux pour n = 3 ! ». |
