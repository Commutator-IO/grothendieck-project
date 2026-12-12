module

public import Carbon.BreakEven

/-!
# The arithmetic of the carbon estimate

A machine check of the numbers of the carbon article (`docs/carbon/article.tex`), from the inputs of
`computations/carbon/headline.txt` and `computations/carbon/activity.txt` (the outputs of
`headline.py` and `activity.py`). Everything is exact rational arithmetic: the inputs are the
decimals those files print, written as fractions, and each theorem says that a figure the article
prints is the rounding of what follows from them.

Units: tokens in millions of output-equivalent tokens (M); energy per token in mWh, so that
`M tokens × mWh = kWh`; carbon intensity in kg CO2e per kWh; carbon in kg unless the name says `t`.

* **Brackets.** A `Bracket` is a low, a central and a high value; `Bracket.Ordered` says
  `0 ≤ low ≤ central ≤ high`. Products and sums of ordered brackets are ordered
  (`Bracket.Ordered.mul`, `Bracket.Ordered.add`), so the ordering of every range of the article is
  proved from that of its factors (`projectKg_ordered`, …), not only evaluated.
* **Headline** (« Méthode », « Résultats », table `tab:resultats`): tokens 167 / 195 / 414 M,
  83 – 2 100 kWh and 17 – 830 kg over the measured window (390 kWh, 117 kg at the centre),
  100 – 5 200 kWh and 20 – 2 100 kg for the whole project (590 kWh, 180 kg), total ≈ 610 kWh and
  ≈ 180 kg; the catalogue weighting of table `tab:jetons`, the totals, bars and shares of figure
  `fig:jetons`, the per-call means of figure `fig:tour`, the extrapolation factors.
* **Derived figures**: continuous integration (18 – 25 W, 1.0 – 4.2 kg, 2.0 at the centre), the
  Mistral cross-check (0.56 – 1.0 t, 0.83 – 1.5 t, five to nine times), the share of a
  researcher-year (≈ 5 %), the year at the measured pace, the grams per page and per theorem, the
  sensitivity to 0.52 kg/kWh, water, active tokens.
* **Break-even** (« Un seuil de rentabilité sociale »): Quinet's value interpolated to 2026
  (≈ 185 €/t), the damage ≈ 33 € (4 – 380 €; 150 – 280 € with the hardware), and the threshold
  `33 / v` hours as an instance of `Carbon.BreakEven.netWelfare_pos_iff`, and its values at an
  illustrative 50 € per hour.
* **Breakdown by activity** (table `tab:activites`): the rows add up to the totals within
  rounding.

Discrepancies between the inputs and the printed figures are marked `-- discrepancy:` (a printed
number that does not follow) or `-- note:` (a figure that follows only under one reading).
-/

@[expose] public section

namespace Carbon.Estimate

/-! ### Brackets -/

/-- A low, a central and a high value. -/
structure Bracket where
  /-- The low bound. -/
  lo : ℚ
  /-- The central value. -/
  ce : ℚ
  /-- The high bound. -/
  hi : ℚ

namespace Bracket

/-- The bracket is ordered and nonnegative: `0 ≤ lo ≤ ce ≤ hi`. -/
def Ordered (r : Bracket) : Prop :=
  0 ≤ r.lo ∧ r.lo ≤ r.ce ∧ r.ce ≤ r.hi

/-- Componentwise product: low by low, central by central, high by high. -/
def mul (r s : Bracket) : Bracket :=
  ⟨r.lo * s.lo, r.ce * s.ce, r.hi * s.hi⟩

/-- Componentwise sum. -/
def add (r s : Bracket) : Bracket :=
  ⟨r.lo + s.lo, r.ce + s.ce, r.hi + s.hi⟩

/-- **Monotonicity of products.** The componentwise product of two ordered nonnegative brackets
is ordered: multiplying the low bounds, the central values and the high bounds of the factors
gives a low bound, a central value and a high bound of the product. -/
theorem Ordered.mul {r s : Bracket} (hr : r.Ordered) (hs : s.Ordered) : (r.mul s).Ordered := by
  obtain ⟨h0, h1, h2⟩ := hr
  obtain ⟨k0, k1, k2⟩ := hs
  exact ⟨mul_nonneg h0 k0, mul_le_mul_of_nonneg' h1 k1 k0 (h0.trans h1),
    mul_le_mul_of_nonneg' h2 k2 (k0.trans k1) ((h0.trans h1).trans h2)⟩

/-- The componentwise sum of two ordered brackets is ordered. -/
theorem Ordered.add {r s : Bracket} (hr : r.Ordered) (hs : s.Ordered) : (r.add s).Ordered := by
  obtain ⟨h0, h1, h2⟩ := hr
  obtain ⟨k0, k1, k2⟩ := hs
  exact ⟨add_nonneg h0 k0, add_le_add h1 k1, add_le_add h2 k2⟩

end Bracket

/-! ### Inputs -/

/-- Measured tokens of the project at the catalogue weighting (output 1, five-minute cache write
0.25, cache read 0.01; Haiku 0.02): 132.6 M (`activity.txt`, row « project (measured) »). -/
def measuredCatalogue : ℚ := 1326 / 10

/-- Measured tokens at the high weighting (one-hour writes 0.40, reads 0.02): the high carbon of
`activity.txt`, 482.9 kg, divided by 5 mWh × 0.4 kg/kWh, that is 241.45 M (as `headline.py`). -/
def measuredHigh : ℚ := 4829 / 10 / (5 * (2 / 5))

/-- Tokens of the subagents whose log was deleted, low / central / high: 34.2 / 62.5 / 172.9 M
(`activity.txt`, row « all » of the subagent table). -/
def subagents : Bracket := ⟨342 / 10, 625 / 10, 1729 / 10⟩

/-- The measured tokens as a bracket: the catalogue weighting at the low and central values, the
high weighting at the high value. -/
def measured : Bracket := ⟨measuredCatalogue, measuredCatalogue, measuredHigh⟩

/-- Tokens used in the measured window, subagents included. -/
def tokens : Bracket := measured.add subagents

/-- Energy per output-equivalent token: 0.5 / 2 / 5 mWh. -/
def energyPerToken : Bracket := ⟨1 / 2, 2, 5⟩

/-- Carbon intensity of the grid: 0.2 / 0.3 / 0.4 kg CO2e per kWh. -/
def gridIntensity : Bracket := ⟨1 / 5, 3 / 10, 2 / 5⟩

