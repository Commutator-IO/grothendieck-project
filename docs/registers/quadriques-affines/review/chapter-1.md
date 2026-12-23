# Review of chapter 1 (folder 77): affine quadrics, quadratic extensions

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `3e2d90151185bf621b2a34eba456fd910ccee16a` (GAP origin/main); register as of
  edition commit `ed6328f`
- Register: [chapter-1-affine-quadrics.md](../chapter-1-affine-quadrics.md), with
  [errata.md](../errata.md) and [transcriptions.md](transcriptions.md)
- Sources read: our transcription `transcripts/77/batch-01.fr.tex` to `batch-08.fr.tex` (pp. 2–157,
  whole); the second transcription, Book IV of the independent edition, folder 77 scans 002–158
  (scan = page + 1, confirmed on pp. 10, 12, 13, 15, 18, 41, 81, 119, 154, 155); the modern reading
  `transcripts/77/77.modern.tex` where the register leans on it (pp. 120–123, 154). The facsimile was
  viewed on pp. 10, 15, 81, 100, 119 and 154 (crops not kept).
- Lean read, not compiled: `Grothendieck/RingTheory/Folder77.lean`,
  `Grothendieck/LinearAlgebra/Folder77Conics.lean`, `Grothendieck/RingTheory/Folder77Extensions.lean`,
  `Grothendieck/LinearAlgebra/Folder77Orthogonal.lean`. No other declaration on origin/main carries
  `@[montpellier "77, …"]`; `Solution/Folder77.lean` only re-exports `prop85_local`. The determinant
  of p. 12, the box of p. 116 and its (0) and (3) were also recomputed with a computer algebra system.
- `python3 scripts/check_register.py`, run against a detached worktree of GAP origin/main (removed
  after): OK (quadriques-affines: 4 Lean files, 207 declarations, 112 citations, 152 statements).

