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
4. The facsimile, `archives/batches/76/`, consulted for pp. 58 and 61.
5. The finding of the edition on folder 76 (`src/content/findings.ts`),
   `76-flag-presheaf-gset-lemma`, whose Lean (`Folder76.lean`) predates this register.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Cellular n-maps and the combinatorial cube | 76 | [chapter-1-cellular-maps.md](chapter-1-cellular-maps.md) | [`Grothendieck/Combinatorics/Folder76.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76.lean), [`Grothendieck/Combinatorics/Folder76Orientations.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76Orientations.lean), [`Grothendieck/Combinatorics/Folder76Hyperoctahedral.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder76Hyperoctahedral.lean), [`Grothendieck/GroupTheory/Folder76FiniteGroups.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/GroupTheory/Folder76FiniteGroups.lean), [`Grothendieck/Geometry/Folder76Projective.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder76Projective.lean), [`Literature/Combinatorics/Alderliefste2612_00478TwoDarts.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Literature/Combinatorics/Alderliefste2612_00478TwoDarts.lean); pending: `Grothendieck/Combinatorics/Folder76CubeFaces.lean` ([GAP PR #343](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/343), open) |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `76.1`, `76.2`, …; the status table; divergences and doubts.
Leaves that are not his text and struck passages are listed in the chapter, outside the count.

GAP PR #343 is not merged: it pins a fork of lean-pool until the KalaiD5 library it uses is
merged upstream. The eight rows it settles (faces ↔ partial sections, the antipody on faces,
`c_d`, Euler–Poincaré) are *ready*, with their Lean names in the Notes column, marked « pending
GAP PR #343 »; they move to the Lean column, and their status to *proved*, once it is merged.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 (GAP #354, #355, 23 December 2026);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks the row against the
chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 76 | 12 | 1 | 2 | 19 | 69 | · | 1 | 8 | · | · | 112 |
| **Total** | **12** | **1** | **2** | **19** | **69** | **·** | **1** | **8** | **·** | **·** | **112** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  differ on a statement, and which reading was kept.
- The fresh-reader review of chapter 1 is step 2 of #356, not yet done.

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table. The names pending
GAP PR #343 are in the Notes column and are not checked.
