# Review of chapter 1 (folder 78): regular polygons and cyclotomic polynomials

- Date: 22 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `8f1f0d742bcdff916733e2c55af820e94eeeacd3` (GrothendieckArchivesProofs origin/main);
  register at edition commit `68048792239327005cb3bc492a6bb694575e0a10`
- Register: [chapter-1-regular-polygons.md](../chapter-1-regular-polygons.md), with
  [errata.md](../errata.md) and [transcriptions.md](transcriptions.md)
- Sources read: our transcription `transcripts/78/batch-01.fr.tex` to `batch-07.fr.tex`, every page
  from 1 to 129; the second transcription (Book IV, `78_scanPPP.tex`, scan = page + 1) on the pages
  of every verdict and of every row marked below (scans 004, 008, 010, 023–024, 028, 034, 038,
  042–046, 067–068, 096, 098, 107, 112, 114, 117, 119–121, 125, 127–128); the facsimile
  `archives/batches/78/batch-03.pdf` on pp. 44 and 45 (viewed, nothing kept); the Lean files
  `Folder78.lean`, `Folder78Polygons.lean`, `Folder78Faithful.lean`, `Folder78Cyclotomic.lean`, the
  `Ψ_n` part of `Folder85Factorisation.lean` and the cited declarations of the two Literature files
  (statements read against the page, nothing compiled). The Mathlib names cited were found in the
  pinned Mathlib of GAP.

These are private working notes from about 1977–1978, the preparation of a course. Many open points
are his own questions or checks, and the register keeps them as such: « Vérifier » (p. 42),
« vérifier ! » (p. 43), « sauf erreur » and « faire dém… » (p. 44), the questions of pp. 36–39 and
47–48, the margin of p. 67, « F_p(2) = p ? » (p. 127), « iso ? » (p. 128), the question of p. 129.
Nine statements carry no question mark and are refuted in Lean; each was checked here against both
transcriptions, and each is a slip in an argument that the same page, or his proof, gets right.

