# *2-polyèdres réguliers triangulés, et modules libres de rang 2* — register

A. Grothendieck, folder 79 of the Montpellier archive, « 2-polyèdres réguliers triangulés, et
modules libres de rang 2 sur les anneaux `Λ = ℤ/nℤ` et `Λ = ℤ` », dated by the inventory
« à partir de 1980 » (pp. 33–35 refer to a « formulaire 1981 » of « l'an dernier »): 295 pages,
288 transcribed (pp. 2–295; no transcription for pp. 1, 271, 274, 281, 287, 289, 291). A free
module of rank 2 over `ℤ` or `ℤ/n` draws a regular triangulated surface (tetrahedron,
octahedron, icosahedron for `n = 3, 4, 5`, the Farey tessellation for `ℤ`); its symmetries are
`SL₂` and `GL₂` up to sign; the folder then asks how the `φ(n)/2` polyhedra on the same vertices
determine one another, finds that a twist of one end of the edges by `λ` reads the arithmetic of
`ℤ/n` on the stars (the « fait mirifique »), and works through four versions of an axiomatics
that ends in group theory (graphs with homotheties, pregraphs and gauges, the big cell of `SL₂`).
The work is tracked in
[issue #360](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/360) (folder 79
of the list of [#304](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/304));
the method is that of [#203](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/203)
and [#235](https://github.com/Commutator-IO/GrothendieckArchivesProofs/issues/235). The Lean files
are in [GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(GAP): a path `Grothendieck/…`, an issue or a pull request number is one of GAP.

## Sources

1. Our transcription, what is on the page: `transcripts/79/batch-01.fr.tex` to
   `batch-15.fr.tex` in [this repository](../../../transcripts/79/) (`\page{P}`). Folder 79 is
   on the list of dense folders of issue #273; its batches were read again on the facsimile in
   that pass (23 December 2026; notes in `docs/review/revision-145/79.md`), first at the places
   of the review.
2. The second transcription, Book IV of an independent edition, page by page in French
   (`raw/clean_book/IV/pages/fr/79/79_scanPPP.tex`, scan number = our page + 1, checked on
   pp. 27, 46, 66, 82–83, 93, 113–114 and 142). An AI-produced reading: a check, not evidence.
   Read only.
3. Our modernised reading, `transcripts/79/79.modern.tex`: it explains and corrects, and never
   replaces the statement.
4. The facsimile, for disputed places: the register takes the verdicts of the pass of #273
   (pp. 44, 63, 80–81, 149, 154, 175, 182, 188, 228–234, 242, 277: see
   [review/transcriptions.md](review/transcriptions.md)) and of the machine re-read of
   27 December 2026, #360 (pp. 44, 68, 98–99, 123, 125, 212, 272, 290, 294; not checked by a
   reader); the readings of pp. 136 (« m° », #35),
   275 and 277 quoted by the reading were checked on it before.

The page decides what a statement is; sources 1 and 2 are two machine readings of it. The
statements are summarised in our words; the exact wording is on the page.

## Chapters

The folder is long and its parts are successive versions of one question; the register follows
them in four chapters, numbered continuously `79.1`–`79.247`.

| Chapter | Pages | Document | Lean files |
|---|---|---|---|
| 1. Triangles of a module of rank 2, the cartographic group | 2–37 | [chapter-1-triangles-and-cartographic-group.md](chapter-1-triangles-and-cartographic-group.md) | [`Folder79.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder79.lean), [`Folder79Matrices.lean`](https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/Grothendieck/Combinatorics/Folder79Matrices.lean) |
| 2. The family of polyhedra, any ring, the commutant | 37–101 | [chapter-2-family-of-polyhedra.md](chapter-2-family-of-polyhedra.md) | the same, and `Literature/Combinatorics/Alderliefste2612_00481*.lean` |
| 3. Axiomatics: congruential, precongruential, graphs with homotheties | 102–177 | [chapter-3-axiomatics.md](chapter-3-axiomatics.md) | the same, and `Grothendieck/GroupTheory/Folder83SL2.lean` (folder 83) |
| 4. Antipodisms, pregraphs and gauges, the loose leaves | 178–295 | [chapter-4-pregraphs-and-leaves.md](chapter-4-pregraphs-and-leaves.md) | the same, and `Literature/Combinatorics/Alderliefste2612_00009*.lean` |

Each chapter document has five sections: what the chapter does (and what Mathlib has and
lacks); setting and notation; the results in the order of the pages; the status table; doubts.
Leaves without his text and struck passages are listed in the chapters, outside the count. The
`Literature/` files formalise AI-produced papers (hexagon:2612.00009, hexagon:2612.00481): a
check, not evidence; their Lean proofs are cited for what they prove.

## Status

The status of a statement is held in the chapters' status tables and nowhere else. The values are
those of the [*Théorie des motifs*](../theorie-des-motifs/README.md#status) register:
**proved**, **corrected**, **refuted**, **partial**, **not formalised** (with the reason),
**conjecture**, **reading to check**, and, for statements not started in Lean, **ready**,
**gap**, **suspect**.

**Questions and hedges that the Lean answers.** A question he asks, or a statement he hedges
(« J'ignore si … », « il n'est pas vrai nécessairement que … », « sauf erreur »), is never
*refuted* or *corrected*: he does not assert it. When the Lean answers it, in either direction,
the row is *proved* if the answer is complete and *partial* if it is not, and the Notes say
« his question; answered: … » and which way. This is the convention of the other registers
(*Jeux de position* 68.81, *Théorie des motifs* 10.126). Here: 79.116 (*partial*, an orientable
example given, its regularity classical), 79.236 (*proved*, the answer being that there are no
other vertices), 79.40 and 79.61 (*partial*, right except for `n = 4`); a question the Lean does
not answer stays *not formalised* (79.174).

### Totals

Counted from the status tables (inventory and proofs pass, 23 December 2026, GAP #360 and the
pull request of `Folder79Matrices.lean`; answers to the review, GAP #395; GAP #417, 26 December
2026: 79.36 not formalised → partial, 79.95 partial → proved, 79.23 stays partial; GAP #428,
26 December 2026: 79.23 and 79.36 partial → proved; machine re-read of the six places *reading to check* on the facsimile, 27 December 2026, not checked by a reader: 79.69, 79.125, 79.196, 79.228, 79.241, 79.245 reading to check → not formalised);
[`scripts/check_register.py`](../../../scripts/check_register.py) checks each row against its
chapter.

| Folder | proved | corrected | refuted | partial | not formalised | conjecture | reading to check | ready | gap | suspect | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 79, ch. 1 | 11 | 0 | 0 | 14 | 12 | 0 | 0 | · | · | · | 37 |
| 79, ch. 2 | 9 | 2 | 1 | 17 | 36 | 0 | 0 | · | · | · | 65 |
| 79, ch. 3 | 6 | 1 | 0 | 9 | 51 | 0 | 0 | · | · | · | 67 |
| 79, ch. 4 | 16 | 0 | 0 | 10 | 52 | 0 | 0 | · | · | · | 78 |
| **Total** | **42** | **3** | **1** | **50** | **151** | **0** | **0** | **·** | **·** | **·** | **247** |

## Errata and review

- [errata.md](errata.md): every false or incomplete statement found, and the misprints that
  change a statement.
- [review/transcriptions.md](review/transcriptions.md): where our transcription and Book IV
  were compared on a statement, and which reading was kept.
- `review/chapter-1.md` to `review/chapter-4.md`: the fresh-reader review of the four chapters
  (#360, step 2, edition commit `5fa76fe`) and, at the end of each, its answers (step 3).

## References

Classical results the Notes name (checkable; none is in Mathlib at the pinned version unless
said):

- J.-P. Serre, *Arbres, amalgames, SL₂*, Astérisque 46 (1977), ch. I, § 4.2: `SL(2, ℤ)` is the
  amalgam `ℤ/4 *_{ℤ/2} ℤ/6`, `PSL(2, ℤ) ≅ ℤ/2 * ℤ/3` (79.33, 79.36; the second is proved in GAP, `page36_presentation`, and with it
  `PGL(2, ℤ)` as the extended group, `page36_presentation_GL`).
- G. Shimura, *Introduction to the Arithmetic Theory of Automorphic Functions*, Princeton (1971),
  Lemma 1.38: `SL(2, ℤ) → SL(2, ℤ/N)` is surjective (79.28, 79.76).
- G. H. Hardy and E. M. Wright, *An Introduction to the Theory of Numbers*, ch. III (Farey
  series): consecutive fractions have determinant `±1` (79.18).
- H. S. M. Coxeter and W. O. J. Moser, *Generators and Relations for Discrete Groups*, § 8.4:
  the maps `{3,6}_(b,c)` on the torus, regular when `bc(b − c) = 0` (79.116).
- D. Singerman and J. Strudwick, *The Farey maps modulo N*, Acta Math. Univ. Comenianae 89
  (2020), no. 1, 39–52 (arXiv:1803.08851): Theorem 9 (two distinct poles `a/0` are at distance
  `3`), Theorem 11 (the diameter is `3` for `n ≥ 5`) (79.17, 79.178).

## Checking

From the root of the edition, with a checkout of GAP brought to main:

```bash
python3 scripts/check_register.py --gap ../grothendieckarchivesproofs
```

checks that every Lean name cited in a status table is declared in the Lean files above, and
that the totals agree with the tables.
