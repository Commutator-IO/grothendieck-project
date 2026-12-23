# Map of the conjectures

Step 10 of [issue #235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235):
every conjecture of folders 10 to 18 on one page, grouped by conjecture rather than by row; where
he states it (folder, page, register number); the implications between conjectures he claims, with
what is proved in Lean; and what is known today. [Back to the register](README.md).

The page covers the 155 rows of status *conjecture* of the eight status tables (every one is listed
under exactly one heading, see [Rows covered](#rows-covered)) and 22 rows of other statuses whose
verdict depends on a named conjecture or that state an implication between conjectures (mostly
folder 16), or that answer one of his questions in Lean (10.126). The statements are in our
words; the exact wording is on the page.

**References.** « Known today » cites only what can be checked. A reference marked *(checked)* was
read for this page, at the place given; *(checked, register)* was checked by the row that cites it;
*(via André)* means the primary paper was not read here and the fact is taken from the place of
André 2004 given, which was read; *(unchecked)* means neither. The full list is at the
[end](#references). Machine-produced expositions (the independent edition's Tome II.B, notes of the
same kind) are AI-produced, checked by no person, and are not used here as evidence of what is
known.

**Lean.** *proved* (the implication as he states it, in the setting the row describes), *partial*
(an algebraic core or one direction, with the hypotheses listed), *statement* (a `Prop`, not
proved), *not formalised*. A conjecture is never an axiom in the Lean files: it is a hypothesis or a
`Prop`. All Lean names are in GrothendieckArchivesProofs, files `Grothendieck/*/Folder1*.lean`.

**Letters.** His letters change from folder to folder; this page uses Kleiman's (1968), and gives
his in each section:

| Kleiman 1968 | Content | Folder 16 (1966–67) | Grothendieck 1969 | Letter to Serre, 1965 (folder 14) |
|---|---|---|---|---|
| $B(X)$ | Lefschetz type: $\Lambda$ (the inverses of $L^{n-i}$) algebraic | $C(X)$, $C_\chi(X)$ | $B(X)$ | — |
| $A(X, L)$ | $L^{n-2p}$ bijective on algebraic classes | $A(X)$, $A^0$ (middle case) | $A(X)$ | « A », on cycles modulo algebraic equivalence |
| $C(X)$ | Künneth type: Künneth projectors algebraic | $D_\chi(X)$ (16.43) | $C(X)$ | — |
| $I(X, L)$ | Hodge type: sign of the form on primitive algebraic classes | $I(X)$ (16.46) | $Hdg(X)$ | « B », on cycles modulo algebraic equivalence |
| $D(X)$ | homological = numerical equivalence | (hom = num, 12.110) | (Remarks 3, 4) | « $\tau$ = num » |

## Summary

| Conjecture | Stated (register) | Implications he claims | Lean | Known today |
|---|---|---|---|---|
| [M. Category of pure motives](#m-the-category-of-pure-motives) (existence, semisimple, Tannakian, realisations) | 10 pp. 68–139; 12 pp. 1–9; 13 pp. 26–28; 14 p. 2; 15 pp. 2, 83–87, 158–184; 18 pp. 4, 42 (27 rows) | the standard conjectures give it (12.1); motives describable by their realisations (18.1) | none (no motives in Lean) | Unconditional for numerical motives: semisimple abelian (Jannsen 1992), Tannakian if $C$ holds (Jannsen 1992). Homological motives with these properties: **open** (equivalent to $D$). |
| [S1. Lefschetz type $B$](#s1-standard-conjecture-of-lefschetz-type) (his $C(X)$) | 12 p. 2 (12.6); 16 pp. 32–54 (16.32–16.51) | $B$ ⇒ $C$; reductions to hyperplane sections (16.38, 16.40, 16.32, 16.49); 16.43 criterion | partial: `C_X_implique_C_Y`, `formule_page_41`, `inverse_mem_of_charpoly`, `aZero_of`, `corollaire_page_50` (see below) | **Open.** Known for curves, surfaces, abelian varieties, cellular varieties (Kleiman 1968; André 2004, 5.2.4.5). Follows from Hodge (char. 0) and from Tate. |
| [S2. Künneth type $C$](#s2-standard-conjecture-of-künneth-type) | 10 p. 123; 12 pp. 29–30 (12.31), 151 | $C$ ⇒ rational traces independent of $\ell$ (12.31); gradings come from the category (10.117) | none | **Open** in general; true over finite fields (Katz–Messing, via André 5.1.1.4) and for abelian varieties (via André). |
| [S3. Hodge type $I$](#s3-standard-conjecture-of-hodge-type) | 12 pp. 40, 85–88, 160–166; 14 p. 44 (homological form of B) | axioms of positive forms ⇒ consequences (12.74, 12.119) | none for the implications; `isSemisimpleRing_of_trace_pos` (ring lemma) | **Known in char. 0** (Grothendieck 1969, Rem. 1); in every char. for codim. $0, 1, d-1, d$ and surfaces (André 5.3.2.3); **open** in char. $p$ in general. |
| [S4. $D$: hom = num](#s4-homological-and-numerical-equivalence) | 12 p. 1 (12.1), pp. 149–151 (12.110); 14 p. 91 (14.58) | $D$ + index ⇒ semisimple (12.110) | none | **Open.** Known in codim. $0, 1, d$; char. 0 also codim. $2$, $d-1$ and abelian varieties (Lieberman, via André 5.4.1.4). $B + I$ ⇒ $D$ (Kleiman 3.9). |
| [S5. Semisimplicity of motives](#s5-semisimplicity-of-motives) | 12 pp. 145–158; 16 p. 48 (16.46) | **$B + I(X \times X)$ ⇒ correspondences semisimple** (16.46) | partial: ring lemma `isSemisimpleRing_of_trace_pos` only | The implication is a theorem (Kleiman 1968, 3.12). Numerical motives semisimple unconditionally; homological ones iff hom = num (Jannsen 1992). |
| [L. Lefschetz conjectures for Chow groups](#l-lefschetz-conjectures-for-chow-groups) (letter of 1965, folder 14) | 14 pp. 43–46, 91, 105–127 (17 rows) | A' ⇒ A; A ⟺ A''; A, B ⇒ Künneth, integrality, $\tau$ = num, semisimplicity (14.31) | `Folder14.CycleTable` (inclusions only) | **False** as stated for algebraic or rational equivalence (Griffiths 1969, Clemens 1983, Mumford 1969, all unchecked here; Griffiths' counterexample is announced in Kleiman 1968, p. 360). Their homological forms are $A$, $B$, $I$, $D$ above. |
| [H1. Hodge conjecture](#h1-hodge-conjecture) | 10 p. 106; 12 p. 18; 13 pp. 28–46; 15 p. 214; 18 p. 33 (12 rows) | Hodge ⟺ Betti–Hodge fully faithful ⟺ motivic group = Mumford–Tate group (10.94, 12.25, 13.30) | none (18.25's chain is refuted in Lean, without Hodge) | **Open.** Degree 2 known (Lefschetz (1,1)). Hodge ⇒ standard conjectures (André 7.2.1.3); for all powers of $X$, Hodge ⟺ $B$ + $G_{\mathrm{mot}} = MT$ (André 7.2.2.1). |
| [H2. Generalised Hodge conjecture](#h2-generalised-hodge-conjecture) | 12 pp. 2–3, 41–42; 14 pp. 8–10; 15 p. 204 | coniveau filtration is motivic (12.7, 12.41) | none | His form on p. 204 is false (Grothendieck 1969, Topology 8, unchecked here); the corrected form is **open**. |
| [T1. Tate conjecture](#t1-tate-conjecture) | 12 pp. 6–113 (14 rows); 13 pp. 13, 36, 46; 15 pp. 12, 184 | with semisimplicity, Tate ⟺ motivic group = Zariski closure of Galois (12.17); over $\mathbb{F}_q$, $G$ commutative (12.18) | none | **Open.** Known for $H^1$ of abelian varieties with semisimplicity (Tate–Zarhin, Faltings, via André 7.3.1.4). Tate ⇒ $B$ (André 7.3.1.3). 12.17 is André 7.3.2.1. |
| [T2. Motives over finite fields](#t2-motives-over-finite-fields) | 10 pp. 72–80; 15 pp. 2–4, 99–105 | « Conjecture fondamentale » determines the motivic group of $\mathbb{F}_q$ (15.81, 15.84) | none (`weil_tfae` proves the arithmetic of Weil numbers, 15.106) | Weight 1: Honda–Tate (unchecked here). Description of the group under Tate: Milne 1994 (unchecked here). **Open** in general. |
| [G. Motivic Galois groups, open image](#g-motivic-galois-groups-and-open-image) | 12 p. 58; 13 pp. 40–43; 18 p. 48 | the Lie motive; its algebraic part zero (12.57) | none | 12.57 settled negatively (homotheties; Bogomolov 1980, unchecked here). Adelic open image: Serre for non-CM elliptic curves (unchecked here); **open** in general. |
| [P. Period conjecture](#p-period-conjecture) | 13 pp. 45–51; 18 pp. 10–12, 44, 58 (10 rows) | 18.5 ⇒ 18.6; 18.42; 18.45 ⇒ seven degree counts; double lattice ⟺ $V^G = V \cap g(\bar V)$ (13.36) | statement: `EllipticPeriodConjecture`; proved: `invariants_subset_inter_smul` (13.37) | **Open.** Known only for $\mathbb{1}(-1)$ ($\pi$ transcendental) and CM elliptic curves (Chudnovsky, via André 7.5.2.3); non-CM elliptic curves open (André 7.5.2.3). |
| [X. Mixed motives over a base](#x-mixed-motives-over-a-base) | 12 pp. 22–47, 139–140 (14 rows) | weights, levels, birational invariants from the six operations | none | No abelian category of mixed motives with six operations is known (**open**); triangulated versions exist (unchecked here). 12.35 settled negatively. |
| [A. Absolute cohomology and arithmetic](#a-absolute-cohomology-and-arithmetic) | 12 pp. 59–83 (7 rows) | finiteness of Ш(ℓ) ⟺ Brauer form (12.66–12.67) ≈ BSD (12.69) | none | **Open** (Beilinson, Tate, BSD, Artin); function-field cases partly known (unchecked here). |
| [Z. Integral motives, motivic π₁](#z-integral-motives-and-the-motivic-fundamental-group) | 15 pp. 190–222 (10 rows) | Hodge + Tate ⇒ full faithfulness (15.158, under H1) | none | No theory of integral motives; **his expectations**, open. The realisation statements of 15.152 are theorems (Deligne 1979, checked, register). |
| [Q. Questions on tensor categories](#q-questions-on-tensor-categories) | 10 pp. 12–154 (13 rows) | — | partial: `stableFunctor_not_faithful` (10.126) | Mostly settled (Saavedra; Deligne–Milne 1982; Deligne 1990, 2002), all unchecked here except Deligne–Milne's table of contents. |
| [V. Modular varieties](#v-modular-varieties) | 13 pp. 16–19 | Tate + Hodge ⇒ a necessary condition (13.15) | none | His expectation (all $\mathcal{J}/\Gamma$ algebraic) is false for non-classical $\mathcal{J}$ (Griffiths–Robles–Toledo 2014, unchecked here); Shimura varieties are the class that works. |

## How he links the conjectures

His arrows, as he draws them, with what Lean has and what is known. « ⇒ » is his claim; the
reference after « known » is where the implication (not the conjecture) is a theorem.

1. **$B$ ⇒ $C$** (12.6 frame; 16.51, p. 50: « $L$ » algebraic ⟺ the Lefschetz inverses
   algebraic, then the Künneth projectors are). Lean *proved* in ring form: `lemme_page_50`,
   `corollaire_page_50`, `corollaire_page_50_le` (algebraic = a subring stable under homogeneous
   components and transposition). Known: Kleiman 1968, 2.4; Grothendieck 1969, p. 197 (checked).
2. **$B(X)$ ⟺ $C$ + algebraic isomorphisms ⟺ rational characteristic polynomials + algebraic
   isomorphisms** (16.43, p. 47). Lean *partial*: (b) ⇒ $B$ by Cayley–Hamilton
   (`inverse_mem_of_charpoly`, `inverse_Lefschetz_algebrique`), with « algebraic » a set of maps
   stable under composition and $F$-scalars; the hypothesis `hD` is the rationality of
   characteristic polynomials, not $D(X)$. Known: Kleiman 1968, 2.9, exactly this equivalence
   (checked).
3. **char. 0: $B(X)$ ⟺ algebraic isomorphisms $H^{2n-i} \to H^i$ exist** (16.44, p. 48). Lean
   *partial*: `rationalite_car_zero`, `inverse_algebrique_car_zero`, with the comparison to
   rational cohomology as the hypothesis `h𝒜`. Known: Kleiman 1968, introduction (checked).
4. **$B(X)$, $B(X')$ ⇒ the inverse of an algebraic isomorphism is algebraic** (16.45, p. 48).
   Lean *partial*: `inverse_Lefschetz_algebrique`, `classe_algebrique_of_image` (an algebraic
   isomorphism back and rational characteristic polynomials as hypotheses). Known: Kleiman 1968,
   2.11; André 2004, 5.2.4.2 (checked).
5. **$B(X)$ ⇒ $B(Y)$**, $Y$ a smooth hyperplane section (16.38, p. 39; « implique » over
   « équivaut à »). Lean *partial*: `C_X_implique_C_Y`, from the boxed formula
   $\Lambda_Y = \varphi^*\Lambda_X^2\varphi_*$ (`formule_encadree`, `formule_encadree_q`) with
   $\varphi^*$, $\varphi_*$, $\Lambda_X$ algebraic and the formulas of p. 37 as hypotheses. Known:
   Kleiman 1968, 2.12 (checked: $\Lambda_Y = f^*\Lambda_X^2 f_*$ there too); Grothendieck 1969
   (stable under hyperplane sections, checked).
6. **$B(X)$ ⟺ $B(Y)$ + $A^0(X \times Y)$, and along a chain $X \supset Y \supset Z \supset \dots$**
   (16.40, p. 41; 16.41, p. 44). Lean *partial*: `formule_page_41` (the identity), `formule_marge_page_45`
   (its transpose); the equivalences are *not formalised* (cycles on products). Known: Kleiman 1968,
   2.12 and 2.13 (iii'), (v) (checked), under both Lefschetz theorems.
7. **$A(X \times X) + B(Y)$ ⇒ $B(X)$; his margin: $A^0(X \times X)$ suffices** (16.32, p. 32).
   *Not formalised.* Known: Kleiman 1968, 2.13 (ii') ⇒ (i), with the margin's $A^0$ (checked);
   Grothendieck 1969: $A(X \times X)$ ⇒ $B(X)$ (checked).
8. **$A'^0 + A''^0$ ⇒ $A^0$; $B(X)$ ⟺ $B(Y) + A'^0(X \times X) + A''^0(X \times X)$** (16.48,
   16.49, p. 49). Lean *partial* for 16.48 inside a Weil cohomology with hard and weak Lefschetz,
   $L = \varphi_*\varphi^*$ and the projection formula as hypotheses: `aZero_of` ($A'^0(X)$,
   $A''(X)$, $A^0(Y)$ ⇒ $A^0(X)$), `aZero_even_of`, `lefschetz_surj_of_aPrimeZero_even`; for $n$
   odd only with a splitting of the middle algebraic classes of $Y$ (`split_odd`), which cannot be
   dropped in linear algebra (`odd_step_fails_without_splitting`, a model, not a variety). 16.49
   *refuted* as typed: the critical index is typed once, $2i = n - 2$
   for $n$ even, for both conditions, and there $B(\mathbb{P}^1)$ holds while
   $A''^0(\mathbb{P}^1 \times \mathbb{P}^1)$ fails ($h_1 \notin \varphi_*H^0(Y_T) =
   \mathbb{Q}(ah_1 + bh_2)$; in Lean for $a = b = 1$, `p1p1_typedProposition_false`); under weak
   and hard Lefschetz no $X \times X$ of positive dimension satisfies $A''^0$ at that index (by
   hand). The edition's correction takes $2i = n$ for $A''^0$; then « ⇒ » holds
   (`Model.corrected_mp`, in a linear-algebra model with the Lefschetz theorems, Kleiman 2.5, 2.12
   and the identity of the proof of 2.13 as hypotheses) and « ⇐ » is Problem 5 of the problems
   article, open. In the model « ⇐ » holds with $A^0(Y_T)$ added (`Model.bX_iff_with_section`);
   given $A'^0(T)$ and $A''^0(T)$, $A^0(T)$ and $A^0(Y_T)$ are equivalent; and
   `corrected_not_formal` satisfies every hypothesis with $B(Y)$, $A'^0$, $A''^0$ and not $B(X)$.
   The missing input is $\dim Z^{n+1}(X \times X) \le \dim Z^{n-1}(X \times X)$
   (`Model.aZero_iff_finrank_le`), given for instance by $D(X \times X)$ in that degree
   (`Model.aZero_of_numerical`; André 2004, 5.4.2.1, $D(X^2) \Rightarrow B(X)$, checked). For $n$
   odd, given $A'^0$ and $A''^0$, the splitting is equivalent to $A^0$ (`aZero_odd_iff_split`). His proof of $B(Y)$ ⇒
   $A''$ (16.47) has a gap in the range of $A''$, and the clause is false at the typed even index.
   The conditions $A'$, $A''$ themselves, as consequences of $B$ and the index condition, are in
   Kleiman 1968, 3.14 (and André 2004, 5.2.5.1 (4), for $A'$; checked); not in Grothendieck 1969
   (read in full). What is not in the texts read is their converse use (16.48, 16.49). Tracked in GAP
   [#305](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/305).
9. **$B + I(X \times X)$ ⇒ the ring of correspondences is semisimple ⇒ motives semisimple**
   (16.46, p. 48; also 12.110, 12.116). Lean *partial*: only the ring lemma, a finite-dimensional
   $\mathbb{Q}$-algebra with $\mathrm{Tr}(u'u) > 0$ is semisimple (`isSemisimpleRing_of_trace_pos`,
   stated for folder 12 with the trace of left multiplication and any map $u \mapsto u'$). Known:
   Kleiman 1968, 3.11–3.13 (checked); André 2004, 5.4.2.3 (checked).
10. **$D(X)$ + index ⇒ $\mathcal{M}$ semisimple, $T_\ell$ faithful and conservative** (12.110,
    pp. 149–151). Known: André 2004, 5.4.1.3 ($D(X^2)$ ⇒ semisimple) and 5.4.1.5 (checked); with
    Jannsen 1992, Th. 1 (checked), semisimplicity of homological motives is equivalent to
    hom = num.
11. **$C$ + $\mathrm{End}(\mathbb{1}) = \mathbb{Q}$ ⇒ traces rational and independent of $\ell$**
    (12.31, pp. 29–30). *Not formalised.* Known: André 2004, 5.1.1.3 and 5.1.1.4 (checked; the
    conclusion holds unconditionally for classical cohomologies, by Katz–Messing and
    specialisation, via André).
12. **Letter of 1965 (14.29–14.32):** A' ⇒ A (« sauf erreur »); A'' ⟺ A'; A ⇒ Künneth for cycles,
    integrality, Weil except absolute values; definite B ⇒ $\tau$ = num and finite generation;
    A + B ⇒ semisimplicity. *Not formalised.* For algebraic equivalence the conclusions fail (L
    below). Homological analogues: Grothendieck 1969, Remarks (2)–(4) ($B + Hdg(X \times X)$ ⇒ Weil;
    $Hdg$ + $A$(a) ⇒ (num = hom ⟺ $A(X)$)); Kleiman 1968, 3.9, 3.16 (checked).
13. **Tate (+ semisimplicity) ⟺ the motivic group is the Zariski closure of the Galois image**
    (12.17, p. 11; margin: Tate + standard conjectures ⇒ semisimplicity). Known: André 2004,
    7.3.2.1 (checked: Tate for all powers + semisimplicity ⟺ standard conjectures + $G_{\mathrm{mot}}
    \otimes \mathbb{Q}_\ell$ = Zariski closure of the image). Over finite fields (12.18): Tate +
    semisimplicity ⟺ pole orders of $\zeta$, and ⇒ hom = num (André 7.3.3.1, citing Tate 1994;
    checked).
14. **Hodge ⟺ Betti–Hodge fully faithful ⟺ $G \to G_0$ epimorphism; Hodge ⟺ motivic group =
    Mumford–Tate group** (10.94, 12.25, 13.21, 13.30). Known: André 2004, 7.2.1.3 (Hodge ⟺
    fullness of the Hodge realisation) and 7.2.2.1 (checked). The last step of 10.94 also needs the
    essential image closed under subobjects (Deligne–Milne 1982, 2.21, unchecked).
15. **Hodge, Tate ⇒ full faithfulness of enriched realisations** (13.33–13.35 over a base; 15.158
    with integral data; 18.21 over $\mathbb{R}$). *Not formalised.* Known for $h^1$ (André 2004,
    7.1.7.5, checked).
16. **Period conjecture ⇒ full faithfulness of the double lattice; ⟺ $V^G = V \cap g(\bar V)$**
    (13.36, p. 47), and with Tate or Hodge over an algebraically closed field (13.41). Lean
    *proved*: the inclusion $V^G \subset V \cap g(\bar V)$ (`invariants_subset_inter_smul`, 13.37);
    *partial*: equality by Galois descent (`fixed_inter_eq_invariants`, 13.39). Known: André 2004,
    7.5.2.2 (checked: under $B$, the conjecture ⟺ $\deg\mathrm{tr} = \dim G_{\mathrm{mot}}$ and the
    torsor connected, and it implies full faithfulness and semisimplicity of the de Rham–Betti
    realisation).
17. **18.5 ⇒ 18.6** ($g_0$ generic ⇒ it generates $G''$), **18.42** (generic ⟺ Zariski-dense
    image), **18.45 ⇒ seven transcendence degrees**. *Not formalised*; 18.42 is André 7.5.2.2
    i) ⟺ ii) (checked). The count with the Levi point in 18.45 was not found in the references read.
18. **« Conjecture fondamentale » ⇒ the motivic Galois group of $\mathbb{F}_q$** (15.81, 15.84);
    weakened form from complex multiplication (15.85, margin). *Not formalised.* Unchecked here.
19. **Axioms of positive forms ⇒ consequences** (12.73 ⇒ 12.74; 12.115 ⇒ 12.119). Formal, checked
    by hand in the register; *not formalised*.

In one picture (his arrows; [K] = Kleiman 1968, [A] = André 2004, [J] = Jannsen 1992, all
checked):

```
Tate ──[A 7.3.1.3]──> B (his C) ──[K 2.4; 16.51, Lean]──> C (his D_χ) ──[J Cor. 2]──> num. motives Tannakian
Hodge (char 0) ──[K 3.3; A 7.2.1.3]──> B
B + I ──[K 3.9]──> D (hom = num) ──[J Th. 1]──> hom. motives semisimple
B + I(X×X) ──[K 3.12; 16.46]──> correspondences semisimple
B(X) ⟸ B(Y) + A⁰(X×X)   [K 2.13; 16.32 margin]      B(X) ⇒ B(Y)   [K 2.12; 16.38, Lean partial]
B(X) ⟸? B(Y) + A'⁰ + A''⁰   [16.49, index corrected to 2i = n; Lean partial, odd n needs a splitting; GAP #305]
B(X) ⇒ A''⁰(X×X) at the typed index 2i = dim(X×X) − 2: false (X = P¹, by hand)
period conjecture ──[A 7.5.2.2; 13.36]──> de Rham–Betti fully faithful, semisimple
Tate + semisimplicity ⟺ G_mot = Zariski closure of Galois   [A 7.3.2.1; 12.17]
Hodge (all powers) ⟺ B + G_mot = Mumford–Tate   [A 7.2.2.1; 12.25, 13.30]
```

## M. The category of pure motives

**Statement.** Over a field there is a semisimple abelian $\mathbb{Q}$-linear graded rigid
⊗-category of motives, with faithful exact realisations (Betti, de Rham, Hodge, $\ell$-adic,
crystalline) that are fibre functors (twisted by Koszul signs where needed), and a motivic Galois
group; motives over a base, over finite fields, with polarisations, describable by their
realisations.

**Where.** Folder 10: 10.55 (p. 68–70, crystalline realisation), 10.80, 10.89 (pp. 94–102),
10.118 (p. 124), 10.138 (p. 139) ([ch. 1](chapter-1-tensor-categories.md)). Folder 12: 12.1,
12.3, 12.4 (p. 1), 12.11, 12.13 (pp. 5–6), 12.15, 12.16 (pp. 8–11)
([ch. 3](chapter-3-category-of-motives.md)). Folder 13: 13.19, 13.20 (pp. 26–28, torsor of
periods) ([ch. 4](chapter-4-motivic-galois-group.md)). Folder 14: 14.1, 14.2 (p. 2, effectivity
structure and the finiteness axiom he questions), 14.9 (p. 14)
([ch. 5](chapter-5-algebraic-cycles.md)). Folder 15: 15.1, 15.2 (p. 2), 15.68–15.70
(pp. 83–87, polarised bands), 15.128, 15.130 (pp. 158–164), 15.143 (p. 182)
([ch. 6](chapter-6-arithmetic-theory.md)). Folder 18: 18.1 (p. 4, six conjectural descriptions),
18.32 (p. 42, comparison problems) ([ch. 8](chapter-8-hodge-theory.md)).

**His implications.** The standard conjectures give the category (12.1, 12.3, 12.4); the yoga of
16.46 (S5). 14.2 is wished for and questioned (« (?!) »), false as read for all motives (register).

**Lean.** None: Mathlib has no motives, no Tannakian categories beyond finite groups.

**Known today.** Numerical motives over any field form a semisimple abelian category (Jannsen
1992, Th. 1, checked); if the Künneth components are algebraic for every variety they form a
semisimple Tannakian category (Jannsen 1992, Cor. 2, checked), which holds over the algebraic
closure of a finite field (Jannsen 1992, Rem. 2, checked, citing Katz–Messing) and for the
category generated by abelian varieties over any field (same remark). The realisations are
functors on homological motives; they factor through numerical motives only under $D$ (S4).
Unconditionally for motives of abelian varieties, with absolute Hodge cycles (Deligne, LNM 900,
1982; unchecked here). The comparison problems of 18.1 and 18.32 for $p$-divisible groups and
$p$-adic cohomology are today $p$-adic Hodge theory (no reference checked here). The existence of a
category of homological motives with all these properties is **open** (it is $D$ together with $C$).

## S1. Standard conjecture of Lefschetz type

**Statement.** $B(X)$: for $X$ smooth projective with an ample class $L$, the operator $\Lambda$
(equivalently the inverses of $L^{n-i} : H^i \to H^{2n-i}$) is induced by an algebraic
correspondence. His notation in folder 16: $C(X)$ (with $\chi$ the polarisation); in 12.6:
« Lefschetz ». GAP issue [#305](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/305)
collects his induction on hyperplane sections and what an attack needs.

**Where.** 12.6 (12, p. 2: motives of level $\le i$ come from varieties of dimension $\le i$)
([ch. 3](chapter-3-category-of-motives.md)); folder 16 ([ch. 7](chapter-7-hard-lefschetz.md)):
16.32 (p. 32), 16.38 (p. 39), 16.40 (p. 41), 16.41 (p. 44), 16.43 (p. 47), 16.44, 16.45 (p. 48),
16.47–16.49 (p. 49), 16.51 (p. 50); 14.47 (14, pp. 64–67, the case of $H^1$)
([ch. 5](chapter-5-algebraic-cycles.md)).

**His implications.** Items 1–8 of [How he links the conjectures](#how-he-links-the-conjectures).
The Proposition of p. 49 (16.49) is false with the index as typed ($2i = n - 2$ for $n$ even, one
index for $A'^0$ and $A''^0$): $B(\mathbb{P}^1)$ holds and $A''^0(\mathbb{P}^1 \times \mathbb{P}^1)$
fails (item 8; in Lean on $\mathbb{P}^1 \times \mathbb{P}^1$, `p1p1_typedProposition_false`). The
edition's correction, $2i = n$ for $A''^0$, is the form of Problem 5 of the problems article. In
the linear-algebra model of `Folder16Proposition49.lean` (GAP #311) its « ⇒ » is proved, « ⇐ »
holds with $A^0(Y_T)$ added and is equivalent to $B(Y) + A'^0 + A''^0 \Rightarrow A^0(Y_T)$, and a
model satisfying every hypothesis has $B(Y)$, $A'^0$, $A''^0$ without $B(X)$: the model's
hypotheses do not let one drop $A^0(Y_T)$. For cycles the question is open.

**Lean.** *partial* throughout, in an abstract graded algebra with Poincaré duality, $L$, $\Lambda$,
$\varphi^*$, $\varphi_*$ and a set of « algebraic » maps: `C_X_implique_C_Y`, `formule_encadree`,
`formule_page_41`, `formule_marge_page_45`, `inverse_mem_of_charpoly`,
`inverse_Lefschetz_algebrique`, `rationalite_car_zero`, `inverse_algebrique_car_zero`,
`classe_algebrique_of_image`, `APrimeZero`, `ADoublePrimeZero`, `aPrimeZero_of_aZero`,
`aDoublePrimeZero_odd_of_aZero`, `aZero_of`, `aZero_even_of`, `lefschetz_surj_of_aPrimeZero_even`,
`odd_step_fails_without_splitting`, `aZero_even_of_corrected`, `aZeroSection_of_aZero_even`,
`aZero_odd_iff_split`, `Model.bX_iff_aZero`, `Model.corrected_mp`, `Model.bX_iff_with_section`,
`Model.correctedProposition_iff`, `corrected_not_formal`, `Model.aZero_iff_finrank_le`,
`Model.aZero_of_numerical`; *proved*: `lemme_page_50`, `corollaire_page_50`; *refuted* (16.49 as
typed): `p1p1_typedProposition_false`. The
conjecture itself is never assumed as an axiom.

**Known today.** **Open in general.** True for curves, surfaces, abelian varieties (Lieberman) and
varieties with a cellular decomposition (Kleiman 1968, introduction, checked; André 2004, 5.2.4.5,
checked: « dimension ≤ 2 » and abelian varieties, and « quasiment aucun progrès » since); for
complete intersections and Grassmannians (Grothendieck 1969, p. 197, checked). Stable under
products and hyperplane sections (Kleiman 1968, 2.5, 2.12, checked). Abelian varieties: Lieberman's theorem, $B(X)$ and algebraic Künneth
components (Kleiman 1968, 2A11, checked). The case of $H^1$ (14.47) is cited by its row to Kleiman
1968; not checked here for that statement.
Consequences of other conjectures: Hodge ⇒ $B$ in characteristic 0 (Kleiman 1968, 3.3; André
2004, 7.2.1.3, checked); Tate ⇒ $B$ (André 2004, 7.3.1.3, checked); $D(X^2)$ ⇒ $B(X)$ (André 2004,
5.4.2.1, checked). In characteristic 0, $B$ alone gives all the standard conjectures (André 2004,
5.4.2.2, checked). Hard Lefschetz itself (the cohomological statement) is a theorem in every
characteristic (Deligne, Weil II, via André 5.2.1).

## S2. Standard conjecture of Künneth type

**Statement.** $C(X)$: the Künneth components $\pi^i$ of the diagonal are algebraic. Folder 16
calls it $D_\chi(X)$ in 16.43.

**Where.** 10.117 (10, p. 123: « On respire ! », gradings from algebraic Künneth components)
([ch. 1](chapter-1-tensor-categories.md)); 12.31 (12, pp. 29–30, boxed: traces rational and
independent of $\ell$), 12.111 (pp. 151–153, central projectors; *not formalised*)
([ch. 3](chapter-3-category-of-motives.md)); 16.43 (S1).

**His implications.** $C$ ⇒ rational traces (12.31); $C$ ⇒ the cohomology functors are
(twisted) fibre functors, gradings from the category (10.117). He takes $C$ as a consequence of
$B$ (item 1).

**Lean.** None for $C$; $B$ ⇒ $C$ in ring form (`corollaire_page_50`).

**Known today.** **Open in general.** True over finite fields for classical cohomologies
(Katz–Messing 1974, via André 2004, 5.1.1.4, checked; Jannsen 1992, Rem. 1, checked); for abelian
varieties (Lieberman, Kleiman 1968, 2A11; André 5.1.1.4; Jannsen 1992, Rem. 1); for $\dim X \le 2$ (Jannsen
1992, Rem. 1); for surfaces over $\mathbb{C}$ by Hodge (Kleiman 1968, introduction).
The conclusion of 12.31 (rational characteristic polynomials of correspondences) holds
unconditionally for classical cohomologies by specialisation (André 2004, 5.1.1.4, checked). $B$
⇒ $C$ (Kleiman 1968, 2.4; Grothendieck 1969, p. 197; André 2004, 5.4.2.1; all checked).

## S3. Standard conjecture of Hodge type

**Statement.** $I(X, L)$: for $2p \le n$, $(-1)^p\langle L^{n-2p}a, b\rangle$ is positive
definite on primitive algebraic classes of codimension $p$; with it, polarisations of pure motives
and positive forms.

**Where.** 12.40 (12, p. 40: self-duality up to twist), 12.73, 12.74 (pp. 85–88: axioms of
positive forms and their consequences), 12.115 (p. 160: axioms on fundamental forms, Weil's
positivity), 12.119 (p. 166) ([ch. 3](chapter-3-category-of-motives.md)); its homological form
is the letter's B (14.30, under L).

**His implications.** 12.73 ⇒ 12.74 and 12.115 ⇒ 12.119, formal from the axioms (item 19);
$B + I$ ⇒ semisimplicity (item 9).

**Lean.** None for the conjecture. The consequence that an algebra with a positive trace form is
semisimple: `isSemisimpleRing_of_trace_pos`, and the sign rule `sign_eq_pow` (12.116, *partial*).

**Known today.** **Known in characteristic 0** by the Hodge index theorem and the comparison
isomorphisms (Grothendieck 1969, Remark (1); André 2004, 5.3.2.3; both checked). In every
characteristic for codimension $r = 0, 1, d-1, d$, by reduction to surfaces (Segre–Grothendieck)
(André 2004, 5.3.2.3, checked; Kleiman 1968, p. 361, checked for surfaces). **Open in
characteristic $p$** in general; for abelian varieties over finite fields a conditional result
(Milne 2002, via André 5.3.2.3).

## S4. Homological and numerical equivalence

**Statement.** $D(X)$: an algebraic cycle homologically equivalent to zero is numerically
equivalent to zero (with $\mathbb{Q}$ coefficients).

**Where.** Behind 12.1 (12, p. 1) and 12.110 (pp. 149–151, « hom = num »)
([ch. 3](chapter-3-category-of-motives.md)); 14.58 (14, p. 91, the table of rings of cycle classes)
([ch. 5](chapter-5-algebraic-cycles.md)). No row has $D$ as its only conjecture, so no row is
listed under this heading in [Rows covered](#rows-covered).

**His implications.** $D$ + index ⇒ Castelnuovo–Weil algebras and a semisimple $\mathcal{M}$ with
$T_\ell$ exact, faithful, conservative (12.110; item 10).

**Lean.** `Folder14.CycleTable`, `Folder14.CycleTable.tau_le_qlHom`, `Folder14.CycleTable.tau_le_num`
(14.58): the order of the equivalence relations as inclusions of ideals, with homological and
numerical equivalence as hypotheses; nothing about $D$.

**Known today.** **Open** (André 2004, 5.4.1.1 calls it the main standard conjecture, checked).
True in codimension $0, 1, d$ in every characteristic; in characteristic 0 also in codimension 2
and $d-1$ (Lieberman 1968, via André 5.4.1.4); for abelian varieties in characteristic 0 (Lieberman,
via André 5.4.1.4; Kleiman 1968, 3.10, checked) and over finite fields for some $\ell$ (Clozel 1999,
via André 5.4.1.4). $B + I$ ⇒ $D$ (Kleiman 1968, 3.9 and 3.16; André 2004, 5.4.2.1; both checked);
in characteristic 0, $A(X)$ ⟺ $D(X)$ (Grothendieck 1969, Remark (3), checked).

## S5. Semisimplicity of motives

**Statement.** The category of motives (for homological equivalence) is semisimple; « down on
earth », the ring of algebraic correspondences on $X$ is semisimple.

**Where.** 16.46 (16, p. 48, the « complete yoga ») ([ch. 7](chapter-7-hard-lefschetz.md));
12.110 (12, pp. 149–151), 12.107 (pp. 145–147, semisimple $\mathrm{End}$ ⇒ semisimple abelian
category), 12.116 (p. 158, Riemann algebras) ([ch. 3](chapter-3-category-of-motives.md)).

**His implications.** $B(X)$ (his $C$) with $I(X \times X)$ ⇒ semisimple ring of correspondences,
giving the left and right inverses he seeks (16.46; item 9).

**Lean.** *partial*: `isSemisimpleRing_of_trace_pos` (Kleiman's lemma 3.13 in the form of 12.116);
`page_one_forty_six`, `exists_regular` (12.107, the ring lemma of p. 146). The implication of 16.46
is *not formalised*.

**Known today.** The implication is a theorem: Kleiman 1968, 3.11–3.13 ($B(X)$, $B(Y)$ and
$I(X \times Y)$ ⇒ $\mathrm{Tr}(u'u) > 0$; hence semisimplicity), checked; André 2004, 5.4.2.3,
checked. Semisimplicity of numerical motives is unconditional, and a category of motives for an
adequate equivalence is semisimple abelian **iff** the equivalence is numerical (Jannsen 1992,
Th. 1, checked); so semisimplicity of homological motives is equivalent to $D$ and is **open**.

## L. Lefschetz conjectures for Chow groups

**Statement.** The letter to Serre of 27 August 1965 and the notes of 14 pp. 101–127: Lefschetz
and Hodge-index statements for cycles modulo algebraic or rational equivalence (A, A', A'', B),
local and global, and their consequences.

**Where.** 14.28 (p. 43, A), 14.29 (p. 44, A', A' ⇒ A), 14.30 (p. 44, B), 14.31 (pp. 44–46,
consequences), 14.32 (p. 45, A''), 14.58 (p. 91, table), 14.68, 14.71, 14.73 (pp. 105–108, local),
14.74–14.77 (pp. 110–112, global), 14.79 (pp. 114–115, checks), 14.80, 14.81 (p. 117), 14.84
(p. 125) ([ch. 5](chapter-5-algebraic-cycles.md)).

**His implications.** A' ⇒ A; A'' ⟺ A'; A ⇒ Künneth for cycles, integrality, the Weil
conjectures except the absolute values; definite B ⇒ $\tau$ = num and finite generation; A + B ⇒
semisimplicity (item 12). 14.80 1), 2) ⇒ 14.81; 14.84 compared by double arrows (14.85, *partial*:
2° ⟺ 3° in Lean, `Folder14.extProd_mem_iff`, `Folder14.extProd_sub_deg_mem`).

**Lean.** `Folder14.CycleTable`, `Folder14.CycleTable.alg_le_tau`, `Folder14.CycleTable.tau_le_qlHom`,
`Folder14.CycleTable.tau_le_num`, `Folder14.CycleTable.alb_le_tau`, `Folder14.mem_tauIdeal_iff_torsion`
(14.58): only the arrows of the table, as inclusions of ideals; none of the conjectured
isomorphisms.

**Known today.** As stated, for algebraic or rational equivalence, **false**: A fails for the
general quintic threefold (Griffiths 1969), A' fails (Clemens 1983), the 0-cycle statements fail
when $p_g > 0$ (Mumford 1969; Bloch–Srinivas 1983); all four unchecked here, cited by the register
rows. Kleiman 1968, p. 360, footnote (checked) records Griffiths' announced counterexample to the
equality of $\tau$-, homological and numerical equivalence. Over the algebraic closure of a finite
field the 0-cycle statements of 14.84 are open (Bloch–Beilinson, unchecked here). The local
conjectures for $i = 1$ are SGA 2, exp. XI–XII (register). Their homological forms are $A$, $B$,
$I$, $D$ (S1–S4).

## H1. Hodge conjecture

**Statement.** On a smooth projective complex variety every rational class of type $(p, p)$ is
algebraic; equivalently, the Betti–Hodge realisation is fully faithful, or the motivic Galois group
equals the Mumford–Tate group.

**Where.** 10.94 (10, p. 106), 10.96 (p. 107, the essential image: « on n'a aucune idée »)
([ch. 1](chapter-1-tensor-categories.md)); 12.25 (12, p. 18) ([ch. 3](chapter-3-category-of-motives.md));
13.21 (13, p. 29), 13.24 (pp. 30–31), 13.29 (p. 38), 13.30, 13.31 (p. 39), 13.33 (p. 45), 13.35
(p. 46) ([ch. 4](chapter-4-motivic-galois-group.md)); 15.158 (15, p. 214), 15.166 (p. 226, *not
formalised*) ([ch. 6](chapter-6-arithmetic-theory.md)); 18.21 (18, p. 33), 18.25 (p. 35,
« moyennant conj. de Hodge », *refuted*) ([ch. 8](chapter-8-hodge-theory.md)).

**His implications.** Item 14; item 15; 18.25's bracketed chain $f_\infty = 1$ ⟺ … ⟺ $G \in
\{\mathbb{G}_m, e\}$ « moyennant » Hodge.

**Lean.** None for the conjecture. 18.25 is *refuted* without any conjecture, in the Artin–Tate
model: `frob_counterexample`, `frob_counterexample_converse`; the first equivalence (18.23) is
`real_iff_frob_eq_one` (*partial*).

**Known today.** **Open.** Known in degree 2 (Lefschetz's (1,1) theorem; Kleiman 1968, 3.4, checked;
André 2004, 7.2.1.4, checked, with the classes generated by $H^2$). It implies the standard
conjectures (André 2004, 7.2.1.3, checked; Kleiman 1968, 3.3). For all powers of $X$, Hodge ⟺
$B(X)$ and $G_{\mathrm{mot}}(X) = MT(H_B(X))$ (André 2004, 7.2.2.1, checked), which is his 12.25
and 13.30. The fullness/semisimplicity statements hold for $h^1$ (André 2004, 7.1.7.5, checked).
For motives of abelian varieties, the descent of Hodge cycles (13.20, 3)) is Deligne's absolute
Hodge cycles (LNM 900, 1982; unchecked here).

## H2. Generalised Hodge conjecture

**Statement.** The coniveau filtration of $H^i$ is the realisation of the largest submotive of
level $\le i - 2j$ (12.7); motivic effectivity structures are of the form $\mathrm{Pl}(i)$ (14.6).

**Where.** 12.7 (12, pp. 2–3), 12.41 (pp. 41–42, 57) ([ch. 3](chapter-3-category-of-motives.md));
14.6 (14, pp. 8–10) ([ch. 5](chapter-5-algebraic-cycles.md)); 15.153 (15, p. 204, the form
$\xi_{\mathbb{Q}} \cap F^\rho \cap f_\infty F^\rho$) ([ch. 6](chapter-6-arithmetic-theory.md)).

**His implications.** Ranks independent of $\ell$, graded pieces pure (12.7); the coniveau
spectral sequence is motivic (12.41).

**Lean.** None.

**Known today.** The form of 15.153 (Hodge's 1950 generalised conjecture) is false: Grothendieck,
« Hodge's general conjecture is false for trivial reasons », Topology 8 (1969) (unchecked here,
cited by the row); the corrected form, with the largest rational sub-Hodge structure, is **open**.
The generalised Hodge and Tate conjectures are discussed in André 2004, § 8.2 (only the title
checked).

## T1. Tate conjecture

**Statement.** For $X$ over a field of finite type over its prime field, every Galois-invariant
class in $H^{2r}(X_{\bar k}, \mathbb{Q}_\ell(r))$ is a $\mathbb{Q}_\ell$-combination of algebraic
classes; with it, semisimplicity of the Galois (or Frobenius) action.

**Where.** 12.14 (12, pp. 6–8), 12.17 (p. 11), 12.18 (pp. 11–12), 12.19 (pp. 12–13), 12.50–12.53
(pp. 52–56), 12.55 (p. 56), 12.60, 12.61 (pp. 63–70), 12.64 (p. 70), 12.77 (pp. 92–93), 12.91
(p. 113) ([ch. 3](chapter-3-category-of-motives.md)); 13.10 (13, p. 13), 13.27 (p. 36), 13.34 (p. 46)
([ch. 4](chapter-4-motivic-galois-group.md)); 15.12 (15, p. 12), 15.144 (p. 184)
([ch. 6](chapter-6-arithmetic-theory.md)); 14.27 (14, pp. 40–41, Tate's trick, *not formalised*),
14.57 (p. 88, *reading to check*) ([ch. 5](chapter-5-algebraic-cycles.md)).

**His implications.** Item 13; 12.14: $\lim G_\alpha/G_\alpha^0 \to \pi_1$ an isomorphism by Tate
(or Hodge); 12.51: weights by Frobenius (Weil) and effectivity by integrality (Tate); 13.10: Tate
forbids non-constant algebraic families (for families of geometric origin a theorem, fixed part,
register).

**Lean.** None. (Kronecker's theorem, used in 12.52, is in Mathlib.)

**Known today.** **Open.** For abelian varieties, Tate for $H^1$ and semisimplicity: Tate–Zarhin in
characteristic $p$, Faltings in characteristic 0 (via André 2004, 7.3.1.4, checked); the register
cites Tate, Invent. Math. 2 (1966) and Faltings, Invent. Math. 73 (1983) (unchecked here). Products
of elliptic curves over finite fields (Spiess 1999, via André 7.3.1.4). Even the analogue of
Lefschetz (1,1) in degree 2 is not known in general (André 2004, 7.3.1.4, checked). Tate ⇒ $B$
(André 2004, 7.3.1.3, checked). 12.17 is André 2004, 7.3.2.1 (checked). The weights of 12.51 are
Deligne's theorem (Weil I, 1974, via André 5.1.2).

## T2. Motives over finite fields

**Statement.** The motivic Galois group of $\mathbb{F}_q$ (resp. $\bar{\mathbb{F}}_p$) is of
multiplicative type, with characters the Weil numbers; every Weil number satisfying his necessary
conditions occurs (« Conjecture fondamentale »).

**Where.** 10.59, 10.60 (10, pp. 72–74, question 6.2 and its consequence), 10.69 (p. 80, « on
devine », true by Dieudonné–Manin, register) ([ch. 1](chapter-1-tensor-categories.md)); 15.3
(15, pp. 2–4), 15.81 (p. 99), 15.84, 15.85 (p. 105) ([ch. 6](chapter-6-arithmetic-theory.md)).

**His implications.** Item 18; 15.3 from Tate and Tate–Honda; 15.85 would follow from complex
multiplication (his margin).

**Lean.** None for the conjectures; the arithmetic of Weil numbers is proved (`weil_tfae`, 15.106).

**Known today.** Weight 1, abelian varieties: Honda–Tate (Honda 1968; unchecked here). Under the
Tate conjecture and semisimplicity of Frobenius, the description of the group is Milne, « Motives
over finite fields », PSPM 55 (1994) (unchecked here; listed in André 2004's bibliography). Tate +
semisimplicity over $\mathbb{F}_q$ ⟺ the pole orders of $\zeta$ equal the ranks of numerical
cycles, and ⇒ hom = num (André 2004, 7.3.3.1, citing Tate 1994; checked). **Open** in all weights.

## G. Motivic Galois groups and open image

**Statement.** The image of the $\ell$-adic Lie algebra comes from a motive independent of $\ell$
(12.56); its algebraic part is zero outside finite fields (12.57, « je pense »); over a base, the
transcendental and adelic data determine each other (13.32); the adelic Galois image is open in
$G(\hat{\mathbb{Z}})$ (18.35, « conjecture de Tate renforcée »).

**Where.** 12.56, 12.57 (12, p. 58) ([ch. 3](chapter-3-category-of-motives.md)); 13.32 (13,
pp. 40–43) ([ch. 4](chapter-4-motivic-galois-group.md)); 18.35 (18, p. 48)
([ch. 8](chapter-8-hodge-theory.md)).

**Lean.** None.

**Known today.** 12.57 is settled negatively in the expected framework: the Lie algebra contains
the homotheties (for abelian varieties over number fields, Bogomolov 1980; unchecked here). 18.35:
known for elliptic curves without CM (Serre's open image theorem; unchecked here); an open-image
statement is André 2004, 7.3.2.1 iii) (checked), equivalent to Tate + semisimplicity + the standard
conjectures; **open** in general (Mumford–Tate conjecture). 13.32: settled for CM motives
(Shimura–Taniyama; Deligne, LNM 900; unchecked here), open in general.

## P. Period conjecture

**Statement.** For a motive over a number field (or $\bar{\mathbb{Q}}$), the period point of the
Betti–de Rham comparison is a generic point of the torsor of periods: the transcendence degree of
the periods is the dimension of the motivic Galois group (18.5; 18.45 with his refined count); the
de Rham–Betti double lattice determines the motive (13.36).

**Where.** 13.33 (13, p. 45, margin, relative form), 13.36 (p. 47), 13.41 (p. 49), 13.45 (p. 51)
([ch. 4](chapter-4-motivic-galois-group.md)); 18.45 (18, p. 10, boxed, not struck), 18.5, 18.6
(p. 11, struck leaf), 18.7–18.9 (p. 12, elliptic curves), 18.33 (p. 44, *reading to check*: the
bound he reaches falls short of the conjecture), 18.42 (p. 58) ([ch. 8](chapter-8-hodge-theory.md)).

**His implications.** Items 16–17.

**Lean.** *statement*: `EllipticPeriodConjecture`, with `HasCM` (18.7, non-CM case, in terms of
periods and quasi-periods; Bost–Charles 2016, Conj. 2.12, as cited in the file, unchecked here).
*proved*: `invariants_subset_inter_smul` (13.37); *partial*: `fixed_inter_eq_invariants` (13.39),
`tate` with Lindemann as a hypothesis (13.38).

**Known today.** **Open.** André 2004, 7.5.2.3 (checked): the only case known beyond
$\mathbb{1}(-1)$ (transcendence of $\pi$, 7.5.1.3) is that of elliptic curves with complex
multiplication (Chudnovsky); linear relations between periods of $H^1$ are settled (Wüstholz); for
an elliptic curve without CM it is open (the four periods should be algebraically independent).
Under $B$, the conjecture ⟺ $\deg\mathrm{tr}\, k(\Omega_X) = \dim G_{\mathrm{mot}}(X)$ and the torsor
connected, and implies full faithfulness and semisimplicity of the de Rham–Betti realisation
(André 2004, 7.5.2.2, checked; the full-faithfulness statement is 7.1.7.4 i), and holds for $h^1$,
7.1.7.5). His Levi-point count in 18.45 was not found in the references read.

## X. Mixed motives over a base

**Statement.** An abelian category of mixed motives $\mathcal{M}^+(X)$ over every scheme with the
six operations, the Tate object, purity, weight and level filtrations, independence of $\ell$, and
the invariants built from them.

**Where.** 12.26–12.30 (12, pp. 22–29), 12.32–12.35 (pp. 30–36), 12.42 (p. 42), 12.43 (pp. 42–43,
motivic Euler characteristic), 12.45, 12.46 (pp. 44–47), 12.104 (pp. 139–140)
([ch. 3](chapter-3-category-of-motives.md)).

**Lean.** None.

**Known today.** No abelian category of mixed motives with these properties is known: **open**.
Triangulated categories with the six operations exist (Voevodsky, Ayoub, Cisinski–Déglise;
unchecked here; André 2004, Part II, table of contents checked). 12.35 is settled negatively
($\mathrm{Ext}^1(\mathbb{Q}(-1), \mathbb{Q}(0)) \simeq K^* \otimes \mathbb{Q}$, register). 12.43
holds in characteristic 0 for Chow motives (Gillet–Soulé 1996; Guillén–Navarro Aznar 2002;
unchecked here). The $\ell$-adic statements of 12.27 are theorems (SGA 4 XVIII; Gabber's absolute
purity; register).

## A. Absolute cohomology and arithmetic

**Statement.** Absolute (motivic) cohomology with $\ell$-adic comparison, duality of Artin–Verdier
type, and its arithmetic consequences: finiteness of $Ш(\ell)$, its Brauer form,
Birch–Swinnerton-Dyer, finiteness of the Brauer group.

**Where.** 12.58, 12.59 (12, pp. 59–63), 12.62 (pp. 66–68), 12.66, 12.67 (pp. 73–78), 12.69 (p. 79),
12.72 (p. 83) ([ch. 3](chapter-3-category-of-motives.md)).

**His implications.** Finiteness of $Ш(\ell)$ ⟺ the boxed finiteness over $\mathbb{F}_p$ ⟺ roughly a
Brauer surjectivity (12.66–12.67); « essentiellement équivalente » to BSD (12.69).

**Lean.** None.

**Known today.** **Open** in general (Beilinson's and the Tate–Beilinson conjectures, BSD, Artin's
finiteness of the Brauer group); the function-field case of 12.69 is in Tate's Bourbaki talk 306
(1966) (unchecked here); the étale Artin–Verdier duality is a theorem (register).

## Z. Integral motives and the motivic fundamental group

**Statement.** Motives with integral coefficients, with canonical points $\xi_\ell$, $\xi_p$,
$\xi_\infty$, $\xi_{\mathbb{Z}}$ of the fundamental pro-torsor, a discrete motivic fundamental group
$G_\xi(\mathbb{Z})$, and comparison and rigidity statements. Mostly **his expectations**
(« sans doute », « je pense », « à vérifier »), not named conjectures.

**Where.** 15.146, 15.147 (15, p. 190), 15.149, 15.150 (pp. 194–196), 15.151 (pp. 198–200), 15.152
(p. 202), 15.157 (p. 212), 15.159 (p. 216), 15.162 (p. 220), 15.164 (p. 222)
([ch. 6](chapter-6-arithmetic-theory.md)); 15.158 (p. 214) is under H1.

**Lean.** None.

**Known today.** No theory of integral motives exists; **open** in any framework. For the
realisations of a variety over $\mathbb{R}$ both « à vérifier » of 15.152 are theorems (Deligne,
« Valeurs de fonctions L et périodes d'intégrales », PSPM 33 part 2 (1979), 0.2–0.3, Prop. 1.4;
checked, register). The finiteness of classes in a genus used in 15.157 is Borel–Harish-Chandra
1962 (unchecked here). The $\ell$-adic comparison of 15.149 is today $p$-adic Hodge theory
(unchecked here).

## Q. Questions on tensor categories

**Statement.** His questions on polarisations of $\mathrm{Rep}(G)$, fibre functors, gerbes and
bialgebras, in the treatise of folder 10; not about motives.

**Where.** 10.21 (10, p. 12), 10.28 (p. 16), 10.39 (p. 30), 10.50 (p. 65), 10.99 (p. 107), 10.104
(p. 112), 10.119 (p. 124), 10.123 (p. 128), 10.124 (pp. 128–129), 10.126 (p. 129), 10.135 (p. 135),
10.156 (p. 154), 10.190 (p. 131) ([ch. 1](chapter-1-tensor-categories.md)).

**Lean.** 10.126: `stableFunctor_not_faithful` (a braided ⊗-functor that is not faithful, in
characteristic 2, on all representations of $\mathbb{Z}/2$), `fdStableFunctor_not_faithful` (the
same on the rigid `FDRep`).

**Known today.** As in the rows: 10.104 settled over a field (Saavedra Rivano 1972; Deligne–Milne
1982, 2.11); 10.119 and 10.124 settled in characteristic 0 (Deligne 1990, 2002) and false in
characteristic $p$ without more; 10.126 settled (exact ⇒ faithful, Deligne–Milne 1.19; exactness
can fail, Etingof–Ostrik 2018); 10.123 contradicted by his own p. 130; 10.135 false with « fini »;
10.21, 10.28 in the frame of Deligne–Milne 1982 § 4–5 (only the table of contents checked, chapter 1
divergence 6); 10.39, 10.96-type questions open. All unchecked here except where stated.

## V. Modular varieties

**Statement.** The modular varieties carrying algebraic structure over $\mathbb{Q}$ are the
$\mathcal{J}/\Gamma$ (13.13, his expectation); granting Tate and Hodge, a necessary condition for
algebraicity (13.15); the apparent contradiction of p. 18 (13.14, *not formalised*).

**Where.** 13.13 (13, pp. 16–18), 13.14 (p. 18), 13.15 (p. 19) ([ch. 4](chapter-4-motivic-galois-group.md)).

**Lean.** None.

**Known today.** His expectation is false in general: for non-classical $\mathcal{J}$ the
$\mathcal{J}/\Gamma$ are not algebraic (Griffiths–Robles–Toledo 2014, unchecked here); Shimura
varieties are the class that works (Deligne, « Travaux de Shimura », 1971; « Variétés de Shimura »,
1979; unchecked here except 1.1.15 of the latter, checked on Milne's translation for row 14.7). The
contradiction of 13.14 is resolved by Griffiths transversality (1968, register).

## Rows covered

Every row of status *conjecture* in the eight status tables, under its heading (155 rows); rows of
other statuses discussed above, in the last column (22 rows).

| Heading | Rows of status *conjecture* | Rows of other statuses |
|---|---|---|
| [M](#m-the-category-of-pure-motives) | 10.55, 10.80, 10.89, 10.118, 10.138, 12.1, 12.3, 12.4, 12.11, 12.13, 12.15, 12.16, 13.19, 13.20, 14.1, 14.2, 14.9, 15.1, 15.2, 15.68, 15.69, 15.70, 15.128, 15.130, 15.143, 18.1, 18.32 (27) | — |
| [S1](#s1-standard-conjecture-of-lefschetz-type) | 12.6 (1) | 14.47, 16.32, 16.38, 16.40, 16.41, 16.43, 16.44, 16.45, 16.47, 16.48, 16.49, 16.51 (12) |
| [S2](#s2-standard-conjecture-of-künneth-type) | 10.117, 12.31 (2) | 12.111 (1) |
| [S3](#s3-standard-conjecture-of-hodge-type) | 12.40, 12.73, 12.74, 12.115, 12.119 (5) | — |
| [S4](#s4-homological-and-numerical-equivalence) | — | — |
| [S5](#s5-semisimplicity-of-motives) | 12.110, 16.46 (2) | 12.107, 12.116 (2) |
| [L](#l-lefschetz-conjectures-for-chow-groups) | 14.28, 14.29, 14.30, 14.31, 14.32, 14.58, 14.68, 14.71, 14.73, 14.74, 14.75, 14.76, 14.77, 14.79, 14.80, 14.81, 14.84 (17) | — |
| [H1](#h1-hodge-conjecture) | 10.94, 10.96, 12.25, 13.21, 13.24, 13.29, 13.30, 13.31, 13.33, 13.35, 15.158, 18.21 (12) | 15.166, 18.25 (2) |
| [H2](#h2-generalised-hodge-conjecture) | 12.7, 12.41, 14.6, 15.153 (4) | — |
| [T1](#t1-tate-conjecture) | 12.14, 12.17, 12.18, 12.19, 12.50, 12.51, 12.52, 12.53, 12.55, 12.60, 12.61, 12.64, 12.77, 12.91, 13.10, 13.27, 13.34, 15.12, 15.144 (19) | 14.27, 14.57 (2) |
| [T2](#t2-motives-over-finite-fields) | 10.59, 10.60, 10.69, 15.3, 15.81, 15.84, 15.85 (7) | — |
| [G](#g-motivic-galois-groups-and-open-image) | 12.56, 12.57, 13.32, 18.35 (4) | — |
| [P](#p-period-conjecture) | 13.36, 13.41, 13.45, 18.5, 18.6, 18.7, 18.8, 18.9, 18.42, 18.45 (10) | 18.33 (1) |
| [X](#x-mixed-motives-over-a-base) | 12.26, 12.27, 12.28, 12.29, 12.30, 12.32, 12.33, 12.34, 12.35, 12.42, 12.43, 12.45, 12.46, 12.104 (14) | — |
| [A](#a-absolute-cohomology-and-arithmetic) | 12.58, 12.59, 12.62, 12.66, 12.67, 12.69, 12.72 (7) | — |
| [Z](#z-integral-motives-and-the-motivic-fundamental-group) | 15.146, 15.147, 15.149, 15.150, 15.151, 15.152, 15.157, 15.159, 15.162, 15.164 (10) | — |
| [Q](#q-questions-on-tensor-categories) | 10.21, 10.28, 10.39, 10.50, 10.99, 10.104, 10.119, 10.123, 10.124, 10.135, 10.156, 10.190 (12) | 10.126 (1) |
| [V](#v-modular-varieties) | 13.13, 13.15 (2) | 13.14 (1) |
| **Total** | **156** | **21** |

By folder: 10: 24; 11: 0; 12: 55; 13: 18; 14: 21; 15: 26; 16: 1; 18: 11 (the *conjecture* column
of the README's totals).

## References

Read for this page (*checked*), at the places cited above:

- A. Grothendieck, « Standard conjectures on algebraic cycles », in *Algebraic Geometry (Internat.
  Colloq., Tata Inst. Fund. Res., Bombay, 1968)*, Oxford Univ. Press, 1969, pp. 193–199: § 2
  ($C(X)$), § 3 ($A(X)$, $B(X)$; $B$ ⇒ $A$; $A(X \times X)$ ⇒ $B(X)$; stability; known cases;
  $B$ ⇒ $C$), § 4 ($Hdg(X)$, Remarks (1)–(4)).
- S. L. Kleiman, « Algebraic cycles and the Weil conjectures », in *Dix exposés sur la cohomologie
  des schémas*, North-Holland, 1968, pp. 359 ff.: introduction; 2.1–2.14; 2A11 (Lieberman); 3.1–3.16.
- U. Jannsen, « Motives, numerical equivalence, and semi-simplicity », Invent. Math. 107 (1992),
  447–452: Th. 1, Cor. 1, Cor. 2, Remarks 1–2.
- Y. André, *Une introduction aux motifs (motifs purs, motifs mixtes, périodes)*, Panoramas et
  Synthèses 17, SMF, 2004: table of contents; 5.1.1–5.1.1.4, 5.1.3, 5.2.1, 5.2.4–5.2.4.5,
  5.3.2.2–5.3.2.3, 5.4.1–5.4.2.3 and the « tableau synoptique » (p. 59); 7.1.7.4–7.1.7.5;
  7.2.1–7.2.2.1; 7.3.1–7.3.3.1; 7.5.1–7.5.3.

Checked by the register rows that cite them: P. Deligne, « Valeurs de fonctions L et périodes
d'intégrales », PSPM 33 part 2 (1979) (15.152); P. Deligne, « Variétés de Shimura », PSPM 33 (1979),
1.1.15, on Milne's translation (14.7); Deligne–Milne, LNM 900 (1982), table of contents of the 2022
revision only (10.21).

Taken from André 2004 at the place cited, primary not read here: Katz–Messing, Invent. Math. 23
(1974); Lieberman, Amer. J. Math. 90 (1968); Deligne, Weil I (1974) and Weil II (1980); Tate–Zarhin;
Faltings (1983); Spiess, Math. Ann. 314 (1999); Clozel (1999); Milne, Ann. of Math. 155 (2002);
Chudnovsky; Wüstholz (1984); Tate, PSPM 55 (1994).

Unchecked here (cited by the register rows, not read for this page): S. Kleiman, « The standard
conjectures », PSPM 55 (1994); Griffiths, Ann. of Math. 90 (1969); Clemens, Publ. Math. IHÉS 58
(1983); Mumford, J. Math. Kyoto Univ. 9 (1969); Bloch–Srinivas, Amer. J. Math. 105 (1983);
Grothendieck, Topology 8 (1969); Tate, Invent. Math. 2 (1966); Honda (1968); Milne, PSPM 55 (1994);
Bogomolov, C. R. Acad. Sci. 290 (1980); Serre's open image theorem; Bost–Charles (2016);
Griffiths–Robles–Toledo (2014); Gillet–Soulé (1996); Guillén–Navarro Aznar (2002); Saavedra Rivano
(1972); Deligne (1990, 2002); Etingof–Ostrik (2018); Borel–Harish-Chandra (1962); Tate, Sém.
Bourbaki 306 (1966).
