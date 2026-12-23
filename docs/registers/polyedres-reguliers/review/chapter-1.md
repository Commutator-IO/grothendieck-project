# Review of chapter 1 (folder 72): regular polyhedra and hyperpolyhedra

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `8a5ef0135679b7d45b85608ae120645b9b4a0ef0` (GrothendieckArchivesProofs origin/main);
  register at edition commit `d4088e7` (unchanged up to `9fcc685`)
- Register: [chapter-1-regular-polytopes.md](../chapter-1-regular-polytopes.md)
- Sources read:
  - Our transcription, `transcripts/72/batch-01.fr.tex` to `batch-06.fr.tex`, pp. 2–112, whole.
  - The second transcription (Book IV), `72_scanPPP.tex` (scan = page + 1). Read on pp. 13, 16,
    17, 18, 23, 33, 35, 56, 80, 81, 82, 93, 109 and 111, against every row that carries a verdict
    and the rows below marked *to correct*.
  - The facsimile `archives/batches/72/`, p. 16 (the parenthesis) and p. 82 (the irreducibility
    criterion). Viewed only; no crop is kept.
  - The Lean files `Grothendieck/Geometry/Folder72.lean` and `Folder72Continuants.lean`.
    Statements read for every cited name, and proofs read where a verdict rests on them; nothing
    compiled or elaborated. No other declaration on main carries `@[montpellier "72, …"]`, and all
    73 tagged declarations are cited in the register.

These are private working notes, begun in 1978 or later. Many open points are his own: the « ? »
of p. 18 on irreducibility, the « ?? » and « (?) » of the Proposition of p. 33, the « ? » of
p. 34, the « ? » of p. 66, and the « Il est plausible » of p. 111. The register keeps them as
partial or conjecture rows, and counts none of them false, which is right. The six statements
refuted or corrected in Lean are all asserted without a question mark and are not struck. Both
transcriptions agree on each of them: the `+` of p. 17, the trigonometry of p. 35, the
determinant of p. 56, the « Il faut et s. » of p. 80 (c), the `∉` of p. 81 and the underbrace of
p. 93. Each is a slip inside an argument that is right on the same page or the next.

Scale of the review. Every row was read against the page in our transcription, and every cited
Lean statement against the page rather than its docstring. Three rows are *to correct*, all on
the reading: the second transcription is misreported on p. 16, and the register misses content
on p. 23 that both transcriptions carry. None of them touches a Lean verdict.

