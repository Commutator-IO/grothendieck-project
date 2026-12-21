# Review of chapter 5 (folder 14): algebraic cycles and Albanese equivalence

- Date: 21 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `56b85415d8f44c0cedf4eda9a04a30025b3d189f` (GrothendieckArchivesProofs origin/main);
  register at edition commit `4bf87d3b87bb916efdffa1761704f132bd790545`
- Register: [chapter-5-algebraic-cycles.md](../chapter-5-algebraic-cycles.md)
- Sources read: our transcription `transcripts/14/batch-01.fr.tex` to `batch-07.fr.tex` (every
  page, pp. 2–131); Book II scans `14_scan003`, `005`, `009`, `015`, `041`, `042`, `065`, `089`,
  `108`, `118` (scan = page + 1, checked by the `\mspage` of each); the facsimile
  `archives/batches/14/` looked at on pp. 2 (the box), 14, 41, 64, 88, 107 and 117; the Lean files
  `Folder14Effectivity.lean`, `Folder14Cycles.lean`, `Folder14Exterior.lean`, `Folder14Cones.lean`,
  `Folder14AlbaneseProduct.lean` (statements and proofs read, nothing compiled or elaborated).

These are private working notes, 1965 to about 1971, and many open points are his own question
marks: « (?!) » or a circled « ??? » on the axiom of p. 2, « condition automatiquement satisfaite ? »
(p. 8), « dém. pas faite » (p. 37), « à vérifier » (p. 27), « Attention aux signes » (p. 61), the
« ( ? ) » of his checks on pp. 114–115. The register treats these as questions, which is right. The
one assertion it refutes, « bij exc. p » on p. 107, carries no question mark. On the facsimile it is
underlined and not struck.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 14.1 | *faithful with remarks* | Book II reads the cone as « contenant $0$, $\varepsilon$, stable pr multiplication ». Ours has a struck « $E$ » there and no $\varepsilon$. The row should say the cone contains the class of $\Lambda(-1)$ (Book II). |
| 14.2 | *faithful with remarks* | Facsimile checked. The circled mark after « de poids $i$ … » is three question marks, as in Book II. Ours renders it « (?!) ». The last two lines of the box open « En tous cas » (Book II), not « En fait » (ours). « motifs effectifs de poids … tels que $G^\circ$ opère » can be read; the final word (Book II « trivial$^t$ ») cannot be confirmed at the facsimile's resolution. *Conjecture* stays, and the « not false » verdict of step 8 is right: he questions the axiom himself. |
| 14.3 | *faithful with remarks* | The Lean is sound (`exists_twist_mem_Pl` with $n = \sum \lvert i(\chi)\rvert$; `isEffectivityStructure_iInter` for finite families). Book II reads the sentence on intersections as satisfying the axioms « sauf peut être au dernier sur la graduation », that is, except perhaps positivity of the grading. Ours has illegible words there. `IsEffectivityStructure` omits that axiom, so Lean is consistent with Book II. The row should record the restriction. $E(-n)$ (Book II) is right; the facsimile was not needed. |
| 14.4 | *faithful* | |
| 14.5 | *faithful with remarks* | (a) `eff_cone_eff` is the formal half of a Galois connection ($S \subseteq \mathrm{eff}(\mathrm{cone}\,S)$, $C \subseteq \mathrm{cone}(\mathrm{eff}\,C)$). As a condition on cones, the saturation he leaves open is $C = \mathrm{cone}(\mathrm{eff}\,C)$, and Lean does not characterise it. His parenthesis « (condition automatiquement satisfaite ?) » can be answered no, by hand. For $C = \{2i'\}$, $\mathrm{cone}(\mathrm{eff}\,C)$ contains $i'$. A non-closed rational cone is not saturated either: its saturation adds the boundary rays. Saturated means the lattice points of a closed convex cone. (b) The margin « $\varepsilon$ intérieur au cône polaire » restates « strictement » in convex geometry: $\varepsilon > 0$ on $C \setminus 0$ iff $\varepsilon$ lies in the interior of $C^\circ$, for a closed cone. Lean proves something adjacent: twist axiom ⟺ strict positivity (`exists_twist_mem_eff`, `pos_of_exists_twist_mem_eff`). Lean has no polar cones here. The row's « the margin is right: … the twist axiom holds iff … » should say that Lean proves the link between « strictement » and the twist axiom, while the margin's polar reformulation is a standard fact, not formalised. |
| 14.6 | *faithful* | |
| 14.7 | *faithful with remarks* | Mathematically right: for a polarisable Hodge structure whose Mumford–Tate group is a torus, $T_{\mathbb{R}}$ modulo the weight is compact. The Deligne section could not be checked offline and stays « to check ». A reference stated directly for tori (CM Hodge structures) would serve better. |
| 14.8 | *faithful* | Checked against p. 14. `finiteType_K` needs $\pi$ finite and $M$ finitely generated, as on the page. Faithfulness of the action, which the page also states, is not needed. *Proved* is right. |
| 14.9 | *to correct* | p. 14, last paragraph. Book II reads « prouvons qu'il n'y en a qu'un nb fini. On ne peut pas simplifier dans cette question $\mathbb{Q}$ pr $\mathbb{R}$, car si $T$ est de dim $\ge 3$, la notion de finitude correspondante est Fausse ». The facsimile agrees: the double-underlined « ne … pas » and the struck « Alors » are visible. So « fausse » concerns the real analogue (passing from $\mathbb{Q}$ to $\mathbb{R}$). His programme is to prove finiteness over $\mathbb{Q}$ for tori, which is the axiom of p. 2 in the torus case. The row says that finiteness itself is « fausse » for $\dim T \ge 3$, which inverts the sense. Also Book II has « structure d'effectivité motivique » where ours has « intrinsèque », and the facsimile supports « motivique ». Rewrite the row from Book II's reading and recheck the modern reading's claim against it. The status can stay *reading to check* or become *conjecture* (finiteness over $\mathbb{Q}$ to be proved). Update `review/transcriptions.md`. |
| 14.10 | *faithful with remarks* | `theta0_sq` matches the page's expansion exactly ($\Delta^2 + 0 + 0 - 2 - 2 + 2$). `thetaMatrix` shows the six numbers are consistent. *Proved* covers the bilinear arithmetic and the trivial `sign_flip`; $z^2 = i'_*(\Theta^2 c')$ and $p_*(\Theta^2) = p'_*(\Theta_0^2) \times 1_P$ are not stated even as hypotheses. The row's parenthesis says this; it could say it in so many words. |
| 14.11 | *faithful* | |
| 14.12 | *faithful* | |
| 14.13 | *faithful* | Specialising `albSum_extProd` to $z' = (a')$ gives $(S_T(\mathfrak{t}), \deg\mathfrak{t} \cdot a'(a'))$. This is $S_T(\mathfrak{t})$ because $\mathfrak{t}$ has degree $0$ (1.1 (i)), as on the page. |
| 14.14 | *faithful* | |
| 14.15 | *faithful* | |
| 14.16 | *faithful* | |
| 14.17 | *faithful* | |
| 14.18 | *faithful* | |
| 14.19 | *faithful* | |
| 14.20 | *faithful* | |
| 14.21 | *faithful* | |
| 14.22 | *faithful* | Checked against p. 33. `hdiv` is exactly Cor. 2.3 (« pour tout entier $n > 0$ … $n$-divisible »), `hPP` is Th. 1.6, and the symmetric case follows by commutativity. The page gives no proof, as the row says. |
| 14.23 | *faithful* | |
| 14.24 | *faithful* | |
| 14.25 | *faithful* | |
| 14.26 | *faithful* | |
| 14.27 | *faithful with remarks* | Facsimile p. 41: the words after « Alors on a » read « pour tt $i$ » (Book II), not « peut-être ». The final exponent is consistent with $\mathfrak{g}$, the letter of hypothesis a). The disagreement can be settled for Book II. The statement is then Tate's argument and is true: for an ordinary $E$, Tate classes in $\bigwedge^{2i}$ lie in $\bigwedge^i V_1 \otimes \bigwedge^i V_2$, which is generated by $V_1 \otimes V_2 \subset \bigwedge^2$; the supersingular case is all of $\bigwedge^{2i}$. The page writes the eigenvalues $\varepsilon q^{-1/2}$; the row writes $q^{1/2}$. |
| 14.28 | *faithful* | |
| 14.29 | *faithful* | |
| 14.30 | *faithful with remarks* | « Known in characteristic 0 by Hodge theory » holds for the homological reformulation. The letter states B on $C^m$ modulo algebraic equivalence $\otimes \mathbb{Q}$, with the form definite. In that form it would make every numerically trivial primitive class $\tau$-trivial, which is not known. The row should separate the two forms, as 14.28 does for A. |
| 14.31 | *faithful with remarks* | The letter's « Généralisation de A » (p. 45; ours gives it as a summary) has no row. It says that, for a correspondence, a class in $C^{i+r}(X')$ lies in the image of $C^i(X)$ iff its cohomology class lies in the image. It is a conjectural statement and could join this row. |
| 14.32 | *faithful* | |
| 14.33 | *faithful* | |
| 14.34 | *faithful* | |
| 14.35 | *faithful* | |
| 14.36 | *faithful* | |
| 14.37 | *faithful* | |
| 14.38 | *faithful* | |
| 14.39 | *faithful* | |
| 14.40 | *faithful* | |
| 14.41 | *faithful* | |
| 14.42 | *faithful* | |
| 14.43 | *faithful* | |
| 14.44 | *faithful* | |
| 14.45 | *faithful* | |
| 14.46 | *faithful with remarks* | Facsimile p. 64. One horizontal stroke runs through « et ( il suffit … » and touches the interlinear « Pour que de plus $H^{2n-1}(X,\mathbb{Z}_\ell)$ soit sans torsion ». The reading cannot be settled. Both readings give a true statement, since $H^1(Y,\mathbb{Z}_\ell)$ is torsion-free: bijectivity onto $H^{2n-1}$ ⟺ bijectivity onto $H^{2n-1}/\mathrm{tors}$ plus torsion-free. The main equivalence (isogeny of degree prime to $\ell$ ⟺ the composite bijective) is true through p. 72. The row could say the open reading does not affect the truth of the corollary. |
| 14.47 | *faithful* | |
| 14.48 | *faithful* | |
| 14.49 | *faithful* | |
| 14.50 | *faithful* | |
| 14.51 | *faithful* | |
| 14.52 | *faithful* | |
| 14.53 | *faithful* | |
| 14.54 | *faithful with remarks* | `det_eq_zero_iff_not_injective` is stated for an endomorphism $V \to V$. The page has $u : A' \to A$ between two spaces of the same dimension (equivalent after a choice of bases). `card_quotient_range_eq_natAbs_det` is the equal-rank case. The N.B. of p. 82 sits in the case $n \le n'$ (p. 80: $d$ is the degree of $A \to B$, $B$ the image), where « contenu » means the index in the saturation. His two $\mathbb{Z}_\ell$ there are circled. Over $\mathbb{Z}_\ell$ the « contenu » is $d$ up to a unit, its $\ell$-part. The row says so for the index; it should also say Lean covers only equal rank. |
| 14.55 | *faithful* | |
| 14.56 | *faithful* | |
| 14.57 | *faithful with remarks* | Book II reads « Prouver que pour qu'une classe de … soit algébrique », a criterion broken off. The row does not mention this reading. On the facsimile the line ends at the foot of the leaf with « … (1) sont algébriques »; the words after « Prouver que » remain uncertain. *Reading to check* stays. Give Book II's reading in the row and in `review/transcriptions.md`. |
| 14.58 | *faithful with remarks* | The vertical order $A_{\mathrm{lin}} \to A_{\mathrm{alb}} \to A_{\mathrm{pic}} \to A_{\mathrm{alg}} \to A_\tau \to A_{\mathrm{num}}$ matches the page (« flèches toutes surjectives ») and Prop. 1.2 (i), (v). `CycleTable` encodes it as $\mathrm{alb} \le \mathrm{pic} \le \mathrm{alg}$, and the two saturation fields are true of $\mathbb{Q}_\ell$-homological and numerical equivalence. Three remarks. (1) The prose of 14.58 has no **Lean:** line, although the status table lists six names. (2) The status settles the « ? » arrows but not the brace « Groupe fini ? » (is the kernel of $A_{\mathrm{alg}} \to A_\tau$, the torsion by `mem_tauIdeal_iff_torsion`, finite?), nor « V.A. ? », nor « $A_{\mathrm{alb}} \simeq A_{\mathrm{pic}}$ ? »; say what is known or that they are open. (3) Pic-equivalence is not defined in the folder; the row could say so. |
| 14.59 | *faithful* | |
| 14.60 | *faithful* | |
| 14.61 | *to correct* | p. 93, margin. The row's reason for « not false », that the margin does not say the conditions suffice, does not hold. The margin is headed « Critère numérique », and the N.B. above it says « le critère implique le critère d'amplitude de A. Weil »; a criterion is a sufficient condition. Two readings remain. (a) Quantified over every integral subscheme, as b''), c'') are: it is the Nakai–Moishezon criterion, true. (b) For $X$ alone ($D \cdot C > 0$ for curves, $D^d > 0$): false for $d \ge 3$. A hand counterexample: $S$ Mumford's ruled surface with $N$ positive on curves and $N^2 = 0$ (Hartshorne, LNM 156, I.10.6), $A$ very ample on $S$, $X = \mathbb{P}(\mathcal{O}_S \oplus A)$, $\xi = \mathcal{O}(1)$, $D = \pi^*N + \xi$. Then $D \cdot C > 0$ for every curve, $D^3 = 3N\cdot A + A^2 > 0$, and $D^2 \cdot S_0 = N^2 = 0$ on the section with $\xi|_{S_0}$ trivial, so $D$ is not ample. Rewrite the row with both readings. *Not formalised* can stay, since (a) is the natural reading of a margin next to b''); do not justify it by « sufficiency is not asserted ». |
| 14.62 | *faithful* | |
| 14.63 | *faithful* | `polar_posCone`, `polar_subset_posCone` checked by hand. `posConeInt` is the page's own « $x^2 > 0$, $x\cdot a \ge 0$ », and the polar matches $P^\circ$. |
| 14.64 | *faithful* | |
| 14.65 | *faithful* | |
| 14.66 | *faithful* | |
| 14.67 | *faithful* | |
| 14.68 | *faithful* | |
| 14.69 | *faithful* | |
| 14.70 | *faithful* | |
| 14.71 | *faithful* | |
| 14.72 | *faithful with remarks* | Checked. Facsimile p. 107: « $\Rightarrow \mathcal{A}^1(X) \to \mathcal{A}^1(Y)$ bij exc. $p$ » is written as an implication, « bij exc. » underlined, not struck. His own table (p. 106, $N = 4$, $i = 1$) gives only « inj. » ($i \le (N-2)/2$), and $i = 1$ is a critical case there. `injective_of_four` is a correct four lemma (exactness at $\mathcal{A}$ on $X$, $J' \to \mathcal{A}'$ injective). The node satisfies the page's setting: $A = k[[x,y,z,w]]$ is strictly local, $f = xy - zw \in \mathfrak{m}$, $X$ and $Y$ are regular (isolated singularity), $N = 4$. $\mathrm{Pic}(X) = \mathrm{Cl}(A) = 0$ and $\mathrm{Pic}(Y) = \mathrm{Cl}(A/f)$, so $J^1 = 0$ on both sides, $N^1(X) = 0$ maps injectively, and $0 \to \mathrm{Pic}(Y)$ is not onto. Two remarks. (a) Hartshorne Ex. II.6.5 is for the affine cone $k[x,y,z,w]/(xy - zw)$ and gives $\mathrm{Cl} = \mathbb{Z}$. The page needs the complete local ring, so add a reference for $\mathrm{Cl}(k[[x,y,z,w]]/(xy-zw)) = \mathbb{Z}$, the classical computation for the completion. Exactness, not just non-vanishing, is what makes $J^1(Y) = 0$. Mori's injectivity of $\mathrm{Cl}$ into the completion gives only $\mathbb{Z} \subseteq \mathrm{Cl}$. (b) `bijective_not_forced` carries `@[montpellier "14, 107"]`, though it is a counter-statement and not a statement of the page. The statement of the page is the refuted implication, and the corrected one (`injective_of_four`) has no attribute. |
| 14.73 | *faithful* | |
| 14.74 | *to correct* | p. 110. The status note ends « the parts on 0-cycles fail over $\mathbb{C}$ by Mumford 1969 ». Part (1), restriction to $Y$, contains no 0-cycle case that fails. Codimension $i \le (n-2)/2$ never reaches 0-cycles of $Y$. The only 0-cycle instance is $n = 2$, $2i = n$: $\mathrm{Pic}^\tau(X) \to \mathrm{Pic}^\tau(Y)$ injective, which holds and which he checks « ok » on p. 114. The 0-cycle failures belong to (2) (14.75, already noted there) and (2') (14.77). Delete the clause here. The rest of the row (the quadric in $\mathbb{P}^3$, SGA 2 exp. XII) is right. |
| 14.75 | *faithful* | |
| 14.76 | *faithful* | |
| 14.77 | *faithful with remarks* | (2') for 0-cycles ($n = 2$, $i = 0$: $\mathcal{A}^r_0(U) = 0$) fails over $\mathbb{C}$ when $p_g(X) > 0$: $\mathrm{CH}_0(X)$ is then not supported on a curve (Mumford 1969; S. Bloch, V. Srinivas, Amer. J. Math. 105, 1983). His own check on p. 114 makes it conditional (« O.K. si équivalence numérique = équiv. d'Albanese »). The row could add this. |
| 14.78 | *to correct* | p. 113. The row says Gabber's affine Lefschetz theorem gives « the sharper bound $\dim A - 1$ ». That bound is false. For $A = k[[t]]$, $k$ separably closed, $f = t$: $U = \operatorname{Spec} k((t))$ has $\mathrm{cd}_\ell = 1 = \dim A$. The affine Lefschetz theorem (conjectured in SGA 4 exp. XIX, proved by Gabber; Astérisque 363–364, exp. XV) gives $\mathrm{cd}_\ell(U) \le \dim A$ for $A$ strictly henselian quasi-excellent and $U$ affine open. That is the page's bound exactly. Rewrite: Th. 4 is Gabber's theorem (for a separably closed residue field; $\ell$ prime to the characteristic), with the same bound, and his proof is unfinished. Keep « reference to check » for the statement number. |
| 14.79 | *faithful* | |
| 14.80 | *faithful* | |
| 14.81 | *faithful with remarks* | Facsimile p. 117: both lines end with a short word. Its last letter is a tall stroke, read « nul » as in Book II, not « une ». With « est nul » the consequence agrees with Th. 1.6 and with 1°) of p. 125, and the disagreement can be settled. The row could then drop *reading to check* for *conjecture* (consequences of the false hypotheses 1), 2)). |
| 14.82 | *faithful* | |
| 14.83 | *faithful* | |
| 14.84 | *faithful* | Agreed with step 8: the double arrows (both transcriptions) compare the statements; he does not assert them. |
| 14.85 | *faithful* | `extProd_mem_iff` checked by hand: 2°) ⟺ 3°) for any subgroup, with empty $X$ or $Y$ handled. Degree-0 0-cycles of a connected variety are its algebraically trivial ones, so the Lean hypothesis « degree 0 » is the page's $\mathcal{A}_0(X)^a$. |
| 14.86 | *faithful* | |

