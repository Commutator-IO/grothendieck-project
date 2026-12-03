/**
 * A *cote* — the archive's own unit of classification, one cardboard folder as
 * Grothendieck left it, digitised into a single PDF.
 */
export interface Cote {
  /** `19`, `140-2`, `156-9` — the shelfmark, which is also the PDF's filename. */
  id: string;
  file: string;
  /** The archivists' proposed dating, brackets included. */
  date: string;
  /** Grothendieck's own title; in [brackets] when the archivists supplied one. */
  title: string;
  /** Page count as the inventory gives it — excluding the PDF's generated cover. */
  pages: number;
  depth: number;
  group: string | null;
}

/** A thematic grouping from the Montpellier inventory. */
export interface ArchiveGroup {
  id: string;
  title: string;
  date: string;
  cotes: string[];
}

/**
 * A *book* — this site's unit of reading.
 *
 * The inventory files by folder. One reads otherwise: along a thread — topoi,
 * motives, the Long March — that crosses several folders and sometimes stops
 * halfway through one. A book names that thread and says where it comes from,
 * which is the only honest way to regroup: `inventoryGroup` points at the
 * archive's own group when there is one, and is `null` when the grouping is
 * ours.
 */
export interface Book {
  key: BookKey;
  title: string;
  /** One line: what this book is about, and why these folders. */
  subtitle: string;
  period: string;
  inventoryGroup: string | null;
  /** What was kept and on whose authority — printed at the top of the page. */
  rationale: string;
  /**
   * Drop the folders a scholarly edition already covers.
   *
   * Set where a notebook would otherwise spend most of its length on material
   * someone else has transcribed properly. The folders stay in `sections` —
   * they belong to the thread, and deleting them would be a claim that they do
   * not — but they are not listed, not counted, and not openable from the
   * notebook; the section says instead which edition holds them. Without the
   * flag a notebook lists everything, which is the default and stays the
   * default.
   */
  excludeEdited?: boolean;
  sections: BookSection[];
}

export interface BookSection {
  title: string;
  /** What this section holds, and what to know before entering it. */
  intro: string;
  cotes: string[];
}

export type BookKey = 'topos' | 'motives' | 'long-march' | 'late' | 'scattered';

/**
 * Which register a transcript artifact is written in.
 *
 * Two, and the order is the order of distance from the page: the
 * transcription is what is on the paper; `modern` is a reading of it in
 * today's mathematics, opening with a summary that orients someone who
 * has not met the subject.
 *
 * Both are in French. Grothendieck wrote in French and the notions were
 * thought in French; a translation was one more artifact to keep in step for
 * no gain, and a standalone summary was a third file saying what the
 * modernised reading's first page now says in place.
 */
export type Edition = 'fr' | 'modern';

/**
 * What the left pane is showing.
 *
 * `Edition` is the register one of *our* files is written in, and it stays two
 * because it names a file this repository holds. `community` is not a file we
 * hold at all — it is somebody else's transcription, fetched from their server
 * and shown in the same pane so it can be read against the same facsimile. The
 * distinction is worth a separate type: nothing that reasons about the manifest
 * should ever be handed `community` and try to look it up.
 */
export type PaneView = Edition | 'community' | 'tei';

/*
 * `tei` is the transcription rendered from its TEI export rather than from the
 * `.tex` (COM-73 / #21). It has no tab: it is reachable only through the
 * fragment `#<cote>/<batch>/tei`, while the two renderings are checked against
 * each other (`npm run check-tei`) and before the Transcription tab switches.
 */

/**
 * One document of a scholarly edition, and the folder it transcribes.
 *
 * An edition is a work; a document is a file. The two are not in bijection with
 * folders in either direction — the Dérivateurs are nineteen chapter PDFs
 * across five folders, and several editions have no downloadable document at
 * all. Recording the file rather than only the landing page is what lets the
 * reader put their pages beside the facsimile instead of merely linking out to
 * them.
 *
 * `url` must be a document that can be framed: these are third-party servers,
 * and one sending `X-Frame-Options` would give the reader a blank pane. Check
 * before adding.
 */
