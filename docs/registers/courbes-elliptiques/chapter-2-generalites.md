# Chapter 2 — The old general draft (folder 62)

*Courbes elliptiques (généralités – vieille rédaction)*: handwritten notes, undated (the archive:
« à partir de 1963 »; the typed versos are Bourbaki drafts of 1957), folder 62, 96 pages. Lean:
`Grothendieck/AlgebraicGeometry/Folder62.lean`, `Folder62Formulaire.lean`,
`Folder62Classical.lean` (GAP #317), `Folder62Zeta.lean` (GAP #473, #477), `Folder62Jacobi.lean`,
`Folder62JacobiModulus.lean`, `Folder62JacobiTheta.lean`, `Folder62JacobiReal.lean` (GAP #572),
`Folder62Addition.lean`, `Folder62JacobiComplements.lean`, `Folder62JacobiFirst.lean`,
`Folder62ThetaComplements.lean`, `Folder62ThetaNull.lean` (GAP #573),
`Folder62Inversion.lean` (GAP #574, #576), `Folder62Modular.lean` (GAP #576),
`Folder62Elliptic.lean` (GAP #577), `Folder62Rational.lean` (GAP #581),
`Folder62PeriodGroup.lean`, `Folder62SigmaFourier.lean` (GAP #593).
[Back to the register](README.md).

## 1. What the chapter does

Two layers. **Pages 3–57** (« Modules des courbes elliptiques »): an elliptic curve `C` over a
locally noetherian `S` through the sheaves `𝓔ₙ = f_*(𝓛^{⊗n})` of the unit section (Riemann–Roch,
the filtration and its graded pieces, Proposition 3 on derivations in characteristic `p`), the
embedding in `P(𝓔₃)` and the equation in a « base spéciale », the scheme `𝔐` that represents
curves with a special base and its triangular group, a finer normalisation; the symmetry and the
cubic `y³ + ay² + by + c` of the 2-torsion (p. 15); scratch on the cubic and its invariant
(pp. 18–24); the six substitutions of the cross-ratio, the involution `σ`, the quotients of `P¹`
by `ℤ/3` and `𝔖₃` and the formula `j = −(1/27)((t+1)(2t−1)(t−2)/t(t−1))²` (pp. 27–39); conics with
an étale trisection and their invariant (pp. 41–53). **Pages 58–96** (« Théorie transcendante
(Généralités classiques) »): two older drafts of the classical theory — Théorèmes I–V, `℘`, `ζ`,
`σ`, Hermite, Jacobi, the addition formulas, Legendre's `sn`, `cn`, `dn` through `℘` and `σ`
(pp. 59–73); then the field of elliptic functions, `℘` and `℘'`, `ζ`, `σ`, the `Θ` functions, the
modular function `J`, Legendre's functions and their table (pp. 74–96).

Mathlib has Weierstrass curves, Möbius matrices, `℘`, `℘'`, `G n`, `g₂`, `g₃`, the differential
equation, Liouville's theorem, Jacobi's `θ`; it has no curves over a base, Riemann–Roch,
Brauer–Severi schemes, `ζ`, `σ`, quasi-periods, `sn`, `cn`, `dn`, residues on a parallelogram. In
Lean (GAP #317): the formulas of pp. 13–56 (the group of p. 13, the symmetry, the discriminant,
the cubic and its invariant, the cross-ratio, the full table of `𝔖₃`, `σ`, the quotient maps
`f`, `g` and `σ' = 1/s`); of the classical part, Théorème I, the differential equation (Mathlib),
the algebraic cores of Legendre through `℘`, (13), the quasi-periodicity of `Θ` term by term, the
recapitulation of `g₂`, `g₃`, `J` at the hexagonal lattice, the case `k = 1`, and the
consistency of the addition formulas. The second pass (GAP #426, #430, #443, #446, #449, #457,
#459, #466, #473, #477) added the values and closure of elliptic functions (p. 60), the derivatives of `℘`
and its uniqueness by Liouville (p. 61), Weierstrass `ζ`, defined by its series, with the
quasi-periods (pp. 61–62, 80), Weierstrass `σ` as a product with
its quasi-periodicity (pp. 63, 81–82), the series of `℘` and the coefficients (7) from it (pp. 78–80),
the homogeneity and modular invariance of `J`, the holomorphy in `τ` of `g₂`, `g₃` through
Mathlib's Eisenstein series, `Δ ≠ 0` through Mathlib's `η²⁴` and so the holomorphy of `J`
(p. 91), `J(i) = 1` (p. 92), `Θ` through Mathlib's `jacobiTheta₂` with (6), (7), the heat
equation (9) and (10)–(12 bis) (pp. 86–87), and the six automorphisms of `P¹` over a field
(p. 27). Mathlib still has no `σᵢ`, `sn`, `cn`, `dn`: GAP #572 defines them from its own `ζ` and
`σ`, for a lattice with half-periods `ω₁`, `ω₂`, `ω₃`, as on the pages (`σᵢ` by (25), p. 83,
`sn₁ = σ/σ₁`, `cn₁ = σ₂/σ₁`, `dn₁ = σ₃/σ₁`; `sn`, `cn`, `dn` when `e₂ − e₁ = 1`), and proves
Legendre's relation (pp. 62, 80), `℘u − ℘v` through `σ` (pp. 64, 82), the properties of `σᵢ`
(pp. 83–84), the tables, zeros, poles, residues, values and derivatives (pp. 65–73, 93–94), the
uniqueness of `sn` (p. 65), the Taylor coefficients (p. 93), the passages to `℘`, `σ` and `Θ`
(pp. 85, 88, 95, 96), the zeros of `Θ` (p. 85), `K` and `K'` as integrals in the real case (pp. 93–95)
and the addition formulas (p. 96). GAP #573 adds the addition and duplication formulas of `ζ` and `℘`
(pp. 64, 82, 83), formula (1) of p. 65, the zeros of `℘'` (p. 78), the expansion of `σ` (p. 81), the
exact periods of `σᵢ/σ`, `sn`, `cn`, `dn` and the orders 2 and 4 (pp. 84, 94), the characterisation of
`Θ` (p. 85), and the `eᵢ`, `η₁` and `Θ'0` through the `Θᵢ` at `0` (p. 89). What concerns `sn`, `cn`, `dn`
starts from a lattice; GAP #574 proves that every `k` with `k² ≠ 0, 1` comes from one, hence the
existence of `sn` for a given `k` (p. 65), from the fact that `J` takes all values (p. 91). It also
gives a lattice for all `g₂`, `g₃` with `g₂³ − 27g₃² ≠ 0` (p. 91; the page deduces the values of `J`
from this, Lean the converse) and for all distinct `eᵢ` of sum 0 (p. 90). GAP #576 proves that `J(τ)`
determines `τ` up to the modular group, its local injectivity and the two classes of fixed points
(p. 92), and that for `0 < k < 1` the integrals `K`, `K'` give the lattice of `k` (p. 93). GAP #577
proves the general theorems on zeros, poles and residues (pp. 60, 74), Hermite's
formula (pp. 62, 81) and Jacobi's (pp. 64, 82), without contour integrals, from `ζ`, `σ` and
Legendre's relation. GAP #581 describes the field of elliptic functions: the even ones are the rational
functions of `℘`, the others `R₁(℘) + ℘'R₂(℘)`, a field of degree 2 over `ℂ(℘)` (pp. 75–78), hence Théorème V
(p. 60) and the finite degree over `ℂ(f)` (p. 74). GAP #593 proves that the periods of a non-constant elliptic function form
a lattice and that the field is that of the meromorphic functions on `ℂ/𝔓` (p. 74), and the Fourier expansion
of `σ` (p. 84). Thirteen formulas are false as written and corrected or refuted in Lean (pp. 18, 20,
63, 64, 69, 71, 72, 82, 84, 89, 90, 92, 93); on pp. 68, 86–88 and 94 five more fail as read or as written and
are corrected in Lean, that of p. 68 being the list of periods of `dn` (62.90). No statement of the folder is
*suspect* any more.

### Not his text, or no statement (outside the count)

| Pages | What |
|---|---|
| 1, 58 | covers « Courbes elliptiques », « Théorie transcendante (Généralités classiques) » |
| 2, 17, 26, 55 | blank |
| 19, 21, 23, 25, 28–40 (even), 42, 44–54 (even) | typed leaves of Bourbaki n° 276 and n° 272 (finding `62-bourbaki-versos`); the pencil words on pp. 21, 23, 42, which bear on those texts, are counted as 62.29a, 62.31a, 62.53a |
| 46 | his jottings `(0,1,∞)`, `(x′,x″)`, `(2,½,−1)`: the three special orbits, no statement |
| 7 | two corollaries in a cancelled frame |
| 76 | a cancelled page (a lemma on poles; the proof of e) goes on p. 77) |

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| `C/S`, `s`, `𝓛 = 𝓛_{C/S}`, `𝓔ₙ`, `𝓛ₙ` | elliptic curve, unit section, Lie sheaf (`ω⁻¹`), `f_*O(nD)`, graded pieces | — |
| « base spéciale » of `𝓔₃`; `x`, `y` on pp. 8–16 | basis `1, y, x` with `x` of pole order 3 and `y` of order 2 (the reverse of today's use) | — |
| `φ, ψ, λ, μ, ν` (p. 27) | the substitutions `1 − 1/t`, `1/(1 − t)`, `1/t`, `1 − t`, `t/(t − 1)` | `Mphi`, `Mpsi`, `Mlam`, `Mmu`, `Mnu`; `φ`, `ψ`, `lam`, `mu`, `nu` |
| `σ` (p. 27), `σ'`, `σ''` | `t ↦ (t − 2)/(2t − 1)` and its images | `Folder62.kappa`, `Msig` |
| `x'`, `x''`, `S̄` | primitive sixth roots of unity | `p37_roots` |
| `f`, `g`, `j` (pp. 35–39) | `P¹ → P¹/(ℤ/3) → P¹/𝔖₃`; his `j = 1 − j_cl/1728` | `f`, `Folder62.j` |
| `𝔓`, `ωᵢ` (pp. 74–96) | lattice `2ω₁ℤ + 2ω₂ℤ`, half-periods | `PeriodPair` (Mathlib) |
| `cₖ` | Laurent coefficients of `℘`, `c₁ = 3G₄`, `c₂ = 5G₆` | `PeriodPair.G` |
| `Θ(v|t)` | Jacobi's `ϑ₁` up to normalisation | `Θ` |
| `Θ₁`, `Θ₂`, `Θ₃` (pp. 88–96) | Jacobi's `ϑ₂`, `ϑ₀`, `ϑ₃` | `Θ₁`, `Θ₂`, `Θ₃` |
| `ω₁`, `ω₂`, `ω₃ = −ω₁ − ω₂`; `eᵢ`, `ηᵢ` | half-periods, `℘ωᵢ`, `ζωᵢ` | `hω₁`, `hω₂`, `hω₃`; `e₁`, `e₂`, `e₃`, `η` |
| `σᵢ` (p. 83) | Weierstrass's `σᵢ` | `sigmaAt` |
| `sn₁`, `cn₁`, `dn₁`, `k₁` (pp. 70–73); `sn`, `cn`, `dn`, `k` | Jacobi's functions, any lattice; the same for `e₂ − e₁ = 1`, with `ω₁ = iK'`, `ω₂ = K` | `sn₁`, `cn₁`, `dn₁`, `k₁`; `IsLegendre` |

The invariant `j` of pp. 18–53 is his: `j = 0` on the orbit `{−1, 2, ½}`, `j = 1` at the roots of
`t² − t + 1`, `j = ∞` at `{0, 1, ∞}`; it is `1 − j_cl/1728`. Page 24 uses the classical one.

## 3. Results, in the order of the pages

Our transcription is `transcripts/62/batch-0{1,…,5}.fr.tex`; the second transcription is Book I
of an independent edition (scan = page + 1, checked on pp. 3, 18, 22, 92, 93). The modernised
reading is `transcripts/62/62.modern.tex`; most of its footnotes are verifications of the formulas
of pp. 59–96, several numerical. A statement here is a labelled one (Proposition, Corollaire,
Théorème, a numbered formula), a boxed formula, or an assertion set out as a result; a formula run
that the page numbers together and that stands or falls together is one row.

**62.1 (p. 3).** $s^*(\underline{L}) \simeq \mathcal{L}_{C/S}$ (Lie sheaf), $\underline{V}_{C/S} = f^*\mathcal{L}$, $s^*(\underline{L}^{\otimes n}) \simeq \mathcal{L}^{\otimes n}$. Assumes: $C/S$ elliptic, $S$ loc. noetherian.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.2 (p. 3).** The section $\sigma$ of $\underline{L}$ gives injections $\underline{L}^{\otimes n} \to \underline{L}^{\otimes n+1}$, $\mathcal{E}_n = f_*(\underline{L}^{\otimes n})$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.3 — Proposition 1 (p. 4).** $\underline{L}^{\otimes n}$ cohomologically flat; $f_*$ locally free of rank 0 ($n<0$), 1 ($n = 0, 1$), $n$ ($n \geq 1$); ample iff $n \geq 1$, very ample iff $n \geq 3$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib); Riemann–Roch.

**62.4 — Proposition (p. 5).** $\mathcal{E}_0 = \mathcal{E}_1 \subset \mathcal{E}_2 \subset \cdots$, $\mathcal{E}_i$ locally free of rank $i$, $\mathcal{E}_0 = \underline{O}_S$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.5 — Proposition 2 (p. 5).** The injections are universally injective; $\mathcal{L}_n \otimes \mathcal{L}_m \simeq \mathcal{L}_{m+n}$ for $n, m \geq 0$, $\neq 1$; graded algebra.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.6 — Corollaire (p. 6).** $\mathcal{L}_n \simeq \mathcal{L}_2^{\otimes n'}$ or $\mathcal{L}_2^{\otimes n'}\otimes\mathcal{L}_3$. Assumes: $n \geq 2$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.7 — Corollaire (p. 6).** $\mathcal{E}_3$ generates $\Gamma_*(f, \underline{L})$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). Taken literally it is false in degrees 1, 2 (the reading); in the intended sense, the filtered algebra $\bigcup\mathcal{E}_n$ generated by $\mathcal{E}_3$, it is true, and that is the sense not formalised.

**62.8 — Proposition 3 (p. 6).** $\mathcal{L}\otimes\mathcal{L}_n \to \mathcal{L}_{n+1}$ iso iff $p \nmid n$ ($p$ the characteristic exponent of $k(s)$). Assumes: $n \geq 2$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). The local computation (the derivative of a pole of order $n$) is on p. 7.

**62.9 — Corollaire (p. 7).** In characteristic $p$, $\mathcal{L}\otimes\mathcal{L}_n \to \mathcal{L}_{n+1}$ is zero when $p \mid n$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.10 — boxed (p. 7).** Exact sequence $0\to\mathcal{E}_n\to\mathcal{E}_{n+1}\to\mathcal{L}^{\otimes n+1}\to R^1f_*$, hence $\mathcal{L}_{n+1}\simeq\mathcal{L}^{\otimes(n+1)}$, $n\geq 2$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). Holds from $n \geq 1$.

**62.11 (p. 8).** $C \to \mathbf{P}(\mathcal{E}_3)$, $C$ a relative cubic divisor; $s$ a section, $D = \mathbf{P}(\mathcal{E}_3/\mathcal{E}_1)$ an inflexion tangent; adapted bases depend on 5 parameters.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.12 — boxed (p. 9).** $1, y, x, y^2, xy, y^3$ a basis of $\mathcal{E}_6$; the equation $x^2 + ay^3 + bxy + cy^2 + dx + ey + f = 0$; margin $\Delta \in \mathcal{L}^{\otimes 12}$.
**Lean:** none. Status: *partial*.
The weight 12 of $\Delta$ is Mathlib's `variableChange_Δ` ($u^{-12}$); the basis statement needs Riemann–Roch. His $x$ has a pole of order 3, his $y$ of order 2.

**62.13 (p. 9).** $\Phi(x,y,z) = x^2z + ay^3 + bxyz + cy^2z + dxz^2 + fz^3$ defines $C$ in $\mathbf{P}(\mathcal{E}_3) \simeq \mathbf{P}^3_S$.
**Lean:** none. Status: *reading to check*.
The term $eyz^2$ is missing (as on the page) and the exponent 3 is doubtful (a plane is meant).

**62.14 — Proposition (p. 10).** A curve with a « base spéciale » of $\mathcal{E}_3$ is the same as sections $a, \ldots, f$ with $\delta(a,\ldots,f) \neq 0$, compatibly with base change.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). « $\neq 0$ » read with reserve; « unité » two lines above. $\delta$ is not written (« \ldots »).

**62.15 (p. 10).** $\mathfrak{M} = \mathrm{Spec}\,\mathbb{Z}[A,\ldots,F][\delta^{-1}]$ with the triangular group represents curves with special base.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). « $BXY^2$ » on p. 11 is a doubtful reading ($bxy$ on p. 9).

**62.16 (p. 12).** Two points give isomorphic curves iff conjugate under $G(S)$; every curve comes from $\mathfrak{M}(S')$; the functor of classes is (pro-)representable.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). « pro-représentable » read with reserve.

**62.17 — boxed $\mu^2 - \lambda^3 = 0$ (p. 13).** The automorphisms $(\lambda, \mathrm{diag}(1,\lambda^2,\lambda^3))$ are the triangular matrices with diagonal $(1, \lambda, \mu)$, $\lambda = (\mu/\lambda)^2$, $\mu = (\mu/\lambda)^3$. Assumes: units.
**Lean:** `p13_mu_sq_eq_lambda_cube`, `p13_unique`. Status: *proved*.

**62.18 (p. 13).** For such a base the equation is $x^2 - y^3 + bxy + cy^2 + dx + ey + f = 0$, characterised by $x^2 - y^3 \in \mathcal{E}_5$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). The page writes « $x$ » twice ($y$ meant the second time).

**62.19 (p. 14).** No finer normalisation without base change; after a finite flat one, $\delta = 1$ by a 12th (or 24th) root.
**Lean:** none. Status: *partial*.
Mathlib's `variableChange_Δ`: $u$ with $u^{12} = \Delta$ normalises $\Delta = 1$; the descent statement is not formalised.

**62.20 (p. 15).** The symmetry $x \mapsto -x$ turns $x^2 = y^3 + axy + by^2 + cx + dy + e$ into the same with $-a$, $-c$, so $a = c = 0$. Assumes: 2 invertible; the symmetry posed.
**Lean:** `p15_symmetry`, `p15_a_c_zero`. Status: *proved*.
The page poses $sx = -x$ (« en supposant »).

**62.21 — boxed (p. 15).** $x^2 = y^3 + ay^2 + by + c$; $\delta \neq 0$ says the roots of $y^3 + ay^2 + by + c$ are distinct.
**Lean:** `p15_discriminant`. Status: *proved*.
$\Delta = 16\prod(y_i - y_j)^2$.

**62.22 (p. 15).** $C/\mathbb{Z}_2$ is a Brauer–Severi $P$ with a section; $C$ ramified over the section at infinity and an étale divisor of degree 3 of $\underline{V}(\underline{L}^{\otimes 2})$. Assumes: char. $\neq 2$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.23 (p. 16).** The canonical symmetry of order 2 acts by $-1$ on $\mathcal{L}$; for residue characteristics $\neq 2$ a supplement $L_3$; the normalised group $\begin{pmatrix}1&\alpha&0\\0&\lambda^2&0\\0&0&\lambda^3\end{pmatrix}$, « groupe affine à 1 variable ».
**Lean:** none. Status: *reading to check*.
Heavily struck, « À compléter »; « groupe affine » read with reserve (that group is $\mathbb{G}_a \rtimes \mathbb{G}_m$ with weight 2, the affine group up to the central $\mu_2$).

**62.24 — question (p. 16).** The corresponding normalisation of the equation.
**Lean:** none. Status: *not formalised*.
A question.

**62.25 — scratch (p. 18).** $j$, $j-1$ units; local case: $(1 - j^{-1})^2$, $(1/(j-1))^3 \in A^6A^*$. Assumes: $A$ local.
**Lean:** none. Status: *reading to check*.
Scratch, several words illegible. The second transcription (`62_scan019`) reads more: « Cas A local normal », « j une unité, pas j − 1 », and $(j/(j-1))^3$ where ours has $(1/(j-1))^3$ (review/transcriptions.md).

**62.26 — scratch (p. 18).** $j \equiv 1$: $b^3 = 0$, $c$ invertible, invariant $c \in A^*/A^{*3}$ (Kummer $\mathbb{Z}/3$); $j \equiv 0$: $c^2 = 0$, invariant $b \in A^*/A^{*2}$ (Kummer $\mathbb{Z}/2$). Assumes: $A$ reduced.
**Lean:** none. Status: *not formalised*.
Right for the trisection data (weights 2, 3) of pp. 41–53; Kummer theory over a local ring is not formalised.

**62.27 — boxed (p. 18).** $-27c^2/(b^3 - 27c^2) = j$, $b^3/c^2 = 27(j-1)/j$, the cubic $x^3 + 27\frac{j-1}{j}(x+1)$.
**Lean:** `p18_page_j_false`, `p18_page_cubic_false`, `p18_corrected`, `p18_cubic_corrected`. Status: *corrected*.
One error, not three: the boxed $b^3/c^2 = 27(j-1)/j$ and the cubic (take $b = c$) follow exactly from the first line through « $27c^2(j-1) = b^3j$ », and the first line rests on the doubted « $\Delta = b^3 - 27c^2$ ? » of p. 20 (62.29); p. 18 itself has no question mark (both transcriptions). With $j = 27c^2/(4b^3 + 27c^2)$ (pp. 20, 22, 39): $b^3/c^2 = 27(1-j)/4j$, cubic $x^3 + h(x+1)$, $h = 27(1-j)/4j$.

**62.28 (p. 20).** $\prod_{i\neq j}(x_i - x_j) = \prod_i f'(x_i)$.
**Lean:** `p20_prod_deriv`. Status: *proved*.
With $f'(x_i) = \prod_{j \neq i}(x_i - x_j)$.

**62.29 — boxed « $\Delta = b^3 - 27c^2$ ? » (p. 20).** For $a = 0$, $j = -27c^2/\Delta$, $\Delta = \prod(3x_i^2 + b)$ expanded. Assumes: $x^3 + bx + c$.
**Lean:** `p20_prod`, `p20_page_false`. Status: *corrected*.
Two slips. The box: $\prod(3x_i^2 + b) = 4b^3 + 27c^2$; the expansion line above it is right (facsimile viewed), his own question mark, a struck digit (« 9 » or « 4 », second transcription) before $b^3$. The sign: $\prod f'(x_i) = -\mathrm{disc}$ for a cubic, so with $\Delta = \prod f'(x_i)$ the $j = -27c^2/\Delta$ would have the sign opposite to p. 22 and pp. 35–39. The consistent correction is $\Delta = -\prod(3x_i^2 + b) = -(4b^3 + 27c^2)$, the discriminant, as `jc` uses; it alone agrees with p. 18's « $j \equiv 1$ : $b^3 = 0$ ».

**62.29a — pencil, Bourbaki verso (p. 21).** « fait général … métrisables ! » against Corollaire 1 of the typed Bourbaki n° 276 (complete filtered modules).
**Lean:** none. Status: *reading to check*.
Mostly illegible; the hand looks like his, without certainty (transcription). A remark on the typed text, not on elliptic curves; no second transcription compared.

**62.30 (p. 22).** $\frac{(t+1)(2t-1)(t-2)}{t(t-1)} = \frac{(2x_1-x_2-x_3)(2x_2-x_3-x_1)(2x_3-x_1-x_2)}{(x_1-x_2)(x_2-x_3)(x_3-x_1)}$. Assumes: $t$ a cross-ratio of the roots.
**Lean:** `p22_cross_ratio`, `p22_cross_ratio_inv`, `cr_div`. Status: *proved*.
The second transcription reads a $-$ before the right side (ours: no sign, an overwritten sign in the numerator): with it the identity is exact for p. 24's $t = (x_3-x_1)/(x_3-x_2)$; without it, for $t = (x_3-x_2)/(x_3-x_1)$. Either way $j$, its square, is unaffected.

**62.31 — boxed twice (p. 22).** $j = -\frac{1}{27\Delta}[\ldots]^2$, $\Delta = ((x_1-x_2)(x_2-x_3)(x_3-x_1))^2$; $\sqrt{-27\Delta j} = -2a^3 + 9ab - 27c$; $j = (27c + 2a^3 - 9ab)^2/(-27\Delta)$. Assumes: Vieta.
**Lean:** `p22_sqrt`, `p22_j`. Status: *proved*.
Ties to `Folder62.j`.

**62.31a — pencil, Bourbaki verso (p. 23).** « engendré » above « par $\mathfrak{m}$ et $X$ » in Proposition 5 of n° 276, and « Dire que … topologie … celle de la conv. … des coefficients ».
**Lean:** none. Status: *not formalised*.
An instruction to the drafter (describe the topology of $A[[X]]$ as that of the convergence of the coefficients), partly illegible; same hand as p. 21.

**62.32 (p. 24).** $y^2 = 4x^3 - h(x+1)$, $h = 27j(j - 2^63^3)^{-1}$. Assumes: $j \neq 0, 1728$; 6 invertible.
**Lean:** `p24_generic`. Status: *proved*.
Here $j$ is the classical invariant (Mathlib's), unlike the $j$ of pp. 18–39.

**62.33 — boxed (p. 24).** The cross-ratio $((0,1,\infty,t))$, $t = (x_3-x_1)/(x_3-x_2)$, $t-1$, $t+1$, $2t-1$, $t-2$.
**Lean:** `p24_cross_ratio`. Status: *proved*.

**62.34 — (1), (2) (p. 27).** $\mathrm{Aut}(\mathbf{P}^1_S; 0,1,\infty) = \mathfrak{S}_3 = \{1,\varphi,\psi,\lambda,\mu,\nu\}$; $\lambda, \mu, \nu$ the transpositions fixing $1, \infty, 0$.
**Lean:** `p29_fixed`, `p27_automorphisms`. Status: *partial*.
In Lean: the fixed points of $\lambda, \mu, \nu, \varphi$ off $\{0, 1\}$ (`p29_fixed`), the table of the six maps (62.35–62.40), and, over a field, that a Möbius map sending each of $0, 1, \infty$ to one of them is a scalar multiple of one of the six (`p27_automorphisms`, GAP #443). Over a general base $S$ not formalised. The margin « renommer … ?? » is a suggestion, not counted.

**62.35 — 3) a) (p. 27).** $\varphi^2 = \psi$, $\psi^2 = \varphi$, $\varphi\psi = \psi\varphi = 1$.
**Lean:** `p27_table_a`. Status: *proved*.
As Möbius matrices up to sign.

**62.36 — 3) b) (p. 27).** $\lambda^2 = \mu^2 = \nu^2 = 1$.
**Lean:** `p27_table_b`. Status: *proved*.

**62.37 — 3) c) (p. 27).** $\lambda\mu = \mu\nu = \nu\lambda = \varphi$, $\mu\lambda = \nu\mu = \lambda\nu = \psi$.
**Lean:** `p27_table_c`. Status: *proved*.
Exact for the product « first the left factor »; for $g \circ h$ each product would be the other element of its class.

**62.38 — 3) d) (p. 27).** The twelve relations $\varphi\lambda = \mu\varphi = \nu$, …, $\psi\lambda = \nu\psi = \mu$.
**Lean:** `p27_table_d`. Status: *proved*.
Same convention.

**62.39 (p. 27).** $\{1,\varphi,\psi\}$ cyclic of order 3, invariant, quotient $\mathbb{Z}/2$, semidirect product; $\lambda,\mu,\nu$ the only elements of order 2.
**Lean:** `p27_order_two`. Status: *proved*.
The count is in the abstract $\mathrm{Perm}(\mathrm{Fin}\,3)$; its identification with the six substitutions is 62.35–62.38; invariance and the semidirect product are not stated in Lean.

**62.40 — 4), 5) (p. 27).** The conjugations ${}^\varphi\lambda = \mu$, …, ${}^\lambda\varphi = \psi$, ….
**Lean:** `p27_conj`. Status: *proved*.

**62.41 — 6) (p. 27).** $\sigma t = (t-2)/(2t-1)$, $\sigma^2 = \mathrm{id}$. Assumes: 3 invertible.
**Lean:** `p27_sigma`, `kappa_kappa`. Status: *proved*.

**62.42 — « Normalisateur : $\mathfrak{S}_6$ »; margin p. 29 « Prouver … $\mathfrak{S}_3\times(\mathbb{Z}/2)$ » (p. 27).** The normaliser of $\mathfrak{S}_3$ in $\mathrm{Aut}\,\mathbf{P}^1_S$.
**Lean:** `p27_sigma`. Status: *partial*.
$\sigma$ commutes with $\mathfrak{S}_3$ and is not in it, so $\mathfrak{S}_3\times\mathbb{Z}/2$ is contained in the normaliser; equality not formalised. « $\mathfrak{S}_6$ »: index doubtful, and $\mathfrak{S}_6$ does not embed in $\mathrm{PGL}_2$.

**62.43 — 7) (p. 29).** $\sigma 0 = 2$, $\sigma 1 = -1$, $\sigma\infty = \frac12$. Assumes: 3 invertible.
**Lean:** `p29_sigma_values`. Status: *proved*.

**62.44 — 8) (p. 29).** Ramification: fixed points $(1,-1)$, $(\infty,\frac12)$, $(0,2)$ of $\lambda,\mu,\nu$, stable by $\sigma$; $\Phi_6(t) = 0$ for $\varphi$, $\psi$; $\bar S$ fixed by $\sigma$.
**Lean:** `p29_fixed`, `p29_sigma_fixed`, `p29_sigma_values`. Status: *proved*.

**62.45 (p. 29).** $\bar S$ unramified over points of characteristic $\neq 2, 3$; $\mathbb{Z}_2 = \mathfrak{S}_3/(\mathbb{Z}/3)$ acts non-trivially.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib) (the discriminant of $t^2 - t + 1$ is $-3$).

**62.46 — diagram p. 31 (p. 29).** The automorphisms of $\mathbf{P}^1$ preserving $\bar S$: an extension of $\mathbb{Z}/2$ by a twisted $\mathbf{G}_m$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.47 (p. 31).** $\mathfrak{S}_3\times\mathbb{Z}_2$ acts tamely without characteristic 2, 3; the quotients by $\mathfrak{S}_3$ and $\mathbb{Z}/3$ are $\mathbf{P}^1_S$ with three, resp. two, sections.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.48 (p. 33).** Over $S' = S(\sqrt{-3})$, $(\mathbf{P}^1_S/(\mathbb{Z}/3))_{S'} \simeq \mathbf{P}^1_{S'}$; $\mathbf{P}^1_S/(\mathbb{Z}/3)$ a $\mathbf{G}_m$-bundle with an unramified bisection (a nondegenerate quadratic form).
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.49 — (9) (p. 35).** $g(s) = \lambda s^n$, $n = 2$, $\lambda = 1$: $r = s^2$. Assumes: $S = \mathrm{Spec}\,\mathbb{Z}[\frac12,\frac13]$.
**Lean:** `p39_f_sq`. Status: *partial*.
$g \circ f = j$ is checked; that an endomorphism of $\mathbf{G}_m$ is $\lambda s^n$ needs a reduced connected base (the reading).

**62.50 (p. 37).** $f(t) = (1+u^3)/(1-u^3)$, $u = (t-x')/(t-x'')$, $f = v^{-1}hu$, $h^*(t) = -t^3$; the expansion; $x'^3 = x''^3 = -1$, $x'+x'' = 1$, $x'x'' = 1$, …. Assumes: $x', x''$ primitive sixth roots.
**Lean:** `p37_roots`, `p37_f`. Status: *proved*.

**62.51 — (10), (11) boxed (p. 39).** $f(t) = \frac{1}{3\sqrt{-3}}\frac{(t+1)(2t-1)(t-2)}{t(t-1)}$, $j = (gf)^*(t) = -\frac{1}{27}(\ldots)^2$, defined over $S$; a Galois $\mathfrak{S}_3$-cover unramified over $\mathbf{G}_m - 1$.
**Lean:** `p37_f`, `p39_f_sq`, `j_eq_iff`, `stabilizer_trivial_iff`, `j_inv`, `j_one_sub`, `j_div_sub_one`, `j_one_div_one_sub`, `j_sub_one_div`, `j_sub_j`. Status: *partial*.
The formulas (10), (11) are proved exactly (`p37_f`, `p39_f_sq`). « Defined over $S$ » and the Galois $\mathfrak{S}_3$-cover unramified over $\mathbf{G}_m - 1$ only fibre by fibre over a field with 6 invertible (existing `Folder62.lean`): $j$ separates the orbits (`j_eq_iff`), and the action is free exactly where $j \neq 0, 1$ (`stabilizer_trivial_iff`). As 62.54, 62.56, 62.58.

**62.52 — (12) (p. 39).** $\sigma'(t) = \sigma''(t) = 1/t$.
**Lean:** `p39_sigma'`, `j_kappa_mul`. Status: *proved*.

**62.53 (p. 41).** A Brauer–Severi $X$ with an unramified trisection $X'$, classified by $H^1(S,\mathfrak{S}_3)$; an involution $\sigma$ giving the associated $X''$; a bisection.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib). « sur $X$ » twice, $S$ meant.

**62.53a — pencil, Bourbaki verso (p. 42).** « topol. » called into « suite de groupes abéliens » of Lemme 1 of n° 276.
**Lean:** none. Status: *not formalised*.
One word: the groups of the Lemma are topological (its first line says so); no statement.

**62.54 (p. 43).** $X \to \mathbf{P}^1_S$ ramified over $0,\infty,1$ with fibres $X'$, $X''$, $X_1$; a section $s$ off $X'$ gives the invariant $j$; if $j$, $j - 1$ are units, $j^{-1}$ of the $\mathfrak{S}_3$-cover defines $X$. Assumes: 6 invertible.
**Lean:** `stabilizer_trivial_iff`, `j_eq_iff`. Status: *partial*.
Fibre by fibre (existing). « celle de $\infty$ » for the fibre over 0.

**62.55 (p. 45).** The invariant reconstructs $(X, X', s)$; for $X$ normal integral and $j \not\equiv 0, 1$ too; which $j$ occur? (i), (ii).
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.56 (p. 47).** $j = 0$: reduction to $\mathbb{Z}/2$, $H^1(S,\mathbb{Z}/2)$; $j = 1$: reduction to $\mathbb{Z}/3$, $H^1(S,\mathbb{Z}/3)$.
**Lean:** `j_eq_zero_iff`, `j_eq_one_iff`. Status: *partial*.
The stabilisers, fibre by fibre.

**62.57 (p. 47).** $j$ invertible: $X \to \mathbf{P}^1 \to \mathbf{P}^1$, $\infty, 0, 1 \mapsto \infty, 0, j$, $t \mapsto jt^2$; the bisection is $\sqrt{j}$.
**Lean:** none. Status: *reading to check*.
« $t \mapsto jt^2$ », $j$ read with reserve; the roots of $jw^2 = 1$ are $\pm1/\sqrt j$ (reading).

**62.58 (p. 49).** The data are an $\mathfrak{S}_3$-torsor $S'$ with $t$, $t-1$ units, $\sigma.t = \varphi_\sigma(t)$; « fonctoriel ».
**Lean:** `j_eq_iff`, `stabilizer_trivial_iff`. Status: *partial*.
Finding `62-triples-rigidified-moduli`; over a field the orbit of $t$ is free iff $j \neq 0, 1$ (`stabilizer_trivial_iff`); over a base not formalised.

**62.59 — Exemple (p. 49).** $\mathcal{O}$ complete local, residue field algebraically closed, char. $\neq 2,3$: data $\leftrightarrow$ $t$ with $t(t-1)$ a unit, up to $\varphi_\sigma$; « non fonctoriel ».
**Lean:** `j_eq_iff`. Status: *partial*.
Over a field only.

**62.60 — Autre façon de procéder (p. 51).** $X - s_\infty = \Lambda$ a torsor under $\mathcal{L}$; the barycentric section ($3$ invertible); $\Lambda \simeq \mathcal{L}$.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.61 (p. 53).** The data are an invertible sheaf with an unramified trisection of $V(\underline{L})$ of sum zero; symmetric functions.
**Lean:** none. Status: *not formalised*.
Needs schemes over a base (not in Mathlib)

**62.62 — scratch (p. 56).** $(D_\xi u_\xi)^2 = 4u_\xi^3 + b_\xi u_\xi + c_\xi$; $\rho = \lambda^2$, $u \mapsto \lambda^2 u$, $b \mapsto \lambda^4 b$, $c \mapsto \lambda^6 c$.
**Lean:** `p56_weights`. Status: *proved*.
« $b_\xi \in \Delta^0$ » then « $b \in \Delta^{-4}$ »; « $\Delta^? \simeq \mathcal{L}^{18}$ » unreadable.

**62.63 — scratch (p. 57).** $B$ finite over $A$ local, generators by Nakayama, $\sum\lambda_i x_i = 0 \Rightarrow \lambda_i = 0$ in $B$.
**Lean:** none. Status: *not formalised*.
No statement is written; the reading's reconstruction adds an injectivity hypothesis.

**62.64 — definition (p. 59).** An elliptic function has « deux périodes distinctes »; if not constant, their ratio is not real; his addition: « il faut remplacer $\omega_1$ et $\omega_2$ ».
**Lean:** `p59_exp_periods`. Status: *partial*.
As first written false ($\exp$, periods $2\pi i$, $4\pi i$); his own interlinear addition corrects it. The corrected statement (a non-constant function with a pair of independent periods) is not formalised.

**62.65 (p. 59).** The tiling: a point is in one parallelogram, or two (sides), or four (vertices); every point homologous to one interior point, two side points or four vertices; zeros and poles counted once.
**Lean:** `p60_values`, `exists_representative`, `eq_of_mem_fundamentalDomain`. Status: *partial*.
Every value of a function with the two periods is taken on the half-open parallelogram (`p60_values`, GAP #426), and every point is homologous to exactly one point of it (`exists_representative`, `eq_of_mem_fundamentalDomain`, GAP #577); the count of sides and vertices is not formalised; « $n_1$ » twice in the second form (indices vary).

**62.66 (p. 60).** The values in a parallelogram are all the values; sums, products, quotients, derivatives of elliptic functions are elliptic.
**Lean:** `p60_values`, `p60_closed`. Status: *proved*.
The values: `p60_values`; sums, products, quotients, derivatives: `p60_closed`, for `IsEllipticFn` (meromorphic with both periods), GAP #426.

**62.67 — Théorème I (cross) (p. 60).** An elliptic function without poles is constant. Assumes: a `PeriodPair`.
**Lean:** `p60_theorem_I`. Status: *proved*.
Liouville.

**62.68 — Théorème II (p. 60).** The sum of the residues in a parallelogram is 0; hence at least two poles.
**Lean:** `p81_hermite`, `p81_hermite_elliptic`, `p60_two_poles`, `exists_zeroPoleSystem`. Status: *proved*.
The sum of the residues at the poles, counted up to periods, is 0 (`p81_hermite`; for every elliptic function, `p81_hermite_elliptic`); a non-constant one has at least two poles, with multiplicities (`p60_two_poles`). GAP #577. No contour integral: it comes from the quasi-periods of $\zeta$ and Legendre's relation.

**62.69 — Théorème III (p. 60).** As many zeros as poles; the order.
**Lean:** `p60_theorem_III_IV`, `exists_zeroPoleSystem`, `p60_value_count`. Status: *proved*.
As many zeros as poles, with multiplicities, counted up to periods, so without the page's condition on the sides (`p60_theorem_III_IV`); an elliptic function not identically zero has a finite system of zeros and poles in the half-open parallelogram (`exists_zeroPoleSystem`). GAP #577. Every value is taken the same number of times, with multiplicities (`p60_value_count`: the same count for $f - c$).

**62.70 — Théorème (blot) (p. 60).** Same zeros and poles ⇒ proportional; same principal parts ⇒ differ by a constant.
**Lean:** `p60_proportional`, `p60_same_principal_parts`. Status: *proved*.
The same orders at every point give $f = Cg$, $C \neq 0$, for functions not identically zero (`p60_proportional`); the same poles and principal parts, that is $f - g$ holomorphic up to its values at isolated points, give $f = g + C$ (`p60_same_principal_parts`). The equalities are off isolated points, where the values of a meromorphic function are arbitrary. GAP #577.

**62.71 — Théorème IV (p. 60).** Sum of zeros = sum of poles up to a period.
**Lean:** `p60_theorem_III_IV`, `exists_zeroPoleSystem`. Status: *proved*.
$\sum a_i - \sum b_j$ is a period, for the zeros and poles with multiplicities, any representatives being chosen (`p60_theorem_III_IV`, GAP #577).

**62.72 — Théorème V (p. 60).** Two elliptic functions with the same periods are algebraically dependent.
**Lean:** `p60_theorem_V`. Status: *proved*.
$P(f, g) = 0$ with $P \neq 0$ a polynomial in two variables over $\mathbb{C}$, off isolated points (`p60_theorem_V`, GAP #581); from 62.107. Also stated on p. 74 (62.102).

**62.73 — 1. fonction $\wp$ (p. 61).** The intrinsic definition (order 2, double pole at 0, $\wp - z^{-2} \to 0$); $\wp$ even; $\wp = z^{-2} + c_1z^2 + c_2z^4 + \cdots$.
**Lean:** `p61_unique`, `p61_even`, `p78_series`. Status: *proved*.
Uniqueness: a function with periods $\omega_1$, $\omega_2$, holomorphic off the lattice, with $f - z^{-2} \to 0$ at 0, is $\wp$, by Liouville (`p61_unique`, GAP #457); evenness is Mathlib's `weierstrassP_neg`; the Laurent shape $\wp - z^{-2} = c_1z^2 + c_2z^4 + \cdots$ is `p78_series` (GAP #426).

**62.74 (p. 61).** $\wp'^2 = 4\wp^3 - g_2\wp - g_3$, $g_2 = 20c_1$, $g_3 = 28c_2$.
**Lean:** `p61_differential_equation`. Status: *proved*.
Mathlib's `derivWeierstrassP_sq`, with the page's $c_1$, $c_2$ (the Laurent coefficients of $\wp$) replaced by their lattice-sum values $3G_4$, $5G_6$; that identification is 62.109 (`p78_coeff_even`, GAP #426).

**62.75 (p. 61).** $\wp$ inverts $\int dZ/\sqrt{4Z^3 - g_2Z - g_3}$; $e_i = \wp\omega_i$ roots of $4Z^3 - g_2Z - g_3$; $\wp'\omega_i = 0$.
**Lean:** `p61_derivWeierstrassP_half`, `p61_e_root`. Status: *partial*.
$\wp'$ vanishes at the half-periods and $\wp(\omega/2)$ is a root (GAP #321); the inversion of the integral is not formalised.

**62.76 (p. 61).** $\wp'' = 6\wp^2 - g_2/2$, $\wp''' = 12\wp\wp'$; $\wp^{(2n)}$, $\wp^{(2n+1)}$ as polynomials.
**Lean:** `p61_second_derivative`, `p61_third_derivative`, `p61_higher_derivatives`. Status: *proved*.
Off the lattice, from `derivWeierstrassP_sq` and the identity theorem; $\wp^{(2n)} = P(\wp)$ with $\deg P = n+1$, $\wp^{(2n+1)} = \wp' P'(\wp)$ (GAP #426).

**62.77 — $\zeta$ (p. 61).** $\zeta' = -\wp$, odd, simple poles of residue 1; $\zeta(z + 2\omega_1) - \zeta z = 2\eta_1$.
**Lean:** `p61_zeta`. Status: *proved*.
$\zeta = 1/z + \sum'(1/(z-w) + 1/w + z/w^2)$, locally uniformly convergent (GAP #473); $\zeta' = -\wp$, odd, residue 1 at each period, $\zeta(z + 2\omega_i) - \zeta z = 2\zeta\omega_i$ (Mathlib's periods are the page's $2\omega_i$).

**62.78 (p. 62).** $\omega_2\eta_1 - \omega_1\eta_2 = \pi i/2$, $\eta_1 + \eta_2 + \eta_3 = 0$; $\int\wp = -\zeta$.
**Lean:** `p62_legendre`, `p62_eta_sum`, `p61_zeta`. Status: *proved*.
$\omega_2\eta_1 - \omega_1\eta_2 = \pi i/2$ for $(\omega_1, \omega_2)$ direct, as p. 80 says (p. 62 does not say it), by integrating $\zeta$ along the sides of the period parallelogram (`p62_legendre`, GAP #572); $\eta_1 + \eta_2 + \eta_3 = 0$ (`p62_eta_sum`) and $\int\wp = -\zeta$, i.e. $\zeta' = -\wp$ (`p61_zeta`), GAP #473.

**62.79 — Hermite (p. 62).** Decomposition of an elliptic function by $\zeta$ and the derivatives of $\wp$.
**Lean:** `p81_hermite`, `p81_hermite_elliptic`, `p81_hermite_rhs_elliptic`. Status: *proved*.
For given poles, distinct up to periods, and principal parts, off the poles (`p81_hermite`); for every elliptic function, with the existence of the poles and principal parts, off isolated points (`p81_hermite_elliptic`); conversely, the second member is elliptic when $\sum A_{i,1} = 0$ (`p81_hermite_rhs_elliptic`). The last term has the order $\alpha - 2$ of the page. GAP #577.

**62.80 — $\sigma$ (p. 63).** Weierstrass product, entire, zeros at the periods, $\sigma'/\sigma = \zeta$; quasi-periodicity $\sigma(z+2\omega_1) = -e^{2\eta_1(z+\omega_1)}\sigma z$; $c_1 = 3\sum'w^{-4}$, $c_2 = 5\sum'w^{-6}$.
**Lean:** `p63_sigma`, `p61_differential_equation`. Status: *proved*.
$\sigma = z\prod'(1 - z/w)e^{z/w + z^2/2w^2}$, locally uniformly convergent, entire, zero exactly at the periods, $\sigma'/\sigma = \zeta$, $\sigma(z + 2\omega_i) = -e^{2\eta_i(z+\omega_i)}\sigma z$ (`p63_sigma`, GAP #477); $c_1 = 3\sum'w^{-4}$, $c_2 = 5\sum'w^{-6}$ as in `p61_differential_equation`.

**62.81 (p. 63).** « $\sigma z$ est une fonction paire ».
**Lean:** `p63_sigma_even_false`, `p81_sigma`. Status: *corrected*.
« $\sigma z$ est une fonction paire » is written on the page and false: $\sigma$ is odd (`p81_sigma`, as p. 81 says) and $\sigma(\omega_1) \neq 0$ (`p63_sigma_even_false`, GAP #477).

**62.82 — Jacobi (p. 64).** $a + \cdots + l = a_1 + \cdots + l_1 + \Omega$ and $f = c\prod\sigma(z-a_i)/\prod\sigma(z-b_i)$ with the factor $e^{2(n_1\eta_1 + n_2\eta_2)z}$.
**Lean:** `p60_theorem_III_IV`, `p64_jacobi_shift`, `p64_jacobi`, `p64_jacobi_exponent_fails`, `p82_jacobi_elliptic`, `p64_jacobi_sign_iff`, `p64_jacobi_exponent_fails_simple`. Status: *corrected*.
The first formula is `p60_theorem_III_IV`; the first two forms, with $\Omega$ added to a zero or subtracted from a pole, hold (`p64_jacobi_shift`). The third holds with $e^{-2(n_1\eta_1 + n_2\eta_2)z}$ (`p64_jacobi`); with the page's sign, clear on the facsimile, it fails for every lattice (`p64_jacobi_exponent_fails`: $\wp - \wp\omega$, $\omega$ one of $\omega_1$, $\omega_2$, whose pole and zero are double; `p64_jacobi_exponent_fails_simple`: with simple zeros and poles, distinct up to periods); it holds only when $n_1\eta_1 + n_2\eta_2 = 0$ (`p64_jacobi_sign_iff`). GAP #577. *Suspect* until then.

**62.83 — addition (p. 64).** $\wp u - \wp v = -\sigma(u+v)\sigma(u-v)/\sigma^2u\sigma^2v$; $\zeta(u+v)$; $\wp(u+v) + \wp u + \wp v = \frac14(\ldots)^2$.
**Lean:** `p64_p_sub`, `p64_zeta_add`, `p64_p_add`. Status: *proved*.
The first formula for $u$, $v$ not periods (`p64_p_sub`, GAP #572); the other two, with $[\zeta(u+v) - \zeta u - \zeta v]^2$ as on the page, for $u$, $v$, $u + v$, $u - v$ not periods (`p64_zeta_add`, `p64_p_add`, GAP #573).

**62.84 — 1°, (1) (p. 65).** $\mathrm{sn}\,z = \frac{12\wp(z-z_0) - (5-k^2)}{12\wp(z-z_0) - (5k^2-1)}$, $e_i$, $\wp z_0 = \frac{5-k^2}{12}$, $\wp'z_0 = -\frac{1-k^2}{2}$.
**Lean:** `p65_sn_first`, `p65_sn_initial`, `p72_sn`, `p65_exists_lattice`, `p65_exists_sn`, `p65_unique`, `p65_formula_one`, `p65_formula_one_of_k`, `p65_independent`, `k₁_sq_ne`. Status: *proved*.
The substitution satisfies $Z'^2 = (1-Z^2)(1-k^2Z^2)$ with $Z(0) = 0$, $Z'(0) = 1$ (GAP #317). For a lattice with $e_2 - e_1 = 1$ and its $k$ ($k^2 = e_3 - e_1$), $\mathrm{sn}$ is a function with this equation and these initial values (`p72_sn`), the only analytic one near 0 (`p65_unique`), GAP #572; it depends only on $k^2$ (`p65_independent`), and formula (1) holds for it, with $\wp$ of the periods $2\omega_1$, $4\omega_2$, $z_0 = \pm\omega_2$ and the page's $e_i$, $\wp z_0$, $\wp'z_0$ (`p65_formula_one`), GAP #573. Every $k$ with $k^2 \neq 0, 1$ comes from such a lattice, sign included, with $\mathrm{sn}\,\omega_2 = 1$ and $\mathrm{Im}(\omega_1/\omega_2) > 0$ (`p65_exists_lattice`); hence the existence and uniqueness of $\mathrm{sn}$ (`p65_exists_sn`) and formula (1) (`p65_formula_one_of_k`) for a given $k$, GAP #574. The page does not state $k^2 \neq 0, 1$; for a lattice it is necessary (`k₁_sq_ne`; for $k = 0, 1$ see 62.141).

**62.85 — 2°, (2), (3) (p. 66).** $Z^2 = k^{-2}[\wp(z-z_0) - e_1]$, $e_1 = -\frac{1+k^2}3$, $e_2 = \frac{2-k^2}3$, $e_3 = \frac{2k^2-1}3$; $\mathrm{sn}^2 z = k^{-2}[\wp(z-\omega_1) - e_1]$.
**Lean:** `p72_sn`, `p66_sn_second`. Status: *proved*.
$\mathrm{sn}^2z = k^{-2}[\wp(z-\omega_1) - e_1]$ off the poles and the three $e_i$, for a lattice with $e_2 - e_1 = 1$ and its $k$ (`p72_sn`, GAP #572); every $k$ with $k^2 \neq 0, 1$ has one (62.84, GAP #574); the general $Z^2$ solves the equation (`p66_sn_second`).

**62.86 — 3°, (4) (p. 66).** $\mathrm{sn}^2 z = 1/(\wp z - e_1)$.
**Lean:** `p72_sn`, `p66_sn_third`. Status: *proved*.
$\mathrm{sn}^2z = 1/(\wp z - e_1)$ off the periods, for a lattice with $e_2 - e_1 = 1$ (`p72_sn`, GAP #572); the general $Z^2$ solves the equation (`p66_sn_third`).

**62.87 (p. 66).** $(\wp z - e_1)(\wp(z-\omega_1) - e_1) = k^2$; $e^{2\eta_1\omega_1}/\sigma^4\omega_1 = 3e_1^2 - g_2/4$.
**Lean:** `p66_identity`, `p66_product`. Status: *proved*.
For every lattice, $(\wp z - e_1)(\wp(z-\omega_1) - e_1)$ is the constant $k_1^2 = e^{2\eta_1\omega_1}/\sigma^4\omega_1 = 3e_1^2 - g_2/4$ (`p66_identity`, GAP #572); $k_1 = k$ when $e_2 - e_1 = 1$.

**62.88 — (5) (p. 66).** $\mathrm{sn}(z+\omega_1)\,\mathrm{sn}\,z = 1/k$.
**Lean:** `p72_sn`. Status: *proved*.
Where $z$ and $z + \omega_1$ are not periods, for the choice $k = -e^{\eta_1\omega_1}/\sigma^2\omega_1$ of p. 72 (`p72_sn`, GAP #572).

**62.89 — (6), (7) (p. 67).** $\mathrm{sn}$ through $\sigma$; the period table; poles, zeros, residues; $\mathrm{sn}$ odd; values at $\omega_2$, $\omega_3$.
**Lean:** `p70_sn₁`, `p70_table`, `p70_zeros_poles`, `p67_values`, `p67_choice`. Status: *proved*.
(6), (7), oddness, poles, zeros and residues are those of $\mathrm{sn}_1$, proved for every lattice (`p70_sn₁`, `p70_table`, `p70_zeros_poles`); $\mathrm{sn}\,\omega_2 = 1$ for a suitable sign of $\omega_2$, $\mathrm{sn}\,\omega_3 = -1/k$, $\mathrm{sn}'\omega_2 = \mathrm{sn}'\omega_3 = 0$ (`p67_choice`, `p67_values`), GAP #572. The page has the poles at $\omega_1$, $\omega_1 + 2\omega_2$, the zeros at $0$, $2\omega_2$ and $\mathrm{sn}^2\omega_2 = \mathrm{sn}\,\omega_2 = 1$, as Lean; the exchange of $\omega_1$ and $\omega_2$ and the denominator $k$ were our transcription's (facsimile read again on 27 December 2026, a machine reading, not checked by a person). Its general formulas for the poles and zeros, with $4n_2\omega_2$, give half of them, and its $k = -e^{\eta_1\omega_1}/\sigma'\omega_1$ has a prime for the square of pp. 70 and 72.

**62.90 — (8)–(10) (p. 68).** $\mathrm{cn}^2$, $\mathrm{dn}^2$ through $\wp$; $\mathrm{cn}$, $\mathrm{dn}$ through $\sigma$; parities and periods; poles and zeros of $\mathrm{cn}$.
**Lean:** `p68_cn_dn`, `p71_cn₁_dn₁`, `p71_table`, `p71_zeros_poles`, `p71_poles`, `p68_values`, `p68_sigma_values`, `p94_periods`, `p94_orders`, `p68_cn_deriv_sq`, `p68_dn_list_fails`. Status: *corrected*.
(8) and (9) hold (`p68_cn_dn`, `p71_cn₁_dn₁`). The table (10) holds, $2\omega_1$ and $2\omega_2$ changing the sign of $\mathrm{cn}$, $2\omega_1$ and $2\omega_3$ that of $\mathrm{dn}$ (`p71_table`), and so do the periods given for $\mathrm{cn}$, $2\omega_3$, $4\omega_1$, $4\omega_2$. Wrong on the page is only the list of periods of $\mathrm{dn}$ next to the table, « $2\omega_3$, $4\omega_1$, $4\omega_2$ », two of whose indices are overwritten: $2\omega_3$ changes the sign, by the page's own table, so that it is not a period, for any lattice (`p68_dn_list_fails`, GAP #581); the periods are $2\omega_2$, $4\omega_1$, $4\omega_3$ (`p71_table`, `p94_periods`). The poles of $\mathrm{cn}$ are at $\pm\omega_1$, with residues $\pm i/k$ for $(\omega_1, \omega_2)$ direct, and the zeros at $\pm\omega_2$, as on the page (`p71_zeros_poles`, `p71_poles`, `p68_values`). Until 27 December 2026 our transcription had $\omega_2$ and $\omega_3$ exchanged in the lines on $\mathrm{cn}$, and the poles at $\omega_2$ (facsimile read again on 27 December 2026, a machine reading, not checked by a person); `p68_cn_table_fails` is about that reading, not about the page. GAP #572, #573. The values $\mathrm{cn}'\omega_2 = -e^{\eta_2\omega_2}/\sigma^2\omega_2$ and $\mathrm{cn}\,\omega_3 = \frac ik e^{\eta_2\omega_2}/\sigma^2\omega_2$ are `p68_sigma_values`, the order 2 is in `p94_orders` (GAP #573). The page's $\mathrm{cn}'^2\omega_2 = -\mathrm{sn}''\omega_2$ holds for $\mathrm{sn}\,\omega_2 = 1$, both members being $1 - k^2$ (`p68_cn_deriv_sq`, GAP #577).

**62.91 (p. 69).** Poles and zeros of $\mathrm{dn}$, its values.
**Lean:** `p71_zeros_poles`, `p71_poles`, `p68_values`, `p68_sigma_values`. Status: *proved*.
For $(\omega_1, \omega_2)$ direct and $\mathrm{sn}\,\omega_2 = 1$: poles at $\pm\omega_1$ with residues $\pm i$, zeros at $\pm\omega_3$, derivative $k\,\mathrm{cn}\,\omega_3 = -i\,\mathrm{cn}'\omega_2$ at $\omega_3$, $\mathrm{dn}\,\omega_2 = -\mathrm{cn}'\omega_2$, $\mathrm{dn}^2\omega_2 = 1 - k^2$, $\mathrm{dn}'\omega_2 = 0$ (GAP #572); $\mathrm{dn}\,\omega_2 = e^{\eta_2\omega_2}/\sigma^2\omega_2$ and $\mathrm{dn}'\omega_3 = i\,e^{\eta_2\omega_2}/\sigma^2\omega_2$ (`p68_sigma_values`, GAP #573). All this is as on the page, the poles at $\omega_1$ and the square of $\sigma$ included (facsimile read again on 27 December 2026, a machine reading, not checked by a person).

**62.92 — (11) (p. 69).** $\mathrm{sn}' = \mathrm{cn}\,\mathrm{dn}$, $\mathrm{cn}' = -\mathrm{sn}\,\mathrm{dn}$, $\mathrm{dn}' = -k^2\mathrm{sn}\,\mathrm{cn}$.
**Lean:** `p69_derivatives`. Status: *proved*.
Off the poles (GAP #572).

**62.93 — (12) boxed (p. 69).** $\mathrm{cn}^2 + \mathrm{sn}^2 = 1$, $\mathrm{dn}^2 + k^2\mathrm{sn}^2 = 1$, $\mathrm{dn}^2 - k^2\mathrm{cn}^2 = 1 - k^2$. Assumes: (8).
**Lean:** `p69_derivatives`, `p69_thirteen`. Status: *proved*.
For the functions, off the poles (`p69_derivatives`, GAP #572); the third also follows from the first two (`p69_thirteen`).

**62.94 — (13) (p. 69).** $\mathrm{cn}'^2 = (1-\mathrm{cn}^2)(1-k^2+k^2\mathrm{cn}^2)$, $\mathrm{dn}'^2 = (1-\mathrm{dn}^2)(\mathrm{dn}^2 - (1-k^2))$. Assumes: (11), (12).
**Lean:** `p69_thirteen`. Status: *proved*.

**62.95 (p. 69).** $\mathrm{cn}$, $\mathrm{dn}$ are the $\mathrm{sn}$ of $\rho = k/\sqrt{1-k^2}$, resp. $1/\sqrt{1-k^2}$.
**Lean:** `p69_rho_page_false`, `p69_rho_corrected`. Status: *corrected*.
For $\mathrm{cn}$, $\rho = ik/\sqrt{1-k^2}$; for $\mathrm{dn}$ right.

**62.96 — (1)–(4) (p. 70).** $\mathrm{sn}_1$: $\mathrm{sn}_1^2 = 1/(\wp - e_1)$, through $\sigma$, $k_1^2 = (e_3-e_1)(e_2-e_1)$, periods, poles, zeros, $\mathrm{sn}_1\omega_2 = \pm1/\sqrt{e_2-e_1}$.
**Lean:** `p70_sn₁`, `p70_table`, `p70_zeros_poles`, `p70_values`. Status: *proved*.
For every lattice (GAP #572), with $\mathrm{sn}_1 = \sigma/\sigma_1$; the poles and zeros are simple, with the page's residues $\pm1/k_1$ and derivatives $\pm1$. Two slips on the page, corrected here (facsimile read again on 27 December 2026, a machine reading, not checked by a person): it writes $k_1^2 = (e_3-e_1)(e_3-e_1)$, twice the same factor, for the product of `p70_sn₁`, and $\sigma(\omega_1+\omega_2)$ for $\sigma(\omega_1+\omega_3)$ in $\mathrm{sn}_1\omega_3$ (last line, cut by the foot of the sheet).

**62.97 — (5)–(7) (p. 71).** $\mathrm{cn}_1$, $\mathrm{dn}_1$; residues at $\omega_1$: $\pm i\sqrt{e_3-e_1}$, $\pm i\sqrt{e_2-e_1}$.
**Lean:** `p71_cn₁_dn₁`, `p71_table`, `p71_zeros_poles`, `p71_poles`, `p71_residue_fails`, `p71_residues`, `p94_periods`, `p94_orders`. Status: *corrected*.
(5), (6), (7), the zeros, the poles (`p71_poles`, GAP #573) and the order 2 (`p94_orders`, GAP #573) hold for every lattice. The residues at $\omega_1$, $i/(k_1\mathrm{sn}_1\omega_2)$ and $-i/(k_1\mathrm{sn}_1\omega_3)$ for $(\omega_1, \omega_2)$ direct, are $\pm i/\sqrt{e_3-e_1}$ and $\pm i/\sqrt{e_2-e_1}$ (`p71_residues`); the page's last members, with the root in the numerator, each fail for some direct lattice (`p71_residue_fails`); they are clear on the facsimile. The sentence after the table gives $4\omega_3$ as third period of $\mathrm{cn}_1$, a period too but the double of the first, where the table has $4\omega_2$. GAP #572.

**62.98 — (1), (2) (p. 72).** $\mathrm{sn}'^2 = (1-z^2)(1-k^2z^2)$; $\mathrm{sn}^2 = 1/(\wp - e_1)$, $e_2 - e_1 = 1$, $e_3 - e_1 = k^2$.
**Lean:** `p72_sn`, `p72_e`. Status: *proved*.
For a lattice with $e_2 - e_1 = 1$ and its $k$ (`p72_sn`, GAP #572); every $k$ with $k^2 \neq 0, 1$ has one (62.84, GAP #574). On the right of (1) the page has $z$ for $\mathrm{sn}\,z$ (slip); the equation proved is that of p. 65.

**62.99 — (5) (p. 72).** « $\mathrm{sn}(z + 2\omega_2) = \mathrm{sn}\,z$ ».
**Lean:** `p72_period_fails`, `p72_period_corrected`. Status: *corrected*.
Doubtful on the page: no separate minus sign is seen, but a short thick stroke touches the $\mathrm{s}$ of the second member and may be one (facsimile read again on 27 December 2026, a machine reading, not checked by a person); what follows is about the reading without sign. Contradicted by the next sentence of the page and by p. 67 (7) and p. 70 (4). It fails for every lattice, at $z = \omega_2$ (`p72_period_fails`); $\mathrm{sn}(z + 2\omega_2) = -\mathrm{sn}\,z$ (`p72_period_corrected`). GAP #572.

**62.100 — (3), (4), (6) (p. 72).** $\mathrm{sn}$ through $\sigma$, $\mathrm{sn}\,z\,\mathrm{sn}(z+\omega_1) = 1/k$, poles and zeros, $\mathrm{sn}\,\omega_2 = 1$, $\mathrm{sn}\,\omega_3 = -1/k$.
**Lean:** `p70_sn₁`, `p72_sn`, `p70_zeros_poles`, `p67_choice`, `p67_values`. Status: *proved*.
$\mathrm{sn}\,\omega_2 = 1$ for a suitable sign of $\omega_2$, as the page says (GAP #572); $k = -e^{\eta_1\omega_1}/\sigma^2\omega_1$ is as on the page.

**62.101 — (8), (9) (p. 73).** Derivatives of $\mathrm{sn}_1$, $\mathrm{cn}_1$, $\mathrm{dn}_1$; $\mathrm{sn}_1'^2 = (1-(e_2-e_1)\mathrm{sn}_1^2)(1-(e_3-e_1)\mathrm{sn}_1^2)$.
**Lean:** `p73_derivatives`. Status: *proved*.
For every lattice, off the poles (GAP #572).

**62.102 — 1) généralités (p. 74).** Periods independent over $\mathbb{R}$, the period group discrete of rank 2; $E$ the field of meromorphic functions on $\mathbb{C}/\mathfrak{P}$, of finite degree over $\mathbb{C}(f)$.
**Lean:** `p74_period_group`, `p74_elliptic`, `p74_period_group_wp`, `p74_basis_change`, `p74_torus`, `isManifold_torus`, `p74_field`, `p74_finite`, `p60_theorem_V`. Status: *proved*.
For $f$ meromorphic, not constant, with two periods independent over $\mathbb{R}$, the group of periods is closed, discrete, of rank 2, and is a lattice (`p74_period_group`), and $f$ is elliptic for it (`p74_elliptic`); every lattice is the group of periods of its $\wp$ (`p74_period_group_wp`); a basis is defined up to an integral substitution of determinant $\pm1$ (`p74_basis_change`). $\mathbb{C}/\mathfrak{P}$ is a complex manifold (`isManifold_torus`), homeomorphic to the torus (`p74_torus`), and $E$ is the field of its meromorphic functions, by $F \mapsto F \circ \pi$ (`p74_field`; « meromorphic » is defined there in the charts, as Mathlib has no such notion on a Riemann surface). GAP #593. $E$ is of finite degree over $\mathbb{C}(f)$, $f$ not constant (`p74_finite`), and any two of its elements are algebraically dependent (`p60_theorem_V`), GAP #581; the page refers to Riemann's theory, Lean deduces both from 62.107. Periods and equalities are off isolated points.

**62.103 — a'), a'') (p. 74).** a') Constant without poles, « immédiat par Liouville »; a'') sum of residues 0, as many zeros as poles, at least two.
**Lean:** `p60_theorem_I`, `p81_hermite_elliptic`, `p60_theorem_III_IV`, `p60_two_poles`, `exists_zeroPoleSystem`. Status: *proved*.
The statements of 62.67–62.69: a') is `p60_theorem_I`, a'') the other names (GAP #577), « au moins deux » being `p60_two_poles`. Until 27 December 2026 our transcription had the sentence of a') struck and « immédiat par Liouville » attached to a''); on the facsimile it is underlined, and Liouville is said of a') only (facsimile read again on 27 December 2026, a machine reading, not checked by a person). The proof of a'') in Lean is by $\zeta$, $\sigma$ and Legendre's relation.

**62.104 — b), (2), (3) (p. 74).** $\wp$ by Mittag-Leffler, $\wp'$; $\wp'$ elliptic, $\wp$ periodic and even; the unique function with these poles.
**Lean:** `p61_even`, `p61_unique`. Status: *proved*.
Mathlib's `weierstrassP`, `derivWeierstrassP`, `periodic_weierstrassP`; uniqueness, the constant being fixed by $\wp - z^{-2} \to 0$ at 0, by Liouville (`p61_unique`, GAP #457).

**62.105 — c) (p. 75).** An even elliptic function with poles in $\mathfrak{P}$ is a polynomial in $\wp$, unique, of degree $k$.
**Lean:** `p75_even_polynomial`. Status: *proved*.
An even elliptic function has all its poles in $\mathfrak{P}$ iff it is a polynomial $P$ in $\wp$, off isolated points; $P$ is unique, and the order of the pole at 0 is $2\deg P$, the page's $2k$ (GAP #581).

**62.106 — d) (p. 75).** An even elliptic function is a rational function of $\wp$.
**Lean:** `p75_even_rational`. Status: *proved*.
In one and only one way, off isolated points (GAP #581); conversely the rational functions of $\wp$ are even elliptic functions. The proof is the page's, by the product $\prod(\wp - \wp a_i)^{l_i}$ (p. 77).

**62.107 — e) (p. 77).** $[E : \mathbb{C}\langle\wp\rangle] = 2$.
**Lean:** `p77_degree_two`, `p77_invariants`. Status: *proved*.
In the field $E$ of elliptic functions (`EllipticField`), $\mathbb{C}(\wp)$ is the set of the $f$ with $f(-z) = f(z)$ (`p77_invariants`), and $[E : \mathbb{C}(\wp)] = 2$ (`p77_degree_two`). GAP #581.

**62.108 — f), g) (p. 77).** $f = R_1(\wp) + \wp'R_2(\wp)$ uniquely; poles in $\mathfrak{P}$ iff $R_1$, $R_2$ polynomials; an odd one is $\wp'R(\wp)$ (p. 78).
**Lean:** `p77_decomposition`, `p77_poles_iff`, `p77_double_pole`, `p78_odd`. Status: *proved*.
f) `p77_decomposition`, off isolated points; g) `p77_poles_iff`, and its last words, « au moins pôle double », are `p77_double_pole`, for $f$ not constant, which the page leaves unsaid. The odd functions, with $R$ a polynomial iff the poles are in $\mathfrak{P}$, are `p78_odd`. GAP #581.

**62.109 — 2), (1)–(3) (p. 78).** The series of $\wp$, $\wp'$; $c_k = (2k+1)\sum'(2m\omega_1+2n\omega_2)^{-2k-2}$.
**Lean:** `p78_series`, `p78_coeff_even`, `p78_coeff_odd`. Status: *proved*.
$\wp - z^{-2}$ has the power series $\sum_{i \geq 1}(i+1)G_{i+2}z^i$: the coefficient of $z^{2k}$ is $c_k = (2k+1)G_{2k+2}$, the odd ones vanish (GAP #426). The series of $\wp'$ is Mathlib's definition `derivWeierstrassP`.

**62.110 — boxed (p. 78).** The zeros of $\wp'$ are $\omega_1, \omega_2, \omega_3$; $e_i = \wp\omega_i$ double roots; the $e_i$ distinct.
**Lean:** `p61_derivWeierstrassP_half`, `p78_zeros`. Status: *proved*.
The zeros of $\wp'$ off the periods are exactly the homologues of $\omega_1$, $\omega_2$, $\omega_3$; $\wp$ takes the value $e_i$ only at those of $\omega_i$, where $\wp' = 0$ and $\wp'' \neq 0$; the $e_i$ are distinct (`p78_zeros`, GAP #573).

**62.111 — boxed (two) (p. 79).** $\wp'^2 = 4\wp^3 - g_2\wp - g_3$ ($g_2 = 20c_1$, $g_3 = 28c_2$); $\wp'^2 = 4(\wp-e_1)(\wp-e_2)(\wp-e_3)$.
**Lean:** `p61_differential_equation`, `derivWeierstrassP_sq`. Status: *proved*.
The first is Mathlib's, the second is GAP's `IsTriple.derivWeierstrassP_sq` (GAP #572, page tag GAP #573), off the periods. « $\wp^3 - e_1$ » in the last line (slip).

**62.112 — (6), (7) (p. 80).** $\wp'' = 6\wp^2 - g_2/2$, $\wp''' = 12\wp\wp'$; $c_3 = c_1^2/3$, $c_4 = \frac3{11}c_1c_2$.
**Lean:** `p61_second_derivative`, `p61_third_derivative`, `p80_coefficients`, `p80_series_coefficients`. Status: *proved*.
(6) proved (GAP #426); (7) from the series (`p80_series_coefficients`, GAP #459): the derivatives of order 6 and 8 at 0 of $z^2F'' - 12F - 6z^2F^2 + (g_2/2)z^2$, with $F = \wp - z^{-2}$, give the coefficient equations solved by `p80_coefficients`.

**62.113 — 3) $\zeta$, (7)–(11) (p. 80).** $\zeta' = -\wp$; (8) $\zeta = u^{-1} - \frac{c_2}3u^3 - \cdots$; odd; series; $\zeta(z+2\omega) - \zeta z = 2\eta$; $\eta = \zeta\omega$; $\eta_1\omega_2 - \eta_2\omega_1 = i\pi/2$. Assumes: direct orientation.
**Lean:** `p80_zeta`, `p62_legendre`. Status: *proved*.
$\zeta' = -\wp$; $\zeta - 1/u$ analytic at 0, odd, with coefficient $-G_{2k+2} = -c_k/(2k+1)$ at $u^{2k+1}$; $\zeta(z+2\omega) - \zeta z = 2\eta$, $\eta = \zeta\omega$ (`p80_zeta`, GAP #473). « $c_2/3$ » for $c_1/3$ in (8) (index overwritten). Legendre's relation $\eta_1\omega_2 - \eta_2\omega_1 = i\pi/2$ for $(\omega_1, \omega_2)$ direct (`p62_legendre`, GAP #572).

**62.114 — (12) Hermite (p. 81).** The formula of Hermite.
**Lean:** `p81_hermite`, `p81_hermite_elliptic`, `p81_hermite_rhs_elliptic`. Status: *proved*.
As 62.79 (GAP #577). The page's order of the last derivative is hard to read; Lean has $k_i - 2$, as p. 62. The remark that the second member is elliptic because $\sum A_{i,1} = 0$ is `p81_hermite_rhs_elliptic`.

**62.115 — (13)–(15) (p. 81).** $\sigma$ as a product, $\sigma'/\sigma = \zeta$, odd, zeros, $\sigma u = u - \frac{c_1}{12}u^5 - \frac{c_2}{30}u^7$.
**Lean:** `p81_sigma`, `p81_sigma_simple`, `p81_sigma_expansion`, `p81_sigma_integral`. Status: *proved*.
$\sigma$ as a product, $\sigma'/\sigma = \zeta$, odd, zeros exactly at the periods (GAP #477), simple (`p81_sigma_simple`); (15) up to $O(u^9)$, the page writing the three terms only (`p81_sigma_expansion`), GAP #573. The second form in (14), $\sigma z = z\,e^{\int_0^z(\zeta u - 1/u)du}$, along the segment from 0 to $z$ when it contains no other period (`p81_sigma_integral`, GAP #577); the page does not say the path.

**62.116 — (16) (p. 82).** $\sigma(u+2\omega_i) = \sigma u\,e^{2\eta_i(u+\omega_i)+2i\pi}$.
**Lean:** `p82_sigma_page_false`, `p82_sigma_corrected`. Status: *corrected*.
As written, with $+2i\pi$, (16) loses the sign ($e^{2i\pi} = 1$) and fails at $u = \omega_1$ (`p82_sigma_page_false`); with $+i\pi$, as in (26) and on p. 84, it holds (`p82_sigma_corrected`, GAP #477).

**62.117 — (17)–(20 bis) (p. 82).** Jacobi's formula; $\wp u - \wp v$ through $\sigma$; the logarithmic derivatives; $\zeta(u+v) - \zeta u - \zeta v$; $\zeta(2u) - 2\zeta u$.
**Lean:** `p64_p_sub`, `p82_log_derivatives`, `p64_zeta_add`, `p82_zeta_two_mul`, `p82_jacobi`, `p82_jacobi_elliptic`. Status: *proved*.
(18) for $u$, $v$ not periods (GAP #572); (19) and (20) for $u$, $v$, $u + v$, $u - v$ not periods, (20 bis) for $2u$ not a period (GAP #573). Jacobi's formula (17), for a fundamental system of zeros and poles with $\sum a_i = \sum b_i$, off the poles (`p82_jacobi`), and the second member is elliptic (`p82_jacobi_elliptic`), GAP #577.

**62.118 — (21), (21 bis), (22) (p. 83).** $\wp(u+v) + \wp u + \wp v = \frac14(\ldots)^2$; duplication; $4\wp(2u) = \sum\wp(u+\omega_i)$.
**Lean:** `p64_p_add`, `p83_p_two_mul`, `p83_p_two_mul_sum`. Status: *proved*.
(21) for $u$, $v$, $u + v$, $u - v$ not periods, (21 bis) and (22) for $2u$ not a period; (22) from (21 bis) and (23), where the page uses Hermite's formula (GAP #573).

**62.119 — (23)–(25) (p. 83).** $1/(\wp u - e_i)$ through $\wp(u+\omega_i)$; $\wp u - e_i = (\sigma_iu/\sigma u)^2$; periods of $\sqrt{\wp u - e_i}$.
**Lean:** `p83_inverse`, `p83_sigma_i`, `p84_sigma_i`. Status: *proved*.
(23) for $u$, $u + \omega_i$ not periods; (24), (25) for each half-period; $\sigma_iu/\sigma u$ has the period $2\omega_i$ and changes sign under $2\omega_j$, $j \neq i$ (`p84_sigma_i`), so it has the period $4\omega_j$ and not $2\omega_j$. GAP #572.

**62.120 — (26) (p. 84).** Quasi-periodicity of $\sigma_i$; $\sigma_i$ even, $\sigma_i(0) = 1$; the periods of $\sqrt{\wp - e_i}$.
**Lean:** `p84_sigma_i`, `p84_periods`. Status: *proved*.
(26), $\sigma_i$ even, $\sigma_i(0) = 1$ (`p84_sigma_i`, GAP #572); the periods of $\sigma_1u/\sigma u$, $\sigma_2u/\sigma u$, $\sigma_3u/\sigma u$ are exactly the combinations of $2\omega_1$, $4\omega_2$; $2\omega_2$, $4\omega_3$; $2\omega_3$, $4\omega_1$, the page's fundamental systems (`p84_periods`, GAP #573).

**62.121 (p. 84).** Fourier expansion of $\sigma$, $A_{n+1} = -h^nA_n$, $h = e^{i\pi\omega_2/\omega_1}$.
**Lean:** `p84_quotient_periodic`, `p84_sigma_fourier`, `p84_recurrence_exponent_fails`, `p84_recurrence`, `p84_coeff`, `p84_recurrence_iff`. Status: *corrected*.
For $\mathrm{Im}(\omega_2/\omega_1) > 0$. The quotient of $\sigma u$ by $e^{\eta_1u^2/2\omega_1 - i\pi u/2\omega_1}$ is entire with the period $2\omega_1$ (`p84_quotient_periodic`), and the expansion holds for one and only one sequence $(A_n)$ (`p84_sigma_fourier`). The recurrence with $h^n$, clear on the facsimile (our transcription had $2n$, with reserve, until 0ad975a), fails (`p84_recurrence_exponent_fails`); it is $A_{n+1} = -h^{2n}A_n$ (`p84_recurrence`), or the page's with $h = e^{2i\pi\omega_2/\omega_1}$. It determines the $A_n$ up to the factor $A_0$, as the page says: $A_n = A_0(-1)^nh^{n(n-1)}$ (`p84_coeff`, `p84_recurrence_iff`). The existence comes from (3) of p. 85, proved without Fourier series; the page goes the other way. GAP #593.

**62.122 — (1)–(3) (p. 85).** $\Theta(v|t) = -\frac1i\sum(-1)^n e^{(n-\frac12)^2i\pi t+(2n-1)i\pi v}$, its sine form, $\sigma$ through $\Theta$. Assumes: $\mathrm{Im}\,t > 0$.
**Lean:** `Θ_eq_jacobiTheta₂`, `p86_sine_form`, `p85_sigma_theta`, `p85_theta_holomorphic`. Status: *proved*.
$\Theta(v|t) = i\,e^{i\pi t/4 - i\pi v}\,\theta(v + \frac12 - \frac t2|t)$ with Mathlib's `jacobiTheta₂`, and the sine form (GAP #430); (3) for the pair $(\omega_1, \omega_2)$ or $(\omega_2, \omega_1)$ that is direct, with $\Theta'_v(0) \neq 0$ (`p85_sigma_theta`, GAP #572). The series converges absolutely and $\Theta$ is holomorphic in $(v, t)$ for $\mathrm{Im}\,t > 0$ (`p85_theta_holomorphic`, GAP #593).

**62.123 — (4) (p. 85).** $\Theta(v+1|t) = -\Theta$, $\Theta(v+2|t) = \Theta$, $\Theta(v+t|t) = \Theta\,e^{-2i\pi v - i\pi t - i\pi}$; $\Theta$ odd in $v$.
**Lean:** `p85_theta_add_one`, `p85_theta_add_two`, `p85_theta_add_t`, `p85_theta_odd`. Status: *proved*.
Term by term, with no summability needed (oddness: GAP #321).

**62.124 — (5) (p. 85).** $\Theta(v|t+4) = -\Theta(v|t)$, $\Theta(v|t+8) = \Theta(v|t)$.
**Lean:** `p85_theta_t_add_four`, `p85_theta_t_add_eight`. Status: *proved*.

**62.125 (p. 85).** The zeros of $\Theta$ are $v = m_1 + m_2t$; (4) characterises $\Theta$ up to a constant.
**Lean:** `p85_theta_zeros`, `p85_theta_eq_zero_iff`, `p85_theta_characterisation`. Status: *proved*.
For $\mathrm{Im}\,t > 0$ the zeros are exactly the $m_1 + m_2t$ (`p85_theta_eq_zero_iff`, GAP #572), and an entire function of $v$ with the relations (4) is a constant multiple of $\Theta$ (`p85_theta_characterisation`, GAP #573).

**62.126 — (6), (7) (p. 86).** The forms in $h$; $\sum e^{-an^2+bn+c}$ through $\Theta$.
**Lean:** `p86_sine_form`, `p86_sum`. Status: *proved*.
The forms in $h$ are $h^{(n-\frac12)^2} = e^{(n-\frac12)^2i\pi t}$ in the sine form (`p86_sine_form`); (7) term by term (`p86_sum`), GAP #430.

**62.127 — (8) (p. 86).** The transformation $t \to -1/t$ from $\sigma(u|\omega_1,\omega_2) = \sigma(u|\omega_2,-\omega_1)$.
**Lean:** `p86_eq8_fails`, `p86_eq8_corrected`. Status: *corrected*.
As read (the sign before the ratio, which looks like a $+$, read as a product), (8) fails at $t = i$, where the ratio is 1 and (10) gives the factor $i$, with $\Theta(\frac12|i) > 0$ (`p86_eq8_fails`, same statement as `p86_eq8_false`); with the factor $t$ it holds, from (10) and (11) (`p86_eq8_corrected`), GAP #446, #449.

**62.128 — (9) (p. 86).** The heat equation $\partial_v^2\Theta = 4i\pi\partial_t\Theta$.
**Lean:** `p86_heat`. Status: *proved*.
Termwise differentiation of Mathlib's `jacobiTheta₂` (GAP #457): $\partial_v^2\Theta = 4i\pi\,\partial_t\Theta$.

**62.129 — (10)–(12 bis) (p. 87).** $\Theta(v|t) = e^{-i\pi v^2/t}\Theta(v/t|-1/t)\,i\sqrt{i/t}$; $\Theta'_v(0|t)$; the identity of the two series in $T$.
**Lean:** `p87_transformation`, `p87_derivative`, `p87_derivative_cos`, `p87_series_identity`. Status: *proved*.
(10), with the principal determination of $\sqrt{i/t}$ as on the page, from `jacobiTheta₂_functional_equation`, and (11) (GAP #430); (12), the cosine series of $\Theta'_v$, and (12 bis), the identity of the two series in $T$ for $\operatorname{Re} T > 0$ (GAP #457).

**62.130 (p. 88).** Numerical use: one of $\mathrm{Re}\,T$, $\mathrm{Re}\,1/T$ exceeds 1; $|h| \leq e^{-\pi} \approx \frac1{10}$.
**Lean:** `p88_reduction_fails`, `p88_reduction_real`. Status: *corrected*.
The alternative as written (« on a » uncertain, « ou $\mathrm{Re}\,T > 1$ » added) fails for complex $T$: $T = \frac12 + 10i$ (`p88_reduction_fails`, same statement as `p88_reduction_false`); it holds for real $T > 0$ (`p88_reduction_real`), GAP #430, #449. $e^{-\pi} \approx 1/23$.

**62.131 — (13), (14) (p. 88).** $\Theta_i$, $\vartheta_i$; $\Theta_2 = 1 + 2\sum e^{n^2i\pi t}\cos 2n\pi v$.
**Lean:** `p88_Θ₂_page_false`, `p88_Θ₂_cos`, `p88_sigma_i_theta`. Status: *corrected*.
The cosine form of $\Theta_2$ lacks $(-1)^n$ (its exponential form has it; the transcription notes the line is so on the page): false at $v = 0$, $t = i$ (`p88_Θ₂_page_false`); with $(-1)^n$ it holds (`p88_Θ₂_cos`), GAP #430. (13), with the exponential series (14) of $\Theta_1$, $\Theta_2$, $\Theta_3$, is `p88_sigma_i_theta` (GAP #572); the cosine forms of $\Theta_1$ and $\Theta_3$ are not formalised.

**62.132 — (15) (p. 89).** $e_i$ through the $\Theta_i(0)$; $2\eta_1\omega_1 = -\Theta'''0/6\Theta'0$, $\Theta'0 = \pi\Theta_10\Theta_20\Theta_30$.
**Lean:** `p89_e_theta`, `p89_theta_null`, `p89_e_fourth_powers`, `p89_e₃_half_fails`, `p89_e₃_half_fails_all`. Status: *corrected*.
For $(\omega_1, \omega_2)$ direct: the $e_i$ and $2\eta_1\omega_1$ through the derivatives at 0 (`p89_e_theta`), $\Theta'0 = \pi\Theta_10\Theta_20\Theta_30$ (`p89_theta_null`), and (15) with $\frac13$ before $e_3$ (`p89_e_fourth_powers`). The page has $\frac12$ there (the transcription marks it as so on the page): with $\Theta_2$ for the last $\Theta$, whose index is illegible, the line fails for some direct lattice (`p89_e₃_half_fails`); GAP #573. So it does with $\Theta_1$ or $\Theta_3$: whichever of the three is read, some direct lattice contradicts it (`p89_e₃_half_fails_all`, GAP #577).

**62.133 — recapitulation (p. 90).** $g_2 = 20c_1$, $g_3 = 28c_2$ (boxed), $g_2^3 - 27g_3^2 \neq 0$, $4z^3 - g_2z - g_3 = 4\prod(z - e_i)$, $e_i$ distinct, the sums for $c_1$, $c_2$, $e_i$, $\omega_i$.
**Lean:** `p61_differential_equation`, `p79_g`, `disc_ne_zero`, `e_sum`, `e_ne`, `p91_exists_g₂_g₃`, `p90_exists_e`, `p90_cubic`. Status: *partial*.
The boxed relations as in 62.74, with $c_1$, $c_2$ the coefficients of `p78_series` (`p79_g`, GAP #426); $g_2^3 - 27g_3^2 \neq 0$ (`disc_ne_zero`, GAP #466); $\sum e_i = 0$ and $g_2$, $g_3$ through the $e_i$ (`IsTriple.e_sum`), the factorisation of $4z^3 - g_2z - g_3$ (`IsTriple.p90_cubic`, GAP #577), and the $e_i$ distinct (`IsTriple.e_ne`), GAP #572, page tags GAP #573. The page takes $g_2$, $g_3$ or the $e_i$ as data: a lattice with the given values exists as soon as $g_2^3 - 27g_3^2 \neq 0$ (`p91_exists_g₂_g₃`), resp. the $e_i$ are distinct of sum 0, in the given order (`p90_exists_e`, which the page does not state), GAP #574. $e_i = \wp\omega_i$ is written without the $-1/(2\omega)^2$ terms. Not formalised: the $\omega_i$ as integrals.

**62.134 (p. 90).** $g_2 = 4(e_2e_3 + e_3e_1 + e_1e_2)$, $g_3 = 4e_1e_2e_3$. Assumes: $\sum e_i = 0$.
**Lean:** `p90_g`, `p90_page_false`. Status: *corrected*.
The sign of $g_2$ is missing.

**62.135 (p. 90).** « $g_? = 20c_?$ » in terms of $c_1$, $c_2$.
**Lean:** none. Status: *reading to check*.
Indices unreadable; $g_3 = 28c_2$ expected.

**62.136 — Fonction modulaire (p. 91).** $J = g_2^3/\Delta$ is homogeneous of degree 0, holomorphic in $\tau$, takes all values, is invariant under the modular group.
**Lean:** `p91_homogeneous`, `p91_modular`, `p91_J_eq`, `p91_holomorphic`, `p91_J_holomorphic`, `p91_J_surjective`, `p91_exists_g₂_g₃`. Status: *proved*.
Homogeneity ($g_2$, $g_3$ of weights 4, 6, $J$ of degree 0) and invariance under the modular group (GAP #426); « degré 2 et 3 » are the indices $k$ of the weights $2k$. For the lattice of 1, $\tau$: $g_2$, $g_3$ holomorphic on the upper half-plane through Mathlib's Eisenstein series (`p91_holomorphic`, GAP #459); $g_2^3 - 27g_3^2 = (2\pi)^{12}\eta^{24} \ne 0$ for every lattice (`disc_ne_zero`, from Mathlib's discriminant), so $J$ is holomorphic on the whole upper half-plane (`p91_J_holomorphic`, GAP #466). $J$ takes every value in $\mathbb{C}$ (`p91_J_surjective`), and $g_2$, $g_3$ are arbitrary with $g_2^3 - 27g_3^2 \neq 0$ (`p91_exists_g₂_g₃`), GAP #574. The page takes the free choice of $g_2$, $g_3$ for granted and deduces the values of $J$; Lean goes the other way: the image of $J$ is open and closed, hence $\mathbb{C}$, and the choice of $g_2$, $g_3$ follows by a homothety.

**62.137 (p. 92).** $J\tau = a$ determines $\tau$ up to the modular group; $J$ locally injective except at the elliptic points; two classes $i$, $\rho$.
**Lean:** `p92_J_eq_iff`, `p92_J_eq_homothetic`, `p92_locally_injective`, `p92_two_classes`, `p92_singular_values`. Status: *proved*.
$J(\tau) = J(\tau')$ iff $\tau' = g\tau$, $g \in \mathrm{SL}(2, \mathbb{Z})$ (`p92_J_eq_iff`), and $J$ determines the group of periods up to a homothety (`p92_J_eq_homothetic`); $J$ is injective near $\tau$ iff no $g \neq \pm1$ fixes $\tau$ (`p92_locally_injective`); the fixed points form exactly the two classes of $i$ and $\frac12 + i\frac{\sqrt3}2$ (`p92_two_classes`). $J' = 0$ exactly where $J$ is $J(i)$ or $J(\frac12 + i\frac{\sqrt3}2)$ (`p92_singular_values`). GAP #576. Not formalised, and outside the statements counted here: the inverse function $\tau(J)$ itself, whose singular points the page deduces, and the closing remark on Picard's theorems.

**62.138 (p. 92).** $J(i) = 0$ ($g_2 = 0$), $J(\frac12 + i\frac{\sqrt3}2) = 1$ ($g_3 = 0$).
**Lean:** `p92_J_hexagonal`, `p92_g₃_square`, `p92_J_square`, `p92_g₂_g₃_zero`. Status: *refuted*.
Swapped. On $\mathbb{Z} + \mathbb{Z}\rho$, $G_4 = 0$, $J = 0$ (`p92_J_hexagonal`): the page's $J(\frac12 + i\frac{\sqrt3}2) = 1$ is refuted in Lean. On $\mathbb{Z} + \mathbb{Z}i$, $g_3 = 0$ (`p92_g₃_square`) and $g_2 \neq 0$ since $\Delta \neq 0$, so $J(i) = 1$ (`p92_J_square`, GAP #466): the page's $J(i) = 0$ is refuted in Lean too. The page's converse holds with the two cases exchanged: $g_2 = 0$ iff $\tau$ is a transform of $\frac12 + i\frac{\sqrt3}2$, $g_3 = 0$ iff it is one of $i$ (`p92_g₂_g₃_zero`, GAP #576).

**62.139 — (1), (2) (p. 93).** $\mathrm{sn}$ inverse of $\int dx/\sqrt{(1-x^2)(1-k^2x^2)}$, odd; the relations; the differential equations.
**Lean:** `p93_inverse`, `p71_table`, `p70_table`, `p69_derivatives`, `p72_sn`. Status: *partial*.
For the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84): near 0, $\mathrm{sn}$ of the integral from 0 to $w$ is $w$ (`p93_inverse`); $\mathrm{sn}$ odd, $\mathrm{cn}$, $\mathrm{dn}$ even, the relations (1) and the equations (2), in the form of the squares and of the products, off the poles. GAP #572. Not formalised: the inversion of the integral away from 0 (for $0 < k < 1$, the value $K$ at 1 is in 62.142).

**62.140 — (3) (p. 93).** The Taylor expansions of $\mathrm{sn}$, $\mathrm{cn}$, $\mathrm{dn}$, $\alpha = \frac12(k + 1/k)$.
**Lean:** `p93_taylor_sn`, `p93_taylor_cn`, `p93_taylor_dn`. Status: *proved*.
All the coefficients written on the page, as derivatives at 0, up to order 7 for $\mathrm{sn}$ and 6 for $\mathrm{cn}$, $\mathrm{dn}$, for the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84), GAP #572.

**62.141 — Dégénérescence (p. 93).** $k = 0$: $\sin$, $\cos$, 1; $k = 1$: $\mathrm{th}$, $1/\mathrm{ch}$, $\mathrm{dn} = 1/\mathrm{th}$.
**Lean:** `p93_dn_page_false`, `p93_dn_corrected`, `p93_k_zero`, `p93_k_one`, `p93_degenerate_cn`, `p93_degenerate_dn`. Status: *corrected*.
$\mathrm{dn} = 1/\mathrm{ch}$ for $k = 1$. The solution of the equation of p. 65 is $\sin$ for $k = 0$ and $\mathrm{th}$ for $k = 1$ near 0 (`p93_k_zero`, `p93_k_one`), hence $\mathrm{cn} = \cos$, and $\mathrm{cn} = \mathrm{dn} = 1/\mathrm{ch}$ (`p93_degenerate_cn`), GAP #572; $\mathrm{dn} = 1$ for $k = 0$ (`p93_degenerate_dn`, GAP #573).

**62.142 — Périodes (p. 93).** $K$, $K'$, $K''$; periods $4K$, $4iK'$; the table of periods, zeros and poles; the margin for $k < 1$; orders 2 and 4.
**Lean:** `p93_periods`, `p94_periods`, `p94_orders`, `p94_real`, `p94_margin_sn_fails`, `p94_double_shifts`, `p70_zeros_poles`, `p71_zeros_poles`, `p71_poles`, `p93_exists_lattice`. Status: *partial*.
For every lattice: the zeros and the poles (GAP #572, #573), the periods of the table, exactly (`p94_periods`), the orders 2 for the proper periods and 4 for the common ones $4K$, $4iK'$ (`p94_orders`), GAP #573. For a normalised lattice with $\omega_2 = K$ real and $\omega_1 = iK'$ purely imaginary, $0 < k < 1$ and $K$, $K'$ are the two integrals (`p93_periods`), and the margin holds (`p94_real`), except « pas de zéros » for $\mathrm{sn}$, which fails at $u = 0$ (`p94_margin_sn_fails`; the zeros are the $2mK$, as in the page's table), GAP #572. Every $k$ with $k^2 \neq 0, 1$ comes from a normalised lattice with $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$ (62.84, GAP #574). For a given $0 < k < 1$, the integrals $K$, $K'$ formed from $k$ are the half-periods $\omega_2 = K$, $\omega_1 = iK'$ of such a lattice (`p93_exists_lattice`, GAP #576). Not formalised: the integrals for $k$ not in $(0, 1)$. « $2m'iK$ » for $2m'iK'$; « pôles » missing for $\mathrm{dn}$.

**62.143 (p. 94).** The shifts by $2K$, $2iK'$, $2K''$ and by $K$, $iK'$, $K''$.
**Lean:** `p94_double_shifts`, `p94_shifts`, `p94_dn_shift_fails`. Status: *corrected*.
All hold off the poles, for $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$, $k' = \mathrm{dn}\,K$ (`p94_double_shifts`, `p94_shifts`), except the last: $\mathrm{dn}(u+K'') = ik'\,\mathrm{sn}\,u/\mathrm{cn}\,u$, so on the page (no sign before $ik'$; the numerator is overwritten and reads $\mathrm{sn}\,u$), fails (`p94_dn_shift_fails`); the sign is $-$. GAP #572.

**62.144 (p. 94).** $\mathrm{sn}(iu|k) = i\,\mathrm{sn}(u|k')/\mathrm{cn}(u|k')$, …; the table of values.
**Lean:** `p94_imaginary`, `p94_values`, `p94_poles`. Status: *proved*.
For the $k$ of a normalised lattice $\Lambda$, that is every $k$ with $k^2 \neq 0, 1$ (62.84), $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$; the functions of $k'$ are those of the lattice $i\Lambda$ (`p94_imaginary`). The finite values of the table are in `p94_values` (GAP #572), the poles at $iK'$, $3iK'$ in `p94_poles` (GAP #573).

**62.145 (p. 95).** Weierstrass and Legendre: $k = \sqrt{(e_3-e_2)/(e_1-e_2)}$, $M = \sqrt{e_1-e_2}$, $\mathrm{sn}$, $\mathrm{cn}$, $\mathrm{dn}$ through $\sigma$, $\sigma_i$; $\wp = e_2 + M^2/\mathrm{sn}^2(Mu)$; $K = M\omega_1$, …; $3e_i$ in $k'$.
**Lean:** `p95_weierstrass_legendre`, `p95_real`, `p93_exists_lattice`. Status: *proved*.
For every lattice and $M^2 = e_1 - e_2$ (`p95_weierstrass_legendre`); for $\omega_1$ real and $\omega_2$ purely imaginary, $e_2 < e_3 < e_1$, $0 < k < 1$, and $M\omega_1$, $M\omega_2/i$ are the integrals $K$, $K'$ of p. 93 (`p95_real`). GAP #572. The index of $\sigma_2$ under $\mathrm{dn}$ and the first term of $3e_2$ ($-2$) are hard to read. The page's remark that one may start from a given $k$ is `p65_exists_lattice` (62.84, GAP #574), with $K$, $K'$ as integrals for $0 < k < 1$ in `p93_exists_lattice` (GAP #576).

**62.146 (p. 96).** $\mathrm{sn}$, $\mathrm{cn}$, $\mathrm{dn}$ through $\Theta$.
**Lean:** `p96_theta`. Status: *proved*.
For the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84), $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$, with the determinations $\sqrt k = \Theta_1(0)/\Theta_3(0)$, $\sqrt{k'} = \Theta_2(0)/\Theta_3(0)$, which the page does not specify (GAP #572).

**62.147 — Formules d'addition (p. 96).** $\mathrm{sn}(u+v)$, $\mathrm{cn}(u+v)$, $\mathrm{dn}(u+v)$.
**Lean:** `p96_addition`, `p96_addition_mul`, `p96_addition_consistent`. Status: *proved*.
For the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84), $u$, $v$, $u + v$ not poles and $1 - k^2\mathrm{sn}^2u\,\mathrm{sn}^2v \neq 0$, conditions the page leaves out (`p96_addition`); without the last one, multiplied by the denominator (`p96_addition_mul`), GAP #572.

## 4. Status table

| No. | Page | Label | Content | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|---|
| 62.1 | 3 | — | $s^*(\underline{L}) \simeq \mathcal{L}_{C/S}$ (Lie sheaf), $\underline{V}_{C/S} = f^*\mathcal{L}$, $s^*(\underline{L}^{\otimes n}) \simeq \mathcal{L}^{\otimes n}$ | $C/S$ elliptic, $S$ loc. noetherian | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.2 | 3 | — | the section $\sigma$ of $\underline{L}$ gives injections $\underline{L}^{\otimes n} \to \underline{L}^{\otimes n+1}$, $\mathcal{E}_n = f_*(\underline{L}^{\otimes n})$ | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.3 | 4 | Proposition 1 | $\underline{L}^{\otimes n}$ cohomologically flat; $f_*$ locally free of rank 0 ($n<0$), 1 ($n = 0, 1$), $n$ ($n \geq 1$); ample iff $n \geq 1$, very ample iff $n \geq 3$ | — | — | not formalised | Needs schemes over a base (not in Mathlib); Riemann–Roch. |
| 62.4 | 5 | Proposition | $\mathcal{E}_0 = \mathcal{E}_1 \subset \mathcal{E}_2 \subset \cdots$, $\mathcal{E}_i$ locally free of rank $i$, $\mathcal{E}_0 = \underline{O}_S$ | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.5 | 5 | Proposition 2 | the injections are universally injective; $\mathcal{L}_n \otimes \mathcal{L}_m \simeq \mathcal{L}_{m+n}$ for $n, m \geq 0$, $\neq 1$; graded algebra | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.6 | 6 | Corollaire | $\mathcal{L}_n \simeq \mathcal{L}_2^{\otimes n'}$ or $\mathcal{L}_2^{\otimes n'}\otimes\mathcal{L}_3$ | $n \geq 2$ | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.7 | 6 | Corollaire | $\mathcal{E}_3$ generates $\Gamma_*(f, \underline{L})$ | — | — | not formalised | Needs schemes over a base (not in Mathlib). Taken literally it is false in degrees 1, 2 (the reading); in the intended sense, the filtered algebra $\bigcup\mathcal{E}_n$ generated by $\mathcal{E}_3$, it is true, and that is the sense not formalised. |
| 62.8 | 6 | Proposition 3 | $\mathcal{L}\otimes\mathcal{L}_n \to \mathcal{L}_{n+1}$ iso iff $p \nmid n$ ($p$ the characteristic exponent of $k(s)$) | $n \geq 2$ | — | not formalised | Needs schemes over a base (not in Mathlib). The local computation (the derivative of a pole of order $n$) is on p. 7. |
| 62.9 | 7 | Corollaire | in characteristic $p$, $\mathcal{L}\otimes\mathcal{L}_n \to \mathcal{L}_{n+1}$ is zero when $p \mid n$ | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.10 | 7 | boxed | exact sequence $0\to\mathcal{E}_n\to\mathcal{E}_{n+1}\to\mathcal{L}^{\otimes n+1}\to R^1f_*$, hence $\mathcal{L}_{n+1}\simeq\mathcal{L}^{\otimes(n+1)}$, $n\geq 2$ | — | — | not formalised | Needs schemes over a base (not in Mathlib). Holds from $n \geq 1$. |
| 62.11 | 8 | — | $C \to \mathbf{P}(\mathcal{E}_3)$, $C$ a relative cubic divisor; $s$ a section, $D = \mathbf{P}(\mathcal{E}_3/\mathcal{E}_1)$ an inflexion tangent; adapted bases depend on 5 parameters | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.12 | 9 | boxed | $1, y, x, y^2, xy, y^3$ a basis of $\mathcal{E}_6$; the equation $x^2 + ay^3 + bxy + cy^2 + dx + ey + f = 0$; margin $\Delta \in \mathcal{L}^{\otimes 12}$ | — | — | partial | The weight 12 of $\Delta$ is Mathlib's `variableChange_Δ` ($u^{-12}$); the basis statement needs Riemann–Roch. His $x$ has a pole of order 3, his $y$ of order 2. |
| 62.13 | 9 | — | $\Phi(x,y,z) = x^2z + ay^3 + bxyz + cy^2z + dxz^2 + fz^3$ defines $C$ in $\mathbf{P}(\mathcal{E}_3) \simeq \mathbf{P}^3_S$ | — | — | reading to check | The term $eyz^2$ is missing (as on the page) and the exponent 3 is doubtful (a plane is meant). |
| 62.14 | 10 | Proposition | a curve with a « base spéciale » of $\mathcal{E}_3$ is the same as sections $a, \ldots, f$ with $\delta(a,\ldots,f) \neq 0$, compatibly with base change | — | — | not formalised | Needs schemes over a base (not in Mathlib). « $\neq 0$ » read with reserve; « unité » two lines above. $\delta$ is not written (« \ldots »). |
| 62.15 | 10 | — | $\mathfrak{M} = \mathrm{Spec}\,\mathbb{Z}[A,\ldots,F][\delta^{-1}]$ with the triangular group represents curves with special base | — | — | not formalised | Needs schemes over a base (not in Mathlib). « $BXY^2$ » on p. 11 is a doubtful reading ($bxy$ on p. 9). |
| 62.16 | 12 | — | two points give isomorphic curves iff conjugate under $G(S)$; every curve comes from $\mathfrak{M}(S')$; the functor of classes is (pro-)representable | — | — | not formalised | Needs schemes over a base (not in Mathlib). « pro-représentable » read with reserve. |
| 62.17 | 13 | boxed $\mu^2 - \lambda^3 = 0$ | the automorphisms $(\lambda, \mathrm{diag}(1,\lambda^2,\lambda^3))$ are the triangular matrices with diagonal $(1, \lambda, \mu)$, $\lambda = (\mu/\lambda)^2$, $\mu = (\mu/\lambda)^3$ | units | `p13_mu_sq_eq_lambda_cube`, `p13_unique` | proved |  |
| 62.18 | 13 | — | for such a base the equation is $x^2 - y^3 + bxy + cy^2 + dx + ey + f = 0$, characterised by $x^2 - y^3 \in \mathcal{E}_5$ | — | — | not formalised | Needs schemes over a base (not in Mathlib). The page writes « $x$ » twice ($y$ meant the second time). |
| 62.19 | 14 | — | no finer normalisation without base change; after a finite flat one, $\delta = 1$ by a 12th (or 24th) root | — | — | partial | Mathlib's `variableChange_Δ`: $u$ with $u^{12} = \Delta$ normalises $\Delta = 1$; the descent statement is not formalised. |
| 62.20 | 15 | — | the symmetry $x \mapsto -x$ turns $x^2 = y^3 + axy + by^2 + cx + dy + e$ into the same with $-a$, $-c$, so $a = c = 0$ | 2 invertible; the symmetry posed | `p15_symmetry`, `p15_a_c_zero` | proved | The page poses $sx = -x$ (« en supposant »). |
| 62.21 | 15 | boxed | $x^2 = y^3 + ay^2 + by + c$; $\delta \neq 0$ says the roots of $y^3 + ay^2 + by + c$ are distinct | — | `p15_discriminant` | proved | $\Delta = 16\prod(y_i - y_j)^2$. |
| 62.22 | 15 | — | $C/\mathbb{Z}_2$ is a Brauer–Severi $P$ with a section; $C$ ramified over the section at infinity and an étale divisor of degree 3 of $\underline{V}(\underline{L}^{\otimes 2})$ | char. $\neq 2$ | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.23 | 16 | — | the canonical symmetry of order 2 acts by $-1$ on $\mathcal{L}$; for residue characteristics $\neq 2$ a supplement $L_3$; the normalised group $\begin{pmatrix}1&\alpha&0\\0&\lambda^2&0\\0&0&\lambda^3\end{pmatrix}$, « groupe affine à 1 variable » | — | — | reading to check | Heavily struck, « À compléter »; « groupe affine » read with reserve (that group is $\mathbb{G}_a \rtimes \mathbb{G}_m$ with weight 2, the affine group up to the central $\mu_2$). |
| 62.24 | 16 | question | the corresponding normalisation of the equation | — | — | not formalised | A question. |
| 62.25 | 18 | scratch | $j$, $j-1$ units; local case: $(1 - j^{-1})^2$, $(1/(j-1))^3 \in A^6A^*$ | $A$ local | — | reading to check | Scratch, several words illegible. The second transcription (`62_scan019`) reads more: « Cas A local normal », « j une unité, pas j − 1 », and $(j/(j-1))^3$ where ours has $(1/(j-1))^3$ (review/transcriptions.md). |
| 62.26 | 18 | scratch | $j \equiv 1$: $b^3 = 0$, $c$ invertible, invariant $c \in A^*/A^{*3}$ (Kummer $\mathbb{Z}/3$); $j \equiv 0$: $c^2 = 0$, invariant $b \in A^*/A^{*2}$ (Kummer $\mathbb{Z}/2$) | $A$ reduced | — | not formalised | Right for the trisection data (weights 2, 3) of pp. 41–53; Kummer theory over a local ring is not formalised. |
| 62.27 | 18 | boxed | $-27c^2/(b^3 - 27c^2) = j$, $b^3/c^2 = 27(j-1)/j$, the cubic $x^3 + 27\frac{j-1}{j}(x+1)$ | — | `p18_page_j_false`, `p18_page_cubic_false`, `p18_corrected`, `p18_cubic_corrected` | corrected | One error, not three: the boxed $b^3/c^2 = 27(j-1)/j$ and the cubic (take $b = c$) follow exactly from the first line through « $27c^2(j-1) = b^3j$ », and the first line rests on the doubted « $\Delta = b^3 - 27c^2$ ? » of p. 20 (62.29); p. 18 itself has no question mark (both transcriptions). With $j = 27c^2/(4b^3 + 27c^2)$ (pp. 20, 22, 39): $b^3/c^2 = 27(1-j)/4j$, cubic $x^3 + h(x+1)$, $h = 27(1-j)/4j$. |
| 62.28 | 20 | — | $\prod_{i\neq j}(x_i - x_j) = \prod_i f'(x_i)$ | — | `p20_prod_deriv` | proved | With $f'(x_i) = \prod_{j \neq i}(x_i - x_j)$. |
| 62.29 | 20 | boxed « $\Delta = b^3 - 27c^2$ ? » | for $a = 0$, $j = -27c^2/\Delta$, $\Delta = \prod(3x_i^2 + b)$ expanded | $x^3 + bx + c$ | `p20_prod`, `p20_page_false` | corrected | Two slips. The box: $\prod(3x_i^2 + b) = 4b^3 + 27c^2$; the expansion line above it is right (facsimile viewed), his own question mark, a struck digit (« 9 » or « 4 », second transcription) before $b^3$. The sign: $\prod f'(x_i) = -\mathrm{disc}$ for a cubic, so with $\Delta = \prod f'(x_i)$ the $j = -27c^2/\Delta$ would have the sign opposite to p. 22 and pp. 35–39. The consistent correction is $\Delta = -\prod(3x_i^2 + b) = -(4b^3 + 27c^2)$, the discriminant, as `jc` uses; it alone agrees with p. 18's « $j \equiv 1$ : $b^3 = 0$ ». |
| 62.29a | 21 | pencil, Bourbaki verso | « fait général … métrisables ! » against Corollaire 1 of the typed Bourbaki n° 276 (complete filtered modules) | — | — | reading to check | Mostly illegible; the hand looks like his, without certainty (transcription). A remark on the typed text, not on elliptic curves; no second transcription compared. |
| 62.30 | 22 | — | $\frac{(t+1)(2t-1)(t-2)}{t(t-1)} = \frac{(2x_1-x_2-x_3)(2x_2-x_3-x_1)(2x_3-x_1-x_2)}{(x_1-x_2)(x_2-x_3)(x_3-x_1)}$ | $t$ a cross-ratio of the roots | `p22_cross_ratio`, `p22_cross_ratio_inv`, `cr_div` | proved | The second transcription reads a $-$ before the right side (ours: no sign, an overwritten sign in the numerator): with it the identity is exact for p. 24's $t = (x_3-x_1)/(x_3-x_2)$; without it, for $t = (x_3-x_2)/(x_3-x_1)$. Either way $j$, its square, is unaffected. |
| 62.31 | 22 | boxed twice | $j = -\frac{1}{27\Delta}[\ldots]^2$, $\Delta = ((x_1-x_2)(x_2-x_3)(x_3-x_1))^2$; $\sqrt{-27\Delta j} = -2a^3 + 9ab - 27c$; $j = (27c + 2a^3 - 9ab)^2/(-27\Delta)$ | Vieta | `p22_sqrt`, `p22_j` | proved | Ties to `Folder62.j`. |
| 62.31a | 23 | pencil, Bourbaki verso | « engendré » above « par $\mathfrak{m}$ et $X$ » in Proposition 5 of n° 276, and « Dire que … topologie … celle de la conv. … des coefficients » | — | — | not formalised | An instruction to the drafter (describe the topology of $A[[X]]$ as that of the convergence of the coefficients), partly illegible; same hand as p. 21. |
| 62.32 | 24 | — | $y^2 = 4x^3 - h(x+1)$, $h = 27j(j - 2^63^3)^{-1}$ | $j \neq 0, 1728$; 6 invertible | `p24_generic` | proved | Here $j$ is the classical invariant (Mathlib's), unlike the $j$ of pp. 18–39. |
| 62.33 | 24 | boxed | the cross-ratio $((0,1,\infty,t))$, $t = (x_3-x_1)/(x_3-x_2)$, $t-1$, $t+1$, $2t-1$, $t-2$ | — | `p24_cross_ratio` | proved |  |
| 62.34 | 27 | (1), (2) | $\mathrm{Aut}(\mathbf{P}^1_S; 0,1,\infty) = \mathfrak{S}_3 = \{1,\varphi,\psi,\lambda,\mu,\nu\}$; $\lambda, \mu, \nu$ the transpositions fixing $1, \infty, 0$ | — | `p29_fixed`, `p27_automorphisms` | partial | In Lean: the fixed points of $\lambda, \mu, \nu, \varphi$ off $\{0, 1\}$ (`p29_fixed`), the table of the six maps (62.35–62.40), and, over a field, that a Möbius map sending each of $0, 1, \infty$ to one of them is a scalar multiple of one of the six (`p27_automorphisms`, GAP #443). Over a general base $S$ not formalised. The margin « renommer … ?? » is a suggestion, not counted. |
| 62.35 | 27 | 3) a) | $\varphi^2 = \psi$, $\psi^2 = \varphi$, $\varphi\psi = \psi\varphi = 1$ | — | `p27_table_a` | proved | As Möbius matrices up to sign. |
| 62.36 | 27 | 3) b) | $\lambda^2 = \mu^2 = \nu^2 = 1$ | — | `p27_table_b` | proved |  |
| 62.37 | 27 | 3) c) | $\lambda\mu = \mu\nu = \nu\lambda = \varphi$, $\mu\lambda = \nu\mu = \lambda\nu = \psi$ | — | `p27_table_c` | proved | Exact for the product « first the left factor »; for $g \circ h$ each product would be the other element of its class. |
| 62.38 | 27 | 3) d) | the twelve relations $\varphi\lambda = \mu\varphi = \nu$, …, $\psi\lambda = \nu\psi = \mu$ | — | `p27_table_d` | proved | Same convention. |
| 62.39 | 27 | — | $\{1,\varphi,\psi\}$ cyclic of order 3, invariant, quotient $\mathbb{Z}/2$, semidirect product; $\lambda,\mu,\nu$ the only elements of order 2 | — | `p27_order_two` | proved | The count is in the abstract $\mathrm{Perm}(\mathrm{Fin}\,3)$; its identification with the six substitutions is 62.35–62.38; invariance and the semidirect product are not stated in Lean. |
| 62.40 | 27 | 4), 5) | the conjugations ${}^\varphi\lambda = \mu$, …, ${}^\lambda\varphi = \psi$, … | — | `p27_conj` | proved |  |
| 62.41 | 27 | 6) | $\sigma t = (t-2)/(2t-1)$, $\sigma^2 = \mathrm{id}$ | 3 invertible | `p27_sigma`, `kappa_kappa` | proved |  |
| 62.42 | 27 | « Normalisateur : $\mathfrak{S}_6$ »; margin p. 29 « Prouver … $\mathfrak{S}_3\times(\mathbb{Z}/2)$ » | the normaliser of $\mathfrak{S}_3$ in $\mathrm{Aut}\,\mathbf{P}^1_S$ | — | `p27_sigma` | partial | $\sigma$ commutes with $\mathfrak{S}_3$ and is not in it, so $\mathfrak{S}_3\times\mathbb{Z}/2$ is contained in the normaliser; equality not formalised. « $\mathfrak{S}_6$ »: index doubtful, and $\mathfrak{S}_6$ does not embed in $\mathrm{PGL}_2$. |
| 62.43 | 29 | 7) | $\sigma 0 = 2$, $\sigma 1 = -1$, $\sigma\infty = \frac12$ | 3 invertible | `p29_sigma_values` | proved |  |
| 62.44 | 29 | 8) | ramification: fixed points $(1,-1)$, $(\infty,\frac12)$, $(0,2)$ of $\lambda,\mu,\nu$, stable by $\sigma$; $\Phi_6(t) = 0$ for $\varphi$, $\psi$; $\bar S$ fixed by $\sigma$ | — | `p29_fixed`, `p29_sigma_fixed`, `p29_sigma_values` | proved |  |
| 62.45 | 29 | — | $\bar S$ unramified over points of characteristic $\neq 2, 3$; $\mathbb{Z}_2 = \mathfrak{S}_3/(\mathbb{Z}/3)$ acts non-trivially | — | — | not formalised | Needs schemes over a base (not in Mathlib) (the discriminant of $t^2 - t + 1$ is $-3$). |
| 62.46 | 29 | diagram p. 31 | the automorphisms of $\mathbf{P}^1$ preserving $\bar S$: an extension of $\mathbb{Z}/2$ by a twisted $\mathbf{G}_m$ | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.47 | 31 | — | $\mathfrak{S}_3\times\mathbb{Z}_2$ acts tamely without characteristic 2, 3; the quotients by $\mathfrak{S}_3$ and $\mathbb{Z}/3$ are $\mathbf{P}^1_S$ with three, resp. two, sections | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.48 | 33 | — | over $S' = S(\sqrt{-3})$, $(\mathbf{P}^1_S/(\mathbb{Z}/3))_{S'} \simeq \mathbf{P}^1_{S'}$; $\mathbf{P}^1_S/(\mathbb{Z}/3)$ a $\mathbf{G}_m$-bundle with an unramified bisection (a nondegenerate quadratic form) | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.49 | 35 | (9) | $g(s) = \lambda s^n$, $n = 2$, $\lambda = 1$: $r = s^2$ | $S = \mathrm{Spec}\,\mathbb{Z}[\frac12,\frac13]$ | `p39_f_sq` | partial | $g \circ f = j$ is checked; that an endomorphism of $\mathbf{G}_m$ is $\lambda s^n$ needs a reduced connected base (the reading). |
| 62.50 | 37 | — | $f(t) = (1+u^3)/(1-u^3)$, $u = (t-x')/(t-x'')$, $f = v^{-1}hu$, $h^*(t) = -t^3$; the expansion; $x'^3 = x''^3 = -1$, $x'+x'' = 1$, $x'x'' = 1$, … | $x', x''$ primitive sixth roots | `p37_roots`, `p37_f` | proved |  |
| 62.51 | 39 | (10), (11) boxed | $f(t) = \frac{1}{3\sqrt{-3}}\frac{(t+1)(2t-1)(t-2)}{t(t-1)}$, $j = (gf)^*(t) = -\frac{1}{27}(\ldots)^2$, defined over $S$; a Galois $\mathfrak{S}_3$-cover unramified over $\mathbf{G}_m - 1$ | — | `p37_f`, `p39_f_sq`, `j_eq_iff`, `stabilizer_trivial_iff`, `j_inv`, `j_one_sub`, `j_div_sub_one`, `j_one_div_one_sub`, `j_sub_one_div`, `j_sub_j` | partial | The formulas (10), (11) are proved exactly (`p37_f`, `p39_f_sq`). « Defined over $S$ » and the Galois $\mathfrak{S}_3$-cover unramified over $\mathbf{G}_m - 1$ only fibre by fibre over a field with 6 invertible (existing `Folder62.lean`): $j$ separates the orbits (`j_eq_iff`), and the action is free exactly where $j \neq 0, 1$ (`stabilizer_trivial_iff`). As 62.54, 62.56, 62.58. |
| 62.52 | 39 | (12) | $\sigma'(t) = \sigma''(t) = 1/t$ | — | `p39_sigma'`, `j_kappa_mul` | proved |  |
| 62.53 | 41 | — | a Brauer–Severi $X$ with an unramified trisection $X'$, classified by $H^1(S,\mathfrak{S}_3)$; an involution $\sigma$ giving the associated $X''$; a bisection | — | — | not formalised | Needs schemes over a base (not in Mathlib). « sur $X$ » twice, $S$ meant. |
| 62.53a | 42 | pencil, Bourbaki verso | « topol. » called into « suite de groupes abéliens » of Lemme 1 of n° 276 | — | — | not formalised | One word: the groups of the Lemma are topological (its first line says so); no statement. |
| 62.54 | 43 | — | $X \to \mathbf{P}^1_S$ ramified over $0,\infty,1$ with fibres $X'$, $X''$, $X_1$; a section $s$ off $X'$ gives the invariant $j$; if $j$, $j - 1$ are units, $j^{-1}$ of the $\mathfrak{S}_3$-cover defines $X$ | 6 invertible | `stabilizer_trivial_iff`, `j_eq_iff` | partial | Fibre by fibre (existing). « celle de $\infty$ » for the fibre over 0. |
| 62.55 | 45 | — | the invariant reconstructs $(X, X', s)$; for $X$ normal integral and $j \not\equiv 0, 1$ too; which $j$ occur? (i), (ii) | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.56 | 47 | — | $j = 0$: reduction to $\mathbb{Z}/2$, $H^1(S,\mathbb{Z}/2)$; $j = 1$: reduction to $\mathbb{Z}/3$, $H^1(S,\mathbb{Z}/3)$ | — | `j_eq_zero_iff`, `j_eq_one_iff` | partial | The stabilisers, fibre by fibre. |
| 62.57 | 47 | — | $j$ invertible: $X \to \mathbf{P}^1 \to \mathbf{P}^1$, $\infty, 0, 1 \mapsto \infty, 0, j$, $t \mapsto jt^2$; the bisection is $\sqrt{j}$ | — | — | reading to check | « $t \mapsto jt^2$ », $j$ read with reserve; the roots of $jw^2 = 1$ are $\pm1/\sqrt j$ (reading). |
| 62.58 | 49 | — | the data are an $\mathfrak{S}_3$-torsor $S'$ with $t$, $t-1$ units, $\sigma.t = \varphi_\sigma(t)$; « fonctoriel » | — | `j_eq_iff`, `stabilizer_trivial_iff` | partial | Finding `62-triples-rigidified-moduli`; over a field the orbit of $t$ is free iff $j \neq 0, 1$ (`stabilizer_trivial_iff`); over a base not formalised. |
| 62.59 | 49 | Exemple | $\mathcal{O}$ complete local, residue field algebraically closed, char. $\neq 2,3$: data $\leftrightarrow$ $t$ with $t(t-1)$ a unit, up to $\varphi_\sigma$; « non fonctoriel » | — | `j_eq_iff` | partial | Over a field only. |
| 62.60 | 51 | Autre façon de procéder | $X - s_\infty = \Lambda$ a torsor under $\mathcal{L}$; the barycentric section ($3$ invertible); $\Lambda \simeq \mathcal{L}$ | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.61 | 53 | — | the data are an invertible sheaf with an unramified trisection of $V(\underline{L})$ of sum zero; symmetric functions | — | — | not formalised | Needs schemes over a base (not in Mathlib) |
| 62.62 | 56 | scratch | $(D_\xi u_\xi)^2 = 4u_\xi^3 + b_\xi u_\xi + c_\xi$; $\rho = \lambda^2$, $u \mapsto \lambda^2 u$, $b \mapsto \lambda^4 b$, $c \mapsto \lambda^6 c$ | — | `p56_weights` | proved | « $b_\xi \in \Delta^0$ » then « $b \in \Delta^{-4}$ »; « $\Delta^? \simeq \mathcal{L}^{18}$ » unreadable. |
| 62.63 | 57 | scratch | $B$ finite over $A$ local, generators by Nakayama, $\sum\lambda_i x_i = 0 \Rightarrow \lambda_i = 0$ in $B$ | — | — | not formalised | No statement is written; the reading's reconstruction adds an injectivity hypothesis. |
| 62.64 | 59 | definition | an elliptic function has « deux périodes distinctes »; if not constant, their ratio is not real; his addition: « il faut remplacer $\omega_1$ et $\omega_2$ » | — | `p59_exp_periods` | partial | As first written false ($\exp$, periods $2\pi i$, $4\pi i$); his own interlinear addition corrects it. The corrected statement (a non-constant function with a pair of independent periods) is not formalised. |
| 62.65 | 59 | — | the tiling: a point is in one parallelogram, or two (sides), or four (vertices); every point homologous to one interior point, two side points or four vertices; zeros and poles counted once | — | `p60_values`, `exists_representative`, `eq_of_mem_fundamentalDomain` | partial | Every value of a function with the two periods is taken on the half-open parallelogram (`p60_values`, GAP #426), and every point is homologous to exactly one point of it (`exists_representative`, `eq_of_mem_fundamentalDomain`, GAP #577); the count of sides and vertices is not formalised; « $n_1$ » twice in the second form (indices vary). |
| 62.66 | 60 | — | the values in a parallelogram are all the values; sums, products, quotients, derivatives of elliptic functions are elliptic | — | `p60_values`, `p60_closed` | proved | The values: `p60_values`; sums, products, quotients, derivatives: `p60_closed`, for `IsEllipticFn` (meromorphic with both periods), GAP #426. |
| 62.67 | 60 | Théorème I (cross) | an elliptic function without poles is constant | a `PeriodPair` | `p60_theorem_I` | proved | Liouville. |
| 62.68 | 60 | Théorème II | the sum of the residues in a parallelogram is 0; hence at least two poles | — | `p81_hermite`, `p81_hermite_elliptic`, `p60_two_poles`, `exists_zeroPoleSystem` | proved | The sum of the residues at the poles, counted up to periods, is 0 (`p81_hermite`; for every elliptic function, `p81_hermite_elliptic`); a non-constant one has at least two poles, with multiplicities (`p60_two_poles`). GAP #577. No contour integral: it comes from the quasi-periods of $\zeta$ and Legendre's relation. |
| 62.69 | 60 | Théorème III | as many zeros as poles; the order | — | `p60_theorem_III_IV`, `exists_zeroPoleSystem`, `p60_value_count` | proved | As many zeros as poles, with multiplicities, counted up to periods, so without the page's condition on the sides (`p60_theorem_III_IV`); an elliptic function not identically zero has a finite system of zeros and poles in the half-open parallelogram (`exists_zeroPoleSystem`). GAP #577. Every value is taken the same number of times, with multiplicities (`p60_value_count`: the same count for $f - c$). |
| 62.70 | 60 | Théorème (blot) | same zeros and poles ⇒ proportional; same principal parts ⇒ differ by a constant | — | `p60_proportional`, `p60_same_principal_parts` | proved | The same orders at every point give $f = Cg$, $C \neq 0$, for functions not identically zero (`p60_proportional`); the same poles and principal parts, that is $f - g$ holomorphic up to its values at isolated points, give $f = g + C$ (`p60_same_principal_parts`). The equalities are off isolated points, where the values of a meromorphic function are arbitrary. GAP #577. |
| 62.71 | 60 | Théorème IV | sum of zeros = sum of poles up to a period | — | `p60_theorem_III_IV`, `exists_zeroPoleSystem` | proved | $\sum a_i - \sum b_j$ is a period, for the zeros and poles with multiplicities, any representatives being chosen (`p60_theorem_III_IV`, GAP #577). |
| 62.72 | 60 | Théorème V | two elliptic functions with the same periods are algebraically dependent | — | `p60_theorem_V` | proved | $P(f, g) = 0$ with $P \neq 0$ a polynomial in two variables over $\mathbb{C}$, off isolated points (`p60_theorem_V`, GAP #581); from 62.107. Also stated on p. 74 (62.102). |
| 62.73 | 61 | 1. fonction $\wp$ | the intrinsic definition (order 2, double pole at 0, $\wp - z^{-2} \to 0$); $\wp$ even; $\wp = z^{-2} + c_1z^2 + c_2z^4 + \cdots$ | — | `p61_unique`, `p61_even`, `p78_series` | proved | Uniqueness: a function with periods $\omega_1$, $\omega_2$, holomorphic off the lattice, with $f - z^{-2} \to 0$ at 0, is $\wp$, by Liouville (`p61_unique`, GAP #457); evenness is Mathlib's `weierstrassP_neg`; the Laurent shape $\wp - z^{-2} = c_1z^2 + c_2z^4 + \cdots$ is `p78_series` (GAP #426). |
| 62.74 | 61 | — | $\wp'^2 = 4\wp^3 - g_2\wp - g_3$, $g_2 = 20c_1$, $g_3 = 28c_2$ | — | `p61_differential_equation` | proved | Mathlib's `derivWeierstrassP_sq`, with the page's $c_1$, $c_2$ (the Laurent coefficients of $\wp$) replaced by their lattice-sum values $3G_4$, $5G_6$; that identification is 62.109 (`p78_coeff_even`, GAP #426). |
| 62.75 | 61 | — | $\wp$ inverts $\int dZ/\sqrt{4Z^3 - g_2Z - g_3}$; $e_i = \wp\omega_i$ roots of $4Z^3 - g_2Z - g_3$; $\wp'\omega_i = 0$ | — | `p61_derivWeierstrassP_half`, `p61_e_root` | partial | $\wp'$ vanishes at the half-periods and $\wp(\omega/2)$ is a root (GAP #321); the inversion of the integral is not formalised. |
| 62.76 | 61 | — | $\wp'' = 6\wp^2 - g_2/2$, $\wp''' = 12\wp\wp'$; $\wp^{(2n)}$, $\wp^{(2n+1)}$ as polynomials | — | `p61_second_derivative`, `p61_third_derivative`, `p61_higher_derivatives` | proved | Off the lattice, from `derivWeierstrassP_sq` and the identity theorem; $\wp^{(2n)} = P(\wp)$ with $\deg P = n+1$, $\wp^{(2n+1)} = \wp' P'(\wp)$ (GAP #426). |
| 62.77 | 61 | $\zeta$ | $\zeta' = -\wp$, odd, simple poles of residue 1; $\zeta(z + 2\omega_1) - \zeta z = 2\eta_1$ | — | `p61_zeta` | proved | $\zeta = 1/z + \sum'(1/(z-w) + 1/w + z/w^2)$, locally uniformly convergent (GAP #473); $\zeta' = -\wp$, odd, residue 1 at each period, $\zeta(z + 2\omega_i) - \zeta z = 2\zeta\omega_i$ (Mathlib's periods are the page's $2\omega_i$). |
| 62.78 | 62 | — | $\omega_2\eta_1 - \omega_1\eta_2 = \pi i/2$, $\eta_1 + \eta_2 + \eta_3 = 0$; $\int\wp = -\zeta$ | — | `p62_legendre`, `p62_eta_sum`, `p61_zeta` | proved | $\omega_2\eta_1 - \omega_1\eta_2 = \pi i/2$ for $(\omega_1, \omega_2)$ direct, as p. 80 says (p. 62 does not say it), by integrating $\zeta$ along the sides of the period parallelogram (`p62_legendre`, GAP #572); $\eta_1 + \eta_2 + \eta_3 = 0$ (`p62_eta_sum`) and $\int\wp = -\zeta$, i.e. $\zeta' = -\wp$ (`p61_zeta`), GAP #473. |
| 62.79 | 62 | Hermite | decomposition of an elliptic function by $\zeta$ and the derivatives of $\wp$ | — | `p81_hermite`, `p81_hermite_elliptic`, `p81_hermite_rhs_elliptic` | proved | For given poles, distinct up to periods, and principal parts, off the poles (`p81_hermite`); for every elliptic function, with the existence of the poles and principal parts, off isolated points (`p81_hermite_elliptic`); conversely, the second member is elliptic when $\sum A_{i,1} = 0$ (`p81_hermite_rhs_elliptic`). The last term has the order $\alpha - 2$ of the page. GAP #577. |
| 62.80 | 63 | $\sigma$ | Weierstrass product, entire, zeros at the periods, $\sigma'/\sigma = \zeta$; quasi-periodicity $\sigma(z+2\omega_1) = -e^{2\eta_1(z+\omega_1)}\sigma z$; $c_1 = 3\sum'w^{-4}$, $c_2 = 5\sum'w^{-6}$ | — | `p63_sigma`, `p61_differential_equation` | proved | $\sigma = z\prod'(1 - z/w)e^{z/w + z^2/2w^2}$, locally uniformly convergent, entire, zero exactly at the periods, $\sigma'/\sigma = \zeta$, $\sigma(z + 2\omega_i) = -e^{2\eta_i(z+\omega_i)}\sigma z$ (`p63_sigma`, GAP #477); $c_1 = 3\sum'w^{-4}$, $c_2 = 5\sum'w^{-6}$ as in `p61_differential_equation`. |
| 62.81 | 63 | — | « $\sigma z$ est une fonction paire » | — | `p63_sigma_even_false`, `p81_sigma` | corrected | « $\sigma z$ est une fonction paire » is written on the page and false: $\sigma$ is odd (`p81_sigma`, as p. 81 says) and $\sigma(\omega_1) \neq 0$ (`p63_sigma_even_false`, GAP #477). |
| 62.82 | 64 | Jacobi | $a + \cdots + l = a_1 + \cdots + l_1 + \Omega$ and $f = c\prod\sigma(z-a_i)/\prod\sigma(z-b_i)$ with the factor $e^{2(n_1\eta_1 + n_2\eta_2)z}$ | — | `p60_theorem_III_IV`, `p64_jacobi_shift`, `p64_jacobi`, `p64_jacobi_exponent_fails`, `p82_jacobi_elliptic`, `p64_jacobi_sign_iff`, `p64_jacobi_exponent_fails_simple` | corrected | The first formula is `p60_theorem_III_IV`; the first two forms, with $\Omega$ added to a zero or subtracted from a pole, hold (`p64_jacobi_shift`). The third holds with $e^{-2(n_1\eta_1 + n_2\eta_2)z}$ (`p64_jacobi`); with the page's sign, clear on the facsimile, it fails for every lattice (`p64_jacobi_exponent_fails`: $\wp - \wp\omega$, $\omega$ one of $\omega_1$, $\omega_2$, whose pole and zero are double; `p64_jacobi_exponent_fails_simple`: with simple zeros and poles, distinct up to periods); it holds only when $n_1\eta_1 + n_2\eta_2 = 0$ (`p64_jacobi_sign_iff`). GAP #577. *Suspect* until then. |
| 62.83 | 64 | addition | $\wp u - \wp v = -\sigma(u+v)\sigma(u-v)/\sigma^2u\sigma^2v$; $\zeta(u+v)$; $\wp(u+v) + \wp u + \wp v = \frac14(\ldots)^2$ | — | `p64_p_sub`, `p64_zeta_add`, `p64_p_add` | proved | The first formula for $u$, $v$ not periods (`p64_p_sub`, GAP #572); the other two, with $[\zeta(u+v) - \zeta u - \zeta v]^2$ as on the page, for $u$, $v$, $u + v$, $u - v$ not periods (`p64_zeta_add`, `p64_p_add`, GAP #573). |
| 62.84 | 65 | 1°, (1) | $\mathrm{sn}\,z = \frac{12\wp(z-z_0) - (5-k^2)}{12\wp(z-z_0) - (5k^2-1)}$, $e_i$, $\wp z_0 = \frac{5-k^2}{12}$, $\wp'z_0 = -\frac{1-k^2}{2}$ | — | `p65_sn_first`, `p65_sn_initial`, `p72_sn`, `p65_exists_lattice`, `p65_exists_sn`, `p65_unique`, `p65_formula_one`, `p65_formula_one_of_k`, `p65_independent`, `k₁_sq_ne` | proved | The substitution satisfies $Z'^2 = (1-Z^2)(1-k^2Z^2)$ with $Z(0) = 0$, $Z'(0) = 1$ (GAP #317). For a lattice with $e_2 - e_1 = 1$ and its $k$ ($k^2 = e_3 - e_1$), $\mathrm{sn}$ is a function with this equation and these initial values (`p72_sn`), the only analytic one near 0 (`p65_unique`), GAP #572; it depends only on $k^2$ (`p65_independent`), and formula (1) holds for it, with $\wp$ of the periods $2\omega_1$, $4\omega_2$, $z_0 = \pm\omega_2$ and the page's $e_i$, $\wp z_0$, $\wp'z_0$ (`p65_formula_one`), GAP #573. Every $k$ with $k^2 \neq 0, 1$ comes from such a lattice, sign included, with $\mathrm{sn}\,\omega_2 = 1$ and $\mathrm{Im}(\omega_1/\omega_2) > 0$ (`p65_exists_lattice`); hence the existence and uniqueness of $\mathrm{sn}$ (`p65_exists_sn`) and formula (1) (`p65_formula_one_of_k`) for a given $k$, GAP #574. The page does not state $k^2 \neq 0, 1$; for a lattice it is necessary (`k₁_sq_ne`; for $k = 0, 1$ see 62.141). |
| 62.85 | 66 | 2°, (2), (3) | $Z^2 = k^{-2}[\wp(z-z_0) - e_1]$, $e_1 = -\frac{1+k^2}3$, $e_2 = \frac{2-k^2}3$, $e_3 = \frac{2k^2-1}3$; $\mathrm{sn}^2 z = k^{-2}[\wp(z-\omega_1) - e_1]$ | — | `p72_sn`, `p66_sn_second` | proved | $\mathrm{sn}^2z = k^{-2}[\wp(z-\omega_1) - e_1]$ off the poles and the three $e_i$, for a lattice with $e_2 - e_1 = 1$ and its $k$ (`p72_sn`, GAP #572); every $k$ with $k^2 \neq 0, 1$ has one (62.84, GAP #574); the general $Z^2$ solves the equation (`p66_sn_second`). |
| 62.86 | 66 | 3°, (4) | $\mathrm{sn}^2 z = 1/(\wp z - e_1)$ | — | `p72_sn`, `p66_sn_third` | proved | $\mathrm{sn}^2z = 1/(\wp z - e_1)$ off the periods, for a lattice with $e_2 - e_1 = 1$ (`p72_sn`, GAP #572); the general $Z^2$ solves the equation (`p66_sn_third`). |
| 62.87 | 66 | — | $(\wp z - e_1)(\wp(z-\omega_1) - e_1) = k^2$; $e^{2\eta_1\omega_1}/\sigma^4\omega_1 = 3e_1^2 - g_2/4$ | — | `p66_identity`, `p66_product` | proved | For every lattice, $(\wp z - e_1)(\wp(z-\omega_1) - e_1)$ is the constant $k_1^2 = e^{2\eta_1\omega_1}/\sigma^4\omega_1 = 3e_1^2 - g_2/4$ (`p66_identity`, GAP #572); $k_1 = k$ when $e_2 - e_1 = 1$. |
| 62.88 | 66 | (5) | $\mathrm{sn}(z+\omega_1)\,\mathrm{sn}\,z = 1/k$ | — | `p72_sn` | proved | Where $z$ and $z + \omega_1$ are not periods, for the choice $k = -e^{\eta_1\omega_1}/\sigma^2\omega_1$ of p. 72 (`p72_sn`, GAP #572). |
| 62.89 | 67 | (6), (7) | $\mathrm{sn}$ through $\sigma$; the period table; poles, zeros, residues; $\mathrm{sn}$ odd; values at $\omega_2$, $\omega_3$ | — | `p70_sn₁`, `p70_table`, `p70_zeros_poles`, `p67_values`, `p67_choice` | proved | (6), (7), oddness, poles, zeros and residues are those of $\mathrm{sn}_1$, proved for every lattice (`p70_sn₁`, `p70_table`, `p70_zeros_poles`); $\mathrm{sn}\,\omega_2 = 1$ for a suitable sign of $\omega_2$, $\mathrm{sn}\,\omega_3 = -1/k$, $\mathrm{sn}'\omega_2 = \mathrm{sn}'\omega_3 = 0$ (`p67_choice`, `p67_values`), GAP #572. The page has the poles at $\omega_1$, $\omega_1 + 2\omega_2$, the zeros at $0$, $2\omega_2$ and $\mathrm{sn}^2\omega_2 = \mathrm{sn}\,\omega_2 = 1$, as Lean; the exchange of $\omega_1$ and $\omega_2$ and the denominator $k$ were our transcription's (facsimile read again on 27 December 2026, a machine reading, not checked by a person). Its general formulas for the poles and zeros, with $4n_2\omega_2$, give half of them, and its $k = -e^{\eta_1\omega_1}/\sigma'\omega_1$ has a prime for the square of pp. 70 and 72. |
| 62.90 | 68 | (8)–(10) | $\mathrm{cn}^2$, $\mathrm{dn}^2$ through $\wp$; $\mathrm{cn}$, $\mathrm{dn}$ through $\sigma$; parities and periods; poles and zeros of $\mathrm{cn}$ | — | `p68_cn_dn`, `p71_cn₁_dn₁`, `p71_table`, `p71_zeros_poles`, `p71_poles`, `p68_values`, `p68_sigma_values`, `p94_periods`, `p94_orders`, `p68_cn_deriv_sq`, `p68_dn_list_fails` | corrected | (8) and (9) hold (`p68_cn_dn`, `p71_cn₁_dn₁`). The table (10) holds, $2\omega_1$ and $2\omega_2$ changing the sign of $\mathrm{cn}$, $2\omega_1$ and $2\omega_3$ that of $\mathrm{dn}$ (`p71_table`), and so do the periods given for $\mathrm{cn}$, $2\omega_3$, $4\omega_1$, $4\omega_2$. Wrong on the page is only the list of periods of $\mathrm{dn}$ next to the table, « $2\omega_3$, $4\omega_1$, $4\omega_2$ », two of whose indices are overwritten: $2\omega_3$ changes the sign, by the page's own table, so that it is not a period, for any lattice (`p68_dn_list_fails`, GAP #581); the periods are $2\omega_2$, $4\omega_1$, $4\omega_3$ (`p71_table`, `p94_periods`). The poles of $\mathrm{cn}$ are at $\pm\omega_1$, with residues $\pm i/k$ for $(\omega_1, \omega_2)$ direct, and the zeros at $\pm\omega_2$, as on the page (`p71_zeros_poles`, `p71_poles`, `p68_values`). Until 27 December 2026 our transcription had $\omega_2$ and $\omega_3$ exchanged in the lines on $\mathrm{cn}$, and the poles at $\omega_2$ (facsimile read again on 27 December 2026, a machine reading, not checked by a person); `p68_cn_table_fails` is about that reading, not about the page. GAP #572, #573. The values $\mathrm{cn}'\omega_2 = -e^{\eta_2\omega_2}/\sigma^2\omega_2$ and $\mathrm{cn}\,\omega_3 = \frac ik e^{\eta_2\omega_2}/\sigma^2\omega_2$ are `p68_sigma_values`, the order 2 is in `p94_orders` (GAP #573). The page's $\mathrm{cn}'^2\omega_2 = -\mathrm{sn}''\omega_2$ holds for $\mathrm{sn}\,\omega_2 = 1$, both members being $1 - k^2$ (`p68_cn_deriv_sq`, GAP #577). |
| 62.91 | 69 | — | poles and zeros of $\mathrm{dn}$, its values | — | `p71_zeros_poles`, `p71_poles`, `p68_values`, `p68_sigma_values` | proved | For $(\omega_1, \omega_2)$ direct and $\mathrm{sn}\,\omega_2 = 1$: poles at $\pm\omega_1$ with residues $\pm i$, zeros at $\pm\omega_3$, derivative $k\,\mathrm{cn}\,\omega_3 = -i\,\mathrm{cn}'\omega_2$ at $\omega_3$, $\mathrm{dn}\,\omega_2 = -\mathrm{cn}'\omega_2$, $\mathrm{dn}^2\omega_2 = 1 - k^2$, $\mathrm{dn}'\omega_2 = 0$ (GAP #572); $\mathrm{dn}\,\omega_2 = e^{\eta_2\omega_2}/\sigma^2\omega_2$ and $\mathrm{dn}'\omega_3 = i\,e^{\eta_2\omega_2}/\sigma^2\omega_2$ (`p68_sigma_values`, GAP #573). All this is as on the page, the poles at $\omega_1$ and the square of $\sigma$ included (facsimile read again on 27 December 2026, a machine reading, not checked by a person). |
| 62.92 | 69 | (11) | $\mathrm{sn}' = \mathrm{cn}\,\mathrm{dn}$, $\mathrm{cn}' = -\mathrm{sn}\,\mathrm{dn}$, $\mathrm{dn}' = -k^2\mathrm{sn}\,\mathrm{cn}$ | — | `p69_derivatives` | proved | Off the poles (GAP #572). |
| 62.93 | 69 | (12) boxed | $\mathrm{cn}^2 + \mathrm{sn}^2 = 1$, $\mathrm{dn}^2 + k^2\mathrm{sn}^2 = 1$, $\mathrm{dn}^2 - k^2\mathrm{cn}^2 = 1 - k^2$ | (8) | `p69_derivatives`, `p69_thirteen` | proved | For the functions, off the poles (`p69_derivatives`, GAP #572); the third also follows from the first two (`p69_thirteen`). |
| 62.94 | 69 | (13) | $\mathrm{cn}'^2 = (1-\mathrm{cn}^2)(1-k^2+k^2\mathrm{cn}^2)$, $\mathrm{dn}'^2 = (1-\mathrm{dn}^2)(\mathrm{dn}^2 - (1-k^2))$ | (11), (12) | `p69_thirteen` | proved |  |
| 62.95 | 69 | — | $\mathrm{cn}$, $\mathrm{dn}$ are the $\mathrm{sn}$ of $\rho = k/\sqrt{1-k^2}$, resp. $1/\sqrt{1-k^2}$ | — | `p69_rho_page_false`, `p69_rho_corrected` | corrected | For $\mathrm{cn}$, $\rho = ik/\sqrt{1-k^2}$; for $\mathrm{dn}$ right. |
| 62.96 | 70 | (1)–(4) | $\mathrm{sn}_1$: $\mathrm{sn}_1^2 = 1/(\wp - e_1)$, through $\sigma$, $k_1^2 = (e_3-e_1)(e_2-e_1)$, periods, poles, zeros, $\mathrm{sn}_1\omega_2 = \pm1/\sqrt{e_2-e_1}$ | — | `p70_sn₁`, `p70_table`, `p70_zeros_poles`, `p70_values` | proved | For every lattice (GAP #572), with $\mathrm{sn}_1 = \sigma/\sigma_1$; the poles and zeros are simple, with the page's residues $\pm1/k_1$ and derivatives $\pm1$. Two slips on the page, corrected here (facsimile read again on 27 December 2026, a machine reading, not checked by a person): it writes $k_1^2 = (e_3-e_1)(e_3-e_1)$, twice the same factor, for the product of `p70_sn₁`, and $\sigma(\omega_1+\omega_2)$ for $\sigma(\omega_1+\omega_3)$ in $\mathrm{sn}_1\omega_3$ (last line, cut by the foot of the sheet). |
| 62.97 | 71 | (5)–(7) | $\mathrm{cn}_1$, $\mathrm{dn}_1$; residues at $\omega_1$: $\pm i\sqrt{e_3-e_1}$, $\pm i\sqrt{e_2-e_1}$ | — | `p71_cn₁_dn₁`, `p71_table`, `p71_zeros_poles`, `p71_poles`, `p71_residue_fails`, `p71_residues`, `p94_periods`, `p94_orders` | corrected | (5), (6), (7), the zeros, the poles (`p71_poles`, GAP #573) and the order 2 (`p94_orders`, GAP #573) hold for every lattice. The residues at $\omega_1$, $i/(k_1\mathrm{sn}_1\omega_2)$ and $-i/(k_1\mathrm{sn}_1\omega_3)$ for $(\omega_1, \omega_2)$ direct, are $\pm i/\sqrt{e_3-e_1}$ and $\pm i/\sqrt{e_2-e_1}$ (`p71_residues`); the page's last members, with the root in the numerator, each fail for some direct lattice (`p71_residue_fails`); they are clear on the facsimile. The sentence after the table gives $4\omega_3$ as third period of $\mathrm{cn}_1$, a period too but the double of the first, where the table has $4\omega_2$. GAP #572. |
| 62.98 | 72 | (1), (2) | $\mathrm{sn}'^2 = (1-z^2)(1-k^2z^2)$; $\mathrm{sn}^2 = 1/(\wp - e_1)$, $e_2 - e_1 = 1$, $e_3 - e_1 = k^2$ | — | `p72_sn`, `p72_e` | proved | For a lattice with $e_2 - e_1 = 1$ and its $k$ (`p72_sn`, GAP #572); every $k$ with $k^2 \neq 0, 1$ has one (62.84, GAP #574). On the right of (1) the page has $z$ for $\mathrm{sn}\,z$ (slip); the equation proved is that of p. 65. |
| 62.99 | 72 | (5) | « $\mathrm{sn}(z + 2\omega_2) = \mathrm{sn}\,z$ » | — | `p72_period_fails`, `p72_period_corrected` | corrected | Doubtful on the page: no separate minus sign is seen, but a short thick stroke touches the $\mathrm{s}$ of the second member and may be one (facsimile read again on 27 December 2026, a machine reading, not checked by a person); what follows is about the reading without sign. Contradicted by the next sentence of the page and by p. 67 (7) and p. 70 (4). It fails for every lattice, at $z = \omega_2$ (`p72_period_fails`); $\mathrm{sn}(z + 2\omega_2) = -\mathrm{sn}\,z$ (`p72_period_corrected`). GAP #572. |
| 62.100 | 72 | (3), (4), (6) | $\mathrm{sn}$ through $\sigma$, $\mathrm{sn}\,z\,\mathrm{sn}(z+\omega_1) = 1/k$, poles and zeros, $\mathrm{sn}\,\omega_2 = 1$, $\mathrm{sn}\,\omega_3 = -1/k$ | — | `p70_sn₁`, `p72_sn`, `p70_zeros_poles`, `p67_choice`, `p67_values` | proved | $\mathrm{sn}\,\omega_2 = 1$ for a suitable sign of $\omega_2$, as the page says (GAP #572); $k = -e^{\eta_1\omega_1}/\sigma^2\omega_1$ is as on the page. |
| 62.101 | 73 | (8), (9) | derivatives of $\mathrm{sn}_1$, $\mathrm{cn}_1$, $\mathrm{dn}_1$; $\mathrm{sn}_1'^2 = (1-(e_2-e_1)\mathrm{sn}_1^2)(1-(e_3-e_1)\mathrm{sn}_1^2)$ | — | `p73_derivatives` | proved | For every lattice, off the poles (GAP #572). |
| 62.102 | 74 | 1) généralités | periods independent over $\mathbb{R}$, the period group discrete of rank 2; $E$ the field of meromorphic functions on $\mathbb{C}/\mathfrak{P}$, of finite degree over $\mathbb{C}(f)$ | — | `p74_period_group`, `p74_elliptic`, `p74_period_group_wp`, `p74_basis_change`, `p74_torus`, `isManifold_torus`, `p74_field`, `p74_finite`, `p60_theorem_V` | proved | For $f$ meromorphic, not constant, with two periods independent over $\mathbb{R}$, the group of periods is closed, discrete, of rank 2, and is a lattice (`p74_period_group`), and $f$ is elliptic for it (`p74_elliptic`); every lattice is the group of periods of its $\wp$ (`p74_period_group_wp`); a basis is defined up to an integral substitution of determinant $\pm1$ (`p74_basis_change`). $\mathbb{C}/\mathfrak{P}$ is a complex manifold (`isManifold_torus`), homeomorphic to the torus (`p74_torus`), and $E$ is the field of its meromorphic functions, by $F \mapsto F \circ \pi$ (`p74_field`; « meromorphic » is defined there in the charts, as Mathlib has no such notion on a Riemann surface). GAP #593. $E$ is of finite degree over $\mathbb{C}(f)$, $f$ not constant (`p74_finite`), and any two of its elements are algebraically dependent (`p60_theorem_V`), GAP #581; the page refers to Riemann's theory, Lean deduces both from 62.107. Periods and equalities are off isolated points. |
| 62.103 | 74 | a'), a'') | a') constant without poles, « immédiat par Liouville »; a'') sum of residues 0, as many zeros as poles, at least two | — | `p60_theorem_I`, `p81_hermite_elliptic`, `p60_theorem_III_IV`, `p60_two_poles`, `exists_zeroPoleSystem` | proved | The statements of 62.67–62.69: a') is `p60_theorem_I`, a'') the other names (GAP #577), « au moins deux » being `p60_two_poles`. Until 27 December 2026 our transcription had the sentence of a') struck and « immédiat par Liouville » attached to a''); on the facsimile it is underlined, and Liouville is said of a') only (facsimile read again on 27 December 2026, a machine reading, not checked by a person). The proof of a'') in Lean is by $\zeta$, $\sigma$ and Legendre's relation. |
| 62.104 | 74 | b), (2), (3) | $\wp$ by Mittag-Leffler, $\wp'$; $\wp'$ elliptic, $\wp$ periodic and even; the unique function with these poles | — | `p61_even`, `p61_unique` | proved | Mathlib's `weierstrassP`, `derivWeierstrassP`, `periodic_weierstrassP`; uniqueness, the constant being fixed by $\wp - z^{-2} \to 0$ at 0, by Liouville (`p61_unique`, GAP #457). |
| 62.105 | 75 | c) | an even elliptic function with poles in $\mathfrak{P}$ is a polynomial in $\wp$, unique, of degree $k$ | — | `p75_even_polynomial` | proved | An even elliptic function has all its poles in $\mathfrak{P}$ iff it is a polynomial $P$ in $\wp$, off isolated points; $P$ is unique, and the order of the pole at 0 is $2\deg P$, the page's $2k$ (GAP #581). |
| 62.106 | 75 | d) | an even elliptic function is a rational function of $\wp$ | — | `p75_even_rational` | proved | In one and only one way, off isolated points (GAP #581); conversely the rational functions of $\wp$ are even elliptic functions. The proof is the page's, by the product $\prod(\wp - \wp a_i)^{l_i}$ (p. 77). |
| 62.107 | 77 | e) | $[E : \mathbb{C}\langle\wp\rangle] = 2$ | — | `p77_degree_two`, `p77_invariants` | proved | In the field $E$ of elliptic functions (`EllipticField`), $\mathbb{C}(\wp)$ is the set of the $f$ with $f(-z) = f(z)$ (`p77_invariants`), and $[E : \mathbb{C}(\wp)] = 2$ (`p77_degree_two`). GAP #581. |
| 62.108 | 77 | f), g) | $f = R_1(\wp) + \wp'R_2(\wp)$ uniquely; poles in $\mathfrak{P}$ iff $R_1$, $R_2$ polynomials; an odd one is $\wp'R(\wp)$ (p. 78) | — | `p77_decomposition`, `p77_poles_iff`, `p77_double_pole`, `p78_odd` | proved | f) `p77_decomposition`, off isolated points; g) `p77_poles_iff`, and its last words, « au moins pôle double », are `p77_double_pole`, for $f$ not constant, which the page leaves unsaid. The odd functions, with $R$ a polynomial iff the poles are in $\mathfrak{P}$, are `p78_odd`. GAP #581. |
| 62.109 | 78 | 2), (1)–(3) | the series of $\wp$, $\wp'$; $c_k = (2k+1)\sum'(2m\omega_1+2n\omega_2)^{-2k-2}$ | — | `p78_series`, `p78_coeff_even`, `p78_coeff_odd` | proved | $\wp - z^{-2}$ has the power series $\sum_{i \geq 1}(i+1)G_{i+2}z^i$: the coefficient of $z^{2k}$ is $c_k = (2k+1)G_{2k+2}$, the odd ones vanish (GAP #426). The series of $\wp'$ is Mathlib's definition `derivWeierstrassP`. |
| 62.110 | 78 | boxed | the zeros of $\wp'$ are $\omega_1, \omega_2, \omega_3$; $e_i = \wp\omega_i$ double roots; the $e_i$ distinct | — | `p61_derivWeierstrassP_half`, `p78_zeros` | proved | The zeros of $\wp'$ off the periods are exactly the homologues of $\omega_1$, $\omega_2$, $\omega_3$; $\wp$ takes the value $e_i$ only at those of $\omega_i$, where $\wp' = 0$ and $\wp'' \neq 0$; the $e_i$ are distinct (`p78_zeros`, GAP #573). |
| 62.111 | 79 | boxed (two) | $\wp'^2 = 4\wp^3 - g_2\wp - g_3$ ($g_2 = 20c_1$, $g_3 = 28c_2$); $\wp'^2 = 4(\wp-e_1)(\wp-e_2)(\wp-e_3)$ | — | `p61_differential_equation`, `derivWeierstrassP_sq` | proved | The first is Mathlib's, the second is GAP's `IsTriple.derivWeierstrassP_sq` (GAP #572, page tag GAP #573), off the periods. « $\wp^3 - e_1$ » in the last line (slip). |
| 62.112 | 80 | (6), (7) | $\wp'' = 6\wp^2 - g_2/2$, $\wp''' = 12\wp\wp'$; $c_3 = c_1^2/3$, $c_4 = \frac3{11}c_1c_2$ | — | `p61_second_derivative`, `p61_third_derivative`, `p80_coefficients`, `p80_series_coefficients` | proved | (6) proved (GAP #426); (7) from the series (`p80_series_coefficients`, GAP #459): the derivatives of order 6 and 8 at 0 of $z^2F'' - 12F - 6z^2F^2 + (g_2/2)z^2$, with $F = \wp - z^{-2}$, give the coefficient equations solved by `p80_coefficients`. |
| 62.113 | 80 | 3) $\zeta$, (7)–(11) | $\zeta' = -\wp$; (8) $\zeta = u^{-1} - \frac{c_2}3u^3 - \cdots$; odd; series; $\zeta(z+2\omega) - \zeta z = 2\eta$; $\eta = \zeta\omega$; $\eta_1\omega_2 - \eta_2\omega_1 = i\pi/2$ | direct orientation | `p80_zeta`, `p62_legendre` | proved | $\zeta' = -\wp$; $\zeta - 1/u$ analytic at 0, odd, with coefficient $-G_{2k+2} = -c_k/(2k+1)$ at $u^{2k+1}$; $\zeta(z+2\omega) - \zeta z = 2\eta$, $\eta = \zeta\omega$ (`p80_zeta`, GAP #473). « $c_2/3$ » for $c_1/3$ in (8) (index overwritten). Legendre's relation $\eta_1\omega_2 - \eta_2\omega_1 = i\pi/2$ for $(\omega_1, \omega_2)$ direct (`p62_legendre`, GAP #572). |
| 62.114 | 81 | (12) Hermite | the formula of Hermite | — | `p81_hermite`, `p81_hermite_elliptic`, `p81_hermite_rhs_elliptic` | proved | As 62.79 (GAP #577). The page's order of the last derivative is hard to read; Lean has $k_i - 2$, as p. 62. The remark that the second member is elliptic because $\sum A_{i,1} = 0$ is `p81_hermite_rhs_elliptic`. |
| 62.115 | 81 | (13)–(15) | $\sigma$ as a product, $\sigma'/\sigma = \zeta$, odd, zeros, $\sigma u = u - \frac{c_1}{12}u^5 - \frac{c_2}{30}u^7$ | — | `p81_sigma`, `p81_sigma_simple`, `p81_sigma_expansion`, `p81_sigma_integral` | proved | $\sigma$ as a product, $\sigma'/\sigma = \zeta$, odd, zeros exactly at the periods (GAP #477), simple (`p81_sigma_simple`); (15) up to $O(u^9)$, the page writing the three terms only (`p81_sigma_expansion`), GAP #573. The second form in (14), $\sigma z = z\,e^{\int_0^z(\zeta u - 1/u)du}$, along the segment from 0 to $z$ when it contains no other period (`p81_sigma_integral`, GAP #577); the page does not say the path. |
| 62.116 | 82 | (16) | $\sigma(u+2\omega_i) = \sigma u\,e^{2\eta_i(u+\omega_i)+2i\pi}$ | — | `p82_sigma_page_false`, `p82_sigma_corrected` | corrected | As written, with $+2i\pi$, (16) loses the sign ($e^{2i\pi} = 1$) and fails at $u = \omega_1$ (`p82_sigma_page_false`); with $+i\pi$, as in (26) and on p. 84, it holds (`p82_sigma_corrected`, GAP #477). |
| 62.117 | 82 | (17)–(20 bis) | Jacobi's formula; $\wp u - \wp v$ through $\sigma$; the logarithmic derivatives; $\zeta(u+v) - \zeta u - \zeta v$; $\zeta(2u) - 2\zeta u$ | — | `p64_p_sub`, `p82_log_derivatives`, `p64_zeta_add`, `p82_zeta_two_mul`, `p82_jacobi`, `p82_jacobi_elliptic` | proved | (18) for $u$, $v$ not periods (GAP #572); (19) and (20) for $u$, $v$, $u + v$, $u - v$ not periods, (20 bis) for $2u$ not a period (GAP #573). Jacobi's formula (17), for a fundamental system of zeros and poles with $\sum a_i = \sum b_i$, off the poles (`p82_jacobi`), and the second member is elliptic (`p82_jacobi_elliptic`), GAP #577. |
| 62.118 | 83 | (21), (21 bis), (22) | $\wp(u+v) + \wp u + \wp v = \frac14(\ldots)^2$; duplication; $4\wp(2u) = \sum\wp(u+\omega_i)$ | — | `p64_p_add`, `p83_p_two_mul`, `p83_p_two_mul_sum` | proved | (21) for $u$, $v$, $u + v$, $u - v$ not periods, (21 bis) and (22) for $2u$ not a period; (22) from (21 bis) and (23), where the page uses Hermite's formula (GAP #573). |
| 62.119 | 83 | (23)–(25) | $1/(\wp u - e_i)$ through $\wp(u+\omega_i)$; $\wp u - e_i = (\sigma_iu/\sigma u)^2$; periods of $\sqrt{\wp u - e_i}$ | — | `p83_inverse`, `p83_sigma_i`, `p84_sigma_i` | proved | (23) for $u$, $u + \omega_i$ not periods; (24), (25) for each half-period; $\sigma_iu/\sigma u$ has the period $2\omega_i$ and changes sign under $2\omega_j$, $j \neq i$ (`p84_sigma_i`), so it has the period $4\omega_j$ and not $2\omega_j$. GAP #572. |
| 62.120 | 84 | (26) | quasi-periodicity of $\sigma_i$; $\sigma_i$ even, $\sigma_i(0) = 1$; the periods of $\sqrt{\wp - e_i}$ | — | `p84_sigma_i`, `p84_periods` | proved | (26), $\sigma_i$ even, $\sigma_i(0) = 1$ (`p84_sigma_i`, GAP #572); the periods of $\sigma_1u/\sigma u$, $\sigma_2u/\sigma u$, $\sigma_3u/\sigma u$ are exactly the combinations of $2\omega_1$, $4\omega_2$; $2\omega_2$, $4\omega_3$; $2\omega_3$, $4\omega_1$, the page's fundamental systems (`p84_periods`, GAP #573). |
| 62.121 | 84 | — | Fourier expansion of $\sigma$, $A_{n+1} = -h^nA_n$, $h = e^{i\pi\omega_2/\omega_1}$ | — | `p84_quotient_periodic`, `p84_sigma_fourier`, `p84_recurrence_exponent_fails`, `p84_recurrence`, `p84_coeff`, `p84_recurrence_iff` | corrected | For $\mathrm{Im}(\omega_2/\omega_1) > 0$. The quotient of $\sigma u$ by $e^{\eta_1u^2/2\omega_1 - i\pi u/2\omega_1}$ is entire with the period $2\omega_1$ (`p84_quotient_periodic`), and the expansion holds for one and only one sequence $(A_n)$ (`p84_sigma_fourier`). The recurrence with $h^n$, clear on the facsimile (our transcription had $2n$, with reserve, until 0ad975a), fails (`p84_recurrence_exponent_fails`); it is $A_{n+1} = -h^{2n}A_n$ (`p84_recurrence`), or the page's with $h = e^{2i\pi\omega_2/\omega_1}$. It determines the $A_n$ up to the factor $A_0$, as the page says: $A_n = A_0(-1)^nh^{n(n-1)}$ (`p84_coeff`, `p84_recurrence_iff`). The existence comes from (3) of p. 85, proved without Fourier series; the page goes the other way. GAP #593. |
| 62.122 | 85 | (1)–(3) | $\Theta(v\vert t) = -\frac1i\sum(-1)^n e^{(n-\frac12)^2i\pi t+(2n-1)i\pi v}$, its sine form, $\sigma$ through $\Theta$ | $\mathrm{Im}\,t > 0$ | `Θ_eq_jacobiTheta₂`, `p86_sine_form`, `p85_sigma_theta`, `p85_theta_holomorphic` | proved | $\Theta(v\vert t) = i\,e^{i\pi t/4 - i\pi v}\,\theta(v + \frac12 - \frac t2\vert t)$ with Mathlib's `jacobiTheta₂`, and the sine form (GAP #430); (3) for the pair $(\omega_1, \omega_2)$ or $(\omega_2, \omega_1)$ that is direct, with $\Theta'_v(0) \neq 0$ (`p85_sigma_theta`, GAP #572). The series converges absolutely and $\Theta$ is holomorphic in $(v, t)$ for $\mathrm{Im}\,t > 0$ (`p85_theta_holomorphic`, GAP #593). |
| 62.123 | 85 | (4) | $\Theta(v+1\vert t) = -\Theta$, $\Theta(v+2\vert t) = \Theta$, $\Theta(v+t\vert t) = \Theta\,e^{-2i\pi v - i\pi t - i\pi}$; $\Theta$ odd in $v$ | — | `p85_theta_add_one`, `p85_theta_add_two`, `p85_theta_add_t`, `p85_theta_odd` | proved | Term by term, with no summability needed (oddness: GAP #321). |
| 62.124 | 85 | (5) | $\Theta(v\vert t+4) = -\Theta(v\vert t)$, $\Theta(v\vert t+8) = \Theta(v\vert t)$ | — | `p85_theta_t_add_four`, `p85_theta_t_add_eight` | proved |  |
| 62.125 | 85 | — | the zeros of $\Theta$ are $v = m_1 + m_2t$; (4) characterises $\Theta$ up to a constant | — | `p85_theta_zeros`, `p85_theta_eq_zero_iff`, `p85_theta_characterisation` | proved | For $\mathrm{Im}\,t > 0$ the zeros are exactly the $m_1 + m_2t$ (`p85_theta_eq_zero_iff`, GAP #572), and an entire function of $v$ with the relations (4) is a constant multiple of $\Theta$ (`p85_theta_characterisation`, GAP #573). |
| 62.126 | 86 | (6), (7) | the forms in $h$; $\sum e^{-an^2+bn+c}$ through $\Theta$ | — | `p86_sine_form`, `p86_sum` | proved | The forms in $h$ are $h^{(n-\frac12)^2} = e^{(n-\frac12)^2i\pi t}$ in the sine form (`p86_sine_form`); (7) term by term (`p86_sum`), GAP #430. |
| 62.127 | 86 | (8) | the transformation $t \to -1/t$ from $\sigma(u\vert \omega_1,\omega_2) = \sigma(u\vert \omega_2,-\omega_1)$ | — | `p86_eq8_fails`, `p86_eq8_corrected` | corrected | As read (the sign before the ratio, which looks like a $+$, read as a product), (8) fails at $t = i$, where the ratio is 1 and (10) gives the factor $i$, with $\Theta(\frac12\vert i) > 0$ (`p86_eq8_fails`, same statement as `p86_eq8_false`); with the factor $t$ it holds, from (10) and (11) (`p86_eq8_corrected`), GAP #446, #449. |
| 62.128 | 86 | (9) | the heat equation $\partial_v^2\Theta = 4i\pi\partial_t\Theta$ | — | `p86_heat` | proved | Termwise differentiation of Mathlib's `jacobiTheta₂` (GAP #457): $\partial_v^2\Theta = 4i\pi\,\partial_t\Theta$. |
| 62.129 | 87 | (10)–(12 bis) | $\Theta(v\vert t) = e^{-i\pi v^2/t}\Theta(v/t\vert -1/t)\,i\sqrt{i/t}$; $\Theta'_v(0\vert t)$; the identity of the two series in $T$ | — | `p87_transformation`, `p87_derivative`, `p87_derivative_cos`, `p87_series_identity` | proved | (10), with the principal determination of $\sqrt{i/t}$ as on the page, from `jacobiTheta₂_functional_equation`, and (11) (GAP #430); (12), the cosine series of $\Theta'_v$, and (12 bis), the identity of the two series in $T$ for $\operatorname{Re} T > 0$ (GAP #457). |
| 62.130 | 88 | — | numerical use: one of $\mathrm{Re}\,T$, $\mathrm{Re}\,1/T$ exceeds 1; $\vert h\vert  \leq e^{-\pi} \approx \frac1{10}$ | — | `p88_reduction_fails`, `p88_reduction_real` | corrected | The alternative as written (« on a » uncertain, « ou $\mathrm{Re}\,T > 1$ » added) fails for complex $T$: $T = \frac12 + 10i$ (`p88_reduction_fails`, same statement as `p88_reduction_false`); it holds for real $T > 0$ (`p88_reduction_real`), GAP #430, #449. $e^{-\pi} \approx 1/23$. |
| 62.131 | 88 | (13), (14) | $\Theta_i$, $\vartheta_i$; $\Theta_2 = 1 + 2\sum e^{n^2i\pi t}\cos 2n\pi v$ | — | `p88_Θ₂_page_false`, `p88_Θ₂_cos`, `p88_sigma_i_theta` | corrected | The cosine form of $\Theta_2$ lacks $(-1)^n$ (its exponential form has it; the transcription notes the line is so on the page): false at $v = 0$, $t = i$ (`p88_Θ₂_page_false`); with $(-1)^n$ it holds (`p88_Θ₂_cos`), GAP #430. (13), with the exponential series (14) of $\Theta_1$, $\Theta_2$, $\Theta_3$, is `p88_sigma_i_theta` (GAP #572); the cosine forms of $\Theta_1$ and $\Theta_3$ are not formalised. |
| 62.132 | 89 | (15) | $e_i$ through the $\Theta_i(0)$; $2\eta_1\omega_1 = -\Theta'''0/6\Theta'0$, $\Theta'0 = \pi\Theta_10\Theta_20\Theta_30$ | — | `p89_e_theta`, `p89_theta_null`, `p89_e_fourth_powers`, `p89_e₃_half_fails`, `p89_e₃_half_fails_all` | corrected | For $(\omega_1, \omega_2)$ direct: the $e_i$ and $2\eta_1\omega_1$ through the derivatives at 0 (`p89_e_theta`), $\Theta'0 = \pi\Theta_10\Theta_20\Theta_30$ (`p89_theta_null`), and (15) with $\frac13$ before $e_3$ (`p89_e_fourth_powers`). The page has $\frac12$ there (the transcription marks it as so on the page): with $\Theta_2$ for the last $\Theta$, whose index is illegible, the line fails for some direct lattice (`p89_e₃_half_fails`); GAP #573. So it does with $\Theta_1$ or $\Theta_3$: whichever of the three is read, some direct lattice contradicts it (`p89_e₃_half_fails_all`, GAP #577). |
| 62.133 | 90 | recapitulation | $g_2 = 20c_1$, $g_3 = 28c_2$ (boxed), $g_2^3 - 27g_3^2 \neq 0$, $4z^3 - g_2z - g_3 = 4\prod(z - e_i)$, $e_i$ distinct, the sums for $c_1$, $c_2$, $e_i$, $\omega_i$ | — | `p61_differential_equation`, `p79_g`, `disc_ne_zero`, `e_sum`, `e_ne`, `p91_exists_g₂_g₃`, `p90_exists_e`, `p90_cubic` | partial | The boxed relations as in 62.74, with $c_1$, $c_2$ the coefficients of `p78_series` (`p79_g`, GAP #426); $g_2^3 - 27g_3^2 \neq 0$ (`disc_ne_zero`, GAP #466); $\sum e_i = 0$ and $g_2$, $g_3$ through the $e_i$ (`IsTriple.e_sum`), the factorisation of $4z^3 - g_2z - g_3$ (`IsTriple.p90_cubic`, GAP #577), and the $e_i$ distinct (`IsTriple.e_ne`), GAP #572, page tags GAP #573. The page takes $g_2$, $g_3$ or the $e_i$ as data: a lattice with the given values exists as soon as $g_2^3 - 27g_3^2 \neq 0$ (`p91_exists_g₂_g₃`), resp. the $e_i$ are distinct of sum 0, in the given order (`p90_exists_e`, which the page does not state), GAP #574. $e_i = \wp\omega_i$ is written without the $-1/(2\omega)^2$ terms. Not formalised: the $\omega_i$ as integrals. |
| 62.134 | 90 | — | $g_2 = 4(e_2e_3 + e_3e_1 + e_1e_2)$, $g_3 = 4e_1e_2e_3$ | $\sum e_i = 0$ | `p90_g`, `p90_page_false` | corrected | The sign of $g_2$ is missing. |
| 62.135 | 90 | — | « $g_? = 20c_?$ » in terms of $c_1$, $c_2$ | — | — | reading to check | Indices unreadable; $g_3 = 28c_2$ expected. |
| 62.136 | 91 | Fonction modulaire | $J = g_2^3/\Delta$ is homogeneous of degree 0, holomorphic in $\tau$, takes all values, is invariant under the modular group | — | `p91_homogeneous`, `p91_modular`, `p91_J_eq`, `p91_holomorphic`, `p91_J_holomorphic`, `p91_J_surjective`, `p91_exists_g₂_g₃` | proved | Homogeneity ($g_2$, $g_3$ of weights 4, 6, $J$ of degree 0) and invariance under the modular group (GAP #426); « degré 2 et 3 » are the indices $k$ of the weights $2k$. For the lattice of 1, $\tau$: $g_2$, $g_3$ holomorphic on the upper half-plane through Mathlib's Eisenstein series (`p91_holomorphic`, GAP #459); $g_2^3 - 27g_3^2 = (2\pi)^{12}\eta^{24} \ne 0$ for every lattice (`disc_ne_zero`, from Mathlib's discriminant), so $J$ is holomorphic on the whole upper half-plane (`p91_J_holomorphic`, GAP #466). $J$ takes every value in $\mathbb{C}$ (`p91_J_surjective`), and $g_2$, $g_3$ are arbitrary with $g_2^3 - 27g_3^2 \neq 0$ (`p91_exists_g₂_g₃`), GAP #574. The page takes the free choice of $g_2$, $g_3$ for granted and deduces the values of $J$; Lean goes the other way: the image of $J$ is open and closed, hence $\mathbb{C}$, and the choice of $g_2$, $g_3$ follows by a homothety. |
| 62.137 | 92 | — | $J\tau = a$ determines $\tau$ up to the modular group; $J$ locally injective except at the elliptic points; two classes $i$, $\rho$ | — | `p92_J_eq_iff`, `p92_J_eq_homothetic`, `p92_locally_injective`, `p92_two_classes`, `p92_singular_values` | proved | $J(\tau) = J(\tau')$ iff $\tau' = g\tau$, $g \in \mathrm{SL}(2, \mathbb{Z})$ (`p92_J_eq_iff`), and $J$ determines the group of periods up to a homothety (`p92_J_eq_homothetic`); $J$ is injective near $\tau$ iff no $g \neq \pm1$ fixes $\tau$ (`p92_locally_injective`); the fixed points form exactly the two classes of $i$ and $\frac12 + i\frac{\sqrt3}2$ (`p92_two_classes`). $J' = 0$ exactly where $J$ is $J(i)$ or $J(\frac12 + i\frac{\sqrt3}2)$ (`p92_singular_values`). GAP #576. Not formalised, and outside the statements counted here: the inverse function $\tau(J)$ itself, whose singular points the page deduces, and the closing remark on Picard's theorems. |
| 62.138 | 92 | — | $J(i) = 0$ ($g_2 = 0$), $J(\frac12 + i\frac{\sqrt3}2) = 1$ ($g_3 = 0$) | — | `p92_J_hexagonal`, `p92_g₃_square`, `p92_J_square`, `p92_g₂_g₃_zero` | refuted | Swapped. On $\mathbb{Z} + \mathbb{Z}\rho$, $G_4 = 0$, $J = 0$ (`p92_J_hexagonal`): the page's $J(\frac12 + i\frac{\sqrt3}2) = 1$ is refuted in Lean. On $\mathbb{Z} + \mathbb{Z}i$, $g_3 = 0$ (`p92_g₃_square`) and $g_2 \neq 0$ since $\Delta \neq 0$, so $J(i) = 1$ (`p92_J_square`, GAP #466): the page's $J(i) = 0$ is refuted in Lean too. The page's converse holds with the two cases exchanged: $g_2 = 0$ iff $\tau$ is a transform of $\frac12 + i\frac{\sqrt3}2$, $g_3 = 0$ iff it is one of $i$ (`p92_g₂_g₃_zero`, GAP #576). |
| 62.139 | 93 | (1), (2) | $\mathrm{sn}$ inverse of $\int dx/\sqrt{(1-x^2)(1-k^2x^2)}$, odd; the relations; the differential equations | — | `p93_inverse`, `p71_table`, `p70_table`, `p69_derivatives`, `p72_sn` | partial | For the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84): near 0, $\mathrm{sn}$ of the integral from 0 to $w$ is $w$ (`p93_inverse`); $\mathrm{sn}$ odd, $\mathrm{cn}$, $\mathrm{dn}$ even, the relations (1) and the equations (2), in the form of the squares and of the products, off the poles. GAP #572. Not formalised: the inversion of the integral away from 0 (for $0 < k < 1$, the value $K$ at 1 is in 62.142). |
| 62.140 | 93 | (3) | the Taylor expansions of $\mathrm{sn}$, $\mathrm{cn}$, $\mathrm{dn}$, $\alpha = \frac12(k + 1/k)$ | — | `p93_taylor_sn`, `p93_taylor_cn`, `p93_taylor_dn` | proved | All the coefficients written on the page, as derivatives at 0, up to order 7 for $\mathrm{sn}$ and 6 for $\mathrm{cn}$, $\mathrm{dn}$, for the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84), GAP #572. |
| 62.141 | 93 | Dégénérescence | $k = 0$: $\sin$, $\cos$, 1; $k = 1$: $\mathrm{th}$, $1/\mathrm{ch}$, $\mathrm{dn} = 1/\mathrm{th}$ | — | `p93_dn_page_false`, `p93_dn_corrected`, `p93_k_zero`, `p93_k_one`, `p93_degenerate_cn`, `p93_degenerate_dn` | corrected | $\mathrm{dn} = 1/\mathrm{ch}$ for $k = 1$. The solution of the equation of p. 65 is $\sin$ for $k = 0$ and $\mathrm{th}$ for $k = 1$ near 0 (`p93_k_zero`, `p93_k_one`), hence $\mathrm{cn} = \cos$, and $\mathrm{cn} = \mathrm{dn} = 1/\mathrm{ch}$ (`p93_degenerate_cn`), GAP #572; $\mathrm{dn} = 1$ for $k = 0$ (`p93_degenerate_dn`, GAP #573). |
| 62.142 | 93 | Périodes | $K$, $K'$, $K''$; periods $4K$, $4iK'$; the table of periods, zeros and poles; the margin for $k < 1$; orders 2 and 4 | — | `p93_periods`, `p94_periods`, `p94_orders`, `p94_real`, `p94_margin_sn_fails`, `p94_double_shifts`, `p70_zeros_poles`, `p71_zeros_poles`, `p71_poles`, `p93_exists_lattice` | partial | For every lattice: the zeros and the poles (GAP #572, #573), the periods of the table, exactly (`p94_periods`), the orders 2 for the proper periods and 4 for the common ones $4K$, $4iK'$ (`p94_orders`), GAP #573. For a normalised lattice with $\omega_2 = K$ real and $\omega_1 = iK'$ purely imaginary, $0 < k < 1$ and $K$, $K'$ are the two integrals (`p93_periods`), and the margin holds (`p94_real`), except « pas de zéros » for $\mathrm{sn}$, which fails at $u = 0$ (`p94_margin_sn_fails`; the zeros are the $2mK$, as in the page's table), GAP #572. Every $k$ with $k^2 \neq 0, 1$ comes from a normalised lattice with $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$ (62.84, GAP #574). For a given $0 < k < 1$, the integrals $K$, $K'$ formed from $k$ are the half-periods $\omega_2 = K$, $\omega_1 = iK'$ of such a lattice (`p93_exists_lattice`, GAP #576). Not formalised: the integrals for $k$ not in $(0, 1)$. « $2m'iK$ » for $2m'iK'$; « pôles » missing for $\mathrm{dn}$. |
| 62.143 | 94 | — | the shifts by $2K$, $2iK'$, $2K''$ and by $K$, $iK'$, $K''$ | — | `p94_double_shifts`, `p94_shifts`, `p94_dn_shift_fails` | corrected | All hold off the poles, for $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$, $k' = \mathrm{dn}\,K$ (`p94_double_shifts`, `p94_shifts`), except the last: $\mathrm{dn}(u+K'') = ik'\,\mathrm{sn}\,u/\mathrm{cn}\,u$, so on the page (no sign before $ik'$; the numerator is overwritten and reads $\mathrm{sn}\,u$), fails (`p94_dn_shift_fails`); the sign is $-$. GAP #572. |
| 62.144 | 94 | — | $\mathrm{sn}(iu\vert k) = i\,\mathrm{sn}(u\vert k')/\mathrm{cn}(u\vert k')$, …; the table of values | — | `p94_imaginary`, `p94_values`, `p94_poles` | proved | For the $k$ of a normalised lattice $\Lambda$, that is every $k$ with $k^2 \neq 0, 1$ (62.84), $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$; the functions of $k'$ are those of the lattice $i\Lambda$ (`p94_imaginary`). The finite values of the table are in `p94_values` (GAP #572), the poles at $iK'$, $3iK'$ in `p94_poles` (GAP #573). |
| 62.145 | 95 | — | Weierstrass and Legendre: $k = \sqrt{(e_3-e_2)/(e_1-e_2)}$, $M = \sqrt{e_1-e_2}$, $\mathrm{sn}$, $\mathrm{cn}$, $\mathrm{dn}$ through $\sigma$, $\sigma_i$; $\wp = e_2 + M^2/\mathrm{sn}^2(Mu)$; $K = M\omega_1$, …; $3e_i$ in $k'$ | — | `p95_weierstrass_legendre`, `p95_real`, `p93_exists_lattice` | proved | For every lattice and $M^2 = e_1 - e_2$ (`p95_weierstrass_legendre`); for $\omega_1$ real and $\omega_2$ purely imaginary, $e_2 < e_3 < e_1$, $0 < k < 1$, and $M\omega_1$, $M\omega_2/i$ are the integrals $K$, $K'$ of p. 93 (`p95_real`). GAP #572. The index of $\sigma_2$ under $\mathrm{dn}$ and the first term of $3e_2$ ($-2$) are hard to read. The page's remark that one may start from a given $k$ is `p65_exists_lattice` (62.84, GAP #574), with $K$, $K'$ as integrals for $0 < k < 1$ in `p93_exists_lattice` (GAP #576). |
| 62.146 | 96 | — | $\mathrm{sn}$, $\mathrm{cn}$, $\mathrm{dn}$ through $\Theta$ | — | `p96_theta` | proved | For the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84), $\mathrm{sn}\,K = 1$, $\mathrm{Im}(iK'/K) > 0$, with the determinations $\sqrt k = \Theta_1(0)/\Theta_3(0)$, $\sqrt{k'} = \Theta_2(0)/\Theta_3(0)$, which the page does not specify (GAP #572). |
| 62.147 | 96 | Formules d'addition | $\mathrm{sn}(u+v)$, $\mathrm{cn}(u+v)$, $\mathrm{dn}(u+v)$ | — | `p96_addition`, `p96_addition_mul`, `p96_addition_consistent` | proved | For the $k$ of a normalised lattice, that is every $k$ with $k^2 \neq 0, 1$ (62.84), $u$, $v$, $u + v$ not poles and $1 - k^2\mathrm{sn}^2u\,\mathrm{sn}^2v \neq 0$, conditions the page leaves out (`p96_addition`); without the last one, multiplied by the denominator (`p96_addition_mul`), GAP #572. |

## 5. Divergences and doubts

1. **False, his question mark** (62.29, p. 20). « `Δ = b³ − 27c²` ? »: `∏(3xᵢ² + b) = 4b³ + 27c²`.
   The boxed formulas of p. 18 (62.27) follow exactly from the wrong value: one error, not
   three. The reading notes that `b³ − 27c²` is the Weierstrass discriminant `g₂³ − 27g₃²` of
   `4x³ − g₂x − g₃`, not that of `x³ + bx + c`. A second slip on p. 20: `Δ = ∏ f′(xᵢ)` is
   `−disc`, so `j = −27c²/Δ` would have the sign opposite to p. 22 and pp. 35–39; the consistent
   correction is `Δ = −(4b³ + 27c²)`, as `jc` uses.
2. **Transcriptions differ** (62.30, p. 22). With the second transcription's « − » the identity is exact for the cross-ratio of p. 24
   (ours has no sign: then for its inverse); `j` is unaffected.
3. **Convention** (62.35–62.40, p. 27). The table of `𝔖₃` is exact for the product « first the
   left factor » (substitutions acting on functions); for `g ∘ h` the products would be swapped.
4. **False** (62.95, p. 69). `ρ = k/√(1 − k²)` for `cn`: `ρ = ik/√(1 − k²)`.
5. **False** (62.134, p. 90). `g₂` without the sign.
6. **False** (62.138, p. 92). `J(i)` and `J(½ + i√3/2)` swapped; both halves in Lean
   (`J(ρ) = 0` on the hexagonal lattice, `J(i) = 1` on the square lattice from `Δ ≠ 0`).
7. **False** (62.141, p. 93). `dn = 1/th` for `k = 1`; `1/ch`.
8. **Former suspects.** The last one (62.82), the sign of Jacobi's exponential (p. 64), a slip found
   and checked numerically by the modernised reading, is corrected in Lean since GAP #577
   (`p64_jacobi_exponent_fails`, `p64_jacobi`); the sign is clear on the facsimile. Four others are corrected in Lean since GAP #572 and #573: `½` for `⅓` before `e₃`
   in (15) (p. 89, as written; the index of the last `Θ` is illegible, and no choice of it helps, `p89_e₃_half_fails_all`), the
   residues of `cn₁`, `dn₁` (p. 71, `p71_residue_fails`), `sn(z + 2ω₂)` without the sign (p. 72, `p72_period_fails`) and
   the sign of `dn(u + K'')` (p. 94, `p94_dn_shift_fails`). The facsimile, read again on 27 December 2026, confirms them on pp. 71
   and 94 and leaves p. 72 doubtful (a stroke touching the `s` may be the sign). On p. 68 the table is right, for `cn`
   too (the exchange of `ω₂` and `ω₃` was our transcription's); only the list of periods of `dn` next to it is wrong (62.90, `p68_dn_list_fails`).
   GAP #572 also shows that « pas de zéros » for
   `sn` in the margin of p. 94 fails at `0` (`p94_margin_sn_fails`). With `σ` in Lean (GAP #477),
   `σ` « paire » (p. 63, `p63_sigma_even_false`) and `2iπ` in (16) (p. 82,
   `p82_sigma_page_false`) are now corrected in Lean. Two former
   suspects are now corrected in Lean (GAP #430, #446): (8) of p. 86, read with a product before
   the ratio, lacks the factor `t` and fails at `t = i` (`p86_eq8_fails`); `Θ₂` without `(−1)ⁿ`
   (p. 88) is false at `v = 0`, `t = i` (`p88_Θ₂_page_false`). The reduction of p. 88 to
   `Re T > 1` or `Re 1/T > 1`, an uncertain reading with an addition, fails as written for
   complex `T` (`p88_reduction_fails`). Last, the recurrence of the Fourier coefficients of `σ`
   (p. 84) has `hⁿ` for `h²ⁿ` (62.121, `p84_recurrence_exponent_fails`, GAP #593).
9. **Reading to check**: the plane « `P³_S` » and the missing `eyz²` (p. 9), « groupe affine »
   (p. 16), the scratch of p. 18, the pencil note on the Bourbaki verso of p. 21,
   « `t ↦ jt²` » (p. 47), « `g_? = 20c_?` » (p. 90).
10. **Existing Lean** (`Folder62.lean`). `j_eq_one_sub_jcl` (`j = 1 − j_cl/1728`) is the
    reading's comparison, not on the page; it is cited by no row, and its page attribute was
    removed in GAP #323, where `kappa` got « 62, 27 » and the pure corrections (`p18_corrected`,
    `p20_prod`) lost theirs.
    The other declarations are fibre by fibre over a field, where the page works over a base.