/-- Extrapolation from the measured window to the whole project: ×1.2 / ×1.5 / ×2.5. -/
def extrapolation : Bracket := ⟨6 / 5, 3 / 2, 5 / 2⟩

/-- Inference energy over the measured window, kWh. -/
def windowKWh : Bracket := tokens.mul energyPerToken

/-- Inference carbon over the measured window, kg. -/
def windowKg : Bracket := windowKWh.mul gridIntensity

/-- Inference energy over the whole project, kWh. -/
def projectKWh : Bracket := windowKWh.mul extrapolation

/-- Inference carbon over the whole project, kg. -/
def projectKg : Bracket := windowKg.mul extrapolation

/-- Power of a GitHub runner (4 vCPU, 16 GB) at CPU utilisation `u`, by the Cloud Carbon
Footprint coefficients for Azure: `4 (0.78 + u (3.76 − 0.78)) + 16 × 0.392` W, times the PUE
1.185. -/
def ccfWatts (u : ℚ) : ℚ :=
  (4 * (78 / 100 + u * (376 / 100 - 78 / 100)) + 16 * (392 / 1000)) * (1185 / 1000)

/-- Runner power at 50 / 75 / 100 % utilisation, W. -/
def ciWatts : Bracket := ⟨ccfWatts (1 / 2), ccfWatts (3 / 4), ccfWatts 1⟩

/-- Runner time, in thousands of machine-hours: 270 / 300 / 420 h. -/
def ciKiloHours : Bracket := ⟨270 / 1000, 300 / 1000, 420 / 1000⟩

/-- Continuous-integration energy, kWh. -/
def ciKWh : Bracket := ciWatts.mul ciKiloHours

/-- Continuous-integration carbon, kg, at the grid intensities of the estimate. -/
def ciKg : Bracket := ciKWh.mul gridIntensity

/-- Laptop and website: 15 / 22.5 / 30 kWh. -/
def laptopKWh : Bracket := ⟨15, 45 / 2, 30⟩

/-- Laptop and website carbon, on the French grid (60 g/kWh), kg. -/
def laptopKg : Bracket := laptopKWh.mul ⟨3 / 50, 3 / 50, 3 / 50⟩

/-- Total energy (inference over the whole project, continuous integration, laptop), kWh. -/
def totalKWh : Bracket := projectKWh.add (ciKWh.add laptopKWh)

/-- Total carbon, kg. -/
def totalKg : Bracket := projectKg.add (ciKg.add laptopKg)

/-- Mistral Large 2: 1.14 g CO2e per 400-token answer, that is 2.85 kg per million tokens. -/
def mistralKgPerM : ℚ := 114 / 100 * 1000 / 400

/-- Calibration of the subagent model on 24 logged subagents: 0.67 / 1.22 / 1.87. -/
def calibration : Bracket := ⟨67 / 100, 122 / 100, 187 / 100⟩

/-- The subagent estimate at the high weighting but the median calibration (`headline.py`):
172.9 M × 1.22 / 1.87. -/
def subagentsHighMedian : ℚ := subagents.hi * calibration.ce / calibration.hi

/-- Mistral cross-check over the measured window, kg: the central tokens and the high-weighted
tokens at the median calibration, at 2.85 kg per M. The bracket has no central value of its own;
`ce` repeats `lo`. -/
def mistralWindowKg : Bracket :=
  ⟨tokens.ce * mistralKgPerM, tokens.ce * mistralKgPerM,
    (measuredHigh + subagentsHighMedian) * mistralKgPerM⟩

/-- The Mistral cross-check for the whole project, with the central factor 1.5, kg. -/
def mistralProjectKg : Bracket := mistralWindowKg.mul ⟨3 / 2, 3 / 2, 3 / 2⟩

/-- Carbon per year at the pace of the measured weeks (44 days), t. -/
def yearT (kg : ℚ) : ℚ := kg / 44 * 365 / 1000

/-- The French reference value of carbon (Quinet 2019), linear from 54 €₂₀₁₈/t in 2018 to
250 €₂₀₁₈/t in 2030. -/
def quinet (y : ℚ) : ℚ := 54 + (250 - 54) * (y - 2018) / 12

/-- OpenAI's mean emissions per query over its mean energy per query: 1.5 g / 2.9 Wh, kg/kWh. -/
def openaiIntensity : ℚ := (15 / 10) / (29 / 10)

/-- OpenAI's mean onsite water over its mean energy: 0.97 mL / 2.9 Wh, L/kWh. -/
def onsiteWater : ℚ := (97 / 100) / (29 / 10)

/-- OpenAI's mean electricity water (U.S.) over its mean energy: 11 mL / 2.9 Wh, L/kWh. -/
def electricityWater : ℚ := 11 / (29 / 10)

/-- The same without hydropower: 5.7 mL / 2.9 Wh, L/kWh. -/
def electricityWaterNoHydro : ℚ := (57 / 10) / (29 / 10)

section Arithmetic

attribute [local simp] Bracket.Ordered Bracket.mul Bracket.add measuredCatalogue measuredHigh
  subagents measured tokens energyPerToken gridIntensity extrapolation windowKWh windowKg
  projectKWh projectKg ccfWatts ciWatts ciKiloHours ciKWh ciKg laptopKWh laptopKg totalKWh totalKg
  mistralKgPerM calibration subagentsHighMedian mistralWindowKg mistralProjectKg yearT quinet
  openaiIntensity onsiteWater electricityWater electricityWaterNoHydro

/-! ### 1. Headline estimate -/

/-- Table `tab:jetons` and « Méthode », item « Pondération »: from the per-model counts (output,
cache writes, cache reads, in M), the catalogue weighting gives 120 M on Opus, 12.7 M on Sonnet,
0.1 M on Haiku, about 133 M in all, and 132.6 M once the 0.4 M of other work is removed. -/
theorem catalogue_per_model :
    let opus : ℚ := 11971 / 1000 + 1 / 4 * (868 / 10) + 1 / 100 * (86555 / 10)
    let sonnet : ℚ := 1641 / 1000 + 1 / 4 * (1625 / 100) + 1 / 100 * (7017 / 10)
    let haiku : ℚ := 29 / 1000 + 1 / 4 * (239 / 1000) + 2 / 100 * (2 / 10)
    (1195 / 10 ≤ opus ∧ opus < 1205 / 10) ∧ (1265 / 100 ≤ sonnet ∧ sonnet < 1275 / 100) ∧
      (5 / 100 ≤ haiku ∧ haiku < 15 / 100) ∧
      (1325 / 10 ≤ opus + sonnet + haiku ∧ opus + sonnet + haiku < 1335 / 10) ∧
      |opus + sonnet + haiku - 4 / 10 - measuredCatalogue| < 5 / 100 := by
  norm_num [abs_lt]

