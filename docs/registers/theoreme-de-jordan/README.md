# *Théorème de Jordan* — register

A. Grothendieck, folder 71 of the Montpellier archive, « Théorème de Jordan : notes manuscrites »
(dated by the archive « à partir de 1976 »; the group « Géométrie et topologie combinatoire »,
folders 69–89): 47 pages, 35 transcribed. The folder is about the Jordan **curve** theorem —
a polygon, or a simple closed curve, cuts the plane into an inside and an outside — and not about
Jordan's theorem on finite linear groups. It holds his own working leaves and a mémoire in
another hand (signed and dated 15 July 1976, paginated I–XIX) that he read and annotated. The
work is tracked in GAP issue [#316](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/316) (one issue per folder of the list of
[#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the method is
that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) and
[#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files are
in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs) (GAP):
a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/71/batch-01.fr.tex` to `batch-03.fr.tex`
   in [this repository](../../../transcripts/71/).
2. The second transcription, Book V of an independent edition, page by page in French (scan
   number = our page + 1, checked on pp. 7, 9, 13; it also transcribes the mémoire).
3. Our modernised reading, `transcripts/71/71.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile `archives/batches/71/`, consulted for the disputed places (pp. 5, 7, 9, 10, 11,
   16, 29, 35).

The page decides. Sources 1 and 2 are two machine readings of it, neither checked throughout by a
person. The statements are summarised in our words; the exact wording is on the page. The
mémoire is another author's text: its definitions and lemmas are named as our transcription
names them and are not counted; his marks on it are counted. Its author is not named here.

## Chapters

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. The Jordan curve theorem | 71 | [chapter-1-jordan-curve.md](chapter-1-jordan-curve.md) | [`Grothendieck/Topology/Folder71.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Topology/Folder71.lean), [`Grothendieck/Topology/Folder71Polygons.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Topology/Folder71Polygons.lean), [`Grothendieck/GroupTheory/Folder71Hurwitz.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/GroupTheory/Folder71Hurwitz.lean) |

The chapter has five sections, as in the other registers: what the chapter does (and what
Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `71.1`, `71.2`, …; the status table; divergences and doubts. Leaves
that are not his text are listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the *Théorie des motifs* register: **proved**, **corrected**, **refuted**, **partial**,
**not formalised** (with the reason), **conjecture**, **reading to check** (the two
transcriptions differ, or a symbol that matters is doubtful), and, for statements nobody has
settled in Lean on GAP main, **ready** (the page or the reading gives a proof), **gap**,
**suspect** (a reason, or a counterexample not yet merged, to think it false as written).

### Totals

Counted from the status table; [`scripts/check_register.py`](../../../scripts/check_register.py)
checks the row against the chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 71 | 7 | 3 | · | 5 | 26 | · | 4 | · | · | · | 45 |
| **Total** | **7** | **3** | **·** | **5** | **26** | **·** | **4** | **·** | **·** | **·** | **45** |

## Errata and review

- [errata.md](errata.md): the false or incomplete statements found, and the misprints that change
  a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription, the second one
  and the facsimile differ, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review (22 December 2026) and its
  answers (GAP [#326](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/326)).

## Checking

From the root of the edition, with a checkout of GAP next to it (or `--gap PATH`, or `GAP_DIR`):

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```
