# Chapter II — Failles, lieux and rives (folder 156-2)

*Réalisations topologiques des réseaux*, chapter II, handwritten notes of 6–7 June 1986,
folder 156-2 (18 pages). Lean: `Grothendieck/Order/Folder156_2Failles.lean` (failles, lieux and
their order, pp. 1–9), `Grothendieck/Order/Folder156_2.lean` (the rives, pp. 14–15).
[Back to the register](README.md).

## 1. What the chapter does

The chapter looks for the topological objects behind the segments of chapter I, in arbitrary
spaces, neither manifolds nor triangulated. A *faille* is a space $X$ with two disjoint closed
parts $A$, $B$ (its ends) that behaves like a segment for connectedness: removing an end does
not disconnect it, and near each end the space is conical. A *lieu* of a faille is a part that
cuts it into two failles, one on the side of $A$, one on the side of $B$; the lieux are ordered
from $A$ to $B$, and cutting at several lieux is gluing several failles end to end. The second
notion is the *maille*: near a closed part $A$, the space $X \smallsetminus A$ may have several
« sides », the *rives* of $A$; cutting $X$ along $A$ after splitting the rives in two gives a
space with two copies of $A$ as ends. The folder stops on the compatibility of two mailles.

Mathlib has topological spaces, quotients, germs (`Filter.Germ`), clopen sets
(`TopologicalSpace.Clopens`) and ultrafilters, but no conical neighbourhoods, no failles and no
cutting along a subspace. The setting chosen: spaces are parts of an ambient topological space,
« open (closed) in $X$ » is `RelOpen X` (`RelClosed X`), and « $Y/B$ connected » is `ConnMod Y B`
(a part of $Y$ open and closed in $Y$ containing $B$ is all of $Y$). The cone $\mathrm{C\hat one}(S)$
is the quotient `Cone S` of $S \times [0, 1]$ (with an extra vertex, so that the cone on
$\emptyset$ is a point, p. 2, NB (2)); the base is compact, as both transcriptions read p. 1
(ours with doubt). A faille is `FailleABC` (conditions a)–c)) or `Faille` (a)–d)), a lieu
`IsLieu`, `IsLieuInt` (p. 4) or `IsLieuReg` (with the condition of p. 6). The rives of
pp. 14–15 are formalised separately: the germ ring $\mathrm{Riv}(A, X)$, the relative Stone
spectrum $\tilde A$, and the map $\mathrm{Riv}(A, X) \to \mathrm{Comp}(\tilde A)$.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| ouvert (fermé) dans $X$; $Y/B$ connexe | relatively open (closed); connected modulo $B$ | `RelOpen`, `RelClosed`, `ConnMod` |
| $\mathrm{C\hat one}(S)$, $V_t = tV$ (pp. 1–2) | cone, its levels | `Cone`, `Cone.level` |
| voisinage conique | conelike neighbourhood | `IsConeNbhd`, `HasConeNbhd` |
| $X/A$, régulièrement immergé (pp. 1–2) | quotient; the point $a$ has a conical neighbourhood | `Contract`, `RegImm` |
| faille $(X, \{A, B\})$, conditions a)–c), a)–d) (pp. 2–3) | a space with two ends, cobordism-like | `FailleABC`, `Faille` |
| lieu of a faille (p. 4), with the condition of p. 6 | separating part, « level set » | `IsLieu`, `IsLieuInt`, `IsSplit`, `IsLieuReg` |
| $U_{A,C}$, $X_{A,C}$ (pp. 4–5) | the sides of a lieu | `side`, `xSide` |
| $\mathcal{F}_C$, $C \le D$, lieux disjoints (pp. 8–9) | — | `lieuxF`, `LieuLe`, `LieuxDisj` |
| rives $\mathrm{Riv}(A, X)$ | germs along $A$ of locally constant $\mathbb{F}_2$-valued functions off $A$ | `Riv` |
| stalk of $j_* \mathbb{F}_2$ at $x$ | — | `Stalk` |
| $\tilde A$, relative Stone spectrum | — | `Spec` |
| $\mathrm{Comp}(\tilde A)$ | clopen sets | `TopologicalSpace.Clopens` |
| the map $(*)$ $\mathrm{Riv}(A,X) \to \mathrm{Comp}(\tilde A)$ | — | `toComp` |
| maille, nœud | cutting along a two-sided subspace | — |

