import { Articles, STARS, type ArticleItem } from './components/Articles.tsx';
import { H2, P } from './components/Anchors.tsx';
import { Footer, Header } from './components/Frame.tsx';
import { NUMDAM, Where, linkCls } from './components/Where.tsx';

/**
 * Built with Lean: the Lean proofs of the archives, and the papers about them.
 *
 * It follows the presentation of « Built with Stacks » (stacks.axiommath.ai/built): a picture
 * of the code as a city, what it is, how big it is and what it draws on, and its links. The
 * city and the treemap are a static page, /built/map/ (docs/archives-map), drawn from the
 * declarations of GrothendieckArchivesProofs. The papers that rest on the Lean proofs or on their statements, which the Method page used to
 * list, are below.
 */
const LEAN_ARTICLES: ArticleItem[] = [
  {
    id: 'article-cicm',
    title: "Formalising a Mathematician's Working Notes: Lean Proofs from the Grothendieck Archive",
    lang: 'English',
    what: 'Prepared for the Conference on Intelligent Computer Mathematics: how statements of the readings are chosen, formalised and attributed, what the proofs found, and where the general lemmas went (Lean Pool).',
    pdf: '/article/grothendieck-cicm.pdf',
    src: 'docs/cicm/article.tex',
  },
  {
    id: 'article-lean',
    title: 'Annexe. Énoncés des lectures modernisées démontrés',
    lang: 'French',
    what: 'For each folder proved in Lean: the leaf in context, the statement as the reading has it, a proof written out for a mathematician, and what is not proved. In the chronological order of the fonds’ themes.',
    pdf: '/article/grothendieck-lean.pdf',
    more: [{ label: 'Hexagon', href: 'https://hexagonmath.org/pdf/2611.00125v4' }],
    src: 'docs/lean/article.tex',
  },
  {
    id: 'article-quillen-lean',
    title: "Daniel Quillen's Notebooks: Statements Proved in Lean",
    lang: 'English',
    what: "One hundred and twenty statements from Quillen's research notebooks (Clay Mathematics Institute), from general topology and linear algebra to representation theory, commutative algebra and theta functions, proved in Lean and written out without it. All one hundred and twenty hold in the form proved; several under weaker hypotheses than the page's, one fails for p = 2, one needs 2 to be cancellable, and four come from his notes of lectures. The notebooks are in copyright: everything is stated in the paper's own words, with notebook and page.",
    pdf: '/article/quillen-lean.pdf',
    src: 'docs/quillen-lean/article.tex',
  },
  {
    id: 'article-problems',
    title: "Open Questions from Grothendieck's Montpellier Notes: Thirteen Statements a Formalisation Could Not Reach",
    lang: 'English',
    what: 'Statements from the folders that the formalisation could not settle, each with its page, the context, what the literature search found, the ideas of proof, and what would settle it. Answers have since been announced for seven of them in machine notes and Hexagon papers, AI-produced and checked by no person; the revision of 20 December 2026 records each with what the edition checked.',
    pdf: '/article/grothendieck-problems.pdf',
    more: [{ label: 'Hexagon (part II)', href: 'https://hexagonmath.org/pdf/2611.00125v4' }],
    src: 'docs/problems/article.tex',
  },
];

