# Self-review of the first-rank readings: a blind second machine reading (2026-12-05)

This file records a second machine reading of the 72 first-rank (P1) questions of the review queue, made on 5 December 2026 by Fable 5.2 (`claude-fable-5-2`) on the Montpellier facsimile.
Three agents each looked at the place named by a question (folder, page, where on the page) without being told the two competing readings, and wrote down what they saw; the answers were then compared, here, with the edition's present reading (« ours ») and with the alternative of the readings file.
It is NOT a reader's check: nothing in it has been seen by a person, it ticks no box of the review page or of any `folder-<cote>-readings-*.md` file, and it changes no transcription, finding or queue entry. Its only use is to tell a reader which places to look at first.

Limits:

- The reading was blind to the two readings, not to the page: the description of the place sometimes quotes words of the page (« the heavy line under étale », « the 8° circled twice »), and so can lean towards one reading.
- The first eight answers of part 3 (folders 67, 68, 69, 72 and 77 p. 85; marked † below) were written up after their images had left the reader's context, from the notes it had taken while looking; they deserve less weight.
- One reader per item, one look. No item was read twice, so there is no measure of how often the same model disagrees with itself.
- The reader is a model of the same family as the passes that produced the present readings; agreement is weaker evidence than it looks, disagreement is the useful signal.

