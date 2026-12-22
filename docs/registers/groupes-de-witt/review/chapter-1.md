# Review of chapter 1 (folder 133): Witt groups, finite $G$-sets, go, formal groups

- Date: 22 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `8f1f0d742bcdff916733e2c55af820e94eeeacd3` (GrothendieckArchivesProofs origin/main);
  register at edition commit `828e9d439a5c9d19bc5b7f8d17d9cf9e4e9a3ac5`
- Register: [chapter-1-folder-133.md](../chapter-1-folder-133.md), with [errata.md](../errata.md) and
  [transcriptions.md](transcriptions.md)
- Sources read: our transcription `transcripts/133/batch-01.fr.tex`, `batch-02.fr.tex`,
  `batch-03.fr.tex`, every page from 1 to 53; the second transcription, Book II scans
  `133_scan002`–`029` (pp. 1–28) and Book I scans `133_scan035`–`054` (pp. 34–53), scan = page + 1
  (checked again on pp. 18, 20, 24, 28, 35, 36, 50, 53 by their page marks); the facsimile
  `archives/batches/133/` looked at on pp. 20, 28, 36 and 37 (nothing cropped into the edition);
  the Lean files `Grothendieck/LinearAlgebra/Folder133Witt.lean`,
  `Grothendieck/Combinatorics/Folder133FiniteSets.lean`, `Grothendieck/Combinatorics/Folder133Go.lean`,
  `Grothendieck/GroupTheory/Folder133Groups.lean`, `Grothendieck/GroupTheory/Folder133.lean` (these
  are all the `@[montpellier "133, …"]` declarations on origin/main; statements read, nothing
  compiled). The Mathlib names `HomologicalComplex.monoidalCategory`, `CategoryTheory.coyoneda_full`
  and `coyoneda_faithful` exist in the pinned Mathlib.
- `python3 scripts/check_register.py --gap <detached worktree of GAP origin/main>`: OK.