## 3. Results, in the order of the pages

**2.1 — Proposition (p. 5).** For a faille $(X, \{A, B\})$ cut at a lieu $C$ distinct from the
ends, the two halves $(X_{A,C}, \{A, C\})$ and $(X_{B,C}, \{B, C\})$ again satisfy conditions a),
b), c) of failles.
**Lean:** `prop_p5`, `prop_p5_left`, `IsLieuInt.xSide_eq` in `Grothendieck/Order/Folder156_2Failles.lean`. Status: *proved*.
Condition d) of the faille is not used. $X_{A,C} = U_{A,C} \cup C$ (`xSide_eq`). His proof
(step a): $c$ not isolated; step b): both halves of condition c)), transposed from the reduced
faille to $X$ by saturated open and closed parts instead of contracting. For $c$ not isolated
the page uses « $X$ connexe »: right on the page, which has just reduced to $A$, $B$, $C$ points,
and a reduced faille is connected (NB of p. 3). What Lean avoids is the reduction itself (p. 3),
which is not formalised; without it the contradiction is with $(X \smallsetminus B)/A$
connected. In c) the page concludes « $X \smallsetminus \{c\}$ ne serait pas connexe » (both
transcriptions); the contradiction is with $(X \smallsetminus A)/B$ connected, as the reading
corrects.

**2.2 — Lemme (p. 6).** If $Z = Z' \cup Z''$ with $Z'$, $Z''$ closed meeting in a point $c$, then
$c$ has a conical neighbourhood in $Z$ iff it has one in $Z'$ and in $Z''$.
**Lean:** `LemmeP6Page`, `lemmeP6Page_false`, `lemme_p6`, `hasConeNbhd_glue`,
`hasConeNbhd_restrict`, `not_hasConeNbhd_rat` in `Grothendieck/Order/Folder156_2Failles.lean`. Status: *corrected*, for an
omitted hypothesis, not a mathematical error. Both transcriptions omit $Z = Z' \cup Z''$, which
the use on the same page ($X/C = X_{A,C}/C \cup X_{B,C}/C$) supplies. Without it the lemma fails
formally, through the degenerate $Z = \mathbb{Q}$, $Z' = Z'' = \{0\}$ (`lemmeP6Page_false`). With
it, true in both directions (`lemme_p6`), for cones with compact base; compactness is part of the
definition of p. 1, not an added hypothesis.
No proof on the page; the reading's footnote is followed: sufficiency glues the cones,
$\mathrm{C}(S') \vee \mathrm{C}(S'') = \mathrm{C}(S' \sqcup S'')$; necessity cuts the cone, the
segments $\{s\} \times {]0,1]}$ staying on one side, and the cone of a closed embedding is a closed
embedding (`Cone.isClosedEmbedding_map`).