/-- « Résultats », first paragraph, and figure `fig:jetons`: at the catalogue weighting, cache reads
are 70 %, writes 20 % and output 10 % of the measured output-equivalent tokens (rounded to tens of
percent: 70.3, 19.4 and 10.3 %); at the high weighting reads are 77 %; cache reads are 99 % of the
raw tokens. -/
theorem token_shares :
    let out : ℚ := 11971 / 1000 + 1641 / 1000 + 29 / 1000
    let cw : ℚ := 868 / 10 + 1625 / 100 + 239 / 1000
    let crBig : ℚ := 86555 / 10 + 7017 / 10
    let crHaiku : ℚ := 2 / 10
    let eq : ℚ := out + cw / 4 + crBig / 100 + 2 * crHaiku / 100
    let eqHigh : ℚ := out + 2 / 5 * cw + 2 * crBig / 100 + 4 * crHaiku / 100
    (65 / 100 ≤ (eq - out - cw / 4) / eq ∧ (eq - out - cw / 4) / eq < 75 / 100) ∧
      (15 / 100 ≤ cw / 4 / eq ∧ cw / 4 / eq < 25 / 100) ∧
      (5 / 100 ≤ out / eq ∧ out / eq < 15 / 100) ∧
      (765 / 1000 ≤ (eqHigh - out - 2 / 5 * cw) / eqHigh ∧
        (eqHigh - out - 2 / 5 * cw) / eqHigh < 775 / 1000) ∧
      985 / 1000 ≤ (crBig + crHaiku) / (out + cw + crBig + crHaiku) := by
  norm_num

/-- Figure `fig:jetons`, the printed values: raw, 13.6 M output tokens (13.641), 103 M cache
writes (103.289) and 9.36 G cache reads (9 357.4 M); at the catalogue weighting, bars of 13.6,
25.8 (25.82) and 93.6 M (93.576); at the high weighting, thin lines up to 41.3 (41.32) and 187 M
(187.152, drawn at 187.2); the cache reads are 99 % of the raw tokens (98.77 %). -/
theorem fig_jetons_values :
    let out : ℚ := 11971 / 1000 + 1641 / 1000 + 29 / 1000
    let cw : ℚ := 868 / 10 + 1625 / 100 + 239 / 1000
    let crBig : ℚ := 86555 / 10 + 7017 / 10
    let crHaiku : ℚ := 2 / 10
    (1355 / 100 ≤ out ∧ out < 1365 / 100) ∧ (1025 / 10 ≤ cw ∧ cw < 1035 / 10) ∧
      (9355 ≤ crBig + crHaiku ∧ crBig + crHaiku < 9365) ∧
      (2575 / 100 ≤ cw / 4 ∧ cw / 4 < 2585 / 100) ∧
      (9355 / 100 ≤ crBig / 100 + 2 * crHaiku / 100 ∧
        crBig / 100 + 2 * crHaiku / 100 < 9365 / 100) ∧
      (4125 / 100 ≤ 2 / 5 * cw ∧ 2 / 5 * cw < 4135 / 100) ∧
      (18715 / 100 ≤ 2 * crBig / 100 + 4 * crHaiku / 100 ∧
        2 * crBig / 100 + 4 * crHaiku / 100 < 18725 / 100) ∧
      (985 / 1000 ≤ (crBig + crHaiku) / (out + cw + crBig + crHaiku) ∧
        (crBig + crHaiku) / (out + cw + crBig + crHaiku) < 995 / 1000) := by
  norm_num

/-- Section « Comment un modèle de langage dépense de l'énergie », paragraph « Pourquoi le contexte
domine », and figure `fig:tour`: each Opus call read about 490 000 tokens from the cache, wrote
about 4 900 and produced about 680, so more than 700 tokens were read for each token written. -/
theorem opus_per_call :
    let calls : ℚ := 17602
    let cr : ℚ := 86555 / 10 * 10 ^ 6
    let cw : ℚ := 868 / 10 * 10 ^ 6
    let out : ℚ := 11971 / 1000 * 10 ^ 6
    (485000 ≤ cr / calls ∧ cr / calls < 495000) ∧ (4850 ≤ cw / calls ∧ cw / calls < 4950) ∧
      (675 ≤ out / calls ∧ out / calls < 685) ∧ 700 < cr / out := by
  norm_num

/-- « Méthode », item « Pondération », and item « Estimation centrale »: 132.6 M measured plus
about 62 M (34 to 170 M) for the deleted subagents, 195 M in all; 167 M at the low bound and
414 M at the high bound. Exact values: 166.8 / 195.1 / 414.35 M. -/
theorem tokens_eq : tokens = ⟨834 / 5, 1951 / 10, 8287 / 20⟩ := by
  norm_num

/-- « Méthode », item « Pondération »: the high weighting gives about 241 M for the measured
tokens and 113 M for the deleted subagents (at the median calibration), 354 M in all. -/
theorem highWeighting_eq :
    (2405 / 10 ≤ measuredHigh ∧ measuredHigh < 2415 / 10) ∧
      (1125 / 10 ≤ subagentsHighMedian ∧ subagentsHighMedian < 1135 / 10) ∧
      (3535 / 10 ≤ measuredHigh + subagentsHighMedian ∧
        measuredHigh + subagentsHighMedian < 3545 / 10) := by
  norm_num

/-- The tokens bracket is ordered, from the ordering of the measured tokens (catalogue weighting
below the high weighting) and of the subagent estimate. -/
theorem tokens_ordered : tokens.Ordered :=
  Bracket.Ordered.add (r := measured) (s := subagents) (by norm_num) (by norm_num)

/-- The energy per token, the grid intensity and the extrapolation are ordered brackets. -/
theorem factors_ordered :
    energyPerToken.Ordered ∧ gridIntensity.Ordered ∧ extrapolation.Ordered := by
  norm_num