`python3 scripts/check_register.py --gap <detached worktree of GAP origin/main>` prints OK. For
*Polyèdres réguliers*, it finds 2 Lean files, 237 declarations, 213 citations and 191 statements:
33 proved, 5 corrected, 1 refuted, 69 partial, 79 not formalised, 3 conjecture and 1 reading to
check, as in the README.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 72.1 | *faithful* |  |
| 72.2 | *faithful* |  |
| 72.3 | *faithful* |  |
| 72.4 | *faithful* |  |
| 72.5 | *faithful* |  |
| 72.6 | *faithful* |  |
| 72.7 | *faithful* |  |
| 72.8 | *faithful* |  |
| 72.9 | *faithful* |  |
| 72.10 | *faithful* |  |
| 72.11 | *faithful* |  |
| 72.12 | *faithful with remarks* | The register lists « the bracketed calculation of pp. 7–9 » outside the count, yet this row (p. 7) and 72.13 (pp. 8–9) are counted. On our transcription the bracket that opens p. 7 (the case `β = 0`, `ρ = 0`) closes on p. 7; the `]` at the end of p. 9 only « répond peut-être » to it. Say which passage is excluded (M9). |
| 72.13 | *faithful with remarks* | Same as 72.12: the « (Corps de base) » Prop sits after the struck upper half of p. 8 and is not struck. Keeping it in the count is right; the outside-the-count list should not name pp. 7–9 as a whole (M9). |
| 72.14 | *faithful* |  |
| 72.15 | *faithful* |  |
| 72.16 | *faithful* |  |
| 72.17 | *faithful* |  |
| 72.18 | *faithful with remarks* | The margin counts the classes as `Γ(S, 𝒪_S)^{2n+1}`, but the `λᵢ` must be units for `τᵢ` to be an automorphism (`model_isUnit_iff`), so the parameter space is `(𝒪*)^{n+1} × 𝒪ⁿ`. The note says « (`λᵢ` units) » but does not mark the difference from the margin. A loose count in a quick NB, not a false statement (M10). |
| 72.19 | *faithful* |  |
| 72.20 | *faithful* |  |
| 72.21 | *faithful* |  |
| 72.22 | *faithful* |  |
| 72.23 | *faithful* |  |
| 72.24 | *to correct* | The note and review/transcriptions.md say the second transcription reads « si `n ≥ 2` » only. It does not: `72_scan017` has `(mai\uline{s non si $n=$}$2$)`. The facsimile (viewed for this review) has the parenthesis too, with a wavy underline under « non si » and a darker, perhaps retraced « 2 ». The words are settled; what remains is that the parenthesis contradicts the « `n ≥ 2` » it qualifies and the margin « (si `n ≥ 2` !) ». Change the status to *not formalised* (lifting of pseudo-reflections, lemma of p. 94; probably a slip for `n = 1`, cf. the margin of p. 75), and correct the row of review/transcriptions.md and the paragraph of § 3.I (M1). |
| 72.25 | *faithful* |  |
| 72.26 | *faithful* |  |
| 72.27 | *faithful* |  |
| 72.28 | *faithful* |  |
| 72.29 | *faithful* |  |
| 72.30 | *faithful* |  |
| 72.31 | *faithful* |  |
| 72.32 | *faithful with remarks* | A concrete witness would help: `{4,4}` over `ℝ`, `β = (2, 2)`, gives `ρ = L₃(2, 2) = 0` with both `βᵢ` units, so b) holds and b′) fails (the point `c ∈ C`). It is an instance of `irreducible_on_C_iff`. |
| 72.33 | *faithful* |  |
| 72.34 | *faithful* |  |
| 72.35 | *faithful* |  |
| 72.36 | *faithful* |  |
| 72.37 | *faithful* |  |
| 72.38 | *faithful* |  |
| 72.39 | *faithful* |  |
| 72.40 | *faithful* |  |
| 72.41 | *to correct* | « c) (char. 2) illegible » is our transcription only. The second transcription (`72_scan024`) reads c) in full: for `n` odd and `S` of characteristic `2`, such a `u` requires `ρ (= ρ′)` nilpotent and exists if `ρ = 0`; then every pseudo-reflection that is the identity on `V` and commutes with `G` is orthogonal. A margin adds that the condition is `ρ′ = 0` when `S` is reduced. Our transcription has fragments consistent with this. Enter c) as the second transcription's reading (*not formalised*), or split it into its own row (M2). |
| 72.42 | *to correct* | The note says the sentence stops at « Alo[rs] » and the reading completes it. Both transcriptions have the complete corollary: under `σ′ρ′` invertible (`c ∉ Q_X` on every fibre) and `2` invertible if `n` odd, then and only then there is a unique `G`-automorphism, `≠ id` on every fibre, inducing the identity on `C` and preserving `Q_C`; it is the antipodism (our batch-02, p. 23; `72_scan024`). Restate the row from the page. The status can be *partial*, with `antipode_even`, `antipode_odd` for the scalar step as in 72.72 (M2). |
| 72.43 | *faithful with remarks* | The NB of p. 24 also says that the antipodism is the identity iff `n` is odd and `S` has characteristic `2`, hence `≠ id` on every fibre iff `n` is even or `2` is invertible. Add this second clause to the row. |
| 72.44 | *faithful* |  |
| 72.45 | *faithful* |  |
| 72.46 | *faithful* |  |
| 72.47 | *faithful* |  |
| 72.48 | *faithful* |  |
| 72.49 | *faithful* |  |
| 72.50 | *faithful* |  |
| 72.51 | *faithful* |  |
| 72.52 | *faithful* |  |
| 72.53 | *faithful* |  |
| 72.54 | *faithful* |  |
| 72.55 | *faithful* |  |
| 72.56 | *faithful* |  |
| 72.57 | *faithful* |  |
| 72.58 | *faithful* |  |
| 72.59 | *faithful* |  |
| 72.60 | *faithful with remarks* | Under the names of p. 35 itself (`αᵢ` the quotient, `= 4cos²θᵢ`), the first two equalities `βᵢ = αᵢ + 2 = 2(2cos²θᵢ + 1)` are right. What fails is the underbrace `2cos²θᵢ + 1 = cos 2θᵢ` and the last equality. That is exactly what `page35_fails` refutes. Both transcriptions agree. |
| 72.61 | *faithful* |  |
| 72.62 | *faithful* |  |
| 72.63 | *faithful* |  |
| 72.64 | *faithful* |  |
| 72.65 | *faithful* |  |
| 72.66 | *faithful* |  |
| 72.67 | *faithful* |  |
| 72.68 | *faithful* |  |
| 72.69 | *faithful* |  |
| 72.70 | *faithful* |  |
| 72.71 | *faithful* |  |
| 72.72 | *faithful* |  |
| 72.73 | *faithful* |  |
| 72.74 | *faithful* |  |
| 72.75 | *faithful* |  |
| 72.76 | *faithful* |  |
| 72.77 | *faithful* |  |
| 72.78 | *faithful* |  |
| 72.79 | *faithful* |  |
| 72.80 | *faithful* |  |
| 72.81 | *faithful* |  |
| 72.82 | *faithful* |  |
| 72.83 | *faithful* |  |
| 72.84 | *faithful* |  |
| 72.85 | *faithful* |  |
| 72.86 | *faithful* |  |
| 72.87 | *faithful* |  |
| 72.88 | *faithful* |  |
| 72.89 | *faithful* |  |
| 72.90 | *faithful* |  |
| 72.91 | *faithful* |  |
| 72.92 | *faithful* |  |
| 72.93 | *faithful* |  |
| 72.94 | *faithful* |  |
| 72.95 | *faithful* |  |
| 72.96 | *faithful* |  |
| 72.97 | *faithful* |  |
| 72.98 | *faithful* |  |
| 72.99 | *faithful with remarks* | *Proved* although the page writes `δ_ε = Bσ` and `disc_E` gives `−Bσ`. The note says « the page drops the sign ». Either count it as a sign convention (signed discriminant), and say so, or count it as a misprint in the errata. |
| 72.100 | *faithful* |  |
| 72.101 | *faithful* |  |
| 72.102 | *faithful* |  |
| 72.103 | *faithful* |  |
| 72.104 | *faithful* |  |
| 72.105 | *faithful* |  |
| 72.106 | *faithful* |  |
| 72.107 | *faithful* |  |
| 72.108 | *faithful* |  |
| 72.109 | *faithful* |  |
| 72.110 | *faithful* |  |
| 72.111 | *faithful with remarks* | *Proved* rests on `ξ_eq_L`, `ρ_eq_L` and `σ_eq_L`, which give the coordinates of `c̃ = a′*_{n+1}`. The boxed formula for general `a′*ⱼ` follows from the same lemma applied with top index `j` (`y` does not depend on `n`), but the identification of `vec j` with the dual basis vector `a′*ⱼ` is by hand. Say so, as 72.110 does. |
| 72.112 | *faithful* |  |
| 72.113 | *faithful* |  |
| 72.114 | *faithful* |  |
| 72.115 | *faithful* |  |
| 72.116 | *faithful* |  |
| 72.117 | *faithful* |  |
| 72.118 | *faithful* |  |
| 72.119 | *faithful* |  |
| 72.120 | *faithful with remarks* | The exponent of `ρ` in the box of p. 66 is overwritten in our transcription. `desnanot_jacobi` takes it to be `1`, which the case `n = 2` on p. 68 supports. Note the reading. |
| 72.121 | *faithful* |  |
| 72.122 | *faithful* |  |
| 72.123 | *faithful* |  |
| 72.124 | *faithful* |  |
| 72.125 | *faithful* |  |
| 72.126 | *faithful* |  |
| 72.127 | *faithful* |  |
| 72.128 | *faithful* |  |
| 72.129 | *faithful* |  |
| 72.130 | *faithful* |  |
| 72.131 | *faithful* |  |
| 72.132 | *faithful* |  |
| 72.133 | *faithful* |  |
| 72.134 | *faithful* |  |
| 72.135 | *faithful* |  |
| 72.136 | *faithful* |  |
| 72.137 | *faithful* |  |
| 72.138 | *faithful* |  |
| 72.139 | *faithful* |  |
| 72.140 | *faithful* |  |
| 72.141 | *faithful* |  |
| 72.142 | *faithful* |  |
| 72.143 | *faithful* |  |
| 72.144 | *faithful* |  |
| 72.145 | *faithful* |  |
| 72.146 | *faithful with remarks* | Checked: the hypotheses of `page80c_fails` are those of the page as read. Take `n = 2` over `𝔽₂` with reflections (`μᵢ = −2 = 0`), `β = (1, 0)`. Then `βᵢ ≠ 0` for `0 ≤ i < 1` (and vacuously for `0 < i < 1`), `β₀ = 0 ⇒ μ₀ = 0` holds vacuously (this conjunct is left out of the Lean statement), and `β₁ = 0 ⇒ μ₂ = 0` holds. The realisation is non-degenerate (conditions 1)–5) of p. 13 hold in the model). `Z′₁` is invariant and differs from `0`, `E`, `K c̃`, `C`. Both transcriptions read « Il faut et s. », not struck (M3). |
| 72.147 | *faithful with remarks* | *Proved* with the margin's `ρ ≠ 0`: `invariant_le_Vh_iff` lists `Z′ᵢ` when `Z′ᵢ ⊂ C`, and these drop out because `c̃ ∈ Z′ᵢ ∖ C` when `ρ ≠ 0`. That step is by hand, not a declaration. Say so. |
| 72.148 | *faithful with remarks* | *Corrected* has no Lean declaration that refutes the « `∉` » form. The refutation is `Zs_le_Zp_iff` together with `⟨a_{i+1}, a′ᵢ⟩ = βᵢ` (`F_e_succ_succ`), one line by hand. Name that in the note, or call the row *corrected (by hand)*. Both transcriptions read `∉` (M4). |
| 72.149 | *faithful* |  |
| 72.150 | *faithful with remarks* | This can be *partial*: `invariant_le_Vh_iff` gives the invariant hyperplanes of `C` (`Z*₀` with `β₀ = 0`; `Z′₁ ⊂ C` with `β₁ = 0`), and `ρ_one` gives the vector of `H₀ ∩ H₁` with `π = μ₀μ₁ − β₀`. Both steps are by hand. |
| 72.151 | *faithful with remarks* | Read on the facsimile for this review: label e), « que ρ et les βᵢ ». `irreducible_on_C_iff` adds « `n = 0` or » before `ρ ≠ 0`. That changes nothing in the folder (`n ≥ 1`, p. 2). The « i.e. » clause (`φ_V` non-degenerate) is `disc_V` by hand, for reflections only. The modern reading's footnote on p. 82 still has to be revised (#347, step 3) (M6). |
| 72.152 | *faithful* |  |
| 72.153 | *faithful* |  |
| 72.154 | *faithful* |  |
| 72.155 | *faithful* |  |
| 72.156 | *faithful* |  |
| 72.157 | *faithful* |  |
| 72.158 | *faithful* |  |
| 72.159 | *faithful* |  |
| 72.160 | *faithful* |  |
| 72.161 | *faithful* |  |
| 72.162 | *faithful* |  |
| 72.163 | *faithful* |  |
| 72.164 | *faithful* |  |
| 72.165 | *faithful* |  |
| 72.166 | *faithful* |  |
| 72.167 | *faithful* |  |
| 72.168 | *faithful* |  |
| 72.169 | *faithful with remarks* | The strict reading of « libre » is the right one: p. 98 passes from « `s_{n+1}` libre mod `ℰₙ` » to « `aₙ` libre mod `ℰₙ` » together with `λₙ ∈ k*`, which holds only in the strict sense, and on p. 103 he corrects « libre » to « strictement libre ». `not_condAw_imp` shows that the weak sense fails. Cite p. 98 in the note (M8). |
| 72.170 | *faithful* |  |
| 72.171 | *faithful* |  |
| 72.172 | *faithful* |  |
| 72.173 | *faithful* |  |
| 72.174 | *faithful* |  |
| 72.175 | *faithful* |  |
| 72.176 | *faithful* |  |
| 72.177 | *faithful* |  |
| 72.178 | *faithful* |  |
| 72.179 | *faithful* |  |
| 72.180 | *faithful* |  |
| 72.181 | *faithful with remarks* | The counterexample checks by hand (M5). *Partial* for a statement that is false as written follows the edition's precedent (e.g. 14.72, 62.64), but here no part of the statement is proved: Lean has the arithmetic of the counterexample and the right diagonalisation. Add « Lean: evidence against, not a partial proof » to the note. |
| 72.182 | *faithful* |  |
| 72.183 | *faithful with remarks* | Checked: `n = 2`, `β = (−1, 1)` over `ℝ`. Then `ρ = 8`, `ρ̃ = 4`, `σ = σ̃ = 3`, all `βᵢ`, `ρ̃_{i,1}`, `2` and `δ = β₀²β₁ρ = 8` are invertible, and `σ` is invertible (the margin of p. 107). The formula gives `(1 + ∂12)(1 + ∂3) = 1`, but `f_V ≃ ⟨1, −1, −4⟩` (`page110_diagonal`), so `w₂ = ∂(−1)∂(−4) = ε² ≠ 0` in `H²(ℝ, ℤ/2)`. Same remark on *partial* as 72.181. The step from a diagonal form to `w_*` is Delzant's product formula: give the reference (M5). |
| 72.184 | *faithful* |  |
| 72.185 | *faithful* |  |
| 72.186 | *faithful with remarks* | The same counterexample, and the same remark on *partial* as 72.181. |
| 72.187 | *faithful* |  |
| 72.188 | *faithful* |  |
| 72.189 | *faithful with remarks* | Checked by hand: `ℤ[β₀, β₁]` localised is factorial, so `Pic(S₀) = 0`, and by Kummer theory `H¹(S₀, ℤ/2) = 𝒪*(S₀)/2` has basis `∂(−1)`, `∂2`, `∂β₀`, `∂β₁`, `∂(4 − β₀ − β₁)` (dimension 5). The four of the page span only four dimensions. Give a reference for the Kummer sequence (e.g. Milne, *Étale cohomology*, III.4). He has `∂(2)` himself on p. 112. |
| 72.190 | *faithful with remarks* | The negative answer `ηᵢ² = εηᵢ` is the identity `(a)·(a) = (a)·(−1)` (Milnor, *Algebraic K-theory and quadratic forms*, Invent. Math. 9 (1970), Lemma 1.1, in Milnor K-theory; for Galois or étale cohomology through the norm-residue map). Name the reference. *Conjecture* is the right status: « Il est plausible ». |
| 72.191 | *faithful* |  |

