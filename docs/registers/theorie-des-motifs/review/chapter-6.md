# Review of chapter 6 (folder 15): arithmetic theory

- Date: 21 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `0b7d5bf71b4f8fac351faef7069a32b724afb228` (GrothendieckArchivesProofs origin/main;
  the folder-15 Lean is that of GAP #306, unchanged since); register at edition commit
  `0712d50d399a5bd2dd5d73df04cdc14484acbfc4`
- Register: [chapter-6-arithmetic-theory.md](../chapter-6-arithmetic-theory.md)
- Sources read: our transcription `transcripts/15/batch-01` to `batch-11` on the pages of the rows
  checked below (pp. 4, 13, 15–17, 23, 25, 29, 39, 43–47, 55, 69, 93, 95, 101–103, 107, 109, 116,
  127–132, 158, 172, 177, 190, 202); Book II scans `15_scan005`, `018`, `030`, `046`, `056`, `070`,
  `108`, `117`, `131`, `159` (scan = page + 1); the facsimile `archives/batches/15/` on pp. 45 and 69
  (no crop committed); the Lean files `Folder15WeilNumbers.lean` and `Folder15Arithmetic.lean`
  (every statement read, proofs read for the proved rows; nothing compiled or elaborated); the
  Mathlib names the register cites, in the pinned Mathlib.

These are working notes, in part sketches of a conjectural theory: most of pp. 1–13, 83–124 and
134–226 assume a category of motives, and many open points carry his own « ? », « à vérifier » or
« sans doute » (pp. 35, 107, 173, 190, 202). The register treats those as questions, which is right.
Of the statements it calls false or overstated, the ones checked here (pp. 17, 29, 39, 45, 55, 69,
158) are written as transcribed and not struck; on pp. 45 and 69 the facsimile confirms it.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 15.1 | *faithful* |  |
| 15.2 | *faithful* |  |
| 15.3 | *faithful* |  |
| 15.4 | *faithful with remarks* | Lean checked: `sq_mem_of_torsion` asks `\|λ\|² = p^ν` at one embedding only (a weaker hypothesis than the page's « tout conjugué »), and for `n = 0` its conclusion is empty, which is harmless; with `torsion_classes` and `sqrt_class_ne_one` the torsion of `Γ'` is `{1, [p^{1/2}]}`, as the page says. Book II agrees on the page. |
| 15.5 | *faithful* | The slip `i\|μ_2 → H^0` is real (a section must land in `H`, outside `H^0`); Book II reads the same. `splitting_bijective` is the character-side dual. |
| 15.6 | *faithful* |  |
| 15.7 | *faithful* |  |
| 15.8 | *faithful* |  |
| 15.9 | *faithful* |  |
| 15.10 | *faithful* |  |
| 15.11 | *faithful* |  |
| 15.12 | *faithful* |  |
| 15.13 | *faithful* |  |
| 15.14 | *faithful with remarks* | `weight_eps` is the one-line computation `\|p^n\|² = p^{2n}`; `i^*`, `ε^*` are not defined as maps. That is all the page writes (« `\|λ\| = p^{i^*(λ)/2}` », « `ε^*(1) = p` »), so *proved* stands; the row could say the Lean statement is the computation. |
| 15.15 | *faithful* | `weilUnit_eq` checked; his argument. |
| 15.16 | *faithful* |  |
| 15.17 | *faithful* |  |
| 15.18 | *faithful* |  |
| 15.19 | *faithful* |  |
| 15.20 | *faithful with remarks* | p. 17 read in both: « classes d'isomorphie d'algèbres d'Azumaya sur `A` … i.e. … `Br(K)` », not struck. Our note says `Br(K)` is written over an `A`; Book II leaves the order of the overwrite open. Under either reading the « i.e. » forgets the degree, as the row says, and the correction (central simple algebras up to isomorphism, every maximal order of one `E` giving the same category) is right. The row could add that p. 15 says Azumaya « sur `K` », p. 17 « sur `A` »: read literally (Azumaya over `A`), the class would lie in `Br(A)`, not in all of `Br(K)`. |
| 15.21 | *faithful* |  |
| 15.22 | *faithful* |  |
| 15.23 | *faithful* |  |
| 15.24 | *faithful* |  |
| 15.25 | *faithful* |  |
| 15.26 | *faithful* |  |
| 15.27 | *faithful* |  |
| 15.28 | *faithful* |  |
| 15.29 | *faithful* | `isSquare_iff_toZMod` checked (Hensel, `ℓ ≠ 2`); what is missing is listed. |
| 15.30 | *faithful with remarks* | True (units `±p^ℤ` mod squares, `Pic = 0`; fppf Kummer also covers `p = 2`). The row is accurate; « elementary » applies to the units side only, the identification with `H^1(ℤ[1/p], μ_2)` is Kummer theory, not in Mathlib (see M6). |
| 15.31 | *faithful* | Same Lean as 15.29. `ρ` is indeed injective (some `ℓ` makes `p`, `−1`, `−p` non-squares). |
| 15.32 | *faithful* |  |
| 15.33 | *faithful* | p. 25 read: the N.B. and the commutative case are as the row says; true. |
| 15.34 | *faithful* |  |
| 15.35 | *faithful* |  |
| 15.36 | *faithful* | p. 29 read in both: « `π_0 = 1` (tt bimodule … biinversible … est trivial) », asserted, not struck. For `E` ramified at the local `A` the two-sided prime `P` of the maximal order is a non-trivial invertible bimodule (`P^e = pO`), so `π_0 = ℤ/e`, his own p. 69. Correct. |
| 15.37 | *faithful* |  |
| 15.38 | *faithful* |  |
| 15.39 | *faithful* |  |
| 15.40 | *faithful* |  |
| 15.41 | *faithful* |  |
| 15.42 | *faithful* | p. 39: the bracket « `= H^1(ℤ_p, μ_2)` » is added over a struck first term, so it is final. Kummer gives `H^1(ℤ_p, μ_2) = ℤ_p^*/ℤ_p^{*2}` (`Pic ℤ_p = 0`), while `ℤ_p^*/ℤ_p^{*2} × ℤ/2 = ℚ_p^*/ℚ_p^{*2} = H^1(ℚ_p, μ_2)`. Row right. |
| 15.43 | *faithful* |  |
| 15.44 | *faithful* |  |
| 15.45 | *faithful* |  |
| 15.46 | *faithful with remarks* | Lean checked: `AdjoinRoot (cyclotomic 8 (ZMod 3))` is literally `𝔽_3[T]/Φ_{3^2-1}`, and `(T²+T+2)(T²+2T+2) = T⁴+3T³+6T²+6T+4 ≡ T⁴+1`. See M1: the sentence is a proposed definition (« On veut s'en tirer en définissant »; Book II reads « On peut »), left with a trailing dash and dropped on p. 47 without comment; the page does not notice the problem. *Refuted* is right for the formula (it fails at `n = 2` for every `p ≥ 3`, since `φ(p²−1) = 2` only for `p = 2`); the row should say it is a tentative definition and name the modern fix (Conway polynomials, a coherent choice of one irreducible factor of each `Φ_{p^n−1}`). |
| 15.47 | *faithful* |  |
| 15.48 | *faithful* |  |
| 15.49 | *faithful* |  |
| 15.50 | *faithful* |  |
| 15.51 | *to correct* | p. 55. The correction « `R` = `ℤ[√−p]`, the ring of integers only for `p ≡ 1, 2 mod 4` » is right. But « `F² + p = 0` over `𝔽_p` needs `p ≥ 5` (by hand) » is false: `y² + y = x³` over `𝔽_2` (3 points) and `y² = x³ − x` over `𝔽_3` (4 points) are supersingular with trace `0`, so `F² + p = 0` for `p = 2, 3` too. What holds: for `p ≥ 5` every supersingular curve over `𝔽_p` has trace `0`, hence `F² + p = 0`; for `p = 2, 3` trace `0` occurs but is not forced. Correct the row, the status-table note and the errata line. |
| 15.52 | *faithful* |  |
| 15.53 | *faithful* |  |
| 15.54 | *faithful* |  |
| 15.55 | *faithful* |  |
| 15.56 | *faithful* |  |
| 15.57 | *faithful* |  |
| 15.58 | *faithful* |  |
| 15.59 | *faithful* |  |
| 15.60 | *faithful* | Facsimile p. 69 viewed: « `j = 0` ou `j = 12³` (où on trouve `ℤ/4ℤ` resp. `ℤ/6ℤ` si `p ≠ 2, 3`) », not struck, as both transcriptions. The pairing is inverted (Silverman, AEC, Th. III.10.1: `j = 0` gives `μ_6`, `j = 1728` gives `μ_4`). Row right. |
| 15.61 | *faithful* | `ZMod.exists_sq_eq_neg_one_iff` (`IsSquare (−1 : ZMod p) ↔ p % 4 ≠ 3`) checked in Mathlib. |
| 15.62 | *faithful* |  |
| 15.63 | *faithful* |  |
| 15.64 | *faithful* |  |
| 15.65 | *faithful* |  |
| 15.66 | *faithful* |  |
| 15.67 | *faithful* |  |
| 15.68 | *faithful* |  |
| 15.69 | *faithful* |  |
| 15.70 | *faithful* |  |
| 15.71 | *faithful* |  |
| 15.72 | *faithful* |  |
| 15.73 | *faithful* |  |
| 15.74 | *faithful* |  |
| 15.75 | *faithful* | `sq_eq_of_mem`, `isWeilien_of_allNormSq` checked. The N.B. on `p^{1/4}` is right: `\|λ\|² = p^{1/2}` is not rational, so the Corollary's hypothesis fails. |
| 15.76 | *faithful* | `weilNumber_tfae` checked: (ii bis) as `CondC (Q^m) φ₀ (x^m)`, `m > 0`, matches « `λ^n ∈ 𝐐'(i)`, `λ^n λ̄^n = q^{in}` »; Lean fixes `Q = q^i`, the page's « ∃ `i` » quantifies both sides alike. |
| 15.77 | *faithful with remarks* | p. 95: statement with « où `h ∈ ℕ*` », proof gives `2h`, as the row says. The margin « Plus précisément … » claims that the divisors of norm-1 elements are exactly the divisors of norm 0 (our reading « norme `1` » is uncertain). Read exactly it is false (`𝔭 − 𝔭'` itself need not be principal); it holds up to finite index, which is what the row's « (up to torsion) » says. The row should say the margin overstates and the « up to torsion » is the reading's. |
| 15.78 | *faithful* | `rootOfUnity_of_isIntegral` checked; the integrality hypothesis replaces the non-splitting, as said. |
| 15.79 | *faithful* |  |
| 15.80 | *faithful* |  |
| 15.81 | *faithful* |  |
| 15.82 | *faithful with remarks* | Lean checked (`IsWeilNumber.of_pow`, `IsWeilNumber.pow`). The margin « `M(q) ≃ ℤ × M°(q)` si … `r` pair » is not a slip: under its hypothesis it is true, and it is true for every `q` (`q^{1/2}` is a Weil `q`-number of weight 1). The errata line should say the hypothesis is unnecessary rather than wrong. |
| 15.83 | *faithful* | True as the row says: the weight-0 condition does not depend on `q`, the transition maps are `λ ↦ λ^m`, the limit is `M° ⊗ ℚ`, and `λ ⊗ 1/n ↦ λ^{1/n} mod U` is an isomorphism onto `P/U`. |
| 15.84 | *faithful* |  |
| 15.85 | *faithful* |  |
| 15.86 | *faithful* | `totallyImaginary_iff` checked. Both transcriptions read the gloss « `a = x + x̄` » under `x² + ax + b = 0`, so the sign slip is on the page. |
| 15.87 | *faithful* | `condB_tfae` checked: 1) drops « et `x x̄` » (his margin: a consequence), 2) and 2') as on the page, `y` the page's `x̄`, assumed in the field. |
| 15.88 | *faithful with remarks* | « négatif » read `≤ 0`: in French « positif, négatif » are `≥ 0`, `≤ 0`, and B) writes « str. » when he means strict, so the reading is the page's own usage. `totallyPositive_of_isWeilien` adds `x ≠ 0` and concludes `> 0`; with French « positif » (`≥ 0`) the page needs no such hypothesis. Harmless; say so in the row. |
| 15.89 | *faithful* |  |
| 15.90 | *faithful* |  |
| 15.91 | *faithful* |  |
| 15.92 | *faithful* |  |
| 15.93 | *faithful with remarks* | Lean checked: `Primitive` and `QuotTorsionFree` are on `ℤ^n = X(G°)`; ours reads « caractères `G → G_m` », Book II « `G^0 → G_m` » (recorded). The page's last step (« si `j(μ_2) = 0` alors `j = 2j'`, `εj' = id`, donc (ii) ») is not in Lean though it is one line (`⟨ε, j'⟩ = 1` forces primitivity); the row could say so. |
| 15.94 | *faithful* | « carré » without « pas » in both transcriptions. `torsion_of_square` checked: torsion of `X/ℤ·2χ` is `{0, χ̄}`, `χ̄ ≠ 0`; with `quotTorsionFree_iff_primitive` and `not_primitive_iff` this gives (i) ⟺ (ii) of Prop. 2 on characters. |
| 15.95 | *faithful* |  |
| 15.96 | *faithful* |  |
| 15.97 | *faithful* | `cocycle_coboundary_U1` and `bijective_of_equivariant` checked; « donc bijective » is literally the torsor lemma. |
| 15.98 | *faithful* |  |
| 15.99 | *faithful* |  |
| 15.100 | *faithful* |  |
| 15.101 | *faithful* |  |
| 15.102 | *faithful* | `totNonneg_iff`, `totLE_isOrder`, `isTotallyReal_closure_iff` checked against the Définition and Scholie (Subfield.closure `{x}` is `ℚ(x)` in characteristic 0); the clause on fields generated by subfields or elements is Mathlib's `isTotallyReal_iSup`. |
| 15.103 | *faithful* | `abelianization_sq_eq_one` checked; p. 128 « il est engendré » refers to `H`, as read. |
| 15.104 | *faithful* | `card_eq_two_of_generators_eq` checked against his (i) ⟹ (ii). |
| 15.105 | *faithful* | `NumberField.IsCMField.of_isAbelianGalois` exists in the pinned Mathlib (`CMField.lean`). |
| 15.106 | *faithful with remarks* | Faithful (M2). Lean checked: (a), (b) via A) of p. 107, (b'') and (c) via `IsWeilien` match the page; (b') is encoded as (b'') with `a := λ + Q/λ` and `\|λ\|² = Q`, the field `ℚ(a)` being implicit (its equation `T² − aT + Q`). Withdrawing « `Q > 0` » was right: for `Q < 0` each of (a)–(c) fails (in (b'') `4Q − a² < 0` at every embedding). Book II reads `T² − a_αT + Q_α` and « (qui peut être égale à `λ_α`) » where ours has a struck index and « [qui est égale : `λ̄_α`] »; no effect. |
| 15.107 | *faithful with remarks* | `remarque_131` does not state the end of p. 132, « `ℚ(λ')` (purement) imaginaire et contienne `K` », which is immediate (`λ = λ'^i` non-real at every embedding, `K = ℚ(a) ⊂ ℚ(λ) ⊂ ℚ(λ')`). Add it to the row's list of what is not in Lean, beside integrality. |
| 15.108 | *faithful* |  |
| 15.109 | *faithful* |  |
| 15.110 | *faithful* |  |
| 15.111 | *faithful* | `index_ker_norm_dvd_two` checked. |
| 15.112 | *faithful* |  |
| 15.113 | *faithful* | Both Mathlib names exist (`IsCMField.units_rank_eq_units_rank`, `IsCMField.indexRealUnits_eq_one_or_two`). |
| 15.114 | *faithful* |  |
| 15.115 | *faithful* |  |
| 15.116 | *faithful* |  |
| 15.117 | *faithful* |  |
| 15.118 | *faithful* | `cm_condition_symmetric` checked. |
| 15.119 | *faithful* | `index_stabilizer_le_choose` checked; `2^d ≤ C(2d, d)`, so the reflex bound is sharper, as said. |
| 15.120 | *faithful* |  |
| 15.121 | *faithful* |  |
| 15.122 | *faithful* | `psi_ratCast` checked (a `simp` statement, which is what « trivialement vérifiée » asks). |
| 15.123 | *faithful* |  |
| 15.124 | *faithful* |  |
| 15.125 | *faithful* |  |
| 15.126 | *faithful* | True by signs at the real places, as the row says; Book II's « `α \| r_1` » would be wrong and ours « `α ≤ r_1` » is right (already in `review/transcriptions.md`). |
| 15.127 | *to correct* | p. 158 gives two descriptions of the kernel of `Gal^{ab} → Pic(A)`: « `A^*(Ẑ)/E°` » « ou encore » `A^*(Ẑ × ℝ^*)/A^*(ℤ)` modulo the connected component. The second is right (up to closure): `(Â^* × {±1}^{r_1})/Ē`. The first is not equal to it: `Â^*/\overline{E°}` is a subgroup with quotient `{±1}^{r_1}/sign(E) = Ker(Cl^+(A) → Pic(A))`. So the slip is the « ou encore », and the page's `Pic(A)` is right with its second kernel. The row and errata (« narrow class group by `Â^*/\overline{E°}` ») give one correct form but call the description off as a whole; say instead that the two kernels differ, the second (with closure) being the right one for `Pic(A)`, the first for the narrow class group. His margin « vérification » flags it. |
| 15.128 | *faithful* |  |
| 15.129 | *faithful* |  |
| 15.130 | *faithful* |  |
| 15.131 | *faithful* |  |
| 15.132 | *faithful* |  |
| 15.133 | *faithful* | `dvd_one_sub_pow_iff` checked; margin « `w_ℓ(q)` = ordre de `q` mod `ℓ` ». The Lean holds without `ℓ` prime. |
| 15.134 | *faithful* |  |
| 15.135 | *faithful* |  |
| 15.136 | *faithful* |  |
| 15.137 | *faithful with remarks* | True (units `±∏ p^ℤ`, `ℤ[1/S]` principal). As for 15.30, only the units side is elementary; `H^0`, `H^1` of `𝔾_m` on the compactified `Ū` are Artin–Verdier, not in Mathlib (see M6). |
| 15.138 | *faithful* |  |
| 15.139 | *faithful* |  |
| 15.140 | *faithful* |  |
| 15.141 | *faithful* |  |
| 15.142 | *faithful* |  |
| 15.143 | *faithful* |  |
| 15.144 | *faithful* |  |
| 15.145 | *faithful* |  |
| 15.146 | *faithful* |  |
| 15.147 | *faithful with remarks* | Status fine but not « named »: this is his own expectation (« sans doute »), not a known conjecture. The row should say so, and that the `ℓ`-adic part is Lang's theorem plus Hensel (torsors under a smooth group scheme over `ℤ_ℓ` with connected special fibre are trivial), which would apply if the integral motivic group were such a scheme over `ℤ_ℓ`; the uniqueness of `T_∞(k)` is open in any framework. |
| 15.148 | *faithful* |  |
| 15.149 | *faithful* |  |
| 15.150 | *faithful* |  |
| 15.151 | *faithful* |  |
| 15.152 | *faithful with remarks* | Status *conjecture* for the integral structure is right, but for the realisations of a variety over `ℝ` both « à vérifier » are theorems: the Artin comparison is compatible with `F_∞` (complex conjugation on `X(ℂ)`) acting on Betti cohomology and the Frobenius at the real place acting on `ℓ`-adic cohomology, and the de Rham conjugation is `F_∞ ⊗ c` (P. Deligne, Valeurs de fonctions L et périodes d'intégrales, Proc. Sympos. Pure Math. 33, part 2, 1979, § 0–1). Name it as settled for realisations. |
| 15.153 | *faithful* | Reference right (Topology 8, 1969). |
| 15.154 | *faithful* | His circled « faux » read in ours. |
| 15.155 | *faithful* |  |
| 15.156 | *faithful* |  |
| 15.157 | *faithful* |  |
| 15.158 | *faithful* |  |
| 15.159 | *faithful* |  |
| 15.160 | *faithful* |  |
| 15.161 | *faithful* | `nonempty_limit` checked. |
| 15.162 | *faithful* |  |
| 15.163 | *faithful* |  |
| 15.164 | *faithful* |  |
| 15.165 | *faithful* |  |
| 15.166 | *faithful* |  |

Counts: 166 rows; *faithful* 150, *faithful with remarks* 14, *to correct* 2 (15.51, 15.127).

## Main comments

**M1.** Location: 15.46, p. 45. Observation: the sentence is an intention, not an assertion he
tests: « On veut s'en tirer en définissant *canoniquement* un `𝔽_{p²}` (ou … un `𝔽̄_p`, si on y
tenait …) par les polynômes cyclotomiques », then the formula `𝔽̄_p = lim (𝔽_{p^n} = 𝔽_p[T]/Φ_{p^n−1})`
followed by a dash, at the foot of the page. Book II reads « On peut »; on the facsimile the
verb's first letter has no descender, unlike the « p » of « par » on the next line, so « veut » is
the better reading. Nothing on pp. 45–47 tests it: p. 47 goes on with the gerbe « au signe près »,
and the struck margin of p. 45 (the crystal descends canonically to `𝔽_{p²}`) is the only trace of
why he wanted a canonical `𝔽_{p²}`. He does not notice the problem. The formula is false at the first
case he names for every `p ≥ 3` (`Φ_{p²−1}` has `φ(p²−1)/2 ≥ 2` factors), true only for `p = 2`,
`n = 2`. Evidence: `not_isField_adjoinRoot_cyclotomic`, `cyclotomic_eight_zmod_three`; facsimile.
Action: keep *refuted*; say in the row that it is a proposed definition left unfinished, record
« veut / peut » in `review/transcriptions.md`, and name the repair: a coherent choice of one
irreducible factor of each `Φ_{p^n−1}`, which is what Conway polynomials do (L. S. Heath,
N. A. Loehr, J. Symbolic Comput. 38, 2004).

**M2.** Location: 15.106, pp. 130–131. Observation: `weil_tfae` is faithful: five conditions as on
the page, `Q ∈ ℚ^*` with only `Q ≠ 0` assumed, his proof (`a = λ + Q/λ`, `N_{𝕃/𝕂}` for (c) ⟹ (a)).
`IsWeilien` (∃ `y`, `conj (φ x) = φ y` for every `φ`) is exactly « all conjugates of `τ` agree on
`x` » (condition (i) of p. 128), since `τx ∈ ℚ(x)` for `x ∈ 𝕃`. The withdrawal of the earlier
« `Q > 0` needed » note and its errata line was right: for `Q < 0` every condition fails, so the page's
`ℚ^*` is no slip. A model: `K = ℚ(i)`, `x = 1 + i`, `Q = 2`. Evidence: `weil_tfae`; checked by
hand. Action: none (the (b') encoding could be named in the docstring).

**M3.** Location: 15.51, p. 55. Observation: « `F² + p = 0` over `𝔽_p` needs `p ≥ 5` » (row, table
note and errata) is false: trace-0 supersingular curves exist over `𝔽_2` (`y² + y = x³`) and `𝔽_3`
(`y² = x³ − x`). Evidence: checked by hand (point counts 3 and 4). Action: replace by « for `p ≥ 5`
every supersingular curve over `𝔽_p` has trace 0; for `p = 2, 3` trace 0 occurs but is not forced ».

**M4.** Location: 15.127, p. 158. Observation: the page's second description of the kernel
(`(Â^* × K_∞^*)/E` modulo the connected component) is right for an extension of `Pic(A)`; the slip
is the « ou encore » identifying it with `Â^*/E°`, which is the kernel for the narrow class group.
Evidence: checked by hand (class field theory: `Gal^{ab} = 𝔸_K^*/\overline{K^* K_∞^{*,0}}`).
Action: rewrite the row and the errata line accordingly; keep *not formalised*.

**M5.** Location: the hand-found errors pp. 17, 29, 39, 69 (15.20, 15.36, 15.42, 15.60).
Observation: each is asserted as finally written (p. 17: `Br(K)` over an `A`; p. 29: « `π_0 = 1` »
then « Mais il vient `π_1 = A^*` »; p. 39: the bracket overwrites a struck term; p. 69: facsimile
viewed) and each correction is right. p. 17 also says Azumaya « sur `A` » where p. 15 has « sur
`K` ». Evidence: transcriptions, Book II, facsimile p. 69; Silverman, AEC, Th. III.10.1. Action:
15.20 one sentence (« sur `A` » / « sur `K` »); the others none.

**M6.** Location: § 5 item 6 of the register, the six rows 15.30, 15.33, 15.77, 15.83, 15.126,
15.137. Observation: all six are true, as stated (15.77 with its « où `h ∈ ℕ*` »). « Elementary, by
choice of scope » is accurate for 15.77, 15.83, 15.126 and the commutative case of 15.33; for 15.30
and 15.137 only the units side is elementary, the identification with `H^1(ℤ[1/p], μ_2)` and
`H^0, H^1(Ū, 𝔾_m)` needs Kummer and Artin–Verdier theory, and 15.33's Morita equivalence needs
non-commutative Morita theory; the rows themselves say so. Evidence: checked by hand. Action: in § 5
item 6, « elementary on the units side » for 15.30 and 15.137.

**M7.** Location: conjecture rows 15.147 and 15.152. Observation: neither is a named conjecture;
both are his own expectations inside the theory of integral motives. For 15.152 the two « à
vérifier » hold for the realisations of a variety over `ℝ` (Deligne 1979, § 0–1); for 15.147 the
`ℓ`-adic uniqueness is Lang plus Hensel once the group is smooth with connected special fibre.
Evidence: the pages; references in the rows above. Action: one sentence in each row.

**M8.** Location: status convention for statements inside the motivic framework. Observation:
15.68–15.70 (deduced from polarisations, with proofs on the page) are *conjecture*, while 15.6–15.11,
15.95–15.100 and 15.108–15.110, equally conditional on motives, are *not formalised*. Both can be
defended; the rule is not stated. Evidence: status table. Action: one sentence in § 5 item 1 (e.g.
*conjecture* for what the framework is expected to satisfy, *not formalised* for his deductions
inside it), or align the rows.

**M9.** Location: Lean attributes. Observation: every `@[montpellier]` checked matches its page
(4, 13, 23, 45, 93, 95, 101, 107, 109, 116, 118, 127, 128, 130–131, 131, 131–132, 140, 147, 148,
150, 172, 220). Two state the algebraic core rather than the page's sentence: `splitting_bijective`
(p. 4: an abstract splitting of a `ℤ/2` torsion, the dual of `H ≃ H^0 × μ_2`) and
`isSquare_iff_toZMod` (p. 23: the Hensel criterion behind `ℤ_ℓ^*/ℤ_ℓ^{*2} ≃ ℤ/2`). Both are
described honestly in their docstrings. Action: none, or restrict these two attributes in a later
GAP PR for consistency with chapter 3's M7.

**M10.** Location: Book II comparison. Observation: on pp. 4, 17, 29, 45, 55, 69, 107, 116, 130, 158
Book II differs from ours without changing a verdict: p. 45 « On peut » / « On veut » (M1); p. 116
« Le fait que i) implique ii) » / « (i) équivaut à (ii) », and a margin « On n'utilise que les
élémts de structure 1, 2, 3 » that ours leaves mostly illegible; p. 130 `T² − a_αT + Q_α` and « (qui
peut être égale à `λ_α`) » / a struck index and « [qui est égale : `λ̄_α`] »; p. 29 Book II fills
the start of Ex. 1 (« Pour tt classe d'isomorphie d'algèbres finies ass. semi-simples `E` sur
`K` ») where ours has gaps; p. 17 the order of the `A`/`K` overwrite. p. 107 both read the gloss
`a = x + x̄`. Action: add these to `review/transcriptions.md`.

**M11.** Location: completeness. Observation: every labelled statement of the folder's pages
(Propositions, Corollaires, Scholie, Définitions, Remarques, Questions, Conjectures, Théorème 5.6)
has a row, except those struck or of another subject that the register lists outside the count
(p. 154, p. 131's boxed corollary). Evidence: transcription. Action: none.

## Answers

Answered on 21 December 2026 in the register (edition) and in GAP pull request #308 (merged),
which adds four declarations, `primitive_of_eq_two_smul` (p. 116), `remarque_132` (p. 132),
`card_affine_points_zmod_two` and `card_affine_points_zmod_three` (no page attribute: they check
the register, not the page), with their docstrings; both folder-15 files compile with no error and
no warning under the library's options with `warningAsError`. No declaration was renamed,
removed or changed in statement. No status changes; the folder-15 totals are unchanged (166).

- **15.51, M3 (to correct): fixed.** The row, the status-table note, § 5 item 2 and the errata line
  now say: for `p ≥ 5` every supersingular curve over `𝔽_p` has trace 0 (`p | a`, `|a| ≤ 2√p < p`),
  so `F² + p = 0`; for `p = 2, 3` trace 0 occurs (`y² + y = x³` over `𝔽_2`, 3 points;
  `y² = x³ − x` over `𝔽_3`, 4 points; affine counts by `decide` in GAP #308) but is not forced
  (traces `±2` over `𝔽_2`, `±3` over `𝔽_3` also occur, e.g. `y² + y = x³ + x`, `y² = x³ − x + 1`).
- **15.127, M4 (to correct): fixed.** Row, status note, § 5 item 2 and errata: the slip is the
  « ou encore ». The second kernel (with closure) is right and the page's `Pic(A)` is right with
  it; the first, `Â^*/Ē°`, is the kernel for the narrow class group, a subgroup of the second
  with quotient `Ker(Cl⁺(A) → Pic(A))`. *Not formalised* kept.
- **M1, 15.46: fixed.** The row and errata say it is a tentative definition (« On veut s'en tirer
  en définissant »; Book II « On peut »; the facsimile favours « veut », recorded in
  `review/transcriptions.md`), left with a dash and never revisited; *refuted* stands (fails at
  `n = 2` for every `p ≥ 3`). The repair named: Conway polynomials. The reference given in the
  review (J. Symbolic Comput. 38, 2004) could not be confirmed; the row cites Heath–Loehr, « New
  algorithms for generating Conway polynomials over finite fields », Proc. 10th ACM-SIAM SODA
  (1999), pp. 429–437, which is confirmed (Lübeck's tables), and marks the 2004 journal version
  unchecked.
- **M2: no action** (as proposed).
- **M5, 15.20 (p. 17): fixed.** The row and errata add that `Br(K)` is written over an `A` and that
  p. 17 says Azumaya « sur `A` » where p. 15 says « sur `K` »: read literally the classes would lie
  in `Br(A) ⊂ Br(K)`. The other hand-found errors: no action.
- **M6: fixed.** § 5 item 6 now splits the six rows: 15.77, 15.83, 15.126 and the commutative case
  of 15.33 elementary; 15.30 and 15.137 elementary on the units side only (Kummer, Artin–Verdier);
  15.33's Morita equivalence needs non-commutative Morita theory.
- **M7: fixed.** 15.147 and 15.152 say they are his own expectations, not named conjectures.
  15.152: both « à vérifier » are theorems for the realisations of a variety over `ℝ` — checked
  in Deligne, « Valeurs de fonctions L et périodes d'intégrales », PSPM 33 part 2 (1979),
  pp. 313–346: 0.2–0.3 (`F_∞` on Betti cohomology, carried by the comparison to complex
  conjugation acting on `ℓ`-adic cohomology) and Prop. 1.4 (de Rham = fixed points of `F_∞ ⊗ c`).
  15.147: the `ℓ`-adic uniqueness is Lang plus Hensel for a smooth group scheme over `ℤ_ℓ` with
  connected special fibre. Both stay *conjecture*: the statements about integral motives (and the
  uniqueness of `T_∞(k)`) remain open; the rows and the status notes say which parts are known.
- **M8: fixed.** § 5 item 1 states the rule: *conjecture* for a property the motives are expected
  to have that rests on a conjecture beyond the existence of the Tannakian category (positivity of
  polarisations for 15.68–15.70, Tate, integral motives, his « sans doute »); *not formalised* for
  definitions, questions and deductions valid in any Tannakian category with the stated structure
  (15.6–15.11, 15.95–15.100, 15.108–15.110), where only the tools are missing. The rows already
  follow it; no status changed.
- **M9: decided, no change.** Both attributes are kept. `isSquare_iff_toZMod` is the page's own
  parenthesis on p. 23 (« ⟺ `p` carré dans `(ℤ/ℓℤ)^*` »), a statement on the page.
  `splitting_bijective` is the page's splitting `H ≃ H⁰ × μ_2` of p. 4 stated on character groups,
  the row's (partial) formalisation of 15.5, not a helper; the docstring says it is the dual form.
- **M10: fixed.** `review/transcriptions.md` has new rows for p. 17 (order of the `A`/`K`
  overwrite), p. 29 (Book II's start of Ex. 1), p. 45 (« veut » / « peut »), p. 116 (« implique »
  / « équivaut », and Book II's margin) and p. 130 (`Q_α`, and the gloss on the other root, both
  true since `Q_α = Q`).
- **M11: no action.**
- **15.14: fixed.** The row says `weight_eps` is the one-line computation `|p^n|² = p^{2n}`.
- **15.77: fixed.** The row and errata say the margin « Plus précisément » overstates (true up to
  finite index) and that « up to torsion » is the reading's.
- **15.82: fixed.** Row and errata: « `r` pair » is an unnecessary hypothesis, not an error.
- **15.88: fixed.** The row says why « négatif » is read `≤ 0` (French « positif » `≥ 0`, his
  « str. » for strict) and that `totallyPositive_of_isWeilien`'s `x ≠ 0` and `> 0` are a harmless
  strengthening.
- **15.93: fixed.** The even-degree step is `primitive_of_eq_two_smul` (`@[montpellier "15, 116"]`),
  added to the row; *partial* kept ((iii) not formalised).
- **15.107: fixed.** The end of p. 132, `ℚ(λ')` purely imaginary containing `K`, is
  `remarque_132` (`@[montpellier "15, 132"]`); *partial* kept (integrality not formalised).
