# Review of chapter 1 (folder 83): icosahedra, bi-icosahedra and Azumaya algebras of rank 4

- Date: 22 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `8f1f0d742bcdff916733e2c55af820e94eeeacd3` (GAP origin/main); register as of
  edition commit `828e9d4`
- Register: [chapter-1-icosahedra-azumaya.md](../chapter-1-icosahedra-azumaya.md), with
  [errata.md](../errata.md) and [transcriptions.md](transcriptions.md)
- Sources read: our transcription `transcripts/83/batch-01.fr.tex` to `batch-12.fr.tex` (pp. 2–221,
  whole); the second transcription, Book IV of the independent edition, scans 003–221 of folder 83
  (scan = page + 1, confirmed on pp. 18, 27, 34, 63, 69–70, 77, 92, 96, 101–102, 116, 188, 218);
  the modern reading where the register leans on it (p. 77). No facsimile was opened. Lean read,
  not compiled: `Grothendieck/Combinatorics/Folder83Icosahedron.lean`,
  `Grothendieck/GroupTheory/Folder83Braids.lean`, `Grothendieck/GroupTheory/Folder83SL2.lean`,
  `Grothendieck/AlgebraicGeometry/Folder83Rank4.lean`, `Grothendieck/AlgebraicGeometry/Folder83.lean`;
  the only other declarations tagged `@[montpellier "83, …"]` on origin/main are two in
  `Literature/Geometry/Alderliefste2612_00011v4SupportPlanes.lean` (M7).
- `python3 scripts/check_register.py`, run against a detached worktree of GAP origin/main: OK
  (icosaedres-azumaya: 5 Lean files, 324 declarations, 211 citations, 168 statements).