Counts: 168 *faithful*, 20 *faithful with remarks*, 3 *to correct* (72.24, 72.41, 72.42).

## Main comments

**M1. p. 16, « mais non si `n = 2` » (72.24).**
- Location: p. 16; 72.24; review/transcriptions.md (row 72.24); § 3.I.
- Observation: the register says the parenthesis is in our transcription only. The second
  transcription has it as well (`72_scan017`, « (mai\uline{s non si $n=$}$2$) »), and the
  facsimile shows it. It sits under the doubly underlined « si `n ≥ 2` », with a wavy underline
  under « non si », and the « 2 » is darker, perhaps retraced. No « 1 » shows under it at
  500 dpi. So the words are not in doubt. The sentence contradicts itself, and so does the margin
  of the next lines, « (si `n ≥ 2` !) », which he ties to the uniqueness of the lifting. The
  lifting lemma of p. 94 needs `rk ℰ ≥ 3`, i.e. `n ≥ 2`, and the margin of p. 75 says that it
  fails for `n = 1`. So the parenthesis is most likely a slip for `n = 1`. Since it is
  self-contradictory, it is not counted false.
- Evidence: checked by hand on both transcriptions and the facsimile.
- Action: in review/transcriptions.md, replace « Book IV: « si `n ≥ 2` » … the parenthesis is ours
  only » with the agreement of both readings and the facsimile. Change 72.24 from *reading to
  check* to *not formalised*, with the note « the parenthesis contradicts `n ≥ 2`; probably
  `n = 1` (p. 75); not counted false ». Update § 3.I and the totals (reading to check `1 → 0`,
  not formalised `79 → 80`). This also settles the p. 16 item of step 3 in #347.

