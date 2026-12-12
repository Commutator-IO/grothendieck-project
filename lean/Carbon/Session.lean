module

public import Mathlib

/-!
# Sessions, context re-reading and the rebound effect

Three small models behind the arguments of the carbon article (`docs/carbon/article.tex`) on why
the context dominates, on the levers of sobriety, and on the rebound effect.

* **Session cost.** An agent works by turns; at turn `i` (counted from `0`) it re-reads from the
  cache the context accumulated so far, `c₀ + k i` tokens, for an initial context `c₀` and `k` new
  tokens per turn. Over `n` turns the cache reads are `reads c₀ k n = n c₀ + k n (n − 1)/2`
  (`reads_eq`): a linear term and a quadratic one. Splitting a session of `m r` turns into `m`
  sessions of `r` turns, each restarting from `c₀`, saves exactly `k r² m (m − 1)/2` reads
  (`reads_split_saving`), so it never reads more when `k ≥ 0` (`split_le`); the linear term is
  unchanged and the quadratic term is divided by at least `m` (`split_growth_le`,
  `split_le_linear_add_growth_div`).
* **One turn** (figure `fig:tour`): about 490 000 tokens read from the cache, 4 900 written to it
  and 680 produced, weighted 0.01, 0.25 and 1, cost 6 805 output-equivalent tokens, of which the
  cache reads make 72 %, the writes 18 % and the output 10 % (`turn_cost`).
* **Rebound** (Jevons): with a constant-elasticity demand `Q(p) = A p^(−ε)` and a price
  proportional to the energy `e` per unit of service, `p = κ e`, the total energy is
  `energy A κ ε e = e Q(κ e) = A κ^(−ε) e^(1−ε)` (`energy_eq`). An efficiency gain `e' < e` lowers
  it exactly when `ε < 1` (`energy_lt_iff`), raises it exactly when `ε > 1` (`energy_gt_iff`), and
  leaves it unchanged exactly when `ε = 1` (`energy_eq_iff`). This is a stylised model: one
  service, a demand of constant elasticity, a price that follows the energy.
-/

@[expose] public section

namespace Carbon.Session

open Finset

/-! ### Session cost -/

/-- Cache reads of a session of `n` turns: turn `i` re-reads the context accumulated so far,
`c₀ + k i` tokens, for an initial context `c₀` and `k` new tokens per turn. -/
def reads (c₀ k : ℚ) (n : ℕ) : ℚ :=
  ∑ i ∈ range n, (c₀ + k * (i : ℚ))

/-- **Total reads of a session.** `n` turns re-read `n c₀ + k n (n − 1)/2` tokens: a term linear in
the number of turns and a term quadratic in it. -/
theorem reads_eq (c₀ k : ℚ) (n : ℕ) :
    reads c₀ k n = n * c₀ + k * (n * (n - 1) / 2) := by
  induction n with
  | zero => simp [reads]
  | succ n ih =>
    simp only [reads] at ih ⊢
    rw [sum_range_succ, ih]
    push_cast
    ring

/-- The reads of a session are its linear term `n c₀` plus the reads of the same session started
from an empty context, its growth term. -/
theorem reads_eq_add (c₀ k : ℚ) (n : ℕ) : reads c₀ k n = n * c₀ + reads 0 k n := by
  rw [reads_eq, reads_eq]
  ring

/-- **The saving of splitting a session.** One session of `m r` turns re-reads exactly
`k r² m (m − 1)/2` tokens more than `m` sessions of `r` turns, each restarting from `c₀`. -/
theorem reads_split_saving (c₀ k : ℚ) (m r : ℕ) :
    reads c₀ k (m * r) - m * reads c₀ k r = k * r ^ 2 * (m * (m - 1) / 2) := by
  rw [reads_eq, reads_eq]
  push_cast
  ring

/-- `m (m − 1)/2 ≥ 0` for a natural number `m`. -/
theorem choose_two_nonneg (m : ℕ) : 0 ≤ (m : ℚ) * (m - 1) / 2 := by
  rcases Nat.eq_zero_or_pos m with rfl | hm
  · simp
  · have h1 : (1 : ℚ) ≤ m := by exact_mod_cast hm
    exact div_nonneg (mul_nonneg (Nat.cast_nonneg m) (sub_nonneg.mpr h1)) (by norm_num)

