# Review of chapter 1 (folder 63): the formulary

- Date: 22 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `a08281cac091d6208e8e4d03ece4fa9a0b9b7448` (GrothendieckArchivesProofs origin/main);
  register at edition commit `786d734d8d600d6809d0513806d1ad1f04badd27`
- Register: [chapter-1-formulaire.md](../chapter-1-formulaire.md)
- Sources read: our transcription `transcripts/63/batch-01.fr.tex` to `batch-05.fr.tex` (his pages
  and the notes on the other authors' leaves, pp. 2–99); the second transcription (Book I) on
  `63_scan066`, `075`, `096`, `098`, `100` (scan = page + 1; Book I has no scan for pp. 15–34, so
  the pencil notes on Deligne's typescript rest on our reading alone); the facsimile
  `archives/batches/63/` on pp. 70 and 99; the modernised reading where a row cites it; the Lean
  files `Folder63.lean`, `Folder63Formulaire.lean`, `Folder63Periods.lean` (statements and proofs
  read, nothing compiled or elaborated).

These are private working notes, from about 1964 to after March 1968. Most open points are his own
questions: « section unité ? », « structure ? », « pourquoi ? » (pp. 21, 29, 31), the five
questions of p. 33, « Quand α = 0 ? » (p. 66), « M′ est-il régulier ?? » (p. 95), « À examiner si
… » (p. 97). The register keeps them as question rows, which is right. Two of his assertions
carry no question mark and are refuted in Lean: the « volumetric » relation 4ρσ = 1 − αᾱ of p. 74
and its consequence 0 ≤ αᾱ ≤ 1 on p. 76. Neither is struck on the pages. The conclusion
« tangentes … égales » of p. 99 is asserted after « distinctes » was struck; it stays *suspect*.

The scale of the review: every row was read against the page in our transcription. The rows
named in the brief were also read against the second transcription or the facsimile where these
exist. Every cited Lean statement was compared with the page, not with its docstring.
`python3 scripts/check_register.py`, run on snapshots of edition and GAP origin/main, prints the
*Courbes elliptiques* totals of the README (188 statements, 288 citations, no undeclared name).
The script's failures are all in the *polygones-cyclotomie* register.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 63.1 | *faithful* |  |
| 63.2 | *faithful* |  |
| 63.3 | *faithful* |  |
| 63.4 | *faithful* |  |
| 63.5 | *faithful* |  |
| 63.6 | *faithful* |  |
| 63.7 | *faithful with remarks* | The cited `p95_multiplicities` gives only the non-reduced fibres over 2 and 3 (`c₄ = a₁⁴`, `b₂²`; `c₆ = a₁⁶`, `−b₂³`), that is the « sauf au-dessus des points 2 et 3 » half. Multiplicity 1 of the three divisors and the smoothness of `div Δ` over ℤ have nothing in Lean. Since `Δ` is a unit on the stack of elliptic curves, the note's « site modulaire » must be the compactified one (`div Δ` the cusp); the row could say so. *Partial* is generous but defensible. |
| 63.8 | *faithful* |  |
| 63.9 | *faithful* |  |
| 63.10 | *faithful* |  |
| 63.11 | *faithful* |  |
| 63.12 | *faithful with remarks* | Both transcriptions give the second sum of `y` without the prime (a = 0 would be counted twice with the `−z⁻³` in front), and the second transcription shows a struck « 2 » before it (he first wrote ℘′, then halved). « it is right » holds for the sign; the sum should be Σ′. A slip of the pen, not a row. |
| 63.13 | *faithful* |  |
| 63.14 | *faithful* |  |
| 63.15 | *faithful* |  |
| 63.16 | *faithful* |  |
| 63.17 | *faithful* |  |
| 63.18 | *faithful with remarks* | Facsimile viewed at 400 dpi: the summand's last term is plainly « + m‖τ‖²τ⁻¹ » and the middle term has no 3, so the transcription's « sans certitude » can be lifted. *Corrected* rests on two terms refuted separately (`p70_page_middle_ne`, `p70_page_summand_ne`); the row says that the full sums are not compared, which is right. The series converge absolutely (terms O(a⁻³)), so the comparison is not blocked by convergence, only by the work. |
| 63.19 | *faithful* |  |
| 63.20 | *faithful* |  |
| 63.21 | *faithful* |  |
| 63.22 | *faithful with remarks* | Checked by hand. With ω̄ = αω + βη and c = ∫ω∧η: ∫ω∧ω̄ = βc, ∫η∧η̄ = (αᾱ − 1)βc/ββ̄, and βc is purely imaginary, so 4ρσ = c̄c(αᾱ − 1). The setting of p. 72 is modelled faithfully (`wedge`, `cj`; α: L̄ → L, β: L̄ → L⁻¹ as on the page), and the Lean example satisfies every condition the page imposes: β = −2i purely imaginary (his condition of p. 72), ρ = 1 > 0 (p. 74), c = 1. « whatever the normalisation » is right for the normalisation of the pairing (it scales by c̄c > 0). The error is exactly a global sign: with σ defined as +(1/2i)∫η₀η̄₀ and c = 1 the page's identity holds. The row could say so (see M1). |
| 63.23 | *faithful with remarks* | The failure is genuine and does not depend on the sign slip of 63.22: σ has no sign either way, and for the curve, with ω₁ = 1, β = ±Im τ/π and α = 1 − βη₁ with η₁ → ±π²/3, so αᾱ grows like (π Im τ/3)²: checked by hand, as the register says. But `p76_bound_false` is the bare inequality normSq(1 + 2i) > 1; it does not mention ω, η, β. It should be stated in the setting (an ω, η, α, β satisfying the hypotheses of `p74_four_rho_sigma` with αᾱ > 1), as `p74_page_false` is. |
| 63.24 | *faithful* |  |
| 63.25 | *faithful with remarks* | *Corrected* stands only on d = 1, which is a unit, not a composite: the content of the note (« no d of the list is composite ») is true. Genus theory explains it: class number 1, hence odd, allows at most one prime factor in the discriminant (by hand; no reference checked here). *Proved*, with « d = 1 aside » in the note, would describe the page better; the hand is his only « with caution ». |
| 63.26 | *faithful* |  |
| 63.27 | *faithful* |  |
| 63.28 | *faithful* |  |
| 63.29 | *faithful* |  |
| 63.30 | *faithful with remarks* | The second transcription reads « multiplicité 4 en chaque point » where ours has « en un unique point »; the statement is the same (there is one point over 2). `c₄_not_mem_P₃_sq` checked: c₄ takes the value 48 at y² = x³ − x and 9 ∤ 48; the point is the supersingular one in characteristic 3. Regularity is transferred from the chart only by hand, as the row says. |
| 63.31 | *faithful* |  |
| 63.32 | *faithful* |  |
| 63.33 | *faithful with remarks* | Where ours is illegible, the second transcription reads the reason for the single connected component: in characteristic 2 the automorphism group of the curve with c₄ = 0 is SL(2, ℤ/3), and the bases of ₃E form two orbits under it (« rang géom. 1 »). True by count (48/24 = 2, the action on ₃E being free). The row and `review/transcriptions.md` should record it. The next sentence, « bonne réduction … sans exclure 2 (ni 3 ?) », has no row: at 2 it holds for y² + y = x³ (Δ = −27), and he questions 3 himself. |
| 63.34 | *faithful with remarks* | Where the argument breaks can be located from his own data, by hand. p. 98 identifies the components with G/B (four copies), so as a G′-set they are G′/B′. Since N_{G′}(B′) = B′ (four 3-Sylows in SL(2, 𝔽₃)), B′ fixes exactly one component and permutes the other three. The step « B′ laisse chaque composante irréductible invariante » (both transcriptions) is therefore false, and the conclusion « Donc les quatre … » is unsupported. In the Hesse model `t ↦ ζt` fixes t = 0 and permutes the other three branches, which agrees. The row and Divergence 4 could name this step. |
| 63.35 | *faithful* |  |
| 63.36 | *faithful* |  |
| 63.37 | *faithful* |  |
| 63.38 | *faithful* |  |
| 63.39 | *faithful with remarks* | *Suspect* is right: the Lean shows distinct tangents in the Hesse model, with Hesse = M₃ and c₄ ∝ t(t³ + 8) taken as given. The group-theoretic gap of 63.34 shows independently that the page's argument does not prove « égales ». The Hesse lemmas carry `@[montpellier "63, 97–99"]` though they are statements of a model not on the page (register Divergence 7). |
| 63.40 | *faithful with remarks* | Facsimile viewed at 500 dpi. The word before « 8 » opens with a short stroke and « nd », with none of the « o » loop of the clear « d'ordre » later on the same line. It favours ours, « d'indice ». Above it, « 2-s…-g… invariant » fits the second transcription's « 2-sous-groupe invariant » better than our « 2-Sylow ». If « d'indice » is accepted, the row is his slip, contradicted by his own next line `card[G′ : P′] = 3`, and can leave *reading to check* for *corrected* (`p99_sylow_two`, `p99_sylow_two_index_ne_eight`). Either way, no statement of the page depends on it. |
| 63.41 | *faithful* |  |

Counts: 41 rows: 30 *faithful*, 11 *faithful with remarks* (63.7, 63.12, 63.18, 63.22, 63.23, 63.25, 63.30, 63.33, 63.34, 63.39, 63.40), 0 *to correct*. No labelled statement is missing. Three assertions have no row: the automorphism groups of order 24 and 12 written on the drawing of p. 95, and the good-reduction sentence and the orbit count of p. 97 (see 63.33 and M6).

## Main comments

**M1.** Location: pp. 72–76, 63.22, 63.23. Observation: the linear-algebra setting of `Folder63Periods`
is that of p. 72: V = L + L⁻¹ with its alternating form, and conjugation written
ω̄ = αω + βη, with α ∈ L̄⁻¹ ⊗ L and β ∈ (L̄L)⁻¹ as on the page. The forms are known by their
periods, and ∫θ ∧ φ = θ₁φ₂ − θ₂φ₁, with the orientation checked against p. 74
(∫ω ∧ ω̄ = −2i·area). The identity 4ρσ = c̄c(αᾱ − 1) follows from bilinearity and from βc being
purely imaginary. The page's 4ρσ = 1 − αᾱ has the opposite sign for every normalisation of the
pairing. ρ and σ carry the same prefactor −1/2i on p. 74 (both transcriptions), so the slip is one
global sign. It disappears if σ is defined with +1/2i. That does not save p. 76, where the bound
needs σ of one sign. The counterexample `p74_page_false` satisfies all of the page's conditions:
β purely imaginary (p. 72), ρ > 0 (p. 74), ∫ω ∧ η = 1. Evidence: `p74_four_rho_sigma`,
`p74_page_false` read; the identity and the example checked by hand; second transcription
`63_scan075`. Action: add to 63.22 that the error is a single sign. In GAP, restate
`p76_bound_false` inside the setting rather than as normSq(1 + 2i) > 1.

**M2.** Location: pp. 97–99, 63.34, 63.39. Observation: the register and `Folder63.lean` locate the
failure in the splitting V₁ × V₂ of p. 99. The earlier step on p. 97, « B′ laisse chaque composante
irréductible invariante », is already false given his own p. 98. There the components are four
copies indexed by G/B, so G′ acts on them as on G′/B′. Since N_{G′}(B′) = B′, B′ fixes one
component and permutes the other three. The deduction « B′ trivial on each tangent, hence on T_a,
hence G′ trivial » therefore has no start. The Hesse model agrees: t ↦ ζt fixes the branch
t = 0 and permutes the others. Evidence: checked by hand (SL(2, 𝔽₃) has four 3-Sylows of order 3,
so each normaliser has order 6); both transcriptions have « chaque ». Action: name this step in
63.34 and in Divergence 4. *Suspect* stays for 63.39 (Hesse = M₃ is taken as given in Lean).

**M3.** Location: p. 99, 63.40. Observation: the facsimile, enlarged, favours our « d'indice 8 ». The
word has no « o » loop, unlike the « d'ordre » written out a few words later on the same line.
The subgroup is probably « 2-sous-groupe invariant P′ » (second transcription) rather than our
« 2-Sylow ». « d'indice 8 » is then his slip, which his own next line contradicts
(`card[G′ : P′] = 3`). Evidence: facsimile p. 99, batch 5 (view only); `63_scan100`. Action: decide
the reading in `review/transcriptions.md`. If « d'indice » is kept, 63.40 can become *corrected*;
the errata row already describes it so.

**M4.** Location: p. 70, 63.18. Observation: the facsimile shows « + m‖τ‖²τ⁻¹ » and the middle term
without its factor 3 unambiguously. The transcription's note « lu ainsi, sans certitude » can be
lifted. The lattice sums of pp. 68–70 have terms O(a⁻³) and converge absolutely, so termwise
manipulation is legitimate. Only the work, not a convergence issue, keeps the full sums out of
Lean. Evidence: facsimile p. 70 (batch 4, view only); `p70_term`, `p70_tau_summand` read. Action:
optional; a note in 63.18.

**M5.** Location: pp. 15–33, 63.1–63.9. Observation: the second transcription has no scans for
pp. 15–34, so every pencil note on Deligne's typescript rests on one machine reading with
words marked uncertain (« Sur un corps », « faux si S non connexe », « structure ? », « site
modulaire »). The README's list of compared pages is accurate; the chapter could say this
explicitly. The bare « ? » marks of pp. 15, 17, 18, 19 (on « genre arithmétique », on
p^*ω ≃ Ω^reg, on the inflexion point, on an exponent in Δ) and the prime factorisations of p. 19
are uncounted. That is consistent with not counting marks without words; the « Not his text »
table should say so, since it says his notes on the typescript are counted. Evidence: listing of
the Book I folder; `batch-01.fr.tex` pp. 15–19. Action: one sentence in the chapter.

**M6.** Location: pp. 95, 97; 63.27, 63.33. Observation: three assertions have no row. (a) The drawing
of p. 95 labels the points over 2 and 3 « groupe d'autom. d'ordre 24 », « d'ordre 12 », and the
divisors « (groupe d'autom. d'ordre 4 / 6 en car. ≠ 2, 3) ». These are true and match Deligne's 6.9
(IV), (V) on p. 29 of this very folder (12 = 4 · 3 and 24). (b) On p. 97, the reason for the one
connected component, readable in the second transcription: SL(2, ℤ/3) and two orbits of bases of
₃E. (c) On p. 97, the good-reduction sentence, with his own « (ni 3 ?) ». Evidence:
`batch-05.fr.tex` p. 95; `63_scan096`, `63_scan098`. Action: add rows (not formalised) or fold
them into 63.27 and 63.33; add (b) to `review/transcriptions.md`.

**M7.** Location: `Folder63.lean`, `Folder63Periods.lean`. Observation: the page attribute is applied
unevenly. The Hesse-model lemmas `factor`, `tangents_distinct`, `involution_transvection` carry
« 63, 97–99 », though the Hesse model is not on the pages; the register says so in Divergence 7.
Among corrected forms, `p74_four_rho_sigma` carries « 63, 74 » while `p70_tau_middle` and
`p70_tau_summand` carry none. A counterexample carrying the page it answers is the repository's
convention (`p74_page_false`, `p70_page_middle_ne`); for corrected forms no convention is
visible. Evidence: the attribute lines of the three files. Action: next GAP pass; no register
change.

**M8.** Location: p. 79, 63.25. Observation: the only failing case of « les d sont premiers » is d = 1,
a unit. The note is a true observation, explained by genus theory (by hand). *Corrected* is
technically defensible but suggests a mathematical error. Evidence: `p79_d_prime`. Action:
consider *proved* with « d = 1 aside »; the errata row would then go.

Rows declared right that were rechecked: 63.4 (`margin29_extra_automorphism`: over ℚ × ℚ,
u = (1, −1) is an automorphism, neither 1 nor −1, of y² = x³ + x + 1, whose c₄ = −48 and c₆ = −864 are
units of ℚ × ℚ; Deligne's (I) is about the group scheme, as the row says); 63.29–63.32 (classification
by units modulo sixth, resp. fourth powers: `iso_c₄_zero_iff`, `iso_c₆_zero_iff` read; 72 = 2·6·6
and 32 = 2·4·4 checked by hand from ℤ[1/6]^× = ±2^ℤ3^ℤ and Pic = 0); 63.30, 63.32 (regularity in
the universal chart, `c₄_mem_P₂_sq`, `c₆_mem_P₂_sq`, `c₆_mem_P₃_sq`, `c₄_not_mem_P₃_sq` read);
63.38 (orders 48, 12, 24, 6, and the six matrices ±(1 b; 0 1) for μ₆). The leaves listed as not
his (Tate, Deligne, Atkin, the CM list, the Tate translation, the Bourbaki and SGA 4 versos) are
correctly excluded. His pencil marks on Deligne's typescript and on the CM list are counted; the
SGA 4 corrections of p. 75 are editorial and rightly uncounted. The hand corrections on p. 91 of
the Tate translation are attributed to no one by the transcription and rightly uncounted.

## Answers

22 December 2026, GAP [#323](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/323)
(squash-merged as `fdaf30e`) and the edition commit that adds this section. The review had no
« to correct »; every remark and main comment is answered below.

| Item | Answer |
|---|---|
| 63.7 | Note now says what is in Lean (the non-reduced fibres over 2 and 3 only) and that « site modulaire » is the compactified one. *Partial* kept. |
| 63.12 | Note records the missing prime on the second sum, a slip of the pen. |
| 63.18, M4 | Note: facsimile at 400 dpi, reading certain, series absolutely convergent. The « sans certitude » of `batch-04.fr.tex` is lifted in `review/transcriptions.md` and left for the transcription's next revision (transcriptions are revised through their own review queue, not from the register). |
| 63.22, M1 | Note gives the exact form `4ρσ = c̄c(αᾱ − 1)`, `c = ∫ω∧η`, and says the page's error is one global sign, which would vanish with `σ = +(1/2i)∫η₀η̄₀`; Divergence 1 and the errata row say so too. `p74_four_rho_sigma`, a pure correction, lost its page attribute (#323). |
| 63.23, M1 | New `p76_page_false` (#323): « 0 ≤ αᾱ ≤ 1 » refuted inside the setting of p. 72, under every condition of pp. 72–74 (`ω̄ = αω + βη` on both periods, `β = −2i` purely imaginary, `ρ = 1`, `c = 1`, `4ρσ = 4`, `αᾱ = 5`). Cited in the row and the errata; `p76_bound_false` stays as the bare inequality. The note gives the by-hand growth of `αᾱ` for the curve. |
| 63.25, M8 | *Proved*, with « d = 1 aside, a unit » in the note: the page says no `d` of the list is composite, which is true. Errata row removed. |
| 63.30 | No change (the second transcription's « en chaque point » is the same statement). |
| 63.33, M6 (b) | New row 63.33a (*reading to check*, second transcription only): `SL(2, ℤ/3)` and the two orbits of bases of `₃E`, true by count; variant added to `review/transcriptions.md`. |
| M6 (c) | New row 63.33b (*not formalised*): the good-reduction sentence, with his own « (ni 3 ?) »; at 2, `y² + y = x³` (`Δ = −27`) by hand. |
| M6 (a) | New row 63.28a (*not formalised*): the automorphism orders 24, 12, 4, 6 on the drawing of p. 95, true (Deligne's 6.9 (IV), (V), p. 29). |
| 63.34, M2 | Note and Divergence 4 name the failing step, « B′ laisse chaque composante irréductible invariante »: the components form `G′/B′` and `N_{G′}(B′) = B′`, so B′ fixes one of the four. |
| 63.39 | *Suspect* kept; the note adds that the page's argument breaks independently at that step. |
| 63.40, M3 | Facsimile reading « d'indice » accepted: his slip, corrected by his own next line. Status *reading to check* → *corrected*; « 2-sous-groupe invariant » preferred to our « 2-Sylow » in `review/transcriptions.md`; Divergence 3 and errata updated. |
| M5 | Said in the « Not his text » table, in §3's introduction, in the README (Sources) and in `review/transcriptions.md`: 63.1–63.9 rest on our reading alone; bare « ? » marks and the factorisations of p. 19 are not counted. |
| M7 | `p74_four_rho_sigma` lost its attribute, so corrected forms of folder 63 now carry none (`p70_tau_middle`, `p70_tau_summand` already had none). The Hesse lemmas keep « 63, 97–99 »: `tangents_distinct` and `involution_transvection` are the model's counterexample to « égales », `factor` its evidence for the count of 63.33; Divergence 7 says so. |

New totals for folder 63: proved 10, corrected 4, partial 13, not formalised 15, reading to check
1, suspect 1; 44 rows (41 + 63.28a, 63.33a, 63.33b). `python3 scripts/check_register.py --gap`
on GAP `origin/main` (`fdaf30e`): OK for this register.