export interface EditionDocument {
  /** The folder this document transcribes. */
  cote: string;
  /** What the editors call it — a chapter, usually. */
  title: string;
  url: string;
  /**
   * Typeset pages, measured — not the folder's page count.
   *
   * The two are compared by `npm run check-editions`, and the ratio is a check
   * on *scope*, never on fidelity: typesetting compresses a manuscript, and a
   * document may transcribe part of a folder rather than the whole of it. A
   * low ratio means narrow. Only a ratio above the folder's own page count
   * suggests the mapping is wrong.
   */
  pages?: number;
  /**
   * The PDF page the document opens at, when several folders share one file —
   * the seven chapters of Pursuing Stacks are one arXiv PDF.
   */
  page?: number;
  /**
   * Whether the host lets this file be embedded. Defaults to true.
   *
   * `false` where the server sends `X-Frame-Options` or a CSP `frame-ancestors`
   * — Maltsiniotis' does, for all nineteen Dérivateurs chapters. Such a
   * document is offered as a link rather than in the pane, because an iframe
   * the browser refuses to fill renders as blank white and looks like a bug in
   * this site rather than a policy of theirs. Kept honest by
   * `npm run check-editions`, which re-reads the headers.
   */
  framable?: boolean;
  /**
   * What the document is to the folder. Absent, it transcribes it — a
   * community edition. `print` is his own printed text, which the folder
   * drafts, annotates or holds in offprint: a reference to read the folder
   * against, not a transcription of it, and never a reason to set it aside.
   */
  relation?: 'print';
  /** For a `print`: which part of the folder the printed text answers, in a sentence. */
  about?: string;
}

/** Everything present locally, written by `npm run archive` and `npm run manifest`. */
export interface Manifest {
  /** Pages per batch; twenty, because that is one transcription pass. */
  batchSize: number;
  generated: string;
  /** Facsimile batches available under `public/batches/`. */
  facsimiles: Record<string, { pdfPages: number; batches: number[] }>;
  /** Transcript artifacts available under `public/transcripts/`. */
  transcripts: Record<string, TranscriptEntry>;
  /**
   * Artifacts whose unit is the folder rather than the batch, keyed by cote.
   *
   * The modernised reading takes the folder whole — that is the unit its
   * argument runs in, and folder 161-3's threads cross the batch boundaries in
   * both directions — so it is written as one `folder.modern.tex` covering
   * every page. It applies to every batch of its folder, and the reading panes
   * offer it against whichever batch is open.
   */
  folders?: Record<string, TranscriptEntry>;
  /**
   * States that had to be declared, from `transcripts/status.json`.
   *
   * Keyed `<folder>#<batch>`. Only the three no file can prove; the rest are
   * read off the files themselves.
   */
  declared: Record<string, 'running' | 'checked' | 'skipped'>;
  /**
   * Modern-vocabulary tags per folder, extracted from the `\keywords{}` line
   * each modernised reading carries at the end of its résumé. English on
   * purpose — they are search keys into today's literature. A folder appears
   * here only once something of it has been modernised: the tags have no
   * other source, so they can never describe unread content.
   */
  tags?: Record<string, string[]>;
  /**
   * Pages actually transcribed per folder, counted from the `\page{N}` marks.
   *
   * Always at most the inventory's page count, and usually below it: a page
   * carrying no mathematics is skipped, and the gap in the numbering is the
   * only record that it was. The ratio of the two is what lets the archive page
   * say how much of an unopened folder is likely to be readable at all.
   */
  read?: Record<string, number>;
  /**
   * Reading views of the Fonds Grothendieck–Illusie under
   * `public/transcripts-illusie/`, keyed `<item>#<batch>`: the editions each
   * batch has. Rendered only in a build made with RENDER_ILLUSIE.
   */
  illusie?: Record<string, Edition[]>;
  /**
   * Reading views of Quillen's notebooks (`public/transcripts-quillen/`, keyed
   * `<label>#<batch>`, edition `en`) and of the Bourbaki archive
   * (`public/transcripts-bourbaki/`, keyed `<folder>#<batch>`). Their sources
   * are git-ignored and local: filled only on the machine that transcribed
   * them, empty in CI.
   */
  quillen?: Record<string, string[]>;
  bourbaki?: Record<string, string[]>;
  /** AHP record id → its folder under transcripts-bourbaki/ (`792` → `457`). */
  bourbakiItems?: Record<string, string>;
}