**M2. p. 23, the cases c) and the Corollaire (72.41, 72.42).**
- Location: p. 23; 72.41, 72.42.
- Observation: the Corollaire is complete on both transcriptions, not cut off at « Alo[rs] ».
  The case c) (`n` odd, characteristic `2`), illegible in our transcription, is read by the
  second one, together with a margin on the reduced case. Our transcription's fragments
  (« faut que ρ (= ρ′) », « pseudo-réflexion », « commute », « orthogonale ») agree with it.
- Evidence: `72_scan024`; our batch-02, p. 23.
- Action: restate 72.42 from the page; *partial* with `antipode_even` and `antipode_odd`, as for
  the Proposition of p. 42 (72.72). Enter c) of 72.41 as the second transcription's reading,
  *not formalised*. If c) gets its own row, renumber nothing: add it as a note or as `72.41`
  part c).

**M3. p. 80 (c), the refutation (72.146).**
- Location: p. 80; 72.146; `page80c_fails`.
- Observation: the counterexample satisfies every hypothesis of the page as read:
  - the second criterion of (c), under either bound (`<` or `≤`);
  - its bracket for reflections in characteristic `2`, which for `n = 2` asks nothing;
  - the setting of the Théorème: over a field, a non-degenerate realisation with
    `⟨a_{i−1}, a′ᵢ⟩ = 1`.

  The Lean leaves out the conjunct `β₀ = 0 ⇒ μ₀ = 0`, which is vacuous for `β₀ = 1`. Why the page
  goes wrong: under `β₀ = μ₀ = 0`, `Z′₀ = H₀` becomes `C`; under `β_{n−1} = μₙ = 0`, `Z*_{n−1}`
  becomes `{c}`. In each case the other space with the same index (`Z*₀`, resp. `Z′_{n−1}`) is
  still invariant and new once `n ≥ 2`. For `n ≥ 2`, « all `βᵢ ≠ 0` » is necessary: every
  `i ≤ n − 1` with `βᵢ = 0` gives a space of dimension outside `{−1, 0, n, n + 1}`. That is a
  short argument from `invariant_iff`.
