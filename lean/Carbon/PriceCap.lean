module

public import Carbon.TopShare
public import MathEconLib.Competition.Permits
public import MathEconLib.Competition.Pigou

/-!
# Steering a footprint: a price or a cap

The minimal statements behind a paragraph of the carbon article on how a footprint can be steered,
in the simplest settings that keep them honest. Emitters (teams, say) choose quantities `e i ≥ 0`
with private benefits `B i`. Payments of a price or for permits are transfers, so they cancel in
welfare. The model is deterministic and price-taking, except in the last part.

**Pigou.** Welfare is total benefit minus the damage `D` of total emissions. If each emitter
maximizes `B i x - τ x` over `x ≥ 0`, and the damage lies above its tangent line of slope `τ` at
the resulting total (`SupportsDamageAt`), the profile maximizes welfare (`pigou`). This holds when
`τ` is the marginal damage of a convex damage (`supportsDamageAt_of_hasDerivWithinAt`), and for a
linear damage `δ T` at the price `τ = δ` (`pigou_linear`). No concavity of the benefits is used.

**A cap.** A cap `Q` on the total, `∑ i, e i ≤ Q`. If a price `p ≥ 0` is such that each emitter's
private optimum at `p` meets the cap, with `p = 0` unless the cap binds, the allocation maximizes
total benefit under the cap, so it reaches the cap at least cost (`isLeastCost_of_price`,
Montgomery's direction). Conversely, at a least-cost allocation, any two emitters with positive
quantities have equal marginal benefits (`marginalBenefit_eq_of_isLeastCost`), and when every
quantity is positive and benefits are concave, that common value is a price at which each
emitter's private optimum is its allocation (`exists_price_of_isLeastCost`).

**Prices against quantities.** Benefit `b₁ q - b₂ q² / 2`, cost `(c₁ + θ) q + c₂ q² / 2` with a
cost shock `θ` of mean zero and variance `σ²`, drawn from finitely many values
(`Carbon.Weights`). A quantity is fixed before `θ` is known; under a price, firms supply where
marginal cost equals the price. The best price beats the best quantity in expected welfare by
`σ² (c₂ - b₂) / (2 c₂²)`, that is `σ² (C'' + B'') / (2 C''²)` with `B'' = -b₂` and `C'' = c₂`
(`Weitzman.Model.expectedWelfare_gap_eq`); so the price is better exactly when marginal costs are
steeper than marginal benefits (`Weitzman.Model.weitzman`).

Not covered: the converse of Pigou's rule, several caps, the existence of a clearing price, the
sign of the decentralising price, general (non-quadratic) benefits and costs under uncertainty.

Pigou's theorem, the support by a convex damage's derivative and the least-cost property of a cap
price are now imported from matheconlib (matheconlib/matheconlib#359 for Pigou, #382 and #383 for
a cap and Montgomery's permits, #388 for joint caps, on which the cap is built): `pigou`,
`supportsDamageAt_of_hasDerivWithinAt` and `isLeastCost_of_price` apply its theorems to the
problems `pigouProblem` and `capProblem`, and keep the names the carbon article cites. The rest is
proved here. matheconlib has no converse for the cap, so `marginalBenefit_eq_of_isLeastCost` and
`exists_price_of_isLeastCost` stay local. Weitzman's comparison (#398) is a worked example of
matheconlib (`MathEconLibExamples`), stated for a shock with a probability law and Bochner
integrals; the version here, for finitely many weighted shocks (`Carbon.Weights`), keeps its own
proof.

## References

* A. C. Pigou, *The Economics of Welfare*, Macmillan, 1920, Part II, ch. IX.
* W. D. Montgomery, « Markets in licenses and efficient pollution control programs », *Journal of
  Economic Theory* 5(3) (1972), 395–418.
* M. L. Weitzman, « Prices vs. Quantities », *Review of Economic Studies* 41(4) (1974), 477–491,
  §III, equation (20).
-/

@[expose] public section

namespace Carbon.PriceCap

open Set Topology

variable {ι : Type*} [Fintype ι]

/-! ### Pigou -/

open MathEconLib.Competition

/-- An emitter with benefit `B` choosing `e` maximizes `B x - τ x` over `x ≥ 0`. -/
def IsPrivateOptimum (B : ℝ → ℝ) (τ e : ℝ) : Prop :=
  0 ≤ e ∧ ∀ x, 0 ≤ x → B x - τ * x ≤ B e - τ * e

theorem isPrivateOptimum_iff {B : ℝ → ℝ} {τ e : ℝ} :
    IsPrivateOptimum B τ e ↔ 0 ≤ e ∧ IsMaxOn (fun x ↦ B x - τ * x) (Ici 0) e := by
  simp only [IsPrivateOptimum, isMaxOn_iff, mem_Ici]

/-- The price `τ` supports the damage `D` at the total `S`: `D` lies above the line of slope `τ`
through `(S, D S)` on nonnegative totals. -/
def SupportsDamageAt (D : ℝ → ℝ) (τ S : ℝ) : Prop :=
  ∀ T, 0 ≤ T → D S + τ * (T - S) ≤ D T

/-- Welfare: total benefit minus the damage of total emissions. -/
noncomputable def welfare (B : ι → ℝ → ℝ) (D : ℝ → ℝ) (e : ι → ℝ) : ℝ :=
  ∑ i, B i (e i) - D (∑ i, e i)

/-- matheconlib's Pigou problem with benefits `B` and damage `D`. -/
def pigouProblem {κ : Type*} (B : κ → ℝ → ℝ) (D : ℝ → ℝ) : Pigou.Problem κ where
  benefit := B
  damage := D

omit [Fintype ι] in
/-- A profile of private optima at the price `τ` is a tax response in matheconlib's sense. -/
theorem isTaxResponse_pigouProblem_iff {B : ι → ℝ → ℝ} {D : ℝ → ℝ} {τ : ℝ} {e : ι → ℝ} :
    (pigouProblem B D).IsTaxResponse τ e ↔ ∀ i, IsPrivateOptimum (B i) τ (e i) := by
  simp only [Pigou.Problem.isTaxResponse_iff, isPrivateOptimum_iff, pigouProblem]

theorem supportsDamageAt_pigouProblem_iff {κ : Type*} {B : κ → ℝ → ℝ} {D : ℝ → ℝ} {τ S : ℝ} :
    (pigouProblem B D).SupportsDamageAt τ S ↔ SupportsDamageAt D τ S :=
  Pigou.Problem.supportsDamageAt_iff

theorem welfare_eq_pigouProblem (B : ι → ℝ → ℝ) (D : ℝ → ℝ) (e : ι → ℝ) :
    welfare B D e = (pigouProblem B D).welfare e :=
  rfl

/-- **Pigou.** If each emitter responds optimally to the price `τ` and `τ` supports the damage at
the resulting total, the profile maximizes welfare among nonnegative profiles. This is
matheconlib's `MathEconLib.Competition.Pigou.Problem.mem_welfareMaximizers_of_isTaxResponse`. -/
theorem pigou {B : ι → ℝ → ℝ} {D : ℝ → ℝ} {τ : ℝ} {e : ι → ℝ}
    (he : ∀ i, IsPrivateOptimum (B i) τ (e i)) (hD : SupportsDamageAt D τ (∑ i, e i))
    (e' : ι → ℝ) (he' : ∀ i, 0 ≤ e' i) : welfare B D e' ≤ welfare B D e := by
  have h := Pigou.Problem.mem_welfareMaximizers_of_isTaxResponse
    (isTaxResponse_pigouProblem_iff.2 he) (supportsDamageAt_pigouProblem_iff.2 hD)
  rw [welfare_eq_pigouProblem, welfare_eq_pigouProblem]
  exact (Pigou.Problem.mem_welfareMaximizers_iff.1 h).2 he'

/-- The marginal damage of a convex damage supports it: if `D` is convex on `[0, ∞)` with
derivative `τ` within `[0, ∞)` at `S ≥ 0`, then `τ` supports `D` at `S`. This is matheconlib's
`MathEconLib.Competition.Pigou.Problem.supportsDamageAt_of_hasDerivWithinAt`. -/
theorem supportsDamageAt_of_hasDerivWithinAt {D : ℝ → ℝ} {τ S : ℝ} (hD : ConvexOn ℝ (Ici 0) D)
    (hS : 0 ≤ S) (hd : HasDerivWithinAt D τ (Ici 0) S) : SupportsDamageAt D τ S :=
  (supportsDamageAt_pigouProblem_iff (B := fun (_ : Unit) x ↦ x) (D := D)).1
    (Pigou.Problem.supportsDamageAt_of_hasDerivWithinAt hD hS hd)

/-- A linear damage `δ T` is supported by the price `δ` at every total. Proved here: matheconlib
has no separate statement for it. -/
theorem supportsDamageAt_linear (δ S : ℝ) : SupportsDamageAt (fun T ↦ δ * T) δ S :=
  fun T _ ↦ le_of_eq (by ring)

/-- **Pigou, linear damage.** With damage `δ T`, a price equal to `δ` makes every profile of
private optima a welfare maximum. -/
theorem pigou_linear {B : ι → ℝ → ℝ} {δ : ℝ} {e : ι → ℝ}
    (he : ∀ i, IsPrivateOptimum (B i) δ (e i)) (e' : ι → ℝ) (he' : ∀ i, 0 ≤ e' i) :
    welfare B (fun T ↦ δ * T) e' ≤ welfare B (fun T ↦ δ * T) e :=
  pigou he (supportsDamageAt_linear δ _) e' he'

/-! ### A cap on the total -/

/-- Total benefit of an allocation. -/
noncomputable def totalBenefit (B : ι → ℝ → ℝ) (q : ι → ℝ) : ℝ :=
  ∑ i, B i (q i)

/-- Allocations meeting the cap `Q`: nonnegative quantities with total at most `Q`. -/
def capFeasible (Q : ℝ) : Set (ι → ℝ) :=
  {q | (∀ i, 0 ≤ q i) ∧ ∑ i, q i ≤ Q}

theorem mem_capFeasible {Q : ℝ} {q : ι → ℝ} :
    q ∈ capFeasible Q ↔ (∀ i, 0 ≤ q i) ∧ ∑ i, q i ≤ Q :=
  Iff.rfl

/-- A least-cost allocation under the cap: it meets the cap and maximizes total benefit among
allocations that do, so it gives up the least benefit. -/
def IsLeastCost (B : ι → ℝ → ℝ) (Q : ℝ) (q : ι → ℝ) : Prop :=
  q ∈ capFeasible Q ∧ ∀ q' ∈ capFeasible Q, totalBenefit B q' ≤ totalBenefit B q

/-- The cap as a matheconlib supporting-price problem: emitter `i` chooses `x ∈ [0, ∞)` with
benefit `B i x` and adds `x` to the total; the damage plays no part. -/
def capProblem {κ : Type*} (B : κ → ℝ → ℝ) : SupportingPrice.Problem κ (fun _ ↦ ℝ) ℝ where
  feasible _ := Ici 0
  benefit := B
  contribution _ := id
  damage _ := 0

omit [Fintype ι] in
theorem isPriceResponse_capProblem_iff {B : ι → ℝ → ℝ} {p : ℝ} {q : ι → ℝ} :
    (capProblem B).IsPriceResponse (p • LinearMap.id) q ↔
      ∀ i, IsPrivateOptimum (B i) p (q i) := by
  simp only [SupportingPrice.Problem.isPriceResponse_iff, isPrivateOptimum_iff, capProblem,
    LinearMap.smul_apply, LinearMap.id_apply, id_eq, smul_eq_mul, mem_Ici]

theorem aggregate_capProblem (B : ι → ℝ → ℝ) (q : ι → ℝ) :
    (capProblem B).aggregate q = ∑ i, q i :=
  rfl

theorem capFeasibleProfiles_capProblem (B : ι → ℝ → ℝ) (Q : ℝ) :
    (capProblem B).capFeasibleProfiles LinearMap.id Q = capFeasible Q :=
  rfl

theorem totalBenefit_capProblem (B : ι → ℝ → ℝ) (q : ι → ℝ) :
    (capProblem B).totalBenefit q = totalBenefit B q :=
  rfl

/-- **A cap price decentralises the cap** (Montgomery's direction). If at the price `p ≥ 0` every
emitter's private optimum is its allocation, the allocation meets the cap, and `p = 0` unless the
cap binds, then the allocation is least-cost. The allocation is then a permit equilibrium at the
price `p`, and this is matheconlib's
`MathEconLib.Competition.SupportingPrice.Problem.IsPermitEquilibrium.isMaxOn_totalBenefit`. -/
theorem isLeastCost_of_price {B : ι → ℝ → ℝ} {Q p : ℝ} {q : ι → ℝ} (hp : 0 ≤ p)
    (hq : ∀ i, IsPrivateOptimum (B i) p (q i)) (hcap : ∑ i, q i ≤ Q)
    (hcs : p * (∑ i, q i - Q) = 0) : IsLeastCost B Q q := by
  have h : (capProblem B).IsPermitEquilibrium LinearMap.id Q p q :=
    { isPriceResponse := isPriceResponse_capProblem_iff.2 hq
      price_nonneg := hp
      le_cap := by rwa [LinearMap.id_apply, aggregate_capProblem]
      complementary_slackness := by rwa [LinearMap.id_apply, aggregate_capProblem] }
  have hmax := h.isMaxOn_totalBenefit
  rw [capFeasibleProfiles_capProblem] at hmax
  refine ⟨mem_capFeasible.2 ⟨fun i ↦ (hq i).1, hcap⟩, fun q' hq' ↦ ?_⟩
  rw [← totalBenefit_capProblem, ← totalBenefit_capProblem]
  exact hmax hq'

/-- **Equal marginal benefits.** At a least-cost allocation, two emitters `i ≠ j` with positive
quantities have equal marginal benefits: moving a little from one to the other keeps the cap.
Proved here: matheconlib does not state the converse of the cap theorem. -/
theorem marginalBenefit_eq_of_isLeastCost [DecidableEq ι] {B B' : ι → ℝ → ℝ} {Q : ℝ}
    {q : ι → ℝ} (hq : IsLeastCost B Q q) {i j : ι} (hij : i ≠ j) (hi : 0 < q i) (hj : 0 < q j)
    (hBi : HasDerivAt (B i) (B' i (q i)) (q i)) (hBj : HasDerivAt (B j) (B' j (q j)) (q j)) :
    B' i (q i) = B' j (q j) := by
  obtain ⟨hqf, hqmax⟩ := hq
  obtain ⟨hq0, hqcap⟩ := mem_capFeasible.1 hqf
  -- Moving `t` from `j` to `i`.
  obtain ⟨v, hv⟩ : ∃ v : ℝ → ι → ℝ,
      v = fun t k ↦ if k = i then q i + t else if k = j then q j - t else q k := ⟨_, rfl⟩
  have split : ∀ g : ι → ℝ,
      ∑ k, g k = g i + (g j + ∑ k ∈ (Finset.univ.erase i).erase j, g k) := by
    intro g
    have h1 : g i + ∑ k ∈ Finset.univ.erase i, g k = ∑ k, g k :=
      Finset.add_sum_erase _ _ (Finset.mem_univ i)
    have h2 : g j + ∑ k ∈ (Finset.univ.erase i).erase j, g k = ∑ k ∈ Finset.univ.erase i, g k :=
      Finset.add_sum_erase _ _ (Finset.mem_erase.2 ⟨hij.symm, Finset.mem_univ j⟩)
    rw [← h1, ← h2]
  have hvi : ∀ t, v t i = q i + t := fun t ↦ by simp [hv]
  have hvj : ∀ t, v t j = q j - t := fun t ↦ by simp [hv, hij.symm]
  have hvk : ∀ t k, k ≠ i → k ≠ j → v t k = q k := fun t k hki hkj ↦ by simp [hv, hki, hkj]
  have hrest : ∀ t, ∀ k ∈ (Finset.univ.erase i).erase j, v t k = q k := by
    intro t k hk
    obtain ⟨hkj, hk'⟩ := Finset.mem_erase.1 hk
    exact hvk t k (Finset.mem_erase.1 hk').1 hkj
  have hsum : ∀ t, ∑ k, v t k = ∑ k, q k := by
    intro t
    have hr : ∑ k ∈ (Finset.univ.erase i).erase j, v t k =
        ∑ k ∈ (Finset.univ.erase i).erase j, q k :=
      Finset.sum_congr rfl (hrest t)
    rw [split (v t), split q, hvi, hvj, hr]
    ring
  have hben : ∀ t, totalBenefit B (v t) - totalBenefit B q =
      B i (q i + t) + B j (q j - t) - (B i (q i) + B j (q j)) := by
    intro t
    have hr : ∑ k ∈ (Finset.univ.erase i).erase j, B k (v t k) =
        ∑ k ∈ (Finset.univ.erase i).erase j, B k (q k) :=
      Finset.sum_congr rfl fun k hk ↦ by rw [hrest t k hk]
    unfold totalBenefit
    rw [split (fun k ↦ B k (v t k)), split (fun k ↦ B k (q k)), hvi, hvj, hr]
    ring
  have hfeas : ∀ t ∈ Ioo (-q i) (q j), v t ∈ capFeasible Q := by
    intro t ht
    refine mem_capFeasible.2 ⟨fun k ↦ ?_, by rw [hsum t]; exact hqcap⟩
    by_cases hki : k = i
    · rw [hki, hvi]
      linarith [ht.1]
    · by_cases hkj : k = j
      · rw [hkj, hvj]
        linarith [ht.2]
      · rw [hvk t k hki hkj]
        exact hq0 k
  have hev : ∀ᶠ t in 𝓝 (0 : ℝ),
      B i (q i + t) + B j (q j - t) ≤ B i (q i + 0) + B j (q j - 0) := by
    have hmem : Ioo (-q i) (q j) ∈ 𝓝 (0 : ℝ) := Ioo_mem_nhds (by linarith) hj
    refine Filter.eventually_of_mem hmem fun t ht ↦ ?_
    have h1 := hqmax (v t) (hfeas t ht)
    have h2 := hben t
    rw [add_zero, sub_zero]
    linarith
  have hmax : IsLocalMax (fun t ↦ B i (q i + t) + B j (q j - t)) 0 := hev
  have hd1 : HasDerivAt (fun t ↦ B i (q i + t)) (B' i (q i)) 0 :=
    HasDerivAt.comp_const_add (f := B i) (q i) 0 (by rw [add_zero]; exact hBi)
  have hd2 : HasDerivAt (fun t ↦ B j (q j - t)) (-B' j (q j)) 0 :=
    HasDerivAt.comp_const_sub (f := B j) (q j) 0 (by rw [sub_zero]; exact hBj)
  have := hmax.hasDerivAt_eq_zero (hd1.add hd2)
  linarith

/-- A concave benefit with derivative `B' e` at `e > 0`: the emitter's private optimum at the price
`B' e` is `e`. -/
theorem isPrivateOptimum_of_concaveOn {B : ℝ → ℝ} {b e : ℝ} (hB : ConcaveOn ℝ (Ici 0) B)
    (he : 0 < e) (hd : HasDerivAt B b e) : IsPrivateOptimum B b e := by
  have hs : SupportsDamageAt (-B) (-b) e :=
    supportsDamageAt_of_hasDerivWithinAt hB.neg he.le hd.neg.hasDerivWithinAt
  refine ⟨he.le, fun x hx ↦ ?_⟩
  have h : -B e + -b * (x - e) ≤ -B x := hs x hx
  linarith

/-- **The common marginal benefit is a cap price.** At a least-cost allocation where every
quantity is positive and benefits are concave and differentiable, all marginal benefits are equal
to that of any emitter `i₀`, and at this price each emitter's private optimum is its allocation.
Proved here, like `marginalBenefit_eq_of_isLeastCost`. -/
theorem exists_price_of_isLeastCost [DecidableEq ι] {B B' : ι → ℝ → ℝ} {Q : ℝ} {q : ι → ℝ}
    (hq : IsLeastCost B Q q) (hpos : ∀ k, 0 < q k) (hB : ∀ k, ConcaveOn ℝ (Ici 0) (B k))
    (hd : ∀ k, HasDerivAt (B k) (B' k (q k)) (q k)) (i₀ : ι) :
    (∀ k, B' k (q k) = B' i₀ (q i₀)) ∧ ∀ k, IsPrivateOptimum (B k) (B' i₀ (q i₀)) (q k) := by
  have heq : ∀ k, B' k (q k) = B' i₀ (q i₀) := by
    intro k
    by_cases hk : k = i₀
    · rw [hk]
    · exact marginalBenefit_eq_of_isLeastCost hq hk (hpos k) (hpos i₀) (hd k) (hd i₀)
  refine ⟨heq, fun k ↦ ?_⟩
  rw [← heq k]
  exact isPrivateOptimum_of_concaveOn (hB k) (hpos k) (hd k)

/-! ### Prices against quantities (Weitzman, 1974)

Proved here: matheconlib's version is a worked example (`MathEconLibExamples`), stated with a
probability measure rather than finitely many weighted shocks. -/

namespace Weitzman

/-- Linear–quadratic primitives: marginal benefit `b₁ - b₂ q`, marginal cost `c₁ + θ + c₂ q`
under the cost shock `θ`. -/
structure Model where
  /-- Marginal benefit at zero output. -/
  b₁ : ℝ
  /-- Slope of the decreasing marginal benefit, `-B''`. -/
  b₂ : ℝ
  /-- Marginal cost at zero output and zero shock. -/
  c₁ : ℝ
  /-- Slope of the marginal cost, `C''`. -/
  c₂ : ℝ

namespace Model

variable (M : Model)

/-- Welfare of output `q` under the cost shock `θ`: benefit minus cost. -/
noncomputable def welfare (q θ : ℝ) : ℝ :=
  M.b₁ * q - M.b₂ / 2 * q ^ 2 - ((M.c₁ + θ) * q + M.c₂ / 2 * q ^ 2)

/-- Welfare of output `q` without shock. -/
noncomputable def certainWelfare (q : ℝ) : ℝ :=
  (M.b₁ - M.c₁) * q - (M.b₂ + M.c₂) / 2 * q ^ 2

/-- Output of firms facing the price `p` under the shock `θ`: marginal cost equals `p`. -/
noncomputable def supply (p θ : ℝ) : ℝ :=
  (p - M.c₁ - θ) / M.c₂

/-- The output where marginal benefit equals marginal cost without shock. -/
noncomputable def optimalQuantity : ℝ :=
  (M.b₁ - M.c₁) / (M.b₂ + M.c₂)

/-- The price at which firms supply `optimalQuantity` without shock. -/
noncomputable def optimalPrice : ℝ :=
  M.c₁ + M.c₂ * M.optimalQuantity

variable {M}

theorem certainWelfare_le (h : 0 < M.b₂ + M.c₂) (q : ℝ) :
    M.certainWelfare q ≤ M.certainWelfare M.optimalQuantity := by
  have hq : (M.b₂ + M.c₂) * M.optimalQuantity = M.b₁ - M.c₁ := mul_div_cancel₀ _ h.ne'
  have key : M.certainWelfare M.optimalQuantity - M.certainWelfare q =
      (M.b₂ + M.c₂) / 2 * (q - M.optimalQuantity) ^ 2 := by
    unfold certainWelfare
    linear_combination (q - M.optimalQuantity) * hq
  linarith [mul_nonneg (half_pos h).le (sq_nonneg (q - M.optimalQuantity))]

theorem welfare_eq (q θ : ℝ) : M.welfare q θ = M.certainWelfare q + (-q) * θ + 0 * θ ^ 2 := by
  unfold welfare certainWelfare
  ring

theorem welfare_supply (hc : M.c₂ ≠ 0) (p θ : ℝ) :
    M.welfare (M.supply p θ) θ = M.certainWelfare ((p - M.c₁) / M.c₂) +
      (M.b₂ * ((p - M.c₁) / M.c₂) - (M.b₁ - M.c₁)) / M.c₂ * θ +
      (M.c₂ - M.b₂) / (2 * M.c₂ ^ 2) * θ ^ 2 := by
  unfold welfare certainWelfare supply
  field_simp
  ring

theorem supply_optimalPrice_zero (hc : M.c₂ ≠ 0) :
    (M.optimalPrice - M.c₁) / M.c₂ = M.optimalQuantity := by
  rw [optimalPrice, add_sub_cancel_left, mul_div_cancel_left₀ _ hc]

variable {ι : Type*} [Fintype ι] (d : Weights ι) (θ : ι → ℝ)

/-- The mean of a quadratic in the shock. -/
theorem mean_quadratic (α β γ : ℝ) :
    d.mean (fun k ↦ α + β * θ k + γ * θ k ^ 2) =
      α + β * d.mean θ + γ * d.mean (fun k ↦ θ k ^ 2) := by
  unfold Weights.mean
  have h1 : ∑ k, d.w k * α = α := by rw [← Finset.sum_mul, d.sum_w, one_mul]
  have h2 : ∑ k, d.w k * (β * θ k) = β * ∑ k, d.w k * θ k := by
    rw [Finset.mul_sum]
    exact Finset.sum_congr rfl fun k _ ↦ by ring
  have h3 : ∑ k, d.w k * (γ * θ k ^ 2) = γ * ∑ k, d.w k * θ k ^ 2 := by
    rw [Finset.mul_sum]
    exact Finset.sum_congr rfl fun k _ ↦ by ring
  simp only [mul_add, Finset.sum_add_distrib, h1, h2, h3]

variable (M)

/-- Expected welfare of the quantity `q`, fixed before the shock is known. -/
noncomputable def quantityWelfare (q : ℝ) : ℝ :=
  d.mean fun k ↦ M.welfare q (θ k)

/-- Expected welfare of the price `p`: firms supply after seeing the shock. -/
noncomputable def priceWelfare (p : ℝ) : ℝ :=
  d.mean fun k ↦ M.welfare (M.supply p (θ k)) (θ k)

variable {M d θ}

/-- With a shock of mean zero, the expected welfare of a quantity is its certain welfare. -/
theorem quantityWelfare_eq (hθ : d.mean θ = 0) (q : ℝ) :
    M.quantityWelfare d θ q = M.certainWelfare q := by
  have h : (fun k ↦ M.welfare q (θ k)) =
      fun k ↦ M.certainWelfare q + (-q) * θ k + 0 * θ k ^ 2 :=
    funext fun k ↦ welfare_eq q (θ k)
  rw [quantityWelfare, h, mean_quadratic, hθ]
  ring

/-- With a shock of mean zero and variance `σ²`, the expected welfare of a price is the certain
welfare of the output it induces without shock, plus `σ² (c₂ - b₂) / (2 c₂²)`. -/
theorem priceWelfare_eq (hθ : d.mean θ = 0) (hc : M.c₂ ≠ 0) (p : ℝ) :
    M.priceWelfare d θ p = M.certainWelfare ((p - M.c₁) / M.c₂) +
      (M.c₂ - M.b₂) / (2 * M.c₂ ^ 2) * d.mean (fun k ↦ θ k ^ 2) := by
  have h : (fun k ↦ M.welfare (M.supply p (θ k)) (θ k)) =
      fun k ↦ M.certainWelfare ((p - M.c₁) / M.c₂) +
        (M.b₂ * ((p - M.c₁) / M.c₂) - (M.b₁ - M.c₁)) / M.c₂ * θ k +
        (M.c₂ - M.b₂) / (2 * M.c₂ ^ 2) * θ k ^ 2 :=
    funext fun k ↦ welfare_supply hc p (θ k)
  rw [priceWelfare, h, mean_quadratic, hθ]
  ring

/-- **The welfare gap.** The best price beats the best quantity by `σ² (c₂ - b₂) / (2 c₂²)`. -/
theorem expectedWelfare_gap_eq (hθ : d.mean θ = 0) (hc : M.c₂ ≠ 0) :
    M.priceWelfare d θ M.optimalPrice - M.quantityWelfare d θ M.optimalQuantity =
      d.mean (fun k ↦ θ k ^ 2) * (M.c₂ - M.b₂) / (2 * M.c₂ ^ 2) := by
  rw [priceWelfare_eq hθ hc, quantityWelfare_eq hθ, supply_optimalPrice_zero hc]
  ring

/-- `optimalQuantity` is the best quantity. -/
theorem quantityWelfare_le (hθ : d.mean θ = 0) (h : 0 < M.b₂ + M.c₂) (q : ℝ) :
    M.quantityWelfare d θ q ≤ M.quantityWelfare d θ M.optimalQuantity := by
  rw [quantityWelfare_eq hθ, quantityWelfare_eq hθ]
  exact certainWelfare_le h q

/-- `optimalPrice` is the best price. -/
theorem priceWelfare_le (hθ : d.mean θ = 0) (h : 0 < M.b₂ + M.c₂) (hc : M.c₂ ≠ 0) (p : ℝ) :
    M.priceWelfare d θ p ≤ M.priceWelfare d θ M.optimalPrice := by
  rw [priceWelfare_eq hθ hc, priceWelfare_eq hθ hc, supply_optimalPrice_zero hc]
  linarith [certainWelfare_le h ((p - M.c₁) / M.c₂)]

/-- **Weitzman (1974).** With increasing marginal cost (`0 < c₂`), a concave expected welfare
(`0 < b₂ + c₂`) and a shock of mean zero and positive variance, the best price beats every
quantity exactly when marginal cost is steeper than marginal benefit, `b₂ < c₂`. -/
theorem weitzman (hθ : d.mean θ = 0) (hc : 0 < M.c₂) (h : 0 < M.b₂ + M.c₂)
    (hσ : 0 < d.mean (fun k ↦ θ k ^ 2)) :
    (∀ q, M.quantityWelfare d θ q < M.priceWelfare d θ M.optimalPrice) ↔ M.b₂ < M.c₂ := by
  have key := expectedWelfare_gap_eq hθ hc.ne'
  have h2 : 0 < 2 * M.c₂ ^ 2 := by positivity
  constructor
  · intro hq
    have := hq M.optimalQuantity
    by_contra! hb
    have : d.mean (fun k ↦ θ k ^ 2) * (M.c₂ - M.b₂) / (2 * M.c₂ ^ 2) ≤ 0 :=
      div_nonpos_of_nonpos_of_nonneg (mul_nonpos_of_nonneg_of_nonpos hσ.le (by linarith)) h2.le
    linarith
  · intro hb q
    have : 0 < d.mean (fun k ↦ θ k ^ 2) * (M.c₂ - M.b₂) / (2 * M.c₂ ^ 2) :=
      div_pos (mul_pos hσ (by linarith)) h2
    linarith [quantityWelfare_le hθ h q]

end Model

end Weitzman

end Carbon.PriceCap
