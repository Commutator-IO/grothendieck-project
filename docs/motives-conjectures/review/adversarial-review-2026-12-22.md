# Adversarial review of the motives-conjectures draft (22 December 2026)

Point 5 of `docs/review-checklist.md`, run on PR #292, branch `article-motives-conjectures` at
`f409765`, files `docs/motives-conjectures/article.tex` and `note-fr.tex`. I read no other review
of this article before writing this. Line numbers refer to `article.tex` at `f409765`.

Sources I read for this pass:
- Kleiman 1968: the full text (OCR), §§1–3, against every citation.
- Grothendieck 1969: all seven pages, OCR'd from the scan.
- André 2004: pp. 47–60 (all of ch. 5) and pp. 67–87 (ch. 7.1–7.5), OCR'd from the scan, with pp. 54–55 also viewed as images.
- Jannsen 1992: Th. 1, Cor. 1, Cor. 2.
- Deligne 1979: I had no copy, so the claim about 15.152 is **unchecked by me**.
- The 1965 letter to Serre (folder 14), which column 5 of Table 2 relies on: not read in this pass.

Lean was checked on GAP `origin/main` at `a9356af`: every declaration that `article.tex` and `note-fr.tex` cite exists there. I did not compile anything. Facsimiles viewed: 16 pp. 9, 12, 49; 18 p. 35; 13 p. 24; 15 p. 45.

## Verdict

**Not ready to post.** The decisive problem is at the core, p. 49. The facsimile types a single critical index, « 2i = n−1 if n odd, 2i = n−2 if n even », for both A′⁰ and A″⁰. At that index A″⁰(X×X) is false for every X of positive dimension (finding A1). So the page's Proposition (16.49) is false in its ⇒ direction as written, already for X = ℙ¹. The index 2i = n used by the problems article is therefore a correction, not a competing reading.

The novelty claim also has to shrink. Kleiman 3.14, which this article lists as read, has the A′- and A″-type properties. So does André 5.2.5.1 (4), on the page right after the last place read. What stays unmatched is the converse use of these conditions, and at the page's own index that converse is false (A2).

The abstract's sentence « 29 … they are false » does not survive its own Table 3 (A3).

Everything else is repairable: the literature citations check out against the texts, Table 1 recomputes, and Table 3 holds up on the sample.

Counts: **A: 3, B: 11, C: 10.**

---

## A — must fix before posting

### A1. As typed on the facsimile, the Proposition of p. 49 is false; 2i = n is a correction, not a reading

**Location.** §3.2, l. 188 (« the problems article takes 2i = n−2 for A′⁰ and 2i = n for A″⁰ »); Remark 3.9 (`rem:gap`, l. 205, « not a counterexample to B(Y) ⇒ A″(X) »); Statement `st:prop49`; the abstract (« in even dimension in a modified form »); note-fr §3; Appendix row S1.

**What the facsimile says** (16 p. 49 = `archives/batches/16/batch-03.pdf`, PDF p. 9, viewed at 300 dpi). The line is typed with no correction: « restrict to the critical dimensions 2i = n− 1 if n odd, 2i = n−2 if n even. » One index is given for both A′⁰ and A″⁰.

The page's own diagram for dim X = 2m confirms that A″⁰ is used at that index. It reads H^{2m−2}(X) →φ* H^{2m−2}(Y) →φ_* H^{2m}(X) →L_X H^{2m+2}(X), so the A″ step is φ_* : H^{n−2}(Y) → H^n(X). The page also says these conditions « are trivially implied by A_χ(X) resp. C_χ(Y) ».

So the register and the Lean definition (`ADoublePrimeZero`, 2r = n−2) transcribe the page correctly. The problems article's 2i = n for A″⁰ is not on the leaf.

**Why the page's statement is then false.** Let T be smooth projective of even dimension N, with a smooth hyperplane section Y_T. Weak Lefschetz makes φ* : H^{N−2}(T) → H^{N−2}(Y_T) an isomorphism. Hence φ_*(H^{N−2}(Y_T)) = φ_*φ*H^{N−2}(T) = L_T H^{N−2}(T). That subspace meets the primitive part P^N(T) only in 0. So A″⁰(T), at the page's index, holds only if every algebraic class of H^N(T) has zero primitive component.

For T = X×X with dim X = n ≥ 1 this always fails. The classes ξ^a⊗ξ^{n−a} are algebraic and span a copy of V_n⊗V_n as an sl₂-module, and V_n⊗V_n contains the trivial summand V_0, which gives a nonzero primitive algebraic class in the middle degree.