- Evidence: `page80c_fails`, `invariant_iff`, `Zp_invariant`; both transcriptions read
  « Il faut et s. » with no striking.
- Action: none on the verdict. The note could say « β₀ clause vacuous, omitted in Lean ».

**M4. The corrections of pp. 17, 35, 56, 81, 93.**
- Location: 72.28, 72.60, 72.106, 72.148, 72.166.
- Observation: each was compared with both transcriptions (scans 018, 036, 057, 082, 094); they
  agree with the register. The Lean counterexamples use the page's own conventions: p. 15
  `⟨aᵢ, a^∨_{i+1}⟩ = 1`, `λᵢ = −1` (`page17_fails`); the matrix as drawn, size `n + 1`
  (`page56_fails`); `cᵢ = 1 + αᵢ` read from the box and the matrix (`box_ne_underbrace`). One
  difference: 72.148 has no declaration that refutes the « `∉` » form. The refutation is
  `Zs_le_Zp_iff` plus `F_e_succ_succ`.
- Evidence: the Lean names above, read.
- Action: note for 72.148 (see the row).

**M5. Stiefel-Whitney classes, pp. 107–112 (72.181, 72.183, 72.186, 72.189, 72.190).**
- Location: pp. 108–111.
- Observation: the counterexample `β = (−1, 1)` over `ℝ` satisfies every hypothesis that pp. 107
  and 109 state: `2`, the `βᵢ`, `δ(f_V)` and the `ρ̃_{i,n−1}` invertible, and `σ` invertible
  (margin of p. 107). The diagnosis (the factor `β₀` dropped in the recursion) is right:
  `f(aᵢ) = β₀ · (β₁ ⋯ β_{i−1})`. The second computation of p. 110 is right and agrees with the
  counterexample (`w₂ = η₀² = ε²`). For p. 111, `∂2` is indeed missing, and `ηᵢ² = εηᵢ` makes
  the ten products dependent. The register cites no reference for the three standard facts used
  by hand.