Counts: 86 rows: 66 *faithful*, 16 *faithful with remarks* (14.1, 14.2, 14.3, 14.5, 14.7,
14.10, 14.27, 14.30, 14.31, 14.46, 14.54, 14.57, 14.58, 14.72, 14.77, 14.81), 4 *to correct*
(14.9, 14.61, 14.74, 14.78). No labelled statement is missing. One conjectural sentence of the
letter, the « Généralisation de A » of p. 45, has no row (see 14.31).

## Main comments

**M1.** Location: p. 14, 14.9. Observation: Book II and the facsimile agree: « On ne peut pas
simplifier … $\mathbb{Q}$ pr $\mathbb{R}$, car … Fausse ». The falsity concerns the real analogue,
and he sets out to prove finiteness over $\mathbb{Q}$. The register reports that finiteness itself
is false. Evidence: facsimile p. 14 (lower third), Book II `14_scan015`. Action: rewrite 14.9 and
the transcription note; recheck the modern reading's paragraph on p. 14; consider linking 14.9 to
14.2 (the torus case of the axiom).

**M2.** Location: p. 113, 14.78. Observation: the bound « $\dim A - 1$ » attributed to Gabber is
false ($k[[t]]$, $f = t$). The affine Lefschetz theorem gives $\mathrm{cd}\,U \le \dim A$, the bound
of Th. 4 itself. Evidence: checked by hand ($\mathrm{cd}_\ell\, k((t)) = 1$). Action: correct 14.78
and say that Th. 4 is Gabber's theorem with the same bound.

