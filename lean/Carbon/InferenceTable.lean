module

public import Carbon.TopShare

/-!
# Top shares in Table 1 of OpenAI's « Inference Water and Energy Use »

For each resource used per query, Table 1 of the report gives three numbers: the median, the 90th
percentile and the mean, over queries weighted to match traffic. With `Carbon.TopShare` these
numbers alone bound the share of the total used by the top tenth of queries, and the bound is
sharp: a three-point distribution with the same three statistics attains it exactly.

| Row | median | p90 | mean | top tenth holds at least | attained value |
|---|---|---|---|---|---|
| energy | 0.33 Wh | 2.7 Wh | 2.9 Wh | 57 % | 331/580 ≈ 57.07 % |
| direct (onsite) water | 0.002 mL | 1.0 mL | 0.97 mL | 58.6 % | 569/970 ≈ 58.66 % |
| indirect water (U.S.) | 0.91 mL | 11 mL | 11 mL | 55.8 % | 1229/2200 ≈ 55.86 % |
| indirect water excl. hydropower (U.S.) | 0.55 mL | 4.9 mL | 5.7 mL | 60.7 % | 231/380 ≈ 60.79 % |
| emissions (U.S.) | 0.15 g CO2e | 1.5 g | 1.5 g | 55 % | 11/20 = 55 % |

The top half of queries uses at least 94 % of the energy (`energy_topHalf_share_ge`). For each row,
`*_topDecile_share_ge` is the bound and `*_topDecile_sharp` its attainment. The decimals of the
report are written as fractions. The report says that heavy users skew the means but gives no
share.

The statements follow the examples of matheconlib/matheconlib#595
(`MathEconLibExamples/Probability/Lorenz.lean`).

## Reference

OpenAI, *Inference Water and Energy Use*, December 2026, Table 1.
<https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf>
-/

@[expose] public section

namespace Carbon.InferenceTable

open Weights

variable {ι : Type*} [Fintype ι]

/-! ### Energy -/

/-- **Energy, top decile.** With median `0.33` Wh, 90th percentile `2.7` Wh and mean `2.9` Wh,
the top 10 % of queries use at least 57 % of the energy. -/
theorem energy_topDecile_share_ge (d : Weights ι) (energy : ι → ℝ)
    (hmedian : 1 / 2 ≤ d.mass {i | energy i ≤ 33 / 100})
    (hp90 : 9 / 10 ≤ d.mass {i | energy i ≤ 27 / 10})
    (hmean : d.mean energy = 29 / 10) :
    57 / 100 ≤ 1 - d.lorenz energy (9 / 10) := by
  refine le_trans ?_ (d.topDecile_ge_of_stats energy (by norm_num) hmedian hp90 hmean)
  norm_num

/-- **Energy, top half.** With median `0.33` Wh and mean `2.9` Wh, the top half of queries use at
least 94 % of the energy. -/
theorem energy_topHalf_share_ge (d : Weights ι) (energy : ι → ℝ)
    (hmedian : 1 / 2 ≤ d.mass {i | energy i ≤ 33 / 100})
    (hmean : d.mean energy = 29 / 10) :
    47 / 50 ≤ 1 - d.lorenz energy (1 / 2) := by
  refine le_trans ?_ (d.topHalf_ge_of_stats energy (by norm_num) hmedian hmean)
  norm_num

/-- **Energy, sharpness.** Some distribution with the reported energy statistics has a top decile
using exactly `331/580 ≈ 57.07 %` of the energy. -/
theorem energy_topDecile_sharp :
    ∃ (d : Weights (Fin 3)) (x : Fin 3 → ℝ), d.mean x = 29 / 10 ∧
      1 / 2 ≤ d.mass {i | x i ≤ 33 / 100} ∧ 9 / 10 ≤ d.mass {i | x i ≤ 27 / 10} ∧
      1 - d.lorenz x (9 / 10) = 331 / 580 := by
  obtain ⟨d, x, h₁, h₂, h₃, h₄⟩ :=
    exists_topDecile_eq (m := 33 / 100) (r := 27 / 10) (μ := 29 / 10) (by norm_num) (by norm_num)
  exact ⟨d, x, h₁, h₂, h₃, h₄.trans (by norm_num)⟩

/-! ### Direct (onsite) water -/

/-- **Direct water, top decile.** With median `0.002` mL, 90th percentile `1.0` mL and mean
`0.97` mL, the top 10 % of queries use at least 58.6 % of the onsite water. -/
theorem directWater_topDecile_share_ge (d : Weights ι) (water : ι → ℝ)
    (hmedian : 1 / 2 ≤ d.mass {i | water i ≤ 1 / 500})
    (hp90 : 9 / 10 ≤ d.mass {i | water i ≤ 1})
    (hmean : d.mean water = 97 / 100) :
    293 / 500 ≤ 1 - d.lorenz water (9 / 10) := by
  refine le_trans ?_ (d.topDecile_ge_of_stats water (by norm_num) hmedian hp90 hmean)
  norm_num

/-- **Direct water, sharpness.** A top decile using exactly `569/970 ≈ 58.66 %`. -/
theorem directWater_topDecile_sharp :
    ∃ (d : Weights (Fin 3)) (x : Fin 3 → ℝ), d.mean x = 97 / 100 ∧
      1 / 2 ≤ d.mass {i | x i ≤ 1 / 500} ∧ 9 / 10 ≤ d.mass {i | x i ≤ 1} ∧
      1 - d.lorenz x (9 / 10) = 569 / 970 := by
  obtain ⟨d, x, h₁, h₂, h₃, h₄⟩ :=
    exists_topDecile_eq (m := 1 / 500) (r := 1) (μ := 97 / 100) (by norm_num) (by norm_num)
  exact ⟨d, x, h₁, h₂, h₃, h₄.trans (by norm_num)⟩

