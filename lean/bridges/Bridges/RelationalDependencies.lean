/-
Copyright (c) 2026 Michel Hua. All rights reserved.
Released under Apache 2.0 license as described in the file LICENSE.
Authors: Michel Hua
-/
module

public import Bridges.Preorders
public import Mathlib.Order.Closure

/-!
# Functional dependencies of a relational schema as a deck

A functional dependency `X → Y` holds in a table when two rows that agree on the columns `X` agree
on the columns `Y`. A set `F` of dependencies on the columns `U` makes the sets of columns into a
preorder, with `X ≤ Y` when `F` implies `X → Y`. We read the bridges on this preorder.

* `depClosure F`: the closure operator of `F`; its closed sets are the sets of columns that
  contain the right side of each dependency of `F` whose left side they contain.
* `isClosed_iff_exists_agree`: the closed sets are the sets of columns on which two rows of a
  table satisfying `F` can agree exactly.
* `implies_iff_subset_depClosure`: `F` implies `X → Y` iff `Y` lies in the closure of `X`.
* `moritaEquivalentCat_colSets_iff`: two closure operators have equivalent presheaf topoi iff
  their closed elements form isomorphic ordered sets; `moritaEquivalentCat_schema_iff` is the case
  of two schemas.
* `moritaEquivalentCat_addSynonym`: adding a column equivalent to an existing one, such as a second
  key, does not change the topos.
* `not_moritaEquivalentCat_oneWay_bothWays`: the dependency `a → b` alone, and `a → b` with
  `b → a`, give different topoi.
* `isDeMorganTopos_colSets`, `isBooleanTopos_colSets_iff`: the topos is always De Morgan, and it
  is Boolean iff the closure of the empty set is everything.
-/

@[expose] public section

namespace LeanPool.ToposTheoreticBridges.Examples

open CategoryTheory Opposite

universe u

section ClosureOperator

variable {α β : Type u} [PartialOrder α] [PartialOrder β]

/-- The elements of `α`, ordered by `x ≤ y` when `y` lies below the closure of `x`. For sets of
columns, this says that `x` determines `y`. -/
def ColSets (_c : ClosureOperator α) : Type u := α

/-- An element of `α`, seen in `ColSets c`. -/
def ColSets.mk (c : ClosureOperator α) (x : α) : ColSets c := x

instance (c : ClosureOperator α) : Preorder (ColSets c) :=
  Preorder.lift fun x : α => OrderDual.toDual (c x)

theorem colSets_le_iff (c : ClosureOperator α) (x y : α) :
    ColSets.mk c x ≤ ColSets.mk c y ↔ y ≤ c x :=
  c.le_closure_iff.symm

/-- Identifying the elements that determine each other leaves the closed elements, in the opposite
order. -/
noncomputable def closedsDualIso (c : ClosureOperator α) :
    (c.Closeds)ᵒᵈ ≃o Antisymmetrization (ColSets c) (· ≤ ·) :=
  RelIso.ofSurjective
    (OrderEmbedding.ofMapLEIff
      (fun x : (c.Closeds)ᵒᵈ =>
        toAntisymmetrization (α := ColSets c) (· ≤ ·) (ColSets.mk c (OrderDual.ofDual x).val))
      fun x y => by
        rw [toAntisymmetrization_le_toAntisymmetrization_iff, colSets_le_iff,
          (OrderDual.ofDual x).property.closure_eq]
        exact Iff.rfl)
    fun q => by
      induction q using Quotient.inductionOn with
      | h x =>
        refine ⟨OrderDual.toDual ⟨c x, c.isClosed_closure x⟩, Quotient.sound ⟨?_, ?_⟩⟩
        · exact (colSets_le_iff c (c x) x).2 ((c.le_closure x).trans (c.le_closure _))
        · exact (colSets_le_iff c x (c x)).2 le_rfl

