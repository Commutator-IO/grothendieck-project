module

public import Mathlib

/-!
# Top shares from a median, a 90th percentile and a mean

A finite population `ι` carries weights `d.w i ≥ 0` summing to `1` (the share of traffic of each
kind of query, say) and a resource `x : ι → ℝ` (energy, water, emissions per query). A *partial
weight* of mass `p` is a vector `v` with `0 ≤ v ≤ d.w` and `∑ i, v i = p`: it keeps a fraction of
each kind, so it can split an atom at a cutoff. The *bottom mass* `d.bottomMass x p` is the least
`∑ i, v i * x i` over partial weights of mass `p`: the part of the total carried by the lowest `p`
of the weight. Divided by the mean it is the Lorenz curve `d.lorenz x p`, and `1 - d.lorenz x p`
is the share of the total held by the top `1 - p` of the weight.

From a median `m`, a 90th percentile `r` and a mean `μ > 0` alone:

* `Carbon.Weights.topDecile_ge_of_stats`: the top tenth holds at least
  `1 - (m / 2 + 2 r / 5) / μ` of the total;
* `Carbon.Weights.topHalf_ge_of_stats`: the top half holds at least `1 - (m / 2) / μ`;
* `Carbon.Weights.exists_topDecile_eq`: when `m ≤ r` and the top value
  `10 (μ - m / 2 - 2 r / 5)` is at least `r`, a distribution on three points (weights `1/2`,
  `2/5`, `1/10` at the values `m`, `r` and that top value) has these statistics and a top tenth
  holding exactly the bound, so no better bound follows from the three numbers.

The general steps: the bottom mass is attained (`exists_mem_partialWeights_bottomMass_eq`), a
quantile bounds it (`bottomMass_le_of_quantile`), the bound stacks over two levels
(`bottomMass_le_add`), and it is exact on a lower set of values (`bottomMass_mass_eq`).

This file restates, self-contained over a weight vector, the Lorenz-curve results of the
matheconlib pull request matheconlib/matheconlib#595 (`MathEconLib/Probability/FinDist/Lorenz.lean`
and its examples), keeping only what the carbon article needs.
-/

@[expose] public section

namespace Carbon

/-- A finite weighted population: nonnegative weights summing to `1`. -/
structure Weights (ι : Type*) [Fintype ι] where
  /-- The weight of each element. -/
  w : ι → ℝ
  nonneg : ∀ i, 0 ≤ w i
  sum_w : ∑ i, w i = 1

namespace Weights

variable {ι : Type*} [Fintype ι] (d : Weights ι) (f : ι → ℝ)

/-- The mean of `f`: `∑ i, d.w i * f i`. -/
noncomputable def mean : ℝ := ∑ i, d.w i * f i

/-- The weight of a set. -/
noncomputable def mass (s : Set ι) [DecidablePred (· ∈ s)] : ℝ :=
  ∑ i, if i ∈ s then d.w i else 0

/-- Partial weights of mass `p`: vectors `v` with `0 ≤ v i ≤ d.w i` and `∑ i, v i = p`. -/
def partialWeights (p : ℝ) : Set (ι → ℝ) :=
  {v | (∀ i, 0 ≤ v i) ∧ (∀ i, v i ≤ d.w i) ∧ ∑ i, v i = p}

/-- The bottom mass: the least `∑ i, v i * f i` over partial weights `v` of mass `p`. -/
noncomputable def bottomMass (p : ℝ) : ℝ :=
  ⨅ v : d.partialWeights p, ∑ i, (v : ι → ℝ) i * f i

/-- The Lorenz curve: the bottom mass at level `p` divided by the mean. -/
noncomputable def lorenz (p : ℝ) : ℝ :=
  d.bottomMass f p / d.mean f

variable {d f}

theorem mass_def (s : Set ι) [DecidablePred (· ∈ s)] :
    d.mass s = ∑ i, if i ∈ s then d.w i else 0 :=
  rfl

