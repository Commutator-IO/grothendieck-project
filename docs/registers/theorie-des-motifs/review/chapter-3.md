# Review of chapter 3 (folder 12): the category of motives, weights and levels

- Date: 21 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `b9aed3d2bdcc2cab90c09c3ff33a2842ad328219` (GrothendieckArchivesProofs origin/main,
  after GAP #303); register at edition commit `b39b324b2e07a68b9340436c5023b8ff9235d302`
- Register: [chapter-3-category-of-motives.md](../chapter-3-category-of-motives.md)
- Sources read: our transcription `transcripts/12/batch-01` to `batch-09` on the pages of every row
  checked below (pp. 1, 2, 6, 14–16, 20, 33, 36–40, 48, 55, 58, 72, 89–91, 108–115, 145–147,
  156–164); Book II scans `12_scan002`, `003`, `015`–`017`, `037`–`041`, `056`, `073`, `090`–`092`,
  `116` (scan = page + 1; Book II's own `\margin` foliation is one less from p. 11 on, as the
  register says); the facsimile `archives/batches/12/` on pp. 2, 15, 89, 90 and 115 (no crop
  committed); the Lean files `Folder12Weights.lean`, `Folder12Forms.lean`,
  `Folder12ImmersionLevel.lean` (statements and proofs read; nothing compiled or elaborated).

These are private working notes, an *esquisse*, a plan and calculation sheets. Almost everything is
written « on veut que », and many open points carry his own « ? » or « ?? » (pp. 48–49, 108, 119,
132, 156). The register treats those as questions, which is right. The statements it calls false
(pp. 2, 15, 38–39, 72, 90, 115) carry no question mark on the page; on pp. 2, 15, 72, 90 and 115 the
facsimile shows them written as transcribed and not struck.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 12.1 | *faithful* | |
| 12.2 | *faithful* |The `°` is read by both; Book II underlines `Pic`. *Reading to check* is right (variance). |
| 12.3 | *faithful with remarks* | Book II reads « Le car.tère "discret" » and later « Car.tère continu », where ours has « La connexion « discrète » » and « Connexion continue ». The statement (full faithfulness under extension of algebraically closed fields) is the same in both; the row is unaffected, but `review/transcriptions.md` should record the difference. Same page: ours « Résumé », Book II « Réserves » before a), b), c). |
| 12.4 | *faithful* | |
| 12.5 | *faithful with remarks* | Facsimile p. 2 viewed: the fraction under the twist is small but reads as `(n-i)/2`, as both transcriptions. With p. 1 (`ℚ(-1)` anti-Tate, effective) and the twists `M(-j)` of pp. 32, 34, the sign slip is real. `page_two_twist_ne` encodes exactly the page's piece for `M = ℚ(-1)`. *Corrected* is right. |
| 12.6 | *faithful* | |
| 12.7 | *faithful* | |
| 12.8 | *faithful* | |
| 12.9 | *faithful* | |
| 12.10 | *faithful* | |
| 12.11 | *faithful* | |
| 12.12 | *faithful* |`no_ringHom_quaternion` checked: a ring map `ℍ[ℚ] → M_2(ℚ)` is `ℚ`-linear and injective, hence onto, and a preimage of a nilpotent would be a nilpotent quaternion. Deuring for `p = 2` gives Hamilton's `(-1,-1)_ℚ` (ramified at `2`, `∞`), as the row says. The page writes « courbes elliptiques de Hasse nul », « en général », with no `p`. |
| 12.13 | *faithful* | |
| 12.14 | *faithful* | |
| 12.15 | *faithful* | |
| 12.16 | *faithful* | |
| 12.17 | *faithful* | |
| 12.18 | *faithful* | |
| 12.19 | *faithful* | |
| 12.20 | *faithful with remarks* | p. 14: ours reads the grading « de type `M` », `D_K(M)`; Book II reads `Π` (`D_K(Π)`), and « sous-⊗-catégorie `ℚ`-linéaire » where ours has « grad. ». No effect on the status; record in `review/transcriptions.md`. |
| 12.21 | *faithful with remarks* | Facsimile p. 15 viewed: the bar covers `i_1(λ)` with its argument, as both transcriptions read; the line recurs in the cut-off foot of p. 16 (both). As a pointwise identity on `ℂ^*` it fails (`page_fifteen_conj_ne`, model `h^1` of an elliptic curve, correct: `i_1(λ)` acts by `λ^p` on `V^{p,q}`). The row should add that read as an identity of cocharacters (`\bar{i_1} = i_2`, conjugation acting on the morphism, `\bar{χ}(λ) = \overline{χ(\bar λ)}`), which is what his gloss « conjuguées complexes l'une de l'autre » says, it is true; the slip is notational. *Corrected* can stay. |
| 12.22 | *faithful with remarks* | `det_tate` proves `det(t²·id) = t²` on a line: the content is the page's premise that `y(λ)` acts by `λ²` on the weight-`2` line, put in as the operator. That is all the page does too (« Comme `ℚ(-1)` est de poids 2 »). *Proved* is right, but the row could say the Lean statement is a one-line consequence of that premise. |
| 12.23 | *faithful with remarks* | `sub_one_pow_eq_zero` matches « `H`, `H'` sont unipotents ». It does not need the filtration to be decreasing (only `F 0 = ⊤`, `F n = ⊥` and the step condition), which is harmless. Ours ends « comme on pense », Book II « comme on verra »; Book II's fits the « expliciter la construction de `H(α)` » margin. |
| 12.24 | *faithful* | |
| 12.25 | *faithful* | |
| 12.26 | *faithful* | |
| 12.27 | *faithful* | |
| 12.28 | *faithful* | |
| 12.29 | *faithful* | |
| 12.30 | *faithful* | |
| 12.31 | *faithful* |Katz–Messing (Invent. Math. 23, 1974) checked: rationality and `ℓ`-independence of characteristic polynomials of correspondences over finite fields. |
| 12.32 | *faithful* | |
| 12.33 | *faithful* |p. 33 read in both: « en particulier tous équiv. can. à `𝓖_0(X)` »; « not called false » is right, no twist gives odd `i`. |
| 12.34 | *faithful* | |
| 12.35 | *faithful* |`Ext^1(ℚ(-1), ℚ(0)) = Ext^1(ℚ(0), ℚ(1)) = K^* ⊗ ℚ` correct after twisting; settled negatively in the expected framework (1-motives), as said. |
| 12.36 | *faithful* |p. 36 checked in both. `mapDomain_injective_xi` is exactly the page's argument (basis of simple classes, injective map); the injectivity of the twist on simple classes is the page's N.B., as the row says. |
| 12.37 | *faithful with remarks* | Pages 37–38 read in both. `Σ^+_{(i)}` are the simple classes of `𝓜^+_i`, the weight filtration, so `ξ = cl ℚ(-1)` (weight `2`, p. 31) has degree `2`. In `SimpleClasses` this is the field `wt_tw` (a hypothesis encoding p. 31), so `xi_weight` exhibits an inconsistency between pp. 31 and 38, not a refutation from p. 38 alone; the row should say so. The page's own `M^{impair} = M_1 ⊗ M_0[ξ]` and `u, v ↦ ξ^{-1}uv` only make sense with degree `2`, which supports the correction. |
| 12.38 | *to correct* | p. 39, both transcriptions: `σ_i(X) = Σ^+_i(X) - ⋃_{α ≥ 0} ξ^α Σ^+_{i-2α}(X)`; with `α = 0` the union contains `Σ^+_i` and `σ_i` is empty (Book II: « `α ≥ 0` » inserted over a struck « `0 < j < i` »). Lean's `SimpleClasses.prim` takes `α ≥ 1` (« not of the form `ξx` ») without saying so. The rest is right: `weight_iff` (partition, degree `2`), `page_thirtynine_table_ne` (the page's union `ξ^{j-k}σ_k`, `k ≤ i`, fails at `i = 0`, `j = 1`), `page_thirtynine_quotient_ne` (`ξ ∈ D_0`, not in `σ_0`). Add the slip `α ≥ 0` for `α ≥ 1` to the row, to `errata.md` and to the docstring of `prim`. |
| 12.39 | *faithful* | |
| 12.40 | *faithful* | |
| 12.41 | *faithful* | |
| 12.42 | *faithful* | |
| 12.43 | *faithful* | |
| 12.44 | *faithful* | |
| 12.45 | *faithful* | |
| 12.46 | *faithful* | |
| 12.47 | *faithful with remarks* | Both negative answers are right (checked by hand: a dominant `C' × 𝔸^N ⇢ C` is constant along `𝔸^N`, Riemann–Hurwitz forces degree `1` in equal genus `≥ 2`; Enriques surface: `p_g = q = 0`, not rational, so not unirational by Castelnuovo). The first needs the existence of non-isomorphic curves of the same genus `≥ 2` with isogenous jacobians; that is classical but the row should cite a reference for it. |
| 12.48 | *faithful* |p. 49: question with « ?? » and his margin « Non en car. `p > 0` »; Enriques surface (Kodaira dimension `0`) is not ruled: right. |
| 12.49 | *faithful* | |
| 12.50 | *faithful* | |
| 12.51 | *faithful* | |
| 12.52 | *faithful* | |
| 12.53 | *faithful* | |
| 12.54 | *faithful* |p. 55 read in both. `commutant_commutant` (Jacobson density through `toModuleEnd_moduleEnd_surjective`) with `IsSemisimpleModule A V` as hypothesis (« via Hodge ») gives the first statement from the second plus injectivity: faithful. |
| 12.55 | *faithful* | |
| 12.56 | *faithful* | |
| 12.57 | *faithful with remarks* | p. 58 read: « Quelle est la partie « algébrique » … je pense qu'il est nul ». The negative settlement holds for « algébrique » = spanned by algebraic (Galois-invariant) classes in `𝔤_M ⊂ M̌ ⊗ M`: for `M` pure of nonzero weight the homotheties are in `𝔤_ℓ` and are the class of the diagonal. Bogomolov (C. R. Acad. Sci. Paris 290, 1980) is the right reference for abelian varieties over number fields. The row's « if » is appropriate: the word is in quotes on the page. |
| 12.58 | *faithful* | |
| 12.59 | *faithful* | |
| 12.60 | *faithful* | |
| 12.61 | *faithful* |Not called false: right, the conflict is between pages of a conjectural framework. |
| 12.62 | *faithful* | |
| 12.63 | *faithful* |The two dimension equalities hold for any `φ`; with `φ = F - 1` they are the page's check. The pairing is not stated, as the row says. |
| 12.64 | *faithful* | |
| 12.65 | *faithful with remarks* | Page 72 read in both and the facsimile (the « 1 » of `-2 ≤ ρ ≤ 1` is plain). The windows are those of the page; `window_iff` (union `= [-2i, 1-i]` for all `i ≥ 1`) carries `@[montpellier "12, 72"]` although for `i = 1` it states the correction, not the page; the attribute is better on a statement restricted to `i ≥ 2`, or the docstring should say so. |
| 12.66 | *faithful* | |
| 12.67 | *faithful* | |
| 12.68 | *faithful* | |
| 12.69 | *faithful* | |
| 12.70 | *faithful* | |
| 12.71 | *faithful* | |
| 12.72 | *faithful* | |
| 12.73 | *faithful* | |
| 12.74 | *faithful* | |
| 12.75 | *to correct* | pp. 89–90. The map encoded is the page's: `R(ℕ, k)` with basis the monic irreducible `P` (all of them, `t` included, « polynômes unitaires irréductibles `P ∈ k[t]` »), `L = 1/det(1 - tf)`, and `L(k, 0) = 1` (`L_single_X`, `page_ninety_not_injective`); his proof recovers `P` from `Q = t^dP(1/t)`, which loses `t`. But the row omits that the letter in `k[·]` and `R(·; k)` is overwritten on both pages: facsimile p. 89 (twice) and p. 90 show a `ℤ` and an `ℕ` superposed, and Book II records both orders (« ℤ struck, ℕ » or « ℕ struck, ℤ »). With `ℤ` (modules over `k[t, t^{-1}]`, `f` invertible) the injectivity is true (the errata's own correction). The reading `ℕ` is supported by « munis d'un endomorphisme `f` », « `k[t]` » and the clean `R(ℕ, k)` of p. 91 in both transcriptions, so *refuted* can stand, but the row and `review/transcriptions.md` must record the overwrite and why `ℕ` is taken. |
| 12.76 | *faithful* | |
| 12.77 | *faithful* | |
| 12.78 | *faithful* | |
| 12.79 | *faithful* | |
| 12.80 | *faithful* | |
| 12.81 | *faithful* | |
| 12.82 | *faithful* | |
| 12.83 | *faithful* | |
| 12.84 | *faithful* | |
| 12.85 | *faithful* |p. 108: his « ? »; « not called false » right; the point example (`H^0 = F`, weight `j`) is correct. |
| 12.86 | *faithful* | |
| 12.87 | *faithful* | |
| 12.88 | *faithful* | |
| 12.89 | *faithful* | |
| 12.90 | *faithful* | |
| 12.91 | *faithful* | |
| 12.92 | *faithful* | |
| 12.93 | *faithful* | |
| 12.94 | *faithful with remarks* | p. 115: the bracket after the `E_2^{p0}` bound reads « avec égalité si `p ≥ n-1` » in ours, « au complet si `p ≥ n-1` » in Book II. No effect on `PageBounds` (it takes only the upper bounds). |
| 12.95 | *faithful with remarks* | `not_summary_bound` shows the summary line does not follow from the page's bounds; it does not by itself show the line is false. The line is false geometrically (by hand): `n = i = 2`, `Y` the affine cone over a smooth plane cubic `E`, `X = Y` minus the vertex, `f` the inclusion; the stalk of `R^2 f_* ℚ_ℓ` at the vertex is `H^2` of the punctured neighbourhood, a `𝔾_m`-bundle over `E`, which is `H^1(E)(-1)` (weight `3`, level `1`), where the line gives level `0`. The row should add this example so that *refuted* rests on a geometric case. Facsimile p. 115: « en tous cas, » with a comma, no question mark (Book II has « en tous cas? »). |
| 12.96 | *faithful* | |
| 12.97 | *faithful with remarks* | Count correct. `level_zero_general` and `level_add_one_eq` carry `@[montpellier]` attributes but are statements about the reading (a variant formula, « the claim » of the finding), not statements of the page; by the attribution rule they should have none. |
| 12.98 | *faithful* | |
| 12.99 | *faithful* | |
| 12.100 | *faithful* |Divergent readings recorded; *reading to check* right. |
| 12.101 | *faithful* | |
| 12.102 | *faithful* | |
| 12.103 | *faithful* |Counterexample by hand checked: `X` a curve, `U = X` minus a point, `R^1 i_* ℚ_ℓ = ℚ_ℓ(-1)` at the point, of type `1 = d + d'`, not `0`. *Reading to check* right. |
| 12.104 | *faithful* | |
| 12.105 | *faithful with remarks* | Serre–Tate (Ann. of Math. 88, 1968) is right for dimension `1`. The open case of a regular local base of dimension `2` and mixed characteristic has partial answers since (purity results for abelian schemes over regular bases of mixed characteristic); a reader may want a reference there rather than « not decided here ». |
| 12.106 | *faithful* |Mathlib's `Karoubi` is the page's `𝓜^#`; the page (p. 145) itself allows « catégorie additive où les projecteurs sont réalisables » in the margin, which `IsIdempotentComplete` matches. |
| 12.107 | *faithful* |`page_one_forty_six` gives exactly the relations of p. 146 (including `uπ' = 0`, `ϖ'u = 0`). |
| 12.108 | *faithful* | |
| 12.109 | *faithful* | |
| 12.110 | *faithful* | |
| 12.111 | *faithful* | |
| 12.112 | *faithful* | |
| 12.113 | *faithful* |p. 156: the « ? » sits on the `M = N` lines; `injective_iff_surjective_self` answers it for vector spaces. Right direction in `injective_iff_surjective_flip`. |
| 12.114 | *faithful* |`adj` = `α^{-1} ᵗu β` is the page's `α̃^{-1} ∘ ᵗu ∘ β̃`; `adj_adj` has the « tous deux symétriques ou tous deux alternés » hypothesis; `adj_change` is `u'' = A^{-1}u'B`. |
| 12.115 | *faithful* | |
| 12.116 | *faithful with remarks* | `isSemisimpleRing_of_trace_pos` uses the trace of left multiplication on `A` and an arbitrary map `σ` (not assumed an involution), a weaker hypothesis. The page's positivity (p. 160 (iii)) is a trace on `h^i`, i.e. in a faithful representation; the same proof works there (a nilpotent `x'x` has trace `0` in any representation), but that version is not what Lean states. The row could say so. |
| 12.117 | *faithful with remarks* | `nonneg_quadratic_of_trace` is the special case `φ` = the standard form (`u' = uᵀ`) over `ℝ`; the hypothesis `Aᵀ = A` is in fact not used for the conclusion (`Tr(vvᵀA) = vᵀAv` for any `A`), harmless. The page's `u'' = u'A` matches p. 157's rule with `α̃₁ = α̃`, `β̃₁ = β̃A`. |
| 12.118 | *faithful* |`trace_adj_comp` is the page's chain of equalities; `λ'λ = id` holds automatically for the induced form (no injectivity hypothesis needed beyond `φ_0` invertible). |
| 12.119 | *faithful* | |
| — (p. 111, 3.2) | *to correct* | p. 111, statement 3.2 (« Pour que `F` soit eff. adm. à poids `⊂ P`, il faut et il suffit … » a partition into locally closed pieces on which `F` has a filtration with special quotients of weight in `P`; numbered 3.2, arrowed by him to precede Proposition 3.3) has no row. It is a labelled characterisation, not a definition; add it (status *not formalised*, `ℓ`-adic sheaves). |

