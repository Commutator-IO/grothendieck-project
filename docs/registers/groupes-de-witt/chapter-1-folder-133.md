# Chapter 1 — Witt groups, finite $G$-sets, go, formal groups (folder 133)

*[Groupes de Witt et formes quadratiques, groupes formels]* (the archivists' title, in brackets):
handwritten notes, undated (the archive gives « 1974-[à partir de 1975] »), and two offprints of
1974, folder 133 (53 leaves; 38 transcribed pages in his hand). Lean:
`Grothendieck/LinearAlgebra/Folder133Witt.lean`, `Grothendieck/Combinatorics/Folder133FiniteSets.lean`,
`Grothendieck/Combinatorics/Folder133Go.lean`, `Grothendieck/GroupTheory/Folder133Groups.lean`
(GAP #314) and `Grothendieck/GroupTheory/Folder133.lean` (earlier, pp. 46–52).
[Back to the register](README.md).

## 1. What the chapter does

Seven runs, unrelated except where noted, under three covers in his hand (« groupes Witt et formes
quadratiques », p. 1; « Groupes formels », p. 34; « Fourbis auxiliaires cohomologiques pour groupes
formels », p. 44).

- Pages 2–3: scratch. An associativity square with an obstruction class and Mac Lane's pentagon
  (p. 2); the Stiefel–Whitney classes of a hyperbolic plane $L + L^{-1}$ and the change-of-rings
  spectral sequence (p. 3).
- Pages 5–8, « Groupes de Witt et variantes »: the Grothendieck group $WG(S)$ of strictly
  non-degenerate quadratic modules on a locally ringed topos, the λ-ring question, the hyperbolic
  map $\alpha : K_s(S) \to WG(S)$ and $W(S) = \operatorname{coker}\alpha$, « Laborde dixit », the
  total Stiefel–Whitney class.
- Pages 17–28: finite $G$-sets, $k_*(G) = \bigoplus k(G \times \mathfrak{S}_n)$ with the induction
  product, the exponential operations $\tau^n$ (injections) and $T^n$ (all maps), functors on the
  category $\mathcal{E}$ of finite sets and injections, tensor powers and the representations of
  the symmetric groups.
- Pages 29–33: the score of a game of go.
- Pages 35–39: formal groups, the « Solution » that sees a group through its centre and derived
  group; scratch.
- Pages 41–43: smooth connected algebraic groups with a Chevalley decomposition.
- Pages 45–53 (his pp. 1–7): two crossed modules realised by one group; the centre and the derived
  group.

Mathlib has quadratic forms and maps (`QuadraticForm`, the hyperbolic form `QuadraticForm.dualProd`,
an isometry `QuadraticForm.toDualProd` with a TODO for the equivalence), bilinear lifts on free
modules, Gram matrices and determinants, `Sym2`, embeddings and power series, the Yoneda lemma,
monoidal categories (the monoidal structure on complexes), group theory with commutators and
quotients. It has no Grothendieck–Witt or Witt group of a scheme or topos, no λ-rings, no
Stiefel–Whitney classes or étale cohomology, no Burnside ring, no K-theory of a ringed topos, no
representation rings, no spectral sequence of change of rings, no formal groups, no Chevalley
decomposition, Picard scheme or Cartier duality, no obstruction theory for extensions with
non-abelian kernel. In Lean: the hyperbolicity of $(M, q) \perp (M, -q)$ with $2$ invertible
(p. 6) and, without condition on $2$, over a projective module (p. 7, « Laborde dixit »); even
rank in characteristic $2$ (p. 5); the identities of p. 18 against $G = \mathbb{Z}/2$; the
decompositions of $\mathrm{Mon}(I_n, E \sqcup F)$ and $\mathrm{Hom}(J, E)$ (pp. 19–24);
« équivalences » (p. 25); the regular representation of $\mathfrak{S}_2$ over $\mathbb{F}_2$
(p. 28); the go identities (pp. 29–33); the group theory of pp. 35, 41, 45–53.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| module quadratique strictement non dégénéré | non-singular quadratic module (polar form $M \simeq \check M$) | `QuadraticForm` with `polarBilin` bijective |
| $E \oplus \check E$, $q(x, x') = \langle x, x'\rangle$; $\alpha(E)$ | hyperbolic module $H(E)$ | Mathlib `QuadraticForm.dualProd` |
| $WG(S)$, $W(S)$, $K_s(S)$, $K(S)$ | Grothendieck–Witt group, Witt group, K of iso classes, K with exact sequences | — |
| $w$ | total Stiefel–Whitney class | — |
| $k_0(G)$, $k_n(G) = k(G \times \mathfrak{S}_n)$, $\mathrm{cl}_n$ | Burnside ring, its graded version | — |
| $\mathfrak{P}_i(E)$, $\mathrm{Sym}^i(E)$ | subsets with $i$ elements, $E^i/\mathfrak{S}_i$ | `Pow2`, Mathlib `Sym2` |
| $\mathrm{Mon}(I, E)$, $\mathrm{Hom}(I, E) = E^I$; $h_I$, $H_I$ | injections, maps; as functors on $\mathcal{E}$ | `Function.Embedding`, functions |
| « équivalence » (p. 25) | eventually bijective morphism | `IsEventuallyBijective` |
| $\rho_i$, $R(1, *)$ | unit of $R(\mathfrak{S}_i)$; $\bigoplus R(\mathfrak{S}_i)$ | `swap2` (the $\mathfrak{S}_2$ case) |
| $P, P', Q, Q', T, T', N, N', \varepsilon, D$ | stones, prisoners, territories, moves, last move, score difference | variables of `go_score` |
| $L_1, D_1, L_0, D_0, \Pi_1, \Pi_0$ (p. 35) | $\mathrm{Cent}\,G$, $D(G)$, quotients, $\mathrm{Cent}\,G \cap D(G)$, $G/\mathrm{Cent}\,G \cdot D(G)$ | `solution_seq_centre` |
| $(N, M, d, \Theta)$, $\pi_0$, $\pi_1$ | crossed module, its cokernel and kernel | `fibre_product_of_two_normal` |
| $\mathfrak{Z}$, $\Psi_G$, $c_E$, $\mathcal{D}$, $\lambda_G$ | as on pp. 46–52 | `Zfrak`, `Psi`, `cE`, `Dcal`, `lam` |

Statuses are those of the register of motives (*proved*, *corrected*, *refuted*, *partial*, *not
formalised*, *conjecture*, *reading to check*); see [README](README.md). His explicit questions
(« j'ignore si », « il n'est pas clair », « Question ») are counted as *conjecture*, with what is
known.

## 3. Results, in the order of the pages

Our transcription is `transcripts/133/batch-0{1,2,3}.fr.tex`; the second transcription is Book II
for pp. 1–28 and Book I for pp. 34–53 of an independent edition (scan = page + 1, checked on
pp. 18, 24, 28, 35, 43, 50); it has no page of the go run (pp. 29–33). The modernised reading is
`transcripts/133/133.modern.tex`. A statement here is a labelled one (Prop, Cor, NB, Rem,
Question), a boxed formula, or an assertion he sets out as a result. Definitions are counted only
when they carry a claim.

**Not counted.** Pages 1, 34, 44 are covers; 4, 9, 40 blank; 10–16 two printed offprints of
O. Laborde (C. R. Acad. Sc. Paris 278 and 279, 1974), nothing in his hand; 17 a computer listing
carrying one formula of his ($K_n(G) = K(G \times \mathfrak{S}_n)$, a definition); 47 and 49 typed
notices of the university (19 and 5 June 1975); the German lines in the margin of p. 45 (the start
of a letter, struck). Struck or cancelled by him, outside the count: « $w \circ \alpha = 1$ » (p. 8,
false: $w(H(\mathcal{O})) = 1 + [-1]$); the boxed $T^n = \sum_i \varphi_{n,i}(\tau^i)$ (pp. 21–22,
crossed out, rightly); ① on p. 33; the attempt through $\varphi_0$ (pp. 48–50). The rules of
capture of p. 31 are rules, not statements.

### Pages 2–3

**133.1 — Obstruction (p. 2).** For a product $p$ on a complex $L_\bullet$, an associativity
square, and $\mathrm{Ext}(\pi_0, \pi_0; \pi_1) \xrightarrow{\delta^{(1)}} \mathrm{Ext}^1(\pi_0,
\pi_0, \pi_0; \pi_1)$.
**Lean:** none. Status: *not formalised*: the groups are not defined on the page; the reading's
interpretation (a trilinear obstruction modulo the image of bilinear ones) is its own.

**133.2 — Pentagon (p. 2).** The five vertices for $x, y, z, t$, drawn without the equality.
**Lean:** none. Status: *not formalised*: a drawing on a scratch sheet with no sentence, so
nothing is asserted. What it depicts is the pentagon axiom of a monoidal category, in Mathlib (the
monoidal structure on complexes is HomologicalComplex.monoidalCategory). Mac Lane 1963, cited from
memory (unchecked).

**133.3 — « Je dis que » (p. 3).** For $E = L + L^{-1}$, $Q(x, x') = xx'$: $w_1 = \partial(-1)$,
$w_2 \equiv c_1 \bmod 2$.
**Lean:** none. Status: *not formalised* (no étale cohomology). $w_2 = c_1$ carries his own « ? »
under $y(y + \alpha)$.

**133.4 — The class $\eta$ (p. 3).** $\eta \in H^1(P', \mathbb{F}_2)$, $P' = W^*(L^{\otimes 2})$,
$\eta^2 + w_1\eta + w_2 = 0$.
**Lean:** none. Status: *not formalised*: $W^*$ is not defined on the page.

**133.5 — A product (p. 3).** $(1 + y)(1 + y + \alpha) = 1 + \alpha + y(y + \alpha)$.
**Lean:** `sw_identity` (any commutative ring with $2 = 0$). Status: *proved*.

**133.6 — Spectral sequence (p. 3).** $E_2^{p,q} = \mathrm{Ext}^p_B(\mathrm{Tor}^A_q(M, B), N)$.
**Lean:** none. Status: *not formalised* (no such spectral sequence in Mathlib; the abutment
$\mathrm{Ext}^{p+q}_A(M, N)$ is the reading's).

### Pages 5–8: Witt groups

**133.7 — NB (p. 5).** $WG(S)$ is a pre-λ-ring (without unit in general) augmented to
$H^0(S, \mathbb{Z})$.
**Lean:** none. Status: *not formalised* (no $WG$; Mathlib's tensor product of quadratic forms
needs $2$ invertible).

**133.8 — Even rank (p. 5).** $S$ connected, $2$ not invertible: $\varepsilon$ takes values in
$2\mathbb{Z}$, the strictly non-degenerate modules have even rank.
**Lean:** `even_finrank_of_two_eq_zero`, `det_eq_zero_of_alternating`. Status: *partial*: proved
over a field where $2 = 0$ (the residue field of a point of residue characteristic $2$; the polar
form is alternating, and an alternating matrix of odd size has determinant $0$); the passage from
the topos to such a point is not formalised. The reading notes that the argument needs a point of
residue characteristic $2$.

**133.9 — Unit (p. 5).** If $2$ is invertible, $WG(S)$ is a ring with unit.
**Lean:** none. Status: *not formalised*.

**133.10 — The λ-ring question (p. 5).** « J'ignore si c'est un λ-anneau », i.e. whether
$\lambda^i(xy) = P_i(\dots)$, $\lambda^i(\lambda^j x) = Q_{i,j}(\dots)$ hold.
**Lean:** none. Status: *conjecture* (his question). The reading cites from memory a positive
answer for fields of characteristic $\ne 2$ (McGarraghy) and schemes over them (Zibrowius 2015):
unchecked. The arguments of $P_i$ stop at $\lambda^{i-1}$ in both transcriptions; the universal
polynomial needs $\lambda^i$ (the reading's correction; the second argument is illegible).

**133.11 — NB (p. 5).** The first identity reduces to $B_{O(m) \times O(n)}$, the second to
$B_{O(m)}$; whence the task of computing $WG(B_{O(m)})$.
**Lean:** none. Status: *not formalised* (no classifying topoi).

**133.12 — Does α factor through $K(S)$? (p. 6).** « Il n'est pas clair » that
$\varphi(E) = \varphi(E') + \varphi(E'')$ for a non-split extension.
**Lean:** none. Status: *conjecture* (his doubt). The reading answers no in general (Atiyah's
indecomposable $F_2$ on an elliptic curve and Krull–Schmidt), by hand, references unchecked.

**133.13 — NB, $2$ invertible (p. 6).** $(M, q) \oplus (M, -q) \simeq E \oplus \check E$ with
$E = M$, « immergé diagonalement et antidiagonalement ».
**Lean:** `nonempty_isometryEquiv_dualProd_of_invertible_two`, `hyperbolicOfBilinLift`. Status:
*partial*: proved for modules over a commutative ring, as an isometry of quadratic modules
$(M, q) \perp (M, -q) \simeq (\check M \oplus M, (f, x) \mapsto f(x))$; his argument (diagonal and
antidiagonal) is the case $\beta = b/2$ of `hyperbolicOfBilinLift`. The same argument works on a
topos; not formalised there.

**133.14 — « Laborde dixit » (p. 7).** On an affine scheme, without condition on $2$, the
$(M, q) \oplus (M, -q)$ are of the form $\alpha(E) = E \oplus \check E$.
**Lean:** `nonempty_isometryEquiv_dualProd_of_projective`, `exists_bilin_lift_of_projective`.
Status: *proved* ($M$ projective; a locally free module of finite type over an affine scheme is
finitely generated projective). The proof is the reading's: a bilinear $\beta$ with
$\beta(y, y) = q(y)$ exists on a projective module, and the graph of $g$, $b(x, g y) =
-\beta(y, x)$, is a Lagrangian complement of the diagonal. The second transcription reads
« (Lazard|Laborde) dixit », undecided; the offprints of Laborde follow on pp. 10–16 (they do not
contain the statement, finding `133-laborde-offprints-after-witt-run`).

**133.15 — Not on every topos (p. 7).** « Ce n'est pas vrai … pour le topos classifiant
$B_{O(n)}$, si $n \geqslant 1$ ».
**Lean:** none. Status: *not formalised*: his claim, without proof; by 133.13 the base must have
$2$ not invertible.

**133.16 — « à vérifier » (p. 7, margin).** In both cases, $(M, q) \sim (M', q')$ in $W(S)$ iff
$(M, q) \oplus (M', -q') + \alpha(F) \simeq \alpha(E)$ for some $E$, $F$.
**Lean:** none. Status: *not formalised*: checked by hand in the reading (an equality in a
Grothendieck group is an isomorphism after adding $X$, and $X \perp -X \simeq H(X)$ by
133.13–133.14).

**133.17 — NB, Witt cancellation (p. 7).** If $F$ is a direct factor of $E$ and a « th. de
Witt » holds (always over a field), the condition is $(M, q) \oplus (M', -q') \simeq \alpha(G)$.
**Lean:** none. Status: *not formalised* (Mathlib has no Witt cancellation theorem).

**133.18 — $W(S)$ a ring, augmented mod 2 (p. 7).** $\alpha(K(S))$ is an ideal, $W(S)$ a ring,
augmented only to $H^0(S, \mathbb{Z}/2\mathbb{Z})$.
**Lean:** `finrank_dualProd`. Status: *partial*: the hyperbolic module has rank $2\,\mathrm{rk}\,E$;
the ideal property ($N \otimes H(E) \simeq H(N \otimes E)$) is not formalised. The page writes
$\alpha(K(S))$ for $\alpha(K_s(S))$.

**133.19 — Question (p. 7).** Does the pre-λ-structure pass to $W(S)$?
**Lean:** none. Status: *conjecture* (his question). The reading answers no:
$\lambda^2(H(\mathcal{O}_S)) = \langle -1 \rangle$ has rank $1$, by hand.

**133.20 — Stiefel–Whitney class (p. 8).** $\mathcal{O}_S$ strictly local, $2$ invertible:
$w : WG(S) \to H^*(S, \mathbb{F}_2)$ characterised by a) functoriality, b) normalisation in rank
$1$, c) $w(x + y) = w(x) w(y)$.
**Lean:** none. Status: *not formalised* (no étale cohomology).

**133.21 — NB (p. 8).** Splitting gives universal formulas for $w(M \otimes N)$ and
$w(\lambda^i M)$, whence a λ-homomorphism $WG(S) \to H^0(S, \mathbb{Z}) \times (1 +
\hat H^{*+}(S, \mathbb{F}_2))$.
**Lean:** none. Status: *not formalised*.

### Pages 17–28: finite $G$-sets and symmetric groups

**133.22 — Boxed $\sigma_{-t}(E)\,\lambda_t(E) = 1$ (p. 18).** For a finite $G$-set $E$,
$\lambda^i(E) = \mathrm{cl}(\mathfrak{P}_i(E))$, $\sigma^i(E) = \mathrm{cl}(\mathrm{Sym}^i(E))$.
**Lean:** `no_equivariant_sq_eq_sym2_add_pow2`. Status: *refuted*. The coefficient of $t^2$ is
$\sigma^2 + \lambda^2 - E^2$. For $G = \mathbb{Z}/2$ acting on $E = G$ there is no equivariant
bijection $E \times E \simeq \mathrm{Sym}^2 E \sqcup \mathfrak{P}_2(E)$: the generator fixes no
point of $E \times E$ and fixes $\{0, 1\}$. Fixed points are additive and multiplicative on finite
$G$-sets, hence a ring homomorphism on $k_0(G)$, so the classes differ (that step by hand). True
for cardinalities. The second transcription reads $\sigma_t(E)\lambda_{-t}(E) = 1$, the same
identity; the box is on the facsimile, unstruck. Page 18 is a scratch sheet, formulas without a
sentence, and p. 19 starts again with $k(G \times \mathfrak{S}_n)$, keeping the action of
$\mathfrak{S}_n$ that these identities lose: *refuted* says the boxed formula fails as written, not
that he asserted it in a finished text. The verdict does not depend on reading $E$ as a finite
$G$-set or as a finite object over a topos with $G$ acting (the same counterexample on
$B_{\mathbb{Z}/2}$).

**133.23 — $E \times E \simeq \sigma^2(E) + \lambda^2(E)$ (p. 18).** With $\sigma^2(E) =
E^2 - \lambda^2(E)$.
**Lean:** `no_equivariant_sq_eq_sym2_add_pow2`. Status: *refuted*, as 133.22 (same scratch
sheet). The line above, « $\sigma^i(E) = Q_i(\lambda^j(E), 1 \leqslant j \leqslant i)$ » (both
transcriptions), is not numbered: it says $\sigma^i$ is a universal polynomial in the
$\lambda^j$. With the $Q_i$ that the box gives it fails at $i = 2$, for the same reason as here;
with $Q_2 = S_1 + S_2$ it holds at $i = 2$, by 133.24. Higher $i$ not checked.

**133.24 — $\sigma^2(E) = \lambda^2(E) + E$ (p. 18).**
**Lean:** `sym2EquivSumPow2`, `sym2EquivSumPow2_map`. Status: *proved*: $\mathrm{Sym}^2 E \simeq
E \sqcup \mathfrak{P}_2(E)$, natural for injections, hence an isomorphism of $G$-sets.

**133.25 — Boxed $2\lambda^2(E) + E = E^2$ (p. 18).** Checked on dimensions
$2\frac{d(d-1)}{2} + d = d^2$.
**Lean:** `no_equivariant_two_pow2_add_eq_sq`. Status: *refuted*: false in $k_0(\mathbb{Z}/2)$
($E = G$: the left side has two fixed points, $E \times E$ none); true for cardinalities, which is
what the page checks (scratch sheet, as 133.22).

**133.26 — $\sigma_t(L) = (1 - tL)^{-1}$ (p. 18).** $\sigma_t(L) = \sum L^i t^i = \lambda_{-t}(L)^{-1}$,
$\lambda_t(L) = 1 + tL$.
**Lean:** `sigma_series_mul_one_sub`. Status: *proved* (formal power series).

**133.27 — Boxed $\mathcal{E}(G) \hookrightarrow R(G) \to R_{\mathbb{Q}}(G)$ (p. 18).**
**Lean:** none. Status: *reading to check*: $\mathcal{E}(G)$ is not defined on the page, the last
index is doubtful in ours ($\mathbb{Q}$) and reads $\mathbb{C}$ in the second transcription. If
$\mathcal{E}(G)$ is the Burnside ring of a finite group, the map is injective exactly when $G$ is
cyclic (the reading, by hand).

**133.28 — $\lambda^i(xy) = ?$ (p. 18).**
**Lean:** none. Status: *not formalised* (a question without a proposed answer).

**133.29 — $k_*(G)$ (p. 19).** $k_*(G) = \bigoplus_n k_n(G)$ is a graded $k_0(G)$-algebra for the
induction product.
**Lean:** none. Status: *not formalised* (no Burnside ring).

**133.30 — NB (p. 19).** $\tau^0(E) = 1$, $\tau^1(E) = \mathrm{cl}_0(E)$.
**Lean:** `uniqueEmbFinZero`, `embFinOneEquiv`. Status: *proved*.

**133.31 — Prop (pp. 19–20).** $\tau^*(E \sqcup F) = \tau^*(E)\,\tau^*(F)$, i.e. $\tau^n(E \sqcup F) =
\sum_{i+j=n}\tau^i(E)\,\tau^j(F)$, with his proof on p. 20.
**Lean:** `embSumEquiv`, `embSumEquiv_comp`, `card_emb_sum`. Status: *partial*: his decomposition
$\mathrm{Mon}(I_n, E \sqcup F) = \coprod_{H \subset I_n}\mathrm{Mon}(H, E) \times
\mathrm{Mon}(\complement H, F)$, natural in $E$ and $F$, is proved; the last step (the class of
each summand is the induction product $\tau^i(E) * \tau^j(F)$), where the page stops at « il
suffit de voir que », is not.

**133.32 — Cor (p. 20).** $\exists!$ homomorphism $\tau^* : k_0(G) \to 1 + \widehat{k_*(G)}^+$ with
$\tau^*(\mathrm{cl}_0 E) = \tau^*(E)$.
**Lean:** none. Status: *not formalised* (universal property of the Grothendieck group; no
$k_*$).

**133.33 — $q_H$, $q^n_H$ (p. 20).** $q_H(\mathrm{cl}_n E) = \mathrm{cl}_0({}^H E)$ a
homomorphism, $q^n_H = q_H \tau^n$ polynomial homogeneous of degree $n$.
**Lean:** none. Status: *reading to check*: ours reads ${}^H E$, the invariants, without
certainty; the second transcription reads $\mathrm{cl}_0(H\backslash E)$, the orbits, which is the
reading that makes sense (orbits give $\lambda^n$ for $H = \mathfrak{S}_n$; invariants give $0$,
since $\mathfrak{S}_n$ fixes no injection when $n \geqslant 2$). The facsimile (500 dpi) shows the
$H$ with a stroke descending from left to right towards the $E$, compatible with « $H\backslash E$ »
but not decisive.

**133.34 — $T^n$ (p. 21).** $T^n(E) = \mathrm{cl}_n(\mathrm{Hom}(I_n, E))$, « évidemment »
$T^*(E \sqcup F) = T^*(E)\,T^*(F)$, extended to $k_0(G)$.
**Lean:** none. Status: *not formalised* (the same decomposition as 133.31, for all maps).

**133.35 — Maps by their fibres (p. 21).** $\mathrm{Hom}(I_n, E) \simeq \coprod_{Q}\mathrm{Mon}(Q, E)
\simeq \coprod_\alpha \coprod_{Q \text{ of type } \alpha}\mathrm{Mon}(Q, E)$.
**Lean:** `funEquivSigmaEmb`, `kerSetoid_comp`. Status: *partial*: the bijection, natural in $E$
for injections (hence $G$-equivariant), is proved; the action of $\mathfrak{S}_n$ on the
quotients is not formalised. The formula that follows is cancelled by him (outside the count); the
reading gives the right one with wreath products.

**133.36 — Count (p. 22).** The number of quotients of $I_n$ of type $\alpha$ is
$n!/\prod_i \alpha_i!\,(i!)^{\alpha_i}$.
**Lean:** none. Status: *not formalised* (classical; checked by the reading).

**133.37 — Prétopos (p. 23).** $\mathcal{H} = \underline{\mathrm{Hom}}(\mathcal{E}, (\mathrm{Ensf}))$
is a « prétopos ».
**Lean:** none. Status: *reading to check*: the word is doubtful in ours; the second transcription
reads « para-topos », and the facsimile shows a hyphen before « topos » and a prefix of four
letters, which fits « para- » better than « pré- ». « Para-topos » is not a defined term; if a
pretopos is meant, the claim is true (limits, sums and quotients computed pointwise).

**133.38 — a) Yoneda (p. 23).** $I \mapsto h_I$ is fully faithful $\mathcal{E}^\circ \to
\mathcal{H}$.
**Lean:** Mathlib (CategoryTheory.coyoneda_full and coyoneda_faithful). Status:
*proved* (Mathlib).

**133.39 — Prop (pp. 23–24).** The $h_I$ are connected non-empty objects; up to isomorphism they
are the connected components of the $H_J$.
**Lean:** `embedding_connected`, `funEquivSigmaEmb`, `kerSetoid_comp`. Status: *proved*: a
sub-functor of $h_I$ whose complement is a sub-functor is decided by its value on $\mathrm{id}_I$;
$H_J = \coprod_Q h_Q$ naturally on $\mathcal{E}$.

**133.40 — Special functors (p. 24).** Finite sums of $h_I$ « — ou encore » direct summands (for
$I$ large) of functors $H_I$.
**Lean:** `not_injective_two_pt_to_pow`, `not_injective_comp`. Status: *refuted*: $E \mapsto
\mathrm{Mon}(I_1, E) \sqcup \mathrm{Mon}(I_1, E)$ is special and is a direct summand of no $H_N$
($H_N(\{*\})$ has one element, and a summand injects pointwise). Corrected form (the reading's):
direct summands of finite sums of $H_I$; one direction is in Lean (`not_injective_comp`: $h_I$ is a
summand of $H_I$), the converse is not. Both transcriptions and the facsimile have the single
$H_I$.

**133.41 — Stabilités (p. 24).** Finite sums, finite products (finite limits) of special functors
are special; they take values in $\mathcal{E}$; the composite of two is special.
**Lean:** none. Status: *not formalised* (checked by hand in the reading: $h_I \times h_J =
\coprod h_K$).

**133.42 — Distinguished functors (p. 25).** Finite sums of $\mathrm{Mon}(I, E)/H$, $H \subset
\mathfrak{S}_I$; equally of components of $E^I/H$; « mêmes propriétés de permanence ».
**Lean:** none. Status: *not formalised*.

**133.43 — Margin (p. 25).** Every distinguished functor is $E \mapsto \coprod_n
\mathrm{Mon}(I_n, E) \wedge^{\mathfrak{S}_n} X_n$.
**Lean:** none. Status: *not formalised* (the reading: left Kan extension of a finite species).

**133.44 — Équivalences (p. 25).** a) two out of three; b) stable by base change.
**Lean:** `IsEventuallyBijective.comp`, `IsEventuallyBijective.of_comp_left`,
`IsEventuallyBijective.of_comp_right`, `IsEventuallyBijective.pullback`. Status: *proved*
(naturality is not even needed).

**133.45 — $\Omega$ not full (p. 26).** $\Omega = \underline{\mathrm{End}}(\mathcal{E},
\mathcal{E})$, with only the componentwise injective morphisms, is « pas pleine ! ».
**Lean:** `not_injective_fold`. Status: *proved* (the fold $E \sqcup E \to E$). The operations $+$,
$\times$, $\circ$ are definitions.

**133.46 — Tensor powers (p. 27).** $\tau^n(\xi) = \sum_\alpha \Sigma_\alpha(\lambda^1\xi, \dots,
\lambda^n\xi)\,\rho_1^{\alpha_1}\cdots\rho_n^{\alpha_n}$ in $K(X, *)$.
**Lean:** none. Status: *not formalised* (no K-theory of a ringed topos). True for locally free
modules of finite type by the splitting principle (the reading); the sentence breaks off at the
foot of p. 27.

**133.47 — Margin question (p. 27).** For $\xi$ effective, a direct sum? (Weyl's commutation
theorem.)
**Lean:** none. Status: *conjecture* (his question). The reading: not in the basis $\rho^\alpha$
($m_{(2)}(\xi) = \xi^2 - 2\lambda^2\xi$ is not effective); yes in the basis of irreducibles where
$n!$ is invertible (Schur–Weyl), by hand.

**133.48 — Corollaire (p. 28).** $\lambda^n(\xi)$ is the coefficient of $\rho_1^n$ in $\tau^n$, the
Adams operation that of $\rho_n$.
**Lean:** none. Status: *not formalised*. True when the coefficients are defined (over
$\mathbb{Q}$); see 133.49.

**133.49 — NB (p. 28).** « Il est facile sans doute de vérifier » that the $1_{K(X)}\cdot\rho^\alpha$
are linearly independent over $K(X)$ in $K(X, *)$.
**Lean:** `regular_rep_F2`. Status: *refuted*: over $\mathbb{F}_2$ the regular representation of
$\mathfrak{S}_2$ ($\rho_1^2$) is a non-split extension of the trivial line by itself, so
$\rho_1^2 = 2\rho_2$ in $K(B_{\mathfrak{S}_2})$ (K with exact sequences, as the page writes $K$;
that step by hand): a relation with coefficients $1, -2$ for $X$ over $\mathbb{F}_2$. True over
$\mathbb{Q}$ (the reading). The refutation depends on $K$ being the group with exact sequences:
p. 6 distinguishes $K_s$ (isomorphism classes) from $K$, and pp. 27–28 write $K$; in $K_s$ the
regular representation is indecomposable and this relation does not hold. His « sans doute »
hedges the NB.

**133.50 — Question (p. 28).** For which rings $k$ is $R_k(1, *)$ the polynomial ring over
$\mathbf{Z}$ on the $\rho_i$? For $k$ local?
**Lean:** `regular_rep_F2`. Status: *conjecture* (his question). Answered for $k = \mathbb{F}_2$,
a local ring: no (the same relation); for fields of characteristic $0$: yes (Frobenius, by hand).
The « $\mathbf{Z}$ » that our transcription puts under the sum as « $i \in \mathbf{Z}$ » is an
insertion with a caret above « polynômes »: the polynomial ring « sur $\mathbf{Z}$ », as the second
transcription reads it (facsimile viewed); there is no slip in the index.

### Pages 29–33: go

**133.51 — Boxed $D = 2(P + T) - \nu^2 - \varepsilon$ (p. 29).** With $D' = 2(P' + T') - \nu^2 +
\varepsilon$, from $N = P + Q$, $N' = P' + Q'$, $\varepsilon = N - N'$, $P + P' + T + T' = \nu^2$.
**Lean:** `go_score`. Status: *proved*. The hypothesis that every point is a stone or territory (no
seki, no neutral point) is on the page as the boxed $P + P' + T + T' = \nu^2$.

**133.52 — « $\nu^2 - D' = 2(P' + T') + \varepsilon$ » (p. 29).**
**Lean:** `go_score_slip`, `go_score_slip_iff`, `go_score_slip_corrected`. Status: *corrected*:
under the page's relations it holds only when $D = 0$ (a $2 \times 2$ board with $D = 3$ refutes
it); $\nu^2 + D' = 2(P' + T') + \varepsilon$. Facsimile checked; the boxed result that follows is
right.

**133.53 — Boxed $d = 2(p + t) - \nu^2$, $D = d - \varepsilon$ (p. 30).**
**Lean:** `go_settled`. Status: *proved* ($D = d - \varepsilon$ under his NB $p + t = P + T$).

**133.54 — Question (p. 30).** Is $\varepsilon$ independent of the rest of the play? Hence the
proposal $\varepsilon = 1$.
**Lean:** none. Status: *conjecture* (his question). Partly answered by 133.56 under the
reading's model.

**133.55 — NB (p. 32).** If $A$ filled one of the two last liberties, $B$ would take $E'$, and step
by step all of $A$'s stones.
**Lean:** none. Status: *not formalised* (no model of go).

**133.56 — Who plays last (p. 33).** $t - 2\rho \leqslant t' - 2\rho'$: white plays last
($\varepsilon = 0$); otherwise black.
**Lean:** `blackLast_iff`, `blackLast`. Status: *partial*: proved in the model where, from the
settled position with black to move, each side only fills its own territory down to two eyes per
group and play stops when the player to move has no move; that model is the reading's hypothesis,
not the page's.

### Pages 35–39: formal groups

**133.57 — (I) (p. 35).** An extension of a $p$-divisible group by a smooth (or unipotent) one is
trivial.
**Lean:** none. Status: *not formalised* (no formal groups).

**133.58 — Cor. of (I) (p. 35).** For an a-toric $p$-divisible one, a direct product (both
transcriptions).
**Lean:** none. Status: *not formalised*.

**133.59 — Central (p. 35).** Every a-toric $p$-divisible subgroup is central.
**Lean:** none. Status: *not formalised*.

**133.60 — The largest a-toric subgroup (p. 35).** Quotients, existence, base change, behaviour
on subgroups and quotients (a programme).
**Lean:** none. Status: *reading to check*: the key words are illegible in ours and partly
unresolved in the second transcription, which reads the list differently.

**133.61 — NB (p. 35).** Ours: illegible beyond « que les repr. lin. sont triviales »; second
transcription: for a formal group to be $p$-divisible a-toric every linear representation must be
trivial.
**Lean:** none. Status: *reading to check*.

**133.62 — Rem. and margin (p. 35).** $(G_{0s})/\mathrm{Im}\,\mathfrak{Z}(G)$ (second:
$(G_{ab})/\mathrm{Im}\,Z(G)$) $= \pi_0$ has no a-toric part, i.e. is linear;
$\mathrm{Cent}(G/\mathrm{Cent}\,G)$ quasi-unipotent.
**Lean:** none. Status: *reading to check* (the transcriptions differ).

**133.63 — (II) (p. 35).** An extension of a smooth formal group by a $p$-divisible one is a
product up to isogeny.
**Lean:** none. Status: *not formalised*.

**133.64 — Cor. of (II) (p. 35).** $DG \cap \mathfrak{Z}(G)$ is quasi-unipotent (killed by a power
of $p$); better, $\mathrm{Cent}(\mathrm{Dér}\,G)$ is.
**Lean:** none. Status: *not formalised*.

**133.65 — Dém. (p. 35).** With $T$ the largest a-toric $p$-divisible subgroup, $G \simeq T \times
G/T$, so $DG \cap T = \{e\}$.
**Lean:** `commutator_prod_inf_left`. Status: *partial*: the step « $G \simeq T \times G/T$ with $T$
commutative $\Rightarrow DG \cap T = \{e\}$ » for abstract groups. The second transcription reads
$T$ as the $p$-divisible part of $\mathrm{Cent}\,\mathrm{Dér}\,G$.

**133.66 — Cor. (p. 35).** $G$ smooth isogenous to a product of the a-toric part by a factor … ?
**Lean:** none. Status: *not formalised* (his « ? »).

**133.67 — Question (p. 35).** Is $DG \cap \mathfrak{Z}(G)$ unipotent, i.e. without $\mu_p$ ($k$
algebraically closed)?
**Lean:** none. Status: *conjecture* (his question; not answered on the pages; unchecked).

**133.68 — « Solution » (p. 35).** $L_1 = Z(G)$, $D_1 = D(G)$, $L_0 = G/Z(G)$, $D_0 = G/D(G)$,
$\Pi_1 = L_1 \cap D_1$, $\Pi_0 = G/L_1D_1$, with $1 \to \Pi_1 \to L_1 \xrightarrow{d} L_0 \to \Pi_0
\to 1$, the same with $D_1 \to D_0$, and $D_1^{D_0} = \Pi_1$, $D_{1\,D_0} = \{e\}$.
**Lean:** `solution_labels_refuted`, `solution_seq_centre`, `solution_seq_derived`. Status:
*corrected*: with the bracket's $L_0 = G/Z(G)$ no homomorphism $L_1 \to L_0$ has kernel $\Pi_1$ for
$G = \mathbb{Z}/2$; with $L_0$ and $D_0$ swapped, both sequences are exact and the elements of
$D(G)$ fixed by conjugation are $\Pi_1$. That the bracket and the arrows are inconsistent is
certain; which to change is a choice, and the evidence runs both ways. For changing the labels:
$\theta : D_0 \to \mathrm{Aut}\,D_1$ and « $D_1^{D_0} = \Pi_1$ » need $D_0 = G/Z(G)$ acting on
$D(G)$; the arcs of p. 36 (on the facsimile, from $L_1$ to $G$ marked $D_0$, from $D_1$ to $G$
marked $L_0$) give $D_0 = G/L_1$, $L_0 = G/D_1$, but only when read with the convention of p. 45
(an arc from $N$ to $G$ marked $M' = G/N$); p. 37 boxes « $\mathrm{Cent}(G/\mathbf{Z})$
unipotent », the « $\mathrm{Cent}(D_0)$ unipotent » of p. 36 with $D_0 = G/Z$. Against: p. 36
reads in ours, unflagged, « comme $D_0 \simeq G/(G, G)$ », the bracket's $D_0$; on the facsimile
the formula is cut at the right edge of the sheet (after « $\simeq$ », a capital, « /( » and a $C$
or $G$), and the second transcription leaves it undecided. Both transcriptions have the bracket as
written. $D_{1\,D_0} = \{e\}$ is not formalised (it uses formal-group hypotheses).

**133.69 — (p. 35).** $p^\infty\Pi_1 = e$, $\mathrm{at}(\Pi_0) = \{e\}$.
**Lean:** none. Status: *not formalised*.

**133.70 — Gluing (p. 35).** $D' = D_1 \amalg_{\Pi_1} L_1$, $L' = L_0 \times_{\Pi_0} D_0$;
obstruction zero in $H^3(\Pi_0, \Pi_1)$, indeterminacy in $H^2(\Pi_0, \Pi_1)$.
**Lean:** `fibre_product_of_two_normal`. Status: *partial*: $L' = G/\Pi_1$ (the fibre product
$G/Z \times_{\Pi_0} G/D$ is symmetric in its two factors, so the labels of 133.68 do not matter
here); the obstruction and indeterminacy are not formalised (Eilenberg–Mac Lane, unchecked).

**133.70a — NB in the margin (p. 35).** $\mathrm{Im}\,\delta \simeq \hat H$, with $H$ an
algebraic group, canonical up to étale isogeny (both transcriptions; « canonique » and « mod. is.
étale » doubtful in ours).
**Lean:** none. Status: *not formalised* (no formal groups, no algebraisation); unchecked.

**133.71 — $\varphi_G$ (p. 36).** In the general situation, $(\mathrm{Cent}\,G_0) \cap
\mathrm{Ker}\,\theta \to Z^1(\Pi_0, \Pi_1)$ with kernel the image of $Z(G)$.
**Lean:** `Psi`, `Psi_mul`, `injective_Psi_iff`. Status: *partial*: this is $\Psi_G$ of p. 46
(133.90–133.91) in its first form; the general crossed situation is not formalised.

**133.72 — Boxed (p. 36).** $\mathrm{Cent}\,D_0 \cap \mathrm{Ker}\,\theta$ is quasi-unipotent !
**Lean:** none. Status: *not formalised* (formal groups; the group core is the injectivity of
133.91).

**133.73 — « Mieux » (p. 36).** $\mathrm{Cent}(D_0)$ unipotent.
**Lean:** none. Status: *reading to check* (« mieux », « aussi » doubtful; an earlier reading gave
« $G$ unipotent »).

**133.74 — Boxed list (p. 37).** $\mathrm{Cent}(\mathrm{Dér}\,G)$ unipotent,
$(G/\mathbf{Z})_{ab}$ linear, $\mathrm{Cent}(G/\mathbf{Z})$ unipotent; question
$(\mathrm{Dér}\,G)_{ab}$ unipotent? and, at the end of an arrow, « voir fin » (ours) or « voire
fini » (second transcription), the facsimile not decisive.
**Lean:** none. Status: *not formalised* (scratch). Read « voir fin », it points to an end of the
notes that no later page of the folder supplies; read « voire fini », it strengthens the question
(unipotent, or even finite).

**133.75 — $Z(E) = D(E)$ (p. 39).** For an extension $1 \to \hat G_a \to E \to \hat G_a \to 1$.
**Lean:** none. Status: *not formalised* (formal groups; such a non-commutative extension exists
only in characteristic $p$, the reading).

### Pages 41–43: algebraic groups

**133.76 — (**) (p. 41).** $M = G_{\mathrm{aff}}$ affine and $Z_{\mathrm{aff}} = 1$ characterise
the extension, and imply $Z$ central and $Z \to A$ onto.
**Lean:** none. Status: *not formalised* (Rosenlicht, cited from memory in the reading; unchecked).

**133.77 — Central extension of $A \times M$ (p. 41).** $Z \to A$ onto, so $G = Z.L$ and $L \to M$
onto; $G$ is a central extension of $A \times M$ by $\mathfrak{z} = L \cap Z$.
**Lean:** `central_ext_of_sup_eq_top`. Status: *partial*: for abstract groups ($Z$ central, $L$
normal, $L \sqcup Z = G$): $L \to G/Z$ onto, $G \to G/L \times G/Z$ onto with central kernel
$L \cap Z$. Algebraic groups not formalised.

**133.78 — Equivalent data (p. 41).** $G$ amounts to a), b); reformulated a′), b′), c′).
**Lean:** none. Status: *not formalised*.

