# Chapter 8 — Motives and Hodge theory (folder 18)

*Motifs et théorie de Hodge*: handwritten notes, undated (the archive gives « à partir de
1969 – vers 1972 »), folder 18 (61 leaves; 36 in his hand, the rest foreign typescripts used as
paper). Lean: `Grothendieck/AlgebraicGeometry/Folder18.lean`,
`Grothendieck/AlgebraicGeometry/Folder18Coboundary.lean`,
`Grothendieck/AlgebraicGeometry/Folder18Lattices.lean`,
`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`.
[Back to the register](README.md).

## 1. What the chapter does

Five runs, each opened by a cover in his hand, on one question: how the realisations of a motive
(Betti, de Rham, Hodge, $\ell$-adic, crystalline) are compared, and what the comparisons cost in
periods. Pages 4–8: two parallel lists of conjectural descriptions of motives (over a number
field, and for $p$-divisible groups over a local field), an extension with two splittings, and the
Tate twist of mixed Hodge structures. Pages 10–12: the comparisons as torsors $P$, $P'$, $P''$, a diagram of
transcendence bounds and the boxed « Conj. de transcendance forte » $\deg\mathrm{tr}\,
k(\alpha,\beta)/k = g + u$ (p. 10), the struck conjecture $\deg\mathrm{tr}\, k(g_0) = \dim G - 1$
(p. 11; both today Grothendieck's period conjecture), and three questions on elliptic curves. Pages 14–28: the analytic and topological
fundamental classes differ by $(2i\pi)^p$, for cycles, proper maps and correspondences; over a
field abstractly isomorphic to $\mathbb{C}$ the choice is that of $\sqrt{-1}$. Pages 31–40: real
Hodge theory, the real Frobenius $f_\infty$, the period torsor of a motive over $\mathbb{R}$ as the
form of $G$ twisted by $f_\infty$, and a Hodge decomposition for each archimedean topology. Pages
42–61: lattices $M^\mathbb{Z}_v$ at the places of $k$, a transcendence bound $(n-1)\dim G$, the
strengthened Tate conjecture, and a Galois 1-cocycle $\varphi_v : \mathrm{Gal}(k/k_0) \to G(k)$
whose change of place is a coboundary (p. 61).

Mathlib has Weierstrass $\wp$ and period pairs, algebraic independence, group actions and
group cohomology in low degree; it has no motives, no Hodge structures, no comparison
isomorphisms, no Mumford–Tate groups, no singular cohomology. In Lean (step 7 of #235, GAP #299):
the elliptic case of the period conjecture, as a statement (p. 12); the algebraic core of the real
Frobenius (pp. 26–37: the two real structures, $f h(\lambda) f^{-1} = h(\bar\lambda)$, the cocycle
on $\mathbb{Z}/2$, $\mathbb{R}(\gamma) = \mathbb{R}(\alpha)$); the lemma of p. 48 for $GL_n$ (Baire);
and the group theory of the lattices and cocycles of pp. 54–61. Two statements are false as
written and refuted in Lean: the identification $H^*(X(\mathbb{R}), \mathbb{Q}) = V^f$ of p. 34
(a conic without real point) and the bracketed chain of p. 35 with the Remarque of p. 37
($\mathbb{Q}(-1) \otimes \varepsilon$). The comparisons of fundamental classes (pp. 14–28) and the
Hodge decompositions (pp. 31, 38–40) are classical Hodge theory, not formalised.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| $T_B$, $T_{DR}$, $T_{Hdg}$; Betti( ), DR( ) | fibre functors (realisations) | — |
| $G$, $G_{M,\xi_0}$, $\mathrm{Aut}_\otimes(T_B)$ | motivic Galois (Mumford–Tate) group | the group `A` of `Folder18Coboundary.lean` |
| $P = \mathrm{Isom}(T_B \otimes k, T_{DR})$, $P'$, $P''$ | period torsors | — |
| $\alpha, \beta, \gamma$; $K = k(\alpha,\beta)$ (p. 10) | comparison points, $\beta$ a Levi point; the field they generate | — |
| $g, u, b, \ell$ (p. 10) | $\dim G$, $\dim U'$, $\dim B'$, $\dim L'$ ($u + \ell = b$) | — |
| $G''$ (ours), $G^{u}$ (Book II) (p. 11) | the group of dimension $\dim G - 1$ | — |
| $P_{\mathrm{top}}$, $P_{\mathrm{an}}$, $P_{\mathrm{alg}}$, $a^p(X)$ | cycle class maps, cycles of codim. $p$ | — |
| $\xi = \xi_K$ (pp. 26–28) | integral Betti functor over $K \simeq \mathbb{C}$ | — |
| $f_\mathbb{R} = f_\infty$ | real Frobenius $F_\infty$ | `frob` (Artin–Tate model) |
| $S_\mathbb{R}$, $U_\mathbb{R}$, $i = j$ | Deligne torus, its circle, $h : S \to G_\mathbb{R}$ | — |
| $\varepsilon$ (p. 35) | character of $G$ on the Tate motive | `atChar` |
| $W$, « Betti tordu » (p. 34) | twisted Betti subspace | `inter_twisted_eq` |
| $M^\mathbb{Z}_v$, $M^{\mathbb{A}_\mathbb{C}}$, $G(\mathbb{A}_\mathbb{C})$ | lattice at a place, adelic module | — |
| $\varphi_v$, $\psi_v = \varphi_v^{-1}$ (p. 56) | Galois 1-cocycle (his convention) | `IsCocycle`, `IsCocycleStd` |
| $\varphi_w(\sigma) = g^\sigma_\infty\varphi_v(\sigma)g_\infty^{-1}$ (p. 61) | coboundary | `Cohomologous` |
| periods and quasi-periods of an elliptic curve | $\omega_1, \omega_2, \eta_1, \eta_2$ | `PeriodPair`, `eta₁`, `eta₂`, `HasCM` |

## 3. Results, in the order of the pages

Our transcription is `transcripts/18/batch-0{1,2,3,4}.fr.tex`; the second transcription is
Book II (scan = page + 1, checked on pp. 12 and 35). The modernised reading is
`transcripts/18/18.modern.tex`. The folder has few labels: a statement here is a labelled one
(Conjecture, Corollaire, Question, Remarque, Lemme), a boxed formula, or an assertion he sets out
as a result.

**18.1 — Descriptions conjecturales (p. 4).** Six conjectural descriptions of the category of
motives over a number field (double lattice Betti–de Rham, Betti–Hodge, Hodge structure,
Betti–Gauss–Manin, Betti–Tate, filtered crystalline de Rham), and four for $p$-divisible groups
(« pseudo-motifs ») over a local field (Hodge structure, double lattice Tate–Hodge, $\ell$-adic
Galois module, filtered crystal with $\sigma$-semilinear action), closing on « Pourquoi remplacer
1', 4' ?? ».
**Lean:** none. Status: *conjecture* (a programme of conjectural descriptions, not precise
statements). For $p$-divisible groups the comparison is today $p$-adic Hodge theory; step 10 records
what is settled.

**18.2 — Two splittings of an extension (p. 5).** For $1 \to G'(\mathbb{Q}) \to E \to \pi \to 1$
with splittings $\sigma_1$, $\sigma_2$ corrected by $u : \pi \to G(\mathbb{Q}_p)$ and $j_2\chi$:
$\sigma_1(\gamma)^{-1}\sigma_2(\gamma) = u(\gamma)\, j_2(\chi(\gamma^{-1}))$; on $\ker\chi$ this is
$u$; $\ker u = \{\chi = 1, \varphi = 1\}$; $\Pi_1 = \pi/\ker u$.
**Lean:** none. Status: *reading to check*. Two arrow labels ($p$, $j_1$) and most of the prose are
doubtful in ours; the setting is not recoverable from the leaf.

**18.3 — Twist de Tate sur structures de Hodge mixtes (p. 8).** $W_i(\mathcal{E}(-1)) =
W_{i-2}(\mathcal{E})$, $F^i(\mathcal{E}(-1)) = F^{i-1}(\mathcal{E})$; $\mathrm{Gr}^W_i$ of the twist
is the twist of $\mathrm{Gr}^W_i$; the general twist by $W_{i+2n}$, $F^{i+n}$.
**Lean:** none. Status: *reading to check*. The general twist is « $\mathcal{E}(-n)$ » in ours
(wrong sign; the reading calls it a slip of the leaf) and « $\mathcal{E}(n)$ » in Book II (right
sign). The $\mathrm{Gr}$ formula as written in both has the right side of weight $i + 2$;
$\mathrm{Gr}^W_{i-2}$ is meant (the reading's correction).

**18.4 — Three torsors (p. 10).** $P = \mathrm{Isom}(T_B \otimes k, T_{DR})$, $P' =
\mathrm{Isom}(T_{DR}, T_{Hdg})$, $P'' = \mathrm{Isom}(T_{Hdg}, T_B \otimes k)$, composition maps
$P \times P' \to P''$ and cyclically, $\beta\alpha = \gamma^{-1}$, $\gamma\beta = \alpha^{-1}$,
$\alpha\gamma = \beta^{-1}$; $\mathrm{Big} \to \mathrm{Fil}$ is a torsor under a unipotent group;
$U' \subset B' \subset G'$, $B'/U' \simeq L'$ with a central $G_m$.
**Lean:** `cycle_relations` in `Grothendieck/AlgebraicGeometry/Folder18Lattices.lean`. Status:
*partial*. Proved: the three relations $\beta\alpha = \gamma^{-1}$, $\gamma\beta = \alpha^{-1}$,
$\alpha\gamma = \beta^{-1}$ are equivalent (each says the triangle commutes). Not formalised: the
torsors $P, P', P''$ and their composition maps, and Big over Fil as a torsor under a unipotent
group (standard: splittings of a filtration form a torsor under its unipotent radical); Mathlib has
no fibre functors. The lower half of the leaf (the diagram of bounds and the boxed conjecture) was
missing from our transcription until the revision of 20 December 2026; it is 18.45.

**18.45 — Conj. de transcendance forte (p. 10, boxed).** Numbered after the last row (added after
the review). With $\varphi = q(\alpha) \in \mathrm{Fil}(\mathbb{C})$, $\psi = r(\gamma) \in
\mathrm{Big}(\mathbb{C})$, $g = \dim G$, $u = \dim U'$, $b = \dim B'$, $\ell = \dim L'$ ($u + \ell =
b$), and $K = k(\alpha,\beta) = k(\beta,\gamma) = k(\gamma,\alpha)$, a boxed diagram bounds the
transcendence degrees: $K$ over $k(\gamma)$ and over $k(\alpha)$ by $u$, over $k(\beta)$ by $g$;
$k(\gamma)/k(\psi) \le \ell$, $k(\alpha)/k(\varphi) \le b$, $k(\beta)/k \le u$, $k(\psi)/k(\varphi) \le
u$, $k(\varphi)/k \le g - b$, and the same over $\mathbb{Q}$ for $\mathbb{Q}(\psi)$, $\mathbb{Q}(\varphi)$;
$(2i\pi)^n \in k(\alpha)$ if $\mathbb{Q}(-n)$ is an object of $M$. Then, boxed and not struck: if
$k \subset \overline{\mathbb{Q}}$, then (a « ? » after « alors », doubtful) $\deg\mathrm{tr}\, K/k =
g + u$, with seven consequences: $k(\alpha)/k$ and $k(\gamma)/k$ of degree $g$, $k(\beta)/k$ of degree
$u$, $K/k(\beta)$ of degree $g$, $K/k(\alpha)$ and $K/k(\gamma)$ of degree $u$, $\mathbb{Q}(\varphi)/\mathbb{Q}$
of degree $g - b$, $\mathbb{Q}(\psi)/\mathbb{Q}$ of degree $g - b + u = g - \ell$.
**Lean:** none. Status: *conjecture*. The conjecture says every bound of the diagram along the
path $k \subset k(\beta) \subset K$ is attained ($u + g$). Its first consequence, $\deg\mathrm{tr}\,
k(\alpha)/k = \dim G$ for the Betti–de Rham comparison of a motive over a number field, is
Grothendieck's period conjecture in its current form (André, *Une introduction aux motifs*, 2004,
on periods); open in general, known for elliptic curves with complex multiplication (Chudnovsky; see
18.5, 18.7). The count of the Levi point $\beta$ (the extra $u$) we have not found stated in this
form; not checked further. Unlike p. 11 (18.5), the box is not struck (facsimile; Book II likewise).
Transcription: added in the revision of 20 December 2026 (`review/transcriptions.md`, « 18, 10 »);
Book II (scan011) reads the first two consequences over $K$, the facsimile over $k$.

**18.5 — Conjecture (p. 11).** For $k$ suitable (Book II: « pré-minimal pour $M$ »),
$\deg\mathrm{tr}\, k(g_0) = \dim G''$ $(= \dim G - 1)$, i.e. $g_0$ is a generic point. It
« contains Schneider's theorem » for elliptic curves without complex multiplication, the
transcendence degree being $3$, the only relation being Legendre's (Book II reads
$\omega'_1\eta'_2 - \omega'_2\eta'_1 = 1$ for the normalised periods).
**Lean:** none. Status: *conjecture*: Grothendieck's period conjecture (in the form « transcendence
degree of the periods = dimension of the motivic Galois group », the $-1$ coming from $2i\pi$
counted apart). Open in general; for an elliptic curve with complex multiplication it holds
(Chudnovsky, as cited in `Folder18.lean`). The whole leaf is crossed by two diagonals; Book II reads
it as struck throughout and much more fully than ours. The unstruck form is on the facing leaf:
p. 10's « Conj. de transcendance forte » (18.45), which counts $K = k(\alpha,\beta)$ and $g + u$ rather
than $k(g_0)$ and $\dim G - 1$; how the two normalisations relate is not said on the leaves.