/-- **Splitting never reads more.** When the context grows (`k ≥ 0`), `m` sessions of `r` turns
re-read at most as much as one session of `m r` turns. -/
theorem split_le (c₀ : ℚ) {k : ℚ} (hk : 0 ≤ k) (m r : ℕ) :
    m * reads c₀ k r ≤ reads c₀ k (m * r) := by
  rw [← sub_nonneg, reads_split_saving]
  exact mul_nonneg (mul_nonneg hk (sq_nonneg _)) (choose_two_nonneg m)

/-- **The growth term is divided by `m`.** For `m ≥ 1` and `k ≥ 0`, the growth term of `m`
sessions of `r` turns is at most one `m`-th of that of one session of `m r` turns; the difference
is exactly `k r (m − 1)/2`. -/
theorem split_growth_le {k : ℚ} (hk : 0 ≤ k) {m : ℕ} (hm : 1 ≤ m) (r : ℕ) :
    m * reads 0 k r ≤ reads 0 k (m * r) / m := by
  have h1 : (1 : ℚ) ≤ m := by exact_mod_cast hm
  have hm0 : (m : ℚ) ≠ 0 := (zero_lt_one.trans_le h1).ne'
  have e1 : reads 0 k (m * r) = m * (k * r * (m * r - 1) / 2) := by
    rw [reads_eq]
    push_cast
    ring
  have key : reads 0 k (m * r) / m - m * reads 0 k r = k * r * (m - 1) / 2 := by
    rw [e1, mul_div_cancel_left₀ _ hm0, reads_eq]
    ring
  rw [← sub_nonneg, key]
  exact div_nonneg (mul_nonneg (mul_nonneg hk (Nat.cast_nonneg r)) (sub_nonneg.mpr h1))
    (by norm_num)

/-- **Splitting a session, as an exact inequality.** For `m ≥ 1` and `k ≥ 0`, `m` sessions of `r`
turns re-read at most the linear term `m r c₀` of one session of `m r` turns plus one `m`-th of
its growth term. -/
theorem split_le_linear_add_growth_div (c₀ : ℚ) {k : ℚ} (hk : 0 ≤ k) {m : ℕ} (hm : 1 ≤ m)
    (r : ℕ) : m * reads c₀ k r ≤ ((m * r : ℕ) : ℚ) * c₀ + reads 0 k (m * r) / m := by
  have h := split_growth_le hk hm r
  rw [reads_eq_add c₀ k r]
  push_cast
  linarith

/-! ### One turn of figure `fig:tour` -/

/-- Figure `fig:tour` and paragraph « Pourquoi le contexte domine »: a mean Opus turn reads about
490 000 tokens from the cache, writes about 4 900 to it and produces about 680. At the catalogue
weights (cache read 0.01, cache write 0.25, output 1) it costs 6 805 output-equivalent tokens, of
which the cache reads make `980/1361 ≈ 72 %`, the writes 18 % and the output 10 %. -/
theorem turn_cost :
    let cost : ℚ := 680 + 1 / 4 * 4900 + 1 / 100 * 490000
    cost = 6805 ∧ 1 / 100 * 490000 / cost = 980 / 1361 ∧
      (715 / 1000 ≤ 1 / 100 * 490000 / cost ∧ 1 / 100 * 490000 / cost < 725 / 1000) ∧
      (175 / 1000 ≤ 1 / 4 * 4900 / cost ∧ 1 / 4 * 4900 / cost < 185 / 1000) ∧
      (95 / 1000 ≤ 680 / cost ∧ 680 / cost < 105 / 1000) := by
  norm_num

/-! ### Rebound -/

/-- For `0 < a < b`, `a ^ p < b ^ p` exactly when `p > 0`. -/
theorem rpow_lt_rpow_iff_pos {a b p : ℝ} (ha : 0 < a) (hab : a < b) :
    a ^ p < b ^ p ↔ 0 < p := by
  rcases lt_trichotomy p 0 with hp | rfl | hp
  · have := Real.rpow_lt_rpow_of_neg ha hab hp
    constructor <;> intro h <;> linarith
  · simp
  · have := Real.rpow_lt_rpow ha.le hab hp
    constructor <;> intro h <;> linarith

