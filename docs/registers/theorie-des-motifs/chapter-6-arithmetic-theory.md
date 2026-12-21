# Chapter 6 — Arithmetic theory (folder 15)

*Théorie arithmétique. Théorie de Galois des motifs (1965) : notes manuscrites (s.d.), tapuscrit
(s.d.)*, Montpellier, Grothendieck fonds, folder 15 (227 pages, dated by the archive 1965 to about
1977). Lean: `Grothendieck/NumberTheory/Folder15WeilNumbers.lean`,
`Grothendieck/NumberTheory/Folder15Arithmetic.lean` (GAP #306, #308). Issue #235, steps 0 and 6.
[Back to the register](README.md).

## 1. What the chapter does

The folder works out what the category of motives over an arithmetic base should look like when
its motivic Galois group is commutative, or nearly so. Over a finite field (pp. 1–13) the group
should be of multiplicative type with character group the Weil numbers, and the category with
its fibre functors is classified place by place by the class of a gerbe. The quaternion algebra
ramified at $p$ and $\infty$, through which Deuring described supersingular elliptic curves,
leads to a theory of « catégories de Deuring » (linear categories equivalent to invertible modules
over an order), in three redactions and a typescript, ending with a strictly commutative « Brandt
Picard category » (pp. 15–77). A second typescript begins a localisation theory for linear
categories (pp. 80–81). Pages 83–132 return to commutative motivic groups: positivity makes the
kernel of the Tate character a compact torus; Weil $q$-numbers are characterised (pp. 89–99,
127–132), the maximal totally real field $\mathbb{K}$ and the maximal CM field $\mathbb{L}$ are
constructed, and a « Conjecture fondamentale » predicts which Weil numbers are Frobenius
eigenvalues; real fibre functors are equivalent to polarisations (pp. 116–120). Pages 134–169 treat
abelian motives over number fields: Serre's torus $S^\circ_K$ as the maximal compact quotient of
the norm-one torus (pp. 140–144), CM structures and reflex norms (pp. 146–151), class field theory
as the theory of motives with commutative connected group (pp. 156–164). Pages 171–178 compute an
« absolute cohomology » of the Tate motives over $\mathbb{F}_q$ and $\operatorname{Spec}\mathbb{Z}$,
beside two leaves of a redaction on the Brauer group. Pages 181–226 sketch the distribution of
Frobenius over real motivic points, the canonical points of the motivic fundamental pro-torsor
($\ell$-adic, crystalline, Hodge–de Rham, integral at complex points), the discrete motivic
fundamental group, and the comparison of fibre functors at different archimedean places; the
folder stops mid-sentence.

What Mathlib has: number fields, infinite places, totally real and totally complex fields, CM
fields with the unit-rank equality and the Hasse unit index (`NumberField.IsCMField`),
Kronecker's theorem on algebraic integers of absolute value 1, class number finiteness,
Dirichlet's unit theorem, infinite Galois theory, $\mathbb{Z}_\ell$ and Hensel's lemma, group
cohomology of finite groups and Hilbert 90, Azumaya algebras and the Brauer group of a field,
the beginnings of Morita theory, the Yoneda embedding, quadratic reciprocity. What it lacks:
motives and Tannakian categories, gerbes and non-abelian $H^2$, Galois cohomology of local and
global fields and class field theory, algebraic tori over $\mathbb{Q}$ and $\mathbb{R}$, maximal
orders and reduced norms, Picard categories and 2-categories of torsors, elliptic curves with
their endomorphism rings, crystals, étale cohomology, Hodge structures, $S$-units. Step 6 of
#235 (GAP #306) formalised the elementary core: the Proposition of p. 130 in full, A) and B) of
p. 107, the Scholie of p. 127, the torsion of $\Gamma'$ and $i^*\varepsilon^* = 2$, and the
character-lattice side of the real fibre functor criterion of p. 116. It also refuted the
« canonical » $\mathbb{F}_{p^2} = \mathbb{F}_p[T]/\Phi_{p^2-1}$ of p. 45. Membership in $\mathbb{L}$ is
taken element by element, by condition (i) of p. 128: all conjugates of complex conjugation agree
on the element (`IsWeilien`). Section 5 lists what is left and why.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| $\mathcal{M}$, $G$, $\mathcal{G}$, « lien » | category of motives (conjectural), its motivic Galois group, the gerbe of fibre functors, its band | — |
| $\varepsilon$, $i$ or $j$, $\varepsilon i(\lambda) = \lambda^2$ | Tate character, weight cocharacter | — |
| $\Gamma$, $M(q)$, $M^\circ(q)$, « unités de Weil » | Weil $p$- (or $q$-) numbers, those of weight 0 | `IsWeilNumber` |
| $\mathbf{Q}'$, $\mathbf{Q}'(i)$ (pp. 93–107); $\mathbb{K}$, $\mathbb{L}$ (pp. 127–132) | maximal totally real subfield of $\overline{\mathbb{Q}}$, maximal CM subfield $\mathbb{K}(\sqrt{-1})$ | — |
| « weilien » | contained in $\mathbb{L}$: totally real or CM | `IsWeilien` (for an element) |
| $\mathcal{O}$, $\sigma$, $o$ | $\mathrm{End}(X)$, usually a maximal order | — |
| $\mathbb{P}(\sigma/A)$ | right $\sigma$-modules locally free of rank 1 over $\operatorname{Spec} A$ | — |
| $\mathrm{Brd}$, $\mathrm{Brdt}$, $\mathrm{Eqv}$, $\mathrm{Éq}$ | Brandt group, autoequivalences | — |
| $T_K$, $V_K$, $S^\circ_K$ | $R_{K/\mathbb{Q}}\mathbb{G}_m$, its norm-one torus, Serre's torus | — |
| $\Psi_\Sigma$ | reflex norm of a CM structure $\Sigma$ | — |
| $T_\alpha$, $\xi_\ell$, $\xi_{x,p}$, $\xi_{x,\mathbb{Z}}$ | fundamental pro-torsor, its canonical points | — |

The letter $\xi$ serves four purposes on the pages; the text below says each time which. *Motives*
in the « Assumes » column means a Tannakian semisimple category of motives, which the standard
conjectures would give; *integral motives* means motives with integral coefficients, also
conjectural.

## 3. Results, in the order of the pages

The statements are summarised in our words; the exact wording is on the page. The two leaves of
§ 5 on the Brauer group are taken in their own order, 178 then 175.

### Groupe de Galois motivique commutatif, corps de base fini (pp. 1–13)

**15.1 — fibre functors $T_\ell$, $T_p$ (p. 2).** The category $\mathcal{M}$ of motives over $\mathbb{F}_p$ has fibre functors $T_\ell$ over $\mathbb{Q}_\ell$ ($\ell \ne p$) with values in $\widehat{\mathbb{Z}}$-modules, and $T_p$ (crystalline) with values in $\mathbb{Q}_p$-spaces with an automorphism; « ici on ne peut remplacer $\mathbb{Z}$ par $\widehat{\mathbb{Z}}$ ». The last remark is right (the crystalline Frobenius has non-unit eigenvalues as soon as a slope is non-zero). Status: *conjecture*.

**15.2 — $F^0$ on motives of level 0 (p. 2).** A natural fibre functor $F^0$ over $\mathbb{Q}$ on $\mathrm{Niv}^0(\mathcal{M})$ (motives of level 0), $F^0(H^0(X)) = f_*\mathbb{Q}_X$, $F^0(\mathbb{Q}(1)) = \mathbb{Q}$; the fibre functors of $\mathcal{M}$ extending $F^0$ correspond to $\operatorname{Ker}(G^0 \xrightarrow{\varepsilon} \mathbb{G}_m)$; $G$ is commutative. Status: *conjecture*.

**15.3 — $G$ of multiplicative type, characters = Weil $p$-numbers (pp. 2–4).** By the conjectures of Tate and Tate–Honda, $G$ is of multiplicative type with character group $\Gamma \subset \overline{\mathbb{Q}}^*$ the $\lambda$ algebraic integers, $\ell$-adic units for $\ell \ne p$, with $|\lambda_i| = p^{\nu/2}$ for all conjugates. As written ($\lambda$ integral, $\nu \ge 0$) this is a monoid (effective motives); the group is the one they generate. Under the Tate conjecture and semisimplicity of Frobenius this is J. S. Milne, Motives over finite fields (Proc. Symp. Pure Math. 55, 1994). Status: *conjecture*.

**15.4 — torsion of $\Gamma' = \Gamma/(\mu \cdot p^{\mathbb{Z}})$ (p. 4).** $G^0$ has character group $\Gamma/\mu_\infty$; $\varepsilon$ corresponds to $1 \mapsto p$; $\operatorname{Ker}(\varepsilon|G^0)$ has character group $\Gamma' = \Gamma/(\text{roots of unity}, p^\nu)$, whose torsion subgroup is $\mathbb{Z}/2$, generated by the class of $p^{1/2}$. Elementary: if $\lambda^n = \zeta p^m$ with $|\lambda| = p^{\nu/2}$ then $(\lambda^2/p^\nu)^n$ is a root of unity, so $\lambda^2 \in \mu \cdot p^{\mathbb{Z}}$.
**Lean:** `sq_mem_of_torsion`, `torsion_classes`, `sqrt_class_ne_one`.
Status: *proved*. On elements, by his comparison of absolute values: a class of $\Gamma'$ of finite order has $\lambda^2 = \zeta' p^\nu$; the torsion classes are those of $\zeta p^j$ and $\zeta p^{1/2} p^j$; $p^{1/2}$ is a Weil number of weight 1 and not of the form $\zeta p^m$.

**15.5 — $H \simeq H^0 \times \mu_2$ (p. 4).** $0 \to H^0 \to H \to \mu_2 \to 0$, $H^0$ a compact torus, split by $i|\mu_2$. The page writes $i|\mu_2 : \mu_2 \to H^0$; a splitting needs a section of $H \to \mu_2$, i.e. $i|\mu_2$ lands in $H$. Algebraic core on characters: $\Gamma' \simeq \Gamma'/\mathrm{tors} \times \mathbb{Z}/2$, split by $x \mapsto i^*(x) \bmod 2$.
**Lean:** `splitting_bijective`.
Status: *partial*. On character groups: for $f$ the weight mod 2 (well defined on $\Gamma'$, $p$ having weight 2) and $t$ the class of $p^{1/2}$, $(a, n) \mapsto a + nt$ is an additive bijection $\operatorname{Ker} f \times \mathbb{Z}/2 \to \Gamma'$. The dual statement on $H$ (groups of multiplicative type) is not formalised.

**15.6 — classification by $\xi_0 \in H^2(\mathbb{Q}, H)$ (p. 6).** $\mathcal{M}$ with grading, augmentation and $F_0$ is known by the class of a gerbe, $\xi_0 \in H^2(\mathbb{Q}, H) \simeq H^2(\mathbb{Q}, H^0) \times H^2(\mathbb{Q}, \mu_2)$; N.B. the grading is $i^*(\lambda) = \nu \iff |\lambda| = p^{\nu/2}$. Status: *not formalised*.

**15.7 — split at $\ell \ne p$ (p. 6).** The $F_\ell$ ($\ell \ne p$) extend $F_0$ and split the gerbe at $\ell$: the data are $\xi \in H^2(\mathbb{Q} \bmod T, H)$, $T = \coprod_{\ell \ne p} \operatorname{Spec}\mathbb{Q}_\ell$, i.e. $\xi$ split at all finite $\ell \ne p$. Status: *not formalised*.

**15.8 — $\xi_p = \partial(\eta_p)$, $\eta_p$ = Frobenius (pp. 6–8).** At $p$, $T_p$ and $F_p$ differ by a torsor $\eta_p$ under $G/H$ (extension of $\widehat{\mathbb{Z}}$ by $\mathbb{G}_m$, split), $\xi_p = \partial(\eta_p)$, $H^1(\mathbb{Q}_p, G/H) \simeq H^1(\mathbb{Q}_p, \widehat{\mathbb{Z}})$, and $\eta_p$ is the class of the Frobenius isomorphism $\mathrm{Gal}(\overline{\mathbb{Q}}_p/\mathbb{Q}_p) \to \widehat{\mathbb{Z}}$ (« trivialement »). Status: *not formalised*.

**15.9 — « Donc on connaît $\xi$ » (pp. 8–10).** The components of $\xi$ are known from all places; $\sum \mathrm{inv}_v = 0$ for the $\mu_2$ part; for the compact torus $H^0$ the component at $\infty$ vanishes; hence $\xi$ is known. The reading notes that this needs $\text{Ш}^2(\mathbb{Q}, H^0) = 0$, supplied as a hypothesis.
**Lean:** none.
Status: *not formalised*. Gerbes and $H^2$ of tori are not in Mathlib, and « on connaît $\xi$ » needs $\text{Ш}^2(\mathbb{Q}, H^0) = 0$, which the page does not argue.

**15.10 — N.B.: no fibre functor over $\mathbb{R}$ (p. 10).** $\mathcal{M}$ has no fibre functor over $\mathbb{R}$; a fortiori $\xi_\infty \ne 0$, its $H^2(\mathbb{R}, \mu_2)$-component the non-zero element. The justification is largely illegible; the statement agrees with Prop. 2 of p. 116 (15.94). Status: *not formalised*.

**15.11 — diagrams: $G^0 \to G \to \widehat{\mathbb{Z}}$, canonical Frobenius (p. 12).** $G^0 \to G \to \widehat{\mathbb{Z}} \to 0$ dual to $\Gamma/\mu \leftarrow \Gamma \leftarrow \mu$; $\varepsilon i(\lambda) = \lambda^2$, $|\lambda| = p^{i^*(\lambda)/2}$, $\varepsilon^*(1) = p$; a canonical Frobenius $\varphi \in G(\mathbb{Q})$; $(G_{\mathbb{F}_p})_{\mathrm{red}} \to G_{\mathbb{Q}_p}$ dual to $\Gamma \subset \overline{\mathbb{Q}}_p^*$, with the normalised $p$-adic valuation. Status: *not formalised*.

**15.12 — $\mathrm{End}(M)$ of a simple motive (p. 12).** For $M$ simple, the centre of $A_M = \mathrm{End}(M)$ is generated by $\varphi_M$; $A \otimes \mathbb{Q}_\ell \simeq \mathrm{End}(T_\ell(M))$ « par Tate–Honda si $M$ une VA »; $A_M$ splits at all finite $\ell \ne p$. For abelian varieties a theorem (J. Tate, Invent. Math. 2, 1966); for motives it is the Tate conjecture. Status: *conjecture*.

**15.13 — $H^2(\mathbb{Q}, H)$ by Tate–Nakayama (p. 13).** $H^2(\mathbb{Q}, H) = \varinjlim H^2(G, K^* \otimes \check{M})$ and the exact sequence of the class formation, with $\widehat{H}^{-1}$, $\widehat{H}^0$ local and global; at $\infty$, $\check{M}/2\check{M}$ in the compact case. Status: *not formalised*.

**15.14 — $i^* \varepsilon^* = 2\,\mathrm{Id}$; Weil units (p. 13).** $\Gamma^0 = \operatorname{Ker} i^*$ is the group of Weil units, and $i^*\varepsilon^* = 2\,\mathrm{Id}$ (since $|p| = p^{2/2}$).
**Lean:** `weight_eps`.
Status: *proved*. The weight of $p^n$ is $2n$ at every embedding. The Lean statement is this one-line computation $|p^n|^2 = p^{2n}$; $i^*$ and $\varepsilon^*$ are not defined as maps, and the page writes no more than the computation (« $|\lambda| = p^{i^*(\lambda)/2}$ », « $\varepsilon^*(1) = p$ »).

**15.15 — $u = \zeta p^\nu$ a Weil unit ⇒ $\nu = 0$ (p. 13).** If a Weil unit is $\zeta p^\nu$ with $\zeta$ a root of unity, then $\nu = 0$ and $u$ is a root of unity.
**Lean:** `weilUnit_eq`.
Status: *proved*. His argument by absolute values.

### Catégories de Deuring (pp. 15–55)

**15.16 — définition (D) (p. 15).** $A$ a Dedekind ring with field of fractions $K$: an $A$-preadditive $C$ is a Deuring category if some object $X$ has a) $\mathcal{O} = \mathrm{End}(X)$ a maximal order in an Azumaya algebra over $K$; b) $P \otimes_{\mathcal{O}} X$ exists for invertible right $\mathcal{O}$-modules $P$; c) $P \mapsto P \otimes_{\mathcal{O}} X$ an equivalence. N.B.: a) is independent of b), c). Status: *not formalised*.

**15.17 — (D) for one object gives (D) for all (pp. 15–16).** If (D) holds for one object it holds for every object: for $P$ an object, the commutant $\mathcal{O}'$ is a maximal order and $Q \mapsto Q \otimes_{\mathcal{O}'} P$ an equivalence, quasi-inverse $P' \mapsto \mathrm{Hom}(P, P')$. Proof on the page (« $\pm$ trivial »). Status: *not formalised*.

**15.18 — Morita criterion; maximal orders (p. 16).** $\mathcal{O}$, $\mathcal{O}'$ give equivalent categories iff there is an $(\mathcal{O}, \mathcal{O}')$-bimodule invertible on both sides; then $\mathcal{O}_K \simeq \mathcal{O}'_K$, and conversely for maximal orders (the page writes $\mathcal{O}\mathcal{O}' \subset K$, for $E$). Status: *not formalised*.

**15.19 — equivalent to maximal is maximal (pp. 16–17).** If $\mathcal{O}$ is a maximal order and $\mathcal{O}'$ is equivalent to it, $\mathcal{O}'$ is maximal: maximality is local and they are locally isomorphic. Status: *not formalised*.

**15.20 — classes ↔ $\mathrm{Br}(K)$ (p. 17).** Classes of « strictement Deuringiennes » categories correspond to classes of Azumaya algebras over $A$, « i.e. » to $\mathrm{Br}(K)$. The reading: to isomorphism classes of central simple algebras (Brauer class and degree), not to $\mathrm{Br}(K)$.
**Lean:** none.
Status: *not formalised*. Maximal orders are not in Mathlib. The « i.e. $\mathrm{Br}(K)$ » forgets the degree: classes of Deuring categories correspond to central simple algebras up to isomorphism (class and degree). $M_2(\mathbb{Q})$ and $\mathbb{Q}$ have the same class, but objects of $\mathbb{P}(M_2(\mathbb{Z}))$ and $\mathbb{P}(\mathbb{Z})$ have endomorphism rings of ranks 4 and 1 (by hand). On the page $\mathrm{Br}(K)$ is written over an $A$ (ours; Book II leaves the order of the overwrite open, see [review/transcriptions.md](review/transcriptions.md)), and p. 17 says Azumaya « sur $A$ » where p. 15 says « sur $K$ »: read literally (Azumaya algebras over $A$) the classes would lie in $\mathrm{Br}(A)$, a subgroup of $\mathrm{Br}(K)$ (the classes unramified at every prime of $A$), not in all of $\mathrm{Br}(K)$. The sentence before, on maximal orders of algebras over $K$, shows $K$ is meant; the degree is forgotten in either reading.

**15.21 — $\mathrm{Equiv}(C, C')$ and bimodules (p. 17).** $\mathrm{Equiv}(C, C')$ is a torsor category under $\mathrm{Equiv}(C)$; an equivalence is known by $(\varphi(X), \mathcal{O} \simeq \mathrm{End}\,\varphi(X))$; autoequivalences are the biinvertible bimodules, composition is $\otimes$; automorphisms of the identity are the units of the centre. Status: *not formalised*.

**15.22 — Gr-category: $\mathrm{Brd}(\mathcal{O})$, $\mathcal{O}^{\natural *}$, $\xi \in H^3$ (p. 18).** The autoequivalences form a Gr-category with invariants the Brandt group $\mathrm{Brd}(\mathcal{O})$ (classes), $\mathcal{O}^{\natural *} = \mathrm{End}(\mathrm{id}_C)$ (the page writes $\pi_1$ and $\pi_0$ the other way round), trivial action, and a class $\xi \in H^3(\mathrm{Brd}(\mathcal{O}), \mathcal{O}^{\natural *})$. Status: *not formalised*.

