# Review of chapter 8 (folder 18): motives and Hodge theory

- Date: 20 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `67832a5f6f1e8163015ff245acba06c979fa7aa3` (GrothendieckArchivesProofs origin/main);
  register at edition commit `b0760fda79b7bd65db77ce3ffa40ddebcd78e085`
- Register: [chapter-8-hodge-theory.md](../chapter-8-hodge-theory.md)
- Sources read: our transcription `transcripts/18/batch-01.fr.tex` (pp. 4–20), `batch-02.fr.tex`
  (pp. 22–40), `batch-03.fr.tex` (pp. 42–60), `batch-04.fr.tex` (p. 61); Book II scans
  `18_scan011`, `012`, `035`, `036`, `038`, `040`, `045`, `049` (scan = page + 1, checked by the
  `\mspage` of each); the facsimile `archives/batches/18/batch-0N.pdf` looked at on pp. 10, 35, 37
  and 44; the modernised reading `transcripts/18/18.modern.tex` on pp. 10–11 and 34–44; the Lean
  files `Folder18.lean`, `Folder18Coboundary.lean`, `Folder18Lattices.lean`,
  `Folder18RealFrobenius.lean` (statements and proofs read, nothing compiled or elaborated).
  Pp. 14–28 and 50–61 were read for the rows that depend on them, not line by line.