Counts: 119 rows; *faithful* 101, *faithful with remarks* 16, *to correct* 2 (12.38, 12.75); one
labelled statement without a row (p. 111, 3.2).

## Main comments

**M1.** Location: 12.75, pp. 89–90. Observation: the refutation hinges on the monoid being `ℕ`
(endomorphisms, `t` a basis element). The letter is overwritten, `ℤ` and `ℕ` superposed, three times
on the facsimile; Book II leaves the order open. With `ℤ` the claim is true. The reading `ℕ` is
the better one (« endomorphisme », `k[t]`, all monic irreducible `P`, and `R(ℕ, k)` plain on p. 91 in
both), and the encoded map is the page's. Evidence: `page_ninety_not_injective`, `L_single_X`;
facsimile. Action: keep *refuted*, record the overwrite and the reason for `ℕ` in the row, the errata
and `review/transcriptions.md`.

**M2.** Location: 12.38, p. 39. Observation: the definition of `σ_i` with `α ≥ 0` (both
transcriptions) is empty as written; Lean's `prim` silently takes `α ≥ 1`. Evidence:
`SimpleClasses.prim`; checked by hand. Action: record the slip (row, errata, docstring).

**M3.** Location: 12.95, p. 115. Observation: `not_summary_bound` refutes the derivation, not the
line. A geometric case makes the refutation complete: the punctured cone over a smooth plane cubic,
`n = i = 2`, where `R^2 f_*` has a constituent `H^1(E)(-1)` of level `1`. It also agrees with the
boxed `inf(i, n - 1)` of p. 119. Evidence: checked by hand. Action: add the example to the row.