theorem mem_partialWeights {p : ℝ} {v : ι → ℝ} :
    v ∈ d.partialWeights p ↔ (∀ i, 0 ≤ v i) ∧ (∀ i, v i ≤ d.w i) ∧ ∑ i, v i = p :=
  Iff.rfl

variable (d f)

/-- A set has weight at most one. -/
theorem mass_le_one (s : Set ι) [DecidablePred (· ∈ s)] : d.mass s ≤ 1 := by
  rw [mass_def, ← d.sum_w]
  refine Finset.sum_le_sum fun i _ ↦ ?_
  split_ifs
  · exact le_rfl
  · exact d.nonneg i

/-- The weights of the elements of a finset contained in `s` add up to at most the weight of `s`. -/
theorem sum_le_mass (s : Set ι) [DecidablePred (· ∈ s)] (t : Finset ι) (ht : ∀ i ∈ t, i ∈ s) :
    ∑ i ∈ t, d.w i ≤ d.mass s := by
  rw [mass_def]
  calc ∑ i ∈ t, d.w i = ∑ i ∈ t, (if i ∈ s then d.w i else 0) :=
        Finset.sum_congr rfl fun i hi ↦ (ite_eq_left (ht i hi)).symm
    _ ≤ ∑ i, if i ∈ s then d.w i else 0 :=
        Finset.sum_le_sum_of_subset_of_nonneg (Finset.subset_univ t) fun i _ _ ↦ by
          split_ifs
          · exact d.nonneg i
          · exact le_rfl

private theorem continuous_sum_mul : Continuous fun v : ι → ℝ ↦ ∑ i, v i * f i :=
  continuous_finsetSum _ fun i _ ↦ (continuous_apply i).mul continuous_const

/-- The partial weights of a given mass form a compact set. -/
theorem isCompact_partialWeights (p : ℝ) : IsCompact (d.partialWeights p) := by
  have h : d.partialWeights p = Set.Icc 0 d.w ∩ {v | ∑ i, v i = p} := by
    ext v
    simp [partialWeights, Pi.le_def, and_assoc]
  rw [h]
  exact isCompact_Icc.inter_right
    (isClosed_eq (continuous_finsetSum _ fun i _ ↦ continuous_apply i) continuous_const)

/-- Scaling the weights by `p ∈ [0, 1]` gives a partial weight of mass `p`. -/
theorem mul_w_mem_partialWeights {p : ℝ} (hp : p ∈ Set.Icc (0 : ℝ) 1) :
    (fun i ↦ p * d.w i) ∈ d.partialWeights p := by
  refine ⟨fun i ↦ mul_nonneg hp.1 (d.nonneg i), fun i ↦ mul_le_of_le_one_left (d.nonneg i) hp.2,
    ?_⟩
  change ∑ i, p * d.w i = p
  rw [← Finset.mul_sum, d.sum_w, mul_one]

theorem partialWeights_nonempty {p : ℝ} (hp : p ∈ Set.Icc (0 : ℝ) 1) :
    (d.partialWeights p).Nonempty :=
  ⟨_, d.mul_w_mem_partialWeights hp⟩

theorem bddBelow_range_sum_mul (p : ℝ) :
    BddBelow (Set.range fun v : d.partialWeights p ↦ ∑ i, (v : ι → ℝ) i * f i) := by
  refine ((d.isCompact_partialWeights p).image (continuous_sum_mul f)).bddBelow.mono ?_
  rintro _ ⟨v, rfl⟩
  exact ⟨v, v.2, rfl⟩

/-- The bottom mass is at most the `f`-mass of any partial weight of the same mass. -/
theorem bottomMass_le {p : ℝ} {v : ι → ℝ} (hv : v ∈ d.partialWeights p) :
    d.bottomMass f p ≤ ∑ i, v i * f i := by
  unfold bottomMass
  exact ciInf_le (d.bddBelow_range_sum_mul f p) ⟨v, hv⟩

