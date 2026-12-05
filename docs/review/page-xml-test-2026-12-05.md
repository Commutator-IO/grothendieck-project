# PAGE XML beside the LaTeX transcriptions: the test of #260 (5 December 2026)

Issue #260 asked what it takes to produce line-level ground truth (PAGE XML, 2019 schema) for one
folder, so that the HTR-United tools reviewed in #163 (HTRVX, HUMGenerator, HTRUC) could run on
the edition, and whether to do it at scale. This is the report. The tool is
`scripts/page-xml.py`, which writes to `exports/page-xml/<cote>/` (git-ignored). The text
outputs of this test are committed with `git add -f`: `seg/` (line boxes), `align/` (the
alignment) and `xml/` (PAGE XML). The page images, strips and overlays, rendered from
Montpellier's facsimiles, stay local.

## What was done

**Folder.** 161-1 (« Catégories : notes manuscrites »): in his hand, 19 pages in batch 1, read
twice by a model and partly re-read (#145). It is not free of mathematics, as the issue hoped:
no folder is both handwritten in prose and short. Pages 3–5 of the archive (PDF pages 4–6,
200 dpi grey) were taken.

**Segmentation** (`segment`), with ImageMagick only, under 1 s a page:

1. the scan is cut out of Montpellier's page by its black border;
2. a local adaptive threshold (`-lat 30x30-8%`) and a 1-pixel opening binarise the ink;
3. the horizontal projection profile is cut into lines at its valleys, and bands taller than
   1.8 times the median are split at their deepest point;
4. each line is trimmed by its vertical profile; the baseline is the last row above a third
   of the line's peak ink.

**Alignment** (`align/<page>.json`): the transcription is reflowed and keeps no line breaks, so
it cannot be cut mechanically. Each line box was matched to its text by reading the strips
(`crops`) and the overlay beside `\page{3}`, and the line breaks, struck words and insertions
were read on the facsimile. That is a reading model's work, about ten minutes for the page, and
nobody has checked it.

**PAGE XML** (`xml`): one `TextRegion` per block (heading, paragraph, marginalia), `TextLine`
with `Coords`, a straight `Baseline` and `TextEquiv/Unicode`. Line kinds other than text go in
`custom="structure {type:math|insert;}"`. `xml/p-04.xml` validates against the 2019 schema
(`pagecontent.xsd`, primaresearch.org) with `xmllint`.

**Visual check** (`overlay`): red line boxes, blue baselines, line numbers.

## Results

| Archive page | Lines found | Usable as found | Two lines in one box | One line in two boxes | Notes |
|---|---|---|---|---|---|
| 3 | 38 | 23 | 7 | 7 (4 lines) | aligned: 32 TextLines, 6 with struck words left out |
| 4 | 28 | about 12 | most of the lower half | — | diagram of arrows over the text, and a crossed-out block: the profile has no valleys |
| 5 | 33 | about 20 | lines 11–21 | — | the lines slope by 1–2°, so neighbours overlap in the profile |

On page 3, 23 boxes of 38 were right as found, the overlay included. The rest fail in three ways:

- **Interlinear insertions** (« i.e. $u|E'$ fidèle », « strictement pleines ») sit in the valley
  between two lines and join them into one band.
- **Slope.** A line that rises to the right is cut in two horizontally (26/27, 31/32, 33/34).
- **Dense or reworked writing** (the list 1)–5) with the margin condition 6)) merges lines.

## Choices the test had to make

- **Formulas.** HTR ground truth is the characters written, not TeX. Lines were given in
  Unicode (`Hom_E'(X,Y) → Hom_F(uX,uY)`, `⟺`, `⥲`, `Ē'`), with sub- and superscripts flattened,
  and marked `math`. 10 of 38 lines are formulas: the TeX of the transcription cannot be
  reused as is. A converter (TeX → linear Unicode) would be needed at scale, and the ground
  truth would mix two conventions.
- **Struck text.** The transcription omits most struck words (it notes them). A diplomatic
  ground truth must read them. Two struck lines were left unread and dropped from the XML.
  Six other lines keep only their unstruck text (`partial` in the alignment). An HTR model
  trained on that would learn to skip struck ink.
- **Insertions and margins.** Interlinear additions became separate `insert` lines when they
  got their own box. Otherwise they were folded into the line they join. Margins are a
  `marginalia` region.
- **Reading order.** The page's order (margin condition 6) beside 2)) does not follow the
  transcription's. The XML follows the boxes; the order is not semantic.

## Time

- Rendering and segmentation: about 1 s a page.
- Alignment by a reading model: about 10 minutes a page, for 23 good boxes out of 38. Fixing the
  boxes by hand in an editor (eScriptorium, Transkribus) would take another 10–15 minutes a
  page, and a reader would still have to check the text.

At this rate the 178 folders (several thousand pages) are out of reach. A small gold set is not:
20–30 pages checked by a reader would be enough for an HTRVX run, or to measure a CER for the
model's transcriptions (the gold set of Vidal-Gorène's methods, noted in #163).

## Recommendation

1. Don't go on at scale with projection profiles. They are good enough for clean prose pages
   and fail on exactly the pages that matter (formulas, insertions, crossings-out).
2. If line-level ground truth is wanted, the right segmenter is a trained baseline model
   (Kraken's default `blla`, or eScriptorium). That means a dependency of about 1–2 GB, and
   it waits for disk space and your agreement.
3. Choose the 20–30 pages of a gold set by hand, from folders that are mostly prose. Have the
   boxes corrected and the text checked by a reader, and keep the files local until #31 is
   settled.
4. Nothing of this enters the transcription pipeline, which stays page-level.

## Reproducing

```bash
cd exports/page-xml/161-1   # after: pdftoppm -r 200 -gray -png -f 4 -l 6 archives/raw/161-1.pdf img/p
python3 ../../../scripts/page-xml.py segment 161-1 img/p-04.png img/p-05.png img/p-06.png
python3 ../../../scripts/page-xml.py overlay 161-1 img/p-0*.png
python3 ../../../scripts/page-xml.py crops 161-1 img/p-04.png
python3 ../../../scripts/page-xml.py xml 161-1 img/p-04.png   # needs align/p-04.json
```

## Viewer

`/page-xml/` (« Line boxes », under More) draws the boxes and baselines over the page. Each box is
coloured by how it fared in the alignment, and hovering links a box to its row in the list. The
page is not an image of ours: pdf.js renders it from Montpellier's PDF, fetched by ranges through
the relay. The relay now exposes `Content-Range` and `Accept-Ranges` to the site's origin for
this, and needs a redeploy. The data comes from `npm run page-xml-site`. The aligned text is a
separate chunk, loaded only when the transcriptions are switched on (#31).