/-- **Morita.** The preorders of two closure operators have equivalent presheaf topoi iff the
closed elements form isomorphic ordered sets. -/
theorem moritaEquivalentCat_colSets_iff (c : ClosureOperator α) (d : ClosureOperator β) :
    MoritaEquivalentCat (ColSets c) (ColSets d) ↔ Nonempty (c.Closeds ≃o d.Closeds) := by
  rw [moritaEquivalentCat_preorder_iff_antisymmetrization]
  constructor
  · rintro ⟨φ⟩
    exact ⟨(((closedsDualIso c).trans φ).trans (closedsDualIso d).symm).dual⟩
  · rintro ⟨φ⟩
    exact ⟨((closedsDualIso c).symm.trans φ.dual).trans (closedsDualIso d)⟩

/-- The set of all columns determines every other one, so the topos is always De Morgan. -/
theorem isDeMorganTopos_colSets [OrderTop α] (c : ClosureOperator α) :
    IsDeMorganTopos ((ColSets c)ᵒᵖ ⥤ Type u) := by
  rw [isDeMorganTopos_presheaf_preorder_iff]
  have h (y : α) : ColSets.mk c ⊤ ≤ ColSets.mk c y :=
    (colSets_le_iff c _ _).2 (le_top.trans (c.le_closure ⊤))
  exact fun _ y z _ _ => ⟨ColSets.mk c ⊤, h y, h z⟩

/-- The topos is Boolean iff the empty set of columns determines all of them. -/
theorem isBooleanTopos_colSets_iff [BoundedOrder α] (c : ClosureOperator α) :
    IsBooleanTopos ((ColSets c)ᵒᵖ ⥤ Type u) ↔ c ⊥ = ⊤ := by
  rw [isBooleanTopos_presheaf_preorder_iff]
  constructor
  · intro h
    exact top_le_iff.1 ((colSets_le_iff c _ _).1
      (h (ColSets.mk c ⊤) (ColSets.mk c ⊥) ((colSets_le_iff c _ _).2 bot_le)))
  · intro h x y _
    exact (colSets_le_iff c y x).2 (le_top.trans (h.ge.trans (c.monotone bot_le)))

end ClosureOperator

section Tables

variable {U : Type u} {V : Type*}

/-- The table `T` satisfies the dependency `X → Y`. -/
def Satisfies (T : Set (U → V)) (X Y : Set U) : Prop :=
  ∀ t ∈ T, ∀ s ∈ T, (∀ a ∈ X, t a = s a) → ∀ a ∈ Y, t a = s a

/-- `C` contains the right side of each dependency of `F` whose left side it contains. -/
def IsDepClosed (F : Set (Set U × Set U)) (C : Set U) : Prop :=
  ∀ p ∈ F, p.1 ⊆ C → p.2 ⊆ C

/-- The closure operator of a set of dependencies. -/
def depClosure (F : Set (Set U × Set U)) : ClosureOperator (Set U) :=
  ClosureOperator.ofCompletePred (IsDepClosed F) fun _ hs p hp hX =>
    Set.subset_sInter fun C hC => hs C hC p hp (hX.trans (Set.sInter_subset_of_mem hC))

theorem isClosed_depClosure_iff {F : Set (Set U × Set U)} {C : Set U} :
    (depClosure F).IsClosed C ↔ IsDepClosed F C := by
  rfl

/-- Two rows of a table satisfying `F` agree on a closed set of columns. -/
theorem isDepClosed_agree {F : Set (Set U × Set U)} {T : Set (U → V)}
    (hT : ∀ p ∈ F, Satisfies T p.1 p.2) {t s : U → V} (ht : t ∈ T) (hs : s ∈ T) :
    IsDepClosed F {a | t a = s a} :=
  fun p hp hX => hT p hp t ht s hs hX

/-- A table of two rows that agree exactly on `C`. -/
def twoRows (C : Set U) : Set (U → Prop) :=
  {fun _ => True, fun a => a ∈ C}

theorem satisfies_twoRows_iff {C X Y : Set U} :
    Satisfies (twoRows C) X Y ↔ (X ⊆ C → Y ⊆ C) := by
  constructor
  · intro h hX a ha
    exact (h _ (Or.inl rfl) _ (Or.inr rfl)
      (fun b hb => (eq_true (hX hb)).symm) a ha).mp trivial
  · rintro h t (rfl | rfl) s (rfl | rfl) hts a ha
    · rfl
    · exact (eq_true (h (fun b hb => (hts b hb).mp trivial) ha)).symm
    · exact eq_true (h (fun b hb => (hts b hb).mpr trivial) ha)
    · rfl

