---
name: transcribe-grothendieck
description: Transcribes a batch of twenty handwritten pages from the Alexandre Grothendieck fonds (University of Montpellier) into clean, mathematics-focused LaTeX with a critical apparatus — what was read, what was guessed, what is illegible. Use whenever someone asks to transcribe, decipher, read or put into LaTeX any pages of Grothendieck's manuscripts, or names a folder, a batch, or one of the notebooks (topos, motifs, Longue Marche, cahiers tardifs). Transcription only — the modernised reading has its own skill, /modernize-grothendieck, which runs on the transcription this one produces. Also covers revisions — correcting a reading, filling a skipped page.
---

# Transcribing a batch from the Grothendieck fonds


**Runs on Opus 5.6 or Opus 5.5, and on nothing else — except a revision on
the facsimile, which may also run on Fable 5.2.** The
frontmatter used to pin Fable 5, which made the choice automatic; the pin is
gone so that the models can be measured against one another. Since 2026-09-22
the Fable models are no longer admitted for new passes; the batches they
produced stay as they are, and their headers say so; Opus 5 likewise since
2026-10-19. What replaces the pin is
a check you make yourself, before reading a single page:

- **Opus 5.6 (`claude-opus-5-6`)** — admitted since 2026-12-23 (the editor's
  decision, #273), for first transcriptions and for revisions, in every
  folder.
- **Opus 5.5 (`claude-opus-5-5`)** — admitted since 2026-09-22, and the only
  model for a first transcription from 2026-10-19 to 2026-12-23; the
  successor to Opus 5, which produced most batches before it.
- **Fable 5.2 (`claude-fable-5-2`)** — for a revision pass on the facsimile
  only, since 2026-11-14 (the editor's decision, #145), never for a first
  transcription. Such a pass re-reads the `\uncertain{}` and `\ill{}` places
  on a crop, and may read blind, a second time, the pages that a statement
  cites; each difference between that second reading and the existing text is
  then settled on the facsimile, place by place. **It never replaces the old
  text wholesale**: on the six sample pages of 14 November the blind text
  found nineteen errors in unflagged words and introduced three of its own.
  See « Revising a batch ».
- **Anything else** — stop, say which model the session is on, and do not
  transcribe. A pass on a model nobody chose produces a file whose provenance
  is an accident, and the fonds is not the place to discover that later.

Reading seventy-year-old handwriting off fourteen page images at once is the
task this whole project turns on, and it is a sustained-visual-attention task
before it is a mathematical one. That is why the model is worth naming rather
than inheriting: **the header comment must record the model actually used**, in
the form the existing files use — `% Pass: Opus 5.5 (claude-opus-5-5),
<date> — first pass, unchecked against the pages by a human.` Report the model in the
closing message too, so the choice is visible without opening the file.

**Comparing models.** A run made to compare models re-transcribes a batch that
already has a transcription, and it must not overwrite it: work on a git branch
(`git switch -c opus-135-2` before writing) so the two readings can be diffed
and one of them discarded. Only a batch with no transcription yet is written
straight to `main`. What such a comparison is for is a judgement of reading
quality — disagreements over a doubtful word, an illegible passage one model
guessed and the other flagged, a diagram one drew and the other described — set
against what the pass cost. Say both, plainly, and do not declare a winner from
a single batch.

## What this produces

For **one batch of twenty pages**, three LaTeX files:

| File | Contents |
|---|---|
| `transcripts/<folder>/batch-NN.fr.tex` | The transcription — the mathematics, page by page, in French |

One further edition derives from it, with its own skill, run afterwards — and
**per folder, not per batch**: it reads typed LaTeX rather than handwriting, so
it has no twenty-page ceiling, and the argument it restates runs across the
batch boundaries. Run it once the folder's batches are transcribed.

| Skill | Produces |
|---|---|
| `/modernize-grothendieck <folder>` | `batch-NN.modern.tex` for every batch of the folder — a summary, then the mathematics in current notation; French |

`npm run render` turns each into the reading view the site's left pane shows;
`npm run pdf` compiles the PDFs the download buttons offer. The site has a tab
and a download row per edition — that is the full set of outputs, and there is
nothing else to produce.

**Two things govern everything below.**

**The LaTeX is clean and about the mathematics.** Not a diplomatic edition. The
archive's own material apparatus — which verso carried which administrative
letter, where a separator sheet fell, which page was scanned upside down — is
*not* the subject. It is noise in a document meant to be read as mathematics,
and it goes. What stays is what Grothendieck was actually working on.

**The editions stay separate, and this skill produces exactly one.** The
transcription is the mathematics and nothing else. No summary opens it, no
modernisation creeps into it: someone reading the transcription wants the
pages. The derived editions are other skills' work, done afterwards, from
this file and never from the manuscript.

**One batch per pass, never two.** Past twenty handwritten pages the quality of
reading degrades towards the end of the pass with nothing to signal it, and a
transcription whose weakening point is unknown cannot be used.

**One batch per conversation, under one of the permitted models.** The pass
lives or dies on sustained visual attention to fourteen-plus page images at
once; a fresh context per batch is what keeps page 18 read as carefully as page
2. Note the model and the date in the file's header comment — a disputed
reading years later needs to know what produced it, and now that several models
are allowed the header is the only place that says which one read the page.

## Before anything: what these pages are

Everything downstream follows from this, and a transcription made without
knowing it will be wrong in a way that is hard to repair afterwards.

### They are working notes, not texts

Grothendieck wrote for himself, day by day. He takes the same chapter up four
times over — the four *moutures* of *Analysis situs*, June 1986, sit in one
folder and read in sequence. He abandons a proof mid-way, picks it up thirty
pages later, refers to a page by its number. **Do not smooth this out.** A
restart is not a repetition to be deleted; it is the object itself.

### The versos carry other people's paper

He wrote on the back of whatever was to hand: letters from the USTL
administration, offprints, Bourbaki seminar notes, typescripts his secretary
had returned. The digitisation kept them **deliberately**, and the archive says
so plainly: "the reverse pages of the documents are often unrelated to the
mathematical notes."

For a mathematics-focused transcription this means, without exception:

- **A page whose content is not the mathematics in hand is not transcribed and
  not described.** No inventory of what the administrative letter said. Skip it
  — the page number simply does not appear.
- **A page that looks illegible may be upside down.** Unrelated versos were
  scanned in whatever orientation preserved the physical object. Turn it before
  calling it illegible.
- **A verso that *is* related** — a calculation continued on the back — is
  transcribed like any other page.

### Three numbering systems overlap

1. **Grothendieck's own**, where he paginated — the Long March runs 1 to 787
   across four boxes.
2. **The archivists'**, pencilled bottom-left on every page. This is what the
   inventory counts ("Cote n° 26, 10 pages") and what this project calls a
   *page*.
3. **The PDF's**, one ahead, because of the cover sheet Montpellier generates.

`\page{N}` always takes **the archivists' numbering**. Where Grothendieck's own
pagination is visible and useful for following a cross-reference, record it once:
`\page{47}\note{author's p. 213}`.

### Almost nothing is dated

Outside correspondence the inventory's dates are inferred — from a dated verso,
a numbered Bourbaki talk, an institute letterhead. **Never invent a date.** If a
page carries one, transcribe it; otherwise say nothing.

The late notebooks are the exception, and why they are worth starting with:
*Vers une géométrie des formes* dates nearly every chapter to the day.

**Carry the inventory's dating into the file**, with `\dating{}` in the
preamble, copied **verbatim** from `src/content/catalogue.ts` — never
paraphrased, never converted to a year, and never inferred here:

```latex
\dating{[à partir de 1982]}
```

The square brackets are the archivists' own convention for a date they deduced
rather than read, and reproducing them is the whole point: a reader must be
able to tell a date Grothendieck wrote from one somebody worked out. `s.d.` is
*sans date* and is itself information — record it rather than omitting the
line.

Where the folder has no date of its own but its inventory **group** does, say
both, and say which is which — the group's range is weaker evidence than a
folder's own:

```latex
\dating{s.d. — le groupe « … » (161-1 à 162-6) est daté [après 1961-vers 1977]}
```

If the pages themselves date the folder — folder 115's versos are computer
listings stamped 02 JUN 82, which is presumably how the archivists arrived at
"[à partir de 1982]" — that belongs in a `\note{}` where it is observed, not in
`\dating{}`, which is theirs and not ours.

### The edition declares its own legal status

The fonds is under copyright, and these editions are unauthorised working
documents. Every transcription therefore carries, right after `\dating{}`:

```latex
\watermark{Édition de démonstration}
```

The preamble prints it in the title block and repeats it diagonally across
every page of the PDF; the reading view shows the same words in its head and
under the text. Never omit the line: a file without it claims, by silence, a
status it does not have.

### Bracketed titles are not his

In the inventory a `[bracketed]` title was supplied by the archivists because
the folder bore none. Reusing it unmarked attributes to Grothendieck a phrase
he never wrote.

## The sequence

### 1. Read the twenty pages through, before writing a line

Open the facsimile with the file-reading tool — the pages render visually.
Either source works: the batch file if the folder has been mirrored
(`npm run archive -- <folder> --batches N`), or the folder's own PDF, in which
case remember the cover sheet offset.

Then cut the batch into readable tiles, once, before reading a word:

```bash
npm run tiles -- <folder> <batch>
```

This writes `archives/tiles/<folder>/p<page>/` — the sheet whole, six
overlapping tiles at 700 dpi, the left margin turned upright, and `tiles.json`
carrying the rectangles so a doubtful word can be re-cropped tighter without
working out coordinates by hand. It exists because it was measured: folder 29
batch 9 cost about ninety hand-chosen `pdftoppm` crops for sixteen pages, and
choosing crop rectangles is not reading.

Read `references/hand.md` in the same breath. It carries what earlier passes
learned about the hand — his shorthand, the strokes that mislead, the glyphs
that are genuinely ambiguous — so that this pass does not derive it again at
the cost of the attention it was meant to save. `references/lexicon.md`
(regenerate with `npm run lexicon`) counts his vocabulary and notation across
every transcription so far. **Both narrow a field of candidates and neither
settles a reading**: where the page will not support what they suggest, the
page wins and `\ill{}` stands.

Make one complete pass producing nothing, and note:

- **Which pages are mathematics and which are not.** The second group will not
  appear in the output at all.
- **The notation of this batch.** Grothendieck's habits change over the years:
  a `\mathcal{C}` of 1962 is not drawn like one of 1986, he abbreviates, he
  writes $\widetilde{X}$ for a topos of sheaves, he spells out "fppf" then
  reduces it to initials. Fix the choices **once for the batch** and hold to
  them.
- **The internal cross-references** — "cf. p. 12", "voir plus haut". They are
  transcribed **as he wrote them**, in plain text: « cf. p.~12 ». Not
  `\ref{page:12}`: his « p. 12 » is almost always *his own* pagination, while
  `\label{page:N}` is set by `\page{}` on the archivists' numbering, so a
  `\ref` would point at the wrong sheet and print a number he did not write;
  and each batch compiles alone, so a page outside the batch prints « ?? ».
  Where his number and the archivists' differ and the reader needs the link,
  say so once: `cf. p.~12\note{p. 12 de l'auteur, page 14 du fonds}`.
- **What the batch is actually about.** You will need this for the summary, and
  it is much easier to see now, with all twenty pages in view, than after
  three hours inside the notation.

### 2. Transcribe the mathematics

`\page{N}` at the start of each transcribed page, in order. Pages that carry
no mathematics are simply absent — no placeholder, no note. A gap in the page
numbers *is* the record that something was skipped, and it is quiet enough not
to interrupt the reading.

In priority order:

1. **The mathematics is the document.** Where a page is too crowded to render
   whole — a diagram crammed into a margin, a formula overwritten three times —
   transcribe the mathematics and compress the surrounding prose, marking the
   compression with `\note{}`. The reverse is easy to produce and worthless.
2. **Commutative diagrams go into `tikz-cd`**, never into prose. That is the
   language of this fonds.
3. **His own prose stays, when it is about the mathematics.** "Focus on the
   mathematics" excludes the archive's material apparatus, not Grothendieck's
   words. Where he stops to say why a definition is the right one, or how the
   notion came to him, that is the content — often the best of it — and it is
   transcribed like everything else.
4. **Uncertainty is marked, not resolved.** An invented word that reads like the
   others is the worst possible outcome: nothing on the page distinguishes it
   from a sure reading. `\ill{}` and `\uncertain{}` exist so that never happens.
5. **The language stays his — and so does yours.** He writes in French, with
   his turns of phrase, his punctuation, his long sentences. Do not modernise,
   do not correct spelling, do not break up his sentences. An obvious slip
   stays and is flagged: `\uncertain{catégorei}\note{sic}`.

   **The transcriber's own prose is French too**, not only his: `\note{}` and
   `\marginal{}` are part of the edition a French reader reads straight
   through, and an English note in the middle of a French transcription is a
   seam in the one document that must not have one. This holds whatever
   language the pass is being run in or discussed in. The whole file is
   French; only the file's header comment, which is addressed to whoever
   maintains the repository, is English.
6. **What he struck out stays**, as `\struck{}`. A deletion often shows where
   the thought changed direction.
7. **What he inserted is his; what you supply is yours.** A word he wrote
   above the line with a caret, a symbol written over a struck one
   (`\struck{$\varphi$} \add{$\alpha_{i}$}`), his ink on a typescript: all
   `\add{}`, and the TEI credits them to him. The end of a word he wrote short
   or the copier clipped, a letter he left out, a word the sentence plainly
   needs and the page does not carry: `\supplied{}`, and the TEI credits it
   to the transcriber. The two were one macro until 26 September 2026, and
   the export was crediting his insertions to the pass. Ask of each one
   *whose ink is this?* — if it is on the page, it is `\add{}`; if it is not,
   it is `\supplied{}`. A supply usually completes a word and sits glued to
   it (`can\supplied{onique}`); an insertion usually stands free.

#### The apparatus, kept to what earns its place

| Macro | Use |
|---|---|
| `\page{47}` | page 47 begins (archivists' numbering) — this is what turns the facsimile as you scroll |
| `\ill{}` | illegible — **never guessed** |
| `\uncertain{word}` | a reading offered, and flagged as doubtful |
| `\add{word}` | **his** insertion: above the line, over a struck word, his ink on a typescript |
| `\supplied{s}` | **ours**: a missing letter, a clipped word-end, an implied word the page does not carry |
| `\struck{word}` | struck out by Grothendieck |
| `\note{…}` | the transcriber's note — **about the mathematics**, not about the paper |
| `\drawing{…}` | a drawing **of his**, described rather than redrawn (a sketch, a figure, a page of pictures). A diagram that can be set in `tikz-cd` is set there instead; a figure that matters to the argument and is not an arrow graph (arcs, faces, pseudo-lines) may be redrawn as a `tikzpicture`, preceded by a `\note{}` saying what the redrawing keeps and drops, then compiled with `npm run tikz` (colours and libraries: `transcripts/preamble/tikz-setup.tex`) |
| `\marginal{…}` | a marginal note **of his**, distinct from the body |

`\note{}` and `\marginal{}` are not interchangeable: the first is ours, the
second is his. `\supplied{}` and `\add{}` are the same pair — ours, his.

`\note{}` has become the easiest macro to overuse. It is for something a reader
of the mathematics needs — "the next step is missing", "author's p. 213", "the
diagram here is redrawn from a sketch". It is **not** for "stain on the paper",
"scanned upside down", "verso is a letter". Those observations belong to the
archive, and the archive already has them.

#### The permitted LaTeX subset

`scripts/render.mjs` and `scripts/tei.mjs` understand a subset,
**deliberately**: a converter that accepted everything would silently mangle
what it did not understand. Stepping outside fails loudly — `npm run tei`
refuses the file and names every control sequence it did not know — which is
the wanted behaviour. (The reading view is less strict: it prints an unknown
macro as raw text, so do not take a clean `npm run render` as proof.)

Allowed: `\section` `\subsection` · paragraphs separated by a blank line ·
`\emph` `\textbf` `\textit` `\texttt` `\textsuperscript` (« 1\textsuperscript{er} »)
· `itemize` `enumerate` `quote` · `summary` · `tikzcd` (arrow syntax below) ·
`$…$` `\(…\)` `\[…\]` `equation` `align` `gather` `cases` `array` and the
matrix environments · the eight macros above.

**Not in the subset**, and each has caught a pass out — write the right-hand
column instead:

| Tempting | Write |
|---|---|
| `\ref{page:12}`, `\label` | « cf. p.~12 », as on the page (see step 1) |
| `\textcircled{3}` | the Unicode numeral ③ (① to ⑳); a circled word or a larger number is written plain, with `\note{« 23 » cerclé}` |
| `\uline{…}` | his underlining of words is `\emph{…}`; under a symbol, `$\underline{I}$` inside the mathematics. `\uline` is what `\uncertain` is built on in the PDF, not a macro of the transcription |
| `\hfill` | nothing: a date or a signature he set to the right is its own paragraph. Layout is the facsimile's job |
| `\noindent` | nothing. Both converters drop it as layout, so it is harmless, but it carries nothing |

Apparatus macros may contain mathematics — `\note{the $\varphi_{*}$ here is
struck}` is the common case, not the exotic one, and the renderer matches
braces to allow it.

Mathematics is **not** converted: the delimiters pass through and KaTeX sets
them in the browser, so screen and PDF come from one source.

**Commutative diagrams are rendered in both.** In the PDF, by `tikz-cd`. In the
reading view, by a renderer that lays the nodes out in a CSS grid, typesets
each with KaTeX, and draws the arrows in SVG from the measured cell positions —
so the mathematics stays selectable text rather than becoming a picture. The
LaTeX source stays available under a fold beneath each diagram.

That renderer covers exactly the arrow syntax below, and **raises on anything
else** rather than dropping it — a diagram rendered with an arrow missing
asserts a commutation nobody wrote:

- directions built from `u` `d` `l` `r`, repeatable: `\arrow[d]`, `\arrow[rr]`,
  `\arrow[dl]`;
- an optional quoted label, with a trailing `'` to put it on the other side:
  `\arrow[d, "\approx"]`, `\arrow[d, "f_{!}"']` — or ` description` after the
  quotes to set it on the shaft itself, background knocking the line out:
  `\arrow[uu, no head, "\wedge\wedge" description]`;
- the styles `hook`, `hook'` (inclusions), `two heads` (the double chevron of
  an epimorphism — paired with `hook'` it is how he writes a map factored
  through its image) and `Rightarrow`;
- `leftrightarrow`, a head at both ends — an equivalence drawn without a
  direction (folder 89 page 11); one head would choose a functor the page
  does not choose;
- `no head`, for a line that is scaffolding rather than a functor — an axis,
  a radius. A head the page does not have asserts a morphism nobody wrote;
- `dashed` (`dotted` is accepted as a synonym), for a shaft the page draws
  broken. A dotted arrow is not decoration: it marks the arrow the argument
  is *about to construct* — in folder 151 the two arrows closing the van
  Kampen square are dotted, and drawn solid they would assert the very thing
  the page is asking;
- `bend left=N` / `bend right=N`, for arcs. Eight rim arcs at matching bends
  are what lets a wheel of functor categories close into the circle the
  manuscript draws instead of an octagon of chords.

Extending the subset means extending `scripts/render.mjs` and `scripts/tei.mjs`
in the same commit.

Two layout rules, both learned on a real batch:

- **A `tikzcd` sits in its own paragraph** — blank line before and after.
  Inline after a colon it inherits the paragraph's baseline and walks off the
  right margin.
- **Wide diagrams take `[column sep=small, row sep=small,
  nodes={font=\scriptsize}]`.** A wheel of eleven functor categories does not
  fit an A4 measure at text size, and an overfull box in a transcription is
  not a cosmetic defect: it hides content. (Those options affect the PDF only;
  the reading view sizes itself.)

**Wheels — census before drawing.** Learned on folder 115, page 5, by getting
it wrong first: a circle of functor categories is almost never one ring of
arrows. Before writing any `\arrow`, work through the facsimile at high
resolution — `pdftoppm -png -r 400` on the folder's PDF, then crop quadrant
by quadrant with `-x -y -W -H` — and take a census:

- **count distinct labels**, and look for repeats: on 115 the two inner
  categories each appear twice, at the two ends of a diameter, and the
  margin's own tally (« 6 cas », « 4 cas ») confirmed the count;
- **separate the rings** — centre, inner ring, rim — and lay them out on a
  grid with odd dimensions so the centre has a cell (a 7×7 held centre,
  four inner nodes, eight rim nodes and four corner annotations);
- **note which strokes are headless** — axes and radii are scaffolding, not
  functors — and transcribe them `no head`, their variance marks as
  `description` labels riding the line;
- **check every arrowhead one by one.** On 115 the eight rim arcs all
  converge into the four mixed three-argument forms, and one diagonal runs
  inward (a restriction) while the other three run outward (extensions).
  The asymmetry is on the page, so it is in the transcription; deciding it
  is an oversight is the reader's job, not ours.

A first pass had reduced that wheel to eight radiating arrows and misread
the mid-rim labels' argument lists. Every difference between that and the
page was mathematical content.

`references/specimen.tex` shows every macro in a complete file.
`references/hand.md` is the guide to the handwriting; `references/lexicon.md`
is generated from the transcriptions by `npm run lexicon` and should be
regenerated when a batch is added.

### 3. Check

```bash
npm run render      # fails loudly if the subset was left
npm run pdf         # compiles the three PDFs
npm run manifest    # declares the files to the site
```

Then read the rendered view **beside the facsimile**, on the notebook page.
That is precisely the gesture the site exists to allow, and it is the only
check worth anything: scrolling the transcript turns the facsimile's pages.

Two mechanical checks before the human one, because each caught a real defect
on the first batch: the reading view must contain **zero `katex-error`
nodes** (a formula that failed to typeset renders as red source), and the PDF
must show **no line running past the right margin** — overfull boxes in a
transcription hide content. Reload the browser tab before counting: a cached
frame happily shows yesterday's rendering.

## What not to do

- **Fill a gap.** An illegible word stays `\ill{}`. Always.
- **Guess a date, a recipient, a reference.** If the page says "SGA 4 exposé 8"
  and no more, transcribe that and do not go and open SGA 4.
- **Correct a mathematical error.** If a calculation is wrong on the page, it is
  wrong in the transcription. Flag it with `\note{}`; do not repair it.
- **Catalogue the paper.** No verso descriptions, no separator sheets, no
  orientation notes. That is the archive's job and the archive has done it.
- **Merge two *moutures*** because they look alike. Their difference is the
  information.
- **Extend the LaTeX subset without extending `scripts/render.mjs`.**

## Revising a batch

Corrections go in the `.tex`, never in the HTML or the PDF, which are derived.
A correction to a reading is also a correction to the translation: take both
files up together, or they drift.

A revision on the facsimile may run on Fable 5.2 as well as on Opus 5.6 or
Opus 5.5 (#145, 14 November 2026; #273, 23 December 2026). It settles the doubtful places one by one: an
`\uncertain{}` is confirmed (the flag dropped), corrected or left; an
`\ill{}` is read or left. A flag is dropped only when the page is clear on
the crop, or when the mathematics around it leaves one reading, and then a
`\note{}` or a `%` comment says which fact forces it. Nothing is guessed to
empty the count, and a sure reading is not made doubtful without a reason on
the page. Where the pass also reads a cited page blind, the old text stays the
base: the second reading is diffed against it and each disagreement is decided
on a crop — old right, new right, or undecidable, in which case the old text
stands. Its header line reads `% Revised: Fable 5.2 (claude-fable-5-2),
<date> — read again on the facsimile, not checked by a reader.`

Before a revision pass, ask the registry which of the pages are still to
read: `npm run revised -- --todo <cote> <pages…>` (it reads
`docs/review/revision-145/pages.json`), and read only those; afterwards add
the pages of the pass to that file, with their scope (`blind`, `full`,
`statements`, `flags`), in the same commit as the record. Two passes ran
over the same pages of folders 79 and 93 in November 2026 because the only
trace was in prose.

Record the revision in the header, under the `% Pass:` line, in the same form:
`% Revised: Opus 5.5 (claude-opus-5-5), <date> — <what changed>.` — the model
actually used, as for the pass. The account may run on over the following
comment lines, up to a blank `%` line. The short form `% Revised <date>
(Opus 5.5), <what changed>` is also read. Each such line becomes a `<change>`
in the TEI header, so any comment line opening on `Pass:`, `Revised` or
`Revision` must be one of these forms: `npm run tei` refuses a file with a
record it cannot read, and the deploy fails. Prose about a revision that is
already recorded opens on something else (« The revision of <date>… »).

On the notebook page a batch's state changes with a click — `Drafted` once the
LaTeX exists, `Checked` only after page-by-page comparison. It is a
declaration, not an observation: the site verifies nothing. Only tick `Checked`
if it is true.

## Commit trailer

Every commit made under this skill ends with one trailer only, the model's
`Co-Authored-By: Claude <model> <noreply@anthropic.com>` line (for instance
`Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`), naming the model
that did the work. Never add a
`Claude-Session:` line, even when the session's attribution reminder asks for
one: it links to a private session (Michel's rule, 12 November 2026). Check
with `git log -1 --format=%B` before pushing.