**M3.** Location: p. 93, 14.61 (former suspect). Observation: « not asserted » is not a fair
account of a margin headed « Critère numérique ». The verdict depends on the scope. Over every
integral subscheme it is Nakai–Moishezon (true); for $X$ alone it fails in dimension 3 (the
$\mathbb{P}^1$-bundle over Mumford's surface). Evidence: checked by hand (computation in the
14.61 line). Action: give both readings in 14.61 and in Divergence 2 of the register. Of the
three former suspect rows, 14.2 (p. 2) and 14.84 (p. 125) are rightly declared not false.

**M4.** Location: p. 107, 14.72. Observation: the refutation is right. The implication is
asserted, unstruck and underlined; his own p. 106 table gives only injectivity; the node $xy = zw$
satisfies every hypothesis of the local setting; $\mathrm{Pic}(X) = 0$, $\mathrm{Pic}(Y) =
\mathbb{Z}$. The cited exercise is for the affine cone; the page is about the complete local ring.
Evidence: `injective_of_four`, `bijective_not_forced` read; the node checked by hand. Action: add a
reference for the class group of the completed node; reconsider the page attribute on
`bijective_not_forced` (a counter-statement) in the next GAP pass.

**M5.** Location: pp. 41, 117, 64, 88 (14.27, 14.81, 14.46, 14.57). Observation: the facsimile
settles two of the five *reading to check* rows for Book II: « pour tt $i$ » on p. 41, « est nul »
on p. 117. On p. 64 the reading stays open, but both readings make the corollary true. On p. 88
the start of the question stays open, and the row omits Book II's « pour qu'une classe … soit
algébrique ». Evidence: facsimile and Book II `14_scan042`, `118`, `065`, `089`. Action: update the
rows and `review/transcriptions.md`; 14.27 and 14.81 can leave *reading to check*.

