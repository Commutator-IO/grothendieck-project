# Review of chapter 4 (folder 13): motivic Galois group, Hodge group, periods

- Date: 20 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `a1d170a7869a6f7232a1f48aa767f970d5739477` (GrothendieckArchivesProofs origin/main);
  register at edition commit `47d133dc6909f4fecafee7f6782391485ef54ee0`
- Register: [chapter-4-motivic-galois-group.md](../chapter-4-motivic-galois-group.md)
- Sources read: our transcription `transcripts/13/batch-01.fr.tex` (pp. 3–19), `batch-02.fr.tex`
  (pp. 22–40), `batch-03.fr.tex` (pp. 41–51); Book II scans `13_scan005`, `006`, `014`, `015`,
  `017`, `019`, `020`, `023`–`025`, `027`–`031`, `034`, `035`, `048`, `049`, `051`, `052`
  (scan = page + 1, checked by the « archive sheet number » of each); the facsimile
  `archives/batches/13/batch-0N.pdf` looked at on pp. 4, 24, 28, 29, 48 and 50 to settle
  readings; the Lean files `Folder13.lean`, `Folder13Hodge.lean`, `Folder13Connections.lean`,
  `Folder13DoubleLattices.lean`, `Solution/Folder13.lean` (statements and docstrings read,
  nothing compiled or elaborated). Pp. 6–11 and 36–43 were read for the rows that depend on them,
  not line by line.

