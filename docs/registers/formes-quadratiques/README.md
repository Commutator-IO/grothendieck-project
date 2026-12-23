# *Formes quadratiques* — register

A. Grothendieck, folder 84 of the Montpellier archive, « [Formes quadratiques] : notes
manuscrites (s.d.) » (the title is the archivists', in brackets; the archive dates the folder
« [à partir de 1982-vers 1986] »). 192 facsimile pages, 152 transcribed. One chapter: every
labelled statement of the folder with a verdict. The work is tracked in
[issue #333](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/333) (folder 84 of the list of
[#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) and
[#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). Folder 84 pairs with folder 133
([*Groupes de Witt*](../groupes-de-witt/README.md)). The Lean files are in
[GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs) (GAP): a path `Grothendieck/…` is a path there, and an issue
or pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/84/batch-01.fr.tex` to
   `batch-10.fr.tex` in [this repository](../../../transcripts/84/).
2. The second transcription of an independent edition, page by page in French: its Book IV,
   `raw/clean_book/IV/pages/fr/84/84_scanPPP.tex` (scan number = our page + 1, checked on
   pp. 35, 54, 63, 91 and 119 by the sheet numbers it records). Read only; an AI-produced
   reading, a check and not evidence.
3. Our modernised reading, `transcripts/84/84.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile `archives/batches/84/` for disputed places (pp. 35, 54 and 91 viewed for this
   register, pp. 35, 54, 63 and 119 for its review; nothing cropped or committed).
5. The findings of the edition on folder 84 (`src/content/findings.ts`):
   `84-product-quadratic-algebras-formula`, `84-product-coinvariants-one-etale`,
   `84-two-regular-triplet-classification`, `84-chi-trivialised-extension-product`,
   `84-leaves-35-38-reversed`.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Binary forms, quadratic covers, contracted products | 84 | [chapter-1-folder-84.md](chapter-1-folder-84.md) | [`Grothendieck/RingTheory/Folder84.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder84.lean), [`Grothendieck/RingTheory/Folder84Conjugation.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder84Conjugation.lean), [`Grothendieck/RingTheory/Folder84Coordinates.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder84Coordinates.lean) |

The chapter document has five sections: what the chapter does (and what Mathlib has and lacks);
setting and notation; the results in the order of the pages, every labelled statement numbered
`84.1`, `84.2`, …; the status table; divergences and doubts. Leaves that are not his text are
listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the register *Théorie des motifs*:

- **proved**: the statement holds as the page gives it, proved in Lean (or in Mathlib, said so);
- **corrected**: the original form is refuted in Lean and a corrected form is proved;
- **refuted**: a counterexample is in Lean;
- **partial**: part of the statement is proved; the notes say what is missing;
- **not formalised**: looked at and left out of Lean, with the reason;
- **conjecture**: he states it as a conjecture or asks it as a question; the row says what is
  known;
- **reading to check**: the two transcriptions differ, or a symbol that matters is doubtful.

For statements nobody has started: **ready**, **gap**, **suspect** (none here).

### Totals

Counted from the chapter's status table (GAP #332 and #344, after the answers to the
fresh-reader review, 23 December 2026: 84.73, 84.114, 84.116, 84.117, 84.118 went from proved to
partial; GAP #364, step 4, 23 December 2026: 84.1, 84.2, 84.163 not formalised → proved,
84.27, 84.172 partial → proved, 84.8, 84.25, 84.136, 84.162, 84.164 not formalised → partial; GAP #396, step 4, 23 December 2026: 84.137 not formalised → partial;
GAP #401 and #402, step 4, 23 December 2026: 84.165, 84.167, 84.168, 84.169 not formalised → proved,
84.161, 84.164 partial → proved;
GAP #404, #406, #408, step 4, 23 December 2026: 84.8, 84.25, 84.114 partial → proved, 84.116, 84.117,
84.118 partial → corrected, 84.64 not formalised → partial); [`scripts/check_register.py`](../../../scripts/check_register.py) checks
each row and the Total.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 84 | 59 | 6 | · | 21 | 82 | 2 | 8 | · | · | · | 178 |
| **Total** | **59** | **6** | **·** | **21** | **82** | **2** | **8** | **·** | **·** | **·** | **178** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the slips that change a
  statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and the second
  one differ, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1 (edition
  `2f453ba`) and, at its end, the answers to it (GAP #344).

## Checking

From the root of the edition, with a checkout of GAP next to it (or `--gap PATH`, or `GAP_DIR`):

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table is
declared in `Grothendieck/*/Folder84*.lean` in GAP, and that the totals above agree with the
status table.
