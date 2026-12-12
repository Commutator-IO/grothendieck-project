module

public import Mathlib

/-!
# The social break-even of a project

A project saves `h` researcher-hours, each worth `v > 0`, and emits `E` (tonnes of CO2e, say),
each unit valued at the social cost of carbon `s`. As in Pigou's accounting
(`Carbon.PriceCap.pigou_linear`, a linear damage), its net social value is the benefit minus the
damage, `netWelfare v h s E = v h - s E`.

* `netWelfare_pos_iff`: the project has positive social value exactly when the hours saved exceed
  the threshold `threshold s E v = s E / v`; `netWelfare_nonneg_iff` and `netWelfare_neg_iff` are
  the weak and the reverse forms.
* `threshold_monotone_scc`, `threshold_monotone_emissions`: the threshold grows with the social
  cost of carbon (for `E ≥ 0`) and with the emissions (for `s ≥ 0`);
  `threshold_antitoneOn_hourValue`: it falls as the hour is worth more (for `s E ≥ 0`).

The parameters are not measured here: the statements say what follows from any values of them.
-/

@[expose] public section

namespace Carbon.BreakEven

open Set

/-- Net social value: the value `v h` of the researcher-hours saved minus the damage `s E` of the
emissions, valued at the social cost of carbon `s`. -/
def netWelfare (v h s E : ℝ) : ℝ :=
  v * h - s * E

/-- The break-even number of researcher-hours: `s E / v`. -/
noncomputable def threshold (s E v : ℝ) : ℝ :=
  s * E / v

variable {v h s E : ℝ}

/-- **Break-even.** For `v > 0`, the project has positive social value exactly when the
researcher-hours saved exceed `s E / v`. -/
theorem netWelfare_pos_iff (hv : 0 < v) : 0 < netWelfare v h s E ↔ threshold s E v < h := by
  unfold netWelfare threshold
  rw [sub_pos, div_lt_iff₀ hv, mul_comm h v]

/-- The weak form: nonnegative social value exactly when the hours saved reach the threshold. -/
theorem netWelfare_nonneg_iff (hv : 0 < v) : 0 ≤ netWelfare v h s E ↔ threshold s E v ≤ h := by
  unfold netWelfare threshold
  rw [sub_nonneg, div_le_iff₀ hv, mul_comm h v]

/-- The reverse form: negative social value exactly when the hours saved fall short. -/
theorem netWelfare_neg_iff (hv : 0 < v) : netWelfare v h s E < 0 ↔ h < threshold s E v := by
  unfold netWelfare threshold
  rw [sub_neg, lt_div_iff₀ hv, mul_comm h v]

/-- The threshold grows with the social cost of carbon, for nonnegative emissions. -/
theorem threshold_monotone_scc (hE : 0 ≤ E) (hv : 0 < v) : Monotone fun s ↦ threshold s E v :=
  fun _ _ hss ↦ div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_right hss hE) hv.le

/-- The threshold grows with the emissions, for a nonnegative social cost of carbon. -/
theorem threshold_monotone_emissions (hs : 0 ≤ s) (hv : 0 < v) :
    Monotone fun E ↦ threshold s E v :=
  fun _ _ hEE ↦ div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left hEE hs) hv.le

/-- The threshold falls as a researcher-hour is worth more, when the damage `s E` is
nonnegative. -/
theorem threshold_antitoneOn_hourValue (hsE : 0 ≤ s * E) :
    AntitoneOn (fun v ↦ threshold s E v) (Ioi 0) :=
  fun _ hv _ _ hvv ↦ div_le_div_of_nonneg_left hsE hv hvv

end Carbon.BreakEven