**M6.** Location: p. 8, 14.5. Observation: the saturation reading is honest (« our choice »), but
`eff_cone_eff` holds for any family and does not express a condition on cones. His question
« automatiquement satisfaite ? » has answer no: saturated cones are the lattice points of closed
convex cones. The margin « $\varepsilon$ intérieur au cône polaire » is the polar form of
« strictement », and Lean proves the link of « strictement » with the twist axiom, not the polar
statement. Evidence: `eff_cone_eff`, `exists_twist_mem_eff`, `pos_of_exists_twist_mem_eff` read;
the examples by hand. Action: reword the last sentences of 14.5 and Divergence 6.

**M7.** Location: p. 2, 14.2. Observation: the end of the box taken from Book II is confirmed on the
facsimile as far as « En tous cas … motifs effectifs de poids … tels que $G^\circ$ opère ». The
last word is not legible at the facsimile's resolution, and the circled mark is « ??? ». Evidence:
facsimile p. 2 (no crop committed). Action: none for the register beyond quoting « En tous cas »;
correct ours (« En fait », « (?!) ») in `review/transcriptions.md`.

**M8.** Location: p. 110, 14.74; p. 112, 14.77; p. 44, 14.30. Observation: three status notes put a
statement of what is known in the wrong place, or leave one out. The 0-cycle failure is attached to
(1), where no 0-cycle case fails; it belongs to (2) and (2'). Conjecture B is called known in
characteristic 0, which holds only for its homological form, not for the letter's form modulo
algebraic equivalence. Evidence: checked by hand. Action: fix 14.74 (to correct); add to 14.77 and
14.30 (remarks).

**M9.** Location: register, 14.58 and § 1. Observation: the order of the equivalences
($\mathrm{lin} \to \mathrm{alb} \to \mathrm{pic} \to \mathrm{alg} \to \tau \to \mathrm{num}$)
matches p. 91 and Prop. 1.2 (v), and so does `CycleTable`. The 14.58 prose lacks its **Lean:**
line, and the braces « Groupe fini ? », « V.A. ? » and « $A_{\mathrm{alb}} \simeq A_{\mathrm{pic}}$ ? »
get no answer. Evidence: `CycleTable`, `mem_tauIdeal_iff_torsion` read. Action: add the Lean line;
say for each brace whether it is settled or open.

**M10.** Location: proved rows 14.8, 14.10, 14.22. Observation: all three match the page. 14.8 and
14.22 are proved as stated, with Th. 1.6 and Cor. 2.3 as the hypotheses the page itself uses.
14.10 proves the intersection arithmetic. The geometric steps (projection formula, normal bundle,
$p_*$) are neither proved nor stated as hypotheses. Evidence: `finiteType_K`,
`mul_eq_zero_of_mem_tauIdeal`, `theta0_sq`, `theta0_sq_model`. Action: none required; optionally
say so in 14.10.

Page attributes: every `@[montpellier]` in the five files names a page that carries the statement.
Two exceptions: `bijective_not_forced` (M4), and the p. 25 lemma attributed to p. 29 in
`Folder14AlbaneseProduct`, already recorded in Divergence 1. `python3 scripts/check_register.py
--gap /home/user/grothendieckarchivesproofs` prints OK.

## Answers

Answered on 21 December 2026 in the register (edition) and in GAP pull request #302 (merged),
which adds `Folder14.Effectivity.cone_eff_ne_even` and changes docstrings of
`Folder14Effectivity.lean`; that file compiles with no error and no warning under the library's
options with `warningAsError` (axioms: propext, Quot.sound). No declaration was renamed or
removed. Facsimile read for the answers on pp. 2, 14, 41, 88 and 117 (no crop committed).

- **14.9, M1 (to correct): fixed.** Rewritten from Book II, confirmed on the facsimile: he sets
  out to prove finiteness over $\mathbb{Q}$ (« prouvons qu'il n'y en a qu'un nb fini »), the
  torus case of the axiom of p. 2 (linked to 14.2); « Fausse » concerns the real analogue (one
  cannot replace $\mathbb{Q}$ by $\mathbb{R}$ when $\dim T \ge 3$), which the reading's own
  analysis confirms (over $\mathbb{R}$ only $i_1$, $\bar i_1$, spanning at most a plane).
  « motivique » for « intrinsèque ». Status *conjecture* (finiteness over $\mathbb{Q}$ to be
  proved; true under the Mumford–Tate condition). New row « 14, 14 (14.9, last paragraph) » and
  the « motivique » row updated in `review/transcriptions.md`. The modernised reading's paragraph
  on p. 14 still follows the former reading; it is flagged in 14.9, not edited.
- **14.61, M3 (to correct): fixed.** Both readings: over every integral subscheme,
  Nakai–Moishezon (true; Nakai 1963, Moishezon 1964, Kleiman 1966, Lazarsfeld Thm. 1.2.23); for
  $X$ alone false for $d \ge 3$, with the hand counterexample $X = \mathbb{P}(\mathcal{O}_S \oplus
  A)$ over Mumford's surface, $D = \pi^*N + \mathcal{O}(1)$ (Hartshorne, LNM 156, I.10). *Not
  formalised* kept, justified by the first reading being the natural one, not by « sufficiency
  not asserted ». Divergence 2 and the errata row rewritten.
- **14.74, M8 (to correct): fixed.** The 0-cycle clause is gone; the row says part (1) has no
  failing 0-cycle case ($n = 2$, $2i = n$ holds, his « ok » of p. 114). The errata row now names
  14.75, 14.77, 14.79.
- **14.78, M2 (to correct): fixed.** The « sharper bound $\dim A - 1$ » is gone (false: $k[[t]]$,
  $f = t$). Th. 4 is Gabber's affine Lefschetz theorem with the same bound; statement number
  checked: Astérisque 363–364, exp. XV (Pilloni–Stroh), Th. 1.1.2 and its Cor. 1.2.4 ($X$ strictly
  local quasi-excellent of dimension $d$, $U$ affine open: $H^q(U, \mathbb{Z}/n) = 0$ for $q > d$).
- **14.72, M4: fixed, attribute kept.** References for $\mathrm{Cl}(k[[x,y,z,w]]/(xy - zw)) =
  \mathbb{Z}$ added (Samuel's Tata lectures, Fossum's book, SGA 2 exp. XI), marked unchecked; the
  row says Hartshorne Ex. II.6.5 covers only the affine cone, Mori's injectivity gives
  $\mathbb{Z} \subseteq \mathrm{Cl}$, and equality is what gives $J^1(Y) = 0$. Replied on the
  attribute: `bijective_not_forced` keeps `@[montpellier "14, 107"]`, by the repository's
  convention that a counterexample carries the page whose claim it answers (as
  `reciproque_trois_un_fausse` « 16, 12 », `not_lie_subalgebra` « 13, 24 »).
- **14.5, M6: fixed.** The row says `eff_cone_eff` holds for every family (the formal half of a
  Galois connection); his « automatiquement satisfaite ? » has answer no, now in Lean
  (`cone_eff_ne_even`: the even multiples of a cocharacter, a cone whose saturation contains the
  cocharacter); saturated cones are the lattice points of closed convex cones (by hand, not
  formalised: a Lean proof would need rational polyhedral geometry, not short). Lean proves
  « strictement » ⟺ twist axiom, not the polar-cone margin, which is named as a standard fact not
  formalised. Divergence 6 and the GAP docstrings say the same.
- **14.27, 14.81, M5: fixed.** Both settled for Book II on the facsimile: « pour tt $i$ » and
  $\mathfrak{g}$ (14.27, now *not formalised*: true, Tate's argument, with the ordinary and
  supersingular cases); « est nul » (14.81, now *conjecture*: consequences of the false
  hypotheses 1), 2)). Transcription rows updated.