- Evidence: `page109_counterexample`, `page110_diagonal`, `page108` read; the cohomology by hand.
- Action: add references. Delzant, *Définition des classes de Stiefel-Whitney d'un module
  quadratique sur un corps de caractéristique différente de 2*, C. R. Acad. Sci. Paris 255
  (1962), for `w_*` of a diagonal form. Milne, *Étale cohomology*, III.4, for Kummer theory and
  `H¹`. Milnor 1970, Lemma 1.1, for `(a)(a) = (a)(−1)`. In § 5.5 of the chapter, « Stiefel-Whitney
  (Delzant) » is listed among the names that are not on the page. The name Stiefel-Whitney is his
  (cover p. 106, p. 107); only the attribution to Delzant is the reading's. Reword.

**M6. p. 82, « ρ et les βᵢ » (72.151).**
- Location: p. 82.
- Observation: confirmed on the facsimile for this review: label « e) », and « que ρ et les βᵢ »
  before « soient ≠ 0 ». The second transcription agrees. Our transcription
  dropped `ρ` and misread the label.
- Evidence: `irreducible_on_C_iff`; facsimile.
- Action: correct our transcription of p. 82 (label e), `ρ`), and revise the modern reading's
  footnote, as #347 step 3 already plans.

**M7. The Schläfli identification is presented as the reading's.**
- Location: § 1 and § 5.5 of the chapter; `beta_cos`, `schlafli_polygon`, `schlafli_three`,
  `schlafli_four`, `cube_check`.
- Observation: yes. None of these carries `@[montpellier]`, their docstrings say « not on the
  page, the reading's identification », and no status row cites them. The page has `βᵢ = 4cos²θᵢ`
  (p. 33) and the list `−2, −1, 0, 1, α, α′` (p. 28), but not `θᵢ = π/pᵢ`, and no Schläfli symbol.
  The arithmetic was checked by hand on the cube: `β = (2, 1)` gives `R² = 3/4` and the ratio
  `2/3`.
- Evidence: Lean read.
- Action: none, apart from the Stiefel-Whitney wording of M5.

**M8. p. 96, « libre » (72.169).**
- Location: pp. 96–103.
- Observation: the register proves (A) ⇔ (B) in the strict sense of « libre » and shows that the
  weak sense fails (`not_condAw_imp`, over `ℤ`). Under the weak sense the page's 2°) would be
  false, so the choice decides a verdict. His own text supports the strict sense: the step of
  p. 98 (« `s_{n+1} ≡ λₙaₙ` », hence « `aₙ` libre mod `ℰₙ` » and `λₙ ∈ k*`) holds only for
  strict freeness, and p. 103 replaces « libre » by « strictement libre ».
