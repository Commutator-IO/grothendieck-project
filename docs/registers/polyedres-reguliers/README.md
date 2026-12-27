# *Polyèdres réguliers et hyperpolyèdres réguliers* — register

A. Grothendieck, folder 72 of the Montpellier archive, « Polyèdres réguliers et hyperpolyèdres
réguliers (Calculs en dimension quelconque) : notes manuscrites (s.d.) », dated by the inventory
« à partir de 1978 »: 112 pages, of which 93 carry his mathematics. Regular polytopes of any
dimension realised by reflections and pseudo-reflections over an arbitrary base scheme: a
dictionary of equivalent categories of realisations, the antipodism, the group scheme `𝒰_ρ` that
deforms `𝔾_m` into `𝔾_a` when the centre goes to infinity, the invariant quadratic form and its
discriminants computed by tridiagonal determinants (continuants), the dual system and the identity
`σσ' = β + γρ`, circumsphere and midsphere, invariant subspaces, the theorem (A) ⇔ (B) for
families of pseudo-reflections, Stiefel-Whitney classes and the Brauer class of the invariant
form. The work is tracked in
[issue #347](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/347) (folder 72
of the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the
method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/72/batch-01.fr.tex` to
   `batch-06.fr.tex` in [this repository](../../../transcripts/72/) (`\page{P}`).
2. The second transcription, Book IV of an independent edition, page by page in French
   (`raw/clean_book/IV/pages/fr/72/72_scanPPP.tex`, scan number = our page + 1, checked on
   pp. 13, 16, 17, 18, 23, 35, 49, 56, 80, 81, 82, 85, 109, 111 and 112). An AI-produced reading: a
   check, not evidence. Read only.
3. Our modernised reading, `transcripts/72/72.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile `archives/batches/72/` for disputed places (p. 82 viewed for this register,
   pp. 16, 23 and 66 for the answers to the review; pp. 91, 93, 101, 102 checked by a reader
   before, #35; no crop is kept).

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Regular polyhedra and hyperpolyhedra | 72 | [chapter-1-regular-polytopes.md](chapter-1-regular-polytopes.md) | [`Grothendieck/Geometry/Folder72.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72.lean), [`Grothendieck/Geometry/Folder72Continuants.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72Continuants.lean), [`Grothendieck/Geometry/Folder72Expansion.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72Expansion.lean), [`Grothendieck/Geometry/Folder72Antipode.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72Antipode.lean), [`Grothendieck/Geometry/Folder72InvariantForm.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72InvariantForm.lean), [`Grothendieck/Geometry/Folder72Subspaces.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72Subspaces.lean), [`Grothendieck/Geometry/Folder72Flags.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Geometry/Folder72Flags.lean) |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `72.1`, `72.2`, …; the status table; divergences and doubts. Leaves
that are not his text and struck passages are listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 (GAP #346 and #350, 23 December 2026, after the
answers to the fresh-reader review; GAP #434, 26 December 2026, and #539, #540, #543, #546, #548, #550, #551, #553, 27 December 2026, step 3 of #347); [`scripts/check_register.py`](../../../scripts/check_register.py) checks the row
against the chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 72 | 55 | 5 | 1 | 63 | 64 | 3 | 0 | · | · | · | 191 |
| **Total** | **55** | **5** | **1** | **63** | **64** | **3** | **0** | **·** | **·** | **·** | **191** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1 (23 December
  2026) and the answers to it (GAP #350).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table.