**133.79 — $\mathrm{Ext}^1(A, \mathfrak{z}) = \mathrm{Hom}(D(\mathfrak{z}), \mathrm{Pic}_{A/k})$
(p. 41).** Rigid, since $\mathrm{Hom}(A, \mathfrak{z}) = 0$.
**Lean:** none. Status: *not formalised*. As written (both transcriptions) the target should be
$\mathrm{Pic}^0_{A/k}$: for $\mathfrak{z} = \mathbb{G}_m$, $\mathrm{Hom}(\mathbb{Z},
\mathrm{Pic}_{A/k})$ is all of $\mathrm{Pic}(A)$ and $\mathrm{Ext}^1(A, \mathbb{G}_m)$ is
$\mathrm{Pic}^0(A)$ (Weil–Barsotti, by hand; reference unchecked). His p. 42 notes the
factorisation through $\mathrm{Pic}^0$ for the infinitesimal part.

**133.80 — $Z_{\mathrm{aff}}$ (p. 42).** $Z_{\mathrm{aff}}$ is the largest quotient $\mathfrak{z}_1$
of $\mathfrak{z}$ with trivial pushed extension, $= D(\mathrm{Ker}\,\varphi)$; so
$Z_{\mathrm{aff}} = 1 \iff \mathrm{Ker}\,\varphi = 1$.
**Lean:** none. Status: *not formalised*.