These are private working notes, several of them drafts that he abandons or redoes (three drafts of
the mixed case, two of the circumscribed conic, the Proposition of p. 77 redone on pp. 83 and 85).
Many gaps are his own question marks: « Étudier la multiplicité … ? » (p. 12), « sauf erreur »
(p. 42), « il faudrait vérifier » (p. 52), « vérifier cette affirmation ! » (p. 119), « Mais lequel
des deux ? » (p. 112). The Lean is sound where it exists: every counterexample meets the page's
hypotheses as read, and the four corrected forms are right (checked by hand and by machine). The
four corrections themselves stand. Six lines are *to correct*: two readings that the facsimile
settles against the register (77.11, 77.18), a note that calls struck a condition that is not
(77.102), a corollary false as written in residue characteristic 2 that the register explains but
does not count (77.142), a theorem in odd rank described as a withdrawn even-rank definition
(77.146), and a Lemma on p. 81 left outside the count as struck although it is not.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 77.1 | *faithful* | pp. 2–3; ten categories asserted equivalent, no proof. |
| 77.2 | *faithful* | p. 3; he writes « faux » himself. `margin_three` (no map at all, a fortiori no linear one) is a true and stronger form of the margin's point. |
| 77.3 | *faithful* | p. 3. |
| 77.4 | *faithful* | p. 4; end of D) struck and illegible, as said. |
| 77.5 | *faithful* | p. 5. |
| 77.6 | *faithful* | p. 5. |
| 77.7 | *faithful* | p. 5; `reflection_formula`, `reflection_formula'` take `σ = [[p, q], [r, −p]]`, `p² + qr = 1`, which is exactly trace `0`, `σ² = 1` for `2 × 2` matrices. |
| 77.8 | *faithful* | p. 7. |
| 77.9 | *faithful* | pp. 7–8. |
| 77.10 | *faithful* | pp. 8–10. |
| 77.11 | *to correct* | p. 10. The label quotes « `ζ⁴ − 1` inv., i.e. `4(α² − 4)` inv. ». Book IV reads « `ζ² − 1` est inv. i.e. `(α² − 4)` » with the `4` deleted, and the facsimile has the `4` inked out (the exponent of `ζ` is small; it is consistent with `2`). The page is then self-consistent (`(ζ² − 1)² = ζ²(α² − 4)`), and the note's remark that `ζ⁴ − 1` needs `α(α² − 4)` answers a misreading. Quote the page as Book IV reads it, drop the remark, add the row to `review/transcriptions.md` (M2). |
| 77.12 | *faithful with remarks* | p. 10; `det_Q`, `page10_fails` meet the page (« de matrice … a le déterminant »: the determinant of the matrix written). In rank 3 the signed discriminant `(−1)^{n(n−1)/2} det` would give `2ab²`; the folder does not use it: p. 13 gives `δ = −2(α + 2)` (= `det`, `det_q0`) and p. 128 `δ'(q₃) = −1` (= `det/2`, `det_std_odd`). Worth one sentence in the note, since it is the only reading under which (6) is right (M6). |
| 77.13 | *faithful* | pp. 10–11; `Q_vertex`. |
| 77.14 | *faithful* | pp. 11–12; `det_five` checked independently: `Δ(ζ) = ζ⁻¹⁰(ζ − 1)¹⁰(ζ + 1)⁴(ζ² + 1)(ζ² + ζ + 1)²`. Over a field with `ζ ≠ 0`; `RatFunc ℚ` gives the Laurent identity. |
| 77.15 | *faithful with remarks* | p. 13; « vanishes on all vertices » is not a Lean statement: it follows from `conic_unique` and `q0_invariant` by iterating the rotation (one line by hand). The rotation `(x, y) ↦ (1 − y + αx, x)` does send `s₋₁ ↦ s₀ ↦ s₁ ↦ s₂`. |
| 77.16 | *faithful* | p. 13; `δ₀ = α² − 4` is the rank-2 `b² − 4ac` (= `−det`), not in Lean and not needed. |
| 77.17 | *faithful* | p. 14; `q0_factor`. |
| 77.18 | *to correct* | p. 15, facsimile consulted. The labels of the frame were changed by overwriting (bold `2`, `3`) in the three definitions and in the first NB line (`e₁ = f₂ − (1 − ζ)f₃ = f₂ + (ζ − 1)f₃`), but not in the next two lines, which keep the old labels: « `e₂ = ζ⁻¹f₁ − ζ⁻¹f₃ + (1 − ζ⁻¹)f₂` », « `e₃ = f₂` » (the last index of `e₂` at the edge of the sheet). Book IV reads the page; ours normalised the indices silently. In either labelling the coefficient of the vector `(0, 0, 1)` is `ζ⁻¹ − 1`, so `(1 − ζ⁻¹)` is a sign slip; nothing depends on it. Close *reading to check*: status *not formalised* (or prove the three-line identity), a misprint row in `errata.md`, and the transcriptions row updated (M1). |
| 77.19 | *faithful* | p. 17. |
| 77.20 | *faithful* | p. 18; `conic_values`. |
| 77.21 | *faithful* | p. 18; `page18_fails` meets the hypothesis as written (`α = −1`, `α − 1 = −2` a unit in `ℚ`); at `α = −1`, `s₂ = s₋₁` and `s₋₂ = s₁`, which is the « triangle » he excludes. Book IV also reads « `α − 1` ». |
| 77.22 | *faithful* | p. 19; `tangent_plane`. |
| 77.23 | *faithful* | p. 19. |
| 77.24 | *faithful* | p. 21. |
| 77.25 | *faithful* | pp. 21–22. |
| 77.26 | *faithful* | p. 22. |
| 77.27 | *faithful* | p. 23. |
| 77.28 | *faithful* | p. 23; `QuadraticAlgebra R (−c) b` is `t² = bt − c`. |
| 77.29 | *faithful* | p. 24. |
| 77.30 | *faithful* | p. 24. |
| 77.31 | *faithful* | p. 25; Gram matrix `[[2, b], [b, 2c]]`. |
| 77.32 | *faithful* | p. 26. |
| 77.33 | *faithful* | p. 27. |
| 77.34 | *faithful* | p. 28; `(n − p)!/((n − i)! q!) = C(n − p, i − p)`. |
| 77.35 | *faithful* | p. 29. |
| 77.36 | *faithful* | pp. 30–31. |
| 77.37 | *faithful* | pp. 31–32. |
| 77.38 | *faithful* | p. 33. |
| 77.39 | *faithful* | p. 33. |
| 77.40 | *faithful* | pp. 34–35. |
| 77.41 | *faithful* | p. 37. |
| 77.42 | *faithful* | p. 38. |
| 77.43 | *faithful* | pp. 39–40; a unital structure on a free `B` with basis `(e, t)` is fixed by `t² = bt − c`, so `norm_eq_form` and `norm_determines` give a) ⇔ d) there. |
| 77.44 | *faithful* | pp. 40–42; « sauf erreur » is his. (73) is also off by the sign `ε` (as written `f_n(e_B) = ε`), in a line he marks « formule à prouver »; not counted. |
| 77.45 | *faithful* | pp. 41–42; (74) and (75) are right (`(−v)ⁿ f(−u/v) = Π(u + v tᵢ)`). |
| 77.46 | *faithful* | p. 43. |
| 77.47 | *faithful* | p. 44; *reading to check* justified. |
| 77.48 | *faithful* | p. 45. |
| 77.49 | *faithful with remarks* | pp. 45–46; `pseudo_refl_sq` is the identity; « involutive iff `a(e) = −2` » needs `a ⊗ e` nowhere zero for the « only if », which the page has (`a ≠ 0` on each fibre) and is by hand. |
| 77.50 | *faithful* | p. 46; `star_eq_self_iff`. |
| 77.51 | *faithful* | pp. 47–48. |
| 77.52 | *faithful* | p. 48. |
| 77.53 | *faithful* | p. 49. |
| 77.54 | *faithful* | p. 50. |
| 77.55 | *faithful* | p. 51; `char_two_star`. |
| 77.56 | *faithful* | pp. 51–52. |
| 77.57 | *faithful* | pp. 52–54. |
| 77.58 | *faithful* | pp. 54–55. |
| 77.59 | *faithful* | pp. 55–56. |
| 77.60 | *faithful with remarks* | p. 56. The Theorem is true as stated (full faithfulness and uniqueness of isomorphisms make existence local, and locally the lift of `b₀` exists). Of the two Lean names, `iso_unique` carries the content; `exists_c_iff` is the definition of `4 ∣ b² − 𝔇`. *Partial* is fair; the note should not suggest that the image is « proved » beyond that. |
| 77.61 | *faithful* | p. 57. |
| 77.62 | *faithful* | p. 57. |
| 77.63 | *faithful* | p. 58; `iso_unique` has exactly the page's hypotheses (2 regular, `b' ≡ b`, same `𝔇`). |
| 77.64 | *faithful with remarks* | pp. 58–60; same remark on `exists_c_iff` as 77.60. |
| 77.65 | *faithful* | pp. 58–60. |
| 77.66 | *faithful with remarks* | p. 61; the Lean is the tautology `exists_c_iff`; the content (a lift `b₁` with `b₁² = 𝔇₁`, the `H¹(S₀, L₀)` obstruction) is not in Lean. *Partial* is generous; say so. |
| 77.67 | *faithful* | pp. 61–62. |
| 77.68 | *faithful* | p. 62. |
| 77.69 | *faithful* | p. 63. |
| 77.70 | *faithful* | pp. 65–67; the bound « ≥ 2 » in `ν*⁺`, `ν*` is a slip: with 2-cycles counted in `ν*⁺`, `(−1)^{ν₂ + ν*⁺}` would not be the sign. |
| 77.71 | *faithful* | p. 68; `polar` has `2Yᵢ` on the diagonal, as `φ(Xᵢᵢ) = 2Yᵢ`. |
| 77.72 | *faithful* | pp. 68–71; `hafnian` is the page's `B`. |
| 77.73 | *faithful with remarks* | p. 73; the Lean gives the identity and the divisibility criterion; the Lemma's « il f. et s. » with a), b) is assembled by hand (two lines). |
| 77.74 | *faithful* | p. 77; `prop77` checked line by line: `IsIntegrallyClosed (A ⧸ 2A)` is closure in the total ring of fractions; « réduit » unused; the converse (`v = 1`, `b' = Δᵈb`) is clear. |
| 77.75 | *faithful* | p. 77. |
| 77.76 | *faithful* | pp. 77–79. |
| 77.77 | *faithful* | p. 81; `page81_U_fails` satisfies `u ≠ 0`, `T² + bT + c = 0`, `b² − 4c = Δu²`; Book IV reads the same `U`. |
| 77.78 | *faithful* | p. 83. |
| 77.79 | *faithful* | p. 84. |
| 77.80 | *faithful with remarks* | p. 85; the TFAE, `prop85_exists_unique_iso` and `prop85_iso_unique` match the page (c) asks no rank, which only strengthens c) ⇒ a)). Two points on the GAP side: the module comment before `extension_across_two_counterexample` and the docstring of `B3_not_etale` still say « étale » is struck on the page, which the facsimile check of #35 overturned; and the counterexample states a ring isomorphism `(B₃)₂ ≃+* C₆`, while c) asks one of `A_Δ`-algebras (the one built is one, as `B3_not_etale` shows; the statement could say so) (M7). |
| 77.81 | *faithful* | p. 86. |
| 77.82 | *faithful* | p. 87. |
| 77.83 | *faithful* | p. 89. |
| 77.84 | *faithful* | pp. 89–90. |
| 77.85 | *faithful* | pp. 91–92. |
| 77.86 | *faithful* | p. 93; `φ(x, y) = xy + yx` and the commutator, as (5)–(9) define them. |
| 77.87 | *faithful* | p. 93. |
| 77.88 | *faithful* | pp. 94–97. |
| 77.89 | *faithful* | p. 97. |
| 77.90 | *faithful* | p. 98. |
| 77.91 | *faithful with remarks* | p. 98; `hors_de_U` concludes `x = c x₀`, `y = d x₀` without `c² + d² ≠ 0`, which the page has (`a + ib ∈ 𝔾_m`) and which follows from the standing hypothesis that `x + iy` vanishes nowhere; the converse is immediate. |
| 77.92 | *faithful with remarks* | p. 101. The note says the rescaling of p. 100 is « in an abandoned frame »: only the top of p. 100 (`q'' = 4q'`) is framed; the « Remarque » below is open, and its normalisation is off: from « `λ⁻³μ⁻² = −¼` » he writes `−2^{−(3α+2β)} = −2²` for `−2^{−2}`, takes `λ = −1`, `μ = ½`, for which `−4λ⁻³μ⁻² = 16`, not `1` (`μ = 2` is needed). Unlabelled and unused later (M5). |
| 77.93 | *faithful* | pp. 102–104. |
| 77.94 | *faithful* | p. 105. |
| 77.95 | *faithful* | p. 106. |
| 77.96 | *faithful* | pp. 107–109. |
| 77.97 | *faithful* | pp. 110–112. |
| 77.98 | *faithful* | pp. 113–115; `F_M_eq`. |
| 77.99 | *faithful* | p. 116; checked independently: the true identity has `+` before both terms, (0) holds for trace 0, and the page's (3) should read `det u − ¼(tr u)²`. `page116_fails` covers both signs read. |
| 77.100 | *faithful* | pp. 117–118. |
| 77.101 | *faithful* | pp. 118–119. |
| 77.102 | *to correct* | p. 119. The note says (9) is struck by hatching. It is not: the hatching covers the first try « `E = {…= 1}` » around it, and the final condition, with `π(x)` written over, is `π(x) = φ(a, x)`, as our transcription's own comment, Book IV and the facsimile show. Only (11) on p. 120 is struck. So the page has (9), and (10) follows from it as the page says; « the reading adopts it » should go. Also, `piForm_self` is tagged « 77, 117 » for (10) of p. 119. |
| 77.103 | *faithful* | p. 120. |
| 77.104 | *faithful* | p. 120; with `π(a) = 2` the equation is `q₀(x) = −¼`, as said. |
| 77.105 | *faithful* | pp. 120–121. |
| 77.106 | *faithful* | pp. 122–123. |
| 77.107 | *faithful* | p. 123; both read « `π(a) = 2` »; the modern reading's footnote (« la page justifie (21) par `π(a) = 1` ») is stale and should be corrected in the reading. |
| 77.108 | *faithful with remarks* | p. 123. The note's last sentence is off: `eq_of_isometry_fix` does prove that every isometry fixing `ker π` pointwise has the form `id − eπ ⊗ a` (it rederives (19)). What is missing is the step from a reflection of `P` to such an isometry: the lift is a homothety on `V`, and `λ = 1` (77.106). |
| 77.109 | *faithful* | p. 123. |
| 77.110 | *faithful* | p. 124. |
| 77.111 | *faithful* | p. 125. |
| 77.112 | *faithful* | p. 125. |
| 77.113 | *faithful* | p. 127. |
| 77.114 | *faithful* | p. 127. |
| 77.115 | *faithful* | p. 127. |
| 77.116 | *faithful* | p. 128. |
| 77.117 | *faithful* | p. 128. |
| 77.118 | *faithful* | p. 128. |
| 77.119 | *faithful* | p. 129. |
| 77.120 | *faithful* | p. 129. |
| 77.121 | *faithful* | p. 130. |
| 77.122 | *faithful* | p. 131. |
| 77.123 | *faithful* | p. 131. |
| 77.124 | *faithful* | p. 131. |
| 77.125 | *faithful* | p. 132. |
| 77.126 | *faithful* | p. 133. |
| 77.127 | *faithful* | pp. 133–135. |
| 77.128 | *faithful* | p. 136. |
| 77.129 | *faithful* | pp. 136–137. |
| 77.130 | *faithful* | p. 137. |
| 77.131 | *faithful* | p. 137. |
| 77.132 | *faithful* | pp. 138–139. |
| 77.133 | *faithful with remarks* | p. 139; `det_std_even` is the determinant of the hyperbolic Gram matrix; that it gives `δ(q) = (−1)ⁿω_F^{⊗−2}` (the basis order in `ω_F` does not matter for `ω_F²`) is by hand. |
| 77.134 | *faithful* | p. 140. |
| 77.135 | *faithful* | p. 141. |
| 77.136 | *faithful* | pp. 142–143. |
| 77.137 | *faithful* | pp. 143–144. |
| 77.138 | *faithful* | p. 144. |
| 77.139 | *faithful* | pp. 146–147. |
| 77.140 | *faithful* | pp. 147–148. |
| 77.141 | *faithful* | p. 148. |
| 77.142 | *to correct* | p. 149. Corollary 2 reads « Il existe loc. (ét) un isom. » in both transcriptions, unstruck. For `N` odd at a point of residue characteristic 2 it fails: over `𝔽₂(t)`, `xy + z²` and `xy + tz²` (rank 3, `H = {1}`) have half-discriminants differing by `t`, a non-square in every separable extension, so no étale-local isometry exists. The note states the restriction (« holds if … ») but the row is not counted among the statements false as written, and `errata.md` omits it. His own p. 127 e) says fppf in general, so it is a slip like the others. Add the errata row, say in the note that the page asserts it as written, and recount (M3). Corollary 3 is fine (one `E`, so equal half-discriminants). |
| 77.143 | *faithful* | pp. 150–152. |
| 77.144 | *faithful* | pp. 152–153; `dim_formulas` and `dim_examples` match every equality written, recomputed. |
| 77.145 | *faithful* | pp. 153–154. |
| 77.146 | *to correct* | pp. 154–155. The row reads an even-rank first definition of `SO(q)` withdrawn on p. 155. The Theorem of p. 154 is inserted under « Supposons `E` de rg impair `N = 2n` » (Book IV « impair »; ours « \uncertain{im}pair »; the facsimile agrees), p. 153 has set `N = 2n + 1`, the proof uses `F^⊥/F` « de rg 1 » and `SO(q_Q) = 1`, and the Corollary gives `O_D(q) ≃ B_D(q) × μ₂`: all odd-rank facts. So the misprint is « `N = 2n` » for `2n + 1`, not « rg 1 » for `Q = 0`; and « Supposons enfin `N = 2n` … On ne va pas définir `SO(q)` comme `O(q) ∩ SL(E)` » on p. 155 opens the even case, it does not withdraw p. 154. Restate the row (odd rank: `SO(q) = O(q) ∩ SL(E)` smooth with connected fibres, via `SO(q)/SO_D(q) ≃ Δ_{n}`), drop « withdrawn », fix the errata row for p. 154 and the sentences in § 3 VI and § 5.4 (M4). |
| 77.147 | *faithful* | p. 155. |
| 77.148 | *faithful* | p. 155. |
| 77.149 | *faithful* | pp. 155–156. |
| 77.150 | *faithful* | p. 156. |
| 77.151 | *faithful* | pp. 156–157; Conrad's App. C is the right reference. |
| 77.152 | *faithful* | p. 157. |
| Outside the count, p. 81 | *to correct* | The register lists « p. 81 (Lemma and the boxed `A_Δ*`) » as struck. Only the box `A_Δ* = {uΔᵈ}` and the lines after it are struck. The Lemma (« Lemme » underlined in Book IV and on the facsimile; ours reads it struck) states: there is an étale quadratic `B_Δ` restricting to `A_{2Δ}[U]/(U² − Δ)` iff `b² − 4c = Δ^ν u²` with `b, c ∈ A_Δ`, `u ∈ A_Δ*`; its claim is unstruck in both transcriptions. The exponent of `Δ` was struck and rewritten (ours `ν`, Book IV deletes it), and an inserted hypothesis (« `A_Δ` int. clos dans `(A_Δ)₂` ») may be struck. As ours reads it, with `ν` even the « if » fails (`ℤ`, `Δ = 3`, `T² + T`). A new row, *reading to check* (M5). |