The smallest case: X = ℙ¹, T = ℙ¹×ℙ¹, polarised by h₁+h₂. Then Y_T ≅ ℙ¹, φ_*(H⁰(Y_T)) = ℚ·(h₁+h₂), and h₁ is algebraic but not in that line.

Consequences:
- B(ℙ¹) holds (curves; Kleiman 1968, introduction) but A″⁰(ℙ¹×ℙ¹) fails, so the ⇒ direction of 16.49 is false as written.
- C(Y_T) holds (Y_T is a curve), so the clause « [A″⁰] trivially implied by C(Y) » of 16.47 is refuted at the page's even index. It is not merely a gap.
- X×X, Y×Y, … are all even-dimensional, so the hypothesis of the ⇐ direction is never satisfied. The X×Y variant, whose dimension is odd, does not have this problem.

The even case of 16.48 (A^0 from A′⁰ + A″⁰) is not refuted; it is unproved, because the factorisation also needs L_X : Z^{n/2} → Z^{n/2+1} onto, which neither condition gives.

**Fix.**
1. State the facsimile reading in §3.2 and in note-fr.
2. Say that at that index 16.49 (⇒) and the A″⁰ clause of 16.47 are false, with the ℙ¹×ℙ¹ example.
3. Call 2i = n the edition's correction. It is what makes the ⇒ direction true (problems article, « Application to X×X »).
4. Either add 16.49 to Table 3 (it is « false on the page as finally written ») or explain why it is kept out, and recount in the abstract and §6.
5. Reword the abstract's « modified form » as « a corrected form ».
6. Note that the even-case hypothesis of `lefschetz_surj_of_aPrimeZero_even`, the page-index A″⁰, never holds for a product X×X.
7. Correct the register rows 16.47/16.49 the same way, and update GAP issue #305 to match.

### A2. Kleiman 1968 3.14 and André 5.2.5.1 already have the properties A′ and A″; only their converse use is unmatched

**Location.** Abstract (« which we did not find at the places of Kleiman (1968) and André (2004) that we read »); §3.4, l. 234 (« we found Statements … and not the conditions A′, A″ of Definition 3.6 »); note-fr §3.

**Evidence.**
- **Kleiman 1968, 3.14** (pp. 381–382, inside the range « 3.1–3.16 » that the bibliography lists as read). Assume B(X), B(Y) and the index condition, and let u be an algebraic correspondence. (1) If u is injective, it has an algebraic left inverse, so « if a ∈ H^i(X) is such that u(a) is algebraic, then a is algebraic ». (2) If u is surjective, it has an algebraic right inverse, so « if b ∈ H^j(Y) is algebraic, then there exists an algebraic a … such that b = u(a) ». With u = φ*, which is injective for 2i ≤ n−1, this is A′. With u = φ_*, which is surjective for 2i ≥ n−1, it is A″. Kleiman 2.11 has the same statement for isomorphisms.
- **André 2004, 5.2.5.1 (4)** (pp. 54–55, immediately after 5.2.4.5, the last place read). Under C(X), B(X) implies B(Y) and that h^i_hom(X) → h^i_hom(Y) is « un monomorphisme scindé (i.e. inversible à gauche) pour i = d − 1 ». The proof uses the left inverse coming from ι_* L^{d−1−i} ι*. An algebraic left inverse of φ* in the critical degree gives A′⁰ at once.
- **The page itself, 16 p. 48**, in the same letter, a few lines earlier: « The same result should hold in fact if u is a monomorphism … this exists indeed in a case like H^{n−1}(X) → H^{n−1}(Y) (where we take the left inverse Λ_Xφ_*). But to get it in general, it seems we need moreover the Hodge index relation. » That is Kleiman 3.14, in his own words. And p. 49 calls what follows « A last and rather trivial remark ».

What none of these texts has is the converse: using A′⁰ and A″⁰ as hypotheses to recover A⁰ (16.48) and B(X) (16.49). At the page's index, that converse is false (A1).

I also read Grothendieck 1969 in full. Neither A′ nor A″ appears there, which settles the article's « we did not reread » (l. 234) and note-fr's « nous ne l'avons pas cherchée dans Grothendieck (1969) ». The only related sentence is p. 197: « I have an idea of a possible approach to Conjecture B, which relies in turn on certain unsolved geometric questions ». It is context, not a statement of the step.

**Fix.**
- Abstract and l. 234: say that the properties A′ and A″, as consequences of B and the index conjecture, are Kleiman 3.14 (and 2.11 for isomorphisms) and André 5.2.5.1 (4), and that p. 48 says as much.
- Say that the unmatched part is using them as sufficient conditions (16.48, 16.49).
- Extend the André « Read » list to 5.2.5.
- Retitle §3.4 (« What is his own ») accordingly.