These are private notes and a carbon of a letter (1965). Many of the open points are his own
questions (« So I really do not know what to believe! », p. 18; « Jugendtraum ? », p. 43; « Ce
foncteur est-il pl. fidèle ?? », p. 47; the question 3°) on which p. 51 stops). The register
rightly treats them as questions, not as claims to refute.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 13.1 | *faithful* | |
| 13.2 | *faithful* | |
| 13.3 | *faithful with remarks* | `weight_iff`, `bidegree_iff` are statements on characters $\lambda^p\bar\lambda^q$; `star_iff_norm` is stronger than needed (every abstract homomorphism $\mathbb{C}^* \to \mathbb{C}^*$). The step from characters to « $V^n_{\mathbb{C}} = \bigoplus_{p+q=n} V^{p,q}$ for every $V$ » (decompose $V_{\mathbb{C}}$ under the torus) is by hand; *proved* is acceptable because the page's N.B. gives the characters in that form and $\mathbb{S}(\mathbb{R})$ is Zariski-dense. |
| 13.4 | *faithful with remarks* | `polarisation_parity` checked: `hC` is $C^2 = i(-1)$ from a), `hφC` is $\varepsilon(C) = \mathrm{Norme}(\sqrt{-1}) = 1$ from b), `hsymm` is the symmetry of $\varphi(x, Cy)$; positivity unused. `not_parity_of_pos` checked by hand ($\varphi(x,x) = x_0^2 + x_1^2$; $\varphi(e_1, e_0) = -1 \ne 1 = \varphi(e_0, e_1)$). On the facsimile (p. 4) « symétrique » is written above the line with a loop to « (définie », and the stroke at its foot looks like the underlining of « définie positive sur », not a deletion: Book II's « inserted » is the better reading (M2). The docstring of `not_parity_of_pos` (« our reading, where « symétrique » is struck ») should then say « a reading ». |
| 13.5 | *faithful* | Honest *partial*: `recover` needs every element of $K^*$ to be a square, so it does not apply to $\mathbb{R}$-points; the real-points statement is `hodgeEquiv`. The page speaks of group schemes ($\mu_2$-quotient), as the register says. |
| 13.6 | *faithful* | |
| 13.7 | *faithful* | |
| 13.8 | *faithful* | |
| 13.9 | *faithful with remarks* | « Variété de modules … holds only in the Hermitian case » overstates Griffiths–Robles–Toledo: they prove non-algebraicity for *non-classical* flag domains (not fibring holomorphically or antiholomorphically over a Hermitian symmetric domain). Same correction as 13.13 (M4). Cartan 1957 and Baily–Borel 1966 are right. |
| 13.10 | *faithful* | Tate's conjecture is the one he names; the fixed-part theorem (Deligne, Hodge II, 4.1.2) is the right reference for families of geometric origin. |
| 13.11 | *to correct* | p. 14. The answer « yes » and the count $\rho(C \times C) = 2 + 2g^2 = h^{1,1}$, $h^{0,2} = g^2$ are right (checked by hand), and Birkenhake–Lange § 11.5 is the right reference. But the register says $y^2 = x^6 + 1$ has elliptic quotients « by $x \mapsto -x$ and by $x \mapsto 1/x$, both with $j = 0$ ». The quotient by $(x, y) \mapsto (1/x, y/x^3)$ is $w^2 = s(s+2)(s^2-3)$ ($s = x + 1/x$), with $j = 54000$ (computed); it is isogenous to the $j = 0$ curve, so the conclusion $J(C) \sim E^2$, $E$ CM, stands. The two $j = 0$ quotients are by $(x, y) \mapsto (-x, \pm y)$: $y^2 = u^3 + 1$ and $w^2 = u^4 + u$ ($u = x^2$, $w = xy$). Also (M3): the Hodge group of the transcendental part of this $C \times C$ is commutative, the case his parenthesis « (except when $G$ is commut.) » excludes, so the example answers the literal question, not the test he wanted. |
| 13.12 | *faithful* | |
| 13.13 | *to correct* | pp. 16–18. (1) « for $\mathcal{J}$ not Hermitian symmetric the $\mathcal{J}/\Gamma$ are not algebraic (GRT 2014) »: the theorem is for non-classical flag domains, see 13.9. (2) « Their condition that $\mathfrak{g}$ carry only the types $(-1,1)$, $(0,0)$, $(1,-1)$ is the « geometric » condition on $G_{\mathbb{R}}$ he foresees »: the condition he gives as an example is « $G_{\mathbb{R}}$ has no compact factor » (both transcriptions, p. 16), which is closest to Deligne's axiom (« Variétés de Shimura », 2.1.1.3) that $G^{\mathrm{ad}}$ have no $\mathbb{Q}$-factor on which $h$ is trivial (given the other two axioms: no $\mathbb{Q}$-factor with compact real points; his is stronger, on $\mathbb{R}$-factors), not the type condition (2.1.1.1). (3) Book II reads the sentence as « The modular varieties I expect to carry algebraic structure over $\mathbb{Q}$ (and morally, $\mathbb{Z}$) », which fits the status *conjecture*; ours is garbled there. Name the conjecture as « his expectation that the $\mathcal{J}/\Gamma$ are algebraic over $\mathbb{Q}$ », false for non-classical $\mathcal{J}$ (M4). |
| 13.14 | *faithful with remarks* | Resolution checked by hand: $G(\mathbb{R})$ compact makes $C$ central in $G'^0$, so $\operatorname{ad} C = (-1)^p$ on $\mathfrak{g}^{p,-p}$ is trivial, $p$ is even and $\mathfrak{g}^{-1,1} = 0$; horizontal maps are constant. Give the reference in full: P. A. Griffiths, « Periods of integrals on algebraic manifolds, I, II », Amer. J. Math. 90 (1968). |
| 13.15 | *faithful* | |
| 13.16 | *faithful* | Borel, Ann. of Math. 72 (1960), and Borel–Harish-Chandra (1962) are right. |
| 13.17 | *faithful with remarks* | `curvature_eq`, `integrable_iff` match the page's identity with its signs ($\Theta_{0X}$ acting entrywise on $\mathfrak{g}_K$). The p. 23 N.B. (« si $k$ est fixé, $\omega_k$ est uniquement déterminé, si on est en car. 0 », and $\omega_k$ as a $k_0$-linear map $\check{\mathfrak{g}} \to \Omega^1_{k/k_0}$, Book II scan024) has no row; it could be added to 13.17 as *not formalised* (M6). |
| 13.18 | *faithful* | Checked against the page's hypotheses: $G = \mathrm{GL}_2$ connected (« en supposant $G$ connexe », Book II; ours garbled), $k_0 = \mathbb{Q}$ of characteristic 0, $\omega$ $K$-linear (`omegaEx_smul`) and integrable (`omegaEx_integrable`; by hand: both sides equal $[X,Y](t)(E + tF)$, $[\omega(X), \omega(Y)] = 0$). `not_lie_subalgebra` gives both minimality of $\operatorname{span}(E,F)$ and $H \notin \operatorname{span}(E,F)$. The N.B. is unstruck in both transcriptions and on the facsimile (p. 24, checked). If the page means a « $K$-algèbre de Lie » (Book II's doubt), $\operatorname{span}_K(E, F)$ fails too. The quotation « il suffirait que l'algèbre de Lie engendrée … » is Book II's only (ours is illegible there); the register should say so. |
| 13.19 | *faithful with remarks* | The margin N.B. of p. 27, « $Q$ est trivial, donc $G' \simeq G''$ », ends « canoniquement » in ours and « (pas canoniquement] » in Book II (scan028). Book II's is the correct mathematics ($Q$ is a torsor under a unipotent group in characteristic 0, hence trivial, but has no canonical point). Unrecorded in `review/transcriptions.md` and without a row (M6). |
| 13.20 | *to correct* | p. 28. « Condition 2) (« intrinsèque ») is not defined on the page » rests on our misreading. Book II reads « Ce dernier est motivique » (triple underlined), and the facsimile shows the same word; 2) then says that the Hodge module of 1) comes from a motive, which is exactly what the Hodge conjecture would give. Book II also reads « (condition ouverte) » in 1) (ours « annexe ») and « grâce à 1) » at the end of 3). Rewrite the row with Book II's reading and record it in `review/transcriptions.md` (M2). |
| 13.21 | *faithful with remarks* | On the facsimile (p. 29) the verb reads « doit être alors le sous-groupe », Book II's reading, so the page claims equality (motivic group $=$ Mumford–Tate group, the Hodge conjecture); and the insertion at the foot of p. 28, « si on admet la conjecture de Hodge », is underlined, not struck (ours strikes it). Both make the status *conjecture (Hodge)* firmer; the transcriptions row « Undecided » can be settled (M2). |
| 13.22 | *to correct* | p. 29. *Reading to check* is no longer needed: the facsimile shows the displayed condition as $\overline{T^{pq}} = T^{qp}$ (Book II), not $\bar\psi = \psi^{-1}$. The statement is then that condition 1) alone gives the unique splitting $\psi$ of the Hodge filtration whose bigrading satisfies Hodge symmetry, i.e. $T^{pq} = F^p \cap \bar F^q$ (Deligne, Hodge II, 1.2); status *not formalised* (classical). |
| 13.23 | *faithful with remarks* | Book II reads « une restriction intrinsèque » where ours has « arithmétique » (unrecorded). The doubt on the exponent is recorded. |
| 13.24 | *faithful* | Book II makes the use of the Hodge conjecture explicit (« en vertu de conj. de Hodge »), as the register says. |
| 13.25 | *faithful* | |
| 13.26 | *faithful with remarks* | `mem_smul_fixedPts_iff`, `inter_eq_invariants` checked by hand ($g^{-1}x$ is $A$-fixed iff $g\,\sigma(g)^{-1}x = x$ for all $\sigma$). The page's $H$ is the closed subgroup of $G$ over $k$ generated by the image of $R$; Lean's `groupH` is the abstract subgroup of $G(L)$ generated by the $g\,\sigma(g)^{-1}$, $\sigma \in \operatorname{Aut}(L/K)$. They have the same invariants on $V$ (a $k$-rational vector fixed by $r$ is fixed by every conjugate of $r$ and by the Zariski closure), but not on $V \otimes K$; worth one sentence in the row. Galois descent is a legitimate substitute when $L^{\operatorname{Aut}(L/K)} = K$ (e.g. $L = \mathbb{C}$, $K \subset \mathbb{C}$, characteristic 0), as the Lean docstring says. |
| 13.27 | *faithful with remarks* | Page attribute: the statement is on p. 36; p. 37 carries only a jotting (the register's own preface says so). Write « 36 », not « 36–37 ». |
| 13.28 | *faithful* | |
| 13.29 | *faithful* | |
| 13.30 | *faithful* | |
| 13.31 | *faithful* | |
| 13.32 | *faithful* | |
| 13.33 | *faithful with remarks* | The opening claim of p. 45, that $\xi^* : \mathrm{Mot}(S) \to \mathrm{Mot}(\mathbb{C})$ is faithful for $S$ connected, has no row; nor has the margin question whether 1) stays fully faithful without the filtration. Both could join 13.33 (M6). |
| 13.34 | *faithful* | Faltings (1983) for abelian varieties over number fields (and finitely generated fields, with Zarhin) is right. |
| 13.35 | *faithful* | |
| 13.36 | *faithful with remarks* | Period conjecture correctly named. A checkable reference would help: Y. André, *Une introduction aux motifs*, Panoramas et Synthèses 17 (2004), § 7.5 and ch. 23, states the full-faithfulness form. The margin « N.B. $G$ connexe » (both transcriptions) is not mentioned; it matters for the Borel remark of 13.39. |
| 13.37 | *faithful* | |
| 13.38 | *faithful with remarks* | `tate` carries `@[montpellier "13, 47"]` although its model (Betti line $\mathbb{Q}$, de Rham line $(2\pi i)^n\bar{\mathbb{Q}}$) is the edition's, as the register says; the attribute should go, or Divergence 1 should list it (M7). |
| 13.39 | *faithful with remarks* | The slip $(s, t) \mapsto s^{-1}t$ is on the facsimile (p. 48) and in both transcriptions; $t\,s^{-1}$ is forced by the derivation of p. 33 ($s\,y = t\,y = x$ gives $t s^{-1} x = x$; $s^{-1}t$ fixes $y = g^{-1}x$, a conjugate stabiliser). Lean's choice is right. Book II reads the bar over the first $V$ as struck (« $x \in V \cap g(\bar V)$ »), ours keeps $\bar V$; `fixed_inter_eq_invariants` follows ours, `inter_eq_invariants` with $B = V$ covers Book II's. The slip is in Divergence 3 but not in `errata.md` (M7). |
| 13.40 | *faithful with remarks* | Book II reads « disjonction » where ours has « disproportion », and gives the reason for « idiot ! »: after enlarging $k$ the $T_{DR}(M)$ contain $T_B(M)$, so the homomorphisms are those of the $T_B(M)$. Unrecorded. |
| 13.41 | *faithful* | |
| 13.42 | *faithful* | |
| 13.43 | *to correct* | p. 50, 1°. « Largely illegible in both transcriptions » is not accurate: Book II reads the paragraph whole and the facsimile confirms it. No converse for a) and b) together, even for $K = \mathbb{Q}$, when $G$ is not connected: for $G$ finite (effective motives of weight 0) a) is empty, so its converse holds iff $G = (e)$; the converse of b) holds iff the Galois extension $L$ with group $G$ is totally real (test $M = \mathbb{Q}[G]$, $T_{DR}(M) = L$); hence restrict to $G$ connected, e.g. $K = \bar{\mathbb{Q}}$, and use all embeddings. Status should leave *reading to check*: *not formalised* (Artin motives; checkable by hand) (M1). |
| 13.44 | *to correct* | p. 50, 2°. Book II and the facsimile read: the converse of a) is false, even over $\bar{\mathbb{Q}}$; take a motivic Galois group that is a *torus* of dimension $\ge 3$ (« tore », underlined), so that $G' = \operatorname{ad}(P)$; for a faithful representation of degree 0, $V'^{T} = T_{DR} \cap (T_{DR})^{00}_{\mathbb{C}}$ differs from $V'^{G'}$. The register's « motivic Galois group of dimension $\ge 3$ » drops « torus », and « partly illegible » is not accurate. Status *not formalised*, with the reading (M1). |
| 13.45 | *faithful* | Book II: « réciproque à b) si $K$ alg. clos », with all embeddings « du moins si $K \ne \bar{\mathbb{Q}}$ »; the register's summary fits. |