**15.23 — 2-groupoid; $\mathrm{Brd} \to \mathcal{D}$ a 2-equivalence (pp. 18–19).** Deuring categories equivalent to one another form a 2-groupoid; the 2-functor $\mathcal{O} \mapsto C_{\mathcal{O}}$ from the Brandt 2-category is a 2-equivalence, « malheureusement » with no natural inverse. Status: *not formalised*.

**15.24 — the gerbe of banalisations (p. 19).** Assuming $A \simeq \mathrm{End}(\mathrm{id}_C)$: banalisations $C \to \mathrm{Mod}(\mathcal{O}_T)$ form a gerbe with band $\mathbb{G}_m$, equivalent to the gerbe of banalisations of $\mathcal{O}$; the last sentence (independence of $X$) is a doubtful reading. The reading: the gerbe lives on the open set where $\mathcal{O}$ is Azumaya. Status: *not formalised*.

**15.25 — $C \to \mathrm{Rep}(\mathcal{G})$ fully faithful; Deuring–Azumaya = gerbe + rank (p. 20).** $C \to \mathrm{Rep}(\mathcal{G})$ is fully faithful with image the representations of degree 1, locally of given rank; a Deuring–Azumaya category is a $\mathbb{G}_m$-gerbe with a rank function realisable by an Azumaya algebra. Margin: $\det X$, $\det(P \otimes X) \simeq \det X \cdot N_{\mathrm{rd}}(P)$. Status: *not formalised*.

**15.26 — canonical determinants; conditions for $A = \mathbb{Z}$ (pp. 20–21).** Over the open $U$ where $\mathcal{O}$ is Azumaya, a gerbe $\mathcal{G}_U$ with class in $\mathrm{Br}(U)$ killed by $n$; canonical invertible objects $\det(X_{A'})$ need $\det P \simeq A$ functorially, which works if $\mathrm{Pic}(A) = 0$, $\Phi \cap A^* = \{1\}$, $\Phi \cdot A^* = K^*$ ($\Phi = N_{\mathrm{red}}(E^*)$); « vérifiées » for $A = \mathbb{Z}$ (with $E$ definite, $\Phi = \mathbb{Q}^*_{>0}$ by the Hasse–Schilling norm theorem); the band then reduces to $\mu_2$. Status: *not formalised*.

**15.27 — Deuring: supersingular curves, $B_{p,\infty}$ (p. 22).** « D'après Deuring », the category of (supersingular) elliptic curves in characteristic $p$ is a Deuring category over $\mathbb{Z}$, of the quaternion algebra over $\mathbb{Q}$ ramified exactly at $p$ and $\infty$, of order 2 in $\mathrm{Br}(\mathbb{Q})$; it gives a $\mu_2$-gerbe over $\mathbb{Z}[1/p]$. Status: *not formalised*.

**15.28 — banalisation over $A' = \prod_{\ell \ne p} \mathbb{Z}_\ell$ (pp. 22–23).** Over $A' = \prod_{\ell \ne p, \infty} \mathbb{Z}_\ell$ a banalisation of $C_{A'}$ gives $\varphi(T) \simeq A'(1)$, whence $\mathcal{G}_{A'} \simeq \mathcal{H}_{A'}$, the gerbe of square roots of $A'(1)$. Status: *not formalised*.

**15.29 — $\mathbb{Z}_\ell^*/\mathbb{Z}_\ell^{*2}$ (p. 23).** $H^1(A', \mu_2) \simeq \prod_{\ell \ne p} \mathbb{Z}_\ell^*/\mathbb{Z}_\ell^{*2}$, and $\mathbb{Z}_\ell^*/\mathbb{Z}_\ell^{*2} \simeq \mathbb{Z}/2$ for $\ell \ne 2$, $(\mathbb{Z}/2)^2$ for $\ell = 2$. Elementary ($p$-adic units, Hensel). Margin: no natural origin « a priori ».
**Lean:** `isSquare_iff_toZMod`.
Status: *partial*. For $\ell \ne 2$ an $\ell$-adic unit is a square iff its residue mod $\ell$ is (Mathlib's `hensels_lemma`), so $\mathbb{Z}_\ell^*/\mathbb{Z}_\ell^{*2} \simeq \mathbb{F}_\ell^*/\mathbb{F}_\ell^{*2}$. The order 2 of that group, the case $\ell = 2$ (squares $\equiv 1 \bmod 8$) and the étale $H^1$ are not formalised.

**15.30 — $H^1(\mathbb{Z}[1/p], \mu_2) \simeq (\mathbb{Z}/2)^2$ (p. 23).** $H^1(\mathbb{Z}[1/p], \mu_2) \simeq \mathbb{Z}/2 \times \mathbb{Z}/2$, the two generators corresponding to $\sqrt{p}$, $\sqrt{-1}$. Elementary: $\mathrm{Pic}\,\mathbb{Z}[1/p] = 0$ and $\mathbb{Z}[1/p]^* = \pm p^{\mathbb{Z}}$.
**Lean:** none.
Status: *not formalised*. Étale (Kummer) $H^1$ is not in Mathlib. The statement is true: $\mathbb{Z}[1/p]^* = \pm p^{\mathbb{Z}}$ and $\mathrm{Pic}\,\mathbb{Z}[1/p] = 0$ give the four classes of $\pm 1, \pm p$ mod squares, generated by $\sqrt{p}$ and $\sqrt{-1}$. Not written in Lean.

**15.31 — the map $\rho$ (p. 23).** The invariant lies in $\Pi/\rho(\mathbb{Z}/2)$, $\rho : H^1(\mathbb{Z}[1/p], \mu_2) \to H^1(A', \mu_2)$ with $\rho(1,0)_\ell = 0$ iff $p$ is a square in $\mathbb{Z}_\ell^*$ (iff a square mod $\ell$ for $\ell \ne 2$), likewise for $-1$. Margin: the group $(\mathbb{Z}/2)^2$ is removed by orientations at $\infty$ and $p$. Elementary core: Hensel's lemma.
**Lean:** `isSquare_iff_toZMod`.
Status: *partial*. The criterion « $p$ a square in $\mathbb{Z}_\ell^*$ iff a square mod $\ell$ » for $\ell \ne 2$. The torsor-theoretic part is not formalised.

**15.32 — Deuring category over $A$, three equivalent forms (p. 25).** Second redaction, $A$ any commutative ring: $C \approx \mathbb{P}(\sigma/A)$ (right $\sigma$-modules locally free of rank 1) ⟺ some $X_0$ with a), b) ⟺ every $X_0$. Status: *not formalised*.

**15.33 — N.B. twisting by $P$; commutative case (p. 25).** $\sigma$, $\sigma'$ give equivalent categories iff $\sigma' \simeq \mathrm{End}(P)$ for some $P \in \mathbb{P}(\sigma/A)$; if $\sigma$ is commutative, $\sigma' \simeq \sigma$. Elementary core: the endomorphism ring of an invertible module over a commutative ring is the ring.
**Lean:** none.
Status: *not formalised*. The commutative case is the classical $\mathrm{End}_A(P) = A$ for $P$ invertible; the Morita statement for non-commutative $\sigma$ is not in Mathlib. Not written in Lean.

**15.34 — admissible functors; base change $C_{A'}$ (pp. 25–27).** Admissible functors commute with $P \otimes_\sigma X$; it suffices to test one $X$; they correspond to pairs $(X', u : \sigma \to \sigma')$; $C_{A'}$ solves a universal problem, $\mathrm{Hom}_{\mathrm{ad}}(C, C') \simeq \mathrm{Hom}_{\mathrm{ad}_{A'}}(C_{A'}, C')$; an equivalence $C_{A'} \to C'$ forces $C'$ Deuring and $\sigma \otimes A' \simeq \sigma'$. Status: *not formalised*.

**15.35 — autoequivalences = bitorsors; torsor category (pp. 27–29).** The Gr-category of autoequivalences is that of bitorsors under $(\sigma, \sigma)$; equivalences $C \to C'$ form a torsor category under it. Status: *not formalised*.

**15.36 — Ex. 1: maximal orders; $\pi_1$, local $\pi_0 = 1$ (p. 29).** Deuring categories « de type $E$ » from maximal orders of a semisimple $E$; margin: $\pi_1 = Z^*$ ($Z$ the integral closure of $A$ in the centre), $A^*$ if $E$ central; if $A$ is local, $\pi_0 = 1$. The last holds only when $E$ is unramified at $A$; when ramified with index $e$, $\pi_0 = \mathbb{Z}/e$ (p. 69, 15.59).
**Lean:** none.
Status: *not formalised*. Maximal orders are not in Mathlib. « $\pi_0 = 1$ » in the local case holds when $E$ is unramified at $A$; when it ramifies with index $e$, $\pi_0 = \mathbb{Z}/e$, as his own p. 69 finds (15.59).

**15.37 — Ex. 2: norms $(\nu, \alpha)$ (p. 31).** A norm of $C$ relative to a Deuring category $D$: $\nu(P \otimes_\sigma X) \simeq \mathrm{Nr}_{\sigma/A}(P) \otimes \nu(X)$ with transitivity; « Montrer qu'il y a une $D$ universelle », $\nu_A(C)$; for fixed $X$ norms ↔ objects $T$; if $\mathrm{Nr}_{\sigma/A}(P) \simeq A$ functorially, an admissible $\varphi$ gives a canonical $T_\varphi$.
**Lean:** none.
Status: *not formalised*. The universal norm is announced (« Montrer ») and not constructed.

**15.38 — Ex. 3: $(C, \tau)$ as generalised gerbes (p. 33).** A $\mu_n$-gerbe gives $(C, \tau)$ (representations of weight 1 and rank $n$ per the reading; the page « degré $n$, rang 1 »; $\tau$ the determinant); autoequivalences of $(C, \tau)$ = bimodules with $N_{\sigma/A}(P) \simeq A$; in the local case a strictly commutative Picard category with $\pi_1 = \mu_n(A)$, equivalent to $\mathrm{Tors}(S, \mu_n)$. Status: *not formalised*.

**15.39 — $0 \to H^1(S,\mu_n) \to \pi_0\mathrm{Brd}(C,\tau) \to \mathrm{Ram}(C/A) \to 0$ (p. 35).** With $\mathrm{Ram}(C/A) = \mathrm{Brd}(C)/\mathrm{Pic}(A) \simeq \bigoplus_p \mathbb{Z}/e_p$; the equivalences $(C_{A'}, T_{A'}) \to (C', T')$ form a torsor category, under $\mathrm{Tors}(S', \mu_n)$ if $C'$ is unramified; « À vérifier !! ». The reading: the map onto $\mathrm{Ram}$ is surjective when $\mathrm{Pic}(A) = 0$.
**Lean:** none.
Status: *not formalised*. His « À vérifier !! »; Picard categories are not in Mathlib.

**15.40 — canonical $T \in \nu(C)$; torsor under $\mathrm{Brd}(C',T')/\mathrm{Im}$ (p. 37).** The Deuring–Brauer category carries a canonical $T \in \nu(C)$ (a section $c$ of $\mathrm{Éq}(C, T) \to \mathrm{Éq}(C)$); classes of equivalences $(C, T)_{A'} \to (C', T')$ form a torsor under $\mathrm{Brd}(C', T')/\mathrm{Im}\,\mathrm{Brd}(C)$; the maps $\rho \mapsto (\rho, u_\rho) \mapsto (\rho', u_{\rho'})$. Status: *not formalised*.

**15.41 — $\mathrm{Brd}(C) = \mathbb{Z}/2$ for $B_{p,\infty}$ (p. 39).** For $\xi \in \mathrm{Br}(\mathbb{Q})$ ramified at $p$ and $\infty$, $\mathrm{Brd}(C)$ is the Picard category $\mathbb{Z}/2$, generated by the Frobenius $E \mapsto E^{(p)} = E/\operatorname{Ker} F_E$, i.e. the prime two-sided ideal $\mathfrak{m}$ over $p$, $N(\mathfrak{m}) = p\mathbb{Z}$, $\bar\rho = p$. Status: *not formalised*.

**15.42 — images over $A'$, $\mathbb{Z}_p$, $\mathbb{R}$ (p. 39).** If $p$ is invertible in $A'$ the image is the residue of $p$ mod squares; over $\mathbb{Z}_p$, $\mathrm{Brd}(C_p, T_p)$ is an extension of $\mathbb{Z}/2$ by $\mathbb{Z}_p^*/\mathbb{Z}_p^{*2} \times \mathbb{Z}/2$ « $= H^1(\mathbb{Z}_p, \mu_2)$ »; over $\mathbb{R}$ a torsor under $\mathbb{R}^*/\mathbb{R}^{*2}$; « On trouve donc » (cut). The reading: the group is $\mathbb{Z}_p^*/\mathbb{Z}_p^{*2} \times \mathbb{Z}/2 = H^1(\mathbb{Q}_p, \mu_2)$, split, not $H^1(\mathbb{Z}_p, \mu_2)$; over $\mathbb{R}$ compared with the model gerbe.
**Lean:** none.
Status: *not formalised*. The bracket « $= H^1(\mathbb{Z}_p, \mu_2)$ » stands for $H^1(\mathbb{Q}_p, \mu_2) = \mathbb{Q}_p^*/\mathbb{Q}_p^{*2} \simeq \mathbb{Z}_p^*/\mathbb{Z}_p^{*2} \times \mathbb{Z}/2$ (Kummer); the passage ends unfinished. Galois cohomology of $\mathbb{Q}_p$ is not in Mathlib.

**15.43 — torsor $\mathcal{T}'(C)$ under $\Gamma'$; $\Gamma \simeq H^1(\mathbb{A}, \mu_2)$ (p. 41).** The split categories at $\ell \ne p$, the $F$-crystals of rank 2 and slope 1/2 at $p$, and the real gerbe give a torsor $\mathcal{T}'(C)$ under $\Gamma' = A'^*/A'^{*2} \times (\mathbb{Z}_p^*/\mathbb{Z}_p^{*2} \times \mathbb{Z}/2) \times \mathbb{R}^*/\mathbb{R}^{*2}$; Frobenius acts by $(p, f = (0,1), p)$; $\Gamma = \Gamma'/f(\pm 1) \simeq \Gamma'_0 = H^1(\mathbb{A}, \mu_2)$ canonically; $\mathcal{T}(C)$ does not depend on $C$. Status: *not formalised*.

**15.44 — $\mathcal{T}(\overline{\mathbb{F}}_p)$ canonical under $H^1(\mathbb{A}, \mu_2)$ (p. 43).** $\mathcal{T}(\overline{\mathbb{F}}_p)$ is a canonical torsor under $H^1(\mathbb{A}, \mu_2) = \prod_\ell \mathbb{Z}_\ell^*/\mathbb{Z}_\ell^{*2}$ ($\ell$ including $p$, $\infty$): $f \in \widehat{\mathbb{Z}}$ acts by $(p, f, p)$, hence trivially. N.B.: a suggested trivial $\mu_2$-gerbe on $\mathbb{A}$; pairs $(C, \alpha)$; margins on $(M, o)$, $(M^{(p)}, o)$ and « Trop compliqué ». Status: *not formalised*.

**15.45 — the $(C, \alpha)$ are equivalent; the gerbe $\mathcal{G}(C, \alpha)$ (p. 45).** Any two $(C, \alpha)$ are equivalent, the equivalences forming a connected groupoid with $\pi_1 = \mathbb{Z}/2$; the $\mu_2$-gerbe $\mathcal{G}(C, \alpha)$ on $\prod_\ell \mathbb{Z}_\ell$ is determined up to an equivalence unique up to sign, and depends on $\overline{\mathbb{F}}_p$. Status: *not formalised*.

**15.46 — « canonical » $\overline{\mathbb{F}}_p = \varinjlim \mathbb{F}_p[T]/\Phi_{p^n-1}$ (p. 45).** He would define $\mathbb{F}_{p^n} = \mathbb{F}_p[T]/\Phi_{p^n-1}(T)$ canonically. This ring is a product of $\varphi(p^n-1)/n$ copies of $\mathbb{F}_{p^n}$ ($\Phi_{p^n-1}$ splits over $\mathbb{F}_p$ into irreducible factors of degree $n$), not a field in general (e.g. $p = 2$, $n = 4$: $\Phi_{15} = (T^4+T+1)(T^4+T^3+1)$ in $\mathbb{F}_2[T]$).
**Lean:** `not_isField_adjoinRoot_cyclotomic`, `cyclotomic_eight_zmod_three`.
Status: *refuted*. In the case he asks for first, $\mathbb{F}_{p^2}$: for $p = 3$, $\Phi_8 = T^4 + 1 = (T^2 + T + 2)(T^2 + 2T + 2)$ over $\mathbb{F}_3$, so $\mathbb{F}_3[T]/\Phi_8$ has zero divisors ($\simeq \mathbb{F}_9 \times \mathbb{F}_9$). The formula is not struck (facsimile, both transcriptions). It is a tentative definition, not a claim he tests: « On veut s'en tirer en définissant » (Book II « On peut »; the facsimile favours « veut », see [review/transcriptions.md](review/transcriptions.md)), left with a trailing dash at the foot of the page and never revisited (p. 47 goes on with the gerbe). *Refuted* stands for the formula: it fails at $n = 2$ for every $p \ge 3$, since $\Phi_{p^2-1}$ has $\varphi(p^2-1)/2 \ge 2$ irreducible factors, and holds at $n = 2$ only for $p = 2$. The modern repair of his wish for a canonical $\mathbb{F}_{p^n}$ is a coherent choice of one irreducible factor of each $\Phi_{p^n-1}$, compatible under norms: the Conway polynomials (L. S. Heath, N. A. Loehr, « New algorithms for generating Conway polynomials over finite fields », Proc. 10th ACM-SIAM SODA, 1999, pp. 429–437; a 2004 journal version, J. Symbolic Comput. 38, is unchecked).

**15.47 — 2-category $\mathcal{S}$; torsor $\mathcal{T}_p$ (p. 47).** The $(C, \alpha)$ form a 2-category with $\pi_0 = \pi_1 = 0$, $\pi_2 = \mathbb{Z}/2$; the chain $\mathrm{Éq}(C_\pi) \to \mathrm{Éq}(C, T) \to \mathrm{Éq}(C_p, T_p)$ is fully faithful with rigid quotient; the classes of equivalences mod $\mathrm{Éq}(C)$ form a torsor $\mathcal{T}_p$ under $\mathbb{Z}_p^*/\mathbb{Z}_p^{*2}$. Status: *not formalised*.

**15.48 — canonical gerbe on the adèles; the « élément de Deuring » (p. 49).** A canonical $\mu_2$-gerbe $\mathcal{G}(\xi)$ on the adèles; the theory of curves of Hasse invariant 0 gives a) $\delta_p = \xi_p \in \mathcal{T}_p$ (« élément de Deuring »), b) a section of $\mathcal{G}(\xi_p)$ defined up to sign at infinity. Status: *not formalised*.

**15.49 — at infinity: sign ambiguity (p. 51).** « À l'infini, la situation n'est pas très belle »: $\mathfrak{h}(\xi_p)_{\mathbb{R}}$ is trivial and polarised « mais il reste l'ambiguïté de signe »; $C(\xi_p)_{/\infty}$ ≈ one-dimensional $\mathbb{H}$-vector spaces; a functor « canonique au signe près » to $\mathcal{C}\ell(\mathbb{R})$.
**Lean:** none.
Status: *not formalised*. Left open by him (the sign at infinity).

**15.50 — « Détermination de $\xi_p$ ? » (p. 53).** An element of $\mathcal{T}_p$ is a function $(M, o) \mapsto u_\xi(M, o) \in \mathrm{Isom}(\bigwedge^2 M, T_p)/\mathbb{Z}_p^{*2}$ ($M$ an $F$-crystal of rank 2 over $\mathbb{F}_{p^2}$ with $o$-action) with (i) invariance under isomorphisms, (ii) compatibility with twisting by $P$ ($\det M' \simeq N_{o/\mathbb{Z}}(P) \otimes \det M \simeq \det M$); N.B. (i) amounts to Frobenius invariance. The determination is not made.
**Lean:** none.
Status: *not formalised*. A question he leaves open; $F$-crystals are not in Mathlib.

**15.51 — triples $(M_0, o, i)$, $R$ = integers of $\mathbb{Q}[T]/(T^2+p)$ (p. 55).** Equivalently data on triples with $i : R \to o$, $R$ the ring of integers of $\mathbb{Q}(\sqrt{-p})$, i.e. a descent of $M$ to $\mathbb{F}_p$ with $F^2 + p = 0$. The reading: Frobenius generates $\mathbb{Z}[\sqrt{-p}]$, the full ring of integers only when $-p \equiv 2, 3 \bmod 4$. For $p \ge 5$ every supersingular curve over $\mathbb{F}_p$ has trace $0$, so $F^2 + p = 0$; for $p = 2, 3$ trace $0$ occurs but is not forced.
**Lean:** none.
Status: *not formalised*. $F$-crystals and endomorphism rings of supersingular curves are not in Mathlib. As written « l'anneau des entiers » is too strong: Frobenius generates $\mathbb{Z}[\sqrt{-p}]$, the ring of integers only for $p \equiv 1, 2 \bmod 4$, so the equivalence with descents satisfying $F^2 + p = 0$ needs $\mathbb{Z}[T]/(T^2 + p)$ (by hand). $F^2 + p = 0$ holds for every supersingular curve over $\mathbb{F}_p$ when $p \ge 5$ (the trace is divisible by $p$ and at most $2\sqrt{p}$ in absolute value, hence $0$); for $p = 2, 3$ trace-$0$ supersingular curves exist ($y^2 + y = x^3$ over $\mathbb{F}_2$, 3 points; $y^2 = x^3 - x$ over $\mathbb{F}_3$, 4 points: `card_affine_points_zmod_two`, `card_affine_points_zmod_three`, GAP #308, affine counts, not page statements), but supersingular curves with traces $\pm 2$ over $\mathbb{F}_2$ and $\pm 3$ over $\mathbb{F}_3$ also occur (e.g. $y^2 + y = x^3 + x$, 5 points; $y^2 = x^3 - x + 1$, 7 points), for which $F^2 + p \ne 0$.

### The typescript « Catégories de Deuring » and the Brandt Picard category (pp. 58–77)

**15.52 — admissible functors (typescript § 1) (p. 58).** An $A$-linear functor is admissible if $P \otimes_o F(X) \to F(P \otimes_o X)$ is an isomorphism whenever defined; for a Deuring category it suffices to test one $X$ with $o = \mathrm{End}(X)$ and $P \in \mathbb{P}(o/A)$; then $\mathrm{Hom}_{A\text{-adm}}(C, C') \simeq$ objects of $C'$ with $o$-action such that $P \otimes_o X'$ exists; the category of admissible functors is $A$-linear. Typed margin: « coadmissible », compatible with Hom. Status: *not formalised*.

**15.53 — $C(1)$ and the Yoneda embedding (p. 58).** $C(1) = \mathrm{Hom}_{A\text{-adm}}(C^\circ, \mathrm{Mod}(A))$, and $i : C \to C(1)$, $X \mapsto \mathrm{Hom}(-, X)$, is fully faithful. Status: *not formalised*.

**15.54 — strict generator: $C_{sp}(1)$ = projective $o$-modules (pp. 58–59).** With a strict generator $X$ (every object $P \otimes_o X$, $P$ projective of finite type), $F(Y)$ is projective of finite type, and $C_{sp}(1)$ (« spéciaux ») is the category of right projective $o$-modules of finite type, the « saturée » of $C$; margin « il faut être prudent : loc. libre de rang fini ». Status: *not formalised*.

**15.55 — (1) strict and reasonable external tensor products (p. 60).** $P \otimes_o X \to \mathrm{Hom}_o(\check{P}, X)$; « strict » if an isomorphism, « raisonnables » if so for all projective $P$ of finite type; if $C$ is additive and Karoubian this holds and $P \otimes_o X$ exists (« condition automatique »); $P \mapsto P \otimes_o X$ is fully faithful. Status: *not formalised*.

**15.56 — (2) « jolie » categories (pp. 60–62).** $C$ « jolie » if tensor products are reasonable and $\mathrm{Hom}(X, X')$ is projective of finite type with the right commutant; with a strict generator, $C$ is a full subcategory of $\mathbb{P}_d(o)$ containing $o$; a « jolie » category is the inductive limit of its « strictement monogènes » full subcategories. Status: *not formalised*.

**15.57 — $\mathrm{Brdt}$ acts on $\mathrm{Is}(C)$; long exact sequence (p. 65).** $\mathrm{Brdt}(C) = \pi_0$ acts on the isomorphism classes of $C$, with quotient the classes of algebras « apparentées » and stabiliser $\mathrm{Autext}(o)$ « si $\mathrm{Brdt}(A) = 0$ » (read $\mathrm{Pic}(A)$; the reading: no hypothesis needed); exact sequence $0 \to o^{Z*} \to o^* \to \mathrm{Aut}_A o \to \mathrm{Brdt}(C) \to \mathrm{Is}\,C \to \mathrm{Is}\,\mathcal{O} \to 0$, boxed as the homotopy sequence of « $C$ fibrée sur $\mathcal{O}$, de fibre $\mathcal{B}$ ». Status: *not formalised*.

**15.58 — $\mathrm{Pic}(A) \to \mathcal{B}$; $\mathrm{Ram}(C/A) \simeq \bigoplus \mathbb{Z}/e_p$ (pp. 65–67).** For $C$ central, $\mathrm{Pic}(A) \to \mathrm{Eqv}(C)$, $L \mapsto L \otimes_A -$, is fully faithful, $\pi_1(\mathcal{B}) = A^*$, and $\mathrm{Pic}(A) \to \mathrm{Brd}(C) \to \mathrm{Ram}(C/A) \to 0$ with $\mathrm{Brd}\,C/\mathrm{Pic}(A) \simeq \mathrm{Div}(C)/\mathrm{Div}(A) = \bigoplus_{p \text{ ramified}} \mathbb{Z}/e_p$ in the Brandt case. Margin: « Somme des $\mathrm{Br}(\hat{K}_p)/\mathrm{Br}(\hat{A}_p)$ ??? ». Status: *not formalised*.

**15.59 — local case: $\mathrm{Brd} = \mathrm{Autext}(o) = \mathbb{Z}/e$ (p. 69).** $A$ local Dedekind: $\mathrm{Is}(C) = 1$, $\mathrm{Brd}(C) = \mathbb{Z}/e$, $\mathrm{Pic}(A) = 0$, so $\mathrm{Autext}(o) = \mathbb{Z}/e$: a local obstruction to automorphisms being inner. If they are locally inner, the obstruction lies in $\mathrm{Pic}(A)$ (very uncertain paragraph). Status: *not formalised*.

**15.60 — Deuring skew fields: the exact sequence, $o^*$, $j = 0$, $12^3$ (p. 69).** For $B_{p,\infty}$: $\mathbb{Z}/2 \to o^* \to \mathrm{Aut}(o) \to \mathbb{Z}/2 \to \pi_0(C, X) \to \pi_0(\mathcal{O}, o) \to 1$; $o^* = \mathbb{Z}/2$ except for $j = 0$ or $12^3$, « $\mathbb{Z}/4$ resp. $\mathbb{Z}/6$ » ($p \ne 2, 3$); $\mathrm{Aut}(o) \to \mathbb{Z}/2$ onto iff $j \in \mathbb{F}_p$. The pairing is inverted: $j = 1728$ has automorphism group $\mathbb{Z}/4$, $j = 0$ has $\mathbb{Z}/6$. Both transcriptions read it so.
**Lean:** none.
Status: *not formalised*. Automorphism groups of elliptic curves are not in Mathlib. The facsimile confirms the pairing as transcribed (« $j = 0$ ou $j = 12^3$ … $\mathbb{Z}/4$ resp. $\mathbb{Z}/6$ »), which is the wrong way round: $\mathrm{Aut}(E) = \mathbb{Z}/6$ for $j = 0$ and $\mathbb{Z}/4$ for $j = 1728$, $p \ne 2, 3$ (J. H. Silverman, The Arithmetic of Elliptic Curves, Th. III.10.1).

**15.61 — « pour quels $p$ ces $j$ sont d'inv. de Hasse nul »; $-1$ square mod $p$ (pp. 69, 76).** Margin question, with jottings on p. 76: « $-1$ carré mod $p$ ; $p \equiv 1\ (4)$ », $\left[\frac{-1}{p}\right] = -1$. Answer: $j = 1728$ is supersingular iff $p \equiv 3 \bmod 4$, $j = 0$ iff $p \equiv 2 \bmod 3$; the jotting is Mathlib's `ZMod.exists_sq_eq_neg_one_iff`. The sentence « Question : $o^*$ est-il tjs égal » is cut.
**Lean:** Mathlib (below).
Status: *partial*. The jotting « $-1$ carré mod $p$ ; $p \equiv 1\ (4)$ » is Mathlib's `ZMod.exists_sq_eq_neg_one_iff`. Which $j$ are supersingular needs elliptic curves over finite fields, not in Mathlib.

**15.62 — three 2-categories $\mathcal{B}$, $\mathcal{B}_1$, $\mathcal{B}_2$ (p. 71).** With $K$ semi-local and every automorphism of $E$ inner: Deuring categories of type $o$, bimodules locally free of rank 1 with $\otimes_{o'}$, and the Brandt 2-groupoid of suborders of $E$ with bimodules inside $E$ are equivalent 2-categories; the 2-functors $\mathcal{B}_2 \to \mathcal{B}_1 \to \mathcal{B}$ « n'ont pas de quasi-inverses naturels ». Status: *not formalised*.

**15.63 — condition (C): $LM = ML$ (p. 73).** (C): for every $o \subset E$, the composition of special $(o, o)$-lattices is commutative, $LM = ML$. Margin: believed true for localisations (Dedekind of dimension 1, « cf. Auslander »), locally equivalent to commutation of biprincipal two-sided ideals. For maximal orders over a Dedekind ring the two-sided ideals commute (I. Reiner, Maximal Orders, 1975). Status: *not formalised*.

**15.64 — strict commutativity on $\mathrm{Eqv}(C)$ (pp. 73–75).** $\mathrm{Eqv}(C) \simeq \mathrm{Hom}_{\mathcal{B}_1}(o, o)$, the strict commutative Picard category of special lattices; transport gives a strict commutativity $c : L \otimes M \simeq M \otimes L$ via $L'M' = M'L'$ in $E$; « il est immédiat » that it does not depend on the embeddings. Status: *not formalised*.

**15.65 — Proposition (independence of $X$) (p. 75).** The commutativity constraint does not depend on $X$: for $X' = P \otimes X$ with $P \subset E$, $L \mapsto PLP^{-1}$ respects $LM = ML$; « OK ». Proof on the page. Status: *not formalised*.

**15.66 — Conclusion: the Brandt Picard category $\mathcal{B}$ (p. 77).** The $\mathrm{Eqv}(C)$ are strict Picard categories, canonically equivalent: one Picard category $\mathcal{B}$ (« catégorie de Picard de Brandt »); $\mathrm{Eqv}(C, C')$ is a $\mathcal{B}$-torsor category; $C' \mapsto \mathrm{Eqv}(C, C')$ is an equivalence of $\mathcal{B}_0$ with the 2-category of torsor categories under $\mathcal{B}$; compatible with base change. Finding « 15-brandt-picard-category ». Status: *not formalised*.

### Typescript « Localisation pour les variétés abéliennes » (pp. 80–81)

**15.67 — § 1, a)–e) (pp. 80–81).** $C_{A'}$ with $\mathrm{Hom} \otimes_A A'$; $C$ « localisable » if it gives a Zariski stack on affine opens; a) $P \otimes_R X$ exists for $P$ locally $\simeq R$, fully faithful, essential image the objects locally isomorphic to $X$; b) additive case, locally free $P$, image locally $X^n$; N.B. Karoubian suffices; c) $\mathrm{Mod}(R, C)$ localisable (not on $R$); d) restriction to opens; e) « apparentés » objects form a localisable Deuring category (the typescript stops there). Status: *not formalised*.

### Gerbes with commutative band, and Weil $q$-numbers (pp. 83–124)

**15.68 — $U^\circ$ is a compact torus (p. 83).** $\mathcal{M}$ semisimple with commutative band, $G$ of multiplicative type; a faithful $E$ gives $G(\mathbb{Q}) \hookrightarrow \mathrm{End}(E)$; a polarisation makes $A = \mathrm{End}(E)$ a Riemann algebra with $\varphi(u)\varphi(u)' = \varepsilon(u)$ (the reading: $\varepsilon(u)^w$ for weight $w$); $U = \operatorname{Ker}\varepsilon$ lands in the unitary group, so $U^\circ$ is a compact torus. Status: *conjecture*.

**15.69 — $B = \prod L_i$ CM; $H^u$ compact (p. 85).** The algebra $B$ generated by $G(\mathbb{Q})$ is a product of fields $L_i$, each totally imaginary quadratic over a totally real $K_i$ (the reading: or totally real with trivial involution), with complex conjugation as involution; $B^* = H(\mathbb{Q})$, $H = \prod R_{L_i/\mathbb{Q}}\mathbb{G}_m$, and $H^u = \prod R_{K_i/\mathbb{Q}}\Gamma_i$ is a compact torus. N.B.: determine $\varepsilon$, $j$. The structure of commutative algebras with positive involution is classical (Albert). Status: *conjecture*.

**15.70 — general band: $(\operatorname{Ker}\varepsilon)^\circ$ compact (p. 87).** For any gerbe, the maximal commutative quotient band $\mathcal{L}'$ gives a group $H$ with $(\operatorname{Ker}(\varepsilon : H \to \mathbb{G}_m))^\circ$ a compact torus. Status: *conjecture*.

**15.71 — a) ⟺ b) ⟺ c): $(T, f)$, $M \subset \overline{\mathbb{Q}}^*$, $(V, f)$ (p. 89).** A group $T$ of multiplicative type with a Zariski-generating $f \in T(\mathbb{Q})$ ⟺ a Galois-stable subgroup $M \subset \overline{\mathbb{Q}}^*$ ⟺ a full subcategory of $\mathbb{Q}$-spaces with semisimple endomorphism stable under $\otimes$, $\oplus$, subobjects (the reading: and duals). Status: *not formalised*.

**15.72 — a) ⇒ b) ⟺ c): absolute values $q^{j^*(m)/\alpha}$ (pp. 89–91).** With $j : \mathbb{G}_m \to T$, $\varepsilon j(\lambda) = \lambda^\alpha$, $q = \varepsilon(f)$: a) $T^\circ/\mathrm{Im}\,j$ compact ⇒ b) $|m| = q^{j^*(m)/\alpha}$ for $m \in M$ ⟺ c) eigenvalues of $f$ on objects of degree $i$ have absolute value $q^{i/\alpha}$. b) ⟺ c) on the page; a) ⇒ c) on p. 91 via $T_{\mathbb{R}}^\circ = U_{\mathbb{R}} S_{\mathbb{R}}$, $f^\nu = u\,j(x)$. The reading proves a) ⟺ b).
**Lean:** none.
Status: *not formalised*. Groups of multiplicative type over $\mathbb{Q}$ and real tori are not in Mathlib; b) ⟺ c) is the dictionary of 15.71, and the arithmetic of b) for $\alpha = 2$ is 15.106.

