# Chapter 1 — Binary quadratic forms, quadratic covers and contracted products (folder 84)

*[Formes quadratiques]* (the archivists' title, in brackets): handwritten notes, undated (the
archive gives « [à partir de 1982-vers 1986] »), folder 84 (192 facsimile pages, 152 transcribed;
the rest are blank versos, typescript pages of his own non-mathematical writing used as scrap
paper, and a computer listing). Lean: `Grothendieck/RingTheory/Folder84.lean` (66 declarations
with a page attribute before this register), `Grothendieck/RingTheory/Folder84Conjugation.lean`
(GAP #332, #396, #397) `Grothendieck/RingTheory/Folder84Coordinates.lean` (GAP #364, #396, #402),
`Grothendieck/RingTheory/Folder84Morphism.lean` (GAP #401), `Folder84Coinvariants.lean` (GAP #404),
`Folder84QuadCovers.lean` (GAP #406) and `Folder84Lemma2.lean` (GAP #408), in the same folder. [Back to the register](README.md).

## 1. What the chapter does

An opening and three parts (the stations of the modernised reading).

- Pages 1–5: leaves that presuppose Part II: a monoid graded by `ℤ/2` built from pairs
  `(L, δ)` and triplets `(L, δ, T₀)`, with Arf and `c₁` (pp. 1–2); the triquadratic algebra
  `A₁ ⊗ A₂ ⊗ A₃` and its fourteen sub-algebras (p. 3); automorphisms and norm-one elements of a
  quadratic algebra (p. 5).
- Pages 8–41, « Formes quadratiques binaires et revêtements quadratiques »: similarity structures
  (forms up to a unit), the ring of homotheties `A ⊂ End(E)` of a rank-2 module, the algebra
  `A_Q` of a form, the « Théorème récapitulatif » (binary forms ↔ quadratic algebra with an
  invertible module), the Azumaya point of view, the uniqueness of the conjugation and the
  symmetries `σ_D`.
- Pages 43–121, under the cover « χ-scindages, produits contractés … » (p. 42): quadratic covers
  as `(L, P₁, Q)` and, when `2` is regular, as triplets `(L, δ, T₀)`; characteristic `2`; the
  « digression affine » that builds the contracted product `E₁ * E₂` of `χ`-trivialised
  extensions; the coinvariant criterion (p. 85); `b = b₁b₂`, `δ = δ₁δ₂`; relative trace and
  norm of `A₁ ⊗ A₂` over `A`; quasi-quadratic and quasi-biquadratic algebras.
- Pages 123–191: `χ`-split extensions `0 → L → E → M → 0`, pushout and pullback products and the
  condition `γχ = 2`, the operator `F₁₁`, the pairing `A × E → 𝒪` on a product; the computation
  of pp. 189–191 stops.

Mathlib has quadratic forms and maps, `AdjoinRoot` (the free quadratic algebra
`R[U]/(U² + bU + c)`), tensor products of algebras, `2 × 2` matrices with trace, determinant and
Cayley–Hamilton, `discrim`, local rings, pushouts of modules (`IsPushout` in `ModuleCat`). It has
no quadratic algebra over a scheme or a ringed topos, no `Quad(E)` sheaf or similarity structure,
no Azumaya algebra with reduced norm, no norm of an invertible module along a finite locally free
morphism, no torsors under group schemes (`μ₂`, `𝒰_A`, `G_T`), no fpqc sheaves, no relative
trace and norm for `A₁ ⊗ A₂ → A`. The Lean is therefore stated over a commutative ring (the
affine case), in coordinates (bases of the rank-2 modules) where the page allows it.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| algèbre quadratique `A`, `1, u`, `u² + bu + c = 0` | free quadratic algebra `R[U]/(U² + bU + c)` | `QAlg` |
| involution canonique, `ū = Tr(u) − u` | conjugation `U ↦ −b − U` | `conj` |
| `δ = b² − 4c` (« le discriminant changé de signe », p. 43) | discriminant | `disc` |
| structure de similitude, `Quad(E)`, `Δ`, `Σ` | a form up to a unit | — |
| `u_Q`, `Q_u` (pp. 17–22) | the endomorphism of a binary form, the form of an endomorphism | `Qu` |
| `(L, δ, T₀)`, `T₀² ≡ δ (4)` | triplet of a cover, `2` regular | `TripletCond` |
| torseur `χ`-trivialisé, `π`, `T`, `b = π(x₀)` | extension of `𝒪` with a `χ`-retraction | `ChiTriv`, `ChiExt` |
| `E₁ * E₂` (his `∧`, `*`, `⊛`, `∨`) | contracted product (pushout) | `Amal`, `prodA` |
| `A₁ ∧ A₂ → A₁ ⊗ A₂`, `𝒰 ↦ 2U₁U₂ + b₁U₂ + b₂U₁` | the product of quadratic algebras | `productToTensor`, `prodMap` |
| `γχ = 2` | comparison of pushout and pullback products | `push_pull_unit_iff` |

Statuses are those of the register of motives (*proved*, *corrected*, *refuted*, *partial*, *not
formalised*, *conjecture*, *reading to check*); see [README](README.md). His explicit questions
are counted as *conjecture*.

## 3. Results, in the order of the pages

Our transcription is `transcripts/84/batch-01.fr.tex` to `batch-10.fr.tex`; the second
transcription is Book IV of an independent edition (`raw/clean_book/IV/pages/fr/84/`, scan =
page + 1, checked on pp. 35, 54, 63, 91 and 119); the modernised reading is
`transcripts/84/84.modern.tex`. A statement is a labelled one (Prop., Cor., Lemme, Th., NB), a
boxed formula, or an assertion he sets out as a result; definitions are counted only when they
carry a claim. Leaves 35–38 are out of order (finding `84-leaves-35-38-reversed`); the rows keep
the archive's page numbers.

**Not counted.** Pages 4, 6, 7 (typescript pages, a computer listing), 44 and 122 (blank), the
even pages 124–160 and 182–192 (typescript pages of his non-mathematical writing used as scrap
paper), 162–180 (blank versos); the personal note at the foot of p. 2; p. 42 (a cover sheet in his
hand, a title); p. 92, struck by him; p. 23 « Je ne vais pas faire l'explicitation ici » (an
announcement). Struck passages are outside the count (the first attempt on p. 34, the end of
p. 29, the lower half of p. 98, the top of p. 114). Also outside the count, as scratch or
desiderata with no statement of their own (added after the fresh-reader review): p. 62 (the end
of the argument of p. 61, then « on voudrait » / « on veut » for $X_1 \wedge X_2$, which
84.120–84.123 carry out), pp. 143 and 145 (scratch on $f_1 \circledast f_2$ and on changes of
trivialisation, with a circled $b = b_1b_2$ already in 84.121), pp. 181, 183 and 187 (scratch on
the pairing $A \times E \to \mathcal{O}$, the context of 84.175–84.176).


### Pages 1–5: opening leaves

**84.1 (p. 1).** $R_* = R_0 \sqcup R_1$ with $\wedge$ is a commutative, associative, unital monoid, given (A) $\beta(\alpha(x)u) = x\beta(u)$ and (B) $\alpha\beta(x) = x\eta$.
**Lean:** `wedge_assoc_iff`, `wedge_comm`, `wedge_one_left`, `parity_wedge`, `wedgeCommMonoid`, `concrete_A`, `concrete_B`, `concreteMonoid`. Status: *proved*. Abstract (#364): for commutative monoids $R_0$, $R_1$, a homomorphism $\alpha$ and a map $\beta$, the law is commutative, unital, graded by $\mathbb{Z}/2$, and associative iff (A) and (B) (his check a)–d′); that (A) and (B) are also necessary is ours, from b′) and a′) at 1). Concrete $R_0$, $R_1$ with $L = \mathcal{O}$ (#402): the triples $(\mathcal{O}, \delta, T_0)$, $T_0^2 \equiv \delta$ (4), the pairs $(\mathcal{O}, \delta)$, and his check of (A) and (B) on them (« Vér. »). Not formalised: isomorphism classes with $L$ any invertible module.

**84.2 (p. 1).** $\beta\alpha(x) = x\zeta$, $\beta(x)\beta(y) = \zeta\beta(xy)$, $\zeta = (\mathcal{O}, 4, 0)$ ((A), (B)).
**Lean:** `beta_alpha`, `beta_mul_beta`, `concrete_zeta`. Status: *proved*. Abstract, from (A) and (B) (#364), by his chain $\beta(\alpha\beta(x)y) = \beta(\alpha(\zeta)xy) = \zeta\beta(xy)$; the chain under the box is reconstructed (transcription note). $\zeta = (\mathcal{O}, 4, 0)$ and the two formulas on the concrete monoids with $L = \mathcal{O}$: `concrete_zeta` (#402).

**84.3 — box (margin) (p. 1).** $w : R_* \to R_0$, $w_{2\nu}(x) = x\zeta^\nu$, $w_{2\nu+1}(x) = \beta(x)\zeta^\nu$, is a homomorphism.
**Lean:** none. Status: *not formalised*. The edge of the sheet is torn; $R_* = R \times_{\mathbb{Z}} \mathbb{Z}/2$ read as pairs $(n, x)$ (reading).

**84.4 (p. 1).** $\mathrm{Arf}(E) = (\bigotimes L_i, 2^\nu\prod\delta_i, 0)$, $c_1(E) = \mathrm{Arf}(E)\,\xi^{\nu''}$; « Arf plus fin que $c_1$ (si 2 inversible) ».
**Lean:** none. Status: *reading to check*. Exponents uncertain; the remark cannot hold as written when 2 is invertible (reading).

**84.5 — ? (p. 2).** $R_1 \to R_0$, $(L, \delta) \mapsto (L, 4\delta, 0)$, is not a monoid homomorphism.
**Lean:** `oub_margin_int`. Status: *conjecture*. His question; answered yes on p. 54: over $\mathbb{Z}$, $(\mathcal{O}, 16) \not\simeq (\mathcal{O}, 4)$.

**84.6 (p. 2).** Table of the four products $(L, \delta)(L', \delta')$, ….
**Lean:** none. Status: *reading to check*. The « 2 » of $(LL', 2\delta\delta')$ is overwritten and doubtful; p. 1's definition gives $(LL', \delta\delta')$.

**84.7 — table (p. 3).** The seven quadratic and seven biquadratic subalgebras of $A_1 \otimes A_2 \otimes A_3$, the involutions fixing each, the inclusions; they correspond to the seven nonzero vectors (hyperplanes) of $\mathbb{F}_2^3$ ($u_i^2 + e_i = 0$).
**Lean:** none. Status: *not formalised*. Bookkeeping, checked by hand: $\sigma^w$ fixes $u^v$ iff $v \cdot w = 0$ in $\mathbb{F}_2$. Text « droites » and margin « hyperplans » both stand.

**84.8 (p. 3).** $A_i \otimes A'_i \simeq A$, $B_0 \otimes B'_0 \simeq A$ « si les $e_i$ inv. i.e. les $A_i$ étales ».
**Lean:** `B0_tensor_basis_iff`, `A1_tensor_basis`, `etale_iff_isUnit`, `etale_iff_isUnit_of_two`, `gloss3_char_two`. Status: *proved*. In coordinates (#364): $A$ with the basis of the page and $u_i^2 + e_i = 0$; $B_0 \otimes B'_0 \to A$ is bijective iff $e_1e_2e_3$ is a unit (the « if » is the page's, the « only if » ours), $A_1 \otimes A'_1 \to A$ always ($i = 2, 3$ by renumbering). Stated as « the eight products of the two bases form a basis of $A$ ». The gloss « i.e. étales » (#408): $A_i$ is étale iff $2e_i$ is a unit, so the gloss holds where 2 is invertible, which the diagonal form $u_i^2 + e_i = 0$ presupposes, and fails in characteristic 2 (`gloss3_char_two`); see errata. Second transcription: $c_i$.

**84.9 (p. 3).** « $7 + 7 = 14$ situations biquadratiques » when the $A_i$ are étale.
**Lean:** none. Status: *not formalised*. Count of the table.

**84.10 (p. 5).** An automorphism $u \mapsto \bar u + \alpha$ preserving $N$ and $\mathrm{Tr}$ has $\alpha(\mathrm{Tr}\,\bar u + \alpha) = 0$, $2\alpha = 0$, so $\alpha = 0$ if 2 is invertible.
**Lean:** `exists_root_iff`, `eq_conj_of_two_regular`. Status: *proved*. Proved with « 2 a non-zero-divisor » in place of « 2 invertible ». The page's « $(\mathrm{Tr}\,\bar u = b)$ » has the sign slipped ($\mathrm{Tr}\,\bar u = -b$, as p. 34 has it); Lean's $\alpha(\alpha - b) = 0$ has the right sign, and the slip has no effect.

**84.11 (p. 5).** $N(v) = 1 \Rightarrow v = u\bar u^{-1}$ $(= u^2N(u)^{-1})$.
**Lean:** none. Status: *not formalised*. Hilbert 90 for a quadratic algebra, without hypotheses on the page; scratch. True over a field (separable or not) and for $k \times k$; false for $k[\varepsilon]/(\varepsilon^2)$: if $\mathrm{char}\,k \ne 2$, $v = -1$ has norm 1 and $u\bar u^{-1} = -1$ forces $u \in k\varepsilon$; if $\mathrm{char}\,k = 2$, $v = 1 + \varepsilon$ (the conjugation is the identity). Checked by hand; not an error of his.

**84.12 (p. 5).** $N(u) = 0$, $N(\lambda + \mu u)$ invertible $\Rightarrow$ $\lambda$ invertible ($N = \lambda(\lambda - \mu b)$).
**Lean:** none. Status: *not formalised*. Immediate.

**84.13 — diagram (p. 5).** $1 \to SW \to W^* \xrightarrow{N} G_m \to 1$, with $\mu_2 \to G_m \xrightarrow{2} G_m$.
**Lean:** none. Status: *not formalised*. No group schemes of units of an algebra in Mathlib; the top row is partly struck.


### Pages 8–41: binary forms and quadratic covers (Part I)

**84.14 — 1.1 (p. 8).** $\underline{\mathrm{Quad}}(E) \simeq \underline{\mathrm{Sym}}^2(E^\vee)$ for $E$ locally free of finite type; in general only $\mathrm{Sym}^2(E^\vee) \to \mathrm{Quad}(E)$.
**Lean:** none. Status: *not formalised*. The page writes $\underline{\mathrm{Hom}}(\Gamma^2 E, E)$ (the reading: $\mathcal{O}$). No sheaf version in Mathlib.

**84.15 — 1.1 (pp. 8–9).** If $a \mapsto aQ$ is injective, $Q$, $Q'$ define the same similarity structure iff $Q' = aQ$ for a unique global unit $a$.
**Lean:** none. Status: *not formalised*. Sheaf argument; not set up.

**84.16 — 1.2 (p. 9).** $P \mapsto \Delta_P$: similarity structures $\leftrightarrow$ locally monogenic submodules of $\mathrm{Quad}(E)$; faithful $\leftrightarrow$ invertible.
**Lean:** none. Status: *not formalised*. No locally ringed topos in Mathlib.

**84.17 — 1.3 (pp. 9–10).** Strictly faithful $\Leftrightarrow$ injective on each residual fibre; $\leftrightarrow$ rank-1 subbundles of $\mathbb{W}(\mathrm{Quad}\,E)$.
**Lean:** none. Status: *not formalised*. P. 9 writes $\mathrm{Sym}^2(E)$ for $\mathrm{Sym}^2(E^\vee)$ (reading).

**84.18 — 1.4 (pp. 10–11).** The canonical $Q_E : E \to \mathrm{Quad}(E)^\vee$, $Q(x) = (f \mapsto f(x))$, is quadratic; $Q_\Sigma = i^\vee \circ Q_E : E \to \Delta^\vee$ depends only on $\Sigma$ when faithful.
**Lean:** none. Status: *not formalised*. Not set up.

**84.19 — NB (p. 11).** With a basis $e$ of $\Delta$, $Q_\Sigma$ is an ordinary form, $f = i(e)$.
**Lean:** none. Status: *not formalised*.

**84.20 — 1.5 (margin) (p. 11).** A (strictly) faithful similarity structure is a pair $(\Delta, Q : E \to \Delta^\vee)$ with $Q(E)$ generating $\Delta^\vee$.
**Lean:** none. Status: *not formalised*.

**84.21 — 2.1 (pp. 11–12).** $E \simeq \check E \otimes L$, $\mathrm{Quad}(E) \simeq \mathrm{Quad}(\check E) \otimes L^{-2}$, $\mathrm{can}_E$, $\mathrm{can}_{\check E}$ inverse; the classes of structures correspond ($E$ locally free of rank 2).
**Lean:** none. Status: *not formalised*.

**84.22 — 2.2 (pp. 12–13).** $0 \to L \to E \otimes E \to \mathrm{Sym}^2 E \to 0$; $\mathrm{End}(E)/\mathcal{O} \simeq \mathrm{Sym}^2(E) \otimes L^\vee \simeq \mathrm{Quad}(E) \otimes L$, with $L \otimes L^\vee \mapsto \mathcal{O}\cdot 1_E$.
**Lean:** none. Status: *not formalised*. With his conventions $\mathcal{O} \to \mathrm{End}(E)$ is $1 \mapsto -1_E$; as submodules nothing changes (reading).

**84.23 (p. 14).** Similarity structures $\leftrightarrow$ $A \supset \mathcal{O}\cdot1_E$ with $A/\mathcal{O}$ locally monogenic; strictly faithful $\leftrightarrow$ rank-2 subbundles.
**Lean:** none. Status: *not formalised*.

**84.24 — Lemme 1 (p. 14).** A), a′), b) equivalent; such an $A$ is a commutative finite subalgebra, $u^2 - \mathrm{Tr}(u)u + N(u) = 0$.
**Lean:** none in GAP; in Mathlib: Matrix.aeval_self_charpoly. Status: *partial*. Cayley–Hamilton is in Mathlib; the equivalences of a)–b) on a topos are not formalised.

**84.25 — Lemme 2 (p. 15).** A)–d′) equivalent (strictly faithful $\Leftrightarrow$ $A$ a rank-2 subbundle $\Leftrightarrow$ $E$ invertible over $A$ $\Leftrightarrow$ …).
**Lean:** `lemma2_subbundle`, `lemma2_base`, `lemma2_local`, `lemma2_field`, `lemma2_field_end`. Status: *proved*. Over any commutative ring (#408), $E = \mathcal{O}^2$ (the page's $E$ is locally free of rank 2 and the lemma is local), $A = \mathcal{O}\cdot 1 + \mathcal{O}u$: b′) $u(s)$ is nowhere a scalar $\Leftrightarrow$ b) $1, u(s)$ independent at every point $\Leftrightarrow$ a), b) $1, u$ is a basis of a direct factor of $\mathrm{End}(E)$ (`lemma2_subbundle`) $\Leftrightarrow$ c) $E$ locally free of rank 1 over $A$ $\Leftrightarrow$ c′) locally monogenous $\Leftrightarrow$ d) $\mathrm{End}(E)$ locally free of rank 2 over $A$ $\Leftrightarrow$ d′) locally generated by two elements (`lemma2_base`, « loc. » at the local ring of each point). Over a field: `lemma2_field`, `lemma2_field_end` (#364, #396). « Strictement fidèle » is a) in this form; similarity structures themselves are not in Lean.

**84.26 — Cor. 1 (pp. 15–16).** $\Delta \simeq (A/\mathcal{O}) \otimes L^\vee$, $Q_\Sigma : E \to \Delta^\vee$ « $\simeq A/\mathcal{O} \otimes L^\vee$ ».
**Lean:** none. Status: *not formalised*. The parenthesis gives $\Delta$ again; $\Delta^\vee \simeq (A/\mathcal{O})^\vee \otimes L$ (errata, slip).

**84.27 (p. 16).** For $x \in E$: $x$ generates $E$ over $A$ $\Leftrightarrow$ basis $\Leftrightarrow$ $Q(x)$ a unit $\Leftrightarrow$ $x(s)$ is nowhere an eigenvector of $u(s)$.
**Lean:** `generates_iff_isUnit`, `bijective_iff_isUnit`, `isUnit_iff_forall_prime`, `Qu_ne_zero_iff`, `isUnit_iff_not_eigenvector`, `Qu_eq_det`. Status: *proved*. In coordinates (#364): $E = \mathcal{O}^2$, $\Delta' = \mathcal{O}$, $Q = Q_u$ (every $Q$ is a $Q_u$, p. 17), $A = \mathcal{O}\cdot 1 + \mathcal{O}u$, over any ring: a) $\Leftrightarrow$ a′) $\Leftrightarrow$ b) $\Leftrightarrow$ b′) $\Leftrightarrow$ d), d) in the residue fields of $\mathrm{Spec}\,\mathcal{O}$. The page's $E$ is locally free of rank 2 and the conditions are local. In d) the zero vector counts as an eigenvector ($x(s) = 0$ gives $Q(x)(s) = 0$); the page does not mention it.

**84.28 — box (p. 17).** $Q_u(x) = u(x) \wedge x$ « il faut vérifier le signe »; $Q_u = 0 \Leftrightarrow u \in \mathcal{O}\cdot\mathrm{id}$; $Q_u(\lambda, \mu) = c\lambda^2 + (d - a)\lambda\mu - b\mu^2$; the $u_a$ ($E = \mathcal{O}^2$).
**Lean:** `Qu_eq_det`, `Qu_eq_zero_iff`, `Qu_eq_iff`. Status: *proved*. In coordinates. His coordinates give $Q_u(x) = x \wedge u(x)$, the opposite of the box; he asks to check the sign. The sign before $b\mu^2$ is blotted; $-$ is what the $u_a$ need.

**84.29 — box (p. 18).** $\delta(u) = (\mathrm{Tr}\,u)^2 - 4N(u) = -\delta(Q_u)$ « attention au signe ».
**Lean:** `disc_u_eq_neg`. Status: *proved*. $\delta(Q)$ the determinant of the polar form.

**84.30 (p. 18).** $\delta(Q) \in \Gamma((\Delta' \otimes L^\vee)^{\otimes 2})$, a section of $\mathcal{O}$ when $\Delta' \simeq L$.
**Lean:** none. Status: *not formalised*. An earlier line writes $L^{\otimes 2}$ (transcription note).

**84.31 — 2.4 (pp. 19–20).** $A_Q$, the pullback of $0 \to \mathcal{O} \to \mathrm{End}(E) \to \mathrm{End}(E)/\mathcal{O} \to 0$ by $u_Q$, with $N_Q$, $N_Q(1_Q) = 1$, is a quadratic algebra; $u^!_Q$ an algebra map compatible with $\mathrm{Tr}$ and conjugation.
**Lean:** none. Status: *not formalised*. The step « rank-2 module, section $e$, form $N$ with $N(e) = 1$ $\Rightarrow$ unique quadratic algebra » (also p. 58) is not in Lean.

**84.32 — NB 1° (p. 21).** $(E, \Delta, Q) \mapsto A_Q \to \mathrm{End}(E)$ functorial, commutes with base change.
**Lean:** none. Status: *not formalised*.

**84.33 — NB 2° (p. 21).** $A_Q \simeq A_{\lambda Q}$ for $\lambda$ a unit, compatibly with $E$; not for $\lambda = 0$.
**Lean:** `qalg_iso_iff_moves`. Status: *partial*. In coordinates $A_{\lambda Q} = \mathcal{O}[u]/(u^2 - \lambda\beta u + \lambda^2\alpha\gamma) \simeq A_Q$ by $u \mapsto \lambda u$; the action on $E$ is not formalised. The instance $A_{\lambda Q} \simeq A_Q$ is one direction of `qalg_iso_iff_moves` ($\varepsilon = \lambda$, $t = 0$), an application, not a separate statement.

**84.34 — NB 3° (p. 21).** A) $A_Q \to \mathrm{End}(E)$ universally injective, b) $Q$ nonzero on every fibre, c) $\Delta \to \mathrm{Quad}(E)$ universally injective, d) $\Sigma_Q$ faithful: equivalent.
**Lean:** none. Status: *not formalised*. « fidèle » in d) read strictly faithful (reading).

