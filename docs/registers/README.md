# Registers

A register follows a text of the fonds statement by statement: for each labelled statement of a
folder, what it says (in our words, with its page), the Lean declarations that prove, correct or
refute it, and its status (*proved*, *corrected*, *refuted*, *partial*, *not formalised*, or, for
statements nobody has started, *ready*, *gap*, *suspect*). The status tables are the only place a
status is written; each register's README adds the totals, and its `errata.md` and `review/` the
false statements found and the fresh-reader reviews.

| Register | Folders | Tracked in |
|---|---|---|
| [*Vers une géométrie des formes*](geometrie-des-formes/README.md) | 156-1 to 156-9 (1986) | GAP issues [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203) (closed) and [#234](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/234) |
| [*Théorie des motifs*](theorie-des-motifs/README.md) | 10 to 18, without 17 | GAP issue [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235) |
| [*Courbes elliptiques*](courbes-elliptiques/README.md) | 62, 63 | GAP issue [#315](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/315) |
| [*Théorème de Jordan*](theoreme-de-jordan/README.md) | 71 | GAP issue [#316](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/316) |
| [*Groupes de Witt et formes quadratiques, groupes formels*](groupes-de-witt/README.md) | 133 | GAP issue [#319](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/319) |
| [*Polygones réguliers et polynômes cyclotomiques*](polygones-cyclotomie/README.md) | 78 | GAP issue [#320](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/320) |
| [*Quadriques affines, extensions quadratiques*](quadriques-affines/README.md) | 77 | GAP issue [#335](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/335) |
| [*Icosaèdres, bi-icosaèdres et algèbres d'Azumaya de rang 4*](icosaedres-azumaya/README.md) | 83 | GAP issue [#324](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/324) |
| [*Formes quadratiques*](formes-quadratiques/README.md) | 84 | GAP issue [#333](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/333) |
| [*Polyèdres réguliers et hyperpolyèdres réguliers*](polyedres-reguliers/README.md) | 72 | GAP issue [#347](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/347) |
| [*Complexes cubiques*](complexes-cubiques/README.md) | 74 | GAP issue [#349](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/349) |
| [*Jeux de position*](jeux-de-position/README.md) | 68 | GAP issue [#365](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/365) |
| [*2-polyèdres réguliers triangulés, et modules libres de rang 2*](polyedres-triangules/README.md) | 79 | GAP issue [#360](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/360) |
| [*n-cartes cellulaires*](cartes-cellulaires/README.md) | 76 | GAP issue [#356](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/356) |
| [*Foncteurs Hom (méthodes non-projectives)*](foncteurs-hom/README.md) | 91 | GAP issue [#368](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/368) |
| [*Graphes stables, groupoïdes de Teichmüller*](graphes-stables/README.md) | 147 (148 to follow) | — |

The registers were kept in
[GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs) (GAP)
until GAP commit `5e3b331`; their history before the move is there. The Lean stays in GAP: a path
`Grothendieck/…`, an issue or a pull request number in these files is one of GAP, and a Lean
change goes to GAP by pull request. The registers themselves are edited here, like the review notes
(directly on main). The transcriptions and modernised readings they cite are in
[`transcripts/`](../../transcripts/).

## Checking

With a checkout of GAP next to the edition (else `--gap PATH`, or the environment variable
`GAP_DIR`), brought to the commit to check against:

```bash
git -C ../grothendieckarchivesproofs pull --ff-only
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

[`scripts/check_register.py`](../../scripts/check_register.py) checks, for both registers, that
every Lean name cited on a **Lean:** line, in the Lean column of a status table (a cell that says
« Mathlib » excepted) or in a `versions.md` is declared in the register's Lean files in GAP, and
that the totals of each README agree with the status tables. Exit code 1 on failure.