## Main comments

**M1. The frame of p. 15 is settled by the facsimile (77.18).**
- Location: p. 15; register 77.18, § 3 II, § 5.1; `review/transcriptions.md` row 77.18.
- Observation: two lines of the NB keep labels that the definitions above them change by
  overwriting. Book IV transcribes the page; ours normalises the indices without saying so. Under
  either labelling the coefficient of `(0, 0, 1)` in `e₂` has the wrong sign.
- Evidence: facsimile (checked by hand: `e₂ = ζ⁻¹(f₁ − e₁)` with `e₁ = f_{(1,0,1−ζ)} − (1 − ζ)f_{(0,0,1)}`).
- Action: close *reading to check* (*not formalised*, or prove the identity); misprint row in
  `errata.md` (sign, and the two lines not relabelled); transcriptions row « Kept: Book IV, facsimile
  consulted ». § 5.1 then has no open reading left of the ones it lists.

**M2. Page 10 is misread in our transcription (77.11).**
- Location: p. 10, first lines; register 77.11.
- Observation: the page reads `ζ² − 1` and `(α² − 4)` with the `4` inked out; ours has `ζ⁴ − 1` and
  `4(α² − 4)`. The register's comment on the condition answers the misreading.
- Evidence: Book IV p. 10 (scan 011); facsimile.
- Action: correct the label and the note of 77.11; add the row to `review/transcriptions.md`; the
  transcription itself should be revised by its own pass.

