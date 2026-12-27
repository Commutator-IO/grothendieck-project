# *Foncteurs Hom (méthodes non-projectives)* — register

A. Grothendieck, folder 91 of the Montpellier archive, « Autour de Néron / Greenberg-Néron.
Foncteurs Hom (méthodes non-projectives) : notes manuscrites (s.d.), lettre (1967) », dated by
the inventory « à partir de 1964 – vers 1970 »: 142 pages, 110 with text. One problem, the
existence of « spaces of maps » without projective hypotheses — the subfunctors of the base where
`Y = X` or where a module is flat (pp. 2–13), the open subfunctor `Hom_S(X, Y; φ)` and Matsumura's
`Aut` (pp. 15–31, with a typed letter of 11.9.1967), the Weil restriction `f_*(X/T)` along a
finite morphism (pp. 33–58), a functor « de nature locale » and its right adjoint, covering Weil
restriction and the Greenberg functor (pp. 60–79) — then constructible maps and the
constructible topology (pp. 80–121) and Greenberg–Néron: thick points, rational maps on
Greenberg schemes, the ind-scheme `A((t))^*`, jet groups (pp. 123–141). The work is tracked in
[issue #368](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/368) (folder 91
of the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304));
the method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/91/batch-01.fr.tex` to
   `batch-08.fr.tex` in [this repository](../../../transcripts/91/) (`\page{P}`).
2. The second transcription, Book I of an independent edition, page by page in French
   (`raw/clean_book/I/pages/fr/91/91_scanPPP.tex`, scan number = our page + 1, the missing scans
   being the blank pages; checked on pp. 4, 6, 37, 46, 48, 52, 103, 110, 133 and 134). An
   AI-produced reading: a check, not evidence. Read only.
3. Our modernised reading, `transcripts/91/91.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile (`archives/raw/91.pdf`, PDF page = our page + 1), consulted after the review
   for the places that bear on 91.12, 91.20, 91.29, 91.32 and 91.67 (pp. 9, 13, 21, 25, 50–51).
   The whole folder was then read again on it for issue 273 (23 December 2026, a machine pass,
   not checked by a reader), and the register was aligned with that text the same day; the
   places left to a reader are questions 1–36 of
   [docs/review/revision-145/91.md](../../review/revision-145/91.md). 91.150, 91.152 and the
   finding `91-greenberg-rational-maps-constructible` wait for questions 28, 29 and 31.
5. The findings of the edition on folder 91 (`src/content/findings.ts`, ids `91-…`), whose Lean
   (`Folder91HomUnramified.lean`, `Folder91WeilRestrictionEtale.lean`, and the statements in
   `OpenProblems/Findings/Folder91*.lean`) predates this register.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Hom functors, Weil restriction, constructible sets, Greenberg–Néron | 91 | [chapter-1-hom-functors.md](chapter-1-hom-functors.md) | [`Grothendieck/AlgebraicGeometry/Folder91FlatFactorisation.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91FlatFactorisation.lean), [`Grothendieck/AlgebraicGeometry/Folder91HomUnramified.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91HomUnramified.lean), [`Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionEtale.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionEtale.lean), [`Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionFunctor.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionFunctor.lean), [`Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionPoints.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91WeilRestrictionPoints.lean), [`Grothendieck/AlgebraicGeometry/Folder91LaurentUnits.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91LaurentUnits.lean), [`Grothendieck/AlgebraicGeometry/Folder91SchemeLemmas.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder91SchemeLemmas.lean), [`Grothendieck/Topology/Folder91ConstructibleTopology.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Topology/Folder91ConstructibleTopology.lean), [`OpenProblems/Findings/Folder91.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/OpenProblems/Findings/Folder91.lean), [`OpenProblems/Findings/Folder91Res.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/OpenProblems/Findings/Folder91Res.lean) |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `91.1`, `91.2`, …; the status table; divergences and doubts.
Covers, blank versos, plans and struck passages are listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**. A row « proved on points » proves the statement
for the functor of points (rings, reduced rings or fields, as the row says); the passage to the
scheme is not formalised (chapter, § 5.3).

### Totals

Counted from the status table of chapter 1 (GAP #367 and, after the review, #392; aligned with
the new reading of the folder, 23 December 2026; GAP #439: 91.19, 91.25, 91.55, 91.119, 91.121,
91.122; GAP #447: 91.122, 91.123; GAP #541: 91.4, 91.58, 91.93; GAP #545: 91.99, 91.100,
91.102, 91.124–91.135, 91.137; GAP #547: 91.145, 91.161; GAP #549: 91.4, 91.101, 91.102; GAP #552: 91.123, 91.145);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks the row against the
chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 91 | 36 | · | · | 12 | 112 | · | 3 | · | · | · | 163 |
| **Total** | **36** | **·** | **·** | **12** | **112** | **·** | **3** | **·** | **·** | **·** | **163** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book I
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1 (step 2 of
  #368), with its « Answers » section (step 3).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table.