**2.3 — Lemme (p. 7).** For two lieux $C \neq D$ of a faille, distinct from its ends, $D$ is a
lieu of $F_{B,C}$ iff $C$ is a lieu of $F_{A,D}$ (and symmetrically with $A$, $B$ exchanged).
**Lean:** `lemme_p7`, `lemme_p7_reg`, `lieuInt_xSide_iff`, `swap_aux`, `regImm_of_relOpen_subset` in `Grothendieck/Order/Folder156_2Failles.lean`. Status: *proved*. Proved
for the lieux of p. 4 (`lemme_p7`) and for those of p. 6 (`lemme_p7_reg`), with no separation
hypothesis. The regular immersion of $C$ in $X_{A,D}$ comes from the downward locality of
regular immersion (p. 2, NB (1)): it passes from $X$ to any $Y \subset X$ containing an open
neighbourhood of $C$ (`regImm_of_relOpen_subset`), here $U_{A,D} \subset X_{A,D}$. His decomposition $X =
X_{a,c} \sqcup_c X_{c,d} \sqcup_d X_{d,b}$, in the form: $C$ is a lieu of $F_{A,D}$ iff $C \subset
U_{A,D}$ and $U_{A,C} \subset U_{A,D}$ (`lieuInt_xSide_iff`); the two sides of the lemma are then
complementary inclusions of sides (`swap_aux`). The same locality NB (1) makes our reading of
the condition of p. 6 (« immergé dans $X$ », `IsLieuReg`) and Book V's (« dans $U$ ») equivalent,
$U$ being an open neighbourhood of $C$ (`review/transcriptions.md`).

*Unlabelled, p. 7 (not in the count).* « Tout lieu d'une des failles composantes est un lieu de
$F$ »: false (`LieuComposantePage`, `lieuComposantePage_false`). In the « T » $[0,5] \times \{0\}
\cup \{1\} \times [0,2]$ with ends $(0,0)$, $(5,0)$ (`teeX`, a faille: `tee_faille`), $D =
\{(1,2), (3,0)\}$ is a lieu, $C = \{(2,0), (1,1)\}$ is a lieu of $F_{A,D}$, but in $X
\smallsetminus C$ the piece $\{1\} \times {]1,2]}$ reaches neither end. Lemme 2.3 survives because
it assumes $C$ a lieu of $F$. The ends and lieux of the « T » have neighbourhoods that are cones
on finitely many points, so d) and the condition of p. 6 hold too (checked by hand).
**Lean:** `tee_faille`, `tee_D_lieu`, `tee_E_lieu`, `tee_C_lieu_D` in `Grothendieck/Order/Folder156_2Failles.lean`.

*Unlabelled, p. 8 (not in the count).* « $C \le D$ ssi $\mathcal{F}_C \subset \mathcal{F}_D$. Cela
signifie simplement que $C \in \mathcal{F}_D$ »: the two definitions differ (`OrdreP8Page`,
`ordreP8Page_false`: in the « T », $D \le E$ with $E = \{(4,0)\}$, but $C \in \mathcal{F}_D
\smallsetminus \mathcal{F}_E$). They agree once $\mathcal{F}$ is cut down to lieux of $F$
(`lieuLe_iff_subset`), and the second definition is a partial order on the lieux. This is the
fault of p. 7 again: if every lieu of $F_{A,D}$ were a lieu of $F$, the two definitions would
agree (divergence 4).