These are private working notes (« à partir de 1969 – vers 1972 »). Many open points are his own
questions or his own doubts: « Pourquoi remplacer 1', 4' ?? » (p. 4), the three questions on
elliptic curves (p. 12), « Ouf ! » (p. 24), the bracket of p. 44 noting that his bound falls short
of what he expected, « à vérifier / ok » (p. 58). The register rightly treats them as questions.
The two refutations (pp. 34, 35/37) are of statements he writes without a question mark.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 18.1 | *faithful* | |
| 18.2 | *faithful* | |
| 18.3 | *faithful* | |
| 18.4 | *faithful with remarks* | `cycle_relations` is an honest, thin *partial* (three equivalent ways of saying a triangle of bijections commutes). The leaf carries more than the row says: Book II (scan011) and the facsimile show, in the lower half, the field $K = k(\alpha,\beta) = k(\beta,\gamma) = k(\gamma,\alpha)$, a diagram of transcendence bounds ($k(\beta) \le u$, $k(\alpha)/k(\varphi) \le b$, $k(\varphi) \le g - b$, …) and a boxed « Conj. de transcendance forte ». Our transcription stops before all of it. See the next line and M1. |
| p. 10, no row | *to correct* | p. 10, lower right, boxed and titled « Conj. de transcendance forte » (facsimile, Book II scan011; absent from our `batch-01`): if $k \subset \overline{\mathbb{Q}}$, $\deg\mathrm{tr}\, k(\alpha,\beta)/k = g + u$ ($g = \dim G$, $u = \dim U'$), with seven consequences listed. A labelled conjecture with no row. Unlike p. 11 it is not struck. Add it as a *conjecture* row (no Lean), and record the omission in `review/transcriptions.md` (M1). |
| 18.5 | *faithful with remarks* | The row says the leaf is crossed by two diagonals and that Book II reads it all as struck, but it still counts the leaf as a live conjecture. Say also that the unstruck form on the facing leaf is p. 10's « Conj. de transcendance forte » (previous line), which counts $k(\alpha,\beta)$ and $g + u$, not $k(g_0)$ and $\dim G - 1$. |
| 18.6 | *faithful* | Struck with 18.5 (Book II). |
| 18.7 | *faithful* | `EllipticPeriodConjecture` read: lattice periods $\omega_1,\omega_2$, $\eta_i = 2\zeta(\omega_i/2)$, $g_2, g_3$ algebraic, no CM ⇒ the four values are algebraically independent. That is trdeg $4 = \dim GL_2$. Legendre's relation brings in $\pi$, so it is not an algebraic relation among the four. The register describes the scope correctly. |
| 18.8 | *faithful* | |
| 18.9 | *faithful* | Margin checked by hand. |
| 18.10 | *faithful* | $\lambda = \int_C dz/z = 2i\pi$ is on p. 16 (ours), matching the attribute « 18, 16 ». |
| 18.11 | *faithful* | |
| 18.12 | *faithful* | |
| 18.13 | *faithful* | |
| 18.14 | *faithful* | |
| 18.15 | *faithful* | |
| 18.16 | *faithful* | |
| 18.17 | *faithful* | |
| 18.18 | *faithful* | |
| 18.19 | *faithful* | `frob_of_commute` checked by hand. Commutation is a hypothesis, as the row says. |
| 18.20 | *faithful* | |
| 18.21 | *faithful* | |
| 18.22 | *faithful with remarks* | The Lean is sound: `real_points_ne_invariants` rules out any surjection, so any identification, from $H^0$ of the real points onto the invariants. The cone minus $0$ stands in for the conic, and only emptiness and non-emptiness are used. Book II's « $= W^F$ » changes nothing: $W^f = \{x \in V : fx = x\} = V^f$. Ours has « $= W^f$ » too, in a note. The verdict rests on reading $X(\mathbb{R})$ as the real points. That is the natural reading. Note, though, that the margin of p. 39 (Book II scan040: $H^*(X)^+ \simeq H^*(X_{\mathbb{C}\,\mathrm{top}},\mathbb{R})^\pi \simeq H^*(X_{\mathrm{top}} = X_{\mathbb{C}\,\mathrm{top}}/\pi_0;\mathbb{R})$) names the space attached to a real $X$ « $X_{\mathrm{top}}$ » and makes it the quotient. The row should say in one sentence that p. 34's $X(\mathbb{R})$ may be a slip for that space, his own later convention, under which the line holds. *Refuted* stays: the corrected line is not in Lean (transfer). See M4. |
| 18.23 | *faithful* | |
| 18.24 | *faithful* | |
| 18.25 | *faithful with remarks* | Checked (M3). The chain and the paragraph before it are unstruck on the facsimile (p. 35). The counterexample meets every hypothesis of the page. M is a motive over $\mathbb{R}$; « ne contient pas le motif de Tate » holds in either sense ($\mathbb{Q}(\pm1)$ not in $\langle L\rangle$, not a summand); $G_{\langle L\rangle} = G_m$; $f_\infty = 1$. No conjecture is needed. Remarks: (a) the last $\Updownarrow$ also fails right to left. $\mathbb{Q}(-2) \otimes \varepsilon$ has $G \simeq G_m$ (the image of $(\lambda,c) \mapsto \lambda^2c$), its tensor category contains no $\mathbb{Q}(\pm1)$, and $f_\infty = -1$; by hand, not in Lean. So « not contested » should cover only « $f_\infty = 1 \Rightarrow G \in \{G_m, e\}$ » (true modulo the Hodge conjecture). (b) `IsEvenTate` is misnamed: it holds for every $\mathbb{Q}(-n)$, odd $n$ included, since $(1,c)$ acts trivially on all Tate motives. The proof does not depend on the name. (c) Lean works with representations of the abstract group $\mathbb{Q}^\times \times \mathbb{Z}^\times$, not algebraic ones. Closing a larger class under $\otimes$ and duals is harmless here. Sums and subquotients are argued in prose; that is acceptable, because the category is semisimple and its objects are sums of the characters. (d) « The corrected class is generated by the $\mathbb{Q}(-n) \otimes \varepsilon^n$ » is proved for Artin–Tate motives. For general $M$ it needs the Hodge conjecture (full faithfulness of p. 33), and the row should say so. |
| 18.26 | *faithful* | |
| 18.27 | *faithful with remarks* | `real_iff_of_real` puts $\alpha, \beta, \gamma$ in one group $A$ with $c$ a group automorphism. On the page they live in three torsors, $P$, $P'$, $P''$. The argument only uses a composition map compatible with conjugation and cancellative in each variable, and the torsors of p. 10 have such a map. *Proved* is acceptable, but the row could say the torsors are modelled by a group. |
| 18.28 | *faithful with remarks* | Unstruck on the facsimile (p. 37); only the boxed computation below is struck, as the row says. `isEvenTate_ofChar` covers $\mathbb{Q}(2)^{\otimes m}$ for all $m \in \mathbb{Z}$, which is more than the page's « puissances tensorielles ». That only strengthens the refutation. |
| 18.29 | *faithful* | |
| 18.30 | *faithful* | The p. 39 margin ($H^* = H^{*+} \oplus H^{*-}$, $H^{*+} \simeq H^*(X_{\mathbb{C}\,\mathrm{top}}/\pi)$) has no row of its own. It could join 18.30 as *not formalised*: true by transfer, with rational or real coefficients. |
| 18.31 | *faithful* | The remark on $K_r$ is checked by hand. A transcendental $x$ has an embedding with non-real image, and the embedding extends because $K$ embeds in $\mathbb{C}$. |
| 18.32 | *faithful* | |
| 18.33 | *to correct* | p. 44. (1) « $K$ is not defined on the leaf » is true of p. 44, but p. 10 defines $K = k(\alpha,\beta)$ (facsimile, Book II scan011; missing in ours). With that $K$, the bound $\le 5$ falls short of p. 10's strong conjecture ($g + u = 7 + 2$) and of p. 11's $\dim G - 1 = 6$. (2) The alternative the row offers, « $\beta \in Q(\mathbb{C})$ … has transcendence degree at most $\dim B = 5$ », does not fit the folder. $Q$ is the fibre of Levi subgroups of $B'$, a torsor under $U'$, and p. 10 itself bounds $k(\beta)$ by $u = \dim U'$ ($= 2$ here), not by $b$. The only bound by $b$ on p. 10 is $k(\alpha)$ over $k(\varphi)$. Rewrite the row: $K$ is probably p. 10's $k(\alpha,\beta)$; with it the bound is below what the period conjecture predicts (open, so not refutable); which step gives $\le 5$ is not on the leaf. Keep *reading to check*. (3) On the facsimile the bracket reads like ours, « [alors qu'on s'att. à $\dim G - 1 = 6$] », rather than Book II's « et non pas égal à »; the row quotes Book II only. The modernised reading follows the row's « the parabolic bound » (M6). |
| 18.34 | *faithful* | |
| 18.35 | *faithful* | |
| 18.36 | *faithful with remarks* | `exists_generic_padic` checked: any nonempty open set of $n \times n$ matrices over $\mathbb{Q}_\ell$ holds a matrix with algebraically independent entries. For a coset $U.a$, $U$ contains a product of open $U_\ell$ (Book II: « ouvert cpt »; $\widehat{\mathbb{Q}} = \prod_\ell \mathbb{Q}_\ell$ on p. 46), so choosing component by component is legitimate, and « toutes les composantes génériques » asks for no independence across $\ell$. The row's « hence for $GL_n$, the group of pp. 46–48 » overstates. $GL(n)$ appears on p. 46 only as the alternative double-coset description. The lemma is applied on p. 48 to the motivic group $G$ ($g_i \in G(\widehat{\mathbb{Z}})$; Book II's margin « le $G$ géom. donc connexe »). So the Lean covers the lemma for $G = GL_n$, not for the case p. 48 needs. *Partial* is right; reword (M5). |
| 18.37 | *faithful* | |
| 18.38 | *faithful* | |
| 18.39 | *faithful* | |
| 18.40 | *faithful* | |
| 18.41 | *faithful* | |
| 18.42 | *faithful* | |
| 18.43 | *faithful* | |
| 18.44 | *faithful* | `isCocycle_coboundary`, `not_isCocycle_conj`, `smul_eq_of_lattice` checked by hand. The two geometric inputs are hypotheses, as on the page, so *proved* means « his computation, given his inputs ». |