Counts: 24 faithful, 15 faithful with remarks, 6 to correct.

## Main comments

**M1 — Page 50 is legible.**
*Location:* 13.43, 13.44 (p. 50); status table; totals.
*Observation:* our transcription of p. 50 is mostly `\ill{}`, but Book II (scan051) reads it whole,
and the facsimile agrees on every word I checked (« tore », « tot. réelle », « $M = \mathbb{Q}[G]$,
qui donne $T_{DR}(M) = L$ »). The two rows are classified *reading to check* for a reason that does
not hold.
*Evidence:* checked by hand on the facsimile, `archives/batches/13/batch-03.pdf`, p. 50.
*Action:* rewrite 13.43 and 13.44 from Book II's reading; status *not formalised* for both (the
claims are correct: for Artin motives a) is empty; for a CM-type torus the $K$-group generated by
the Hodge cocharacters can be smaller than $G$). Add a p. 50 row to `review/transcriptions.md` and
recompute the totals (reading to check 3 → 0 or 1).

**M2 — Readings the facsimile settles.**
*Location:* 13.4 (p. 4), 13.20 (p. 28), 13.21 (pp. 28–29), 13.22 (p. 29); `review/transcriptions.md`.
*Observation:* in each case Book II's reading is what the page shows: p. 29 has
$\overline{T^{pq}} = T^{qp}$ (not $\bar\psi = \psi^{-1}$); p. 28, condition 2) reads « motivique »
(not « intrinsèque »), and « si on admet la conjecture de Hodge » is an underlined insertion, not
struck; p. 29 reads « doit être alors le sous-groupe »; on p. 4 « symétrique » looks inserted and
underlined rather than struck (less certain).
*Evidence:* facsimile, batch-01 p. 4, batch-02 pp. 28–29 (checked by hand at 300 dpi).
*Action:* settle the rows « 13, 29 (image) » and « 13, 29 (ψ) », add rows for p. 28 (condition 2),
« condition ouverte », the struck/unstruck insertion) and p. 4; update 13.20, 13.22 (status
*not formalised*, classical), 13.21. Our transcription needs a revision pass on these lines.