### A3. The abstract calls all 29 « false », but Table 3 includes a question, a tentative definition and an axiom

**Location.** Abstract: « Of the 737 statements, 29 are marked refuted or corrected: in the form in which they stand on the page, they are false. » The same claim is in §6 (title) and note-fr §5.

**Evidence from Table 3 and the leaves.**
- 10.122 is « Question: is B commutative when A is? ». The caveat itself says « A question; answered no by his own p. 130 ». A question has no truth value.
- 15.46 is a tentative definition. On the facsimile of 15 p. 45 the line is not struck, but it opens « On veut s'en tirer » and ends in a row of dashes at the foot of the page.
- 10.150 (p. 149 (iii)) is one clause of a list of axioms (i)–(iv) defining a structure. What is false is that representation rings satisfy it; the assertion about representation rings is already row 10.148.
- 16.10 is announced with « prouvons que (iv) implique (ii) … Démonstration à fournir ».

And by A1, one statement that is false as written (16.49) is missing from the count.

**Fix.** For example: « 29 statements are refuted or corrected in the register. 25 are assertions false as written; the others are a question answered negatively, a tentative definition that does not define a field, an axiom that representation rings do not satisfy, and a claim left « à fournir » ». Adjust the numbers after A1, and use the same wording in §6 and note-fr.

---

## B — should fix

- **B1. « Seventeen headings » vs eighteen rows.** The abstract and note-fr (« dix-sept rubriques ») say seventeen. Appendix A and `conjectures.md` have 18 headings: M, S1–S5, L, H1, H2, T1, T2, G, P, X, A, Z, Q, V. The 156 rows fall under 17 of them, because S4 has no row of status *conjecture*. Fix: say « eighteen headings, one of which (S4) holds no row of status conjecture ».
- **B2. Lean takes algebraic classes as an F-span, not a ℚ-span.** In `Folder16Problem5.algebraicClasses` the algebraic classes are the F-span of the cycle-class image, where F is the coefficient field of the Weil cohomology. §2 defines algebraic classes with rational coefficients, following Kleiman's ℚ-spaces A^p. Proposition `prop:aZero` says only « span ». A′ (« preimage algebraic ⇒ algebraic ») is a different statement over F than over ℚ. Fix: write « F-span » in `prop:aZero` and say that the Lean conditions are the F-linear analogues.
- **B3. Hidden hypothesis in `formule_page_41`.** l. 145 lists the hypotheses as « (6.7), L_Xφ_* = φ_*L_Y and p^X_nφ_* = 0 ». The theorem also assumes `h5`: φ_*Λ_Yφ* = 1 − (sum of extremities), which is formula (5) of p. 32. `formule_marge_page_45` likewise. Fix: add (5).
- **B4. « Give only » is unsupported.** The third assertion of `prop:aZero` (l. 215) says that for n even the hypotheses « give only » L_X-surjectivity. Lean proves that this follows, but not that nothing more does; there is no countermodel. Its hypothesis, A″⁰ at the page's index, also never holds for products (A1). Fix: say « give », and add the remark.
- **B5. Formula (5) is quoted in notation the article never defines.** Remark `rem:gap` writes φ_*Λ_Yφ*x = x − Σ_i p^X_i x. This is the page's notation, in which p^X_i (0 ≤ i ≤ 2n) projects onto Grothendieck's P^i, with P^i for i ≥ n the top pieces L^{i−n}P^{2n−i}. But §2 defines P^i(X) as the primitive part of H^i(X), and with that definition Σ_i p_i x = 0 for x ∈ H^{n+1}. The displayed formula would then say φ_*Λ_Yφ*x = x, which contradicts the next sentence. The mathematics of the gap is right; I recomputed it: φ* kills exactly the top component L^{m−n}P^{2n−m} in each degree m ≥ n, and y = φ*Λ_X x works because L_XΛ_X = id in degrees above n. Fix: define the page's p_i, or write « x minus its component on L_XP^{n−1}(X) ».
- **B6. « The period conjecture in its current form » overstates.** §5 l. 297 and note-fr §4 say that the first consequence, deg tr k(α)/k = dim G, « is the period conjecture in its current form ». André 7.5.2.2: under B, the conjecture is equivalent to deg tr k(Ω_X) = dim G_mot(X) **and** the period torsor being connected, for k a number field. Fix: « is, with the connectedness of the torsor of periods, André's form 7.5.2.2 (iii) ».
- **B7. A known result is stated without its hypothesis.** The Fact after `st:tate` (l. 264) cites André 7.3.2.1 without « k of characteristic 0, embedded in ℂ ». André's §7.3.2 is headed « (car k = 0) ». Check also the base field of 12.17 (T1 row: « 12.17 is [7.3.2.1] ») before keeping that match.
- **B8. A falsity claim rests on unchecked references.** The Remark on partial rows (l. 389) says 14.72's « bij. » « is false by a hand example at a three-dimensional node whose references the register has not checked ». That presents a falsity as established on an unchecked basis. The context is also delicate: for smooth projective X of dimension ≥ 4, Grothendieck–Lefschetz gives Pic X ≅ Pic Y, so the counterexample must rest on the local reading of p. 107. Fix: keep only what Lean proves (the four-lemma premises force injectivity and not bijectivity), and label the hand example unchecked.
- **B9. Article and note disagree on Grothendieck 1969.** The article lists Gr69 §§2–4 as read, yet l. 234 defers to the problems article for Gr69. note-fr says it was not searched. I checked: A′ and A″ are not in Gr69. Fix both texts (see A2).
- **B10. Quotations taken from one machine reading without saying so.** « on se convainc facilement » (13 p. 24: Table 3, the §6 counterexample list in note-fr) is Book II's reading; ours is « on le voit facilement ». « On veut s'en tirer » (15 p. 45) is ours; Book II reads « On peut s'en tirer ». Row 13.18's caveat records only the u/n divergence. Fix: say which transcription each quotation follows, or quote only what both share.
- **B11. Row 18.25: « Boxed » and a missing hypothesis.** On the facsimile of 18 p. 35 the final chain (f_∞ = 1) ⇔ (ℝ(α) = ℝ) ⇔ (M generated by ℚ(−2n)) ⇕ (G ≃ G_m or {e}) is not boxed. It is bracketed on the left, and « moyennant conj. de Hodge » is written along the bracket. The boxes are on ε(f_∞) = −1, on f_∞ ≠ 1 and on the N.B. The table and note-fr also drop the page's hypothesis « Si M ne contient pas le motif de Tate ». The Lean counterexample does meet it: no tensor power of ℚ(−1)⊗ε is ℚ(1), see `frob_counterexample`'s docstring. Fix: replace « Boxed » by « bracketed », state the hypothesis and say that the counterexample meets it. The Lean docstring's « box of p. 35 » should change the same way.