**M4.** Location: 12.21, p. 15. Observation: the formula is false pointwise (Lean right), true as an
identity of conjugate cocharacters, which is what his gloss says. Evidence: `page_fifteen_conj_ne`,
`barOp_i₁`; facsimile. Action: one sentence in the row; *corrected* stays.

**M5.** Location: 12.37 and 12.22. Observation: `xi_weight` and `det_tate` follow at once from a
hypothesis that encodes the page's own premise (`wt_tw`: `ℚ(-1)` of weight `2`; the action by `λ²`).
They prove the internal inconsistency pp. 31/38 and the box of p. 15, no more. Evidence: the
structure fields. Action: say so in the rows.

**M6.** Location: p. 111. Observation: statement 3.2 (a characterisation, « il faut et il suffit »)
has no row; 2.1, 3.1, 4.1 are definitions and need none. Every point of the p. 20 plan is placed:
1–4 → 12.26, 5 → 12.27, 6 → 12.28, 7 → 12.29, 8 → 12.30–12.31, 9 → 12.32–12.34, 10 →
12.35–12.40, 11 → 12.41–12.42, 12 → 12.43–12.49, 13 → 12.50–12.52, 14 → 12.53–12.57, 15 →
12.58–12.65, 16 → 12.66–12.72, 17 → 12.73–12.74, 18 → 12.75–12.78, and 19 is never written (as the
register says). Evidence: transcription. Action: add a row for 3.2.

