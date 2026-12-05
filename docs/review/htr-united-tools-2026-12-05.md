# HTR-United tools and the transcription pipeline (#163)

Review of 5 December 2026. Nothing was installed and nothing was published. The
tools were read in their repositories, and the character check below was run with
a few lines of Python on `transcripts/`.

## What the tools are

| Tool | Repository (licence, last push) | Input | What it does |
|---|---|---|---|
| ChocoMufin | `PonteIneptique/choco-mufin` (GPL-3.0, 2026-05-30); browser port `HTR-United/choco-mufin.js` | ALTO, PAGE, or plain text (`--parser txt`) | `generate` builds a CSV table of every character found; `control` fails on any character the table neither allows nor maps; `convert` applies the replacements. Optional Unicode normalisation (`--norm`). |
| HUMGenerator | `HTR-United/htr-united-metadata-generator` (CC-BY-4.0, 2026-05-30) | ALTO or PAGE | Counts files, regions, lines and characters, and writes badges, for the catalogue record. |
| HTRUC | `HTR-United/HTRUC` (MPL-2.0, 2026-05-30) | the `htr-united.yml` catalogue record | Parses and validates a record against the catalogue schema, upgrades old records, merges HUMGenerator counts into it. |
| HTRVX | `HTR-United/HTRVX` (GPL-3.0, 2026-05-30) | ALTO or PAGE | Opt-in checks: XSD validity, SegmOnto zone and line types, empty regions or lines, image links. |
| GitHub automation | `HTR-United/template-htr-united-datarepo` (last push 2023-03-17) | a data repository | A template whose workflows run the tools above on each push. |

Four of the five tools only work on ALTO or PAGE files: line and region
segmentation, with coordinates on the image. ChocoMufin is the exception,
because it also reads plain text.

## The four questions

### 1. Could ChocoMufin's character inventory check `transcripts/`?

**Yes, and it would find things.** No ALTO export is needed: a plain-text export
of the prose (comments dropped, `$…$` removed) is enough for `--parser txt`. Run
the same way here over the 639 batch files:

- every file is already NFC;
- 88 distinct non-ASCII characters appear outside math. Most are expected
  (French accents, « », …, °, §, the circled digits Grothendieck uses for
  numbered items);
- the inventory also lists what a conversion table would have to rule on:
  - **mathematics typed as Unicode instead of TeX**: ≠ (folder 64), ∂ (137), ≃ (82), ν (146), π and ₁
    (58), α and β (33, batch 7), ⊗ (135), ≀ (150), ∈ (76), → and ← (four folders), ± (149),
    ′ (69, 136). Many of these are in `\foldertitle{}`, which copies the
    inventory's title verbatim and should keep them; the ones in running text
    (33/batch-07, 76, 135, 149, 150) are slips to put inside `$…$`;
  - **two signs for one use**: the apostrophe is straight (') about 65,000
    times and curly (’) 63 times, almost all in folder 119; quotation marks are
    « » 26,000 times and “ ” 117 times (25 folders, mostly English passages,
    which may be deliberate); en dash – 47 times beside em dash — 1,874 times;
  - **odd single characters**: a combining macron (27/batch-02:115), Greek
    koppa ϟ (64/batch-04:717), Cyrillic Ш (97/batch-01:413), ezh ʒ (12, 27,
    64), a check mark ✓ (74/batch-04:128).

These are the "two characters for the same purpose" ChocoMufin is built to flag.
A table would `allow` the expected set, keep `\foldertitle` out of the check,
and fail on new characters as they appear in later passes.

**Recommendation.** Adopt the *method*, not necessarily the package: a
committed `characters.csv` (char, allow, replacement, comment) and a check of
`transcripts/` against it. ChocoMufin itself, run on a text export, does this
directly; the same check is about forty lines in `scripts/` with no new
dependency, and could reuse `render.mjs`'s parser so that math, `\note{}`
and the critical-apparatus macros are cut exactly as the renderer cuts them.
Either way the table is the useful artefact. The slips listed above are left
for a separate change.

### 2. Is it worth producing ALTO or PAGE beside the LaTeX?

**Not now.** ALTO and PAGE record regions and lines with their coordinates on
the image. The transcriptions have neither:

- they are read page by page from the facsimile and reflowed: `\page{}`
  marks pages, not lines, and line breaks are not kept;
- mathematics is TeX, with arrays, diagrams and `\drawing{}`; HTR ground
  truth is a character string per line, and the catalogue's tools have no
  notion of a formula;
- the facsimiles are Montpellier's. The pane streams them live and the
  mirror in `archives/raw/` is for transcription only; segmentation would mean
  working on those images, and any line-level ground truth is tied to them.

Producing ALTO/PAGE would need a segmenter (Kraken or eScriptorium) on every
page, then a line-by-line alignment of the LaTeX to the image, then a
convention for formulas. That is a new project, not an export. Its only use
would be training or evaluating an HTR model on Grothendieck's hand, and the
transcription pipeline does not use HTR: the readings are made by a language
model on the page images, with the apparatus of `/transcribe-grothendieck`.

The TEI export (`npm run tei`, validated in CI) already gives an XML form of
the transcriptions. It is page-based, not line-based, so HTRVX does not apply
to it.

### 3. Is a GitHub Actions check of this kind useful next to our CI?

**Only the character check, and only once the table exists.** The deploy
workflow already renders every transcription, exports and validates the TEI,
and checks the TEI view against the `.tex` view. HTRVX, HUMGenerator and HTRUC
check ALTO/PAGE files and a catalogue record, which this repository does not
have. The template repository was last updated in 2023, and the workflows the
READMEs give pin Python 3.8 and `actions/checkout@v2`; copying them would add
outdated actions for no gain. A character-table step could run before *Render transcripts* in
`deploy.yml`.

### 4. Sharing a ground truth in the HTR-United catalogue

**Waits, as the issue says.** A catalogue entry publishes transcriptions, and
the rights question (#31) is open: the BnF's answer of 29 September 2026 is
that no transcription goes online without the authorisation of the holder of
the rights. The catalogue also expects ALTO or PAGE (question 2). Nothing to do
until both are settled. The Illusie fonds (treated as published) and the
Bourbaki documents (no AI work, no new public content) do not change this.

## Neighbouring datasets worth knowing

- `HTR-United/cremma-wikipedia` (CC-BY-4.0): contemporary French handwriting,
  volunteers copying Wikipedia excerpts; normalised with ChocoMufin. The
  closest public ground truth to twentieth-century French cursive, though
  without mathematics.
- `HTR-United/CREMMA-MSS-20`: twentieth-century manuscripts.

Either could serve as a baseline if an HTR experiment on the fonds is ever
wanted (question 2); neither is needed by the current pipeline.

## Who to ask

The issue names Chahan Vidal-Gorène. HAL lists his publications of 2024–2026
under the École nationale des chartes – PSL (Centre Jean Mabillon), Calfa and
the LIPN (Université Sorbonne Paris Nord). He would be the person to ask about
line-level ground truth for mathematical handwriting, if question 2 is ever
reopened. No message was drafted or sent.

## Proposed next steps

1. A `characters.csv` table for `transcripts/` and a check against it
   (separate PR), first in report mode, then failing CI.
2. A pass correcting the slips in running text found above (Unicode math
   outside `$…$`, the curly apostrophes of folder 119, the combining macron).
3. Close the ALTO/PAGE and catalogue questions as "not now", to reopen after
   #31.
