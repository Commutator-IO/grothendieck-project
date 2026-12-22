# Review of chapter 2 (folder 62): the old general draft

- Date: 22 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `a08281cac091d6208e8e4d03ece4fa9a0b9b7448` (GrothendieckArchivesProofs origin/main);
  register at edition commit `786d734d8d600d6809d0513806d1ad1f04badd27`
- Register: [chapter-2-generalites.md](../chapter-2-generalites.md)
- Sources read: our transcription `transcripts/62/batch-01.fr.tex` to `batch-05.fr.tex` (pp. 3–96;
  the scheme-theoretic pages 3–16 and 41–57 more quickly, the formula pages 13–39 and 59–96 line by
  line where a row cites Lean); the second transcription (Book I) on `62_scan019`, `021`
  (scan = page + 1); the facsimile `archives/batches/62/` on p. 20; the modernised reading where a
  row cites it; the Lean files `Folder62.lean`, `Folder62Formulaire.lean`, `Folder62Classical.lean`
  (statements and proofs read, nothing compiled or elaborated).

These are working drafts: an undated scheme-theoretic draft (« vieille rédaction », the typed versos
are Bourbaki drafts of 1957) and two older drafts of the classical theory. Many points are left
open by him: « Δ = b³ − 27c² ? » (p. 20), « à vérifier / compléter » (p. 18), « À compléter »
(p. 16), « Prouver … » (p. 29), « [lui donner un sens, et justifier cette assertion] » (p. 35),
« il faut remplacer ω₁ et ω₂ ! » (p. 59). The register respects them. Its six Lean verdicts on
false formulas (pp. 18, 20, 69, 90, 92, 93) were all rechecked by hand and are right. One of them,
p. 20, carries his own question mark. The nine *suspect* slips of pp. 63–94 are plain slips, most
contradicted by the page itself elsewhere (σ « paire » on p. 63, odd on p. 81; 2iπ in (16) on
p. 82, iπ in (26) on p. 84). Keeping them *suspect* until σ, ζ and sn exist in Lean is the rule
and is applied consistently.

