/-
Copyright (c) 2026 Michel Hua. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Michel Hua
-/
module

public import Bridges.Monoids
public import Bridges.QuiversDeMorgan

/-!
# Stage 4, rewrite: from the arch's raw output to the statement one reads

The arch and its specialisation give statements in the vocabulary of the arch: a right Ore
condition `∀ a b, ∃ c d, a * c = b * d`, a `Subsingleton` of a sigma type of arrows, a family of
`IsEmpty`. The *readings* below translate them into the vocabulary of the deck: two principal
right ideals meet, a vertex has at most one incoming arrow, the quiver has no arrow. Each reading
is a lemma, and the rewritten statement is obtained from the specialised one by `simp only` with
these lemmas, so that Lean checks that the readable statement is the generated one.

A language model, or a person, may propose a reading; it enters the registry only as a lemma
proved here.
-/

@[expose] public section

namespace LeanPool.ToposTheoreticBridges.Examples

open CategoryTheory

universe u

/-! ## Readings -/

/-- A common right multiple of `a` and `b` is a point of `aM ∩ bM`. -/
theorem exists_mul_eq_mul_iff_range_inter_nonempty {M : Type*} [Monoid M] (a b : M) :
    (∃ c d : M, a * c = b * d) ↔ (Set.range (a * ·) ∩ Set.range (b * ·)).Nonempty := by
  constructor
  · rintro ⟨c, d, h⟩
    exact ⟨a * c, ⟨c, rfl⟩, ⟨d, h.symm⟩⟩
  · rintro ⟨_, ⟨c, rfl⟩, ⟨d, hd⟩⟩
    exact ⟨c, d, hd.symm⟩

/-- A quiver has no arrow iff no pair of vertices has one. -/
theorem forall_isEmpty_hom_iff_isEmpty_sigma (Q : Type*) [Quiver Q] :
    (∀ v w : Q, IsEmpty (v ⟶ w)) ↔ IsEmpty (Σ v w : Q, v ⟶ w) := by
  simp only [isEmpty_sigma]

/-! ## Rewritten statements, checked against the generated ones -/

/-- **Rewritten.** Right `M`-sets form a De Morgan topos iff any two principal right ideals of `M`
meet. -/
theorem isDeMorganTopos_singleObj_iff_rightIdeals_meet {M : Type} [Monoid M] :
    IsDeMorganTopos ((SingleObj M)ᵒᵖ ⥤ Type) ↔
      ∀ a b : M, (Set.range (a * ·) ∩ Set.range (b * ·)).Nonempty := by
  simp only [isDeMorganTopos_singleObj_iff, exists_mul_eq_mul_iff_range_inter_nonempty]

variable (Q : Type (u + 1)) [Quiver.{u + 1} Q]

/-- **Rewritten.** For a quiver with finitely many arrows into each vertex, the presheaves on its
free category form a De Morgan topos iff every vertex has at most one incoming arrow. -/
theorem isDeMorganTopos_paths_iff_card_le_one [∀ v : Q, Fintype (Σ w : Q, w ⟶ v)] :
    IsDeMorganTopos ((Paths Q)ᵒᵖ ⥤ Type (u + 1)) ↔
      ∀ v : Q, Fintype.card (Σ w : Q, w ⟶ v) ≤ 1 := by
  simp only [isDeMorganTopos_paths_iff, Fintype.card_le_one_iff_subsingleton]

/-- **Rewritten.** The presheaves on the free category of a quiver form a Boolean topos iff the
quiver has no arrow. -/
theorem isBooleanTopos_paths_iff_isEmpty :
    IsBooleanTopos ((Paths Q)ᵒᵖ ⥤ Type (u + 1)) ↔ IsEmpty (Σ v w : Q, v ⟶ w) := by
  rw [isBooleanTopos_paths_iff, forall_isEmpty_hom_iff_isEmpty_sigma]

end LeanPool.ToposTheoreticBridges.Examples