The scale of the review: every row was read against the page in our transcription, the whole folder
was read for completeness, and every cited Lean statement was compared with the page, not with its
docstring. One verdict does not survive the second transcription and the facsimile: Prop. 7 of
pp. 44–45 (78.50) is *suspect* only on a striking that our transcription reverses (M1). Two rows
misstate the page they cite (78.47, 78.48: M2). `python3 scripts/check_register.py`, run in the
edition against a detached worktree of GAP origin/main, prints OK, with the totals of the README
(133 statements, 295 citations).

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 78.1 | *faithful* |  |
| 78.2 | *faithful* |  |
| 78.3 | *faithful* |  |
| 78.4 | *faithful* |  |
| 78.5 | *faithful* |  |
| 78.6 | *faithful* |  |
| 78.7 | *faithful* |  |
| 78.8 | *faithful* |  |
| 78.9 | *faithful with remarks* | `page7_neg_one` records only the arithmetic of `−1` in ℂ (`(−1)² = 1`, its powers are `±1`, its class differs from that of `1`). That the class of `−1` would be a 2-gon, excluded by the definition of p. 2 (« ce qui implique n ≥ 3 »), is by hand; the row could say so. *Refuted* stands: both transcriptions remove only the unit class. |
| 78.10 | *faithful* |  |
| 78.11 | *faithful* |  |
| 78.12 | *to correct* | P. 9 is struck through: ours notes the sheet « barrée de deux longues diagonales », and Book IV (scan 010) marks every formula of it deleted. The row says nothing of this, while p. 121, also struck, is put outside the count. The three identities are true (`mul_trace_sub`, `trace_mul_trace_sub`, `det_add` read: statements exactly as on the sheet), but the row must say the sheet is struck in both transcriptions and either leave it outside the count, as p. 121, or keep it with that note. |
| 78.13 | *faithful* |  |
| 78.14 | *faithful* |  |
| 78.15 | *faithful* |  |
| 78.16 | *faithful* |  |
| 78.17 | *faithful* |  |
| 78.18 | *faithful* |  |
| 78.19 | *faithful* |  |
| 78.20 | *faithful* |  |
| 78.21 | *faithful* |  |
| 78.22 | *faithful* |  |
| 78.23 | *faithful* |  |
| 78.24 | *faithful* |  |
| 78.25 | *faithful* |  |
| 78.26 | *faithful* |  |
| 78.27 | *faithful* |  |
| 78.28 | *faithful* |  |
| 78.29 | *faithful* |  |
| 78.30 | *faithful* |  |
| 78.31 | *faithful* |  |
| 78.32 | *faithful* |  |
| 78.33 | *faithful* |  |
| 78.34 | *faithful* |  |
| 78.35 | *faithful* |  |
| 78.36 | *faithful* |  |
| 78.37 | *faithful* |  |
| 78.38 | *faithful with remarks* | Book IV (scan 034) orders the parts differently: an inserted b) is the composition rule and c) is the criterion `r′ ≡ ±r (n)`, so its proof paragraph « (c) » proves its c). Our transcription's note that « (c) » proves b) is an artefact of our labelling. The divergence is not in `review/transcriptions.md`. `prop6b` read: the set `{+r, −r}` of translations of `ℤ/n` equals `{+r′, −r′}` iff `r′ = ±r`; faithful to the criterion. |
| 78.39 | *faithful with remarks* | Same labelling remark as 78.38 (b) in Book IV). |
| 78.40 | *faithful* |  |
| 78.41 | *faithful* |  |
| 78.42 | *faithful with remarks* | Book IV (scan 038) goes on past « isom. » and names the exceptions, the triangle and hexagon in characteristic 3 and the square in characteristic 2, which supports its reading. The row could cite that continuation. *Reading to check* is fair while the facsimile has not been read. |
| 78.43 | *faithful* |  |
| 78.44 | *faithful* |  |
| 78.45 | *faithful* |  |
| 78.46 | *faithful with remarks* | Book IV has « Question à élucider » in the margin where ours has « Vérifier ». The NB of p. 42 (Aff(S, Z) has other automorphisms unless `φ(n) = 2`, i.e. `n = 3, 4, 6`, true since then `(ℤ/n)* = {±1}`) is in no row; it could go into this one. |
| 78.47 | *to correct* | The page states its own exception: the stabiliser of the vertex set is `Aut(E, S, ω)` « sauf dans le cas α = 2 ou α = −2 », and in those cases it is `Aff(S, Z)` (ours p. 43, Book IV scan 044, the same). The row drops the exception, and the errata reads `page43_check` as a failure of his check. `page43_check` exhibits, for the parabola 5-gon over 𝔽₅ (`α = 2`), the linear map `s_m ↦ s_{2m}`, outside `D₅`: this confirms the stated exception rather than refuting anything. The row should give the statement with its exception, call `page43_check` evidence for the case `α = 2` (the whole `Aff(S)` for the parabola `p`-gon is the affine group of `𝔽_p` acting on `v`, by hand), and the errata row should go. |
| 78.48 | *to correct* | Book IV (scan 045) reads the overloaded passage as « contient u² … donc égal à G si n impair, et sinon … isomorphe à {±1}·ℤ/n′ℤ, n′ = n/2 »; the facsimile of p. 44 (viewed for this review at 300 dpi, top lines) shows « égal à G » and « si n impair, et sinon » inserted. The page therefore treats `n` odd itself, and the statement is right as written. The row's doubt is lifted: the status should no longer be *reading to check* (*ready* or *not formalised*), and the divergence should be entered in `review/transcriptions.md`. |
| 78.49 | *faithful* |  |
| 78.50 | *to correct* | The *suspect* verdict rests on a striking that Book IV and the facsimile read the other way. Book IV (scan 045): « laisse invariant un pt de S » is deleted and « opère sur Z par λ ↦ λ⁻¹, et que σ invarie un pt de S » is inserted. The facsimile of p. 44 (last line, viewed at 300 dpi) shows the lower line heavily struck and the clause with `λ ↦ λ⁻¹` written above it, not struck. Condition 3) reads « Z formé d'endom. unimodulaires » (« la condition unimodulaire »), not « minimalité », in Book IV and on the facsimile of p. 45. With 2) as finally written, `diag(ζ, ζ²)` has no element of the normaliser inverting `Z`, so the hand counterexample does not apply. Status: not *suspect* (*ready* or *not formalised*), errata row removed, the reading of pp. 44–45 entered in `review/transcriptions.md` and sent to the transcription's review queue. |
| 78.51 | *faithful with remarks* | Consistent with p. 43 once 78.47 states its exception: `page43_check` is the evidence that `Aff(S)` can exceed `D_n`. |
| 78.52 | *faithful* |  |
| 78.53 | *faithful* |  |
| 78.54 | *faithful* |  |
| 78.55 | *faithful* |  |
| 78.56 | *faithful* |  |
| 78.57 | *faithful* |  |
| 78.58 | *faithful* |  |
| 78.59 | *faithful* |  |
| 78.60 | *faithful* |  |
| 78.61 | *faithful* |  |
| 78.62 | *faithful* |  |
| 78.63 | *faithful* |  |
| 78.64 | *faithful* |  |
| 78.65 | *faithful with remarks* | The note says that `orderOf_u_eq_iff` gives « exact order `n` ⟺ `Ψ_n(α) = 0` and `n` invertible ». The theorem has `(N_n : K) ≠ 0`, with `N_n = 1` for `n` an odd prime or 4, `2` for `2p`, `n` otherwise. Under the row's hypothesis `p ∤ n` the two agree, but the description of the Lean is inexact (order `p` in characteristic `p` with `n = p` not invertible). |
| 78.66 | *faithful* |  |
| 78.67 | *faithful* |  |
| 78.68 | *faithful* |  |
| 78.69 | *faithful* |  |
| 78.70 | *faithful* |  |
| 78.71 | *faithful* |  |
| 78.72 | *faithful* |  |
| 78.73 | *faithful with remarks* | For `n = 4` the page lists `x² ± y²` as quasi-invariant under `G` (they change sign under `u`), not invariant; « also » in the row reads as « invariant ». `x² − y² = 0` does pass through `(i^m, i^{−m})`. |
| 78.74 | *faithful* |  |
| 78.75 | *faithful* |  |
| 78.76 | *faithful* |  |
| 78.77 | *faithful* |  |
| 78.78 | *faithful* |  |
| 78.79 | *faithful* |  |
| 78.80 | *faithful* |  |
| 78.81 | *faithful* |  |
| 78.82 | *to correct* | The note says « on vérifie aisément » is « done in Lean ». The page's claim is that the realisation of `Π_{2p}` is faithful in the sense of p. 50 (an image vertex on an image side only if incident). Lean has distinct vertices (`imp_vertex_eq_iff`), the order (`imp_orderOf`) and non-collinear consecutive triples (`imp_noncollinear`), not the incidence condition, and the Proposition of p. 104 that would reduce it to injectivity is for proper realisations only. The claim is true by hand (the sides are the lines `y = −m` and `x = m + 1`, each meeting exactly two of the `2p` vertices), so the row should say « by hand » for faithfulness, or a lemma should be added. |
| 78.83 | *faithful* |  |
| 78.84 | *faithful* |  |
| 78.85 | *faithful* |  |
| 78.86 | *faithful* |  |
| 78.87 | *faithful* |  |
| 78.88 | *faithful* |  |
| 78.89 | *faithful* |  |
| 78.90 | *faithful* |  |
| 78.91 | *faithful with remarks* | Both transcriptions write `s₀ = (1/(2 − α), 1/(2 − α)) = (1/4, 1/4)` in the centred coordinates `X = x − 1/4`; these are the centre's old coordinates, and `s₀` is `−(1/4, 1/4)` there, so `s_{2n} = s₀ − na`. The vertex set is unchanged (`n` runs over ℤ), and `strip_vertex` has the right signs (`s₂ = (−1, 1)`). Worth a misprint line in the errata beside the blotted signs. |
| 78.92 | *faithful* |  |
| 78.93 | *faithful with remarks* | « Infinite order in char 0 » (`u_two_zpow_eq_one_iff_charZero`) is not on p. 95; it is the edition's, as the analogue of p. 85. The row could say so. |
| 78.94 | *faithful* |  |
| 78.95 | *faithful* |  |
| 78.96 | *faithful* |  |
| 78.97 | *faithful* |  |
| 78.98 | *faithful* |  |
| 78.99 | *faithful* |  |
| 78.100 | *faithful* |  |
| 78.101 | *faithful* |  |
| 78.102 | *faithful* |  |
| 78.103 | *faithful with remarks* | P. 109 also gives `d°F_n = [(n − 1)/2]` and the values `F_{2m}(±2)`, `F_{2m+1}(±2)` (all true), which no row lists; `F_even_eval_two`, `F_odd_eval_two` (Folder78Polygons, no attribute) prove those at `2`. They could be added to this row. |
| 78.104 | *faithful* |  |
| 78.105 | *faithful* |  |
| 78.106 | *faithful with remarks* | Book IV (scan 112) reads the third column of the kept matrix as `(F_{n+1}F_{n+1}, F_{n−1}F_n)`: the second entry is the right one, only the first is wrong in both. The divergence is not in `review/transcriptions.md`. The row's verdict and `u_zpow_apply` (`u^n(x, y) = (1 − x − y)s_n + x s_{n+1} + y s_{n−1}`, checked against both columns kept on the page) are right. |
| 78.107 | *faithful* |  |
| 78.108 | *faithful* |  |
| 78.109 | *faithful* |  |
| 78.110 | *faithful* |  |
| 78.111 | *faithful* |  |
| 78.112 | *faithful* |  |
| 78.113 | *faithful* |  |
| 78.114 | *faithful* |  |
| 78.115 | *faithful* |  |
| 78.116 | *faithful with remarks* | The Literature lemmas assume `n ≥ 3`; the corrected `n ≥ 1` of the page adds `n = 1, 2`, which `orderOf_u_two`, `orderOf_u_two_char_two` and `strip_orderOf` cover but the row does not cite. AI-produced paper, cited as a check only, as the row says. |
| 78.117 | *faithful with remarks* | Book IV (scan 121) reads « non résolubles par radicaux carrés », i.e. not constructible, which is true. The row's « non résolubles » alone would be false (Cardano). The row should give the qualifier, or say that ours leaves it unread. |
| 78.118 | *faithful* |  |
| 78.119 | *faithful* |  |
| 78.120 | *faithful* |  |
| 78.121 | *faithful* |  |
| 78.122 | *faithful* |  |
| 78.123 | *faithful* |  |
| 78.124 | *faithful* |  |
| 78.125 | *faithful* |  |
| 78.126 | *faithful* |  |
| 78.127 | *faithful* |  |
| 78.128 | *faithful* |  |
| 78.129 | *faithful with remarks* | P. 126 also says `A_{p^r}`, `B_{p^r}` are normal (« anneaux de Dedekind » in Book IV), which no row lists. |
| 78.130 | *faithful with remarks* | Ours reads « F_5 » beside « 8 + 4 − 4 − 1 », Book IV (scan 128) « F_7 ». The row follows Book IV without saying so (`Ψ₇(2) = 7`, `Psi_seven_eval_two`); enter it in `review/transcriptions.md`. |
| 78.131 | *faithful* |  |
| 78.132 | *faithful* |  |
| 78.133 | *faithful* |  |

