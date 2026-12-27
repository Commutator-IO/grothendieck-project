# Chapter 1 — Games of position, and the other subjects of folder 68

*Jeux de position*, notes in his hand, undated (the inventory gives « à partir de 1978 – à partir
de 1983 »), folder 68: 55 facsimile pages, of which 47 carry his mathematics. The folder holds
five subjects that nothing on the pages connects: games of position (three drafts), arrangements
of functions on a group, exponentials in characteristic zero, orientation of real vector spaces,
and graded determinants.
Lean: `Grothendieck/Combinatorics/Folder68Games.lean`,
`Grothendieck/RingTheory/Folder68Exponentials.lean` (GAP #362, this register) and
`Grothendieck/Combinatorics/Folder68Arrangements.lean` (GAP #427, #451, #454, #458, #462, #467, #469, #471, #500, #505, pp. 16, 18–21),
`Grothendieck/AlgebraicTopology/Folder68.lean` (pp. 49, 51, written before this register for the
finding `68-orientation-stokes-axioms`; GAP #456, #476, #481, #485, #491, #500). The Literature check
`Literature/AlgebraicTopology/Alderliefste2612_00472CosetGradings.lean`, on an AI-produced paper
checked by no person, tags pp. 16, 18 and 20. Issues #304 (folder 68) and #365, method of #203
and #235; the review's answers are in GAP #393; step 3 in GAP #427.
[Back to the register](README.md).

## 1. What the chapter does

- **Games of position, first draft (pp. 1–13).** A game: positions `C`, a relation `R`
  (successors), terminal positions `C₀`, players `J`, the initiative `C ∖ C₀ → J`, terminal
  positions `G₀(j)` winning for `j`. Parties, the levels `C_i` (positions whose parties have at
  most `i` moves), strategies (sets of allowed moves at the player's positions), winning
  positions `G(j)`. Theorem 1, the fixed-point equations for `G(j)`; a largest winning strategy;
  positions acceptable against `j'` and Theorem 2; the reduction to a two-player game `J(j')`;
  the recursive construction `G_i(j)` and a « ? Th 3 », `⋃ G_i(j) = G(j)`. P. 13 is the title of
  a §6 never written.
- **Arrangements on a group (pp. 14–21).** Scratch computations on sums of finite subsets
  (pp. 14–15); axioms for families of finite subsets over a double cover `G̃ → G` (p. 16); the
  pairing `|f, g|`, the preorder `f' ≺ f` (weak majorisation), « couples prétassés » and
  « tassés », the « condition K » (pp. 18–21).
- **Games of position, second draft (pp. 23–33).** The same data; the lemma on maximal parties;
  the fixed-point theorem with a complete proof (pp. 25–28, by a well-ordering); strategies
  against `j` and admissible positions; for two players, `C = G(j) ⊔ G(j') ⊔ N`; alternating
  games, winning, losing and null positions; a characterisation of `(G, P)` without infinite
  parties (p. 33).
- **Exponentials in characteristic zero (pp. 35–45).** `exp` on nilpotent elements of a
  `ℚ`-algebra, formal one-parameter groups acting on algebras and modules, tensors, `K`-functors,
  globalisation to schemes, unipotent automorphisms and nilpotent derivations.
- **Games with `N` players (p. 47).** A third draft, reduced to the data.
- **Orientation (pp. 49–53)** and **graded determinants (p. 55).** Axioms for a theory of
  orientation through Stokes maps, its uniqueness and the sign of the determinant; axioms for a
  determinant functor to a graded Picard category.

Mathlib has relations and their reflexive-transitive closures, well-orders and `WellFounded.min`,
`IsNilpotent.exp` and the exponential law for commuting nilpotents, derivations and dual
numbers, determinants and `GL(n, ℝ)`. It lacks combinatorial games in this sense (games on a
graph with a winning set; its `SetTheory.PGame` is Conway's games, where the player who cannot
move loses, and covers neither positional strategies, draws nor the attractor), majorisation of
finitely supported functions and rearrangement inequalities beyond finite sums, the logarithm of
unipotent elements, formal groups as functors on algebras, and Picard categories. The Lean
therefore proves the game theory of pp. 1–33 and 47 in full generality, on a structure written
for it (`Game`); the rest of the folder is proved where it is short (pp. 35, 45, 49, 51) and
otherwise not formalised.

## 2. Setting and notation

| His term | Current name | Lean |
|---|---|---|
| jeu (de positions), positions, `R`, `C₀`, `i` / `α`, `G₀(j)` | game on a directed graph with a reachability objective per player | `Grothendieck.Folder68Games.Game` |
| `C(j)`, `C̄(j)` | non-terminal positions where `j` has, or has not, the initiative | `Game.own`, `Game.opp` (the `C̄(j) = (C ∖ C₀) ∖ C(j)` of p. 23; that of p. 2, `C ∖ C(j)`, contains `C₀`) |
| partie (terminée, infinie, circulaire) | path (maximal, infinite, cycle) | `ReflTransGen`, maps `ℕ → C` |
| `C_i`, `C_∞` | positions of rank `≤ i` | `Game.level` |
| stratégie pour `j`, partie compatible | positional multi-strategy, consistent play | `Game.Strategy`, `Game.Move` |
| stratégie gagnante pour `x`, `G(j)` | winning strategy, winning region (attractor of `G₀(j)`) | `Game.Wins`, `Game.G` |
| stratégie contre `j`, `J'`-stratégie; acceptable, admissible | strategy of the coalition; blocking `j` | `Game.Counter`, `Game.Admissible` |
| `G_i(j)`, `G_∞(j)` | the attractor's stages | `Game.Gi`, `Game.F` |
| jeu alterné, `α̂`; gagnante, perdante, nulle | alternating game; N-, P-, D-positions | `Game.IsAlternation`, `Game.winSet`, `Game.loseSet` |
| `f' ∼ f`, `f' ≺ f`, `∣f, g∣` | equimeasurable, weak submajorisation, rearrangement pairing | — |
| `N(𝔸)`, `exp`, `Ĝ_a` | nilradical, nilpotent exponential, formal additive group | mathlib `IsNilpotent.exp` |
| théorie de l'orientation, `St_{V'}` | orientation torsor with Stokes maps | `Grothendieck.Folder68.Theory` |

Homonymies: `G` is a set of positions (pp. 31–33), `G(j)` the positions winning for `j`, and a
group (pp. 14–21); `N` is the set of null positions (pp. 29–32), the number of players (p. 47), the
nilpotent elements `N(A)` (pp. 35–45); `Σ` is a strategy (pp. 2–33) and the successor relation
(p. 47); `J'` and `J(j')` (p. 11) are a coalition and an auxiliary game.

## 3. Results, in the order of the pages

Every labelled statement of the folder, and every unlabelled claim a later page uses, is a row of
the status table (§ 4), numbered `68.1` to `68.86` in the order of the subjects (pages 1–13,
14–21, 23–33, 35–45, 47, 49–53, 55).

### I. Games of position, first draft (pp. 1–13): 68.1–68.18

The levels: `C_i` is increasing and is the set of positions all of whose parties have at most `i`
moves (68.3, `page1_level`); a circular partie gives an infinite one, and conversely for finite
`C` (68.2); `C = ⋃ C_i` iff a function `ℓ` decreases along moves (68.5), which excludes infinite
parties, and for finite `C` the converse holds with `C = C_{N−1}` (68.6). Theorem 1 (68.9) is
true without the margin's hypothesis « s'il n'y a pas de partie infinie », once its 2° is read on
non-terminal positions on both sides (as written, the right side ranges over the `C̄(j)` of
p. 2, which contains `C₀`: a slip, not counted false); the page's own proof of
2°, `⇐` (p. 5), stays in the winning positions without showing that the partie ends, so it needs
the hypothesis, and p. 6, which tries the general case by a well-ordering, is barred by a long
oblique line. The Lean follows the second draft's proof (68.38). Theorem 2 and the
counter-strategy of p. 10 are proved (68.14, 68.15). The reduction to `J(j')` (68.16) is proved
for two players: without infinite parties, the positions not winning for `j'` are those winning
for `j` (`page11`).

« ? Th 3 » (68.18). `G_i(j)` is increasing and inside `G(j)` (68.17). The margin's hypothesis
reads, on the facsimile and in the second transcription, « Si `C` fini et s'il n'existe pas de
partie infinie. Plus généralement si `C = ⋃ C_i` » (our transcription has « ou »). Under it the
statement holds by his induction (`page12_th3`, run with the index made explicit:
`G(j) ∩ C_i ⊆ G_i(j)`). Beyond the margin, it holds for every finite `C` (`page12_finite`),
because `G(j)` is the least fixed point of the operator (`G_subset_of_F_subset`). It fails when
the only hypothesis is that there are no infinite parties (`page12_no_infinite_not_enough`). That
is the « ou » reading, which the facsimile does not support.

### II. Arrangements on a group (pp. 14–21): 68.19–68.32

None formalised. The rearrangement pairing, weak majorisation and the « tassé » conditions would
need finitely supported functions up to permutation and their decreasing rearrangements, which
Mathlib does not have; the modern reading checks two cases (the profiles `3 2 2 1 1`, `3 2 2 2`)
and gives, its own, a counterexample to the converse of « tassé ⇒ prétassé », which the page
does not assert. The Literature check on an AI-produced paper, checked by no person, encodes the
axioms of p. 16
(`ChainGrading`, `CoreSystem`) and the « condition K » (`CardComplete`); its theorems are the
paper's, not statements of the page (§ 5).

### III. Games of position, second draft (pp. 23–33): 68.33–68.48

The lemma on maximal parties (68.34) and the proposition that no position is winning for all
players of `J'` when the `G₀(j)` have empty intersection (68.36). The Proposition of p. 25
(68.37) and the Theorem (68.38) are proved as on the pages: for a) `⊃`, a winning strategy
changed at one point, never revisited; for b) `⊃`, the strategies `Σ_{x₁}` combined through a
well-ordering, the map `ε`, the lemma of p. 27 (68.39) and the decreasing sequence `ε(xᵢ)`, made
stationary at its least value. The Theorem of pp. 28–29 (68.41) and its corollary
`C = G(j) ⊔ G(j') ⊔ N` (68.42) hold; the corollary does not need `J = {j, j'}`. Alternating
games: the criterion of p. 31 and the uniqueness of `α̂` off isolated positions (68.44), the
recursion of p. 32 (68.46), the Proposition of p. 33 (68.47), with its closing parenthesis
`G ∪ P = C`, `G₀(j) ∪ G₀(j') = C₀` (`page33_union`).

The Corollary of p. 33 (68.48) is *corrected*. As written, condition 1) asks every `x ∈ G̃` for a
move into `P̃`; then the pair `(G, P)` itself fails it as soon as a terminal position is winning
for the player who would have the move (`page33_cor_fails`: the game `true → false`). Asked only
of non-terminal positions, as condition 3) presupposes, the corollary holds (`page33_cor`). The
Proposition (68.47) stays true with 1) as written, which only strengthens its hypothesis.