Counts: 44 rows: 36 *faithful*, 7 *faithful with remarks* (18.4, 18.5, 18.22, 18.25, 18.27, 18.28,
18.36), 1 *to correct* (18.33); plus 1 *to correct* for a missing row (p. 10, « Conj. de
transcendance forte »).

## Main comments

**M1.** Location: p. 10, lower half (18.4, 18.5, 18.33). Observation: the boxed « Conj. de
transcendance forte » ($k \subset \overline{\mathbb{Q}}$ ⇒ $\deg\mathrm{tr}\, k(\alpha,\beta)/k = g
+ u$, with seven consequences), the definition $K = k(\alpha,\beta)$ and the diagram of bounds are
on the leaf and in Book II, and missing from our transcription and from the register. This is the
unstruck statement of the transcendence conjecture: p. 11, which the register counts as 18.5, is
struck. Evidence: facsimile p. 10, Book II scan011; checked by hand. Action: new *conjecture* row
(Grothendieck's period conjecture, here also counting the Levi point $\beta$; open); a row in
`review/transcriptions.md`; complete `batch-01` p. 10 in a transcription revision.

**M2.** Location: 18.33 (p. 44). Observation: the row's explanation of the bound 5 (a point of a
$B$-torsor) contradicts p. 10, where $k(\beta) \le u$; p. 10 defines $K$. Evidence: checked by
hand against Book II scan011 and the facsimile. Action: rewrite 18.33 as in the table; keep
*reading to check*; drop « the bound is right and contradicts nothing ».