/-- **Low ≤ central ≤ high for the window energy**, proved from the factors by monotonicity. -/
theorem windowKWh_ordered : windowKWh.Ordered :=
  tokens_ordered.mul factors_ordered.1

/-- **Low ≤ central ≤ high for the window carbon**, proved from the factors by monotonicity. -/
theorem windowKg_ordered : windowKg.Ordered :=
  windowKWh_ordered.mul factors_ordered.2.1

/-- **Low ≤ central ≤ high for the project energy**, proved from the factors by monotonicity. -/
theorem projectKWh_ordered : projectKWh.Ordered :=
  windowKWh_ordered.mul factors_ordered.2.2

/-- **Low ≤ central ≤ high for the project carbon**, proved from the factors by monotonicity. -/
theorem projectKg_ordered : projectKg.Ordered :=
  windowKg_ordered.mul factors_ordered.2.2

/-- Table `tab:resultats`, row « Inférence, fenêtre mesurée », energy: 83 – 2 100 kWh, central
390 kWh (exact values 83.4 / 390.2 / 2 071.75 kWh). -/
theorem windowKWh_values :
    windowKWh = ⟨417 / 5, 1951 / 5, 8287 / 4⟩ ∧
      (165 / 2 ≤ windowKWh.lo ∧ windowKWh.lo < 167 / 2) ∧
      (385 ≤ windowKWh.ce ∧ windowKWh.ce < 395) ∧ (2050 ≤ windowKWh.hi ∧ windowKWh.hi < 2150) := by
  norm_num

/-- Table `tab:resultats`, row « Inférence, fenêtre mesurée », carbon, and figure `fig:postes`:
17 – 830 kg, central 117 kg (exact values 16.68 / 117.06 / 828.7 kg). -/
theorem windowKg_values :
    windowKg = ⟨417 / 25, 5853 / 50, 8287 / 10⟩ ∧
      (33 / 2 ≤ windowKg.lo ∧ windowKg.lo < 35 / 2) ∧
      (233 / 2 ≤ windowKg.ce ∧ windowKg.ce < 235 / 2) ∧ (825 ≤ windowKg.hi ∧ windowKg.hi < 835) := by
  norm_num

/-- Table `tab:resultats`, row « Inférence, projet entier », energy: 100 – 5 200 kWh, central
590 kWh (exact values 100.08 / 585.3 / 5 179.375 kWh). -/
theorem projectKWh_values :
    projectKWh = ⟨2502 / 25, 5853 / 10, 41435 / 8⟩ ∧
      (199 / 2 ≤ projectKWh.lo ∧ projectKWh.lo < 201 / 2) ∧
      (585 ≤ projectKWh.ce ∧ projectKWh.ce < 595) ∧
      (5150 ≤ projectKWh.hi ∧ projectKWh.hi < 5250) := by
  norm_num

/-- Abstract, table `tab:resultats` (row « Inférence, projet entier »), figure `fig:postes` and the
conclusion: about 180 kg, from 20 kg to 2.1 t (exact values 20.016 / 175.59 / 2 071.75 kg). -/
theorem projectKg_values :
    projectKg = ⟨2502 / 125, 17559 / 100, 8287 / 4⟩ ∧
      (39 / 2 ≤ projectKg.lo ∧ projectKg.lo < 41 / 2) ∧
      (175 ≤ projectKg.ce ∧ projectKg.ce < 185) ∧ (2050 ≤ projectKg.hi ∧ projectKg.hi < 2150) := by
  norm_num

/-- Table `tab:resultats`, row « Ordinateur portable, site web »: 15 – 30 kWh, under 5 kg on the
French grid (0.9 – 1.8 kg). -/
theorem laptopKg_values :
    laptopKg.lo = 9 / 10 ∧ laptopKg.hi = 9 / 5 ∧ laptopKg.hi < 5 := by
  norm_num

/-- Table `tab:resultats`, row « Total, estimation centrale »: about 610 kWh and about 180 kg
(614.3 kWh and 178.9 kg with continuous integration at the Cloud Carbon Footprint power). -/
theorem total_central :
    (605 ≤ totalKWh.ce ∧ totalKWh.ce < 615) ∧ (175 ≤ totalKg.ce ∧ totalKg.ce < 185) := by
  norm_num

/-- « Méthode », item « Extrapolation »: scaling the window by the transcription lines gives 1.5
(219 000 lines before, 432 000 after), by the commits 1.2 (321 before, 1 996 after), by the
duration alone 2.1 (92 days for 44 measured); the retained ×1.2 – ×2.5 rounds the first and covers
the other two (1.16 rounds to 1.2). -/
theorem extrapolation_factors :
    let lines : ℚ := (219 + 432) / 432
    let commits : ℚ := (321 + 1996) / 1996
    let days : ℚ := 92 / 44
    (145 / 100 ≤ lines ∧ lines < 155 / 100) ∧ (115 / 100 ≤ commits ∧ commits < 125 / 100) ∧
      (205 / 100 ≤ days ∧ days < 215 / 100) ∧
      (commits ≤ lines ∧ lines ≤ days ∧ days ≤ extrapolation.hi) := by
  norm_num

/-- « Les sous-agents effacés »: without the deleted subagents the central value for the project
would be about 120 kg instead of 180 (119.34 kg); they add about half (62.5 / 133 ≈ 47 %) to the
133 M measured, and are about a third (32 %) of the central value (« Limites »). -/
theorem subagents_weight :
    let without : ℚ := measuredCatalogue * energyPerToken.ce * gridIntensity.ce * extrapolation.ce
    (115 ≤ without ∧ without < 125) ∧
      (45 / 100 ≤ subagents.ce / (13304 / 100) ∧ subagents.ce / (13304 / 100) ≤ 1 / 2) ∧
      |subagents.ce / tokens.ce - 1 / 3| < 1 / 50 := by
  norm_num [abs_lt]

/-! ### 2. Derived figures -/

/-- « Méthode », item « Intégration continue »: 18 to 25 W per runner, 22 W at the centre
(18.19 / 21.72 / 25.25 W). -/
theorem ciWatts_values :
    (18 ≤ ciWatts.lo ∧ ciWatts.lo < 37 / 2) ∧ (43 / 2 ≤ ciWatts.ce ∧ ciWatts.ce < 45 / 2) ∧
      (49 / 2 ≤ ciWatts.hi ∧ ciWatts.hi < 51 / 2) := by
  norm_num