**M3 — The $C \times C$ example of 13.11.**
*Location:* 13.11 (p. 14).
*Observation:* the arithmetic is right but one quotient is misnamed: $y^2 = x^6 + 1$ modulo
$x \mapsto 1/x$ has $j = 54000$, not $0$; the $j = 0$ pair is $(x, y) \mapsto (-x, \pm y)$. More
important for the reading: the Hodge group of $H^2(C \times C)$, built from a CM elliptic curve, is
commutative, the case the letter puts aside (« except when $G$ is commut. »). The example shows that
the surfaces he asks for exist, not that a non-commutative compact Hodge group can be motivic.
*Evidence:* computation of $j$ from the four roots (checked by hand and numerically).
*Action:* fix the quotient; add one sentence on commutativity. The preceding question of p. 14
(compact, non-commutative Hodge group of a motive) is excluded from the count; either give it a row
(*not formalised*, open as far as I know) or say why it is not counted.

**M4 — Griffiths–Robles–Toledo and the Shimura conditions.**
*Location:* 13.9, 13.13.
*Observation:* GRT (« Quotients of non-classical flag domains are not algebraic », Algebraic
Geometry 1 (2014)) prove non-algebraicity for non-classical flag domains, i.e. not fibring
holomorphically or antiholomorphically over a Hermitian symmetric domain; not « for $\mathcal{J}$
not Hermitian symmetric », and they do not show that algebraicity « holds only in the Hermitian
case ». His « geometric condition » is « $G_{\mathbb{R}}$ has no compact factor » (both readings), not
Deligne's type condition.
*Evidence:* pp. 16 in both transcriptions; references by title.
*Action:* in 13.9 and 13.13 say « non-classical »; in 13.13 match his condition with Deligne's
axiom 2.1.1.3 (no $\mathbb{Q}$-factor of $G^{\mathrm{ad}}$ on which $h$ is trivial, i.e. with compact real
points given the other axioms; « Variétés de Shimura ») and keep the type condition as the
other axiom that singles out Shimura varieties.

