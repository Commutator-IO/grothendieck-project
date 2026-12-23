# Review of chapter 1 (folder 68): games of position, and the other subjects

- Date: 23 December 2026
- Reader: fresh AI reader, did not write the proofs
- Commit reviewed: `fc59cfe6725a05429c206fc0bf31fe98a163d1e9` (GrothendieckArchivesProofs
  origin/main, 23 December 2026, 13:51 UTC). Register at edition commit `d4cf904` (unchanged up
  to `479125f`).
- Register: [chapter-1-position-games.md](../chapter-1-position-games.md), with
  [errata.md](../errata.md), [transcriptions.md](transcriptions.md) and the [README](../README.md).
- Sources read:
  - Our transcription, `transcripts/68/batch-01.fr.tex` to `batch-03.fr.tex`: every page, 1 to 55.
  - The second transcription (AI-produced, checked by no person), scan = page + 1: Book W
    scans 003, 004, 010, 013, 034, 048, 050 (pp. 2, 3, 9, 12, 33, 47, 49); Book I scans 036,
    045, 046 (pp. 35, 44, 45).
  - Our modern reading `transcripts/68/68.modern.tex`: the conventions of §§ I–II and the
    passages on pp. 35, 44 and 45.
  - The facsimile was not consulted; the places where it would decide are named below.
  - The Lean files `Grothendieck/Combinatorics/Folder68Games.lean`,
    `Grothendieck/RingTheory/Folder68Exponentials.lean`,
    `Grothendieck/AlgebraicTopology/Folder68.lean`, and the module documentation and tags of
    `Literature/AlgebraicTopology/Alderliefste2612_00472CosetGradings.lean` (a check of an
    AI-produced paper, checked by no person: read as such, never as evidence). Statements read
    for every cited name and every declaration tagged `@[montpellier "68, …"]` (37 in the games
    file, 2 in the exponentials file, 11 in the orientation file, 16 in the Literature check);
    proofs read where a verdict rests on them (`page3`, `page12_th3`, `page12_no_infinite_not_enough`,
    `page33`, `page33_cor`, `page33_cor_fails`, `page45_fails`). Nothing compiled.

These are private notes in three hands of ink, five subjects with nothing connecting them. Many
open points are his own: « ? Th 3 » (p. 12), « réciproque ? » (p. 35), the « ? » of the NB of
p. 43, « est-il nécessaire ? » beside (iv) (p. 44), « Existence d'une théorie de
l'orientation ? » (p. 49). The register keeps all of them out of the false count, which is right.

The two falsities hold as written. On each, both transcriptions agree, nothing is struck, and the
counterexample satisfies every hypothesis of the page. P. 33: the game `true → false` with
`G₀(false) = {false}` is alternating, has no infinite partie and `C₀ = G₀(j) ⊔ G₀(j̄)`. The
terminal `false` is in `G` and has no successor, so `(G, P)` violates 1) as written; then 3)
would be empty, which shows that 1) was meant for non-terminal positions, as the register says.
P. 45: `Θ(a + bε) = bε` is a `ℚ`-derivation of `ℚ[ε]` with `Θ(A) ⊆ (ε)`, `(ε)² = 0` and
`Θ²(ε) = ε`.

« ? Th 3 » is handled with care. Its induction `G_∞(j) ∩ C_i = G(j) ∩ C_i` is proved for every
`i` with no hypothesis (`page12_th3`, first conjunct). The example
`page12_no_infinite_not_enough` has no infinite partie and `none ∈ G(true)`, and no `G_i`
contains `none`. That is right.

Scale of the review. Every row was read against the page. One row is *to correct*: 68.9, whose
second half, as finally written, has terminal positions on its right side, while the Lean
restricts that side and the register does not say so (M1). Ten rows carry remarks. Two of them
are false as written without Lean, and the register does not note it (68.70), or does not note
the hypothesis that would save it (68.54) (M2, M3). Five transcription divergences are missing
from review/transcriptions.md (M5).

`python3 scripts/check_register.py --gap <detached worktree of GAP origin/main at fc59cfe>` prints
OK. For *jeux-de-position* it finds 4 Lean files, 291 declarations, 48 citations and 86
statements: 28 proved, 1 corrected, 1 refuted, 3 partial and 53 not formalised, as in the README.

## Statement by statement