`python3 scripts/check_register.py`, run on snapshots of edition and GAP origin/main, prints the
*Courbes elliptiques* totals of the README (62: 27, 5, 1, 24, 76, 5 reading to check, 9 suspect;
147). No name is undeclared.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 62.1 | *faithful* |  |
| 62.2 | *faithful* |  |
| 62.3 | *faithful* |  |
| 62.4 | *faithful* |  |
| 62.5 | *faithful* |  |
| 62.6 | *faithful* |  |
| 62.7 | *faithful* |  |
| 62.8 | *faithful* |  |
| 62.9 | *faithful* |  |
| 62.10 | *faithful* |  |
| 62.11 | *faithful* |  |
| 62.12 | *faithful* |  |
| 62.13 | *faithful* |  |
| 62.14 | *faithful* |  |
| 62.15 | *faithful* |  |
| 62.16 | *faithful* |  |
| 62.17 | *faithful* |  |
| 62.18 | *faithful* |  |
| 62.19 | *faithful* |  |
| 62.20 | *faithful* |  |
| 62.21 | *faithful* |  |
| 62.22 | *faithful* |  |
| 62.23 | *faithful* |  |
| 62.24 | *faithful* |  |
| 62.25 | *faithful with remarks* | The second transcription reads more of this scratch than ours: « Cas A local normal », « j une unité, pas j − 1 », and (j/(j − 1))³ ∈ A⁶A^* where ours has (1/(j − 1))³ after illegible words. *Reading to check* is right; the variant belongs in `review/transcriptions.md` (`62_scan019`). |
| 62.26 | *faithful* |  |
| 62.27 | *faithful with remarks* | On the sheet, « −27c²/(b³ − 27c²) = j » is followed by « 27c²(j − 1) = b³j ». The box b³/c² = 27(j − 1)/j is an exact consequence of that line, and so is the cubic, taking b = c. There is one error, the value of Δ taken from p. 20, not three. p. 18 carries no question mark, so the boxes are asserted on the scratch sheet, but they rest entirely on the doubted « Δ = b³ − 27c² ? » of p. 20. *Corrected* is right. The row and the errata row could say that the boxes are conditional on that line (both transcriptions agree on p. 18). |
| 62.28 | *faithful* |  |
| 62.29 | *faithful with remarks* | A second slip on the same page is not mentioned. The page sets Δ = ∏(3xᵢ² + b) = ∏f′(xᵢ), which is −disc for a cubic (∏_{i≠j}(xᵢ − xⱼ) = −∏_{i<j}(xᵢ − xⱼ)²). Then j = −27c²/Δ has the opposite sign of p. 22's j = −27c²/disc (a = 0), the j of pp. 35–39. Of the two possible corrections, only Δ = disc = −(4b³ + 27c²) agrees with p. 18's « j ≡ 1 : b³ = 0 ». `jc` uses exactly this (its docstring says Δ = −(4b³ + 27c²)), as does the corrected j of 62.27. The row should give the corrected Δ as −∏(3xᵢ² + b) = −(4b³ + 27c²), not only the value of the product. The facsimile of p. 20 was viewed: the expansion line above the box is correct, the box is not, and the « ? » is his. |
| 62.30 | *faithful* |  |
| 62.31 | *faithful* |  |
| 62.32 | *faithful* |  |
| 62.33 | *faithful* |  |
| 62.34 | *to correct* | p. 27, (1), (2). *Proved* rests on `p29_fixed`, which computes the fixed points of λ, μ, ν, φ off {0, 1}. Neither the statement Aut(P¹_S; 0, 1, ∞) = 𝔖₃ (every automorphism preserving the three sections is one of the six) nor even its version over a field is in Lean. The six maps form 𝔖₃ by the table 62.35–62.40, but exhaustiveness is not proved. Status should be *partial*, the note naming what is proved. |
| 62.35 | *faithful* |  |
| 62.36 | *faithful* |  |
| 62.37 | *faithful* |  |
| 62.38 | *faithful* |  |
| 62.39 | *faithful with remarks* | `p27_order_two` counts in the abstract `Equiv.Perm (Fin 3)`, not among the six substitutions, and says nothing of invariance or the semidirect product. The identification with the Möbius maps is what 62.35–62.38 show. *Proved* is acceptable for an elementary row; the note could say that the count is in 𝔖₃. |
| 62.40 | *faithful* |  |
| 62.41 | *faithful* |  |
| 62.42 | *faithful* |  |
| 62.43 | *faithful* |  |
| 62.44 | *faithful* |  |
| 62.45 | *faithful* |  |
| 62.46 | *faithful* |  |
| 62.47 | *faithful* |  |
| 62.48 | *faithful* |  |
| 62.49 | *faithful* |  |
| 62.50 | *faithful* |  |
| 62.51 | *to correct* | p. 39, (10), (11). The formulas are proved exactly (`p37_f`, `p39_f_sq`). The rest of the row, « defined over S », « a Galois 𝔖₃-cover unramified over (𝐆_m)_S − 1 », is only fibre by fibre over a field with 6 invertible (`j_eq_iff`). The lemma that gives unramifiedness where j ≠ 0, 1 (`stabilizer_trivial_iff`) is not even cited. 62.54, 62.56, 62.58 rest on the same kind of evidence and are *partial*. Status should be *partial*, or the row split into the formulas (*proved*) and the cover (*partial*). |
| 62.52 | *faithful* |  |
| 62.53 | *faithful* |  |
| 62.54 | *faithful* |  |
| 62.55 | *faithful* |  |
| 62.56 | *faithful* |  |
| 62.57 | *faithful* |  |
| 62.58 | *faithful* |  |
| 62.59 | *faithful* |  |
| 62.60 | *faithful* |  |
| 62.61 | *faithful* |  |
| 62.62 | *faithful* |  |
| 62.63 | *faithful* |  |
| 62.64 | *faithful with remarks* | Right as *partial*: the first-written claim is false (`p59_exp_periods`) and his own interlinear addition withdraws it (« il faut remplacer … »). The errata table numbers this row 62.63, which is the scratch of p. 57. |
| 62.65 | *faithful* |  |
| 62.66 | *faithful* |  |
| 62.67 | *faithful* |  |
| 62.68 | *faithful* |  |
| 62.69 | *faithful* |  |
| 62.70 | *faithful* |  |
| 62.71 | *faithful* |  |
| 62.72 | *faithful* |  |
| 62.73 | *faithful* |  |
| 62.74 | *faithful with remarks* | `p61_differential_equation` proves the equation with c₁ := 3G₄, c₂ := 5G₆. On p. 61 the cₖ are the Laurent coefficients of ℘. Identifying them with the lattice sums is 62.80 and 62.109, neither formalised. *Proved* holds for the equation with the cₖ replaced by their lattice-sum values; the note should say so explicitly. |
| 62.75 | *faithful* |  |
| 62.76 | *faithful* |  |
| 62.77 | *faithful* |  |
| 62.78 | *faithful* |  |
| 62.79 | *faithful* |  |
| 62.80 | *faithful* |  |
| 62.81 | *faithful* |  |
| 62.82 | *faithful* |  |
| 62.83 | *faithful* |  |
| 62.84 | *faithful* |  |
| 62.85 | *faithful* |  |
| 62.86 | *faithful* |  |
| 62.87 | *faithful* |  |
| 62.88 | *faithful* |  |
| 62.89 | *faithful* |  |
| 62.90 | *faithful* |  |
| 62.91 | *faithful* |  |
| 62.92 | *faithful* |  |
| 62.93 | *faithful* |  |
| 62.94 | *faithful* |  |
| 62.95 | *faithful* |  |
| 62.96 | *faithful* |  |
| 62.97 | *faithful* |  |
| 62.98 | *faithful* |  |
| 62.99 | *faithful* |  |
| 62.100 | *faithful* |  |
| 62.101 | *faithful* |  |
| 62.102 | *faithful* |  |
| 62.103 | *faithful* |  |
| 62.104 | *faithful* |  |
| 62.105 | *faithful* |  |
| 62.106 | *faithful* |  |
| 62.107 | *faithful* |  |
| 62.108 | *faithful* |  |
| 62.109 | *faithful* |  |
| 62.110 | *faithful* |  |
| 62.111 | *faithful* |  |
| 62.112 | *faithful* |  |
| 62.113 | *faithful with remarks* | The errata table numbers the « c₂/3 » slip of (8) 62.115; it belongs to this row. |
| 62.114 | *faithful* |  |
| 62.115 | *faithful* |  |
| 62.116 | *faithful* |  |
| 62.117 | *faithful* |  |
| 62.118 | *faithful* |  |
| 62.119 | *faithful* |  |
| 62.120 | *faithful* |  |
| 62.121 | *faithful* |  |
| 62.122 | *faithful* |  |
| 62.123 | *faithful* |  |
| 62.124 | *faithful* |  |
| 62.125 | *faithful* |  |
| 62.126 | *faithful* |  |
| 62.127 | *faithful* |  |
| 62.128 | *faithful* |  |
| 62.129 | *faithful* |  |
| 62.130 | *faithful* |  |
| 62.131 | *faithful* |  |
| 62.132 | *faithful* |  |
| 62.133 | *faithful* |  |
| 62.134 | *faithful* |  |
| 62.135 | *faithful* |  |
| 62.136 | *faithful* |  |
| 62.137 | *faithful* |  |
| 62.138 | *faithful with remarks* | Checked: the page's normalisation is its own J = g₂³/Δ (p. 91), so the swap is not a matter of convention; both transcriptions pair J(i) with 0 and g₂ = 0. In Lean, `J hex = 0` follows from `hex.g₂ = 0` alone, since x/0 = 0. The refutation of J(ρ) = 1 is sound either way, because J = 1 forces g₂³ = Δ ≠ 0. The other half, J(i) = 0, is not refuted in Lean: that needs g₂(i) ≠ 0, i.e. Δ ≠ 0. *Refuted* therefore stands on the ρ half, as the note implies. |
| 62.139 | *faithful* |  |
| 62.140 | *faithful* |  |
| 62.141 | *faithful* |  |
| 62.142 | *faithful* |  |
| 62.143 | *faithful* |  |
| 62.144 | *faithful* |  |
| 62.145 | *faithful* |  |
| 62.146 | *faithful* |  |
| 62.147 | *faithful* |  |