Counts: 112 *faithful*, 16 *faithful with remarks*, 5 *to correct* (78.12, 78.47, 78.48, 78.50,
78.82).

## Main comments

**M1.** Location: pp. 44–45, Prop. 7, 78.50 (and errata, `review/transcriptions.md`).
Observation: our transcription has condition 2) as « ∃ σ ∈ Norm(Z) » with the clause on
`λ ↦ λ⁻¹` struck and « laisse invariant un pt de S » added, and condition 3) as a « minimalité ».
Book IV has the reverse striking: the line about the fixed point is deleted, and the inserted
clause makes `σ` invert `Z` and fix a point of `S`. Its 3) is « Z formé d'endom. unimodulaires ».
The facsimile agrees with Book IV on both points: the lower line of p. 44 is struck with heavy
strokes and the clause written above it is not, and p. 45 reads « la condition unimodulaire ». With
2) as finally written, Prop. 7 is the natural statement, and the hand counterexample
`u = diag(ζ, ζ²)`, `ζ⁵ = 1`, fails condition 2) (no element of the normaliser inverts `Z`: the
eigenvalue set `{ζ, ζ²}` is not stable under inversion). Evidence: checked by hand; facsimile of
pp. 44–45 viewed at 300 dpi. Action: drop *suspect* for 78.50 (*ready* or *not formalised*),
remove its errata row, update the totals (suspect 1 → 0) and Divergence 3, and enter pp. 44–45
in `review/transcriptions.md`. The transcription's misreading goes to its own review queue.

