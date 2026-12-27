# *Polygones réguliers et polynômes cyclotomiques* — register

A. Grothendieck, folder 78 of the Montpellier archive, « [Polygones réguliers et polynômes
cyclotomiques] : notes manuscrites (s.d.) », dated by the inventory « à partir de 1977 »:
129 pages, of which 125 carry his mathematics. Regular polygons in an affine plane over any field
or ring, classified by one invariant `α = ζ + ζ⁻¹`; the closure criterion `u_α^n = id ⟺
F_n(α) = 0`; the semi-cyclotomic polynomials `Ψ_n` modulo `p`; the rings `ℤ[ζ_p]` and
`ℤ[ζ + ζ⁻¹]`. The work is tracked in
[issue #304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304) (folder 78)
and [issue #320](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/320), with the method of
[#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) and
[#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files are
in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…` or `Literature/…` is a path there, and an issue or pull request
number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/78/batch-01.fr.tex` to
   `batch-07.fr.tex` in [this repository](../../../transcripts/78/) (pp. 1–20, …, 121–129).
2. The second transcription, Book IV of an independent edition, page by page in French
   (`raw/clean_book/IV/pages/fr/78/78_scanPPP.tex`, scan number = our page + 1, checked on
   pp. 22, 27 and 112). Read only.
3. Our modernised reading, `transcripts/78/78.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile `archives/batches/78/` for disputed places (pp. 22 and 41 viewed for this
   register, pp. 44–45 for its review; no crop is kept).
5. The edition's findings `78-strip-2p-gon`, `78-parabola-p-gon` and
   `78-closure-criterion-over-rings` (`src/content/findings.ts`).

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person (p. 3 « sauf » is checked on the facsimile by a reader, #35). The
statements are summarised in our words.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Regular polygons and cyclotomic polynomials | 78 | [chapter-1-regular-polygons.md](chapter-1-regular-polygons.md) | [`Grothendieck/NumberTheory/Folder78.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78.lean), [`Folder78Polygons.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Polygons.lean), [`Folder78Faithful.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Faithful.lean), [`Folder78Cyclotomic.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Cyclotomic.lean), [`Folder78Flags.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Flags.lean), [`Folder78Invariants.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Invariants.lean), [`Folder78Contours.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Contours.lean), [`Folder78Realisations.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Realisations.lean), [`Folder78Programme.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Programme.lean), [`Folder78Psi.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Psi.lean), [`Folder78Pinned.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Pinned.lean), [`Folder78Table.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Table.lean), [`Folder78ContourCat.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78ContourCat.lean), [`Folder78Triples.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Triples.lean), [`Folder78Incidence.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Incidence.lean), [`Folder78Reductions.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Reductions.lean), [`Folder78Complements.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Complements.lean), [`Folder78Normal.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Normal.lean), [`Folder78Conjugation.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Conjugation.lean), [`Folder78Complex.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Complex.lean), [`Folder78Admissible.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Admissible.lean), [`Folder78Classification.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Classification.lean), [`Folder78Orders.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Orders.lean), [`Folder78Normality.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Normality.lean), [`Folder78Ramification.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/NumberTheory/Folder78Ramification.lean), [`Grothendieck/Geometry/Folder85Factorisation.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder85Factorisation.lean), [`Literature/Geometry/Alderliefste2612_00011RotationOrders.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Literature/Geometry/Alderliefste2612_00011RotationOrders.lean), [`Literature/Geometry/Alderliefste2612_00011ParameterRings.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Literature/Geometry/Alderliefste2612_00011ParameterRings.lean) |

The folder has one chapter: the two drafts (« Chap. I », pp. 1–48, and « Cours Polygones
réguliers II », pp. 49–80), the universal coordinates (pp. 81–100), faithfulness (pp. 101–107),
« Polynômes cyclotomiques » (pp. 108–120) and the loose sheets (pp. 121–129) are kept in the order
of the pages, numbered `78.1`, `78.2`, …. The two Literature files check an AI-produced paper
(hexagon:2612.00011 v3, checked by no person); they are cited for verification only, never as a
source for what he states.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of [*Théorie des motifs*](../theorie-des-motifs/README.md#status): **proved**,
**corrected** (the original form refuted in Lean and a corrected form proved), **refuted** (a
counterexample in Lean), **partial**, **not formalised** (with the reason), **conjecture**,
**reading to check** (the transcriptions differ, or a symbol that matters is doubtful), and, for
statements not started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 after the answers to the fresh-reader review
(22 December 2026; GAP #419, 26 December 2026: 78.13, 78.14, 78.66, 78.70, 78.120,
78.121 ready → proved, 78.73, 78.132 ready → partial; GAP #423: 78.5 partial → proved,
78.15, 78.16 ready → proved, 78.68 not formalised → proved; GAP #431: 78.58, 78.59, 78.60,
78.62 ready → proved, 78.57 ready → partial; GAP #455: 78.3, 78.17, 78.26, 78.29, 78.34,
78.36, 78.81 partial → proved; GAP #472: 78.2, 78.23, 78.33, 78.74, 78.77 partial → proved,
78.75, 78.76 ready → proved; GAP #482: 78.18, 78.20, 78.40, 78.41, 78.46, 78.48 ready →
proved; GAP #492: 78.19, 78.21, 78.30 ready → proved, 78.56 ready → partial; GAP #498: 78.117 ready → partial; GAP #501: 78.57 partial → proved; GAP #509: 78.63 partial → proved; GAP #511: 78.54 ready → proved; after a second fresh-reader review, GAP #516: 78.2, 78.54 proved → corrected; GAP #519: 78.117, 78.118, 78.123, 78.126 partial → proved; GAP #521: 78.1 not formalised → proved, 78.71, 78.86, 78.94 partial → proved; GAP #523: 78.11, 78.64 not formalised → proved, 78.90 partial → proved; GAP #525: 78.132 partial → proved; GAP #527: 78.6, 78.7 not formalised → proved; GAP #528: 78.22 partial → proved; GAP #530: 78.65 a); GAP #531: 78.65, 78.110 partial → proved; GAP #533: 78.125 partial → proved; GAP #535: 78.129 partial → proved);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks the row against the
chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 78 | 88 | 8 | 3 | 12 | 16 | · | 4 | · | 2 | · | 133 |
| **Total** | **88** | **8** | **3** | **12** | **16** | **·** | **4** | **·** | **2** | **·** | **133** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1, with the
  answers (« Answers »).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table.
