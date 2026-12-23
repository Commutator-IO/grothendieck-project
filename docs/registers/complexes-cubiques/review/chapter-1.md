# Review of chapter 1 (folder 74): generalised cubic complexes

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `8a5ef0135679b7d45b85608ae120645b9b4a0ef0` (GAP origin/main); register as of
  edition commit `712ea24` (unchanged at `9fcc685`)
- Register: [chapter-1-cubic-complexes.md](../chapter-1-cubic-complexes.md), with
  [errata.md](../errata.md) and [transcriptions.md](transcriptions.md)
- Sources read: our transcription `transcripts/74/batch-01.fr.tex` to `batch-07.fr.tex` (pp. 1–135,
  the labelled statements throughout, pp. 5–16, 51–52, 72–73, 83, 86, 92–120, 127–129 line by
  line); the second transcription, Book IV of the independent edition, folder 74 (scan = page + 1),
  on pp. 27, 28, 52, 83, 86, 106, 107, 115, 119, 120, 128, 129. The facsimile was viewed on
  pp. 28, 106, 120 and 128 (crops not kept).
- Lean read, not compiled: `Grothendieck/Combinatorics/Folder74.lean`, `Folder74Loops.lean`,
  `Folder74Symmetries.lean`, `Folder74Lines.lean`, and the model `Folder69.C` / `Folder69Skew.mt`
  they use. No other declaration on origin/main carries `@[montpellier "74, …"]`;
  `Solution/Folder74.lean` only re-exports `p116`. The count of involutions of `W(E₆)` (p. 106)
  was recomputed outside Lean from the 72 roots acting on the 27 lines.
- `python3 scripts/check_register.py`, run against a detached worktree of GAP origin/main (removed
  after): OK (complexes-cubiques: 4 Lean files, 250 declarations, 74 citations, 141 statements).