-- corrected discrepancy: the article printed 5 – 10 kWh for continuous integration, but
-- 25.25 W × 420 h is 10.6 kWh, which rounds to 11 kWh; the 4.2 kg of the same row is
-- 10.6 kWh × 0.4 kg/kWh, so the carbon uses 10.6 kWh. The article now prints 5 – 11 kWh. The central energy, 21.72 W × 300 h = 6.52 kWh, is 6.6 kWh in
-- `headline.py` (22 W × 300 h); both give 2.0 kg.
/-- « Méthode », item « Intégration continue », and table `tab:resultats`: the low energy is about
5 kWh (4.91 kWh) and the central about 6.5 kWh; the high energy is 10.6 kWh, printed 11
(see the note above). -/
theorem ciKWh_values :
    (9 / 2 ≤ ciKWh.lo ∧ ciKWh.lo < 11 / 2) ∧ (13 / 2 ≤ ciKWh.ce ∧ ciKWh.ce < 66 / 10) ∧
      (105 / 10 ≤ ciKWh.hi ∧ ciKWh.hi < 107 / 10) := by
  norm_num

/-- Table `tab:resultats`, row « Intégration continue », and figure `fig:postes`: 1.0 – 4.2 kg,
central 2.0 kg (0.98 / 1.96 / 4.24 kg). -/
theorem ciKg_values :
    (95 / 100 ≤ ciKg.lo ∧ ciKg.lo < 105 / 100) ∧ (195 / 100 ≤ ciKg.ce ∧ ciKg.ce < 205 / 100) ∧
      (415 / 100 ≤ ciKg.hi ∧ ciKg.hi < 425 / 100) := by
  norm_num

/-- The continuous-integration bracket is ordered, from its factors. -/
theorem ciKg_ordered : ciKg.Ordered :=
  (Bracket.Ordered.mul (r := ciWatts) (s := ciKiloHours) (by norm_num) (by norm_num)).mul
    factors_ordered.2.1

/-- The total bracket is ordered, from its parts. -/
theorem totalKg_ordered : totalKg.Ordered :=
  projectKg_ordered.add (ciKg_ordered.add (s := laptopKg) (by norm_num))

/-- « Un recoupement qui inclut le matériel », and figure `fig:postes`: 0.56 to 1.0 t over the
measured window (556.0 and 1 009.6 kg), 0.83 to 1.5 t for the project with the central factor
(834.1 and 1 514.4 kg), five to nine times the central estimate (4.75 and 8.62); the abstract's
« cinq à neuf fois plus ». -/
theorem mistral_values :
    (555 ≤ mistralWindowKg.lo ∧ mistralWindowKg.lo < 565) ∧
      (950 ≤ mistralWindowKg.hi ∧ mistralWindowKg.hi < 1050) ∧
      (825 ≤ mistralProjectKg.lo ∧ mistralProjectKg.lo < 835) ∧
      (1450 ≤ mistralProjectKg.hi ∧ mistralProjectKg.hi < 1550) ∧
      (9 / 2 ≤ mistralProjectKg.lo / projectKg.ce ∧ mistralProjectKg.lo / projectKg.ce < 11 / 2) ∧
      (17 / 2 ≤ mistralProjectKg.hi / projectKg.ce ∧
        mistralProjectKg.hi / projectKg.ce < 19 / 2) := by
  norm_num

/-- « Ordres de grandeur », third paragraph, and figure `fig:echelle`: at the pace of the measured
weeks the project would emit about 1.0 t a year (0.97 t), from 0.1 t (0.14) to 6.9 t; with the
hardware (Mistral) 4.6 to 8.4 t. -/
theorem year_values :
    (135 / 1000 ≤ yearT windowKg.lo ∧ yearT windowKg.lo < 145 / 1000) ∧
      (965 / 1000 ≤ yearT windowKg.ce ∧ yearT windowKg.ce < 975 / 1000) ∧
      (685 / 100 ≤ yearT windowKg.hi ∧ yearT windowKg.hi < 695 / 100) ∧
      (455 / 100 ≤ yearT mistralWindowKg.lo ∧ yearT mistralWindowKg.lo < 465 / 100) ∧
      (835 / 100 ≤ yearT mistralWindowKg.hi ∧ yearT mistralWindowKg.hi < 845 / 100) := by
  norm_num

/-- « Ordres de grandeur », third paragraph, and the conclusion: the three months (0.18 t at the
centre) are about 5 % of a researcher-year of 3.6 t (4.9 %), and between 0.4 % (low bound over
5 t) and about a whole year (high bound over 2 t: 104 %) at the extremes; the year at the measured
pace is about a seventh of the group's 7 t (13.9 %), from 0.6 % (low over 25 t) to more than three
times (high over 2 t). -/
theorem researcher_share :
    (45 / 1000 ≤ projectKg.ce / 3600 ∧ projectKg.ce / 3600 < 55 / 1000) ∧
      (35 / 10000 ≤ projectKg.lo / 5000 ∧ projectKg.lo / 5000 < 45 / 10000) ∧
      (1 ≤ projectKg.hi / 2000 ∧ projectKg.hi / 2000 < 105 / 100) ∧
      |yearT windowKg.ce / 7 - 1 / 7| < 1 / 100 ∧
      (55 / 10000 ≤ yearT windowKg.lo / 25 ∧ yearT windowKg.lo / 25 < 65 / 10000) ∧
      3 < yearT windowKg.hi / 2 := by
  norm_num [abs_lt]

/-- « Ordres de grandeur », second paragraph, and figure `fig:echelle`: the geometric middle of
2 – 25 t is about 7 t (`7² ≤ 2 × 25 < 7.1²`). -/
theorem group_geometric_middle : (7 : ℚ) ^ 2 ≤ 2 * 25 ∧ (2 * 25 : ℚ) < (71 / 10) ^ 2 := by
  norm_num

/-- « Ordres de grandeur », paragraph after figure `fig:echelle`: divided by the 9 414 pages, the
whole-project inference is about 19 g per page (18.65 g), from 2 g (2.13) to 220 g (220.07). -/
theorem gramsPerPage :
    (3 / 2 ≤ projectKg.lo * 1000 / 9414 ∧ projectKg.lo * 1000 / 9414 < 5 / 2) ∧
      (37 / 2 ≤ projectKg.ce * 1000 / 9414 ∧ projectKg.ce * 1000 / 9414 < 39 / 2) ∧
      (215 ≤ projectKg.hi * 1000 / 9414 ∧ projectKg.hi * 1000 / 9414 < 225) := by
  norm_num