**2.4 — Proposition (p. 9).** The lieux of an oriented faille, ordered by $C \le D$, form a poset
with least element $A$ and greatest element $B$ (a); b), b′), c): dense, locally directed both
ways (b), b′)), and c) dense — the structure of a segment of chapter I. NB (1): two lieux are
disjoint iff $x < y$ or $y < x$, and then the lieux between them are those of $F_{x,y}$; NB (2):
reversing the orientation reverses the order.
**Lean:** `PropP9`, `PropP9Page`, `propP9_false`, `propP9Page_box_false`,
`propP9Page_box_swap_false`, `propP9Page_cross_false`, `not_filtrantP9b_box`,
`not_filtrantP9b'_box`, `not_denseP9c_cross`, `prop_p9_refl_antisymm_a`, `prop_p9_order_a`,
`lieuLe_iff`, `lieuLe_trans`, `lieuLeReg_trans`, `nb1_p9`, `Cone.exists_level_subset`,
`Cone.not_exists_level_subset_nat`, `filtrantP9b_left`, `filtrantP9b'_right`,
`exists_lieu_near_left`, `filtrantP9b_left_reg`, `filtrantP9b'_right_reg`, `regImm_cone_level`,
`regImm_of_relOpen_subset` in `Grothendieck/Order/Folder156_2Failles.lean`. Status: *refuted*. `PropP9` is the
page's statement with its hypothesis, `∀ X A B, Faille X A B → PropP9Page X A B`; `PropP9Page`
has the three order axioms (transitivity included) and a), b), b′), c). It is false
(`propP9_false`): b), b′) and c) fail in finite graphs of the plane, for the lieux of p. 4 and for
those of p. 6 (the regular immersions of the finite sets involved are proved, cones on finitely
many points, `regImm_of_segments`).
- b), b′): a square frame with a tail from $A$ (`boxX`). The lieu $x = \{(1,0), (3,0)\}$ is
  disconnected, and its point $(3,0)$ joins $A$ only around the frame; the lieux $y$, $z$ above $x$
  keep the upper and the lower way respectively, and no lieu lies strictly above $x$ and below both
  (`box_no_common`; `not_filtrantP9b_box`, `propP9Page_box_false`; b′) by reversing the orientation,
  `not_filtrantP9b'_box`, `propP9Page_box_swap_false`). It holds as well for the first definition of
  the order of p. 8, $\mathcal{F}_C \subset \mathcal{F}_D$ (checked by hand).
- c): a cross $[-2,2] \times \{0\} \cup \{0\} \times [-1,1]$ with ends $(-2,0)$, $(2,0)$
  (`crsX`). The lieu $x = \{(-1,0), (0,1)\}$ holds the free end of the upper branch, the lieu
  $y = \{(0,-1), (1,0)\}$ that of the lower one, $x < y$, and no lieu lies strictly between them:
  it would meet the vertical branch and cut off a piece reaching neither end (`crs_no_between`;
  `not_denseP9c_cross`, `propP9Page_cross_false`).
The page asks lieux neither connected (p. 11 lists connectedness among the conditions one may add)
nor without free ends. Proved: $\le$ is reflexive and antisymmetric and a) holds
(`prop_p9_refl_antisymm_a`); for the lieux of p. 4 also transitivity, the explicit form ($C \le D$
iff $C = A$, $D = B$, $C = D$, or $C \subset U_{A,D}$ and $U_{A,C} \subset U_{A,D}$, `lieuLe_iff`)
and NB (1) (`nb1_p9`); for the lieux of p. 6, transitivity, with no separation hypothesis
(`lieuLeReg_trans`, `prop_p9_order_a`). NB (2) is the second conjunct of `lemme_p7` for interior
lieux, so it holds for the lieux of p. 4. No proof on the page; the reading derives b), c) from the
Example of p. 6 (the boundaries of small conical neighbourhoods are lieux), which the examples
above defeat for an interior $x$. At the ends the Example works: b) at $x = A$ and b′) at $x = B$
hold for the lieux of p. 4 (`filtrantP9b_left`, `filtrantP9b'_right`). The boundary $S_t$ of a
small conical neighbourhood of $A$ is a lieu (`exists_lieu_near_left`): its side of $A$ is
connected modulo $A$ through the rays of the cone, its side of $B$ modulo $B$ by the collar argument
(an open and closed part containing $B$ extends along the rays to an open and closed part of
$X \smallsetminus A$, which is everything by c) of the faille). « Small » needs the $V_t$ to form
a fundamental system of neighbourhoods of the vertex — true for a compact base
(`Cone.exists_level_subset`), false without it (`Cone.not_exists_level_subset_nat`, the cone on
$\mathbb{N}$), so « compact » on p. 1 is needed. The same holds at the ends for the lieux of p. 6
and the order of `PropP9Page` (`filtrantP9b_left_reg`, `filtrantP9b'_right_reg`), with no
separation hypothesis. $S_t$ is regularly immersed in $X$ (`regImm_cone_level`): the band
$t/2 \le u \le 3t/2$ of the cone, with its level $t$ contracted, is a cone on $S \sqcup S$ around
the point $S_t$ of $X/S_t$. The topologies of $X/A$ and $X/S_t$ are compared on the band by hand,
the fold of the band being a continuous left inverse of the cone map on the open band. It is
then regularly immersed in $X_{A,y}$, since regular immersion passes from $X$ to any $Y \subset X$
containing an open neighbourhood (`regImm_of_relOpen_subset`, no separation either).