**M2.** Location: pp. 43–44, 78.47, 78.48, 78.51 (and errata).
Observation: p. 43 itself excepts `α = 2` and `α = −2`, where the stabiliser of the vertex set
is `Aff(S, Z)` (both transcriptions). The row and the errata leave the exception out and treat
`page43_check` as a failure of his « vérifier ! ». In fact `page43_check` confirms the exception
for the parabola 5-gon. On p. 44, Book IV and the facsimile show « égal à G si n impair »
inserted, so the passage on the normal closure of a reflection already treats `n` odd and is
right as written. Evidence: `page43_check` read (`(3x + y, x + 3y)` over `𝔽₅` sends `s_m` to
`s_{2m}` and is neither `u^j` nor `σ₁u^j`); facsimile of p. 44, top lines. Action: restate 78.47
with its exception and cite `page43_check` as evidence for it; remove its errata row and the
mention in Divergence 3; give 78.48 a status other than *reading to check*; enter p. 44 in
`review/transcriptions.md`.

**M3.** Location: p. 9, 78.12.
Observation: the stray sheet of p. 9 is struck by two long diagonals (ours) and wholly deleted in
Book IV. The register counts its three identities as *proved*, yet puts p. 121, struck too,
outside the count. The identities are true and the Lean is exact. Evidence: `mul_trace_sub`,
`trace_mul_trace_sub`, `det_add` read. Action: either list p. 9 among the leaves outside the count,
as p. 121 is, or keep 78.12 with a note that the sheet is struck in both transcriptions.