Counts: 147 rows: 137 *faithful*, 8 *faithful with remarks* (62.25, 62.27, 62.29, 62.39, 62.64, 62.74, 62.113, 62.138), 2 *to correct* (62.34, 62.51). No labelled statement is missing: every Proposition, Corollaire, Théorème, Exemple and numbered formula found in the transcription has a row, except the two corollaries of p. 7 in a cancelled frame, rightly left out. The pencil remark on the Bourbaki verso of p. 21 has no row (M6).

## Main comments

**M1.** Location: pp. 18, 20, 22; 62.27, 62.29. Observation: on p. 20 the « ? » is his and stands
against the boxed value Δ = b³ − 27c². The expansion above the box is correct:
∏(3xᵢ² + b) = 27(x₁x₂x₃)² + 9bΣ(x₁x₂)² + 3b²Σxᵢ² + b³. Only the summation to b³ − 27c² is wrong;
the true value is 4b³ + 27c². p. 18 starts from j = −27c²/(b³ − 27c²) without a question mark and
derives the two boxes exactly from it. They are asserted on the scratch sheet but conditional on
the doubted line: one error, not three. Separately, p. 20 takes Δ = ∏f′(xᵢ), which is −disc for a
cubic. With it, j = −27c²/Δ has the sign opposite to p. 22 and pp. 35–39. The consistent
correction, which `jc` uses, is Δ = −(4b³ + 27c²). Evidence: facsimile p. 20 (batch 1, view
only); `62_scan019`, `62_scan021`; `p20_prod`, `p20_page_false`, `p18_page_j_false`,
`p18_corrected`, `p18_cubic_corrected`, `jc` read; the identities checked by hand. Action: say both
points in 62.27, 62.29, in Divergence 1 and in the errata row of 62.27.

