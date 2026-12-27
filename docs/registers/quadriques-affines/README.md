# *Quadriques affines, extensions quadratiques* — register

A. Grothendieck, folder 77 of the Montpellier archive, « Quadriques affines, extensions
quadratiques : notes manuscrites (s.d.) », dated by the inventory « à partir de 1977 »: 157 pages,
145 transcribed. Quadratic forms and quadratic algebras over an arbitrary base and what changes at
the prime `2`: rank-2 forms and the reflections of a conic, the conic circumscribed to a regular
polygon, the classification of quadratic covers (`2` invertible, characteristic `2`, the mixed
case), the universal discriminant, the sphere as a Weil restriction, biregular affine quadrics,
isotropic flag schemes, the Arf cover and `SO(q)`. The work is tracked in
[issue #335](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/335) (folder 77 of
the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the
method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/77/batch-01.fr.tex` to
   `batch-08.fr.tex` in [this repository](../../../transcripts/77/) (`\page{P}`).
2. The second transcription, Book IV of an independent edition, page by page in French
   (`raw/clean_book/IV/pages/fr/77/77_scanPPP.tex`, scan number = our page + 1, checked on
   pp. 10, 12, 15, 18, 77, 81, 85, 116 and 123). Read only.
3. Our modernised reading, `transcripts/77/77.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The findings of the edition on folder 77 (`src/content/findings.ts`), among them
   `77-odd-rank-half-discriminant`, `77-universal-even-rank-discriminant-mod-4`,
   `77-biregular-affine-quadric-symmetry`, `77-affine-quadric-weil-restriction` and
   `77-discriminant-extension-across-2`.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person (pp. 85 and 89 were checked on the facsimile by a reader, #35;
pp. 10, 15, 81, 100, 119, 149 and 154 were viewed for the answers to the fresh-reader review).
The statements are summarised in our words; the exact wording is on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Affine quadrics, quadratic extensions | 77 | [chapter-1-affine-quadrics.md](chapter-1-affine-quadrics.md) | [`Grothendieck/RingTheory/Folder77.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder77.lean), [`Grothendieck/LinearAlgebra/Folder77Conics.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/LinearAlgebra/Folder77Conics.lean), [`Grothendieck/LinearAlgebra/Folder77Biregular.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/LinearAlgebra/Folder77Biregular.lean), [`Grothendieck/RingTheory/Folder77Extensions.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder77Extensions.lean), [`Grothendieck/LinearAlgebra/Folder77Orthogonal.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/LinearAlgebra/Folder77Orthogonal.lean), [`Grothendieck/RingTheory/Folder77Mixed.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder77Mixed.lean) |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `77.1`, `77.2`, …; the status table; divergences and doubts.
Leaves that are not his text and struck passages are listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 (GAP #334, and #345 with the answers to the
fresh-reader review, 23 December 2026; #433, 26 December 2026: 77.77a *reading to check* →
*partial*; #537 and #538, 27 December 2026: 77.6, 77.9, 77.10, 77.11, 77.19 *not formalised* →
*partial*; #542: 77.45, 77.53 *not formalised* → *partial*; #544: 77.92, 77.104, 77.105, 77.117 *not
formalised* → *partial*, 77.111 *not formalised* → *proved*); [`scripts/check_register.py`](../../../scripts/check_register.py) checks the row
against the chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 77 | 35 | 4 | 1 | 40 | 70 | · | 3 | · | · | · | 153 |
| **Total** | **35** | **4** | **1** | **40** | **70** | **·** | **3** | **·** | **·** | **·** | **153** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1, with its
  answers (#335, GAP #345).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table.