**M4.** Location: p. 85, 78.82.
Observation: « on vérifie aisément » that the improper realisation of `Π_{2p}` is faithful. The
note says this is done in Lean, but Lean has the order, distinct vertices and non-collinear
consecutive triples, not the incidence condition of p. 50. The Proposition of p. 104, which
reduces faithfulness to injectivity, is for proper realisations. Evidence: `imp_orderOf`,
`imp_vertex_eq_iff`, `imp_noncollinear` read. The incidence condition was checked by hand: the
sides lie on the lines `y = −m` and `x = m + 1`, and each of these meets exactly two of the `2p`
vertices. Action: say « by hand » in the note, or add a lemma; *proved* can then stay for the
order and the vertices.

**M5.** Location: `review/transcriptions.md`.
Observation: it compared only the verdict rows, as it says. On the rows read here, further
divergences bear on a statement or on a note:
- p. 33: Book IV labels the parts b) composition, c) criterion (78.38, 78.39).
- pp. 44–45: M1 and M2.
- p. 111: Book IV reads the second entry of the third column as `F_{n−1}F_n` (78.106).
- p. 120: « non résolubles par radicaux carrés » (78.117).
- p. 127: « F_5 » (ours) against « F_7 » (78.130).
- p. 42: « Vérifier » against « Question à élucider » (78.46).

Evidence: Book IV scans 034, 043–046, 112, 121, 128. Action: add these lines. A page-by-page
collation of the remaining pages is still open; on the pages read here, Book IV agreed with ours
wherever it bears on a verdict (pp. 3, 7, 22–23, 27, 33 a), 66–67, 95, 97, 106, 113, 116,
118–119, 124).

**M6.** Location: completeness, pp. 42, 58, 88, 109, 126.
Observation: a few small statements are in no row: the NB of p. 42 on the other automorphisms of
`Aff(S, Z)` unless `φ(n) = 2`; the NB of p. 58 (excluding the orbits `D₁`, polygons with one
side); the degree formula and the values `F_n(±2)` of p. 109; « `A_{p^r}`, `B_{p^r}` »
normal / Dedekind on p. 126. Each is true, and none is labelled on the page. Evidence: checked by
hand; `F_even_eval_two`, `F_odd_eval_two` for the values at `2`. Action: fold them into
78.46, 78.58, 78.103 and 78.129, or leave them uncounted and say so in the list of leaves and
remarks outside the count.