**M2.** Location: pp. 27, 39; 62.34, 62.51 (to correct). Observation: two rows are *proved* on
evidence that elsewhere in the chapter gives *partial*. 62.34 claims that the automorphisms of
P¹_S fixing {0, 1, ∞} are exactly six, and Lean has only their fixed points. 62.51 claims a Galois
𝔖₃-cover over S unramified over (𝐆_m)_S − 1, and Lean has it fibre by fibre over a field (compare
62.54, 62.56, 62.58). Evidence: `p29_fixed`, `j_eq_iff`, `stabilizer_trivial_iff` read. Action:
*partial* for both (or split 62.51); update the totals (62: proved 25, partial 26).

**M3.** Location: pp. 69, 90, 92, 93; 62.95, 62.134, 62.138, 62.141. Observation: the four
false formulas of the classical part were rechecked by hand. On p. 69, cn(u/√(1 − k²)) solves the
sn equation with ρ² = −k²/(1 − k²), and dn(u/(i√(1 − k²))) with ρ² = 1/(1 − k²). On p. 90,
4z³ − g₂z − g₃ = 4∏(z − eᵢ) gives g₂ = −4Σeᵢeⱼ. On p. 92, the swap happens under the page's own
normalisation J = g₂³/Δ of p. 91. On p. 93, for k = 1, dn² = 1 − sn² = cn², so dn = 1/ch. The
readings are those of our transcription; the register reports agreement of the second
transcription on pp. 92–93. Evidence: `p69_rho_page_false`, `p69_rho_corrected`, `p90_g`,
`p90_page_false`, `p92_J_hexagonal`, `p92_g₃_square`, `p93_dn_page_false`, `p93_dn_corrected`
read. On `p92_J_hexagonal`, see the 62.138 line. Action: none beyond the 62.138 note.