- Evidence: `condAs_iff_condBs`, `not_condAw_imp` read.
- Action: cite p. 98 in the note of 72.169.

**M9. What is outside the count on pp. 7–9.**
- Location: § 3, list of passages outside the count; 72.12, 72.13.
- Observation: the list names « the bracketed calculation of pp. 7–9 », but rows 72.12 (p. 7) and
  72.13 (pp. 8–9) are counted. On our transcription the bracket of p. 7 closes on p. 7, the
  struck part is the top of p. 8, and the closing `]` of p. 9 is of uncertain attachment.
- Evidence: batch-01, pp. 7–9.
- Action: write « the bracketed case `β = ρ = 0` of p. 7 » instead.

**M10. Margin of p. 13 (72.18).**
- Location: p. 13.
- Observation: `Γ(S, 𝒪_S)^{2n+1}` (second transcription; ours `2n − 1`) counts `λᵢ` as arbitrary
  sections. The `λᵢ` must be units. The Lean classification is right; the margin's count is loose.
- Evidence: `pinned_classification`, `model_isUnit_iff`.
- Action: one sentence in the note.

**M11. *Proved* rows that rest on a short step by hand.**
- Location: 72.99, 72.111, 72.147.
- Observation: in each, the cited declarations need one more step for the statement on the
  page:
  - 72.99: the sign of `δ_ε`.
  - 72.111: `vec j` is `a′*ⱼ`.
  - 72.147: `Z′ᵢ ⊄ C` when `ρ ≠ 0`.

  The steps are easy, and the verdicts stand.
- Evidence: Lean read.
- Action: name the step in each note, as the register already does elsewhere (« by hand »).

## Answers