/** Standalone papers deposited, or being deposited, as preprints (Hexagon). */
const PREPRINTS: ArticleItem[] = [
  {
    id: 'article-kostant',
    title: "Kostant's tori in apposition: the Borel subgroups through T′ are opposite to the defining Borel subgroup, and there is no distinguished class in type A₂ₗ",
    lang: 'English',
    what: "Grothendieck's letter to Kostant of 22 October 1969 asks two questions on quadruples (T, B, T', B') with T, T' maximal tori in apposition. Are B and B' in general position? When B is the Borel subgroup defining the cyclic element, yes, in every type: all |W| Borel subgroups through its centraliser are opposite to B, a short consequence of Kostant (1959) and of a lemma of Bălibanu (2023), given in full and formalised in Lean 4 for the flag forms of the classical types. For another Borel subgroup through T the answer is no in general, already in type A₃ (a counterexample of hexagon:2612.01515, checked in Lean). Is there a distinguished class, invariant under the exterior automorphisms? Not in type A₂ₗ, where the exterior automorphism fixes no class; elsewhere, in rank at least 2, a construction with the Coxeter plane gives a canonical pair of classes, exchanged by the sign of the lowest root vector, and computations list the invariant classes up to A₆ and D₅.",
    pdf: '/article/grothendieck-kostant.pdf',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/2611.01016v3' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-kostant-note-fr.pdf' },
    ],
    src: 'docs/kostant/article.tex',
  },
  {
    id: 'article-effective',
    title: "Non-effective finite equivalence relations on finite schemes over a field: Venken's example checked, and a second one",
    lang: 'English',
    what: "The problem he gave at Buffalo on 11 July 1973, first asked in FGA (1961): is every finite equivalence relation on a finite scheme over a field effective? No: Venken had answered it in 1971, in a corollary of a note on flat descent (a local Artin algebra of dimension 33). The note checks his example by machine and gives a second one, of length 15 (16 in characteristic 2) in two variables, from Raicu's relation on the plane, certified over every field. Since then hexagon:2612.04453 (AI-produced, checked by no person) has announced a shorter one, of length 12 in three variables, now proved non-effective in Lean over every ring, and effectivity whenever the maximal ideal has cube zero; the square-zero case is proved in Lean, the cube-zero case is the paper's theorem, stated in Lean and not proved.",
    pdf: '/article/grothendieck-effective.pdf',
    src: 'docs/effective/article.tex',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/2611.01019v3' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-effective-note-fr.pdf' },
    ],
  },
  {
    id: 'article-bigon',
    title: 'A bigon-free dichotomy for pseudoline arrangements, after a note of Grothendieck',
    lang: 'English',
    what: 'Folder 80: every arrangement of pseudolines (not all through one point) without bigonal pseudolines is four pseudolines in general position or contains II₅, II′₃,₂ or the complete quadrangle. A proof, the ordering of page 28, the near-pencils as the only arrangements of n ≥ 6 pseudolines avoiding the three, a counterexample to page 24 as written, an enumeration up to nine pseudolines, and the Lean proof.',
    pdf: '/article/grothendieck-bigon.pdf',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/pdf/2611.00188v3' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-bigon-note-fr.pdf' },
    ],
    src: 'docs/bigon/article.tex',
  },
  {
    id: 'article-tangent',
    title: 'The tangent line at a marked point on M₀,ₙ/𝔖ₙ₋₁, after a table of Grothendieck',
    lang: 'English',
    what: 'Folder 146: the Picard group of [M₀,ₙ/𝔖ₙ₋₁] is cyclic of order (n − 1)(n − 2), generated by the tangent line at the marked point, for every n, in characteristic zero; the table of page 70 completed. We have not found the odd case in print before Planat (arXiv:2612.15142), who extends the result to every characteristic, where in characteristic 2 the order is halved.',
    pdf: '/article/grothendieck-tangent.pdf',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/pdf/2611.00189v3' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-tangent-note-fr.pdf' },
    ],
    src: 'docs/tangent/article.tex',
  },
  {
    id: 'article-buffalo-open',
    title: "The open problems of Grothendieck's 1973 Buffalo lectures, and what became of them",
    lang: 'English',
    what: 'The questions, conjectures and problems he states in the topos, algebraic geometry and group-scheme courses, each with its second in the recordings and its status today: most settled, several against his expectation (presheaf topoi, f^!, descent of non-quasi-compact immersions, colimits of accessible categories), one by Perrin in 1976, one settled only under extra set-theoretic hypotheses; problem three settled for small classes, for topoi, for all small limits and for finite limits with all small colimits.',
    pdf: '/article/grothendieck-buffalo-open.pdf',
    src: 'docs/buffalo-open/article.tex',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/2612.01107v4' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/OpenProblems/Buffalo.lean' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-buffalo-open-note-fr.pdf' },
    ],
  },
  {
    id: 'article-qcoh-descent',
    title: 'Descent of quasi-coherent sheaves along universal effective epimorphisms of schemes',
    lang: 'English',
    what: "His question at Buffalo on 11 July 1973: do quasi-coherent sheaves descend along the universal effective epimorphisms, the coverings of the canonical topology, and is pulling them back at least fully faithful? Pulling back is fully faithful along all of them, with no quasi-compactness; descent is effective along the quasi-compact ones (Mesablishvili; an independent proof here); and if some nonprincipal ultrafilter on the primes is generated by ℵ₁ sets, as under CH, the Stacks Project's covering of Spec ℤ carries a non-effective datum, so quasi-coherent sheaves are not a stack for the canonical topology. In ZFC the first question is now announced false by hexagon:2612.04455 (AI-produced, checked by no person), with the Fubini filter on the primes in place of the ultrafilter. The edition has checked its combinatorial core and the module descent in Lean: the filter, its coherent non-trivial family, the non-effective module datum, Lemma I and the necessity of its condition (F2). Left to check: the passage from modules to a universal effective epimorphism of schemes (Stacks 0EUA–0EUG, left to AxiomMath's Stacks formalisation), and the paper's independence result for ultrafilters.",
    pdf: '/article/grothendieck-qcoh-descent.pdf',
    src: 'docs/qcoh-descent/article.tex',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/2612.00854v3' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-qcoh-descent-note-fr.pdf' },
    ],
  },
  {
    id: 'article-problem-three',
    title: "Grothendieck's « problem three »: generation under limits and algebraic theories relative to a class of limits",
    lang: 'English',
    what: "His question at Buffalo on 2 July 1973: for a class D of limits and colimits, is a theory basic over a set I exactly when I generates it under D-limits and D-colimits? For every D, basic is equivalent to generation plus algebraicity over some base; the free constructions he assumed exist for the categories concerned. The two coincide for small D, with no hypothesis, and this is checked in Lean; they coincide for Grothendieck topoi. For all small limits the converse fails: {2} generates Set in two steps, but Set is not algebraic, both checked in Lean, and an example of Adámek and Rosický shows that the number of steps is unbounded in general. For finite limits with all colimits the converse fails too, as Z. He and F. Alderliefste announced: a proof is given and checked in Lean.",
    pdf: '/article/grothendieck-problem-three.pdf',
    src: 'docs/problem-three/article.tex',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/2612.00855v3' },
      { label: 'Lean', href: 'https://github.com/Commutator-IO/GrothendieckArchivesProofs' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-problem-three-note-fr.pdf' },
    ],
  },
  {
    id: 'article-rhm',
    title: "Dater, reprendre, déplacer. Les notes de travail d'Alexandre Grothendieck et une pratique mathématique (fonds de Montpellier, 1949–1991)",
    lang: 'French',
    what: 'What the notes show: how the fonds came to be dated, how he wrote, and what recurs and what stops across thirty years.',
    pdf: '/article/grothendieck-rhm.pdf',
    src: 'docs/rhm/article.tex',
    more: [{ label: 'Hexagon', href: 'https://hexagonmath.org/2612.00859v2' }],
  },
  {
    id: 'article-carbon',
    title: "Transcrire Grothendieck avec un modèle de langage : combien de carbone ?",
    lang: 'French',
    what: 'Draft for Humanités numériques, in French: the tokens and CI hours the project used, a first estimate of their energy and CO₂e with its ranges, and a comparison with the professional footprint of the researchers who work on the same corpus. Its statements on the skew of per-query energy, on steering a footprint by a price or a cap, and on the social break-even are proved in Lean.',
    pdf: '/article/grothendieck-carbon.pdf',
    src: 'docs/carbon/article.tex',
    more: [{ label: 'Lean', href: 'https://github.com/Commutator-IO/grothendieck-project/tree/main/lean/Carbon' }],
  },
];