Verdicts: `agrees with ours` (same word, sign or formula as the edition's present reading), `agrees with the alternative`, `neither` (reads something else), `undecided` (the blind reader could not tell, hedged between the two, or its reading does not discriminate). A reading the reader gave and then called undecidable is counted `undecided`, with its lean noted. The confidence is the blind reader's own (sure, probable, doubtful).
Ids are those of the review queue without the prefix `reading-`; « batch:line » is the line of `transcripts/<cote>/batch-<NN>.fr.tex` named by the queue.

## Counts

| Verdict | sure | probable | doubtful | Total |
|---|---|---|---|---|
| agrees with ours | 2 | 31 | 8 | 41 |
| agrees with the alternative | 1 | 10 | 3 | 14 |
| neither | 0 | 2 | 5 | 7 |
| undecided | 0 | 1 | 9 | 10 |
| Total | 3 | 44 | 25 | 72 |

Of 72 questions: 41 agree with our reading, 14 agree with the alternative, 7 read neither, 10 are undecided. The 21 items of the next section are the ones to look at first.

## To check first

The blind reading agrees with the alternative, or reads neither. Ordered by the blind reader's confidence, then by folder.


### Sure

- `6-3-222` — folder 6, p. 47, batch-03:222 — **agrees with the alternative**. Place: last line but one, « forment une famille de dim … au plus » : the digit. Ours: « 1 » (flagged; a hooked vertical stroke with a short foot). Alternative: « 2 » (the first pass). Blind reading: « 2 » (hooked top, flat base), the same shape as the 2 of « de dim 2 » several lines above; nothing overwritten.

### Probable

- `10-1-509` — folder 10, p. 12, batch-01:509 — **neither**. Place: 15) c), last line, after « Alors M ↦ P(M) est une polarisation de ℳ, ». Ours: « à cela près que les P(M) peuvent en fait être tous = ∅ » (flagged; the oblique stroke crosses the circle of ∅). Alternative: « et ceci prouve que les P(M) peuvent en fait être tous ≠ ∅ » (the first pass). Blind reading: « à cela près que les P(M) peuvent ne pas être tous ≠ ∅ »: the opening words as ours (« à cela » over a blot), but « ne pas » where we have « en fait », and the sign ≠ of the alternative. The sense (the P(M) may fail to be all non-empty) is neither « all empty » nor « all non-empty ».
- `21-2-206` — folder 21, p. 24, batch-02:206 — **neither**. Place: Prop. 7, the hypothesis on X (the open finding 21-stack-p3-pointwise and its Lean statement assume a noetherian spectral space). Ours: « Soit X un esp. loc. noeth. spécial » (loc. and spécial doubtful). Alternative: « Soit X un esp. top. noeth. spectral » (former reading). Blind reading: « un espace loc. noeth. spectral »: « loc. » as ours (clearly there, with its own point), « spectral » as the alternative (word-shape, tall final l, probable only). Depends on it: the open finding 21-stack-p3-pointwise and its Lean statement assume a noetherian spectral space; the blind reading gives locally noetherian.
- `34-9-147a` — folder 34, p. 167, batch-09:147 — **agrees with the alternative**. Place: a), the pale line between a) and b) : the predicate between « X̄ ou Y » and « sur S est de codim ≥ 2 dans X̄_s ». Ours: illegible. Alternative: « n'est pas plat » or « n'est pas lisse ». Blind reading: « n'est pas plat » (« plat » fairly firm, not « lisse »; the negation weaker: « n'est pas » or « est non »).
- `43-9-506` — folder 43, p. 169, batch-09:506 — **agrees with the alternative**. Place: last line, what the functor Ext¹(G_a, Z/pZ) is representable among. Ours: « pro-schémas parfaits ». Alternative: « préschémas parfaits ». Blind reading: « préschémas parfaits » (« préschémas » sure, « parfaits » probable), with « dans la catégorie des » inserted.
- `53-2-90` — folder 53, p. 21, batch-02:90 — **agrees with the alternative**. Place: end of the Rectification, « alors G est un objet … ». Ours: « groupe » (flagged). Alternative: « gr.-pr. » (the earlier reading). Blind reading: « Gr-pr », a compound abbreviation (capital G, r, hyphen, pr), same shape as « Gr-prés » on the line above; not a plain « groupe ».
- `68-3-323` † — folder 68, p. 49, batch-03:323 — **agrees with the alternative**. Place: datum a), the target of Ω. Ours: « (Ens_2) ». Alternative: « (Ens) » with no index. Blind reading: « (Ens) », no subscript seen; a « Ens₂ » with a visible subscript occurs lower on the page.
- `72-6-108` † — folder 72, p. 101, batch-06:108 — **agrees with the alternative**. Place: the restriction of (a′_i, a′_{i+1}) used for the surjectivity in the proof of (24). Ours: « k a_{i−1} ⊕ k a_i » (flagged), with ⟨a_{i−1}, a′_i⟩ in the matrix and the determinant. Alternative: « k a_{i+1} ⊕ k a_i », with ⟨a_{i+1}, a′_i⟩ (the earlier reading). Blind reading: « k a_{i+1} ⊕ k a_i », the first index faint; said to match the matrix below, whose first entry is read ⟨a_{i+1}, a′_i⟩. Depends on it: the section is headed « the places a finding or a Lean card rests on » (folder 72).
- `77-5-114` † — folder 77, p. 85, batch-05:114 — **agrees with the alternative**. Place: condition c) of the Proposition, « extension [quadratique] finie … étale » : the heavy line under « étale ». Ours: struck (present: c) reads « extension finie », the reading on which the finding's counterexample ℤ, Δ = 3 and its Lean note rest). Alternative: underlined (the line runs below the baseline; c) reads « finie étale », the reading's version). Blind reading: an underline, below the baseline and clear of the letters; « étale » not struck; « finie » brought in above by a curved line. c) then reads « finie étale ». Depends on it: the finding's counterexample ℤ, Δ = 3 and its Lean note rest on « étale » being struck.
- `77-6-281` — folder 77, p. 110, batch-06:281 — **agrees with the alternative**. Place: the two formulas at the foot, « (non pas δ′(q) = ω₀^{⊗2} mais…) » on this line and « δ′(q) = −ω₀^{⊗2} » on line 283 : the short stroke between ⊗ and 2 in each exponent. Ours: ⊗2, the stroke being the tail of the ⊗ (present). Alternative: ⊗−2, a minus sign as in the last formula δ′(−q) = ω₀^{⊗(−2)}; then the exponent the finding credits to the reading is on the page. Blind reading: a short horizontal stroke at mid-height in both exponents (almost a dot in the first, a clear dash in the second), same ink and pass, not struck: « ⊗−2 » as written; whether meant as a minus or a mere link the reader cannot tell. Depends on it: the exponent −2 that the finding credits to the modern reading would then be on the page.
- `80-2-137` — folder 80, p. 24, batch-02:137 — **agrees with the alternative**. Place: the struck clause « N ≥ 5 (sinon c'est le cas II_4) » : does the dashed line under it restore it ?. Ours: the clause is struck. Alternative: the clause is restored by the dashed line. Blind reading: a row of about ten short dashes under the whole length of the struck clause, unrelated to the line below: read as a restoring (stet) underline.
- `152-1-395` — folder 152, p. 9, batch-01:395 — **agrees with the alternative**. Place: table, second line, right-hand symbol (overwritten). Ours: ρ_C. Alternative: σ_C (the glyph carries the bar of a σ and the stem of a ρ). Blind reading: σ_C and ρ_C on one spot; the circle and top bar of σ are the heavier strokes and the foot of the ρ stem carries a tick, so σ_C taken as final, over a first ρ_C; the reverse order not excluded.
- `156-8-1-261` — folder 156-8, p. 10, batch-01:261 — **agrees with the alternative**. Place: Cor. 3, left-hand side of « X … Y ⇔ X ≤ Y ». Ours: « X ≪ Y ». Alternative: « X ≪° Y » (a small ring on the sign). Blind reading: a ≪ carrying a deliberate pen dot at its upper left: a marked sign, not a plain ≪ (the reader calls the mark a dot, the alternative a ring; same dotted sign as in Proposition 3 lower on the page).

### Doubtful

- `8-2-775` — folder 8, p. 39, batch-02:775 — **neither**. Place: N.B., second line, before « dim G_0 = 1 ». Ours: unread word + « plus néc. » (flagged) : dimension one no longer assumed. Alternative: a struck word, so that « dim G_0 = 1 » stands as a hypothesis (the earlier reading). Blind reading: a small raised word « ~īc. », read « avec » (or « i.e. »), not struck; no « plus néc. » reported. The sense is that of the alternative (dim G_0 = 1 stands as a hypothesis), the word is not.
- `10-4-346` — folder 10, p. 65, batch-04:346 — **neither**. Place: « des classes u(ξ) pour tous les homomorphismes u de G » and, line 361, « quand on connait les u(ξ) pour u : G → Z* » : the subscript of u in both places. Ours: cancelled in both places (inked over at the first, a small blue index crossed out at the second) : u(ξ). Alternative: standing as σ : u_σ(ξ) (the first pass). Blind reading: first place: a typed character overstruck into a black blob, unreadable (compatible with a cancellation); second place: a small blue blotted mark with radiating strokes, read as an asterisk, u_*(ξ). No σ seen in either place, and the second is not described as crossed out.
- `29-10-524` — folder 29, p. 191, batch-10:524 — **neither**. Place: Corollaire, the word in quotation marks after the R_S′ that has no tilde. Ours: « sera » (flagged) : R_S′ is the subcategory of locally constant finite objects of its topos. Alternative: « sur » (first pass) : a stack in toposes over that subcategory. Blind reading: a blotted word of four or five letters in darker ink: « sont », « sous » or « joint », cannot choose (slightly for « sont »); neither « sera » nor « sur » among the candidates.
- `57-3-136` — folder 57, p. 45, batch-03:136 — **agrees with the alternative**. Place: Théorème de rigidité, the small light word inserted after « G un schéma en groupes ». Ours: « comm. » (flagged), which the finding and the edition take as the hypothesis G commutative. Alternative: another word, the theorem then stated for any G of finite type. Blind reading: a hooked c, three flat dashes, a final hook, no ascender or descender: « connexe », very uncertainly; « commutatif » would need tall letters that are absent (the abbreviation « comm. » is not discussed). A second, dark, scribbled-out word stands beside it. Depends on it: the finding on rigid subgroups (the readings file: « the finding and the edition take [it] as the hypothesis G commutative »).
- `91-3-688` — folder 91, p. 58, batch-03:688 — **neither**. Place: the converse, the addition above « sur S » in « T (fini … sur S) ». Ours: « et plat ». Alternative: « étale » (first pass). Blind reading: « et » (fairly sure) then a p-like letter and a short wavy stroke with no ascender: « et pr. » or « et p.s. »; not « étale », and the reader does not see « plat ».
- `119-8-59` — folder 119, p. 145, batch-08:59 — **agrees with the alternative**. Place: end of the conditions on f, head of the line after the underlined « et ». Ours: « connexes » (fibres loc. connexes et connexes). Alternative: another word ending in « exes ». Blind reading: a separate narrow glyph (1 or i, with a dot) and a small loop before the wave and « exes »: best guess « 1-connexes »; a plain « connexes » excluded.
- `152-1-413` — folder 152, p. 9, batch-01:413 — **neither**. Place: frame, the word after « est totalement non ». Ours: unread, a word beginning with p (a gap), abbreviated « n. p. » at the end of the statement. Alternative: a legible word : « perméable », « permutée » or « parallèle ». Blind reading: « p·on·ctu·?e »: « ponctuée » or « ponctuelle » (the line above has « (non ponctuel) »); none of « perméable », « permutée », « parallèle ».
- `154-8-166a` — folder 154, p. 145, batch-08:166 — **agrees with the alternative**. Place: column right of the right-hand thread diagram, line 9. Ours: σ_6 (noted uncertain). Alternative: σ_4. Blind reading: σ_4, the subscript retraced in heavy ink (an open 4 like that of line 2); a 6 or 2 may lie underneath, and at 300 dpi it first looked like 6; some doubt also on which entry is « line 9 ».

## Agreeing with our reading

| Id | Folder | Page | Place | Confidence | What the blind reader read |
|---|---|---|---|---|---|
| `9-2-333` | 9 | 26 | word before « ⩾ 0 » | probable | « hermitien » |
| `10-1-556` | 10 | 13 | 17), « donc G … ! » | probable | « réductif »; G heavily overwritten |
| `14-2-321` | 14 | 29 | Th. 1.6, head of line 3 | doubtful | « lisse » added at left in darker ink, « [lisse?] projective » struck; first struck word could be « n. sing. » |
| `16-1-473` | 16 | 12 | (6.12), after the equality sign | probable | « L^{α−1} W_{i−2α} … », the L a darker insertion; « α+1 » not excluded |
| `18-4-126` | 18 | 61 | boxed formula, exponent of g_∞ | sure | a plain σ inside the box |
| `27-2-832` | 27 | 36 | circled numeral of the last paragraph | probable | 4 (open-topped), not 3 or 9 |
| `31-5-226` | 31 | 84 | 4°, word after « ouvert » | probable | « affine », the initial a swallowed |
| `34-8-594` | 34 | 153 | Corollaire 5.4, the two intervals | sure | [n−d+1, n+1] then [n−d+1, n+d+1] |
| `34-8-662` | 34 | 154 | Théorème 5.6, the sign | probable | « = » with a tick hanging below, not crossing the bars |
| `36-4-198` | 36 | 62 | (13), index of X | probable | η, no bar |
| `36-4-312` | 36 | 64 | displayed sequence, first terms | probable | « 0 → H¹(X, μ_n) → … » with H¹(X_0, μ_n) under it; the 0 no more than a dot |
| `36-4-695` | 36 | 74 | before the Lemme, the π₀ line | probable | « ext. de π_0 = Gal(k̄/k) par gpe d'inertie I », not struck |
| `45-1-338` | 45 | 9 | Lemme 5, word in the brace | probable | « séparable » (« sép… bl »); field letters capital K′, K |
| `49-1-162` | 49 | 3 | clause c), after « s'annule » | doubtful | « est nulle en y »; the small word « est » or « en »; whether « en y » survives the strike unclear |
| `57-5-307` | 57 | 98 | Theorem, condition after « affine » | probable | « sans composante G_m » (singular) |
| `59-1-713` | 59 | 13 | last line, the Exemple | probable | « Pic^δ » crossed out; « si n = 2, on a (Pic^δ_{B/S})^{⊗2} trivial si χ(δ) pair »: our text in its second form (the square replaces the small Pic^δ; only the square is stated trivial), not the finding's claim |
| `64-3-462` | 64 | 52 | margin of Corollaire 2, the parenthesis | probable | « μ*_4-orientés » |
| `68-3-336` † | 68 | 49 | Axiomes 1), underlined word | probable | « Cor » (closed o) |
| `69-2-394` † | 69 | 26 | rule c), the overwritten sign | doubtful | « = », two heavy bars; a short tick on the top bar does not cross |
| `72-5-594` † | 72 | 91, 93 | coefficient in a′_i, pp. 91 and 93 | probable | « 1 + α_i » in both places, the α over an earlier letter |
| `72-6-120` † | 72 | 102 | Remarque, (9′) | probable | « (s_i) », 0 ≤ i ≤ n+1 |
| `78-1-71` | 78 | 3 | word underlined twice before « dans le cas » | probable | « sauf » |
| `79-7-597` | 79 | 136 | (To 5), between « tous de » and « ordre fini » | probable | the sign « = » (même) |
| `80-2-180` | 80 | 28 | words between 1°) and 2°) | doubtful | « ( … ∀ i ≥ 7 ) » brought by a curved arrow into 2°); the leading word (« resp. » ?) not fixed |
| `80-3-291` | 80 | 48 | word between « qui » and « un bigône » | doubtful | « soit »; « est » possible; one short word, so not « ne soit pas » |
| `90-1-468` | 90 | 15 | 4), hypothesis on X | doubtful | « [p—.] cpt [qu.] sép. »: « cpt » and « sép. » as ours and no « quasi-proj. »; but the prefix before « cpt » looks like p (« pr. », « ps. » or a very cursive « q. »), not like the « qu » before « sép. » |
| `90-1-562` | 90 | 19 | 3), interline condition on S | doubtful | « [p—.] cpt », a struck word, « [p—] sép » above it: as ours, with the same p-like prefix in both places |
| `94-1-345` | 94 | 7 | « assez petit pour être … » | probable | « normal » |
| `118-2-323` | 118 | 26 | Corollaire 1, « les sommes … existent » | probable | « directes finies »; margin roughly « finies inutiles ici » |
| `123-1-722` | 123 | 12 | insertion between b) and c) | probable | the insertion lasso leads down before « Alors », i.e. into c); first argument of H¹ could be ξ, ζ or S |
| `123-1-788` | 123 | 13 | « qu'on … trouver » | probable | « ne peut »; « bien » struck before « qu'on » |
| `127-1-220` | 127 | 3 | pencilled circled word, hypothesis line | probable | « loc. intègres »; the two struck words unread |
| `128-2-208` | 128 | 23 | Lemme 2, hypothesis line | probable | « l'une des », apparently corrected from « les » |
| `131-1-503` | 131 | 15 | Corollaire 2, the 8° circled twice | probable | 8° read in the double ring and not described as struck; the « ainsi que … » under it is struck (the reader does not state the point expressly) |
| `137-3-479` | 137 | 50 | Th, interlinear insertion | probable | « où toute flèche a un Σ-noyau »; « fidèle » considered and set aside |
| `149-4-212` | 149 | 76 | « Soit … = long V/… » | probable | μ, retraced darker; n or N not excluded by the ink |
| `158-2-634` | 158 | 39 | Théorème, line after « pseudo-cofiltrante » | probable | « (hyp. vérifiée si les objets 0-connexes F de X^ sont 1-connexes, ou si seulement … » |
| `158-3-79` | 158 | 41 | the subject of the Conclusion | probable | « Si tout objet de X^ est 1-connexe »; the heading read as « Corollaire », not « Conclusion » |
| `158-3-412a` | 158 | 53 | first line, before « que l'hyp. » | probable | « on a vu »; the « a » a retraced knot |
| `161-2-2-912` | 161-2 | 39 | margin of article 8, the short first word | doubtful | the short word is crossed by a horizontal stroke (probable); its identity « non » or « dans » doubtful |
| `161-2-5-605` | 161-2 | 92 | first ring of the displayed map | probable | ℤ[t], the t written like an H |

Five of these agreements are partial and should not be taken as confirmations of every word: `131-1-503` (the strike is not addressed expressly), `59-1-713` (agrees with the second form of our note, in which only the square is stated trivial), `80-2-180` (the attachment to 2°), not the word « resp. »), and `90-1-468` with `90-1-562` (« cpt » and « sép. », not the prefix « qu. » of « cpt »).