These are private working notes, loose leaves partly out of order, with his own doubts on the
page: « ?? » after associativity (p. 12), the Question of p. 5, « détailler tout ça » (p. 65), « c'est
faux si `c = 1, 2` » beside Lemma 1 (p. 111), and on p. 106 itself « C'est ± évident ». The Lean is
sound where it exists, and the three verdicts of the register stand: Proposition b) of p. 106 is
false for `c = 1, 2, 4` as written, and the closed formulas of pp. 119–120 disagree with the
page's own derivation and table. The three « not counted false » (pp. 10, 97, 16) are rightly not
counted; for p. 10 the reason given is the right one, checked by hand. Five lines are *to
correct*: a quotation that drops his hedge (74.109), an added hypothesis not reported (74.96), a
status *proved* that covers unchecked claims (74.66), a claim in Lean that the row calls not
formalised (74.103), and a reading the second transcription settles (74.53); and one labelled
statement is missing (the Question of p. 83).

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 74.1 | *faithful* | p. 1; nothing in Lean, and the reason given is accurate. |
| 74.2 | *faithful* | p. 1; nothing in Lean, and the reason given is accurate. |
| 74.3 | *faithful* | pp. 1–3; nothing in Lean, and the reason given is accurate. |
| 74.4 | *faithful* | pp. 6, 5; fullness is reduced on the page to the lemma of p. 5, which is `page5`; the categories are not set up, so *partial* is the right word. |
| 74.5 | *faithful* | p. 5 (continuing p. 6); `page5` has exactly the hypotheses `uᵢ(1) = 1` and (*), and follows his proof (`x = 1`, then `y`, `z`). |
| 74.6 | *faithful* | p. 5; his question, left open. `loop_five_not_assoc` is a loop, not an object of `𝒞`; the row says so. |
| 74.7 | *faithful* | pp. 8–10; nothing in Lean, and the reason given is accurate. |
| 74.8 | *faithful with remarks* | p. 10. The reason for not counting it false is right: with the identifications of p. 8, `σ₁, σ₂, σ₃` are `α₁(e), α₂(e), α₃(e)`, so `σ₂σ₁ = u₃`, `σ₃σ₂ = u₁`, `σ₁σ₃ = u₂`, which are the identity once the `Eᵢ` are identified by the system that `u₁u₂u₃ = id` makes transitive (checked by hand). `page10_needs_page8` is weakly encoded: it lists facts about `x + z = y` on `ℤ/3` (`0 + x = x`, `−x + x = 0`, some `−x ≠ x`) without defining `σ₁, σ₂` by the page's c); the reader must match them by hand (M8). |
| 74.9 | *faithful* | p. 12; `page12` takes b) as `σ(e.e) = e` and c) as the three memberships of p. 10 rewritten through `z = σ(x.y)`; it assumes `σ` only involutive, weaker than the page's « automorphisme ». Conclusions as on the page. |
| 74.10 | *faithful* | p. 12; nothing in Lean, and the reason given is accurate. |
| 74.11 | *faithful* | p. 13; `fᵢ` as the page defines them (`(a, x, f₁x) ∈ Γ` etc.); `(f₃f₂f₁)² = id`, `f₃f₂f₁(x) = bx⁻¹b`, the map `(σ₁x, f₁⁻¹z, f₁y)` and the box: all checked against the page. |
| 74.12 | *faithful* | p. 14; nothing in Lean, and the reason given is accurate. |
| 74.13 | *faithful* | p. 15; nothing in Lean, and the reason given is accurate. |
| 74.14 | *faithful* | p. 18; nothing in Lean, and the reason given is accurate. |
| 74.15 | *faithful* | p. 20; `page64` gives `6, 9, 6, 3` for every triad, which is the page's « 6 / 6 / 9 » (and three more). |
| 74.16 | *faithful* | pp. 25, 66; `card_triads` = 720. The stabiliser of order `72 = 51840/720` is not in Lean; *partial* is right. |
| 74.17 | *faithful* | p. 25; nothing in Lean, and the reason given is accurate. |
| 74.18 | *faithful* | p. 26; nothing in Lean, and the reason given is accurate. |
| 74.19 | *faithful* | p. 27; the doubt is real in both transcriptions. |
| 74.20 | *faithful with remarks* | p. 28. Book IV transcribes the whole Proposition as struck (`\deleted`) and reads « parties 3-libres » over a struck « 3 bases », and « Si J »; ours has « vrais 3-bisons » and says the long pencil stroke crosses the page « sans biffer ». The facsimile shows one long curved pencil line through the whole leaf, the counts below included. Not in `review/transcriptions.md` (M7). |
| 74.21 | *faithful* | pp. 28–29; `card_triangles` = 45; the other counts are not in Lean, as said. The same pencil stroke as 74.20 crosses p. 28 (M7). |
| 74.22 | *faithful* | p. 28; nothing in Lean, and the reason given is accurate. |
| 74.23 | *faithful* | p. 29; nothing in Lean, and the reason given is accurate. |
| 74.24 | *faithful* | p. 32; nothing in Lean, and the reason given is accurate. |
| 74.25 | *faithful* | p. 33; nothing in Lean, and the reason given is accurate. |
| 74.26 | *faithful* | p. 33; nothing in Lean, and the reason given is accurate. |
| 74.27 | *faithful* | p. 35; the Lean statement says what the page says. |
| 74.28 | *faithful* | p. 35; the Lean statement says what the page says. |
| 74.29 | *faithful* | p. 35; nothing in Lean, and the reason given is accurate. |
| 74.30 | *faithful* | p. 37; nothing in Lean, and the reason given is accurate. |
| 74.31 | *faithful* | p. 38; nothing in Lean, and the reason given is accurate. |
| 74.32 | *faithful* | p. 38; the Lean statement says what the page says. |
| 74.33 | *faithful* | p. 38; nothing in Lean, and the reason given is accurate. |
| 74.34 | *faithful* | p. 39; the Lean statement says what the page says. |
| 74.35 | *faithful* | p. 39; nothing in Lean, and the reason given is accurate. |
| 74.36 | *faithful* | p. 41; nothing in Lean, and the reason given is accurate. |
| 74.37 | *faithful* | p. 44; nothing in Lean, and the reason given is accurate. |
| 74.38 | *faithful* | p. 46; nothing in Lean, and the reason given is accurate. |
| 74.39 | *faithful* | p. 46; nothing in Lean, and the reason given is accurate. |
| 74.40 | *faithful* | p. 46; the proved part and the part left open are described correctly. |
| 74.41 | *faithful* | pp. 46–47; nothing in Lean, and the reason given is accurate. |
| 74.42 | *faithful* | p. 47; `page47` (exactly two linked triads, disjoint, inside `L(τ)`) and `page64` (`card L(τ) = 6`) give `τ' ⊔ τ'' = L(τ)`. |
| 74.43 | *faithful* | p. 47; the three points with `ν = 3` are pairwise non-linked (`page64`). |
| 74.44 | *faithful* | p. 47; nothing in Lean, and the reason given is accurate. |
| 74.45 | *faithful* | p. 47; nothing in Lean, and the reason given is accurate. |
| 74.46 | *faithful* | p. 48; nothing in Lean, and the reason given is accurate. |
| 74.47 | *faithful* | p. 48; nothing in Lean, and the reason given is accurate. |
| 74.48 | *faithful* | p. 49; nothing in Lean, and the reason given is accurate. |
| 74.49 | *faithful* | p. 49; nothing in Lean, and the reason given is accurate. |
| 74.50 | *faithful* | p. 50; nothing in Lean, and the reason given is accurate. |
| 74.51 | *faithful* | pp. 50–51; the proved part and the part left open are described correctly. |
| 74.52 | *faithful* | p. 52; `g52` is the page's rule (pairs meeting two fibres; linked iff same `p` and disjoint, or different `p` and meeting), and `page52` is an explicit isomorphism with `Folder69.C`. |
| 74.53 | *to correct* | p. 52. Book IV reads the order « `3⁴ 2⁴` » in the line itself, and our own transcription reads « `3⁴ 2⁴` » in the margin's NB; with `𝔖₃ · 𝔖₃³` of order `6⁴ = 1296` the order is then right as written. The reading is settled by the second transcription and agrees with the group: add the row to `review/transcriptions.md` and move the status to *not formalised* (the equivalence of categories is not set up) (M6). |
| 74.54 | *faithful* | p. 53; nothing in Lean, and the reason given is accurate. |
| 74.55 | *faithful* | pp. 53, 55; nothing in Lean, and the reason given is accurate. |
| 74.56 | *faithful* | pp. 56–57; nothing in Lean, and the reason given is accurate. |
| 74.57 | *faithful* | pp. 57–58; nothing in Lean, and the reason given is accurate. |
| 74.58 | *faithful* | p. 58; nothing in Lean, and the reason given is accurate. |
| 74.59 | *faithful* | p. 59; `duad_axioms` and `page59` (six discrete 5-sets, two through each duad) on the model `duad` of `P₂(Fin 6)`; the equivalence of categories is not set up. *Partial* is right. |
| 74.60 | *faithful* | p. 60; nothing in Lean, and the reason given is accurate. |
| 74.61 | *faithful* | p. 61; nothing in Lean, and the reason given is accurate. |
| 74.62 | *faithful* | p. 62; nothing in Lean, and the reason given is accurate. |
| 74.63 | *faithful* | p. 63; nothing in Lean, and the reason given is accurate. |
| 74.64 | *faithful* | p. 63; the proved part and the part left open are described correctly. |
| 74.65 | *faithful* | p. 64; nothing in Lean, and the reason given is accurate. |
| 74.66 | *to correct* | p. 64. `page64` proves the counts, the opposite triad, and that the six `ν = 0` points form a hexagon (2-regular, no triangle); for the nine `ν = 1` points it checks only 4-regularity, which does not make a pavé, and for the six `ν = 2` points (the page's hexagon `h̄(τ)`) it checks nothing. The note mentions the first two limits but not the third, and the status *proved* covers claims not in Lean: *partial*, or add the two checks (M4). |
| 74.67 | *faithful* | p. 65; nothing in Lean, and the reason given is accurate. |
| 74.68 | *faithful* | p. 66; nothing in Lean, and the reason given is accurate. |
| 74.69 | *faithful* | p. 68; nothing in Lean, and the reason given is accurate. |
| 74.70 | *faithful* | p. 68; nothing in Lean, and the reason given is accurate. |
| 74.71 | *faithful* | p. 69; nothing in Lean, and the reason given is accurate. |
| 74.72 | *faithful* | p. 70; nothing in Lean, and the reason given is accurate. |
| 74.73 | *faithful with remarks* | p. 72. The reading's « Hex has 120 » is confirmed by the page itself: Hex is « ≃ ens. des pavés » and the diagram drawn below gives `360 →3 Hex →3 40`, so `card Hex = 120`; « 720 » for Hex is a slip of the list. Worth a misprint row in `errata.md` (checked by hand) (M10). |
| 74.74 | *faithful* | p. 72; nothing in Lean, and the reason given is accurate. |
| 74.75 | *faithful* | p. 73; nothing in Lean, and the reason given is accurate. |
| 74.76 | *faithful* | pp. 74–75; nothing in Lean, and the reason given is accurate. |
| 74.77 | *faithful* | pp. 75–76; nothing in Lean, and the reason given is accurate. |
| 74.78 | *faithful* | p. 77; nothing in Lean, and the reason given is accurate. |
| 74.79 | *faithful* | p. 78; nothing in Lean, and the reason given is accurate. |
| 74.80 | *faithful* | p. 79; nothing in Lean, and the reason given is accurate. |
| 74.81 | *faithful* | pp. 79–80; nothing in Lean, and the reason given is accurate. |
| 74.82 | *faithful* | pp. 81–82; nothing in Lean, and the reason given is accurate. |
| 74.83 | *faithful* | pp. 84–85; nothing in Lean, and the reason given is accurate. |
| 74.84 | *faithful* | p. 86; nothing in Lean, and the reason given is accurate. |
| 74.85 | *faithful* | p. 86; `page86` (rook ≅ its complement) is « autodual » with p. 86's definitions; the coproduct of two triads is the opposite of the product of two triangles, so the two forms agree. The `?` is ours only (Book IV has none), as `review/transcriptions.md` says. |
| 74.86 | *faithful* | pp. 87–88; nothing in Lean, and the reason given is accurate. |
| 74.87 | *faithful* | p. 88; nothing in Lean, and the reason given is accurate. |
| 74.88 | *faithful* | pp. 89–90; nothing in Lean, and the reason given is accurate. |
| 74.89 | *faithful* | p. 92; `AxiomC` is a) and b) of the page; `axiomC_iff`. |
| 74.90 | *faithful* | p. 92, (1); `toV` injective and surjective on `t₀ ⊔ ∐ Ẽ_α`. |
| 74.91 | *faithful* | p. 93; with the page's slip « lié à α » read as « lié à s », as the errata say. |
| 74.92 | *faithful* | p. 94; `prop2` holds for `u` in any `Ẽ_β`, slightly more than the page's `β ≠ α`. |
| 74.93 | *faithful* | p. 95; `prop3` gives the third vertex in the third `Ẽ`, which is the bijection `t₀ ≃ t` of the page. |
| 74.94 | *faithful* | pp. 95–96; the Lean statement says what the page says. |
| 74.95 | *faithful* | p. 96; `scholieIso` and `scholie_forward` (the data satisfy (*), `β_Γ̃` and (Ka)); (Ka) is the edition's reconstruction of a partly legible margin, as said. |
| 74.96 | *to correct* | p. 97. The page's sentence gives axiom 1 and axiom 2 *for `t₀` alone* from a), b), c) with the bracketed conditions ((*), (**) and the margin braced to both). `Scholie.scholie_converse` assumes `β_Γ̃` (`Beta`: exactly one point of each `σ_α`-orbit linked to a given point), which is (**) *plus* the existence half of Prop. 5 (p. 98), and concludes axiom 2 for every triangle. The added hypothesis is not mentioned. The page's form needs only (**) and (Ka) for axiom 1 (checked by hand: internal, vertical and transverse edges each have one apex). State it, or add the Lean lemma with (**) in place of `Beta`. The register also says the margin is braced « to (*) »: our transcription has it braced to (*) and (**) (M3). |
| 74.97 | *faithful with remarks* | p. 97; `upper_triangle` also assumes `Beta` (see 74.96); *partial* is right. |
| 74.98 | *faithful* | p. 98; the Lean statement says what the page says. |
| 74.99 | *faithful* | p. 98; the Lean statement says what the page says. |
| 74.100 | *faithful* | p. 99; the proved part and the part left open are described correctly. |
| 74.101 | *faithful* | p. 99; `E_equiv` for `Ẽ_α ≠ ∅`, then `card_Et`; the « all equal » clause is two applications. |
| 74.102 | *faithful* | p. 99; nothing in Lean, and the reason given is accurate. |
| 74.103 | *to correct* | p. 100. « axiome 2 pour les triangles sup. … est automatique » is unstruck (only Prop. 6 and its proof are struck) and is in Lean: `Scholie.ax2_upper` proves axiom 2 for every upper triangle of the graph built from data with `β_Γ̃` (axiom 2 for the vertical triangles, Prop. 5) and (Ka) (axiom 1), and `Scholie.axiom2` packages it. The row says *not formalised*; it should cite these (status *partial* with Axiom 3 itself a definition) (M5). |
| 74.104 | *faithful* | pp. 101–102; `pullback`, `transition`, `transition_trans`. |
| 74.105 | *faithful* | p. 102; `latin` (the forward `β_Γ̃ ⇒ β_Γ`) and `LatinCover.beta` (back). |
| 74.106 | *faithful* | pp. 102–103; `LatinCover.converse` under (Ka) and `Config.latinCover`; a reduction only, as the row says. |
| 74.107 | *faithful* | p. 105; nothing in Lean, and the reason given is accurate. |
| 74.108 | *faithful* | p. 106; `page106a` for every graph satisfying axioms 1 and 2 (the page's « graphe trialitaire », with Axiom 3 of p. 100, not needed here). |
| 74.109 | *to correct* | p. 106. The verdict stands: b) is unstruck, the « Proposition » asserts the image is all involutive `u` with `card S^u = 3`, and each counterexample meets that as written (`σ_t` as the page defines it; the transpose of the pavé fixes a triad; `(01)(23)` fixes `01, 23, 45`; `w27` fixes `{0, 7, 12}`). Recomputed outside Lean: `W(E₆)` has 891 involutions, 585 with exactly three fixed lines, all fixing a triangle, 45 of them `σ_t`: the 540 is right. But the page reads « C'est ± évident… » (facsimile, Book IV), not « C'est évident »: he hedges. Correct the quotation, add the row to `review/transcriptions.md`, and say the hedge does not withdraw the claim (M1). For `c = 1`, no lemma shows the rook satisfies axioms 1 and 2, so the clause « for every `Config` on `rook` » is not shown non-vacuous in Lean (M2). |
| 74.110 | *faithful* | p. 106; nothing in Lean, and the reason given is accurate. |
| 74.111 | *faithful with remarks* | p. 107. The Theorem (with Axiom 3, so `c ≥ 1`) and the margin's exception are rendered correctly; Book IV's margin (« pas sur T (ni a fortiori sur A) ») agrees with `page107_c1`. But `page107_c1` is about words in `symB` on `Fin 9`, and no lemma says that `symB radj` is `σ_t` on the pavé (there are `sym_eq_symB15`, `sym_eq_symB27`, not a `9`), nor that the pavé satisfies axioms 1 and 2 (M2). True, cheap to add (`decide`). |
| 74.112 | *faithful* | p. 107; nothing in Lean, and the reason given is accurate. |
| 74.113 | *faithful* | p. 107; nothing in Lean, and the reason given is accurate. |
| 74.114 | *faithful* | pp. 107–109; nothing in Lean, and the reason given is accurate. |
| 74.115 | *faithful* | p. 110; nothing in Lean, and the reason given is accurate. |
| 74.116 | *faithful* | pp. 111, 113; nothing in Lean, and the reason given is accurate. |
| 74.117 | *faithful* | pp. 113–114; the doubt is real in both transcriptions. |
| 74.118 | *faithful with remarks* | p. 115. `page119_120` evaluates `12c²(1+c)(1+2c)/72`; nothing counts pinned triangles or bitriangles in a graph. *Partial* is generous: the formulas are only evaluated (M9). |
| 74.119 | *faithful with remarks* | p. 115. `page115` is for one pavé, `pav15` (the duads across `{0,1,2} | {3,4,5}`); the page says it for every pinned bitriangle. Since all pavés of `T₁` are conjugate under `𝔖₆` this is enough mathematically, not in Lean; say « for one pavé ». |
| 74.120 | *faithful* | p. 115; nothing in Lean, and the reason given is accurate. |
| 74.121 | *faithful* | p. 116; `p116` is the page's `φ_a` and its conclusion `a² = 1`; `p116_comm` the commutativity. The page is barred by one stroke; the row's judgment is reasonable. |
| 74.122 | *faithful* | p. 116; nothing in Lean, and the reason given is accurate. |
| 74.123 | *faithful* | pp. 117–118; nothing in Lean, and the reason given is accurate. |
| 74.124 | *faithful* | p. 118; nothing in Lean, and the reason given is accurate. |
| 74.125 | *faithful with remarks* | p. 119. Arithmetic checked (`0`, `10`, `360` for `c = 1, 2, 4`). The refutation is against the page's own derivation (`c'_{0,γ}/72`) and its table, not against a count in a graph: at `c = 1` the formula gives 0 pavés in a pavé, which is false on its face; at `c = 4` the 120 pavés are not in Lean. Fair as *corrected*, but the note should say what « refuted » rests on (M9). |
| 74.126 | *faithful with remarks* | p. 120. `Config.card_V` is tagged `@[montpellier "74, 104"]`, a page the register puts outside the count as barred; its use here is at p. 120. |
| 74.127 | *faithful with remarks* | p. 120. Same remark as 74.125: `5`, `30`, `18` against the table beside them. On the facsimile the token after `1/6` is a heavy blot (Book IV: a struck `c`); what remains is `c(c+1)(2c+1)`, so the formula is false as finally written (M9). |
| 74.128 | *faithful* | p. 121; nothing in Lean, and the reason given is accurate. |
| 74.129 | *faithful* | p. 123; the doubt is real in both transcriptions. |
| 74.130 | *faithful* | p. 124; nothing in Lean, and the reason given is accurate. |
| 74.131 | *faithful* | p. 125; nothing in Lean, and the reason given is accurate. |
| 74.132 | *faithful* | pp. 127–128; nothing in Lean, and the reason given is accurate. |
| 74.133 | *faithful with remarks* | p. 128. Confirmed on the facsimile: « a) Si `ν = 0`, `u` est injectif donc iso » and « (cas du pavé) ». `page128_injective_iff` is the page's `u` on `𝔽₂^I`. Our transcription still reads `ν ≠ 0`, « cas du point », and drops « a) »: it should be revised by its own pass. |
| 74.134 | *faithful* | p. 129; nothing in Lean, and the reason given is accurate. |
| 74.135 | *faithful* | p. 130; nothing in Lean, and the reason given is accurate. |
| 74.136 | *faithful* | pp. 130–131; nothing in Lean, and the reason given is accurate. |
| 74.137 | *faithful* | p. 132; nothing in Lean, and the reason given is accurate. |
| 74.138 | *faithful* | p. 133; nothing in Lean, and the reason given is accurate. |
| 74.139 | *faithful* | p. 134; nothing in Lean, and the reason given is accurate. |
| 74.140 | *faithful* | p. 135; nothing in Lean, and the reason given is accurate. |
| 74.141 | *faithful* | p. 135; nothing in Lean, and the reason given is accurate. |

Outside the count: the Question of p. 83 (which finite graphs have an « enveloppe »), unstruck in both transcriptions (Book IV: « enveloppe pseudo
trialitaire »), is a labelled statement with no row: *to correct* (M5). The list of struck
passages and leaves not his was checked against the pages named; p. 28 should be added to the
places where the two transcriptions disagree on a striking (M7).

## Main comments

**M1. « C'est ± évident » (74.109).**
- Location: p. 106, after Proposition b); register 74.109, § 3 XI, `errata.md`,
  `review/transcriptions.md` (« p. 106 … not struck »).
- Observation: the facsimile and Book IV have a `±` before « évident »; ours drops it and the
  register quotes « C'est évident ». The hedge is on the proof, not the statement: b) is written as
  part of the Proposition, unstruck, and both transcriptions agree on « `card S^u = 3` ». So the
  verdict *corrected* stands. Each counterexample meets the page's definitions (σ_t on `Ẽ_a` is
  « l'unique él. de `E_a` lié à `x` »; « graphe trialitaire » with Axiom 3), and none is a `σ_t`
  because it moves a vertex to a vertex not linked to it.
- Evidence: facsimile p. 106; `page106b_fails_c1`, `page106b_fails_c2`, `page106b_fails_c4`;
  the count 891 / 585 / 45 / 540 recomputed outside Lean.
- Action: quote « C'est ± évident » in 74.109 and say the hedge does not withdraw b); add the row
  to `review/transcriptions.md`; correct our transcription in its next pass.

**M2. The pavé has no axiom lemma and no `symB` lemma (74.109, 74.111).**
- Location: `Folder74Symmetries.lean`, `page106b_fails_c1`, `page107_c1`.
- Observation: for `c = 2, 4` the file proves the axioms (`duad_axioms`, `c27_axioms`) and that the
  computed `symB` is the page's `σ_t` (`sym_eq_symB15`, `sym_eq_symB27`). For `c = 1` neither is
  there: the clause « `∀ D : Config (Fin 9), D.G = rook → u ≠ D.sym` » is not shown non-vacuous,
  and `page107_c1` speaks of words in `symB radj`, not in `Config.sym`. Both are true (the rook
  graph is the `3 × 3` grid, and `symB` picks the unique common neighbour), so the statements
  stand mathematically; the module docstring claims the link for all three graphs.
- Evidence: `Folder74Symmetries.lean` (no `rook_axioms`, no `sym_eq_symB9`); checked by hand.
- Action: add `rook_axioms` and `sym_eq_symB9` (both by `decide`), or say in 74.109 and 74.111
  that for `c = 1` the link is by hand.

**M3. Page 97 is proved under a stronger hypothesis than the page's (74.96, 74.97).**
- Location: p. 97; register 74.96, 74.97, § 3 X, `errata.md` (« not counted false »).
- Observation: the sentence gives axiom 1, and axiom 2 for `t₀` only, from data satisfying the
  bracketed conditions. `scholie_converse` and `upper_triangle` assume `Beta`, which is (**) plus
  the existence half of Prop. 5 (axiom 2 for the vertical triangles, p. 98), and conclude axiom 2
  for every triangle. (**) and (Ka) suffice for axiom 1 (checked by hand). `ka_needed` satisfies
  `Beta`, so it shows, a fortiori, that the sentence fails without the margin: the « not counted
  false » stands, with the margin braced to (*) *and* (**) in our transcription, not to (*) alone.
- Evidence: `Scholie.Beta`, `Scholie.scholie_converse`, `Scholie.axiom1_iff_ka`; checked by hand.
- Action: state the added hypothesis in 74.96 and 74.97, or prove the page's form with (**).

**M4. Page 64 is *partial*, not *proved* (74.66).**
- Location: p. 64; register 74.66, § 3 VII.
- Observation: `page64` checks `ν = 0` (hexagon), `ν = 3` (triad) and the counts; for `ν = 1` only
  4-regularity (a 4-regular graph on nine vertices need not be a pavé), for `ν = 2` nothing,
  though the page names it the hexagon `h̄(τ)`.
- Evidence: `Folder74Lines.page64`.
- Action: status *partial* with the two missing checks named, or add them (same `decide`).

**M5. Two labelled statements the row misses (74.103, p. 83).**
- Location: p. 100, « Or il est automatique ! »; p. 83, Question.
- Observation: on p. 100 only Prop. 6 and its proof are struck; the claim that axiom 2 for the
  upper triangles is automatic is not, and `Scholie.ax2_upper` / `Scholie.axiom2` prove it in the
  page's setting (`Beta` is Prop. 5, (Ka) axiom 1). The row says *not formalised*. The Question of
  p. 83 on graphs with a pavé « enveloppe » has no row, while the Question of p. 5 has one.
- Evidence: `Folder74.lean`, `Scholie.ax2_upper`; both transcriptions.
- Action: cite the two names in 74.103 (status *partial*); add a row for p. 83 (*not
  formalised*, a question; the totals change by one).

**M6. The order on p. 52 (74.53).**
- Location: p. 52, (12); register 74.53.
- Observation: Book IV reads « d'ordre `3⁴ 2⁴` » in the line; ours reads « `3 · 6⁴` » with doubt
  there and « `3⁴ 2⁴` » in the margin. `𝔖₃ · (𝔖₃ × 𝔖₃ × 𝔖₃)` has order `6⁴ = 1296 = 3⁴2⁴`: the
  page is right.
- Evidence: Book IV scan 053; our transcription's margin; checked by hand.
- Action: add the row to `review/transcriptions.md` (kept: Book IV); status *not formalised*.

**M7. The pencil stroke of p. 28 (74.20, 74.21).**
- Location: p. 28.
- Observation: one long curved pencil line runs over the whole leaf. Book IV transcribes the
  Proposition as struck (and reads « parties 3-libres », « Si `J` »); ours says the stroke does not
  strike. It also crosses the counts `27, 36, 40, 45` of 74.21 below. No verdict depends on it
  (74.20 is *reading to check*, 74.21's `45` is proved anyway).
- Evidence: facsimile p. 28; Book IV scan 029.
- Action: add the row to `review/transcriptions.md`; say in 74.20 that the Proposition may be
  struck.

**M8. The encoding of `page10_needs_page8` (74.8).**
- Location: `Folder74Loops.lean`.
- Observation: the statement is a list of arithmetic facts on `ℤ/3`; `σ₁`, `σ₂` defined by c) of
  p. 10 do not appear in it. The counterexample is right (`σ₁ = id`, `σ₂ = −id`), and the
  register's reason for not counting p. 10 false is right: under p. 8's identifications the three
  products are `u₃, u₁, u₂`.
- Evidence: checked by hand.
- Action: optional, define the `σᵢ` from `Γ` in the statement.

**M9. What the « corrected » of pp. 119–120 rests on (74.118, 74.125, 74.127).**
- Location: pp. 115, 119, 120; `page119_120`.
- Observation: the Lean is arithmetic. The formulas are false against the page's own derivation
  (`c'_{0,γ} = 12c²(1+c)(1+2c)`, divided by `72` and `720`) and its table; the true counts 10, 120
  of pavés and 36 of `T₁` are not counted in a graph in Lean. At `c = 1` the formula of p. 119
  gives 0 pavés in a pavé, false on its face; the other mismatches rest on the table. The verdict
  is fair; the notes should say so, and 74.118's *partial* is only an evaluation.
