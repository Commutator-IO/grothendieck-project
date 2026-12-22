# Adversarial review of the homotopy-hypothesis draft (22 December 2026)

Reviewer: fresh AI reader (Claude Opus 5.5). I did not write the draft and read no other review of it before writing this one.

Commit reviewed: `a164126`, branch `homotopy-hypothesis-article` (edition PR 295), file `docs/homotopy-hypothesis/article.tex`. Line numbers refer to that file at that commit.

Sources I read for this pass:
- **Transcriptions.** 134-1 batch 01 (pp. 3–6, complete). 134-2 batches 01 (pp. 1–14 headers and tables), 02 (pp. 36–40), 03 (pp. 41–51), 07 (headers), 08 (pp. 141–149), 09 (pp. 167–171) and 10 (p. 184). 109 batch 01 (p. 8) and `109.modern.tex` (§ « Questions et terminologie »). 114 batch 01 (header, page list). 104 batch 01 (header and p. 4). 106 batch 01 (header) and `docs/review/revision-145/106.md`. 119 batch 15 (p. 282 note). `src/content/findings.ts`, entries `134-1-first-four-of-eight-pages` and `134-2-breen-letters-printed`.
- **The second (kokuno) transcription.** Not needed: no quoted word was doubtful against our own transcription.
- **GAP.** `origin/main` at `3df443c`: `Folder104.lean`, `Folder106.lean` and `Folder114.lean`. All 18 names the article cites exist, and none of the three files contains `sorry` or `axiom`. Branch `homotopy-hypothesis` at `278fecf`: `OpenProblems/HomotopyHypothesis.lean`, read in full.
- **lean-pool** at `0bb22b9`: `ElementaryExpansion.lean` and `Model.lean`, read in full. I also grepped the folder for `sorry`/`axiom`: the only `sorry` is the statement stub in `Challenge.lean`, which is the lean-pool convention. I compiled nothing.
- **Literature (full text from arXiv, via pdftotext).** Henry 1609.04622 (§5.3, 5.1.2, references). Ara 1206.2941 (§§2.3, 2.8, 2.11, 4.17–4.18, 8.11–8.14). Maltsiniotis 1009.2331 (§§1.4, 2.2–2.8). Simpson math/9810059 (Prop. 5.1, Cor. 6.1, §7). Henry 1807.02627 (abstract, §6 contents). Henry–Lanari 1905.05625 (abstract, introduction, Thm 4.7). Lanari 1809.07923 (abstract, introduction, Thm 4.10). Taylor 2604.09867 and 2607.28540 (abstract and introduction).
- **Not read.** Cisinski 2004/2006, Maltsiniotis 2005, the SMF volume, the OpenAI PDF. For the SMF volume I read only its catalogue blurb, through web search.

## Verdict

The archive part is in good shape. Every quoted word checks against the transcription: « prudent », « fil d'Ariane », « pratiquement des définitions », « sauf erreur », « Remords », « canularesque », « spéciales », « inquiétant mirage », « supérieures », « géométrique », « Terminology ». So do all the page numbers in §2, and the dates. The faults there are small (C).

The Lean section is accurate about what `elementary_expansion` states. It misrepresents one point: `HenryReduction` is presented as a formalisation of Henry's Cor. 5.3.13 and counted as a second open statement. It is neither (A1).

The literature section has three problems:
- It leaves open a convention question that the sources settle in five minutes. Ara 2013 §2.3 is exactly the « height ≤ n+1 » convention, and Henry 2016 §5.3 fixes its coherator by citing Ara 2.11 (B1).
- It does not say that the elementary-expansion statement is Henry's *Conjecture* 5.3.3, the « pushout lemma » of the later literature (B2).
- It cites two refereed results from abstracts only. One of them has since been published, under another title, in TAC (B5).

The SMF publisher's own blurb answers the article's open question about the printed Breen letters (B4).

Counts: **A: 1, B: 9, C: 12.**

---

## A — must fix before posting

### A1. `HenryReduction` is presented as a formalisation of Henry's deduction and as a second open statement; it is neither