**M7.** Location: attributes. Observation: `window_iff` (states the correction at `i = 1`),
`level_zero_general` and `level_add_one_eq` (statements about the reading or the finding) carry
`@[montpellier]` although they are not literally on the page. All other attributes match their
pages (checked: pp. 6, 14, 15, 16, 36, 38, 39, 50, 55, 68, 72, 90, 115, 119, 145, 146, 148, 156,
157, 158, 162, 164). Action: in a later GAP PR, drop or restrict those three attributes (no rename).

**M8.** Location: Book II comparison. Observation: line by line on pp. 1, 2, 6, 14–16, 36–40, 55, 72,
89–91, 115, Book II differs from ours without changing a verdict: p. 1 « Réserves » / « Résumé »,
« caractère discret, continu » / « connexion discrète, continue »; p. 6 margin `ε y(λ) = λ^1`
(Book II) / `λ²`; p. 14 « type `Π` », « `ℚ`-linéaire » / « type `M` », « grad. »; p. 16 « comme on
verra » / « comme on pense »; p. 115 « au complet » / « avec égalité », and « en tous cas? »
(the facsimile has a comma). The overwritten `ℕ`/`ℤ` of pp. 89–90 (M1) is the only one that bears on a
verdict. Action: add these to `review/transcriptions.md`.