## Undecided

| Id | Folder | Page | Place | Confidence | What the blind reader saw |
|---|---|---|---|---|---|
| `18-3-319` | 18 | 54 | strokes across the box of φ_v | probable | a slanted hatching over the N.B., the box and the line under it; « cancellation by hatching (or a link) », cannot decide; no word individually struck |
| `41-1-419` | 41 | 11 | « de type fini » in a frame | doubtful | a stroke through « de type », « fini » barely touched; strike, frame or stet cannot be told |
| `67-5-837` † | 67 | 99 | second Cor., insertion above the struck line | doubtful | several small interlinear marks: a struck « exact » / « étant », « un », « que »; does not discriminate |
| `77-5-217` | 77 | 89 | formula (1), exponent of ω | doubtful | a bar between ⊗ and 2 crossed by a long oblique: a struck minus (leans to this, final ⊗2, ours) or a minus turned into a plus; the 2 itself overwritten |
| `79-13-190` | 79 | 245 | strike line and dashed underline | doubtful | the sentence « seems to stand » (leans to ours), but the dashes are equidistant from the two lines and their attribution is uncertain |
| `80-2-125` | 80 | 22 | the digit of p | doubtful | a 3 and a 2 on one another; leans to 3 over 2 (ours), « not decidable with confidence » |
| `80-2-447` | 80 | 39 | margin, four oblique lines | doubtful | only « Il est vrai », « qui » and « bigône » reasonably secure; no sentence obtained |
| `147-4-79` | 147 | 62 | coefficient of [M_{0,4}] | doubtful | a bar, a 2 below, a 2-like stroke above; cannot tell which layer is last; leans to ½ underneath and a larger 2 over it (the alternative) |
| `150-1-588a` | 150 | 19 | blotted letter after the struck X | doubtful | a subscript-size blot with a loop at the foot, « o », « 0 » or a small « y »; Y only by the sense |
| `161-1-1-217` | 161-1 | 5 | f) 1'), letter after « Im u ⊂ » | doubtful | « F₀ [or E₀] »: two dark bars (an F) and a detached paler stroke at the foot, a third bar or a serif; leans to F₀ (ours), E₀ remains possible |

† Written up after the page image had left the reader's context (see the limits above).
