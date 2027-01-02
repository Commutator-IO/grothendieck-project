/-
Copyright (c) 2026 Michel Hua. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Michel Hua
-/
module

public import Bridges.Dualities.Points
public import Mathlib.Order.PrimeSeparator

/-!
# The spatial halves: enough points

The localic half of a duality reads the structure off the frame of `J`-ideals; the spatial half
asks that this frame be spatial, that is that the points of the bridge, the `J`-prime filters of
Caramello's Theorem 7.4 (`primeFilterEquiv`), separate the ideals. Then sending an ideal to the
set of points it meets is an order embedding of the frame into the subsets of the points, and the
frame is the frame of opens of the space of points.

* `pointsOrderEmbedding`: the general criterion, for any preorder and coverage, from a separation
  hypothesis `Separates J`.
* `separates_coherentCoverage`: for the coherent coverage of a distributive lattice the points are
  the prime filters, and they separate by the prime ideal theorem
  (`DistribLattice.prime_ideal_of_disjoint_filter_ideal`). This is the one step that is not
  mechanical: it uses choice.
* `separates_trivialCoverage`: for the trivial coverage of a partial order the principal filters
  already separate the lower sets, with no choice.
-/

@[expose] public section

namespace Bridges.Dualities

open Set

namespace PreorderCoverage

variable {α : Type*} [Preorder α] (J : PreorderCoverage α)

/-- The points of the bridge separate the ideals: every element outside an ideal lies in a
`J`-prime filter disjoint from it. -/
def Separates : Prop :=
  ∀ (I : J.Ideal) (a : α), a ∉ I.val → ∃ F, IsPrimeFilter J F ∧ a ∈ F ∧ Disjoint I.val F

