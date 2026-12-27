# *Complexes cubiques* — register

A. Grothendieck, folder 74 of the Montpellier archive, « Complexes cubiques : notes manuscrites
(s.d.) », dated by the inventory « à partir de 1976 »: 135 pages, 117 with mathematics. The
« complexes cubiques » are not cubical complexes: they are the graph of the twenty-seven lines of
a cubic surface (two lines linked when they meet) and the graphs that share its axioms — every
edge in exactly one triangle, every vertex off a triangle linked to exactly one of its vertices —
which are the generalised quadrangles of order `(2, c)`, `c = 1, 2, 4` (the pavé `3 × 3`, the
fifteen duads of a six-set, the 27 lines; the name is not on the pages). Around them: ternary
relations and loops, central extensions over `𝔽₂`, triads, hexagons and pavés of the 27 lines,
coverings and polygons, the symmetries `σ_t` of a triangle and the group they generate, the
counts of embedded substructures. The work is tracked in
[issue #349](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/349) (folder 74 of
the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the
method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/74/batch-01.fr.tex` to
   `batch-07.fr.tex` in [this repository](../../../transcripts/74/) (`\page{P}`).
2. The second transcription, Book IV of an independent edition, page by page in French
   (`raw/clean_book/IV/pages/fr/74/74_scanPPP.tex`, scan number = our page + 1, checked on
   pp. 5, 10, 12, 16, 28, 52, 64, 83, 86, 106, 107, 119, 120 and 128). Read only.
3. Our modernised reading, `transcripts/74/74.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile, `archives/batches/74/`, consulted for pp. 28, 46–47, 52, 57–58, 68–70, 83, 106,
   110, 113 and 128.
5. The finding of the edition on folder 74 (`src/content/findings.ts`),
   `74-gq2t-latin-square-reduction`, whose Lean (`Folder74.lean`) predates this register.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Generalised cubic complexes | 74 | [chapter-1-cubic-complexes.md](chapter-1-cubic-complexes.md) | [`Grothendieck/Combinatorics/Folder74.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74.lean), [`Grothendieck/Combinatorics/Folder74Loops.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Loops.lean), [`Grothendieck/Combinatorics/Folder74Symmetries.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Symmetries.lean), [`Grothendieck/Combinatorics/Folder74Lines.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Lines.lean), [`Grothendieck/Combinatorics/Folder74Counts.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Counts.lean), [`Grothendieck/Combinatorics/Folder74Hexagons.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Hexagons.lean), [`Grothendieck/Combinatorics/Folder74Transitive.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Transitive.lean), [`Grothendieck/Combinatorics/Folder74Orders.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Orders.lean), [`Grothendieck/Combinatorics/Folder74Shadows.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Shadows.lean), [`Grothendieck/Combinatorics/Folder74Categories.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Categories.lean), [`Grothendieck/Combinatorics/Folder74Positions.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Positions.lean), [`Grothendieck/Combinatorics/Folder74Groups.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Groups.lean), [`Grothendieck/Combinatorics/Folder74Stabilisers.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Stabilisers.lean), [`Grothendieck/Combinatorics/Folder74Couples.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Couples.lean), [`Grothendieck/Combinatorics/Folder74Trihexagon.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Trihexagon.lean), [`Grothendieck/Combinatorics/Folder74Squares.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Squares.lean), [`Grothendieck/Combinatorics/Folder74Orbits.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Orbits.lean), [`Grothendieck/Combinatorics/Folder74Types.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Types.lean), [`Grothendieck/Combinatorics/Folder74SmallHexagons.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74SmallHexagons.lean), [`Grothendieck/Combinatorics/Folder74Bands.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Bands.lean), [`Grothendieck/Combinatorics/Folder74System.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74System.lean), [`Grothendieck/Combinatorics/Folder74Labels.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Labels.lean), [`Grothendieck/Combinatorics/Folder74OppPairs.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74OppPairs.lean), [`Grothendieck/Combinatorics/Folder74Coverings.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Coverings.lean), [`Grothendieck/Combinatorics/Folder74Opposite.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder74Opposite.lean) |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `74.1`, `74.2`, …; the status table; divergences and doubts.
Leaves that are not his text and struck passages are listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 (GAP #348, #351 and #352 answering the fresh-reader
review, then #398, #403, #405, #407, #409, #410, #411, 23 December 2026, #444, 26 December, and #464, #496, #503, #506, #510, #513, #520, #524, #534, #536, 27 December; 74.20 left the count on 24 December, p. 28 being barred); [`scripts/check_register.py`](../../../scripts/check_register.py) checks the row
against the chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 74 | 59 | 6 | · | 23 | 50 | · | 3 | · | · | · | 141 |
| **Total** | **59** | **6** | **·** | **23** | **50** | **·** | **3** | **·** | **·** | **·** | **141** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1 (#349), with
  the answers to it at the end.

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table.