/-- **Attainment.** For `p ∈ [0, 1]` some partial weight of mass `p` carries exactly the bottom
mass. -/
theorem exists_mem_partialWeights_bottomMass_eq {p : ℝ} (hp : p ∈ Set.Icc (0 : ℝ) 1) :
    ∃ v ∈ d.partialWeights p, d.bottomMass f p = ∑ i, v i * f i := by
  obtain ⟨v, hv, hmin⟩ := (d.isCompact_partialWeights p).exists_isMinOn
    (d.partialWeights_nonempty hp) (continuous_sum_mul f).continuousOn
  refine ⟨v, hv, le_antisymm (d.bottomMass_le f hv) ?_⟩
  have : Nonempty (d.partialWeights p) := ⟨⟨v, hv⟩⟩
  unfold bottomMass
  exact le_ciInf fun u ↦ isMinOn_iff.1 hmin u u.2

/-- The bottom `0` of the weight carries nothing. -/
@[simp] theorem bottomMass_zero : d.bottomMass f 0 = 0 := by
  obtain ⟨v, ⟨hv0, -, hvs⟩, hB⟩ :=
    d.exists_mem_partialWeights_bottomMass_eq f ⟨le_rfl, zero_le_one⟩
  have hv : ∀ i, v i = 0 := fun i ↦
    (Finset.sum_eq_zero_iff_of_nonneg fun j _ ↦ hv0 j).1 hvs i (Finset.mem_univ i)
  simp [hB, hv]

/-- **Stacked quantile bound.** If at least `p₂` of the weight has `f ≤ q₂`, raising the level
from `p₁` to `p₂` adds at most `(p₂ - p₁) * q₂` to the bottom mass. -/
theorem bottomMass_le_add {p₁ p₂ q₂ : ℝ} (hp₁ : 0 ≤ p₁) (h₁₂ : p₁ ≤ p₂)
    (hq : p₂ ≤ d.mass {i | f i ≤ q₂}) :
    d.bottomMass f p₂ ≤ d.bottomMass f p₁ + (p₂ - p₁) * q₂ := by
  have hP1 := d.mass_le_one {i | f i ≤ q₂}
  obtain ⟨u, ⟨hu0, hud, hus⟩, hBu⟩ :=
    d.exists_mem_partialWeights_bottomMass_eq f ⟨hp₁, by linarith⟩
  -- The weight left unused by `u` among the elements with `f ≤ q₂`.
  obtain ⟨g, hg⟩ : ∃ g : ι → ℝ,
      g = fun i ↦ if i ∈ ({i | f i ≤ q₂} : Set ι) then d.w i - u i else 0 := ⟨_, rfl⟩
  have hg0 : ∀ i, 0 ≤ g i := fun i ↦ by
    simp only [hg]
    split_ifs
    · exact sub_nonneg.2 (hud i)
    · exact le_rfl
  have hgd : ∀ i, g i ≤ d.w i - u i := fun i ↦ by
    simp only [hg]
    split_ifs
    · exact le_rfl
    · exact sub_nonneg.2 (hud i)
  have hgf : ∀ i, g i * f i ≤ g i * q₂ := fun i ↦ by
    simp only [hg]
    split_ifs with h
    · exact mul_le_mul_of_nonneg_left h (sub_nonneg.2 (hud i))
    · simp
  obtain ⟨R, hR⟩ : ∃ R, R = ∑ i, g i := ⟨_, rfl⟩
  have hRge : p₂ - p₁ ≤ R := by
    have h1 : R = d.mass {i | f i ≤ q₂} -
        ∑ i, (if i ∈ ({i | f i ≤ q₂} : Set ι) then u i else 0) := by
      rw [hR, mass_def, ← Finset.sum_sub_distrib]
      refine Finset.sum_congr rfl fun i _ ↦ ?_
      simp only [hg]
      split_ifs
      · rfl
      · simp
    have h2 : ∑ i, (if i ∈ ({i | f i ≤ q₂} : Set ι) then u i else 0) ≤ ∑ i, u i :=
      Finset.sum_le_sum fun i _ ↦ by
        split_ifs
        · exact le_rfl
        · exact hu0 i
    linarith
  have hRnn : 0 ≤ R := by
    rw [hR]
    exact Finset.sum_nonneg fun i _ ↦ hg0 i
  rcases hRnn.eq_or_lt with hR0 | hRpos
  · have h : p₂ = p₁ := le_antisymm (by linarith) h₁₂
    rw [h]
    simp
  · obtain ⟨c, hc⟩ : ∃ c, c = (p₂ - p₁) / R := ⟨_, rfl⟩
    have hc0 : 0 ≤ c := by
      rw [hc]
      exact div_nonneg (by linarith) hRpos.le
    have hcR : c * R = p₂ - p₁ := by rw [hc]; exact div_mul_cancel₀ _ hRpos.ne'
    have hv : (fun i ↦ u i + c * g i) ∈ d.partialWeights p₂ := by
      refine ⟨fun i ↦ add_nonneg (hu0 i) (mul_nonneg hc0 (hg0 i)), fun i ↦ ?_, ?_⟩
      · change u i + c * g i ≤ d.w i
        have hc1 : c ≤ 1 := by
          rw [hc]
          exact (div_le_one hRpos).2 hRge
        have := mul_le_of_le_one_left (hg0 i) hc1
        linarith [hgd i]
      · change ∑ i, (u i + c * g i) = p₂
        rw [Finset.sum_add_distrib, ← Finset.mul_sum, ← hR, hus, hcR]
        ring
    have hgsum : ∑ i, g i * f i ≤ R * q₂ := by
      rw [hR, Finset.sum_mul]
      exact Finset.sum_le_sum fun i _ ↦ hgf i
    have hvsum : ∑ i, (u i + c * g i) * f i = ∑ i, u i * f i + c * ∑ i, g i * f i := by
      rw [Finset.mul_sum, ← Finset.sum_add_distrib]
      exact Finset.sum_congr rfl fun i _ ↦ by ring
    have hcg := mul_le_mul_of_nonneg_left hgsum hc0
    have hcq : c * (R * q₂) = (p₂ - p₁) * q₂ := by rw [← hcR]; ring
    calc d.bottomMass f p₂ ≤ ∑ i, (u i + c * g i) * f i := d.bottomMass_le f hv
      _ ≤ d.bottomMass f p₁ + (p₂ - p₁) * q₂ := by
          rw [hvsum, hBu]
          linarith