/-- The points of the bridge that an ideal meets: its open set in the space of points. -/
def points (I : J.Ideal) : Set {F : Set α // IsPrimeFilter J F} := {F | (I.val ∩ F.val).Nonempty}

variable {J}

theorem points_subset_points_iff (hJ : J.Separates) {I I' : J.Ideal} :
    J.points I ⊆ J.points I' ↔ I ≤ I' := by
  refine ⟨fun h => ?_, fun h F ⟨b, hb, hbF⟩ => ⟨b, h hb, hbF⟩⟩
  change I.val ⊆ I'.val
  intro a haI
  by_contra ha
  obtain ⟨F, hF, haF, hdisj⟩ := hJ I' a ha
  obtain ⟨b, hbI', hbF⟩ := h (show (⟨F, hF⟩ : {F // IsPrimeFilter J F}) ∈ J.points I from
    ⟨a, haI, haF⟩)
  exact Set.disjoint_left.1 hdisj hbI' hbF

/-- **The spatial half**: when the points separate the ideals, the frame of `J`-ideals embeds,
as an order, into the subsets of the space of points. -/
def pointsOrderEmbedding (hJ : J.Separates) : J.Ideal ↪o Set {F : Set α // IsPrimeFilter J F} :=
  OrderEmbedding.ofMapLEIff J.points fun _ _ => points_subset_points_iff hJ

end PreorderCoverage

open PreorderCoverage

/-! ## Stone: prime filters, by the prime ideal theorem -/

section Stone

variable {D : Type*} [DistribLattice D] [OrderBot D]

theorem bot_mem_coherent (I : (coherentCoverage D).Ideal) : ⊥ ∈ I.val :=
  I.property.2 ⊥ ∅ ⟨isLowerSet_empty, fun _ h => h.elim, ∅, by simp, by simp⟩ (empty_subset _)

theorem sup_mem_coherent (I : (coherentCoverage D).Ideal) {x y : D} (hx : x ∈ I.val)
    (hy : y ∈ I.val) : x ⊔ y ∈ I.val := by
  classical
  refine I.property.2 _ {z | z ≤ x ∨ z ≤ y} ⟨fun z z' hzz' hz => hz.imp hzz'.trans hzz'.trans,
    fun z hz => hz.elim (le_sup_of_le_left ·) (le_sup_of_le_right ·), {x, y}, ?_, ?_⟩ ?_
  · intro z hz
    rcases Finset.mem_insert.1 hz with rfl | hz
    · exact Or.inl le_rfl
    · exact Or.inr (Finset.mem_singleton.1 hz ▸ le_rfl)
  · simp
  · rintro z (hz | hz)
    · exact I.property.1 hz hx
    · exact I.property.1 hz hy

/-- A coherent ideal is an order ideal. -/
def toOrderIdeal (I : (coherentCoverage D).Ideal) : Order.Ideal D :=
  Order.IsIdeal.toIdeal ⟨I.property.1, ⟨⊥, bot_mem_coherent I⟩, fun x hx y hy =>
    ⟨x ⊔ y, sup_mem_coherent I hx hy, le_sup_left, le_sup_right⟩⟩

/-- The complement of a prime ideal is a point of the coherent bridge. -/
theorem isPrimeFilter_compl {P : Order.Ideal D} (hP : P.IsPrime) {a : D} (ha : a ∉ P) :
    IsPrimeFilter (coherentCoverage D) (P : Set D)ᶜ where
  isUpperSet _ _ hab hb hbP := hb (P.lower hab hbP)
  nonempty := ⟨a, ha⟩
  directed b hb c hc := ⟨b ⊓ c, fun h => (hP.mem_or_mem h).elim hb hc, inf_le_left, inf_le_right⟩
  prime c hc S := by
    rintro ⟨-, -, F, hFS, rfl⟩
    by_contra h
    refine hc (Finset.sup_induction (p := (· ∈ P)) P.bot_mem (fun _ h₁ _ h₂ => P.sup_mem h₁ h₂)
      fun f hf => ?_)
    by_contra hfP
    exact h ⟨f, hFS hf, hfP⟩

/-- In a distributive lattice the points of the coherent bridge separate the ideals: the prime
ideal theorem. -/
theorem separates_coherentCoverage : (coherentCoverage D).Separates := by
  intro I a ha
  obtain ⟨P, hP, hIP, hdisj⟩ := DistribLattice.prime_ideal_of_disjoint_filter_ideal
    (F := Order.PFilter.principal a) (I := toOrderIdeal I)
    (Set.disjoint_left.2 fun x hx hxI => ha (I.property.1 (show a ≤ x from hx) hxI))
  have haP : a ∉ P := Set.disjoint_left.1 hdisj (show a ≤ a from le_rfl)
  exact ⟨_, isPrimeFilter_compl hP haP, haP,
    Set.disjoint_left.2 fun x hx hxP => hxP (hIP (show x ∈ toOrderIdeal I from hx))⟩

/-- **Stone duality, spatial half**: the frame of coherent ideals of a distributive lattice with a
least element is the frame of opens of its space of prime filters. -/
noncomputable def stonePointsOrderEmbedding :
    (coherentCoverage D).Ideal ↪o Set {F : Set D // IsPrimeFilter (coherentCoverage D) F} :=
  pointsOrderEmbedding separates_coherentCoverage

end Stone

/-! ## Alexandrov: principal filters, no choice -/

section Alexandrov

variable {P : Type*} [PartialOrder P]

/-- The principal filter of an element is a point of the trivial bridge. -/
theorem isPrimeFilter_Ici (a : P) : IsPrimeFilter (trivialCoverage P) (Ici a) where
  isUpperSet _ _ hbc hb := le_trans hb hbc
  nonempty := ⟨a, le_rfl⟩
  directed _ _ _ _ := ⟨a, le_rfl, ‹_›, ‹_›⟩
  prime c _ S hS := by
    rcases hS
    exact ⟨c, le_rfl, ‹_›⟩

/-- For the trivial coverage the principal filters separate the lower sets. -/
theorem separates_trivialCoverage : (trivialCoverage P).Separates := fun I a ha =>
  ⟨Ici a, isPrimeFilter_Ici a, le_rfl, Set.disjoint_left.2 fun _ hx hax => ha (I.property.1 hax hx)⟩

/-- **Alexandrov duality, spatial half**: the lower sets of a partial order are the opens of its
space of points. -/
def alexandrovPointsOrderEmbedding :
    (trivialCoverage P).Ideal ↪o Set {F : Set P // IsPrimeFilter (trivialCoverage P) F} :=
  pointsOrderEmbedding separates_trivialCoverage

end Alexandrov

end Bridges.Dualities
