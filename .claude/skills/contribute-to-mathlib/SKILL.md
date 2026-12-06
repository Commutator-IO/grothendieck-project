---
name: contribute-to-mathlib
description: Prepares a general lemma that a Lean proof of this repository needed for Mathlib (leanprover-community/mathlib4) — checks that the gap is real, points Michel to the Mathematics in Lean chapters to learn before he writes it by hand, reviews his code against Mathlib's conventions and style guide, compiles it against the project's pinned Mathlib without `lake build`, pushes a branch to the fork mycaule/mathlib4 and opens a draft PR, then handles CI and reviews. Use when someone asks to upstream a lemma from a Lean proof of Commutator-IO/GrothendieckArchivesProofs, Commutator-IO/QuillenArchivesProofs or lean/Bourbaki, open or fix a mathlib4 PR, improve the open PRs of issue #52, answer a review, or repair a PR's CI. Also covers bringing a merged PR back into the Lean appendix and the Findings tab.
---

# Contributing to Mathlib from this repository

The Lean proofs of the fonds live in
[Commutator-IO/GrothendieckArchivesProofs](https://github.com/Commutator-IO/GrothendieckArchivesProofs)
(`Grothendieck/`, `Buffalo/`, pinned to a Mathlib release), those of Quillen's notebooks in
[Commutator-IO/QuillenArchivesProofs](https://github.com/Commutator-IO/QuillenArchivesProofs);
this repository keeps only `lean/Bourbaki/`, and `lean/` here stays the build pinned to a recent Mathlib
master that the PRs are checked against (§3). Those proofs sometimes need a general lemma
Mathlib lacks. These make good PRs if they are presented the way Mathlib
expects. Tracking: issue #52 (one checkbox per candidate, with the PR number and its state).
PRs, titles, descriptions and commit messages are **in English**.

This skill gathers what the PRs of 10–12 October 2026 and their reviews taught. Read it whole
before the first change of a session.

## 0. What Michel does himself, always

Mathlib's AI rules (leanprover-community.github.io/contribute, read 2026-10-11) forbid
LLM-written GitHub and Zulip comments. So:

- **Never post** a PR comment, a review reply, a Zulip message, a `label` command, and never
  resolve a thread. Draft the text in the chat and let Michel post it in his own words.
- **Never change a PR's state**: draft → ready for review is Michel's, once CI is green.
- Editing a PR's **title and description** when the code changes is part of the fix, and
  allowed. So are commits on the PR's branch.
- The `LLM-generated` label is added by the bot or by Michel; it is expected.

**Before writing.** Mathlib's AI policy asks for code its author has understood and written
by hand, and for a new theory to be discussed on Zulip first. The skill finds the gap, points
Michel to the material to learn and reviews his code; it does not write the PR's Lean.

- **Learn from *Mathematics in Lean*** (leanprover-community.github.io/mathematics_in_lean,
  Avigad and Massot) before writing, the chapters matching the lemma:

  | Area of the lemma | MIL chapters |
  |---|---|
  | rewriting, `calc`, algebraic identities | 2 Basics |
  | quantifiers, `↔`, `∃`, sequences | 3 Logic |
  | sets, images, `Function.Injective` | 4 Sets and Functions |
  | `Nat`, primes, induction, binomials | 5 Elementary Number Theory |
  | `Finset`, sums, counting | 6 Discrete Mathematics |
  | new structures, instances, coercions | 7 Structures, 8 Hierarchies |
  | groups, rings, ideals, quotients | 9 Groups and Rings |
  | modules, linear maps, bases, matrices | 10 Linear algebra |
  | filters, topology, metric spaces | 11 Topology |
  | derivatives, normed spaces | 12 Differential Calculus |
  | integrals, measures | 13 Integration and Measure Theory |

  MIL's proofs are also the house style a reviewer expects: structured `calc` blocks, named
  `have`s, `obtain`, `rw`/`simp` with explicit lemma lists, the right level of `Finset` and
  filter API. When proposing a lemma, say which sections to read and which MIL exercise is
  closest to it.
- Tau Ceti welcomes AI-written code; route a lemma there when Michel does not want to write it
  himself.

## 1. Check that the gap is real

A PR that duplicates a lemma or an open PR gets closed.

- **Mathlib master**, not the pinned version: Loogle knows master.

      curl -s -G 'https://loogle.lean-lang.org/json' --data-urlencode 'q=<name or pattern>'

  Search by name, by constants (`q=IsIso, "comp_eq_id"`), by substring. An empty answer
  proves nothing until a positive control on a neighbouring name that exists has returned it.
- **Not a one-liner of existing lemmas.** A lemma that is two existing lemmas composed gets
  dropped: `isCoprime_X_pow_of_isUnit_coeff_zero` was `(isCoprime_X_iff.2 hp).pow_left`, and
  themathqueen asked to drop it from #44756; avoiding an import (`IsCoprime.pow_left` lives in
  `RingTheory/Coprime/Lemmas.lean`) was not accepted as a reason. Likewise vihdzp dropped two
  divisibility lemmas that were `IsCoprime.dvd_mul_left_iff` applied. Keep only what a user
  could not write in one line.
- **Open and closed PRs**: `gh search prs --repo leanprover-community/mathlib4 "<words>"`.
  Closed without merge often means "redone elsewhere" or "wrong approach": read the review.
  Cauchy–Binet is the example: #40473 and #44209 were closed because the reviewer
  (robin-carlier) wanted the exterior-power route, and #44757 was rewritten that way.
- Our own open PRs count too: a private helper in one PR that another PR makes public is a
  duplicate (#44760 had a private copy of #44759's `RCLike.sum_sum_norm_mul_sub_mul_sq_le`).
  Stack the PRs and use the public lemma.
- GitHub code search on mathlib4 is unreliable; prefer Loogle,
  `git show upstream/master:<file>` and `raw.githubusercontent.com`.

Say in the description what Mathlib already has: "Mathlib has X but not Y", with names checked
on Loogle. The reviewer sees at once that the search was done.

## 2. Write it the way Mathlib does

### Statement

- **As general as stays natural**: no unused hypothesis (the `unusedArguments` linter fails
  CI on an unused instance), the weakest typeclasses, the existing notions
  (`Function.Periodic`, `Set.Pairwise`, `𝓝[s] x`, `powersetCard`…) rather than a home-made
  `∀ i j, i ≠ j → …`.
- The **normal form** of the domain, the **right namespace**, the **most elementary file**
  that can hold it. A lemma that is only a step of a proof and has no use elsewhere may be
  `private`; a general one is public.
- **Attribution**: name Grothendieck upstream only where the statement really comes from a
  folder and is not standard, in one line of the PR description — « Proposition N of an
  unpublished manuscript of A. Grothendieck (Montpellier archive, cote X) » — never in a
  docstring and without page numbers. #44702 keeps its module-docstring References block
  (cote 158) by Michel's choice; do not strip existing references without asking. Never cite
  csg.igrothendieck.org.

### Style guide (leanprover-community.github.io/contribute/style.html)

Checked on every added line before pushing:

- lines of at most **100 characters** (count characters, not bytes: `awk length` is wrong on
  Unicode);
- `fun x ↦`, never `fun x =>` (`=>` stays in `match` arms), never `λ`, never `$`;
- **operators and `:=` at the end of a line**, never at the start of the next one (the first
  step of a `calc` written on its own line, `_ = …` steps, are fine);
- `by` at the end of the line, never alone on a line; 2-space proof indentation, 4-space
  continuation of a multi-line statement;
- one blank line between declarations, **no blank line inside a declaration**, no double
  blank lines;
- **comments: as few as possible.** Definitions (and structures, classes, their fields)
  need a docstring: the `docBlame` linter and the style guide's section on comments are about
  them. **Theorems largely do not.** The convention reviewers apply, stated by vihdzp on
  #44756 (there is no official guideline), is to comment a theorem only if it is
  1. a major theorem, so that its name in the wider literature can be mentioned, or
  2. otherwise convoluted or hard to make sense of from the type signature alone.
  A docstring that restates the name or the statement (`/-- X is coprime to p iff … -/` over
  `isCoprime_X_iff`) is visual noise, and he added that AI tends to comment all of its code.
  Do not cite the style guide as asking for docstrings on every theorem: Michel did, and was
  told he had misread it. Likewise no `--` comment narrating a proof step that the next line
  shows; keep one only where a step is surprising (a workaround, a non-obvious choice).
  Instances: a docstring if the instance carries content. Module docstrings stay.
  When a docstring is warranted it comes **before** the attributes:
  `/-- … -/` then `@[simp]` then `theorem` — a docstring after `@[simp]` is a parse error
  (it broke #44722's CI);
- no conjunction in hypotheses or conclusions (two lemmas instead);
- terminal `simp` not squeezed (do not replace a closing `simp` by its `simp?` output);
- named hypotheses: `have hp : p.Prime := Fact.out` rather than `rename_i hp`;
- `lia` for integer arithmetic, `field`, `fun_prop`, `grind` where they close the goal;
- header `Copyright (c) 2026 Michel Hua. All rights reserved.` / `Authors: Michel Hua`, then
  `module`, one block of `public import`, one of `import` (alphabetical), the `/-! # Title …
  ## Main statements -/` docstring, `public section` (`@[expose]` only with definitions);
- a new file is listed in `Mathlib.lean` at its alphabetical place; new bibliography entries
  go in `docs/references.bib`.

`scripts/stylecheck.py` (beside this file) flags most of these on the added lines of
`gh pr diff N` outputs; its "check" items (terminal `simp only`, operators in `calc`) need a
look, not a blind fix.

### Imports and files

Each import costs. The bot adds `large-import` beyond a few percent. What only proofs need is
imported without `public`. Check there is no cycle: the imported module must not already import
the edited file (`Determinant/Basic.lean` cannot import `ExteriorPower/Basis.lean`).

**A new file only for a theory, not for a few lemmas.** A short result goes at the end of the
existing file whose API it uses: Cauchy–Binet (#44757) first had its own
`Matrix/CauchyBinet.lean`; once the proof was four lines, themathqueen asked for it to join a
file, and it now ends `ExteriorPower/Basis.lean`, the file of `pairingDual` and
`Module.Basis.exteriorPower`. Reuse that file's ambient `variable`s (`R`, `n`) instead of
redeclaring them.

### Proofs, as reviewers golf them

- **Lean on the API of the file.** The first Cauchy–Binet proof built an alternating map and
  went through a `calc`; the reviewer's golf applies `exteriorPower.pairingDual` to
  `Basis.sum_repr` with `congr(...)`, then one `simpa`. Look for the pairing, the `repr`
  lemma or the universal property the file already proves before computing by hand.
- **Prove the simplest case, derive the general one.** The minors version of Cauchy–Binet
  follows from the square case by `Matrix.submatrix_mul` in two lines; the first version did
  the opposite with a longer proof.
- **`rfl` when it is definitional**: `have hG : … := rfl` rather than `change …; congr 1`.
- **`congr(...)` with `$h`** to apply a function to both sides of an equation in one term:
  `congr(pairingDual R (ι → R) n w $(b.sum_repr x))` is `congrArg (pairingDual …) (b.sum_repr x)`
  without naming the function; follow it with `eta_expand at h` when `simp` must see through the
  lambdas, and close with `simpa [lemmas] using! h` (the `!` variant, which the reviewer used for
  the Cauchy–Binet golf).
- **Feed the rewrite to `simp`** instead of `rw [lemma …]` then `simpa using other …`:
  `simp [submatrix_mul A B I id K Function.bijective_id, det_mul_eq_sum_powersetCard]` closes the
  minors version of Cauchy–Binet in one line (themathqueen, #44757).
- **Two `rw` rather than `abel`** when the rewriting is short (vihdzp's golf on #44756).
- **Generalize into an iff** and deprecate the old one-way lemma (`@[deprecated +typeChanged
  (since := "…")] alias ⟨_, old_name⟩ := new_iff`), updating its uses in Mathlib.

## 3. Compile against the latest master

The machine has 8 GB of RAM and little disk: **one Lean process at a time**, no second copy of
Mathlib's build (8 GB), no full build from source.

- **The one build** is the project's: `lean/.lake/packages/mathlib`, a Lake package pinned to a
  recent upstream master revision in `lean/lakefile.toml` (`rev = "<sha>"`; same revision in
  `lean/lake-manifest.json` and `lean/lean-toolchain`). Compile a test file, or a PR's changed
  file copied from its worktree, from `lean/`:

      cd lean && lake env lean <scratchpad>/Test.lean

  Mathlib files with `module` / `public import` compile this way too.
- **Run Mathlib's linters locally**, as CI will. The syntax linters (long lines, `fun =>`, `$`,
  `·`, empty lines, header, unused tactics and simp arguments, flexible tactics…) are the set
  `linter.mathlibStandardSet`:

      cd lean && lake env lean -Dlinter.mathlibStandardSet=true <file>.lean

  The environment linters (`docBlame` on definitions, `unusedArguments`, `simpNF`, …) run by
  appending `#lint` to a test file that imports the PR's module. Neither formats code: there is
  no `ruff format` for Lean, and the golfs reviewers ask for (§2) are not linted.
- **Refreshing it to a newer master**: set `rev` in `lean/lakefile.toml` to the new SHA, then
  `cd lean && lake update mathlib` (its post-update hook runs `cache get`), then
  `lake build Mathlib --no-build` must answer "All targets up-to-date". Then rebuild the
  Bourbaki and Quillen libraries (they use `warningAsError`, so a deprecation in Mathlib fails
  them).
- **`~/Commutator/mathlib4` is a git clone only** (remotes `origin` = the fork `mycaule/mathlib4`,
  `upstream` = leanprover-community), without a build: it holds the PR worktrees (§4). Keep its
  `master` a fast-forward of `upstream/master`.
- **Never point a Lake package at that clone with a symlink.** Lake compares the package's URL
  and revision with the manifest, and when they differ it *deletes the directory and clones
  again*, through the symlink: tested on a toy project, the target was emptied.
- The local check misses what only CI sees (linters on the whole library, other files that
  changed after the cache): **the PR's CI is the final judge**. After pushing, wait for it with
  a background loop on `gh pr checks N --json bucket`, and read failures with
  `gh api repos/leanprover-community/mathlib4/actions/jobs/<id>/logs --allow-escape-sequences`
  piped through `sed 's/\x1b\[[0-9;]*m//g' | grep -n 'error'`.

## 4. Branches and PRs

- **Clone**: `~/Commutator/mathlib4`, remotes `origin` = the fork `mycaule/mathlib4`,
  `upstream` = leanprover-community. Never switch branches or commit in that clone (agents may be
  using it): work in **worktrees** in the session scratchpad,
  one per PR,

      git -C ~/Commutator/mathlib4 fetch origin <branch>
      git -C ~/Commutator/mathlib4 worktree add -f <scratch>/wt-<N> -B fix/<N> origin/<branch>

  New PRs: a branch `mycaule/<topic>` from `upstream/master`.
- **Before any commit on an existing branch**, fetch it: Michel may have merged master from
  GitHub. Start from the fork's tip, never from a local copy. **No `push --force`**: one
  commit per round of fixes, pushed with `git push origin fix/<N>:<branch>`.
- **Stacked PRs** (`- [ ] depends on: #N` in the description; the bot adds
  `blocked-by-other-PR`): a fix in the lower PR is merged into each branch above it, in
  order (#44735 → #44736 → #44755; #44728 and #44759 → #44760). Say "Stacked on #N; only the
  commits after that branch are new." at the top of the description.
- **Commit**: title `feat(Dir/File): …` for new content, a plain sentence for follow-ups
  (`docstring for …`, `style: …`, `use … from #N instead of a private copy`), last line
  `Co-Authored-By: Claude …`, the only trailer: never a `Claude-Session:` line.
- **PR**, as a draft:

      gh pr create --draft --repo leanprover-community/mathlib4 --base master \
        --head mycaule:<branch> --title "feat(Dir/File): lowercase summary" --body-file -

  Title lowercase after the colon (the title check fails otherwise). Body: the declarations
  with their statements, a paragraph of proof, what Mathlib already has, the debatable choices
  (file, imports, names) as questions for reviewers, an optional Grothendieck source line, a
  depends-on line, and:

      AI disclosure: the Lean proof was written by an AI model (Claude, Anthropic) under my
      direction. I have read and checked it and will handle the review.

  New theories or new files deserve a Zulip thread first (#mathlib); prepare the message for
  Michel.

## 5. After opening: CI and reviews

- **Red CI**: read the log, fix the cause (deprecated name on master, unused argument, missing
  import after an import cut, docstring after an attribute), push, wait again.
- **Reviews**: apply precise suggestions to the letter; when a suggestion is wrong as written,
  apply its intent and draft for Michel the reply that explains why. A reviewer asking for a
  different route (exterior powers for Cauchy–Binet, `Reedy/SimplexCategory.lean` for #44732)
  means rewriting the PR, then rewriting its title and description, saying in one line what
  an earlier version did.
- A review about comments is answered by removing: delete all the docstrings of trivial
  theorems, not only the quoted one, and keep the definitions' docstrings. Do not draft a reply
  that argues from the style guide that theorems need docstrings; the maintainers' practice
  (above) is the opposite.
- Improving several open PRs at once: spread the read-only review over a few agents, then
  apply and compile yourself, one PR at a time.

## 6. Back to the repository

When a PR changes or merges:

- **issue #52**: tick the box, give the PR number and state (draft, ready, merged, closed);
- **the Lean appendix** `docs/lean/article.tex`: the blue square `\mathlibpr{N}` beside each
  statement with a Mathlib PR (Michel's included); cite the authors of the known result, as
  the PR description does, in the appendix bibliography; rebuild the PDF from HEAD;
- **Findings** (`src/content/findings.ts`, `lean` field): a statement already in Mathlib is
  marked as proved there;
- after a merge, when the pinned Mathlib is bumped, replace the local proof by the Mathlib
  lemma. Bumping `lean/lakefile` / the manifest is a separate, deliberate change: it rebuilds
  Mathlib, which this machine cannot do without the cache.