/-- « Par activité », paragraph after table `tab:activites`: over the 6 898 pages of the window,
transcription costs about 3 g per page (0.3 to 23 g), from its measured and estimated carbon
2.1 / 19.0 / 161.3 kg (`activity.txt`); the 6 685 Lean theorems about 3 g each (0.4 to 21 g),
from 2.7 / 19.3 / 138.3 kg. -/
theorem gramsPerPageAndTheorem :
    let perPage : ℚ := 1000 / 6898
    let perTheorem : ℚ := 1000 / 6685
    (25 / 100 ≤ 21 / 10 * perPage ∧ 21 / 10 * perPage < 35 / 100) ∧
      (5 / 2 ≤ 19 * perPage ∧ 19 * perPage < 7 / 2) ∧
      (45 / 2 ≤ 1613 / 10 * perPage ∧ 1613 / 10 * perPage < 47 / 2) ∧
      (35 / 100 ≤ 27 / 10 * perTheorem ∧ 27 / 10 * perTheorem < 45 / 100) ∧
      (5 / 2 ≤ 193 / 10 * perTheorem ∧ 193 / 10 * perTheorem < 7 / 2) ∧
      (41 / 2 ≤ 1383 / 10 * perTheorem ∧ 1383 / 10 * perTheorem < 43 / 2) := by
  norm_num

/-- « Par activité », second estimate: 19 875 output-equivalent tokens per page (34 490 at the high
weighting) give about 20 000 tokens and 12 g per page (11.9 g), from 2 g (1.99) to 69 g
(68.98), with the factors of the estimate (mWh × kg/kWh, so g = tokens × mWh × kg/kWh / 1000). -/
theorem methodPage_grams :
    let e : ℚ := 19875
    let eh : ℚ := 34490
    (19500 ≤ e ∧ e < 20500) ∧
      (3 / 2 ≤ e * energyPerToken.lo * gridIntensity.lo / 1000 ∧
        e * energyPerToken.lo * gridIntensity.lo / 1000 < 5 / 2) ∧
      (23 / 2 ≤ e * energyPerToken.ce * gridIntensity.ce / 1000 ∧
        e * energyPerToken.ce * gridIntensity.ce / 1000 < 25 / 2) ∧
      (137 / 2 ≤ eh * energyPerToken.hi * gridIntensity.hi / 1000 ∧
        eh * energyPerToken.hi * gridIntensity.hi / 1000 < 139 / 2) := by
  norm_num

-- note: at 0.52 kg/kWh the inference alone would be 585.3 × 0.52 = 304.4 kg, which rounds to
-- 300 kg; the article's « environ 310 kg » is the total (inference at 0.52, continuous
-- integration and laptop as in the table: 307.7 kg). The « 180 » it starts from is likewise the
-- total (178.9 kg), or the inference (175.6 kg); both round to 180.
/-- « Méthode », item « Intensité carbone »: OpenAI's 1.5 g over 2.9 Wh is about 0.52 kg/kWh
(0.517); at 0.52 the central estimate (inference, continuous integration and laptop) would go
from about 180 to about 310 kg (307.7 kg), and the high bound from 2.1 to 2.7 t (2 693 kg). -/
theorem intensity052 :
    (515 / 1000 ≤ openaiIntensity ∧ openaiIntensity < 525 / 1000) ∧
      (295 ≤ projectKWh.ce * (52 / 100) ∧ projectKWh.ce * (52 / 100) < 305) ∧
      (305 ≤ projectKWh.ce * (52 / 100) + ciKg.ce + laptopKg.ce ∧
        projectKWh.ce * (52 / 100) + ciKg.ce + laptopKg.ce < 315) ∧
      (2650 ≤ projectKWh.hi * (52 / 100) ∧ projectKWh.hi * (52 / 100) < 2750) := by
  norm_num

/-- « L'eau »: OpenAI's means give about 0.33 L/kWh on site (0.334), 3.8 L/kWh for producing the
electricity (3.79) and 2.0 L/kWh without hydropower (1.97). -/
theorem water_rates :
    (325 / 1000 ≤ onsiteWater ∧ onsiteWater < 335 / 1000) ∧
      (375 / 100 ≤ electricityWater ∧ electricityWater < 385 / 100) ∧
      (195 / 100 ≤ electricityWaterNoHydro ∧ electricityWaterNoHydro < 205 / 100) := by
  norm_num

/-- « L'eau »: on the central inference energy, about 200 L consumed on site (195.8 L), 30 L to
1.7 m³ on the range (33.5 L and 1 732 L); 1.2 to 2.2 m³ for producing the electricity (1 150 L
without hydropower, 2 220 L with it), 0.2 to 20 m³ on the range (197 L and 19 646 L). -/
theorem water_volumes :
    (195 ≤ projectKWh.ce * onsiteWater ∧ projectKWh.ce * onsiteWater < 205) ∧
      (25 ≤ projectKWh.lo * onsiteWater ∧ projectKWh.lo * onsiteWater < 35) ∧
      (1650 ≤ projectKWh.hi * onsiteWater ∧ projectKWh.hi * onsiteWater < 1750) ∧
      (1150 ≤ projectKWh.ce * electricityWaterNoHydro ∧
        projectKWh.ce * electricityWaterNoHydro < 1250) ∧
      (2150 ≤ projectKWh.ce * electricityWater ∧ projectKWh.ce * electricityWater < 2250) ∧
      (150 ≤ projectKWh.lo * electricityWaterNoHydro ∧
        projectKWh.lo * electricityWaterNoHydro < 250) ∧
      (15000 ≤ projectKWh.hi * electricityWater ∧ projectKWh.hi * electricityWater < 25000) := by
  norm_num

/-- « Résultats », first paragraph: OpenAI's key (output and cache writes, cache reads left out)
gives about 117 M active tokens (116.93 M), of the same order as the 133 M of the price
weighting. -/
theorem activeTokens :
    let active : ℚ :=
      (11971 / 1000 + 1641 / 1000 + 29 / 1000) + (868 / 10 + 1625 / 100 + 239 / 1000)
    (233 / 2 ≤ active ∧ active < 235 / 2) ∧ active < 13304 / 100 := by
  norm_num

/-! ### 3. Break-even -/