**15.73 — a) ⟺ a « positive » structure on $M$ (p. 91).** a) is equivalent to $M$ carrying a « positive » structure of motivic algebras; « ceci … implique que » (cut).
**Lean:** none.
Status: *not formalised*. The sentence is cut (« ceci … implique que »): nothing to check.

**15.74 — for $\alpha = 2$: a) ⟺ $\lambda\bar\lambda = q^{j^*(\lambda)}$ (p. 93).** For $\alpha = 2$, $q > 0$: a) ⟺ for every $\lambda \in M$ some $\lambda^r \in \mathbf{Q}'(i)^*$ and $\lambda\bar\lambda = q^i$ ⟺ $\lambda\bar\lambda = q^{j^*(\lambda)}$ for every $\lambda$ ($\mathbf{Q}'$ the maximal totally real field). Status: *not formalised*.

**15.75 — Corollaire; real Weil numbers (p. 93).** If $\lambda_\alpha\bar\lambda_\alpha = \lambda\bar\lambda \in \mathbb{Q}$ for all conjugates, some $\lambda^r \in \mathbf{Q}'(i)$ and $\lambda$ is realised; N.B. the real such $\lambda$ are « les triviaux » $(q^{1/2})^i$ (with a free sign); N.B. $p^{1/4}$, all of whose conjugates have the same modulus, is not in $\mathbf{Q}'(i)$: the rationality of $|\lambda|^2$ matters. The Proposition of p. 130 gives $\lambda$ itself in $\mathbb{L}$.
**Lean:** `sq_eq_of_mem`, `isWeilien_of_allNormSq`.
Status: *partial*. The N.B. on real $\lambda$: a totally real $\lambda$ with $|\lambda_\alpha|^2 = Q$ has $\lambda^2 = Q$, so $\lambda = \pm(q^{1/2})^i$. The Corollary holds with $r = 1$ ($\lambda \in \mathbf{Q}'(i)$, by 15.106). The N.B. on $p^{1/4}$ and the realisation of $\lambda$ in some $(M, f)$ are not formalised.

**15.76 — Proposition: Weil $q$-numbers (i)–(iv) (p. 93).** For $\lambda \in \overline{\mathbb{Q}}^*$, $q \in \mathbb{Q}_{>0}$, equivalent: (i) $|\lambda_\alpha| = q^{i/2}$ for all conjugates; (ii) $\lambda \in \mathbf{Q}'(i)$ with $\lambda\bar\lambda = q^i$; (ii bis) some power in $\mathbf{Q}'(i)$; (iii) $\lambda$ an eigenvalue of $f$ for $(G, f, j, \varepsilon)$ with $\operatorname{Ker}\varepsilon$ compact; (iv) image of $f$ in a commutative Riemann algebra with $ff' = q^i$. (i) ⟺ (ii) ⟺ (ii bis) is elementary given 15.106; (iii), (iv) need tori and Riemann algebras.
**Lean:** `weilNumber_tfae`.
Status: *partial*. (i) ⟺ (ii) ⟺ (ii bis), with $\mathbf{Q}'(i)$ in the form (i) of p. 128. (iii), (iv) need groups of multiplicative type and Riemann algebras.

**15.77 — Prop.: $x\,\sigma x = 1$ with divisor $h(\mathfrak{p} - \mathfrak{p}')$ (p. 95).** $L/K$ quadratic, $\mathfrak{p}$ of $K$ split into $\mathfrak{p}, \mathfrak{p}'$: some $x \in L^*$ with $x\,\sigma x = 1$ and divisor $h(\mathfrak{p} - \mathfrak{p}')$ for some $h \in \mathbb{N}^*$. His proof (with $h$ first the order of a class) ($y$ of divisor $h(\mathfrak{p} - \mathfrak{p}')$, $x = y^2/Ny$) gives $2h(\mathfrak{p} - \mathfrak{p}')$, as the page itself writes under the formula. Margin: divisors of norm-1 elements are those of norm zero (up to torsion). With $2h$ the statement holds, and is elementary given the finiteness of the class group (in Mathlib).
**Lean:** none.
Status: *not formalised*. The ideal theory of $L/K$ with the Galois action on ideals is not set up here. The statement holds as written (« où $h \in \mathbb{N}^*$ »), his proof giving $2h$ (by hand, with the finiteness of the class group, in Mathlib). The margin « Plus précisément … » overstates (our reading « norme $1$ » is uncertain): read exactly, the divisors of norm-1 elements are not all the divisors of norm 0 ($\mathfrak{p} - \mathfrak{p}'$ itself need not be the divisor of an element); they form a subgroup of finite index. The « up to torsion » above is the reading's, not the page's.

**15.78 — N.B.: $\lambda\bar\lambda = p^i$, $p$ not split ⇒ $\lambda = p^{i/2}\zeta$ (p. 95).** $K$ totally real, $L$ CM, Galois over $\mathbb{Q}$ (the hypothesis is filled by the second transcription), $\lambda$ integral with $\lambda\bar\lambda = p^i$ and the primes over $p$ not split: $\mu = \lambda^2/p^i$ has $\mu\bar\mu = 1$ and is a unit, hence a root of unity, so $\lambda = p^{i/2} u$, $u$ a root of unity. Uses Kronecker's theorem (Mathlib: `NumberField.Embeddings.pow_eq_one_of_norm_eq_one`).
**Lean:** `rootOfUnity_of_isIntegral`.
Status: *partial*. The last step: if $\mu = \lambda^2/p^i$ is integral and $|\lambda_\alpha|^2 = p^i$ for all conjugates, $\mu$ is a root of unity (Kronecker, Mathlib). The integrality of $\mu$ from the non-splitting of the primes over $p$ is a hypothesis.

**15.79 — the group $U$ of absolute units outside $p$ with $u\bar u = 1$ (p. 97).** $K$ totally real, $L$ CM over $K$ ($\lambda \in K$ on the page for $\lambda \in L$), $q = p^n$: $\lambda = q^{i/2}u$ with $u$ a unit outside $p$, $u\bar u = 1$; $U \to \mathbb{Z}^P$ has finite kernel and image of finite index in the divisors $D$ with $D + \bar D = 0$; $U \simeq \mathbb{Z}^Q$ up to a finite group. Status: *not formalised*.

**15.80 — necessary conditions for Frobenius eigenvalues (p. 99).** For a projective (« lisse » in the second transcription) variety over $\mathbb{F}_q$, an eigenvalue $\lambda$ of Frobenius satisfies 1) $\lambda$ integral, 2) $\lambda \in \mathbf{Q}'(\sqrt{-1})$, 3) $\lambda^2 = q^i u$ with $u$ an absolute unit outside $p$ ⟺ $|\lambda_\alpha| = q^{i/2}$; 4) struck, « conséquence de 2 et 3 !!! » (the page writes $in/2$ for $in$); weights under $q \to q^m$. Necessity is Deligne's theorem (Publ. Math. IHÉS 43, 1974) with integrality (Deligne, SGA 7 II); 2) follows from 3) by 15.106. Status: *not formalised*.

