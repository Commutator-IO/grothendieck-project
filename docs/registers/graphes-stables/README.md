# *Graphes stables, groupoïdes de Teichmüller* — register

A. Grothendieck, folder 147 of the Montpellier archive, « Structure à l'infini des Mg,ν » (undated;
the group « Autour de La "Longue Marche" à travers la théorie de Galois » is dated [from 1978]–1983):
189 pages, the first blank. Standard and stable curves and their graphs (« maquettes », « MD-graphes »), the
strata of the Mumford–Deligne multiplicities `M̂_{g,ν}` and their generisations, the cases of
dimension at most 2, then the fundamental groupoids of the strata, the unfolding of a divisor
with normal crossings and a digression on stratifications.
No issue of GAP tracks this register: the pull requests are GAP #580, #586 and #595, with the earlier #39, #67 and #85. The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/147/batch-01.fr.tex` to `batch-10.fr.tex`, in
   [this repository](../../../transcripts/) (`\page{P}`, the archivists' numbers), with the
   corrections of the revisions listed in `docs/review/revision-145/147.md`.
2. Our modernised reading, `147.modern.tex`: they explain and correct in footnotes, and
   never replace the statement.
3. The inventory of GAP, `docs/review/folders-142-148-inventory.md`, and the Lean as it is in
   GAP main at `777fb81`.

The facsimile was not consulted for this register, except through the revisions above. The
transcriptions are machine readings, not checked by a person; so are the comparisons made here.
The statements are summarised in our words; the exact wording is on the page.

## Chapters

| Chapter | Folder | Document | Lean files |
|---|---|---|---|
| 1. Stable graphs and the strata of `M̂_{g,ν}` | 147 | [chapter-1-stable-graphs.md](chapter-1-stable-graphs.md) | [`Grothendieck/AlgebraicGeometry/Folder147.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/AlgebraicGeometry/Folder147.lean), [`Grothendieck/Combinatorics/Folder147StableGraphs.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147StableGraphs.lean), [`Grothendieck/Combinatorics/Folder147Contraction.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147Contraction.lean), [`Grothendieck/Combinatorics/Folder147Factorisation.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147Factorisation.lean), [`Grothendieck/Combinatorics/Folder147DimensionZero.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147DimensionZero.lean), [`Grothendieck/Combinatorics/Folder147AutomorphismGroups.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147AutomorphismGroups.lean), [`Grothendieck/Combinatorics/Folder147DimensionOne.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147DimensionOne.lean), [`Grothendieck/Combinatorics/Folder147BoundaryM05.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147BoundaryM05.lean), [`Grothendieck/Combinatorics/Folder147BoundaryConnected.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147BoundaryConnected.lean), [`Grothendieck/Combinatorics/Folder147BoundaryVertices.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder147BoundaryVertices.lean) |

A chapter document has five sections, as in the other registers: what the chapter does (and what
Mathlib has and lacks); setting and notation; the results in the order of the pages; the status
table, which holds the statements, numbered `147.1`, `147.2`, …; divergences and doubts.

## Status

The status of a statement is held in its chapter's status table and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register: **proved**,
**corrected** (the original refuted in Lean, a corrected form proved), **refuted** (a counterexample
in Lean), **partial**, **not formalised** (with the reason), **conjecture**, **reading to check** (a
symbol or a word that matters is doubtful), and **ready** (the statement is elementary or its proof
is on the page; nobody has started it), **gap**, **suspect** (a reason to think it false as written;
a counterexample by hand stays *suspect* until it is in Lean).

*Partial* is used in particular whenever the Lean is about a graph, or about numbers, and the page
about a curve or a multiplicity.

### Totals

Counted from the status table (first pass);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks each row and the Total.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 147 | 25 | · | · | 25 | 87 | 2 | 5 | 23 | · | 7 | 174 |
| **Total** | **25** | **·** | **·** | **25** | **87** | **2** | **5** | **23** | **·** | **7** | **174** |

In folder 147 the statements about graphs of pp. 11–58 are nearly all proved; what is said of the
curves, of `M_G` and `M̂_{g,ν}`, and all of pp. 105–189 on divisors with normal crossings and
stratifications, needs objects Mathlib does not have. The *ready* rows are finite combinatorics
or elementary topology.

## Errata and review

[errata.md](errata.md) lists what was found false as written and the misprints which change a
statement. No statement is refuted in Lean. A fresh-reader review of the register has not been
done.

## Checking

As for the other registers, from the root of this repository, next to a checkout of GAP:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```