/-- **What a closed set is.** The closed sets of `F` are the sets of columns on which two rows of a
table satisfying `F` can agree exactly. -/
theorem isClosed_iff_exists_agree {F : Set (Set U × Set U)} {C : Set U} :
    (depClosure F).IsClosed C ↔ ∃ T : Set (U → Prop), (∀ p ∈ F, Satisfies T p.1 p.2) ∧
      ∃ t ∈ T, ∃ s ∈ T, C = {a | t a = s a} := by
  rw [isClosed_depClosure_iff]
  constructor
  · intro hC
    refine ⟨twoRows C, fun p hp => satisfies_twoRows_iff.2 (hC p hp), _, Or.inl rfl, _,
      Or.inr rfl, ?_⟩
    ext a
    exact ⟨fun ha => (eq_true ha).symm, fun ha => ha.mp trivial⟩
  · rintro ⟨T, hT, t, ht, s, hs, rfl⟩
    exact isDepClosed_agree hT ht hs

/-- **Implication is closure.** `X → Y` holds in every table satisfying `F` iff `Y` lies in the
closure of `X`. -/
theorem implies_iff_subset_depClosure {F : Set (Set U × Set U)} {X Y : Set U} :
    (∀ T : Set (U → Prop), (∀ p ∈ F, Satisfies T p.1 p.2) → Satisfies T X Y) ↔
      Y ⊆ depClosure F X := by
  have hcl : IsDepClosed F (depClosure F X) :=
    isClosed_depClosure_iff.1 ((depClosure F).isClosed_closure X)
  constructor
  · intro h
    exact satisfies_twoRows_iff.1 (h _ fun p hp => satisfies_twoRows_iff.2 (hcl p hp))
      ((depClosure F).le_closure X)
  · intro h T hT t ht s hs hX
    have hC := isClosed_depClosure_iff.2 (isDepClosed_agree hT ht hs)
    exact fun a ha => (ClosureOperator.closure_min hX hC) (h ha)