*Unlabelled, pp. 2–13 (not in the count).* Not formalised, with the reason:
- p. 2, NB (1), locality of regular immersion: formalised with $X/A$ Hausdorff
  (`regImm_local`); downwards (from $X$ to a $Y$ containing an open neighbourhood) with no
  hypothesis (`regImm_of_relOpen_subset`, see 2.3); upwards, the locality as stated fails
  without separation (Sierpiński space, $A$ open, `regImm_local_fails_sierpinski`); the page's
  setting (separated spaces, $A$ not open) is not settled (divergence 6). NB (2), the case $A = \emptyset$: note that `RegImm X ∅` is false in Lean (it asks for a point of
  $A$), while NB (2) says the hypothesis holds for $A = \emptyset$; harmless, since p. 1 adds
  « non vide ». NB (3): see `review/transcriptions.md` (Book V's reading, « sous-espace modéré
  compact », is the true one). Margin NB (4), « $A$ ouvert ⇔ $a$ isolé ⇔ $S = \emptyset$ »
  (Book V).
- p. 3: c′) ⇒ c), and the converse for finitely many components (the modern reading gives both
  proofs; easy); « faille iff the contracted faille is one »; NB « faille réduite est connexe »;
  the margin of p. 4, $X' \smallsetminus \{a\}$, $X' \smallsetminus \{b\}$ connected and dense,
  not necessarily $X' \smallsetminus \{a, b\}$. The reduction to reduced failles itself.
- p. 4: the decomposition Li a) is unique — proved, `IsSplit.side_eq_left`. Margin NB: $A$, $B$
  connected ⇒ $U_{A,C}$, $U_{B,C}$ connected.
- p. 6: Exemple (the $S_{A,t}$ are lieux for small $t$); margin NB (reduction of a lieu to a point
  lieu); d) for the halves of 2.1.
- pp. 7–9: equivalences of categories for one, two and $n$ lieux (« pour mémoire »). p. 9 NB (2)
  is proved for the lieux of p. 4 (`lemme_p7`, second conjunct).
- p. 10: NB « compact triangulé admet une structure de faille ssi connexe et non réduit à un
  point »; the segment carries a unique reduced structure; margin, the structures $A = [0,\alpha]$,
  $B = [\beta,1]$ on $[0,1]$; two claims struck « Faux ! » by the author.
- pp. 11–13: Exemples 1)–3) and the product condition $C \times {]-1,1[}$.

*Unlabelled, pp. 16–18 (not in the count).* Mailles. Not formalised: the claim that $\tilde A$ is
then regularly immersed in $\tilde X$, with his own marginal « vérifier »; the construction
$\mathrm{Dec}_\beta(A, X)$; orientation; the compatibility (« comparables » in Book V) of two
mailles and its claimed symmetry (p. 18), where the text stops.