### IV. Exponentials (pp. 35–45): 68.49–68.72

Theorem 1, 2) holds for `exp` by mathlib (68.50, *partial*: the logarithm is not set up). The
last Corollary of p. 45 (68.72) is *refuted*. With `L_K(A, I)` defined, as on the page, by
`Θ(A) ⊆ I` alone, a) `Θ^{N+1} = 0` fails: on the dual numbers `ℚ[ε]`, with `I = (ε)` and
`N = 1`, the derivation `a + bε ↦ bε` has `Θ²(ε) = ε` (`page45_fails`). The Corollary of p. 44
(68.69) and the first Corollary of p. 45 (68.70) are *refuted*: both give (iv), `u = exp Θ` with
`Θ` a nilpotent derivation, as equivalent to the other conditions, and the automorphism
`a + bε ↦ a + 2bε` of `ℚ[ε]` has `J² = 0`, `N(A)² = 0` and is the identity on `A_red`, but is not
such an exponential (`page44_cor_fails`, `page45_cor_fails`). With (i)–(iii) only, as the
modern reading states them, both stand (not formalised). The Proposition above them had struck
the label (iv) and asked « est-il nécessaire ? »; its interlinear makes (iv) a sufficient
condition. Exemple 2 of p. 35 carries « mais avec `J` nilpotent », inserted on the facsimile,
and is right with it. The modern reading also finds the bijections of p. 38 (for modules not
of finite type) false as written; that is not checked in Lean here and stays *not formalised*.

### V. Games with `N` players (p. 47): 68.73–68.74

The map `ρ` of a circular game is unique when every player has the turn at some position with a
successor (`page47`).

### VI–VII. Orientation, graded determinants (pp. 49–55): 68.75–68.86

The theorem of p. 49 was proved before this register. a) every morphism of theories of
orientation is an isomorphism; b) two theories are related by exactly one isomorphism. So was
the reduction of p. 51 to `ε_n = sg ∘ det` (68.80, 68.81, 68.84). There the bijectivity of the
Stokes maps and `card Ω(V) = 2` are taken as axioms (68.77, *partial*); existence c) is not
proved. The page's « Cor. » derives `card Ω(V) = 2` from `Ω(0) ≃ {±1}` and axiom 1) by induction
on the dimension, so `Theory` is equivalent to the page's notion, not stronger. No `Theory` is
built in Lean; the theorems are not empty because the usual orientations, with the
outward-normal Stokes maps, satisfy every axiom (classical, not formalised). Page 53 (products
and signs) and the axioms of p. 55 are not formalised.

## 4. Status table