**133.81 — 1°) characteristic 0 (p. 42).** $\mathfrak{z}_u = W(t)$, $\varphi_0 : t \to
t_{\mathrm{Pic}} = H^1(A, \mathcal{O}_A)$, $\varphi_1 : \Gamma \to \mathrm{Pic}$, both injective;
the data amount to $(t, \Gamma)$.
**Lean:** none. Status: *not formalised*. The page says the data amount to $(t, \Gamma)$ « par
dualité »; the canonical form has $\varphi_0$ defined on $t^\vee$ (the reading), and a map from $t$
is the same datum after a choice of basis: a non-canonical identification, not an error.

**133.82 — 2°) characteristic $p$ (p. 42).** « Bien connu »: $(Z_{\mathrm{aff}})_u$ isogenous to
$\mathfrak{z}_u$, so $\mathfrak{z}_u$ finite; the data amount to $(\tau, \Gamma)$.
**Lean:** none. Status: *not formalised*.

**133.83 — NB, which $\mathfrak{z}$ (p. 43).** a) always (even with $L$ commutative); b) in
characteristic $0$ always, in characteristic $p$ iff $\mathfrak{z}_u$ finite ($k$ algebraically
closed).
**Lean:** none. Status: *not formalised*. With his $\mathrm{Pic}_{A/k}$ the statement stands; with
the $\mathrm{Pic}^0$ of 133.79, over $\overline{\mathbb{F}}_p$ $\mathfrak{z}_m$ must be finite too
(the reading).