/** Keyed by `<cote>#<batch>`. */
export interface TranscriptEntry {
  /** Editions that have a rendered HTML reading view. */
  html: Edition[];
  /** Editions that have a downloadable LaTeX source. */
  tex: Edition[];
  /** Editions that have a compiled PDF. */
  pdf: Edition[];
  /**
   * Editions that have a TEI export (`.xml`), derived from the `.tex` by
   * `npm run tei`. Only the transcription has one today. Optional because a
   * manifest written before the export existed does not carry the key.
   */
  xml?: Edition[];
}

/**
 * An existing edition of part of the fonds, by the mathematical community.
 *
 * This is the one place in the project where our data makes a claim the
 * archive does not. Montpellier's inventory numbers folders; the editions
 * name works — and the two vocabularies were never reconciled by anyone. None
 * of the editors publishes a shelfmark. So the `cotes` field is *our*
 * correspondence, and `mapping` says how far to trust it. Presenting a guess
 * as a fact here would be worse than saying nothing: someone would cite it.
 */
export interface PublishedEdition {
  id: string;
  title: string;
  editors: string;
  year: string;
  venue: string;
  url: string;
  /** `published` in print · `transcribed` into LaTeX · `partial` coverage. */
  kind: 'published' | 'transcribed' | 'partial';
  /** Folders this edition covers, as far as we can establish. */
  cotes: string[];
  /** How far the shelfmark correspondence can be trusted. */
  mapping: 'certain' | 'likely' | 'unmapped';
  note: string;
  /** French originals held elsewhere (IHÉS item references), when the edition is a translation. */
  originals?: string[];
  /**
   * The edition's own files, where they exist and can be framed.
   *
   * Absent for an edition that is a printed book, or whose pages are not
   * online in a form a browser will embed. An edition with no `documents` is
   * still an edition; it simply cannot be read beside the facsimile here, and
   * the pane says so rather than pretending the link is the same thing.
   */
  documents?: EditionDocument[];
}

/**
 * A candidate novelty: something a folder establishes that may not stand in
 * the published literature.
 *
 * The central point of the shape is that a novelty is a claim about the
 * *literature*, never about Grothendieck. The manuscript can be read; the
 * literature can only be searched, and never exhausted. So every entry carries
 * what was searched (`literature`) and how far it got (`status`), and none of
 * them may say who was first — almost nothing in the fonds is dated, and the
 * inventory's « [vers 1963-1973] » is an archivist's guess from a verso.
 *
 * `ours` is the field that keeps the edition honest. The modernised reading
 * supplies hypotheses the page leaves implicit and completes steps it skips;
 * where it did, the novelty is partly ours and not the manuscript's, and
 * hiding that would be claiming a novelty for a sentence nobody wrote.
 */