/-- **Morita for schemas.** Two schemas, possibly with different columns, have equivalent topoi iff
their closed sets of columns form isomorphic ordered sets. -/
theorem moritaEquivalentCat_schema_iff {W : Type u} (F : Set (Set U × Set U))
    (G : Set (Set W × Set W)) :
    MoritaEquivalentCat (ColSets (depClosure F)) (ColSets (depClosure G)) ↔
      Nonempty ({C // IsDepClosed F C} ≃o {D // IsDepClosed G D}) :=
  moritaEquivalentCat_colSets_iff _ _

/-- The schema with one more column, `none`, and the dependencies `none → k` and `k → none`. -/
def addSynonym (F : Set (Set U × Set U)) (k : U) : Set (Set (Option U) × Set (Option U)) :=
  (fun p => (some '' p.1, some '' p.2)) '' F ∪ {({none}, {some k}), ({some k}, {none})}

theorem isDepClosed_addSynonym_iff {F : Set (Set U × Set U)} {k : U} {D : Set (Option U)} :
    IsDepClosed (addSynonym F k) D ↔ IsDepClosed F (some ⁻¹' D) ∧ (none ∈ D ↔ some k ∈ D) := by
  constructor
  · intro h
    refine ⟨fun p hp hX => ?_, fun hn => ?_, fun hk => ?_⟩
    · exact Set.image_subset_iff.1
        (h _ (Or.inl ⟨p, hp, rfl⟩) (Set.image_subset_iff.2 hX))
    · exact Set.singleton_subset_iff.1
        (h _ (Or.inr (Or.inl rfl)) (Set.singleton_subset_iff.2 hn))
    · exact Set.singleton_subset_iff.1
        (h _ (Or.inr (Or.inr rfl)) (Set.singleton_subset_iff.2 hk))
  · rintro ⟨h, hk⟩ _ (⟨p, hp, rfl⟩ | rfl | rfl) hX
    · exact Set.image_subset_iff.2 (h p hp (Set.image_subset_iff.1 hX))
    · exact Set.singleton_subset_iff.2 (hk.1 (Set.singleton_subset_iff.1 hX))
    · exact Set.singleton_subset_iff.2 (hk.2 (Set.singleton_subset_iff.1 hX))

/-- The closed sets of the two schemas correspond by forgetting the new column. -/
def addSynonymIso (F : Set (Set U × Set U)) (k : U) :
    {D // IsDepClosed (addSynonym F k) D} ≃o {C // IsDepClosed F C} where
  toFun D := ⟨some ⁻¹' D.val, (isDepClosed_addSynonym_iff.1 D.property).1⟩
  invFun C := ⟨{o | o.getD k ∈ C.val}, isDepClosed_addSynonym_iff.2 ⟨C.property, Iff.rfl⟩⟩
  left_inv D := by
    ext o
    cases o with
    | none => exact (isDepClosed_addSynonym_iff.1 D.property).2.symm
    | some a => exact Iff.rfl
  right_inv C := rfl
  map_rel_iff' {D E} := by
    refine ⟨fun h o ho => ?_, fun h a ha => h ha⟩
    cases o with
    | none =>
      exact (isDepClosed_addSynonym_iff.1 E.property).2.2
        (h (show k ∈ some ⁻¹' D.val from (isDepClosed_addSynonym_iff.1 D.property).2.1 ho))
    | some a => exact h (show a ∈ some ⁻¹' D.val from ho)

/-- **A second key changes nothing.** Adding a column equivalent to an existing column `k` gives
an equivalent topos, although the two schemas do not have the same columns. -/
theorem moritaEquivalentCat_addSynonym (F : Set (Set U × Set U)) (k : U) :
    MoritaEquivalentCat (ColSets (depClosure (addSynonym F k))) (ColSets (depClosure F)) :=
  (moritaEquivalentCat_schema_iff _ _).2 ⟨addSynonymIso F k⟩

/-- Two columns, `true` and `false`, with the dependency `true → false`. -/
def oneWay : Set (Set Bool × Set Bool) := {({true}, {false})}

/-- Two columns that determine each other. -/
def bothWays : Set (Set Bool × Set Bool) := {({true}, {false}), ({false}, {true})}

/-- **The direction of a dependency is seen by the topos.** With `true → false` alone there are
three closed sets, `∅`, `{false}` and both columns; with the converse as well there are two. -/
theorem not_moritaEquivalentCat_oneWay_bothWays :
    ¬ MoritaEquivalentCat (ColSets (depClosure oneWay)) (ColSets (depClosure bothWays)) := by
  rw [moritaEquivalentCat_schema_iff]
  rintro ⟨φ⟩
  let x : {C // IsDepClosed oneWay C} := ⟨∅, by rintro _ rfl h; simp at h⟩
  let y : {C // IsDepClosed oneWay C} := ⟨{false}, by rintro _ rfl h; simp at h⟩
  let z : {C // IsDepClosed oneWay C} := ⟨Set.univ, fun _ _ _ => Set.subset_univ _⟩
  have hxy : x < y := by
    refine Subtype.mk_lt_mk.2 ?_
    simp
  have hyz : y < z := by
    refine Subtype.mk_lt_mk.2 (Set.ssubset_univ_iff.2 fun h => ?_)
    simpa using h.ge (Set.mem_univ true)
  have hfull (D : {D // IsDepClosed bothWays D}) (hD : D.val.Nonempty) : D.val = Set.univ := by
    obtain ⟨b, hb⟩ := hD
    have h₁ := D.property _ (Or.inl rfl)
    have h₂ := D.property _ (Or.inr rfl)
    simp only [Set.singleton_subset_iff] at h₁ h₂
    refine Set.eq_univ_of_forall fun a => ?_
    cases a <;> cases b <;> first | exact hb | exact h₁ hb | exact h₂ hb
  have hy : (φ y).val.Nonempty := by
    obtain ⟨b, hb, -⟩ := Set.exists_of_ssubset (Subtype.coe_lt_coe.2 (φ.strictMono hxy))
    exact ⟨b, hb⟩
  have hlt : (φ y).val ⊂ (φ z).val := Subtype.coe_lt_coe.2 (φ.strictMono hyz)
  rw [hfull _ hy] at hlt
  exact hlt.2 (Set.subset_univ _)

end Tables

end LeanPool.ToposTheoreticBridges.Examples