/** Single results of the edition, each written up as a standalone paper. */
const DRAFTS: ArticleItem[] = [
  {
    id: 'reading-2',
    title: 'Riemann–Roch : notes antiques (avant 1958) — lecture modernisée',
    lang: 'French',
    what: 'Modernised reading of folder 2, among those that shed the most light on chaotic notes. Forty-four pages of scattered computations, the most disordered of the early folders, read as one story: the number (−1)^{i−1}(i−1)! that the pages keep meeting, and the Riemann–Roch theorem around it. The reading is nearly three times as long as the transcription: it reconstructs what the leaves only sketch.',
    pdf: '/transcripts/2/2.modern.pdf',
    src: 'transcripts/2/2.modern.tex',
  },
  {
    id: 'reading-159',
    title: 'Connexions projectives et uniformisation — lecture modernisée',
    lang: 'French',
    what: 'Modernised reading of folder 159, among those that shed the most light on chaotic notes. Short, gappy notes rebuilt into a coherent account of projective structures on a surface and uniformisation, from charts and changes of charts up. Nearly three times the length of the transcription.',
    pdf: '/transcripts/159/159.modern.pdf',
    src: 'transcripts/159/159.modern.tex',
  },
  {
    id: 'reading-1',
    title: 'Analyse fonctionnelle (1953) — lecture modernisée',
    lang: 'French',
    what: 'Modernised reading of folder 1, among those that shed the most light on chaotic notes. The most disordered folder of the fonds (about thirty unread, doubtful or struck marks per hundred words), read as one idea: the sequence of singular values of an operator under sums and products, with 148 footnotes carrying the apparatus. Re-read against the facsimile in November 2026.',
    pdf: '/transcripts/1/1.modern.pdf',
    src: 'transcripts/1/1.modern.tex',
  },
  {
    id: 'reading-126',
    title: 'Descente fidèlement plate. Divers — lecture modernisée',
    lang: 'French',
    what: 'Modernised reading of folder 126, among those that shed the most light on chaotic notes. Scattered leaves on descent brought back to a single question, when an object built after an extension comes from one defined before it, starting from complex conjugation.',
    pdf: '/transcripts/126/126.modern.pdf',
    src: 'transcripts/126/126.modern.tex',
  },
  {
    id: 'reading-58',
    title: 'Théorie de « Lefschetz–Grauert » — lecture modernisée',
    lang: 'French',
    what: 'Modernised reading of folder 58, among those that shed the most light on chaotic notes. Sixty-six heavily corrected pages read as one question: what a hyperplane section keeps of the topology of the variety, in π₁ and Pic.',
    pdf: '/transcripts/58/58.modern.pdf',
    src: 'transcripts/58/58.modern.tex',
  },
  {
    id: 'reading-33',
    title: 'SGA 1965, brouillon — lecture modernisée',
    lang: 'French',
    what: 'Modernised reading of folder 33, among those that shed the most light on chaotic notes. A seminar draft written on the back of unrelated typescripts, a hundred and eighty pages from which the reading extracts the formalism of étale cohomology, built almost entirely though its announced pretext, L-functions, is never reached.',
    pdf: '/transcripts/33/33.modern.pdf',
    src: 'transcripts/33/33.modern.tex',
  },
  {
    id: 'article-mclarty',
    title: 'Five historical questions of Colin McLarty and the documents of the Grothendieck fonds',
    lang: 'English',
    what: "Thirteen questions from McLarty's writings on Grothendieck, set beside the fonds, the Bourbaki notices and the Buffalo tapes. English course notes in folder 161-3 write « topoi »; a typescript on universes under his name dates from 1958, as Krömer showed, and a letter with Samuel on galaxies from 1965; a written list of reasons for the notion of topos; the 1973 lecture comparing his topoi with Lawvere and Tierney's; and his spoken estimate of how far up the power sets one goes, which McLarty's talk and slides do not quote. Each section says what is firm and what to check.",
    pdf: '/article/grothendieck-mclarty.pdf',
    src: 'docs/mclarty/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-mclarty-note-fr.pdf' }],
  },
  {
    id: 'article-bucur',
    title: 'A sheet of the re-edition of the SGA and Bucur’s write-up of Exposé XI of SGA 5',
    lang: 'English',
    what: 'Working note on folder 37, p. 2: an undated typed sheet, « SGA : Manuscripts à frapper » (autumn 1970 by the edition’s dating), lists Bucur’s Exposé XI of SGA 5, the lost write-up of the non-commutative traces, as ready to be typed, and Ferrand’s Exposé XI of SGA 6 struck out. Set beside Illusie’s chronology, the Bucur–Illusie letters of the IHÉS, Récoltes et Semailles and Ferrand’s account. Machine readings, not yet checked by a reader.',
    pdf: '/article/grothendieck-bucur.pdf',
    src: 'docs/bucur/article.tex',
  },
  {
    id: 'article-loday-filtration',
    title: 'The rank filtration on the n-cycles of the symmetric group algebra: Loday’s filtration conjecture in a notebook of Quillen',
    lang: 'English',
    what: 'Draft, under review: in notebook 1983-6 (21 July 1983) Quillen writes the vanishing of the rank filtration Fᵢ k(Uₙ) for i ≤ n/2 as the form of a conjecture of Loday. Exact computation for n ≤ 8: it holds for 2i < n, and fails at n = 6, i = 3 (dimension 15, with an explicit sum of 36 six-cycles) and at n = 8, i = 4 (dimension 1708). On our reading, the Amitsur–Levitzki argument of Loday–Quillen 1984, §6.14, proves the vanishing for the annihilator filtration, not the rank filtration; this needs a specialist’s check. The homological statement is not touched.',
    pdf: '/article/grothendieck-loday-filtration.pdf',
    src: 'docs/loday-filtration/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-loday-filtration-note-fr.pdf' }],
  },
  {
    id: 'article-polytopes',
    title: "Regular polytopes realised over arbitrary rings, after Grothendieck's working notes",
    lang: 'English',
    what: 'Folders 70, 72, 78 and 86, behind §4 of the Esquisse: regular polygons over a ring and the 2p-gons of characteristic p, the universal formulae in any dimension, pinned realisations by pseudo-reflections over a base, the icosahedron over ℤ[α] faithful in every characteristic and its conic modulo 5, the five trihedra and the hemi-icosahedron.',
    pdf: '/article/grothendieck-polytopes.pdf',
    src: 'docs/polytopes/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-polytopes-note-fr.pdf' }],
  },
  {
    id: 'article-moduli',
    title: 'Small moduli problems over Spec ℤ: quadratic algebras, rotations in PGL₂ and the integral Schwarzian',
    lang: 'English',
    what: 'Folders 84, 83, 85, 64 and 93: quadratic algebras classified by triples when 2 is regular and their product, the line of twists and its Azumaya criterion in every characteristic, the orders of rotations in forms of PGL₂ and the string group G₂, the octahedral configuration in characteristic 5, and the Schwarzian with divided derivatives, rigid at level p only for p > 3.',
    pdf: '/article/grothendieck-moduli.pdf',
    src: 'docs/moduli/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-moduli-note-fr.pdf' }],
  },
  {
    id: 'article-bridges',
    title: 'Topos-theoretic bridges as a theorem generator',
    lang: 'English and French',
    what: "Draft. O. Caramello's « bridges » read one invariant of a topos on two of its presentations, and her Mines talk (2024) proposes to generate theorems by combining a database of topos equivalences with a database of such readings. This text runs a small generator by hand and describes it as a software pipeline (registries, join, specialise, unfold, rewrite, verify in Lean and by hand, novelty filter), with five bridges proved in Lean in lean-pool as arches.",
    pdf: '/article/grothendieck-bridges.pdf',
    src: 'docs/bridges/article.tex',
    more: [{ label: 'Version française', href: '/article/grothendieck-bridges-fr.pdf' }],
  },
  {
    id: 'article-bridges-notes',
    title: "Bridges in Grothendieck's notes",
    lang: 'English and French',
    what: "Draft, companion to the previous one. Three more arches (two-valued, connected, presheaves on a preorder), proved in Lean and read on the decks of Grothendieck's notes; his own bridges in folders 161-3 (an exercise, proved in Lean), 37 and 161-2 (sub-theories and subtopoi); the topos of pseudo-fields with his three presentations, one of them checked, and the answer to his question on points (Makkai–Reyes); and the link with stacks, with the Picard group of [M₀,ₙ/𝔖ₙ₋₁] from folder 146 as a finer arch.",
    pdf: '/article/grothendieck-bridges-notes.pdf',
    src: 'docs/bridges/notes.tex',
    more: [{ label: 'Version française', href: '/article/grothendieck-bridges-notes-fr.pdf' }],
  },
  {
    id: 'article-lemma9',
    title: 'An exercise of Grothendieck and Lemma 9 of Lochak–Schneps',
    lang: 'English',
    what: "Folder 145, p. 35 (1981) leaves as « Exercice ! » that l_∞^p l₁^p l₀^p = 1, for a unit p and l_∞ l₁ l₀ = 1 in the profinite free group, forces p = 1; Lochak and Schneps assert the same fact without proof in Lemma 9 of their 1997 Inventiones paper, in other variables and for another range of exponents. The note gives the change of variables, compares the two ranges, and proves by a dihedral quotient, checked in Lean, that the relation holds exactly for p ∈ {0, 1} in Ẑ. Probably folklore; no priority claimed.",
    pdf: '/article/grothendieck-lemma9.pdf',
    src: 'docs/lemma9/article.tex',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/pdf/2612.02550v3' },
      { label: 'Note de lecture (fr)', href: '/article/grothendieck-lemma9-note-fr.pdf' },
    ],
  },
  {
    id: 'article-ega-10105',
    title: "Grothendieck's counterexample to EGA I 10.10.5 without noetherian hypotheses: a letter to Dieudonné of 1967",
    lang: 'English',
    what: "Draft, not yet deposited; page 92 not yet checked on the facsimile by a reader. Folder 37, p. 92: a typed letter to Dieudonné of 27 August 1967 shows that over A = B[[T]], B = k[X₀, X₁, …], the finitely presented modules Mₙ = Aₙ/(X₀, X₁T, …, XₙTⁿ), Aₙ = B[T]/(T^{n+1}), fit together but come from no finitely presented A-module, so condition b) of a non-noetherian 10.10.5 does not imply c). The letter's minimality argument (independence over B in Jₙ/TJₙ) is false; the note repairs it (independence over k modulo the maximal ideal), supplies the Schanuel step, and states the result, checked in Lean, for any ring mapping to the Aₙ. Whether the 1971 edition of EGA I prints the counterexample is not known: we could not read it. Already published by the edition in French; no priority claimed.",
    pdf: '/article/grothendieck-ega-10105.pdf',
    src: 'docs/ega-10105/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-ega-10105-note-fr.pdf' }],
  },
  {
    id: 'article-motives-conjectures',
    title: "The conjectures on motives in Grothendieck's Montpellier notes (folders 10–18): a map, with Lean checks",
    lang: 'English',
    what: "Draft, unchecked by a specialist. In folder 16 (1966–67) Grothendieck tries to reduce the standard conjecture of Lefschetz type to a hyperplane section; the earlier steps are in Kleiman (1968). As typed, the Proposition of p. 49 is false (in Lean on ℙ¹ × ℙ¹); in a linear-algebra model of X × X, Lean proves its corrected « ⇒ » and shows that « ⇐ » needs one more condition, A⁰(Y_T), which the model's axioms do not give. For algebraic cycles it is Problem 5 of the open-questions article, still open. The conditions A′, A″ are in Kleiman (1968, 3.14) as consequences of B; the letter to Serre of 1965 already uses an A″-type condition the other way, « sauf erreur ». The rest maps the 156 statements of status conjecture in the register of folders 10–18, under eighteen headings, against Kleiman (1968), Grothendieck (1969), Jannsen (1992) and André (2004), and lists the 30 statements refuted or corrected. No conjecture is proved or refuted.",
    pdf: '/article/grothendieck-motives-conjectures.pdf',
    src: 'docs/motives-conjectures/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-motives-conjectures-note-fr.pdf' }],
  },
  {
    id: 'article-homotopy-hypothesis',
    title: "The homotopy hypothesis in Grothendieck's Montpellier notes, and what is checked in Lean",
    lang: 'English',
    what: "Draft, unchecked by a specialist; reviewed on 22 December 2026 by an adversarial AI reader, whose findings are answered in the draft. The hypothesis is in the postscript of a letter to Breen of 5 February 1975 (folder 134-2): a Kan complex gives an n-groupoid of points, paths and homotopies with the same homotopy groups, and the correspondence is to guide the definition of non-strict n-categories; the letters of February and July 1975 take it further, and a letter to Deligne of 1974 (134-1) already looks to non-strict Picard n-stacks. Pursuing Stacks is published (vol. I by the SMF, the typescript on arXiv) and not transcribed; the draft describes what the fonds keeps around it (folders 104, 106, 109, 114). In Lean: lemmas of folders 104, 106 and 114 that do not touch the hypothesis, and a theorem of lean-pool (OpenAI's files) whose statement is Henry's Conjecture 5.3.3, the pushout lemma, for coherators of Ara's convention, as far as a reading of the definitions shows; it is restated in GrothendieckArchivesProofs pending its PR 331. Today: false for strict 3-groupoids (Simpson), proved for Grothendieck 3-groupoids of the type built by Lanari (Henry–Lanari); Henry's reduction to the pushout lemma is an unrefereed preprint. An OpenAI preprint of 24 September 2026, AI-produced, checked by no person, announces the general case; only the pushout lemma is machine-checked. No result is proved.",
    pdf: '/article/grothendieck-homotopy-hypothesis.pdf',
    src: 'docs/homotopy-hypothesis/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-homotopy-hypothesis-note-fr.pdf' }],
  },
  {
    id: 'article-surf',
    title: 'Polarised abelian surfaces with even Euler characteristic: a statement of Grothendieck’s notes on Picard schemes',
    lang: 'English',
    what: "Draft, unchecked by a specialist. Folder 59, p. 13, as read on the facsimile: for an abelian surface and a class δ with χ(δ) even, the torsor Pic^δ is trivial, which would sharpen Poonen–Stoll's 2c_δ = 0. The page's arithmetic is checked in Lean, and its method cannot go further when χ is odd. An argument through the determinant of the Fourier–Mukai transform, for polarisations, closes only in dimension 2. If it holds, then for genus-2 Jacobians with real multiplication by a discriminant D ≡ 1 mod 8, Pic¹ is trivial; a test on discriminant 17 is proposed, not yet run. Over a field of characteristic ≠ 2 the statement appears to follow from Poonen–Rains (a step checked by no person), which the draft does not yet use.",
    pdf: '/article/grothendieck-surf.pdf',
    src: 'docs/surf/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-surf-note-fr.pdf' }],
  },
  {
    id: 'article-picard',
    title: 'Realising the symmetry invariant of a Picard stack: a question of Grothendieck’s letter to Deligne of 1974',
    lang: 'English',
    what: "Draft, unchecked by a specialist. Folder 134-1, p. 5: Grothendieck claims, « sauf erreur », that every homomorphism M → ₂N is the symmetry invariant of a Picard stack, and withdraws the argument in February 1975. The obstruction is written as a natural k-invariant in Ext³; in the universal case, the identity functor of 𝔽₂-vector spaces with values in abelian groups, the computation of Franjou, Lannes and Schwartz gives an obstruction group ℤ/2, assuming two facts not yet checked. Conjecture: the obstruction is its generator, so the claim of 1974 fails. A negative answer by another route has since been announced (hexagon:2612.04459 and an earlier note, AI-produced, checked by no person).",
    pdf: '/article/grothendieck-picard.pdf',
    src: 'docs/picard/article.tex',
    more: [{ label: 'Note de lecture (fr)', href: '/article/grothendieck-picard-note-fr.pdf' }],
  },
  {
    id: 'article-dualities',
    title: 'Stone-type dualities from one bridge',
    lang: 'English',
    what: "Draft, third of the bridges texts. A check of O. Caramello's method for Stone-type dualities (arXiv:1103.3493), run mechanically in Lean: the Comparison Lemma for preorders proved once, then each duality as a choice of preorder, coverage and dense part, compared with Mathlib. Birkhoff's finite duality and Lindenbaum–Tarski come out; Stone duality for distributive lattices and the Alexandrov correspondence are checked in both halves, the spatial one through her theorem on points (Theorem 7.4), with the prime ideal theorem as the one step that is not a reading of the coverage.",
    pdf: '/article/grothendieck-dualities.pdf',
    src: 'docs/dualities/article.tex',
  },
  {
    id: 'article-dagger-automorphisms',
    title: 'The abelianisation of the group of overconvergent automorphisms of a punctured line lifting the identity',
    lang: 'English',
    what: "Draft, unchecked by a specialist. Not a reading of the archive: the question arose in the computation of the degree-2 cohomology of the site of folder 7, p. 17, where characters of this group parametrise candidate classes. V is the affine line minus r rational points, and the group is that of the automorphisms of the dagger algebra of V that are the identity modulo p. For p odd its commutator subgroup is the group of automorphisms that are the identity modulo p², each a product of max(r+1, 2) commutators, so the abelianisation is O(V). For p = 2 the commutator subgroup is smaller but contains the automorphisms that are the identity modulo 16, and the abelianisation has exponent 4 or 8. So for every p no homomorphism to a torsion-free group is non-trivial, continuous or not; for the stabiliser of a rational point, every such homomorphism factors through the derivative there. The proof is a Newton step without loss of radius, a p-adic analogue of Herman's theorem on diffeomorphisms of the torus. Reviewed on 26 December 2026 by AI readers, and every citation checked. Produced with AI assistance; no priority claimed, the statements may be known.",
    pdf: '/article/grothendieck-dagger-automorphisms.pdf',
    src: 'docs/dagger-automorphisms/article.tex',
  },
  {
    id: 'article-gauss-heptagon',
    title: 'Gauss, Grothendieck and the heptagon: one polynomial modulo p',
    lang: 'English',
    what: "Draft, unchecked by a specialist. Gauss says in an unpublished section of the Disquisitiones (Werke II, art. 367) that x³ + x² − 2x − 1 ≡ 0 is solvable modulo the primes 7n ± 1 and no others; it is also solvable modulo 7, where 2 is a triple root. Folder 78 reduces the same polynomial modulo p and gives this root a geometric meaning: a regular heptagon inscribed in a parabola. The note sets the two texts side by side, then shows that the same holds for all of Gauss's equations for the periods: modulo ν, the equation for the e periods of f terms is (X − f)^e. More generally, modulo a prime p dividing n, the equation for periods of any kind of the n-th roots of unity is a power of the one for the part of n prime to p, with roots multiplied by an integer; Gauss's case and Grothendieck's congruences of page 123 are instances. Both theorems and the criterion for periods of two terms are proved in Lean; they are known or follow easily from known facts, and no priority is claimed. Published on Hexagon as hexagon:2701.01735v1. Produced with AI assistance.",
    pdf: '/article/grothendieck-gauss-heptagon.pdf',
    src: 'docs/gauss-polygones/article.tex',
    more: [
      { label: 'Hexagon', href: 'https://hexagonmath.org/2701.01735v1' },
      { label: 'Version française', href: '/article/grothendieck-gauss-heptagon-fr.pdf' },
    ],
  },
  {
    id: 'article-geometrie-formes-context',
    title: "Grothendieck's Vers une géométrie des formes (1986): the context of an unfinished manuscript",
    lang: 'English',
    what: "Draft, unchecked by a specialist. Between 5 June and 15 July 1986 Grothendieck wrote nearly seven hundred pages trying to found topology on figures instead of points (folders 156-1 to 156-9). The article places them in his work: the tame topology of folders 120 and 121, the stratified spaces of the early 1980s, the Esquisse, and the letters of the summer of 1986, in which he says he means to publish the text. It explains three results of the first chapter (a segment is a dense, locally directed partial order; linear forms once a sixth axiom is added; graphs), the orientation theorem refuted in Lean by a Möbius band, the four versions of the Analysis situs (contrées, ateliers, supports, magasins), how far the comparison with topoi goes, and the fourth version of chapter VIII, whose axioms for pieces and refinements give a gluing theorem of sheaf type proved in Lean. It checks the letters against Scharlau and Cruz Morales, says what the ten boxes read at the BnF (1987–1999) show of the project afterwards, and answers the questions readers ask. No priority is claimed. Produced with AI assistance.",
    pdf: '/article/grothendieck-geometrie-formes-context.pdf',
    src: 'docs/geometrie-formes-context/article.tex',
  },
];