**15.81 — « Conjecture fondamentale » (p. 99).** The necessary conditions are sufficient (margin « Th. d'existence de motifs sur $\mathbb{F}_q$ »); this would determine the motivic Galois group of $\mathbb{F}_q$. For weight 1 and abelian varieties this is the Honda–Tate theorem (T. Honda, J. Math. Soc. Japan 20, 1968); the description of the group, under the Tate conjecture, is Milne 1994. Nothing more is claimed here for all weights. Status: *conjecture*.

**15.82 — $M(q)$, $G(q)$ and the transition maps (p. 101).** $M(q^m) \subset M(q) \subset M(p)$, $M(q)^m \subset M(q^m)$; $G(q)$, dual to $M(q)$, is the motivic Galois group of $\mathbb{F}_q$ (conjecturally); $G(q^m) \to G(q)$, $f_{q^m} \mapsto f_q^m$, is dual to raising to the $m$-th power, with finite kernel and cokernel killed by $m$; the limit $M(q^\infty)$ is torsion-free; margin $M(q) \simeq \mathbb{Z} \times M^\circ(q)$ (the reading: for every $q$). Elementary on groups of Weil numbers.
**Lean:** `IsWeilNumber.of_pow`, `IsWeilNumber.pow`.
Status: *partial*. $M(q^m) \subset M(q)$ (weight $m w$) and $\lambda \mapsto \lambda^m$ from $M(q)$ to $M(q^m)$; the finiteness of the kernel and the margin $M(q) \simeq \mathbb{Z} \times M^\circ(q)$ are not formalised. The margin's hypothesis « si … $r$ pair » is unnecessary rather than wrong: under it the splitting is true, and it is true for every $q$, $q^{1/2}$ being a Weil $q$-number of weight 1.

**15.83 — $M^\circ(q^\infty) \simeq M^\circ(q) \otimes \mathbb{Q} \simeq P/U$ (p. 103).** $M^\circ(q^\infty) = \varinjlim M^\circ(q^m) \simeq M^\circ(q) \otimes \mathbb{Q}$, a quotient $P/U$ ($U$ roots of unity, $P$ the $\lambda$ with a power in $M^\circ(q)$). A boxed attempt and the question whether $\lambda^h \in M^\circ(p^{hn})$ are struck (not counted).
**Lean:** none.
Status: *not formalised*. Direct limits of character groups are not set up here. The statement is true: the weight-0 condition does not depend on $q$ (`isWeilNumber_zero_iff`), the transition maps are $\lambda \mapsto \lambda^m$, and the limit is $(M^\circ/\mu) \otimes \mathbb{Q} \simeq P/U$.

**15.84 — geometric form: the motivic Galois group of $\overline{\mathbb{F}}_p$ (p. 105).** The motivic Galois group of $\overline{\mathbb{F}}_p$ would be $D(M^\circ \otimes \mathbb{Q}) \times \mathbb{G}_m$, with $j$ the inclusion of $\mathbb{G}_m$ and $\varepsilon(x, \lambda) = \lambda^2$. Under the Tate conjecture this is the Weil-number torus of Milne 1994. Status: *conjecture*.

**15.85 — « Conjecture affaiblie » (p. 105).** If $\lambda = p^{i/2}u$ is an algebraic integer with $u^n \in \mathbf{Q}'(i)^*$ and $v_{\mathfrak{p}}(u^n) + v_{\mathfrak{p}'}(u^n) = 0$ for conjugate pairs of primes, some $\lambda^m$ is an eigenvalue of $f_{p^m}$ on a semisimple motive of weight $i$ over $\mathbb{F}_{p^m}$. Margin: would follow from complex multiplication (Taniyama–Shimura). Weight 1 is Honda–Tate. Status: *conjecture*.

**15.86 — A) $L = K(x)$ totally imaginary ⟺ $(x - \bar x)^2$ totally negative (p. 107).** $K$ totally real (margin: its group contains all conjugates of $\tau$; the second transcription reads « ne contient aucun conjugué », which would make $K$ totally imaginary), $L = K(x)$ quadratic: $L$ is totally imaginary iff $\Delta = (x - \bar x)^2$ is totally negative. Elementary.
**Lean:** `totallyImaginary_iff`.
Status: *proved*. On elements: for $x$ a root of $T^2 - sT + n$, $s$, $n$ totally real, no conjugate of $x$ is real iff $(x - \bar x)^2 = s^2 - 4n$ is totally negative. The page writes $x^2 + ax + b$ with $a = x + \bar x$ (sign slip).

**15.87 — B) $x$ generates a CM field ⟺ $x \in \mathbf{Q}'(i) - \mathbf{Q}'$ (p. 107).** 1) $x + \bar x$ totally real and $(x - \bar x)^2$ totally negative ⟺ 2) $x$ generates a totally imaginary quadratic extension of a totally real field ⟺ 2') $x \in \mathbf{Q}'(i) - \mathbf{Q}'$; margin $x\bar x = \frac14((x + \bar x)^2 - (x - \bar x)^2)$; Remarque: the conditions of 1) are stable under conjugation. Proof on the page (via A)).
**Lean:** `condB_tfae`.
Status: *proved*. On elements, 1) ⟺ 2) ⟺ 2') with $\bar x$ the conjugate at the chosen embedding; his proof via A).

**15.88 — C) $x \in \mathbf{Q}'(i)$, and 3) ⇒ 4) « ? » (p. 107).** 1) $x + \bar x$ totally real, $(x - \bar x)^2$ totally $\le 0$ ⟺ 2) $x$ in some CM or totally real field ⟺ 3) $x \in \mathbf{Q}'(i)$; 3) ⇒ 4) $x_\alpha\bar x_\alpha$ totally positive for every conjugate; the converse is marked « ? ⇑ ».
**Lean:** `condC_iff`, `totallyPositive_of_isWeilien`.
Status: *partial*. 1) ⟺ 3) and 3) ⟹ 4) (« négatif » read $\le 0$: in French « positif, négatif » mean $\ge 0$, $\le 0$, and B) writes « str. » when the inequality is strict, so the reading is the page's own usage). `totallyPositive_of_isWeilien` adds $x \ne 0$ and concludes $> 0$; with « positif » read $\ge 0$ the page needs no such hypothesis, and the Lean statement is the stronger form, harmless. His « ? » on 4) ⟹ 3) is not settled here; 2) is 15.105.

**15.89 — $M_0(q)/\mathrm{tors} \simeq (\mathbb{Z}^{\mathcal{P}})'$ (p. 109).** For $L$ CM Galois, $M(q)$ the $\lambda \in L$ integral outside $p$ with $\lambda\bar\lambda = q^i$: « On a vu que » $M_0(q)/\mathrm{Torsion} \simeq (\mathbb{Z}^{\mathcal{P}})'$. Page 97 gives only a subgroup of finite index; p. 111 notes that a lift exists only if equality holds, and p. 113 looks for a counterexample. N.B. $M_0(q) = M_0(p)$.
**Lean:** none.
Status: *not formalised*. The $S$-unit theorem is not in Mathlib. « On a vu que » overstates p. 97 (a subgroup of finite index); he finds this himself on pp. 111–113 (15.91, 15.92).

**15.90 — $v_{\mathfrak{P}}$, decomposition field $L_0$ (p. 109).** A prime $\mathfrak{P}$ of $L$ over $p$ gives $v_{\mathfrak{P}} : \mathbb{G}_{m,L} \to G_L$, rational over the fixed field $L_0$ of the decomposition group; $K_0 = L_0 \cap K$; $L_0$ is imaginary since $\tau\mathfrak{P} \ne \mathfrak{P}$. Status: *not formalised*.

**15.91 — the torus $G'$ and the isogeny $G' \to G^\circ$ (p. 111).** $G' = R_{K_0/\mathbb{Q}}\operatorname{Ker}(N_{L_0/K_0})$, $G'(\mathbb{Q}) = \operatorname{Ker}(N : L_0^* \to K_0^*)$; $\varphi : G' \to G$ an isogeny onto $G^\circ$; $v_{\mathfrak{P}}$ factors through $G'_{L_0}$; $f_0 = f\,j(p^{1/2})$ lifts to $G'(\mathbb{Q})$ only if $M(q)/\mathrm{torsion} \simeq (\mathbb{Z}^{\mathcal{P}})'$. Status: *not formalised*.

**15.92 — failure for $K_0 = \mathbb{Q}$: $\mathrm{Pic}(A)$ not a 2-group (p. 113).** « Ce n'est en général pas le cas, même si $K_0 = \mathbb{Q}$ » (filled from the second transcription): it suffices that $\mathbb{Z}/2$ act non-trivially on $\mathrm{Pic}(A)$, $A$ the integers of $L$; it acts by symmetry, so one needs $\mathrm{Pic}(A)$ not a 2-group; « demander à Serre ? ». For an imaginary quadratic field conjugation acts as $-1$ on the class group, so any class number with an odd part (e.g. $\mathbb{Q}(\sqrt{-23})$, $h = 3$) qualifies. Status: *not formalised*.

**15.93 — Proposition 1: $U$ a torus ⟺ $\varepsilon$ primitive ⟺ real fibre functor (p. 116).** $G$ commutative from a motivic situation, $U = \operatorname{Ker}(G^\circ \to \mathbb{G}_m)$: (i) $U$ a torus ⟺ (ii) $\varepsilon$ primitive among the characters (« normalisés ») ⟺ (iii) $\mathcal{M}_{\mathbb{R}}$ has a (« normalisé ») fibre functor; always for even degrees. Proofs: (i) ⟺ (ii) from $\varepsilon j(\lambda) = \lambda^2$; (iii) ⇒ (ii) by the fundamental alternating form; (i) ⇒ (iii) since $H^2(\mathbb{R}, T) = 0$ for a compact torus. (i) ⟺ (ii) is lattice algebra: $X/\mathbb{Z}\varepsilon$ is torsion-free iff $\varepsilon$ is primitive. Finding « 15-real-fibre-functor-criterion ».
**Lean:** `quotTorsionFree_iff_primitive`, `not_primitive_iff`, `primitive_of_eq_two_smul`.
Status: *partial*. (i) ⟺ (ii) on the character lattice $\mathbb{Z}^n$: $X/\mathbb{Z}\varepsilon$ is torsion-free iff $\varepsilon$ is primitive; with $\langle\varepsilon, j\rangle = 2$, $\varepsilon$ is not primitive iff $\varepsilon = 2\chi$ ((1 ii) ⟺ non (2 ii)); the page's last step for even degrees, $j = 2j'$ so $\langle\varepsilon, j'\rangle = 1$ and $\varepsilon$ is primitive (`primitive_of_eq_two_smul`, GAP #308). (iii), real fibre functors, is not formalised.

**15.94 — Proposition 2: $U = U^\circ \times \mu_2$ ⟺ $\varepsilon$ a square ⟺ no real fibre functor (p. 116).** (i) $U \simeq U^\circ \times \mu_2$ ⟺ (ii) $\varepsilon$ a « normalised » square (« carré » without « pas », both transcriptions; the second adds « dans $\mathrm{Hom}(G^0, G_m)$ ») ⟺ (iii) no real fibre functor; (1 ii) ⟺ not (2 ii). Lattice core: if $\langle \varepsilon, j\rangle = 2$ and $\varepsilon = 2\chi$, the torsion of $X/\mathbb{Z}\varepsilon$ is $\mathbb{Z}/2$, split by $x \mapsto \langle x, j\rangle \bmod 2$.
**Lean:** `torsion_of_square`, `not_primitive_iff`, `splitting_bijective`.
Status: *partial*. If $\langle\varepsilon, j\rangle = 2$ and $\varepsilon = 2\chi$, the torsion of $X/\mathbb{Z}\varepsilon$ is $\{0, \bar\chi\}$, split by $\langle\cdot, j\rangle \bmod 2$. (iii) is not formalised.

**15.95 — Cor.: $\mathcal{M}^{\mathrm{pair}}$ has a real fibre functor (p. 116).** For any $\mathcal{M}$, the even-degree subcategory (group $G/j(\mu_2)$) has an $\mathbb{R}$-fibre functor. Status: *not formalised*.

**15.96 — Cor. in the case of Prop. 2 (p. 118).** $G^\circ \simeq U^\circ \times \mathbb{G}_m$ with $\varepsilon = \mathrm{pr}_2$ and $j = j_1^2$ (the reading: $\chi = \mathrm{pr}_2$, $\varepsilon = \chi^2$); the tensor structure of $\mathcal{M}_{\mathbb{R}}$ is known by $G$ and the non-zero element of $H^2(\mathbb{R}, U)$; an object of degree 1 and rank 2. Status: *not formalised*.

**15.97 — real fibre functors ↔ polarisations; $H^1(\mathbb{R}, U) \simeq (\mathbb{Z}/2)^{\dim U}$ (p. 118).** If $\mathcal{G}_{\mathbb{R}} \ne \emptyset$, its classes form a torsor under $H^1(\mathbb{R}, U) \simeq {}_2U(\mathbb{R}) \simeq (\mathbb{Z}/2)^{\dim U}$ ($U$ a compact torus); polarising structures $i_1 : \mu_{2,\mathbb{C}} \to G^\circ_{\mathbb{C}}$ (« $\mu_2$ » confirmed in ours; the reading suspects $\mu_4$) with $\varepsilon i_1 = \mathrm{id}$, $i_1\bar\imath_1 = j$ form a torsor under the same group; the compatible map between them is « donc bijective ». Elementary core: $H^1(\mathbb{Z}/2, \mathbb{Z}^n)$ with action $-1$ is $(\mathbb{Z}/2)^n$; a map of torsors compatible with the action is bijective.
**Lean:** `cocycle_coboundary_U1`, `bijective_of_equivariant`.
Status: *partial*. One factor of a compact torus: on $\mathbb{C}^*$ with $\tau z = \bar z^{-1}$, cocycles are the real $z$, coboundaries the positive ones, so $H^1 = \mathbb{R}^*/\mathbb{R}_{>0} = {}_2U(1)(\mathbb{R})$; and a map of torsors compatible with the action is bijective (« donc bijective »). Fibre functors and polarisations are not formalised.

**15.98 — Question: $\mathrm{Aut}(G^\circ, \varepsilon, j)$ transitive on $\mathrm{Pol}(G)$? (p. 120).** Is the automorphism group transitive on polarisations, or can one distinguish a preferred one? Status: *not formalised*.

**15.99 — the distinguished cocharacter over $\mathbb{F}_q$; example $\mathbb{Q}(\sqrt{-p})$ (p. 120).** For motives over $\mathbb{F}_q$ a distinguished class $i$ with $\bar\imath i = j$, $\varepsilon i = \mathrm{id}$, given by $\lambda \mapsto \frac1n v_{\mathfrak{P}}(\lambda)$ (the reading: a fractional cocharacter, the slope cocharacter); $v_{\mathfrak{P}}(\lambda) + v_{\mathfrak{P}}(\bar\lambda) = j^*(\lambda)$; N.B. an automorphism of $G^\circ$ respecting $i$ is the identity. Margin example: $q = p \ne 2$, $L = \mathbb{Q}(\sqrt{-p})$ of class number 1, $p = 3, 7, 11$ (true).
**Lean:** none.
Status: *not formalised*. The slope cocharacter needs tori over $\mathbb{Q}$. The margin's class numbers $h(\mathbb{Q}(\sqrt{-p})) = 1$ for $p = 3, 7, 11$ are classical (the list of Heegner and Stark) but not computed in Mathlib.

**15.100 — differences $i - i'$; complex conjugation on $G$ (p. 122).** The differences $i - i'$ span a subgroup of finite index of $\mathrm{Hom}(\mathbb{G}_m, G^\circ_{\mathbb{C}})$, with no control of the index (« Question semble sérieuse »); over a finite field complex conjugation induces an involution $u \mapsto u'$ of $G$, which is complex conjugation on cocharacters. Status: *not formalised*.

**15.101 — the involution does not lift to the gerbe (p. 124).** « Il ne semble pas » that this involution comes from one of the gerbe, because of the fundamental class in $H^2(\mathbb{Q}, U)$; fragmentary. Status: *reading to check*.

### The maximal totally real field and the maximal CM field (pp. 127–132)

**15.102 — Définition, Scholie: totally real, totally positive (p. 127).** Definitions of totally real fields and elements, totally $> 0$, $\ge 0$; Scholie: $x$ totally real iff $\mathbb{Q}(x)$ is; totally $\ge 0$ iff $0$ or totally $> 0$; « tot. $\ge$ » is an order on $K$; a field generated by totally real subfields or elements is totally real; there is a largest totally real subfield.
**Lean:** `totNonneg_iff`, `totLE_isOrder`, `isTotallyReal_closure_iff`.
Status: *proved*. The element statements here; the field statements are Mathlib's `isTotallyReal_iSup` and `maximalRealSubfield` (his « clôture tot. réelle »).