## C — minor

- **C1.** Row 16.10, « Margin: (iv) implies (ii) ». On the facsimile of 16 p. 12 the sentence is interlinear, between (6.13) and the Remarque, not in the margin. The register's « margin » has the same error.
- **C2.** Row 10.150: add « an axiom of the list (i)–(iv) of p. 149 » (see A3).
- **C3.** `st:trivial`: the page says all of A′ (not only A′⁰) is « trivially implied by A_χ(X) ». That is true under hard Lefschetz, and I checked it.
- **C4.** l. 157: « also André, 5.2.4.2 » is the analogue of Kleiman 2.11 (16.45), not of 2.9. Place it after 2.11.
- **C5.** Present-tense « known » statements rest on texts from 1968–2004, for example « the only case known is that of elliptic curves with complex multiplication » (§5). Add « as of André 2004 », as the intro's restriction intends.
- **C6.** Row 16.13, « Over ℤ »: `lambda0_L0_un_ne_un` holds over any ring of characteristic 0, ℚ included. Its docstring calls the refutation « the edition's remark (on no page) », but 16 p. 13 does say « Λ₀ est l'opérateur associé défini par (6.15) ». The row stands; align the caveat and the docstring.
- **C7.** Abstract, « state, use or question most of the conjectures on motives »: « most » has no support in the body. Drop it, or point to Appendix A.
- **C8.** §2 says hard Lefschetz « gives » the isomorphisms. For an abstract Weil cohomology it is an assumption (Kleiman writes « theorem » in quotes). Say « assumed ».
- **C9.** §1.3, « the one place where the pages go further than a statement of the conjecture »: a judgment with no stated criterion; soften it.
- **C10.** Propositions `prop:boxed` and `prop:BC` cite « the relations (6.7) of p. 9 ». On the facsimile of 16 p. 9, (vi) and (6.7) are crossed by two long diagonal strokes. Cite (6.15), p. 13, where they are restated. Note also that the transcription's « barrés, semble-t-il, comme le reste de la liste » is wrong on the facsimile: (i), (iii), (iv) and (v) stand. Only part of (iv)'s right-hand side is struck. This matters for row 16.8, which therefore does stand on the page.

---

## Checks run, with results

### 1. Abstract, title and introduction against the body