**M3.** Location: 18.25, 18.28 (pp. 35, 37). Observation: both refutations stand. Nothing on the
facsimile is struck; « ne contient pas » (both transcriptions) is met by $L$; the Artin–Tate
model is a faithful stand-in ($\mathrm{Rep}_\mathbb{Q}(G_m \times \mathbb{Z}/2)$, $f_\infty$ acting
by $-1$ on $\mathbb{Q}(1)$ and on $\varepsilon$; $L$ is a summand of $H^2$ of $\mathbb{P}^1_\mathbb{C}$
over $\mathbb{R}$, where $f_\infty$ swaps the two spheres and reverses orientation, fixing
$[S_1] - [S_2]$). His slip shows in the paragraph: he reads « $M$ generated by $\mathbb{Q}(-n)$ »
off the Hodge structure, which does not see $\varepsilon$, then gets « $n$ pair » from $f_\infty =
(-1)^n$. Evidence: `frob_counterexample`; the remarks (a)–(d) checked by hand. Action: in 18.25,
add (a) and (d); optionally rename `IsEvenTate` in a later GAP PR (no rename without the usual
rule: a new name, the old kept).

**M4.** Location: 18.22 (p. 34). Observation: the refutation is of the literal symbol
$X(\mathbb{R})$; his own margin of p. 39 calls the quotient $X_{\mathbb{C}\,\mathrm{top}}/\pi$ the
space of a real variety, for which the line is true. Evidence: `real_points_ne_invariants`; Book
II scan040; checked by hand. Action: one sentence in 18.22 and in Divergence 6.

**M5.** Location: 18.36 (p. 48). Observation: the lemma is used for the motivic $G$, not for
$GL_n$. Evidence: `exists_generic_padic`; transcription p. 48. Action: reword « the group of
pp. 46–48 ».