- **14.46, M5: fixed.** The row records that the facsimile leaves the reading open and that both
  readings give a true corollary; *reading to check* stays.
- **14.57, M5: fixed.** Book II's « pour qu'une classe … soit algébrique » given in the row and in a
  new transcription row; the facsimile is compatible with its start; *reading to check* stays.
- **14.2, M7: fixed.** The row and the transcription row record the facsimile: « ??? », « En tous
  cas … motifs effectifs de poids … tels que $G^\circ$ opère », last word not legible.
- **14.58, M9: fixed.** **Lean:** line added. The braces: « Groupe fini ? » true for divisors
  (torsion of NS finite), not settled here in higher codimension; « V.A. ? » true for divisors
  ($\mathrm{Pic}^0$), for codimension 2 (Murre's algebraic representative, LNM 1124) and over
  $\mathbb{C}$ for Abel–Jacobi equivalence, otherwise dependent on the definition; « $A_{\mathrm{alb}}
  \simeq A_{\mathrm{pic}}$ ? »: Pic-equivalence is not defined in the folder, both are linear
  equivalence for divisors, otherwise open as far as checked.
- **14.10, M10: fixed.** The status says *proved* covers the intersection arithmetic only; the
  geometric steps are neither proved nor stated as hypotheses. Status kept (the arithmetic is the
  whole of what the page computes; the geometric steps are his inputs).
- **14.30, M8: fixed.** The letter's form (modulo algebraic equivalence) and the homological form
  are separated; « known in characteristic 0 » only for the latter.
- **14.77, M8: fixed.** (2') for 0-cycles fails when $p_g > 0$ (Mumford 1969; Bloch–Srinivas,
  Amer. J. Math. 105, 1983); his p. 114 check is conditional.
- **14.7: fixed.** Deligne, Variétés de Shimura, PSPM 33 (1979), 1.1.15 (recalling « La conjecture
  de Weil pour les surfaces K3 », 2.8), checked on Milne's English translation; the torus case
  is stated.
- **14.54, p. 82: fixed.** Lean covers equal rank only; « contenu » is the index in the
  saturation for $n \le n'$. The general case is not proved in Lean (not short).
- **14.31, p. 45: fixed.** The « Généralisation de A » joins 14.31 (counted within it): false for
  algebraic equivalence (zero correspondence, Griffiths' cycle), its homological form a
  consequence of the standard conjectures (outline, unchecked); new errata row.
- **14.1, 14.3: fixed.** The cone contains $\varepsilon$ (Book II); intersections satisfy the axioms
  « sauf peut être » the positivity of the grading (Book II), which `IsEffectivityStructure`
  omits. Two transcription rows added.
- **Totals.** Folder 14: 86 statements (proved 3, corrected 0, refuted 0, partial 10, not
  formalised 50, conjecture 21, reading to check 2).