**M4.** Location: proved rows checked against the page. Observation: the 𝔖₃ table (62.35–62.40)
is exact with the product « first the left factor ». For example λμ: t ↦ 1/t ↦ 1 − 1/t = φ. The
matrix products in `p27_table_*` and `p27_conj` implement that order consistently (^gh = g h g⁻¹
as the matrix M_{g⁻¹}M_hM_g). Liouville (62.67): `p60_theorem_I` assumes an entire function with
the two periods of a `PeriodPair`, which is the page's statement. Θ (62.123, 62.124): (4) and (5)
were checked by hand. (n − ½)² + 2n − 1 = (n + ½)² − 1 gives the shift n ↦ n + 1 and the factor
−e^{−2iπv − iπt}, and e^{4iπ(n − ½)²} = −1. `Θ` is a `tsum` with no hypothesis Im t > 0, and
the identities hold unconditionally because they reindex by an equivalence and pull out constant
factors. Outside the half-plane both sides are 0, which is harmless. ℘′ at the half-periods
(62.75, 62.110): `p61_derivWeierstrassP_half` also covers w/2 in the lattice, where Mathlib's ℘′
has the junk value 0. Harmless; the page's ωᵢ are true half-periods, as in `p61_e_root`.
(13) of p. 69 (62.94), (7) of p. 80 (62.112) and 1° of p. 65 (62.84, with the page's e₁, e₂, e₃
and ℘z₀, ℘′z₀) were also checked by hand. Evidence: the Lean statements read; by hand. Action:
none.

**M5.** Location: 62.74. Observation: the one proved row whose Lean statement replaces a symbol of
the page by its value: c₁, c₂ are Laurent coefficients on p. 61 and 3G₄, 5G₆ in Lean. Evidence:
`p61_differential_equation`. Action: say so in the note (see the 62.74 line).

**M6.** Location: pp. 21, 23, 42 (Bourbaki n° 276 versos). Observation: the README says his marks on
other authors' texts are counted, but the three pencil notes on these versos are not. The p. 23
note is an editorial instruction (« Dire que … ») and p. 42 is one word (« topol. »), so leaving
them out is consistent with the treatment of the p. 75 SGA 4 corrections in folder 63. The p. 21
note, « fait général … métrisables ! » against Corollaire 1 of n° 276, is a mathematical remark,
mostly illegible, with uncertain attribution. Evidence: `batch-02.fr.tex` pp. 21, 23;
`batch-03.fr.tex` p. 42. Action: either a row (*reading to check*, not about elliptic curves) or
one sentence in the chapter and README saying that marks on the Bourbaki versos are not counted.

**M7.** Location: `errata.md`, folder 62 table. Observation: two row numbers are off by the
renumbering. « 62.63 | 62, 59 » is 62.64, and « 62.115 | 62, 80 | (8) » is 62.113 (62.115 is σ,
p. 81). Evidence: the chapter table. Action: renumber the two errata rows.

**M8.** Location: page attributes in `Folder62.lean`, `Folder62Formulaire.lean`,
`Folder62Classical.lean`. Observation: (a) `Folder62.j_eq_one_sub_jcl` carries
`@[montpellier "62, 35–47"]`, but j = 1 − j_cl/1728 is not on any page. p. 24 uses the classical j
without relating it to his, and pp. 35–47 never write j_cl. It is the modernised reading's
comparison, cited by no row, as Divergence 10 says. The attribute should go. (b) `kappa` carries
« 62, 35–47 », but σ is defined on p. 27 (6)) and used on p. 39; « 62, 27 » would be exact.
(c) Among corrected forms, `p18_corrected`, `p20_prod` and `p90_g` carry the page while
`p18_cubic_corrected`, `p69_rho_corrected` and `p93_dn_corrected` do not. Counterexamples
carrying the page they answer is the repository's convention; for corrected forms no convention
is visible. Evidence: the attribute lines. Action: next GAP pass (remove (a); align (b), (c)); no
register change.

**M9.** Location: not-formalised rows, a sample. Observation: 62.1–62.11, 62.14–62.16, 62.22, 62.45–62.48,
62.53, 62.55, 62.60, 62.61 (schemes over a base), 62.68–62.72, 62.77–62.83 (ζ, σ, residues),
62.88–62.92, 62.96, 62.100, 62.101, 62.139, 62.140, 62.142, 62.144–62.146 (sn, cn, dn), 62.102
(Riemann surfaces) and 62.105–62.108 (Laurent expansions): the reasons are accurate. Two are
within reach of Mathlib as it is, and the reasons could say so. 62.76 differentiates the
differential equation of ℘. For 62.129, Mathlib's `jacobiTheta₂_functional_equation` is cited and
only the translation to Θ is missing. One classification is debatable. 62.7 « ℰ₃ engendre Γ_* »
is called « literally false in degrees 1, 2 (the reading) », which under the README's definitions
is a reason for *suspect*. The intended sense, the filtered algebra ⋃ℰₙ, makes it true, so *not
formalised* with that sense stated is the better choice, and the note nearly says it. Evidence:
the rows and the pages. Action: optional wording.