**M3. Corollary 2 of p. 149 is false as written in residue characteristic 2 (77.142).**
- Location: p. 149; register 77.142, `errata.md`, § 1 and § 5.3 (« four corrections »).
- Observation: « loc. (ét) » holds when `2` is invertible or `N` is even, not for `N` odd in
  characteristic 2; the page itself (p. 127 e)) has « fppf » in general. Both transcriptions agree;
  not struck.
- Evidence: checked by hand (the half-discriminant mod squares is an isometry invariant; `t` is not
  a square in any separable extension of `𝔽₂(t)`).
- Action: add an errata row (corrected form: fppf-locally, or étale-locally when `2` is invertible
  or `N` even, or with `q_Q ≃ q_{Q'}` as in Cor. 1). The status can stay *not formalised* (a Lean
  counterexample needs the separable-closure argument), but the register should count it among the
  statements false as written, or say why it does not.

**M4. The Theorem of p. 154 is in odd rank (77.146).**
- Location: pp. 153–155; register 77.146, § 3 VI (« withdrawn by him on p. 155 »), § 5.4,
  `errata.md` row « 154 ».
- Observation: see the line above. The even-rank definition by `ε_q` follows on p. 155 as a new
  case, not as a retraction. The odd-rank theorem is true (Conrad, *Reductive group schemes*,
  App. C, C.2.11 and C.3.1 cover `SO_{2n+1}` too).