*Unlabelled, pp. 14–15 (not in the count).* For any subset $A$ of any space $X$, the canonical
map $\mathrm{Riv}(A, X) \to \mathrm{Comp}(\tilde A)$ is injective, as the reading's footnote says,
with no hypothesis on $A$ or $X$; and $\mathrm{Riv}(A, X) = 0$ iff $A$ is open, which is the
margin NB of p. 15 as Book V reads it, and makes the remark on bi-rives right as written:
« si $A$ n'est pas ouvert, $\rho \neq \rho'$ » (« vide » in our transcription, « ouvert » on the
facsimile; divergence 3).
**Lean:** `toComp_injective`, `riv_one_eq_zero_iff` (also `toComp_mul`, `toComp_one`,
`isOpen_toSpecSet`) in `Grothendieck/Order/Folder156_2.lean`; `toComp_surjective`,
`toComp_bijective`, `exists_local_rep` in `Grothendieck/Order/Folder156_2Godement.lean`. The
bijectivity for $X$ paracompact (Godement's theorem: R. Godement, *Topologie algébrique et théorie
des faisceaux*, II, Théorème 3.3.1; G. Bredon, *Sheaf Theory*, 2nd ed., Theorem II.9.5; both for
$A$ closed in $X$ paracompact, and the page's $A$ is closed, heading of p. 14) is proved for $A$
closed in $X$ paracompact Hausdorff (`toComp_bijective`): the fibres of $\tilde A$ are compact, an
open and closed part of $\tilde A$ is locally the generating set of one function
(`exists_local_rep`), and the pieces are glued over a locally finite shrunk refinement. Not
formalised:
p. 14, NB 1) $\mathrm{Riv}(A, X) \simeq \mathrm{Comp}(S_{A,X})$ for $A$ regularly immersed, and
$\mathrm{Comp}(\tilde A) \simeq \Gamma(A, i_*\mathbb{F}_2)$. The proof separates distinct germs by an
ultrafilter finer than the punctured neighbourhood filter, so no prime ideal theorem is invoked
separately.

## 4. Status table

| No. | Page | Label | Axioms | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 2.1 | 5 | Proposition | faille a)–c) | `prop_p5` | proved | His proof, without contracting. d) not used. |
| 2.2 | 6 | Lemme | closed parts meeting in `c` | `lemmeP6Page_false`, `lemme_p6` | corrected | False without `Z = Z′ ∪ Z″` (`Z = ℚ`); true with it, cones with compact base. |
| 2.3 | 7 | Lemme | faille, lieu | `lemme_p7`, `lemme_p7_reg`, `lieuInt_xSide_iff`, `regImm_of_relOpen_subset` | proved | For the lieux of p. 4 and of p. 6, with no separation hypothesis (the downward locality NB (1) of p. 2, `regImm_of_relOpen_subset`). |
| 2.4 | 9 | Proposition | faille, lieu | `PropP9`, `propP9_false`, `propP9Page_box_false`, `propP9Page_box_swap_false`, `propP9Page_cross_false`, `prop_p9_refl_antisymm_a`, `lieuLe_iff`, `lieuLe_trans`, `prop_p9_order_a`, `nb1_p9` | refuted | Stated with its hypothesis (`PropP9`), false: b), b′) in a frame with a tail, c) in a cross, for the lieux of p. 4 and of p. 6. Order, a), NB (1) proved (for the lieux of p. 6 too, no separation hypothesis). b), b′) hold at the ends, from the Example of p. 6, for the lieux of p. 4 (`filtrantP9b_left`, `filtrantP9b'_right`) and of p. 6 (`filtrantP9b_left_reg`, `filtrantP9b'_right_reg`; $S_t$ regularly immersed, `regImm_cone_level`, no separation hypothesis). |

## 5. Divergences and doubts

1. **False** (2.2, p. 6). Without the hypothesis $Z = Z' \cup Z''$ the lemma fails
   (`lemmeP6Page_false`); with it, it holds (`lemme_p6`).
2. **False** (2.4, p. 9). No proof on the page; order, a) and NB (1) are proved; b), b′) fail
   in a frame with a tail (`propP9Page_box_false`, `propP9Page_box_swap_false`), c) in a cross
   (`propP9Page_cross_false`), so `PropP9` is false (`propP9_false`). Both counterexamples use
   lieux the page allows but its argument does not foresee: a disconnected lieu one of whose points
   joins $A$ only through the side of $B$, and lieux holding a free end of a branch.