**M9.** Location: references. Observation: Katz–Messing (Invent. Math. 23, 1974) for 12.31,
Bogomolov (C. R. Acad. Sci. Paris 290, 1980) for 12.57, Serre–Tate (Ann. of Math. 88, 1968) for
12.105, Jannsen (Invent. Math. 107, 1992), Gillet–Soulé (1996), Guillén–Navarro Aznar (2002) are the
right papers for what the rows use them for. 12.47 lacks a reference for the existence of isogenous
non-isomorphic curves of equal genus `≥ 2`. Action: add it.

**M10.** Location: hand arguments (12.47, 12.48, 12.54, 12.103, 12.75). Observation: each was
checked and holds (12.54 is in Lean; the others are short and correct, see the rows). Evidence:
checked by hand. Action: none.

## Answers

Answered on 21 December 2026 in the register (edition) and in GAP pull request #307 (merged),
which changes docstrings of `Folder12Weights.lean`, `Folder12ImmersionLevel.lean` and
`Folder12Forms.lean` and removes three page attributes; the three files compile with no error and
no warning under the library's options with `warningAsError`. No declaration was renamed, removed
or changed in statement. Facsimile read for the answers on pp. 89 and 90 (no crop committed).

- **12.75, M1 (to correct): fixed.** *Refuted* kept. The row, the errata row and a new row
  « 12, 89–90 » of `review/transcriptions.md` record the overwrite: `ℤ` and `ℕ` superposed three
  times on p. 89 (`k[·]`-modules twice, `R(·; k)`) and once on p. 90 (`R(·, k)`) on the facsimile;
  Book II leaves the order open at the three places of p. 89. Under `ℤ` (`f` invertible) the
  injectivity is true. `ℕ` is taken for « munis d'un endomorphisme `f` », `k[t]` in clear, all
  monic irreducible `P` (`t` included) as a basis, and the plain `R(ℕ, k)` of pp. 91–92 in both
  transcriptions. The module docstring of `Folder12Weights.lean` says the same.