**15.103 — $\mathbb{K}$ ↔ $\pi'$; $\pi'^{\mathrm{ab}}$ killed by 2 (pp. 127–128).** The maximal totally real field $\mathbb{K} \subset \overline{\mathbb{Q}}$ corresponds to the closed normal subgroup $\pi'$ generated by complex conjugation $\tau$; $H = \pi'^{\mathrm{ab}}$ is topologically generated by the conjugates of $\dot\tau$, of order $\le 2$, so is killed by 2.
**Lean:** `abelianization_sq_eq_one`.
Status: *partial*. The group core: a group generated by elements of order dividing 2 has abelianisation killed by 2 (for the profinite $\pi'$, the subgroup generated is dense). The Galois correspondence $\mathbb{K} \leftrightarrow \pi'$ is not formalised.

**15.104 — (i) ⟺ (ii) ⟺ (iii); uniqueness of $\mathbb{L}$ (p. 128).** For $L$ abelian over $\mathbb{K}$, $L \ne \mathbb{K}$: (i) the conjugates of $\tau$ agree on $L$ ⟺ (ii) $L/\mathbb{K}$ quadratic and $L$ Galois over $\mathbb{Q}$ ⟺ (iii) $L/\mathbb{K}$ quadratic purely imaginary; such $L$ is unique, and exists ($\mathbb{K}(\sqrt{-1})$). Proof on the page.
**Lean:** `card_eq_two_of_generators_eq`, `condB_tfae`.
Status: *partial*. (i) ⟹ $\Gamma \simeq \mathbb{Z}/2$ (group core), and (i) ⟺ (iii) on elements (`condB_tfae`). Existence and uniqueness of $\mathbb{L}$ as a subfield of $\overline{\mathbb{Q}}$ need infinite Galois theory over $\mathbb{K}$, not done here.

**15.105 — Corollaire: $L \subset \mathbb{L}$ ⟺ totally real or CM; N.B. (p. 129).** A subfield $L \subset \overline{\mathbb{Q}}$ lies in $\mathbb{L}$ iff it is totally real or a totally imaginary quadratic extension of a totally real field; N.B. $\mathbb{L}$ is the largest Galois extension in whose group $\tau$ is central, so it contains $\mathbb{Q}^{\mathrm{ab}}$.
**Lean:** `condC_iff`.
Status: *partial*. On elements: $x \in \mathbb{L}$ iff $x$ is a root of $T^2 - sT + n$ over totally real $s$, $n$ with discriminant totally $\le 0$. The N.B. in finite form is Mathlib's `NumberField.IsCMField.of_isAbelianGalois`. The Corollary for subfields of $\overline{\mathbb{Q}}$ is not formalised.

**15.106 — Proposition (a) ⟺ (b) ⟺ (b') ⟺ (b'') ⟺ (c) (pp. 130–131).** For $Q \in \mathbb{Q}^*$ and $\lambda$ algebraic: (a) $|\lambda_\alpha|^2 = Q$ for all conjugates ⟺ (b) $\lambda$ in a totally real field or a CM extension of one, with $|\lambda|^2 = Q$ ⟺ (b') the same with $K = \mathbb{Q}(\lambda + Q/\lambda)$ ⟺ (b'') $\lambda^2 - a\lambda + Q = 0$ with $a$ totally real and $4Q - a^2$ zero or totally positive ⟺ (c) $\lambda \in \mathbb{L}$, $|\lambda|^2 = Q$. Full proof on the page. The page has $Q \in \mathbb{Q}^*$, and nothing more is needed: for $Q < 0$ every condition fails.
**Lean:** `weil_tfae`.
Status: *proved*. All five conditions, his proof, for $Q \in \mathbb{Q}^*$ as written; (b) in the form of A) of p. 107, (c) with $\mathbb{L}$ in the form (i) of p. 128.

**15.107 — Remarque: CM fields generated by Weil numbers (pp. 131–132).** $K$ totally real, $Q \in \mathbb{Q}$, $Q > 1$: some CM quadratic extension $L$ of $K$ is generated over $\mathbb{Q}$ by $\lambda$ with $\lambda\bar\lambda = Q^i$ (take $K = \mathbb{Q}(a)$, $i$ with $4Q^i - a^2$ totally $> 0$), integral if $Q \in \mathbb{Z}$; then $\lambda' = \lambda^{1/i} \in \mathbb{L}$ with $|\lambda'|^2 = Q$ (the page writes $\lambda\bar\lambda = Q$ for $Q^i$). A boxed corollary before it is struck, rightly (not counted).
**Lean:** `exists_pow_totPos`, `remarque_131`, `remarque_132`.
Status: *partial*. The choice of $i$, $|\lambda_\alpha|^2 = Q^i$, no real conjugate, $a = \lambda + Q^i/\lambda$ (so $\mathbb{Q}(\lambda) \supset K$), and $\lambda' = \lambda^{1/i} \in \mathbb{L}$ with $|\lambda'_\alpha|^2 = Q$; the end of p. 132, $\mathbb{Q}(\lambda')$ purely imaginary and containing $K = \mathbb{Q}(a)$ (`remarque_132`, GAP #308). Integrality for $Q \in \mathbb{Z}$ is not formalised.

### Groupes de Galois motiviques commutatifs (pp. 134–138)

**15.108 — Tate part: $\varepsilon$, the gerbe $\mathcal{G}_\varphi$ (p. 134).** $\mathcal{M}_0$ generated by $\mathbb{Q}(1)$ gives $\mathcal{G} \to \mathcal{G}_0$, $\varepsilon : G \to \mathbb{G}_m$ onto; since $H^1(\mathbb{Q}, \mathbb{G}_m) = 0$ two fibre functors on $\mathcal{M}_0$ are isomorphic (Hilbert 90, in Mathlib for finite Galois extensions); a fibre functor on $\mathcal{M}_0$ restricts the band to $V = \operatorname{Ker}\varepsilon$, giving a gerbe $\mathcal{G}_\varphi$ (« vérif. Giraud ? »). Status: *not formalised*.

**15.109 — Artin part, neutral component, $\mathcal{M}^{(0)}$ (pp. 134–136).** $\mathcal{M}'$ (objects with finitely many simple constituents in tensor powers) ≃ twisted $\mathbb{Q}$-spaces; $1 \to G^0 \to G \to G' \to 1$; $\bar k$ gives a gerbe $\mathcal{G}_\psi$ under $G^0$ (N.B. $H^1(\mathbb{Q}, \Gamma) \ne 1$ in general); $\mathcal{M}^{(0)}$ generated by $\mathcal{M}_0$ and $\mathcal{M}'$, objects $\sum V_i(i)$, has group $G' \times \mathbb{G}_m$, whence a gerbe $\mathcal{G}_\chi$ under $U = \operatorname{Ker}(G \to G^{(0)})$. Status: *not formalised*.

**15.110 — base change $k'/k$ (p. 138).** For $k'/k$ algebraic, $G' \hookrightarrow G$ is a monomorphism inducing an isomorphism on neutral components: $U' \simeq U$, $G'^0 \simeq G^0$. Status: *not formalised*.

### Motifs essentiellement abéliens et théorie du corps de classes (pp. 139–154)

**15.111 — N.B.: units in $V_K(\mathbb{Q})$ (p. 140).** $T_K = R_{K/\mathbb{Q}}\mathbb{G}_m$, $V_K = \operatorname{Ker} N_{K/\mathbb{Q}}$; $E_K \cap V_K(\mathbb{Q})$ has index 1 or 2 in $E_K$ (the norm of a unit is $\pm 1$) and contains $E_{1,K}$.
**Lean:** `index_ker_norm_dvd_two`.
Status: *partial*. Units of norm 1 have index 1 or 2. $V_K$ as a torus and the inclusion of $E_{1,K}$ are not formalised.

**15.112 — Proposition (i)–(iv): compact quotients of $V_K$ (pp. 140–142).** For $V'_K = V_K/R$: (i) the image of the units is finite ⟺ (ii) $T \to T_{\mathfrak{m}}$ kills $R$ for some modulus ⟺ (iii) $(V'_K)_{\mathbb{R}}$ is a compact torus ⟺ (iv) $R$ contains the kernel of $V_K \to V_L/\mathrm{Im}\,V_{L_0}$, $L$ the largest CM (« weilien ») subfield. Proofs: (i) ⟺ (ii) by Chevalley's theorem on units; (i) ⇒ (iii) by the unit theorem (p. 142); (iii) ⇒ (iv) by character modules (p. 142); (iv) ⇒ (i) (p. 141). The leaf 141 is read after 142 (finding « 15-leaf-141-read-after-142 »). This is the construction of Serre's torus (J.-P. Serre, Abelian ℓ-adic representations, 1968, ch. II). Status: *not formalised*.

**15.113 — Corollaire 1: $K$ CM (p. 141).** $K$ weilien, $K_0 = K \cap \mathbb{R}$: $V_K/V_{K_0}$ is compact ($\simeq \mathbb{U}^r$), $V_{K_0}$ has no non-trivial compact quotient torus (split over $\mathbb{R}$), and $E_{1K}$ has finite image in $V_K/V_{K_0}$, i.e. the units of $K_0$ have finite index (equal ranks; the page writes $[K_0 : K]$ for $[K_0 : \mathbb{Q}]$). The unit part is in Mathlib: `NumberField.IsCMField.units_rank_eq_units_rank`, `NumberField.IsCMField.indexRealUnits_eq_one_or_two`.
**Lean:** Mathlib (below).
Status: *partial*. The unit part is in Mathlib (equal ranks, Hasse index 1 or 2); the tori $V_K/V_{K_0}$ are not.

**15.114 — Corollaire 2; definition of $S^\circ_K$ (p. 143).** Among the $V'$ there is a largest, $V_K^{\mathrm{cpt}} \simeq V_L/V_{L_0}$, with $R = \operatorname{Ker}(N_{K/L}) \cdot V_{L_0}$ (proof on the page); $S^\circ_K = T_K/R$ and $1 \to V'_K \to S^\circ_K \to \mathbb{G}_m \to 1$. Status: *not formalised*.

**15.115 — functoriality $(**)$; Corollaire 3 (pp. 143–144).** $S^\circ_K$ is contravariant by norms and covariant by $i_{K/K'}$, with $\lambda \mapsto \lambda^r$ on $\mathbb{G}_m$; the projective system of the $S^\circ_K$ is essentially that of the $T_K/V_{K_0}$, $K$ CM. Status: *not formalised*.

**15.116 — Corollaire 4: unique $i$ with $\varepsilon i(\lambda) = \lambda^2$ (p. 144).** There is a unique $i : \mathbb{G}_m \to S^\circ_K$ with $\varepsilon i(\lambda) = \lambda^2$: uniqueness since $\operatorname{Ker}\varepsilon$ is compact, existence via $K_0$ and $(**)$ with $r = 2$. Status: *not formalised*.

**15.117 — § 2: CM structures; field of definition weilien non real (p. 146).** An ideal $\mathfrak{A}$ of $E \otimes K$ defines a CM structure on $E$ relative to $K$ if the corresponding $\Sigma \subset \mathrm{Hom}(E, \overline{K})$ has $\tau\Sigma$ = complement for every complex conjugation $\tau$; then its field of definition is weilien and not real (proof on the page). Status: *not formalised*.

**15.118 — independence of the embedding; symmetry in $E$, $K$ (p. 147).** The condition is independent of the embedding, $(\tau \times 1)\Sigma = \Sigma'$, and equivalent to $(1 \times \tau)\Sigma = \Sigma'$ since $(\tau \times \tau)\Sigma = \Sigma$: symmetric in $E$, $K$. A long struck passage is not counted. Combinatorics of $G$-sets.
**Lean:** `cm_condition_symmetric`.
Status: *partial*. Given $(\tau \times \tau)\Sigma = \Sigma$, $(\tau \times 1)\Sigma = \Sigma'$ iff $(1 \times \tau)\Sigma = \Sigma'$. The independence of the embedding (« évident ») is not formalised.

**15.119 — smallest pair $(E_0, K_0)$; degree bound $\binom{2d}{d}$ (pp. 147–148).** N.B.: CM structures extend to $E' \otimes K'$; there is a smallest pair $(E_0, K_0)$, both weilien; if $[E_0 : \mathbb{Q}] = 2d$ then $[K_0 : \mathbb{Q}] \le \binom{2d}{d}$, the stabiliser of a $d$-subset of a $2d$-set having index at most $\binom{2d}{d}$ (true; the reading notes the sharper reflex bound $2^d$); $(E \otimes K)/\mathfrak{A}$ has degree $d$ over $K$. Orbit–stabiliser.
**Lean:** `index_stabilizer_le_choose`.
Status: *partial*. The index bound $\binom{2d}{d}$ by orbit–stabiliser. The smallest pair $(E_0, K_0)$ is not formalised.

**15.120 — bimodules of type CM; the reflex norm $\Psi_\Sigma$ (p. 148).** Bimodules of type CM ↔ CM structures; $\Psi_\Sigma : T_K \to T_E$, $\Psi_\Sigma(x) = \det_{t/E}(x_t) = N_{E \otimes K/E}(x^{1_\Sigma})$, compatible with $N_{K'/K}$ and $i_{E'/E}$. Status: *not formalised*.

**15.121 — $\Psi_\Sigma$ determines $\Sigma$; factorisation through $S^\circ_K$ (p. 149).** On characters $\Psi_\Sigma$ is the matrix $1_\Sigma$, so it determines $\Sigma$; $\Psi_\Sigma(x) = \sigma_1(x) \cdots \sigma_{d'}(x)$; $\Psi_\Sigma|T_{K_r} = N_{K_r/\mathbb{Q}}$, so $\Psi_\Sigma$ kills $V_{K_r}$ and factors through $S^\circ_K$. Status: *not formalised*.

**15.122 — $\Psi_\Sigma i_K = i_{E/\mathbb{Q}}$ (boxed) (p. 150).** Equivalent to $\Psi_\Sigma(x) = x^{d'}$ for $x \in \mathbb{Q}^*$, « trivialement vérifiée »; and $\Psi_\Sigma(S^\circ_K) = \Psi_\Sigma(V'_K) \cdot i_{E/\mathbb{Q}}(\mathbb{G}_m)$.
**Lean:** `psi_ratCast`.
Status: *proved*. In the form he reduces it to: $\sigma_1(x) \cdots \sigma_{d'}(x) = x^{d'}$ for $x \in \mathbb{Q}$.

**15.123 — Question: are the $\Psi_\Sigma$ faithful? answered (pp. 150–151).** For fixed $K$, do the $\Psi_\Sigma$ over CM structures form a faithful family on $S^\circ_K$? Answer on the page: $\operatorname{Ker}\Psi_\Sigma \cap \bigcap_i \operatorname{Ker}\Psi_{\Sigma_i} = 1$ ($\Sigma_i$ obtained by replacing $\sigma_i$ by $\bar\sigma_i$), stable under base change. Status: *not formalised*.

**15.124 — Question: enough quadratic $E$? (p. 151).** With $E$ quadratic a CM structure exists iff $E \subset K$, and then $\Psi = N_{K/E}$; are there enough? For $K$ multiquadratic the kernel of the norms to quadratic subfields contains a torus killed by all of them (fast, uncertain). Status: *not formalised*.

**15.125 — $H^1(\mathbb{Q}, T)'$ for the torus of $\varphi(\rho\sigma) = -\varphi(\sigma)$ (p. 153).** $K$ CM Galois with group $G$, $M = \{\varphi : G \to \mathbb{Z},\ \varphi(\rho\sigma) = -\varphi(\sigma)\}$, $M \simeq \check{M}$, a torus $T$; the classes of $H^1(\mathbb{Q}, T)$ zero at every finite place form $\operatorname{Ker}(\widehat{H}_0(G, Y_\infty \otimes \check M) \to \widehat{H}_0(G, \check M))$, i.e. the combinations of the infinite places of $K$ with coefficients in $\mathbb{F}_2$ and zero sum. Status: *not formalised*.

### Corps de classes commutatif et motifs métabéliens (pp. 156–169)

**15.126 — totally positive units: index $2^\alpha$ (p. 158).** $E^\circ \subset E$ the « unités positives » (ours; « absolues » in the second transcription) have index $2^\alpha$, $\alpha \le r_1$ (« $\alpha \mid r_1$ » in the second), equal to $E$ if $K$ is totally imaginary. Elementary: the signs give $E/E^\circ \hookrightarrow \{\pm 1\}^{r_1}$.
**Lean:** none.
Status: *not formalised*. The signs at the real places give $E/E^\circ \hookrightarrow \{\pm 1\}^{r_1}$, so the index is $2^\alpha$ with $\alpha \le r_1$, and $1$ if $r_1 = 0$ (by hand); not written in Lean.

**15.127 — abelianised Galois group (p. 158).** The abelianised Galois group of $K$ is an extension of $\mathrm{Pic}(A)$ by $\underline{A}^*(\widehat{\mathbb{Z}})/E^\circ$ (« vérification » in the margin). The page then says « ou encore » $\underline{A}^*(\widehat{\mathbb{Z}} \times \mathbb{R}^*)/\underline{A}^*(\mathbb{Z})$ modulo the connected component.
**Lean:** none.
Status: *not formalised*. Class field theory is not in Mathlib. The two kernels differ, and the slip is the « ou encore ». The second, $(\underline{A}^*(\widehat{\mathbb{Z}}) \times \{\pm 1\}^{r_1})/\overline{E}$ (with closure), is the right kernel for $\mathrm{Pic}(A)$, so the page's extension of $\mathrm{Pic}(A)$ is right with it ($\mathrm{Gal}^{\mathrm{ab}} = \mathbb{A}_K^*/\overline{K^* K_\infty^{*,0}}$). The first, $\underline{A}^*(\widehat{\mathbb{Z}})/\overline{E^\circ}$ ($E^\circ$ the totally positive units), is the kernel for the narrow class group $\mathrm{Cl}^+(A)$; it is a subgroup of the second, with quotient $\{\pm 1\}^{r_1}/\mathrm{sign}(E) = \operatorname{Ker}(\mathrm{Cl}^+(A) \to \mathrm{Pic}(A))$. His margin « vérification » flags the point (by hand).

**15.128 — $G^\circ = \underline{A}^*/\mathfrak{N}$; Hodge structures at the places (pp. 158–160).** The connected group scheme attached to $K$ by the classification of abelian motives « semble être » $\underline{A}^*/\mathfrak{N}$ ($\mathfrak{N}$ the closure of $E^\circ$); $0 \to G^\circ \to G \to \mathrm{Pic}(A) \to 0$; at each place a functor to « réseaux de Hodge », so a $\mathbb{Q}$-space with $G$-action gets a Hodge structure on $V \otimes \mathbb{C}$ at every place. For CM motives and absolute Hodge cycles: P. Deligne, LNM 900, 1982. Status: *conjecture*.

**15.129 — « Comment se relient ces structures de Hodge ?? » (p. 162).** For $\bar\xi$ real a Hodge structure with involution; how are the Hodge structures at two embeddings related? A long passage struck. Status: *not formalised*.

**15.130 — $H_\xi(V)$ and the Galois group of the Hodge structure (p. 164).** For $V$ a $G^0$-module of weight $p$ and an embedding $\xi$: a $\overline{K}$-subspace $H_\xi(V) \subset V_{\mathbb{C}}$ (« coh. de De Rham ») making $V$ a « réseau de Hodge » whose Galois group is exactly $G^0$; for $\xi$ real, $\mathrm{Frob}_\xi$ gives an involution compatible with the Hodge structure. Status: *conjecture*.

**15.131 — programme « À examiner » 0)–9) (p. 169).** Weil abelian varieties of pure motives of odd weight (Hodge–Riemann conditions); extensions by motivic points; class field theory; finite fields; comparison of canonical lattices; « mes … anciennes »; $L$-functions and functional equation; positive structures; topology with integral coefficients; « Hyp. de Riemann ?? »; Hodge positivity by induction from divisors. Status: *not formalised*.

### Cohomologie absolue des motifs de Tate $\mathbb{Z}(n)$ (pp. 171–178)

**15.132 — $H^*(\widehat{\mathbb{Z}}, M)$ (p. 172).** For $\pi = \widehat{\mathbb{Z}}$ generated by $f$ and $M$ a $\mathbb{Z}_\ell$-module of finite type: $H^0 = \operatorname{Ker}(1-f)$, $H^1 = M/(1-f)M$, $H^i = 0$ for $i \ge 2$. Status: *not formalised*.

**15.133 — $H^1(\pi, \mathbb{Z}_\ell(n)) \simeq \mathbb{Z}_\ell/(1 - q^n)$; $w_\ell(q)$ (p. 172).** $H^0(\pi, \mathbb{Z}_\ell(n)) = 0$ for $n \ne 0$; $H^1 \simeq \mathbb{Z}_\ell/(1-q^n)$ non-canonically: $\mathbb{Z}_\ell$ for $n = 0$, $0$ if $\ell \nmid 1 - q^n$, i.e. $n \not\equiv 0 \bmod w_\ell(q)$ (order of $q$ mod $\ell$), $\mathbb{Z}/\ell^{v_\ell(1-q^n)}$ otherwise. Elementary core: $\ell \mid q^n - 1 \iff \mathrm{ord}_\ell(q) \mid n$ (Mathlib: `orderOf_dvd_iff_pow_eq_one`).
**Lean:** `dvd_one_sub_pow_iff`.
Status: *partial*. $\ell \mid 1 - q^n$ iff $w_\ell(q) \mid n$. The computation of $H^1(\pi, \mathbb{Z}_\ell(n))$ (profinite cohomology) is not formalised.