**133.84 — NB, constructibility (p. 43).** The construction of $G_{\mathrm{aff}}$ is not
« constructible » in general (an extension of an abelian scheme by $\mathbb{G}_a$, non-trivial at
a point of characteristic $0$); it is in equal residue characteristic.
**Lean:** none. Status: *not formalised* (finding `133-affine-quotient-not-constructible`).

**133.85 — Reformulation (p. 43).** Give $L$, $A$ and $D(\mathrm{Cent}\,L) \to \mathrm{Pic}_{A/k}$.
**Lean:** none. Status: *not formalised*.

### Pages 45–53: two crossed modules, one group

**133.86 — The data (p. 45).** I, II, III; reconstruct $K = G/\mathfrak{z} \simeq \mathrm{Im}(G \to M
\times M')$ and $H = \mathrm{Im}(N \times N' \to G)$; the squares « cocart » and « cart ».
**Lean:** `fibre_product_of_two_normal`. Status: *partial*: the cartesian square ($G \to M \times
M'$ has kernel $N \cap N'$ and image the fibre product over $\pi_0$); the cocartesian one not.

**133.87 — Obstruction (p. 45).** In $H^3(B_{\pi_0}/X, \pi_1)$, indeterminacy $H^2 =
\underline{\mathrm{Extop}}(\pi_0, \pi_1)$.
**Lean:** none. Status: *not formalised* (Eilenberg–Mac Lane; unchecked).