**84.35 — 2.5 (pp. 21–22).** $Q = 0$: $A_Q = \mathcal{O} \oplus \Lambda$ with $\Lambda^2 = 0$ (dual numbers), $u^!_Q(a, \lambda) = a$.
**Lean:** none. Status: *not formalised*. The algebra's name is unread (transcription note).

**84.36 — 2.6 (p. 22).** In bases, $A_Q$ has basis $(1, u)$, $u^2 - \beta u + \alpha\gamma = 0$, $\mathrm{Tr}\,u = \beta$, $N u = \alpha\gamma$, image $u_Q = \begin{pmatrix}0 & -\gamma\\ \alpha & \beta\end{pmatrix}$.
**Lean:** `uQ_spec`. Status: *proved*.

**84.37 — 2.6 bis (p. 23).** The quadratic extension of $A_Q$ is the Arf invariant of $Q$; an Arf invariant for forms of any rank, even or odd.
**Lean:** none. Status: *not formalised*. Announced, never established in the folder.

**84.38 — § 3, Théorème récapitulatif (pp. 23–24).** Equivalences ① similarity structures $(E, \Delta)$, ①′ $(E, \Delta', Q)$, ② $(A, E)$ with $E$ invertible over $A$, ②′ $(X', \Lambda')$; ②′ $\to$ ①′ by $E = p_*\Lambda'$, $\Delta' = N_{X'/X}\Lambda'$, $Q$ the norm.
**Lean:** none. Status: *not formalised*. No norm of invertible modules along finite locally free morphisms in Mathlib (folder 98).

**84.39 — Cor. 1 (p. 25).** Also $(A, P)$, $P$ a torsor under $W(A)^*$ (smooth, relative dimension 2), fpqc or Zariski alike.
**Lean:** none. Status: *not formalised*.

**84.40 (p. 25).** $1 \to \mathcal{U}_A \to W(A)^* \xrightarrow{N} G_m \to 1$ exact.
**Lean:** none. Status: *not formalised*.

**84.41 — Cor. 2 (p. 26).** $(E, Q)$ with $Q$ nowhere zero $\leftrightarrow$ $(A, \Pi)$, $\Pi$ a torsor under $\mathcal{U}_A$ (fpqc or étale; Zariski too coarse).
**Lean:** none. Status: *not formalised*. Étale suffices only where $\mathcal{U}_A$ is smooth (reading).

**84.42 — NB (pp. 26–27).** The quadratic cover is $\{Q = 0\} \subset \mathbb{P}^1(E)$; lines $D$ with $Q|D = 0$ $\leftrightarrow$ sections of $X'$.
**Lean:** none. Status: *not formalised*. « OPS $E = A$, $Q$ la norme, c'est immédiat ».

**84.43 — § 4 (pp. 27–28).** Similarity structures depend only on the Azumaya algebra $M = \mathrm{End}(E)$ « de rang 4 sur $E$ »; they are the locally monogenic submodules of $M/\mathcal{O}1$.
**Lean:** none. Status: *not formalised*. « sur $E$ » for « sur $\mathcal{O}$ » (reading).

**84.44 (p. 28).** The quadratic cover is $\check{\mathbb{P}}(A) \cap \{\mathrm{Nr} = 0\}$ in $\check{\mathbb{P}}(M)$ (« tautologique »).
**Lean:** none. Status: *not formalised*. No reduced norm in Mathlib.

**84.45 (pp. 28–29).** $\Lambda \otimes \sigma^*(\Lambda)^{-1}$ is invariant under $\Lambda \mapsto \Lambda \otimes p^*\Theta$; $N(\Lambda\sigma(\Lambda)^{-1}) \simeq \mathcal{O}$.
**Lean:** none. Status: *not formalised*.

**84.46 (pp. 29–31).** The supposition $E \simeq \mathrm{End}(E)/A$ canonically is « erronée »; $\mathrm{End}(E)/A \simeq E^{\otimes_A 2} \otimes \check L \simeq \check E^{\otimes_A 2} \otimes L$ (box).
**Lean:** none. Status: *not formalised*. His own refutation; the end of p. 29 is struck. The formula of p. 31 carries an overwrite (reading follows p. 30).

**84.47 (p. 32).** $M/M^\natural = \mathrm{Coker}\,\varphi_u$, $\varphi_u(\theta) = u\theta - \theta\bar u$ depends only on the image of $u$ in $A/\mathcal{O}$; « il faudrait » $N_{A/\mathcal{O}}(\Delta) \simeq \mathcal{O}$.
**Lean:** none. Status: *not formalised*. The canonical isomorphism is announced, not established.

**84.48 (pp. 32–33).** ${}^t\lambda_u = \lambda_{\bar u}$, ${}^t\varphi_u = \varphi_{\bar u} = -\varphi_u$; the dual of $\mathrm{Coker}\,\varphi_u$ is $\mathrm{Ker}\,\varphi_u$.
**Lean:** none. Status: *not formalised*. Checked by hand for $2 \times 2$ matrices.

**84.49 (p. 33).** $B \cap M^*$ (elements normalising $A$ and inducing $\sigma$) is a pseudo-torsor under $\mathrm{Cent}_{M^*}(A) = A^*$; a torsor iff locally nonempty; « on sait » $\exists\,\theta$ with $\mathrm{int}(\theta)u = \bar u$.
**Lean:** none. Status: *not formalised*. The sign of $\mathrm{Tr}\,u$ differs from p. 34 (transcription note).

**84.50 — Dém. (pp. 34, 38).** An automorphism inducing $-\mathrm{id}$ on $A/\mathcal{O}$ is $u \mapsto \bar u + \alpha$ with $2\alpha = 0$, $\alpha(\alpha - b) = 0$; at a point of $X_0$ where $A$ is étale, $\alpha = 0$ unless $\theta$ is the identity nearby.
**Lean:** `conj_root_iff`, `inducesNegId_iff`, `exists_root_iff`, `eq_conj_of_local`. Status: *proved*. His proof (pp. 34, 38; leaves out of order, finding `84-leaves-35-38-reversed`) followed; the struck first attempt on p. 34 is replaced by the lines after it.

**84.51 — Prop. (p. 35).** If $A$ is étale at the points of $X_0$, $\sigma_D$ is the unique automorphism of $\Sigma$ inducing $\mathrm{id}_D$, $-\mathrm{id}$ on $E/D$, and not the identity near any point ($D$ non-isotropic).
**Lean:** `eq_conj_of_local`. Status: *partial*. Through his reduction $E = A$, $D = \mathcal{O}\cdot1$ (p. 36), it is the corrected Corollary; the reduction itself is not in Lean. The condition is partly inserted, partly struck.

**84.52 — Cor. (p. 35).** $A$ étale at every $x \in X_0$ $\Rightarrow$ the canonical involution is the only algebra automorphism inducing $-\mathrm{id}$ on $A/\mathcal{O}\cdot 1_A$.
**Lean:** `cor35_counterexample`, `eq_conj_of_local`, `eq_conj_of_two_regular`. Status: *corrected*. False as written: over $\mathbb{F}_2$, $\mathbb{F}_2[U]/(U^2 + U)$ is étale and the identity also induces $-\mathrm{id} = \mathrm{id}$. Facsimile viewed: the Corollary ends at « $A/\underline{O}.1_A$ »; the second transcription adds « et qui ne soit l'identité au voisinage d'aucun point de $X_0$ », not on the sheet. Corrected with that clause (his Prop.). The correction is proved stalkwise: `eq_conj_of_local` over a local ring with $b$ a unit (étale at a closed point of residue characteristic 2), `eq_conj_of_two_regular` at the other points; that two endomorphisms equal at every stalk are equal is not restated in Lean.

**84.53 (p. 36).** $f : A \to E$, $u \mapsto ue$, respects the quadratic structures ($Q(ux) = N(u)Q(x)$, margin); $\sigma_e(x) = \varphi_Q(e, x)e - x$, $\mathrm{Tr}(u) = \varphi_N(u, 1)$, $\sigma_e(x) = 2(e.x)e - x$ ($Q(e) = 1$).
**Lean:** none. Status: *not formalised*. Standard, checked by hand.

**84.54 — 4.2 (p. 37).** $\Pi = \{\theta \in SM^* : \theta$ normalises $A$, induces $\bar{\ }\}$ is a torsor under $\mathcal{U}_A$; $\sigma_D$ defined for $D$ non-isotropic.
**Lean:** none. Status: *not formalised*. P. 37 « Norme 1 », pp. 39–40 $\det\theta = -1$ (reading follows 39–40).

**84.55 — NB (p. 38).** $A = \mathcal{O}[u]/(u^2)$: $\theta_{\lambda,\alpha} : u \mapsto \lambda u + \alpha$ with $2\alpha = 0$, $\alpha^2 = 0$; those inducing $-\mathrm{id}$: $u \mapsto -u + \alpha$; in char. 2, $u \mapsto u + \alpha$, $\alpha^2 = 0$.
**Lean:** `nb38`, `inducesNegId_iff`. Status: *proved*.

**84.56 — box (p. 39).** $\sigma_D u \sigma_D^{-1} = \bar u$ for $u \in A$; reduced to $\overline{u\bar x} = \bar u x$.
**Lean:** `conj_mul_conj`. Status: *proved*. Proved in his reduction $E = A$, $D = \mathcal{O}\cdot 1$; the reduction is not in Lean.

**84.57 — Prop. a) (pp. 39–40).** $\mathcal{J} = \{\theta : \theta u = \bar u\theta\}$ is a rank-2 subbundle, a left and right $A$-submodule, invertible over $A$.
**Lean:** none. Status: *not formalised*.

**84.58 — Prop. b) (p. 40).** $\Pi = \{\theta \in \mathcal{J} : N(\theta) = -1\}$ is a torsor under $SW(A)$, trivial for Zariski (margin).
**Lean:** none. Status: *not formalised*. An attempted proof is struck.

**84.59 — Prop. c) (pp. 40–41).** $f : P^* \to \Pi$, $D \mapsto \sigma_D$, is equivariant: $f(uD) = u\bar u^{-1} f(D)$; on $SW(A)$, $u \mapsto u^2$.
**Lean:** `norm_one_mul_inv`. Status: *partial*. The group part (on norm one, $u\bar u^{-1} = u^2$) is in Lean; the equivariance is not. P. 40 « droites de $A$ » for « de $E$ » (reading).


### Pages 43–121: χ-splittings, contracted products, quadratic covers (Part II)

**84.60 — NB 1)–2) (p. 43).** $0 \to E \otimes L \to \mathrm{Sym}^2 E \xrightarrow{\chi} \mathcal{O} \to 0$, $N(1) = 1$; $\mathrm{Sym}^2 E$ has quotients $\mathcal{O}$, $L$, $L^{\otimes 2}$.
**Lean:** none. Status: *not formalised*.

**84.61 — box (p. 43).** $T^2 - 4N = \delta$ ($\delta$ the discriminant of $N$ changed in sign, « attention signe »); margin $\varphi_N(x, y) = \mathrm{Tr}\,x\,\mathrm{Tr}\,y - \mathrm{Tr}(xy)$.
**Lean:** `tripletCond_discL`, `disc_u_eq_neg`. Status: *partial*. In coordinates ($\delta = b^2 - 4c$); the margin identity checked by hand. The sign of the second box is blotted.

