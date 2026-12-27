# Chapter 1 — The formulary (folder 63)

*Formulaire courbes elliptiques*: notes and copies of handwritten notes, a typescript, copies of
papers (dated by the archive « à partir de 1964 – vers 1970 »), folder 63, 100 pages. Lean:
`Grothendieck/AlgebraicGeometry/Folder63.lean`, `Folder63Formulaire.lean`,
`Folder63Periods.lean` (GAP #317).
[Back to the register](README.md).

## 1. What the chapter does

Most of the folder is reference material by other authors (listed below, outside the count). His
own text is of three kinds. Pencil notes on P. Deligne's typescript « Courbes elliptiques :
formulaire » (pp. 20–33), in a fast hand the transcription attributes to him with caution: the
three types of fibre over a field, `j = 0 ⟺ c₄ = 0`, `j = 12³ ⟺ c₆ = 0`, the remark « faux si S
non connexe » against Deligne's 6.9 (I), the divisors of `c₄`, `c₆`, `Δ`, `a₁`, `b₂` on the
modular site, and five questions (Hasse–Witt, canonical lifting, formal group law). Seven ink
leaves on periods (pp. 65–76): the algebraic splitting `(ω, η)` of `H¹_dR` against the Hodge
splitting `(ω, ω̄)`, the coefficient `α` of `η + αω = βω̄`, the lattice sums for the
quasi-periods, `β = −2iρ`, and the « volumetric » relation `4ρσ = 1 − αᾱ`. Notes on the modular
site (pp. 95–99): the divisors `V(c₄)`, `V(c₆)`, `M^∞`, their multiplicities and regularity over
2 and 3, the 72 and 32 twists over `ℤ[1/6]`, local parameters, and the level-3 structure of
`V(c₄)` at 2.

Mathlib has Weierstrass curves with `b₂ … b₈`, `c₄`, `c₆`, `Δ`, `j`, variable changes and normal
forms, and, for a `PeriodPair`, `℘`, `℘'`, `G n`, `g₂`, `g₃` and the differential equation. It has
no moduli stack, no level structures, no quasi-periods, no de Rham cohomology of a torus. In Lean
(GAP #317): the pencil notes (proved); the periods on the period lattice, where the page's
`4ρσ = 1 − αᾱ` and `0 ≤ αᾱ ≤ 1` are refuted and corrected (`4ρσ = |c|²(αᾱ − 1)`), and where p. 70
loses a factor 3 and a sign; the modular site in the universal Weierstrass chart (multiplicities,
regularity at 2 and 3, the classification of the twists); the group orders of pp. 98–99. The
second pass (GAP #426) added `dy = (3x² + γ₄)ω` after division by `2y` and, on p. 65, `x = ℘`,
`y = ℘'/2` with the curve `y² = x³ − (g₂/4)x − g₃/4`.

### Not his text (outside the count)

| Pages | What | Why not his |
|---|---|---|
| 2–13 | copy of J. Tate's letter to Cassels (« Algorithm for determining the type of a singular fiber », LNM 476) | English, Tate's hand and pagination |
| 15–33 | P. Deligne, « Courbes elliptiques : formulaire d'après J. Tate », typed pp. 1–19 | title leaf; his pencil notes with words on it are counted (63.1–63.9), on our reading alone: the second transcription has no scan of pp. 15–34. His bare « ? » marks (pp. 15, 17, 18, 19) and the prime factorisations of p. 19 carry no words and are not counted |
| 35–39 | Tate's handwritten canonical forms (`β_i`, `γ_i`, « G of order 24 ») | same hand as pp. 2–13 |
| 40–63 | A. O. L. Atkin, « Congruences for modular forms » and « Congruence Hecke operators » | author's name on every leaf |
| 67, 69, 71, 73, 75, 77 | Bourbaki drafts n° 357, n° 380, and the SGA 4 « Avant-propos » draft (his ink corrections on p. 75 are editorial) | typed versos |
| 79–80 | « Liste des courbes elliptiques à multiplication complexe … » (exposé « X ») | typescript; his two pencil marks counted (63.25, 63.26) |
| 82–93 | « Courbes elliptiques : bibliographie » and « Formulaire (traduction libre d'un manuscrit inédit de Tate) » | title leaf |
| 96, 100 | a letter to him (9 March 1968), an unrelated typed leaf | — |

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `c₄`, `c₆`, `Δ`, `j`, `a₁`, `b₂` | the quantities of a Weierstrass equation | `WeierstrassCurve` (Mathlib) |
| « site modulaire » `M`; `M' = V(c₄)`, `M'' = V(c₆)`, `M^∞ = div Δ` | the moduli stack `M_{1,1}` over `ℤ` and its divisors `j = 0`, `j = 1728`, the cusp | the universal chart `Wu` over `ℤ[a₁, …, a₆]`, points `P₂`, `P₃` |
| `B_{μ₆}`, `B_{μ₄}` | classifying stacks | `iso_c₄_zero_iff`, `iso_c₆_zero_iff` |
| `M₃`, `μ₃^*` | level-3 moduli over the primitive cube roots of unity | the Hesse parameter of `Folder63.lean` |
| `G`, `B`, `G'`, `B'` | `GL(2, 𝔽₃)`, its Borel, `SL(2, 𝔽₃)`, its Borel | matrices over `ZMod 3` |
| `ω₁`, `ω₂`, `τ`; `η₁`, `η₂` | periods, `τ = ω₂/ω₁`; quasi-periods (`ηᵢ = ∫ x dz`, his sign) | pairs of complex numbers |
| `L`, `L⁻¹`, `V = L + L⁻¹`, `φ` | `H^{1,0}`, `H¹(O)`, `H¹_dR`, complex conjugation | periods, `wedge`, `cj` |
| `α`, `β` (p. 66) / `α`, `β` (p. 72) | two different pairs: `η + αω = βω̄`; `ω̄ = αω + βη` | `alphaP`; hypotheses of `p74_four_rho_sigma` |
| `ρ`, `σ` | `−(1/2i)∫ω∧ω̄` (the area), `−(1/2i)∫η∧η̄` | `rho` |

## 3. Results, in the order of the pages

Our transcription is `transcripts/63/batch-0{1,…,5}.fr.tex`; the second transcription is Book I
of an independent edition (scan = page + 1, checked on pp. 65, 70, 74, 76, 79, 95, 97, 99; it
has no scan of pp. 15–34, so 63.1–63.9 rest on our reading alone). The
modernised reading is `transcripts/63/63.modern.tex`; it already flags most slips. The folder has
few labels: a statement here is a pencil note with content, a boxed or displayed formula he
derives, or an assertion he sets out as a result; his questions are rows too.

**63.1 — pencil margin on Deligne's (1.8) (p. 20).** Over a field: elliptic iff $\Delta \neq 0$; multiplicative iff $\Delta = 0$, $c_4 \neq 0$ (equivalently $c_6 \neq 0$); additive iff $\Delta = c_4 = 0$, i.e. $\Delta = c_6 = 0$. Assumes: a field.
**Lean:** `margin20_multiplicative`, `margin20_additive`. Status: *proved*.
Hand probably his (transcription). The equivalences follow from $1728\Delta = c_4^3 - c_6^2$.

**63.2 — pencil « section unité ? » (p. 21).** Question against the universal curve of Deligne's Prop. 2.5.
**Lean:** none. Status: *not formalised*.
A question, no assertion.

**63.3 — pencil margin (p. 26).** $j = 0 \iff c_4 = 0$, $j = 12^3 \iff c_6 = 0$. Assumes: reduced base.
**Lean:** `margin26_j_eq_zero_iff`, `margin26_j_eq_twelve_cube_iff`, `j_sub_twelve_cube`. Status: *proved*.
The note names no base; with nilpotents only $c_4^3 = 0$, $c_6^2 = 0$ follow. « net » written over « non ramifié »: vocabulary, not counted.

**63.4 — pencil « faux si S non connexe » (p. 29).** Against Deligne's 6.9 (I): with $c_4$, $c_6$ invertible the automorphisms are only $\pm 1$. Assumes: $S$ not connected.
**Lean:** `margin29_extra_automorphism`. Status: *proved*.
His remark is right: over $\mathbb{Q}\times\mathbb{Q}$, $u = (1,-1)$ is an automorphism of $y^2 = x^3 + x + 1$. Deligne's statement is about the group scheme.

**63.5 — pencil « structure ? » (p. 29).** Against (V): the automorphism group of order 24 in characteristic 2.
**Lean:** none. Status: *not formalised*.
A question; its answer ($\mathrm{SL}(2, \mathbb{F}_3)$) is what p. 99 uses for $G' \simeq \mathrm{Aut}(E_a)$ (63.41).

**63.6 — pencil « pourquoi ? » (p. 31).** Against the typescript's remark that one could restrict to curves without additive fibres.
**Lean:** none. Status: *not formalised*.
A question.

**63.7 — boxed N.B. (p. 31).** On the modular site the divisors of $c_4$, $c_6$, $\Delta$ have multiplicity 1; that of $\Delta$ is smooth over $\mathbb{Z}$, those of $c_4$, $c_6$ except over 2 and 3.
**Lean:** `p95_multiplicities`. Status: *partial*.
Over 2 and 3 the failure of smoothness is 63.30, 63.32; the rest needs the moduli stack. Only the non-reduced fibres over 2 and 3 are in Lean (`p95_multiplicities`); multiplicity 1 and the smoothness of $\operatorname{div}\Delta$ are not. Since $\Delta$ is a unit on the stack of elliptic curves, « site modulaire » is the compactified one ($\operatorname{div}\Delta$ the cusp).

**63.8 — pencil, twice (p. 32).** The divisor of $a_1$ is smooth over $\mathbb{F}_2$; that of $b_2$ « sur $\mathbb{F}_2$ » (sic, for $\mathbb{F}_3$).
**Lean:** none. Status: *not formalised*.
In the Weierstrass chart $a_1$ is a coordinate; the stack is not in Mathlib.

**63.9 — five pencil questions (p. 33).** $a_1$, $b_2$ as Hasse–Witt forms; modular forms over any field or a DVR; Hasse–Witt in characteristic $p$; Serre's canonical lifting by universal formulas; explicit formal group law.
**Lean:** none. Status: *not formalised*.
Questions.

**63.10 — boxed normalisation (p. 65).** $x = \omega^{-2}x_2$, $y = \omega^{-3}y_3$, $\gamma_4 = \omega^{-4}g_4$, $\gamma_6 = \omega^{-6}g_6$ turn $y_3^2 = x_2^3 + g_4x_2 + g_6$ into $y^2 = x^3 + \gamma_4x + \gamma_6$.
**Lean:** `p65_normalisation`. Status: *proved*.

**63.11 — boxed (p. 65).** $dx = 2y\omega$ gives $dy = (3x^2 + \gamma_4)\omega$. Assumes: $y^2 = x^3 + \gamma_4x + \gamma_6$.
**Lean:** `p65_dy`, `p65_dy_div`. Status: *proved*.
For any derivation up to the factor $2y$ (`p65_dy`); dividing by it, for $2y$ a non-zero-divisor (`p65_dy_div`, GAP #426).

**63.12 (p. 65).** $\omega = dx/2y$, $\eta = x\omega$, periods $\omega_i$, $X^{an} \simeq \mathbb{C}/E(\omega_1,\omega_2)$, $x = \wp$, $y = -z^{-3} - \sum (z-a)^{-3}$, $\eta_i = \int x\,dz$.
**Lean:** `p65_x_y`, `p65_curve`. Status: *partial*.
With $x = \wp$, $y = -z^{-3} - \sum'(z-a)^{-3} = \wp'/2$ (`p65_x_y`) and $y^2 = x^3 - \frac{g_2}4x - \frac{g_3}4$ (`p65_curve`), GAP #426; $\omega$, $\eta$, the periods and the uniformisation are not in Mathlib. The sign before the second sum is read « $-$ » without certainty; it is right. The second sum should be $\sum'$ ($a = 0$ is already the $-z^{-3}$): a slip of the pen, in both transcriptions (the second shows a struck « 2 » before it).

**63.13 (p. 66).** $\eta + \alpha\omega = \beta\bar\omega$ and $\alpha = -(\bar\omega_1\eta_2 - \bar\omega_2\eta_1)/(\bar\omega_1\omega_2 - \bar\omega_2\omega_1)$. Assumes: periods.
**Lean:** `p66_alpha`. Status: *proved*.
Cramer's rule on the two periods.

**63.14 — margin NB (p. 66).** The denominator is $2i|\omega_1|^2\,\mathrm{Im}\,\tau \neq 0$.
**Lean:** `p66_denominator`. Status: *proved*.

**63.15 — NB (p. 66).** $\varpi = \alpha\omega^2$ is a canonical section of $\underline{\omega}^{2}$.
**Lean:** `p66_alpha_scale`. Status: *proved*.
Under $\omega \mapsto \lambda\omega$, $\eta \mapsto \lambda^{-1}\eta$ and $\alpha \mapsto \lambda^{-2}\alpha$.

**63.16 — Questions a), b) (p. 66).** When is $\alpha = 0$? when is $\alpha$ algebraic?.
**Lean:** none. Status: *not formalised*.
Questions. The reading: $\alpha$ is a multiple of $G_2^*(\tau)$, zero at $\tau = i$, $\rho$.

**63.17 (p. 68).** $\eta_1 = -3/\omega_1 + \omega_1^2\sum' a^{-2}(a-\omega_1)^{-1}$, and $\eta_2$ likewise. Assumes: lattice sums.
**Lean:** `p68_summand`, `p68_pair`, `p68_limit`, `p68_eta`. Status: *proved*.
With Weierstrass $\zeta$ (GAP #473), $\eta = [-\zeta]_u^{u+\omega}$ is $-3/\omega + \omega^2\sum'_{a \neq 0, \omega} a^{-2}(a-\omega)^{-1}$ for every nonzero period (`p68_eta`), by separating the terms $a = 0$, $a = \omega$ and letting $u \to 0$ as on the page. The index « $a \neq \omega_1$ » under $\eta_2$ is carried over from the line above ($a \neq \omega_2$ meant).

**63.18 (p. 70).** $\bar\omega_1\eta_2 - \bar\omega_2\eta_1$ as a lattice sum, then in $\tau$, and the closed form of $\alpha$. Assumes: lattice sums.
**Lean:** `p70_term`, `p70_corner`, `p70_minus_three`, `p70_tau_middle`, `p70_tau_summand`, `p70_page_middle_ne`, `p70_page_summand_ne`. Status: *corrected*.
The first two lines are right. Passing to $\tau$ the page drops the factor 3 of $-3(\vert \omega_1\vert ^2 - \vert \omega_2\vert ^2)/\omega_1\omega_2$ and writes $+m\vert \tau\vert ^2\tau^{-1}$ for $-m\vert \tau\vert ^2\tau^{-1}$; the next line changes the sign of $(n-1)\vert \tau\vert ^2\tau$ again. Refuted term by term (facsimile, viewed at 400 dpi, and both transcriptions agree: the transcription's « sans certitude » on the last term can be lifted); the equality of the full sums is not refuted in Lean. The series converge absolutely (terms $O(a^{-3})$): only the work keeps the full sums out.

**63.19 (p. 72).** $V = L + L^{-1}$, conjugation $\varphi$, $\bar x = \alpha(x) + \beta(x)$; $\langle\bar x, \bar y\rangle = \overline{\langle x, y\rangle}$ iff $\beta + \bar\beta = 0$.
**Lean:** `p72_beta_imaginary`. Status: *partial*.
On periods $\beta = \int\omega\wedge\bar\omega$ is purely imaginary; the abstract derivation (two heavily overwritten lines) is not formalised.

**63.20 (p. 74).** $\beta(\omega,\omega) = \int\omega\bar\omega = -2i|\omega_1|^2\mathrm{Im}\,\tau = |\omega_1|^2(\bar\tau - \tau)$; $\beta = -2i\rho$, $\rho = \int dx\wedge dy > 0$. Assumes: $\mathrm{Im}\,\tau > 0$.
**Lean:** `p74_beta`. Status: *proved*.

**63.21 — NB (p. 74).** $\gamma = -\alpha\beta^{-1} \in L^{\otimes 2}$ passes from the algebraic to the transcendental splitting; $(\alpha, \beta) \leftrightarrow (\beta, \gamma)$.
**Lean:** none. Status: *not formalised*.
A definition and a reformulation.

**63.22 (p. 74).** $4\rho\sigma = 1 - \alpha\bar\alpha$, $\sigma = -\frac{1}{2i}\int\eta_0\bar\eta_0$. Assumes: $\bar\omega = \alpha\omega + \beta\eta$.
**Lean:** `p74_four_rho_sigma`, `p74_page_false`. Status: *corrected*.
Exact form: $4\rho\sigma = \bar cc(\alpha\bar\alpha - 1)$, $c = \int\omega\wedge\eta$ (bilinearity, and $\beta c$ purely imaginary). The page's error is one global sign, whatever the normalisation of the pairing (it scales by $\bar cc > 0$); $\rho$ and $\sigma$ carry the same prefactor $-1/2i$ on the page (both transcriptions), and the page's identity would hold with $\sigma = +\frac1{2i}\int\eta_0\bar\eta_0$, $c = 1$. Refuted in Lean under every condition of pp. 72–74 ($\beta$ purely imaginary, $\rho > 0$, $c = 1$); for the curve itself at $\tau = i$ ($\alpha = 0$, $\sigma < 0$), by hand. Facsimile checked.

**63.23 (p. 76).** « Ainsi $0 \leq \alpha\bar\alpha \leq 1$ », $\alpha\bar\alpha = 1 - 4\rho\sigma$. Assumes: 63.22.
**Lean:** `p76_page_false`, `p76_bound_false`, `p74_four_rho_sigma`. Status: *corrected*.
No bound, whatever the sign of 63.22 ($\sigma$ has no sign either way). In Lean inside the setting of p. 72, under every condition of pp. 72–74: $\rho = 1$, $\beta = -2i$, $c = 1$, $4\rho\sigma = \bar cc(\alpha\bar\alpha - 1) = 4$, $\alpha\bar\alpha = 5$ (`p76_page_false`; `p76_bound_false` is the bare inequality). For the curve, with $\omega_1 = 1$: $\beta = \pm\mathrm{Im}\,\tau/\pi$, $\alpha = 1 - \beta\eta_1$, $\eta_1 \to \pm\pi^2/3$, so $\alpha\bar\alpha$ grows like $(\pi\,\mathrm{Im}\,\tau/3)^2$ (by hand, reading).

**63.24 (p. 76).** Normalising $\omega^{12} = \Delta$ fixes $\arg\alpha$ up to a sixth root of unity; $(\arg\alpha)^6$ canonical; how is it expressed in $j$?; $\rho$, $\sigma$ then fixed.
**Lean:** `p76_alpha_scale`, `p76_sixth_root`. Status: *partial*.
Ours reads a question (« comment … en fonction de $j$ ! », mostly illegible), the second transcription « déterminé directement en fonction de $j$ ! »: *reading to check* for that clause, which the page does not carry out either way. The reading gives $G_2^*(\tau)^6/\Delta(\tau)$, real-analytic, not holomorphic.

**63.25 — pencil « NB les $d$ sont premiers ! » (p. 79).** On the list $d = 1, 2, 3, 7, 11, 19, 43, 67, 163$ of a typescript.
**Lean:** `p79_d_prime`. Status: *proved*.
No $d$ of the list is composite: all are prime but $d = 1$, a unit (GAP #321), which is what the note says. Genus theory explains it: class number 1 is odd, so at most one prime divides the discriminant (by hand). Hand attributed to him with caution.

**63.26 — pencil « euclidiens » (p. 79).** Brace over $d = 1, 2, 3, 7, 11$.
**Lean:** none. Status: *not formalised*.
The rings of integers of $\mathbb{Q}(\sqrt{-d})$ for these $d$ are norm-Euclidean (classical; not checked here).

**63.27 (p. 95).** $\operatorname{div}(j)^+ = 3\operatorname{div}(c_4)$, $\operatorname{div}(j)^- = M^\infty$, $\operatorname{div}(j-12^3)^+ = 2\operatorname{div}(c_6)$, $M^\infty = \operatorname{div}\Delta$.
**Lean:** `j_mul_Δ`, `j_sub_mul_Δ`. Status: *partial*.
$j\Delta = c_4^3$, $(j - 12^3)\Delta = c_6^2$; divisors on the stack not formalised.

**63.28 (p. 95).** $\mathrm{cl}(\frac13\operatorname{div}(j)^+) = \omega^4$, $\mathrm{cl}(\frac12\operatorname{div}(j-12^3)^+) = \omega^6$, $\mathrm{cl}(M^\infty) = \omega^{12}$.
**Lean:** none. Status: *partial*.
The weights 4, 6, 12 of $c_4$, $c_6$, $\Delta$ are Mathlib's `variableChange_c₄`, `variableChange_c₆`, `variableChange_Δ`; Picard groups of stacks are not in Mathlib.

**63.28a — drawing (p. 95).** Labels of the drawing: automorphism group of order 24 at the point over 2, of order 12 at the point over 3; along the divisors of multiplicity 2 and 3, of order 4 and 6 in characteristic $\neq 2, 3$.
**Lean:** none. Status: *not formalised*.
True: they are Deligne's 6.9 (IV), (V) on p. 29 of this folder ($\mathrm{SL}(2,\mathbb{F}_3)$ of order 24; $12 = 4\cdot 3$; $\mu_4$, $\mu_6$). Automorphism groups of elliptic curves are not in Mathlib.

**63.29 — a) on $M' = V(c_4)$ (p. 95).** Over $\mathbb{Z}[\frac16]$, $M' \simeq B_{\mu_6}$: curves with $c_4 = 0$ are $\mu_6$-torsors (isomorphisms with $y^2 = x^3 + 1$); 72 curves over $\mathbb{Z}[\frac16]$, $H^1 \simeq \mathbb{Z}/6\times\mathbb{Z}/6\times\mathbb{Z}/2$. Assumes: 6 invertible.
**Lean:** `iso_c₄_zero_iff`, `c₄_c₆_of_shape`. Status: *partial*.
In Lean: $y^2 = x^3 + c \simeq y^2 = x^3 + c'$ iff $c' = u^{-6}c$. The count $2\cdot6\cdot6 = 72$ uses $\mathbb{Z}[\frac16]^\times = \pm2^{\mathbb{Z}}3^{\mathbb{Z}}$ and $\mathrm{Pic} = 0$ (by hand). The opening bracket « [NB » is not closed.

**63.30 — b) on $M'$ (p. 95).** The fibre of $M'$ at 2 has multiplicity 4, at 3 multiplicity 2; $M'$ ramified over $\mathbb{Z}$ exactly there; not regular at 2, regular at 3.
**Lean:** `p95_multiplicities`, `c₄_mem_P₂_sq`, `c₄_not_mem_P₃_sq`, `c₄_c₆_mem`. Status: *partial*.
$c_4 = a_1^4$ in characteristic 2, $b_2^2$ in characteristic 3; regularity is checked in the universal Weierstrass chart (smooth over the stack, not formalised).

**63.31 — a) on $M'' = V(c_6)$ (p. 95).** Over $\mathbb{Z}[\frac16]$, $M'' \simeq B_{\mu_4}$; 32 curves with $c_6 = 0$. Assumes: 6 invertible.
**Lean:** `iso_c₆_zero_iff`, `c₄_c₆_of_shape`. Status: *partial*.
Units modulo fourth powers, $2\cdot4\cdot4 = 32$ by hand.

**63.32 — b) on $M''$ (p. 95).** Multiplicity 6 at 2, 3 at 3; ramified exactly there; regular at neither.
**Lean:** `p95_multiplicities`, `c₆_mem_P₂_sq`, `c₆_mem_P₃_sq`. Status: *partial*.
As 63.30.

**63.33 (p. 97).** $M_3 \cap V(c_4)$ has exactly 4 irreducible components, meeting only over 2, one connected component, residue field $\mathbb{F}_4$. Assumes: level 3.
**Lean:** `factor`, `branch_mem`. Status: *partial*.
In the Hesse model the four branches $t = 0, -2, -2\zeta, -2\zeta^2$ meet at $a$ (existing `Folder63.lean`); that the Hesse family is $M_3$ is taken as given. The reason for the one connected component is illegible in ours; the second transcription reads it (63.33a).

**63.33a (p. 97).** Why there is one connected component: in characteristic 2 the automorphism group of a curve with $c_4 = 0$ is $\mathrm{SL}(2,\mathbb{Z}/3)$, and the bases of ${}_3E$ form two orbits under it (« rang géom. 1 »). Assumes: algebraically closed field.
**Lean:** none. Status: *reading to check*.
Second transcription only (`63_scan098`); ours is illegible there. True by count: 48 bases, $\mathrm{SL}(2,\mathbb{F}_3)$ of order 24 acting freely, two orbits (by hand). $\mathrm{Aut}(E) \simeq \mathrm{SL}(2,\mathbb{F}_3)$ is not in Lean.

**63.33b (p. 97).** « La courbe $E$ a bonne réduction » over the ring of integers of $\mu_3^*$, i.e. of $\mathbb{Q}(\sqrt[3]{1})$, « sans exclure 2 (ni 3 ?) ».
**Lean:** none. Status: *not formalised*.
His own question for 3. At 2 it holds for $y^2 + y = x^3$ ($\Delta = -27$, by hand); which $E$ is meant is read only in the second transcription (« $\mathbb{E}$ envisagé plus haut »). Reduction of curves over number rings is not in Mathlib.

**63.34 — « À examiner si … tangentes distinctes » (p. 97).** The question, the count $\mathrm{card}\,\mathbf{P}^1(\mathbb{F}_4) = 5$, the argument through $B'$ and $G' = \mathrm{SL}(2,\mathbb{Z}/3)$ « Donc les quatre … ».
**Lean:** none. Status: *not formalised*.
The verdict on the conclusion is 63.39. The argument fails at « $B'$ laisse chaque composante irréductible invariante » (both transcriptions): by p. 98 the components are indexed by $G/B$, so $G'$ permutes them as $G'/B'$, and $N_{G'}(B') = B'$ (four 3-Sylows in $\mathrm{SL}(2,\mathbb{F}_3)$, normalisers of order 6): $B'$ fixes one component and permutes the other three (by hand; in the Hesse model $t \mapsto \zeta t$ fixes $t = 0$ and permutes the others). « Donc les quatre … » is unsupported. Palimpsest; the order of the interline additions is uncertain.

**63.35 — Paramètres locaux a')–e) (p. 98).** $j$ off $M'\cup M''\cup M^\infty$; $1/j$ or $1/(j-12^3)$ off $M'\cup M''$; $c_4$ near $M'_6$; $c_6$ near $M''_6$; $a_1$ at the point over 2; $b_2$ at the point over 3.
**Lean:** none. Status: *not formalised*.
Étale coordinates on the stack.

**63.36 — Question (p. 98).** The complete local ring at the points with $c_4 = c_6 = 0$: $W[[t]]$, $t = a_1$ or $b_2$, and the equations of $c_4 = 0$, $c_6 = 0$.
**Lean:** none. Status: *not formalised*.
A question (deformation theory).

**63.37 (p. 98).** For $E$ with $c_4 = 0$, 6 invertible: a unique flag of ${}_3E$ invariant by $\mu_6$; reduction of $\mathrm{GL}(2,\mathbb{Z}/3)$ to the Borel; $M_3[\frac16]\cap V(c_4) \simeq \mu_3^*[\frac16]\times^B G$.
**Lean:** none. Status: *not formalised*.
Level structures are not in Mathlib.

**63.38 — margin (p. 98).** $G$ of order 48, $B$ 12, $G/B$ 4, $B/\mu_6$ 2, $\mu_6 = \mu_2\times\mu_3$, $G' = \mathrm{SL}(2,\mathbb{Z}/3)$ of order 24, $B'$ 6, $G'/B'$ 4.
**Lean:** `p98_card_GL`, `p98_card_B`, `p98_card_SL`, `p98_card_B'`, `p98_mu6`. Status: *proved*.
By `decide`.

**63.39 (p. 99).** The tangents of the components at $a$ are equal (« distinctes » struck); the tangent space splits as $V_1\times V_2$, $G'$ trivial on $V_2$, via $\mathbb{F}_4^*$ on $V_1$.
**Lean:** `tangents_distinct`, `involution_transvection`. Status: *suspect*.
In the Hesse model the four tangents are pairwise distinct and the splitting is not $G'$-stable (existing `Folder63.lean`, finding `63-level3-tangents-at-2`); that $c_4$ is $t(t^3+8)$ up to units there is taken as given, so the verdict stays *suspect* until it is in Lean. The page's own argument also breaks earlier, at the step on $B'$ (63.34). Both transcriptions read « égales ».

**63.40 (p. 99).** The kernel of the action of $G'$ on $V_1$ is the 2-subgroup $P'$, « d'indice 8 » (ours and the facsimile; the second transcription « d'ordre 8 »); image of order $[G':P'] = 3$, $G' \to \mathbb{F}_4^*$ onto, determined up to sign.
**Lean:** `p99_sylow_two`, `p99_sylow_two_index_ne_eight`. Status: *corrected*.
Facsimile at 500 dpi: « d'indice » (no « o » loop, unlike the « d'ordre » later on the line). His slip, corrected by his own next line $[G':P'] = 3$: order 8, index 3 (`p99_sylow_two`, `p99_sylow_two_index_ne_eight`). The subgroup reads « 2-sous-groupe invariant » (second transcription) rather than our « 2-Sylow »; it is the same subgroup ($Q_8$, normal). No statement of the page depends on it.

**63.41 — « Attention » (p. 99).** $\mu_3$ would lie in the centre of $G' \simeq \mathrm{Aut}(E_a)$, but the 3-Sylow of $G'$ is not central.
**Lean:** `p99_three_not_central`. Status: *partial*.
$G' \simeq \mathrm{Aut}(E_a)$ is not formalised; the paragraph before is struck.

## 4. Status table

| No. | Page | Label | Content | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|---|
| 63.1 | 20 | pencil margin on Deligne's (1.8) | over a field: elliptic iff $\Delta \neq 0$; multiplicative iff $\Delta = 0$, $c_4 \neq 0$ (equivalently $c_6 \neq 0$); additive iff $\Delta = c_4 = 0$, i.e. $\Delta = c_6 = 0$ | a field | `margin20_multiplicative`, `margin20_additive` | proved | Hand probably his (transcription). The equivalences follow from $1728\Delta = c_4^3 - c_6^2$. |
| 63.2 | 21 | pencil « section unité ? » | question against the universal curve of Deligne's Prop. 2.5 | — | — | not formalised | A question, no assertion. |
| 63.3 | 26 | pencil margin | $j = 0 \iff c_4 = 0$, $j = 12^3 \iff c_6 = 0$ | reduced base | `margin26_j_eq_zero_iff`, `margin26_j_eq_twelve_cube_iff`, `j_sub_twelve_cube` | proved | The note names no base; with nilpotents only $c_4^3 = 0$, $c_6^2 = 0$ follow. « net » written over « non ramifié »: vocabulary, not counted. |
| 63.4 | 29 | pencil « faux si S non connexe » | against Deligne's 6.9 (I): with $c_4$, $c_6$ invertible the automorphisms are only $\pm 1$ | $S$ not connected | `margin29_extra_automorphism` | proved | His remark is right: over $\mathbb{Q}\times\mathbb{Q}$, $u = (1,-1)$ is an automorphism of $y^2 = x^3 + x + 1$. Deligne's statement is about the group scheme. |
| 63.5 | 29 | pencil « structure ? » | against (V): the automorphism group of order 24 in characteristic 2 | — | — | not formalised | A question; its answer ($\mathrm{SL}(2, \mathbb{F}_3)$) is what p. 99 uses for $G' \simeq \mathrm{Aut}(E_a)$ (63.41). |
| 63.6 | 31 | pencil « pourquoi ? » | against the typescript's remark that one could restrict to curves without additive fibres | — | — | not formalised | A question. |
| 63.7 | 31 | boxed N.B. | on the modular site the divisors of $c_4$, $c_6$, $\Delta$ have multiplicity 1; that of $\Delta$ is smooth over $\mathbb{Z}$, those of $c_4$, $c_6$ except over 2 and 3 | — | `p95_multiplicities` | partial | Over 2 and 3 the failure of smoothness is 63.30, 63.32; the rest needs the moduli stack. Only the non-reduced fibres over 2 and 3 are in Lean (`p95_multiplicities`); multiplicity 1 and the smoothness of $\operatorname{div}\Delta$ are not. Since $\Delta$ is a unit on the stack of elliptic curves, « site modulaire » is the compactified one ($\operatorname{div}\Delta$ the cusp). |
| 63.8 | 32 | pencil, twice | the divisor of $a_1$ is smooth over $\mathbb{F}_2$; that of $b_2$ « sur $\mathbb{F}_2$ » (sic, for $\mathbb{F}_3$) | — | — | not formalised | In the Weierstrass chart $a_1$ is a coordinate; the stack is not in Mathlib. |
| 63.9 | 33 | five pencil questions | $a_1$, $b_2$ as Hasse–Witt forms; modular forms over any field or a DVR; Hasse–Witt in characteristic $p$; Serre's canonical lifting by universal formulas; explicit formal group law | — | — | not formalised | Questions. |
| 63.10 | 65 | boxed normalisation | $x = \omega^{-2}x_2$, $y = \omega^{-3}y_3$, $\gamma_4 = \omega^{-4}g_4$, $\gamma_6 = \omega^{-6}g_6$ turn $y_3^2 = x_2^3 + g_4x_2 + g_6$ into $y^2 = x^3 + \gamma_4x + \gamma_6$ | — | `p65_normalisation` | proved |  |
| 63.11 | 65 | boxed | $dx = 2y\omega$ gives $dy = (3x^2 + \gamma_4)\omega$ | $y^2 = x^3 + \gamma_4x + \gamma_6$ | `p65_dy`, `p65_dy_div` | proved | For any derivation up to the factor $2y$ (`p65_dy`); dividing by it, for $2y$ a non-zero-divisor (`p65_dy_div`, GAP #426). |
| 63.12 | 65 | — | $\omega = dx/2y$, $\eta = x\omega$, periods $\omega_i$, $X^{an} \simeq \mathbb{C}/E(\omega_1,\omega_2)$, $x = \wp$, $y = -z^{-3} - \sum (z-a)^{-3}$, $\eta_i = \int x\,dz$ | — | `p65_x_y`, `p65_curve` | partial | With $x = \wp$, $y = -z^{-3} - \sum'(z-a)^{-3} = \wp'/2$ (`p65_x_y`) and $y^2 = x^3 - \frac{g_2}4x - \frac{g_3}4$ (`p65_curve`), GAP #426; $\omega$, $\eta$, the periods and the uniformisation are not in Mathlib. The sign before the second sum is read « $-$ » without certainty; it is right. The second sum should be $\sum'$ ($a = 0$ is already the $-z^{-3}$): a slip of the pen, in both transcriptions (the second shows a struck « 2 » before it). |
| 63.13 | 66 | — | $\eta + \alpha\omega = \beta\bar\omega$ and $\alpha = -(\bar\omega_1\eta_2 - \bar\omega_2\eta_1)/(\bar\omega_1\omega_2 - \bar\omega_2\omega_1)$ | periods | `p66_alpha` | proved | Cramer's rule on the two periods. |
| 63.14 | 66 | margin NB | the denominator is $2i\vert \omega_1\vert ^2\,\mathrm{Im}\,\tau \neq 0$ | — | `p66_denominator` | proved |  |
| 63.15 | 66 | NB | $\varpi = \alpha\omega^2$ is a canonical section of $\underline{\omega}^{2}$ | — | `p66_alpha_scale` | proved | Under $\omega \mapsto \lambda\omega$, $\eta \mapsto \lambda^{-1}\eta$ and $\alpha \mapsto \lambda^{-2}\alpha$. |
| 63.16 | 66 | Questions a), b) | when is $\alpha = 0$? when is $\alpha$ algebraic? | — | — | not formalised | Questions. The reading: $\alpha$ is a multiple of $G_2^*(\tau)$, zero at $\tau = i$, $\rho$. |
| 63.17 | 68 | — | $\eta_1 = -3/\omega_1 + \omega_1^2\sum' a^{-2}(a-\omega_1)^{-1}$, and $\eta_2$ likewise | lattice sums | `p68_summand`, `p68_pair`, `p68_limit`, `p68_eta` | proved | With Weierstrass $\zeta$ (GAP #473), $\eta = [-\zeta]_u^{u+\omega}$ is $-3/\omega + \omega^2\sum'_{a \neq 0, \omega} a^{-2}(a-\omega)^{-1}$ for every nonzero period (`p68_eta`), by separating the terms $a = 0$, $a = \omega$ and letting $u \to 0$ as on the page. The index « $a \neq \omega_1$ » under $\eta_2$ is carried over from the line above ($a \neq \omega_2$ meant). |
| 63.18 | 70 | — | $\bar\omega_1\eta_2 - \bar\omega_2\eta_1$ as a lattice sum, then in $\tau$, and the closed form of $\alpha$ | lattice sums | `p70_term`, `p70_corner`, `p70_minus_three`, `p70_tau_middle`, `p70_tau_summand`, `p70_page_middle_ne`, `p70_page_summand_ne` | corrected | The first two lines are right. Passing to $\tau$ the page drops the factor 3 of $-3(\vert \omega_1\vert ^2 - \vert \omega_2\vert ^2)/\omega_1\omega_2$ and writes $+m\vert \tau\vert ^2\tau^{-1}$ for $-m\vert \tau\vert ^2\tau^{-1}$; the next line changes the sign of $(n-1)\vert \tau\vert ^2\tau$ again. Refuted term by term (facsimile, viewed at 400 dpi, and both transcriptions agree: the transcription's « sans certitude » on the last term can be lifted); the equality of the full sums is not refuted in Lean. The series converge absolutely (terms $O(a^{-3})$): only the work keeps the full sums out. |
| 63.19 | 72 | — | $V = L + L^{-1}$, conjugation $\varphi$, $\bar x = \alpha(x) + \beta(x)$; $\langle\bar x, \bar y\rangle = \overline{\langle x, y\rangle}$ iff $\beta + \bar\beta = 0$ | — | `p72_beta_imaginary` | partial | On periods $\beta = \int\omega\wedge\bar\omega$ is purely imaginary; the abstract derivation (two heavily overwritten lines) is not formalised. |
| 63.20 | 74 | — | $\beta(\omega,\omega) = \int\omega\bar\omega = -2i\vert \omega_1\vert ^2\mathrm{Im}\,\tau = \vert \omega_1\vert ^2(\bar\tau - \tau)$; $\beta = -2i\rho$, $\rho = \int dx\wedge dy > 0$ | $\mathrm{Im}\,\tau > 0$ | `p74_beta` | proved |  |
| 63.21 | 74 | NB | $\gamma = -\alpha\beta^{-1} \in L^{\otimes 2}$ passes from the algebraic to the transcendental splitting; $(\alpha, \beta) \leftrightarrow (\beta, \gamma)$ | — | — | not formalised | A definition and a reformulation. |
| 63.22 | 74 | — | $4\rho\sigma = 1 - \alpha\bar\alpha$, $\sigma = -\frac{1}{2i}\int\eta_0\bar\eta_0$ | $\bar\omega = \alpha\omega + \beta\eta$ | `p74_four_rho_sigma`, `p74_page_false` | corrected | Exact form: $4\rho\sigma = \bar cc(\alpha\bar\alpha - 1)$, $c = \int\omega\wedge\eta$ (bilinearity, and $\beta c$ purely imaginary). The page's error is one global sign, whatever the normalisation of the pairing (it scales by $\bar cc > 0$); $\rho$ and $\sigma$ carry the same prefactor $-1/2i$ on the page (both transcriptions), and the page's identity would hold with $\sigma = +\frac1{2i}\int\eta_0\bar\eta_0$, $c = 1$. Refuted in Lean under every condition of pp. 72–74 ($\beta$ purely imaginary, $\rho > 0$, $c = 1$); for the curve itself at $\tau = i$ ($\alpha = 0$, $\sigma < 0$), by hand. Facsimile checked. |
| 63.23 | 76 | — | « Ainsi $0 \leq \alpha\bar\alpha \leq 1$ », $\alpha\bar\alpha = 1 - 4\rho\sigma$ | 63.22 | `p76_page_false`, `p76_bound_false`, `p74_four_rho_sigma` | corrected | No bound, whatever the sign of 63.22 ($\sigma$ has no sign either way). In Lean inside the setting of p. 72, under every condition of pp. 72–74: $\rho = 1$, $\beta = -2i$, $c = 1$, $4\rho\sigma = \bar cc(\alpha\bar\alpha - 1) = 4$, $\alpha\bar\alpha = 5$ (`p76_page_false`; `p76_bound_false` is the bare inequality). For the curve, with $\omega_1 = 1$: $\beta = \pm\mathrm{Im}\,\tau/\pi$, $\alpha = 1 - \beta\eta_1$, $\eta_1 \to \pm\pi^2/3$, so $\alpha\bar\alpha$ grows like $(\pi\,\mathrm{Im}\,\tau/3)^2$ (by hand, reading). |
| 63.24 | 76 | — | normalising $\omega^{12} = \Delta$ fixes $\arg\alpha$ up to a sixth root of unity; $(\arg\alpha)^6$ canonical; how is it expressed in $j$?; $\rho$, $\sigma$ then fixed | — | `p76_alpha_scale`, `p76_sixth_root` | partial | Ours reads a question (« comment … en fonction de $j$ ! », mostly illegible), the second transcription « déterminé directement en fonction de $j$ ! »: *reading to check* for that clause, which the page does not carry out either way. The reading gives $G_2^*(\tau)^6/\Delta(\tau)$, real-analytic, not holomorphic. |
| 63.25 | 79 | pencil « NB les $d$ sont premiers ! » | on the list $d = 1, 2, 3, 7, 11, 19, 43, 67, 163$ of a typescript | — | `p79_d_prime` | proved | No $d$ of the list is composite: all are prime but $d = 1$, a unit (GAP #321), which is what the note says. Genus theory explains it: class number 1 is odd, so at most one prime divides the discriminant (by hand). Hand attributed to him with caution. |
| 63.26 | 79 | pencil « euclidiens » | brace over $d = 1, 2, 3, 7, 11$ | — | — | not formalised | The rings of integers of $\mathbb{Q}(\sqrt{-d})$ for these $d$ are norm-Euclidean (classical; not checked here). |
| 63.27 | 95 | — | $\operatorname{div}(j)^+ = 3\operatorname{div}(c_4)$, $\operatorname{div}(j)^- = M^\infty$, $\operatorname{div}(j-12^3)^+ = 2\operatorname{div}(c_6)$, $M^\infty = \operatorname{div}\Delta$ | — | `j_mul_Δ`, `j_sub_mul_Δ` | partial | $j\Delta = c_4^3$, $(j - 12^3)\Delta = c_6^2$; divisors on the stack not formalised. |
| 63.28 | 95 | — | $\mathrm{cl}(\frac13\operatorname{div}(j)^+) = \omega^4$, $\mathrm{cl}(\frac12\operatorname{div}(j-12^3)^+) = \omega^6$, $\mathrm{cl}(M^\infty) = \omega^{12}$ | — | — | partial | The weights 4, 6, 12 of $c_4$, $c_6$, $\Delta$ are Mathlib's `variableChange_c₄`, `variableChange_c₆`, `variableChange_Δ`; Picard groups of stacks are not in Mathlib. |
| 63.28a | 95 | drawing | labels of the drawing: automorphism group of order 24 at the point over 2, of order 12 at the point over 3; along the divisors of multiplicity 2 and 3, of order 4 and 6 in characteristic $\neq 2, 3$ | — | — | not formalised | True: they are Deligne's 6.9 (IV), (V) on p. 29 of this folder ($\mathrm{SL}(2,\mathbb{F}_3)$ of order 24; $12 = 4\cdot 3$; $\mu_4$, $\mu_6$). Automorphism groups of elliptic curves are not in Mathlib. |
| 63.29 | 95 | a) on $M' = V(c_4)$ | over $\mathbb{Z}[\frac16]$, $M' \simeq B_{\mu_6}$: curves with $c_4 = 0$ are $\mu_6$-torsors (isomorphisms with $y^2 = x^3 + 1$); 72 curves over $\mathbb{Z}[\frac16]$, $H^1 \simeq \mathbb{Z}/6\times\mathbb{Z}/6\times\mathbb{Z}/2$ | 6 invertible | `iso_c₄_zero_iff`, `c₄_c₆_of_shape` | partial | In Lean: $y^2 = x^3 + c \simeq y^2 = x^3 + c'$ iff $c' = u^{-6}c$. The count $2\cdot6\cdot6 = 72$ uses $\mathbb{Z}[\frac16]^\times = \pm2^{\mathbb{Z}}3^{\mathbb{Z}}$ and $\mathrm{Pic} = 0$ (by hand). The opening bracket « [NB » is not closed. |
| 63.30 | 95 | b) on $M'$ | the fibre of $M'$ at 2 has multiplicity 4, at 3 multiplicity 2; $M'$ ramified over $\mathbb{Z}$ exactly there; not regular at 2, regular at 3 | — | `p95_multiplicities`, `c₄_mem_P₂_sq`, `c₄_not_mem_P₃_sq`, `c₄_c₆_mem` | partial | $c_4 = a_1^4$ in characteristic 2, $b_2^2$ in characteristic 3; regularity is checked in the universal Weierstrass chart (smooth over the stack, not formalised). |
| 63.31 | 95 | a) on $M'' = V(c_6)$ | over $\mathbb{Z}[\frac16]$, $M'' \simeq B_{\mu_4}$; 32 curves with $c_6 = 0$ | 6 invertible | `iso_c₆_zero_iff`, `c₄_c₆_of_shape` | partial | Units modulo fourth powers, $2\cdot4\cdot4 = 32$ by hand. |
| 63.32 | 95 | b) on $M''$ | multiplicity 6 at 2, 3 at 3; ramified exactly there; regular at neither | — | `p95_multiplicities`, `c₆_mem_P₂_sq`, `c₆_mem_P₃_sq` | partial | As 63.30. |
| 63.33 | 97 | — | $M_3 \cap V(c_4)$ has exactly 4 irreducible components, meeting only over 2, one connected component, residue field $\mathbb{F}_4$ | level 3 | `factor`, `branch_mem` | partial | In the Hesse model the four branches $t = 0, -2, -2\zeta, -2\zeta^2$ meet at $a$ (existing `Folder63.lean`); that the Hesse family is $M_3$ is taken as given. The reason for the one connected component is illegible in ours; the second transcription reads it (63.33a). |
| 63.33a | 97 | — | why there is one connected component: in characteristic 2 the automorphism group of a curve with $c_4 = 0$ is $\mathrm{SL}(2,\mathbb{Z}/3)$, and the bases of ${}_3E$ form two orbits under it (« rang géom. 1 ») | algebraically closed field | — | reading to check | Second transcription only (`63_scan098`); ours is illegible there. True by count: 48 bases, $\mathrm{SL}(2,\mathbb{F}_3)$ of order 24 acting freely, two orbits (by hand). $\mathrm{Aut}(E) \simeq \mathrm{SL}(2,\mathbb{F}_3)$ is not in Lean. |
| 63.33b | 97 | — | « La courbe $E$ a bonne réduction » over the ring of integers of $\mu_3^*$, i.e. of $\mathbb{Q}(\sqrt[3]{1})$, « sans exclure 2 (ni 3 ?) » | — | — | not formalised | His own question for 3. At 2 it holds for $y^2 + y = x^3$ ($\Delta = -27$, by hand); which $E$ is meant is read only in the second transcription (« $\mathbb{E}$ envisagé plus haut »). Reduction of curves over number rings is not in Mathlib. |
| 63.34 | 97 | « À examiner si … tangentes distinctes » | the question, the count $\mathrm{card}\,\mathbf{P}^1(\mathbb{F}_4) = 5$, the argument through $B'$ and $G' = \mathrm{SL}(2,\mathbb{Z}/3)$ « Donc les quatre … » | — | — | not formalised | The verdict on the conclusion is 63.39. The argument fails at « $B'$ laisse chaque composante irréductible invariante » (both transcriptions): by p. 98 the components are indexed by $G/B$, so $G'$ permutes them as $G'/B'$, and $N_{G'}(B') = B'$ (four 3-Sylows in $\mathrm{SL}(2,\mathbb{F}_3)$, normalisers of order 6): $B'$ fixes one component and permutes the other three (by hand; in the Hesse model $t \mapsto \zeta t$ fixes $t = 0$ and permutes the others). « Donc les quatre … » is unsupported. Palimpsest; the order of the interline additions is uncertain. |
| 63.35 | 98 | Paramètres locaux a')–e) | $j$ off $M'\cup M''\cup M^\infty$; $1/j$ or $1/(j-12^3)$ off $M'\cup M''$; $c_4$ near $M'_6$; $c_6$ near $M''_6$; $a_1$ at the point over 2; $b_2$ at the point over 3 | — | — | not formalised | Étale coordinates on the stack. |
| 63.36 | 98 | Question | the complete local ring at the points with $c_4 = c_6 = 0$: $W[[t]]$, $t = a_1$ or $b_2$, and the equations of $c_4 = 0$, $c_6 = 0$ | — | — | not formalised | A question (deformation theory). |
| 63.37 | 98 | — | for $E$ with $c_4 = 0$, 6 invertible: a unique flag of ${}_3E$ invariant by $\mu_6$; reduction of $\mathrm{GL}(2,\mathbb{Z}/3)$ to the Borel; $M_3[\frac16]\cap V(c_4) \simeq \mu_3^*[\frac16]\times^B G$ | — | — | not formalised | Level structures are not in Mathlib. |
| 63.38 | 98 | margin | $G$ of order 48, $B$ 12, $G/B$ 4, $B/\mu_6$ 2, $\mu_6 = \mu_2\times\mu_3$, $G' = \mathrm{SL}(2,\mathbb{Z}/3)$ of order 24, $B'$ 6, $G'/B'$ 4 | — | `p98_card_GL`, `p98_card_B`, `p98_card_SL`, `p98_card_B'`, `p98_mu6` | proved | By `decide`. |
| 63.39 | 99 | — | the tangents of the components at $a$ are equal (« distinctes » struck); the tangent space splits as $V_1\times V_2$, $G'$ trivial on $V_2$, via $\mathbb{F}_4^*$ on $V_1$ | — | `tangents_distinct`, `involution_transvection` | suspect | In the Hesse model the four tangents are pairwise distinct and the splitting is not $G'$-stable (existing `Folder63.lean`, finding `63-level3-tangents-at-2`); that $c_4$ is $t(t^3+8)$ up to units there is taken as given, so the verdict stays *suspect* until it is in Lean. The page's own argument also breaks earlier, at the step on $B'$ (63.34). Both transcriptions read « égales ». |
| 63.40 | 99 | — | the kernel of the action of $G'$ on $V_1$ is the 2-subgroup $P'$, « d'indice 8 » (ours and the facsimile; the second transcription « d'ordre 8 »); image of order $[G':P'] = 3$, $G' \to \mathbb{F}_4^*$ onto, determined up to sign | — | `p99_sylow_two`, `p99_sylow_two_index_ne_eight` | corrected | Facsimile at 500 dpi: « d'indice » (no « o » loop, unlike the « d'ordre » later on the line). His slip, corrected by his own next line $[G':P'] = 3$: order 8, index 3 (`p99_sylow_two`, `p99_sylow_two_index_ne_eight`). The subgroup reads « 2-sous-groupe invariant » (second transcription) rather than our « 2-Sylow »; it is the same subgroup ($Q_8$, normal). No statement of the page depends on it. |
| 63.41 | 99 | « Attention » | $\mu_3$ would lie in the centre of $G' \simeq \mathrm{Aut}(E_a)$, but the 3-Sylow of $G'$ is not central | — | `p99_three_not_central` | partial | $G' \simeq \mathrm{Aut}(E_a)$ is not formalised; the paragraph before is struck. |

## 5. Divergences and doubts

1. **False** (63.22, 63.23, pp. 74, 76). `4ρσ = 1 − αᾱ` and `0 ≤ αᾱ ≤ 1`: the facsimile has them
   as transcribed. The right relation is `4ρσ = |c|²(αᾱ − 1)` with `c = ∫ ω ∧ η`, whatever the
   normalisation of the pairing: one global sign, which would disappear with `σ` defined by
   `+1/2i`; `σ` has no sign, so the bound of p. 76 fails either way. In Lean in the
   linear-algebra setting of p. 72, under every condition of pp. 72–74 (`p76_page_false`);
   for the curve itself (`η = x dx/2y`) at `τ = i` and for large `Im τ`, by hand (the reading's
   footnote, with `G₂^*`).
2. **Slips** (63.18, p. 70). The factor 3 of the middle term disappears in the line in `τ`, and the
   sign of `m|τ|²τ⁻¹` is wrong, then that of `(n − 1)|τ|²τ` in the next line; the closed form of
   `α` inherits both. Facsimile and second transcription agree with ours.
3. **Slip** (63.40, p. 99): ours « d'indice 8 », the second « d'ordre 8 ». The facsimile favours
   « d'indice » (and the second transcription's « 2-sous-groupe invariant » for our « 2-Sylow »):
   his slip, corrected by his own next line `[G′ : P′] = 3`. *Corrected*.