**Location.** §4.2, l. 158 (« `HenryReduction`, the implication from the first to the second, is open in Lean, and is equivalent to the second by `henryReduction_iff` »). §5.4 item 3, l. 178 (« Henry's deduction [Cor. 5.3.13] and the comparison with spaces, in Lean (`HenryReduction`, `HomotopyHypothesis`) »). §6, l. 186 (« Stated in Lean and open: `HomotopyHypothesis`, `HenryReduction` »).

**What the sources say.**
- In `OpenProblems/HomotopyHypothesis.lean` (`278fecf`), `HenryReduction` is defined as `ElementaryExpansion.{0} → HomotopyHypothesis`. `ElementaryExpansion` is a theorem (`elementaryExpansion`), so `henryReduction_iff : HenryReduction ↔ HomotopyHypothesis` is proved by `⟨fun h => h elementaryExpansion, fun h _ => h⟩`. `HenryReduction` is the homotopy hypothesis with a true premise prefixed. It contains nothing of Henry's argument.
- Its shape is also not Henry's. Henry 1609.04622 §5.3 opens: « We fix a coherator C … when we say ∞-groupoid is means ∞-groupoid of type C ». Cor. 5.3.13 is therefore a per-coherator implication: EE(C) ⇒ HH(C). The Lean `HenryReduction` is the global (∀C, EE(C)) → (∀C, ∀R, HH(C,R)). The docstring's « Henry's Cor. 5.3.13 in the form stated here » does not make it Henry's statement.

**Fix.**
1. Say in one sentence that, once `elementaryExpansion` is proved, `HenryReduction` is logically the same proposition as `HomotopyHypothesis` and records nothing of Henry's proof. There is one open Lean statement, not two.
2. In §6 and §5.4 item 3, list only `HomotopyHypothesis` as open. Say that Henry's deduction (Thm 5.1.2, Cor. 5.3.12–5.3.13, i.e. the semi-model structure, the cylinder-coherator machinery and the comparison with Kan complexes) is not formalised in any form.
3. Either drop the phrase « Cor. 5.3.13 in the form stated » or say that the Lean form is global, not per coherator.

---

## B — should fix

### B1. The convention question the article leaves open is settled by the sources it cites

**Location.** Abstract, l. 54 (« we have not checked that the Lean convention for coherators is Henry's »). §4.2, l. 156 (« the edition has not checked that it is the convention of \cite{henry2016} »). §5.3, l. 172. §5.4 item 2, l. 177. Also l. 156 (« The convention by height is the one lean-pool's card attributes to Ara and Henry »).

**What the sources say.**
- Ara 1206.2941 §2.3 calls a pair (f, g) : D_n → S admissible if f, g are globularly parallel, S is a globular sum, and « the dimension of S is less than or equal to n + 1 ».
- Ara Remark 2.8(1) says this is a deliberate change from Maltsiniotis: « a dimensional condition has been added ».
- Ara §2.11 defines a coherator as a globular extension that is free (has a cellular tower C_{n+1} = C_n[h_{A_n}] starting from Θ₀) and contractible (every admissible pair lifts).
- Henry 1609.04622 §5.3: « We fix a coherator C (see [3, 2.11]) », where [3] is Ara 2013. Henry's weak equivalences are « in the sense of [3, 4.17 and 4.18] ».
- Henry–Lanari 1905.05625 §1 uses the same condition (« admissible if ht(A) ≤ k + 1 »).
- lean-pool `Model.lean` matches these one for one:
  - `AdmissiblePair.height : arity.height ≤ n + 1`;
  - `IsCoherator := Nonempty C.CellularPresentation ∧ ∀ p, ∃ z, Fills (id C) p z`, with a ℕ-indexed tower of free extensions from an initial theory;
  - `WeakEquivalence` is bijective on `Components` and on `HomotopyGroup` at every 0-cell base point, which is Ara Thm 4.18's characterisation.

**Fix.**
1. Cite Ara §2.3 and Rem. 2.8 as the source of the height convention, not lean-pool's card.
2. Say that Henry 2016 adopts Ara's coherators explicitly.
3. Replace « not checked » by a statement of what was compared, definition against definition. What remains unchecked by a person is narrower: that lean-pool's « initial theory » at stage 0 is Θ₀, and that `Model` is Ara's `Mod(C)`.
4. Keep the distinction from Maltsiniotis's formulation (all parallel pairs, Maltsiniotis §1.4 a), which is what §5.4 item 1 calls open. Say that it differs from the Ara–Henry one.

### B2. The article never says that the elementary-expansion statement is Henry's Conjecture 5.3.3, the « pushout lemma »

**Location.** §4.2, l. 138 (« Henry reduced the homotopy hypothesis … to one statement »). Proposition 4.5 (`prop:ee`). Abstract (« Henry's elementary-expansion step … a theorem of lean-pool »).

**What the sources say.**
- Henry 1609.04622 states it as « 5.3.3. Conjecture », for X finitely cellular, and writes that a failure « would in some sense means that Grothendieck's definition is missing some operations ».
- Henry–Lanari 1905.05625 (introduction) and Lanari 1809.07923 call it the « pushout lemma », and Henry–Lanari Prop. 1.12 shows it equivalent to the existence of the canonical left semi-model structure.
- Taylor 2604.09867 calls it « the pushout conjecture (see Conjecture 5.3.3 of [7]) ».

So `elementary_expansion` is a machine-checked proof of a named open conjecture, for Ara's coherators and assuming the Lean definitions are faithful. The reader needs to know this to weigh it. Saying it is not overclaiming; leaving it out understates it and hides where the weight of the matter lies.

**Fix.**
1. Call it « Henry's Conjecture 5.3.3 (the pushout lemma of Henry–Lanari) » where it is introduced.
2. Say that the Lean theorem, if its definitions render Ara's and Henry's, proves that conjecture for all Ara–Henry coherators.
3. Say that nobody outside OpenAI has yet checked that the definitions render them.
4. Say that the remaining step is Henry's own, unrefereed deduction (see B3).

No priority or novelty claim is needed. This is a description of the sources.

### B3. The unrefereed status of Henry 2016 is not stated, although the article insists on it for the OpenAI preprint

**Location.** §4.2 l. 138; §5.3 l. 169; abstract (« reduced by Henry »); bibliography l. 198.

**What the sources say.** arXiv:1609.04622 is a single version (v1, 15 September 2016) with no journal reference, and I found no published version. Henry's Cor. 5.3.13 rests on his Thm 5.1.2, whose point 5 footnotes that π∞ being an equivalence « follows from a result in the next subsection ».

**Fix.** Say that Henry 2016 is, to our knowledge, an unrefereed preprint, so that « reduced by Henry » carries the same caveat as the article's other unrefereed sources. One sentence suffices. The asymmetry with the treatment of the OpenAI preprint should not stand.

### B4. « The text of 1983 is printed in Maltsiniotis's edition » is wrong for vol. I, and the SMF settles the Breen-letters question

**Location.** Abstract (« Pursuing Stacks (1983) is printed »). §3, l. 92 (« The text of 1983 is printed in Maltsiniotis's edition \cite{ps} »). Footnote 2, l. 76 (« whether the SMF volume prints them has not been checked »). §3 l. 94 (« pp. 78–80 … printed in \cite{ps} »). §5.4 item 6, l. 181. Bibliography `ps`, `psarxiv`.

**What the sources say.**
- The SMF catalogue blurb for Documents Mathématiques 20 (smf.emath.fr/node/3602685, read through web search, not the volume itself) says that a second volume will publish the last three chapters (§§ 92–94, 99–140), the letters to Breen, and the correspondence.
- The 134-2 batch-02 header already records that Maltsiniotis's preface defers the Breen material to vol. II.
- The finding `134-2-breen-letters-printed` checked only the arXiv edition.
- arXiv:2111.01000 is the Scrivener edition extended by M. Carmona with U. Buchholtz (finding, `literature` field), not « A. Grothendieck, Pursuing Stacks » unqualified.

**Fix.**
1. « Vol. I of Maltsiniotis's edition prints the first chapters; vol. II, announced, is to print the rest and the Breen letters (SMF catalogue). The full typescript is available in the Scrivener–Carmona–Buchholtz edition. »
2. Drop the « not checked » footnote, or cite the blurb.
3. Remove the SMF half of §5.4 item 6.
4. Recheck whether the « NOTES to Chapter I and Appendix » (pp. 78–80) are in vol. I or only in the arXiv edition.
5. Credit the editors in `psarxiv`.

### B5. Dimension 3 is cited from abstracts only, and the published version is missed

**Location.** Abstract (« proved for Grothendieck 3-groupoids (Henry–Lanari) »). §5.3, l. 169 (« For these two papers we have read the abstracts only »). Bibliography l. 200–201.

**What the sources say.**
- Henry–Lanari appeared as « On the homotopy hypothesis for 3-groupoids », *Theory Appl. Categ.* 39 (2023), 735–768. That is a citation found by web search, not seen on the TAC site, so it is to be confirmed there. The article cites only the 2019 arXiv preprint, under its arXiv title.
- The result is conditional. Henry–Lanari Thm 4.7 assumes that the canonical left semi-model structure exists.
- Lanari 1809.07923 Thm 4.10 constructs that structure on « Grothendieck 3-groupoids of type C_W », a specific 3-coherator built in his §4 (his abstract: « of suitable type »).

So « proved for Grothendieck 3-groupoids » holds for that type, not for every 3-coherator as far as these two papers show.

**Fix.**
1. Cite the TAC version, after confirming it.
2. Read Thm 4.7 and Lanari Thm 4.10 rather than the abstracts.
3. Write « for Grothendieck 3-groupoids of the type constructed by Lanari » in the abstract and §5.3.
4. Delete « abstracts only » once that is done.

### B6. The Lean `HomotopyHypothesis` may be vacuous, and the article does not say so

**Location.** §4.2 l. 158; §6.

**What the source says.** `HomotopyHypothesis := ∀ C (hC : C.IsCoherator) (R : DiskRealization C), HomotopyHypothesisFor C hC R`, in universe 0. Neither the existence of a coherator in this convention nor that of a `DiskRealization` is proved anywhere the article cites. The article says the first (l. 156, l. 177) but not the consequence: if either type is empty, `HomotopyHypothesis` holds trivially. Ara 2013 Ex. 2.12 and Maltsiniotis 2010 §2.6 construct coherators, and realisations by lifting against contractible globular sums, so emptiness is not expected. But in Lean the statement is not yet known to be non-vacuous.

**Fix.**
1. Add one sentence: « the Lean statement has content only once a coherator and a disk realisation are constructed in Lean; neither is. »
2. Add the construction of the canonical coherator and of a realisation to §5.4 item 2.
3. Note that the quantification « for every R » is a choice. It corresponds to the independence clause of Maltsiniotis 2.8, while Ara's Conj. 8.14 is stated for the Π∞ built from one chosen lifting.

### B7. The preprint's argument is described although the article says it was not read

**Location.** §5.3, l. 172: « we have not read its argument … The rest, the passage from that step to the comparison with spaces, rests on the PDF and on Henry's Cor. 5.3.13 ».

**What the sources say.** The second sentence asserts what the unread PDF does. The GAP file says the same in a docstring, but that docstring is no source for the PDF. The preprint also has an alphaXiv listing (id `2612.openai-the-grothendieck-homotopy-hypothesis-via-elementary-expansions`, abstract « We prove the Grothendieck homotopy hypothesis for every Grothendieck coherator in the Ara–Henry convention … We also resolve … »), which is not arXiv. « We found no arXiv version » is accurate, but readers following the user's question will find the alphaXiv page.

**Fix.**
1. Either skim the PDF's structure and say from the PDF which steps it takes, or write only that no step but the elementary expansion is formalised.
2. Mention the alphaXiv listing as « listed on alphaXiv; not on arXiv ».
3. Keep « AI-produced, checked by no person, not peer-reviewed, not used as evidence », which is correctly done throughout.

### B8. Proposition 4.3 (folder 114) restates a Pursuing Stacks proposition, against the article's own rule

**Location.** §1.2 l. 65 and §3 l. 92 (« does not transcribe it or paraphrase it, and neither does this article »). §3 l. 98. Proposition `prop:114`, l. 128.

**What the source says.** The 114 batch-01 header: page 3 is « a typescript leaf of Pursuing Stacks, the author's page 350, carrying Proposition 4 on total W-asphericity ». Proposition 4.3 states (i)⇒(ii) and (ii)⇒(iii) of that Proposition 4, corrected. That is a restatement of Pursuing Stacks text, at statement level.

**Fix.** Either say explicitly that this one statement of the typescript is restated, in corrected form and because the folder keeps a copy of the leaf, as the edition's Lean chapter does; or restate only the corrected mathematics, without presenting it as the content of p. 350. Do not leave the blanket « neither does this article » as it stands.

### B9. Relevant literature is missing

**Location.** §5 « Today »; bibliography.

**What the sources say.** A reader of a « state of the question » section should get, at least:
- Cisinski, « Batanin higher groupoids and homotopy types », Contemp. Math. 431 (2007), 171–186, arXiv:math/0604442. Every homotopy type is recovered from its Batanin weak ω-groupoid. Maltsiniotis 2010's introduction cites it as « some progress » on the hypothesis.
- Ara, « Strict ∞-groupoids are Grothendieck ∞-groupoids », arXiv:1212.3085. This is the reason for the height convention (Ara 2013 Rem. 2.8).
- Bourke, « Iterated algebraic injectivity and the faithfulness conjecture », *Higher Structures* 4(2) (2020), 183–210. It proves Maltsiniotis's faithfulness conjecture, stated in Maltsiniotis 2010 §1.4 right beside the definition.
- Lanari's path-object paper, cited by Henry–Lanari, and the Henry–Lanari TAC paper (B5).
- The two 2026 preprints of J. Taylor (arXiv:2604.09867 and 2607.28540), which reformulate Henry's conjecture 5.3.3 and propose strategies. They show the question was active before and after September 2026.
- Maltsiniotis's 2007 « Infini groupoïdes d'après Grothendieck », where the definition first appeared (Ara 2013, introduction: « Maltsiniotis realized in 2006 … explained in [15] »). The 2010 paper is the « simplified form ».

**Fix.** Add these with one line each, at the places cited. Do not use them as more than they state.

---

## C — minor

**C1. « semi-simplicial set » for « ensemble simplicial » (abstract, l. 78).** 134-2 p. 42 reads « Si $K_\bullet$ est un ensemble simplicial (il peut être prudent de le prendre de Kan) ». He says « semi-simplicial » elsewhere, but not here. Fix: « a simplicial set $K_\bullet$ ».

**C2. Order of the remarks on p. 44 (l. 78).** On the page, the wish for surjectivity on π_{n+1} is what « il faudrait pour espérer pouvoir conclure » the equivalence of localisations. The question is posed inside that remark, not followed by it. Fix: invert the order, or say that the π_{n+1} condition is what he thinks the equivalence would need.

**C3. « Artin–Mazur pro-homotopy type » in the letter of 17 February (l. 83).** Page 48 does not name Artin–Mazur for the pro-type (« à un topos X on associe canoniquement un pro-ensemble simplicial »). It credits them with the cohomological criterion for n-equivalences. They are named for the pro-simplicial set on p. 170 of the July letter. Fix: attribute as the pages do, or mark it as the reading's.

**C4. Folder 109, p. 8 (l. 96).** The transcription calls these « page numbers »; reading them as section numbers is the modernised reading's inference (109.modern.tex, footnote: « Cette lecture est la nôtre »). The page gives modelizer at 28 (→ 41, 42), not « §§ 26–29 ». The grouping « §§ 26 à 29 » is the reading's heading, and 26 on the sheet belongs to « Hot-equivalence of site structure ». The 134-2 table (p. 4) puts « The dawn of test categories » at § 26, not 27. Fix: « with numbers that the reading takes as section numbers »; modelizer « 28 »; test category « 27 » as on the sheet.

**C5. Folder 114: « four handwritten sheets and one typed page » (l. 98).** There are five pages. Page 2 is the verso of the typed leaf (p. 3), so there are four handwritten pages on three or four sheets. Fix: « four handwritten pages, one on the back of the typed leaf ».

**C6. Folder 104, p. 4: « a question on equivalences of globular systems » (l. 100).** The page has labelled conditions (E₀–E₂, a)–c′)) for a map to be an equivalence, not a question. Page 10's third example is « hémisphères » (hemispherical discs). « The globular discs » is the reading's gloss. Fix the two words.

**C7. Folder 119 under « The Pursuing Stacks material » (abstract, §3, l. 104).** Folder 119 is the 1984 CNRS file around the *Esquisse d'un programme*, unrelated to Pursuing Stacks except by topic. Fix: say why it is listed, or move it to a footnote.

**C8. Footnote 3 (l. 80) is stale on this branch.** Commit `a164126` moves the « Remords » of the problems article to p. 46. The footnote now contradicts the source it cites, unless it means the published Hexagon v4. Fix: delete it, or say « v4 of \cite{problems} ».

**C9. 134-1 and the 5 February letter.** The struck opening of p. 38, read through the pasted slip and uncertain, mentions Breen's scepticism about the letter to Deligne. That is the only link in the fonds between the two letters §2 reads. Fix: optional. Mention it as an uncertain reading, without quoting, in §2.1, where it bears on « the claim of p. 5 ».

**C10. Henry's finitely cellular vs all cellular (l. 156).** Henry's Lemma 5.3.4 already extends Conj. 5.3.3 from finitely cellular objects to retracts of arbitrary cellular objects. So « if the conventions agree, the Lean statement covers Henry's » understates it: they are equivalent, by Henry's own lemma. Fix: cite Lemma 5.3.4.

**C11. Simpson (l. 163).** Simpson himself says the failure for strict groupoids « has in principle been known for some time » (Brown and coauthors, Berger, and Grothendieck himself). What is new in Simpson is that the argument covers any realisation functor satisfying his Def. 3.1, which asks more than « preserves homotopy groups ». His Conj. 1 is for n-snugroupoids with n finite. Fix: one clause each.

**C12. Brown's translation is « of an extract » (l. 76).** The title on p. 128 is « Translation of an extract from a Letter … 17-19 July, 1975 ». Pages 122–126 also hold Brown's translation of the 17 February letter, which is not mentioned. Ara 2013 should be cited at Conj. 8.14 for « Ara's form » (l. 158, l. 166). `elementary_expansion` is « without sorry » in its dependencies, while `Challenge.lean` carries the challenge stub's `sorry` by lean-pool convention; say « no sorry in the proof » to avoid a reader grepping and finding one.

---

## Summary

Archive: all quotations and page numbers check, and there is no claim that a page is false. Two descriptions of folder 109 and folder 114 are loose (C4, C5).

Lean: the statements of folders 104/106/114 and of `elementary_expansion` are reported correctly, with their hypotheses. `HenryReduction` must stop being presented as a separate open statement or as Henry's deduction (A1). The vacuity caveat on `HomotopyHypothesis` must be stated (B6).

Literature:
- The convention hedge can be replaced by a comparison with Ara §2.3 and Henry §5.3 (B1).
- The elementary expansion should be named as Henry's Conjecture 5.3.3, the pushout lemma (B2).
- Henry 2016's unrefereed status should be stated (B3).
- The dimension-3 result needs its published version, a reading beyond the abstract, and its « of suitable type » scope (B5).
- Cisinski 2007, Bourke 2020, Ara's strict-groupoid paper and the 2026 preprints are missing (B9).
- Pursuing Stacks: the SMF blurb places the Breen letters in vol. II (B4), and Prop. 4.3 restates a typescript proposition (B8).

Framing: the OpenAI preprint is consistently described as AI-produced, not peer-reviewed and not used as evidence. It should not be described beyond what was read (B7). No priority claim is made. Nothing from Illusie, Quillen or Bourbaki transcriptions is quoted.

---

## Answers (22 December 2026)

Answered on the same branch, in `article.tex` and, in step, `note-fr.tex`. Each finding was checked against its source before acting: the transcriptions named; the arXiv text (pdftotext) of Ara 1206.2941 (§§2.3–2.12, 4.17, 8.13–8.14, introduction, ref. 15), Henry 1609.04622 (§5.3, 5.3.1–5.3.4, 5.3.13; arXiv metadata), Henry–Lanari 1905.05625 (introduction, Thm 4.7), Lanari 1809.07923 (Def. 4.3, Thm 4.4, Thm 4.10), Maltsiniotis 1009.2331 (§§1.4, 2.6, 2.8) and Simpson math/9810059 (introduction, Def. 3.1, §7); lean-pool `Model.lean` and `ElementaryExpansion.lean` at `0bb22b9` (a `sorry`/`axiom` grep of the folder finds only the stub in `Challenge.lean`); the SMF catalogue page (smf.emath.fr/node/3602685) and the TAC abstract page (tac.mta.ca, vol. 39, no. 26), both opened on the publishers' sites; arXiv metadata for the B9 additions. **fixed** = text changed; **rejected** = no change, with the reason.

| # | Answer |
|---|---|
| A1 | **fixed**: confirmed on the GAP branch at `e106166` (global `HenryReduction`, `henryReduction_iff`). The branch was then changed (`648b05c`): `HenryReduction := ∀ C hC, ElementaryExpansionFor C hC → ∀ R, HomotopyHypothesisFor C hC R`, `henryReduction_iff` gone, `homotopyHypothesis_of_henryReduction` added; read there before writing. §4.2 now describes `HenryReduction` as stated coherator by coherator, a proposition with the shape of Cor. 5.3.13 containing none of Henry's argument, and equivalent to `HomotopyHypothesis` because the elementary-expansion statement is proved; the file has one open statement. §5.4 and §6 list only `HomotopyHypothesis` as open and say Henry's deduction (Thm 5.1.2, Cor. 5.3.12–5.3.13) is formalised in no form. « Cor. 5.3.13 in the form stated » is gone. |
| B1 | **fixed**: checked Ara 2.3, Rem. 2.8, 2.5, 2.10–2.11, 4.17 against `Model.lean` (`AdmissiblePair.height`, `CellularPresentation`, `IsCoherator`, `Model`, `WeakEquivalence`) and Henry §5.3 (« We fix a coherator C (see [3, 2.11]) », weak equivalences « in the sense of [3, 4.17 and 4.18] »). §4.2 gives the comparison definition by definition, calls it a reading and not a check by a specialist, and names what it leaves open: stage 0 = Θ₀, lean-pool's free extension and colimit = Ara's C[h_A] and lim, lean-pool's homotopy quotients = Ara's π_n. Maltsiniotis 1.4 (all parallel pairs) is kept apart. The convention is named « Ara's convention » throughout (Definition 4.4, §5.4, §6). |
| B2 | **fixed**: §4.2 is now « Henry's Conjecture 5.3.3, the pushout lemma »; it says the Lean theorem proves the statement of that conjecture for every coherator of Ara's convention, to the extent the definitions render Ara's, and that we know of no check by a specialist that they do. No novelty or priority claim. |
| B3 | **fixed**: arXiv metadata checked (one version, 15 Sep 2016, no journal reference). §4.2, §5.3, abstract and the bibliography say the preprint is, to our knowledge, unrefereed. |
| B4 | **fixed**: SMF catalogue page opened on smf.emath.fr: vol. I = sections 1–91 and 95–98; a second volume will publish the last three chapters, the letters to Breen and correspondence. Footnote 1 says what was seen (the catalogue page, not the volume) and where; §3 and the abstract say vol. I prints the first four chapters; « pp. 78–80 … printed in [ps] » replaced by « we have not checked which edition prints them »; SMF half of §5.4 item 6 removed; `psarxiv` credits the Scrivener edition extended by M. Carmona with U. Buchholtz. |
| B5 | **fixed**: TAC page opened: « On the homotopy hypothesis for 3-groupoids », TAC 39 (2023), no. 26, pp. 735–768, published 2023-08-25. Read Henry–Lanari Thm 4.7 and introduction (Prop. 1.12) and Lanari Def. 4.3, Thm 4.10 (« Grothendieck 3-groupoids of type C_W »). Abstract and §5.3 now say « of the type constructed by Lanari »; « abstracts only » removed; bibliography gives the TAC version and the arXiv preprint we read. |
| B6 | **fixed**: §4.2 names both choices: the quantification over every realisation R (Maltsiniotis 2.8 also asks that different realisations induce isomorphic functors), and that no coherator and no `DiskRealization` is constructed in Lean, so the statement could be vacuous; Ara 2.12 and Maltsiniotis 2.6 construct them on paper. §5.4 item 2 adds their construction in Lean. |
| B7 | **fixed**: the sentence asserting what the unread PDF does is removed; §5.4 now says only that nothing beyond the pushout lemma is formalised. The alphaXiv listing (page title checked) is mentioned as « listed on alphaXiv », and no arXiv version. |
| B8 | **fixed**: §1.2 and §3 now state the one exception: the proposition of the leaf in folder 114 is restated, in the corrected form proved in Lean and not as the leaf words it, because the fonds holds the leaf; Proposition 4.3 is titled « the edition's corrected statements ». |
| B9 | **fixed** (short): added Cisinski 2007 (Contemp. Math. 431, 171–186; arXiv metadata), Ara, Strict ∞-groupoids (JPAA 217 (2013) no. 12, 2298–2312; arXiv metadata), Bourke 2020 (Higher Structures 4(2), 183–210; arXiv metadata, abstract), Taylor 2604.09867 and 2607.28540 (arXiv, read in abstract only, said so), Maltsiniotis 2007 (cited from Ara's ref. 15, marked not seen), Henry–Lanari TAC (B5). Lanari's path-object paper not added: not verified in this pass, and the draft does not use it. |
| C1 | **fixed**: « a simplicial set » (p. 42 reads « ensemble simplicial »). |
| C2 | **fixed**: the π_{n+1} surjectivity is now what he thinks would be needed for the equivalence of localisations; the question is posed inside that remark. |
| C3 | **fixed**: p. 48 names Artin–Mazur for the cohomological criterion; p. 170 names them for the pro-simplicial set; the text says so. |
| C4 | **fixed**: « numbers that the edition's reading takes as section numbers »; modelizer 28, test category 27. |
| C5 | **fixed**: « four handwritten pages, one of them on the back of a typed leaf ». |
| C6 | **fixed**: p. 4 « labelled conditions for a map of globular systems to be an equivalence »; p. 10 « hémisphères ». |
| C7 | **fixed**: folder 119 is introduced as outside the Pursuing Stacks group, related by topic only; removed from the abstract's list. |
| C8 | **fixed**: the footnote is deleted; the problems article's source now gives p. 46, as the transcription does (point 1 below). |
| C9 | **fixed**: §2.1 mentions the cancelled opening of p. 38 as an uncertain reading, without quoting, and draws nothing from it. |
| C10 | **fixed**: Henry's Lemma 5.3.4 is cited; the finitely cellular and cellular statements are equivalent in Ara's convention by that (unformalised) lemma. |
| C11 | **fixed**: Simpson's Def. 3.1 (natural isomorphisms on homotopy groups, vanishing above n), his remark that the failure was in principle known (Brown and coauthors, Berger, Grothendieck), and Conj. 1 for n-snugroupoids with n finite. |
| C12 | **fixed**: Brown's translation « of an extract » (pp. 128–143), and his translation of the 17 February letter (pp. 122–126); Ara Conj. 8.14 cited for Ara's form; « There is no sorry in the proof », with the `Challenge.lean` stub explained. |

### Points raised while translating

1. Footnote on « Remords »: deleted (C8); the problems source (commit `a164126`) and the transcription both give p. 46.
2. Footnote on the SMF volume: rewritten (B4), saying what was seen (the catalogue page, on the publisher's site) and where.
3. Folder 106 p. 11: the transcription and `docs/review/revision-145/106.md` say only that the page has no « ne » and that the sense is unchanged; neither says why. The article now says that a lone « ne » (no « pas ») after « je doute » could only be expletive, and marks that as our grammatical reading.
4. Abstract on dimension 3: fixed with B5.
5. One name, « Ara's convention », for Definition 4.4 and everywhere else; what the sources settle is B1.
6. Folder 103: added to the header comment and to the `fonds` entry, as used only through the finding `134-1-first-four-of-eight-pages`; §5.4 item 6 names it.

### Left to the author

- The Lean names cited from `OpenProblems/HomotopyHypothesis.lean` were read on branch `homotopy-hypothesis` at `648b05c`; the links point to `main` and work only once GAP PR 331 is merged with these names.
- The comparison of B1 is a reading; a specialist should check the three points it leaves open.
- Which edition prints the « NOTES to Chapter I and Appendix » (134-2, pp. 78–80).