/-- **Quantile bound.** If at least `p` of the weight has `f ≤ q`, the bottom `p` of the weight
carries at most `p * q`. -/
theorem bottomMass_le_of_quantile {p q : ℝ} (hp : 0 ≤ p) (hq : p ≤ d.mass {i | f i ≤ q}) :
    d.bottomMass f p ≤ p * q := by
  simpa using d.bottomMass_le_add f le_rfl hp hq

/-- **Exactness on a lower set.** If `f ≤ t` on `s` and `t ≤ f` off `s`, the bottom
`d.mass s` of the weight is exactly `s`: its bottom mass is `∑ i ∈ s, d.w i * f i`. -/
theorem bottomMass_mass_eq {s : Set ι} [DecidablePred (· ∈ s)] {t : ℝ}
    (hs : ∀ i ∈ s, f i ≤ t) (hsc : ∀ i ∉ s, t ≤ f i) :
    d.bottomMass f (d.mass s) = ∑ i, if i ∈ s then d.w i * f i else 0 := by
  obtain ⟨w₀, hw₀def⟩ : ∃ w₀ : ι → ℝ, w₀ = fun i ↦ if i ∈ s then d.w i else 0 := ⟨_, rfl⟩
  have hw₀ : w₀ ∈ d.partialWeights (d.mass s) := by
    refine ⟨fun i ↦ ?_, fun i ↦ ?_, ?_⟩
    · simp only [hw₀def]
      split_ifs
      · exact d.nonneg i
      · exact le_rfl
    · simp only [hw₀def]
      split_ifs
      · exact le_rfl
      · exact d.nonneg i
    · simp only [hw₀def]
      rw [mass_def]
  have hval : ∑ i, w₀ i * f i = ∑ i, if i ∈ s then d.w i * f i else 0 := by
    simp only [hw₀def]
    refine Finset.sum_congr rfl fun i _ ↦ ?_
    split_ifs
    · rfl
    · simp
  have : Nonempty (d.partialWeights (d.mass s)) := ⟨⟨w₀, hw₀⟩⟩
  refine le_antisymm ((d.bottomMass_le f hw₀).trans hval.le) (le_ciInf fun v ↦ ?_)
  obtain ⟨hv0, hvd, hvs⟩ := mem_partialWeights.1 v.2
  have key : ∀ i, (if i ∈ s then d.w i * f i else 0) + t * (v : ι → ℝ) i ≤
      (v : ι → ℝ) i * f i + t * (if i ∈ s then d.w i else 0) := by
    intro i
    split_ifs with h
    · have hvi : (v : ι → ℝ) i ≤ d.w i := hvd i
      have := mul_le_mul_of_nonneg_left (hs i h) (sub_nonneg.2 hvi)
      nlinarith
    · have := mul_le_mul_of_nonneg_left (hsc i h) (hv0 i)
      nlinarith
  have h1 : ∑ i, t * (v : ι → ℝ) i = t * d.mass s := by rw [← Finset.mul_sum, hvs]
  have h2 : ∑ i, t * (if i ∈ s then d.w i else 0) = t * d.mass s := by
    rw [← Finset.mul_sum, mass_def]
  have h3 := Finset.sum_le_sum fun i (_ : i ∈ Finset.univ) ↦ key i
  rw [Finset.sum_add_distrib, Finset.sum_add_distrib, h1, h2] at h3
  linarith