- Evidence: Book IV scans 155–156; facsimile p. 154; the proof's `rg Q = 1` and `× μ₂`.
- Action: restate 77.146 and its note, remove it from the « withdrawn » list of § 5.4, replace the
  errata row by « `N = 2n` for `2n + 1` ». The modern reading (`77.modern.tex`, header note on
  p. 154) has the same misreading.

**M5. Two places outside the count (p. 81 Lemma, p. 100 Remark).**
- Location: p. 81; p. 100; register « Outside the count » and 77.92.
- Observation: the Lemma of p. 81 is not struck (only the box `A_Δ*` and what follows); its exponent
  is uncertain and, as we read it, the « if » direction needs `ν` odd. The lower half of p. 100 is
  not framed or struck; its choice `μ = ½` contradicts the condition it solves (exponent sign).
- Evidence: facsimile pp. 81, 100; Book IV scans 082, 101.
- Action: add the Lemma of p. 81 as a row (*reading to check*) and recount; correct the
  « Outside the count » list; for p. 100, a misprint row or a sentence in 77.92 (unlabelled, unused).

**M6. Two notes to sharpen.**
- Location: 77.12; 77.108.
- Observation: 77.12: name the folder's convention (`δ = det` of the polar matrix, pp. 13 and 128),
  since `2ab²` is `−det`, the signed discriminant in rank 3. 77.108: the missing step is the
  reduction from a projective reflection to an isometry (`λ = 1`), not (19).