- **12.38, M2 (to correct): fixed.** The slip `⋃_{α ≥ 0}` (which makes `σ_i` empty) for `α ≥ 1` is
  in the row, the status-table note, the errata row and the docstring of `SimpleClasses.prim`.
- **p. 111, 3.2, M6 (to correct): fixed.** New row **12.120**, numbered after 12.119 so that cited
  numbers stay valid, *not formalised* (`ℓ`-adic sheaves); 12.88 points to it; one transcription
  row (« sép. » / « qu. sép. »).
- **12.21, M4: fixed.** The row says the formula is false pointwise and true read as an identity of
  conjugate cocharacters, which is his gloss; *corrected* stays.
- **12.37 and 12.22, M5: fixed.** 12.37 says `xi_weight` shows the inconsistency between pp. 31
  and 38 through `wt_tw` (which encodes p. 31), not a refutation from p. 38 alone (also in the
  docstring of `xi_weight`); 12.22 says `det_tate` is a one-line consequence of the page's premise.
- **12.95, M3: fixed.** The row and the errata give the hand counterexample: punctured affine cone
  over a smooth plane cubic `E`, `n = i = 2`, `R^2 f_* ℚ_ℓ` at the vertex `= H^1(E)(-1)` (Gysin
  sequence of a `𝔾_m`-bundle of nonzero degree), weight `3`, level `1`, against `0`; it is
  `E_2^{1,1}` in the page's factorisation and agrees with the box of p. 119. Not formalised (no
  étale cohomology). Status kept *refuted*: the Lean counterexample `not_summary_bound` lives in the
  model of the page's own bounds, and the row now says that the geometric falsity is by hand. The
  docstring of `not_summary_bound` mentions the example.