**M5 — The refutation of 13.18 is sound.**
*Location:* 13.18 (p. 24); `Folder13Connections.lean`; errata row 13.18.
*Observation:* every hypothesis the page states holds for the witness ($G$ connected, characteristic
0, $\omega$ $K$-linear and integrable), and the N.B. is unstruck in both transcriptions and on the
facsimile. The reason (no 2-forms when $\operatorname{trdeg} K/k_0 = 1$) is the right one. His
corrected form (Lie algebra generated by $\mathfrak{u}$) is `lieSpan_le_commutant`.
*Evidence:* `not_lie_subalgebra`, `omegaEx_integrable`, `omegaEx_smul`, `mem_of_mem_spanK` (read);
facsimile batch-02 p. 4.
*Action:* only say that the quoted first half of the N.B. is Book II's reading.

**M6 — Statements without a row.**
*Location:* pp. 14, 23, 27, 45, 47.
*Observation:* p. 14, the first question of the letter (see M3); p. 23, the N.B. that $\omega$
descends to a unique $\omega_k$ for $k$ of finite type in characteristic 0, and its dual description;
p. 27, the margin N.B. « $Q$ est trivial, donc $G' \simeq G''$ » (« pas canoniquement » in Book II,
« canoniquement » in ours: Book II is right); p. 45, « $\xi^*$ … est fidèle » and the margin question
on dropping the filtration; p. 47, the margin « N.B. $G$ connexe ».
*Evidence:* the pages, both transcriptions.
*Action:* fold them into 13.11, 13.17, 13.19, 13.33, 13.36 as sub-items, or list them under
« pages without statements » with a reason.