These are private working notes, mostly scratch. Several of the open points are his own questions
(« j'ignore si », p. 5; « il n'est pas clair », p. 6; « passerait-elle au quotient ? », p. 7;
« s'agit-il d'une somme directe ? », p. 27; « Question », pp. 28 and 35; « Que dire sinon ? »,
p. 48; « (annulé ?) », pp. 50–51) and the register rightly counts them as questions, not as claims
to refute. Pages 18, 22, 37–39 are sheets of formulas with no sentence; a « false » verdict there
rests on a boxed formula, which the register says.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 133.1 | *faithful* | |
| 133.2 | *faithful with remarks* | Nothing is asserted on the page (the pentagon is drawn, no equality written). Counting it *proved* (Mathlib) is generous; *not formalised (nothing asserted)* would be as honest. Mac Lane 1963 rightly marked unchecked. |
| 133.3 | *faithful* | His « ? » under $y(y+\alpha)$ is on both transcriptions. |
| 133.4 | *faithful* | |
| 133.5 | *faithful* | `sw_identity` checked: $(1+y)(1+y+\alpha) - 1 - \alpha - y(y+\alpha) = 2y$. |
| 133.6 | *faithful* | |
| 133.7 | *faithful* | |
| 133.8 | *faithful* | `even_finrank_of_two_eq_zero`: polar form injective over a field with $2 = 0$, i.e. « la forme bil. ass. est non dégénérée » (p. 5, both transcriptions). On a local ring with $2$ not a unit the residue field has $2 = 0$, so the reduction the register describes is the right one; *partial* is honest. |
| 133.9 | *faithful* | |
| 133.10 | *faithful* | Book II also has the last argument $\lambda^{i-1}$ and reads the second argument as a struck $\lambda^2 x$. References rightly marked unchecked. |
| 133.11 | *faithful* | |
| 133.12 | *faithful* | |
| 133.13 | *faithful* | `nonempty_isometryEquiv_dualProd_of_invertible_two` checked: any module, `Invertible 2`, polar form bijective; with $\beta = b/2$ the map $g$ of `lagMap` is $-\tfrac12\,\mathrm{id}$, so the two Lagrangians are the diagonal and the antidiagonal, his argument. More general than the page (no finiteness); *partial* only for the topos. |
| 133.14 | *faithful* | `nonempty_isometryEquiv_dualProd_of_projective` needs only `Module.Projective` (no finiteness, no condition on $2$), stronger than the affine case of the page. The second transcription's « (Lazard\|Laborde) » is recorded. |
| 133.15 | *faithful* | The remark that the base of $B_{O(n)}$ must have $2$ non-invertible (else 133.13 applies on any topos) is right. |
| 133.16 | *faithful* | |
| 133.17 | *faithful* | |
| 133.18 | *faithful* | « $\alpha(K(S))$ » is in both transcriptions. |
| 133.19 | *faithful* | Checked by hand: $\lambda^2 H(\mathcal{O}_S)$ has rank $1$, odd, so is not in the ideal of hyperbolic classes. |
| 133.20 | *faithful* | Book II reads « On dispose alors » for « On définit alors »; no effect. |
| 133.21 | *faithful* | |
| 133.22 | *faithful with remarks* | Verdict checked. The degree-2 coefficient of $\sigma_{-t}\lambda_t$ is $\sigma^2 - E^2 + \lambda^2$; for $G = \mathbb{Z}/2$ on itself $E \times E$ is two free orbits while $\mathrm{Sym}^2 E \sqcup \mathfrak{P}_2 E$ has fixed points; `no_equivariant_sq_eq_sym2_add_pow2` states exactly the non-existence of an equivariant bijection, and in $k_0(G)$ equal classes mean isomorphic $G$-sets (unique orbit decomposition), so the fixed-point argument is not even needed. The $G$-set setting: p. 18 has only « $G$ $E$ » and a sketch of $E$ over $X$ with $G$, then « $G$ groupe » opens p. 19; if $E$ is read instead as a finite object over a topos $X$ with $G$ acting, the same counterexample ($X = B_{\mathbb{Z}/2}$) applies, so the verdict does not depend on that choice. Say in the row that the page is a scratch sheet without a sentence (M5). |
| 133.23 | *faithful with remarks* | As 133.22. The line « $\sigma^i(E) = Q_i(\lambda^j(E))$ » just above is not numbered; with the $Q_i$ of the box it fails at $i = 2$ exactly as here, and $\sigma^2 = \lambda^2 + E$ (133.24) shows a different $Q_2$ works. Mention it under this row (M4). |
| 133.24 | *faithful* | `sym2EquivSumPow2_map`: natural for injections, hence equivariant for any action by bijections. |
| 133.25 | *faithful with remarks* | `no_equivariant_two_pow2_add_eq_sq` checked ($\mathfrak{P}_2(G)$ is one fixed point, two copies give two). Same remark on the scratch page as 133.22. |
| 133.26 | *faithful* | |
| 133.27 | *faithful with remarks* | If $\mathcal{E}(G)$ is the Burnside ring, injectivity into $R_{\mathbb{Q}}$, $R_{\mathbb{Z}}$ or $R_{\mathbb{C}}$ fails alike for non-cyclic $G$ (the kernels agree), so the doubtful index ($\mathbb{Q}$ in ours, $\mathbb{C}$ in Book II) does not matter; only the meaning of $\mathcal{E}(G)$ does. Book II also reads the middle term as $R_{\mathbb{Z}}(G)$ where ours has a struck $\mathbb{Z}$ under $R(G)$. *Reading to check* is right. |
| 133.28 | *faithful* | |
| 133.29 | *faithful* | |
| 133.30 | *faithful* | |
| 133.31 | *faithful with remarks* | `embSumEquiv_comp` shows only that the index $H$ is unchanged by injections $E \hookrightarrow E'$, $F \hookrightarrow F'$; the compatibility with $\mathfrak{S}_n$ (which permutes the $H$, « st. par $\mathfrak{S}_n$ ») is not stated. That is part of the missing step, and *partial* covers it; the row could say so. |
| 133.32 | *faithful* | |
| 133.33 | *faithful with remarks* | Book II reads $q_H(\mathrm{cl}_n E) = \mathrm{cl}_0(H\backslash E)$, the orbits, which the row calls the meaningful reading (invariants give $0$ for $H = \mathfrak{S}_n$, $n \geqslant 2$, since $\mathfrak{S}_n$ fixes no injection). The facsimile shows $H$ written into the $E$, not decisive. The row and `review/transcriptions.md` should record Book II's reading; *reading to check* stays (M3). |
| 133.34 | *faithful* | Book II reads « on [a] donc encore » for « évidemment »; no effect. |
| 133.35 | *faithful* | |
| 133.36 | *faithful* | |
| 133.37 | *faithful with remarks* | Book II reads « para-topos » for our doubtful « prétopos »; record it (M3). The status stays. |
| 133.38 | *faithful* | `CategoryTheory.coyoneda_full`, `coyoneda_faithful` exist; restriction to finite-set-valued functors is a full subcategory. |
| 133.39 | *faithful with remarks* | `embedding_connected` is correct but nearly tautological (take $\iota = f$); it captures « connected » because `hP` is an « iff », i.e. both the sub-functor and its complement are stable. « Non vides » and the naturality of `kerFibreEquiv` are not stated; both are evident. |
| 133.40 | *faithful with remarks* | Verdict checked: $H_N = \coprod_Q h_{N/Q}$ contains $h_{\{1\}}$ exactly once (one partition with one block), so $2h_{\{1\}}$ is a summand of no $H_N$; facsimile reading confirmed by both transcriptions (« de foncteurs » / « des foncteurs »). A second failure of the clause « pour $I$ de cardinal assez grand »: $h_\emptyset$ (the point) is a summand of $H_N$ only for $N = \emptyset$. The corrected form (summands of finite sums of $H_I$, no size condition) is right, the converse included (a complemented sub-functor of a sum of connected objects is a sub-sum). |
| 133.41 | *faithful* | |
| 133.42 | *faithful* | |
| 133.43 | *faithful* | Book II ends the margin with « (à g.) »; no effect. |
| 133.44 | *faithful* | `IsEventuallyBijective` matches (α); the three two-out-of-three cases and the pullback are checked. |
| 133.45 | *faithful with remarks* | `not_injective_fold` proves only that the fold is not injective; that the fold is natural and that $E \mapsto E \sqcup E$ is in $\Omega$ is by hand (evident). |
| 133.46 | *faithful* | Formula checked for $n = 2$: $\tau^2(\xi) = \lambda^2\xi\,\rho_1^2 + (\xi^2 - 2\lambda^2\xi)\,\rho_2$, true for a line. |
| 133.47 | *faithful* | |
| 133.48 | *faithful with remarks* | The Corollary reads coefficients off the formula of 133.46, which holds whatever 133.49 says; the « over $\mathbb{Q}$ » restriction is needed only for the coefficients to be unique. |
| 133.49 | *faithful with remarks* | Verdict checked: over $\mathbb{F}_2$ the regular representation of $\mathfrak{S}_2$ has two trivial composition factors, so $\rho_1^2 = 2\rho_2$ in $K$ with exact sequences. The refutation depends on $K$ being that group: p. 6 distinguishes $K_s$ and $K$, and pp. 27–28 write $K$, so the reading is defensible; with $K_s$ (split) the regular representation is indecomposable and this relation does not hold. Say this in the row. His « sans doute » hedges the NB (said in §5). |
| 133.50 | *to correct* | p. 28. The row and the errata say the sum is indexed « $i \in \mathbf{Z}$ », a slip for $i \geqslant 0$. On the facsimile the « $\mathbf{Z}$ » is an insertion above « polynômes », with its caret: the polynomial ring « sur $\mathbf{Z}$ » generated by the $\rho_i$, as Book II reads it; the sum $\sum R_k(\mathfrak{S}_\bullet)$ carries no « $i \in \mathbf{Z}$ ». Remove the slip from the row and from `errata.md`, add p. 28 to `review/transcriptions.md`, and correct our transcription (M1). The verdict *conjecture* and the answers are unaffected. |
| 133.51 | *faithful* | `go_score` checked; no hypothesis added. |
| 133.52 | *faithful* | `go_score_slip` witness checked ($\nu = 2$, $D = 3$: $7 \ne 1$); by hand, $\nu^2 - D = 2(P' + T') + \varepsilon$, so the page's $\nu^2 - D'$ is a slip of sign in an intermediate line; the next boxed lines are right. |
| 133.53 | *faithful* | |
| 133.54 | *faithful* | |
| 133.55 | *faithful* | |
| 133.56 | *faithful* | `blackLast_iff` is a statement about alternation only; the register says the model is the reading's. |
| 133.57 | *faithful* | |
| 133.58 | *faithful* | |
| 133.59 | *faithful* | |
| 133.60 | *faithful* | |
| 133.61 | *faithful* | |
| 133.62 | *faithful with remarks* | Book II's $(G_{\mathrm{ab}})/\mathrm{Im}\,Z(G) = \Pi_0$ agrees with the « Solution » ($G/D(G)$ modulo the image of $Z(G)$ is $G/Z(G)D(G) = \Pi_0$); ours, $G_{0s}$, does not fit it. Worth saying when the reading is decided. |
| 133.63 | *faithful* | |
| 133.64 | *faithful* | |
| 133.65 | *faithful* | `commutator_prod_inf_left` covers both readings of $T$. |
| 133.66 | *faithful* | |
| 133.67 | *faithful* | |
| 133.68 | *faithful with remarks* | Verdict checked: the bracket ($L_0 = G/Z(G)$, $D_0 = G/D(G)$) and the horizontal arrows $L_1 \to L_0$, $D_1 \to D_0$ with kernel $\Pi_1$ cannot both stand (`solution_labels_refuted`); `solution_seq_centre`, `solution_seq_derived` are right. The evidence for correcting the labels rather than the arrows should be spelled out, and one piece of counter-evidence added (M2): the arcs of p. 36 support the swap only through the convention of p. 45 (an arc from a subgroup to $G$ labelled by the quotient), and our transcription of p. 36 reads, unflagged, « comme $D_0 \simeq G/(G, G)$ », which is the bracket's $D_0$; Book II leaves it undecided and the facsimile is cut at the edge. |
| 133.69 | *faithful* | |
| 133.70 | *faithful with remarks* | « $L' = G/\Pi_1$ (with the swap of 133.68) »: the fibre product $G/Z \times_{\Pi_0} G/D$ is symmetric in the two factors, so no swap is needed. The margin NB beside it, « $\mathrm{Im}\,\delta \simeq \hat H$, $H$ grp. alg. canonique mod. is. étale » (both transcriptions), is a claim not entered (M4). |
| 133.71 | *faithful with remarks* | `injective_Psi_iff` gives « injective iff $N' = \mathrm{Cent}\,G$ »; « the kernel is the image of $Z(G)$ » is not stated as such in Lean. *Partial* covers it. |
| 133.72 | *faithful* | |
| 133.73 | *faithful* | |
| 133.74 | *faithful with remarks* | Book II reads « voire fini » (« or even finite ») where ours has « voir fin »; the facsimile is not decisive. The note « no « fin » takes it up » rests on our reading only; record the divergence and qualify the note (M3). |
| 133.75 | *faithful* | |
| 133.76 | *faithful* | |
| 133.77 | *faithful* | `central_ext_of_sup_eq_top` assumes $G = Z \cdot L$, which the page derives from $Z \to A$ onto; the register says so. |
| 133.78 | *faithful* | |
| 133.79 | *faithful* | The $\mathrm{Pic}^0$ remark checked by hand (only the multiplicative part with free character group is affected: for $\mathfrak{z}$ finite the $n$-torsion of $\mathrm{Pic}$ and $\mathrm{Pic}^0$ agree, $\mathrm{NS}$ being torsion-free). Reference still to be checked. |
| 133.80 | *faithful* | |
| 133.81 | *faithful with remarks* | $t$ for $t^\vee$: the page says the data amount to $(t, \Gamma)$ « par dualité », and a linear map from $t$ or from $t^\vee$ is the same datum after a choice of basis; only the canonical form needs $t^\vee$. The errata entry could say « non-canonical » rather than list an error. |
| 133.82 | *faithful* | |
| 133.83 | *faithful* | |
| 133.84 | *faithful* | |
| 133.85 | *faithful* | |
| 133.86 | *faithful* | |
| 133.87 | *faithful* | |
| 133.88 | *faithful* | `le_center_iff_conj_trivial` uses the conjugation action of $G$, not of $M'$; equivalent here. |
| 133.89 | *faithful* | |
| 133.90 | *faithful* | `zbar` checked against $[\mathrm{Cent}(K)/(N'/\pi_1)] \cap \mathrm{Ker}\,\Theta$. |
| 133.91 | *faithful* | |
| 133.92 | *faithful* | |
| 133.93 | *faithful* | |
| 133.94 | *faithful* | |
| 133.95 | *faithful* | Checked by hand: $\Psi_0$ injective iff $N \cap \mathrm{Cent}\,G \subset N'$ iff $N' = H \cap \mathrm{Cent}\,G$; « $N' = \mathrm{Cent}(H)$ » implies it, and $G = \mathfrak{S}_3$, $N = \mathfrak{A}_3$, $N' = 1$ shows the converse fails. Book II strikes « peut se faire … $\Psi_0$ soit injective » and keeps the rest, as the register says. Not calling it false is right. |
| 133.96 | *faithful* | |
| 133.97 | *faithful with remarks* | `eq_commutator_iff_lam_surjective` proves the « iff »; the isomorphism $N/DG \simeq \mathcal{D}/\lambda_G(\pi_0 \otimes \pi_0)$ itself is not stated (true: the image of $\lambda_G$ is $DG/[G, N]$). *Proved* is acceptable for the boxed conclusion; the row could say the isomorphism is by hand. |
| 133.98 | *faithful* | |
| 133.99 | *faithful* | Checked by hand that « $\lambda_0$ surjectif » is equivalent to $N = DG \cdot \pi_1$, i.e. $N/\pi_1 = DK$; the register's *partial* is honest. |
| 133.100 | *faithful* | |

Counts: 79 *faithful*, 20 *faithful with remarks*, 1 *to correct* (133.50).

## Main comments

**M1 — The « $i \in \mathbf{Z}$ » of p. 28 is not on the page.**
*Location:* 133.50 (row and status-table note), `errata.md` row 133.50, our transcription p. 28.
*Observation:* the « $\mathbf{Z}$ » sits above « polynômes » with an insertion mark: he wrote the polynomial
ring « sur $\mathbf{Z}$ » generated by the $\rho_i$. Book II reads exactly that. The register
lists as his slip what is our misreading.
*Evidence:* checked by hand on the facsimile, `archives/batches/133/batch-02.pdf`, p. 28; Book II
`133_scan029`.
*Action:* delete the slip from 133.50 and from `errata.md`; add a p. 28 row to
`review/transcriptions.md` (ours « $i \in \mathbf{Z}$ » under the sum, Book II « sur $\mathbf{Z}$ »
inserted, kept: Book II, facsimile); correct `transcripts/133/batch-02.fr.tex` (the index and the
note under it).

**M2 — The « Solution » of p. 35: state the evidence both ways.**
*Location:* 133.68, 133.70, §5 item 5, `errata.md` row 133.68, `review/transcriptions.md` row 133, 35.
*Observation:* that the bracket and the diagram of p. 35 are inconsistent is certain and in Lean.
Which one to change is a choice. For swapping the labels: $\theta : D_0 \to \mathrm{Aut}\,D_1$ and
« $D_1^{D_0} = \Pi_1 $ » need $D_0 = G/Z(G)$ acting on $D(G)$; the arcs of p. 36, read with the
convention of p. 45 (an arc from $N$ to $G$ marked $M' = G/N$), give $D_0 = G/L_1$ and
$L_0 = G/D_1$; p. 37 boxes « $\mathrm{Cent}(G/\mathbf{Z})$ unipotent », the « Cent $D_0$ » of p. 36
with $D_0 = G/Z$. Against: our p. 36 reads « comme $D_0 \simeq G/(G, G)$ » without a doubt flag,
which is the bracket's $D_0$. On the facsimile the word is at the right edge and reads « $G$…$/(G$ »;
Book II leaves it undecided (« $G…|C…$ »).
*Evidence:* `solution_labels_refuted`, `solution_seq_centre`, `solution_seq_derived`; facsimile
p. 36 viewed; Book I `133_scan036`, `133_scan037`.
*Action:* in 133.68 name the arc convention of p. 45 and add the p. 36 phrase as the one reading
against; flag it `\uncertain` in our transcription and add it to `review/transcriptions.md`. In 133.70
drop « with the swap of 133.68 ». The verdict *corrected* stands.

**M3 — Divergences of Book II not yet in `review/transcriptions.md`.**
*Location:* pp. 20 (133.33), 23 (133.37), 37 (133.74).
*Observation:* p. 20, Book II reads $\mathrm{cl}_0(H\backslash E)$ (orbits), the reading the row
itself prefers on mathematical grounds; p. 23, « para-topos » for our doubtful « prétopos »; p. 37,
« voire fini » for our « voir fin », which removes the basis of the note on 133.74.
*Evidence:* Book II `133_scan021`, `133_scan024`, Book I `133_scan038`; facsimile pp. 20 and 37
viewed (neither decisive).
*Action:* add the three rows; in 133.33 cite Book II's reading; in 133.74 replace « no « fin » takes
it up » by the two readings. Statuses unchanged.

**M4 — Two claims not entered.**
*Location:* p. 35 margin, p. 18.
*Observation:* (a) the NB in the margin of p. 35, $\mathrm{Im}\,\delta \simeq \hat H$ with $H$ an
algebraic group canonical up to étale isogeny, is a claim in both transcriptions; (b) p. 18,
« $\sigma^i(E) = Q_i(\lambda^j(E), 1 \leqslant j \leqslant i)$ », the universal-polynomial claim
drawn from the box.
*Evidence:* checked by hand in both transcriptions.
*Action:* (a) a new row *not formalised* (formal groups), or a sentence in 133.70 saying why it is
not counted; (b) a sentence in 133.23 (with the $Q_i$ of the box it fails at $i = 2$; with
$Q_2 = S_1 + S_2$ it holds). Neither changes a verdict.

**M5 — The refutations of p. 18 rest on a scratch sheet.**
*Location:* 133.22, 133.23, 133.25, §5 item 1.
*Observation:* the verdicts are right and do not depend on whether $E$ is a $G$-set or a finite
object over a topos with $G$ acting (same counterexample on $B_{\mathbb{Z}/2}$). But p. 18 has no
sentence, and p. 19 starts again with $k(G \times \mathfrak{S}_n)$, as if he had seen that the
$\mathfrak{S}_n$-action must be kept. The register says « true for cardinalities, which is what the
page checks »; it could add that the sheet is a computation under trial, so that a reader does not
take « refuted » for a published error.
*Evidence:* `no_equivariant_sq_eq_sym2_add_pow2`, `no_equivariant_two_pow2_add_eq_sq`; checked by
hand.
*Action:* one sentence in 133.22 and §5 item 1.

**M6 — Minor wording.**
*Location:* 133.2, 133.49, 133.81, 133.97.
*Observation:* 133.2 asserts nothing on the page; 133.49 depends on $K$ (with exact sequences)
against $K_s$; 133.81 is a non-canonical identification « par dualité » rather than an error; in
133.97 the isomorphism $N/DG \simeq \mathcal{D}/\lambda_G(\pi_0 \otimes \pi_0)$ is by hand.
*Evidence:* checked by hand.
*Action:* adjust the notes (and the errata line of 133.81). No status needs to change, unless the
author prefers *not formalised* for 133.2.

## Answers

22 December 2026, GAP [#325](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/325)
(squash-merged as `6d38a5c`) and the edition commit that adds this section. Each claim of the
review was checked again on the facsimile (pp. 20, 23, 28, 36, 37, 45, viewed only), on both
transcriptions and in the Lean; no disagreement with the reader remains.

| Item | Answer |
|---|---|
| 133.50 (to correct), M1 | Agreed on the facsimile: the « $\mathbf{Z}$ » is an insertion with a caret above « polynômes », the polynomial ring « sur $\mathbf{Z}$ », and nothing is written under the sum. The slip is removed from the row (which now reads « over $\mathbf{Z}$ ») and from `errata.md`; p. 28 is added to `review/transcriptions.md` (« relu sur le fac-similé »), where the correction of our transcription and of the footnote of the modern reading is left for their next revision (transcriptions are revised through their own review queue, not from the register). *Conjecture* stays. |
| 133.68, M2 | Note rewritten with the evidence both ways: for the labels, « $D_1^{D_0} = \Pi_1$ », $\theta$, p. 37, and the arcs of p. 36, which on the facsimile run from $L_1$ and $D_1$ to $G$ marked $D_0$ and $L_0$ and give the swap only with the arc convention of p. 45; against, our p. 36 « comme $D_0 \simeq G/(G, G)$ ». At 400 dpi that formula is cut by the edge of the sheet after « /( » and a $C$ or $G$, so « $G/(\mathrm{Cent}\ldots$ » is as possible as « $G/(G, G)$ »; recorded in `review/transcriptions.md`, with the `\uncertain` flag left for the transcription's next revision (our note on the arcs, « $L_1$ à $D_0$ », to revise as well). Errata row and §5 item 5 say the same. In GAP, the module docstring of `Folder133Groups.lean` says it too, and `solution_seq_centre`, a pure correction, lost its page attribute (#325); `solution_seq_derived` keeps it (it states « $D_1^{D_0} = \Pi_1$ »). *Corrected* stands. |
| 133.70, M2 | « With the swap of 133.68 » dropped: the fibre product is symmetric in its two factors. |
| 133.33, M3 | Second reading $\mathrm{cl}_0(H\backslash E)$ cited in the row and in `review/transcriptions.md`; the facsimile shows a stroke descending through the $H$ towards the $E$, compatible with it but not decisive. *Reading to check* kept. |
| 133.37, M3 | « para-topos » cited; the facsimile has a hyphen before « topos » and a four-letter prefix, which fits it better than « prétopos ». *Reading to check* kept. |
| 133.74, M3 | Both readings in the note (« voir fin », pointing to an end the folder does not supply; « voire fini », strengthening the question); the facsimile is not decisive. « No « fin » takes it up » removed. |
| M4 (a) | New row 133.70a, *not formalised*: the margin NB of p. 35, $\mathrm{Im}\,\delta \simeq \hat H$, in both transcriptions; no formal groups in Mathlib, unchecked. |
| M4 (b) | Sentence under 133.23: $\sigma^i(E) = Q_i(\lambda^j(E))$ fails at $i = 2$ with the $Q_2$ of the box, holds with $Q_2 = S_1 + S_2$ (133.24); higher $i$ not checked. Not a numbered row. |
| 133.22, 133.23, 133.25, M5 | The rows, the errata and §5 item 1 now say that p. 18 is a scratch sheet without a sentence and that p. 19 starts again keeping the $\mathfrak{S}_n$-action; the verdict's independence of the setting ($G$-sets or $B_{\mathbb{Z}/2}$) is in 133.22. *Refuted* kept: the boxed formulas fail as written. |
| 133.2, M6 | *Proved* → *not formalised*: a drawing, nothing asserted; Mathlib's pentagon axiom is named as what it depicts. |
| 133.49, M6 | Note and errata: the refutation holds in $K$ (exact sequences), which pp. 27–28 write, not in $K_s$, where the regular representation is indecomposable. |
| 133.81, M6 | « Non-canonical » rather than an error: errata row removed, §5 item 6 and the row reworded. |
| 133.97, M6 | Note: the isomorphism $N/DG \simeq \mathcal{D}/\lambda_G(\pi_0 \otimes \pi_0)$ is by hand; *proved* is for the boxed « iff ». |
| Other remarks (133.27, 133.31, 133.39, 133.40, 133.45, 133.48, 133.62, 133.71) | Agreed; rows left as they are, the statuses already covering them (for 133.31, the $\mathfrak{S}_n$-compatibility belongs to the missing step of *partial*; for 133.62, the remark applies once the reading is decided). |

New totals for folder 133: proved 16, corrected 2, refuted 5, partial 14, not formalised 49,
conjecture 7, reading to check 8; 101 rows (100 + 133.70a). `python3 scripts/check_register.py
--gap` on GAP `origin/main` (`6d38a5c`): OK for this register.