| No. | Verdict | Note |
|---|---|---|
| 68.1 | *faithful* |  |
| 68.2 | *faithful* |  |
| 68.3 | *faithful* |  |
| 68.4 | *faithful* |  |
| 68.5 | *faithful* |  |
| 68.6 | *faithful* |  |
| 68.7 | *faithful* |  |
| 68.8 | *faithful* |  |
| 68.9 | *to correct* | p. 3, `Game.page3`. P. 2 sets « `C̄(j) = C ∖ C(j)` » (both transcriptions), which contains `C₀`. In 2°, the clause on `R(x) = ∅` of the right-hand side is struck, and « `∖ C̄₀(j)` » is added on the left only. So, as finally written, the right side `{x ∈ C̄(j) ∣ R(x) ⊂ G(j)}` contains every terminal position, and the equality fails at each terminal `x ∉ G₀(j)`. `page3` puts `x ∈ opp j` (non-terminal) on both sides, and its docstring quotes the page as `{x ∈ C̄(j) ∖ C̄₀(j) ∣ …}`. That is the intended statement (the blue addition shows it), but the restriction is a change the row does not record (M1). |
| 68.10 | *faithful* |  |
| 68.11 | *faithful* |  |
| 68.12 | *faithful* |  |
| 68.13 | *faithful with remarks* | p. 9. The margin reads « Si `x ∈ C` » in ours and « Si `x ∈ C₀` » in Book W. Only the second makes sense as a margin (for terminal `x`, acceptable means `x ∉ G₀(j')`). No verdict depends on it; add to transcriptions.md (M5). |
| 68.14 | *faithful* |  |
| 68.15 | *faithful* |  |
| 68.16 | *faithful* |  |
| 68.17 | *faithful* |  |
| 68.18 | *faithful* |  |
| 68.19 | *faithful* |  |
| 68.20 | *faithful* |  |
| 68.21 | *faithful* |  |
| 68.22 | *faithful with remarks* | p. 18. The definition of « éparpillement » carries three equivalent forms of `f ∼ f'` (`f' = f ∘ σ`; same decreasing sequence of nonzero values; same image measure). It is a claim as well as a definition, and the row does not mention it. True for finitely supported functions. Add to the Notes. |
| 68.23 | *faithful* |  |
| 68.24 | *faithful* |  |
| 68.25 | *faithful* |  |
| 68.26 | *faithful* |  |
| 68.27 | *faithful* |  |
| 68.28 | *faithful* |  |
| 68.29 | *faithful* |  |
| 68.30 | *faithful* |  |
| 68.31 | *faithful* |  |
| 68.32 | *faithful with remarks* | p. 21. The Notes cite `superlevel_mem` « (tagged p. 18) » in a row of p. 21. If it is cited at all, it belongs to the rows of p. 18 (68.22, 68.23, where `E_α(f)` is defined); on p. 21 it is out of place (M6). |
| 68.33 | *faithful* |  |
| 68.34 | *faithful* |  |
| 68.35 | *faithful* |  |
| 68.36 | *faithful* |  |
| 68.37 | *faithful* |  |
| 68.38 | *faithful* |  |
| 68.39 | *faithful* |  |
| 68.40 | *faithful* |  |
| 68.41 | *faithful* |  |
| 68.42 | *faithful* |  |
| 68.43 | *faithful* |  |
| 68.44 | *faithful* |  |
| 68.45 | *faithful* |  |
| 68.46 | *faithful* |  |
| 68.47 | *faithful with remarks* | p. 33. Right: `page33` weakens 1) and states 4) as « `x ∈ G₀(k)` for every `k ≠ α̂(x)` », the same for two players. The closing parenthesis (« et par suite `G ∪ P = C` », and so `G₀(j) ∪ G₀(j') = C₀`) is in the row's label but not in `page33`. It is immediate from the conclusion, and the Notes should say so. |
| 68.48 | *faithful* |  |
| 68.49 | *faithful* |  |
| 68.50 | *faithful* |  |
| 68.51 | *faithful* |  |
| 68.52 | *faithful* |  |
| 68.53 | *faithful* |  |
| 68.54 | *faithful with remarks* | p. 35. Book I reads in Exemple 2 an insertion « mais ici `J` nilpotent ». Ours has « mais avec `J` nilpotent, [ill.] » at the end of the NB of Exemple 1. With `J` only nil and `M` arbitrary, an element of `L` need not be nilpotent, and the « conditions de la remarque » fail. The modern reading gives the example (its own): `K = ℚ[t₁, t₂, …]/(tᵢ²)`, `u(e_k) = t_k e_{k+1}`. With `J` nilpotent (Book I), or `M` of finite type, it holds. The row has no note: add the hypothesis, the divergence, and the facsimile as the judge (M3, M5). |
| 68.55 | *faithful* |  |
| 68.56 | *faithful* |  |
| 68.57 | *faithful* |  |
| 68.58 | *faithful* |  |
| 68.59 | *faithful* |  |
| 68.60 | *faithful* |  |
| 68.61 | *faithful* |  |
| 68.62 | *faithful* |  |
| 68.63 | *faithful* |  |
| 68.64 | *faithful* |  |
| 68.65 | *faithful* |  |
| 68.66 | *faithful* |  |
| 68.67 | *faithful with remarks* | p. 44. Both transcriptions read, above (iv), the interlinear « Pour ceci, il suffit que `(u − id)^{n+1} = 0`, ou (ce qui revient au même) ». With the label (iv) struck, (iv) becomes a sufficient condition, not a fourth equivalent one. The Notes should say so: it is the page's own answer to « est-il nécessaire ? ». Also see M4 on the top-right margin NB of this page. |
| 68.68 | *faithful* |  |
| 68.69 | *faithful* |  |
| 68.70 | *faithful with remarks* | p. 45. « les conditions précédentes » are (i)–(iv) of the Cor of p. 44, so this corollary carries the same failure as 68.69. On `A = ℚ[ε]` (noetherian, `N(A)² = 0`), `u(a + bε) = a + 2bε` induces the identity on `A_red = ℚ`, while `(u − id)^k(ε) = ε` for every `k`, so `u` is not the exponential of a nilpotent derivation. The modern reading quietly states it for (i)–(iii) only. Keep *not formalised*, and say so in the Notes as for 68.69 (M2). |
| 68.71 | *faithful* |  |
| 68.72 | *faithful* |  |
| 68.73 | *faithful* |  |
| 68.74 | *faithful with remarks* | p. 47. `page47` proves the general case of the NB. The first case (« `∀ x`, `σ(x) ≠ ∅` ») is a case of it only with 1) (`j` surjective), which the NB, written between 2) and 3), presupposes. One clause in the Notes. |
| 68.75 | *faithful* |  |
| 68.76 | *faithful* |  |
| 68.77 | *faithful with remarks* | p. 49. Right on `card Ω(V) = 2`. The « Cor. » is a short induction from b) and axiom 1), so the Lean `Theory` is equivalent to the page's notion, not stronger. Note too that no `Theory` is constructed in Lean (c) is not formalised), so the non-vacuity of 68.80–68.84 rests on the classical model, not on Lean (M7). |
| 68.78 | *faithful* |  |
| 68.79 | *faithful* |  |
| 68.80 | *faithful* |  |
| 68.81 | *faithful with remarks* | p. 49. Book W reads, after « unicité de `φ` par récurrence sur dim. », « Existence [de `φ` / choix] ? », a question of his own on the existence half of b). Ours has « Existence [ill.] » with no « ? ». `canonical` proves that existence, which the Notes could say. Add the divergence (M5). |
| 68.82 | *faithful* |  |
| 68.83 | *faithful* |  |
| 68.84 | *faithful* |  |
| 68.85 | *faithful* |  |
| 68.86 | *faithful* |  |