| Claim | Support | Verdict |
|---|---|---|
| 737 statements, 156 *conjecture* | Table 1, recomputed against the eight chapter status tables (row and column sums agree) | OK |
| « seventeen headings (Appendix A) » | Appendix A has 18 rows | B1 |
| Reductions = Kleiman 1968 (16.38–16.51) | Kleiman 2.4, 2.9, 2.11, 2.12, 2.13 and the introduction, read: statements and formula Λ_Y = f*Λ_X²f_* match | OK |
| A′, A″ not found at the places read | Kleiman 3.14 (read) has them as consequences; André 5.2.5.1 (4) is adjacent | A2 |
| Lean proves the remark, even dimension « in a modified form », odd dimension under splitting | `aZero_of`, `aZero_even_of`, `aZero_odd_iff`, `odd_step_fails_without_splitting` say this | OK, but « modified » should be « corrected » (A1) |
| « the page's proof … has a gap » | Recomputed: right for A″ in its range; at the page's even index it is a false statement, not only a gap | A1 |
| 29 refuted or corrected, « they are false » | 17 + 12 = 29 recomputed; but the 29 include a question, a tentative definition and an axiom | A3 |
| 28 in Lean, 1 by hand | Table 3: every row but 10.97 names Lean declarations, all present on `origin/main` | OK |
| « No conjecture is proved or refuted here » | OK, but see A1 for 16.49 (a statement, not a conjecture) | OK |

### 2. Literature

- **Kleiman 1968** (read in full). Every number cited checks: 2.4, 2.5, 2.9, 2.11, 2.12, 2.13 (ii′), (iii′), (iv), (v), 2A11, 3.3, 3.4, 3.9, 3.11–3.13, 3.16. The Griffiths footnote is on p. 360. The characteristic-0 statement (« B(X) holds iff there exists some algebraic isomorphism … ») is in the introduction. Omission: 3.14 (A2).
- **Grothendieck 1969** (read in full). The pages cited check:
  - §3: stability under hyperplane sections; A(X×X) ⇒ B(X).
  - p. 197: B ⇒ C; complete intersections and Grassmannians.
  - Remarks (1), (3), (4).
  - The letters of Table 2.

  A′ and A″ are absent (B9).
- **André 2004** (ch. 5 and ch. 7.1–7.5 read). These check: 5.1.1.4, 5.2.4.2, 5.2.4.5 (« quasiment aucun progrès »), 5.3.2.3, 5.4.1.1, 5.4.2.1, 5.4.2.3, 7.1.7.5, 7.2.1.3, 7.2.1.4, 7.2.2.1, 7.3.1.3, 7.3.1.4, 7.3.3.1, 7.5.1.3, 7.5.2.2, 7.5.2.3. Problems found:
  - 5.2.5.1 (A2);
  - 7.3.2.1 is characteristic 0 (B7);
  - 7.5.2.2 includes connectedness of the torsor (B6).
- **Jannsen 1992** (Th. 1, Cor. 1, Cor. 2 read): cited correctly.
- **Deligne 1979**: not available to me; the claim about 15.152 is unchecked in this pass.
- Unread references (Kleiman 1994, Griffiths, Clemens, Honda–Tate, Milne, …) are labelled unchecked in the Appendix. The one exception is 14.72 (B8).

### 3. Lean

All cited declarations exist on GAP `origin/main` (`a9356af`). I read each statement of `Folder16Problem5`, `formule_encadree`, `C_X_implique_C_Y`, `formule_page_41`, `formule_marge_page_45`, `inverse_mem_of_charpoly`, `inverse_Lefschetz_algebrique`, `lemme_page_50`, `corollaire_page_50`, `split_even`, `split_odd`, `split_odd_circular`, `isSemisimpleRing_of_trace_pos`, `seule_famille_fausse`, `lambda0_L0_un_ne_un`, `reciproque_trois_un_fausse`, `not_lie_subalgebra` and `frob_counterexample`.

The propositions of the article match them, except:
- the F-span encoding (B2);
- the hypothesis `h5` (B3);
- « give only » (B4).

`lemme_page_50` is stronger than the page: it does not need A to be stable under transposition. The article's Proposition 3.5 states it without that hypothesis, correctly.

In `aZero_of`, φ is any morphism with dim X = dim Y + 1, and h, h_Y are arbitrary classes in CH¹ linked only through the projection-formula hypothesis. The article says so.

StacksFrontier's `ClassicalTheory` has no `sorry` (grep), and the article flags it as unreviewed.

### 4. Table 3, sample of 15 rows

Each row was read in our transcription and in Book II where it was needed, and on the facsimile where marked.