**M6.** Location: `transcripts/18/18.modern.tex` (noted only, not reviewed in full). Observation:
the reading repeats the p. 35 chain as true (« le cas d'exception est donc minuscule »), calls
the Remarque of p. 37 « exacte », says $f_\infty$ acts « trivialement exactement sur les twists
pairs », and explains p. 44 by « le parabolique $B$ suffit à majorer ». Divergence 7 of the
register already flags the chain; the Remarque and p. 44 are not flagged. Action: for the next
revision of the modernised reading.

**M7.** Location: page attributes. Observation: every `@[montpellier]` in the four files matches
the page of its statement in our numbering (`residue_eq_two_pi_I` p. 16, `sqrtNegOne_bijective`
pp. 26 and 31, `frob_counterexample` pp. 35 and 37, …). Counterexamples carry the page they
refute, the repository's convention. Auxiliary lemmas carry none. Evidence: checked by hand.
Action: none.

`python3 scripts/check_register.py --gap /home/user/grothendieckarchivesproofs` prints OK at the
reviewed commits.

## Answers

Answered on 20 December 2026 in the register (edition), in a revision of
`transcripts/18/batch-01.fr.tex`, and in GAP pull request #300 (merged), which adds one theorem
and changes docstrings in `Folder18RealFrobenius.lean`; that file compiles with no error and no
warning under the library's options with `warningAsError`. Facsimile read for the answers on
p. 10 (lower half, at 300 dpi) and p. 44.

- **p. 10, M1 (to correct): fixed.** The lower half of p. 10 is now transcribed from the
  facsimile (Book II scan011 as a cross-check only): the fibration paragraph completed, the
  commutative square, $\varphi = q(\alpha)$, $\psi = r(\gamma)$, the dimensions $g, u, b, \ell$, the
  boxed diagram of bounds with $K = k(\alpha,\beta) = k(\beta,\gamma) = k(\gamma,\alpha)$, and the
  boxed « Conj. de transcendance forte » with its seven consequences. Recorded in the file's header
  and in `docs/review/revision-145/pages.json`. The three framed notes of the right column are left
  for a later pass, and the file says so. New row **18.45**, *conjecture* (period conjecture,
  with the Levi point $\beta$ counted; open; no Lean). New row « 18, 10 » in
  `review/transcriptions.md`: on the facsimile the first two consequences are over $k$, not over
  $K$ as in Book II.
- **18.5: fixed.** Points to 18.45 as the unstruck form, which counts $k(\alpha,\beta)$ and $g + u$.
- **18.33, M2 (to correct): fixed.** Rewritten with $K = k(\alpha,\beta)$ from p. 10: the bound
  $\le 5$ falls short of $g + u = 9$ (p. 10) and of $\dim G - 1 = 6$ (p. 11); the conjecture is
  open, so nothing is refuted; the step giving $5$ is not on the leaf. The « $\dim B = 5$ »
  explanation and « right and contradicts nothing » are gone. The bracket is quoted as on the
  facsimile and in ours (« alors qu'on s'att. à … 6 »), Book II's reading given beside it. Still
  *reading to check*; Divergence 8 and the errata row rewritten to match. Re-read on the facsimile:
  agreed.
- **18.25, M3: fixed.** (a) The last $\Updownarrow$ also fails from right to left, now in Lean:
  `frob_counterexample_converse` ($\mathbb{Q}(-2) \otimes \varepsilon$: $f_\infty = -1$, no tensor
  power is $\mathbb{Q}(\pm1)$, not even Tate); $G \simeq G_m$ stays a hand check. « Not
  contested » now covers only 18.23 and « $f_\infty = 1 \Rightarrow G \in \{G_m, e\}$ ». (b)
  `IsEvenTate`: docstring clarified (holds for every Tate twist), no rename. (c) Closure under sums
  and subquotients said to follow from semisimplicity. (d) The corrected class is said to be proved
  for Artin–Tate motives only, the general case needing the Hodge conjecture (18.21). Errata row
  updated.
- **18.22, M4: fixed.** One sentence: the verdict reads $X(\mathbb{R})$ as the real points; with
  his p. 39 space $X_{\mathbb{C}\,\mathrm{top}}/\pi$ the line holds; *refuted* stays. Same in
  Divergence 6. The p. 39 margin ($H^{*+} \simeq H^*(X_{\mathbb{C}\,\mathrm{top}}/\pi)$) is attached
  to 18.30, *not formalised*, true by transfer.
- **18.36, M5: fixed.** p. 48 applies the lemma to the motivic $G$ ($g_i \in G(\widehat{\mathbb{Z}})$),
  $GL(n)$ appears only on p. 46; the Lean covers $GL_n$, not p. 48's case. *Partial* stays.
- **M6: flagged.** Divergence 7 now also records that `18.modern.tex` calls the Remarque of p. 37
  « exacte » and explains p. 44 by the parabolic bound; the modernised reading is not changed here.
- **18.27, 18.28 (remarks): kept.** Not asked to change; the review counts them as faithful.

Totals: folder 18 has 45 rows (proved 2, refuted 3, partial 12, not formalised 12, conjecture 11,
reading to check 5); the register's total is 736. `python3 scripts/check_register.py --gap
<GAP at origin/main>` prints OK.
