# *n-cartes cellulaires* — register

A. Grothendieck, folder 76 of the Montpellier archive, « n-cartes cellulaires : notes manuscrites
(s.d.) », dated « [vers 1977] » by the transcription: 62 pages, 54 with mathematics. Two drafts of
one question — how to describe a cell decomposition of a space by finite sets with operators: a
graded poset of cells with the « diamond » axioms, its maximal flags under the cartographic group,
flag geometries and semi-simplicial sets, admissible filtrations and the functors `E_n` — then a
model case worked in full, the combinatorial cube `C(𝔹, σ)` of a set with a free involution (its
faces, automorphisms, flags, orientations, conjugacy classes, and the quotient of its boundary by
the antipody). The work is tracked in
[issue #356](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/356) (folder 76 of
the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the
method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/76/batch-01.fr.tex` to
   `batch-04.fr.tex` in [this repository](../../../transcripts/76/) (`\page{P}`).
2. The second transcription, Book IV of an independent edition, page by page in French
   (`raw/clean_book/IV/pages/fr/76/76_scanPPP.tex`, scan number = our page + 1, the missing scans
   being the blank pages; checked on pp. 2, 6, 8, 22–25, 38, 45, 47 and 49–62). Read only.
3. Our modernised reading, `transcripts/76/76.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile, `archives/batches/76/` (or `archives/raw/76.pdf`, PDF page = our page + 1),
   consulted for pp. 38, 50, 57, 58, 60, 61 and 62 (view only).
5. The finding of the edition on folder 76 (`src/content/findings.ts`),
   `76-flag-presheaf-gset-lemma`, whose Lean (`Folder76.lean`) predates this register.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Cellular n-maps and the combinatorial cube | 76 | [chapter-1-cellular-maps.md](chapter-1-cellular-maps.md) | [`Grothendieck/Combinatorics/Folder76.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76.lean), [`Grothendieck/Combinatorics/Folder76Orientations.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76Orientations.lean), [`Grothendieck/Combinatorics/Folder76Hyperoctahedral.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76Hyperoctahedral.lean), [`Grothendieck/GroupTheory/Folder76FiniteGroups.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/GroupTheory/Folder76FiniteGroups.lean), [`Grothendieck/Geometry/Folder76Projective.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder76Projective.lean), [`Grothendieck/Combinatorics/Folder76CubeFaces.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76CubeFaces.lean), [`Grothendieck/Combinatorics/Folder76CubeAutomorphisms.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76CubeAutomorphisms.lean), [`Grothendieck/Combinatorics/Folder76Characterisations.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76Characterisations.lean); the two-dart example [`Literature/Combinatorics/Alderliefste2612_00478TwoDarts.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Literature/Combinatorics/Alderliefste2612_00478TwoDarts.lean) is a check of an AI-produced paper (checked by no person), named in the Notes only |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `76.1`, `76.2`, …; the status table; divergences and doubts.
Leaves that are not his text and struck passages are listed in the chapter, outside the count.

GAP #343 (the faces of the cube, on lean-pool's KalaiD5, now pinned upstream) was merged during
the review; GAP #391 adds what the review found missing (the order of p. 49, the facets, faces
are cubes, the injection into `P(E)`, the corrected form of p. 62). The eight rows that were
*ready* are *proved*. GAP #394 (step 4 of #356) adds the orientation character, the action on
the diagonals and the Corollary `Aut⁺(C₃) ≃ 𝔖₄` of p. 61, the ten conjugacy classes of `Aut(C₃)`
with the page's margins, the `GP(2)` case of p. 45, and, for p. 2 and the second remark of
p. 25, one direction of each characterisation with an example against the other (statements
about a reading, not counted false).

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 (GAP #343, #354, #355, #391, #394, 23 December 2026);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks the row against the
chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 76 | 25 | 2 | 1 | 19 | 64 | · | 1 | · | · | · | 112 |
| **Total** | **25** | **2** | **1** | **19** | **64** | **·** | **1** | **·** | **·** | **·** | **112** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1 (step 2 of
  #356) and its answers (step 3).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table. Names in the Notes
column (helpers, the two-dart check) are not checked.
