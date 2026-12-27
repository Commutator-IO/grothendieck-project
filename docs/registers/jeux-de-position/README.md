# *Jeux de position* — register

A. Grothendieck, folder 68 of the Montpellier archive, « Jeux de position : notes manuscrites
(s.d.) », dated by the inventory « à partir de 1978 – à partir de 1983 »: 55 pages, 47 with his
mathematics. Five subjects that nothing on the pages connects: games of position, in three drafts
(pp. 1–13, 23–33, 47), the subject of the title. A position, the moves allowed from it, players
with the initiative, terminal positions won by a player; strategies, winning positions, the
fixed-point theorem, admissible positions, alternating two-player games. Then arrangements of
positive functions on a group (pp. 14–21), exponentials in characteristic zero (pp. 35–45), an
axiomatic theory of orientation (pp. 49–53) and graded determinants (p. 55). The work is tracked
in [issue #365](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/365) (folder 68
of the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304)); the
method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/68/batch-01.fr.tex` to
   `batch-03.fr.tex` in [this repository](../../../transcripts/68/) (`\page{P}`).
2. The second transcription, an independent edition, page by page in French: Book W for
   pp. 1–33 and 47–55 (`raw/clean_book/W/pages/fr/68/68_scanPPP.tex`), Book I for pp. 35–45
   (`raw/clean_book/I/pages/fr/68/`); scan number = our page + 1, checked on pp. 3, 11, 12, 29,
   33, 45. Read only.
3. Our modernised reading, `transcripts/68/68.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile, `archives/batches/68/`, consulted for pp. 12, 33 and 45, and for the review's
   answers on pp. 3, 9, 35, 44, 45 and 49 (view only).
5. The findings of the edition on folder 68 (`src/content/findings.ts`):
   `68-orientation-stokes-axioms`, whose Lean (`Folder68.lean`) predates this register, and
   `68-games-redactions-order`.

The page decides what a statement is; sources 1 and 2 are two machine readings of it, neither
checked throughout by a person. The statements are summarised in our words; the exact wording is
on the page.

## Chapter

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Games of position, and the other subjects | 68 | [chapter-1-position-games.md](chapter-1-position-games.md) | [`Grothendieck/Combinatorics/Folder68Games.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder68Games.lean), [`Grothendieck/RingTheory/Folder68Exponentials.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/RingTheory/Folder68Exponentials.lean), [`Grothendieck/Combinatorics/Folder68Arrangements.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder68Arrangements.lean), [`Grothendieck/AlgebraicTopology/Folder68.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicTopology/Folder68.lean), and the Literature check [`Literature/AlgebraicTopology/Alderliefste2612_00472CosetGradings.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Literature/AlgebraicTopology/Alderliefste2612_00472CosetGradings.lean), on a paper that is AI-produced and checked by no person (a check, never evidence) |

The chapter document has five sections, as in the other registers: what the chapter does (and
what Mathlib has and lacks); setting and notation; the results in the order of the pages, every
labelled statement numbered `68.1`, `68.2`, …; the status table; divergences and doubts.
Leaves that are not his text and struck passages are listed in the chapter, outside the count.

## Status

The status of a statement is held in the chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected** (the original form refuted in Lean and a corrected form proved),
**refuted**, **partial**, **not formalised** (with the reason), **conjecture**, **reading to
check** (the transcriptions differ, or a symbol that matters is doubtful), and, for statements not
started in Lean, **ready**, **gap**, **suspect**.

### Totals

Counted from the status table of chapter 1 (GAP #362, #393, #427, #438, #451, #454, #456, #458, #462, #467, #469, #471, #476, #481, #483, #485, #489, #491, #500, #505, 27 December 2026);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks the row against the
chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 68 | 54 | 1 | 3 | 5 | 23 | · | · | · | · | · | 86 |
| **Total** | **54** | **1** | **3** | **5** | **23** | **·** | **·** | **·** | **·** | **·** | **86** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and the second
  differ on a statement, and which reading was kept.
- [review/chapter-1.md](review/chapter-1.md): the fresh-reader review of chapter 1 (#365,
  step 2) and its answers (step 3).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited on a **Lean:** line or in the Lean column of the status table
is declared in the Lean files above, and that the totals agree with the table.