**133.88 — Central, cocentral (p. 45).** $N'$ central $\iff \Theta'$ trivial; $N$ cocentral
$\iff M'$ commutative, i.e. $N \supset DG$.
**Lean:** `le_center_iff_conj_trivial`, `commutator_le_iff_comm`. Status: *proved*.

**133.89 — Reduction of $\mathcal{C}'$ (p. 45).** Then $\mathcal{C}'$ is a homomorphism $N' \to M'$
of commutative groups, $\pi_0$ acts trivially on $\pi_1$, with no further compatibility.
**Lean:** none. Status: *not formalised*.

**133.90 — $\mathfrak{Z}$, $\varphi_G$, $\Psi_G$ (p. 46).** $\mathfrak{Z} =
[\mathrm{Cent}(K)/(N'/\pi_1)] \cap \mathrm{Ker}\,\Theta$, $N' \subset \mathrm{Cent}\,G \subset
\overline{N'}$, the homomorphism $\Psi_G : \mathfrak{Z} \to \mathrm{Hom}(\pi_0, \pi_1)$.
**Lean:** `Zfrak`, `Psi`, `Psi_mul`. Status: *proved*.

**133.91 — Boxed (p. 46).** $N' = \mathrm{Cent}\,G \iff \Psi_G$ injective.
**Lean:** `injective_Psi_iff`. Status: *proved* (only $N' \subset \mathrm{Cent}\,G$ is used).

**133.92 — $c_E$ (p. 48).** The commutator pairing of a central extension $E$ of $\pi_0$ by
$\pi_1$ is alternating, zero iff $E$ is commutative.
**Lean:** `commPairing_mul_left`, `cE_well_defined`. Status: *proved* (alternating and « nulle
ssi commutative » are Mathlib's `commutatorElement_self` and `commutatorElement_eq_one_iff_mul_comm`).

**133.93 — « On doit trouver, au signe près » (p. 48).** $\Psi_{G_1} = \Psi_G + \tilde c_E\,\alpha$;
restrict to the $E$ making it injective.
**Lean:** `commutator_G1`, `Psi_G1`. Status: *partial*: an identity of commutators in $G_1$, with
the sign fixed; the identification of the crossed modules of $G_1$ with those of $G$ is not
formalised.

**133.94 — Margin (p. 48).** « On suppose $\pi_0$ commutatif ici. Que dire sinon ? »
**Lean:** none. Status: *not formalised* (in the problem of p. 35, $N \supset DG$ makes $\pi_0$
commutative: `pi0_comm`).

**133.95 — b) (p. 50).** $\mathfrak{Z}_0 = \mathrm{Ker}(\mathfrak{Z} \to \pi_0)$, $\Psi_0$
independent of $G_1$; b) $\Psi_0$ injective, « cela exprime que » $N' = \mathrm{Cent}(H)$.
**Lean:** none. Status: *reading to check*: the second transcription reads the middle of the
sentence as struck, and his margin has « (annulé ?) ». As written only one direction holds; the
reading's correction is $N' = H \cap \mathrm{Cent}\,G$.

**133.96 — c) (p. 51).** $\overline\Psi_{G_1}$ injective, a condition depending on $G_1$; the
sentence on $E_G \in \underline{\mathrm{Extop}}(\pi_0, \pi_1)$ is unfinished.
**Lean:** none. Status: *not formalised*.

**133.97 — $N = DG$ (pp. 51–52).** a) $N \supset DG \iff M'$ commutative; $\mathcal{D} =
(N_{\mathrm{comm}})_M$; $\lambda_G : \pi_0 \otimes \pi_0 \to \mathcal{D}$ alternating; $N/DG \simeq
\mathcal{D}/\lambda_G(\pi_0 \otimes \pi_0)$; $N = DG \iff \lambda_G$ surjective.
**Lean:** `Dcal`, `lam`, `lam_mul_left`, `lam_mul_right`, `lam_self`, `lam_swap`,
`eq_commutator_iff_lam_surjective`. Status: *proved*: the boxed « iff ». The isomorphism
$N/DG \simeq \mathcal{D}/\lambda_G(\pi_0 \otimes \pi_0)$ itself is not stated in Lean; it holds by
hand (the image of $\lambda_G$ is $DG/[G, N]$).

**133.98 — $\lambda_{G_1} = \lambda_G + \beta c_E$ (p. 52).**
**Lean:** `lam_G1`, `commutator_G1`. Status: *partial*: as for 133.93.

**133.99 — b) (p. 53).** $\mathcal{D}_0 = \mathrm{Coker}(\pi_1 \to \mathcal{D})$, $\lambda_0$
independent of $G$; b) $\lambda_0$ surjective, « i.e. » $N/\pi_1 = DK$, « ou encore » $dN = DM$
(« vérifier » in the margin).
**Lean:** `map_eq_map_iff_of_le`. Status: *partial*: his « vérifier », $dN = DM \iff N/\pi_1 =
DK$ given $N \supset DG$, is proved; « $\lambda_0$ surjective $\iff$ » these is not formalised.