- **Attributes, M7 and 12.65, 12.97: fixed.** The repository convention (in these files: the
  page's statements and the counterexamples to them carry the page, corrected forms and helpers do
  not, e.g. `twistWeight_corrected`, `barOp_i₁`, `mem_D_weight_iff`, `page_seventytwo_weaker`)
  applied: `@[montpellier]` removed from `window_iff` (the corrected form at `i = 1`; the page's
  claim is `page_seventytwo_ne`), `level_add_one_eq` and `level_zero_general` (statements about the
  finding and a variant formula). An attribute removal, not a rename.
- **12.116, 12.117: fixed.** 12.116 notes the left-regular trace with an arbitrary `σ` against the
  page's trace on `h^i` (same proof, other statement); 12.117 notes that `Aᵀ = A` is unused, the
  statement left unchanged. Both also in the docstrings.
- **12.47, M9: fixed.** Reference added: E. W. Howe, « Infinite families of pairs of curves over Q
  with isomorphic Jacobians », arXiv math/0304471 (checked: geometrically non-isomorphic genus-2
  curves with isomorphic unpolarised jacobians, infinitely many over `ℚ`); journal reference
  J. London Math. Soc. (2) 72 (2005) marked unchecked.
- **M8, Book II differences: fixed.** Rows added to `review/transcriptions.md` for p. 1
  (« caractère » / « connexion »; « Réserves » / « Résumé » was there), p. 6 margin (`λ^1` / `λ²`,
  ours kept), p. 14 (type `Π` / type `M`, « `ℚ`-linéaire » / « grad. »), p. 16 (« on verra » /
  « on pense »), p. 115 (« au complet » / « avec égalité », undecided; « en tous cas? » / comma,
  ours from the facsimile). § 5, item 7 of the chapter lists them.
- **12.65, 12.105, M10.** 12.65: the attribute answered above. 12.105: kept « not decided here »;
  a reference for the purity results over regular bases of mixed characteristic would need
  checking, not added. M10: no action.
- **Totals.** Folder 12: 120 statements (proved 2, corrected 5, refuted 2, partial 16, not
  formalised 37, conjecture 55, reading to check 3).