**84.62 — box (p. 43).** Split case $A \simeq \mathcal{O} \times \mathcal{O}$: $T = x' + x''$, $N = x'x''$, $\delta = (x' - x'')^2$.
**Lean:** none. Status: *not formalised*. Immediate.

**84.63 (p. 45).** $Q(x) = x^2 - \psi(x)Tx + \psi(x)^2N$ takes values in $L^{\otimes 2}$; its restriction to $L$ is $x \mapsto x^2$.
**Lean:** none. Status: *not formalised*. « argument universel »; in coordinates it is p. 61's computation.

**84.64 — N.B. (p. 45).** Quadratic covers $\simeq$ triples $(L, P_1, Q)$, $Q$ of degree 2 with homogeneous part $x \mapsto x^2$.
**Lean:** `exists_quadAlg`, `quadAlg_rank`, `isCoverHom_iff_mul`, `existsUnique_coverHom`. Status: *partial*. Affine base (#406), where the torsor $P_1$ is trivial ($P_1 = L$, $Q(u) = u^2 + bu + c$): the algebra of the zeros of $Q$ is $\mathcal{O} \oplus L^\vee$ (`QuadAlg`), projective of rank 2; every commutative algebra projective of rank 2 is one of these (`exists_quadAlg`); isomorphisms of algebras are the pull-backs along the morphisms $(\varphi, t)$ of triples, each along exactly one (`existsUnique_coverHom`). Not formalised: the gluing over a base that is not affine.

**84.65 — margin (p. 45).** If 2 is invertible, $\delta$ fixes the indeterminacy, $4N = T^2 - \delta$, $T^2 \equiv \delta$ (4).
**Lean:** none. Status: *not formalised*. Mostly illegible.

**84.66 — box (p. 46).** $Q(\varphi_N(x)) = -N(x)\delta$; if $\delta = 0$, $Q(\varphi_N(x)) = 0$.
**Lean:** `phiN_coords`. Status: *proved*. The sign is covered on p. 46; p. 97 boxes $-$; p. 52 writes $+$.

**84.67 (p. 46).** A) $X'$ étale, b) $\varphi_N : A \to E$ an isomorphism, c) $\delta$ invertible: equivalent.
**Lean:** `phiN_coords`, `phiN_gram`. Status: *partial*. b) $\Leftrightarrow$ c) in the free case: the Gram matrix of $\varphi_N$ in the basis $(1, U)$ is $\begin{pmatrix}2 & -b\\ -b & 2c\end{pmatrix}$, of determinant $4c - b^2 = -\delta$ (`phiN_gram`, #344); that a $2 \times 2$ matrix is invertible iff its determinant is a unit is not restated. Étaleness (a) is not formalised. `disc_u_eq_neg` (p. 18), cited before, does not state this row.

**84.68 — box (p. 46).** $z = 2x - T$; $Q(z + T) = z^2 - \delta$; a section $x$ of $X'$ gives $z^2 = \delta$ (iso if 2 invertible).
**Lean:** none in GAP; in Mathlib: discrim_eq_sq_of_quadratic_eq_zero. Status: *proved*. In coordinates: $(2x + b)^2 = b^2 - 4c$. Lean has $z^2 = \delta$ for $z = 2x + b$; the identity $Q(z + T) = z^2 - \delta$ is `four_qE` at $\lambda = 2$, and « iso si 2 inv. » is not stated (immediate).

**84.69 (p. 47).** $\mathbb{Z}/2$ acts by $\bar x = T - x$; $Q(\bar x) = Q(x)$.
**Lean:** none. Status: *not formalised*. « $\psi(T) = T$, $\psi(N) = N$ »: the letter is doubtful (transcription note).

**84.70 — box (p. 47).** $T_0^2 = \delta_0$ on $X_0$; $T_0^2 \equiv \delta$ (4), independent of the lift.
**Lean:** `lift_indep`, `tripletCond_iff_forall`, `tripletCond_discL`. Status: *proved*.

**84.71 (p. 47).** For a section $x$ and $z = 2x - T$: $z_0 = T_0$, $z^2 = \delta$.
**Lean:** none. Status: *not formalised*. Immediate from the box of p. 46.

**84.72 (p. 48).** $\mathfrak{X}'$ is a torsor under $\mu'_2$ if $\delta$ is invertible; $f(\bar x) = -f(x)$; margin: fpqc sheaves, not representable when $2 \in \mathfrak{m}$, $2 \ne 0$.
**Lean:** none. Status: *not formalised*.

**84.73 — Théorème (p. 48).** 2 regular: quadratic covers $\simeq$ $(L, \delta, T_0)$ with $T_0^2 \equiv \delta$ (4) (2 regular).
**Lean:** `theorem48`, `exists_quadAlg`, `existsUnique_coverHom`, `triplet_classification`, `triplet_full_faithful`, `triplet_ess_surj`, `cover_iso_iff_triplet_iso`, `isCoverHom_iff`, `isCoverHom_triplet`, `qalg_iso_iff_disc`, `translates_iff`, `translates_unique`, `exists_of_congr`, `two_regular_needed`, `discL_baseChange`, `tripletCond_baseChange`, `isCoverHom_baseChange`, `tripletHom_baseChange`. Status: *partial*. Over an affine base, for quadratic algebras (`theorem48`, #406): each is that of an $(L, b, c)$, $L$ invertible, by the dictionary of p. 45 (84.64); every triple occurs; isomorphisms of triples and of algebras correspond. For covers given as $(L, P_1 = L, Q)$: `triplet_classification` (finding `84-two-regular-triplet-classification`); the functor commutes with base change (the `*_baseChange` lemmas). Missing: only the passage from affine pieces to $X$ (both sides are stacks; not in Lean). « 2 regular » needed: $\mathbb{F}_2 \times \mathbb{F}_2$ and $\mathbb{F}_4$. Was *proved* before the review.

**84.74 (p. 49).** $\Gamma(X'/X) \hookrightarrow \Gamma(\mathfrak{X}'/X)$ ($X - X_0$ schematically dense); $x = (T + z)/2$ is a section iff $z^2 = \delta$, $z_0 = T_0$ (2 regular).
**Lean:** `sections_iff`, `sections_injective`. Status: *partial*. Free case, affine base, « 2 regular » in place of « $X - X_0$ schematically dense » (the same condition): a section is a root $r$, $z = 2r + b$, $r \mapsto z$ is injective, and $z$ comes from a section iff $z^2 = \delta$ and $z \equiv b$ (2) (#344). Not formalised: $L$ not trivial, and the local freeness of $A/\mathcal{O}$ that reduces to this case. `recon_injective`, cited before, is the injectivity of $A \to \mathcal{O} \times \check L$ of p. 50 (84.77).

**84.75 — box (p. 49).** $\Gamma E \simeq \{(\lambda, \zeta) : \zeta \in \lambda\tau + 2L\}$, $\zeta = 2x - \psi(x)T$.
**Lean:** `eCoord_range`. Status: *proved*. Margin « ne dépend pas du choix de $L$ », for $\tau$ (transcription note). The « $\simeq$ » needs `eCoord_injective` (2 regular); the $L$-version of the congruence is `div_qform`.

**84.76 (p. 50).** $N = (T^2 - \delta)/4$ is a section of $\mathrm{Sym}^2 E$; $Q(T + z) = z^2 - \delta \in L^{\otimes 2}$.
**Lean:** `div_norm`, `div_qform`, `four_qE`. Status: *proved*. `div_norm` and `div_qform` are the divisibility statements of pp. 51–52 (norm on $A$, form on $E$), the analogues of this row: that $N = (T^2 - \delta)/4$ is a section restates $T_0^2 \equiv \delta$ (4) (`TripletCond`); $Q(T + z) = z^2 - \delta$ is a ring identity, `four_qE` in coordinates.

**84.77 — box (p. 50).** $A \subset \mathcal{O} \times \check L$, $\Gamma A \simeq \{(b, \gamma) : b_0 = \gamma_0T_0\}$, unit $(2, 0)$ (2 regular).
**Lean:** `recon_range`, `recon_injective`. Status: *proved*. The letter $\varphi$ is doubtful (transcription note). In coordinates with $L = \mathcal{O}$; the $L$-version is the `div_*` lemmas.

**84.78 — box (p. 51).** $N(b, \gamma) = (b^2 - \gamma^2\delta)/4$; $xx' = (\tfrac12(bb' + \gamma\gamma'\delta), \tfrac12(b\gamma' + \gamma b'))$; margin $\varphi_N = (bb' - \gamma\gamma'\delta)/2$.
**Lean:** `recon_norm`, `recon_mul`, `div_norm`, `div_prod_fst`, `div_prod_snd`, `div_prod_mem`. Status: *proved*.

**84.79 — box (p. 52).** $\langle (b, \gamma), (\lambda, \zeta)\rangle = \tfrac12(\lambda b + \gamma\zeta)$; $\varphi_N(b, \gamma) = (b, -\gamma\delta)$.
**Lean:** `coupling`, `phiN_coords`. Status: *proved*.

**84.80 — box (pp. 52–53).** $Q(\lambda, \zeta) = (\zeta^2 - \lambda^2\delta)/4$ (using « $Q(\varphi_N(x)) = +N(x)\delta$ »); the factor is 1 (check at $y = T$).
**Lean:** `four_qE`, `div_qform`, `phiN_coords`. Status: *proved*. The « $+$ » he invokes is a slip (p. 46 and p. 97 have $-$, and his computation uses $-$); errata.

**84.81 — diagram (p. 53).** $\mathrm{Tors}(\mathbb{Z}/2) \to \mathrm{Tors}(\mu_2) \to \mathrm{Revquad}$, vertical equivalences if 2 regular (middle without condition); $\mathrm{Ass}'(L, \delta, T_0) = (L, \delta)$.
**Lean:** none. Status: *not formalised*.

**84.82 (p. 54).** $\mathrm{Oub}'(L, \theta) = (L, 4\theta, 0)$ does not commute with $\otimes$ « (même si 2 inv. sur $X$) », so $\mathrm{Tors}(\mu_2) \to \mathrm{Revquad}$ does not commute with products; margin: over $\mathrm{Spec}\,\mathbb{Z}$, $(\mathcal{O}, 16) \not\simeq (\mathcal{O}, 4)$.
**Lean:** `oub_margin_int`, `oub_iso_of_two_unit`. Status: *reading to check*. The margin's example is proved. With 2 invertible the two are isomorphic (multiplication by 2, `oub_iso_of_two_unit`). Facsimile viewed (400 and 600 dpi): inside the inserted parenthesis, an overwritten group (« N.B. »), then a word beginning with « p » (« pas ») struck through, with a short word above it, then « 2 inv. sur $X$. ». The short word is « si » or an abbreviation « m̄ » (« même »); the second transcription reads « m̄ si » or « si ». With « même si » or « si » the parenthesis would be false; read « N.B. pas si 2 inv. » it would be true, but that needs the visible stroke through « pas » to be discounted. Our batch header records a human facsimile check of « même » as his insertion on this line; which of the two places (above « pas » in the main sentence, or in the parenthesis) is not recorded, and is not decided here. Not called false.

**84.83 (p. 54).** $(L, \delta, T_0) \wedge (L', \delta', T'_0) = (LL', \delta\delta', T_0T'_0)$; $\mathrm{Revquad}(X)$ is a commutative monoidal category extending the product of $\mathbb{Z}/2$-torsors.
**Lean:** `disc_mul`, `prod_comm`, `prod_assoc`, `prod_unit`. Status: *partial*. The formulas, in the $\chi$-formalism ($\chi = 2$); the monoidal category of covers on a scheme is not built.

**84.84 (p. 54).** $\mathrm{Revquad}^!$: $T_0 = 0$ $\Leftrightarrow$ the trace on $X'_0/X_0$ vanishes $\Leftrightarrow$ $N$ additive $\Leftrightarrow$ $\varphi_N = 0$.
**Lean:** none. Status: *not formalised*. Checked by hand ($\varphi_N(x, y) = \mathrm{Tr}\,x\,\mathrm{Tr}\,y - \mathrm{Tr}(xy)$).

**84.85 (p. 55).** The mixed monoidal category of $(n, \mathfrak{X})$; $\overset{!}{\wedge}$ with $\tfrac14\delta\delta'$ intrinsic ($4\Delta\Delta'$ unchanged by $\Delta \mapsto \Delta + h$, $4h = 0$) (2 regular).
**Lean:** none. Status: *not formalised*. The invariance is a two-line check; « exercice catégorique universel » (without 2 regular) is announced.

**84.86 (p. 56).** $f(u) = u^2 + Tu : L \to L^{\otimes 2}$ is étale iff $T$ is invertible; $x'' = x' + T$ (char. 2).
**Lean:** none. Status: *not formalised*.

**84.87 — N.B. (p. 56).** $f$ is faithfully flat, with kernel $G_T$ finite quadratic, étale iff $T$ invertible (char. 2).
**Lean:** none. Status: *not formalised*.

**84.88 (pp. 56–57).** $X'/X$ is a torsor under $G_T$ (char. 2).
**Lean:** `root_add_iff_char2`. Status: *partial*. With $L = \mathcal{O}$: the roots of $x^2 + Tx + N$ differ by the kernel of $f_T$; the group scheme is not built.

**84.89 — Th. (p. 57).** Char. 2: quadratic covers $\simeq$ $(L, P_1, T, \alpha)$, $X'_\Sigma = f_{T,P_1}^{-1}(V(\alpha))$ « c'est lui ! » (char. 2).
**Lean:** none. Status: *not formalised*. No torsors under finite group schemes in Mathlib.

**84.90 (p. 57).** $G_T \times G_{T'} \to G_{TT'}$ is a homomorphism and gives the contracted product of torsors (char. 2).
**Lean:** none. Status: *not formalised*.

**84.91 (p. 58).** Four equivalent fibred categories ①, ①′ (algebras), ② $(A, N, e)$ with $N(e) = 1$, ③ $(L, P, Q)$, ③′ (extension, $Q$).
**Lean:** none. Status: *not formalised*. « Trois » corrected to « Quatre » by him.

**84.92 — box (p. 59).** $T = 2e - b$, $N = e^2 + c - be$, $\psi(T) = 2$, $\varepsilon(N) = 1$; independent of the splitting.
**Lean:** none. Status: *not formalised*. Checked by hand.

**84.93 (p. 60).** $L^{\otimes 2} \otimes \check E \simeq L \otimes E$; $N$ determines $T$ ($T(x) = \varphi_N(x, e)$).
**Lean:** none. Status: *not formalised*.

**84.94 — box (p. 61).** $4N - T^2 \in L^{\otimes 2}$ is necessary but not sufficient; $N = x_0^2 - bx_0 + c$ forces $T = 2x_0 - b$, $Q(x_0 + u) = u^2 + bu + c$, $\delta = b^2 - 4c$.
**Lean:** none. Status: *not formalised*. Checked by hand; « $\psi_2(N) = 1$ » doubtful.

**84.95 — box (p. 63).** $b = b_1b_2$ « sauf erreur »; $c = c_1\delta_2 + c_2\delta_1 + 4c_1c_1 = b_2^2c_1 + b_1^2c_2 - 4c_1c_2$.
**Lean:** `box63_slip`, `box63_corrected`, `c_two_forms`. Status: *corrected*. « $4c_1c_1$ » in both transcriptions; the computation above it and the right-hand side give $4c_1c_2$. A slip of the pen.

**84.96 — box (p. 63).** « Je devine »: $(x_1 + u_1) \wedge (x_2 + u_2) = x_1 \wedge x_2 + (u_1b_2 + u_2b_1 + 2u_1u_2)$.
**Lean:** `identity_page64`, `root_of_roots`, `star_add`. Status: *proved*. His guess, confirmed p. 64 (it maps $X_1 \times X_2$ into $X$) and pp. 71–74 ($\chi = 2$, his sign convention for $b$).

**84.97 — box (p. 64).** $Q(u_1 * u_2) = b_2^2Q_1 + b_1^2Q_2 + 4[Q_1Q_2 - c_1Q_2 - c_2Q_1]$.
**Lean:** `identity_page64`, `root_of_roots`. Status: *proved*. Finding `84-product-quadratic-algebras-formula`.

**84.98 — box (p. 65).** $Q(x_1 * x_2) = Q_1(x_1)\delta_2 + Q_2(x_2)\delta_1 + 4Q_1(x_1)Q_2(x_2)$.
**Lean:** `identity_page64`, `star_add`, `c_two_forms`, `box63_corrected`. Status: *proved*. For arbitrary $x_i = x_i^0 + u_i$: `star_add` and `identity_page64`, since $b_2^2Q_1 + b_1^2Q_2 + 4(Q_1Q_2 - c_1Q_2 - c_2Q_1) = Q_1\delta_2 + Q_2\delta_1 + 4Q_1Q_2$ (by hand). `c_two_forms`, `box63_corrected`: the constant terms.

**84.99 — Digression affine (pp. 65–67).** For an extension $0 \to M \to E \to \mathcal{O} \to 0$: $T$ with $\psi(T) = \chi$ $\leftrightarrow$ $\psi'$ $\leftrightarrow$ a $\chi$-retraction $\pi$ ($\pi i = \chi$), $\pi(x) = \chi x - \psi(x)T$.
**Lean:** `chiSplitting_eq`, `splittingOf`. Status: *partial*. In Lean for split extensions (every extension of $\mathcal{O}$ splits over an affine base, `splittingOf`).

**84.100 (pp. 67–70).** $E_1 *_0 E_2 = L_1 \otimes E_2 + E_1 \otimes L_2$; $\mu$ compatible; $E_1 \wedge E_2$ the pushout, $\chi$-trivialised by $\sigma = \chi\,\mathrm{id}$.
**Lean:** `isPushout`, `prodA`. Status: *proved*. Finding `84-chi-trivialised-extension-product`.

**84.101 — box (pp. 70–71).** If $\chi$ is regular on $L_1 \otimes L_2$, $T = \tfrac1\chi T_1 * T_2$, i.e. $\chi T = T_1 * T_2$ ($\chi$ regular).
**Lean:** `prodSplitting_b`. Status: *partial*. $\chi T = T_1 * T_2$ follows from $T = \chi(x_1 * x_2) - b_1 \otimes b_2$ (p. 74, by hand); not stated alone in Lean.

**84.102 — NB, box (p. 71).** $*$ maps $P_1 \times P_2$ to $P$; $(x_1 + u_1) * (x_2 + u_2) = x_1 * x_2 + (-u_1 \otimes b_2 - b_1 \otimes u_2 + \chi u_1 \otimes u_2)$.
**Lean:** `psiA_star`, `star_add`. Status: *proved*. His $b_i$ here is $-\pi_i(x_i)$ ($T_i = \chi x_i + b_i$); p. 72 changes the sign convention.

**84.103 — box, formulaire ①–⑤ (pp. 72–74).** Bilinearity; $\psi(x_1 * x_2) = \psi_1\psi_2$; ③; $\pi_E(x_1 * x_2) = \pi_1(x_1) \otimes \pi_2(x_2)$; $b_{T, x_1 * x_2} = b_{T_1,x_1} \otimes b_{T_2,x_2}$; $T = \chi(x_1 * x_2) - b_1 \otimes b_2$; $\chi T = T_1 * T_2$.
**Lean:** `star_add`, `psiA_star`, `piA_star`, `prodSplitting_b`, `star_ι_left`, `star_ι_right`. Status: *proved*.

**84.104 (pp. 75–76).** $(P_1 * P_2, *)$ is universal for bi-affine maps $(f, \alpha)$, also with $\chi$-trivialisations.
**Lean:** `biaffine_universal`, `biaffine_of_linear`. Status: *proved*. P. 75 writes $\alpha(x_1, x_2)$ for $f(x_1, x_2)$ (reading). `biaffine_universal` takes splittings $s_1$, $s_2$; on an affine base they exist when the extension is exact (`splittingOf`).

**84.105 (pp. 76–77).** Morphisms of $\chi$-trivialised torsors; in extension terms the condition is $f(T) = T'$.
**Lean:** `iso_iff`, `isIso_of`. Status: *proved*.

**84.106 — Cas scindé (p. 77).** A splitting $x_0$ gives $b = \pi(x_0) = \chi x_0 - T$, $T = (-b, \chi)$, $\pi(\lambda x_0 + u) = \lambda b + \chi u$.
**Lean:** `chiSplitting_eq`. Status: *proved*.

**84.107 (p. 78).** $P_1 * P_2$ is split by $x_1 * x_2$ with $b = b_1 \otimes b_2$ « il n'y a pas plus simple ».
**Lean:** `prodSplitting_b`, `splitEquiv`. Status: *proved*.

**84.108 — 1)–2) (p. 78).** The commutativity and associativity isomorphisms are characterised by $x_1 * x_2 \mapsto x_2 * x_1$, … « tautologique ».
**Lean:** `prod_comm`, `prod_assoc`, `braiding`. Status: *proved*. In coordinates: `prod_comm`, `prod_assoc`, `braiding` live on `ChiExt` (data $b$), transported to `Amal` through the splittings.

**84.109 — 3) unité (p. 79).** Unitary splitting ($\{b\}$ a basis): $P_0 = \mathcal{O}$, $\pi(u, \lambda) = \lambda + \chi u$, $T = (-1, \chi)$; $P_0 * P_1 \simeq P_1$.
**Lean:** `prod_unit`. Status: *proved*.

**84.110 — NB (margin) (p. 79).** $(E, \psi, T)$ is invertible for $*$ iff $L$ is invertible and $T_0$ generates $L_0$ on $V(\chi)$.
**Lean:** `invertible_iff_generates`, `invertible_iff_span`, `invertible_iff`, `span_eq_top_iff_isUnit`. Status: *proved*. « $T = 2\chi x - b$ » for $\chi x_0 - b$ (reading).

**84.111 (p. 80).** $\chi = 2$: $\sigma_E(x) = T\psi(x) - x$ is an involution, $-\mathrm{id}$ on $L$, $\mathrm{id}$ on $\mathcal{O}$; if 2 is invertible, $E = L \oplus E^\sigma$, $T = (0, 2)$, $\pi(u, \lambda) = (2u, 0)$.
**Lean:** none. Status: *not formalised*. Immediate.

**84.112 (p. 81).** « la théorie est triviale pour 2 inversible »: the $b$ vanish and $*$ is $\otimes$ (2 invertible).
**Lean:** none. Status: *not formalised*.

**84.113 — Formules (p. 81).** $\overline{x_1 * x_2} = \bar x_1 * x_2 = x_1 * \bar x_2$, $\bar x_1 * \bar x_2 = x_1 * x_2$.
**Lean:** none. Status: *not formalised*. His check for $x_i \in P_i$; not in Lean.

**84.114 — a), (a′) (pp. 82–83).** $E_1 \otimes E_2 \to E_1 * E_2$ surjective $\Leftrightarrow$ at each point of $X_0$, $T_{1,0}$ or $T_{2,0}$ generates; $\mathrm{Im}\,\pi_i = \mathcal{O}b_i + 2L_i$; in bases $(b_1, b_2, \chi) = \mathcal{O}$.
**Lean:** `starV_surjective_iff`, `starV_surjective_iff_piS`, `cokerEquiv`, `range_pi`, `genFibre_iff_sup`, `starMap_surjective_iff`, `coinvariants_bijective_iff`, `span_eq_top_iff`. Status: *proved*. Any rank (#404): for $L_1$, $L_2$ of finite type (the page: of finite presentation), a) $\Leftrightarrow$ $L_1 \otimes E_2 \oplus E_1 \otimes L_2 \to L_1 \otimes L_2$ onto (`starV_surjective_iff_piS`), with cokernel $\mathrm{Coker}\,\pi_1 \otimes \mathrm{Coker}\,\pi_2$ (`cokerEquiv`), $\Leftrightarrow$ (a′) (`starV_surjective_iff`, at the closed points of $V(2)$); $\mathrm{Im}\,\pi_i = \mathcal{O}b_i + 2L_i$ (`range_pi`). Affine base. In coordinates, $L_i = \mathcal{O}$: `starMap_surjective_iff` (#344).

**84.115 (p. 83).** If $\chi$ (= 2) is invertible, a) and b) hold; $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \simeq (L_1 \otimes L_2) \oplus \mathcal{O}$.
**Lean:** `coinvariants_bijective_iff`. Status: *proved*.

