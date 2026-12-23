# *Théorie des motifs* — register

A. Grothendieck, folders 10 to 18 of the Montpellier archive, the group « Théorie des motifs » of
the inventory: notes, typescripts and letters dated by the archive between 1958 and about 1977.
Folder 17 is not in our corpus; the other eight hold 946 leaves. This folder holds what is read
rather than compiled: one register per folder, the map of the conjectures, the errata, and the
review. The work is tracked in
[issue #235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235); the method is
that of [issue #203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) and of
[`docs/registers/geometrie-des-formes/`](../geometrie-des-formes/README.md). The Lean files are in
[GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs) (GAP):
a path `Grothendieck/…` is a path there, and an issue or pull request number (#235, …) is one of
GAP. The register itself lives in the edition, under `docs/registers/`.

## Sources

1. Our transcription, what is on the page: `transcripts/N/batch-*.fr.tex` in
   [this repository](../../../transcripts/).
2. The second transcription, Book II (*Cohomology and motives*) of an independent edition, page by
   page in French (scan number = our page + 1, checked again at the start of each folder; some
   pages of folder 10 are in its Book I).
3. Our modernised reading, `transcripts/N/N.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. For proofs and cross-checks only, never for what he states: Tome II.B (*The Climb to the
   Motives*) of the same edition, working version of 15 December 2026, an AI-produced exposition
   with no human review.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page. Much of the text is conjectural: a conjecture is never a theorem here and never an
axiom, and the register says which conjecture a statement uses.

## Chapters

The chapter numbers are ours; he did not number these folders.

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Tensor categories and Tannaka duality | 10 | [chapter-1-tensor-categories.md](chapter-1-tensor-categories.md) | [`Grothendieck/RepresentationTheory/Folder10.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RepresentationTheory/Folder10.lean) |
| 2. Correspondences and Poincaré algebras | 11 | [chapter-2-correspondences.md](chapter-2-correspondences.md) | [`Grothendieck/AlgebraicGeometry/Folder11.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder11.lean), [`Grothendieck/AlgebraicGeometry/Folder11GradedPoincare.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder11GradedPoincare.lean), [`Grothendieck/AlgebraicGeometry/Folder11Correspondences.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder11Correspondences.lean), [`Grothendieck/AlgebraicGeometry/Folder11Bivariant.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder11Bivariant.lean), [`Grothendieck/AlgebraicGeometry/Folder11Poincare.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder11Poincare.lean) |
| 3. The category of motives, weights and levels | 12 | [chapter-3-category-of-motives.md](chapter-3-category-of-motives.md) | [`Grothendieck/AlgebraicGeometry/Folder12ImmersionLevel.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder12ImmersionLevel.lean), [`Grothendieck/AlgebraicGeometry/Folder12Weights.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder12Weights.lean), [`Grothendieck/AlgebraicGeometry/Folder12Forms.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder12Forms.lean) |
| 4. Motivic Galois group, Hodge group, periods | 13 | [chapter-4-motivic-galois-group.md](chapter-4-motivic-galois-group.md) | [`Grothendieck/AlgebraicGeometry/Folder13.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder13.lean), [`Grothendieck/AlgebraicGeometry/Folder13Hodge.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder13Hodge.lean), [`Grothendieck/AlgebraicGeometry/Folder13Connections.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder13Connections.lean), [`Grothendieck/AlgebraicGeometry/Folder13DoubleLattices.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder13DoubleLattices.lean) |
| 5. Algebraic cycles and Albanese equivalence | 14 | [chapter-5-algebraic-cycles.md](chapter-5-algebraic-cycles.md) | [`Grothendieck/AlgebraicGeometry/Folder14AlbaneseProduct.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder14AlbaneseProduct.lean), [`Grothendieck/AlgebraicGeometry/Folder14Effectivity.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder14Effectivity.lean), [`Grothendieck/AlgebraicGeometry/Folder14Cycles.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder14Cycles.lean), [`Grothendieck/AlgebraicGeometry/Folder14Exterior.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder14Exterior.lean), [`Grothendieck/AlgebraicGeometry/Folder14Cones.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder14Cones.lean) |
| 6. Arithmetic theory | 15 | [chapter-6-arithmetic-theory.md](chapter-6-arithmetic-theory.md) | [`Grothendieck/NumberTheory/Folder15WeilNumbers.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder15WeilNumbers.lean), [`Grothendieck/NumberTheory/Folder15Arithmetic.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder15Arithmetic.lean) |
| 7. Hard Lefschetz and the standard conjectures | 16 | [chapter-7-hard-lefschetz.md](chapter-7-hard-lefschetz.md) | [`Grothendieck/AlgebraicGeometry/Folder16.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder16.lean), [`Grothendieck/AlgebraicGeometry/Folder16Primitive.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder16Primitive.lean), [`Grothendieck/AlgebraicGeometry/Folder16Problem5.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder16Problem5.lean), [`Grothendieck/AlgebraicGeometry/Folder16Graduation.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder16Graduation.lean), [`Grothendieck/AlgebraicGeometry/Folder16Formulaire.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder16Formulaire.lean), [`Grothendieck/AlgebraicGeometry/Folder16Proposition49.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder16Proposition49.lean) |
| 8. Motives and Hodge theory | 18 | [chapter-8-hodge-theory.md](chapter-8-hodge-theory.md) | [`Grothendieck/AlgebraicGeometry/Folder18.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder18.lean), [`Grothendieck/AlgebraicGeometry/Folder18Coboundary.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder18Coboundary.lean), [`Grothendieck/AlgebraicGeometry/Folder18Lattices.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder18Lattices.lean), [`Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder18RealFrobenius.lean) |

A chapter document has five sections: what the chapter does (and what Mathlib has and lacks);
setting and notation; the results in the order of the pages, every labelled statement numbered
`N.1`, `N.2`, … whether formalised or not; the status table; divergences and doubts. Leaves that
are not his text, or belong to another text, are listed in the chapter, outside the count.

### His two plans

He left two plans in these folders. The chapters above follow the folders, the order of the
archive, and not either plan: the folders also hold work that neither plan names, such as hard
Lefschetz (16) and the formalism of correspondences (11). The tables place each item of his plans
in our chapters, from his titles only; a statement's own row says where it belongs once its
chapter is read.

**The treatise on ⊗-categories in nine chapters** (10, p. 114; the contents of his chapter 1 on
pp. 115–116):

| His chapter | Our chapters |
|---|---|
| 1. Generalities on ⊗ operations on a category | 1 (folder 10) |
| 2. ⊗-categories with fibre functor, coalgebras, Tannaka duality | 1 |
| 3. Examples, detailed dictionary | 1 |
| 4. Filtrations on a fibre functor | 1 |
| 5. Structure of ⊗-categories in terms of gerbes | 6 (folder 15: gerbes with commutative band) |
| 6. Polarisation of a ⊗-category, Hodge groups | 1 (polarisations), 4 (folder 13) |
| 7. ⊗-categories with reductive band, classification over ℝ | 4, in part |
| 8. Hodge structures, Mumford–Tate groups, modular spaces | 4, 8 (folders 13, 18) |
| 9. Questions of effectivity | 5 (folder 14: effectivity structures) |

His margin adds three possible chapters: the noncommutative case, a variant for triangulated
categories, and Picard categories. Folder 10, pp. 32–57, is not part of this treatise: it is a
typescript of SGA 3, Exposé VI$_B$ (J.-E. Bertin), §§ 10–11, corrected by hand, outside the count
(checked against the published exposé; [chapter 1](chapter-1-tensor-categories.md), « Outside the
count »).

**The list « Motifs » in 19 points** (12, p. 20; the numbers are his):

| His points | Our chapters |
|---|---|
| 1)–11): ℳ⁺(X), variances, X = lim Xᵢ, T_ℓ, ℚ_ℓ(−n), ℳ(X), Hom and RHom, constant and twisted motives and characteristic polynomials (« pol. car. »), filtrations, the rings M⁺(X) and M(X), levels | 3 (folder 12) |
| 12) L(K) → M⁺(K) and birational invariants | 3, 5 |
| 13) geometric characterisation of the filtrations (Tate conjecture) | 3, 5 |
| 14) Galois invariants, commutation theorems | 6 |
| 15) absolute cohomology of motives | 3 |
| 16) relation with relative gr and abelian varieties over a scheme of finite type | 3 |
| 17) positive forms | 3, 7 |
| 18) motives and L-functions | 6 |
| 19) relation with Hodge cohomology | 8 |

## Status

The status of a statement is held in its chapter's status table and nowhere else.

- **proved**: the statement holds as the page gives it (in the reading's current notation), proved
  in Lean;
- **corrected**: the original form is refuted in Lean and a corrected form is proved;
- **refuted**: a counterexample is in Lean;
- **partial**: part of the statement is proved; the notes say what is missing;
- **not formalised**: looked at and left out of Lean, with the reason;
- **conjecture**: he states it as a conjecture, or it depends on one; the chapter names it and says
  whether it has been settled since;
- **reading to check**: the two transcriptions differ, or a symbol that matters is doubtful.

For statements nobody has started, what the sources lead one to expect: **ready**, the page or
the reading gives a proof or a clear argument; **gap**, the proof is missing or incomplete there,
or the statement is only wished for; **suspect**, there is a reason to think it false as written
(a hand counterexample stays *suspect* until it is in Lean). These describe the sources, not a
check.

### Totals

Counted from the eight status tables at the end of step 0 of #235; [`scripts/check_register.py`](../../../scripts/check_register.py)
checks each row and the Total against the chapters.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 11 | 1 | 9 | 34 | 99 | 24 | 12 | · | · | · | 190 |
| 11 | 15 | 2 | · | 13 | 2 | · | · | 1 | · | · | 33 |
| 12 | 2 | 5 | 2 | 16 | 37 | 55 | 3 | · | · | · | 120 |
| 13 | 3 | 1 | · | 6 | 17 | 18 | · | · | · | · | 45 |
| 14 | 3 | · | · | 10 | 50 | 21 | 2 | · | · | · | 86 |
| 15 | 8 | · | 1 | 22 | 108 | 26 | 1 | · | · | · | 166 |
| 16 | 27 | 3 | 3 | 13 | 4 | 1 | 1 | · | · | · | 52 |
| 18 | 2 | · | 3 | 12 | 12 | 11 | 5 | · | · | · | 45 |
| **Total** | **71** | **12** | **18** | **126** | **329** | **156** | **24** | **1** | **·** | **·** | **737** |

## Conjectures, errata and review

- [conjectures.md](conjectures.md): every conjecture of the eight folders, where it is stated, the
  implications he claims, what is proved in Lean and what is known today (step 10 of #235).
- [errata.md](errata.md): every false or incomplete statement found so far.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book II differ,
  and which reading was kept.
- `review/chapter-N.md`: one review per chapter, by a fresh reader who wrote none of its Lean,
  once the chapter's step of the plan is done (date, reader, commit reviewed, then one line per
  statement: *faithful*, *faithful with remarks*, or *to correct*).

## Checking

From the root of the edition, with a checkout of GAP next to it (or `--gap PATH`, or `GAP_DIR`):

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks, for this folder and for `docs/registers/geometrie-des-formes/`, that every Lean name cited
on a **Lean:** line or in the Lean column of a status table is declared in the folder's Lean files
in GAP (here `Grothendieck/*/Folder10*.lean` to `Folder18*.lean`), and that the totals written in the
README agree with the status tables.