/-! ### Indirect water (U.S. only) -/

/-- **Indirect water, top decile.** With median `0.91` mL, 90th percentile `11` mL and mean
`11` mL, the top 10 % of queries use at least 55.8 % of the indirect water. -/
theorem indirectWater_topDecile_share_ge (d : Weights ι) (water : ι → ℝ)
    (hmedian : 1 / 2 ≤ d.mass {i | water i ≤ 91 / 100})
    (hp90 : 9 / 10 ≤ d.mass {i | water i ≤ 11})
    (hmean : d.mean water = 11) :
    279 / 500 ≤ 1 - d.lorenz water (9 / 10) := by
  refine le_trans ?_ (d.topDecile_ge_of_stats water (by norm_num) hmedian hp90 hmean)
  norm_num

/-- **Indirect water, sharpness.** A top decile using exactly `1229/2200 ≈ 55.86 %`. -/
theorem indirectWater_topDecile_sharp :
    ∃ (d : Weights (Fin 3)) (x : Fin 3 → ℝ), d.mean x = 11 ∧
      1 / 2 ≤ d.mass {i | x i ≤ 91 / 100} ∧ 9 / 10 ≤ d.mass {i | x i ≤ 11} ∧
      1 - d.lorenz x (9 / 10) = 1229 / 2200 := by
  obtain ⟨d, x, h₁, h₂, h₃, h₄⟩ :=
    exists_topDecile_eq (m := 91 / 100) (r := 11) (μ := 11) (by norm_num) (by norm_num)
  exact ⟨d, x, h₁, h₂, h₃, h₄.trans (by norm_num)⟩

/-! ### Indirect water excluding hydropower (U.S. only) -/

/-- **Indirect water excluding hydropower, top decile.** With median `0.55` mL, 90th percentile
`4.9` mL and mean `5.7` mL, the top 10 % of queries use at least 60.7 % of this water. -/
theorem indirectWaterExHydro_topDecile_share_ge (d : Weights ι) (water : ι → ℝ)
    (hmedian : 1 / 2 ≤ d.mass {i | water i ≤ 55 / 100})
    (hp90 : 9 / 10 ≤ d.mass {i | water i ≤ 49 / 10})
    (hmean : d.mean water = 57 / 10) :
    607 / 1000 ≤ 1 - d.lorenz water (9 / 10) := by
  refine le_trans ?_ (d.topDecile_ge_of_stats water (by norm_num) hmedian hp90 hmean)
  norm_num

/-- **Indirect water excluding hydropower, sharpness.** A top decile using exactly
`231/380 ≈ 60.79 %`. -/
theorem indirectWaterExHydro_topDecile_sharp :
    ∃ (d : Weights (Fin 3)) (x : Fin 3 → ℝ), d.mean x = 57 / 10 ∧
      1 / 2 ≤ d.mass {i | x i ≤ 55 / 100} ∧ 9 / 10 ≤ d.mass {i | x i ≤ 49 / 10} ∧
      1 - d.lorenz x (9 / 10) = 231 / 380 := by
  obtain ⟨d, x, h₁, h₂, h₃, h₄⟩ :=
    exists_topDecile_eq (m := 55 / 100) (r := 49 / 10) (μ := 57 / 10) (by norm_num) (by norm_num)
  exact ⟨d, x, h₁, h₂, h₃, h₄.trans (by norm_num)⟩

/-! ### Emissions (U.S. only) -/

/-- **Emissions, top decile.** With median `0.15` g CO2e, 90th percentile `1.5` g and mean
`1.5` g, the top 10 % of queries account for at least 55 % of the emissions. -/
theorem emissions_topDecile_share_ge (d : Weights ι) (co2 : ι → ℝ)
    (hmedian : 1 / 2 ≤ d.mass {i | co2 i ≤ 15 / 100})
    (hp90 : 9 / 10 ≤ d.mass {i | co2 i ≤ 3 / 2})
    (hmean : d.mean co2 = 3 / 2) :
    11 / 20 ≤ 1 - d.lorenz co2 (9 / 10) := by
  refine le_trans ?_ (d.topDecile_ge_of_stats co2 (by norm_num) hmedian hp90 hmean)
  norm_num

/-- **Emissions, sharpness.** A top decile accounting for exactly `11/20 = 55 %`. -/
theorem emissions_topDecile_sharp :
    ∃ (d : Weights (Fin 3)) (x : Fin 3 → ℝ), d.mean x = 3 / 2 ∧
      1 / 2 ≤ d.mass {i | x i ≤ 15 / 100} ∧ 9 / 10 ≤ d.mass {i | x i ≤ 3 / 2} ∧
      1 - d.lorenz x (9 / 10) = 11 / 20 := by
  obtain ⟨d, x, h₁, h₂, h₃, h₄⟩ :=
    exists_topDecile_eq (m := 15 / 100) (r := 3 / 2) (μ := 3 / 2) (by norm_num) (by norm_num)
  exact ⟨d, x, h₁, h₂, h₃, h₄.trans (by norm_num)⟩

end Carbon.InferenceTable