**M7 — Lean attributes and the errata.**
*Location:* `Folder13.lean` (`tate`), `Folder13Connections.lean` (`not_lie_subalgebra`),
`Folder13Hodge.lean` (`not_parity_of_pos` docstring); `errata.md`.
*Observation:* `tate` carries « 13, 47 » although its statement is the edition's model;
`not_lie_subalgebra` carries « 13, 24 » although it is the negation of the page's claim (the same
practice was flagged in the chapter 7 review); the docstring of `not_parity_of_pos` relies on a
reading the facsimile does not support (M2). The p. 48 slip $s^{-1}t$ (13.39) is in Divergence 3 but
not in `errata.md`.
*Evidence:* the declarations as read on origin/main.
*Action:* list the two attributes in Divergence 1 (or drop them in a later GAP PR); add the p. 48 row
to `errata.md`.

**M8 — What the partial and proved statuses rest on.**
*Location:* 13.3, 13.5, 13.17, 13.26, 13.39.
*Observation:* each *partial* reason is accurate: points instead of group schemes (13.5), matrices
instead of the Tannakian identification (13.17), Galois descent on points and an abstract $H$
instead of faithfully flat descent and a closed $k$-subgroup (13.26, 13.39). 13.3 *proved* is
justified by Zariski density of $\mathbb{S}(\mathbb{R})$ and the page's own description of the
characters. Nothing in Lean overstates.
*Evidence:* the four Lean files read.
*Action:* in 13.26 add that `groupH` and the page's $H$ have the same invariants on $V$ (not on
$V \otimes K$).

## Answers

Answered on 20 December 2026 in the register (edition) and in GAP pull request #298 (merged), which
changes docstrings of `Folder13Hodge.lean` only; that file compiles with no error and no warning
under the library's options with `warningAsError`. Facsimile read for the answers on pp. 28 and 50.

- **13.11, M3 (to correct): fixed.** The `j = 0` quotients of $y^2 = x^6 + 1$ are now those by
  $(x, y) \mapsto (-x, \pm y)$, $y^2 = u^3 + 1$ and $w^2 = u^4 + u$; the quotient by
  $x \mapsto 1/x$ is given with $j = 54000$, isogenous to them. A sentence says the Hodge group of
  the transcendental part is commutative, the case his parenthesis puts aside, so the example
  answers the question as asked, not the test he wanted. The first question of p. 14 (compact,
  non-commutative Hodge group) is recorded within 13.11, *not formalised*, open as far as we know.
- **13.9, 13.13, M4 (to correct): fixed.** Both say « non-classical flag domains » (not fibring
  holomorphically or antiholomorphically over a Hermitian symmetric domain), with the reference
  Algebraic Geometry 1 (2014); 13.9 no longer says « only in the Hermitian case ». 13.13 names the
  conjecture as his expectation that the $\mathcal{J}/\Gamma$ are algebraic over $\mathbb{Q}$
  (Book II's reading of the sentence of p. 16, recorded in `review/transcriptions.md`), matches
  « $G_{\mathbb{R}}$ has no compact factor » with Deligne's axiom 2.1.1.3 (his condition being
  stronger, on $\mathbb{R}$-factors) and keeps the type condition 2.1.1.1 as the other axiom.
- **13.20, M2 (to correct): fixed.** Rewritten with Book II's reading: 2) « motivique », 1)
  « (condition ouverte) », 3) « grâce à 1) »; the sentence « not defined on the page » is gone.
  New row « 13, 28 (conditions 1)–3)) » in `review/transcriptions.md`.
- **13.21, M2: fixed.** « doit être alors le sous-groupe » (facsimile), so the page claims the
  equality; the insertion « si on admet la conjecture de Hodge » is underlined, not struck. The
  two transcription rows are settled for Book II, and a row for the insertion is added.
