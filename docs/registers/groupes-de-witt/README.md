# *Groupes de Witt et formes quadratiques, groupes formels* — register

A. Grothendieck, folder 133 of the Montpellier archive, « [Groupes de Witt et formes quadratiques,
groupes formels] : notes manuscrites (s.d.), tirés à part (1974) » (the title is the archivists',
in brackets; the archive dates the folder « 1974-[à partir de 1975] »). 53 leaves, 38 pages in his
hand transcribed. One chapter: every labelled statement of the folder with a verdict. The work is
tracked in [issue #319](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/319)
(folder 133 of the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the method is that of
[#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) and
[#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…` is a path there, and an issue or pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/133/batch-0{1,2,3}.fr.tex` in
   [this repository](../../../transcripts/133/).
2. The second transcription of an independent edition, page by page in French: its Book II for
   pp. 1–28, its Book I for pp. 34–53 (scan number = our page + 1, checked on pp. 18, 24, 28, 35,
   43 and 50). It has no page of the go run (pp. 29–33).
3. Our modernised reading, `transcripts/133/133.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile `archives/batches/133/` for disputed places (pp. 18, 24, 29 viewed for this
   register; pp. 20, 23, 28, 36, 37, 45 for the answers to the review; nothing cropped or
   committed).
5. The findings of the edition on folder 133 (`src/content/findings.ts`):
   `133-centre-and-derived-group-from-two-crossed-modules`, `133-affine-quotient-not-constructible`,
   `133-laborde-offprints-after-witt-run`, `133-dating-cannot-support-precedence`.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Witt groups, finite $G$-sets, go, formal groups | 133 | [chapter-1-folder-133.md](chapter-1-folder-133.md) | [`Grothendieck/LinearAlgebra/Folder133Witt.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/LinearAlgebra/Folder133Witt.lean), [`Grothendieck/Combinatorics/Folder133FiniteSets.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder133FiniteSets.lean), [`Grothendieck/Combinatorics/Folder133Go.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder133Go.lean), [`Grothendieck/GroupTheory/Folder133Groups.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/GroupTheory/Folder133Groups.lean), [`Grothendieck/GroupTheory/Folder133.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/GroupTheory/Folder133.lean) |

The chapter document has five sections: what the chapter does (and what Mathlib has and lacks);
setting and notation; the results in the order of the pages, every labelled statement numbered
`133.1`, `133.2`, …; the status table; divergences and doubts. Leaves that are not his text are
listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the register *Théorie des motifs*:

- **proved**: the statement holds as the page gives it, proved in Lean (or in Mathlib, said so);
- **corrected**: the original form is refuted in Lean and a corrected form is proved;
- **refuted**: a counterexample is in Lean (a step by hand is said in the row);
- **partial**: part of the statement is proved; the notes say what is missing;
- **not formalised**: looked at and left out of Lean, with the reason;
- **conjecture**: he states it as a conjecture or asks it as a question; the row says what is
  known;
- **reading to check**: the two transcriptions differ, or a symbol that matters is doubtful.

For statements nobody has started: **ready**, **gap**, **suspect** (none left here).

### Totals

Counted from the chapter's status table (GAP #314 and #325, edition commit of 22 December 2026,
after the answers to the review: 133.2 *proved* → *not formalised*, new row 133.70a);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks each row and the Total.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 133 | 16 | 2 | 5 | 14 | 49 | 7 | 8 | · | · | · | 101 |
| **Total** | **16** | **2** | **5** | **14** | **49** | **7** | **8** | **·** | **·** | **·** | **101** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and the second one
  differ, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review (22 December 2026), with
  its « Answers » section.

## Checking

From the root of the edition, with a checkout of GAP next to it (or `--gap PATH`, or `GAP_DIR`):

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table is
declared in `Grothendieck/*/Folder133*.lean` in GAP, and that the totals above agree with the
status table.