/-- « Un seuil de rentabilité sociale »: Quinet's value is 54 € in 2018 and 250 € in 2030;
interpolated linearly it is about 185 €/t in 2026 (554/3 ≈ 184.67), and about 87 € in 2020
(260/3 ≈ 86.67). -/
theorem quinet_values :
    quinet 2018 = 54 ∧ quinet 2030 = 250 ∧ quinet 2026 = 554 / 3 ∧
      (369 / 2 ≤ quinet 2026 ∧ quinet 2026 < 371 / 2) ∧
      (173 / 2 ≤ quinet 2020 ∧ quinet 2020 < 175 / 2) := by
  norm_num

/-- The central damage, €: Quinet's 2026 value times the central total, in tonnes. -/
def damageCentral : ℚ := quinet 2026 * (totalKg.ce / 1000)

-- corrected discrepancy: the article printed a damage of 4 to 390 €. The low end follows (4.0 €
-- with continuous integration and laptop, 3.7 € for the inference alone), but the high end is
-- 184.67 €/t × 2.078 t = 383.7 € (382.6 € for the inference alone), which rounds to 380 €;
-- 390 € was 185 €/t × 2.1 t, the product of the two rounded figures. The article now prints
-- 4 to 380 € and `4/v` to `380/v`.
/-- « Un seuil de rentabilité sociale »: the 0.18 t of the central estimate are a damage of about
33 € (33.04 €); the range gives about 4 € (4.04 €) at the low end and 384 € at the high end,
printed 380 € in the article (see the note above). -/
theorem damage_values :
    (65 / 2 ≤ damageCentral ∧ damageCentral < 67 / 2) ∧
      (7 / 2 ≤ quinet 2026 * (totalKg.lo / 1000) ∧ quinet 2026 * (totalKg.lo / 1000) < 9 / 2) ∧
      (375 ≤ quinet 2026 * (totalKg.hi / 1000) ∧ quinet 2026 * (totalKg.hi / 1000) < 385) := by
  norm_num [damageCentral]

/-- « Un seuil de rentabilité sociale »: with the hardware, the 0.83 to 1.5 t of the Mistral
cross-check for the project are a damage of about 150 to 280 € at Quinet's 2026 value (154.0 € and
279.7 €). -/
theorem damage_hardware :
    (150 ≤ quinet 2026 * (mistralProjectKg.lo / 1000) ∧
        quinet 2026 * (mistralProjectKg.lo / 1000) < 155) ∧
      (275 ≤ quinet 2026 * (mistralProjectKg.hi / 1000) ∧
        quinet 2026 * (mistralProjectKg.hi / 1000) < 285) := by
  norm_num

/-- « Un seuil de rentabilité sociale », illustrative example (an assumed hour value of 50 €, not a
sourced figure): the threshold, damage over 50 € per hour, is about 40 minutes at the centre
(0.661 h, 39.6 min), 5 minutes at the low end (4.85 min), 7.7 hours at the high end (7.67 h), and
3.1 to 5.6 hours with the hardware (3.08 and 5.59 h). -/
theorem threshold_fifty :
    (39 ≤ damageCentral / 50 * 60 ∧ damageCentral / 50 * 60 < 41) ∧
      (9 / 2 ≤ quinet 2026 * (totalKg.lo / 1000) / 50 * 60 ∧
        quinet 2026 * (totalKg.lo / 1000) / 50 * 60 < 11 / 2) ∧
      (765 / 100 ≤ quinet 2026 * (totalKg.hi / 1000) / 50 ∧
        quinet 2026 * (totalKg.hi / 1000) / 50 < 775 / 100) ∧
      (305 / 100 ≤ quinet 2026 * (mistralProjectKg.lo / 1000) / 50 ∧
        quinet 2026 * (mistralProjectKg.lo / 1000) / 50 < 315 / 100) ∧
      (555 / 100 ≤ quinet 2026 * (mistralProjectKg.hi / 1000) / 50 ∧
        quinet 2026 * (mistralProjectKg.hi / 1000) / 50 < 565 / 100) := by
  norm_num [damageCentral]

/-- « Ordres de grandeur », paragraph on hand transcription: at two to five pages a day and about
200 working days a year, a page carries 2 to 12.5 kg if it bears the whole professional footprint
(2 t at five pages a day, 5 t at two); the 9 414 pages would take about 1 900 to 4 700 working
days (1 882.8 and 4 707), about 9 to 24 researcher-years (9.41 and 23.54), and carry 19 to 118 t
(18.8 and 117.7 t), against about 0.18 t for the project (`projectKg_values`). -/
theorem handTranscription_values :
    let pages : ℚ := 9414
    (2000 / (5 * 200) : ℚ) = 2 ∧ (5000 / (2 * 200) : ℚ) = 25 / 2 ∧
      (1850 ≤ pages / 5 ∧ pages / 5 < 1950) ∧ (4650 ≤ pages / 2 ∧ pages / 2 < 4750) ∧
      (17 / 2 ≤ pages / 5 / 200 ∧ pages / 5 / 200 < 19 / 2) ∧
      (47 / 2 ≤ pages / 2 / 200 ∧ pages / 2 / 200 < 49 / 2) ∧
      (37 / 2 ≤ pages * 2 / 1000 ∧ pages * 2 / 1000 < 39 / 2) ∧
      (235 / 2 ≤ pages * (25 / 2) / 1000 ∧ pages * (25 / 2) / 1000 < 237 / 2) := by
  norm_num

/-- Quinet's 2026 value is positive. -/
theorem quinet_2026_pos : 0 < quinet 2026 := by
  norm_num

end Arithmetic

open Carbon.BreakEven

/-- « Un seuil de rentabilité sociale »: the threshold of `Carbon.BreakEven` at Quinet's 2026
value and the central total is `33 / v` hours, precisely `damageCentral / v` with
`damageCentral ≈ 33.04 €` (`damage_values`). -/
theorem threshold_central (v : ℝ) :
    threshold (quinet 2026 : ℝ) ((totalKg.ce / 1000 : ℚ) : ℝ) v = (damageCentral : ℝ) / v := by
  unfold threshold damageCentral
  rw [Rat.cast_mul]