**15.134 — absolute cohomology of $\mathbb{F}_q$ and $\operatorname{Spec}\mathbb{Z}$ (p. 172).** $\mathbb{H}^i(\mathbb{F}_q, \mathbb{Q}(n)) = 0$ for $n \ne 0$, $\mathbb{H}^0 = \mathbb{H}^1 = \mathbb{Q}$ for $n = 0$; $\mathbb{H}^1(\mathbb{F}_q, \mathbb{Z}(n)) = \mathbb{Z}/(1-q^n)$ « mod $p$-groupes ? »; $\mathbb{H}^i(\operatorname{Spec}\mathbb{Z}, \mathbb{Z}(1)) = \mathbb{Z}$ for $i = 3$, $0$ otherwise; $\mathbb{H}^i(\operatorname{Spec}\mathbb{Z}, \mathbb{Z}) = \mathbb{Z}$ for $i = 0$; $\mathbb{H}^i(\operatorname{Spec}\mathbb{Z}, \mathbb{Q}(n)) \simeq \mathbb{H}^i(U, \mathbb{Q}(n))$ for $n \ne 0$ (the reading: $n \ne 1$). No theory is given; $\mathbb{Z}/(q^n - 1) = K_{2n-1}(\mathbb{F}_q)$ (D. Quillen, Ann. of Math. 96, 1972); $\mathbb{H}^1(\mathbb{F}_q, \mathbb{Z}) = \mathbb{Z}$ is Weil-étale cohomology (S. Lichtenbaum, Compos. Math. 141, 2005). Status: *not formalised*.

**15.135 — localisation on $\operatorname{Spec}\mathbb{Z}$; $H^i(X, \mathbb{Q}(1))$ (p. 173).** $i_x^! M = i_x^* M(-1)[-2]$ and the localisation sequence; for $n \ne 1$, $H^i(X, \mathbb{Q}(n)) \simeq H^i(U, \mathbb{Q}(n))$ « [est-ce vrai ??] »; for $n = 1$, $H^i(X, \mathbb{Q}(1)) = 0$ except $i = 3$, « où on trouve $\mathbb{Q}$ ! ».
**Lean:** none.
Status: *not formalised*. His own « [est-ce vrai ??] »; the absolute cohomology is not defined.

**15.136 — Artin–Verdier computations for $\mathbb{G}_m$ (p. 176).** $\mathcal{H}^i_x(\mathbb{G}_m) = \mathbb{Z}_x$ for $i = 1$ only, $H^i_S(X, \mathbb{G}_m) = H^{i-1}(S, \mathbb{Z})$; $H^0(\overline{X}, \mathbb{G}_m) = \{\pm 1\}$, $H^1(\overline{X}) = 0$, $H^2(\overline{X}) = 0$, $H^3(\overline{X}, \mathbb{G}_m) = \mathbb{Q}/\mathbb{Z}$, $H^3(\overline{U}) = 0$ ?. Artin–Verdier duality (J. S. Milne, Arithmetic Duality Theorems, ch. II). Status: *not formalised*.

**15.137 — $H^0(\overline{U}, \mathbb{G}_m) = \mathbb{Z}/2 + \mathbb{Z}^S$, $H^1 = 0$ (p. 177).** The units of $\mathbb{Z}[1/S]$ are $\pm 1 \times \mathbb{Z}^S$ and its Picard group is $0$. Elementary.
**Lean:** none.
Status: *not formalised*. The units of $\mathbb{Z}[1/S]$ are $\pm\prod_{p \in S} p^{\mathbb{Z}}$ and $\mathbb{Z}[1/S]$ is principal (classical); identifying them with $H^0$, $H^1$ of $\mathbb{G}_m$ needs étale cohomology, not in Mathlib. Not written in Lean.

**15.138 — $H^2(\overline{U}, \mathbb{G}_m)$; Kummer; $H^i(X, \mathbb{Q}(1))$ (p. 177).** $H^2(\overline{U}, \mathbb{G}_m) = \operatorname{Ker}((\mathbb{Q}/\mathbb{Z})^S \to \mathbb{Q}/\mathbb{Z})$, $H^i = 0$ for $i \ge 3$; Kummer: $H^1(\overline{U}, \mu_{\ell^n}) \simeq (\mathbb{Z}/\ell^n)^S$, $H^2$ the kernel of the sum (margin: « petite modification pour $\ell = 2$ »); $H^1(U, \mathbb{Z}_\ell(1)) \simeq \mathbb{Z}_\ell^S$; $H^i(X, \mathbb{Q}(1)) = 0, 0, 0, \mathbb{Q}$. Status: *not formalised*.

**15.139 — (5.1) and $H^i(X, \mathcal{D}iv) \simeq H^{i+1}(X, \mathbb{G}_m)$ mod torsion (p. 178).** § 5 of a redaction on the Brauer group (leaves 178 then 175, finding « 15-brauer-section-5-leaves »): $0 \to \mathbb{G}_{m,X} \to R^*_X \to \mathcal{D}iv_X \to 0$; $H^i(X, \mathcal{D}iv_X) \to H^{i+1}(X, \mathbb{G}_m)$ bijective mod torsion for $i \ge 1$; factoriality gives an isomorphism of étale sheaves (cut). Status: *not formalised*.

**15.140 — $H^1(X, \mathcal{D}iv_X) = 0$; Proposition 5.4 (p. 175).** If the strict local rings are factorial, $H^1(X, \mathcal{D}iv_X) = 0$ (from a (5.3) not in the folder); Prop. 5.4: $H^2(X, \mathbb{G}_m) \to H^2(X, R^*_X) \to \mathrm{Br}(y)$ injective ($X$ irreducible with generic point $y$). Status: *not formalised*.

**15.141 — Corollaire 5.5: $\mathrm{Br}(X) \hookrightarrow \mathrm{Br}(K)$ (p. 175).** Under the same conditions $\mathrm{Br}(X) \to \mathrm{Br}(y)$ is injective. Status: *not formalised*.

**15.142 — Théorème 5.6 a) (p. 175).** $X$ local, $\xi \in H^2(X, \mathbb{G}_m)$: $\xi \in \mathrm{Br}(X)$ iff a finite étale surjective $X' \to X$ kills it (breaks off). Status: *not formalised*.

### Distribution des Frobenius; fibre functors and motivic fundamental group (pp. 181–226)

**15.143 — $\mathbb{R}$-motivic points: $c(s')$ and $u(s')$ (p. 182).** For geometric motives of finite type over $S$ of finite type over $\mathbb{Z}$, even degrees: pairs $s' = (s, \xi)$; an $\mathbb{R}$-motivic point gives $c(s') \in H^1(\mathbb{R}, G^{0u}_{\mathbb{R}})$ and $u(s') : G(s')_{\mathbb{R}} \to G_{\mathbb{R}}^{c(s')}$ compatible with $\varepsilon$, $i$, defined up to $G^{0u}(\mathbb{R})$. Status: *conjecture*.

**15.144 — compatibility of the $\pi$-structures (p. 184).** The privileged $\pi$-structure $i : \mu_{2,\mathbb{C}} \to G^0_{\mathbb{C}}$ and $\psi(s') = u(s')_{\mathbb{C}} \circ (i(s')|\mu_2)$ must agree, a non-tautological condition on $u(s')$; with Tate's conjectures the $u(s')$ determine the effectivity structure on $G_{\mathbb{R}}$-modules. Status: *conjecture*.

**15.145 — eigenvalues of the Frobenius $f(s')$ are algebraic integers (p. 186).** « une condition arithmétique assez draconienne ! ». Integrality of Frobenius eigenvalues is a theorem of Deligne (SGA 7 II; exposé to check). Status: *not formalised*.

**15.146 — 1°) canonical points $\xi_\ell$, $\xi_p$, $\xi_p^0$ in characteristic $p$ (p. 190).** In the fundamental pro-torsor $(T_\alpha)$ of a connected $X$ of characteristic $p$ there are in general no sections; only $\xi_\ell \in T_\alpha(\mathbb{Z}_\ell)$ ($\ell \ne p$), $\xi_p \in T_\alpha(W_p(k))$ for $k$ perfect (crystalline, with $F$, $V$), $\xi_p^0 \in T_\alpha(k)$ (« De Rham–Hodge »); N.B. obstructions in $H^2(\mathbb{Q}, G)$ for $\mathbb{F}_q$. Points with integral coefficients presuppose integral motives. Status: *conjecture*.

**15.147 — uniqueness of points (Lang); $T_\infty(k)$ (p. 190).** The points of $T_\alpha(\mathbb{Z}_\ell)$ are « sans doute » unique up to isomorphism (Lang), likewise $T_\alpha(W_p(k))$ for $k$ finite or of cohomological dimension 1 (?); $T_\infty(k) = \varprojlim T_\alpha(k)$ might have a single element, that of De Rham–Hodge (margin « cf. Manin »).
**Lean:** none.
Status: *conjecture*. Rests on integral motives, and he writes « sans doute ». Not a named conjecture: his own expectation inside the theory of integral motives, still open there. The $\ell$-adic part would follow from Lang's theorem plus Hensel's lemma (a torsor under a smooth group scheme over $\mathbb{Z}_\ell$ with connected special fibre is trivial: Lang gives a point over $\mathbb{F}_\ell$, smoothness lifts it) if the integral motivic group were such a scheme over $\mathbb{Z}_\ell$; the uniqueness of $T_\infty(k)$ is open in any framework.

**15.148 — dependence on geometric points; $\pi_1$, $F$, $V$ (p. 192).** $\xi_\ell$ depends on a geometric point up to unique isomorphism ($\pi_1(X)$ acts); $\pi_1(X)$ does not act on $\xi_p$, but $\mathrm{Aut}(k/k(x))$ acts semilinearly, and an automorphism trivial on $k(x)$ may move $\xi_{x,p}$ to a non-isomorphic one; structure $F$, $V$, $FV = p$. Status: *not formalised*.

**15.149 — 2°) mixed characteristic: conjectured relation $\xi_{y,p}$ / $\xi_{x,p} \otimes W(k)$ (p. 194).** For $X$ dominating $\operatorname{Spec}\mathbb{Z}$: $\xi_\ell$ for every $\ell$; $\xi_{x,p}$ at points of characteristic $p$; « Conjecture : relation » between $\xi_{y,p}$ and $\xi_{x,p} \otimes W(k)$, « en général pas isomorphes, sans doute ». The comparison of $\ell$-adic and crystalline realisations is today the domain of $p$-adic Hodge theory (Fontaine). Status: *conjecture*.

**15.150 — (iii) $\xi_{x,\infty}$ by Hodge–de Rham; points over $\mathbb{Q}$ (pp. 194–196).** In characteristic 0, $\xi_{x,\infty} \in T_\alpha(k)$ by Hodge–de Rham with its two filtrations (margin on the canonical filtration of motives); no $\pi_1$ action, semilinear $\mathrm{Aut}(k/k(x))$; for $k = \mathbb{Q}$ a trivialisation of $T_{\mathbb{Q}}$, with no privileged isomorphism to $\xi_\ell \otimes \mathbb{Q}_\ell$, so every rational point gives a class in $H^1(\mathbb{Q}_\ell, G^{(\alpha)}_\ell)$. Status: *conjecture*.

**15.151 — (iv) complex and real points: $\xi_{x,\mathbb{Z}}$ (pp. 198–200).** At a complex point $\xi_{x,\mathbb{Z}} \in T_\alpha(\mathbb{Z})$ (the integral lattice), with $\xi_{x,\mathbb{Z}} \otimes \mathbb{Z}_\ell \simeq \xi_{x,\ell}$, $\otimes \mathbb{C} \simeq \xi_{x,\infty}$ (the comparison theorems); an involutive $\xi_{x,\mathbb{Z}} \simeq \xi_{\tau x,\mathbb{Z}}$; at a real place $\mathrm{Gal}(\mathbb{C}/\mathbb{R})$ acts, invariants $\xi_{a,\infty} \in T(\mathbb{R})$, $\xi_{\bar a,\mathbb{Z}} \in T(\mathbb{Z})$, $\xi_{\bar a,\infty} \simeq \xi_{a,\infty} \otimes \mathbb{C} \simeq \xi_{\bar a,\mathbb{Z}} \otimes \mathbb{C}$. Status: *conjecture*.

**15.152 — types, $\tau = \tau'\tau''$, Frobenius at infinity (p. 202).** The decomposition into types (compatible with the canonical filtration) is given by the semilinear involution $\tau'$; at a real point a second one $\tau''$, and $\tau = \tau'\tau'' = \tau''\tau'$ « à vérifier »; boxed: $\tau$ on $\xi_{x,\ell}$ is the Frobenius at the real place, « à vérifier ».
**Lean:** none.
Status: *conjecture*. Rests on integral motives; « à vérifier » twice. Not a named conjecture: his own expectation, open for the integral structure. For the realisations of a variety over $\mathbb{R}$ both « à vérifier » are theorems: the comparison between Betti and $\ell$-adic cohomology carries $F_\infty$ (induced by complex conjugation on $X(\mathbb{C})$) to the action of complex conjugation in $\mathrm{Gal}(\mathbb{C}/\mathbb{R})$, the Frobenius at the real place, and de Rham cohomology is the part of $H_B \otimes \mathbb{C}$ fixed by $F_\infty \otimes c$ (P. Deligne, « Valeurs de fonctions L et périodes d'intégrales », Proc. Sympos. Pure Math. 33, part 2, 1979, pp. 313–346, 0.2–0.3 and Prop. 1.4).

**15.153 — N.B.: the Hodge conjecture as $\xi_{\mathbb{Q}} \cap F^\rho \cap f_\infty F^\rho$ (p. 204).** The level-$\le \rho$ part of $\xi_{x,\mathbb{Q}}(F)$ is $\xi_{x,\mathbb{Q}}(F) \cap \xi_{x,\infty}(F)^{(\rho)} \cap f_\infty\xi_{x,\infty}(F)^{(\rho)}$, hence motivic. In this form it is Hodge's 1950 generalised conjecture, false in general (A. Grothendieck, Hodge's general conjecture is false for trivial reasons, Topology 8, 1969); the corrected form uses the largest rational sub-Hodge structure; in the middle degree it is the Hodge conjecture, open. Status: *conjecture*.

**15.154 — distinct places give non-isomorphic $\xi_{x,\mathbb{Z}}$ — « faux » (p. 206).** « Je pense » that the $\xi_{x,\mathbb{Z}}$, $\xi_{x,\mathbb{R}}$ at distinct places are non-isomorphic, the $\xi_{x,\mathbb{C}}$ isomorphic non-canonically; his circled margin: « faux, cf. groupoïde fondamental sur $\mathbb{Z}$ »; examined on pp. 218–220. N.B. for $p > 0$, $T_\alpha(\mathbb{R}) = \emptyset$ « je pense ».
**Lean:** none.
Status: *not formalised*. Withdrawn by him: circled margin « faux, cf. groupoïde fondamental sur $\mathbb{Z}$ ». Integral motives are conjectural.

**15.155 — Définition: motivic point; types of points (pp. 206–208).** A motivic point of $X$ with values in $k$ is an object of $T(k)$; they form an fpqc stack; isomorphisms between two form a torsor under $\mathrm{Aut}(\xi)$; points need not be isomorphic; Galois acts; types: $\ell$-adic, transcendental (values in $\mathbb{R}$ or $\mathbb{Z}$, « il semble » in bijection with complex points mod conjugation), Hodge–de Rham, Witt. Status: *not formalised*.

**15.156 — Questions: points and motivic points (p. 210).** Points in characteristic $p$ ↔ motivic points in $W(k)$ with $F$, $V$; in characteristic 0 ↔ filtered motivic points; complex points mod conjugation ↔ motivic points in $\mathbb{R}$, in $(\mathbb{C}, f_\infty)$, or in $\mathbb{Z}$; « pts banaux »; finite fields ↔ $W(\mathbb{F}_q)$ with $(F, V)$; « À voir ». Status: *not formalised*.

**15.157 — discrete motivic fundamental group; finiteness by Borel (p. 212).** $\pi_1(X, \xi) = \mathrm{Aut}(\xi) = G_\xi(\mathbb{Z})$; N.B. « en vertu de Borel(–Harish-Chandra) » only finitely many $\xi \in T_\alpha(\mathbb{Z})$ up to isomorphism, hence finitely many discrete fundamental groups; « Sont-ils tous isomorphes ?? »; $G(X, \xi) = \underline{\mathrm{Aut}}(\xi)$, $\pi_1(X, \xi) \simeq G(X, \xi)(k)$; comparison with $\pi_1(X^{\mathrm{an}})$; a Hodge structure on $\pi_1(X, \xi)$ over $\mathbb{C}$. The finiteness of classes in a genus is A. Borel, Harish-Chandra, Ann. of Math. 75, 1962. Status: *conjecture*.

**15.158 — full faithfulness from Hodge + Tate; Serre's example (p. 214).** (From the Hodge and Tate conjectures, weak form) « Caractérisation de l'image ?? »; the same over $k \subset \mathbb{C}$ algebraically closed; « Analyser l'exemple de Serre de $\pi_1$ non isomorphes »; over $\mathbb{R}$ a real point gives $\xi_a \in T_\alpha(\mathbb{Z})$ with an involution, and $M \mapsto (\xi(M_{\mathbb{C}}), \text{Hodge} + \text{real structure by } f_\infty)$ is fully faithful; Pb: variation of the Hodge structure with the point. Status: *conjecture*.

**15.159 — rigidity: $X \to \mathcal{M}$ determined by one point and $\pi_1$ (p. 216).** For a moduli variety $\mathcal{M}$ of rigidified polarised motives, a morphism $X \to \mathcal{M}$ is determined by its value at one point and $\pi_1(X) \to \pi_1(\mathcal{M})$; pointed motivic schemes and the induced $\pi_1(X, \xi) \to \pi_1(Y, \eta)$. Status: *conjecture*.

**15.160 — two archimedean places: a) over $k_0$, b) (p. 218).** $v$, $w$ two archimedean places: are $\xi^{\mathbb{Z}}_v$, $\xi^{\mathbb{Z}}_w$ isomorphic, on each $\mathcal{M}_\alpha(X)$? Reduce to $k$ algebraically closed in $k(X)$; 1°) if $X$ is defined over $k_0$: a) the restrictions are isomorphic for all $\alpha$ (transcendental fundamental group), b) if $v$, $w$ agree on $k_0$, $\xi_v \simeq \xi_w$ (heavily reworked page). Status: *not formalised*.

**15.161 — countable $k$: $\varprojlim \pi^1(x_i, y_i) \ne \emptyset$ (p. 220).** For $k$ countable, a filtered union of smooth $k_0$-algebras with geometrically connected fibres; the transition maps on path sets $\pi^1(x_j, y_j) \to \pi^1(x_i, y_i)$ are surjective, so $\varprojlim \ne \emptyset$, « cqfd ». Elementary core: a sequential inverse limit of non-empty sets with surjective maps is non-empty.
**Lean:** `nonempty_limit`.
Status: *partial*. A sequential limit of non-empty sets along surjections is non-empty. The surjectivity of the maps on path sets is not formalised.

**15.162 — 2) $E \ne k_0$: non-isomorphic restrictions « je pense » (p. 220).** If $E \ne k_0$, « je pense » some $\alpha$ with $\xi^{\mathbb{Z}}_v|\mathcal{M}_\alpha(X) \not\simeq \xi^{\mathbb{Z}}_w|\mathcal{M}_\alpha(X)$; reduction to $X = \operatorname{Spec} k$, $k$ a number field; the rest struck. Status: *conjecture*.

**15.163 — conjugate varieties with non-isomorphic $H^*(\cdot, \mathbb{Z})$ (p. 222).** « Il s'agirait de construire » $X$ projective smooth over $k$ with $H^*(X_v, \mathbb{Z})$, $H^*(X_{v'}, \mathbb{Z})$ non-isomorphic as rings, « mettre Serre à contribution »; margin: replace $\mathbb{Z}$ by $\mathbb{R}$?? Serre gave conjugate varieties with non-isomorphic fundamental groups (J.-P. Serre, C. R. Acad. Sci. 258, 1964); the cohomology-ring version is not checked here. Status: *not formalised*.