**133.100 — c) (p. 53).** $P = \mathrm{Ker}\,\lambda_0$, $\overline\lambda_G : P \to \pi_{1*}$ onto;
$\overline\lambda_{G_1} = \overline\lambda_G + p\,c_E\,i$.
**Lean:** none. Status: *not formalised*.

## 4. Status table

| No. | Page | Label | Content | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|---|
| 133.1 | 2 | — | obstruction in $\mathrm{Ext}^1$ mod $\delta^{(1)}$ | — | — | not formalised | Groups undefined on the page. |
| 133.2 | 2 | — | pentagon | — | — | not formalised | Drawn, nothing asserted; Mathlib's monoidal axiom. |
| 133.3 | 3 | Je dis que | $w_1 = \partial(-1)$, $w_2 \equiv c_1$ | — | — | not formalised | His « ? » on $c_1$. |
| 133.4 | 3 | — | $\eta^2 + w_1\eta + w_2 = 0$ | — | — | not formalised | $W^*$ undefined. |
| 133.5 | 3 | — | $(1+y)(1+y+\alpha)$ | $2 = 0$ | `sw_identity` | proved | |
| 133.6 | 3 | — | change-of-rings spectral sequence | — | — | not formalised | Abutment the reading's. |
| 133.7 | 5 | NB | $WG(S)$ pre-λ-ring, augmented | — | — | not formalised | No $WG$. |
| 133.8 | 5 | NB | even rank when $2$ not invertible | $S$ connected | `even_finrank_of_two_eq_zero`, `det_eq_zero_of_alternating` | partial | Field with $2 = 0$. |
| 133.9 | 5 | NB | ring with unit | $2$ invertible | — | not formalised | |
| 133.10 | 5 | j'ignore si | $WG(S)$ a λ-ring? | $2$ invertible | — | conjecture | Question; positive answers cited from memory, unchecked; $\lambda^{i-1}$ for $\lambda^i$. |
| 133.11 | 5 | NB | reduction to $B_{O(m)}$ | — | — | not formalised | |
| 133.12 | 6 | il n'est pas clair | α factors through $K(S)$? | — | — | conjecture | Doubt; no in general (reading, by hand). |
| 133.13 | 6 | NB | $q \perp -q \simeq H(M)$ | $2$ invertible | `nonempty_isometryEquiv_dualProd_of_invertible_two`, `hyperbolicOfBilinLift` | partial | Modules over a ring; his argument. |
| 133.14 | 7 | Laborde dixit | $q \perp -q \simeq H(M)$ | $S$ affine | `nonempty_isometryEquiv_dualProd_of_projective`, `exists_bilin_lift_of_projective` | proved | Reading's proof; Book II « Lazard or Laborde ». |
| 133.15 | 7 | — | not on $B_{O(n)}$ | $n \geqslant 1$ | — | not formalised | His claim, unproved. |
| 133.16 | 7 | à vérifier | $W(S)$ by $\alpha(E)$, $\alpha(F)$ | — | — | not formalised | Checked by hand (reading). |
| 133.17 | 7 | NB | with Witt cancellation | over a field | — | not formalised | No Witt cancellation in Mathlib. |
| 133.18 | 7 | — | $W(S)$ ring, augmented mod 2 | — | `finrank_dualProd` | partial | Even rank only. |
| 133.19 | 7 | question | λ passes to $W(S)$? | — | — | conjecture | No (reading, by hand). |
| 133.20 | 8 | — | Stiefel–Whitney class $w$ | strictly local, $2$ invertible | — | not formalised | |
| 133.21 | 8 | NB | λ-homomorphism | — | — | not formalised | |
| 133.22 | 18 | boxed | $\sigma_{-t}\lambda_t = 1$ | $G$-sets | `no_equivariant_sq_eq_sym2_add_pow2` | refuted | $G = \mathbb{Z}/2$; marks by hand. |
| 133.23 | 18 | — | $E \times E \simeq \sigma^2 + \lambda^2$ | $G$-sets | `no_equivariant_sq_eq_sym2_add_pow2` | refuted | |
| 133.24 | 18 | — | $\sigma^2 = \lambda^2 + E$ | — | `sym2EquivSumPow2`, `sym2EquivSumPow2_map` | proved | |
| 133.25 | 18 | boxed | $2\lambda^2 + E = E^2$ | $G$-sets | `no_equivariant_two_pow2_add_eq_sq` | refuted | True for cardinalities. |
| 133.26 | 18 | — | $\sigma_t(L) = (1 - tL)^{-1}$ | — | `sigma_series_mul_one_sub` | proved | |
| 133.27 | 18 | boxed | $\mathcal{E}(G) \hookrightarrow R(G)$ | — | — | reading to check | $\mathcal{E}(G)$ undefined; $R_{\mathbb{Q}}$ / $R_{\mathbb{C}}$. |
| 133.28 | 18 | — | $\lambda^i(xy) = ?$ | — | — | not formalised | |
| 133.29 | 19 | — | $k_*(G)$ graded algebra | — | — | not formalised | No Burnside ring. |
| 133.30 | 19 | NB | $\tau^0 = 1$, $\tau^1 = \mathrm{cl}_0$ | — | `uniqueEmbFinZero`, `embFinOneEquiv` | proved | |
| 133.31 | 19–20 | Prop | $\tau^*(E \sqcup F) = \tau^*(E)\tau^*(F)$ | — | `embSumEquiv`, `embSumEquiv_comp`, `card_emb_sum` | partial | Induction step not. |
| 133.32 | 20 | Cor | $\tau^*$ on $k_0(G)$ | — | — | not formalised | |
| 133.33 | 20 | — | $q_H$, $q^n_H$ | — | — | reading to check | ${}^H E$ (ours) or $H\backslash E$ (second). |
| 133.34 | 21 | — | $T^*(E \sqcup F) = T^*(E)T^*(F)$ | — | — | not formalised | |
| 133.35 | 21 | — | $\mathrm{Hom}(I_n, E) = \coprod_Q \mathrm{Mon}(Q, E)$ | — | `funEquivSigmaEmb`, `kerSetoid_comp` | partial | $\mathfrak{S}_n$-action not. |
| 133.36 | 22 | — | count of partitions of type $\alpha$ | — | — | not formalised | Classical. |
| 133.37 | 23 | — | $\mathcal{H}$ a prétopos | — | — | reading to check | « para-topos » (second). |
| 133.38 | 23 | a) | $I \mapsto h_I$ fully faithful | — | Mathlib `CategoryTheory.coyoneda_full` | proved | Yoneda. |
| 133.39 | 23–24 | Prop | $h_I$ connected; components of $H_J$ | — | `embedding_connected`, `funEquivSigmaEmb`, `kerSetoid_comp` | proved | |
| 133.40 | 24 | — | special ⟺ summand of an $H_I$ | — | `not_injective_two_pt_to_pow`, `not_injective_comp` | refuted | $2h_{\{1\}}$; sums of $H_I$ meant. |
| 133.41 | 24 | Stabilités | sums, limits, composites | — | — | not formalised | |
| 133.42 | 25 | — | distinguished functors | — | — | not formalised | |
| 133.43 | 25 | margin | $\coprod \mathrm{Mon}(I_n, E) \wedge^{\mathfrak{S}_n} X_n$ | — | — | not formalised | |
| 133.44 | 25 | a), b) | équivalences: 2 of 3, base change | — | `IsEventuallyBijective.comp`, `IsEventuallyBijective.of_comp_left`, `IsEventuallyBijective.of_comp_right`, `IsEventuallyBijective.pullback` | proved | |
| 133.45 | 26 | — | $\Omega$ not full | — | `not_injective_fold` | proved | |
| 133.46 | 27 | — | $\tau^n(\xi) = \sum \Sigma_\alpha \rho^\alpha$ | — | — | not formalised | No K-theory of topoi. |
| 133.47 | 27 | margin | direct sum for $\xi$ effective? | — | — | conjecture | Question; Schur–Weyl (reading). |
| 133.48 | 28 | Corollaire | $\lambda^n$, Adams as coefficients | — | — | not formalised | Needs 133.49 (over $\mathbb{Q}$). |
| 133.49 | 28 | NB | $\rho^\alpha$ linearly independent | — | `regular_rep_F2` | refuted | $\rho_1^2 = 2\rho_2$ over $\mathbb{F}_2$ in $K$ (not $K_s$); K step by hand. |
| 133.50 | 28 | Question | $R_k(1, *)$ polynomial? | $k$ local | `regular_rep_F2` | conjecture | No for $\mathbb{F}_2$; yes in char. 0. |
| 133.51 | 29 | boxed | $D = 2(P + T) - \nu^2 - \varepsilon$ | — | `go_score` | proved | |
| 133.52 | 29 | — | $\nu^2 - D' = 2(P' + T') + \varepsilon$ | — | `go_score_slip`, `go_score_slip_iff`, `go_score_slip_corrected` | corrected | $\nu^2 + D'$; facsimile. |
| 133.53 | 30 | boxed | $d = 2(p + t) - \nu^2$, $D = d - \varepsilon$ | $p + t = P + T$ | `go_settled` | proved | |
| 133.54 | 30 | ! | $\varepsilon$ independent of play? | — | — | conjecture | Question. |
| 133.55 | 32 | NB | filling an eye loses all | — | — | not formalised | |
| 133.56 | 33 | — | who plays last | — | `blackLast_iff`, `blackLast` | partial | Model is the reading's. |
| 133.57 | 35 | (I) | $p$-divisible by smooth trivial | — | — | not formalised | No formal groups. |
| 133.58 | 35 | Cor | a-toric: direct product | — | — | not formalised | |
| 133.59 | 35 | — | a-toric $p$-divisible central | — | — | not formalised | |
| 133.60 | 35 | — | largest a-toric subgroup | — | — | reading to check | Illegible. |
| 133.61 | 35 | NB | linear representations trivial | — | — | reading to check | Transcriptions differ. |
| 133.62 | 35 | Rem, margin | $\pi_0$ linear; $\mathrm{Cent}(G/\mathrm{Cent}\,G)$ | — | — | reading to check | Transcriptions differ. |
| 133.63 | 35 | (II) | product up to isogeny | — | — | not formalised | |
| 133.64 | 35 | Cor | $DG \cap \mathfrak{Z}(G)$ quasi-unipotent | — | — | not formalised | |
| 133.65 | 35 | Dém | $DG \cap T = \{e\}$ | $G \simeq T \times G/T$ | `commutator_prod_inf_left` | partial | Group core. |
| 133.66 | 35 | Cor | isogenous to a product … ? | — | — | not formalised | His « ? ». |
| 133.67 | 35 | Question | $DG \cap \mathfrak{Z}(G)$ unipotent? | $k$ alg. closed | — | conjecture | Open on the pages. |
| 133.68 | 35 | Solution | the two exact sequences | — | `solution_labels_refuted`, `solution_seq_centre`, `solution_seq_derived` | corrected | $L_0$, $D_0$ swapped. |
| 133.69 | 35 | — | $p^\infty\Pi_1 = e$, $\mathrm{at}(\Pi_0) = e$ | — | — | not formalised | |
| 133.70 | 35 | — | $D'$, $L'$; $H^3$, $H^2$ | — | `fibre_product_of_two_normal` | partial | $L' = G/\Pi_1$ only. |
| 133.70a | 35 | NB, margin | $\mathrm{Im}\,\delta \simeq \hat H$ | — | — | not formalised | Formal groups. |
| 133.71 | 36 | — | $\varphi_G$, kernel image of $Z(G)$ | — | `Psi`, `Psi_mul`, `injective_Psi_iff` | partial | p. 46's form. |
| 133.72 | 36 | boxed | $\mathrm{Cent}\,D_0 \cap \mathrm{Ker}\,\theta$ quasi-unipotent | — | — | not formalised | |
| 133.73 | 36 | — | $\mathrm{Cent}(D_0)$ unipotent | — | — | reading to check | |
| 133.74 | 37 | boxed | unipotence list; question | — | — | not formalised | Scratch. |
| 133.75 | 39 | — | $Z(E) = D(E)$ | — | — | not formalised | |
| 133.76 | 41 | (**) | $G_{\mathrm{aff}}$, $Z$ central, $Z \to A$ onto | — | — | not formalised | |
| 133.77 | 41 | — | central extension of $A \times M$ | — | `central_ext_of_sup_eq_top` | partial | Abstract groups. |
| 133.78 | 41 | — | equivalent data a)–c′) | — | — | not formalised | |
| 133.79 | 41 | — | $\mathrm{Ext}^1(A, \mathfrak{z}) = \mathrm{Hom}(D(\mathfrak{z}), \mathrm{Pic})$ | — | — | not formalised | $\mathrm{Pic}^0$ meant (by hand). |
| 133.80 | 42 | — | $Z_{\mathrm{aff}} = D(\mathrm{Ker}\,\varphi)$ | — | — | not formalised | |
| 133.81 | 42 | 1°) | characteristic $0$ | — | — | not formalised | $t$ for $t^\vee$: non-canonical. |
| 133.82 | 42 | 2°) | characteristic $p$ | — | — | not formalised | |
| 133.83 | 43 | NB | which $\mathfrak{z}$ occur | $k$ alg. closed | — | not formalised | |
| 133.84 | 43 | NB | $G_{\mathrm{aff}}$ not constructible | — | — | not formalised | Finding. |
| 133.85 | 43 | Reformulation | $D(\mathrm{Cent}\,L) \to \mathrm{Pic}$ | — | — | not formalised | |
| 133.86 | 45 | — | $K$, $H$; cart, cocart | — | `fibre_product_of_two_normal` | partial | Cart square. |
| 133.87 | 45 | — | obstruction $H^3$, indeterminacy $H^2$ | — | — | not formalised | |
| 133.88 | 45 | — | central ⟺ $\Theta'$ trivial; $N \supset DG$ ⟺ $M'$ comm. | — | `le_center_iff_conj_trivial`, `commutator_le_iff_comm` | proved | |
| 133.89 | 45 | — | reduction of $\mathcal{C}'$ | — | — | not formalised | |
| 133.90 | 46 | — | $\mathfrak{Z}$, $\Psi_G$ | $N' \subset \mathrm{Cent}\,G$ | `Zfrak`, `Psi`, `Psi_mul` | proved | |
| 133.91 | 46 | boxed | $N' = \mathrm{Cent}\,G \iff \Psi_G$ injective | — | `injective_Psi_iff` | proved | |
| 133.92 | 48 | — | $c_E$ alternating, zero iff comm. | — | `commPairing_mul_left`, `cE_well_defined` | proved | |
| 133.93 | 48 | on doit trouver | $\Psi_{G_1} = \Psi_G + \tilde c_E\alpha$ | — | `commutator_G1`, `Psi_G1` | partial | Identity of commutators. |
| 133.94 | 48 | margin | $\pi_0$ not commutative? | — | — | not formalised | |
| 133.95 | 50 | b) | $\Psi_0$ injective, $N' = \mathrm{Cent}(H)$ | — | — | reading to check | Struck in Book II; « (annulé ?) ». |
| 133.96 | 51 | c) | $\overline\Psi_{G_1}$ injective | — | — | not formalised | Unfinished. |
| 133.97 | 51–52 | — | $N = DG \iff \lambda_G$ surjective | $N' \subset \mathrm{Cent}\,G$ | `Dcal`, `lam`, `lam_mul_left`, `lam_mul_right`, `lam_self`, `lam_swap`, `eq_commutator_iff_lam_surjective` | proved | The iso $N/DG \simeq \mathcal{D}/\mathrm{Im}\,\lambda_G$ by hand. |
| 133.98 | 52 | — | $\lambda_{G_1} = \lambda_G + \beta c_E$ | — | `lam_G1`, `commutator_G1` | partial | As 133.93. |
| 133.99 | 53 | b), vérifier | $\lambda_0$ onto; $dN = DM \iff N/\pi_1 = DK$ | $N \supset DG$ | `map_eq_map_iff_of_le` | partial | « vérifier » proved. |
| 133.100 | 53 | c) | $\overline\lambda_G$ onto; dependence on $E$ | — | — | not formalised | |