export interface Finding {
  id: string;
  cote: string;
  /** The pages the claim rests on, as the inventory numbers them. */
  pages: string;
  /**
   * `mathematical` claims are about the literature and carry the real risk;
   * `codicological` ones are about this object — leaves bound out of order,
   * two manuscripts interleaved — and can be settled by looking.
   */
  kind: 'mathematical' | 'codicological';
  /** One sentence: what the folder establishes. */
  claim: string;
  /** What in the folder supports it. */
  basis: string;
  /** What the edition supplied rather than the page — null when the page carries it alone. */
  ours: string | null;
  /** Sources actually searched, by name and section. Empty means nobody looked. */
  literature: string[];
  /**
   * `unsearched` nobody looked it up · `candidate` searched, not found ·
   * `matched` found in the literature, kept as a killed candidate ·
   * `refuted` shown false as stated — a counterexample or a contradiction,
   * from the literature or checked in the row — kept as a killed candidate ·
   * `confirmed` a person checked it. Only a person may set the last.
   */
  status: 'unsearched' | 'candidate' | 'matched' | 'refuted' | 'confirmed';
  /** The one check that would decide it. */
  settle: string;
  /**
   * When the claim is proved as stated in Lean (lean/), the file and what the
   * proof found. A proof says the statement holds; it says nothing about the
   * literature, so it never changes `status`. `scope` says how much of the
   * claim the proof covers: `full` — as stated, or more generally; `partial` —
   * in a model, in coordinates, a special case, one half, or with an added
   * hypothesis; `reduced` — reduced to other statements, not proved. The Lean
   * article's Bilan counts the pistes by it (docs/lean/pistes.mjs).
   */
  lean?: { file: string; found: string; scope?: 'full' | 'partial' | 'reduced' };
  /**
   * For an open mathematical row with no Lean proof: whether Lean can reach it
   * today. `reachable` — mathlib has the theory, or mathlib with AxiomMath's
   * Stacks library (docs/review/stacks-findings-sweep-2026-11-16.md); `beyond` — it needs a theory
   * mathlib lacks (`theory` names it); `imprecise` — the page or the reading
   * does not yet fix a statement; `doubtful` — there is a concrete reason to
   * think it false as read; `open-problem` — an open question in the
   * literature. A judgement of the edition's, not a proof of anything.
   */
  reach?: 'reachable' | 'beyond' | 'imprecise' | 'doubtful' | 'open-problem';
  theory?: string;
  /**
   * What his own leaves do with the statement: `proved` — a complete argument;
   * `partial` — a sketch, an argument with gaps, or a special case; `stated` —
   * asserted or asked without an argument (his conjecture or question).
   */
  onPage?: 'proved' | 'partial' | 'stated';
}

/**
 * How two findings connect. Never a claim of influence or priority: a link
 * says that an object, a notation or a question recurs or is carried on.
 */
export type LinkKind = 'continues' | 'uses' | 'generalises' | 'corrects' | 'same-question';

/**
 * What a link rests on. `cross-reference` — a modernised reading names the
 * other folder (`where` gives file and line); `same-object` — the same
 * notation, statement or pages; `date` — dates on the leaves place the two;
 * `edition` — our inference alone (« rapprochement de l'édition »).
 */
export type LinkBasis = 'cross-reference' | 'same-object' | 'date' | 'edition';

/** A typed link between two findings, outside or across threads. Read as « from kind to ». */
export interface FindingLink {
  from: string; // Finding.id
  to: string; // Finding.id
  kind: LinkKind;
  basis: LinkBasis;
  /** One sentence saying what recurs. */
  note: string;
  /** For `cross-reference`: « 74.modern.tex l. 246 ». */
  where?: string;
}

/** One step of a thread: a finding, and how it follows the previous step. */
export interface ThreadStep {
  id: string; // Finding.id
  /** Absent on the first step. */
  from?: { sentence: string; basis: LinkBasis; where?: string };
}

/**
 * A thread: an ordered line of thought across folders. The order is that of
 * the question, not a chronology. Dates are not stored here: the page reads
 * them at render time from the inventory (catalogue.ts), dated-leaves.json and
 * proposed-datings.json, so a corrected dating corrects every thread.
 */
export interface Thread {
  id: string;
  title: string;
  /** One paragraph: what the thread follows. */
  intro: string;
  /** The thread follows physical pieces, not a mathematical question. */
  codicological?: boolean;
  steps: ThreadStep[];
}

/**
 * One item of the plain-language summary above the findings list (#29).
 *
 * It restates rows of `FINDINGS` for a reader who is not a specialist, and
 * never adds a claim they do not make: `rows` names them, and their status is
 * read from them at render time rather than copied here, so the summary cannot
 * go on saying « not looked up » after someone has.
 */
export interface PlainItem {
  id: string;
  cote: string;
  /** The `Finding.id`s this item restates. */
  rows: string[];
  title: string;
  /** What the folder seems to hold, in words a non-specialist can follow. */
  what: string;
  /** What the edition supplied — where a mistake would be ours, not his. */
  ours: string;
  /** The one check that would decide it, shortened. */
  settle: string;
}