**18.6 — Corollaire (p. 11).** $G''$ is the algebraic group generated by $g_0$ (Book II: if $G$
connected, $G^u$ is the $k$-group generated by $g_0$, and $G$ by $g_0$ and the homotheties).
**Lean:** none. Status: *conjecture* (follows from 18.5).

**18.7 — Question a) (p. 12).** For an elliptic curve $C$ over $\overline{\mathbb{Q}}$ with
motivic group $G$ ($GL_2$, or the torus of the CM field) and $g \in G(\mathbb{C})/G(\overline{
\mathbb{Q}})$ the Betti–de Rham comparison: does $\mathbb{Q}(g)$ have transcendence degree $\dim
G$ ($4$, or $2$)?
**Lean:** `EllipticPeriodConjecture`, `HasCM` in `Grothendieck/AlgebraicGeometry/Folder18.lean`
(with `eta₁`, `eta₂`). Status: *conjecture*. Stated, not proved: for a lattice with algebraic $g_2$,
$g_3$ and no CM, $\omega_1, \omega_2, \eta_1, \eta_2$ algebraically independent over $\mathbb{Q}$
(Bost–Charles 2016, Conj. 2.12, as cited). Lean states only the non-CM case, and in terms of periods
and quasi-periods rather than the point $g$; the CM case (degree 2) is known (Chudnovsky 1976, cited
in the file, not checked here). Lean adds nothing to the page but this translation. The convergence
of the Weierstrass $\zeta$-series is not proved in Lean.

**18.8 — Question b) (p. 12).** If $T$ is the locus of $g$ over $\overline{\mathbb{Q}}$
(translated to contain $e$) and $H$ the group it generates, is $H = G$?
**Lean:** none. Status: *conjecture* (part of the period conjecture for $C$).

**18.9 — Question c), and the margin (p. 12).** Is the period $h \in \mathbb{C}/\overline{\mathbb{Q}}$
splitting the de Rham filtration (via Hodge theory) transcendental when $C$ has no CM? Margin: with
CM, $h \in \overline{\mathbb{Q}}$ always.
**Lean:** none. Status: *conjecture*. The margin is right (with CM the Hodge decomposition is the
eigenspace decomposition of the CM action, defined over $\overline{\mathbb{Q}}$; checked by hand).