23 December 2026, GAP [#350](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/350)
(squash-merged as `98a3c02`) and the edition commit that adds this section. Each claim was checked
in both transcriptions, in the Lean, and on the facsimile for pp. 16, 23 and 66 (viewed only,
nothing kept). Transcription points are in `review/transcriptions.md` for the next revision of
`transcripts/72/`, which is not edited from the register; the modern reading `72.modern.tex` is
corrected where it repeated a reading the review settles (pp. 16, 23, 80 (c), 82).

| Item | Answer |
|---|---|
| 72.24, M1 | Accepted. On the facsimile the parenthesis « (mais non si `n = 2`) » is on its own line under the doubly underlined « si `n ≥ 2` », and the margin reads « (car `n ≥ 2` !) ». *Reading to check* → *not formalised* (lifting over a base, lemma of p. 94), with « probably a slip for `n = 1` (margin of p. 75); not counted false ». Supporting the slip: pp. 75–76 write « `n ≠ 2` » for `n ≥ 2` (errata). The row of `review/transcriptions.md`, § 3.I, a misprint row in `errata.md` and the modern reading's footnote are corrected. This settles the p. 16 item of step 3 in #347. |
| 72.41, M2 | Accepted. Read on the facsimile: c) begins « Si (`S` de car. 2, », with « `n` impair » and « Pour qu'il existe » added above; « faut que `ρ (= ρ′)` soit nilpotent », « suffit que `ρ = ρ′` soit nul », « Dans ce dernier cas » and « orthogonale » are legible, and the slanted margin ends with « `ρ′ = 0` … `S` réduit) ». c) is entered in the row as the second transcription's reading; not formalised. Status *partial* unchanged (a), b)). |
| 72.42, M2 | Accepted. The Corollaire is complete in both transcriptions and on the facsimile (« Alors, et alors seulement, ∃ unique `G`-automorphisme … Ce dernier est l'antipodisme »; ours has « dans ce seulement »). Row restated from the page; *not formalised* → *partial* with `antipode_even`, `antipode_odd` (scalar step, as 72.72). |
| 72.43 | Accepted: the second clause of the NB (identity iff `n` odd and characteristic `2`; `≠ id` on every fibre iff `n` even or `2` invertible) is in the row. |
| 72.146, M3 | Accepted: the note says the conjunct `β₀ = 0 ⇒ μ₀ = 0`, vacuous for `β₀ = 1`, is left out of `page80c_fails`, and why the page fails: it counts `Z′₀ = C` and `Z*_{n−1} = {c}` and forgets `Z*₀` and `Z′_{n−1}`. The modern reading's footnote, which left (c) unsettled, now gives the counterexample. |
| 72.148, M4 | Accepted, by a Lean statement. New `page81_fails` (`@[montpellier "72, 81"]`, #350): the « `∉` » form, `Z*ᵢ ⊂ Z′ᵢ ⇔ h_{i+1} ∉ Hᵢ`, fails for `n = 1`, `μ = β = 0` over `ℚ`, from `Zs_le_Zp_iff` and `F_e_succ_succ`. Cited in the row and the errata; *corrected* now has its refutation in Lean. |
| 72.181, 72.183, 72.186, 72.189, 72.190, M5 | Accepted, with one correction. References checked on zbMATH (title, venue) before entering them: A. Delzant, *Définition des classes de Stiefel-Whitney d'un module quadratique sur un corps de caractéristique différente de 2*, C. R. Acad. Sci. Paris 255 (1962), 1366–1368 (72.183); J. S. Milne, *Étale cohomology*, Princeton 1980, III.4 (`H¹(X, 𝔾_m) = Pic X`) with the Kummer sequence (72.189); J. Milnor, *Algebraic K-theory and quadratic forms*, Invent. Math. 9 (1970), 318–344 (72.190). Disagreement: in Milnor's paper `l(a)² = l(a)l(−1)` is **Lemma 1.2**; Lemma 1.1 is graded commutativity. The row cites Lemma 1.2. The three rows marked *partial* say « Lean: evidence against, not a partial proof ». |
| § 5.5, M5 | Accepted: « Stiefel-Whitney » is his (cover p. 106, p. 107); only the attribution to Delzant (1962) is listed as the reading's. |
| 72.151, M6 | Accepted, with an addition. The note says `irreducible_on_C_iff` reads « `n = 0` or `ρ ≠ 0` », which changes nothing since the folder has `n ≥ 1` (p. 2); the « i.e. » clause is `disc_V` by hand. Found while checking: the gloss attaches « car. `≠ 2` » to `n` impair in both transcriptions, but `φ_V` is degenerate in characteristic `2` exactly when `V` has odd rank `n + 1`, i.e. `n` even; the row already had the corrected parity silently. Now said in the note, with a misprint row in `errata.md` (not counted). The modern reading's footnote is corrected (label e), `ρ`, parity). Our transcription of p. 82 (label, `ρ`) is recorded in `review/transcriptions.md` for its next revision. |
| 72.99, M11 | Counted as a misprint, not a convention: p. 45 writes `δ(f) = −Fₙ`, and a signed discriminant of a form of rank `n + 2` would carry `(−1)^{(n+2)(n+1)/2}`, depending on `n` mod 4, never a uniform `+`. Errata row (p. 52); *proved* kept, since what the folder uses (a unit iff `Bσ` is one) does not see the sign. |
| 72.111, 72.147, M11 | Accepted: the hand step is named in each note (`vec j` is `a′*ⱼ`; the `Z′ᵢ ⊂ C` drop out because `c̃ ∈ Z′ᵢ ∖ C` when `ρ ≠ 0`). |
| 72.169, M8 | Accepted: p. 98 cited (« `s_{n+1}` libre mod `ℰₙ` » ⇒ « `aₙ` libre mod `ℰₙ` » and `λₙ ∈ k*`), with the « strictement libre » of p. 103. |
| 72.12, 72.13, M9 | Accepted. Both transcriptions close the bracket of p. 7 on p. 7 (the second has no `]` at the end of p. 9). « Outside the count » now reads « the bracketed case `β = ρ = 0` of p. 7 ». |
| 72.18, M10 | Accepted: one sentence in the row and in the p. 13 errata row (`λᵢ` units, parameters `(𝒪*)^{n+1} × 𝒪ⁿ`). |
| 72.120 | Accepted, with an addition. On the facsimile the exponent of `ρ` in the box is a « ? » (the second transcription reads `ρ^?`), and the top of p. 66, box included, is crossed by two long pencil diagonals, which both transcriptions record. The note says so; the row stays in the count and *proved*, since the same identity is boxed, unstruck, on p. 62 (72.114). |
| 72.150 | Not taken. The route is now in the note (`invariant_le_Vh_iff`, `ρ_one`), but neither step is a Lean statement, and the Remarque's condition `μ₀μ₁ − β₀ = 0` would rest on hand work only; *not formalised* kept. |
| 72.32 | Accepted: the witness `{4,4}`, `β = (2, 2)`, `ρ = 0` is in the note. |
| 72.60, M7 | No action asked; none taken. |

New totals for folder 72: proved 33, corrected 5, refuted 1, partial 70, not formalised 79,
conjecture 3, reading to check 0; 191 rows. `python3 scripts/check_register.py --gap` on a detached
worktree of GAP `origin/main` (`98a3c02`, which contains #350): OK for this register (2 Lean
files, 238 declarations, 216 citations, 191 statements).