4. **Suspect** (63.39, p. 99). « tangentes … sont égales » (both transcriptions): in the Hesse
   model the four tangents are distinct (`Folder63.lean`, finding `63-level3-tangents-at-2`,
   marked refuted there). The register keeps *suspect* because the identification of the Hesse
   family with `M₃` and `c₄ ∝ t(t³ + 8)` are taken as given in Lean. The argument of p. 97
   (63.34) breaks before that, at « `B′` laisse chaque composante irréductible invariante »: the
   components form the `G′`-set `G′/B′` (p. 98) and `N_{G′}(B′) = B′`, so `B′` fixes only one.
5. **Attribution** (63.1–63.9, 63.25, 63.26). The pencil hand on Deligne's typescript and on the
   CM list « looks like his » (transcription); not certain.
6. **Sic** (63.8, p. 32): « lisse sur `𝔽₂` » under `b₂`, for `𝔽₃`.
7. **Existing Lean** (`Folder63.lean`): `factor`, `tangents_distinct`, `involution_transvection`
   carry `@[montpellier "63, 97–99"]`; they are statements of the Hesse model, not of the page,
   and belong to 63.33 and 63.39 (the model's evidence for the page's count, and its
   counterexample to « égales »; kept). In `Folder63Periods.lean` the pure correction
   `p74_four_rho_sigma` lost its page attribute in GAP #323, as `p70_tau_middle`,
   `p70_tau_summand` have none.