| No. | Page | Label | Assumes | Lean | Status | Notes |
|---|---|---|---|---|---|---|
| 68.1 | 1 | §1 the data: positions `C`, relation `R`, terminal `C₀ = {R(x) = ∅}`, players `J`, initiative `i : C ∖ C₀ → J`, `G₀(j) ⊂ C₀`; NB (margin) `G₀(j) ⊂ C₀(j)` not assumed |  | — | not formalised | Definitions, set up as `Game` (with `α` defined everywhere, used only off `C₀`). Nothing to prove. The restriction to `C ∖ C₀` is added in blue ink; the NB on `i` is struck. |
| 68.2 | 1 | Prop: a circular partie gives an infinite partie; the converse holds if `C` is finite |  | `Game.page1_circular` | proved |  |
| 68.3 | 1 | Prop: `(C_i)` increasing; `C_i` = the positions all of whose parties have length `≤ i` | `C_{-1} = ∅`, `C_i = {R(x) ⊂ C_{i-1}}` | `Game.page1_level` | proved |  |
| 68.4 | 1 | Cor: `C_∞ = ⋃ C_i` = the positions from which the lengths of parties are bounded |  | `Game.page1_level` | proved | Immediate from 68.3. A first « l'une des » is struck. |
| 68.5 | 2 | Cor: a) `C = C_∞` ⇔ b) there is `ℓ : C → ℕ` with `ℓ(y) < ℓ(x)` for `y ∈ R(x)`; then `x ∈ C_{ℓ(x)}` |  | `Game.page2_cor` | proved | a) is glossed « l'une des longueurs … est finie »; what is equivalent is « bornées », as 68.4 says (the reading's note). |
| 68.6 | 2 | NB: these conditions exclude infinite parties; if `C` is finite (`N` elements) the converse holds and `C = C_{N−1}` |  | `Game.page2_nb` | proved | « la réciproque est vraie » is of uncertain reading on an overwritten line; the sense is that of the following words. |
| 68.7 | 2 | §3: strategy for `j` (`Σ ⊂ (C(j) × C) ∩ R`, nonempty at non-terminal positions), compatible partie, strategy winning for `x` (a) no infinite partie, b) terminated parties end in `G₀(j)`), `G(j)` |  | — | not formalised | Definitions: `Game.Strategy`, `Game.Move`, `Game.Wins`, `Game.G`. |
| 68.8 | 2 | NB: `G(j) ∩ C₀ = G₀(j)` |  | `Game.page2_terminal` | proved |  |
| 68.9 | 3 | Thm 1: 1°) `(C(j) ∖ C₀) ∩ G(j) = {x ∈ C(j) ∣ R(x) ∩ G(j) ≠ ∅}`; 2°) `(C̄(j) ∖ C̄₀(j)) ∩ G(j) = {x ∣ R(x) ⊂ G(j)}` | margin: « S'il n'y a pas de partie infinie » | `Game.page3`, `Game.page25` | proved | True without the margin's hypothesis, read on non-terminal positions: as written, the right side of 2° ranges over `C̄(j) = C ∖ C(j)` (p. 2), which contains `C₀`, the clause on `R(x) = ∅` being struck, so it contains every terminal position, which the left side excludes; the left side's « `∖ C̄₀(j)` » shows what is meant, and `page3` reads both sides on `opp j`. A slip, not counted false. On the facsimile the blue « `∖ C₀(j)` » of 1° is on the right side (review/transcriptions.md). The page's proof of 2° `⇐` (p. 5) only shows that the partie stays in `G(j)`, which suffices without infinite parties; the Lean proof is that of pp. 25–28 (68.38). The general attempt of p. 6 is barred (outside the count). |
| 68.10 | 3 | Lemme: `Σ` winning for `x ∈ C(j)` ⇒ `Σ(x) ⊂ G(j)`, and `Σ` is winning for each `y ∈ Σ(x)` |  | `Game.Wins.of_reach` | proved | « Trivial sur définitions ». |
| 68.11 | 5, 7–8 | Corollaire: for `Γ ⊂ G(j)` « stable », a strategy winning for every `x ∈ Γ`, and a largest one (`Σ(z) = R(z) ∩ G(j)` on `Γ`, `R(z)` elsewhere) |  | `Game.IsStable`, `Game.largest`, `Game.page7`, `Game.page8`, `Game.page5_cor`, `Game.page5_cor_no_largest` | partial | « stable » is of uncertain reading and not defined on the page; `Game.IsStable` reads it in the struck conditions of p. 7 (the reading's definition, not the page's). With it, and without infinite parties (the margin of Theorem 1, not repeated here), the strategy of p. 7 wins on all of `Γ` (`Game.page7`) and contains every strategy winning on `Γ` (`Game.page8`, which does not use `Γ ⊂ G(j)`). With infinite parties there may be no largest one (`Game.page5_cor_no_largest`, three positions); not counted false. Partial because the definition of « stable » is ours. The page writes `R(z)` for `R(x_i)`. |
| 68.12 | 8–9 | §4: `J'`-strategies; a `J'`-strategy acceptable for `x` against `j'`; `x` acceptable against `j'` |  | — | not formalised | Definitions: `Game.Counter`, `Game.Admissible` (the strategy of p. 28 is the same notion). |
| 68.13 | 9 | « Cela implique que `x ∉ G(j')` » (an acceptable position is not winning for `j'`) |  | `Game.page29` | proved | The page writes `G(j)` where the argument needs `G₀(j')`. Uses the lemma on maximal parties (68.34). The margin reads « Si `x ∈ C₀` » (facsimile, as Book W; ours had « `C` »): for terminal `x`, acceptable means `x ∉ G₀(j')`. |
| 68.14 | 9 | Théorème 2: `x ∉ G(j')` ⇔ `x` acceptable against `j'` |  | `Game.page9` | proved |  |
| 68.15 | 10–11 | the `J'`-strategy `Σ'(z) = R(z)` on `G(j')`, `R(z) ∩ Ḡ(j')` elsewhere, is a strategy and acceptable for every `x ∈ Ḡ(j')` |  | `Game.counterStar`, `Game.page29` | proved | Its being a strategy uses 2° of Theorem 1. |
| 68.16 | 11 | the auxiliary game `J(j')` (`j'` against the coalition `j̄`, `G'₀(j̄) = C₀ ∖ G₀(j')`): acceptable against `j'` ⇔ winning for `j̄`; « gagnante pour `j` ⇒ non gagnante pour `j'` » and the converse | margin: no infinite partie | `Game.page11`, `Game.coalition`, `Game.Counter.toCoalition`, `Game.Counter.ofCoalition`, `Game.page11_acceptable_iff`, `Game.page11_coalition`, `Game.page11_coalition_margin`, `Game.coalition_inverse` | proved | For any number of players: `Game.coalition` is `J(j')`, the `J'`-strategies are the strategies of `j̄` (`Game.Counter.toCoalition`, `Game.Counter.ofCoalition`; inverse to each other up to the positions of `j'`, where a coalition strategy does not act: `Game.coalition_inverse`, GAP #505), acceptable against `j'` ⇔ winning for `j̄` (`Game.page11_acceptable_iff`), `x ∉ G(j')` ⇔ `x` winning for `j̄` (`Game.page11_coalition`), under the margin, which is needed (`Game.page11_coalition_margin`: one position, its own successor). The two-player « gagnante pour `j` ⇒ non gagnante pour `j'` » and its converse are `Game.page11`. |
| 68.17 | 12 | `G_i(j) ⊂ G_{i+1}(j)` and `G_i(j) ⊂ G(j)` | `G_0(j)` given, `G_i(j)` by the formula of the page | `Game.page12` | proved |  |
| 68.18 | 12 | « ? Th 3 » `G_∞(j) = G(j)`, proved by induction: `G_∞(j) ∩ C_i = G(j) ∩ C_i` | margin: `C` finite and no infinite partie; more generally `C = ⋃ C_i` | `Game.page12_th3`, `Game.page12_finite`, `Game.page12_no_infinite_not_enough` | proved | As the facsimile and the second transcription read the margin (« et »; ours « ou »; see review/transcriptions.md). Also true for every finite `C` (`page12_finite`); false with « no infinite partie » alone (`page12_no_infinite_not_enough`), a reading the facsimile does not support; the « ? » stands on the page. A first, boxed and hatched attempt is struck. |
| 68.19 | 14–15 | scratch computations: sums `E ∔ x * E`, tables of sums, the boxed `3 2 2 2` and `(V₁ ∔ {x}) * (V₁ ∔ {x}) = 2G + {u}` |  | — | not formalised | No sentence; the modern reading identifies convolution profiles and checks two of them. Mirror-written show-through on p. 15 is not his text. |
| 68.20 | 16 | in `G = ℤ/(2m+1)`: `E_i = [−i, i]`, `F_j = [m − j, m + 1 + j]`, `F_i * F_j = Σ β E_k`, `E_i * E_j = Σ α E_k`, `E_i * F_j = Σ γ F_k` with nonnegative coefficients |  | `Page16.page16`, `Page16.E`, `Page16.F`, `Page16.conv` | proved | GAP #500: coefficients in `ℕ`; a symmetric function decreasing along the levels is such a combination (`Page16.decomp`), and convolution by an arc decreases along them (`Page16.conv_shift`); `F_m = G`. The page writes `E₁ = ε` where `E₀ = {0}` is meant (the reading). |
| 68.21 | 16 | axioms a)–d), d') for families `𝒜(g̃)` of finite subsets over `G̃ → G` (totally ordered, `A = g * Ǎ`, `A * B ∈ C(g̃h̃)`, translation by `₂G`, alignment) |  | — | not formalised | Definitions, with nothing claimed on the page. Encoded by `ChainGrading`, `CoreSystem` in the Literature check (tagged p. 16), whose theorems are an AI-produced paper's (§ 5). |
| 68.22 | 18 | `∣f, g∣ = sup_{f'∼f} ⟨f', g⟩ = sup_{g'∼g} ⟨f, g'⟩ = sup ⟨f', g'⟩`; NB `∣f, g∣` depends only on the classes of `f`, `g`; margin: `f ∼ g` ⇒ `∣f, g∣ = ‖f‖²₂` |  | `Rearr`, `pair`, `page18_pair`, `page18_nb`, `page18_margin`, `pairSupp`, `page18_pair_supp`, `page18_nb_supp`, `page18_margin_supp`, `page18_rearr_iff_decRearr`, `page18_rearr_iff_fibre` | proved | As on the page, for `G` any set and `f`, `g` finitely supported (`pairSupp`, a supremum of finite sums; GAP #451): the three sups agree (`page18_pair_supp`), the NB (`page18_nb_supp`), the margin, read in part (`page18_margin_supp`); first for `G` finite (`page18_pair`, `page18_nb`, `page18_margin`, GAP #427). Of the three equivalent forms of `f ∼ f'`, the second (same decreasing sequence of values, the margin « `A(f) = A(f')` ») is `page18_rearr_iff_decRearr` (GAP #454); the third (same image of the counting measure, fibres of the same cardinal) is `page18_rearr_iff_fibre` (GAP #462). `superlevel_mem` of the Literature check (tagged p. 18, on an AI-produced paper checked by no person) is about the paper's cones and answers no statement here. |
| 68.23 | 18 | (label struck) `⟨f', g'⟩` attains the sup iff the level sets `E_α(f')`, `E_β(g')` are nested, iff a total order makes both decreasing |  | `page18_prop`, `page18_prop_supp` | proved | For `G` any set and `f`, `g ∈ ℝ[G]⁺` finitely supported (`page18_prop_supp`, GAP #451; first for `G` finite, `page18_prop`), stated for `f`, `g` (by the NB the same for `f'`, `g'`): `⟨f, g⟩ = ∣f, g∣` ⇔ the `E_α(f)`, `E_β(g)` (`α, β > 0`) are comparable ⇔ a total order makes both decreasing; by the rearrangement inequality, reduced to a finite set that the permutation moves, and a transposition. The bracket « [si `G` est fini ou dénombrable] `∼ [0, n]` ou `ℕ` » (the order type of the total order) is not formalised: the Lean gives a total order only. The page writes `E_α(g')` for `E_β(g')`. |
| 68.24 | 18 | (label struck) `f' ∼ f` ⇔ `∣f', g∣ = ∣f, g∣` for all `g` ⇔ for all finite `A` |  | `page18_rearr_iff` | proved | For `G` any set and `f`, `f' ∈ ℝ[G]⁺` finitely supported (GAP #454). The hard direction (`rearr_of_topSum`): equal largest sums over `n` points for all `n`, by induction on the support, removing a largest value and joining the two maxima by a transposition. |
| 68.25 | 18 | Prop: a) `∣f', g∣ ≤ ∣f, g∣` ∀ `g`, b) ∀ finite `A`, c) the partial sums of the decreasing sequences; « on écrit `f' ≺ f` » |  | `Prec`, `page18_prec_ab`, `decRearr`, `page18_prec_ac` | proved | Weak submajorisation, for `G` any set and finitely supported `f, f' ≥ 0` (GAP #451, #454). `Prec` is a). a) ⇔ b) (`page18_prec_ab`) is proved by induction on the support of `g`, peeling off its smallest level. a) ⇔ c) (`page18_prec_ac`) uses `A(f)` (`decRearr`), defined through the largest sums `topSum`; it is decreasing and determines `f` up to `∼`. c) is written `Σ_0^n`, `n ∈ ℕ*`, omitting the first inequality (the reading): the Lean takes every `n ∈ ℕ`. Misprint recorded in the errata. |
| 68.26 | 19 | NB: `≺` is a preorder with equivalence `∼`; NB: the sup of `⟨f', g⟩` over `f' ≺ f` is attained at some `f' ∼ f`; Cor: `f' ≺ f` ⇔ `∣f', g'∣ ≤ ∣f, g∣` for `g' ≺ g` |  | `page19_preorder`, `page19_equiv`, `page19_nb`, `page19_cor` | proved | A first Cor is struck. GAP #451, #454: `≺` is a preorder (`page19_preorder`) whose equivalence is `∼` (`page19_equiv`, by 68.24); the sup is `∣f, g∣`, attained at some `f' ∼ f` (`page19_nb`); the Cor (`page19_cor`, through `∣f, g∣ = ∣g, f∣`). |
| 68.27 | 19 | Prop: a) `‖f' * g'‖_∞ ≤ ‖f * g‖_∞` for `f' ≺ f`, `g' ≺ g`, b), c) `∣f, g∣ = ‖f * g‖_∞`, d) `E_*(f) ∪ E_*(ε_s ǧ)` totally ordered for some `s`: « couple prétassé » |  | `conv`, `supNorm`, `Pretasse`, `page19_prop` | partial | GAP #458, for `G` a group and `f, g ∈ ℝ[G]⁺` finitely supported, with `(f * g)(s) = Σ_t f(t) g(t⁻¹ s)`: a) ⇔ b) ⇔ c) ⇔ d) (`page19_prop`), d) being « prétassé » (`Pretasse`); through `(f * g)(s) = ⟨f, ε_s * ǧ⟩` with `ε_s * ǧ ∼ g` and the Proposition of p. 18. Partial: the variants a'), b') (incomplete on the page) and the margin NB on `(f' * g)(0)`, read in part, are not formalised. A bracket adds that « prétassé » is symmetric when `G` is commutative. |
| 68.28 | 19 | Cor: `(f, f)` prétassé ⇔ `f̌ = ε_s * f` for some `s` (⇔ `f̌ = f * ε_s`) |  | `page19_cor_pretasse` | proved | GAP #458: `(f, f)` prétassé ⇔ `f̌ = ε_s * f` for some `s` ⇔ `f̌ = f * ε_s` for some `s`; two equimeasurable functions with nested level sets are equal (`eq_of_rearr_of_nested`). The page gives no proof; the reading supplies one. |
| 68.29 | 19–20 | NB e) when `g` is symmetric; « si `f` et `g` sont sym. à translation près, la condition `(f, g)` prétassé est symétrique »; margin: invariant under translations |  | `Nested`, `page19_nb_e`, `page20_symm`, `page20_margin` | proved | GAP #462: NB e) (`page19_nb_e`); symmetry of « prétassé » for `f`, `g` symmetric up to translation (`page20_symm`); margin, read in part: invariance under left translation of `f`, right translation of `g`, and `(f, g) ↦ (ǧ, f̌)` (`page20_margin`). The number heading p. 20 superposes a 4 and a 5. |
| 68.30 | 20 | Prop: a) `f' * g' ≺ f * g` for `f' ≺ f`, `g' ≺ g`, b) for `f' ∼ f`, `g' ∼ g`, c), c'); « couple tassé »; « Cela implique que `(f, g)` est prétassé » |  | `Tasse`, `page20_prop`, `page20_paren` | proved | GAP #467: a) ⇔ b) ⇔ c) ⇔ c') and « tassé ⟹ prétassé » (through a) of `page19_prop`); c') read with `A' ∼ A` as functions; the parentheses `= sup_{h'∼h} ‖f * g * h'‖_∞` of c) and c') are `page20_paren` (GAP #505; both sides are `∣f * g, h∣`). « Cela implique que » is of uncertain reading. |
| 68.31 | 20 | Cor: `S` stable under `*`: a) all pairs of `S` tassés ⇔ b) `f'₁ * ⋯ * f'_n ≺ f₁ * ⋯ * f_n` ⇔ c) « condition K », under the hypothesis that `S` contains finite sets of every cardinal `≤ card G` |  | `PrecProd`, `ConditionK`, `page20_cor`, `ConditionK0`, `conditionK_iff_conditionK0` | proved | GAP #469: a) ⇔ b) for `S` stable under `*`; under the hypothesis (`S` contains `1_A` for sets of every cardinal `≥ 1` that `G` allows), a) ⇔ c); `n = 1` included; the variant « (ou `f'_1 * ⋯ * f'_n(0)`) » is `ConditionK0`, equivalent to condition K (`conditionK_iff_conditionK0`, GAP #505). The hypothesis and the name are in blue ink; a struck d). The Literature check's `CardComplete` (tagged p. 20) is this hypothesis. |
| 68.32 | 21 | d) `(A, B)` tassé, e) for triples; « Conclut »: if `S` is stable by translation and `S₀ = S ∩ 𝔓_f(G) ≠ ∅`, every `f ∈ S` has a) `f̌ = ε_t * f`, b) `E_α(f) ∈ S₀`; the class `S̃`; the products `f * g`; the intersection to prove |  | `page21_de` | partial | GAP #471: d), e) for finite sets of `S`: a) ⟹ d), K ⟹ e), e) ⟹ d) under the cardinal hypothesis; the marginal « si (K) … » and the « Conclut » part are not formalised. Breaks off. The page writes `f = ε_t * f` (accent not visible). |
| 68.33 | 23–24 | the data again (with `C̄(j) = (C ∖ C₀) ∖ C(j)`); parties, terminated parties, « gagnées pour `j` »; strategies, `Σ`-parties; margins: composition of parties, `XY` won ⇔ `Y` won |  | — | not formalised | Definitions (`Game`, `Game.Strategy`, `Game.Wins`). |
| 68.34 | 24 | Lemme: for strategies `Σ_j` (`j ∈ J'`), from every `x₀` there is a maximal partie compatible with all of them |  | `Game.page24_lemma` | proved | Uses dependent choice, which the page does not mention. |
| 68.35 | 24 | strategy winning for `x₀`, `G(j)`; `G(j) ∩ C₀ = G₀(j)` |  | `Game.page2_terminal` | proved | The definition is that of p. 2, in one sentence. |
| 68.36 | 24 | [Proposition]: if `⋂_{J'} G(j) ≠ ∅` then `⋂_{J'} G₀(j) ≠ ∅` |  | `Game.page24` | proved | « Immédiat par le Lemme », as proved. |
| 68.37 | 25 | Proposition: if `x₀` is winning for `Σ`, every position of a `Σ`-partie from `x₀` is winning for `Σ` |  | `Game.Wins.of_reach` | proved |  |
| 68.38 | 25–28 | Th: a) `G(j) ∩ C(j) = {x₀ ∈ C(j) ∣ R(x₀) ∩ G(j) ≠ ∅}`; b) `G(j) ∩ C̄(j) = {x₀ ∈ C̄(j) ∣ R(x₀) ⊂ G(j)}`; [and `G(j) ∩ C₀ = G₀(j)`] |  | `Game.page25` | proved | His proof: a) `⊃` by `Σ₀(x₀) = {x₁}`, which no partie revisits; b) `⊃` by the well-ordering, `E(x)`, `C'`, `ε`, `Σ₀`. |
| 68.39 | 27 | Lemme: `x ∈ C'` is winning for `Σ_{ε(x)}` (so `C' ⊂ G(j)`), and `y ∈ Σ₀(x)` has `ε(x) ∈ E(y)`, so `ε(y) ≤ ε(x)` |  | `Game.page25` | proved | A step of the proof of `page25`, not a separate declaration. |
| 68.40 | 28 | strategy against `j` (`Σ'(x) = R(x)` on `C(j)`); admissible for `x₀` |  | — | not formalised | Definitions: `Game.Counter`, `Game.Admissible`. The page writes « jouée suivant `x₀` » for « suivant `Σ'` ». |
| 68.41 | 28–29 | Théorème: with `Σ'` (`R(x)` on `C(j) ∪ G(j)`, `R(x) ∩ ∁G(j)` on `C̄(j) ∩ ∁G(j)`), a) `x₀ ∉ G(j)` ⇔ b) admissible against `j` ⇔ c) admissible for `Σ'` |  | `Game.page29`, `Game.counterStar` | proved | As the page proves it. |
| 68.42 | 29 | Corollaire: `J = {j, j'}`, `G₀(j) ∩ G₀(j') = ∅`, `N` the positions admissible against both: `C = G(j) ⊔ G(j') ⊔ N` |  | `Game.page29_cor` | proved | `J = {j, j'}` and `j ≠ j'` are not used. |
| 68.43 | 30 | NB: `G*`, `P*`, `N* = N ∩ (C ∖ C₀)`; `G(j) ∩ C(j) = G* ∩ C(j)`, `G(j) ∩ C̄(j) = P* ∩ C(j')`, so the `G(j)` are recovered from `G*`, `P*`, `G₀` |  | `Game.Gstar`, `Game.Pstar`, `Game.page30_nb` | proved | GAP #481: for two players; `N* = N ∩ (C ∖ C₀)` with `N` the positions admissible against both (Corollary of p. 29). Immediate from the definitions. |
| 68.44 | 30–31 | an extension `α̂` of `α` with `α̂(y) ≠ α̂(x)` for `y ∈ R(x)` (« jeu alterné ») exists iff 1) and 2) hold; `α̂` is determined on non-isolated positions | two players | `Game.page31`, `Game.page31_unique`, `Game.IsAlternation` | proved |  |
| 68.45 | 31–32 | `G`, `P`; `G ∩ (C ∖ C₀) = G*`, `P ∩ (C ∖ C₀) = P*`, `C ∖ (G ∪ P) = N`; `G(j) ∩ Ĉ(j) = Ĉ(j) ∩ G`, `G(j) ∩ Ĉ(j̄) = Ĉ(j̄) ∩ P` |  | `Game.winSet`, `Game.loseSet`, `Game.page31_sets` | proved | GAP #481: for two players and an alternating `α̂`; `C ∖ (G ∪ P) = N`. Definitions (`Game.winSet`, `Game.loseSet`) and their immediate consequences. |
| 68.46 | 32 | for `x ∉ C₀`: `x ∈ G` ⇔ `R(x) ∩ P ≠ ∅`; `x ∈ P` ⇔ `R(x) ⊂ G` | alternating, two players | `Game.page32` | proved |  |
| 68.47 | 33 | Proposition: `G̃`, `P̃` with 1)–4) and no infinite partie: `G̃ ⊂ G`, `P̃ ⊂ P`; if complementary and `G₀(j) ∩ G₀(j̄) = ∅`, `G̃ = G`, `P̃ = P` (and `G ∪ P = C`, `G₀(j) ∪ G₀(j') = C₀`) | alternating, two players | `Game.page33`, `Game.page33_union` | proved | Proved with 1) asked only of non-terminal positions, which is weaker than the page's 1), so the page's statement follows. The closing parenthesis (« et par suite » `G ∪ P = C`, so `G₀(j) ∪ G₀(j') = C₀`) is `page33_union`. |
| 68.48 | 33 | Cor: without infinite parties and with `C₀ = G₀(j) ⊔ G₀(j̄)`, `G̃ = G`, `P̃ = P` iff `G̃`, `P̃` are complementary and satisfy 1)–4) | alternating, two players | `Game.page33_cor_fails`, `Game.page33_cor` | corrected | « Il faut » fails with 1) as written (« `∀ x ∈ G̃`, `∃ y ∈ R(x)` … », both transcriptions, facsimile, unstruck): `(G, P)` violates 1) at a terminal position winning for the player who would move. Corrected: 1) for non-terminal `x` (`page33_cor`). |
| 68.49 | 35 | Th 1, 1): `exp : N(𝔸) → 1 + N(𝔸)` is bijective with inverse `log` | `𝔸` a `ℚ`-algebra | `page35_bijective`, `page35_injective`, `logOneAdd`, `exp_logOneAdd`, `logOneAdd_exp` | proved | The injectivity through left multiplications and the Proposition of pp. 39–41 (`page35_injective`); `log(1 + y) = Σ (−1)ⁿ⁺¹ yⁿ/n` is `logOneAdd`, a formal series evaluated at a nilpotent element by truncation (`evalTrunc`, multiplicative and compatible with substitution), so that Mathlib's `PowerSeries.subst_exp_log` and `PowerSeries.subst_log_exp_sub_one` give `exp ∘ log = id` and `log ∘ exp = id` (GAP #438). |
| 68.50 | 35 | Th 1, 2): commuting `x, y ∈ N(𝔸)`: `x + y ∈ N(𝔸)`, `exp(x + y) = exp x exp y`; commuting `u, v ∈ 1 + N(𝔸)`: `log(uv) = log u + log v` |  | `page35`, `page35_log_mul` | proved | The exponential half from Mathlib (`page35`); the logarithm half (`page35_log_mul`) from it and 68.49: `log u`, `log v` commute and `exp(log u + log v) = uv`. The page writes « `exp 1 = 0` » for `log 1 = 0`. |
| 68.51 | 35 | Th 1, 3): `L ⊂ N(𝔸)` a `ℚ`-subspace stable under powers: `exp : L ≃ 1 + L` |  | `page35_subspace` | proved | `exp x − 1 = Σ_{i ≥ 1} xⁱ/i!` and `log(1 + y) = Σ_{n ≥ 1} (−1)ⁿ⁺¹ yⁿ/n` stay in `L`; bijective by 68.49. |
| 68.52 | 35 | Remarques: `L` stable under products: `1 + L` a subgroup, transported to `L`; commutative iff `L` is, and then it is the addition |  | `page35_remarques` | proved | GAP #483: `1 + L` a subgroup of `𝔸^*`; the law `log(exp x exp y)` on `L` is commutative iff `L` is, and is then the addition. Margin « réciproque ? », not formalised. |
| 68.53 | 35 | Exemple 1 (`J𝔸`, `J` a nil ideal of `K`) and NB |  | `page35_ex1` | proved | GAP #489: `J𝔸` nilpotent elements, stable under products, `exp : J𝔸 ≃ 1 + J𝔸`; NB: `J𝔸 = α⁻¹(0)`, `1 + J𝔸 = α⁻¹(1)`, `α : 𝔸 → 𝔸 / J𝔸`; the identification `𝔸 / J𝔸 = 𝔸 ⊗_K K/J` is not formalised. |
| 68.54 | 35 | Exemple 2: `L = {u ∈ End_K(M) ∣ u(M) ⊂ JM}`, `exp : L ≃ 1 + L` | `J` nilpotent | `page35_ex2`, `page35_ex2_tensor` | proved | GAP #489: the `u` with `u(M) ⊂ JM` nilpotent, `exp` onto `{u ∣ (u − 1)(M) ⊂ JM}`; the forms through `K₀ = K/J`: `u ⊗_K K₀ = 0` ⇔ `u(M) ⊂ JM` and `u ⊗_K K₀ = id` ⇔ `(u − 1)(M) ⊂ JM` (`page35_ex2_tensor`, GAP #505, through `tensorQuotEquivQuotSMul`). « mais avec `J` nilpotent », written in the interline, is inserted after « comme dans Exemple 1 » (facsimile; Book I reads it there too, ours had it closing the NB of Exemple 1). With it the example is right (`u(M) ⊂ JM` gives `L^{n} = 0` when `J^{n} = 0`); with `J` only nil and `M` arbitrary it would fail (the reading's example). |
| 68.55 | 36 | NB a) `ē_x` restricts `e_x`; b) commuting `x, y`: `e_{x+y} = e_x e_y` |  | — | not formalised | Functors on `K`-algebras are not set up. |
| 68.56 | 36–37 | Th 2: `x ↦ ē_x : 𝒰 → Hom(Ĝ_a, Un(𝒰))` and `x ↦ e_x : N(𝒰) → Hom(G_a, Un(𝒰))` are bijective |  | — | not formalised | A bracket adds that the maps are group homomorphisms when `𝒰` is commutative. |
| 68.57 | 38 | 2): the same for `Aut_K(M)`; `(*)`, `(**)` bijective |  | — | not formalised | The reading: for `M` not of finite type the morphisms `G_a → End_K(M)` are not finite sums (its counterexample, not in Lean); not counted false. |
| 68.58 | 39 | Prop: `f` is a `Ĝ_a`-morphism iff `vf = fu` |  | — | not formalised | The formal groups `Ĝ_a`, `G_a` and their actions (functors on `K`-algebras) are not set up. |
| 68.59 | 39 | Cor: for nilpotent `u, v`, also for `G_a` |  | — | not formalised | The formal groups `Ĝ_a`, `G_a` and their actions (functors on `K`-algebras) are not set up. |
| 68.60 | 39–41 | Proposition: (1) `Ĝ_a`-hom ⇔ (2) `G_a`-hom ⇔ (3) `vf = fu` ⇔ (4) `f ∘ exp u = exp v ∘ f` | `u`, `v` nilpotent | `page39` | partial | (3) ⇔ (4) proved, by the page's argument on `Hom_K(M, N)` (the page writes `End_K(M)`): `Θ = v ∘ −`, `Θ' = − ∘ u` commute and are nilpotent, `exp Θ − exp Θ' = exp Θ' · w · (Θ − Θ')` with `w` invertible, which is its `δ = ρδ`, `ρ` nilpotent. (1), (2), on the formal groups `Ĝ_a`, `G_a`, not set up (functors on `K`-algebras). The page writes `c_{ij} = 1/(i+j)!` where its equation gives `−1/(i+j+1)!`; only existence matters. |
| 68.61 | 41 | Extension aux tenseurs: `ē_u ⊗ ē_v = ē_{u ⊗ 1 + 1 ⊗ v}` (and `e`) |  | — | not formalised | The formal groups `Ĝ_a`, `G_a` and their actions (functors on `K`-algebras) are not set up. Tensor products of such actions likewise. |
| 68.62 | 41–42 | Cor naïve: `Ĝ_a` acts by algebra automorphisms iff `u` is a derivation; for nilpotent `u`, iff `exp u` is an automorphism |  | — | not formalised | The formal groups `Ĝ_a`, `G_a` and their actions (functors on `K`-algebras) are not set up. Without `Ĝ_a`: for nilpotent `u`, `exp u` is an algebra automorphism iff `u` is a derivation (`page44_prop2`, and `u = log(exp u)` by `page44_prop2_surj`). |
| 68.63 | 42 | the action on `Hom_K(M, N)` is `ē_δ`, `δ(f) = vf − fu` (defined if `Hom` is a `𝕎(M)`, assured for `M` projective of finite type) |  | — | not formalised | The formal groups `Ĝ_a`, `G_a` and their actions (functors on `K`-algebras) are not set up. |
| 68.64 | 42–43 | `K`-functors in modules: `End_K(ℳ)` a `K`-algebra; a) `G_a`-module structure for nilpotent `u`; b) `ē_u` |  | — | not formalised | `K`-functors in modules (functors on `K`-algebras) are not set up. |
| 68.65 | 43 | NB: are `u ↦ ē_u`, `u ↦ e_u` bijective for `K`-functors? |  | — | not formalised | A question (margin « ? »). |
| 68.66 | 43 | Globalisation: `Θ` locally nilpotent on `𝒪_X`, `exp Θ` an automorphism inducing the identity on `𝒪_{X_red}`, `𝔼_Θ`; `𝔼₀ = id`, `𝔼_{Θ+Θ'} = 𝔼_Θ + 𝔼_Θ'` for `[Θ, Θ'] = 0` |  | — | not formalised | The `+` is a composition (the reading); « loc. nilpotente » must be read as nilpotent on each affine (the reading's example of `d/dx`). |
| 68.67 | 44 | Prop 1): (i) `u` a differential operator of order `≤ n`, (ii) `J^{n+1} = 0`, (iii) `I^{n+1} = 0` and `u ≡ id` mod `I`, equivalent; (iv) (label struck) `u = exp Θ`, `Θ^{n+1} = 0` | `A` a commutative `ℚ`-algebra | `page44_prop` | partial | (ii) ⇔ (iii) proved (`page44_prop`); (i), « opérateur diff. », is not set up. Margins (ii'), (iii') struck, and the top-right NB « `u` induit l'identité sur `gr_J(A)` » too (a long oblique line, facsimile; Book I reads it unstruck). The interline above (iv), « Pour ceci, il suffit que `(u − id)^{n+1} = 0`, ou … », makes (iv) a sufficient condition, not a fourth equivalent one: his own answer to « est-il nécessaire ? ». |
| 68.68 | 44 | Prop 2): `Θ ↦ exp Θ` is a bijection from derivations with `Θ^{n+1} = 0` onto automorphisms with `(u − id)^{n+1} = 0` |  | `page44_prop2`, `page44_prop2_surj`, `logOneAdd_leibniz` | proved | `exp Θ` is an algebra automorphism with `(exp Θ − id)^{n+1} = 0`, and `Θ ↦ exp Θ` is injective (`page44_prop2`); onto: `u = exp(log u)` with `(log u)^{n+1} = 0`, and `log u` is a derivation (`logOneAdd_leibniz`), by the Proposition of pp. 39–41 applied to the multiplication `A ⊗ A → A`, `u ∘ m = m ∘ exp(Θ ⊗ 1 + 1 ⊗ Θ)` (`page44_prop2_surj`, GAP #438). |
| 68.69 | 44 | Cor: (i)–(iv) equivalent for an automorphism `u`; `exp` a bijection from nilpotent derivations onto automorphisms that are differential operators |  | `page44_cor_fails`, `page44_cor` | refuted | (ii) ⇏ (iv): on `ℚ[ε]`, `u(a + bε) = a + 2bε` has `J² = 0` (so (iii) with `I = J`, and (i), by the reading's commutator computation, not in Lean) and is not `exp Θ` for a nilpotent derivation (`u − id` fixes `ε`); so the bijection fails too. Unstruck in both transcriptions and on the facsimile. With (i)–(iii) alone it stands; (ii) ⇔ (iii) is `page44_cor`, (i) is not set up. |
| 68.70 | 45 | Cor: if `N(A)` is nilpotent, the conditions are equivalent to (v) `u = id` on `A_red`; with `N(A)^{N+1} = 0`, order `≤ N` |  | `page45_cor_fails`, `page45_cor` | refuted | « les conditions précédentes » are (i)–(iv) of 68.69: the same `u` on `ℚ[ε]` (noetherian, `N(A)² = 0`) satisfies (v) and not (iv). Unstruck in both transcriptions and on the facsimile. For (i)–(iii), and the second sentence, it stands: (iii) ⇔ (v) and `J^{N+1} = 0` are `page45_cor`; (i) is not set up. Book I reads « `∀` opérateur diff. » where ours reads « `u` opérateur diff. »; the sense is the same. |
| 68.71 | 45 | Cor: `u = exp Θ` is a `K`-automorphism iff `Θ` is a `K`-derivation |  | `page45_cor_K` | proved | GAP #481: `Θ` and `exp Θ` commute with the same endomorphisms (`commute_exp_iff`, `Θ = log(exp Θ)`); `K` any commutative ring. |
| 68.72 | 45 | Cor: `I^{N+1} = 0`, `L_K(A, I)` = `K`-derivations with `Θ(A) ⊂ I`, `G_K(A, I)` = automorphisms `≡ id` mod `I`: a) `Θ^{N+1} = 0` (`Θ^i A ⊂ I^i`), b) `exp : L_K(A, I) ≃ G_K(A, I)` |  | `page45_fails` | refuted | a) fails on `ℚ[ε]`, `I = (ε)`, `N = 1`, `Θ(a + bε) = bε` (both transcriptions, facsimile, unstruck); b) presupposes a). The missing condition is the struck margin (iii') of p. 44 (the reading). |
| 68.73 | 47 | Jeux à `N` joueurs: `C`, `J`, `j : C → J`, `σ : C → 𝔓(C)`, `x₀`, `C₀`; parties; « jeux circulaires » 1)–3) |  | — | not formalised | Definitions; no winning condition is given. |
| 68.74 | 47 | NB: `ρ` is unique if every player has the move at some position with a successor |  | `page47` | proved | `page47` is the general case of the NB; its first case (« `∀ x`, `σ(x) ≠ ∅` ») is one of it given 1) (`j` surjective), which the NB, written between 2) and 3), presupposes. |
| 68.75 | 49 | Lemme 1: `φ : P → Q` between sets of cardinal 2: bijective ⇔ injective ⇔ surjective ⇔ non-constant ⇔ commutes with `ℤ/2` ⇔ `φ(x') = a_Q φ(x)` |  | `page49_lemma1` | proved | GAP #481: a)–f) equivalent, with `a_P` the other element (`other`). Elementary. |
| 68.76 | 49 | Lemme 2: `φ : P × Q → R` factors through an isomorphism `P ∧ Q ≃ R` iff `φ_x` is an isomorphism and `φ_{x'} = a_R φ_x` |  | `page49_lemma2`, `wedgeRel` | proved | GAP #485: `P ∧ Q` the quotient of `P × Q` by `(u, v) ∼ (a u, a v)`. |
| 68.77 | 49 | theory of orientation: a) `Ω`, b) `Ω(0) ≃ {±1}`, c) Stokes maps; Axioms 1) `St` bijective, « Cor. » `card Ω(V) = 2`; 2) `St_{V''} = a ∘ St_{V'}` |  | `Theory`, `PreTheory`, `PreTheory.card`, `PreTheory.toTheory` | proved | The « Cor. » is proved (`PreTheory.card`, GAP #456): for the axioms as written (`PreTheory`, without `card`), `card Ω(V) = 2` follows from b) and 1) by induction on the dimension through Stokes. `Theory`, which takes `card Ω(V) = 2` as an axiom (the form of the « Axiomes équivalents »), is therefore the page's notion (`PreTheory.toTheory`). A model is built in GAP #476 (`Model.theory`, 68.82), so 68.80–68.84 are not vacuous. The page writes `St_V` for `St_{V'}`. |
| 68.78 | 49 | Axiomes équivalents: 1) `card Ω(V) = 2`, 2) `Ω(W, V) ∧ Ω(V) ≃ Ω(W)`, functorial |  | `page49_axiomes_equivalents`, `page49_axiomes_equivalents_natural`, `Dem`, `card_Dem`, `wedgeMap` | proved | GAP #491: for Stokes maps between sets of cardinal 2, axioms 1), 2) ⇔ factorisation through a bijection `Dem_{W,V} ∧ Ω(V) ≃ Ω(W)` (via Lemme 2); with `PreTheory.card`, the two sets of axioms are equivalent. The functoriality in `(V, W)`: GAP #500, `page49_axiomes_equivalents_natural` (`ψ_{eW} ∘ (e ∧ Ω(e)) = Ω(e|_W) ∘ ψ_W`, from `St_natural`). The index of `Dem` is read under an erasure. |
| 68.79 | 49 | morphism of theories: natural `φ : Ω → Ω'` compatible with b) and c) |  | `Hom` | not formalised | A definition, set up as `Hom`; nothing to prove. |
| 68.80 | 49 | Th. a): every morphism of theories is an isomorphism (induction on the dimension, through Stokes) |  | `Hom.bijective`, `Hom.isIso` | proved |  |
| 68.81 | 49 | Th. b): between two theories there is exactly one isomorphism |  | `exists_unique_hom`, `Hom.ext_app`, `canonical` | proved | The existence of the morphism uses p. 51. The page's Dém leaves it as a question: « Existence » followed by a short addition read « de `φ` ? » (facsimile, uncertain; Book W « Existence [de `φ` / choix] ? »); `canonical` proves it. |
| 68.82 | 49 | Th. c): a theory of orientation exists |  | `exists_theory`, `Model.theory`, `Model.det_cons` | proved | Th. c) is stated without « ? »; the « ? » is in the Dém. that follows (« Existence d'une théorie de l'orientation ? »); the existence is proved for the statement as read (GAP #476): the usual orientations (`Orientation ℝ V (Fin (finrank ℝ V))`), Stokes « outward normal first », the axioms checked on bases. |
| 68.83 | 49–51 | to give `Ω` is to give `(Ω_n)`, or `ε_n : GL(n, ℝ) → ℤ/2` and `ω_n`; to give `St` is to give `ω_n ≃ ω_{n−1}` compatible with the block matrices |  | — | not formalised | A passage of p. 51 is crossed out. |
| 68.84 | 51 | `ε₁ = sg`, and by induction `ε_n = sg ∘ det` |  | `Theory.fixes_iff_det_pos`, `Theory.map_eq_iff_det_pos`, `Theory.map_ne_iff_det_neg`, `Theory.fixes_iff_det_pos'` | proved | « de proche en proche » by Mathlib's induction on invertible matrices (transvections and diagonals). |
| 68.85 | 53 | composition `St_{ω'} St_ω`, `I(ω, ω')`; products `Ω(V) ∧ Ω(V') → Ω(V × V')`, `ω' × ω = (−1)^{dim V · dim V'} ω × ω'`; `St(ω × ω')`; `St(e₁ … e_p f₁ … f_q) = (−1)^q …` |  | — | not formalised | Notes, two sketches. |
| 68.86 | 55 | Théorie des déterminants gradués: `𝒱(k)` free modules (isomorphisms), `ℙ(k)` graded Picard category with the Koszul isomorphism; axioms a)–c) for `Δ : 𝒱 → ℙ`, and « Équivaut à »: an automorphism that is the identity on `W₁` and `V/W₁` has `Δ(u) = id` |  | — | not formalised | Picard categories are not in Mathlib. The page writes `φ_{W₁, W₁}` for `φ_{W₁, W₂}`. |