## 5. Divergences and doubts

1. **False** (133.22, 133.23, 133.25, p. 18). The boxed $\sigma_{-t}(E)\lambda_t(E) = 1$, the
   underlined $E \times E \simeq \sigma^2(E) + \lambda^2(E)$ and the boxed $2\lambda^2(E) + E = E^2$
   fail for $G$-sets ($G = \mathbb{Z}/2$ on itself); they hold for cardinalities, which is all the
   page checks. The setting ($G$-sets) is read from « $G$ $E$ » on the leaf and from p. 19; for
   $G$ trivial nothing is false. Page 18 is a scratch sheet of formulas without a sentence: the
   identities were under trial, not published. The next pages keep the action of $\mathfrak{S}_n$ on
   $\mathrm{Mon}(I_n, E)$, which is what these identities lose (the reading).
2. **False** (133.40, p. 24). « Sommandes directs … de foncteurs de la forme $H_I$ » (facsimile and
   both transcriptions): sums of $H_I$ are needed.
3. **False** (133.49, p. 28). Linear independence of the $\rho^\alpha$ fails over $\mathbb{F}_2$;
   his « sans doute » hedges it.
4. **Slip** (133.52, p. 29). $\nu^2 - D'$ for $\nu^2 + D'$; the boxed results are right.
5. **Labels** (133.68, p. 35). The bracket gives $L_0 = G/Z(G)$, $D_0 = G/D(G)$; the arrows and
   « $D_1^{D_0} = \Pi_1$ » need the converse. Both transcriptions agree on the bracket. The arcs of
   p. 36 support the swap only with the convention of p. 45; our p. 36 « comme $D_0 \simeq
   G/(G, G)$ », cut at the edge of the sheet, goes the other way.
6. **By hand, not in Lean** (133.79, p. 41). $\mathrm{Pic}_{A/k}$ for $\mathrm{Pic}^0_{A/k}$.
   (133.81, p. 42: $t$ for $t^\vee$ is a non-canonical identification « par dualité », not an
   error.)
7. **Not called false.** 133.95 (p. 50): only one direction of « $\Psi_0$ injective $\iff N' =
   \mathrm{Cent}(H)$ » holds, but the passage carries « (annulé ?) » and is partly struck in the
   second transcription: *reading to check*. 133.10: the arguments $\lambda^{i-1}$ of $P_i$ are in a
   question with an illegible argument. 133.27: $\mathcal{E}(G)$ undefined.
8. **Questions answered since or by the reading, by hand**: 133.12 (no), 133.19 (no), 133.47 (not
   in the basis $\rho^\alpha$), 133.50 (no for $\mathbb{F}_2$, in Lean; yes in characteristic 0).