**M10.** Location: p. 18, 62.25. Observation: the second transcription reads the scratch more fully than
ours (see the 62.25 line), and `review/transcriptions.md` has no p. 18 entry. Evidence:
`62_scan019`. Action: add the variant.

The leaves declared not his or without a statement (covers, blank pages, the Bourbaki n° 276 and
n° 272 versos, the jottings of p. 46, the cancelled corollaries of p. 7, the cancelled p. 76) are
correctly excluded; for the pencil words on the versos see M6.

## Answers

22 December 2026, GAP [#323](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/323)
(squash-merged as `fdaf30e`) and the edition commit that adds this section.

| Item | Answer |
|---|---|
| 62.34 (to correct), M2 | *Partial*: the note says only the fixed points (`p29_fixed`) and the table are in Lean, not that the six maps exhaust the automorphisms. |
| 62.51 (to correct), M2 | *Partial*, not split: the formulas (10), (11) proved exactly (`p37_f`, `p39_f_sq`), the cover only fibre by fibre; `stabilizer_trivial_iff` (free exactly where `j ≠ 0, 1`) now cited. 62.54, 62.56 (*partial*, fibre by fibre) are consistent; 62.58 now cites `stabilizer_trivial_iff` too. |
| 62.25, M10 | Variant of `62_scan019` in the note and in `review/transcriptions.md`. |
| 62.27, M1 | One error, not three: the note and the errata row say the boxes follow exactly from the first line, which rests on p. 20. |
| 62.29, M1 | The second slip is recorded: `Δ = ∏f′(xᵢ) = −disc`; consistent correction `Δ = −(4b³ + 27c²)`, as `jc` uses (row, errata, Divergence 1, and the docstring of `p20_prod` in #323). |
| 62.39 | Note: the count is in the abstract `Perm (Fin 3)`; invariance and the semidirect product not stated. *Proved* kept. |
| 62.64, 62.113, M7 | Errata rows renumbered (62.63 → 62.64, 62.115 → 62.113); 62.113's note punctuated. |
| 62.74, M5 | Note: the page's Laurent coefficients `c₁`, `c₂` are replaced in Lean by their values `3G₄`, `5G₆` (62.80, 62.109 not formalised). |
| 62.138 | The `J(i) = 0` half is not refuted in Lean (it needs `Δ ≠ 0`, absent from Mathlib; not short): said in the row, the errata and the docstring of `p92_g₃_square`; by hand it fails since `g₃(i) = 0` and `Δ ≠ 0` give `g₂(i)³ = Δ ≠ 0`. *Refuted* rests on the `ρ` half. |
| M6 | His pencil notes on the Bourbaki versos are now rows, as the README's rule says: 62.29a (p. 21, the mathematical remark « … métrisables ! », *reading to check*), 62.31a (p. 23, the instruction « Dire que … », *not formalised*), 62.53a (p. 42, « topol. », *not formalised*). The README states the counting rule. |
| M8 | (a) `j_eq_one_sub_jcl` lost its page attribute; (b) `kappa` now « 62, 27 »; (c) pure corrections carry no page (`p18_corrected`, `p20_prod` lost theirs; `p18_cubic_corrected`, `p69_rho_corrected`, `p93_dn_corrected` had none), counterexamples keep theirs. `p90_g` keeps « 62, 90 »: it also states `Σeᵢ = 0` and `g₃ = 4e₁e₂e₃`, which are on the page. All in #323; Divergence 10 updated. |
| M9 | 62.76 and 62.129 now say « within reach of Mathlib »; 62.7 reworded (not formalised in its intended sense). |
| M3, M4 | No action needed. |

New totals for folder 62: proved 25, corrected 5, refuted 1, partial 26, not formalised 78,
reading to check 6, suspect 9; 150 rows (147 + 62.29a, 62.31a, 62.53a). Register total: 194.
`python3 scripts/check_register.py --gap` on GAP `origin/main` (`fdaf30e`): OK for this register.