These are private working leaves of 1982–1986, many of them drafts: p. 77 is headed « tentatives »
(second transcription), p. 91's corollary is struck with « Absurde », p. 115 is a guess (« Je
suppose que oui »), pp. 189–191 are « À vérifier », p. 202 says « Trop lourd ». Several gaps below
are his own question marks. The Lean is careful: every statement called false is checked against
an explicit example, and each corrected form is proved. Seven lines are *to correct*: one verdict
that calls false a relation the page restricts and doubts (83.75, M1), two notes whose mathematics
is wrong (83.60, 83.79), a misprint row that does not repair the sentence (83.95), a status
*proved* that covers one direction (83.149), an undisclosed strengthened hypothesis (83.150), and a
misplaced quotation (83.166).

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 83.1 | *faithful* | p. 2, `powers`. `u³ ≠ 1`, `u⁵ ≠ 1`, `u¹⁵ = 1` give order 15. |
| 83.2 | *faithful* | pp. 2, 5, 11. Both transcriptions write the polarisation without `Tr u Tr v`; p. 11's table (Book IV: `det(u+v)` over `Tr(uv)`) gives `α` on an edge where `det(u + v) = α'`. `det_add_page_false` (`v = u`) meets every hypothesis. |
| 83.3 | *faithful* | p. 5, `counts_by_det`. |
| 83.4 | *faithful* | p. 7, `free_action`, `kS_inter`. |
| 83.5 | *faithful* | p. 7 margin, `transitive` (conjugator with `det g ≠ 0`). |
| 83.6 | *faithful* | p. 11, `det_translate`. |
| 83.7 | *faithful* | p. 13. `polarise` is the general identity; the page's case `Tr u = Tr v = 0` follows. |
| 83.8 | *faithful* | p. 15, `table15` (`u − v = u + v` in characteristic 2). |
| 83.9 | *faithful* | p. 15, `prop15`. |
| 83.10 | *faithful* | p. 15. *partial* is right: local structure and counts only. |
| 83.11 | *faithful* | p. 15, `alpha_u`. |
| 83.12 | *faithful* | p. 15, `triangle_det`. |
| 83.13 | *faithful* | p. 18, `always`. Book IV separates the box `σ = ρ₀'ε₀⁻¹ = ρ₁'ε₁⁻¹` from `ε₀ρ₀ = ρ₁ε₀ = ε₁⁻¹`; each holds in any group (checked by hand), as does `ρ₁' = ρ₁⁻²`. |
| 83.14 | *faithful* | p. 18, `relations_a` (under `hb`, the braid relation). |
| 83.15 | *faithful* | p. 18, `relations_a'`. |
| 83.16 | *faithful* | p. 18 margin, `sigma_sq_central`. |
| 83.17 | *faithful* | p. 18, `relations_b`. |
| 83.18 | *faithful* | pp. 18–20. `relations_c` gives `ρ₀³ = σ⁻²` in `B₃`; `sigma_pow_four_ne_one` and `sl2z_relations` place c)–e) in `SL₂(ℤ)`, as the margin does. |
| 83.19 | *faithful* | pp. 18–19. *partial* is accurate: the lists f)–m) are used inside the proof of `pairs_generate`, not stated. |
| 83.20 | *faithful with remarks* | p. 19, `pairs_generate`. The theorem assumes the braid relation (`hb`, a section variable) and `closure {ε₀, ε₁} = ⊤`; both are the page's `H`, but the Assumes column is empty and should say « braid relation ». Without `hb` the pair `(σ, ρ₁')` fails in the free group (even `ε₀`-degree), so the hypothesis matters. `rhos_not_generate` (even degree) is right. |
| 83.21 | *faithful* | p. 19, `presentation_relations`: `ρ₀⁻³ = σ²`, `ρ₀ε₀ρ₀⁻¹ε₀ρ₀ = 1`. |
| 83.22 | *faithful* | p. 19. `B₃/⟨σ²⟩ ≃ PSL₂(ℤ)`, `B₃/⟨σ⁴⟩ ≃ SL₂(ℤ)` is standard; not formalised is right. |
| 83.23 | *faithful* | p. 20, `conj_sigma_iff`, `conj_sigma_iff'`, `rho0_sq_iff`, `rho1_sq`. |
| 83.24 | *faithful* | p. 23, `big_cell`, `big_cell_decomp`, `big_cell_inj`; over a field, said. |
| 83.25 | *faithful* | p. 23, `commutator` (recomputed: `[[3, −α], [α⁻¹, 0]]`). |
| 83.26 | *faithful* | p. 25, `exchange`, `exchange_neg`. |
| 83.27 | *faithful* | p. 27, both boxes `λ'⁻²` in both transcriptions; `u(λ')⁻¹e'(c)u(λ') = e'(λ'²c)` gives `λ'²` (checked by hand). `product_formula_page_false` meets every hypothesis (`s = 1`). |
| 83.28 | *faithful* | p. 27, `N_conj`. The box omits `N(t)⁻¹`; the line above defines `N(t)(e(α))` as the conjugate. |
| 83.29 | *faithful* | pp. 29–30. |
| 83.30 | *faithful* | p. 31, `torus_conj`; the `e₀` for `e₁` in (15) reads the same in Book IV. |
| 83.31 | *faithful* | p. 32, `sigma0_relations` (each identity recomputed). |
| 83.32 | *faithful* | p. 33, `fundamental`. |
| 83.33 | *faithful* | pp. 33–34, `conj_e0`, `transporter_iff`. His argument `a = a(ad − bc)` works over any ring. |
| 83.34 | *faithful* | p. 34, `braid_equiv`, `rho_cube`. |
| 83.35 | *faithful with remarks* | p. 34, `rho_page_false`. False for `β = 2` under both readings. Under Book IV's conjugate reading `u(β)(ρ') = ρ(β²)`, so the page has the exponent slip its own margin of p. 31 warns about (« attention à l'exposant 2 »); the register could state `u(λ)(ρ') = ρ(λ²)` as the evident corrected form (not in Lean, so *refuted* stays). |
| 83.36 | *faithful* | p. 34, `braid_matrix`, `braid_equiv`. |
| 83.37 | *faithful* | p. 35, `braid_iff`. The note on invertibility is right (`β = γ = 0` satisfies the braid relation). |
| 83.38 | *faithful* | pp. 35–36, `dual_scale` (a one-line identity; *partial* is fair). |
| 83.39 | *faithful* | p. 38. |
| 83.40 | *faithful* | pp. 38–40. |
| 83.41 | *faithful* | pp. 40–41; ours and Book IV both mark the struck factor of (3). |
| 83.42 | *faithful* | p. 42, `cr_relations`. |
| 83.43 | *faithful with remarks* | pp. 43–44. `cr_relations` checks (7) for the classical cross-ratio (recomputed: `cr(a,b,c,d) + cr(a,c,b,d) = 1`); that his `ρ_{ijkl} = u_{ijlk}⁻¹u_{ijkl}` is that cross-ratio in the commutative case is the reading's identification, and the register should say so where it calls this the commutative case. |
| 83.44 | *faithful* | pp. 44–45. |
| 83.45 | *faithful* | p. 47. |
| 83.46 | *faithful* | pp. 48–50. |
| 83.47 | *faithful* | p. 52. |
| 83.48 | *faithful* | p. 53. |
| 83.49 | *faithful* | pp. 54–55. |
| 83.50 | *faithful* | p. 55, `bi_icosahedron` (complement = homothety 2, i.e. the antipody of p. 55). |
| 83.51 | *faithful* | p. 56. In the model, `det` maps `GL₂(𝔽₅)/±1` onto `𝔽₅^*` with kernel `SL₂(𝔽₅)/±1`; `diag(2, 1)` exchanges `𝓘`, `𝓘'` and has order 4 in the quotient, which supports « sauf erreur ». |
| 83.52 | *faithful* | pp. 56–57. |
| 83.53 | *faithful* | p. 58, `gl_counts`. |
| 83.54 | *faithful* | p. 58. *reading to check* is right. |
| 83.55 | *faithful* | pp. 58–59. |
| 83.56 | *faithful with remarks* | pp. 59–60. Two further declarations carry `@[montpellier "83, 59–60"]`: `Grothendieck.Alderliefste2612_00011v4.M_matrix_sq` (the matrix of a column is square-zero) and `Grothendieck.Alderliefste2612_00011v4.M_smul` (`u` becomes `u²`). They duplicate `phi_basic`; mention them in prose (M7). |
| 83.57 | *faithful* | p. 61, `nilpotent_classes`, `nilpotent_homothety`. |
| 83.58 | *faithful* | p. 62, `nilpotent_graphs`, `nilpotent_edges`. |
| 83.59 | *faithful* | pp. 62–63. |
| 83.60 | *to correct* | p. 63 margin. The note says the added « `−σρ_sσ` » is not unipotent. It is: `σ` has trace 0 and determinant 1, so `σ² = −1`, `σ⁻¹ = −σ` and `−σρ_sσ = σρ_sσ⁻¹`. Book IV writes exactly this equality as an under-brace, so the two transcriptions agree in substance. What remains doubtful is « `Tr uu' = −1` »: for `u = 1 + N`, `u' = σuσ⁻¹` with `N = φ(x)`, `Tr(uu') = 2 + Tr(Nσ(N)) = 2 − (x ∧ σx)²`, which is `1` on an edge; the value `−1` is that of the nilpotent parts (p. 73). Rewrite the note; *reading to check* may stay for the trace (M2). |
| 83.61 | *faithful with remarks* | pp. 64–66, `phi_basic`. The row lists « `φ^{λe} = λφ^e` » without comment. In the explicit model the page uses later (`(x ∧ z)/e`, pp. 69, 73) one has `φ^{λe} = λ⁻¹φ^e`, and p. 64's own derivation (« `e⁻¹` est remplacé par `λ⁻¹e⁻¹` ») points the same way; only the class statements (`D^*(λe) = λD^*(e)` modulo squares) are insensitive to it. Say so here, since 83.62 depends on it. |
| 83.62 | *faithful* | p. 67, `phi_conj`: `gφ(x)adj(g) = φ(gx)`. The register's convention remark is accurate (see 83.61). |
| 83.63 | *faithful* | p. 67. |
| 83.64 | *faithful* | p. 68. |
| 83.65 | *faithful* | p. 69, `rot_spec`, `rot_unique`. |
| 83.66 | *faithful* | p. 69. Both transcriptions; Book IV's margin of p. 70 even prefers `Tr ρ = 1` as the normalisation. `two_eq_zero_of_trace_one` checked by hand (`ρ² = ρ − 1` gives `ρ³ = −1`). |
| 83.67 | *faithful* | pp. 69–70, `tau_triangle`. `det(1 − 2r) = 7` for the cyclic `r`, `3` only with trace 1: the page's `3` comes from its trace. |
| 83.68 | *faithful* | p. 70, `no_rho_page70`. |
| 83.69 | *faithful* | p. 71, `phi_eq_phi_iff` (domain), `phi_eq_iff`. |
| 83.70 | *faithful* | p. 72. |
| 83.71 | *faithful* | p. 73, `transvection_phi`. |
| 83.72 | *faithful* | p. 73, `trace_phi_mul`, `trace_phi_mul_eq_neg_one_iff`. |
| 83.73 | *faithful* | p. 75. |
| 83.74 | *faithful* | p. 77, `delta_*`. |
| 83.75 | *to correct* | p. 77. Book IV has, beside the boxed group, the margin « si `x, y` commutent seulement ??? À vérifier ! »; our transcription omits it, and `review/transcriptions.md` does not list the difference although the register quotes the margin. With that margin the page does not assert the relation in general; it suspects it holds only for commuting `x, y`, and `fricke_corrected` shows it holds iff `κ = 2`, in particular when `x, y` commute. Under the rule of #203 this is not a statement false as written. Reclassify (M1). |
| 83.76 | *faithful* | p. 77, `no_commutator_polynomial`. « bien déterminé » is in both (margin in Book IV). Both pairs recomputed: `δ`'s `0, 0, 5`, commutator traces `3` and `27`. |
| 83.77 | *faithful* | p. 77. |
| 83.78 | *faithful* | p. 77, `no_delta_inv_polynomial` (`−3`, `45` recomputed). His monomials have exponents in `ℤ`, so `(1, −1)` is in scope. |
| 83.79 | *to correct* | p. 77. The note says the reading thinks the relation « cannot exist in this form ». It must exist: the ten `δ`'s are regular functions on the quotient of `G⁴` by conjugation, of dimension `4·3 − 3 = 9` (his « neuf paramètres »), so they are algebraically dependent over `ℚ`, and clearing denominators gives integer coefficients. This is the count he makes again on p. 192 (« 14 fonctions … dimension 13 »). What cannot exist is the polynomial `Q` of the boxed `δ(xyz) =? Q(…)`; the modern reading's footnote conflates the two. Status *not formalised* can stay; fix the note and the footnote (M3). |
| 83.80 | *faithful* | p. 80. « `= 1` » in (2) is in Book IV too. |
| 83.81 | *faithful* | p. 80. The hypothesis `hsym` is disclosed; it is exactly the step the page leaves out (symmetry of `Tr(uv)` is what makes `(u, v) ↦ Tr u Tr v − Tr(uv)` symmetric). |
| 83.82 | *faithful* | p. 81, `polarise`. |
| 83.83 | *faithful with remarks* | pp. 81–82, `realise_mulM`. The Lean assumes only Hamilton–Cayley with `Tr` linear, not (3): more general than the page, harmless; the Assumes column « (1)–(3) » could say so. |
| 83.84 | *faithful* | pp. 83–84; the table of p. 92 rechecked entry by entry against `mulM`. |
| 83.85 | *faithful* | p. 85. |
| 83.86 | *faithful* | pp. 85–87. Both lines of (11), (**), the characteristic-2 form and (11') recomputed by hand. |
| 83.87 | *faithful* | pp. 88–90. |
| 83.88 | *faithful* | p. 89. |
| 83.89 | *faithful* | p. 90. |
| 83.90 | *faithful* | pp. 90–91, `disc_Q`, `isUnit_two_mul_sub_of_Q_eq_zero`. |
| 83.91 | *faithful* | p. 92. Book IV has `t² − cc'` in both the struck and the kept matrix; `(uv)² = t·uv − cc'` gives trace `t² − 2cc'`. |
| 83.92 | *faithful* | p. 94, `disc_trace_B`, `deltaPB_eq`. |
| 83.93 | *faithful* | p. 94. |
| 83.94 | *faithful* | p. 95. |
| 83.95 | *to correct* | p. 96. The verdict on the gloss stands (Book IV: « `x` normalise `ku` … i.e. `[x, u] = 0` »; the main equivalence is right, the gloss false, `E₁₁` checks). The added misprint « `k ⊕ ku ⊕ kuv` for `k ⊕ ku ⊕ kv` » (here and in `errata.md`) does not repair the sentence: in `M₂` over a field, `u = E₁₂` nilpotent and `v` nilpotent with `Tr(uv) = 0` force `v ∈ ku` and `uv = 0`, so neither space is a Borel; in the abstract `M(0, 0, 0, 0; 0)` it is `k ⊕ ku ⊕ kuv` that is a subalgebra. Drop the misprint (M4). |
| 83.96 | *faithful* | p. 97, `isAzumaya_nilpotent_iff`. |
| 83.97 | *faithful* | p. 97. The reduction he finds « un peu court » is `v ↦ v − b'/2` when 2 is a unit (`Q` is unchanged, since `det(1, u, v, uv)` is); `isAzumaya_iff` makes it unnecessary. |
| 83.98 | *faithful* | p. 98. |
| 83.99 | *faithful* | p. 98. |
| 83.100 | *faithful* | p. 101. |
| 83.101 | *faithful* | pp. 101–102. Book IV reads « Sur `V`, elles sont égales ! » too; `psi_eq_neg_phi` shows they are opposite, and `discs_ne_rank_two` (`1` against `−1`) meets the hypotheses. |
| 83.102 | *faithful* | p. 102. |
| 83.103 | *faithful* | p. 103. |
| 83.104 | *faithful* | pp. 104–105. |
| 83.105 | *faithful* | p. 106. The fibrewise step checked: `[u, v] ∈ D`, `[u, v] ≠ 0` on each fibre of a Borel, so `μ` is a unit and `det d = μ⁻² det[u, v] = μ⁻²(−Q) = 0`. It answers his doubt for (iii) ⟹ (i) over any ring; correctly marked as ours. |
| 83.106 | *faithful* | p. 107. |
| 83.107 | *faithful* | p. 108. |
| 83.108 | *faithful* | p. 109. |
| 83.109 | *faithful* | p. 109. |
| 83.110 | *faithful* | p. 110. |
| 83.111 | *faithful* | p. 111. |
| 83.112 | *faithful* | pp. 111–112. |
| 83.113 | *faithful* | pp. 112–113. |
| 83.114 | *faithful* | pp. 113–114. |
| 83.115 | *faithful* | pp. 114–115, `rho_example`. |
| 83.116 | *faithful* | p. 115. |
| 83.117 | *faithful* | p. 116. Book IV also hesitates on the sign before `½`. |
| 83.118 | *faithful* | p. 117. |
| 83.119 | *faithful* | p. 118. |
| 83.120 | *faithful* | pp. 118–119. |
| 83.121 | *faithful* | p. 120. |
| 83.122 | *faithful* | pp. 121–123, `Q_idempotents` (`t(t − 1)`). |
| 83.123 | *faithful* | pp. 124–125. |
| 83.124 | *faithful* | pp. 126–129. |
| 83.125 | *faithful* | pp. 130–131. |
| 83.126 | *faithful* | pp. 133–134. |
| 83.127 | *faithful* | p. 136. |
| 83.128 | *faithful* | p. 136. |
| 83.129 | *faithful* | p. 137. |
| 83.130 | *faithful* | pp. 137–139, `twist_root`. |
| 83.131 | *faithful* | pp. 140–141. |
| 83.132 | *faithful with remarks* | pp. 141–142. The Lean column is « — » while the status is *partial* and the note cites `Grothendieck.Folder84.invariants_of_span_eq_top`; presumably because the checker only knows this register's files. Say in the note that the citation is outside the register's files. |
| 83.133 | *faithful* | pp. 142–143. |
| 83.134 | *faithful* | p. 143. |
| 83.135 | *faithful* | pp. 144–146. |
| 83.136 | *faithful* | p. 145. The counterexample rechecked: `w = v − 2uv`, `w² = vw = 0` in `H ⊗ H'`. |
| 83.137 | *faithful* | p. 147. |
| 83.138 | *faithful* | pp. 149–150, `sigma_spec`. |
| 83.139 | *faithful* | p. 151, `sigma_bilinear` (derivation rechecked; the page's third term has `α₁` in both transcriptions). |
| 83.140 | *faithful* | p. 153, `star_spec`. |
| 83.141 | *faithful* | p. 154. |
| 83.142 | *faithful* | pp. 155–156. |
| 83.143 | *faithful* | p. 157. |
| 83.144 | *faithful* | pp. 157–160. |
| 83.145 | *faithful* | pp. 160–162. |
| 83.146 | *faithful* | pp. 163–165. |
| 83.147 | *faithful* | pp. 168–170, `quadratic_product`, `star_root`. |
| 83.148 | *faithful* | p. 170. |
| 83.149 | *to correct* | pp. 171–174, `lambda_retraction`. The page states a correspondence (λ-sections ↔ λ-retractions, « On récupère `π` par `u` »). The Lean proves only that `u^π = λx − πε(x)` is a λ-retraction; the inverse map (well defined when `ε` is onto) is not stated. Status *partial*, or add the converse (M5). |
| 83.150 | *to correct* | p. 175, `lambda_pairing`. Hypothesis `h1` is required for every `α₁ ∈ E`, not only `α₁ ∈ E₁° = ker ε` as on the page; with `x₁ = 0` it forces `f(x, ·) = f°(x, u₂(·))` on all of `E`, i.e. the special pairing of p. 177, and the conclusion is then the instance `x₁ = 0`. The register says « `n = 2` only » but not this strengthening (M5). |
| 83.151 | *faithful* | pp. 177–178. |
| 83.152 | *faithful* | pp. 179–180. |
| 83.153 | *faithful* | p. 183, `tau_add`. |
| 83.154 | *faithful* | pp. 184–185, `tau_sub`. |
| 83.155 | *faithful* | p. 187, `delta_sq_gram`. |
| 83.156 | *faithful* | p. 188. Book IV has the same boxed `Π`; at `x = y = z = 1`, `Π = 8`, `ττ' = 4`, and `Σ² − Δ² = 16 = 4(Π − 4cc'c'')`. |
| 83.157 | *faithful with remarks* | pp. 189–191. In characteristic 0 this is the classical description of the invariants of three `2 × 2` matrices: the nine `b, c, t` are algebraically independent and `Tr xyz` satisfies one monic quadratic, so the ring is free of rank 2 over them. The register names authors only; give checkable references (e.g. Sibirskii, Siberian Math. J. 9 (1968); Formanek, *The polynomial identities and invariants of n × n matrices*, CBMS 78, 1991) and say whether *conjecture* still fits a statement known in characteristic 0 (M6). |
| 83.158 | *faithful* | p. 191. |
| 83.159 | *faithful* | p. 192. |
| 83.160 | *faithful* | p. 193. |
| 83.161 | *faithful* | pp. 196–198, `trace_pow_succ_succ`. |
| 83.162 | *faithful* | p. 198. |
| 83.163 | *faithful* | p. 200. |
| 83.164 | *faithful* | p. 202. |
| 83.165 | *faithful* | p. 204, `sigma_edge`. |
| 83.166 | *to correct* | p. 206. The row quotes « Trop lourd »; in our transcription the circled margin is on p. 202 (with the twelve relations of 83.164), not on p. 206, which ends on « 32 relations ! ». Move the quotation to 83.164. |
| 83.167 | *faithful* | pp. 208–216. |
| 83.168 | *faithful* | p. 218. Book IV confirms the matrix (blocks `[[−1, 2, 2], [2, −1, 2], [2, 2, −1]]`, identity off the diagonal) and « `= 728` »; the eigenvalues of `M` are `3, −3, −3`, so `det(M² − 1) = 8³ = 512`. |

Counts: 168 lines; *faithful* 153, *faithful with remarks* 8, *to correct* 7.

## Main comments

**M1. 83.75 is doubted on the page, not asserted.**
- Location: p. 77; register 83.75, § 1 (« Fourteen statements are false »), § 3 VIII, § 5.5, `errata.md`.
- Observation: Book IV reads the margin « si `x, y` commutent seulement ??? À vérifier ! » beside the
  boxed relations; our transcription has no trace of it, yet the register's label quotes it. With
  the margin, the page suspects the relation is true only for commuting `x, y`. The suspicion is
  right: the relation holds iff `κ = 2`.
- Evidence: `Grothendieck.Folder83Rank4.fricke_corrected` (exact identity with `2(κ − 2)`);
  `Grothendieck.Folder83Rank4.page77_relation_false` (non-commuting example).
- Action: do not count 83.75 among the statements false as written. Give it a status that records
  the margin (*proved* for the restricted relation, the commuting case following from
  `fricke_corrected` with `κ = 2`, or *partial*), move its errata row to a « doubted on the page »
  line, change « Fourteen » to thirteen in § 1, recompute the totals, and add the p. 77 margin to
  `review/transcriptions.md` as a difference (ours lacks it).

**M2. The margin of p. 63 (83.60).**
- Location: p. 63; register 83.60, `review/transcriptions.md` row « 83, 63 ».
- Observation: `−σρ_sσ = σρ_sσ⁻¹` because `σ² = −1`; it is unipotent. Both transcriptions say the
  same thing (Book IV as an equality). The real tension is « `Tr uu' = −1` », which is the value for
  the nilpotent parts `u − 1`, `u' − 1`, while the unipotents give `+1`.
- Evidence: checked by hand (`Tr((1 + N)(1 + N')) = 2 + Tr(NN')`, `Tr(φ(x)φ(y)) = −(x ∧ y)²` from
  `Grothendieck.Folder83Rank4.trace_phi_mul`).
- Action: rewrite the note and the transcriptions row; keep *reading to check* for the trace value
  if wished, or record it as a slip between unipotents and their nilpotent parts.

**M3. The ten-quantity relation of p. 77 exists (83.79).**
- Location: p. 77; register 83.79; modern reading, footnote at the end of § VIII (`83.modern.tex`,
  around line 1108).
- Observation: ten invariant functions on a 9-dimensional quotient are algebraically dependent,
  so « il doit y avoir une relation » is true (the integer coefficients come from clearing
  denominators). The footnote's argument (the trace of `xyz` is a root of a quadratic) shows that
  `δ(xyz)` is not a polynomial in the shorter `δ`'s, which is the boxed `Q` question, not this one.
- Evidence: checked by hand (transcendence degree; the page's own counts « neuf paramètres », and
  « 14 fonctions … dimension 13 » on p. 192).
- Action: correct the note of 83.79 and the footnote; keep *not formalised*.

**M4. The misprint attached to 83.95.**
- Location: p. 96; register 83.95; `errata.md`, misprints table.
- Observation: replacing `kuv` by `kv` does not make « `u, v` engendrent une sous-alg. de Borel »
  true; with `t = 0`, `v ∈ ku` in `M₂` over a field. The sentence is loose, his conclusion
  (`M(0, 0, 0, 0; 0)` is not Azumaya) is unaffected.
- Evidence: checked by hand (`Tr(E₁₂v) = v₂₁`; in `M(0, 0, 0, 0; 0)`, `u·uv = uv·u = 0`).
- Action: remove the misprint row and the clause in the note of 83.95.

**M5. Two statuses in § XI rest on thin Lean (83.149, 83.150).**
- Location: pp. 171–177; register 83.149, 83.150.
- Observation: `lambda_retraction` proves one direction of a correspondence; `lambda_pairing`
  assumes the pairing identity for all `α₁ ∈ E` instead of `α₁ ∈ ker ε`, which forces a special `f`
  and makes the conclusion an instance of the hypothesis.
- Evidence: the two Lean statements as read.
- Action: 83.149 *partial* (or prove the inverse map, given `ε` onto); for 83.150 add `ε₁ α₁ = 0`
  to `h1` (with `f°` on `ker ε₁ × ker ε₂`) or say in the note that the hypothesis is strengthened.

**M6. References for 83.157.**
- Location: pp. 189–191; register 83.157.
- Observation: the classical result is named by authors only, and the status *conjecture* sits
  oddly with a statement that holds in characteristic 0. His « à vérifier » concerns the
  structure over an arbitrary base, which is the open part.
- Evidence: none in Lean; literature as cited above (to be checked by whoever edits the row).
- Action: give exact references; split « true in characteristic 0 (reference) » from « over `ℤ`:
  not checked ».

**M7. Declarations outside the register's files.**
- Location: register header, 83.56.
- Observation: `Literature/Geometry/Alderliefste2612_00011v4SupportPlanes.lean` carries
  `@[montpellier "83, 59–60"]` on `M_matrix_sq` and `M_smul`; the register does not mention them.
- Evidence: `git grep 'montpellier "83'` on GAP origin/main.
- Action: one sentence under 83.56 (in prose, so `check_register.py`, which reads only the
  register's five files, is not affected).

## Minor points

- 83.20: Assumes column should read « braid relation » (see the table).
- 83.43: say that identifying `ρ_{ijkl}` with the classical cross-ratio is the reading's.
- 83.61: the convention `φ^{λe} = λφ^e` against the model `(x ∧ z)/e`.
- 83.83: the Lean needs neither (3) nor `Tr 1 = 2`.
- 83.132: explain the empty Lean column.
- 83.35: the corrected form `u(λ)(ρ') = ρ(λ²)` would let the row be *corrected* if proved.

## What was verified and what was not

Verified: every status-table row against our transcription; Book IV on every page where a verdict
is *refuted*, *corrected* or *reading to check*, and on pp. 63, 64–65, 77, 96, 101–102, 116; every
Lean statement cited in the five files, read against the page (hypotheses listed above where they
differ); the counterexamples recomputed by hand (pp. 2, 27, 34, 69–70, 77, 92, 96, 101, 188, 218).
Not verified: the facsimile (not opened); the identification of the two graphs with the icosahedron
(the register does not claim it); the literature of M6; nothing was compiled.

## Verdict

A careful register. The fourteen « false as written » become thirteen once the margin of p. 77 is
taken into account; every other refutation stands under both transcriptions with a counterexample
that meets all hypotheses of the page. The corrections asked are local: two notes (83.60, 83.79),
one misprint row, two statuses in § XI, one misplaced quotation.

## Answers

22 December 2026, GAP [#328](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/328)
(squash-merged as `103ed10`) and the edition commit that adds this section. Every claim was
checked against the facsimile where it turns on a reading (pp. 63, 77, 96, 202; crops not kept),
both transcriptions and the Lean.

| Item | Answer |
|---|---|
| 83.75, M1 | Agreed on the verdict, not on the evidence: our transcription has the margin (« si `x, y` commutent seulement ??? », « À vérifier ! », in a note of p. 77), as Book IV and the facsimile do; the stroke joins it to the third relation. The page restricts and doubts the relation, so it is not false as written. New in #328: `page77_relation_of_commute` (the relation for commuting `x, y`), `delta_relation_defect` (the exact form with `2(κ − 2)` in terms of `δ`), `page77_relation_noncomm` (a non-commuting pair satisfies it: the « seulement » is too strong). Status *corrected* → *proved*; `fricke_corrected`, a pure correction, lost its page attribute; `page77_relation_false` keeps it as the counterexample to the general form, which confirms his doubt. « Fourteen » → thirteen in § 1; errata row moved to a « doubted on the page » line; § 3 VIII and § 5.5 rewritten. |
| 83.60, M2 | Agreed. `−σρ_sσ = σρ_sσ⁻¹` (`σ² = −1`), unipotent; on the facsimile it is written under `σρ_sσ⁻¹`. The note now says the doubt is « `Tr uu' = −1` »: `Tr(uu') = 2 + Tr(NN')` is `1` on the basic pair (by hand), `−1` being the value for the nilpotent parts (or for `ρ_s · σρ_sσ`). *Reading to check* kept for that value; `review/transcriptions.md` updated. |
| 83.79, M3 | Agreed: ten invariant functions on a 9-dimensional quotient are algebraically dependent, so the relation exists (his « neuf paramètres »). Note rewritten; *not formalised* kept. The footnote of the modern reading (`transcripts/83/83.modern.tex`, § VIII) conflates it with the boxed `Q`; the reading is not edited from the register, the correction is left to its own revision. |
| 83.95, M4 | Agreed. The facsimile reads `kuv`; in `M₂` over a field `u, v` nilpotent with `Tr(uv) = 0` lie on one line, and in `M(0, 0, 0, 0; 0)` `k ⊕ ku ⊕ kuv` is a subalgebra, so `kv` repairs nothing. Misprint row removed from `errata.md`, clause removed from the note; the gloss stays *corrected*. |
| 83.149, M5 | New `lambda_section_of_retraction` (#328): for `ε` onto, every `λ`-retraction comes from a unique `λ`-section, `πε(x) = λx − u(x)`, as p. 174 says. Both directions in Lean, *proved* kept. |
| 83.150, M5 | `lambda_pairing` now assumes the identity only for `α₁ ∈ ker ε₁`, as on p. 175, and concludes on `ker ε₁ × E₂°` (#328; the theorem keeps its name). The note says so and that `f°` is given on `E₁ × E₂`. *Partial* (`n = 2`) kept. |
| 83.166 | Agreed, confirmed on the facsimile: « Trop lourd » is circled at the top of p. 202. The quotation moved to 83.164. |
| M6, 83.157 | References given in the note (Sibirskii 1968; Procesi 1984; Formanek, CBMS 78, 1991; not re-read here). *Conjecture* kept for the part he leaves « à vérifier », the structure over an arbitrary base; the note says the characteristic-0 statement is classical. |
| M7, 83.56 | One sentence in the note: the two declarations of the Literature file carry « 83, 59–60 », repeat `phi_basic`, check an AI-produced paper and are not evidence for the page. No Lean change (Literature files are checks only). |
| 83.20 | Assumes column: « braid relation ». |
| 83.35 | Note: under the conjugate reading the slip is the exponent, `u(λ)(ρ') = ρ(λ²)` (by hand, not in Lean, so *refuted* stays). |
| 83.43 | Note: the identification of his `ρ_{ijkl}` with the classical cross-ratio is the reading's. |
| 83.61 | Note: the page's convention `φ^{λe} = λφ^e` against `λ⁻¹` in the explicit model. |
| 83.83 | Assumes: Hamilton–Cayley with `Tr` linear; the note says the page assumes (1)–(3). |
| 83.132 | Note explains the empty Lean column. |

New totals for folder 83: proved 47, corrected 9, refuted 4, partial 57, not formalised 43,
conjecture 2, reading to check 6; 168 rows; thirteen statements false as written.
`python3 scripts/check_register.py --gap` on GAP `origin/main` (`103ed10`): OK for this register.