**84.116 (pp. 83–84).** B) follows from a) (finite presentation, char. 2); NB: if $T_1 = T_2 = 0$ the image is $0$ and the kernel $E_1 *_0 E_2$ has rank 3.
**Lean:** `coinvToStar_injective`, `coinvToStar_bijective_iff`, `prop85_rank_zero`, `starMap_surjective_iff`, `coinvariants_bijective_iff`, `nb84`. Status: *corrected*. The page says it « pour $L_1$, $L_2$ de présentation finie, p.ex. Modules inversibles », and proves it (p. 84) for $T_1$ « inversible ». As said it fails for $L_1 = 0$ (`prop85_rank_zero`: * is onto, its kernel is not $\mathrm{Im}(\sigma_1 \otimes \sigma_2 - \mathrm{id})$). It holds for $L_i$ projective of finite type and of rank $\geq 1$ at each point (`coinvToStar_injective`, #404), so for invertible Modules, over any affine base, without reducing to characteristic 2. The NB (#402, `nb84`): in characteristic 2 with $b_1 = b_2 = 0$, $\sigma_1 \otimes \sigma_2 = \mathrm{id}$, the image is $0$ and the kernel is the vectors with no $x_1 \otimes x_2$ component (rank 3). Was *proved*, then *partial*.

**84.117 — Proposition (p. 85).** $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \xrightarrow{\sim} E_1 * E_2$ iff $T_{1,0}$ or $T_{2,0}$ generates at every point of $X_0$, i.e. $2\mathcal{O} + b_1L_1^\vee + b_2L_2^\vee = \mathcal{O}$ ($L_i$ locally free of finite type).
**Lean:** `coinvToStar_bijective_iff`, `genFibre_iff_sup`, `prop85_rank_zero`, `coinvariants_bijective_iff`. Status: *corrected*. Proved (#404) for $L_i$ projective of finite type and of rank $\geq 1$ at each point, any rank, no splitting chosen, affine base (`coinvToStar_bijective_iff`). The page, « loc. libres de type fini » (facsimile viewed), does not exclude rank 0, where it fails: over $\mathbb{F}_2$, $L_1 = 0$, $L_2 = \mathbb{F}_2$, $T_i = 0$ (`prop85_rank_zero`); his proof supposes $L_1$ invertible. The parenthesis, $L_i$ invertible: `genFibre_iff_sup`. In coordinates, $L_i = \mathcal{O}$: `coinvariants_bijective_iff` (finding `84-product-coinvariants-one-etale`). Was *proved*, then *partial*.

**84.118 — Corollaire (p. 86).** The same condition iff $\mathrm{Hom}(E_1 * E_2, M) \simeq \mathrm{Hom}(E_1 \otimes E_2, M)^{\sigma}$ for all $M$; then $\mathcal{A} \simeq (\mathcal{A}_1 \otimes \mathcal{A}_2)^\sigma$, and conversely if this holds after every base change.
**Lean:** `coinvToStar_bijective_iff_hom`, `dualIso_iff_algebra`, `dualIso_baseChange_iff`, `dualIso_of_bijective`, `prop85_rank_zero`, `invariants_of_span_eq_top`, `invariants_universally_iff`, `invariants_not_iff`. Status: *corrected*. #404: $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \simeq E_1 * E_2$ iff $\mathrm{Hom}(E_1 * E_2, M) \simeq \mathrm{Hom}(E_1 \otimes E_2, M)^\sigma$ for every $M$ (`coinvToStar_bijective_iff_hom`, any $L_i$), so with 84.117 the condition is necessary and sufficient, under the same correction (rank $\geq 1$). $\mathcal{A} \simeq (\mathcal{A}_1 \otimes \mathcal{A}_2)^\sigma$ (`dualIso_iff_algebra`), and the converse after every base change (`dualIso_baseChange_iff`). « après changement de base » is needed: $\mathbb{Z}[X]$, $b_1 = X$, $b_2 = 0$ (`invariants_not_iff`). In coordinates: `invariants_of_span_eq_top`, `invariants_universally_iff`. Was *proved*, then *partial*.

**84.119 (pp. 86–87).** Over $X_0$, a $\chi$-trivialisation is a section $T$ of $L$; $*$ factors through $E_1 \overset{\leftrightarrows}{\otimes} E_2 = E(P_1 \times P_2)$ via $(u_1, u_2) \mapsto u_1 \otimes b_2 + b_1 \otimes u_2$ ($\chi = 0$).
**Lean:** none. Status: *not formalised*.

**84.120 — Th. (pp. 88–89).** There is a unique admissible $Q$ on $E_1 * E_2$ with $Q(x_1 * x_2) = Q_1(x_1)\delta_2 + Q_2(x_2)\delta_1 + 4Q_1(x_1)Q_2(x_2)$; in splittings $c = c_1\delta_2 + c_2\delta_1 + 4c_1c_2$.
**Lean:** `root_of_roots`, `tensor_root`, `c_two_forms`. Status: *partial*. The local formulas are in Lean; uniqueness and gluing are not.

**84.121 — box (p. 90).** $c = c_1b_2^2 + c_2b_1^2 - 4c_1c_2$, $b = b_1b_2$.
**Lean:** `c_two_forms`. Status: *proved*.

**84.122 — Corollaire (p. 90).** $\delta = \delta_1\delta_2$.
**Lean:** `disc_mul`. Status: *proved*. `disc_mul` is tagged « 84, 90 » since #344 (was « 84, 89 »).

**84.123 — programme (p. 91).** Definition of $X_1 \wedge X_2$ and of $X_1 \times X_2 \to X_1 \wedge X_2$; constraints; $X_1 \wedge X_2$ for $X_1$ étale is $X_2$ twisted by the torsor $X_1$.
**Lean:** none. Status: *not formalised*. Announced, not carried out.

**84.124 (p. 91).** $X_1 \wedge X_2$ is étale iff $X_1$ and $X_2$ are.
**Lean:** `disc_prod_isUnit_iff`. Status: *proved*. Facsimile viewed: « ssi $X_1$ et $X_2$ le sont », as the second transcription reads; ours « ssi $X_1 \star X_2$ l'est » is to revise. That « étale » means « $\delta$ a unit » is used, not proved (standard).

**84.125 (p. 91).** $X_1 \times X_2 \to X_1 \wedge X_2$ is faithfully flat, « sauf … ».
**Lean:** `prodMap_not_injective`. Status: *reading to check*. The line ends « sauf » (facsimile; ours \ill), continued on p. 92, which is struck. The exception of p. 171 ($\mathrm{char}\ 2$, $b_1 = b_2 = 0$: $A \to A_1 \otimes A_2$ not injective) is one.

**84.126 — box (p. 93).** $b = 2x_0 - T$, $\langle u, b\rangle = -\mathrm{Tr}(u)$; $N = x_0^2 - bx_0 + c$; minimal equation of $u \in L^\vee$.
**Lean:** none. Status: *not formalised*. The minimal equation lacks a $u$: $u^2 + \langle u, b\rangle u + c(u) = 0$ (reading).

**84.127 (p. 94).** $x = x_0 + v$ is an algebra map $\mathcal{A} \to \mathcal{O}$ iff $v^2 + bv + c = 0$.
**Lean:** none in GAP; in Mathlib: AdjoinRoot.liftHom. Status: *proved*. The universal property of $\mathcal{O}[u]/(p)$.

**84.128 (pp. 94–95).** $f_x(y) = \Psi(x)y - \Psi(y)x$ ($\lambda = 1$).
**Lean:** none. Status: *not formalised*. Checked by hand.

**84.129 (pp. 95–97).** $g : E \to \mathcal{A} \otimes L$ is an isomorphism of extensions with $-\mathrm{id}$ on $L$ « attention au signe »; through it $N$ and $Q$ correspond.
**Lean:** none. Status: *not formalised*.

**84.130 — box (p. 97).** $Q_N(\varphi_N(x)) = -N(x)\delta_N$, checkable on the generic rank-2 form.
**Lean:** `phiN_coords`. Status: *proved*.

**84.131 (p. 98).** $i : E \to E_1 \otimes E_2$, a transpose of $*$, with $\alpha \circ \mathrm{inj} = 2\beta$; $\xi \mapsto \xi + \bar\xi$ ($\chi = 2$).
**Lean:** none. Status: *not formalised*. The lower half is struck.

**84.132 (pp. 99–100).** $\tau_{\mathcal{A}} : \mathcal{A}_1 \otimes \mathcal{A}_2 \to \mathcal{A}$; $i_{\mathcal{A}}$ is the transpose of $\tau_E$; $\mathcal{A}$ is the extension pushed out by the trace $\mathcal{A}_1 \oplus_{\mathcal{O}} \mathcal{A}_2 \to \mathcal{O}$.
**Lean:** none. Status: *not formalised*.

**84.133 — NB (p. 101).** If at every point of $X_0$ one of $E_1$, $E_2$ is étale, $A \to A_1 \otimes A_2$ is universally injective with image $(A_1 \otimes A_2)^{\sigma_1 \otimes \sigma_2}$.
**Lean:** `invariants_of_span_eq_top`, `invariants_universally_iff`. Status: *proved*. In coordinates. « Universally »: the hypothesis $2R + b_1R + b_2R = R$ is stable under base change, so the lemma applies over every $R$-algebra; universal injectivity for every module is not stated.

**84.134 (p. 102).** $U_1 * U_2 = \mathcal{U} + b_1b_2$, the image of $\mathcal{U}$ being $2U_1U_2 + b_1U_2 + b_2U_1$; $N_A(x_1 \otimes x_2) = N_1(x_1)N_2(x_2)$, $N(U_1 \otimes U_2) = c_1c_2$.
**Lean:** `tensor_root`, `root_of_roots`. Status: *partial*. The image of $\mathcal{U}$ is a root (Lean); the relative norm is not built.

**84.135 (p. 103).** $A \simeq \mathcal{O}[\mathcal{U}]/(\mathcal{U}^2 + b\mathcal{U} + c)$, $b = b_1b_2$, $c = b_1^2c_2 + b_2^2c_1 - 4c_1c_2$, $A \to A_1 \otimes A_2$, $\mathcal{U} \mapsto 2U_1U_2 + b_1U_2 + b_2U_1$; $x_1 * e_2 = \mathrm{Tr}_1(x_1)$.
**Lean:** `productToTensor`, `prodMap`, `tensor_root`. Status: *proved*. « $x_1 * e_2 = \mathrm{Tr}_1(x_1)$ » is not in Lean.

**84.136 — Prop. 1) (p. 104).** $\mathrm{Tr}_{A_1 \otimes A_2/A}$, with $i(\mathrm{Tr}\,\xi) = \xi + \bar\xi$; margin $\mathrm{Tr}(i(\eta)) = 2\eta$.
**Lean:** `relTrace`, `relTrace_spec`, `relTrace_unique`, `relTrace_prodMap`, `relTrace_prodMap_mul`, `relTrace_barT`, `relTrace_sig1`, `relTrace_sig2`. Status: *partial*. In coordinates (#364, #396, #397): $A_i$ free on $(1, U_i)$ over a nonzero ring, $\mathrm{Tr}$ given on the basis ($1 \otimes 1 \mapsto 2$, $U_1 \otimes 1 \mapsto -b_1$, $1 \otimes U_2 \mapsto -b_2$, $U_1 \otimes U_2 \mapsto \mathcal{U} + b_1b_2$); $i(\mathrm{Tr}\,\xi) = \xi + \bar\xi$ with $\bar\xi = (\sigma_1 \otimes \sigma_2)(\xi)$, unique when $i$ is injective, and the margin $\mathrm{Tr}(i(\eta)) = 2\eta$. $A$-linearity $\mathrm{Tr}(i(\eta)\xi) = \eta\,\mathrm{Tr}(\xi)$ and, from the margin, $\mathrm{Tr}(\bar\xi) = \mathrm{Tr}(\xi)$ (#396). The rest of the NB, read on the facsimile (#397): $\mathrm{Tr}((\sigma_1 \otimes \mathrm{id})\xi) = \overline{\mathrm{Tr}(\xi)}$ (`relTrace_sig1`; our transcription had $\mathrm{Tr}(\bar\xi)$ on the right until its revision of 23 December, see review/transcriptions.md) and the partly illegible first formula, $\mathrm{Tr}((\mathrm{id} \otimes \sigma_2)\xi) = \overline{\mathrm{Tr}(\xi)}$ (`relTrace_sig2`). Not formalised: his construction from the extension, $A_i$ only locally free.

**84.137 — Prop. 2) (pp. 104–105).** A unique quadratic $N_{A_1 \otimes A_2/A}$ with a) $N(x_1 \otimes x_2) = N_1N_2$, b) $\varphi_N(\xi, \eta) = \mathrm{Tr}(\xi\bar\eta)$; $i(N\xi) = \xi\bar\xi$, $N(\sigma_1 \otimes \mathrm{id}\,\xi) = \overline{N(\xi)}$, $N(\bar\xi) = N(\xi)$; margin $N(i(\eta)) = \eta^2$.
**Lean:** `relNorm`, `relNorm_tmul`, `polar_relNorm`, `relNorm_unique`, `prodMap_relNorm`, `relNorm_sig1`, `relNorm_sig2`, `relNorm_barT`, `relNorm_prodMap`. Status: *partial*. In coordinates (#396), $A_i$ free on $(1, U_i)$ over a nonzero ring: `relNorm` is written in coordinates, $N(\xi) = p^2 - b_1pq + c_1q^2 + c_2(r^2 - b_1rs + c_1s^2) - b_2(pr - b_1ps + c_1qs) + (ps - qr)\,\mathcal{U}$ for $\xi = p + qU_1 + rU_2 + sU_1U_2$, and a) (with $N_{A_i}$ the norm of $A_i$ over $\mathcal{O}$), b), the uniqueness, $i(N\xi) = \xi\bar\xi$, $N(\sigma_1 \otimes \mathrm{id}\,\xi) = N(\mathrm{id} \otimes \sigma_2\,\xi) = \overline{N(\xi)}$, $N(\bar\xi) = N(\xi)$ and the margin $N(i(\eta)) = \eta^2$ are proved. The page defines $N$ by a) and b) (« défini universellement »); over a ring where $i$ is not injective (p. 171) the uniqueness is that definition. Not formalised: $A_i$ only locally free.

**84.138 (pp. 105–106).** $N_{A/\mathcal{O}}(N_{A_1 \otimes A_2/A}(\xi)) = N_{A_1 \otimes A_2/\mathcal{O}}(\xi)$ and the trace formula; proof by $\xi_0\xi_1\xi_2\xi_3$.
**Lean:** `norms_page114`, `norm_relNorm`, `trace_relTrace`. Status: *partial*. In coordinates (#396), $A_i$ free: both formulas, $N_{A/\mathcal{O}} \circ N_{A_1 \otimes A_2/A} = N_{A_1 \otimes A_2/\mathcal{O}}$ (`norm_relNorm`, by a $4 \times 4$ determinant) and $\mathrm{Tr}_{A/\mathcal{O}} \circ \mathrm{Tr}_{A_1 \otimes A_2/A} = \mathrm{Tr}_{A_1 \otimes A_2/\mathcal{O}}$ (`trace_relTrace`). His route is not followed: the product identity of his proof is `norms_page114`'s, and $N_{A_1 \otimes A_2/\mathcal{O}} = \xi_0\xi_1\xi_2\xi_3$ is not proved. Not formalised: $A_i$ only locally free.

**84.139 — quasi-quadratique (pp. 106–109).** Axioms (1)–(6); $\sigma^2 = \mathrm{id}$; (2) $\Leftrightarrow$ $2xy = \tau(xy) - \tau(x)\tau(y) + \tau(y)x + \tau(x)y$; $n(\bar x) = n(x)$; $\alpha(\varphi_n(y, z)) = \tau(y\bar z)$.
**Lean:** `conj_mul_iff`. Status: *partial*. The equivalence (2) is in Lean; the rest is checked by hand.

**84.140 — 3°–5° (pp. 108–109).** Additivity $n(y + z) = n(y) + n(z) + t(y\bar z)$ wanted without $\alpha$ injective; (4) implies $t(1) = 2$; (5) implies 3°, 4° if $\alpha$ is injective.
**Lean:** none. Status: *not formalised*. A definition with its consequences; « On veut » for 3°.

**84.141 — (1), 2° (pp. 110–112).** Quasi-biquadratic data; $T_2(\alpha_1(x_1)) = t_1(x_1)$ implies $\sigma_2\alpha_1 = \alpha_1\bar{\ }$; $N_2(\alpha_1 x_1) = n_1(x_1)$ implies the norm square commutes; NB p. 113: the norm condition implies the trace one.
**Lean:** none. Status: *not formalised*. P. 112 « $t_1(x_1)x_2^2$ » for $n_1(x_1)x_2^2$, « $k \to A_1$ » for $k \to A_2$ (reading).

**84.142 — (3) (p. 113).** $\sigma_1\sigma_2\sigma_3 = 1$ makes the $\sigma_i$ commute; equivalent to $2x = T_1 + T_2 + T_3 - t_2T_2(x)$; $t_1T_1 = t_2T_2 = t_3T_3$.
**Lean:** none. Status: *not formalised*. Group-theoretic part immediate.

**84.143 (p. 114).** $n_i(N_i(x)) = x_0x_1x_2x_3$ (equal if $k \to A$ injective) and $N_1(x)N_2(x)N_3(x) = x^2N_{A/k}(x)$.
**Lean:** `norms_page114`. Status: *proved*. $x_i = T_i(x)$ read $\sigma_i(x)$ (reading).

**84.144 (p. 115).** No action of $\mathbb{F}_2^3$ on $A$ in general; the even subgroup $\Gamma$ acts.
**Lean:** none. Status: *not formalised*.

**84.145 (p. 116).** $B \to (A_1 \otimes A_2 \otimes A_3)^\Gamma$, an isomorphism away from the points of char. 2 where two $A_i$ are not étale.
**Lean:** none. Status: *not formalised*.

**84.146 (pp. 117–118).** $f(B) \subset A^\Gamma$; $A^\Gamma = k\cdot1_A$ not always (char. 2), always if 2 is invertible ($4x = T_{A/k}(x)$).
**Lean:** none. Status: *not formalised*. Checked by hand.

**84.147 — Proposition (p. 118).** $A_i$ étale, $k \to A$ injective, $\bigotimes A_i \to A$ onto: $\mathcal{X} \to X_i \times X_j$ isomorphisms, $\mathcal{X}$ finite étale; a twist of $J \subset I_1 \times I_2 \times I_3$.
**Lean:** none. Status: *not formalised*.

**84.148 — Inversement (p. 119).** In the twisted situation, $A$ is étale quadratic over each $A_i$, and $A^\Gamma = k\cdot1_A$.
**Lean:** none. Status: *not formalised*.

**84.149 — Lemme (pp. 119–120).** $\Gamma$ transitive on $J$, $\mathcal{X} \subset X_J$ closed, stable, b) $k \to \Gamma(X_J, \mathcal{O}) \simeq k^J$ injective $\Rightarrow$ $\mathcal{X} = X_J$.
**Lean:** `lemma119_literal_false`, `lemma119_corrected`. Status: *corrected*. b) as written (both transcriptions; facsimile p. 119) always holds and the empty subscheme refutes the Lemma. The slip recurs in the proof: p. 120 again writes the kernel of $k \to \Gamma(X_J, \mathcal{O}_{X_J}) \simeq k^J$; it is the argument ($\bigcap \mathfrak{J}_j$ as that kernel, $\mathfrak{J}_j = 0$) that needs the ring of $\mathcal{X}$, $k \to \prod k/\mathfrak{J}_j$. Corrected with that b).