Outside the count: p. 6 (barred by a long oblique line; the general attempt at 2° `⇐`), p. 13 (the
title of §6 only), p. 17 (a typed administrative table), pp. 22, 34, 46 and 48 (blank), pp. 50, 52
and 54 (three copies of a typescript « XVIII Les épousailles (2) », not mathematics), the
mirror-written show-through on p. 15. Struck passages: the NB on `i` (p. 1), the conditions and
`R(x) = ∅` clauses of pp. 3–4, a) of p. 5, the conditions of p. 7, the boxed attempt of p. 12,
the two labels « Proposition » and the Cor of pp. 18–19, d) of p. 20, the margins (ii'), (iii'),
the top-right NB on `gr_J(A)` and the label (iv) of p. 44, the boxed passage of p. 51.

## 5. Divergences and doubts

1. **Two transcriptions.** Folder 68 is in Book W of the second transcription for pp. 1–33 and
   47–55, and in Book I for pp. 35–45 (scan number = our page + 1 in both, checked on pp. 3, 11,
   12, 29, 33, 45). The disagreements that bear on a statement are in
   [review/transcriptions.md](review/transcriptions.md). The facsimile was consulted for p. 12
   (the margin of « ? Th 3 »), p. 33 (condition 1)) and p. 45 (the last corollary, unstruck), and
   for the review's answers on pp. 3, 9, 35, 44, 45 and 49 (view only).