/-! ### Bounds from a median, a 90th percentile and a mean -/

/-- **Top decile from three statistics.** If half of the weight has `x ≤ m`, nine tenths has
`x ≤ r`, and the mean is `μ > 0`, the top tenth holds at least `1 - (m / 2 + 2 r / 5) / μ` of the
total. -/
theorem topDecile_ge_of_stats (x : ι → ℝ) {m r μ : ℝ} (hμ : 0 < μ)
    (hmedian : 1 / 2 ≤ d.mass {i | x i ≤ m}) (hp90 : 9 / 10 ≤ d.mass {i | x i ≤ r})
    (hmean : d.mean x = μ) :
    1 - (m / 2 + 2 * r / 5) / μ ≤ 1 - d.lorenz x (9 / 10) := by
  have h₁ : d.bottomMass x (1 / 2) ≤ 1 / 2 * m :=
    d.bottomMass_le_of_quantile x (by norm_num) hmedian
  have h₂ : d.bottomMass x (9 / 10) ≤ d.bottomMass x (1 / 2) + (9 / 10 - 1 / 2) * r :=
    d.bottomMass_le_add x (by norm_num) (by norm_num) hp90
  have h₃ : d.lorenz x (9 / 10) ≤ (m / 2 + 2 * r / 5) / μ := by
    rw [lorenz, hmean]
    exact div_le_div_of_nonneg_right (by linarith) hμ.le
  linarith

/-- **Top half from two statistics.** If half of the weight has `x ≤ m` and the mean is `μ > 0`,
the top half holds at least `1 - (m / 2) / μ` of the total. -/
theorem topHalf_ge_of_stats (x : ι → ℝ) {m μ : ℝ} (hμ : 0 < μ)
    (hmedian : 1 / 2 ≤ d.mass {i | x i ≤ m}) (hmean : d.mean x = μ) :
    1 - (m / 2) / μ ≤ 1 - d.lorenz x (1 / 2) := by
  have h₁ : d.bottomMass x (1 / 2) ≤ 1 / 2 * m :=
    d.bottomMass_le_of_quantile x (by norm_num) hmedian
  have h₂ : d.lorenz x (1 / 2) ≤ (m / 2) / μ := by
    rw [lorenz, hmean]
    exact div_le_div_of_nonneg_right (by linarith) hμ.le
  linarith

end Weights

/-! ### Sharpness: the three-point distribution -/