**84.150 (p. 120).** A biquadratic structure on $\pi^{-1}(\varepsilon)$ without étaleness, generalising $X_1 \times X_2$.
**Lean:** none. Status: *not formalised*. Announced (« j'ai envie de vérifier »), not established.

**84.151 (p. 121).** $B = A_1 \otimes A_2 \otimes A_3 \rightleftarrows A_1 \otimes B_0$; the multiplication is neither finite locally free nor flat.
**Lean:** none. Status: *reading to check*. Scratch, several words unread.


### Pages 123–191: χ-split extensions in general (Part III)

**84.152 — ? (p. 123).** $\alpha\pi = \pi'\beta$ $\overset{?}{\Leftrightarrow}$ $\beta\varpi = \varpi'\gamma$.
**Lean:** none. Status: *conjecture*. His question, left unanswered on the page.

**84.153 — « commute ! » (p. 125).** $T_{-\gamma b'} \circ T_u = T_{-u} \circ T_{-\gamma b}$ with $b' = b + \chi u$; a canonical isomorphism $E_1 \vee E_2 \simeq E_1 \wedge E_2$, functorial ($\gamma\chi = 2$).
**Lean:** `push_pull_square`, `push_pull`. Status: *proved*. Lean's transvections go the other way: `transv w` is the page's $T_{-w}$, so the page's $T_{-\gamma b}$ is `transv (γ • b)`; both sides of the square are the transvection by $\gamma b + u$ in Lean's terms (docstrings, #344).

**84.154 — box (p. 127).** $\tilde b_i = -b_i$, $\tilde u = u$, $\tilde b = b_1b_2$; $v = -\gamma b$ if $\gamma\chi = 2$ ($\gamma\chi = 2$).
**Lean:** `push_pull`, `push_pull_unit_iff`. Status: *proved*. $\gamma\chi = 2$ is needed already for the unit objects. The page's $v = -\gamma b$ is Lean's `transv (γ • b)` (convention of 84.153).

**84.155 (p. 129).** $b_i = \pi_i - \chi p_i$, $b = b_1 \otimes b_2$; $\Theta_{p,p'} = T_{-u}$, $u = b_1 \otimes u_2 + u_1 \otimes b_2 + \chi u_1 \otimes u_2$.
**Lean:** `chiSplitting_eq`, `prod_change`, `iso_iff`. Status: *proved*.

**84.156 — 1°) (p. 131).** $u'' = u + u'$.
**Lean:** `uProd_cocycle`. Status: *proved*. Signs $b'_i = b_i \pm \chi u_i$ vary on the page, fixed as $+$; « $b''_2 = b_2 + \chi u'_2$ » for $b'_2 + \chi u'_2$ (errata).

**84.157 — « signe étrange » (p. 133).** $u_1 * u_2 = -\chi u_1 \otimes u_2$, due to the $-\mathrm{id}$ of $\Phi(x)(y) = -x\psi(y) + y\psi(x)$; the boxed $u'$.
**Lean:** none. Status: *reading to check*. A sign convention; p. 139 returns to $+\chi$.

**84.158 — box (p. 135).** $(f_1 * f_2)(x_1 * x_2) = \psi_1(f_1)\pi_1(x_1) \otimes f_2(x_2) + \ldots - \chi f_1(x_1) \otimes f_2(x_2)$; $(u_1 * u_2)(x_1 * x_2) = -\chi u_1(x_1) \otimes u_2(x_2)$ « signe étrange ! ».
**Lean:** none. Status: *reading to check*. « $f_1(x_2)$ » in the second term (transcription).

**84.159 — box (p. 137).** $f_1 * f_2 = \lambda_1\pi_1 \otimes f_2 + f_1 \otimes \lambda_2\pi_2 - \chi f_1 \otimes f_2$ on $E_1 \otimes E_2$, $\lambda_1\lambda_2$ on $L_1 \otimes L_2$; $\pi = \tfrac1\chi\pi_1 \otimes \pi_2$.
**Lean:** none. Status: *not formalised*. His check « OK » on $x_1 * u_2$.

**84.160 — box (p. 139).** $(f_1 * f_2)(x_1 * x_2) = \lambda_1 x_1 * f_2(x_2) + f_1(x_1) * \lambda_2 x_2 - \chi f_1(x_1) \otimes f_2(x_2)$; on $L_1 \otimes L_2$, $\lambda_1\lambda_2$.
**Lean:** none. Status: *reading to check*. The aside « $2 - \chi = 1$ » and a struck line; the restriction to $L_1 \otimes L_2$ is not certain.

**84.161 — box (p. 141).** $F_{11} = \chi\,\mathrm{id} - (\pi'_1 + \pi'_2) + \gamma\pi'_1 \otimes \pi'_2$, $\gamma\chi = 2$; for $\chi = 2$, $F_{11}(x) = x + \bar x$, $\pi_i(x_i) = x_i - \bar x_i$.
**Lean:** `isF11_F11`, `F11_bijective`, `IsExtHom.bijective`, `push_pull_unit_iff`, `F11_two`, `retractionEquiv`. Status: *proved*. General $\chi$, $\gamma$ with $\gamma\chi = 2$ (#401): $F_{11} = \chi\,\mathrm{id} - (\pi'_1 + \pi'_2) + \gamma\pi'_1 \otimes \pi'_2$ satisfies 1°) and 2°) of the page (`isF11_F11`), and the morphism of extensions $E_1 \vee E_2 \to E_1 \wedge E_2$ it defines is an isomorphism (`F11_bijective`), as is every such morphism (`IsExtHom.bijective`, « donc est un iso »), $\alpha_1$, $\alpha_2$ universally injective (p. 169, « univ. injectifs »). Affine base. For $\chi = 2$, $\gamma = 1$ (#364): $F_{11}(x_1 \otimes x_2) = x_1 \otimes x_2 + \bar x_1 \otimes \bar x_2$ (`F11_two`), and the NB (a $2$-retraction $\pi$ is the same as a $\sigma$ that is $-\mathrm{id}$ on $L$ and $+\mathrm{id}$ on $E/L$, `retractionEquiv`).

**84.162 — box (p. 147).** $\sigma_i = \mathrm{id} - \gamma\pi_i$; $\gamma\chi = 2$, $\beta = -1$, $\alpha = \chi$; the system $\lambda^2 + 1 = \chi$, $\lambda\mu = -1$, $\mu^2 = \gamma$.
**Lean:** `id_add_sigma_tensor`, `id_add_sigma_tensor_general`, `identity151`, `system147`. Status: *partial*. In Lean (#364): the expansion of $\mathrm{id} + \sigma_1 \otimes \sigma_2$ for $\sigma_i = \mathrm{id} - \gamma\pi_i$ (the box) and for $\sigma_i = \lambda + \mu\pi_i$, whose coefficients are the system; $\beta = -1$, $\alpha = \chi$ when $\gamma\chi = 2$; the system with $\gamma\chi = 2$ forces $\chi = 2$, $\gamma = 1$ (`system147`, ours). Not formalised: reading the system off the expansion (comparing coefficients).

**84.163 (p. 149).** $\bar{\bar x}_1 = x_1$; $x_1 \mapsto \bar x_1$ is $-\mathrm{id}$ on $L_1$, $+\mathrm{id}$ on $M_1$; $\pi(\pi - \chi) = 0$ ($\chi = 2$).
**Lean:** `retraction_comp`, `bar_bar`, `bar_of_mem`, `bar_sub_mem`. Status: *proved*. For a $\chi$-retraction $\pi : E \to L$ ($\pi|_L = \chi$, p. 66), over any ring (#364): $\pi(\pi - \chi) = 0$; for $\chi = 2$, $\bar x = x - \pi(x)$ is an involution, $-\mathrm{id}$ on $L$, $+\mathrm{id}$ on $E/L$.

**84.164 — « o.k. » (pp. 151–157).** $\beta = 1 - \gamma\chi$, $\alpha = -\chi(1 - \gamma\chi)$; $-\chi(1 - \gamma\chi) + 2(1 - \gamma\chi)\chi + \gamma\chi^2 = \chi$; $\gamma\chi = 2$; for $\chi = 2$ the operator is $x_1 \otimes x_2 + \bar x_1 \otimes \bar x_2$.
**Lean:** `ansatz_one_iff`, `ansatz_isF11_iff`, `ansatz_two`, `ansatz_two_test`, `identity151`, `F11_two`. Status: *proved*. The derivation of p. 157 (#401): among the operators $a\,\mathrm{id} + b_1\pi'_1 + b_2\pi'_2 + d\,\pi'_1 \otimes \pi'_2$, 1°) of p. 141 holds for every pair of $\chi$-split extensions iff $b_1 = b_2 = 1 - d\chi$, $a = -\chi(1 - d\chi)$ (`ansatz_one_iff`), and 1°) and 2°) iff moreover $d\chi = 2$, so $a = \chi$, $b_i = -1$ (`ansatz_isF11_iff`). The page drops the module elements from the identity on $L_1 \otimes E_2$; in Lean the coefficients are read off a test pair with $\pi$ onto, so the necessity is for all pairs at once, not for one given pair. Also (#364) the identity « o.k.! » and, for $\chi = 2$, the operator $x_1 \otimes x_2 + \bar x_1 \otimes \bar x_2$. P. 155 names the constant $\delta$.

**84.165 (p. 153).** The two known constraints on $F_{11}$ are compatible and leave one indeterminate, a map $M_1 \otimes M_2 \to L_1 \otimes L_2$ « c'est normal ».
**Lean:** `known_compatible`, `IsF11.indeterminacy`. Status: *proved*. #401: both conditions give $\nu F_{11}\mu = 0$ (`known_compatible`), and if one $F_{11}$ exists the others are the $F_{11} + (\alpha_1 \otimes \alpha_2)\,h\,(\psi_1 \otimes \psi_2)$ for a unique $h : M_1 \otimes M_2 \to L_1 \otimes L_2$ (`IsF11.indeterminacy`), $\alpha_1$, $\alpha_2$ universally injective (p. 169, « univ. injectifs »). One exists when $\gamma\chi = 2$ (84.161).

**84.166 (p. 159).** $E_1^\vee \wedge E_2^\vee \simeq (E_1 \wedge E_2)^\vee$ for $L'_i$ locally free of finite rank.
**Lean:** none. Status: *not formalised*.

**84.167 (p. 161).** $\pi' = \pi - (\chi - 1)x$: $\pi'|L = \mathrm{id}$, $-(\chi - 1)$ on $E/L$, iff $\pi|L = \chi$.
**Lean:** `retraction161`. Status: *proved*. #401: for an endomorphism $\pi$ of $E$ with image in $L$.

**84.168 — box (p. 163).** $\alpha + (\beta_1 + \beta_2)\chi + \gamma\chi^2 = \chi$; $\alpha + \beta_1\chi = 0$, $\beta_2 + \gamma\chi = 1$.
**Lean:** `ansatz_one`, `ansatz_one_iff`. Status: *proved*. #401: with $\beta_1$ the coefficient of $\pi'_1$, the two equations of the second box and their mirror images are what 1°) of p. 141 asks, sufficient for every pair (`ansatz_one`) and necessary for all pairs (`ansatz_one_iff`); the first box is their consequence $(\alpha + \beta_1\chi) + \chi(\beta_2 + \gamma\chi) = \chi$. The index of $\beta_1$, doubtful in the reading, is the one the computation gives.

**84.169 — boxes (p. 165).** To define $F$: $F_{22} = 0$, $F_{21} = \alpha_1 \otimes \alpha_2$, $F_{12} = \varphi_1 \otimes \psi_2$; the four composites are then zero.
**Lean:** `extHomEquiv`, `IsExtHom.isF11`, `nu_alpha`, `psi_jS`, `known_compatible`. Status: *proved*. #401: morphisms of extensions $E_1 \vee E_2 \to E_1 \wedge E_2$ (identity on $L_1 \otimes L_2$ and $M_1 \otimes M_2$) are the $F_{11}$ with 1°) and 2°) of p. 141 (`extHomEquiv`), with the three boxes (`IsExtHom.isF11`); the composites through $F_{12}$, $F_{21}$ vanish (`psi_jS`, `nu_alpha`). « $\varphi_1 \otimes \psi_2$ » for $\psi_1 \otimes \psi_2$, as the next diagram writes (errata).

**84.170 (pp. 167–169).** $E_1 \vee E_2$ (cocartesian) and $E_1 \wedge E_2$ (cartesian), and a canonical map of extensions, for $\chi$-trivialisations with $\alpha_i\pi_i + \varpi_i\psi_i = \chi$.
**Lean:** `veeExact`, `inclV_injective`, `wedgeExact`, `piS_eq_zero`, `isF11_F11`, `F11_bijective`, `push_pull_unit_iff`. Status: *partial*. #401: $E_1 \vee E_2$ (amalgamated sum) and $E_1 \wedge E_2$ (fibre product) for general extensions, their exact rows, $\alpha_1$, $\alpha_2$ universally injective (p. 169, « univ. injectifs »), and the canonical map, an isomorphism, when $\gamma\chi = 2$. Not formalised: the $\chi$-trivialisations of $E_1 \vee E_2$ and $E_1 \wedge E_2$, and that the map respects them.

**84.171 (p. 171).** $u = u_1 \star u_2 - b_1b_2 = 2u_1u_2 + b_2u_1 + b_1u_2$ solves $u^2 + bu + c = 0$; $\delta = \delta_1\delta_2$.
**Lean:** `tensor_root`, `prodMap`, `disc_mul`. Status: *proved*.

**84.172 — margin (p. 171).** $A \to A_1 \otimes A_2$ « injectif sauf si car. 2 et $b_1 = b_2 = 0$ ».
**Lean:** `prodMap_injective_iff_field`, `prodMap_injective_iff`, `prodMap_not_injective`. Status: *proved*. Over a field, both directions (#364): injective iff not ($2 = 0$ and $b_1 = b_2 = 0$); over any ring, injective iff no $\mu \neq 0$ is killed by $2$, $b_1$, $b_2$ (the image of $\lambda + \mu\mathcal{U}$ has coordinates $(\lambda, \mu b_2, \mu b_1, 2\mu)$); `prodMap_not_injective` is the exception over $\mathbb{F}_2$.

**84.173 — box (p. 173).** $\pi = \chi\,\mathrm{id} - f$; correspondences between $\varpi$, $\pi$, $f$; $E_1^\vee \wedge E_2^\vee \simeq (E_1 \wedge E_2)^\vee$ through $\Delta_i$.
**Lean:** none. Status: *not formalised*. The three equivalences are of doubtful reading.

**84.174 — box (p. 175).** $u_1 \star u_2 - b_1b_2 = u$; the image of $u$ in $\mathcal{A}_1 \otimes \mathcal{A}_2$ is $2u_1 \otimes u_2 + b_2u_1 + b_1u_2$.
**Lean:** `prodMap_U`, `tensor_root`. Status: *proved*.

**84.175 (p. 177).** Four compatibilities for the pairing; 1°–3° « OK », the fourth not written.
**Lean:** none. Status: *not formalised*. Announced.

**84.176 (p. 179).** The pairing $\mathcal{A} \times E \to \mathcal{O}$: $\langle f, x^\sigma\rangle = \langle f^\sigma, x\rangle$, values on the components.
**Lean:** none. Status: *not formalised*.

**84.177 (p. 185).** $(x_1 + u_1) * (x_2 + u_2) = x_1 * x_2 + (b_1u_2 + b_2u_1 + 2u_1u_2)$ ($\chi = 2$).
**Lean:** `star_add`. Status: *proved*. Agrees with p. 63's guess.

**84.178 (pp. 189–191).** $u_1 * u_2 = \lambda u + \mu$ with $\mathrm{Tr}$, $N$; $u_1 * u_2 = u_1 \otimes u_2 + (u_1 + b_1) \otimes (u_2 + b_2)$.
**Lean:** none. Status: *not formalised*. The computation stops; « $e_1 \otimes e_1$ » for $e_1 \otimes e_2$ (p. 189).

## 4. Status table

| No. | Page | Label | Content | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|---|
| 84.1 | 1 | — | $R_* = R_0 \sqcup R_1$ with $\wedge$ is a commutative, associative, unital monoid, given (A) $\beta(\alpha(x)u) = x\beta(u)$ and (B) $\alpha\beta(x) = x\eta$ |  | `wedge_assoc_iff`, `wedge_comm`, `wedge_one_left`, `parity_wedge`, `wedgeCommMonoid`, `concrete_A`, `concrete_B`, `concreteMonoid` | proved | Abstract (#364): for commutative monoids $R_0$, $R_1$, a homomorphism $\alpha$ and a map $\beta$, the law is commutative, unital, graded by $\mathbb{Z}/2$, and associative iff (A) and (B) (his check a)–d′); that (A) and (B) are also necessary is ours, from b′) and a′) at 1). Concrete $R_0$, $R_1$ with $L = \mathcal{O}$ (#402): the triples $(\mathcal{O}, \delta, T_0)$, $T_0^2 \equiv \delta$ (4), the pairs $(\mathcal{O}, \delta)$, and his check of (A) and (B) on them (« Vér. »). Not formalised: isomorphism classes with $L$ any invertible module. |
| 84.2 | 1 | — | $\beta\alpha(x) = x\zeta$, $\beta(x)\beta(y) = \zeta\beta(xy)$, $\zeta = (\mathcal{O}, 4, 0)$ | (A), (B) | `beta_alpha`, `beta_mul_beta`, `concrete_zeta` | proved | Abstract, from (A) and (B) (#364), by his chain $\beta(\alpha\beta(x)y) = \beta(\alpha(\zeta)xy) = \zeta\beta(xy)$; the chain under the box is reconstructed (transcription note). $\zeta = (\mathcal{O}, 4, 0)$ and the two formulas on the concrete monoids with $L = \mathcal{O}$: `concrete_zeta` (#402). |
| 84.3 | 1 | box (margin) | $w : R_* \to R_0$, $w_{2\nu}(x) = x\zeta^\nu$, $w_{2\nu+1}(x) = \beta(x)\zeta^\nu$, is a homomorphism |  | — | not formalised | The edge of the sheet is torn; $R_* = R \times_{\mathbb{Z}} \mathbb{Z}/2$ read as pairs $(n, x)$ (reading). |
| 84.4 | 1 | — | $\mathrm{Arf}(E) = (\bigotimes L_i, 2^\nu\prod\delta_i, 0)$, $c_1(E) = \mathrm{Arf}(E)\,\xi^{\nu''}$; « Arf plus fin que $c_1$ (si 2 inversible) » |  | — | reading to check | Exponents uncertain; the remark cannot hold as written when 2 is invertible (reading). |
| 84.5 | 2 | ? | $R_1 \to R_0$, $(L, \delta) \mapsto (L, 4\delta, 0)$, is not a monoid homomorphism |  | `oub_margin_int` | conjecture | His question; answered yes on p. 54: over $\mathbb{Z}$, $(\mathcal{O}, 16) \not\simeq (\mathcal{O}, 4)$. |
| 84.6 | 2 | — | table of the four products $(L, \delta)(L', \delta')$, … |  | — | reading to check | The « 2 » of $(LL', 2\delta\delta')$ is overwritten and doubtful; p. 1's definition gives $(LL', \delta\delta')$. |
| 84.7 | 3 | table | the seven quadratic and seven biquadratic subalgebras of $A_1 \otimes A_2 \otimes A_3$, the involutions fixing each, the inclusions; they correspond to the seven nonzero vectors (hyperplanes) of $\mathbb{F}_2^3$ | $u_i^2 + e_i = 0$ | — | not formalised | Bookkeeping, checked by hand: $\sigma^w$ fixes $u^v$ iff $v \cdot w = 0$ in $\mathbb{F}_2$. Text « droites » and margin « hyperplans » both stand. |
| 84.8 | 3 | — | $A_i \otimes A'_i \simeq A$, $B_0 \otimes B'_0 \simeq A$ « si les $e_i$ inv. i.e. les $A_i$ étales » |  | `B0_tensor_basis_iff`, `A1_tensor_basis`, `etale_iff_isUnit`, `etale_iff_isUnit_of_two`, `gloss3_char_two` | proved | In coordinates (#364): $A$ with the basis of the page and $u_i^2 + e_i = 0$; $B_0 \otimes B'_0 \to A$ is bijective iff $e_1e_2e_3$ is a unit (the « if » is the page's, the « only if » ours), $A_1 \otimes A'_1 \to A$ always ($i = 2, 3$ by renumbering). Stated as « the eight products of the two bases form a basis of $A$ ». The gloss « i.e. étales » (#408): $A_i$ is étale iff $2e_i$ is a unit, so the gloss holds where 2 is invertible, which the diagonal form $u_i^2 + e_i = 0$ presupposes, and fails in characteristic 2 (`gloss3_char_two`); see errata. Second transcription: $c_i$. |
| 84.9 | 3 | — | « $7 + 7 = 14$ situations biquadratiques » when the $A_i$ are étale |  | — | not formalised | Count of the table. |
| 84.10 | 5 | — | an automorphism $u \mapsto \bar u + \alpha$ preserving $N$ and $\mathrm{Tr}$ has $\alpha(\mathrm{Tr}\,\bar u + \alpha) = 0$, $2\alpha = 0$, so $\alpha = 0$ if 2 is invertible |  | `exists_root_iff`, `eq_conj_of_two_regular` | proved | Proved with « 2 a non-zero-divisor » in place of « 2 invertible ». The page's « $(\mathrm{Tr}\,\bar u = b)$ » has the sign slipped ($\mathrm{Tr}\,\bar u = -b$, as p. 34 has it); Lean's $\alpha(\alpha - b) = 0$ has the right sign, and the slip has no effect. |
| 84.11 | 5 | — | $N(v) = 1 \Rightarrow v = u\bar u^{-1}$ $(= u^2N(u)^{-1})$ |  | — | not formalised | Hilbert 90 for a quadratic algebra, without hypotheses on the page; scratch. True over a field (separable or not) and for $k \times k$; false for $k[\varepsilon]/(\varepsilon^2)$: if $\mathrm{char}\,k \ne 2$, $v = -1$ has norm 1 and $u\bar u^{-1} = -1$ forces $u \in k\varepsilon$; if $\mathrm{char}\,k = 2$, $v = 1 + \varepsilon$ (the conjugation is the identity). Checked by hand; not an error of his. |
| 84.12 | 5 | — | $N(u) = 0$, $N(\lambda + \mu u)$ invertible $\Rightarrow$ $\lambda$ invertible ($N = \lambda(\lambda - \mu b)$) |  | — | not formalised | Immediate. |
| 84.13 | 5 | diagram | $1 \to SW \to W^* \xrightarrow{N} G_m \to 1$, with $\mu_2 \to G_m \xrightarrow{2} G_m$ |  | — | not formalised | No group schemes of units of an algebra in Mathlib; the top row is partly struck. |
| 84.14 | 8 | 1.1 | $\underline{\mathrm{Quad}}(E) \simeq \underline{\mathrm{Sym}}^2(E^\vee)$ for $E$ locally free of finite type; in general only $\mathrm{Sym}^2(E^\vee) \to \mathrm{Quad}(E)$ |  | — | not formalised | The page writes $\underline{\mathrm{Hom}}(\Gamma^2 E, E)$ (the reading: $\mathcal{O}$). No sheaf version in Mathlib. |
| 84.15 | 8–9 | 1.1 | if $a \mapsto aQ$ is injective, $Q$, $Q'$ define the same similarity structure iff $Q' = aQ$ for a unique global unit $a$ |  | — | not formalised | Sheaf argument; not set up. |
| 84.16 | 9 | 1.2 | $P \mapsto \Delta_P$: similarity structures $\leftrightarrow$ locally monogenic submodules of $\mathrm{Quad}(E)$; faithful $\leftrightarrow$ invertible |  | — | not formalised | No locally ringed topos in Mathlib. |
| 84.17 | 9–10 | 1.3 | strictly faithful $\Leftrightarrow$ injective on each residual fibre; $\leftrightarrow$ rank-1 subbundles of $\mathbb{W}(\mathrm{Quad}\,E)$ |  | — | not formalised | P. 9 writes $\mathrm{Sym}^2(E)$ for $\mathrm{Sym}^2(E^\vee)$ (reading). |
| 84.18 | 10–11 | 1.4 | the canonical $Q_E : E \to \mathrm{Quad}(E)^\vee$, $Q(x) = (f \mapsto f(x))$, is quadratic; $Q_\Sigma = i^\vee \circ Q_E : E \to \Delta^\vee$ depends only on $\Sigma$ when faithful |  | — | not formalised | Not set up. |
| 84.19 | 11 | NB | with a basis $e$ of $\Delta$, $Q_\Sigma$ is an ordinary form, $f = i(e)$ |  | — | not formalised |  |
| 84.20 | 11 | 1.5 (margin) | a (strictly) faithful similarity structure is a pair $(\Delta, Q : E \to \Delta^\vee)$ with $Q(E)$ generating $\Delta^\vee$ |  | — | not formalised |  |
| 84.21 | 11–12 | 2.1 | $E \simeq \check E \otimes L$, $\mathrm{Quad}(E) \simeq \mathrm{Quad}(\check E) \otimes L^{-2}$, $\mathrm{can}_E$, $\mathrm{can}_{\check E}$ inverse; the classes of structures correspond | $E$ locally free of rank 2 | — | not formalised |  |
| 84.22 | 12–13 | 2.2 | $0 \to L \to E \otimes E \to \mathrm{Sym}^2 E \to 0$; $\mathrm{End}(E)/\mathcal{O} \simeq \mathrm{Sym}^2(E) \otimes L^\vee \simeq \mathrm{Quad}(E) \otimes L$, with $L \otimes L^\vee \mapsto \mathcal{O}\cdot 1_E$ |  | — | not formalised | With his conventions $\mathcal{O} \to \mathrm{End}(E)$ is $1 \mapsto -1_E$; as submodules nothing changes (reading). |
| 84.23 | 14 | — | similarity structures $\leftrightarrow$ $A \supset \mathcal{O}\cdot1_E$ with $A/\mathcal{O}$ locally monogenic; strictly faithful $\leftrightarrow$ rank-2 subbundles |  | — | not formalised |  |
| 84.24 | 14 | Lemme 1 | a), a′), b) equivalent; such an $A$ is a commutative finite subalgebra, $u^2 - \mathrm{Tr}(u)u + N(u) = 0$ |  | Mathlib `Matrix.aeval_self_charpoly` | partial | Cayley–Hamilton is in Mathlib; the equivalences of a)–b) on a topos are not formalised. |
| 84.25 | 15 | Lemme 2 | a)–d′) equivalent (strictly faithful $\Leftrightarrow$ $A$ a rank-2 subbundle $\Leftrightarrow$ $E$ invertible over $A$ $\Leftrightarrow$ …) |  | `lemma2_subbundle`, `lemma2_base`, `lemma2_local`, `lemma2_field`, `lemma2_field_end` | proved | Over any commutative ring (#408), $E = \mathcal{O}^2$ (the page's $E$ is locally free of rank 2 and the lemma is local), $A = \mathcal{O}\cdot 1 + \mathcal{O}u$: b′) $u(s)$ is nowhere a scalar $\Leftrightarrow$ b) $1, u(s)$ independent at every point $\Leftrightarrow$ a), b) $1, u$ is a basis of a direct factor of $\mathrm{End}(E)$ (`lemma2_subbundle`) $\Leftrightarrow$ c) $E$ locally free of rank 1 over $A$ $\Leftrightarrow$ c′) locally monogenous $\Leftrightarrow$ d) $\mathrm{End}(E)$ locally free of rank 2 over $A$ $\Leftrightarrow$ d′) locally generated by two elements (`lemma2_base`, « loc. » at the local ring of each point). Over a field: `lemma2_field`, `lemma2_field_end` (#364, #396). « Strictement fidèle » is a) in this form; similarity structures themselves are not in Lean. |
| 84.26 | 15–16 | Cor. 1 | $\Delta \simeq (A/\mathcal{O}) \otimes L^\vee$, $Q_\Sigma : E \to \Delta^\vee$ « $\simeq A/\mathcal{O} \otimes L^\vee$ » |  | — | not formalised | The parenthesis gives $\Delta$ again; $\Delta^\vee \simeq (A/\mathcal{O})^\vee \otimes L$ (errata, slip). |
| 84.27 | 16 | — | for $x \in E$: $x$ generates $E$ over $A$ $\Leftrightarrow$ basis $\Leftrightarrow$ $Q(x)$ a unit $\Leftrightarrow$ $x(s)$ is nowhere an eigenvector of $u(s)$ |  | `generates_iff_isUnit`, `bijective_iff_isUnit`, `isUnit_iff_forall_prime`, `Qu_ne_zero_iff`, `isUnit_iff_not_eigenvector`, `Qu_eq_det` | proved | In coordinates (#364): $E = \mathcal{O}^2$, $\Delta' = \mathcal{O}$, $Q = Q_u$ (every $Q$ is a $Q_u$, p. 17), $A = \mathcal{O}\cdot 1 + \mathcal{O}u$, over any ring: a) $\Leftrightarrow$ a′) $\Leftrightarrow$ b) $\Leftrightarrow$ b′) $\Leftrightarrow$ d), d) in the residue fields of $\mathrm{Spec}\,\mathcal{O}$. The page's $E$ is locally free of rank 2 and the conditions are local. In d) the zero vector counts as an eigenvector ($x(s) = 0$ gives $Q(x)(s) = 0$); the page does not mention it. |
| 84.28 | 17 | box | $Q_u(x) = u(x) \wedge x$ « il faut vérifier le signe »; $Q_u = 0 \Leftrightarrow u \in \mathcal{O}\cdot\mathrm{id}$; $Q_u(\lambda, \mu) = c\lambda^2 + (d - a)\lambda\mu - b\mu^2$; the $u_a$ | $E = \mathcal{O}^2$ | `Qu_eq_det`, `Qu_eq_zero_iff`, `Qu_eq_iff` | proved | In coordinates. His coordinates give $Q_u(x) = x \wedge u(x)$, the opposite of the box; he asks to check the sign. The sign before $b\mu^2$ is blotted; $-$ is what the $u_a$ need. |
| 84.29 | 18 | box | $\delta(u) = (\mathrm{Tr}\,u)^2 - 4N(u) = -\delta(Q_u)$ « attention au signe » |  | `disc_u_eq_neg` | proved | $\delta(Q)$ the determinant of the polar form. |
| 84.30 | 18 | — | $\delta(Q) \in \Gamma((\Delta' \otimes L^\vee)^{\otimes 2})$, a section of $\mathcal{O}$ when $\Delta' \simeq L$ |  | — | not formalised | An earlier line writes $L^{\otimes 2}$ (transcription note). |
| 84.31 | 19–20 | 2.4 | $A_Q$, the pullback of $0 \to \mathcal{O} \to \mathrm{End}(E) \to \mathrm{End}(E)/\mathcal{O} \to 0$ by $u_Q$, with $N_Q$, $N_Q(1_Q) = 1$, is a quadratic algebra; $u^!_Q$ an algebra map compatible with $\mathrm{Tr}$ and conjugation |  | — | not formalised | The step « rank-2 module, section $e$, form $N$ with $N(e) = 1$ $\Rightarrow$ unique quadratic algebra » (also p. 58) is not in Lean. |
| 84.32 | 21 | NB 1° | $(E, \Delta, Q) \mapsto A_Q \to \mathrm{End}(E)$ functorial, commutes with base change |  | — | not formalised |  |
| 84.33 | 21 | NB 2° | $A_Q \simeq A_{\lambda Q}$ for $\lambda$ a unit, compatibly with $E$; not for $\lambda = 0$ |  | `qalg_iso_iff_moves` | partial | In coordinates $A_{\lambda Q} = \mathcal{O}[u]/(u^2 - \lambda\beta u + \lambda^2\alpha\gamma) \simeq A_Q$ by $u \mapsto \lambda u$; the action on $E$ is not formalised. The instance $A_{\lambda Q} \simeq A_Q$ is one direction of `qalg_iso_iff_moves` ($\varepsilon = \lambda$, $t = 0$), an application, not a separate statement. |
| 84.34 | 21 | NB 3° | a) $A_Q \to \mathrm{End}(E)$ universally injective, b) $Q$ nonzero on every fibre, c) $\Delta \to \mathrm{Quad}(E)$ universally injective, d) $\Sigma_Q$ faithful: equivalent |  | — | not formalised | « fidèle » in d) read strictly faithful (reading). |
| 84.35 | 21–22 | 2.5 | $Q = 0$: $A_Q = \mathcal{O} \oplus \Lambda$ with $\Lambda^2 = 0$ (dual numbers), $u^!_Q(a, \lambda) = a$ |  | — | not formalised | The algebra's name is unread (transcription note). |
| 84.36 | 22 | 2.6 | in bases, $A_Q$ has basis $(1, u)$, $u^2 - \beta u + \alpha\gamma = 0$, $\mathrm{Tr}\,u = \beta$, $N u = \alpha\gamma$, image $u_Q = \begin{pmatrix}0 & -\gamma\\ \alpha & \beta\end{pmatrix}$ |  | `uQ_spec` | proved |  |
| 84.37 | 23 | 2.6 bis | the quadratic extension of $A_Q$ is the Arf invariant of $Q$; an Arf invariant for forms of any rank, even or odd |  | — | not formalised | Announced, never established in the folder. |
| 84.38 | 23–24 | § 3, Théorème récapitulatif | equivalences ① similarity structures $(E, \Delta)$, ①′ $(E, \Delta', Q)$, ② $(A, E)$ with $E$ invertible over $A$, ②′ $(X', \Lambda')$; ②′ $\to$ ①′ by $E = p_*\Lambda'$, $\Delta' = N_{X'/X}\Lambda'$, $Q$ the norm |  | — | not formalised | No norm of invertible modules along finite locally free morphisms in Mathlib (folder 98). |
| 84.39 | 25 | Cor. 1 | also $(A, P)$, $P$ a torsor under $W(A)^*$ (smooth, relative dimension 2), fpqc or Zariski alike |  | — | not formalised |  |
| 84.40 | 25 | — | $1 \to \mathcal{U}_A \to W(A)^* \xrightarrow{N} G_m \to 1$ exact |  | — | not formalised |  |
| 84.41 | 26 | Cor. 2 | $(E, Q)$ with $Q$ nowhere zero $\leftrightarrow$ $(A, \Pi)$, $\Pi$ a torsor under $\mathcal{U}_A$ (fpqc or étale; Zariski too coarse) |  | — | not formalised | Étale suffices only where $\mathcal{U}_A$ is smooth (reading). |
| 84.42 | 26–27 | NB | the quadratic cover is $\{Q = 0\} \subset \mathbb{P}^1(E)$; lines $D$ with $Q\vert D = 0$ $\leftrightarrow$ sections of $X'$ |  | — | not formalised | « OPS $E = A$, $Q$ la norme, c'est immédiat ». |
| 84.43 | 27–28 | § 4 | similarity structures depend only on the Azumaya algebra $M = \mathrm{End}(E)$ « de rang 4 sur $E$ »; they are the locally monogenic submodules of $M/\mathcal{O}1$ |  | — | not formalised | « sur $E$ » for « sur $\mathcal{O}$ » (reading). |
| 84.44 | 28 | — | the quadratic cover is $\check{\mathbb{P}}(A) \cap \{\mathrm{Nr} = 0\}$ in $\check{\mathbb{P}}(M)$ (« tautologique ») |  | — | not formalised | No reduced norm in Mathlib. |
| 84.45 | 28–29 | — | $\Lambda \otimes \sigma^*(\Lambda)^{-1}$ is invariant under $\Lambda \mapsto \Lambda \otimes p^*\Theta$; $N(\Lambda\sigma(\Lambda)^{-1}) \simeq \mathcal{O}$ |  | — | not formalised |  |
| 84.46 | 29–31 | — | the supposition $E \simeq \mathrm{End}(E)/A$ canonically is « erronée »; $\mathrm{End}(E)/A \simeq E^{\otimes_A 2} \otimes \check L \simeq \check E^{\otimes_A 2} \otimes L$ (box) |  | — | not formalised | His own refutation; the end of p. 29 is struck. The formula of p. 31 carries an overwrite (reading follows p. 30). |
| 84.47 | 32 | — | $M/M^\natural = \mathrm{Coker}\,\varphi_u$, $\varphi_u(\theta) = u\theta - \theta\bar u$ depends only on the image of $u$ in $A/\mathcal{O}$; « il faudrait » $N_{A/\mathcal{O}}(\Delta) \simeq \mathcal{O}$ |  | — | not formalised | The canonical isomorphism is announced, not established. |
| 84.48 | 32–33 | — | ${}^t\lambda_u = \lambda_{\bar u}$, ${}^t\varphi_u = \varphi_{\bar u} = -\varphi_u$; the dual of $\mathrm{Coker}\,\varphi_u$ is $\mathrm{Ker}\,\varphi_u$ |  | — | not formalised | Checked by hand for $2 \times 2$ matrices. |
| 84.49 | 33 | — | $B \cap M^*$ (elements normalising $A$ and inducing $\sigma$) is a pseudo-torsor under $\mathrm{Cent}_{M^*}(A) = A^*$; a torsor iff locally nonempty; « on sait » $\exists\,\theta$ with $\mathrm{int}(\theta)u = \bar u$ |  | — | not formalised | The sign of $\mathrm{Tr}\,u$ differs from p. 34 (transcription note). |
| 84.50 | 34, 38 | Dém. | an automorphism inducing $-\mathrm{id}$ on $A/\mathcal{O}$ is $u \mapsto \bar u + \alpha$ with $2\alpha = 0$, $\alpha(\alpha - b) = 0$; at a point of $X_0$ where $A$ is étale, $\alpha = 0$ unless $\theta$ is the identity nearby |  | `conj_root_iff`, `inducesNegId_iff`, `exists_root_iff`, `eq_conj_of_local` | proved | His proof (pp. 34, 38; leaves out of order, finding `84-leaves-35-38-reversed`) followed; the struck first attempt on p. 34 is replaced by the lines after it. |
| 84.51 | 35 | Prop. | if $A$ is étale at the points of $X_0$, $\sigma_D$ is the unique automorphism of $\Sigma$ inducing $\mathrm{id}_D$, $-\mathrm{id}$ on $E/D$, and not the identity near any point | $D$ non-isotropic | `eq_conj_of_local` | partial | Through his reduction $E = A$, $D = \mathcal{O}\cdot1$ (p. 36), it is the corrected Corollary; the reduction itself is not in Lean. The condition is partly inserted, partly struck. |
| 84.52 | 35 | Cor. | $A$ étale at every $x \in X_0$ $\Rightarrow$ the canonical involution is the only algebra automorphism inducing $-\mathrm{id}$ on $A/\mathcal{O}\cdot 1_A$ |  | `cor35_counterexample`, `eq_conj_of_local`, `eq_conj_of_two_regular` | corrected | False as written: over $\mathbb{F}_2$, $\mathbb{F}_2[U]/(U^2 + U)$ is étale and the identity also induces $-\mathrm{id} = \mathrm{id}$. Facsimile viewed: the Corollary ends at « $A/\underline{O}.1_A$ »; the second transcription adds « et qui ne soit l'identité au voisinage d'aucun point de $X_0$ », not on the sheet. Corrected with that clause (his Prop.). The correction is proved stalkwise: `eq_conj_of_local` over a local ring with $b$ a unit (étale at a closed point of residue characteristic 2), `eq_conj_of_two_regular` at the other points; that two endomorphisms equal at every stalk are equal is not restated in Lean. |
| 84.53 | 36 | — | $f : A \to E$, $u \mapsto ue$, respects the quadratic structures ($Q(ux) = N(u)Q(x)$, margin); $\sigma_e(x) = \varphi_Q(e, x)e - x$, $\mathrm{Tr}(u) = \varphi_N(u, 1)$, $\sigma_e(x) = 2(e.x)e - x$ | $Q(e) = 1$ | — | not formalised | Standard, checked by hand. |
| 84.54 | 37 | 4.2 | $\Pi = \{\theta \in SM^* : \theta$ normalises $A$, induces $\bar{\ }\}$ is a torsor under $\mathcal{U}_A$; $\sigma_D$ defined for $D$ non-isotropic |  | — | not formalised | P. 37 « Norme 1 », pp. 39–40 $\det\theta = -1$ (reading follows 39–40). |
| 84.55 | 38 | NB | $A = \mathcal{O}[u]/(u^2)$: $\theta_{\lambda,\alpha} : u \mapsto \lambda u + \alpha$ with $2\alpha = 0$, $\alpha^2 = 0$; those inducing $-\mathrm{id}$: $u \mapsto -u + \alpha$; in char. 2, $u \mapsto u + \alpha$, $\alpha^2 = 0$ |  | `nb38`, `inducesNegId_iff` | proved |  |
| 84.56 | 39 | box | $\sigma_D u \sigma_D^{-1} = \bar u$ for $u \in A$; reduced to $\overline{u\bar x} = \bar u x$ |  | `conj_mul_conj` | proved | Proved in his reduction $E = A$, $D = \mathcal{O}\cdot 1$; the reduction is not in Lean. |
| 84.57 | 39–40 | Prop. a) | $\mathcal{J} = \{\theta : \theta u = \bar u\theta\}$ is a rank-2 subbundle, a left and right $A$-submodule, invertible over $A$ |  | — | not formalised |  |
| 84.58 | 40 | Prop. b) | $\Pi = \{\theta \in \mathcal{J} : N(\theta) = -1\}$ is a torsor under $SW(A)$, trivial for Zariski (margin) |  | — | not formalised | An attempted proof is struck. |
| 84.59 | 40–41 | Prop. c) | $f : P^* \to \Pi$, $D \mapsto \sigma_D$, is equivariant: $f(uD) = u\bar u^{-1} f(D)$; on $SW(A)$, $u \mapsto u^2$ |  | `norm_one_mul_inv` | partial | The group part (on norm one, $u\bar u^{-1} = u^2$) is in Lean; the equivariance is not. P. 40 « droites de $A$ » for « de $E$ » (reading). |
| 84.60 | 43 | NB 1)–2) | $0 \to E \otimes L \to \mathrm{Sym}^2 E \xrightarrow{\chi} \mathcal{O} \to 0$, $N(1) = 1$; $\mathrm{Sym}^2 E$ has quotients $\mathcal{O}$, $L$, $L^{\otimes 2}$ |  | — | not formalised |  |
| 84.61 | 43 | box | $T^2 - 4N = \delta$ ($\delta$ the discriminant of $N$ changed in sign, « attention signe »); margin $\varphi_N(x, y) = \mathrm{Tr}\,x\,\mathrm{Tr}\,y - \mathrm{Tr}(xy)$ |  | `tripletCond_discL`, `disc_u_eq_neg` | partial | In coordinates ($\delta = b^2 - 4c$); the margin identity checked by hand. The sign of the second box is blotted. |
| 84.62 | 43 | box | split case $A \simeq \mathcal{O} \times \mathcal{O}$: $T = x' + x''$, $N = x'x''$, $\delta = (x' - x'')^2$ |  | — | not formalised | Immediate. |
| 84.63 | 45 | — | $Q(x) = x^2 - \psi(x)Tx + \psi(x)^2N$ takes values in $L^{\otimes 2}$; its restriction to $L$ is $x \mapsto x^2$ |  | — | not formalised | « argument universel »; in coordinates it is p. 61's computation. |
| 84.64 | 45 | N.B. | quadratic covers $\simeq$ triples $(L, P_1, Q)$, $Q$ of degree 2 with homogeneous part $x \mapsto x^2$ |  | `exists_quadAlg`, `quadAlg_rank`, `isCoverHom_iff_mul`, `existsUnique_coverHom` | partial | Affine base (#406), where the torsor $P_1$ is trivial ($P_1 = L$, $Q(u) = u^2 + bu + c$): the algebra of the zeros of $Q$ is $\mathcal{O} \oplus L^\vee$ (`QuadAlg`), projective of rank 2; every commutative algebra projective of rank 2 is one of these (`exists_quadAlg`); isomorphisms of algebras are the pull-backs along the morphisms $(\varphi, t)$ of triples, each along exactly one (`existsUnique_coverHom`). Not formalised: the gluing over a base that is not affine. |
| 84.65 | 45 | margin | if 2 is invertible, $\delta$ fixes the indeterminacy, $4N = T^2 - \delta$, $T^2 \equiv \delta$ (4) |  | — | not formalised | Mostly illegible. |
| 84.66 | 46 | box | $Q(\varphi_N(x)) = -N(x)\delta$; if $\delta = 0$, $Q(\varphi_N(x)) = 0$ |  | `phiN_coords` | proved | The sign is covered on p. 46; p. 97 boxes $-$; p. 52 writes $+$. |
| 84.67 | 46 | — | a) $X'$ étale, b) $\varphi_N : A \to E$ an isomorphism, c) $\delta$ invertible: equivalent |  | `phiN_coords`, `phiN_gram` | partial | b) $\Leftrightarrow$ c) in the free case: the Gram matrix of $\varphi_N$ in the basis $(1, U)$ is $\begin{pmatrix}2 & -b\\ -b & 2c\end{pmatrix}$, of determinant $4c - b^2 = -\delta$ (`phiN_gram`, #344); that a $2 \times 2$ matrix is invertible iff its determinant is a unit is not restated. Étaleness (a) is not formalised. `disc_u_eq_neg` (p. 18), cited before, does not state this row. |
| 84.68 | 46 | box | $z = 2x - T$; $Q(z + T) = z^2 - \delta$; a section $x$ of $X'$ gives $z^2 = \delta$ (iso if 2 invertible) |  | Mathlib `discrim_eq_sq_of_quadratic_eq_zero` | proved | In coordinates: $(2x + b)^2 = b^2 - 4c$. Lean has $z^2 = \delta$ for $z = 2x + b$; the identity $Q(z + T) = z^2 - \delta$ is `four_qE` at $\lambda = 2$, and « iso si 2 inv. » is not stated (immediate). |
| 84.69 | 47 | — | $\mathbb{Z}/2$ acts by $\bar x = T - x$; $Q(\bar x) = Q(x)$ |  | — | not formalised | « $\psi(T) = T$, $\psi(N) = N$ »: the letter is doubtful (transcription note). |
| 84.70 | 47 | box | $T_0^2 = \delta_0$ on $X_0$; $T_0^2 \equiv \delta$ (4), independent of the lift |  | `lift_indep`, `tripletCond_iff_forall`, `tripletCond_discL` | proved |  |
| 84.71 | 47 | — | for a section $x$ and $z = 2x - T$: $z_0 = T_0$, $z^2 = \delta$ |  | — | not formalised | Immediate from the box of p. 46. |
| 84.72 | 48 | — | $\mathfrak{X}'$ is a torsor under $\mu'_2$ if $\delta$ is invertible; $f(\bar x) = -f(x)$; margin: fpqc sheaves, not representable when $2 \in \mathfrak{m}$, $2 \ne 0$ |  | — | not formalised |  |
| 84.73 | 48 | Théorème | 2 regular: quadratic covers $\simeq$ $(L, \delta, T_0)$ with $T_0^2 \equiv \delta$ (4) | 2 regular | `theorem48`, `exists_quadAlg`, `existsUnique_coverHom`, `triplet_classification`, `triplet_full_faithful`, `triplet_ess_surj`, `cover_iso_iff_triplet_iso`, `isCoverHom_iff`, `isCoverHom_triplet`, `qalg_iso_iff_disc`, `translates_iff`, `translates_unique`, `exists_of_congr`, `two_regular_needed`, `discL_baseChange`, `tripletCond_baseChange`, `isCoverHom_baseChange`, `tripletHom_baseChange` | partial | Over an affine base, for quadratic algebras (`theorem48`, #406): each is that of an $(L, b, c)$, $L$ invertible, by the dictionary of p. 45 (84.64); every triple occurs; isomorphisms of triples and of algebras correspond. For covers given as $(L, P_1 = L, Q)$: `triplet_classification` (finding `84-two-regular-triplet-classification`); the functor commutes with base change (the `*_baseChange` lemmas). Missing: only the passage from affine pieces to $X$ (both sides are stacks; not in Lean). « 2 regular » needed: $\mathbb{F}_2 \times \mathbb{F}_2$ and $\mathbb{F}_4$. Was *proved* before the review. |
| 84.74 | 49 | — | $\Gamma(X'/X) \hookrightarrow \Gamma(\mathfrak{X}'/X)$ ($X - X_0$ schematically dense); $x = (T + z)/2$ is a section iff $z^2 = \delta$, $z_0 = T_0$ | 2 regular | `sections_iff`, `sections_injective` | partial | Free case, affine base, « 2 regular » in place of « $X - X_0$ schematically dense » (the same condition): a section is a root $r$, $z = 2r + b$, $r \mapsto z$ is injective, and $z$ comes from a section iff $z^2 = \delta$ and $z \equiv b$ (2) (#344). Not formalised: $L$ not trivial, and the local freeness of $A/\mathcal{O}$ that reduces to this case. `recon_injective`, cited before, is the injectivity of $A \to \mathcal{O} \times \check L$ of p. 50 (84.77). |
| 84.75 | 49 | box | $\Gamma E \simeq \{(\lambda, \zeta) : \zeta \in \lambda\tau + 2L\}$, $\zeta = 2x - \psi(x)T$ |  | `eCoord_range` | proved | Margin « ne dépend pas du choix de $L$ », for $\tau$ (transcription note). The « $\simeq$ » needs `eCoord_injective` (2 regular); the $L$-version of the congruence is `div_qform`. |
| 84.76 | 50 | — | $N = (T^2 - \delta)/4$ is a section of $\mathrm{Sym}^2 E$; $Q(T + z) = z^2 - \delta \in L^{\otimes 2}$ |  | `div_norm`, `div_qform`, `four_qE` | proved | `div_norm` and `div_qform` are the divisibility statements of pp. 51–52 (norm on $A$, form on $E$), the analogues of this row: that $N = (T^2 - \delta)/4$ is a section restates $T_0^2 \equiv \delta$ (4) (`TripletCond`); $Q(T + z) = z^2 - \delta$ is a ring identity, `four_qE` in coordinates. |
| 84.77 | 50 | box | $A \subset \mathcal{O} \times \check L$, $\Gamma A \simeq \{(b, \gamma) : b_0 = \gamma_0T_0\}$, unit $(2, 0)$ | 2 regular | `recon_range`, `recon_injective` | proved | The letter $\varphi$ is doubtful (transcription note). In coordinates with $L = \mathcal{O}$; the $L$-version is the `div_*` lemmas. |
| 84.78 | 51 | box | $N(b, \gamma) = (b^2 - \gamma^2\delta)/4$; $xx' = (\tfrac12(bb' + \gamma\gamma'\delta), \tfrac12(b\gamma' + \gamma b'))$; margin $\varphi_N = (bb' - \gamma\gamma'\delta)/2$ |  | `recon_norm`, `recon_mul`, `div_norm`, `div_prod_fst`, `div_prod_snd`, `div_prod_mem` | proved |  |
| 84.79 | 52 | box | $\langle (b, \gamma), (\lambda, \zeta)\rangle = \tfrac12(\lambda b + \gamma\zeta)$; $\varphi_N(b, \gamma) = (b, -\gamma\delta)$ |  | `coupling`, `phiN_coords` | proved |  |
| 84.80 | 52–53 | box | $Q(\lambda, \zeta) = (\zeta^2 - \lambda^2\delta)/4$ (using « $Q(\varphi_N(x)) = +N(x)\delta$ »); the factor is 1 (check at $y = T$) |  | `four_qE`, `div_qform`, `phiN_coords` | proved | The « $+$ » he invokes is a slip (p. 46 and p. 97 have $-$, and his computation uses $-$); errata. |
| 84.81 | 53 | diagram | $\mathrm{Tors}(\mathbb{Z}/2) \to \mathrm{Tors}(\mu_2) \to \mathrm{Revquad}$, vertical equivalences if 2 regular (middle without condition); $\mathrm{Ass}'(L, \delta, T_0) = (L, \delta)$ |  | — | not formalised |  |
| 84.82 | 54 | — | $\mathrm{Oub}'(L, \theta) = (L, 4\theta, 0)$ does not commute with $\otimes$ « (même si 2 inv. sur $X$) », so $\mathrm{Tors}(\mu_2) \to \mathrm{Revquad}$ does not commute with products; margin: over $\mathrm{Spec}\,\mathbb{Z}$, $(\mathcal{O}, 16) \not\simeq (\mathcal{O}, 4)$ |  | `oub_margin_int`, `oub_iso_of_two_unit` | reading to check | The margin's example is proved. With 2 invertible the two are isomorphic (multiplication by 2, `oub_iso_of_two_unit`). Facsimile viewed (400 and 600 dpi): inside the inserted parenthesis, an overwritten group (« N.B. »), then a word beginning with « p » (« pas ») struck through, with a short word above it, then « 2 inv. sur $X$. ». The short word is « si » or an abbreviation « m̄ » (« même »); the second transcription reads « m̄ si » or « si ». With « même si » or « si » the parenthesis would be false; read « N.B. pas si 2 inv. » it would be true, but that needs the visible stroke through « pas » to be discounted. Our batch header records a human facsimile check of « même » as his insertion on this line; which of the two places (above « pas » in the main sentence, or in the parenthesis) is not recorded, and is not decided here. Not called false. | si ». Not called false. |
| 84.83 | 54 | — | $(L, \delta, T_0) \wedge (L', \delta', T'_0) = (LL', \delta\delta', T_0T'_0)$; $\mathrm{Revquad}(X)$ is a commutative monoidal category extending the product of $\mathbb{Z}/2$-torsors |  | `disc_mul`, `prod_comm`, `prod_assoc`, `prod_unit` | partial | The formulas, in the $\chi$-formalism ($\chi = 2$); the monoidal category of covers on a scheme is not built. |
| 84.84 | 54 | — | $\mathrm{Revquad}^!$: $T_0 = 0$ $\Leftrightarrow$ the trace on $X'_0/X_0$ vanishes $\Leftrightarrow$ $N$ additive $\Leftrightarrow$ $\varphi_N = 0$ |  | — | not formalised | Checked by hand ($\varphi_N(x, y) = \mathrm{Tr}\,x\,\mathrm{Tr}\,y - \mathrm{Tr}(xy)$). |
| 84.85 | 55 | — | the mixed monoidal category of $(n, \mathfrak{X})$; $\overset{!}{\wedge}$ with $\tfrac14\delta\delta'$ intrinsic ($4\Delta\Delta'$ unchanged by $\Delta \mapsto \Delta + h$, $4h = 0$) | 2 regular | — | not formalised | The invariance is a two-line check; « exercice catégorique universel » (without 2 regular) is announced. |
| 84.86 | 56 | — | $f(u) = u^2 + Tu : L \to L^{\otimes 2}$ is étale iff $T$ is invertible; $x'' = x' + T$ | char. 2 | — | not formalised |  |
| 84.87 | 56 | N.B. | $f$ is faithfully flat, with kernel $G_T$ finite quadratic, étale iff $T$ invertible | char. 2 | — | not formalised |  |
| 84.88 | 56–57 | — | $X'/X$ is a torsor under $G_T$ | char. 2 | `root_add_iff_char2` | partial | With $L = \mathcal{O}$: the roots of $x^2 + Tx + N$ differ by the kernel of $f_T$; the group scheme is not built. |
| 84.89 | 57 | Th. | char. 2: quadratic covers $\simeq$ $(L, P_1, T, \alpha)$, $X'_\Sigma = f_{T,P_1}^{-1}(V(\alpha))$ « c'est lui ! » | char. 2 | — | not formalised | No torsors under finite group schemes in Mathlib. |
| 84.90 | 57 | — | $G_T \times G_{T'} \to G_{TT'}$ is a homomorphism and gives the contracted product of torsors | char. 2 | — | not formalised |  |
| 84.91 | 58 | — | four equivalent fibred categories ①, ①′ (algebras), ② $(A, N, e)$ with $N(e) = 1$, ③ $(L, P, Q)$, ③′ (extension, $Q$) |  | — | not formalised | « Trois » corrected to « Quatre » by him. |
| 84.92 | 59 | box | $T = 2e - b$, $N = e^2 + c - be$, $\psi(T) = 2$, $\varepsilon(N) = 1$; independent of the splitting |  | — | not formalised | Checked by hand. |
| 84.93 | 60 | — | $L^{\otimes 2} \otimes \check E \simeq L \otimes E$; $N$ determines $T$ ($T(x) = \varphi_N(x, e)$) |  | — | not formalised |  |
| 84.94 | 61 | box | $4N - T^2 \in L^{\otimes 2}$ is necessary but not sufficient; $N = x_0^2 - bx_0 + c$ forces $T = 2x_0 - b$, $Q(x_0 + u) = u^2 + bu + c$, $\delta = b^2 - 4c$ |  | — | not formalised | Checked by hand; « $\psi_2(N) = 1$ » doubtful. |
| 84.95 | 63 | box | $b = b_1b_2$ « sauf erreur »; $c = c_1\delta_2 + c_2\delta_1 + 4c_1c_1 = b_2^2c_1 + b_1^2c_2 - 4c_1c_2$ |  | `box63_slip`, `box63_corrected`, `c_two_forms` | corrected | « $4c_1c_1$ » in both transcriptions; the computation above it and the right-hand side give $4c_1c_2$. A slip of the pen. |
| 84.96 | 63 | box | « Je devine »: $(x_1 + u_1) \wedge (x_2 + u_2) = x_1 \wedge x_2 + (u_1b_2 + u_2b_1 + 2u_1u_2)$ |  | `identity_page64`, `root_of_roots`, `star_add` | proved | His guess, confirmed p. 64 (it maps $X_1 \times X_2$ into $X$) and pp. 71–74 ($\chi = 2$, his sign convention for $b$). |
| 84.97 | 64 | box | $Q(u_1 * u_2) = b_2^2Q_1 + b_1^2Q_2 + 4[Q_1Q_2 - c_1Q_2 - c_2Q_1]$ |  | `identity_page64`, `root_of_roots` | proved | Finding `84-product-quadratic-algebras-formula`. |
| 84.98 | 65 | box | $Q(x_1 * x_2) = Q_1(x_1)\delta_2 + Q_2(x_2)\delta_1 + 4Q_1(x_1)Q_2(x_2)$ |  | `identity_page64`, `star_add`, `c_two_forms`, `box63_corrected` | proved | For arbitrary $x_i = x_i^0 + u_i$: `star_add` and `identity_page64`, since $b_2^2Q_1 + b_1^2Q_2 + 4(Q_1Q_2 - c_1Q_2 - c_2Q_1) = Q_1\delta_2 + Q_2\delta_1 + 4Q_1Q_2$ (by hand). `c_two_forms`, `box63_corrected`: the constant terms. |
| 84.99 | 65–67 | Digression affine | for an extension $0 \to M \to E \to \mathcal{O} \to 0$: $T$ with $\psi(T) = \chi$ $\leftrightarrow$ $\psi'$ $\leftrightarrow$ a $\chi$-retraction $\pi$ ($\pi i = \chi$), $\pi(x) = \chi x - \psi(x)T$ |  | `chiSplitting_eq`, `splittingOf` | partial | In Lean for split extensions (every extension of $\mathcal{O}$ splits over an affine base, `splittingOf`). |
| 84.100 | 67–70 | — | $E_1 *_0 E_2 = L_1 \otimes E_2 + E_1 \otimes L_2$; $\mu$ compatible; $E_1 \wedge E_2$ the pushout, $\chi$-trivialised by $\sigma = \chi\,\mathrm{id}$ |  | `isPushout`, `prodA` | proved | Finding `84-chi-trivialised-extension-product`. |
| 84.101 | 70–71 | box | if $\chi$ is regular on $L_1 \otimes L_2$, $T = \tfrac1\chi T_1 * T_2$, i.e. $\chi T = T_1 * T_2$ | $\chi$ regular | `prodSplitting_b` | partial | $\chi T = T_1 * T_2$ follows from $T = \chi(x_1 * x_2) - b_1 \otimes b_2$ (p. 74, by hand); not stated alone in Lean. |
| 84.102 | 71 | NB, box | $*$ maps $P_1 \times P_2$ to $P$; $(x_1 + u_1) * (x_2 + u_2) = x_1 * x_2 + (-u_1 \otimes b_2 - b_1 \otimes u_2 + \chi u_1 \otimes u_2)$ |  | `psiA_star`, `star_add` | proved | His $b_i$ here is $-\pi_i(x_i)$ ($T_i = \chi x_i + b_i$); p. 72 changes the sign convention. |
| 84.103 | 72–74 | box, formulaire ①–⑤ | bilinearity; $\psi(x_1 * x_2) = \psi_1\psi_2$; ③; $\pi_E(x_1 * x_2) = \pi_1(x_1) \otimes \pi_2(x_2)$; $b_{T, x_1 * x_2} = b_{T_1,x_1} \otimes b_{T_2,x_2}$; $T = \chi(x_1 * x_2) - b_1 \otimes b_2$; $\chi T = T_1 * T_2$ |  | `star_add`, `psiA_star`, `piA_star`, `prodSplitting_b`, `star_ι_left`, `star_ι_right` | proved |  |
| 84.104 | 75–76 | — | $(P_1 * P_2, *)$ is universal for bi-affine maps $(f, \alpha)$, also with $\chi$-trivialisations |  | `biaffine_universal`, `biaffine_of_linear` | proved | P. 75 writes $\alpha(x_1, x_2)$ for $f(x_1, x_2)$ (reading). `biaffine_universal` takes splittings $s_1$, $s_2$; on an affine base they exist when the extension is exact (`splittingOf`). |
| 84.105 | 76–77 | — | morphisms of $\chi$-trivialised torsors; in extension terms the condition is $f(T) = T'$ |  | `iso_iff`, `isIso_of` | proved |  |
| 84.106 | 77 | Cas scindé | a splitting $x_0$ gives $b = \pi(x_0) = \chi x_0 - T$, $T = (-b, \chi)$, $\pi(\lambda x_0 + u) = \lambda b + \chi u$ |  | `chiSplitting_eq` | proved |  |
| 84.107 | 78 | — | $P_1 * P_2$ is split by $x_1 * x_2$ with $b = b_1 \otimes b_2$ « il n'y a pas plus simple » |  | `prodSplitting_b`, `splitEquiv` | proved |  |
| 84.108 | 78 | 1)–2) | the commutativity and associativity isomorphisms are characterised by $x_1 * x_2 \mapsto x_2 * x_1$, … « tautologique » |  | `prod_comm`, `prod_assoc`, `braiding` | proved | In coordinates: `prod_comm`, `prod_assoc`, `braiding` live on `ChiExt` (data $b$), transported to `Amal` through the splittings. |
| 84.109 | 79 | 3) unité | unitary splitting ($\{b\}$ a basis): $P_0 = \mathcal{O}$, $\pi(u, \lambda) = \lambda + \chi u$, $T = (-1, \chi)$; $P_0 * P_1 \simeq P_1$ |  | `prod_unit` | proved |  |
| 84.110 | 79 | NB (margin) | $(E, \psi, T)$ is invertible for $*$ iff $L$ is invertible and $T_0$ generates $L_0$ on $V(\chi)$ |  | `invertible_iff_generates`, `invertible_iff_span`, `invertible_iff`, `span_eq_top_iff_isUnit` | proved | « $T = 2\chi x - b$ » for $\chi x_0 - b$ (reading). |
| 84.111 | 80 | — | $\chi = 2$: $\sigma_E(x) = T\psi(x) - x$ is an involution, $-\mathrm{id}$ on $L$, $\mathrm{id}$ on $\mathcal{O}$; if 2 is invertible, $E = L \oplus E^\sigma$, $T = (0, 2)$, $\pi(u, \lambda) = (2u, 0)$ |  | — | not formalised | Immediate. |
| 84.112 | 81 | — | « la théorie est triviale pour 2 inversible »: the $b$ vanish and $*$ is $\otimes$ | 2 invertible | — | not formalised |  |
| 84.113 | 81 | Formules | $\overline{x_1 * x_2} = \bar x_1 * x_2 = x_1 * \bar x_2$, $\bar x_1 * \bar x_2 = x_1 * x_2$ |  | — | not formalised | His check for $x_i \in P_i$; not in Lean. |
| 84.114 | 82–83 | a), (a′) | $E_1 \otimes E_2 \to E_1 * E_2$ surjective $\Leftrightarrow$ at each point of $X_0$, $T_{1,0}$ or $T_{2,0}$ generates; $\mathrm{Im}\,\pi_i = \mathcal{O}b_i + 2L_i$; in bases $(b_1, b_2, \chi) = \mathcal{O}$ |  | `starV_surjective_iff`, `starV_surjective_iff_piS`, `cokerEquiv`, `range_pi`, `genFibre_iff_sup`, `starMap_surjective_iff`, `coinvariants_bijective_iff`, `span_eq_top_iff` | proved | Any rank (#404): for $L_1$, $L_2$ of finite type (the page: of finite presentation), a) $\Leftrightarrow$ $L_1 \otimes E_2 \oplus E_1 \otimes L_2 \to L_1 \otimes L_2$ onto (`starV_surjective_iff_piS`), with cokernel $\mathrm{Coker}\,\pi_1 \otimes \mathrm{Coker}\,\pi_2$ (`cokerEquiv`), $\Leftrightarrow$ (a′) (`starV_surjective_iff`, at the closed points of $V(2)$); $\mathrm{Im}\,\pi_i = \mathcal{O}b_i + 2L_i$ (`range_pi`). Affine base. In coordinates, $L_i = \mathcal{O}$: `starMap_surjective_iff` (#344). |
| 84.115 | 83 | — | if $\chi$ (= 2) is invertible, a) and b) hold; $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \simeq (L_1 \otimes L_2) \oplus \mathcal{O}$ |  | `coinvariants_bijective_iff` | proved |  |
| 84.116 | 83–84 | — | b) follows from a) (finite presentation, char. 2); NB: if $T_1 = T_2 = 0$ the image is $0$ and the kernel $E_1 *_0 E_2$ has rank 3 |  | `coinvToStar_injective`, `coinvToStar_bijective_iff`, `prop85_rank_zero`, `starMap_surjective_iff`, `coinvariants_bijective_iff`, `nb84` | corrected | The page says it « pour $L_1$, $L_2$ de présentation finie, p.ex. Modules inversibles », and proves it (p. 84) for $T_1$ « inversible ». As said it fails for $L_1 = 0$ (`prop85_rank_zero`: * is onto, its kernel is not $\mathrm{Im}(\sigma_1 \otimes \sigma_2 - \mathrm{id})$). It holds for $L_i$ projective of finite type and of rank $\geq 1$ at each point (`coinvToStar_injective`, #404), so for invertible Modules, over any affine base, without reducing to characteristic 2. The NB (#402, `nb84`): in characteristic 2 with $b_1 = b_2 = 0$, $\sigma_1 \otimes \sigma_2 = \mathrm{id}$, the image is $0$ and the kernel is the vectors with no $x_1 \otimes x_2$ component (rank 3). Was *proved*, then *partial*. |
| 84.117 | 85 | Proposition | $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \xrightarrow{\sim} E_1 * E_2$ iff $T_{1,0}$ or $T_{2,0}$ generates at every point of $X_0$, i.e. $2\mathcal{O} + b_1L_1^\vee + b_2L_2^\vee = \mathcal{O}$ | $L_i$ locally free of finite type | `coinvToStar_bijective_iff`, `genFibre_iff_sup`, `prop85_rank_zero`, `coinvariants_bijective_iff` | corrected | Proved (#404) for $L_i$ projective of finite type and of rank $\geq 1$ at each point, any rank, no splitting chosen, affine base (`coinvToStar_bijective_iff`). The page, « loc. libres de type fini » (facsimile viewed), does not exclude rank 0, where it fails: over $\mathbb{F}_2$, $L_1 = 0$, $L_2 = \mathbb{F}_2$, $T_i = 0$ (`prop85_rank_zero`); his proof supposes $L_1$ invertible. The parenthesis, $L_i$ invertible: `genFibre_iff_sup`. In coordinates, $L_i = \mathcal{O}$: `coinvariants_bijective_iff` (finding `84-product-coinvariants-one-etale`). Was *proved*, then *partial*. |
| 84.118 | 86 | Corollaire | the same condition iff $\mathrm{Hom}(E_1 * E_2, M) \simeq \mathrm{Hom}(E_1 \otimes E_2, M)^{\sigma}$ for all $M$; then $\mathcal{A} \simeq (\mathcal{A}_1 \otimes \mathcal{A}_2)^\sigma$, and conversely if this holds after every base change |  | `coinvToStar_bijective_iff_hom`, `dualIso_iff_algebra`, `dualIso_baseChange_iff`, `dualIso_of_bijective`, `prop85_rank_zero`, `invariants_of_span_eq_top`, `invariants_universally_iff`, `invariants_not_iff` | corrected | #404: $E_1 \otimes E_2/\sigma_1 \otimes \sigma_2 \simeq E_1 * E_2$ iff $\mathrm{Hom}(E_1 * E_2, M) \simeq \mathrm{Hom}(E_1 \otimes E_2, M)^\sigma$ for every $M$ (`coinvToStar_bijective_iff_hom`, any $L_i$), so with 84.117 the condition is necessary and sufficient, under the same correction (rank $\geq 1$). $\mathcal{A} \simeq (\mathcal{A}_1 \otimes \mathcal{A}_2)^\sigma$ (`dualIso_iff_algebra`), and the converse after every base change (`dualIso_baseChange_iff`). « après changement de base » is needed: $\mathbb{Z}[X]$, $b_1 = X$, $b_2 = 0$ (`invariants_not_iff`). In coordinates: `invariants_of_span_eq_top`, `invariants_universally_iff`. Was *proved*, then *partial*. |
| 84.119 | 86–87 | — | over $X_0$, a $\chi$-trivialisation is a section $T$ of $L$; $*$ factors through $E_1 \overset{\leftrightarrows}{\otimes} E_2 = E(P_1 \times P_2)$ via $(u_1, u_2) \mapsto u_1 \otimes b_2 + b_1 \otimes u_2$ | $\chi = 0$ | — | not formalised |  |
| 84.120 | 88–89 | Th. | there is a unique admissible $Q$ on $E_1 * E_2$ with $Q(x_1 * x_2) = Q_1(x_1)\delta_2 + Q_2(x_2)\delta_1 + 4Q_1(x_1)Q_2(x_2)$; in splittings $c = c_1\delta_2 + c_2\delta_1 + 4c_1c_2$ |  | `root_of_roots`, `tensor_root`, `c_two_forms` | partial | The local formulas are in Lean; uniqueness and gluing are not. |
| 84.121 | 90 | box | $c = c_1b_2^2 + c_2b_1^2 - 4c_1c_2$, $b = b_1b_2$ |  | `c_two_forms` | proved |  |
| 84.122 | 90 | Corollaire | $\delta = \delta_1\delta_2$ |  | `disc_mul` | proved | `disc_mul` is tagged « 84, 90 » since #344 (was « 84, 89 »). |
| 84.123 | 91 | programme | definition of $X_1 \wedge X_2$ and of $X_1 \times X_2 \to X_1 \wedge X_2$; constraints; $X_1 \wedge X_2$ for $X_1$ étale is $X_2$ twisted by the torsor $X_1$ |  | — | not formalised | Announced, not carried out. |
| 84.124 | 91 | — | $X_1 \wedge X_2$ is étale iff $X_1$ and $X_2$ are |  | `disc_prod_isUnit_iff` | proved | Facsimile viewed: « ssi $X_1$ et $X_2$ le sont », as the second transcription reads; ours « ssi $X_1 \star X_2$ l'est » is to revise. That « étale » means « $\delta$ a unit » is used, not proved (standard). |
| 84.125 | 91 | — | $X_1 \times X_2 \to X_1 \wedge X_2$ is faithfully flat, « sauf … » |  | `prodMap_not_injective` | reading to check | The line ends « sauf » (facsimile; ours \ill), continued on p. 92, which is struck. The exception of p. 171 ($\mathrm{char}\ 2$, $b_1 = b_2 = 0$: $A \to A_1 \otimes A_2$ not injective) is one. |
| 84.126 | 93 | box | $b = 2x_0 - T$, $\langle u, b\rangle = -\mathrm{Tr}(u)$; $N = x_0^2 - bx_0 + c$; minimal equation of $u \in L^\vee$ |  | — | not formalised | The minimal equation lacks a $u$: $u^2 + \langle u, b\rangle u + c(u) = 0$ (reading). |
| 84.127 | 94 | — | $x = x_0 + v$ is an algebra map $\mathcal{A} \to \mathcal{O}$ iff $v^2 + bv + c = 0$ |  | Mathlib `AdjoinRoot.liftHom` | proved | The universal property of $\mathcal{O}[u]/(p)$. |
| 84.128 | 94–95 | — | $f_x(y) = \Psi(x)y - \Psi(y)x$ ($\lambda = 1$) |  | — | not formalised | Checked by hand. |
| 84.129 | 95–97 | — | $g : E \to \mathcal{A} \otimes L$ is an isomorphism of extensions with $-\mathrm{id}$ on $L$ « attention au signe »; through it $N$ and $Q$ correspond |  | — | not formalised |  |
| 84.130 | 97 | box | $Q_N(\varphi_N(x)) = -N(x)\delta_N$, checkable on the generic rank-2 form |  | `phiN_coords` | proved |  |
| 84.131 | 98 | — | $i : E \to E_1 \otimes E_2$, a transpose of $*$, with $\alpha \circ \mathrm{inj} = 2\beta$; $\xi \mapsto \xi + \bar\xi$ | $\chi = 2$ | — | not formalised | The lower half is struck. |
| 84.132 | 99–100 | — | $\tau_{\mathcal{A}} : \mathcal{A}_1 \otimes \mathcal{A}_2 \to \mathcal{A}$; $i_{\mathcal{A}}$ is the transpose of $\tau_E$; $\mathcal{A}$ is the extension pushed out by the trace $\mathcal{A}_1 \oplus_{\mathcal{O}} \mathcal{A}_2 \to \mathcal{O}$ |  | — | not formalised |  |
| 84.133 | 101 | NB | if at every point of $X_0$ one of $E_1$, $E_2$ is étale, $A \to A_1 \otimes A_2$ is universally injective with image $(A_1 \otimes A_2)^{\sigma_1 \otimes \sigma_2}$ |  | `invariants_of_span_eq_top`, `invariants_universally_iff` | proved | In coordinates. « Universally »: the hypothesis $2R + b_1R + b_2R = R$ is stable under base change, so the lemma applies over every $R$-algebra; universal injectivity for every module is not stated. |
| 84.134 | 102 | — | $U_1 * U_2 = \mathcal{U} + b_1b_2$, the image of $\mathcal{U}$ being $2U_1U_2 + b_1U_2 + b_2U_1$; $N_A(x_1 \otimes x_2) = N_1(x_1)N_2(x_2)$, $N(U_1 \otimes U_2) = c_1c_2$ |  | `tensor_root`, `root_of_roots` | partial | The image of $\mathcal{U}$ is a root (Lean); the relative norm is not built. |
| 84.135 | 103 | — | $A \simeq \mathcal{O}[\mathcal{U}]/(\mathcal{U}^2 + b\mathcal{U} + c)$, $b = b_1b_2$, $c = b_1^2c_2 + b_2^2c_1 - 4c_1c_2$, $A \to A_1 \otimes A_2$, $\mathcal{U} \mapsto 2U_1U_2 + b_1U_2 + b_2U_1$; $x_1 * e_2 = \mathrm{Tr}_1(x_1)$ |  | `productToTensor`, `prodMap`, `tensor_root` | proved | « $x_1 * e_2 = \mathrm{Tr}_1(x_1)$ » is not in Lean. |
| 84.136 | 104 | Prop. 1) | $\mathrm{Tr}_{A_1 \otimes A_2/A}$, with $i(\mathrm{Tr}\,\xi) = \xi + \bar\xi$; margin $\mathrm{Tr}(i(\eta)) = 2\eta$ |  | `relTrace`, `relTrace_spec`, `relTrace_unique`, `relTrace_prodMap`, `relTrace_prodMap_mul`, `relTrace_barT`, `relTrace_sig1`, `relTrace_sig2` | partial | In coordinates (#364, #396, #397): $A_i$ free on $(1, U_i)$ over a nonzero ring, $\mathrm{Tr}$ given on the basis ($1 \otimes 1 \mapsto 2$, $U_1 \otimes 1 \mapsto -b_1$, $1 \otimes U_2 \mapsto -b_2$, $U_1 \otimes U_2 \mapsto \mathcal{U} + b_1b_2$); $i(\mathrm{Tr}\,\xi) = \xi + \bar\xi$ with $\bar\xi = (\sigma_1 \otimes \sigma_2)(\xi)$, unique when $i$ is injective, and the margin $\mathrm{Tr}(i(\eta)) = 2\eta$. $A$-linearity $\mathrm{Tr}(i(\eta)\xi) = \eta\,\mathrm{Tr}(\xi)$ and, from the margin, $\mathrm{Tr}(\bar\xi) = \mathrm{Tr}(\xi)$ (#396). The rest of the NB, read on the facsimile (#397): $\mathrm{Tr}((\sigma_1 \otimes \mathrm{id})\xi) = \overline{\mathrm{Tr}(\xi)}$ (`relTrace_sig1`; our transcription had $\mathrm{Tr}(\bar\xi)$ on the right until its revision of 23 December, see review/transcriptions.md) and the partly illegible first formula, $\mathrm{Tr}((\mathrm{id} \otimes \sigma_2)\xi) = \overline{\mathrm{Tr}(\xi)}$ (`relTrace_sig2`). Not formalised: his construction from the extension, $A_i$ only locally free. |
| 84.137 | 104–105 | Prop. 2) | a unique quadratic $N_{A_1 \otimes A_2/A}$ with a) $N(x_1 \otimes x_2) = N_1N_2$, b) $\varphi_N(\xi, \eta) = \mathrm{Tr}(\xi\bar\eta)$; $i(N\xi) = \xi\bar\xi$, $N(\sigma_1 \otimes \mathrm{id}\,\xi) = \overline{N(\xi)}$, $N(\bar\xi) = N(\xi)$; margin $N(i(\eta)) = \eta^2$ |  | `relNorm`, `relNorm_tmul`, `polar_relNorm`, `relNorm_unique`, `prodMap_relNorm`, `relNorm_sig1`, `relNorm_sig2`, `relNorm_barT`, `relNorm_prodMap` | partial | In coordinates (#396), $A_i$ free on $(1, U_i)$ over a nonzero ring: `relNorm` is written in coordinates, $N(\xi) = p^2 - b_1pq + c_1q^2 + c_2(r^2 - b_1rs + c_1s^2) - b_2(pr - b_1ps + c_1qs) + (ps - qr)\,\mathcal{U}$ for $\xi = p + qU_1 + rU_2 + sU_1U_2$, and a) (with $N_{A_i}$ the norm of $A_i$ over $\mathcal{O}$), b), the uniqueness, $i(N\xi) = \xi\bar\xi$, $N(\sigma_1 \otimes \mathrm{id}\,\xi) = N(\mathrm{id} \otimes \sigma_2\,\xi) = \overline{N(\xi)}$, $N(\bar\xi) = N(\xi)$ and the margin $N(i(\eta)) = \eta^2$ are proved. The page defines $N$ by a) and b) (« défini universellement »); over a ring where $i$ is not injective (p. 171) the uniqueness is that definition. Not formalised: $A_i$ only locally free. |
| 84.138 | 105–106 | — | $N_{A/\mathcal{O}}(N_{A_1 \otimes A_2/A}(\xi)) = N_{A_1 \otimes A_2/\mathcal{O}}(\xi)$ and the trace formula; proof by $\xi_0\xi_1\xi_2\xi_3$ |  | `norms_page114`, `norm_relNorm`, `trace_relTrace` | partial | In coordinates (#396), $A_i$ free: both formulas, $N_{A/\mathcal{O}} \circ N_{A_1 \otimes A_2/A} = N_{A_1 \otimes A_2/\mathcal{O}}$ (`norm_relNorm`, by a $4 \times 4$ determinant) and $\mathrm{Tr}_{A/\mathcal{O}} \circ \mathrm{Tr}_{A_1 \otimes A_2/A} = \mathrm{Tr}_{A_1 \otimes A_2/\mathcal{O}}$ (`trace_relTrace`). His route is not followed: the product identity of his proof is `norms_page114`'s, and $N_{A_1 \otimes A_2/\mathcal{O}} = \xi_0\xi_1\xi_2\xi_3$ is not proved. Not formalised: $A_i$ only locally free. |
| 84.139 | 106–109 | quasi-quadratique | axioms (1)–(6); $\sigma^2 = \mathrm{id}$; (2) $\Leftrightarrow$ $2xy = \tau(xy) - \tau(x)\tau(y) + \tau(y)x + \tau(x)y$; $n(\bar x) = n(x)$; $\alpha(\varphi_n(y, z)) = \tau(y\bar z)$ |  | `conj_mul_iff` | partial | The equivalence (2) is in Lean; the rest is checked by hand. |
| 84.140 | 108–109 | 3°–5° | additivity $n(y + z) = n(y) + n(z) + t(y\bar z)$ wanted without $\alpha$ injective; (4) implies $t(1) = 2$; (5) implies 3°, 4° if $\alpha$ is injective |  | — | not formalised | A definition with its consequences; « On veut » for 3°. |
| 84.141 | 110–112 | (1), 2° | quasi-biquadratic data; $T_2(\alpha_1(x_1)) = t_1(x_1)$ implies $\sigma_2\alpha_1 = \alpha_1\bar{\ }$; $N_2(\alpha_1 x_1) = n_1(x_1)$ implies the norm square commutes; NB p. 113: the norm condition implies the trace one |  | — | not formalised | P. 112 « $t_1(x_1)x_2^2$ » for $n_1(x_1)x_2^2$, « $k \to A_1$ » for $k \to A_2$ (reading). |
| 84.142 | 113 | (3) | $\sigma_1\sigma_2\sigma_3 = 1$ makes the $\sigma_i$ commute; equivalent to $2x = T_1 + T_2 + T_3 - t_2T_2(x)$; $t_1T_1 = t_2T_2 = t_3T_3$ |  | — | not formalised | Group-theoretic part immediate. |
| 84.143 | 114 | — | $n_i(N_i(x)) = x_0x_1x_2x_3$ (equal if $k \to A$ injective) and $N_1(x)N_2(x)N_3(x) = x^2N_{A/k}(x)$ |  | `norms_page114` | proved | $x_i = T_i(x)$ read $\sigma_i(x)$ (reading). |
| 84.144 | 115 | — | no action of $\mathbb{F}_2^3$ on $A$ in general; the even subgroup $\Gamma$ acts |  | — | not formalised |  |
| 84.145 | 116 | — | $B \to (A_1 \otimes A_2 \otimes A_3)^\Gamma$, an isomorphism away from the points of char. 2 where two $A_i$ are not étale |  | — | not formalised |  |
| 84.146 | 117–118 | — | $f(B) \subset A^\Gamma$; $A^\Gamma = k\cdot1_A$ not always (char. 2), always if 2 is invertible ($4x = T_{A/k}(x)$) |  | — | not formalised | Checked by hand. |
| 84.147 | 118 | Proposition | $A_i$ étale, $k \to A$ injective, $\bigotimes A_i \to A$ onto: $\mathcal{X} \to X_i \times X_j$ isomorphisms, $\mathcal{X}$ finite étale; a twist of $J \subset I_1 \times I_2 \times I_3$ |  | — | not formalised |  |
| 84.148 | 119 | Inversement | in the twisted situation, $A$ is étale quadratic over each $A_i$, and $A^\Gamma = k\cdot1_A$ |  | — | not formalised |  |
| 84.149 | 119–120 | Lemme | $\Gamma$ transitive on $J$, $\mathcal{X} \subset X_J$ closed, stable, b) $k \to \Gamma(X_J, \mathcal{O}) \simeq k^J$ injective $\Rightarrow$ $\mathcal{X} = X_J$ |  | `lemma119_literal_false`, `lemma119_corrected` | corrected | b) as written (both transcriptions; facsimile p. 119) always holds and the empty subscheme refutes the Lemma. The slip recurs in the proof: p. 120 again writes the kernel of $k \to \Gamma(X_J, \mathcal{O}_{X_J}) \simeq k^J$; it is the argument ($\bigcap \mathfrak{J}_j$ as that kernel, $\mathfrak{J}_j = 0$) that needs the ring of $\mathcal{X}$, $k \to \prod k/\mathfrak{J}_j$. Corrected with that b). |
| 84.150 | 120 | — | a biquadratic structure on $\pi^{-1}(\varepsilon)$ without étaleness, generalising $X_1 \times X_2$ |  | — | not formalised | Announced (« j'ai envie de vérifier »), not established. |
| 84.151 | 121 | — | $B = A_1 \otimes A_2 \otimes A_3 \rightleftarrows A_1 \otimes B_0$; the multiplication is neither finite locally free nor flat |  | — | reading to check | Scratch, several words unread. |
| 84.152 | 123 | ? | $\alpha\pi = \pi'\beta$ $\overset{?}{\Leftrightarrow}$ $\beta\varpi = \varpi'\gamma$ |  | — | conjecture | His question, left unanswered on the page. |
| 84.153 | 125 | « commute ! » | $T_{-\gamma b'} \circ T_u = T_{-u} \circ T_{-\gamma b}$ with $b' = b + \chi u$; a canonical isomorphism $E_1 \vee E_2 \simeq E_1 \wedge E_2$, functorial | $\gamma\chi = 2$ | `push_pull_square`, `push_pull` | proved | Lean's transvections go the other way: `transv w` is the page's $T_{-w}$, so the page's $T_{-\gamma b}$ is `transv (γ • b)`; both sides of the square are the transvection by $\gamma b + u$ in Lean's terms (docstrings, #344). |
| 84.154 | 127 | box | $\tilde b_i = -b_i$, $\tilde u = u$, $\tilde b = b_1b_2$; $v = -\gamma b$ if $\gamma\chi = 2$ | $\gamma\chi = 2$ | `push_pull`, `push_pull_unit_iff` | proved | $\gamma\chi = 2$ is needed already for the unit objects. The page's $v = -\gamma b$ is Lean's `transv (γ • b)` (convention of 84.153). |
| 84.155 | 129 | — | $b_i = \pi_i - \chi p_i$, $b = b_1 \otimes b_2$; $\Theta_{p,p'} = T_{-u}$, $u = b_1 \otimes u_2 + u_1 \otimes b_2 + \chi u_1 \otimes u_2$ |  | `chiSplitting_eq`, `prod_change`, `iso_iff` | proved |  |
| 84.156 | 131 | 1°) | $u'' = u + u'$ |  | `uProd_cocycle` | proved | Signs $b'_i = b_i \pm \chi u_i$ vary on the page, fixed as $+$; « $b''_2 = b_2 + \chi u'_2$ » for $b'_2 + \chi u'_2$ (errata). |
| 84.157 | 133 | « signe étrange » | $u_1 * u_2 = -\chi u_1 \otimes u_2$, due to the $-\mathrm{id}$ of $\Phi(x)(y) = -x\psi(y) + y\psi(x)$; the boxed $u'$ |  | — | reading to check | A sign convention; p. 139 returns to $+\chi$. |
| 84.158 | 135 | box | $(f_1 * f_2)(x_1 * x_2) = \psi_1(f_1)\pi_1(x_1) \otimes f_2(x_2) + \ldots - \chi f_1(x_1) \otimes f_2(x_2)$; $(u_1 * u_2)(x_1 * x_2) = -\chi u_1(x_1) \otimes u_2(x_2)$ « signe étrange ! » |  | — | reading to check | « $f_1(x_2)$ » in the second term (transcription). |
| 84.159 | 137 | box | $f_1 * f_2 = \lambda_1\pi_1 \otimes f_2 + f_1 \otimes \lambda_2\pi_2 - \chi f_1 \otimes f_2$ on $E_1 \otimes E_2$, $\lambda_1\lambda_2$ on $L_1 \otimes L_2$; $\pi = \tfrac1\chi\pi_1 \otimes \pi_2$ |  | — | not formalised | His check « OK » on $x_1 * u_2$. |
| 84.160 | 139 | box | $(f_1 * f_2)(x_1 * x_2) = \lambda_1 x_1 * f_2(x_2) + f_1(x_1) * \lambda_2 x_2 - \chi f_1(x_1) \otimes f_2(x_2)$; on $L_1 \otimes L_2$, $\lambda_1\lambda_2$ |  | — | reading to check | The aside « $2 - \chi = 1$ » and a struck line; the restriction to $L_1 \otimes L_2$ is not certain. |
| 84.161 | 141 | box | $F_{11} = \chi\,\mathrm{id} - (\pi'_1 + \pi'_2) + \gamma\pi'_1 \otimes \pi'_2$, $\gamma\chi = 2$; for $\chi = 2$, $F_{11}(x) = x + \bar x$, $\pi_i(x_i) = x_i - \bar x_i$ |  | `isF11_F11`, `F11_bijective`, `IsExtHom.bijective`, `push_pull_unit_iff`, `F11_two`, `retractionEquiv` | proved | General $\chi$, $\gamma$ with $\gamma\chi = 2$ (#401): $F_{11} = \chi\,\mathrm{id} - (\pi'_1 + \pi'_2) + \gamma\pi'_1 \otimes \pi'_2$ satisfies 1°) and 2°) of the page (`isF11_F11`), and the morphism of extensions $E_1 \vee E_2 \to E_1 \wedge E_2$ it defines is an isomorphism (`F11_bijective`), as is every such morphism (`IsExtHom.bijective`, « donc est un iso »), $\alpha_1$, $\alpha_2$ universally injective (p. 169, « univ. injectifs »). Affine base. For $\chi = 2$, $\gamma = 1$ (#364): $F_{11}(x_1 \otimes x_2) = x_1 \otimes x_2 + \bar x_1 \otimes \bar x_2$ (`F11_two`), and the NB (a $2$-retraction $\pi$ is the same as a $\sigma$ that is $-\mathrm{id}$ on $L$ and $+\mathrm{id}$ on $E/L$, `retractionEquiv`). |
| 84.162 | 147 | box | $\sigma_i = \mathrm{id} - \gamma\pi_i$; $\gamma\chi = 2$, $\beta = -1$, $\alpha = \chi$; the system $\lambda^2 + 1 = \chi$, $\lambda\mu = -1$, $\mu^2 = \gamma$ |  | `id_add_sigma_tensor`, `id_add_sigma_tensor_general`, `identity151`, `system147` | partial | In Lean (#364): the expansion of $\mathrm{id} + \sigma_1 \otimes \sigma_2$ for $\sigma_i = \mathrm{id} - \gamma\pi_i$ (the box) and for $\sigma_i = \lambda + \mu\pi_i$, whose coefficients are the system; $\beta = -1$, $\alpha = \chi$ when $\gamma\chi = 2$; the system with $\gamma\chi = 2$ forces $\chi = 2$, $\gamma = 1$ (`system147`, ours). Not formalised: reading the system off the expansion (comparing coefficients). |
| 84.163 | 149 | — | $\bar{\bar x}_1 = x_1$; $x_1 \mapsto \bar x_1$ is $-\mathrm{id}$ on $L_1$, $+\mathrm{id}$ on $M_1$; $\pi(\pi - \chi) = 0$ | $\chi = 2$ | `retraction_comp`, `bar_bar`, `bar_of_mem`, `bar_sub_mem` | proved | For a $\chi$-retraction $\pi : E \to L$ ($\pi|_L = \chi$, p. 66), over any ring (#364): $\pi(\pi - \chi) = 0$; for $\chi = 2$, $\bar x = x - \pi(x)$ is an involution, $-\mathrm{id}$ on $L$, $+\mathrm{id}$ on $E/L$. |
| 84.164 | 151–157 | « o.k. » | $\beta = 1 - \gamma\chi$, $\alpha = -\chi(1 - \gamma\chi)$; $-\chi(1 - \gamma\chi) + 2(1 - \gamma\chi)\chi + \gamma\chi^2 = \chi$; $\gamma\chi = 2$; for $\chi = 2$ the operator is $x_1 \otimes x_2 + \bar x_1 \otimes \bar x_2$ |  | `ansatz_one_iff`, `ansatz_isF11_iff`, `ansatz_two`, `ansatz_two_test`, `identity151`, `F11_two` | proved | The derivation of p. 157 (#401): among the operators $a\,\mathrm{id} + b_1\pi'_1 + b_2\pi'_2 + d\,\pi'_1 \otimes \pi'_2$, 1°) of p. 141 holds for every pair of $\chi$-split extensions iff $b_1 = b_2 = 1 - d\chi$, $a = -\chi(1 - d\chi)$ (`ansatz_one_iff`), and 1°) and 2°) iff moreover $d\chi = 2$, so $a = \chi$, $b_i = -1$ (`ansatz_isF11_iff`). The page drops the module elements from the identity on $L_1 \otimes E_2$; in Lean the coefficients are read off a test pair with $\pi$ onto, so the necessity is for all pairs at once, not for one given pair. Also (#364) the identity « o.k.! » and, for $\chi = 2$, the operator $x_1 \otimes x_2 + \bar x_1 \otimes \bar x_2$. P. 155 names the constant $\delta$. |
| 84.165 | 153 | — | the two known constraints on $F_{11}$ are compatible and leave one indeterminate, a map $M_1 \otimes M_2 \to L_1 \otimes L_2$ « c'est normal » |  | `known_compatible`, `IsF11.indeterminacy` | proved | #401: both conditions give $\nu F_{11}\mu = 0$ (`known_compatible`), and if one $F_{11}$ exists the others are the $F_{11} + (\alpha_1 \otimes \alpha_2)\,h\,(\psi_1 \otimes \psi_2)$ for a unique $h : M_1 \otimes M_2 \to L_1 \otimes L_2$ (`IsF11.indeterminacy`), $\alpha_1$, $\alpha_2$ universally injective (p. 169, « univ. injectifs »). One exists when $\gamma\chi = 2$ (84.161). |
| 84.166 | 159 | — | $E_1^\vee \wedge E_2^\vee \simeq (E_1 \wedge E_2)^\vee$ for $L'_i$ locally free of finite rank |  | — | not formalised |  |
| 84.167 | 161 | — | $\pi' = \pi - (\chi - 1)x$: $\pi'\vert L = \mathrm{id}$, $-(\chi - 1)$ on $E/L$, iff $\pi\vert L = \chi$ |  | `retraction161` | proved | #401: for an endomorphism $\pi$ of $E$ with image in $L$. |
| 84.168 | 163 | box | $\alpha + (\beta_1 + \beta_2)\chi + \gamma\chi^2 = \chi$; $\alpha + \beta_1\chi = 0$, $\beta_2 + \gamma\chi = 1$ |  | `ansatz_one`, `ansatz_one_iff` | proved | #401: with $\beta_1$ the coefficient of $\pi'_1$, the two equations of the second box and their mirror images are what 1°) of p. 141 asks, sufficient for every pair (`ansatz_one`) and necessary for all pairs (`ansatz_one_iff`); the first box is their consequence $(\alpha + \beta_1\chi) + \chi(\beta_2 + \gamma\chi) = \chi$. The index of $\beta_1$, doubtful in the reading, is the one the computation gives. |
| 84.169 | 165 | boxes | to define $F$: $F_{22} = 0$, $F_{21} = \alpha_1 \otimes \alpha_2$, $F_{12} = \varphi_1 \otimes \psi_2$; the four composites are then zero |  | `extHomEquiv`, `IsExtHom.isF11`, `nu_alpha`, `psi_jS`, `known_compatible` | proved | #401: morphisms of extensions $E_1 \vee E_2 \to E_1 \wedge E_2$ (identity on $L_1 \otimes L_2$ and $M_1 \otimes M_2$) are the $F_{11}$ with 1°) and 2°) of p. 141 (`extHomEquiv`), with the three boxes (`IsExtHom.isF11`); the composites through $F_{12}$, $F_{21}$ vanish (`psi_jS`, `nu_alpha`). « $\varphi_1 \otimes \psi_2$ » for $\psi_1 \otimes \psi_2$, as the next diagram writes (errata). |
| 84.170 | 167–169 | — | $E_1 \vee E_2$ (cocartesian) and $E_1 \wedge E_2$ (cartesian), and a canonical map of extensions, for $\chi$-trivialisations with $\alpha_i\pi_i + \varpi_i\psi_i = \chi$ |  | `veeExact`, `inclV_injective`, `wedgeExact`, `piS_eq_zero`, `isF11_F11`, `F11_bijective`, `push_pull_unit_iff` | partial | #401: $E_1 \vee E_2$ (amalgamated sum) and $E_1 \wedge E_2$ (fibre product) for general extensions, their exact rows, $\alpha_1$, $\alpha_2$ universally injective (p. 169, « univ. injectifs »), and the canonical map, an isomorphism, when $\gamma\chi = 2$. Not formalised: the $\chi$-trivialisations of $E_1 \vee E_2$ and $E_1 \wedge E_2$, and that the map respects them. |
| 84.171 | 171 | — | $u = u_1 \star u_2 - b_1b_2 = 2u_1u_2 + b_2u_1 + b_1u_2$ solves $u^2 + bu + c = 0$; $\delta = \delta_1\delta_2$ |  | `tensor_root`, `prodMap`, `disc_mul` | proved |  |
| 84.172 | 171 | margin | $A \to A_1 \otimes A_2$ « injectif sauf si car. 2 et $b_1 = b_2 = 0$ » |  | `prodMap_injective_iff_field`, `prodMap_injective_iff`, `prodMap_not_injective` | proved | Over a field, both directions (#364): injective iff not ($2 = 0$ and $b_1 = b_2 = 0$); over any ring, injective iff no $\mu \neq 0$ is killed by $2$, $b_1$, $b_2$ (the image of $\lambda + \mu\mathcal{U}$ has coordinates $(\lambda, \mu b_2, \mu b_1, 2\mu)$); `prodMap_not_injective` is the exception over $\mathbb{F}_2$. |
| 84.173 | 173 | box | $\pi = \chi\,\mathrm{id} - f$; correspondences between $\varpi$, $\pi$, $f$; $E_1^\vee \wedge E_2^\vee \simeq (E_1 \wedge E_2)^\vee$ through $\Delta_i$ |  | — | not formalised | The three equivalences are of doubtful reading. |
| 84.174 | 175 | box | $u_1 \star u_2 - b_1b_2 = u$; the image of $u$ in $\mathcal{A}_1 \otimes \mathcal{A}_2$ is $2u_1 \otimes u_2 + b_2u_1 + b_1u_2$ |  | `prodMap_U`, `tensor_root` | proved |  |
| 84.175 | 177 | — | four compatibilities for the pairing; 1°–3° « OK », the fourth not written |  | — | not formalised | Announced. |
| 84.176 | 179 | — | the pairing $\mathcal{A} \times E \to \mathcal{O}$: $\langle f, x^\sigma\rangle = \langle f^\sigma, x\rangle$, values on the components |  | — | not formalised |  |
| 84.177 | 185 | — | $(x_1 + u_1) * (x_2 + u_2) = x_1 * x_2 + (b_1u_2 + b_2u_1 + 2u_1u_2)$ | $\chi = 2$ | `star_add` | proved | Agrees with p. 63's guess. |
| 84.178 | 189–191 | — | $u_1 * u_2 = \lambda u + \mu$ with $\mathrm{Tr}$, $N$; $u_1 * u_2 = u_1 \otimes u_2 + (u_1 + b_1) \otimes (u_2 + b_2)$ |  | — | not formalised | The computation stops; « $e_1 \otimes e_1$ » for $e_1 \otimes e_2$ (p. 189). |

## 5. Divergences and doubts

1. **What Lean proves, and where.** Everything is over a commutative ring `R` (an affine base),
   with the quadratic algebra free (`R[U]/(U² + bU + c)`) or the modules split, except the
   `χ`-formalism of `Folder84.lean`, which works with arbitrary modules `L` and invertible ones
   where the page needs them. Sheaf-theoretic statements (topoi, fpqc torsors, gluing) are *not
   formalised*; where the affine or split case is in Lean the row is *partial* unless the page's
   statement is itself local.
2. **False on the page.** The Corollary of p. 35 (84.52): as written it is false at the points
   of characteristic `2`, where the identity induces `−id = id` on `A/𝒪`
   (`cor35_counterexample`, `𝔽₂ × 𝔽₂`). The Proposition just above has the needed clause (« et
   qui ne soit pas l'identité au voisinage … », partly inserted), and his proof (pp. 34, 38)
   proves the corrected statement (`eq_conj_of_local`). The facsimile was viewed: the Corollary
   ends at « $A/\underline{O}.1_A$ ». The second transcription adds the clause; it is not on the
   sheet. The box of p. 63 (« $4c_1c_1$ », a slip of the pen, `box63_slip`) and the hypothesis
   b) of the Lemma of p. 119 (`X_J` for `𝒳`, `lemma119_literal_false`) are slips that his own
   computation or argument corrects; the second recurs in the proof (p. 120 again writes
   `Γ(X_J, 𝒪) ≃ k^J`), and it is the argument, not the words, that needs the ring of `𝒳`. See [errata.md](errata.md).
3. **Not called false although doubtful.** P. 54, « (même si 2 inv. sur X) »: with `2`
   invertible `(L, 4θ)` and `(L, 16θ)` are isomorphic (`oub_iso_of_two_unit`), so the parenthesis
   would be false with « même si » or « si »; the reading hesitates (the second transcription:
   « m̄ si » or « si »). On the facsimile (viewed at 400 and 600 dpi for the review answers) the
   word above the struck « pas » is « si » or « m̄ »; read « N.B. pas si 2 inv. » the parenthesis
   would be true, but the stroke through « pas » is visible. Our batch notes a human facsimile
   check of « même » as his insertion on that line, without saying which of its two places. P. 91, « fid. plat,
   sauf … »: the exception is cut by the struck p. 92; p. 171 gives one exception
   (`prodMap_not_injective`). Pp. 133–139, « signe étrange »: a sign convention, which p. 139
   abandons. P. 2, the « 2 » of `(LL', 2δδ')`; p. 1, the exponents of the Arf formulas.
4. **His own refutations.** P. 31, « la supposition du début est erronée » (a canonical
   `E ≃ End(E)/A`), and p. 2, « $R_1 \to R_0$ n'est pas un hom. de monoïde ? », answered on
   p. 54. Neither is counted as an error of his.
5. **Our transcription to revise.** P. 91, « ssi $X_1 \star X_2$ l'est » is « ssi $X_1$ et $X_2$
   le sont » on the facsimile, and the \ill at the end of the line is « sauf ». See
   [review/transcriptions.md](review/transcriptions.md).
6. **Announced, not established in the folder** (counted *not formalised*): the transition
   isomorphisms of `A_Q` (p. 23), an Arf invariant in any rank (p. 23), `N_{A/𝒪}(Δ) ≃ 𝒪`
   (p. 32), the generalised Hasse–Stiefel–Whitney invariants of the cover (p. 42), `∧^!` without
   « 2 régulier » (p. 55), the programme of p. 91, the biquadratic structure without étaleness
   (p. 120), the fourth compatibility of p. 177, the computation of pp. 189–191.