3. **Reading** (remark on bi-rives, p. 15). Our transcription reads that the two elements of a
   bi-rive are distinct « si $A$ n'est pas vide », which would be false ($A$ open, closed and
   non-empty). Book V reads « si $A$ n'est pas ouvert », and the facsimile has « ouvert » (a
   detached « o » and a word longer than « vide », checked on 20 December). With that reading the
   page is right: $\mathrm{Riv}(A, X) = 0$ exactly when $A$ is open (`riv_one_eq_zero_iff`),
   which is also the margin NB of p. 15 as Book V reads it (Riv is zero iff $A$ is open, as well
   as closed). Recorded in `review/transcriptions.md`.
4. **False** (pp. 7–8, unlabelled; one fault). « Tout lieu d'une des failles composantes est un
   lieu de $F$ » fails in the « T » (`lieuComposantePage_false`); as a consequence the two
   definitions of p. 8, « $\mathcal{F}_C \subset \mathcal{F}_D$ » and « $C \in \mathcal{F}_D$ »,
   differ (`ordreP8Page_false`); they agree on lieux of $F$ (`lieuLe_iff_subset`). The failure
   needs a disconnected lieu $D$ (here $\{(1,2), (3,0)\}$): in a reduced faille with $D$ a point
   the claim holds (hand check: write $X_{a,d} \smallsetminus C = W_a \sqcup W_d$; $W_a$ is open and
   closed in $X \smallsetminus C$, and its complement $W_d \cup U_{b,d}$ is connected, $U_{b,d}$
   having $d$ in its closure). What fails is his reduction « OPS réduits à des points », which
   does not preserve lieux: contracting $D$ closes the « T » into a loop in which $C$ is a lieu.
   His own quick remark, not a theorem; Lemme 2.3 is unaffected.
5. (Merged into 4.)
6. **Gap** (2.4 b), b′) at the ends, p. 9; p. 2, NB (1)). The fundamental system of cone
   neighbourhoods needs the base compact (« compact » on p. 1, doubtful in our transcription):
   `Cone.exists_level_subset`, and without it `Cone.not_exists_level_subset_nat`. That $S_t$ is a
   lieu is proved (`exists_lieu_near_left`, giving b), b′) at the ends for the lieux of p. 4),
   and that it is regularly immersed, with no separation hypothesis (`regImm_cone_level`,
   `regImm_of_relOpen_subset`, giving them for the lieux of p. 6). The locality of regular
   immersion (p. 2, NB (1)) is
   proved with $X/A$ Hausdorff (`regImm_local`): `IsConeNbhd` asks the neighbourhood closed in
   $X/A$, and a conical neighbourhood found in $X'/A$, compact, is closed in $X/A$ once $X/A$ is
   Hausdorff. Without separation, the passage from $X$ down to any $Y$ between an open neighbourhood
   and $X$ holds (`regImm_of_relOpen_subset`), and it is all that 2.3 and the transitivity of
   $\le$ on the lieux of p. 6 use. The locality as stated, from an open $X'$ up to $X$, fails
   without separation (Sierpiński space, $A$ open: `regImm_local_fails_sierpinski`, also
   `regImm_local_false`; in the Sierpiński space $\{\text{False}, \text{True}\}$, open parts
   $\emptyset$, $\{\text{True}\}$, everything, $A = X' = \{\text{True}\}$ is regularly immersed in
   $X'$ but not in $X$, since every closed neighbourhood of $a$ in $X/A$ contains the point
   False, not separated from $a$, while a cone separates its vertex from its other points). The
   page's setting (separated spaces, $A$ not open, as the ends of a faille) is not settled; a
   segment whose end is doubled by a point ($A$ not open, $X$ not separated) is a sketch, not
   formalised.
7. **Misprint** (2.1, p. 5). Both transcriptions conclude « $X \smallsetminus \{c\}$ ne serait pas
   connexe »; the contradiction is with $(X \smallsetminus A)/B$ connected (`prop_p5`). Checked by
   hand.