**M7.** Location: the Literature checks, 78.65, 78.110–78.111, 78.116, 78.123.
Observation: the rows cite `Alderliefste2612_00011*` declarations as checks only, as the README
asks (an AI-produced paper, never evidence for what he states). One description is inexact:
`orderOf_u_eq_iff` has the condition `N_n ≠ 0` (`N_n = 1, 2` or `n`), not « `n` invertible »
(78.65). The Literature lemmas assume `n ≥ 3`, so 78.116's cases `n = 1, 2` rest on
`orderOf_u_two` and `strip_orderOf`, which the row should cite. Evidence: `orderOf_u_eq_iff`,
`Nn`, `orderOf_u_of_one`, `orderOf_u_of_two`, `orderOf_u_of_one_char_two` read. Action: adjust
the two notes.

**M8.** Location: p. 95, 78.91 (errata).
Observation: in the centred coordinates `X = x − 1/4`, both transcriptions give `s₀` the centre's
old coordinates `(1/4, 1/4)`; it is `−(1/4, 1/4)`, so `s_{2n} = s₀ − na`, not `s₀ + na`. This is
harmless (the vertex set is the same), and `strip_vertex` has the right signs. Evidence: checked
by hand (`s₂ = u_{−2}(1, 0) = (−1, 1)`). Action: a misprint line in the errata beside the blotted
signs of p. 95.

**M9.** Location: the refuted and corrected rows (78.9, 78.28, 78.32, 78.37, 78.67, 78.95,
78.108, 78.116, 78.124).
Observation: each counterexample satisfies every hypothesis of the page as read. The reading is
the same in both transcriptions (Book IV scans 008, 023, 028, 034, 067, 098, 114, 119–120, 125),
and none of the refuted passages is struck. Of the inserted « n′ = n/d ≥ 3 » of p. 22, both
transcriptions say that it replaced a struck « d ≥ 3 », which was the right condition, so the
slip is in his correction. Evidence: `page7_neg_one`, `prop4c_fails`, `page27_fails`,
`prop6a_fails`, `page66_fails`, `page97_fails`, `page_A_four_fails`, `page118_fails`,
`page124_fails` read; corrected forms `order_facts`, `faithful_of_prime_or_four`,
`exists_not_faithful`, `transitive_int_iff`, `transitive_zmod_iff`, `F_bezout`, `orderOf_u_map`
read. Action: none. 78.124 fails at every odd `p`, not only at `p = 3`; the note could say so.

## Answers