/-- For `0 < a < b`, `b ^ p < a ^ p` exactly when `p < 0`. -/
theorem rpow_gt_rpow_iff_neg {a b p : ℝ} (ha : 0 < a) (hab : a < b) :
    b ^ p < a ^ p ↔ p < 0 := by
  rcases lt_trichotomy p 0 with hp | rfl | hp
  · have := Real.rpow_lt_rpow_of_neg ha hab hp
    constructor <;> intro h <;> linarith
  · simp
  · have := Real.rpow_lt_rpow ha.le hab hp
    constructor <;> intro h <;> linarith

/-- For `0 < a < b`, `a ^ p = b ^ p` exactly when `p = 0`. -/
theorem rpow_eq_rpow_iff_zero {a b p : ℝ} (ha : 0 < a) (hab : a < b) :
    a ^ p = b ^ p ↔ p = 0 := by
  rcases lt_trichotomy p 0 with hp | rfl | hp
  · have := Real.rpow_lt_rpow_of_neg ha hab hp
    constructor <;> intro h <;> linarith
  · simp
  · have := Real.rpow_lt_rpow ha.le hab hp
    constructor <;> intro h <;> linarith

/-- **Energy of a service, in a stylised constant-elasticity model.** A service needs `e` units of
energy per unit; its price is proportional to that energy, `p = κ e`; the demand has constant
elasticity `ε`, `Q(p) = A p^(−ε)`. The energy used is `e Q(κ e)`. -/
noncomputable def energy (A κ ε e : ℝ) : ℝ :=
  e * (A * (κ * e) ^ (-ε))

/-- The energy is `A κ^(−ε) e^(1−ε)`. -/
theorem energy_eq {A κ ε e : ℝ} (hκ : 0 < κ) (he : 0 < e) :
    energy A κ ε e = A * κ ^ (-ε) * e ^ (1 - ε) := by
  unfold energy
  rw [Real.mul_rpow hκ.le he.le, sub_eq_add_neg, Real.rpow_add he, Real.rpow_one]
  ring

/-- **Rebound, the favourable case.** An efficiency gain (`0 < e' < e`) lowers the energy used
exactly when demand is inelastic, `ε < 1`. -/
theorem energy_lt_iff {A κ ε e e' : ℝ} (hA : 0 < A) (hκ : 0 < κ) (he' : 0 < e') (hlt : e' < e) :
    energy A κ ε e' < energy A κ ε e ↔ ε < 1 := by
  have hC : 0 < A * κ ^ (-ε) := mul_pos hA (Real.rpow_pos_of_pos hκ _)
  rw [energy_eq hκ he', energy_eq hκ (he'.trans hlt), mul_lt_mul_iff_right₀ hC,
    rpow_lt_rpow_iff_pos he' hlt, sub_pos]

/-- **Rebound, the backfire (Jevons) case.** An efficiency gain (`0 < e' < e`) raises the energy
used exactly when demand is elastic, `ε > 1`. -/
theorem energy_gt_iff {A κ ε e e' : ℝ} (hA : 0 < A) (hκ : 0 < κ) (he' : 0 < e') (hlt : e' < e) :
    energy A κ ε e < energy A κ ε e' ↔ 1 < ε := by
  have hC : 0 < A * κ ^ (-ε) := mul_pos hA (Real.rpow_pos_of_pos hκ _)
  rw [energy_eq hκ he', energy_eq hκ (he'.trans hlt), mul_lt_mul_iff_right₀ hC,
    rpow_gt_rpow_iff_neg he' hlt, sub_neg]

/-- **Rebound, the borderline case.** An efficiency gain (`0 < e' < e`) leaves the energy used
unchanged exactly when the elasticity is `ε = 1`: the rebound takes back the whole gain. -/
theorem energy_eq_iff {A κ ε e e' : ℝ} (hA : 0 < A) (hκ : 0 < κ) (he' : 0 < e') (hlt : e' < e) :
    energy A κ ε e' = energy A κ ε e ↔ ε = 1 := by
  have hC : 0 < A * κ ^ (-ε) := mul_pos hA (Real.rpow_pos_of_pos hκ _)
  rw [energy_eq hκ he', energy_eq hκ (he'.trans hlt), mul_right_inj' hC.ne',
    rpow_eq_rpow_iff_zero he' hlt, sub_eq_zero, eq_comm]

end Carbon.Session