**15.164 — torsors $P_v$; $v \ne v' \Rightarrow P_v \ne P_{v'}$ (p. 222).** For a motive $M$ over a number field $k$ and a place $v_0$, $G_{M,v_0}$ is a group over $\mathbb{Z}$, each place $v$ gives a torsor $P_v$, conjectured « plus haut » that $P_v \ne P_{v'}$ for $v \ne v'$ ($M$ general enough); $G_{M,v_0}(\mathbb{Z}) = \pi^1_{\mathbf{M}}(k, v)$, a discrete group; margin: the compatibility conditions « genre Riemann–Hodge » may be a serious restriction. Status: *conjecture*.

**15.165 — is a motive determined by its fibre functor with Hodge structure? (p. 224).** A motive is far from determined by its fibre functor into $\mathbb{Z}$-modules; what with the Hodge structure (« vrai pour un … kählérien »)? Reduction (struck) to $X = \mathbb{P}^1_{\mathbb{C}} - \{0, 1, \infty\}$ with a family of elliptic curves. Status: *not formalised*.

**15.166 — which functors to Hodge structures are motivated? (p. 226).** Which multiplicative functors from motives over $\mathbb{C}$ to Hodge structures are « motivés » (margin « en vertu de la conjecture de Hodge »)? Can one be arbitrary « ?!? »; link with moduli of polarised motives; the folder stops « Moralement … ». Status: *not formalised*.


## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 15.1 | 2 | fibre functors $T_\ell$, $T_p$ | motives over $\mathbb{F}_p$ | — | conjecture | Conjectural category of motives (standard conjectures). [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.2 | 2 | $F^0$ on motives of level 0 | motives over $\mathbb{F}_p$ | — | conjecture | Same. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.3 | 2–4 | $G$ of multiplicative type, characters = Weil $p$-numbers | Tate and Tate–Honda conjectures | — | conjecture | Conjecture (Tate); page's conditions give a monoid. [map: T2](conjectures.md#t2-motives-over-finite-fields) |
| 15.4 | 4 | torsion of $\Gamma' = \Gamma/(\mu \cdot p^{\mathbb{Z}})$ | — | `sq_mem_of_torsion`, `torsion_classes`, `sqrt_class_ne_one` | proved | On elements: torsion $\{1, [p^{1/2}]\}$. |
| 15.5 | 4 | $H \simeq H^0 \times \mu_2$ | — | `splitting_bijective` | partial | Splitting on characters; tori not formalised. |
| 15.6 | 6 | classification by $\xi_0 \in H^2(\mathbb{Q}, H)$ | motives; Giraud | — | not formalised | Non-abelian $H^2$ and gerbes are not in Mathlib. |
| 15.7 | 6 | split at $\ell \ne p$ | motives | — | not formalised | Same. |
| 15.8 | 6–8 | $\xi_p = \partial(\eta_p)$, $\eta_p$ = Frobenius | motives | — | not formalised | Galois cohomology of $\mathbb{Q}_p$ not in Mathlib. |
| 15.9 | 8–10 | « Donc on connaît $\xi$ » | motives | — | not formalised | Gerbes; needs Ш² = 0 (not argued). |
| 15.10 | 10 | N.B.: no fibre functor over $\mathbb{R}$ | motives | — | not formalised | Paragraph very lacunary. |
| 15.11 | 12 | diagrams: $G^0 \to G \to \widehat{\mathbb{Z}}$, canonical Frobenius | motives | — | not formalised | Diagram sheet. |
| 15.12 | 12 | $\mathrm{End}(M)$ of a simple motive | Tate conjecture | — | conjecture | Theorem for abelian varieties (Tate 1966). [map: T1](conjectures.md#t1-tate-conjecture) |
| 15.13 | 13 | $H^2(\mathbb{Q}, H)$ by Tate–Nakayama | — | — | not formalised | Tate cohomology of class formations not in Mathlib. |
| 15.14 | 13 | $i^* \varepsilon^* = 2\,\mathrm{Id}$; Weil units | — | `weight_eps` | proved | Weight of $p^n$ is $2n$. |
| 15.15 | 13 | $u = \zeta p^\nu$ a Weil unit ⇒ $\nu = 0$ | — | `weilUnit_eq` | proved | Absolute values. |
| 15.16 | 15 | définition (D) | — | — | not formalised | Mathlib has Azumaya algebras and Morita basics, not maximal orders. |
| 15.17 | 15–16 | (D) for one object gives (D) for all | — | — | not formalised | Morita theory of invertible bimodules. |
| 15.18 | 16 | Morita criterion; maximal orders | — | — | not formalised | Classical (Reiner, Maximal Orders, 1975). |
| 15.19 | 16–17 | equivalent to maximal is maximal | — | — | not formalised | Classical. |
| 15.20 | 17 | classes ↔ $\mathrm{Br}(K)$ | — | — | not formalised | Degree forgotten (by hand). |
| 15.21 | 17 | $\mathrm{Equiv}(C, C')$ and bimodules | — | — | not formalised | Picard group of a non-commutative ring (Bass, Fröhlich). |
| 15.22 | 18 | Gr-category: $\mathrm{Brd}(\mathcal{O})$, $\mathcal{O}^{\natural *}$, $\xi \in H^3$ | — | — | not formalised | Classification of Gr-categories (Sinh). |
| 15.23 | 18–19 | 2-groupoid; $\mathrm{Brd} \to \mathcal{D}$ a 2-equivalence | — | — | not formalised | 2-categories. |
| 15.24 | 19 | the gerbe of banalisations | — | — | not formalised | Gerbes. |
| 15.25 | 20 | $C \to \mathrm{Rep}(\mathcal{G})$ fully faithful; Deuring–Azumaya = gerbe + rank | — | — | not formalised | Twisted sheaves. |
| 15.26 | 20–21 | canonical determinants; conditions for $A = \mathbb{Z}$ | — | — | not formalised | Reduced norms not in Mathlib. |
| 15.27 | 22 | Deuring: supersingular curves, $B_{p,\infty}$ | — | — | not formalised | Theorem (M. Deuring, Abh. Math. Sem. Hamburg 14, 1941). |
| 15.28 | 22–23 | banalisation over $A' = \prod_{\ell \ne p} \mathbb{Z}_\ell$ | 15.27 | — | not formalised | Gerbes. |
| 15.29 | 23 | $\mathbb{Z}_\ell^*/\mathbb{Z}_\ell^{*2}$ | — | `isSquare_iff_toZMod` | partial | Hensel criterion for $\ell \ne 2$; $\ell = 2$ and $H^1$ not. |
| 15.30 | 23 | $H^1(\mathbb{Z}[1/p], \mu_2) \simeq (\mathbb{Z}/2)^2$ | — | — | not formalised | True (units of $\mathbb{Z}[1/p]$); étale $H^1$ not in Mathlib. |
| 15.31 | 23 | the map $\rho$ | — | `isSquare_iff_toZMod` | partial | Hensel criterion; torsors not. |
| 15.32 | 25 | Deuring category over $A$, three equivalent forms | — | — | not formalised | As 15.17. |
| 15.33 | 25 | N.B. twisting by $P$; commutative case | — | — | not formalised | Morita theory of invertible bimodules. |
| 15.34 | 25–27 | admissible functors; base change $C_{A'}$ | — | — | not formalised | Linear categories. |
| 15.35 | 27–29 | autoequivalences = bitorsors; torsor category | — | — | not formalised | As 15.21. |
| 15.36 | 29 | Ex. 1: maximal orders; $\pi_1$, local $\pi_0 = 1$ | — | — | not formalised | True unramified; $\mathbb{Z}/e$ when ramified (his p. 69). |
| 15.37 | 31 | Ex. 2: norms $(\nu, \alpha)$ | — | — | not formalised | Universal norm announced, not constructed. |
| 15.38 | 33 | Ex. 3: $(C, \tau)$ as generalised gerbes | — | — | not formalised | Picard categories. |
| 15.39 | 35 | $0 \to H^1(S,\mu_n) \to \pi_0\mathrm{Brd}(C,\tau) \to \mathrm{Ram}(C/A) \to 0$ | — | — | not formalised | « À vérifier !! »; Picard categories. |
| 15.40 | 37 | canonical $T \in \nu(C)$; torsor under $\mathrm{Brd}(C',T')/\mathrm{Im}$ | — | — | not formalised | As 15.39. |
| 15.41 | 39 | $\mathrm{Brd}(C) = \mathbb{Z}/2$ for $B_{p,\infty}$ | 15.27 | — | not formalised | True (two-sided ideals of a maximal order, local index 2 at $p$). |
| 15.42 | 39 | images over $A'$, $\mathbb{Z}_p$, $\mathbb{R}$ | 15.27 | — | not formalised | $H^1(\mathbb{Q}_p,\mu_2)$ meant; unfinished. |
| 15.43 | 41 | torsor $\mathcal{T}'(C)$ under $\Gamma'$; $\Gamma \simeq H^1(\mathbb{A}, \mu_2)$ | 15.27 | — | not formalised | Crystals, gerbes. |
| 15.44 | 43 | $\mathcal{T}(\overline{\mathbb{F}}_p)$ canonical under $H^1(\mathbb{A}, \mu_2)$ | 15.27 | — | not formalised | — |
| 15.45 | 45 | the $(C, \alpha)$ are equivalent; the gerbe $\mathcal{G}(C, \alpha)$ | 15.27 | — | not formalised | — |
| 15.46 | 45 | « canonical » $\overline{\mathbb{F}}_p = \varinjlim \mathbb{F}_p[T]/\Phi_{p^n-1}$ | — | `not_isField_adjoinRoot_cyclotomic`, `cyclotomic_eight_zmod_three` | refuted | $\mathbb{F}_3[T]/\Phi_8$ not a field. |
| 15.47 | 47 | 2-category $\mathcal{S}$; torsor $\mathcal{T}_p$ | 15.27 | — | not formalised | — |
| 15.48 | 49 | canonical gerbe on the adèles; the « élément de Deuring » | 15.27 | — | not formalised | Value of $\delta_p$ never determined. |
| 15.49 | 51 | at infinity: sign ambiguity | 15.27 | — | not formalised | Left open by him. |
| 15.50 | 53 | « Détermination de $\xi_p$ ? » | 15.27 | — | not formalised | Question left open. |
| 15.51 | 55 | triples $(M_0, o, i)$, $R$ = integers of $\mathbb{Q}[T]/(T^2+p)$ | 15.27 | — | not formalised | « anneau des entiers » too strong for $p \equiv 3 \bmod 4$ (by hand); $F^2 + p = 0$ forced for $p \ge 5$, possible but not forced for $p = 2, 3$. |
| 15.52 | 58 | admissible functors (typescript § 1) | — | — | not formalised | Linear categories. |
| 15.53 | 58 | $C(1)$ and the Yoneda embedding | — | — | not formalised | Yoneda is in Mathlib; admissibility is not. |
| 15.54 | 58–59 | strict generator: $C_{sp}(1)$ = projective $o$-modules | — | — | not formalised | Karoubi envelope. |
| 15.55 | 60 | (1) strict and reasonable external tensor products | — | — | not formalised | Karoubian categories. |
| 15.56 | 60–62 | (2) « jolie » categories | — | — | not formalised | — |
| 15.57 | 65 | $\mathrm{Brdt}$ acts on $\mathrm{Is}(C)$; long exact sequence | — | — | not formalised | Classical (Fröhlich's Picard group sequence). |
| 15.58 | 65–67 | $\mathrm{Pic}(A) \to \mathcal{B}$; $\mathrm{Ram}(C/A) \simeq \bigoplus \mathbb{Z}/e_p$ | — | — | not formalised | Classical (two-sided ideals of maximal orders). |
| 15.59 | 69 | local case: $\mathrm{Brd} = \mathrm{Autext}(o) = \mathbb{Z}/e$ | — | — | not formalised | Classical. |
| 15.60 | 69 | Deuring skew fields: the exact sequence, $o^*$, $j = 0$, $12^3$ | — | — | not formalised | Pairing inverted (facsimile checked); by hand. |
| 15.61 | 69, 76 | « pour quels $p$ ces $j$ sont d'inv. de Hasse nul »; $-1$ square mod $p$ | — | Mathlib `ZMod.exists_sq_eq_neg_one_iff` | partial | Jotting in Mathlib; supersingularity not. |
| 15.62 | 71 | three 2-categories $\mathcal{B}$, $\mathcal{B}_1$, $\mathcal{B}_2$ | — | — | not formalised | 2-categories. |
| 15.63 | 73 | condition (C): $LM = ML$ | — | — | not formalised | Classical for maximal orders. |
| 15.64 | 73–75 | strict commutativity on $\mathrm{Eqv}(C)$ | (C) | — | not formalised | — |
| 15.65 | 75 | Proposition (independence of $X$) | (C) | — | not formalised | Proof given. |
| 15.66 | 77 | Conclusion: the Brandt Picard category $\mathcal{B}$ | (C) | — | not formalised | Picard categories not in Mathlib. |
| 15.67 | 80–81 | § 1, a)–e) | — | — | not formalised | Stacks of linear categories. |
| 15.68 | 83 | $U^\circ$ is a compact torus | motives; polarisation | — | conjecture | Rests on the conjectural category of motives. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.69 | 85 | $B = \prod L_i$ CM; $H^u$ compact | motives; polarisation | — | conjecture | Classical algebraic core. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.70 | 87 | general band: $(\operatorname{Ker}\varepsilon)^\circ$ compact | motives | — | conjecture | — [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.71 | 89 | a) ⟺ b) ⟺ c): $(T, f)$, $M \subset \overline{\mathbb{Q}}^*$, $(V, f)$ | — | — | not formalised | Tannakian duality for multiplicative type. |
| 15.72 | 89–91 | a) ⇒ b) ⟺ c): absolute values $q^{j^*(m)/\alpha}$ | — | — | not formalised | Tori over $\mathbb{Q}$, $\mathbb{R}$. |
| 15.73 | 91 | a) ⟺ a « positive » structure on $M$ | — | — | not formalised | Sentence cut. |
| 15.74 | 93 | for $\alpha = 2$: a) ⟺ $\lambda\bar\lambda = q^{j^*(\lambda)}$ | — | — | not formalised | Needs real tori; the arithmetic part is 15.106. |
| 15.75 | 93 | Corollaire; real Weil numbers | — | `sq_eq_of_mem`, `isWeilien_of_allNormSq` | partial | Real case and $r = 1$; $p^{1/4}$ and tori not. |
| 15.76 | 93 | Proposition: Weil $q$-numbers (i)–(iv) | — | `weilNumber_tfae` | partial | (i) ⟺ (ii) ⟺ (ii bis); (iii), (iv) not. |
| 15.77 | 95 | Prop.: $x\,\sigma x = 1$ with divisor $h(\mathfrak{p} - \mathfrak{p}')$ | — | — | not formalised | True as written (any $h$); not written in Lean. |
| 15.78 | 95 | N.B.: $\lambda\bar\lambda = p^i$, $p$ not split ⇒ $\lambda = p^{i/2}\zeta$ | — | `rootOfUnity_of_isIntegral` | partial | Kronecker step; integrality from non-splitting assumed. |
| 15.79 | 97 | the group $U$ of absolute units outside $p$ with $u\bar u = 1$ | — | — | not formalised | $S$-unit theorem not in Mathlib. |
| 15.80 | 99 | necessary conditions for Frobenius eigenvalues | — | — | not formalised | Weil conjectures not in Mathlib. |
| 15.81 | 99 | « Conjecture fondamentale » | — | — | conjecture | Weight 1: Honda–Tate. [map: T2](conjectures.md#t2-motives-over-finite-fields) |
| 15.82 | 101 | $M(q)$, $G(q)$ and the transition maps | — | `IsWeilNumber.of_pow`, `IsWeilNumber.pow` | partial | Inclusions and transition maps. |
| 15.83 | 103 | $M^\circ(q^\infty) \simeq M^\circ(q) \otimes \mathbb{Q} \simeq P/U$ | — | — | not formalised | True; direct limit not formalised. |
| 15.84 | 105 | geometric form: the motivic Galois group of $\overline{\mathbb{F}}_p$ | — | — | conjecture | — [map: T2](conjectures.md#t2-motives-over-finite-fields) |
| 15.85 | 105 | « Conjecture affaiblie » | — | — | conjecture | Status in all weights not checked here. [map: T2](conjectures.md#t2-motives-over-finite-fields) |
| 15.86 | 107 | A) $L = K(x)$ totally imaginary ⟺ $(x - \bar x)^2$ totally negative | — | `totallyImaginary_iff` | proved | On elements. |
| 15.87 | 107 | B) $x$ generates a CM field ⟺ $x \in \mathbf{Q}'(i) - \mathbf{Q}'$ | — | `condB_tfae` | proved | On elements; via A). |
| 15.88 | 107 | C) $x \in \mathbf{Q}'(i)$, and 3) ⇒ 4) « ? » | — | `condC_iff`, `totallyPositive_of_isWeilien` | partial | 1) ⟺ 3) ⟹ 4); his « ? » open. |
| 15.89 | 109 | $M_0(q)/\mathrm{tors} \simeq (\mathbb{Z}^{\mathcal{P}})'$ | — | — | not formalised | Overstates p. 97; corrected by him pp. 111–113. |
| 15.90 | 109 | $v_{\mathfrak{P}}$, decomposition field $L_0$ | — | — | not formalised | Tori over number fields. |
| 15.91 | 111 | the torus $G'$ and the isogeny $G' \to G^\circ$ | — | — | not formalised | — |
| 15.92 | 113 | failure for $K_0 = \mathbb{Q}$: $\mathrm{Pic}(A)$ not a 2-group | — | — | not formalised | Example exists; not checked in Lean. |
| 15.93 | 116 | Proposition 1: $U$ a torus ⟺ $\varepsilon$ primitive ⟺ real fibre functor | motives | `quotTorsionFree_iff_primitive`, `not_primitive_iff`, `primitive_of_eq_two_smul` | partial | (i) ⟺ (ii) on characters, and the even-degree step; (iii) not. |
| 15.94 | 116 | Proposition 2: $U = U^\circ \times \mu_2$ ⟺ $\varepsilon$ a square ⟺ no real fibre functor | motives | `torsion_of_square`, `not_primitive_iff`, `splitting_bijective` | partial | Torsion $\mathbb{Z}/2$, split; (iii) not. |
| 15.95 | 116 | Cor.: $\mathcal{M}^{\mathrm{pair}}$ has a real fibre functor | motives | — | not formalised | Real gerbes. |
| 15.96 | 118 | Cor. in the case of Prop. 2 | motives | — | not formalised | — |
| 15.97 | 118 | real fibre functors ↔ polarisations; $H^1(\mathbb{R}, U) \simeq (\mathbb{Z}/2)^{\dim U}$ | motives | `cocycle_coboundary_U1`, `bijective_of_equivariant` | partial | $H^1(\mathbb{R}, U(1))$; torsor lemma. |
| 15.98 | 120 | Question: $\mathrm{Aut}(G^\circ, \varepsilon, j)$ transitive on $\mathrm{Pol}(G)$? | motives | — | not formalised | Question. |
| 15.99 | 120 | the distinguished cocharacter over $\mathbb{F}_q$; example $\mathbb{Q}(\sqrt{-p})$ | — | — | not formalised | Tori; class numbers not in Mathlib. |
| 15.100 | 122 | differences $i - i'$; complex conjugation on $G$ | motives | — | not formalised | Question. |
| 15.101 | 124 | the involution does not lift to the gerbe | motives | — | reading to check | Mostly illegible. |
| 15.102 | 127 | Définition, Scholie: totally real, totally positive | — | `totNonneg_iff`, `totLE_isOrder`, `isTotallyReal_closure_iff` | proved | With Mathlib `maximalRealSubfield`. |
| 15.103 | 127–128 | $\mathbb{K}$ ↔ $\pi'$; $\pi'^{\mathrm{ab}}$ killed by 2 | — | `abelianization_sq_eq_one` | partial | Group core; Galois correspondence not. |
| 15.104 | 128 | (i) ⟺ (ii) ⟺ (iii); uniqueness of $\mathbb{L}$ | — | `card_eq_two_of_generators_eq`, `condB_tfae` | partial | Group core and element form. |
| 15.105 | 129 | Corollaire: $L \subset \mathbb{L}$ ⟺ totally real or CM; N.B. | — | `condC_iff`; Mathlib `NumberField.IsCMField.of_isAbelianGalois` | partial | Element form; N.B. finite form in Mathlib. |
| 15.106 | 130–131 | Proposition (a) ⟺ (b) ⟺ (b') ⟺ (b'') ⟺ (c) | — | `weil_tfae` | proved | As written, $Q \in \mathbb{Q}^*$. |
| 15.107 | 131–132 | Remarque: CM fields generated by Weil numbers | — | `exists_pow_totPos`, `remarque_131`, `remarque_132` | partial | Integrality not formalised. |
| 15.108 | 134 | Tate part: $\varepsilon$, the gerbe $\mathcal{G}_\varphi$ | motives | — | not formalised | Gerbes. |
| 15.109 | 134–136 | Artin part, neutral component, $\mathcal{M}^{(0)}$ | motives | — | not formalised | — |
| 15.110 | 138 | base change $k'/k$ | motives | — | not formalised | — |
| 15.111 | 140 | N.B.: units in $V_K(\mathbb{Q})$ | — | `index_ker_norm_dvd_two` | partial | Index; tori not. |
| 15.112 | 140–142 | Proposition (i)–(iv): compact quotients of $V_K$ | — | — | not formalised | Algebraic tori over $\mathbb{Q}$, Chevalley's theorem not in Mathlib. |
| 15.113 | 141 | Corollaire 1: $K$ CM | — | Mathlib `NumberField.IsCMField.units_rank_eq_units_rank`, `NumberField.IsCMField.indexRealUnits_eq_one_or_two` | partial | Unit part in Mathlib; tori not. |
| 15.114 | 143 | Corollaire 2; definition of $S^\circ_K$ | — | — | not formalised | Serre's torus. |
| 15.115 | 143–144 | functoriality $(**)$; Corollaire 3 | — | — | not formalised | — |
| 15.116 | 144 | Corollaire 4: unique $i$ with $\varepsilon i(\lambda) = \lambda^2$ | — | — | not formalised | — |
| 15.117 | 146 | § 2: CM structures; field of definition weilien non real | — | — | not formalised | CM types. |
| 15.118 | 147 | independence of the embedding; symmetry in $E$, $K$ | — | `cm_condition_symmetric` | partial | Symmetry; independence not. |
| 15.119 | 147–148 | smallest pair $(E_0, K_0)$; degree bound $\binom{2d}{d}$ | — | `index_stabilizer_le_choose` | partial | Index bound. |
| 15.120 | 148 | bimodules of type CM; the reflex norm $\Psi_\Sigma$ | — | — | not formalised | Reflex norm (Shimura–Taniyama). |
| 15.121 | 149 | $\Psi_\Sigma$ determines $\Sigma$; factorisation through $S^\circ_K$ | — | — | not formalised | — |
| 15.122 | 150 | $\Psi_\Sigma i_K = i_{E/\mathbb{Q}}$ (boxed) | — | `psi_ratCast` | proved | On $\mathbb{Q}$-points, as he reduces it. |
| 15.123 | 150–151 | Question: are the $\Psi_\Sigma$ faithful? answered | — | — | not formalised | Serre's group (Serre 1968). |
| 15.124 | 151 | Question: enough quadratic $E$? | — | — | not formalised | Question. |
| 15.125 | 153 | $H^1(\mathbb{Q}, T)'$ for the torus of $\varphi(\rho\sigma) = -\varphi(\sigma)$ | — | — | not formalised | Tate–Nakayama not in Mathlib. |
| 15.126 | 158 | totally positive units: index $2^\alpha$ | — | — | not formalised | True (signs at real places); not in Lean. |
| 15.127 | 158 | abelianised Galois group | — | — | not formalised | Second kernel right for $\mathrm{Pic}(A)$; the first is that of the narrow class group (by hand). |
| 15.128 | 158–160 | $G^\circ = \underline{A}^*/\mathfrak{N}$; Hodge structures at the places | motives | — | conjecture | Serre group of $K$. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.129 | 162 | « Comment se relient ces structures de Hodge ?? » | motives | — | not formalised | Question. |
| 15.130 | 164 | $H_\xi(V)$ and the Galois group of the Hodge structure | motives | — | conjecture | — [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.131 | 169 | programme « À examiner » 0)–9) | motives | — | not formalised | Programme, not statements. |
| 15.132 | 172 | $H^*(\widehat{\mathbb{Z}}, M)$ | — | — | not formalised | Profinite cohomology not in Mathlib. |
| 15.133 | 172 | $H^1(\pi, \mathbb{Z}_\ell(n)) \simeq \mathbb{Z}_\ell/(1 - q^n)$; $w_\ell(q)$ | — | `dvd_one_sub_pow_iff` | partial | Arithmetic core; cohomology not. |
| 15.134 | 172 | absolute cohomology of $\mathbb{F}_q$ and $\operatorname{Spec}\mathbb{Z}$ | — | — | not formalised | A hoped-for theory. |
| 15.135 | 173 | localisation on $\operatorname{Spec}\mathbb{Z}$; $H^i(X, \mathbb{Q}(1))$ | — | — | not formalised | « est-ce vrai ?? ». |
| 15.136 | 176 | Artin–Verdier computations for $\mathbb{G}_m$ | — | — | not formalised | Étale cohomology not in Mathlib. |
| 15.137 | 177 | $H^0(\overline{U}, \mathbb{G}_m) = \mathbb{Z}/2 + \mathbb{Z}^S$, $H^1 = 0$ | — | — | not formalised | True; étale cohomology not in Mathlib. |
| 15.138 | 177 | $H^2(\overline{U}, \mathbb{G}_m)$; Kummer; $H^i(X, \mathbb{Q}(1))$ | — | — | not formalised | Brauer group of $\mathbb{Z}[1/S]$ (real place to be accounted for). |
| 15.139 | 178 | (5.1) and $H^i(X, \mathcal{D}iv) \simeq H^{i+1}(X, \mathbb{G}_m)$ mod torsion | — | — | not formalised | Grothendieck, Le groupe de Brauer II (1968). |
| 15.140 | 175 | $H^1(X, \mathcal{D}iv_X) = 0$; Proposition 5.4 | — | — | not formalised | Le groupe de Brauer II. |
| 15.141 | 175 | Corollaire 5.5: $\mathrm{Br}(X) \hookrightarrow \mathrm{Br}(K)$ | — | — | not formalised | Le groupe de Brauer II. |
| 15.142 | 175 | Théorème 5.6 a) | — | — | not formalised | Le groupe de Brauer I–II. |
| 15.143 | 182 | $\mathbb{R}$-motivic points: $c(s')$ and $u(s')$ | motives | — | conjecture | Framework sketch. [map: M](conjectures.md#m-the-category-of-pure-motives) |
| 15.144 | 184 | compatibility of the $\pi$-structures | motives; Tate conj. | — | conjecture | — [map: T1](conjectures.md#t1-tate-conjecture) |
| 15.145 | 186 | eigenvalues of the Frobenius $f(s')$ are algebraic integers | motives | — | not formalised | Theorem for varieties. |
| 15.146 | 190 | 1°) canonical points $\xi_\ell$, $\xi_p$, $\xi_p^0$ in characteristic $p$ | integral motives | — | conjecture | Motives with integral coefficients are conjectural. [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.147 | 190 | uniqueness of points (Lang); $T_\infty(k)$ | integral motives | — | conjecture | His expectation (« sans doute »); $\ell$-adic part Lang + Hensel for smooth groups. [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.148 | 192 | dependence on geometric points; $\pi_1$, $F$, $V$ | integral motives | — | not formalised | — |
| 15.149 | 194 | 2°) mixed characteristic: conjectured relation $\xi_{y,p}$ / $\xi_{x,p} \otimes W(k)$ | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.150 | 194–196 | (iii) $\xi_{x,\infty}$ by Hodge–de Rham; points over $\mathbb{Q}$ | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.151 | 198–200 | (iv) complex and real points: $\xi_{x,\mathbb{Z}}$ | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.152 | 202 | types, $\tau = \tau'\tau''$, Frobenius at infinity | integral motives | — | conjecture | His expectation; both « à vérifier » theorems for realisations (Deligne 1979). [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.153 | 204 | N.B.: the Hodge conjecture as $\xi_{\mathbb{Q}} \cap F^\rho \cap f_\infty F^\rho$ | integral motives | — | conjecture | This form false (Grothendieck 1969). [map: H2](conjectures.md#h2-generalised-hodge-conjecture) |
| 15.154 | 206 | distinct places give non-isomorphic $\xi_{x,\mathbb{Z}}$ — « faux » | integral motives | — | not formalised | Withdrawn by him (« faux »). |
| 15.155 | 206–208 | Définition: motivic point; types of points | integral motives | — | not formalised | Definitions. |
| 15.156 | 210 | Questions: points and motivic points | integral motives | — | not formalised | Questions. |
| 15.157 | 212 | discrete motivic fundamental group; finiteness by Borel | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.158 | 214 | full faithfulness from Hodge + Tate; Serre's example | integral motives; Hodge, Tate | — | conjecture | Rests on the Hodge conjecture. [map: H1](conjectures.md#h1-hodge-conjecture) |
| 15.159 | 216 | rigidity: $X \to \mathcal{M}$ determined by one point and $\pi_1$ | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.160 | 218 | two archimedean places: a) over $k_0$, b) | integral motives | — | not formalised | Reading partly uncertain. |
| 15.161 | 220 | countable $k$: $\varprojlim \pi^1(x_i, y_i) \ne \emptyset$ | integral motives | `nonempty_limit` | partial | Limit lemma; path sets not. |
| 15.162 | 220 | 2) $E \ne k_0$: non-isomorphic restrictions « je pense » | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.163 | 222 | conjugate varieties with non-isomorphic $H^*(\cdot, \mathbb{Z})$ | — | — | not formalised | Question. |
| 15.164 | 222 | torsors $P_v$; $v \ne v' \Rightarrow P_v \ne P_{v'}$ | integral motives | — | conjecture | — [map: Z](conjectures.md#z-integral-motives-and-the-motivic-fundamental-group) |
| 15.165 | 224 | is a motive determined by its fibre functor with Hodge structure? | motives | — | not formalised | Question. |
| 15.166 | 226 | which functors to Hodge structures are motivated? | motives; Hodge conj. | — | not formalised | Question; the folder ends. [map: H1](conjectures.md#h1-hodge-conjecture) |

Totals (166 statements): proved 8, corrected 0, refuted 1, partial 22, not formalised 108, ready 0, gap 0, suspect 0, conjecture 26, reading to check 1.

### Leaves outside the count

| Pages | What | Note |
|---|---|---|
| 167 | « Unités », in another hand: every unit of a number field $K \subset \mathbb{C}$ has a real power iff $K$ is real or CM, proof by unit ranks | Named in issue #235; blue ink on squared perforated paper (finding « 15-unites-leaf-other-hand »). The proof writes $[K : K'] = 2$ while setting the degree $p \ge 2$, and « $0 \ge r_1 + 2r'_2$ »; the statement is true (Mathlib: `NumberField.IsCMField.units_rank_eq_units_rank` gives one direction's rank count). |
| 3, 5, 7, 9, 11 | English typescript on rational surface singularities (Th. 25.1) | Upside down. |
| 26–40 (even) | typescript on holomorphic functions of one variable | — |
| 42–56 (even) | typescript on functions of several variables | — |
| 61, 63, 66, 68, 70, 72, 74, 78 | the same course | — |
| 76 | a leaf of the same course | Carries his jottings, counted in 15.61. |
| 84, 86, 88, 90, 92, 94, 96, 98, 100 | typescripts on étale descent, reflexive modules, regular elements, an English translation | The line on p. 90 concerns the typescript. |
| 102, 104, 106, 108, 110, 112, 114, 117, 119 | typescripts (ringed spaces; translation; maximal tori; errata to an exposé on groups of multiplicative type) | The line on p. 117 concerns the typescript. |
| 121, 123, 125, 135, 137 | English translation; « DIVERS — CANDIDATS » (1.4.68); typed errata | — |
| 159, 161, 163, 165, 170, 180 | Bourbaki drafts n° 413; « Systèmes de racines (20) »; a computer listing | — |
| 183, 185, 187, 191–199 (odd), 201–219 (odd), 221–227 (odd) | typescripts; Bourbaki drafts (Tribu 59, n° 403, 413, 370) | — |
| 154 | epimorphic families in a category, Prop. 0 and 1 | Cancelled by long strokes; another subject. |
| 174 | crossed homomorphisms, $H^1(\mathbb{Z}, M) = M/(1-f)M$ | Cancelled by two diagonals; the content is that of 15.132. |
| 14, 24, 57, 64, 79, 82, 115, 126, 133, 145, 152, 155, 157, 166, 168 | blank | — |
| 1, 139, 156, 171, 179, 181, 188, 189 | covers in his hand (179 in pencil, hand uncertain) | Their words head the sections. |

Pages 58 and 80–81 are the folder's own typescript, with his additions on 58: they are counted.

## 5. Divergences and doubts

1. **Conjecture.** Every statement about the category of motives over $\mathbb{F}_p$ or a number
   field presupposes that category (standard conjectures), and over finite fields the Tate
   conjecture with semisimplicity of Frobenius (15.1–15.3, 15.12). His named conjectures: the
   « Conjecture fondamentale » (15.81: every Weil $q$-number satisfying the necessary conditions
   is a Frobenius eigenvalue; Honda–Tate for weight 1), its « forme géométrique » (15.84) and the
   « Conjecture affaiblie » (15.85); the relation between crystalline and $\ell$-adic points
   (15.149); the Hodge conjecture in the form of 15.153 (false as written, Grothendieck 1969);
   $P_v \ne P_{v'}$ (15.164); several « je pense » (15.154, 15.162). The points with integral
   coefficients of pp. 190–226 presuppose integral motives. A Lean treatment states these as
   `Prop` and proves only the implications drawn from them.
   Rule for statements conditional on motives: *conjecture* when the statement is a property the
   motives are expected to have and rests on a conjecture beyond the existence of the Tannakian
   category (positivity of polarisations, i.e. the Hodge standard conjecture, for 15.68–15.70;
   Tate; integral motives; his own « sans doute », « je pense »); *not formalised* when it is a
   definition, a question, or a deduction that holds in any Tannakian category with the stated
   structure, so that only the tools (gerbes, Galois cohomology, real forms) are missing from
   Mathlib: 15.6–15.11 (classification by a gerbe class), 15.95–15.100 (real fibre functors),
   15.108–15.110 (Tate and Artin parts).
2. **False or overstated on the page** (the nine *suspect* rows of step 0, decided in step 6).
   Refuted in Lean: 15.46, $\mathbb{F}_3[T]/\Phi_8$ is not a field. That is the case
   $\mathbb{F}_{p^2}$ he wants first; the formula is not struck on the facsimile. By hand, with the
   reason Lean cannot reach them (no maximal orders, crystals, elliptic curves or class field
   theory in Mathlib), all *not formalised*:
   - 15.20: « i.e. $\mathrm{Br}(K)$ » forgets the degree.
   - 15.36: « $\pi_0 = 1$ » fails when the algebra ramifies, as his own p. 69 finds.
   - 15.42: $H^1(\mathbb{Z}_p, \mu_2)$ is written for $H^1(\mathbb{Q}_p, \mu_2)$.
   - 15.51: « l'anneau des entiers » of $\mathbb{Q}(\sqrt{-p})$ is too strong for
     $p \equiv 3 \bmod 4$ ($F^2 + p = 0$ itself is forced for $p \ge 5$ and possible for
     $p = 2, 3$).
   - 15.60: the automorphism groups $\mathbb{Z}/4$, $\mathbb{Z}/6$ are attached to $j = 0$,
     $j = 12^3$ the wrong way round. The facsimile confirms the order as transcribed.
   - 15.89: an equality where p. 97 gives only finite index; he corrects it himself on pp.
     111–113.
   - 15.127: « ou encore » identifies two different kernels; the second (with closure) is right
     for $\mathrm{Pic}(A)$, the first, $\underline{A}^*(\widehat{\mathbb{Z}})/\overline{E^\circ}$,
     is that of the narrow class group.
   - 15.154: withdrawn by his own « faux ».
3. **Slips that do not change the status.** $i|\mu_2$ « into $H^0$ » for into $H$ (15.5); the
   page's conditions on $\Gamma$ describe a monoid (15.3); $\pi_0$, $\pi_1$ exchanged (15.22);
   $2h$ for $h$ in the proof of 15.77 (the statement has some $h \in \mathbb{N}^*$, so it holds;
   its margin holds only up to finite index); the unnecessary « $r$ pair » of 15.82;
   $\lambda \in K$ for $L$ (15.79); $in/2$ for $in$ in the struck 4) of 15.80; $x^2 + ax + b$
   for $x^2 - ax + b$ in A) (15.86); $\lambda\bar\lambda = Q$ for $Q^i$ (15.107); $[K_0 : K]$ for $[K_0 :
   \mathbb{Q}]$ (15.113); $n \ne 0$ for $n \ne 1$ (15.134); « Brdt(A) » for $\mathrm{Pic}(A)$
   (15.57). See [errata.md](errata.md).
4. **Gaps announced by him.** « À vérifier !! » (15.39), the universal norm « Montrer » (15.37),
   « On trouve donc » cut (15.42), the sign at infinity (15.49) and the determination of the
   Deuring element (15.50), the positive structure (15.73), C) 4) ⇒ 3) (15.88), « est-ce vrai ??
   » (15.135), « à vérifier » (15.152), « sans doute » (15.147), the « Ш² » needed in 15.9.
   Step 6 classifies them: 15.88 *partial* (1) ⟺ 3) ⟹ 4) proved, his « ? » left open);
   15.147 and 15.152 *conjecture* (integral motives; his own expectations, not named
   conjectures, with the parts now known stated in the rows: Lang + Hensel for the $\ell$-adic
   part of 15.147, Deligne 1979 for the realisations in 15.152); the others *not formalised*,
   with the reason.