Counts: 75 *faithful*, 10 *faithful with remarks*, 1 *to correct* (68.9).

## Main comments

**M1. 68.9: the second half of Theorem 1 is proved with its right-hand side restricted.**
- Location: 68.9, § 3 I; `page3` (docstring); § 2 (« `C(j)`, `C̄(j)` »).
- Observation: on p. 2, `C̄(j)` is `C ∖ C(j)` and contains `C₀`. From p. 23 on it is
  `(C ∖ C₀) ∖ C(j)`. On p. 3, 2°, the clause « et si `R(x) = ∅` … `x ∈ G₀(j)` » of the right side
  is struck, and « `∖ C̄₀(j)` » is added in blue on the left only. So, as finally written, the
  right side contains `C₀`. The equality then fails at every terminal position outside `G₀(j)`,
  in any game that has one. `page3` restricts both sides to `opp j` (non-terminal, initiative
  to another player). That is the intended statement, the left side's addition shows it, and
  the modern reading adopts the p. 23 convention (its note on p. 2). But the row says only
  « True without the margin's hypothesis », and the docstring of `page3` quotes the page as
  `{x ∈ C̄(j) ∖ C̄₀(j) ∣ …}`. Book W places the blue « `∖ C₀(j)` » of 1° on the right side, ours
  on the left; it does not bear on 2°, which reads the same in both.