22 December 2026, GAP [#327](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/327)
(squash-merged as `63ef24c`) and the edition commit that adds this section. Every claim below was
checked again on the facsimile (pp. 44–45, viewed at 300 and 600 dpi, nothing kept), in both
transcriptions and in the Lean.

| Item | Answer |
|---|---|
| 78.12 (to correct), M3 | Kept in the count, with the note that the whole sheet is struck in both transcriptions; the list of leaves outside the count now says why p. 9 is counted (identities legible and true) and p. 121 is not (aim unreadable). |
| 78.47 (to correct), M2 | Agreed on the exception: ours (p. 43) has it too, « sauf dans le cas α = 2 » with « ou α = −2 » added. The row now states it; `page43_check` is cited as evidence for `α = 2` and its docstring is corrected (#327). Partly disagreed on the errata row: checking the case `α = −2` shows that his flagged check does fail there. For the strip `2p`-gon, `S` is the `2p` points of two parallel `𝔽_p`-lines, and a shear along them preserves `S` without being in `Aff(S, Z)` (induced group of order `2p²(p − 1)` against `2p(p − 1)`, by hand). New `page43_strip` (#327, « 78, 43 »): the hexagon over `𝔽₃`, the shear `(x, y) ↦ (2x + y, −x)` preserves `S` and is `s_n ↦ s_{an+c}` for no `a`, `c`. *Partial* kept, not counted false (he wrote « vérifier ! »); the errata row is rewritten for `α = −2` instead of removed; Divergence 3 updated. |
| 78.48 (to correct), M2 | Confirmed on the facsimile (top of p. 44): « contient u² … », « égal à G » and « si n impair, et sinon » are inserted. Status *reading to check* → *ready* (a statement on `D_n`, within reach of Mathlib's `DihedralGroup`); the statement now includes the odd case; variant in `review/transcriptions.md`. |
| 78.50 (to correct), M1 | Confirmed at 600 dpi: the lower line of p. 44 (« laisse invariant un pt de S ») carries the heavy strokes, and the clause « opère sur Z par λ ↦ λ⁻¹, et que σ invarie » above it is not struck; p. 45 reads « la condition unimodulaire » and « Z formé d'endom unimodulaires ». As finally written Prop. 7 is true (`{1, σ}·Z ≅ D_n` acts on `S`, which spans `E`). *Suspect* → *not formalised* (no notion of regular polygon in Lean); errata row removed; Divergence 3 updated. The misreading of our transcription is recorded in `review/transcriptions.md` (« relu sur le fac-similé ») for the transcription's review queue; `transcripts/78/` is not edited from the register. |
| 78.82 (to correct), M4 | New `imp_side_incidence` (#327, « 78, 85 »): the sides lie on `y = −m` and `x = m + 1`, and a vertex on such a line is one of the two ends of that side, over any commutative ring. With `imp_vertex_eq_iff` and `imp_orderOf` this is the faithfulness of p. 50 for the improper `2p`-gon (and for the `∞`-gon in characteristic 0). *Proved* kept; the note names the lemma. |
| 78.9 | Note: `page7_neg_one` gives the arithmetic; « a `2`-gon, excluded by `n ≥ 3` » is by hand. |
| 78.38, 78.39, M5 | Book IV's labelling (b) composition, c) criterion) in both notes and in `review/transcriptions.md`. |
| 78.42 | Note cites Book IV's continuation (the exceptions in characteristics 3 and 2). *Reading to check* kept: the facsimile was not read. |
| 78.46, M6 | The NB of p. 42 is in the row (true: `(ℤ/n)* = {±1}` exactly for `n = 3, 4, 6`); Book IV's « Question à élucider » in the note and in `review/transcriptions.md`. |
| 78.51 | Note: consistent with the exception of p. 43. |
| 78.65, M7 | Note gives the exact condition `N_n ≠ 0` (`N_n = 1, 2` or `n`), equivalent to `Ψ_n(α) = 0` under `p ∤ n`. |
| 78.73 | Row and note: for `n = 4`, `x² ± y²` are quasi-invariant, not invariant. |
| 78.91, M8 | Misprint line added to the errata (merged with the blotted signs of p. 95) and a note in the row. One correction to the review: the vertex set is not unchanged in general. Read with `s₀ = (1/4, 1/4)`, the page's formulas give the orbit of the point `(1/2, 1/2)`, the image of the polygon under the symmetry at the centre: the same two lines, and the same set in characteristic `p` (where `1/2 ∈ 𝔽_p`), but a different set in characteristic 0. The consistent form is `s_{2n} = s₀ − na`, `s_{2n+1} = (−s₀ + a/2) + na`; `strip_vertex` is right. |
| 78.93 | Row and note: infinite order in characteristic 0 is the edition's, not on p. 95. |
| 78.103, M6 | The degree `[(n − 1)/2]` and the values `F_n(±2)` (all true) are in the note, not counted apart; `F_even_eval_two`, `F_odd_eval_two` cited for the values at `2`. |
| 78.106, M5 | Book IV's `F_{n−1}F_n` in the row, the errata and `review/transcriptions.md`. *Reading to check* kept. |
| 78.116, M7 | `orderOf_u_two`, `orderOf_u_two_char_two` and `strip_orderOf` cited for `n = 1, 2`. |
| 78.117, M5 | Book IV's « par radicaux carrés » in the row, with « not constructible » (true); variant in `review/transcriptions.md`. |
| 78.124, M9 | Note: it fails at every odd `p`; `page124_fails` takes `p = 3`. |
| 78.129, M6 | « normaux ou Dedekind » (Book IV « anneaux de Dedekind ») in the note, not counted apart. |
| 78.130, M5 | Book IV's « F_7 » kept (the sum is `Ψ₇(2)`); variant in `review/transcriptions.md`. |
| M6 (p. 58) | The NB of p. 58 (orbits `D₁`, one-sided polygons excluded) is listed among the remarks outside the count. |
| M9 | No action needed beyond 78.124. |

New totals for folder 78: proved 30, corrected 6, refuted 3, partial 35, not formalised 22,
reading to check 4, ready 31, gap 2, suspect 0; 133 rows. `python3 scripts/check_register.py
--gap` on GAP `origin/main` (`63ef24c`): OK for this register.
