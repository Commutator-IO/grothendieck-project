# Review checklist before every Hexagon version

The method of issue [#276](https://github.com/Commutator-IO/grothendieck-project/issues/276), as steps to run. It applies to every article of the Built page (`src/BuiltPage.tsx`), and to its notes, before every Hexagon version. A version is ready when each step below has been run and its result is written in `docs/<article>/review/`, in a dated file (`method-276.md` is the first). Severity:
- **A**: a claim the article cannot support as it stands;
- **B**: an overstatement or a missing hypothesis;
- **C**: wording.

Fix A and B before posting; fix C, or say why not.

Articles change only by pull request. Review notes and this file may go to main directly.

The registers of the long texts (`docs/registers/`) also go to main directly; check them with `python3 scripts/check_register.py --gap ../grothendieckarchivesproofs` (see [docs/registers/README.md](registers/README.md)).

## 0. Setup

```sh
git -C ../grothendieckarchivesproofs fetch origin   # GAP=… if elsewhere
git -C ../lean-pool fetch origin                    # POOL=… if elsewhere
A=docs/<article>/article.tex                        # plus its \input files, note-fr.tex, the Built card
```

## 1. Formalise the question, not only the answer

For every question of the fonds that the article answers:
- Find a `Prop` in `OpenProblems` (GrothendieckArchivesProofs) that states it with the quantifiers of the page: `git -C ../grothendieckarchivesproofs grep -n "def <Name>" origin/main -- OpenProblems`.
- Check that the `Prop` is proved, refuted (`¬<Name>`), or declared open in its docstring.
- If the answer holds only under a reduction (« up to conjugacy », (H), « read as (A)+(B) »), check that the reduction is a Lean lemma or is stated in the article as a hypothesis.
- A `Prop` of the form `H → P` is vacuous when `H` fails. Check that the article does not claim `P` without `H`.

## 2. Test the statement as written in the smallest cases

For every result in the abstract, find a computation (under `computations/<article>/`) that tests it with its exact quantifiers up to the first nontrivial case: all pairs, all objects, both signs, every characteristic named. A computation that fixes one of the quantified objects (one Borel, one field, p odd only) does not count.

## 3. Tie every claim of the abstract to a proof, and every Lean name to a declaration

- List the sentences of the abstract, the introduction and the Built card that assert a result. Each points to a numbered statement, and each statement to a Lean name or to « not formalised ». A sentence such as « All statements are formalised » must agree with the article's « not proved here » list.
- Check that every cited Lean name and file exists:

  ```sh
  node scripts/check-lean-names.mjs $A docs/<article>/note-fr.tex [the \input files]
  ```

  The script reads `\texttt{…}`, `\lean{…}` (with a second argument for `\lean{File}{name}`), `\leanfile{…}` and GitHub blob links. It looks each name up in GrothendieckArchivesProofs `origin/main`, this repository's `lean/`, lean-pool, and Mathlib as GrothendieckArchivesProofs pins it. It lists what it does not find. Plain words, API fields and tool names show up as false positives: read the list, do not trust the count.
- A statement that rests on unchecked facts (« assuming », « we have not checked ») must say so in the abstract too, not only in its section.

## 4. Hunt reductions in prose

```sh
grep -noiE ".{0,80}(up to conjugacy|without loss of generality|w\.l\.o\.g|clearly|obviously|it is easy|easily|every [^.]{0,60} is of this form|by the description of|one checks|it follows immediately|trivially|by symmetry|similarly|likewise|the same argument|routine|straightforward|that is,|i\.e\.|à conjugaison près|sans perte de généralité|clairement|évidemment|il est clair|facilement|de même|c'est-à-dire|immédiat).{0,80}" $A
```

Each hit is either a proved step, a cited one, a Lean lemma, or a gap to fill. Watch « that is » and « c'est-à-dire » between two conditions: they assert an equivalence. Example: « t = 0, that is, α = −2 » fails over a non-reduced ring (moduli, #276).

## 5. Adversarial pass

This is a separate pass, done **before** reading `docs/<article>/review/*`. Its brief:
- compare the abstract, the title and the card with the statements, quantifier by quantifier (every / some, any ring / reduced / field, any class / ample, χ even / χ even and nonzero);
- look for a counterexample to the strongest statement, in the smallest case first;
- recompute every number in the abstract.

Then read the existing reviews and record what each pass caught that the other did not.

## 6. Propagate every correction, and every new result, to every restatement

- Grep for the statement, not only for the label, in all of these places:

  ```sh
  grep -rn "<key phrase>" docs/<article>/ docs/problems/article.tex docs/lean/ src/BuiltPage.tsx src/content/findings.ts
  git -C ../grothendieckarchivesproofs grep -n "<key phrase>" origin/main   # Lean docstrings
  ```

- Read the `src/content/findings.ts` rows of the article's folders, and the matching problem of `docs/problems/article.tex`, for anything newer than the article's date: a paper read, an answer announced, a step checked. In #276, two drafts missed answers the edition had already recorded: surf missed Poonen–Rains, and picard missed hexagon:2612.04459.
- Cite machine-written papers as « AI-produced, checked by no person ». Do not cite MathOverflow.

## 7. A correction is a claim too

When a statement is restricted, say exactly what fails, for which objects, with the right quantifier: « can fail », « fails for some », or « equivalent when R is reduced », not « fails » when it still holds in some cases. Give the counterexample.

## 8. Titles and one-line summaries are claims

Read alone each of these: the title, the first sentence of the abstract, the Built card and the Hexagon listing. None may say more than the statements. A consequence of an unchecked argument stays conditional there too: write « if it holds » and not « Consequence: ».

## Record

Add a dated file `docs/<article>/review/method-<issue or date>.md`. Give each step its findings and severity, the commits or PR that fix them, and what is left to the author.