- Evidence: `det_q0`, `det_std_odd`, `eq_of_isometry_fix`.
- Action: one sentence in each note.

**M7. Lean comments on the GAP side.**
- Location: `Grothendieck/RingTheory/Folder77.lean` (module comment of « Page 85: condition c)
  without « étale » », docstring of `B3_not_etale`, tag of `piForm_self`).
- Observation: the comments still say « étale » is struck on p. 85; `piForm_self` (10) is on
  p. 119, tagged 117; `extension_across_two_counterexample` states a ring isomorphism where c) has
  an `A_Δ`-algebra one.
- Evidence: the declarations as read; facsimile check of #35.
- Action: a GAP pull request updating the comments and the tag (no renaming), and optionally an
  `AlgEquiv` in the counterexample's statement.

## What was verified and what was not

Verified: every row against both transcriptions where they cover it; every Lean statement cited in
the table read against the page (hypotheses added, dropped, strengthened); every counterexample
against the hypotheses of the page; `det_five`, the box of p. 116 with its (0) and (3), and the
dimension formulas recomputed; the completeness of the labelled statements (Propositions,
Theorems, Corollaries, Lemmas, Scholie) by a search through both transcriptions. Not verified: the
facsimile beyond the six pages named; illegible margins (pp. 3, 4, 45, 77) beyond what both
transcriptions give; the modern reading beyond the places cited.