- Evidence: our p. 2 (« Posons `C̄(j) = C ∖ C(j)` ») and p. 3 with its note on the blue ink;
  Book W scans 003, 004; `Game.opp`, `page3`.
- Action: add to the Notes that the right side is read on non-terminal positions (p. 2's
  `C̄(j)` contains `C₀`; the struck clause left the terminal case out), as a slip not counted
  false. The page's intent is plain, and the theorem as meant is proved. Correct the
  docstring's quotation (a docstring edit, nothing renamed). In § 2, say that `Game.opp` is the
  `C̄(j)` of p. 23, not that of p. 2.

**M2. pp. 44–45: two statements false as written, one of them unnoted.**
- Location: 68.69, 68.70; errata « Not counted false ».
- Observation: 68.69 has its note. 68.70 extends « les conditions précédentes », (i)–(iv), with
  (v). The same automorphism `ε ↦ 2ε` of `ℚ[ε]` (`A` noetherian) satisfies (i)–(iii) and (v) and
  not (iv). The row is silent, and the errata paragraph names only « pp. 38, 44 ». The
  `DualNumber ℚ` already in `Folder68Exponentials.lean` would give both refutations in a few
  lines (`u = 1 + theta`). Keeping them *not formalised* follows the register's criterion,
  applied as in the other registers.
- Evidence: checked by hand. `u` is a `ℚ`-algebra automorphism, `J = (ε)` with `J² = 0`, and
  `(u − id)(ε) = ε`. A nilpotent `Θ` would make `u − id = Θ(1 + Θ/2 + …)` nilpotent.
- Action: a note on 68.70, and « pp. 38, 44, 45 » in the errata paragraph. Optionally refute
  both in Lean and make them *refuted*.

**M3. p. 35, Exemple 2: the hypothesis « `J` nilpotent ».**
- Location: 68.54; review/transcriptions.md.
- Observation: Book I inserts « mais ici `J` nilpotent » into Exemple 2. Ours reads « mais avec
  `J` nilpotent » at the end of the NB of Exemple 1, followed by an illegible word. The modern
  reading notes that the example needs `J` nilpotent or `M` of finite type, with a
  counterexample of its own. Where the words stand decides whether the example is stated with
  its hypothesis or is false as written.
- Evidence: Book I scan 036; our p. 35; modern reading, Exemple 2 and its note.
- Action: view the facsimile of p. 35. Add the hypothesis (or the failure) to the Notes of
  68.54 and a row to transcriptions.md. *Not formalised* stays.