- **13.22, M2 (to correct): fixed.** $\overline{T^{pq}} = T^{qp}$ (facsimile); status *not
  formalised* (the unique Hodge-symmetric splitting $T^{pq} = F^p \cap \overline{F^q}$, Deligne,
  Hodge II, § 1.2). Not proved in Lean: Mathlib has no Hodge structures, and a linear-algebra model
  of the splitting is not short.
- **13.43, 13.44, M1 (to correct): fixed.** Both rewritten from Book II (scan 051), confirmed on
  the facsimile (« tore » underlined, « tot. réelle », « [Cas des motifs effectifs de poids 0] »,
  $T_{DR}(M) = L$); status *not formalised*. One correction to the review's summary: what the
  test $M = \mathbb{Q}[G]$ shows is that b) holds on the whole of $T_{DR}(M) = L$ iff $L$ is
  totally real (an $x \in L$ is real iff fixed by every conjugate of complex conjugation), so for
  $G \ne (e)$ and $L$ totally real neither condition cuts anything; the converse of b) does not
  hold in that case. 13.44 now says « a torus of dimension $\ge 3$ » and why the claim holds
  ($\dim T \le 2$). Not proved in Lean (Artin motives and tori are not in Mathlib; a model with
  $L = \mathbb{Q}(\sqrt 2)$ would only restate the hand check). Row « 13, 50 » added to
  `review/transcriptions.md`.
- **13.4, M2, M7: fixed.** The register records that the facsimile leans to Book II (« symétrique »
  inserted); the docstring of `not_parity_of_pos` now says « under a reading where « symétrique »
  is struck; the facsimile leans to its being inserted » and the module's *Readings* section
  records the facsimile (#298).
- **13.18, M5: fixed.** 13.18 says the quoted first half of the N.B. is Book II's reading alone,
  ours being illegible there, and that the N.B. is unstruck on the facsimile.
- **13.26, 13.39, M8: fixed.** 13.26 says `groupH` and the page's closed subgroup $H$ have the same
  invariants on $V$, not on $V \otimes K$. 13.39 records the bar over the first $V$ (struck in
  Book II) and which Lean statement covers each reading; new row « 13, 48 (first line) ».
- **13.14: fixed.** Griffiths, « Periods of integrals on algebraic manifolds, I, II », Amer. J.
  Math. 90 (1968).
- **13.36: fixed.** André, *Une introduction aux motifs*, Panoramas et Synthèses 17 (2004), § 7.5
  and ch. 23; the margin « N.B. $G$ connexe » of p. 47 is recorded there.
- **13.27: fixed.** Page « 36 » in the heading and the table.
- **M7, attributes: replied, kept.** In this repository a counterexample to a page's claim, or a
  model of it, carries that page (`reciproque_trois_un_fausse` « 16, 12 », the refutations of
  folders 11 and 101), so `not_lie_subalgebra` « 13, 24 » and `tate` « 13, 47 » keep theirs;
  Divergence 1 now lists both and says the model of `tate` is the edition's.
- **M7, errata: fixed.** New row 13.39 (p. 48, $s^{-1}t$ for $t\,s^{-1}$) in `errata.md`.
- **M6: fixed**, as sub-items, not counted separately: p. 14 first question (13.11); p. 23 N.B.,
  $\omega_k$ unique in characteristic 0 (13.17, true: $\Omega^1_{k/k_0} \otimes_k K \to
  \Omega^1_{K/k_0}$ is injective for $K/k$ separable); p. 27 margin, $G' \simeq G''$ « pas
  canoniquement » (13.19, Book II's is right); p. 45, $\xi^*$ faithful and the margin question on
  dropping the filtration (13.33, the latter a relative form of the period conjecture); p. 47
  margin « $G$ connexe » (13.36).
- **Transcription rows: added** for p. 16, p. 23, p. 27 (« canoniquement »), p. 28 (conditions and
  the insertion), p. 29 (« arithmétique » / « intrinsèque »), p. 45 (margin), p. 48 (bar over $V$;
  « disproportion » / « disjonction », with Book II's reason for « idiot ! », now also in 13.40)
  and p. 50; the p. 4 row records the facsimile.
- **Totals.** Folder 13: 45 statements (proved 3, corrected 1, partial 6, not formalised 17,
  conjecture 18, reading to check 0).