/** Our pull requests to LeanPool/lean-pool whose results the proofs of a folder, of the Buffalo lectures (source), or of Pursuing Stacks (no folder), rest on. */
const LEAN_POOL: { what: string; folders: string[]; source?: 'buffalo'; pr: number; state: 'merged' | 'under review' }[] = [
  { what: 'ToposTheoreticBridges: classifying topoi of geometric theories, Morita equivalence, and bridges between theories', folders: ['161-2'], pr: 923, state: 'merged' },
  { what: 'ToposTheoreticBridges: many-sorted geometric theories and their models in a category', folders: ['161-2'], pr: 1572, state: 'merged' },
  { what: 'HomotopyTheoryOfCategories: basic localizers and the homotopy theory of small categories', folders: [], pr: 947, state: 'merged' },
  { what: 'FundamentalLocalizers: duality, W-equivalences over a base, and localizations', folders: ['157-2'], pr: 1656, state: 'merged' },
  { what: 'ClassicalEllipticFunctions: identities for ℘, ζ, σ and Jacobi’s θ₁', folders: ['62'], pr: 1662, state: 'merged' },
  { what: 'ComoduleReconstruction: comodule categories recover coalgebra maps, multiplications and braidings', folders: ['10'], pr: 1509, state: 'merged' },
  { what: 'OrthogonalitySpaces: orthogonality spaces, complete ortholattices and the orthomodular law', folders: ['156-9'], pr: 1466, state: 'merged' },
  { what: 'TwentySevenLines: combinatorics of the 27 lines on a smooth cubic surface', folders: ['74'], pr: 1570, state: 'merged' },
  { what: 'TwentySevenLines: the relative positions of trihedral pairs, and the stabiliser of three of them with its orbits', folders: ['74'], pr: 1667, state: 'merged' },
  { what: 'LinearGroupsZModN: the orders of GL(n, ℤ/N) and SL(n, ℤ/N), and the surjectivity of SL(n, ℤ) → SL(n, ℤ/N)', folders: ['79'], pr: 1658, state: 'merged' },
  { what: 'LinearGroupsZModN: the orders of GL(n, R) and SL(n, R) for every finite commutative ring R', folders: ['79'], pr: 1753, state: 'merged' },
  { what: 'OutFreeGroupTwo: the outer automorphism group of the free group of rank two is GL(2, ℤ)', folders: ['140-4'], pr: 1709, state: 'merged' },
  { what: 'UniversalCoverSL2R: the universal covering group of SL(2, ℝ) and its finite subgroups', folders: ['140-4'], pr: 1708, state: 'merged' },
  { what: 'PeriodicPlaneHomeomorphisms: fixed points and finite groups of homeomorphisms of the plane', folders: ['140-2'], pr: 1712, state: 'merged' },
  { what: 'GrothendieckTeichmullerGroup: the profinite Grothendieck–Teichmüller group and its pentagon relation', folders: ['140-3', '145'], pr: 1713, state: 'merged' },
  { what: 'GiraudTheorem: a category satisfying Giraud’s axioms is the category of sheaves of sets on a small site', folders: [], source: 'buffalo', pr: 1720, state: 'merged' },
  { what: 'ManySortedBirkhoff: Birkhoff’s variety theorem for many-sorted algebraic theories, and its failure for infinitely many sorts', folders: [], source: 'buffalo', pr: 1722, state: 'merged' },
  { what: 'UnipotentGroups: smooth connected unipotent groups over an algebraically closed field are successive extensions of the additive group', folders: [], source: 'buffalo', pr: 1723, state: 'merged' },
  { what: 'StacksDenseSubsite: the stacks over a site and over a dense subsite are the same', folders: [], source: 'buffalo', pr: 1724, state: 'merged' },
  { what: 'FreeLimitCompletions: the free completion of a small category under any class of limits and colimits', folders: [], source: 'buffalo', pr: 1729, state: 'merged' },
  { what: 'RegularTilings: the tilings {p, q} of the sphere, the plane and the half-plane, and the three cases of their Coxeter groups', folders: ['88'], pr: 1730, state: 'merged' },
  { what: 'RegularTilings: the faces and edges of the tiling {p, q}, and its group of isometries', folders: ['88'], pr: 1734, state: 'merged' },
  { what: 'CommutativeAlgebraToolkit: Jacobson’s formula, p-curvature and Cartier’s spanning criterion', folders: ['93'], pr: 1457, state: 'merged' },
  { what: 'CommutativeAlgebraToolkit: Hasse derivatives, semilocal rings, Baer’s criterion for torsion modules and other lemmas', folders: ['2', '21', '42', '44', '79', '93'], pr: 832, state: 'merged' },
  { what: 'CategoryTheoryToolkit: a criterion for full faithfulness, from the maps on subobjects', folders: ['29'], pr: 1431, state: 'merged' },
  { what: 'CategoryTheoryToolkit: idempotent adjunctions, Karoubi envelopes and the semi-simplex category', folders: ['104', '113', '161-1'], pr: 834, state: 'merged' },
  { what: 'NumberTheoryToolkit: Chebotarev’s theorem on the minors of the prime Fourier matrix', folders: ['123'], pr: 1433, state: 'merged' },
  { what: 'NumberTheoryToolkit: the minimal polynomial of 2cos(2π/n)', folders: ['70', '85'], pr: 1288, state: 'merged' },
  { what: 'LinearAlgebraCombinatoricsAndAnalysis: a real matrix with a complex eigenvector has an invariant plane', folders: ['123'], pr: 1350, state: 'merged' },
  { what: 'LinearAlgebraCombinatoricsAndAnalysis: the Fuglede–Kadison determinant in the commutative case', folders: ['1'], pr: 1291, state: 'merged' },
  { what: 'LinearAlgebraCombinatoricsAndAnalysis: core-compact and quasi-sober spaces, binomial coefficients modulo a prime', folders: ['136', '161-3'], pr: 833, state: 'merged' },
];