**M4. p. 44: the top-right margin NB is in neither the table nor the struck list.**
- Location: § 4 (« Struck passages »), 68.67.
- Observation: the margin « NB `u` induit l'identité sur `gr_J(A)` » is struck in ours (« barrée
  d'un trait oblique »). Book I reads it unstruck. The struck list names « the margins (ii'),
  (iii') and the label (iv) of p. 44 », not this NB. If unstruck, it would be false as written:
  on `ℚ[ε]` with `u(ε) = 2ε`, `J = (ε)` and `u(ε) − ε = ε ∉ J² = 0`.
- Evidence: our p. 44 and its note; Book I scan 045.
- Action: view the facsimile. If struck, add it to the struck list. If not, it is a statement
  (a row, *not formalised*, false as written by the same example). Record the divergence.

**M5. Five transcription divergences missing from review/transcriptions.md.**
- Location: review/transcriptions.md.
- Observation: (a) p. 3, 1°: the blue « `∖ C₀(j)` » is on the right side in Book W, on the left
  in ours (M1). (b) p. 9, margin: « Si `x ∈ C` » (ours) against « Si `x ∈ C₀` » (Book W).
  (c) p. 35: « mais ici `J` nilpotent » in Exemple 2 (Book I) against « mais avec `J`
  nilpotent » closing the NB of Exemple 1 (ours) (M3). (d) p. 44: the top-right NB struck (ours)
  or not (Book I) (M4). (e) p. 49: « Existence [de `φ`] ? » (Book W) against « Existence [ill.] »
  (ours). Also, on p. 45 Book I reads « `∀` opérateur diff. de `A` est d'ordre `≤ N` » where
  ours reads « `u` opérateur diff. »; the sense is the same. (c) and (d) change what a row
  says; the others change no verdict. The file says the comparison was made only where a
  verdict depends on it, which is honest, but (c) and (d) are such places.
- Evidence: Book W scans 004, 010, 050; Book I scans 036, 045, 046.
- Action: add the rows; facsimile for (c) and (d).

**M6. The Literature check: wording and placement.**
- Location: README source 5, § 3 II, § 5 item 5, rows 68.21, 68.31, 68.32.
- Observation: the Literature file reads a paper whose own header calls it an AI-produced
  research programme, not checked by a human. The register calls it « an AI-produced paper »,
  « a check and not evidence ». Say « AI-produced, checked by no person ». The 14 declarations
  tagged p. 16, `superlevel_mem` (p. 18) and `CardComplete` (p. 20) are the 16 the register
  counts, and it rightly says they answer no statement of the folder. `superlevel_mem` is noted
  in 68.32 (p. 21), not at p. 18.
- Evidence: the tags on origin/main (`git grep 'montpellier "68'`); the module documentation of
  the Literature file.
- Action: the wording, and move the `superlevel_mem` note to 68.22 or 68.23.

**M7. Orientation: the axioms have a model, but not in Lean.**
- Location: 68.77, 68.80, 68.81, 68.84; README.
- Observation: `Theory` takes `card Ω(V) = 2` as a field. The page's « Cor. » derives it from
  `Ω(0) ≃ {±1}` and the bijectivity of `St` by induction on the dimension, so the structure is
  equivalent to the page's notion. Since c) is not proved, no `Theory` is built in Lean. The
  theorems a), b) and `sg ∘ det` are not empty, because the usual orientations (with the
  outward-normal Stokes map) satisfy every field. That is classical, and the register can say
  it in one sentence. On p. 49 the question mark of the Dém (« Existence d'une théorie de
  l'orientation ? ») is his own, and Book W reads another on the existence half of b) (68.81).
- Evidence: the fields of `Theory`; p. 49 in both transcriptions.
- Action: one sentence in § 3 VI–VII; optionally prove the « Cor. » (then 68.77 is *proved*)
  and build the standard model.

**M8. Completeness.**
- Location: pp. 1–55.
- Observation: every labelled statement of the folder has its row: each Prop, Cor, Lemme, Th, NB,
  Remarque, Exemple and Déf of pp. 1–55, the unlabelled claims that later pages use, and the
  three drafts of the games. The outside-the-count list is right (p. 6 barred, p. 13 title,
  p. 17 typed table, blank pp. 22, 34, 46, 48, typescript pp. 50, 52, 54). Missing: the margin NB
  of p. 44 (M4), and three small unlabelled claims that need only a word in the Notes of their
  rows. These are the three forms of `f ∼ f'` (p. 18, 68.22), the bracket of p. 19 on the
  symmetry of « prétassé » when `G` is commutative (68.27), and « [NB si `𝒰` est commutatif
  alors ce sont des hom. de groupes] » after Th. 2 (p. 36, 68.56).
- Evidence: our transcription, every page; Book W and Book I where cited above.
- Action: M4; optionally the three notes.

## Answers

23 December 2026, GAP [#393](https://github.com/Commutator-IO/GrothendieckArchivesProofs/pull/393)
(squash-merged as `7d0297d`) and the edition commit that adds this section. Each point was checked
against both transcriptions, the Lean on GAP `origin/main` and, for pp. 3, 9, 35, 44, 45 and 49,
the facsimile (`archives/raw/68.pdf`, PDF page = our page + 1, the first being the archive's
cover; viewed only, nothing kept). Our transcription is corrected where the facsimile settles a
reading (pp. 3, 9, 35, 44, 49; `% Revised:` lines in `batch-01` to `batch-03`), and so is the
modern reading (pp. 3, 35, 44, 45, 49). Totals: refuted 1 → 3, not formalised 53 → 51.

| Item | Answer |
|---|---|
| 68.9, M1 | Accepted. As finally written, the right side of 2° ranges over the `C̄(j) = C ∖ C(j)` of p. 2, which contains `C₀`, and the clause on `R(x) = ∅` is struck: the right side holds every terminal position and the left side none, so the equality fails as soon as `C₀ ≠ ∅` (at every terminal position, not only those outside `G₀(j)`, since the left side excludes `C̄₀(j)` altogether). The left side's « `∖ C̄₀(j)` » shows the non-terminal positions are meant. Recorded in the row, § 3 I and the errata paragraph as a slip, not counted false; *proved* kept. The docstring of `page3` now quotes the page (right side `{x ∈ C̄(j) ∣ R(x) ⊆ G(j)}`) and says how it is read; that of `opp` and the § 2 line say that `Game.opp` is the `C̄(j)` of p. 23. Nothing renamed. On the facsimile, the blue « `∖ C₀(j)` » of 1° is on the right side, as Book W reads (M5 a). |
| 68.54, M3 | Accepted, settled by the facsimile. « mais avec `J` nilpotent, » is written in the interline above « `M` un `K`-module », ends with a comma, and a stroke inserts it after « comme dans Exemple 1, »: it belongs to Exemple 2 (Book I's placement; the word « avec » is ours, uncertain). The example is stated with its hypothesis and is right (`J^n = 0` gives `L^n = 0`). Row: assumption « `J` nilpotent » and the note; *not formalised* kept. Our transcription moves the words into Exemple 2; the modern reading withdraws its departure (the hypothesis is the page's) and keeps its example as the reason it is needed. |
| 68.70, M2 | Accepted; *not formalised* → *refuted*. The first Corollary of p. 45 extends « les conditions précédentes », (i)–(iv) of p. 44, unstruck on the facsimile and in both transcriptions. `page45_cor_fails` (`68, 45`): on `ℚ[ε]` (noetherian, `N(A)² = 0`), `u(a + bε) = a + 2bε` is a ring automorphism, `u(a) − a` is nilpotent for all `a` (v), and `u` is not `exp Θ` for any nilpotent derivation (`not_exists_exp_eq_twice`: `exp Θ − 1` would be nilpotent, `u − 1` fixes `ε`). The same `u` refutes 68.69 (`page44_cor_fails`, `68, 44`: `J² = 0`), *not formalised* → *refuted*; the errata list both, and its paragraph no longer names p. 44. The modern reading states the p. 45 Corollary for (i)–(iii) and now says so in a footnote. |
| 68.67 | Accepted. The interline above (iv) makes it a sufficient condition (his answer to « est-il nécessaire ? »), now in the Notes, with the struck top-right NB (M4). |
| 68.47 | Accepted, by a Lean statement. `page33_union` (`68, 33`): under the hypotheses of the second part, `G ∪ P = C` and `G₀(j) ∪ G₀(j') = C₀`. Added to the Lean column and § 3 III. |
| 68.13 | Settled by the facsimile: the margin reads « Si `x ∈ C₀`, », as Book W. Note on the row; our transcription corrected. |
| 68.22, 68.27, 68.56, M8 | Accepted: the three forms of `f ∼ f'` (68.22), the symmetry of « prétassé » for commutative `G` (68.27) and the NB that the maps of Th. 2 are homomorphisms for commutative `𝒰` (68.56) are in the Notes. No row added: each is a clause of a statement already counted. |
| 68.32, M6 | Accepted. The note on `superlevel_mem` moves to 68.22, the row of p. 18 that it is tagged for (it answers no statement there either). The Literature file is called « AI-produced and checked by no person » in the chapter header, § 3 II, § 5 item 5, the notes and the README. |
| 68.74 | Accepted: the Notes say that the first case of the NB is a case of `page47` given 1), which the NB presupposes. |
| 68.77, M7 | Accepted: the Notes and § 3 VI–VII say that the « Cor. » makes `Theory` equivalent to the page's notion, and that the theorems are not empty because the usual orientations satisfy every axiom (classical; no `Theory` is built in Lean). Proving the « Cor. » and building the standard model are left open (#365, step 3). *Partial* kept. |
| 68.81 | Settled by the facsimile: after « Existence » a short addition at the edge, read « de `φ` » (uncertain), and a « ? », as Book W. The Notes say it is his own question on the existence half of b), which `canonical` proves; our transcription and the modern reading corrected. |
| M4 | Settled by the facsimile: the top-right NB « `u` induit l'identité sur `gr_J(A)` » is crossed by a long oblique line. It is struck, as ours reads (Book I reads it unstruck). Added to the struck list of § 4; no row. Unstruck it would be false (`u(ε) − ε = ε ∉ J² = 0`). |
| M5 | Accepted: (a) p. 3, (b) p. 9, (c) p. 35, (d) p. 44, (e) p. 49 and the p. 45 « `∀` / `u` » are rows of review/transcriptions.md, each with the facsimile's verdict where it was viewed. (a) Book W; (b) Book W; (c) Book I's placement; (d) ours; (e) Book W. |