5. **Reading to check** (15.101). Most disagreements between the two transcriptions bear on
   words that do not change a statement; those that do are in
   [review/transcriptions.md](review/transcriptions.md) (the margin of p. 107, the units of p.
   158, the hypotheses of the N.B. of p. 95 and the sentence of p. 113, both filled from the
   second transcription).
6. **Step 6 (GAP #306).** Proved: the Proposition of p. 130 (15.106; $Q \in \mathbb{Q}^*$ as
   written suffices), A) and B) of p. 107 (15.86, 15.87), the Scholie of p. 127 (15.102), the
   torsion of $\Gamma'$ (15.4), $i^*\varepsilon^* = 2$ and the Weil units $\zeta p^\nu$ (15.14,
   15.15), $\Psi_\Sigma(x) = x^{d'}$ on $\mathbb{Q}$ (15.122). Partial, with the algebraic core
   proved:
   - the Weil $q$-numbers of p. 93 and the Remarque of p. 131 (15.75, 15.76, 15.107);
   - C) of p. 107 (15.88), the groups $M(q)$ (15.82) and Kronecker's step (15.78);
   - the character lattice of p. 116 and $H^1(\mathbb{R}, U(1))$ (15.93, 15.94, 15.97, 15.5);
   - $\pi'^{\mathrm{ab}}$ and $\Gamma \simeq \mathbb{Z}/2$ (15.103, 15.104), and 15.105 on
     elements;
   - Hensel for $\ell$-adic squares (15.29, 15.31), units (15.111, 15.113), CM structures
     (15.118, 15.119), $w_\ell(q)$ (15.133), the limit of p. 220 (15.161);
   - the jotting of p. 76 (15.61, Mathlib).

   Not formalised although elementary, by choice of scope: 15.77, 15.83, 15.126 and the
   commutative case of 15.33, all true by hand; 15.30 and 15.137 are true and elementary on the
   units side only (units and Picard group of $\mathbb{Z}[1/p]$, $\mathbb{Z}[1/S]$), their
   identification with $H^1(\mathbb{Z}[1/p], \mu_2)$ and $H^0$, $H^1(\overline{U}, \mathbb{G}_m)$
   needing Kummer and Artin–Verdier theory, and 15.33's Morita equivalence non-commutative
   Morita theory. What Mathlib lacks for the rest: the infinite Galois theory of
   $\mathbb{K}$ and $\mathbb{L}$ as subfields of $\overline{\mathbb{Q}}$; groups of multiplicative
   type and real tori; gerbes and non-abelian $H^2$; Galois and étale cohomology; class field
   theory; $S$-units; maximal orders; elliptic curves with their automorphism and endomorphism
   rings; class numbers of quadratic fields (15.99).