| Row | Page asserts it as finally written? | Counterexample meets the page's hypotheses? |
|---|---|---|
| 13.18, p. 24 | Yes, not struck. The quoted words are Book II's (B10). Facsimile viewed. | Yes. ω(∂) = E + tF over ℚ(t); integrability is vacuous for one derivation. |
| 18.22, p. 34 | Yes, in the diagram, not struck | Yes. Even X = ℙ¹_ℝ fails, since H¹(S¹) ≠ 0 while V^f is in even degrees. |
| 18.25, p. 35 | Yes, not struck; bracketed, not boxed (facsimile) | Yes, including « M ne contient pas le motif de Tate » (B11) |
| 18.28, p. 37 | Yes. The Remarque stands; the struck part comes after it. | Yes |
| 15.46, p. 45 | Tentative (« On veut s'en tirer »), not struck (facsimile) | ℤ/3[T]/Φ₈ is not a field: yes. But see A3. |
| 12.75, p. 90 | Yes, with ℕ as read | Yes: (k, 0) ↦ 1, the class of P = t gives Q = 1 |
| 16.8, p. 9 | Yes. (v) is not struck on the facsimile; only (vi) and (6.7) are (C10). | `seule_famille_fausse`, in the setting of (i) |
| 16.16, p. 16 | Yes | Yes; the criterion is clearly a slip, since L^{n−i}π_{2n−i} = 0 for i < n |
| 16.13, p. 13 | Yes: « Λ₀ est l'opérateur associé défini par (6.15) » | Yes, in any characteristic 0 (C6) |
| 16.10, p. 12 | Announced, « Démonstration à fournir »; interlinear (facsimile) | Yes (A3, C1) |
| 10.141, p. 143 | Yes, (5) not struck | Yes: Res Ind sgn = 1 + 2 sgn on ⟨(12)⟩ ⊂ 𝔖₃ |
| 10.146, p. 146 | Yes, both lines of (26) | Yes: Mackey and the projection formula |
| 10.148, p. 147 | Yes, (29)–(30) | Yes |
| 10.150, p. 149 | An axiom (iii) of a structure | Refutes « representation rings satisfy it » (C2) |
| 14.72, p. 107 (partial) | Yes: « ⟹ 𝒜¹(X) → 𝒜¹(Y) bij exc. p » | Lean: only « does not follow ». « False » rests on an unchecked hand example (B8). |

### 5. The core of folder 16 (pp. 32–54)

- **Index of A″⁰ on p. 49, from the facsimile:** 2i = n − 2 for n even, typed once for both A′⁰ and A″⁰, with no correction. The page's own diagram uses φ_* : H^{2m−2}(Y) → H^{2m}(X). At that index the Proposition is false (A1).
- **Gap of 16.47:** recomputed from formula (5) of p. 32 (B5 for the notation). y = Λ_Yφ*x loses the component of x on L_XP^{n−1}(X), and y = φ*Λ_X x works under B(X). At the even index the clause is refuted, not only unproved (A1).
- **Is A′, A″ his own?** Not in Gr69 (read in full). As consequences of B and the index conjecture, the properties are in Kleiman 3.14 and André 5.2.5.1 (4), and on p. 48 itself. Only the converse use is unmatched (A2).

### 6. Quotations and attribution

All quotations are a few words long, each with folder and page; two follow one transcription without saying so (B10). There is no MathOverflow. Hodge and Tate are not attributed to him. The Hexagon preprint is labelled « AI-produced, checked by no person », and Book II and our transcriptions are described as machine-produced. The phrase « A last and rather trivial remark » (p. 49) is his and should be quoted wherever the article calls the step his own (A2).

### 7. Mathematics in the article's own prose

- Table 2 and §2: correct apart from C8.
- Prop. `prop:trace` holds for any σ. I checked: σ(u)u lies in the radical whenever u does, so its trace is 0.
- Remark 18.33's arithmetic checks: dim G = 7, Borel 5 = 2 + 3, g + u = 9, dim G − 1 = 6.
- The errors found are B5, B6 and B7.

---

## Answers (22 December 2026)

Answered on the same branch. Each finding is marked **fixed** (the text is changed) or **replied** (no change, with the reason).

### A1, checked again before acting

I viewed the facsimile of 16 p. 49 (`archives/batches/16/batch-03.pdf`, PDF p. 9, at 300 dpi) and read both transcriptions (ours, `transcripts/16/batch-03.fr.tex`, and Book II, scan 050). All three agree. One typed line, with no correction, gives « 2i = n− 1 if n odd, 2i = n−2 if n even ». That one index serves for A′⁰ and A″⁰ together. The diagram for dim X = 2m uses φ_* : H^{2m−2}(Y) → H^{2m}(X), which is A″ at the index n − 2.

The Proposition is stated on products: « C_χ(X) is equivalent to the conjunction C_χ(Y) + A′_χ(X×X)⁰ + A″_χ(X×X)⁰ ». The Remark it rests on (16.48) is stated on X itself. The letter before « (X) » is overtyped, and C is the reading of both transcriptions.

So the conditions apply to T = X × X, with a smooth hyperplane section Y_T of T. Take X = ℙ¹. Then T = ℙ¹×ℙ¹, n_T = 2, and the typed index is 2i = 0. Y_T is a connected curve of class ah₁ + bh₂ (a, b ≥ 1), so φ_*(H⁰(Y_T)) = ℚ(ah₁ + bh₂). A″⁰(T) asks that every algebraic class of H²(T) be φ_* of a class of Y_T. Here H²(T) is 2-dimensional and algebraic. The class h₁ is not a multiple of ah₁ + bh₂, since h₁² = 0 and h₁h₂ = 1. B(ℙ¹) holds, and B of the point Y holds trivially.

**Verdict: A1 holds.** The ⇒ direction of the Proposition is false as typed. The A″⁰ clause of « trivially implied by C(Y) » is false at the even index, with Y_T as the curve. 2i = n is the edition's correction. The general X × X argument (weak and hard Lefschetz, V_n ⊗ V_n) was also recomputed by hand. None of this is in Lean. A Lean version would be a statement about ℚ² with the geometry as hypotheses: h₁, h₂ algebraic and independent, H⁰(Y_T) = ℚ, φ_*1 = [Y_T]. It would add nothing to the hand check and would inflate the « in Lean » count, so it was not written.

### Findings

| Finding | Outcome | Where |
|---|---|---|
| A1 | **fixed**. Changes: the facsimile reading stated, with Definition 3.9 and the paragraph after it; new Remark « the typed index refutes Statement 3.12 » (ℙ¹×ℙ¹ and the general X×X argument, by hand); 2i = n called the edition's correction; Statement 3.10 and Remark 3.14 say that the A″⁰ clause is false at the typed even index; the note under Proposition 3.15 says that the hypothesis of `lefschetz_surj_of_aPrimeZero_even` never holds for X×X; « modified form » changed to « corrected form » in the abstract; 16.49 added to Table 3 as a last row, apart from the 29. Its register status stays *not formalised*, because the register's *refuted* requires a counterexample in Lean (README, « Status »), and this one is by hand. The counts are unchanged: 17 refuted, 12 corrected, 29 in the register (28 in Lean, 1 by hand), plus 16.49 in Table 3. Register rows 16.47–16.49, errata and map are updated on edition main (fe14605), GAP issue #305 has a section « The index on p. 49 », and the GAP docstrings say the same (GAP #310, merged). | article §3.2, §6, abstract, Appendix S1; note-fr §3 |
| A2 | **fixed**. I re-read Kleiman 3.14 (OCR of pp. 381–382): under B(X), B(Y) and I, an injective correspondence has an algebraic left inverse and a surjective one an algebraic right inverse. I also re-read André 5.2.5.1 (4) (OCR of pp. 54–55): under C(X), B(X) implies that h^i(X) → h^i(Y) is a split monomorphism for i = d − 1. Finally I read Grothendieck 1969 in full (OCR): it has neither A′ nor A″. Changes: the abstract now says that A′, A″ as consequences are Kleiman 3.14 (and André 5.2.5.1 (4) for A′), and that p. 48 says as much. What is unmatched is the converse use, which is false at the typed index. §3.4 retitled « The converse use of A′ and A″, and what is open » and rewritten. The André « Read » list now includes 5.2.5–5.2.5.1, and Gr69 is « read in full ». | abstract, §3.4, bibliography, note-fr §3 |
| A3 | **fixed**. The abstract, §6 (retitled « What the register refutes or corrects ») and note-fr §5 now say: 29 refuted or corrected; 25 are false assertions; the other four are a question (10.122), a tentative definition (15.46), a structure axiom (10.150) and a claim « Démonstration à fournir » (16.10). 16.49, false as typed by hand, is listed apart (A1). | abstract, §6, note-fr §5 |
| B1 | **fixed**: « eighteen headings, one of which (S4) holds none of them » (abstract, Appendix A intro, note-fr). | |
| B2 | **fixed**: Proposition 3.15 says « F-span, F the coefficient field », and calls the Lean conditions the F-linear analogues; §2 and note-fr say so too. The GAP docstrings already said F-span; GAP #310 makes the A′ docstring say F too. | |
| B3 | **fixed**: formula (5) of p. 32 is listed among the hypotheses of `formule_page_41` and `formule_marge_page_45` (article; GAP docstrings in #310). | |
| B4 | **fixed**: « give only » changed to « give », with the remark that Lean proves no « nothing more », and that the hypothesis never holds for X×X (article; GAP docstrings in #310). | |
| B5 | **fixed**: Remark 3.14 defines the page's p^X_i (primitive part for i ≤ n, top piece L^{i−n}P^{2n−i} for i > n). | |
| B6 | **fixed**: « is, together with the connectedness of the torsor of periods, André's form 7.5.2.2 (iii) » (checked on the OCR of p. 83); note-fr the same. | |
| B7 | **fixed**: the Fact says « for k of characteristic 0 embedded in ℂ (André's §7.3.2) », checked on p. 78. The base of 12.17 is « localisé d'un schéma de type fini sur ℤ » (12 p. 11, our transcription), so the Appendix T1 row now says that 12.17 is 7.3.2.1 only over a field of characteristic 0 in ℂ, and that the page's base is wider. | |
| B8 | **fixed**: the 14.72 remark keeps only what Lean proves. The hand example is recorded as resting on unchecked references, not used, and not counted as false. | |
| B9 | **fixed**: Gr69 read in full; A′, A″ are not there. The article (§3.4, bibliography) and note-fr §3 now agree. | |
| B10 | **fixed**: Table 3 and note-fr say which transcription each quotation follows. For 13 p. 24, Book II reads « on se convainc facilement » and ours « voit facilement », uncertain. For 15 p. 45, ours reads « On veut s'en tirer » and Book II « On peut ». Both were checked in the two files. | |
| B11 | **fixed**: I viewed the facsimile of 18 p. 35. The chain is bracketed, with « moyennant conj. de Hodge » along the bracket, and the hypothesis « Si M ne contient pas le motif de Tate » comes before it. Table 3 row 18.25, the Hodge section and note-fr now say so, and say that the counterexample meets the hypothesis. The Lean docstring (« box of p. 35 », « boxed chain ») is corrected in GAP #310, and register row 18.25 in edition cdde8c0. | |
| C1 | **fixed**: I viewed the facsimile of 16 p. 12, and the line is interlinear between (6.13) and the Remarque. Row 16.10 of Table 3 is changed, and the register row too. | |
| C2 | **fixed**: the caveat of 10.150 says « an axiom (iii) of the list (i)–(iv) of p. 149 ». | |
| C3 | **fixed**: Statement 3.10 states all of A′, A″ as the page does. A sentence after it shows that A(X) ⇒ A′ holds under hard Lefschetz. | |
| C4 | **fixed**: André 5.2.4.2 is now placed with Kleiman 2.11 (checked: « Lemme (sous B(X) + B(Y)) … son inverse »). | |
| C5 | **fixed**: the introduction says « known and open mean as of these texts, the latest André (2004) ». « As of André (2004) » is added in §3.4 and §5, and « en 2004 » in note-fr. | |
| C6 | **fixed**: the caveat of row 16.13 quotes p. 13 and separates the two claims: (6.1) fails over ℤ only (`L₀_pow_ne_vol`, ξ₀ⁿ = n!·vol), while Λ₀ is not the operator of (6.15) over any ring of characteristic 0, ℚ included (`lambda0_L0_un_ne_un`). The Lean docstring no longer says « on no page » (GAP #310); the register errata, which fe14605 had widened to (6.1) over ℚ, are restored to that scope (edition cdde8c0). | |
| C7 | **fixed**: « most » changed to « many », and the abstract points to Appendix A. | |
| C8 | **fixed**: §2 says hard Lefschetz is assumed (a theorem for ℓ-adic and Betti cohomology), and note-fr likewise. | |
| C9 | **fixed**: the §1.3 phrase now reads « where the pages attempt reductions of a conjecture and not only its statement ». | |
| C10 | **fixed** in the article: Propositions 3.2 and 3.8 cite (6.15) of p. 13, « (6.7) of p. 9, struck there » (facsimile of p. 9 viewed: (vi) and (6.7) are crossed by two diagonals; (i), (iii), (iv), (v) stand). **Replied** for the transcription: its note « barrés, semble-t-il, comme le reste de la liste » (`transcripts/16/batch-01.fr.tex`, around l. 393) is wrong. The fix belongs to a transcription revision, which this PR does not touch; it is reported to the user. Row 16.8 stands, as Table 3 has it. | |

### What the review caught that earlier passes did not

The index of p. 49 (A1) was recorded by the register as « one step outside the range » without being tested. Kleiman 3.14 had been read (3.1–3.16) but not matched with A′, A″. Both were caught only by this pass.

### Left to the author

- The problems article (Problem 5, `p:lef`) needs the change listed in the session report. It is not edited here, because articles change only by their own PR.
- The transcription note on 16 p. 9 (C10).