/-- « Un seuil de rentabilité sociale »: with an hour worth `v > 0` euros, the project has a
positive social value exactly when it saves more than `damageCentral / v ≈ 33 / v` researcher-hours
(an instance of `Carbon.BreakEven.netWelfare_pos_iff`). -/
theorem breakEven_central {v h : ℝ} (hv : 0 < v) :
    0 < netWelfare v h (quinet 2026 : ℝ) ((totalKg.ce / 1000 : ℚ) : ℝ) ↔
      (damageCentral : ℝ) / v < h := by
  rw [netWelfare_pos_iff hv, threshold_central]

/-- « Un seuil de rentabilité sociale », range `4/v` to `380/v`: the thresholds at the low, central
and high totals are ordered, by `Carbon.BreakEven.threshold_monotone_emissions` and the ordering of
the total (`totalKg_ordered`). -/
theorem threshold_ordered {v : ℝ} (hv : 0 < v) :
    threshold (quinet 2026 : ℝ) ((totalKg.lo / 1000 : ℚ) : ℝ) v ≤
        threshold (quinet 2026 : ℝ) ((totalKg.ce / 1000 : ℚ) : ℝ) v ∧
      threshold (quinet 2026 : ℝ) ((totalKg.ce / 1000 : ℚ) : ℝ) v ≤
        threshold (quinet 2026 : ℝ) ((totalKg.hi / 1000 : ℚ) : ℝ) v := by
  have hs : (0 : ℝ) ≤ (quinet 2026 : ℝ) := by exact_mod_cast quinet_2026_pos.le
  have hmono := threshold_monotone_emissions hs hv
  obtain ⟨_, h1, h2⟩ := totalKg_ordered
  have k1 : totalKg.lo / 1000 ≤ totalKg.ce / 1000 := div_le_div_of_nonneg_right h1 (by norm_num)
  have k2 : totalKg.ce / 1000 ≤ totalKg.hi / 1000 := div_le_div_of_nonneg_right h2 (by norm_num)
  exact ⟨hmono (by exact_mod_cast k1), hmono (by exact_mod_cast k2)⟩

/-! ### 4. Breakdown by activity -/

/-- Output-equivalent tokens by activity, measured and estimated, M (`activity.txt`, last table):
transcription, modernised readings, Lean, other archives, articles, findings and review, site,
steering. -/
def activityEq : List ℚ :=
  [317 / 10, 85 / 10, 321 / 10, 234 / 10, 353 / 10, 42 / 10, 291 / 10, 307 / 10]

/-- Low carbon by activity, kg (`activity.txt`, last table). -/
def activityKgLo : List ℚ :=
  [21 / 10, 6 / 10, 27 / 10, 21 / 10, 34 / 10, 4 / 10, 29 / 10, 26 / 10]

/-- High carbon by activity, kg (`activity.txt`, last table). -/
def activityKgHi : List ℚ :=
  [1613 / 10, 435 / 10, 1383 / 10, 913 / 10, 1320 / 10, 182 / 10, 1067 / 10, 1374 / 10]

/-- Central carbon by activity as printed in table `tab:activites`, kg. -/
def activityKgPrinted : List ℚ := [19, 5, 19, 14, 21, 5 / 2, 17, 18]

/-- Shares by activity as printed in table `tab:activites`, %. -/
def activitySharePrinted : List ℚ := [16, 4, 16, 12, 18, 2, 15, 16]

section Activity

attribute [local simp] activityEq activityKgLo activityKgHi activityKgPrinted
  activitySharePrinted tokens measured subagents measuredCatalogue measuredHigh Bracket.add
  Bracket.mul windowKg windowKWh energyPerToken gridIntensity

/-- Table `tab:activites`: the tokens by activity add up to 195.0 M, the 195.1 M of the total
within the rounding of eight rows to 0.1 M. -/
theorem activity_tokens_sum : |activityEq.sum - tokens.ce| ≤ 8 * (1 / 20) := by
  norm_num [abs_le]

/-- Table `tab:activites`, column « centre »: each central value is 0.6 kg per M tokens
(2 mWh × 0.3 kg/kWh) times the row's tokens, rounded as printed (to the unit, 2.5 to 0.1); the
rows add up to 117 kg (117.0), the total of the table (117.06 kg, `windowKg_values`), and the
printed rows (115.5 kg) are within the rounding of eight rows of it. -/
theorem activity_central_kg :
    List.Forall₂ (fun e p ↦ |e * (3 / 5) - p| ≤ 1 / 2) activityEq activityKgPrinted ∧
      (233 / 2 ≤ (activityEq.map (· * (3 / 5))).sum ∧
        (activityEq.map (· * (3 / 5))).sum < 235 / 2) ∧
      |activityKgPrinted.sum - windowKg.ce| ≤ 8 * (1 / 2) := by
  norm_num [abs_le]

/-- Table `tab:activites`, column « Part des jetons pondérés »: each printed share is the row's
tokens over the 195.1 M total, rounded to the percent, and the printed shares add up to 99 %,
within the rounding of eight rows of 100 %. Articles, site and steering make about half of the
total (48.7 %), about as much as transcription, readings, proofs and other archives (49.1 %). -/
theorem activity_shares :
    List.Forall₂ (fun e p ↦ |e / (1951 / 10) - p / 100| ≤ 1 / 200) activityEq
        activitySharePrinted ∧
      |activitySharePrinted.sum - 100| ≤ 8 * (1 / 2) ∧
      (45 / 100 ≤ (353 / 10 + 291 / 10 + 307 / 10 : ℚ) / (1951 / 10) ∧
        (353 / 10 + 291 / 10 + 307 / 10 : ℚ) / (1951 / 10) < 55 / 100) ∧
      (45 / 100 ≤ (317 / 10 + 85 / 10 + 321 / 10 + 234 / 10 : ℚ) / (1951 / 10) ∧
        (317 / 10 + 85 / 10 + 321 / 10 + 234 / 10 : ℚ) / (1951 / 10) < 55 / 100) := by
  norm_num [abs_le]

/-- Table `tab:activites`, column « fourchette »: the low values by activity add up to 16.8 kg and
the high values to 828.7 kg, the window's 16.68 and 828.7 kg (`windowKg_values`) within the
rounding of eight rows to 0.1 kg; printed 17 and 830 kg. -/
theorem activity_range_sums :
    |activityKgLo.sum - windowKg.lo| ≤ 8 * (1 / 20) ∧
      |activityKgHi.sum - windowKg.hi| ≤ 8 * (1 / 20) := by
  norm_num [abs_le]

end Activity

end Carbon.Estimate