/-- The weights `1/2`, `2/5`, `1/10` on three points. -/
noncomputable def threePoint : Weights (Fin 3) where
  w := ![1 / 2, 2 / 5, 1 / 10]
  nonneg i := by fin_cases i <;> norm_num
  sum_w := by rw [Fin.sum_univ_three]; norm_num

namespace Weights

/-- **Sharpness of the top-decile bound.** If `m ≤ r` and the top value
`10 (μ - (m / 2 + 2 r / 5))` is at least `r`, the three-point distribution with values `m`, `r`
and that top value has half its weight at `x ≤ m`, nine tenths at `x ≤ r`, mean `μ`, and a top
tenth holding exactly `1 - (m / 2 + 2 r / 5) / μ`. -/
theorem exists_topDecile_eq {m r μ : ℝ} (hmr : m ≤ r)
    (hr : r ≤ 10 * (μ - (m / 2 + 2 * r / 5))) :
    ∃ (d : Weights (Fin 3)) (x : Fin 3 → ℝ), d.mean x = μ ∧
      1 / 2 ≤ d.mass {i | x i ≤ m} ∧ 9 / 10 ≤ d.mass {i | x i ≤ r} ∧
      1 - d.lorenz x (9 / 10) = 1 - (m / 2 + 2 * r / 5) / μ := by
  set c := 10 * (μ - (m / 2 + 2 * r / 5)) with hc
  let x : Fin 3 → ℝ := ![m, r, c]
  have hw : threePoint.w = ![1 / 2, 2 / 5, 1 / 10] := rfl
  have hmean : threePoint.mean x = μ := by
    rw [mean, Fin.sum_univ_three, hw]
    simp only [x, Matrix.cons_val_zero, Matrix.cons_val_one, Matrix.cons_val_two,
      Matrix.head_cons, Matrix.tail_cons]
    rw [hc]
    ring
  have hmed : 1 / 2 ≤ threePoint.mass {i | x i ≤ m} := by
    have := threePoint.sum_le_mass {i | x i ≤ m} {0} (by
      intro i hi
      rw [Finset.mem_singleton] at hi
      subst hi
      show x 0 ≤ m
      simp [x])
    simpa [hw] using this
  have hp90set : ∀ i ∈ ({0, 1} : Finset (Fin 3)), i ∈ {i | x i ≤ r} := by
    intro i hi
    rcases Finset.mem_insert.1 hi with h | h
    · subst h
      show x 0 ≤ r
      simpa [x] using hmr
    · rw [Finset.mem_singleton] at h
      subst h
      show x 1 ≤ r
      simp [x]
  have hp90 : 9 / 10 ≤ threePoint.mass {i | x i ≤ r} := by
    have := threePoint.sum_le_mass {i | x i ≤ r} {0, 1} hp90set
    rw [Finset.sum_pair (by decide), hw] at this
    norm_num at this
    linarith
  -- The bottom nine tenths are the first two points.
  have hs : ∀ i ∈ ({i | i ≠ 2} : Set (Fin 3)), x i ≤ c := by
    intro i hi
    fin_cases i
    · show m ≤ c
      linarith
    · show r ≤ c
      linarith
    · exact absurd rfl hi
  have hsc : ∀ i ∉ ({i | i ≠ 2} : Set (Fin 3)), c ≤ x i := by
    intro i hi
    have : i = 2 := not_not.1 hi
    subst this
    show c ≤ c
    exact le_rfl
  have hB := threePoint.bottomMass_mass_eq x hs hsc
  have hM : threePoint.mass {i | i ≠ 2} = 9 / 10 := by
    rw [mass_def, Fin.sum_univ_three, hw]
    simp
    norm_num
  have hS : (∑ i, if i ∈ ({i | i ≠ 2} : Set (Fin 3)) then threePoint.w i * x i else 0) =
      m / 2 + 2 * r / 5 := by
    rw [Fin.sum_univ_three, hw]
    simp [x]
    ring
  rw [hM, hS] at hB
  refine ⟨threePoint, x, hmean, hmed, hp90, ?_⟩
  rw [lorenz, hB, hmean]

end Weights

end Carbon