2. **What is false, and what is not.** Four statements are false as written: the Corollary of
   p. 33 (corrected), the Corollary of p. 44 and the first and last Corollaries of p. 45
   (refuted). All are read the same in both transcriptions and on the facsimile, and none is
   struck. « ? Th 3 » carries a question mark, and under its margin's hypothesis it is proved.
   The bijections of p. 38, which the modern reading finds false without Lean, stay *not
   formalised*. Theorem 1, 2° (p. 3) has, as written, its right side over the `C̄(j)` of p. 2,
   which contains `C₀`: a slip, read on non-terminal positions. The page's proof of Theorem 1,
   2° `⇐` (p. 5) does not pass without the margin's hypothesis, but the theorem is true and its
   second proof (pp. 25–28) is complete.
3. **General and particular.** The game theory is proved for arbitrary sets of positions and
   players, with strategies that see only the present position, as on the pages. Dependent
   choice (the lemma of p. 24) and a well-ordering (p. 26) are used as the pages use them.
4. **What is ours.** The names attractor, reachability game, weak majorisation, Riesz–Sobolev
   and Zermelo are the reading's. So are the least-fixed-point characterisation of `G(j)`
   (`G_subset_of_F_subset`), the finite case of « ? Th 3 » beyond the margin, the example
   `page12_no_infinite_not_enough`, and the automorphism `a + bε ↦ a + 2bε` of `ℚ[ε]`
   (`page44_cor_fails`, `page45_cor_fails`; the reading's example is on `ℚ[x, e]/(e²)`).
5. **Earlier Lean.** `Folder68.lean` (pp. 49, 51) was written for the finding
   `68-orientation-stokes-axioms`; its 11 tagged declarations are entered in rows 68.77–68.84,
   with `PreTheory` and `PreTheory.card`, added for the « Cor. » of p. 49 (GAP #456).
   The Literature check `Alderliefste2612_00472CosetGradings.lean` reads a paper that is
   AI-produced and checked by no person (Hexagon 2612.00472): a check, never evidence. Its 16 declarations tagged pp. 16, 18, 20
   encode the axioms of p. 16 (`ChainGrading`, `CoreSystem`), the hypothesis of the « condition
   K » (`CardComplete`), and prove the paper's own theorems on them (`theoremA_i`, `theoremA_ii`,
   `theoremA_iii`, `example_C9`, `corollary_odd_index`, …). They answer no statement of the
   folder and are noted in rows 68.21, 68.22 and 68.31.
