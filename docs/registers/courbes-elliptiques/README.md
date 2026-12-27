# *Courbes elliptiques* — register

A. Grothendieck, folders 62 and 63 of the Montpellier archive, the first two of the group
« Courbes elliptiques » (62–64): 62, « Courbes elliptiques (généralités – vieille rédaction) »,
96 pages, and 63, « Formulaire courbes elliptiques », 100 pages (dated by the archive « à partir
de 1963 » and « à partir de 1964 – vers 1970 »). The work is tracked in GAP issue
[#315](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/315), the first entry of
[#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304); the method is
that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) and
[#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files are
in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/62/batch-0{1,…,5}.fr.tex`,
   `transcripts/63/batch-0{1,…,5}.fr.tex` in [this repository](../../../transcripts/).
2. The second transcription, Book I of an independent edition, page by page in French (scan
   number = our page + 1, checked on 63 pp. 65, 70, 74, 76, 79, 95, 97, 99 and 62 pp. 3, 18, 20,
   22, 92, 93). It has no scan of 63 pp. 15–34: the pencil notes on Deligne's typescript
   (63.1–63.9) rest on our reading alone.
3. Our modernised readings, `transcripts/62/62.modern.tex` and `transcripts/63/63.modern.tex`:
   they explain and correct, and never replace the statement. Most slips of the classical part
   of 62 were found and checked there.
4. The facsimile `archives/batches/6N/`, consulted for the disputed places (63 pp. 70, 74, 76,
   99; 62 pp. 20, 64, 66–72, 74, 94; view only).

The page decides. Sources 1 and 2 are two machine readings of it, neither checked throughout by a
person. The statements are summarised in our words; the exact wording is on the page. Other
authors' texts (Tate, Deligne, Atkin, a translator, Bourbaki drafts) are listed in the chapters,
outside the count; his notes on them are counted, with the transcription's caution on the
attribution of the pencil notes: the pencil notes on Deligne's typescript and on the CM list
(folder 63) and on the Bourbaki versos of folder 62 (62.29a, 62.31a, 62.53a). Marks without
words (a bare « ? », a factorisation) and his copy-editing of a typed text (63, p. 75) are not
counted.

## Chapters

The chapter numbers are ours; 63 comes first because the issue starts there.

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. The formulary | 63 | [chapter-1-formulaire.md](chapter-1-formulaire.md) | [`Grothendieck/AlgebraicGeometry/Folder63.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder63.lean), [`Folder63Formulaire.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder63Formulaire.lean), [`Folder63Periods.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder63Periods.lean) |
| 2. The old general draft | 62 | [chapter-2-generalites.md](chapter-2-generalites.md) | [`Grothendieck/AlgebraicGeometry/Folder62.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62.lean), [`Folder62Formulaire.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Formulaire.lean), [`Folder62Classical.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Classical.lean), [`Folder62Zeta.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Zeta.lean), [`Folder62Jacobi.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Jacobi.lean), [`Folder62JacobiModulus.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62JacobiModulus.lean), [`Folder62JacobiTheta.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62JacobiTheta.lean), [`Folder62JacobiReal.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62JacobiReal.lean), [`Folder62Addition.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Addition.lean), [`Folder62JacobiComplements.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62JacobiComplements.lean), [`Folder62JacobiFirst.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62JacobiFirst.lean), [`Folder62ThetaComplements.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62ThetaComplements.lean), [`Folder62ThetaNull.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62ThetaNull.lean), [`Folder62Inversion.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Inversion.lean), [`Folder62Modular.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Modular.lean), [`Folder62Elliptic.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Elliptic.lean), [`Folder62Rational.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62Rational.lean), [`Folder62PeriodGroup.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62PeriodGroup.lean), [`Folder62SigmaFourier.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder62SigmaFourier.lean) |

Each chapter has five sections, as in the other registers: what the chapter does (and what
Mathlib has and lacks); setting and notation; the results in the order of the pages, every
statement numbered `63.1`, `63.2`, … or `62.1`, …; the status table; divergences and doubts.

## Status

The status of a statement is held in its chapter's status table and nowhere else. The values are
those of the *Théorie des motifs* register: **proved**, **corrected** (the original refuted in
Lean, a corrected form proved), **refuted** (a counterexample in Lean), **partial**, **not
formalised** (with the reason), **conjecture**, **reading to check** (the two transcriptions
differ, or a symbol that matters is doubtful), and **ready**, **gap**, **suspect** (a reason to
think it false as written; a counterexample by hand stays *suspect* until it is in Lean).

### Totals

Counted from the two status tables after the first pass (GAP #317, #321), the answers to the
fresh-reader review (GAP #323), the second pass (GAP #426, #430, #443, #446, #449) and, for `ζ`, `σ`,
`sn`, `cn`, `dn`, GAP #473, #477, #572, #573, #574, #576, #577, #581, #593;
[`scripts/check_register.py`](../../../scripts/check_register.py) checks each row and the Total.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 63 | 12 | 4 | · | 12 | 14 | · | 1 | · | · | 1 | 44 |
| 62 | 81 | 17 | 1 | 16 | 29 | · | 6 | · | · | · | 150 |
| **Total** | **93** | **21** | **1** | **28** | **43** | **·** | **7** | **·** | **·** | **1** | **194** |

Most *not formalised* rows of folder 62 are the scheme-theoretic draft (pp. 3–16, 29–53), for which
Mathlib has no theory; the others are two scratch pages,
a question and two pencil notes. Mathlib has no `ζ`, `σ`, `sn`, `cn`, `dn` either:
those of the rows are GAP's own (GAP #473, #477, #572, #573). The rows on `sn`, `cn`, `dn` start from a
lattice; every `k` with `k² ≠ 0, 1` comes from one (62.84, GAP #574). Most *partial* rows have
their algebraic core in Lean.

## Errata and review

- [errata.md](errata.md): the false statements found, the suspect ones with their evidence, and
  the misprints that change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription, the second one
  and the facsimile differ, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md), [review/chapter-2.md](review/chapter-2.md): the
  fresh-reader reviews (step R of #315), each closed by an « Answers » section.

## Checking

From the root of the edition, with a checkout of GAP next to it (or `--gap PATH`, or `GAP_DIR`):

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of a status table is
declared in `Grothendieck/*/Folder62*.lean` or `Folder63*.lean` in GAP, and that the totals above
agree with the status tables.