- Evidence: `page119_120`; facsimile p. 120 (the blot after `1/6`).
- Action: one sentence in 74.125 and 74.127; optionally count the 10 pavés of `duad` by `decide`.

**M10. « 720 : Hex » on p. 72 (74.73).**
- Location: p. 72.
- Observation: Hex is « ≃ ens. des pavés » and the diagram gives `360 →3 Hex →3 40`, so 120: the
  page contradicts its own list, which the register leaves to « the reading ».
- Evidence: checked by hand on the page.
- Action: misprint row in `errata.md`; the note of 74.73 can cite the page's diagram.

## Minor points

- `Config.card_V` is tagged `"74, 104"`, a page outside the count; its use is p. 120 (74.126).
- The docstring of `page86` says the page has a question mark: only our transcription does.
- `page115` is for one pavé, `pav15` (74.119).
- Our transcription of p. 128 still reads `ν ≠ 0` and « cas du point » (74.133); the register
  handles it, the transcription should be revised.
- On p. 107 Book IV reads the Theorem as « arcs », then « l'ens des arêtes et sur l'ens des
  triangles », and the margin « `G` a les transitivités énoncées pour `G°` »; ours is garbled
  there. Nothing changes for 74.111.

## What was verified and what was not

Verified: every row of the status table against our transcription, and against Book IV on the
pages listed; every Lean statement cited for a *proved*, *partial* or *corrected* row read
against the page (hypotheses added, dropped, strengthened); every counterexample of p. 106 against
the page's definitions, and the 540 recomputed; the arithmetic of pp. 115–120; the models of
pp. 52, 59, 86 and the 27 lines; the completeness of labelled statements (Prop., Cor., Lemme,
Théorème, Scholie, Axiome, Question, Recette) by a search of our transcription. Not verified: the
facsimile beyond pp. 28, 106, 120, 128; illegible passages (pp. 1–3, 14–15, 41, 84, 130–135)
beyond what the transcriptions give; Book IV beyond the pages named; the modern reading.