**18.10 — Analytic and topological fundamental classes (pp. 14–16).** For $Y \subset X$ of
codimension $p$, reduction to $Y$ a point by a transverse section, the residue
$df_1 \wedge \cdots \wedge df_p / f_1\cdots f_p$; for $p = 1$, $\lambda = \int_C dz/z = 2i\pi$;
boxed: $P_{\mathrm{an}}(\frac{1}{2i\pi}1_Y) = P_{\mathrm{top}}(1_Y)$.
**Lean:** `residue_eq_two_pi_I` in `Grothendieck/AlgebraicGeometry/Folder18Lattices.lean` (from
Mathlib's `circleIntegral.integral_sub_inv_of_mem_ball`). Status: *partial*. Proved: $\lambda =
\oint dz/z = 2i\pi$. Not formalised: cohomology with supports and the comparison $P_{\mathrm{an}} =
2i\pi P_{\mathrm{top}}$ (Mathlib has no singular or de Rham cohomology of manifolds).

**18.11 — Ex. (Book II « Cor. ») (p. 16).** The square $H^i(Y) \to H^{i+p}(X)$ comparing
$P_{\mathrm{top}}$ and $P_{\mathrm{an}}$ commutes with the factor $1/(2i\pi)^p$ (Book II: « Il est
commutatif »).
**Lean:** none. Status: *not formalised*: Gysin maps and the comparison of topological and analytic
classes need singular and Hodge cohomology, absent from Mathlib. The degree $i + p$ is written in
both transcriptions; the Gysin map of a codimension-$p$ subvariety raises degree by $2p$ (Divergence
2).

**18.12 — $P^{(p)}_\sigma = (2i\pi)^{-p}P_{\mathrm{alg}}$ (p. 18).** Over $k$ abstractly
isomorphic to $\mathbb{C}$, $P_{\mathrm{alg}} : a^p(X) \to H^{2p}(X, \Omega^\bullet_X)$ needs no
choice, $P^{(p)}_\sigma$ depends on $\sigma : k \simeq \mathbb{C}$, and $P^{(p)}_\sigma =
(1/2i\pi)^pP_{\mathrm{alg}}$.
**Lean:** none. Status: *not formalised*: algebraic de Rham cohomology and the cycle class map are
not in Mathlib.

**18.13 — The boxed square of p. 20, and N.B.** $a^i(X) \to H^{2i}(X, \mathbb{Z})$ against
$(1/2i\pi)^pP_{\mathrm{an}}$; the analytic direct image does not carry integral classes to integral
classes without the factor $1/(2i\pi)^p$.
**Lean:** none. Status: *not formalised*: as 18.11. The exponent $p$ in the box should be $i$
(Divergence 3).

**18.14 — Proper morphisms (p. 22, boxed).** For $f : X \to Y$ proper of relative codimension $p$,
$f^{\mathrm{top}}_*$ on $H^*(\ ,\mathbb{C})$ corresponds to $(1/(2i\pi)^p)f^{\mathrm{an}}_*$ on
$H^*(\ ,\Omega^\bullet)$.
**Lean:** none. Status: *not formalised*: direct images in singular and Hodge cohomology are not in
Mathlib. Degrees ($2i \to 2i - 2p$) doubtful in ours.

**18.15 — Correspondences (p. 24, boxed).** For $\xi \in a^n(X \times Y)$, $\xi(x) =
\mathrm{pr}^{\mathrm{top}}_{2*}(\mathrm{pr}^*_1(x)P_{\mathrm{top}}(\xi))$ with $P_{\mathrm{top}}(\xi)
= (1/2i\pi)^nP_{\mathrm{alg}}(\xi)$; the canonical isomorphism $\xi(H^i(X,\mathbb{Q}(0)))
\otimes \mathbb{C} \to H^i(X, \Omega^*_X)$ is functorial for correspondences (« Ouf ! »).
**Lean:** none. Status: *not formalised*: as 18.14; the bookkeeping of the factors $(2i\pi)^{-n}$ is
the page's.

**18.16 — $K \simeq \mathbb{C}$, no isomorphism chosen (p. 26).** The functor $\xi_K$ with values
in $\mathbb{Z}$-modules, $\xi \otimes \mathbb{Z}_\ell \simeq \xi_\ell$, $\xi \otimes K \simeq
\xi_K$; $\xi(H^2(\mathbb{P}^1, \mathbb{Z}(0))) = \xi(\mathbb{Z}(-1)) \simeq \mathbb{Z}$, not
canonically; the choice amounts to an orientation of $\mathbb{P}^1_K$, i.e. a square root of $-1$
in $K$.
**Lean:** `sqrtNegOne_bijective` in `Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`.
Status: *partial*. Proved: for $K = \mathbb{C}$ the continuous ring endomorphisms are in bijection
with the square roots of $-1$, by $u \mapsto u(i)$ (with Mathlib's
`Complex.ringHom_eq_id_or_conj_of_continuous`: there are two, as p. 31 says). Not formalised: the
functor $\xi_K$ and the orientation of $\mathbb{P}^1_K$.

**18.17 — $\alpha_\infty(u) = \frac{1}{2\sqrt{-1}\pi}v$; $K \simeq \mathbb{R}$ (p. 28).** With
the choice made, the formula against the canonical generator $v$ of $H^2(\mathbb{P}^1,
\Omega^1)$; for $K \simeq \mathbb{R}$ a functor to $\mathbb{Z}$-modules with action of
$\mathbb{Z}/2\mathbb{Z}$, lattices in $\prod_\ell M_\ell \times M_{\infty\mathbb{C}}$.
**Lean:** none. Status: *not formalised*: the generator $v$ of $H^2(\mathbb{P}^1, \Omega^1)$ and the
comparison need Hodge cohomology. Changing the square root of $-1$ changes the sign, consistently
with 18.16.

**18.18 — Betti$(M)_K \simeq$ DR$(M)$ (p. 31).** For $K$ topological $\simeq \mathbb{C}$ and $M$ a
motive over $K$: canonical $\otimes$-isomorphism Betti$(M)_K \simeq DR(M)$; a real structure on
$DR(M)$; with the Hodge filtration it splits into a bigrading.
**Lean:** none. Status: *not formalised*: the comparison and the Hodge decomposition are classical
Hodge theory, missing from Mathlib. The remark « il y a donc deux isom. avec $\mathbb{C}$ » is
`sqrtNegOne_bijective` (18.16).

**18.19 — Independence of $u$; $\sigma$ and $\tau$ commute (p. 32).** The bigrading obtained by
transport of structure does not depend on $u : K \simeq \mathbb{C}$ (replacing $u$ by $\bar u$
does not replace it by the symmetric one); for $K_0 = \mathbb{R}$, $DR(M)_K = DR(M_K)$ has two
$\mathbb{R}$-structures, $\sigma$ (not respecting the filtration) and $\tau$ (respecting it); they
commute and $\sigma\tau = \tau\sigma = f_\mathbb{R}$.
**Lean:** `frob_of_commute` in `Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`. Status:
*partial*. Proved: if $\sigma$ and $\tau$ are commuting conjugate-linear involutions, $f =
\sigma\tau$ is $\mathbb{C}$-linear, involutive, and $\tau = f\sigma = \sigma f$. That they commute
is the page's geometric input ($\tau$ induced by $\tau_X$), taken as a hypothesis; the independence
of $u$ is not formalised. Both transcriptions read « ne dépend pas » (ours partly illegible); the
modernised reading says « dépend » (Divergence 5).

**18.20 — The real Frobenius (p. 33).** A motive over $\mathbb{R}$ defines a Hodge structure $V$
and a real antilinear automorphism of $V_K$ exchanging the filtration and its opposite: the
« Frobenius réel » $f_\mathbb{R} \in G(\mathbb{Q})$, of order 2, whose image generates
$G/G^0$, with $f_\mathbb{R}\, i(\lambda) f_\mathbb{R}^{-1} = i(\lambda')$, hence $=
i(\lambda^{-1})$ on $U_\mathbb{R}$.
**Lean:** `frob_conj_hodge`, `frob_conj_circle` in
`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean` (with `Folder13.chi`). Status:
*partial*. Proved: if $f$ sends $V^{p,q}$ into $V^{q,p}$ (the condition $(f_\mathbb{R})$) and
$h(\lambda)$ acts on $V^{p,q}$ by $\lambda^p\bar\lambda^q$, then $f h(\lambda) = h(\bar\lambda) f$,
hence $f h(\lambda) f^{-1} = h(\lambda^{-1})$ on the circle, the page's $(*)$. Not formalised:
$f_\mathbb{R} \in G(\mathbb{Q})$, its order, and that it generates $G/G^0$ (no motivic Galois group
in Mathlib).

**18.21 — Full faithfulness (p. 33).** The functor $M \mapsto$ (Hodge structure, $f_\mathbb{R}$)
is fully faithful (« … des conj. de Hodge », partly illegible).
**Lean:** none. Status: *conjecture*: it depends on the Hodge conjecture (for motives over
$\mathbb{R}$), which is open.

**18.22 — The twisted Betti subspace (p. 34).** The elements $z = x + iy$ ($fx = x$, $fy = -y$) of
$DR(M)_K$ form $W$, the « sous-espace de Betti tordu »; $H^*(X(\mathbb{R}), \mathbb{Q}) = V \cap
W = V^f$; $W$ is a second fibre functor, deduced from the first by twisting by the cocycle of
$f_\mathbb{R}$.
**Lean:** `inter_twisted_eq`, `real_points_ne_invariants`, `not_surjective_H0_of_isEmpty`,
`conic_real_empty`, `conic_complex_nonempty` in
`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`. Status: *refuted*. True and proved: $V
\cap W = V^f$ for $W = \{z \mid \sigma z = fz\}$ (his insertion « $\sigma z = f(z)$ »). False as
written: $H^*(X(\mathbb{R}), \mathbb{Q}) = V^f$. For the conic $x^2 + y^2 + z^2 = 0$, smooth
projective over $\mathbb{R}$, $X(\mathbb{R})$ is empty and $X(\mathbb{C})$ is not, so in degree 0
($H^0$ = locally constant functions) $H^0(X(\mathbb{R}), \mathbb{Q}) = 0$ cannot be identified with
the $f$-invariants, which contain the constant $1$ (`real_points_ne_invariants`; points taken on the
cone minus $0$). The diagram is not struck; both transcriptions read $X(\mathbb{R})$ (Book II adds «
$= W^F$ »), and the line is not corrected on the leaf. The right space is the quotient
$X(\mathbb{C})/\pi$, as the margin of p. 39 has it in both transcriptions ($H^*(X)^+ \simeq
H^*(X_{\mathbb{C}\,\mathrm{top}}, \mathbb{R})^\pi \simeq H^*(X_{\mathbb{C}\,\mathrm{top}}/\pi)$;
transfer, not formalised). The hand example $\mathbb{P}^1_\mathbb{R}$ (degree 1: $X(\mathbb{R})$ a
circle, $V^f = \mathbb{Q}$ in degree 0) needs $H^1(S^1)$, not in Mathlib. Book II adds that the
isomorphism $V \simeq W$ is not compatible with $\otimes$ and that the two functors may not be
isomorphic as $\otimes$-functors (not formalised). The verdict reads $X(\mathbb{R})$ as the space of
real points, the natural reading of the symbol. His own margin of p. 39 (18.30) names the space of
a real $X$ « $X_{\mathrm{top}}$ » and makes it the quotient $X_{\mathbb{C}\,\mathrm{top}}/\pi$; if p. 34's
$X(\mathbb{R})$ stands for that space, the line holds (transfer, rational coefficients). *Refuted*
stays: it refutes the line as written, and the corrected line is not in Lean.

**18.23 — $\bar\alpha = f_\infty\alpha$ (p. 35).** Hence $f_\infty = 1 \iff \alpha \in
P(\mathbb{R}) \iff \mathbb{R}(\alpha) = \mathbb{R}$.
**Lean:** `real_iff_frob_eq_one` in `Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`.
Status: *partial*. Proved: with $\bar\alpha = f_\infty\alpha$ and $G$ acting freely on the torsor,
$\bar\alpha = \alpha \iff f_\infty = 1$. The relation $\bar\alpha = f_\infty\alpha$ (from $\tau =
f\sigma$, p. 36) is a hypothesis.

**18.24 — $\varepsilon(f_\infty) = -1$ (p. 35, boxed twice).** So $f_\infty \neq 1$ and
$\mathbb{R}(\alpha) = \mathbb{C}$ when $M$ contains the Tate motive.
**Lean:** `conj_two_pi_I`, `atChar_tate_frob` in
`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean` (and Mathlib's `Complex.det_conjAe`).
Status: *partial*. Proved: complex conjugation acts by $-1$ on the Betti line $2i\pi\mathbb{Q}$ of
$\mathbb{Q}(1)$, and reverses the orientation of $\mathbb{C}$; in the Artin–Tate model, $f_\infty$
acts by $-1$ on $\mathbb{Q}(1)$. That $f_\infty$ on the Betti realisation is induced by conjugation
is the page's definition, not formalised. Our first pass read
$\varepsilon(f_\infty)\varepsilon(f_\infty) = -1$; the revision and Book II read one factor.

**18.25 — The bracketed chain (p. 35).** Under « Si M ne contient pas le motif de Tate »:
$(f_\infty = 1) \iff (\mathbb{R}(\alpha) = \mathbb{R}) \iff M$ is generated by the
$\mathbb{Q}(-2n)$ $\iff G \simeq G_m$ or $\{e\}$, « moyennant conj. de Hodge ». On the facsimile
(viewed 22 December 2026) the chain is not boxed: it is bracketed on the left, with « moyennant
conj. de Hodge » written along the bracket; the boxes of the page are $\varepsilon(f_\infty) = -1$,
$f_\infty \neq 1$ and the N.B. The counterexample below meets the hypothesis.
**Lean:** `frob_counterexample`, `atChar`, `atChar_mul`, `frob`, `ofChar`, `IsEvenTate`,
`isEvenTate_ofChar`, `isEvenTate_tprod`, `isEvenTate_dual` in
`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`. Status: *refuted* (finding
`18-real-frobenius-trivial-converse`). The chain and the paragraph before it (if $M$ does not
contain the Tate motive and $f_\infty = 1$, then $G = G_m/\mu_n$, $M$ is generated by
$\mathbb{Q}(-n)$, and $n$ is « pair ») are not struck in either transcription; the struck passage
above them is an earlier attempt. Counterexample: $L = \mathbb{Q}(-1) \otimes \varepsilon$,
$\varepsilon$ the sign Artin motive, a direct summand of $H^2$ of $\mathbb{P}^1_\mathbb{C}$ seen as
an $\mathbb{R}$-scheme. In the category of Artin–Tate motives over $\mathbb{R}$,
$\mathrm{Rep}_\mathbb{Q}(G_m \times \mathbb{Z}/2)$ with $f_\infty = (-1, c)$ (the input: conjugation
acts by $(-1)^n$ on $\mathbb{Q}(-n)$, his own box $\varepsilon(f_\infty) = -1$, and by the Galois
action on Artin motives), Lean proves: $f_\infty = 1$ on $L$; no tensor power of $L$ is
$\mathbb{Q}(1)$, so $M = L$ « ne contient pas le motif de Tate »; $(1, c)$ acts trivially on every
object of the ⊗-category generated by the $\mathbb{Q}(-2n)$ (closed under $\otimes$ and duals; sums
and subquotients clearly) and by $-1$ on $L$, so $L$ is not in it. Here $G = G_m$ and $n = 1$ is
odd. No conjecture is used (the page's « moyennant conj. de Hodge » is not needed for Artin–Tate
motives). The last $\Updownarrow$ also fails from right to left: $L' = \mathbb{Q}(-2) \otimes \varepsilon$ has
$G \simeq G_m$ (the image of $(\lambda, c) \mapsto \lambda^2c$; by hand), its ⊗-category contains
no $\mathbb{Q}(\pm1)$, and $f_\infty = -1$ (`frob_counterexample_converse`, which also proves that
$L'$ is not even Tate). So only the first equivalence (18.23) and « $f_\infty = 1 \Rightarrow G \in
\{G_m, e\}$ » (true modulo the Hodge conjecture) are not contested. `IsEvenTate` (« $(1, c)$ acts
trivially ») holds for every Tate twist $\mathbb{Q}(-n)$, odd $n$ included; the name refers to the
class it bounds, and its docstring now says so (no rename). Lean proves closure under $\otimes$ and
duals; closure under sums and subquotients holds because the category is semisimple and its
objects are sums of the characters `atChar n s`. The corrected class, generated by the
$\mathbb{Q}(-n) \otimes \varepsilon^n$, is proved for Artin–Tate motives only; for a general $M$ it
needs the Hodge conjecture (the full faithfulness of p. 33, 18.21). The boxed
margin (Book II: if $f_\infty$ is central then $G^0 = \mathrm{Im}\, i$, and $M$ lies in the
subcategory generated by « $\mathbb{Q}$ tordu » and $\mathbb{Q}(2)$) is not in the count: « tordu »
(Book II, doubtful, alternative « droite »; ours has another word for « central ») is a reading to
check; read as the sign motive it is contradicted by $\mathbb{Q}(-1)$ ($G$ commutative, $f_\infty =
-1$ central), by hand.

**18.26 — Motifs sur $\mathbb{R}$ (p. 36).** $f_\infty \in G(\mathbb{Q})$ (boxed),
$f_\infty^2 = 1$; $\tau_M = (f_\infty)_M\sigma_M = \sigma_M(f_\infty)_M$; the torsor $P =
\mathrm{Isom}_\otimes(T_B \otimes \mathbb{R}, T_{DR})$ over $G_\mathbb{R}$ is that of the 1-cocycle
on $\mathbb{Z}/2\mathbb{Z}$ with value $f_\infty$; the twisted form is $\mathrm{int}(f_\infty)
\times \sigma_\mathbb{C}$; boxed $f_\infty j(\lambda) f_\infty^{-1} = j(\lambda')$.
**Lean:** `isCocycle_order_two`, `isCocycle_order_two_of_real` in
`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean` (with `IsCocycle` of
`Folder18Coboundary.lean`); `frob_of_commute` (18.19) for $\tau_M = f\sigma_M = \sigma_M f$;
`frob_conj_hodge` (18.20) for the box. Status: *partial*. Proved: a normalised map on $\mathbb{Z}/2$
with value $f$ at $c$ is a cocycle iff ${}^cf \cdot f = 1$, i.e. $f^2 = 1$ for $f \in
G(\mathbb{Q})$. Not formalised: $f_\infty \in G(\mathbb{Q})$ as a ⊗-automorphism, the torsor $P$ and
the twisted form of $G$ as algebraic groups.

**18.27 — $\mathbb{R}(\gamma) = \mathbb{R}(\alpha)$ (p. 37).** Since $\beta \in Q(\mathbb{R})$,
$\mathbb{R}(\gamma) = \mathbb{R}(\beta, \gamma) = \mathbb{R}(\beta, \alpha) = \mathbb{R}(\alpha)$,
equal to $\mathbb{C}$ outside the exceptional case.
**Lean:** `real_iff_of_real` in `Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`. Status:
*proved*: if $\beta$ is real and $\beta\alpha = \gamma^{-1}$, then $\gamma$ is real iff $\alpha$ is,
which is $\mathbb{R}(\gamma) = \mathbb{R}(\alpha)$ for points whose field is $\mathbb{R}$ or
$\mathbb{C}$ according as they are real or not (18.23). « The exceptional case » is $f_\infty = 1$
(18.23); its description in 18.25 is the false one.

**18.28 — Remarque (p. 37).** $f_{\infty M} = \mathrm{id}_M$ only if $M$ is a sum of tensor powers
of $\mathbb{Q}(2)$.
**Lean:** `frob_counterexample` in `Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`.
Status: *refuted*. Not struck in either transcription (only the computation below it is). Same
counterexample as 18.25: $L = \mathbb{Q}(-1) \otimes \varepsilon$ has $f_\infty = \mathrm{id}$,
while every sum of tensor powers of $\mathbb{Q}(2)$ has $(1, c)$ acting trivially
(`isEvenTate_ofChar` with sums), and $L$ does not. The struck computation below it (normaliser of
$\{C, C^{-1}\}$) is not in the count.

**18.29 — Independence of $u$, $K \simeq \mathbb{C}$ (p. 38).** $H^*(X_{\mathrm{top}}, K) \to
H^*(X)$ does not depend on $u : K \simeq \mathbb{C}$; hence $H^*(X_{\mathrm{top}}, \mathbb{R})
\hookrightarrow H^*(X)$; for $X$ projective non-singular, $\varphi : \coprod H^q(X, \Omega^p_X)
\simeq H^*(X)$, compatible with the filtration, independent of $u$.
**Lean:** none. Status: *not formalised*: the comparison and the Hodge decomposition need Hodge
theory, not in Mathlib.

**18.30 — $K \simeq \mathbb{R}$, descent (p. 39, boxed).** The isomorphisms over $K'$ commute
with $\pi = \mathbb{Z}/2\mathbb{Z}$ and descend; for $X$ projective non-singular over a locally
compact archimedean field, $H^{p,q}(X) = \varphi(H^q(X,\Omega^p_X)) \subset F^pH^q(X)$.
**Lean:** none. Status: *not formalised*: the descent is formal once the decomposition over $K'$ is
given, but that decomposition is Hodge theory. « $F^pH^q$ » for $F^pH^{p+q}$, both transcriptions
(Divergence 4). The margin of the same page (Book II scan040), $H^* = H^{*+} \oplus H^{*-}$ and
$H^{*+} \simeq H^*(X_{\mathbb{C}\,\mathrm{top}}, \mathbb{R})^\pi \simeq H^*(X_{\mathrm{top}} =
X_{\mathbb{C}\,\mathrm{top}}/\pi)$, belongs here too: *not formalised*, true by transfer with rational or
real coefficients ($\pi$ finite); Mathlib has no singular cohomology. It gives the space 18.22
should have had.

**18.31 — One decomposition per archimedean topology (p. 40).** For $K$ not topological, each
archimedean topology $T$ gives $\varphi_T$ (boxed), subspaces $H^{p,q}_T(X)$,
$H^{p,q}_T(X,\mathbb{R})$ over $\mathbb{R}_T$, and $K_r \simeq \bigcap_T\mathbb{R}_T$, the largest
totally real subfield, algebraic over $\mathbb{Q}$.
**Lean:** none. Status: *not formalised*: the decompositions $\varphi_T$ are Hodge theory; that
$K_r$ is algebraic over $\mathbb{Q}$ needs extending embeddings through transcendental extensions
(Mathlib's `IsAlgClosed.lift` covers algebraic ones only). The reading restricts « $K_r$
algebraic » to $K$ algebraic; it holds for any $K$ embeddable in $\mathbb{C}$ (a transcendental
element has a non-real image under some embedding; checked by hand).

**18.32 — Problems 1)–4) (p. 42).** Compare Betti and de Rham lattices, Betti lattices for
different topologies, real structures and splittings; Betti and $\ell$-adic; de Rham and $p$-adic
cohomology over a complete non-archimedean field; define a $p$-adic cohomology at every $p$.
**Lean:** none. Status: *conjecture* (open problems on the page). Problems 3) and 4) are today
$p$-adic Hodge theory and crystalline cohomology; step 10 gives the references.

**18.33 — $C \times C'$ (p. 44).** For non-isogenous $C$, $C'$ without CM, $G \simeq SL_2 \times
SL_2 \times G_m$ (up to isogeny, $\dim 7$), $B \simeq B(2) \times B(2) \times G_m$ ($\dim 5$), so
$K$ has transcendence degree $\le 5$ over $k(\pi)$, where $\dim G - 1 = 6$ was expected (ours and the
facsimile: « alors qu'on s'att. à … 6 »; Book II: « et non pas égal à … 6 »); « for every embedding
$k \subset \mathbb{C}$ ».
**Lean:** none. Status: *reading to check*. $K$ is not defined on p. 44, but p. 10 defines $K =
k(\alpha,\beta) = k(\beta,\gamma) = k(\gamma,\alpha)$ (18.45), and that is probably the $K$ meant. With
it, the bound $\le 5$ falls short of what the period conjecture predicts: $g + u = 7 + 2 = 9$ by
p. 10's strong conjecture ($u = \dim U' = 2$ for the parabolic of $SL_2 \times SL_2 \times G_m$), and
$\dim G - 1 = 6$ by p. 11. The conjecture is open, so the gap refutes nothing; it says the argument
of p. 44 does not reach the expected count. Which step gives $\le 5$ is not on the leaf. The
earlier explanation (a point of a torsor under $B$, $\dim B = 5$) does not fit the folder: $Q$ is
the fibre of Levi subgroups of $B'$, a torsor under $U'$, and p. 10 bounds $k(\beta)$ by $u$, not by
$b$; the only bound by $b$ on p. 10 is $k(\alpha)$ over $k(\varphi)$. On the facsimile the bracket
reads like ours, « alors qu'on s'att. à … 6 », rather than Book II's « et non pas égal à »: he
records the shortfall himself, as a gap, not as a contradiction.

**18.34 — The bound $(n-1)\dim G$ (pp. 46–48).** For $n$ places $v_1, \ldots, v_n$, the torsors
$P_i = \mathrm{Isom}(\xi, \xi_{v_i})$ give a point of $[(\prod P_i)/G](\widehat{\mathbb{Q}})$, a
double coset of $GL(n, \widehat{\mathbb{Z}})^n \backslash GL(n, \widehat{\mathbb{Q}})^n /
GL(n, \widehat{\mathbb{Q}})$, and the transcendence degree is $\le (n-1)d$, $d = \dim G$ (Book II:
« au lieu de $(n-1)m^2$ »).
**Lean:** none. Status: *not formalised*: a dimension count on $(\prod P_i)/G$ (finding
`18-archimedean-lattice-cocycle`); Mathlib has no dimension theory for quotients of varieties by
group actions nor the bound « transcendence degree of a point $\le$ dimension ».

**18.35 — Conjecture de Tate renforcée (p. 48).** $\mathrm{Gal}(k/k_0) \to G(\widehat{\mathbb{Z}})$
has an image of finite index.
**Lean:** none. Status: *conjecture*: an adelic open-image (Mumford–Tate type) conjecture. Known for
elliptic curves without CM by Serre's open image theorem; open in general. Step 10 gives the
references.

**18.36 — The lemma in brackets (p. 48).** $G$ affine connected over $\mathbb{Q}$, $U$ an open
(Book II: open compact) subgroup of $G(\widehat{\mathbb{Q}})$, $P = U.a$ a coset: some element of
$P$ has all its components generic over $\mathbb{Q}$.
**Lean:** `exists_algebraicIndependent_mem_open`, `exists_generic_matrix`, `exists_generic_padic`,
`interior_zeroSet_eq_empty` in `Grothendieck/AlgebraicGeometry/Folder18Lattices.lean`. Status:
*partial*. Stated, not proved on the page (« Donc en admettant ce lemme », p. 50). Proved for $G$ an
open subscheme of affine space, hence for $GL_n$; p. 48 applies the lemma to the motivic group $G$
($g_i \in G(\widehat{\mathbb{Z}})$; Book II's margin « le $G$ géom. donc connexe »), and $GL(n)$
appears only on p. 46, in the alternative double-coset description, so the case p. 48 needs is not
covered. For $GL_n$: in a complete nontrivially
normed field of characteristic 0 ($\mathbb{Q}_\ell$, $\mathbb{R}$, $\mathbb{C}$) every nonempty open
set of matrices contains one with entries algebraically independent over $\mathbb{Q}$ (the zero set
of a nonzero polynomial has empty interior, by Mathlib's `MvPolynomial.funext_set` on a box of
balls, and there are countably many; Baire). For a coset $U.a$ each component $U_\ell a_\ell$ is
such an open set, chosen independently. Not formalised: general affine connected $G$ (needs
dimension theory).

**18.37 — Modifying the places (p. 50).** Any system $v_1, \ldots, v_n$ can be modified to be
generic at every $\ell$; for generic $v_i$ the lattices $M^\mathbb{Z}_{v_i}$ are commensurable; a
converse is begun; the choice of the $\tau_i$ depends on $M$.
**Lean:** none. Status: *reading to check*. Most of the page is illegible in ours; read in part by
the revision of 4 December 2026.

**18.38 — The adelic module (p. 52).** For $k \simeq \mathbb{C}$, $M^\mathbb{Z}_v \subset
M^{\mathbb{A}_\mathbb{C}} = \prod_{\ell \le \infty}M(\ell)$; $M^\mathbb{Z}_{\sigma v} =
\dot\sigma M^\mathbb{Z}_v$ with $\dot\sigma = (\sigma_\ell, \dot\sigma_\infty)$, $\dot\sigma_\infty$
semilinear via $M_k(\infty) \simeq M_{k_0}(\infty) \otimes_{k_0} k$.
**Lean:** none. Status: *not formalised*: the lattices $M^\mathbb{Z}_v$ come from the Betti
realisation of a motive at a place; nothing of it is in Mathlib. The group theory that follows is
18.39–18.44.

**18.39 — $M^\mathbb{Z}_w = gM^\mathbb{Z}_v$ (p. 54).** Some $g \in G(\mathbb{A}_\mathbb{C})$,
determined modulo $G(\widehat{\mathbb{Z}})$, assuming (« pour simplifier ») the fibre functors at
$v$ and $w$ isomorphic; margin: fixing $g_\infty$ (indeterminate mod $G(\mathbb{Z})$) determines
the $g_\ell$. A first boxed map $\varphi_v$ to $G(\mathbb{A}_\mathbb{C})/G(\widehat{\mathbb{Z}})$
is struck.
**Lean:** `smul_eq_smul_iff` in `Grothendieck/AlgebraicGeometry/Folder18Lattices.lean`. Status:
*partial*. Proved: $gL = g'L$ iff $g^{-1}g'$ stabilises $L$, so $g$ is determined modulo the
stabiliser ($G(\widehat{\mathbb{Z}})$ on the page). Not formalised: the existence of $g$ (the fibre
functors at $v$ and $w$ isomorphic, an assumption of the page) and the margin on $g_\infty$.

**18.40 — The archimedean component and the cocycle (p. 56).** $\dot\sigma_\infty$ is « un élément
bien déterminé dans $G(k)$ !!! »; a canonical $\varphi_{v,\infty} : \mathrm{Gal}(k/k_0) \to G(k)$;
« on vérifie aussitôt » $\varphi_v(\tau\sigma) = {}^\tau\varphi_v(\sigma)\varphi_v(\tau)$ and
$\psi_v(\tau\sigma) = \psi_v(\tau)\,{}^\tau\psi_v(\sigma)$ for $\psi_v = \varphi_v^{-1}$.
**Lean:** `IsCocycle`, `IsCocycleStd`, `isCocycle_iff_inv` in
`Grothendieck/AlgebraicGeometry/Folder18Coboundary.lean`. Status: *partial*. Proved: the two
identities are exchanged by $\varphi \mapsto \varphi^{-1}$ (his passage to $\psi_v$). Not proved:
that $\varphi_v$ satisfies them, nor that $\dot\sigma_\infty$ lies in $G(k)$; these are taken as
hypotheses, as the page does.

**18.41 — The torsor $P_{v,k}$ (p. 58).** $\varphi$ is a 1-cocycle, hence a principal homogeneous
space $P_{v,k}$ under $G(k)$ with Galois operations, and a form $P_{v,k_0}$ over $k_0$; $P$ is the
torsor of isomorphisms between $\xi_{M,\infty}$ and $\xi^\mathbb{Z}_{M,v} \otimes k_0$.
**Lean:** `twistedSMul`, `twistedSMul_one`, `twistedSMul_mul`, `twistedSMul_mul_left`,
`IsCocycle.map_one` in `Grothendieck/AlgebraicGeometry/Folder18Lattices.lean`. Status: *partial*.
Proved: a cocycle in the sense of p. 56 twists the Galois action on $G(k)$, $\sigma \star x =
{}^\sigma x\, \varphi(\sigma)$, into an action compatible with left multiplication, $\sigma \star
(gx) = {}^\sigma g\,(\sigma \star x)$: the principal homogeneous space with Galois operations. Not
formalised: the descent to $k_0$ (Galois descent for schemes) and the identification with the torsor
of isomorphisms of fibre functors.

**18.42 — Genericity and Zariski density (p. 58).** « Par la conjecture », the point given on
$P_k$ is generic iff $\varphi_v$ has Zariski-dense image in $G(k)$ (margin « à vérifier / ok »,
struck).
**Lean:** none. Status: *conjecture* (rests on the period conjecture, 18.5).

**18.43 — Density in $G(\mathbb{A}_\mathbb{C})$ (p. 60).** The image of the kernel of
$\mathrm{Gal}(k/k_0) \to G(\mathbb{A}_f)$ under $\varphi_{v,\infty}$ is dense; the image of
$\varphi_v$ dominates an open subset of $G(\mathbb{A}_\mathbb{C})$.
**Lean:** none. Status: *reading to check*. Much of the page is illegible; whether the last sentence
ends on the leaf is undecided.

**18.44 — The boxed coboundary (p. 61).** For $M^\mathbb{Z}_w = gM^\mathbb{Z}_v$:
$\sigma'_* = \dot\sigma g \dot\sigma^{-1}\sigma_*g^{-1}$, $\sigma'_\ell = \sigma_\ell$, and
$\varphi_w(\sigma) = g^\sigma_\infty\varphi_v(\sigma)g_\infty^{-1}$ (« $M$-équivalents »).
**Lean:** `Cohomologous`, `isCocycle_coboundary`, `cohomologous_equivalence`, `inv_coboundary`,
`smul_eq_of_lattice`, `coboundary_eq_conj`, `not_isCocycle_conj`, `not_isCocycleStd_coboundary`
in `Grothendieck/AlgebraicGeometry/Folder18Coboundary.lean`. Status: *proved*. His computation
(`smul_eq_of_lattice`) and the fact that the box is a coboundary for the convention of p. 56
(`isCocycle_coboundary`) hold for any group with an action by automorphisms; the box is not a
coboundary for the usual convention, and the plain conjugation (the first transcription's reading)
is not one either. The geometric inputs (existence of $g$, the cocycle identity of $\varphi_v$) are
hypotheses, as on the page. The exponent $\sigma$ in the box was confirmed on the facsimile.

### Not in the count

- P. 6: a typed leaf of another text (its own pagination « 18 », §§ 7.13.10–7.13.12 on the
  specialisation of cycle classes, citing « SGA 5 IV » and « XIV 4.1 »), corrected by hand
  (finding `18-p6-foreign-typescript`). Listed outside the count, as issue #235 asks.
- P. 1: an NSF proposal inscribed « Papiers donnés à Saav[edra] ». Foreign leaves: pp. 2, 7, 15,
  17, 19, 21 (unrelated typescripts, a Bourbaki « Tribu »), 23, 25, 27, 29 (« Tribu » n° 59), 43–59
  odd (an English typescript, Bourbaki fascicles; p. 59 a plate of the $G_2$ root system). Covers
  3, 9, 13, 30, 41.
- P. 37: the struck computation in $\mathrm{Norm}_{G_\mathbb{R}}(C, C^{-1})$.
- Lean: `isCocycleStd_coboundary` (the usual coboundary, no attribute), `weierstrassZeta`;
  `not_surjective_H0_of_isEmpty`, `conic_real_empty`, `conic_complex_nonempty`, `atChar_apply`,
  `conjOnly`, `interior_zeroSet_eq_empty`, `IsCocycle.map_one` (auxiliary, no attribute).

## 4. Status table

| No. | Page | Label | Content | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|---|
| 18.1 | 4 | Descriptions conjecturales | realisations describing motives | — | — | conjecture | Programme. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 18.2 | 5 | — | two splittings, $\sigma_1^{-1}\sigma_2$ | — | — | reading to check | Labels doubtful. |
| 18.3 | 8 | Twist de Tate | twist of a mixed Hodge structure | — | — | reading to check | Sign of $n$ differs; Gr misprint. |
| 18.4 | 10 | — | torsors $P, P', P''$; Big over Fil | — | `cycle_relations` | partial | Cyclic relations only. |
| 18.45 | 10 | Conj. de transcendance forte (boxed) | $\deg\mathrm{tr}\, k(\alpha,\beta)/k = g + u$, seven consequences | $k \subset \overline{\mathbb{Q}}$ | — | conjecture | Period conjecture with the Levi point; unstruck; open. [map: P](conjectures.md#p-period-conjecture) |
| 18.5 | 11 | Conjecture | $\deg\mathrm{tr}\,k(g_0) = \dim G - 1$ | — | — | conjecture | Period conjecture; leaf struck; unstruck form 18.45. [map: P](conjectures.md#p-period-conjecture) |
| 18.6 | 11 | Corollaire | $g_0$ generates $G''$ | 18.5 | — | conjecture | [map: P](conjectures.md#p-period-conjecture) |
| 18.7 | 12 | Question a) | $\deg\mathrm{tr}\,\mathbb{Q}(g) = 4$ or $2$ | $C$ over $\overline{\mathbb{Q}}$ | `EllipticPeriodConjecture`, `HasCM` | conjecture | Statement only; non-CM case. [map: P](conjectures.md#p-period-conjecture) |
| 18.8 | 12 | Question b) | locus of $g$ generates $G$ | — | — | conjecture | [map: P](conjectures.md#p-period-conjecture) |
| 18.9 | 12 | Question c), N.B. | splitting period transcendental | no CM | — | conjecture | Margin (CM) right. [map: P](conjectures.md#p-period-conjecture) |
| 18.10 | 14–16 | boxed | $P_{\mathrm{an}} = 2i\pi P_{\mathrm{top}}$ | — | `residue_eq_two_pi_I` | partial | $\oint dz/z = 2i\pi$ only. |
| 18.11 | 16 | Ex. | square with $(2i\pi)^{-p}$ commutes | — | — | not formalised | No singular/Hodge cohomology. Degree $i + p$ for $i + 2p$. |
| 18.12 | 18 | — | $P^{(p)}_\sigma = (2i\pi)^{-p}P_{\mathrm{alg}}$ | $k \simeq \mathbb{C}$ | — | not formalised | No cycle class map. |
| 18.13 | 20 | boxed, N.B. | integral classes need $(2i\pi)^{-p}$ | — | — | not formalised | Exponent $p$ for $i$. |
| 18.14 | 22 | boxed | proper morphisms | — | — | not formalised | No direct images in cohomology. |
| 18.15 | 24 | boxed | correspondences; functorial iso | — | — | not formalised | « Ouf ! ». |
| 18.16 | 26 | — | $\xi(\mathbb{Z}(-1)) \simeq \mathbb{Z}$ via $\sqrt{-1}$ | $K \simeq \mathbb{C}$ | `sqrtNegOne_bijective` | partial | Isomorphisms ↔ $\sqrt{-1}$; $\xi_K$ not. |
| 18.17 | 28 | — | $\alpha_\infty(u)$; $K \simeq \mathbb{R}$ | — | — | not formalised | Hodge cohomology. |
| 18.18 | 31 | — | Betti$(M)_K \simeq$ DR$(M)$, bigrading | — | — | not formalised | Hodge theory. |
| 18.19 | 32 | — | independence of $u$; $\sigma\tau = f_\mathbb{R}$ | $\sigma\tau = \tau\sigma$ | `frob_of_commute` | partial | Reading says « dépend ». |
| 18.20 | 33 | — | real Frobenius $f_\mathbb{R}$ | motive over $\mathbb{R}$ | `frob_conj_hodge`, `frob_conj_circle` | partial | $f h(\lambda) f^{-1} = h(\bar\lambda)$, $(*)$. |
| 18.21 | 33 | — | $M \mapsto (V, f_\mathbb{R})$ fully faithful | Hodge conj. | — | conjecture | [map: H1](conjectures.md#h1-hodge-conjecture) |
| 18.22 | 34 | — | Betti tordu; $H^*(X(\mathbb{R})) = V^f$ | — | `inter_twisted_eq`, `real_points_ne_invariants` | refuted | $V \cap W = V^f$ true; conic without real point; holds for p. 39's $X_{\mathbb{C}\,\mathrm{top}}/\pi$. |
| 18.23 | 35 | — | $f_\infty = 1 \iff \mathbb{R}(\alpha) = \mathbb{R}$ | $\bar\alpha = f_\infty\alpha$ | `real_iff_frob_eq_one` | partial | |
| 18.24 | 35 | boxed | $\varepsilon(f_\infty) = -1$ | Tate motive in $M$ | `conj_two_pi_I`, `atChar_tate_frob` | partial | Realisation not formalised. |
| 18.25 | 35 | bracketed | $f_\infty = 1 \iff$ even Tate twists (no Tate motive in $M$) | Hodge conj. | `frob_counterexample`, `frob_counterexample_converse`, `isEvenTate_tprod`, `isEvenTate_dual` | refuted | $\mathbb{Q}(-1) \otimes \varepsilon$; converse $\mathbb{Q}(-2) \otimes \varepsilon$. [map: H1](conjectures.md#h1-hodge-conjecture) |
| 18.26 | 36 | Motifs sur $\mathbb{R}$, boxed | $P$ = twist of $G$ by $f_\infty$ | — | `isCocycle_order_two`, `isCocycle_order_two_of_real` | partial | Twisted form not. |
| 18.27 | 37 | — | $\mathbb{R}(\gamma) = \mathbb{R}(\alpha)$ | $\beta$ real | `real_iff_of_real` | proved | |
| 18.28 | 37 | Remarque | $f_\infty = \mathrm{id}$ ⇒ powers of $\mathbb{Q}(2)$ | — | `frob_counterexample` | refuted | Same counterexample. |
| 18.29 | 38 | — | comparison independent of $u$ | $K \simeq \mathbb{C}$ | — | not formalised | Hodge theory. |
| 18.30 | 39 | boxed | $H^{p,q}(X)$ over archimedean $K$; margin $H^{*+} \simeq H^*(X_{\mathbb{C}\,\mathrm{top}}/\pi)$ | — | — | not formalised | $F^pH^{p+q}$ meant; margin by transfer. |
| 18.31 | 40 | boxed | $\varphi_T$; $K_r$ totally real | — | — | not formalised | Hodge theory; embeddings. |
| 18.32 | 42 | Pbs 1)–4) | comparison problems | — | — | conjecture | 3), 4): $p$-adic theories. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 18.33 | 44 | — | $C \times C'$: bound 5, expected 6 | no CM | — | reading to check | $K = k(\alpha,\beta)$ (p. 10): below $g + u = 9$ and $6$; open. [map: P](conjectures.md#p-period-conjecture) |
| 18.34 | 46–48 | — | $\deg\mathrm{tr} \le (n-1)\dim G$ | — | — | not formalised | Dimension theory. |
| 18.35 | 48 | conjecture de Tate renforcée | Galois image open in $G(\widehat{\mathbb{Z}})$ | — | — | conjecture | Serre for non-CM elliptic curves. [map: G](conjectures.md#g-motivic-galois-groups-and-open-image) |
| 18.36 | 48 | lemma (bracket) | generic element in $U.a$ | $U$ open | `exists_algebraicIndependent_mem_open`, `exists_generic_matrix`, `exists_generic_padic` | partial | $GL_n$ (Baire); p. 48's motivic $G$ not. |
| 18.37 | 50 | — | generic places, commensurable lattices | 18.35, 18.36 | — | reading to check | |
| 18.38 | 52 | — | $M^\mathbb{Z}_{\sigma v} = \dot\sigma M^\mathbb{Z}_v$ | — | — | not formalised | Lattices of a motive. |
| 18.39 | 54 | — | $M^\mathbb{Z}_w = gM^\mathbb{Z}_v$ | fibre functors isomorphic | `smul_eq_smul_iff` | partial | $g$ mod stabiliser. |
| 18.40 | 56 | — | $\varphi_{v,\infty}$; cocycle identities | — | `IsCocycle`, `IsCocycleStd`, `isCocycle_iff_inv` | partial | Identity assumed, not derived. |
| 18.41 | 58 | — | torsor $P_{v,k}$, form over $k_0$ | 18.40 | `twistedSMul`, `twistedSMul_mul`, `twistedSMul_mul_left` | partial | Descent to $k_0$ not. |
| 18.42 | 58 | — | generic ⟺ Zariski-dense image | 18.5 | — | conjecture | [map: P](conjectures.md#p-period-conjecture) |
| 18.43 | 60 | — | density in $G(\mathbb{A}_\mathbb{C})$ | — | — | reading to check | |
| 18.44 | 61 | boxed | change of place is a coboundary | $v$, $w$ $M$-equivalent | `Cohomologous`, `isCocycle_coboundary`, `cohomologous_equivalence`, `inv_coboundary`, `smul_eq_of_lattice`, `not_isCocycle_conj` | proved | His convention of p. 56. |

## 5. Divergences and doubts

1. **Misprint** (18.3, p. 8). $\mathrm{Gr}^W_i(\mathcal{E}(-1)) \simeq (\mathrm{Gr}^W_{i-2}
   \mathcal{E})(-1)$ is meant (both transcriptions write $i$). The sign of the general twist differs
   between the transcriptions: Book II's $\mathcal{E}(n)$ makes the leaf consistent, against the
   reading's « discordance sur le feuillet ».
2. **Misprint** (18.11, p. 16). $H^{i+p}(X)$ for $H^{i+2p}(X)$, both transcriptions. Checked by hand.
3. **Misprint** (18.13, p. 20). Exponent $p$ in a square indexed by $i$; his.
4. **Misprint** (18.30, p. 39). $F^pH^q$ for $F^pH^{p+q}$; both transcriptions.
5. **The reading** (18.19, p. 32). The modernised reading says the bigrading « dépend » of $u$;
   both transcriptions say it does not, consistently with p. 38. To correct in the reading.
6. **False** (18.22, p. 34). $H^*(X(\mathbb{R}), \mathbb{Q}) \neq V^f$: refuted in Lean in degree 0
   for the conic $x^2 + y^2 + z^2 = 0$ ($X(\mathbb{R}) = \emptyset$, $1 \in V^f$;
   `real_points_ne_invariants`); also for $\mathbb{P}^1_\mathbb{R}$ in degree 1, by hand.
   $V^f = H^*(X(\mathbb{C})/\mathrm{conj})$, as p. 39's margin has it in both transcriptions. The
   verdict reads $X(\mathbb{R})$ as the real points; with his own « $X_{\mathrm{top}} =
   X_{\mathbb{C}\,\mathrm{top}}/\pi$ » of p. 39 the line holds, so p. 34's symbol may be a slip for that
   space.
7. **False** (18.25, 18.28, pp. 35, 37). $\mathbb{Q}(-1) \otimes \varepsilon$ over $\mathbb{R}$ has
   $F_\infty = 1$ and is not generated by even Tate twists. Finding
   `18-real-frobenius-trivial-converse`; in Lean in the Artin–Tate model $\mathrm{Rep}(G_m \times
   \mathbb{Z}/2)$, $f_\infty = (-1, c)$ (`frob_counterexample`); the converse fails too, by $\mathbb{Q}(-2)
   \otimes \varepsilon$ (`frob_counterexample_converse`). The modernised reading repeats the chain
   and needs the correction. It also calls the Remarque of p. 37 « exacte » (« trivialement
   exactement sur les twists pairs »), and explains the bound of p. 44 by the parabolic $B$
   (« le parabolique $B$ suffit à majorer »), which p. 10 does not support (18.33). Flagged for the
   next revision of the reading, not changed here.
8. **Doubt** (18.33, p. 44). The bound $5$ against the expected $6$ (p. 11) or $g + u = 9$ (p. 10,
   18.45), with $K = k(\alpha,\beta)$ as defined on p. 10. The period conjecture is open, so the gap
   refutes nothing; which step of p. 44 gives $5$ is not on the leaf. *Reading to check*.
9. **Doubt** (18.36, p. 48). Book II reads « ouvert cpt »; the lemma holds either way (proved in
   Lean for $GL_n$, `exists_generic_matrix`).
10. **Reading** (18.31, p. 40). The reading's reservation « when $K$ is algebraic over $\mathbb{Q}$ »
    is unnecessary.
11. **Lean scope** (18.7). `EllipticPeriodConjecture` states the non-CM case in the Bost–Charles
    form; the page asks a question about $\mathbb{Q}(g)$ for both cases. Nothing depends on it.