## Verdict

152 rows: 135 *faithful*, 12 *faithful with remarks*, 5 *to correct* (77.11, 77.18, 77.102,
77.142, 77.146), and one *to correct* on the list outside the count (the Lemma of p. 81). The four
corrections of the register (pp. 10, 18, 81, 116) stand; p. 3 is rightly not counted false, and so
is p. 155, for another reason than the register gives (M4); p. 149 should be counted (M3).

## Answers

23 December 2026, GAP [#345](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/345)
(squash-merged as `d06cde2`) and the edition commit that adds this section. Each claim was checked
on the facsimile (pp. 10, 15, 81, 100, 119, 149, 154, viewed only, nothing kept), in both
transcriptions and in the Lean. Corrections to our transcription are recorded in
`review/transcriptions.md` (« relu sur le fac-similé ») for the next revision of `transcripts/77/`,
which is not edited from the register; the modern reading `77.modern.tex` is corrected where it
repeated a reading the review settles (pp. 10, 100, 119, 123, 154).

| Item | Answer |
|---|---|
| 77.11, M2 | Accepted. The exponent of `ζ` is a `4` with a `2` written over it, and the factor `4` before `(α² − 4)` is inked out: « `ζ² − 1` est inv. i.e. `(α² − 4)` inv. », as Book IV reads. Label and note rewritten (`(ζ² − 1)² = ζ²(α² − 4)`; with the square case the condition suffices); the remark on `α(α² − 4)` is gone. Row in `review/transcriptions.md`. |
| 77.12, M6 | Accepted: the note names the folder's convention (`δ` the plain determinant of the polar matrix, `det_q0` p. 13, `det_std_odd` p. 128) and why the signed discriminant, which would give `2ab²`, is not the page's. *Corrected* kept. |
| 77.18, M1 | Accepted. The bold `2`, `3` overwrite the labels in the three definitions and in the line of `e₁` only; the lines of `e₂` and `e₃` keep the first labelling (`e₃ = f₂`, last index of `e₂` read `2`), and in either labelling the coefficient `(1 − ζ⁻¹)` should be `ζ⁻¹ − 1`. One reservation: our transcription is not quite silent (its note says the indices are given in their final reading), but these two lines are not overwritten, so the note is wrong for them. The inserted plane reads `(e₁, e₂)` (Book IV), which is right; ours has `(e₁, e₃)`. *Reading to check* → *not formalised* (a three-line change of basis, nothing depends on it); misprint row in `errata.md`; transcriptions row « Kept: Book IV ». |
| 77.102, M7 | Accepted. In (9) the hatching strikes the first description of `E` around the condition; `π(x) = φ(a, x)` stays, `π(x)` written over in thick ink, and p. 120 draws (10) from it; only (11) of p. 120 is struck. The note no longer says (9) is struck or that « the reading adopts it ». `piForm_self` is now tagged « 77, 119 » (#345; its docstring and that of `piForm` say p. 119). The modern reading's footnote is corrected. |
| 77.142, M3 | Accepted, and counted. Corollary 1 reads « de même rg » on the facsimile (Book IV; ours « même type »); Corollary 2, « On en conclut … Il existe loc. (ét) un isom. », drops `q_θ ≃ q_θ'` and is unstruck in both. New `page149_fails` (`@[montpellier "77, 149"]`, #345): over `𝔽₂(t)` the regular rank-3 forms `xy + z²` and `xy + tz²` (`e₁` isotropic in both) have no isometry over any separable extension; `sq_of_isometry` (an isometry keeps the radical of the polar form, so `t` becomes a square) and `not_sq_of_isSeparable`. *Not formalised* → *refuted* (the corrected form, fppf-locally, or étale-locally when `2` is invertible or `N` even, is not formalised); errata row; § 3 VI and § 5.3 recount. Corollary 3 is fine for one `E`, as the review says, up to the same « (ét) ». |
| 77.146, M4 | Accepted. « Supposons `E` de rg impair `N = 2n` » (facsimile: « impair » legible), p. 153's `N = 2n + 1`, the proof's `Q` of rank 1 and the Corollary's `× μ₂`: the Theorem is in odd rank and the slip is `N = 2n`. Row restated (Conrad, App. C, C.2.11), « withdrawn » removed from § 3 VI and § 5.4; the errata row for p. 154 now reads « `N = 2n` for `2n + 1` »; the modern reading's paragraph « Rang pair, première tentative » is rewritten as the odd-rank theorem. *Not formalised* kept. |
| p. 81 Lemma, M5 | Accepted in substance. « Lemme » is underlined, not struck; only the box `A_Δ*` and what follows are struck. On the facsimile the exponent of `Δ` is struck with nothing legible in its place (ours reads `ν` over it, Book IV deletes it), and the `ν` of « `ν ∈ ℕ` » looks crossed. New row 77.77a (*reading to check*), numbered with a suffix so that 77.78–77.152 keep their numbers. Read as `Δu²`, « if » holds (`page81_U`); read as `Δ^ν u²` with `ν` free it fails for `ν` even (`ℤ`, `Δ = 3`, `T² + T`), as the review says; « only if » needs a trivialisation of `B_Δ` (hypothesis (e) of p. 79), so it is not called false. « Outside the count » corrected. |
| 77.92, p. 100, M5 | Accepted: only the top of p. 100 is framed; the « Remarque » below is open. Its normalisation is off (`−2²` for `−2^{−2}`, so `μ = ½` where `μ = 2` is needed): one sentence in 77.92 and a misprint row in `errata.md`; not counted (unlabelled, unused later). The modern reading said `μ = ½` solves the condition; corrected. |
| 77.107 | The modern reading's footnote now gives the page's reason, « `π(a) = 2` ». |
| 77.80, M7 | Accepted. In `Folder77.lean` the module comment before `extension_across_two_counterexample` and the docstring of `B3_not_etale` no longer say « étale » is struck (#35 has it underlined). New `extension_across_two_counterexample_algEquiv` (`@[montpellier "77, 85"]`, #345) states the isomorphism `(B₃)₂ ≃ₐ[ℤ[1/3]] C₆` that c) asks; the old statement is kept under its name. |
| 77.108, M6 | Accepted: the note says that `eq_of_isometry_fix` already rederives (19) for isometries, and that the missing step is from a reflection of `P` to an isometry (`λ = 1`, 77.106). |
| 77.15, 77.44, 77.49, 77.60, 77.66, 77.73, 77.91, 77.133 | One clause each: vanishing on all vertices by iterating the rotation, by hand; the sign `ε` in (73); the « only if » of 77.49 by hand; `iso_unique` carries the content of 77.60, `exists_c_iff` restates the image; 77.66 *partial* is generous, the `H¹` content not in Lean; the Lemma of p. 73 assembled by hand; `c² + d² ≠ 0` in `hors_de_U`; `ω_F²` by hand from `det_std_even`. |

New totals for folder 77: proved 34, corrected 4, refuted 1, partial 28, not formalised 82, reading to
check 4; 153 rows (152 + 77.77a). `python3 scripts/check_register.py --gap` on a detached worktree
of GAP `origin/main` (`d06cde2`, which contains #345): OK for this register (4 Lean files, 212
declarations, 117 citations, 153 statements).