## Verdict

141 rows: 125 *faithful*, 11 *faithful with remarks*, 5 *to correct* (74.53, 74.66, 74.96,
74.103, 74.109), and one missing row (the Question of p. 83). The register's false statements
stand (p. 106 b), pp. 119–120), and so do the three « not counted false » (pp. 10, 16, 97). The
`c = 1` exception of p. 107 is right, and the Theorem is rightly *partial* for an abstract `c`.

## Answers

23 December 2026, GAP [#351](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/351)
(squash-merged as `c1ec720`) and [#352](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/352)
(squash-merged as `1b03876`), and the edition commit that adds this section. Each claim was checked
on the facsimile (pp. 28, 52, 83, 106, 128, viewed only, nothing kept), in both transcriptions and
in the Lean. Corrections to our transcription are recorded in `review/transcriptions.md` (« relu sur
le fac-similé ») for the next revision of `transcripts/74/`, which is not edited from the register;
the modern reading `74.modern.tex` is corrected where it repeated a reading the review settles
(pp. 52, 83, 106, 128).

| Item | Answer |
|---|---|
| 74.109, M1 | Accepted. The `±` before « évident » is plainly written on the facsimile (Book IV has it; ours dropped it). Label quotes « C'est ± évident »; the note, § 3 XI and the errata row say the hedge bears on the proof and does not withdraw b), which stays written, unstruck, as part of the Proposition. *Corrected* stands. Row in `review/transcriptions.md`. |
| 74.109, 74.111, M2 | Accepted and done in Lean (#351): `rook_ax1`, `rook_ax2`, `rook_axioms` (the pavé satisfies axioms 1 and 2), `rookConfig` (a `Config` with graph `rook`, so the clause « every `Config` on the pavé » of `page106b_fails_c1` is not empty), `rook_spec` and `sym_eq_symB9` (`symB radj` is `Config.sym` on the pavé, so `page107_c1` is about the page's `σ_t`). Cited in 74.109 and 74.111. |
| 74.96, 74.97, M3 | Accepted, and done in Lean (#352). `axiom1` used `β_Γ̃` only in its forward direction, which is (**); new `Scholie.StarStar` (condition (**), `@[montpellier "74, 96"]`), `Beta.starStar`, `axiom1_of_starStar` and `Scholie.page97` (`@[montpellier "74, 97"]`): under (**) and (Ka) (which gives (*)), axiom 1, and axiom 2 for `t₀` alone, the page's form. 74.96 cites it first and says that `scholie_converse` assumes more (`β_Γ̃` = (**) plus the existence half of Prop. 5) and gives more (axiom 2 for every triangle); « braced to (*) » is now « braced to (*) and (**) », as our transcription has it, in the row, § 3 X, § 5 and the errata. *Proved* and « not counted false » stand. 74.97 says `upper_triangle` assumes `β_Γ̃`. |
| 74.66, M4 | Accepted, done in Lean (#351), status *proved* kept. `page64_bit`: for each of the 720 triads, `paveCells` lists the nine points with `ν = 1` without repetition by the cells `3i + j` of the grid, two of them linked exactly when their cells share one of row and column (the adjacency of `rook`): the bitriangle `bit(τ)` is a pavé. `page64_hbar`: the six points with `ν = 2` are 2-regular and triangle-free, the test already used for `h(τ)` (a graph on six vertices of degree 2 with no triangle is a `6`-cycle). Both by `decide +kernel`; also checked outside Lean. The module's « Not formalised » no longer lists the pavé. |
| 74.103, M5 | Accepted: `Scholie.ax2_upper` and `Scholie.axiom2` cited; *not formalised* → *partial* (the Lean is in the setting of the Scholie data, with `β_Γ̃` and (Ka); Axiom 3 is a definition, and `ax2_upper` does not need it). |
| p. 83, M5 | Accepted: new row 74.82a (*not formalised*, a question), numbered with a suffix so that 74.83–74.141 keep their numbers. On the facsimile the word after « enveloppe » is « trialitaire » with a word inserted above it, which Book IV reads « pseudo »; ours had « pavée trilatère ». Row in `review/transcriptions.md`; the modern reading now reads « pseudo-trialitaire ». Totals +1. |
| 74.53, M6 | Accepted. On the facsimile « `3⁴ 2⁴` » heads the line after « qui est d'ordre » (Book IV's reading); ours put it in the margin and read « `3 · 6⁴` » in the line. `3⁴ 2⁴ = 6⁴ = 1296` is right. *Reading to check* → *not formalised*; the label quotes « `3⁴ 2⁴` »; p. 52 leaves the list of the reading's corrections in § 5 and in the errata; row in `review/transcriptions.md`; the modern reading's footnote and header comment rewritten. |
| 74.20, 74.21, M7 | Accepted in part. The facsimile shows not one but two long pencil strokes through the Proposition (one running to the foot of the leaf) and a third across the lower left; they may strike it, as Book IV transcribes, where ours sees none. Disagreement: they do not cross the counts `27, 36, 40, 45` of 74.21, which lie to their left. 74.20 stays *reading to check*, its note says the Proposition may be struck; 74.21 says the counts are not crossed. Row in `review/transcriptions.md`. |
| 74.8, M8 | Done in Lean (#351): `page10_needs_page8_sigma` (`@[montpellier "74, 10"]`) states the counterexample with `Γ` itself: a relation on `ℤ/3` and a point `e` with a) and b), maps `σ₁, σ₂, σ₃` as c) defines them, and `σ₂ ∘ σ₁ ≠ id` for every `σ₁, σ₂` satisfying c). The old statement is kept; both are cited. *Partial* kept. |
| 74.118, 74.125, 74.127, M9 | Accepted: one clause each, that the refutation rests on the page's own derivation and the table beside the formulas, not on counts in a graph (at `c = 1` the formula of p. 119 gives 0 pavés in a pavé), and that 74.118's *partial* is an evaluation only. Not checked: the blot after `1/6` on p. 120 (facsimile not viewed for that page). Verdicts unchanged. |
| 74.73, M10 | Accepted. `Hex` is « ≃ ens. des pavés » and the diagram on the same page gives `Tria' (360) →³ Hex →³ triHex (40)`: 120, not 720. Misprint row in `errata.md`; the note of 74.73 cites the diagram; p. 72 leaves the list of the reading's corrections in § 5. |
| 74.126, minor | Accepted: `Config.card_V` retagged `@[montpellier "74, 120"]` (#351; the table of p. 120 gives `3(1 + 2c)` vertices), its docstring and the module's updated; nothing renamed. `card_Et`, `card_UT`, `card_Gam` keep « 74, 99, 104 »: p. 99 is in the count. |
| 74.119, minor | Accepted: the row says « for one pavé, `pav15` », and that the conjugacy of the pavés under `𝔖₆` is not in Lean. |
| 74.133, minor | Accepted. Confirmed on the facsimile (« a) Si `ν = 0` », « (cas du pavé) »); the existing row of `review/transcriptions.md` now marks it « relu sur le fac-similé » for the revision of our transcription. The modern reading, which still called the page's `ν ≠ 0` a slip and quoted « cas du point », is corrected (footnote and header comment). |
| `page86` docstring, p. 107 (minor) | Not changed: the question mark is recorded as ours in `review/transcriptions.md` (74.85); the p. 107 readings change nothing for 74.111, as the review says. |

New totals for folder 74: proved 30, corrected 3, partial 15, not formalised 90, reading to check 4;
142 rows (141 + 74.82a). `python3 scripts/check_register.py --gap` on a detached worktree of GAP
`origin/main` (`1b03876`, which contains #351 and #352): OK for this register (4 Lean files, 267
declarations, 81 citations, 142 statements).