const link = 'font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 hover:text-brand-700';

export function BuiltPage() {
  return (
    <>
      <Header path="/built/" />

      <main className="mx-auto max-w-6xl px-5 py-10">
        <header className="max-w-[46em]">
          <h1 className="titre text-[34px] leading-tight text-ink-900">Built with Lean</h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-700">
            Lean proofs of statements from the archives, built on Mathlib, the Stacks library, Lean Pool and Tau Ceti.
          </p>
        </header>

        <section className="mt-8 grid items-start gap-6 border-t border-ink-200 pt-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <a href="/built/map/?layout=city&links=1" aria-label="See the code as a city">
            <img
              src="/built/city.webp"
              width={1000}
              height={520}
              alt="The declarations of GrothendieckArchivesProofs as a city, with the modules of the Stacks library, Lean Pool and Tau Ceti they import in three grey districts and a line for each import"
              className="w-full rounded-lg border border-ink-200"
            />
          </a>
          <div>
            <h2 className="titre text-[24px] leading-snug text-ink-900">Grothendieck Archives Proofs</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-800">
              The statements of the modernised readings of the Montpellier notes, and of the
              lectures Grothendieck gave at Buffalo in 1973, proved in Lean 4 against Mathlib, with
              the open problems of both stated as propositions.
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
              About 347,000 lines of Lean in 793 files, drawing on 148 modules of the Stacks library, 51 of
              Lean Pool and 6 of Tau Ceti.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px]">
              <a href="/built/map/?layout=city&links=1" className={link}>See it in the city &rarr;</a>
              <a href="/built/map/" className={link}>Browse the treemap &rarr;</a>
              <a href="/article/grothendieck-lean.pdf" className={link}>Article &#8599;</a>
              <a href="https://github.com/Commutator-IO/GrothendieckArchivesProofs" className={link}>Lean code &#8599;</a>
            </p>
          </div>
        </section>

        <Articles id="articles" title="The articles" items={[...LEAN_ARTICLES].sort((x, y) => (STARS[y.id] ?? 0) - (STARS[x.id] ?? 0))} />
        <Articles id="preprints" title="Preprints" titlesOnly items={[...PREPRINTS].sort((x, y) => (STARS[y.id] ?? 0) - (STARS[x.id] ?? 0))} />
        <Articles id="drafts" title="Drafts" items={[...DRAFTS].sort((x, y) => (STARS[y.id] ?? 0) - (STARS[x.id] ?? 0))} />
        <p className="mt-2 text-[12.5px] text-ink-500">
          Stars give our estimate of each draft's interest, from ★ to ★★★: what it adds that is new or solid, not how finished it is
        </p>

        <section className="mt-16">
          <H2 id="lean-pool">Given to Lean Pool</H2>
          <P id="lean-pool-why" className="mt-2 max-w-[48em] text-[15px] leading-relaxed text-ink-700">
            General results behind the proofs of a folder of the archives, of the Buffalo lectures or of <em>Pursuing Stacks</em>, contributed to{' '}
            <a href="https://github.com/LeanPool/lean-pool" className={link}>Lean Pool</a>, a shared library, where others can use them.
          </P>
          <ul className="mt-4 divide-y divide-ink-200 rounded-lg border border-ink-200 bg-white">
            {LEAN_POOL.map((c) => (
              <li key={c.pr} className="flex flex-wrap items-baseline gap-x-5 gap-y-1 px-4 py-3 text-[14px]">
                <span className="min-w-0 flex-1 basis-[18rem] break-words text-ink-900">{c.what}</span>
                <span className="text-ink-500">
                  {c.source === 'buffalo' ? (
                    <>for the <a href="/buffalo/" className={link}>Buffalo lectures</a></>
                  ) : c.folders.length === 0 ? (
                    <>for <a href="https://arxiv.org/abs/2111.01000" className={link}><em>Pursuing Stacks</em></a></>
                  ) : (
                    <>
                      for folder{c.folders.length > 1 && 's'}{' '}
                      {c.folders.map((f, i) => (
                        <span key={f} className="whitespace-nowrap">
                          {i > 0 && ', '}
                          <a href={`/fonds/#${f}`} className={link}>{f}</a>
                        </span>
                      ))}
                    </>
                  )}
                </span>
                <a href={`https://github.com/LeanPool/lean-pool/pull/${c.pr}`} className={`${link} whitespace-nowrap`}>{c.state} &#8599;</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 max-w-[48em] text-[15px] leading-relaxed text-ink-700">
          <H2 id="reading-ega-sga">Reading EGA and SGA</H2>
          <P id="reading-ega-sga-why" className="mt-3">
            The notes assume EGA and SGA throughout. Nobody reads them cover to cover: they are references, read by chapters,
            with a modern companion open alongside, Vakil&rsquo;s <em>The Rising Sea</em>
            <Where online={[['online', 'https://math.stanford.edu/~vakil/216blog/']]} /> or Hartshorne II&ndash;III
            <Where ihp="Algebraic geometry Robin Hartshorne" />, and the Stacks Project
            <Where online={[['online', 'https://stacks.math.columbia.edu/']]} />, which cross-references EGA numbering. For the
            homology that SGA&nbsp;4 and SGA&nbsp;5 take for granted, Hatcher&rsquo;s <em>Algebraic Topology</em>, chapters 2&ndash;3, is
            an easy way in <Where online={[['online', 'https://pi.math.cornell.edu/~hatcher/AT/ATpage.html']]} ihp="Hatcher Algebraic topology" />.
            The section and exposé numbers below were checked against the volumes (Numdam for EGA, the Springer editions for SGA)
            on 1 November 2026.
          </P>
          <p className="mt-2 text-[12.5px] text-ink-500">
            « online » links go to a free legal copy (Numdam, arXiv, the authors&rsquo; pages); « IHP » opens a search of the
            Sorbonne Université catalogue, which lists the holdings of the Institut Henri Poincaré library
            (<a href="https://www.ihp.fr/fr/bibliotheque" className={linkCls}>ihp.fr/bibliotheque</a>); choose the IHP copy in the
            availability list to consult it there.
          </p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-6">
            <li>
              <b>EGA I</b> (2nd ed., 1971): chapter I, chapter 0 as needed
              <Where online={[['1st ed., Numdam', NUMDAM('PMIHES_1960__4__5_0')]]} ihp="Éléments de géométrie algébrique Grothendieck Dieudonné" />.{' '}
              <b>EGA II</b>: §&nbsp;1 affine morphisms, §§&nbsp;2&ndash;4 Proj and
              ample sheaves, §§&nbsp;5&ndash;7 proper, finite, valuative criteria
              <Where online={[['Numdam', NUMDAM('PMIHES_1961__8__5_0')]]} ihp="Éléments de géométrie algébrique II étude globale élémentaire" />.
            </li>
            <li>
              <b>EGA III</b> §§&nbsp;1&ndash;4: cohomology of affine and projective morphisms, finiteness and formal functions; §&nbsp;5 for
              formal geometry
              <Where online={[['Numdam, part 1', NUMDAM('PMIHES_1961__11__5_0')], ['part 2', NUMDAM('PMIHES_1963__17__5_0')]]} ihp="Éléments de géométrie algébrique III étude cohomologique des faisceaux cohérents" />.
            </li>
            <li>
              <b>EGA IV</b> by topic: §§&nbsp;2, 11, 12 flatness and descent; §§&nbsp;5&ndash;6 dimension, depth, regularity; §&nbsp;8 limits;
              §§&nbsp;17&ndash;18 smooth, unramified and étale morphisms, the most used
              <Where
                online={[
                  ['Numdam, part 1', NUMDAM('PMIHES_1964__20__5_0')],
                  ['2', NUMDAM('PMIHES_1965__24__5_0')],
                  ['3', NUMDAM('PMIHES_1966__28__5_0')],
                  ['4', NUMDAM('PMIHES_1967__32__5_0')],
                ]}
                ihp="Éléments de géométrie algébrique IV étude locale des schémas"
              />.
            </li>
            <li>
              <b>SGA&nbsp;1</b> (étale morphisms, π₁, descent)
              <Where online={[['arXiv', 'https://arxiv.org/abs/math/0206203']]} ihp="Revêtements étales et groupe fondamental SGA 1" />, then{' '}
              <b>SGA&nbsp;4½</b> <Where ihp="Cohomologie étale SGA 4 1/2 Deligne" /> before <b>SGA&nbsp;4</b> (topoi I&ndash;IV, étale
              cohomology VII&ndash;IX, base change XII&ndash;XIII and XVI, duality XVIII)
              <Where ihp="Théorie des topos et cohomologie étale des schémas" />, then <b>SGA&nbsp;5</b>
              <Where ihp="Cohomologie l-adique et fonctions L SGA 5" />; by topic <b>SGA&nbsp;3</b> (group schemes)
              <Where online={[['new ed., online', 'https://webusers.imj-prg.fr/~patrick.polo/SGA3/']]} ihp="Schémas en groupes SGA 3" />,{' '}
              <b>SGA&nbsp;6</b> (Riemann&ndash;Roch) <Where ihp="Théorie des intersections et théorème de Riemann-Roch SGA 6" />,{' '}
              <b>SGA&nbsp;7</b> (monodromy) <Where ihp="Groupes de monodromie en géométrie algébrique SGA 7" />, <b>SGA&nbsp;2</b> (local
              cohomology) <Where online={[['arXiv', 'https://arxiv.org/abs/math/0511279']]} ihp="Cohomologie locale des faisceaux cohérents et théorèmes de Lefschetz SGA 2" />.
            </li>
          </ol>
          <P id="reading-ega-sga-shortest" className="mt-3">
            The shortest path to the notes is EGA&nbsp;I, then EGA&nbsp;IV §§&nbsp;17&ndash;18, then SGA&nbsp;1. The 1992 <em>Géométrie
            élémentaire schématique</em> at the BnF belongs next to EGA&nbsp;IV §&nbsp;18 and the never-published §&nbsp;24 of the 1965 plan
            (smooth forms and ordinary quadratic singularities, Montpellier folder&nbsp;25, p.&nbsp;134), with SGA&nbsp;3 for orthogonal group
            schemes.
          </P>
        </section>
      </main>

      <Footer />
    </>
  );
}
