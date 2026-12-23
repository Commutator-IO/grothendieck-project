# Errata — false or incomplete statements

Every statement of folder 84 found false or incomplete: the refuted and corrected ones, the false
parts of partial ones, and slips that change a statement. The number is that of the
[chapter's](chapter-1-folder-84.md) status table; the status itself is only in the chapter. Struck
passages are listed only when the reading comments on them. [Back to the register](README.md).

## 84

| No. | Page | What fails | Lean | Corrected form |
|---|---|---|---|---|
| 84.8 | 3 | « si les $e_i$ inv. i.e. les $A_i$ étales » (both transcriptions; theirs reads $c_i$): the gloss « i.e. étales » holds when 2 is invertible, which the diagonal form $u_i^2 + e_i = 0$ presupposes (the leaf states no hypothesis on 2); it fails in characteristic 2: $\mathbb{F}_2[u]/(u^2 + 1)$ has $e = 1$ invertible and is not étale. | `gloss3_char_two` | $B_0 \otimes B'_0 \to A$ is bijective iff $e_1e_2e_3$ is a unit; $A_i \otimes A'_i \to A$ always. $A_i$ is étale iff $2e_i$ is a unit (`etale_iff_isUnit`). |
| 84.14 | 8 | $\underline{\mathrm{Quad}}(E) \simeq \underline{\mathrm{Hom}}(\Gamma^2(E), E)$. | — | $\underline{\mathrm{Hom}}(\Gamma^2(E), \mathcal{O}_X)$ (the reading). |
| 84.26 | 16 | « $\Delta' \simeq A/\mathcal{O} \otimes L^\vee$ », which is $\Delta$ (p. 15). | — | $\Delta' = \Delta^\vee \simeq (A/\mathcal{O})^\vee \otimes L$. |
| 84.28 | 17 | Box $Q_u(x) = u(x) \wedge x$; he adds « il faut vérifier le signe ». His coordinates on the same page give the opposite sign. | `Qu_eq_det` | $Q_u(x) = x \wedge u(x)$. |
| 84.52 | 35 | **The Corollary**: if $A$ is étale at every point of $X_0$, the canonical involution is the only automorphism inducing $-\mathrm{id}$ on $A/\mathcal{O}\cdot1_A$. False at the points of characteristic 2, where the identity also induces $-\mathrm{id} = \mathrm{id}$. Facsimile viewed: the Corollary ends at « $A/\underline{O}.1_A$ »; the clause added by the second transcription is not on the sheet. | `cor35_counterexample` | Add « et qui ne soit l'identité au voisinage d'aucun point de $X_0$ » (the Prop. above): `eq_conj_of_local`; with 2 a non-zero-divisor no clause is needed, `eq_conj_of_two_regular`. Proved stalkwise (local rings), which gives the statement on $X$. |
| 84.80 | 52 | « Utilisons la formule $Q(\varphi_N(x)) = +N(x)\delta$ »; the computation that follows uses $-$. | `phiN_coords` | $Q(\varphi_N(x)) = -N(x)\delta$ (p. 46, boxed p. 97). |
| 84.95 | 63 | Boxed $c = c_1\delta_2 + c_2\delta_1 + 4c_1c_1$ (both transcriptions). | `box63_slip` | $4c_1c_2$, as the line above and the right-hand side give: `box63_corrected`, `c_two_forms`. |
| 84.116, 84.117, 84.118 | 83–86 | **The Proposition of p. 85** (and b) from a), p. 83, and the Corollary of p. 86) for $L_1$, $L_2$ « loc. libres de type fini » (p. 83: « de présentation finie »): a missing hypothesis only, the rank must be $\geq 1$. For $L_1 = 0$, $T_1 = 0$ generates $L_1$ but $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \to E_1 * E_2$ is not injective. His proof supposes $L_1$ invertible. Facsimile viewed, pp. 83 and 85. | `prop85_rank_zero` | $L_i$ of rank $\geq 1$ at each point: `coinvToStar_bijective_iff`. |
| 84.141 | 112 | « $t_1(x_1)\cdot x_2^2$ » for $n_1(x_1)x_2^2$; « chgt de base $k \to A_1$ » for $k \to A_2$. | — | The reading. |
| 84.149 | 119 | **The Lemma**, hypothesis b): « $k \to \Gamma(X_J, \mathcal{O}_{X_J})$ ($\simeq k^J$) injectif » (both transcriptions) always holds for $J \ne \emptyset$; the empty subscheme refutes the Lemma so stated. The slip recurs in the proof: p. 120 again calls $\bigcap \mathfrak{J}_j$ the kernel of $k \to \Gamma(X_J, \mathcal{O}_{X_J}) \simeq k^J$; it is the argument, not the words, that needs the ring of $\mathcal{X}$. | `lemma119_literal_false` | b) on $\mathcal{X}$: $k \to \prod_j k/\mathfrak{J}_j$ injective: `lemma119_corrected`. |
| 84.156 | 131 | « $b''_2 = b_2 + \chi u'_2$ »; the signs $b'_i = b_i \pm \chi u_i$ vary along the page. | `uProd_cocycle` | $b''_2 = b'_2 + \chi u'_2$, signs fixed as $+$. |
| 84.169 | 165 | Boxed « $F_{12} = \varphi_1 \otimes \psi_2$ »; the next diagram writes $\psi_1 \otimes \psi_2$. | — | $\psi_1 \otimes \psi_2$. |
| 84.178 | 189 | « $\langle u, e_1 \otimes e_1\rangle = 1$ ». | — | $e_1 \otimes e_2$. |
