import { useCallback, useEffect, useRef, useState } from 'react';
import { focusRect, LinePage, linePagesOf, useLineData } from './LinePage.tsx';
import {
  batchCount,
  batchRange,
  facsimileUrl,
  pdfIndexOf,
  sourceUrl,
  type RelayState,
} from '../lib/batches.ts';
import { REPO } from '../lib/report.ts';

/**
 * The facsimile, opened in a pane to the right of the transcript.
 *
 * This is the gesture of anyone transcribing: the page on one side, what one
 * makes of it on the other. Doing it inside the page avoids the round trip
 * between tabs, which costs the reading position every time.
 *
 * Three constraints dictated the shape, and two of them are not choices:
 *
 * — **The PDF cannot come from Montpellier.** Two independent blockers, both
 *   measured rather than assumed. The server sends
 *   `X-Frame-Options: SAMEORIGIN`, so it refuses to be framed by any other
 *   origin at all — a probe iframe never gets a document, and that would hold
 *   even if everything else were in order. On top of that its certificate
 *   expired on 10 December 2025, so the load fails TLS verification, and the
 *   interstitial that would let one proceed does not render inside a frame.
 *   The pane therefore reads the local mirror, and offers the original link
 *   beside it — in a new tab, where the reader can decide for themselves.
 * — **The originals run to 270 MB.** One never opens a whole folder: one opens
 *   a twenty-page batch, a few megabytes, which is also the unit of
 *   transcription. What the pane shows is exactly the file handed to the
 *   transcriber.
 * — **Mobile PDF viewers cannot render a frame.** The pane is therefore for
 *   wide screens, and the direct link stays offered everywhere, here included.
 */

const WIDTH_KEY = 'grothendieck.facsimile.width';
const LINES_KEY = 'grothendieck.facsimile.lines';
const MIN_WIDTH = 380;
const DEFAULT_WIDTH = 640;
const MAX_SHARE = 0.72;

export interface OpenBatch {
  cote: string;
  title: string;
  date: string;
  /** Batch number within the folder, from 1. */
  batch: number;
  /** Pages in the folder, as the inventory counts them. */
  pages: number;
  /** The archive page to show, when the transcript says which one is being read. */
  page?: number;
  /**
   * A review question (its id in the queue). When it has been placed on the line boxes
   * (exports/page-xml/review.json), the pane draws only its violet frame over the page.
   */
  focus?: string;
  /**
   * Where the question stands on its page (src/content/review-boxes.json), as fractions
   * [x0, y0, x1, y1] of the PDF page: drawn alone, as the violet frame, when the line
   * boxes do not place it.
   */
  focusBox?: [number, number, number, number];
  /**
   * Whether the reading open on the left covers the whole folder.
   *
   * The modernised reading does: one file for every page of the shelfmark. Its
   * `\pagerange{}` markers therefore run past the end of the batch whose number
   * is in `batch`, and clamping them to that batch pinned the facsimile at
   * page 20 while pages 21-54 were being read — the two panes showing different
   * parts of the folder, which is the one thing they may not do.
   */
  wholeFolder?: boolean;
  /** Whether the relay is up yet — the frame waits rather than racing it. */
  relay: RelayState;
  /** The batches of this folder we transcribed, for the batch bar to list. */
  transcribed?: number[];
  /**
   * A file that is not Montpellier's — one of Quillen's notebooks at the Clay.
   *
   * The pane is the same reading room, so the same component: width, handle,
   * batch bar, page anchor. What differs is where the file comes from, how
   * its pages are counted (no cover sheet in front), and whose it is, which the
   * header, the source link and the credit line all say. Absent, everything is
   * as it always was for the fonds.
   */
  source?: {
    /**
     * The PDF to frame, served by its owner. Empty when there is nothing the
     * pane may embed: it then says so and offers `original` in a tab.
     */
    file: string;
    /**
     * The pages as images rather than a PDF — the Fonds Grothendieck–Illusie's
     * jpg views, loaded from the IHÉS server — one address per page, page N at
     * index N-1. When present, the pane shows the batch's pages as a column of
     * images, scrolled to the page being read, in place of the frame.
     */
    images?: string[];
    /** Said in the pane when `file` is empty, under « Not shown here ». */
    why?: string;
    /** Where a reader opens it in a tab of its own. */
    original: string;
    /** The header's first line, in place of « Cote n° … ». */
    heading: string;
    /** The line under the frame, saying whose facsimile this is. */
    credit: string;
    /** Pages in the file before the first page counted (Montpellier's cover sheet is one). */
    pageOffset: number;
  };
}

function clamp(w: number): number {
  return Math.min(Math.max(w, MIN_WIDTH), window.innerWidth * MAX_SHARE);
}

/**
 * The page anchor.
 *
 * `#page=N` is understood by the built-in PDF viewers of Chrome, Edge and
 * Firefox. Safari ignores it and opens at the first page: an acceptable
 * degradation, not a reason to do without.
 *
 * N counts in the file, which is the whole folder — so it is the archive page
 * plus one, for the cover sheet Montpellier prefixes. With no page named yet,
 * the anchor is the first page of the batch, which is where a reader starting
 * a batch wants to be.
 */
function address(b: OpenBatch): string {
  // Images or nothing to embed: no frame, so no address.
  if (b.source && (b.source.images || !b.source.file)) return '';
  const url = b.source ? b.source.file : facsimileUrl(b.cote);
  // Pages not counted: no batch to open on, the file from its first page.
  if (b.source && b.pages <= 0) return url;
  // The window a page marker may name: the batch normally, the whole folder
  // when the reading open on the left is itself folder-wide. The file behind
  // this frame is the folder either way, so widening the clamp is all it takes.
  const { first, last } = b.wholeFolder
    ? { first: 1, last: b.pages }
    : batchRange(b.batch, b.pages);
  const page = b.page ? Math.min(Math.max(b.page, first), last) : first;
  return `${url}#page=${b.source ? page + b.source.pageOffset : pdfIndexOf(page)}`;
}

/**
 * The iframe's target, held back until the reader stops moving.
 *
 * `onPage` fires on every `\page{}`/`\pagerange{}` marker the transcript
 * scrolls past, and the frame below remounts on every distinct target —
 * necessary, since changing only `#page=` does not make an already-loaded
 * frame navigate. But a fast scroll crosses several markers a second, and
 * each remount is a fresh request to the relay; the ones the scroll outruns
 * are aborted mid-flight rather than never sent; measured on a batch of
 * fourteen sections, one screen's worth of scrolling fired nine of them. This
 * turns "one request per marker passed" into "one request once scrolling
 * stops" — the marker text and page count above still update immediately,
 * only the frame itself waits.
 */
function useSettledAddress(open: OpenBatch, delay = 350): string {
  const target = address(open);
  const [settled, setSettled] = useState(target);
  useEffect(() => {
    const t = setTimeout(() => setSettled(target), delay);
    return () => clearTimeout(t);
  }, [target, delay]);
  return settled;
}

export function FacsimilePane({
  open,
  onClose,
  onBatch,
}: {
  open: OpenBatch;
  onClose: () => void;
  onBatch: (batch: number) => void;
}) {
  const src = useSettledAddress(open);
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  // Two representations of one value, on purpose: state drives the render, the
  // ref lets the event handlers read the current width without being
  // re-created — and without computing inside a state updater, which React
  // runs twice under StrictMode.
  const widthRef = useRef(DEFAULT_WIDTH);
  const dragging = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const set = useCallback((w: number) => {
    widthRef.current = w;
    setWidth(w);
  }, []);

  const persist = useCallback(() => {
    try {
      localStorage.setItem(WIDTH_KEY, String(Math.round(widthRef.current)));
    } catch {
      // Private browsing: nothing to remember, the pane still works.
    }
  }, []);

  useEffect(() => {
    try {
      const stored = Number(localStorage.getItem(WIDTH_KEY));
      if (stored >= MIN_WIDTH) set(stored);
    } catch {
      // Default width: enough to read a scanned A4 page.
    }
  }, [set]);

  /**
   * The width ceiling lives in CSS, not in JavaScript.
   *
   * `min(Npx, 72vw)` lets the browser re-evaluate on every viewport change —
   * zoom, a toolbar folding away, a window resized by the system — with no
   * listener and no React render, and without overwriting the width the reader
   * chose just because they shrank the window once.
   */
  const widthCss = `min(${Math.round(width)}px, ${Math.round(MAX_SHARE * 100)}vw)`;

  useEffect(() => {
    document.documentElement.style.setProperty('--pane', widthCss);
    return () => {
      document.documentElement.style.removeProperty('--pane');
    };
  }, [widthCss]);

  const count = Math.max(1, batchCount(open.pages));
  const { first, last } = batchRange(open.batch, Math.max(open.pages, 1));

  // The line boxes of #260, for the pages of this batch that have them: a view in place of the frame.
  const lineData = useLineData();
  const batchLinePages = open.source ? [] : linePagesOf(lineData, open.cote).filter((p) => p.page >= first && p.page <= last);
  const [lines, setLines] = useState(() => {
    try {
      return localStorage.getItem(LINES_KEY) === '1';
    } catch {
      return false;
    }
  });
  const toggleLines = () => {
    setLines((v) => {
      try {
        localStorage.setItem(LINES_KEY, v ? '0' : '1');
      } catch {
        // Not remembered; the toggle still works.
      }
      return !v;
    });
  };
  // A placed review question shows its frame by default; the button hides it. A frame set by hand
  // around the words (review-boxes.json) wins over the boxes of whole lines.
  const placedOn = open.focus && !open.focusBox ? batchLinePages.find((p) => p.lines.some((l) => l.review?.includes(open.focus!))) : undefined;
  const boxed = !placedOn && !open.source && !!open.focus && !!open.focusBox && !!open.page;
  const focused = !!placedOn || boxed;
  // For a review question, only its own page and its one frame: never the line boxes of the batch.
  const linePages = !open.focus
    ? batchLinePages
    : placedOn
      ? [placedOn]
      : boxed
        ? [batchLinePages.find((p) => p.page === open.page) ?? blankLinePage(open.cote, open.page!)]
        : [];
  const [hideFocus, setHideFocus] = useState(false);
  const [zoomed, setZoomed] = useState(true);
  const on = focused ? !hideFocus : lines;
  const showLines = on && linePages.length > 0 && open.relay === 'ready';

  // Escape closes; the arrows step through batches. Those are the two gestures
  // one makes without thinking when working through a 695-page folder.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Arrows are not hijacked while focus is inside the PDF frame or a
      // field: the viewer uses them to scroll.
      const tag = document.activeElement?.tagName;
      if (tag === 'IFRAME' || tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft' && open.batch > 1) onBatch(open.batch - 1);
      if (e.key === 'ArrowRight' && open.batch < count) onBatch(open.batch + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onBatch, open.batch, count]);

  /**
   * Dragging the handle, in pointer events.
   *
   * This gesture has an adversary: the PDF frame. A document in an iframe
   * receives the mouse events passing over it and does not hand them back.
   * With plain `mousemove` / `mouseup` on the window, the handle comes loose
   * as soon as the cursor enters the PDF — and, worse, the release is never
   * seen, so the pane keeps following the mouse after the button is up.
   *
   * Three protections, because none suffices alone: pointer capture, which
   * redirects everything to the handle; `pointer-events: none` on the frame
   * during the gesture, making it transparent even without capture; and
   * listeners on `window`, the only place that sees every event, captured or
   * not.
   */
  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragging.current = true;
    setIsDragging(true);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Pointer already released: the veil and the window listeners suffice.
    }
  };

  const endDrag = useCallback(() => {
    if (!dragging.current) return;
    dragging.current = false;
    setIsDragging(false);
    document.body.style.userSelect = '';
    document.body.style.cursor = '';
    persist();
  }, [persist]);

  useEffect(() => {
    if (!isDragging) return;
    const follow = (e: PointerEvent) => {
      if (!dragging.current) return;
      // A button released outside the window does not always produce a
      // `pointerup`: the first move with no button down stands in for it.
      if (e.buttons === 0) {
        endDrag();
        return;
      }
      set(clamp(window.innerWidth - e.clientX));
    };
    window.addEventListener('pointermove', follow);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    return () => {
      window.removeEventListener('pointermove', follow);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, [isDragging, set, endDrag]);

  // If the pane closes mid-drag, the page would stay unselectable and the
  // cursor stuck as a double arrow.
  useEffect(
    () => () => {
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    },
    [],
  );

  const onHandleKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 64 : 16;
    if (e.key === 'ArrowLeft') set(clamp(widthRef.current + step));
    else if (e.key === 'ArrowRight') set(clamp(widthRef.current - step));
    else if (e.key === 'Home') set(clamp(DEFAULT_WIDTH));
    else return;
    e.preventDefault();
    persist();
  };

  return (
    <aside
      className="fixed right-0 top-0 z-50 hidden h-dvh flex-col border-l border-ink-200 bg-white shadow-[-8px_0_24px_-16px_rgb(19_18_16/.35)] lg:flex"
      style={{ width: widthCss }}
      aria-label={open.source ? `Facsimile: ${open.title}` : `Facsimile of folder ${open.cote}, pages ${first} to ${last}`}
    >
      <div
        role="separator"
        tabIndex={0}
        aria-orientation="vertical"
        aria-label="Facsimile pane width"
        // The announced value is the one actually rendered, not the one
        // stored: on a narrow window the CSS ceiling wins.
        aria-valuenow={Math.round(Math.min(width, window.innerWidth * MAX_SHARE))}
        aria-valuemin={MIN_WIDTH}
        aria-valuemax={Math.round(window.innerWidth * MAX_SHARE)}
        onPointerDown={startDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onHandleKey}
        className={`absolute left-0 top-0 h-full w-2 cursor-col-resize touch-none transition focus-visible:bg-brand-400 focus-visible:outline-none ${
          isDragging ? 'bg-brand-400' : 'bg-transparent hover:bg-brand-200'
        }`}
      />

      <header className="flex shrink-0 items-start gap-3 border-b border-ink-200 px-4 py-2.5 pl-5">
        <div className="min-w-0 flex-1">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-400">
            {open.source ? open.source.heading : `Cote n° ${open.cote} · ${open.date || 's.d.'}`}
          </p>
          <p className="truncate text-[13px] font-medium text-ink-800" title={open.title}>
            {open.title}
          </p>
        </div>
        {focused && on && (
          <button
            type="button"
            onClick={() => setZoomed((v) => !v)}
            aria-pressed={zoomed}
            title="Agrandir l’endroit de la question, ou voir la page entière"
            className={`mt-0.5 shrink-0 rounded-lg border px-2.5 py-1 text-[12px] font-medium transition ${
              zoomed ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-ink-200 text-ink-600 hover:border-brand-500 hover:text-brand-700'
            }`}
          >
            Zoom
          </button>
        )}
        {linePages.length > 0 && (
          <button
            type="button"
            onClick={focused ? () => setHideFocus((v) => !v) : toggleLines}
            aria-pressed={on}
            title={focused ? 'The place of the question, framed in violet (placed by eye, unchecked)' : 'Line boxes found by projection profiles (#260), drawn over the page'}
            className={`mt-0.5 shrink-0 rounded-lg border px-2.5 py-1 text-[12px] font-medium transition ${
              on ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-ink-200 text-ink-600 hover:border-brand-500 hover:text-brand-700'
            }`}
          >
            {focused ? 'Place' : 'Line boxes'}
          </button>
        )}
        <a
          href={open.source ? open.source.original : sourceUrl(open.cote)}
          target="_blank"
          rel="noopener noreferrer"
          title={
            open.source
              ? 'The file, served by its owner'
              : 'The whole folder, served by Montpellier (expired certificate: the browser will warn)'
          }
          className="mt-0.5 shrink-0 rounded-lg border border-ink-200 px-2.5 py-1 text-[12px] font-medium text-ink-600 transition hover:border-brand-500 hover:text-brand-700"
        >
          Source ↗
          <span className="sr-only">{open.source ? ' (new tab)' : ' (new tab, at the University of Montpellier)'}</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          className="mt-0.5 shrink-0 rounded-lg border border-ink-200 px-2.5 py-1 text-[12px] font-medium text-ink-600 transition hover:border-alerte-500 hover:text-alerte-700"
        >
          Close
        </button>
      </header>

      {/* A notebook whose page count is not known yet has no batches to step
          through: the viewer's own controls turn its pages. */}
      {open.pages > 0 && (
      <BatchBar
        batch={open.batch}
        count={count}
        first={first}
        last={last}
        pages={open.pages}
        page={open.page}
        transcribed={open.transcribed}
        onBatch={onBatch}
      />
      )}

      {/* The frame is mounted only once the relay has answered with a PDF.
          Pointed at a relay still starting up, it would frame the host's own
          start-up page — a stranger's loading screen inside the reading
          workspace, which is worse than saying plainly that we are waiting. */}
      {showLines ? (
        <PaneLines pages={linePages} page={open.page} focus={focused ? open.focus : undefined} focusBox={boxed ? open.focusBox : undefined} zoomed={zoomed} width={Math.min(width, window.innerWidth * MAX_SHARE) - 40} />
      ) : open.source?.images ? (
        <PageImages
          images={open.source.images}
          first={first}
          last={last}
          page={open.page}
          title={open.title}
        />
      ) : open.source && !open.source.file ? (
        <NotEmbedded href={open.source.original} why={open.source.why} />
      ) : open.relay === 'ready' ? (
        <iframe
          // The key forces a remount when the address changes — changing only
          // the `#page=` fragment does not make an already-loaded frame
          // navigate, so the pane would stay on the previous page. `src` is
          // the settled address, not the live one: see useSettledAddress for
          // why remounting on every marker a scroll passes is not cheap.
          key={src}
          src={src}
          title={open.source ? open.title : `Folder ${open.cote}, pages ${first} to ${last}`}
          className={`min-h-0 flex-1 border-0 bg-ink-100 ${isDragging ? 'pointer-events-none' : ''}`}
        />
      ) : open.relay === 'waking' ? (
        <Waking cote={open.cote} />
      ) : (
        <NoProxy cote={open.cote} />
      )}

      <p className="shrink-0 border-t border-ink-100 bg-ink-50 px-5 py-2 text-[11.5px] leading-relaxed text-ink-500">
        {open.source
          ? open.source.credit
          : 'Facsimile from the Grothendieck fonds, University of Montpellier. Scanned versos are often unrelated to the notes and may appear upside down.'}
      </p>
    </aside>
  );
}

/**
 * A batch as page images, for a holder that serves views rather than a PDF.
 *
 * The images are loaded from the holder's own server, lazily, and nothing is
 * copied. The column follows the reading: when the transcript reports a page,
 * that page's image is scrolled to the top of the pane — the same promise the
 * PDF frame keeps with `#page=`.
 */
function PageImages({
  images,
  first,
  last,
  page,
  title,
}: {
  images: string[];
  first: number;
  last: number;
  page?: number;
  title: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const pages: number[] = [];
  for (let p = first; p <= Math.min(last, images.length); p++) pages.push(p);
  useEffect(() => {
    const b = box.current;
    if (!b) return;
    // The images above the page arrive one by one and push it down, so the
    // column is aligned again as each loads — until the reader scrolls it.
    let moved = false;
    const stop = () => {
      moved = true;
    };
    const align = () => {
      const el = b.querySelector<HTMLElement>(`[data-view="${page ?? first}"]`);
      if (el && !moved) b.scrollTo({ top: el.offsetTop - 8, behavior: 'instant' });
    };
    align();
    b.addEventListener('load', align, true);
    b.addEventListener('wheel', stop, { passive: true });
    b.addEventListener('touchmove', stop, { passive: true });
    return () => {
      b.removeEventListener('load', align, true);
      b.removeEventListener('wheel', stop);
      b.removeEventListener('touchmove', stop);
    };
  }, [page, first]);
  return (
    <div ref={box} className="relative min-h-0 flex-1 overflow-auto bg-ink-100 px-3 py-2">
      {pages.length ? (
        pages.map((p) => (
          <figure key={p} data-view={p} className="mb-3">
            <img
              src={images[p - 1]}
              alt={`${title}, page ${p}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="block w-full bg-white shadow-[0_1px_3px_rgb(19_18_16/.15)]"
            />
            <figcaption className="tabular mt-1 text-center text-[11px] text-ink-500">page {p}</figcaption>
          </figure>
        ))
      ) : (
        <p className="px-3 py-6 text-[13px] text-ink-600">No page view in this range.</p>
      )}
    </div>
  );
}

/** Nothing the pane may embed: say why, and offer the holder's file in a tab. */
function NotEmbedded({ href, why }: { href: string; why?: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-start gap-3 overflow-auto bg-ink-100 px-6 py-8">
      <p className="text-[13px] font-semibold text-ink-800">Not shown here.</p>
      {why && <p className="max-w-[34em] text-[13px] leading-relaxed text-ink-600">{why}</p>}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[12.5px] font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 transition hover:text-brand-700"
      >
        Open it at its holder's, in a new tab ↗
      </a>
    </div>
  );
}

/**
 * The twenty-page step, made manoeuvrable.
 *
 * A number field rather than a bare pair of arrows: on a 695-page folder — the
 * second part of the Long March runs to thirty-five batches — resuming at
 * batch 23 must not cost twenty-two clicks.
 */
function BatchBar({
  batch,
  count,
  first,
  last,
  pages,
  page,
  transcribed = [],
  onBatch,
}: {
  batch: number;
  count: number;
  first: number;
  last: number;
  pages: number;
  page?: number;
  transcribed?: number[];
  onBatch: (b: number) => void;
}) {
  // Listed only for a folder transcribed in part: for one transcribed whole
  // the list is every batch and says nothing, for one not transcribed it is empty.
  const partial = transcribed.length > 0 && transcribed.length < count;
  return (
    <div className="shrink-0 border-b border-ink-100 bg-ink-50">
    <div className="flex items-center gap-2 px-4 py-1.5 pl-5">
      <button
        type="button"
        disabled={batch <= 1}
        onClick={() => onBatch(batch - 1)}
        className="rounded-md border border-ink-200 bg-white px-2 py-0.5 text-[12px] text-ink-600 transition enabled:hover:border-brand-500 enabled:hover:text-brand-700 disabled:opacity-35"
        aria-label="Previous batch"
      >
        ←
      </button>
      <label className="flex items-baseline gap-1.5 text-[12px] text-ink-600">
        <span className="font-medium">Batch</span>
        <input
          type="number"
          min={1}
          max={count}
          value={batch}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (v >= 1 && v <= count) onBatch(v);
          }}
          className="tabular w-14 rounded-md border border-ink-200 bg-white px-1.5 py-0.5 text-center text-[12px] text-ink-900"
        />
        <span className="text-ink-400">/ {count}</span>
      </label>
      <button
        type="button"
        disabled={batch >= count}
        onClick={() => onBatch(batch + 1)}
        className="rounded-md border border-ink-200 bg-white px-2 py-0.5 text-[12px] text-ink-600 transition enabled:hover:border-brand-500 enabled:hover:text-brand-700 disabled:opacity-35"
        aria-label="Next batch"
      >
        →
      </button>
      <p className="tabular ml-auto text-[12px] text-ink-500">
        {page ? (
          <>
            page <strong className="font-semibold text-brand-700">{page}</strong>
            <span className="text-ink-400">
              {' '}
              of {first}–{last}
            </span>
          </>
        ) : (
          <>
            pages <strong className="font-semibold text-ink-800">{first}</strong>–
            <strong className="font-semibold text-ink-800">{last}</strong>
            <span className="text-ink-400"> of {pages}</span>
          </>
        )}
      </p>
    </div>
    {partial && (
      <div className="flex flex-wrap items-center gap-1.5 px-5 pb-1.5 text-[11.5px] text-ink-500">
        <span>Transcribed here:</span>
        {transcribed.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => onBatch(b)}
            aria-current={b === batch ? 'true' : undefined}
            className={`tabular rounded-md border px-1.5 py-px transition ${
              b === batch
                ? 'border-brand-500 bg-brand-100 font-semibold text-brand-800'
                : 'border-ink-200 bg-white text-ink-700 hover:border-brand-500 hover:text-brand-700'
            }`}
          >
            {b}
          </button>
        ))}
      </div>
    )}
    </div>
  );
}

/**
 * The relay is not answering.
 *
 * The facsimile is fetched through a relay because the browser will not frame
 * Montpellier directly. When that relay does not answer — never deployed,
 * asleep, or Montpellier itself down — there is nothing useful to put in this
 * pane.
 *
 * Deliberately no "open in a new tab" button here. Reading side by side is the
 * point of the view; a tab that steals the window is not a lesser version of
 * that, it is the thing the view exists to avoid. The provenance link stays in
 * the header, where it belongs, and this panel says what is broken instead of
 * offering a worse way to work.
 */
/**
 * The relay is starting up, and the pane says so in its own words.
 *
 * The wait is real — a free instance spins down when idle and takes the best
 * part of a minute to come back — so the honest thing is to name it and say
 * why, rather than to show a spinner or, worse, whatever page the host serves
 * meanwhile. The reader is given the folder at Montpellier in the meantime:
 * the wait is ours, and it should not be theirs if they are in a hurry.
 */
function Waking({ cote }: { cote: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-start gap-3 overflow-auto bg-ink-100 px-6 py-8">
      <p className="text-[13px] font-semibold text-ink-800">Waking the facsimile relay…</p>
      <p className="max-w-[34em] text-[13px] leading-relaxed text-ink-600">
        The scans are streamed from Montpellier through a small relay, which sleeps when nobody
        is reading and takes up to a minute to start. Once it answers, the scan appears here on
        its own, without a click.
      </p>
      <a
        href={sourceUrl(cote)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[12.5px] font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 transition hover:text-brand-700"
      >
        Folder {cote} at Montpellier, in a new tab ↗
      </a>
    </div>
  );
}

function NoProxy({ cote }: { cote: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col items-start gap-3 overflow-auto bg-ink-100 px-6 py-8">
      <p className="text-[13px] font-semibold text-ink-800">
        The facsimile relay is not answering.
      </p>
      <p className="max-w-[34em] text-[13px] leading-relaxed text-ink-600">
        Folder {cote} is served by Montpellier, which sends{' '}
        <code className="font-mono">X-Frame-Options: SAMEORIGIN</code> and whose certificate
        expired on 10 December 2025. Your browser enforces both against Montpellier's origin, so
        the scan can appear here only by passing through this site's own origin, and the relay that
        does this cannot be reached right now.
      </p>
      <button
        type="button"
        onClick={() => location.reload()}
        className="rounded-lg bg-brand-600 px-3 py-1.5 text-[13px] font-medium text-white transition hover:bg-brand-700"
      >
        Try again
      </button>
      <p className="max-w-[34em] text-[12.5px] leading-relaxed text-ink-500">
        Locally, <code className="font-mono">npm run dev</code> relays it. In production it is a
        small Node service, <code className="font-mono">relay/server.mjs</code>. It has to be
        Node, and the reason is worth reading before you try to fix this.
      </p>
      {/* The panel says what is broken; this says where the fixing is being
          done. Someone who hits this is exactly the person who might solve
          it, and the issue already records both dead ends so they are not
          re-explored. */}
      <a
        href={`${REPO}/issues/1`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 transition hover:text-brand-700"
      >
        Follow or help with this in issue #1 ↗
      </a>
    </div>
  );
}

/** How far a review question's place is enlarged: a word framed alone keeps its line around it. */
const MAX_ZOOM = 3;

/** A page without line boxes, to frame a question on it: A4 at 200 dpi, one cover sheet before the folder. */
const blankLinePage = (cote: string, page: number): ReturnType<typeof linePagesOf>[number] => ({
  id: `${cote}/${page + 1}`,
  cote,
  pdfPage: pdfIndexOf(page),
  page,
  width: 1654,
  height: 2339,
  aligned: false,
  lines: [],
});

/**
 * The batch's pages with their line boxes (#260), in a column scrolled to the page being read.
 * Drawn by pdf.js from Montpellier's PDF through the relay, as on /page-xml/.
 */
function PaneLines({
  pages,
  page,
  focus,
  focusBox,
  zoomed = false,
  width,
}: {
  pages: ReturnType<typeof linePagesOf>;
  page?: number;
  focus?: string;
  focusBox?: [number, number, number, number];
  /** Enlarge the page until the frame of the question fills the pane. */
  zoomed?: boolean;
  width: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const place = focus && zoomed && pages[0] ? focusRect(pages[0], focus, focusBox) : null;
  // The frame takes 88 % of the pane's width, and never more than two thirds of the window's height.
  const scale = place
    ? Math.min(
        MAX_ZOOM,
        Math.max(1, Math.min((0.88 * pages[0].width) / place.w, ((window.innerHeight * 0.66) / place.h) * (pages[0].width / width))),
      )
    : 1;
  const drawn = Math.round(width * scale);
  useEffect(() => {
    // A review question: its one frame, in the middle of the pane.
    const frame = focus ? box.current?.querySelector('svg rect') : null;
    if (box.current && frame) {
      const b = box.current.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      box.current.scrollTop += f.top + f.height / 2 - (b.top + b.height / 2);
      box.current.scrollLeft += f.left + f.width / 2 - (b.left + b.width / 2);
      return;
    }
    if (!page) return;
    box.current?.querySelector(`[data-page="${page}"]`)?.scrollIntoView({ block: 'start' });
  }, [page, focus, drawn]);
  return (
    <div ref={box} className="min-h-0 flex-1 space-y-4 overflow-auto bg-ink-100 px-5 py-4">
      {pages.map((p) => (
        <figure key={p.id} data-page={p.page} style={scale > 1 ? { width: drawn } : undefined}>
          <figcaption className="mb-1 text-[11.5px] text-ink-500">
            p. {p.page}
            {focus ? '' : ` · ${p.lines.length} line boxes${p.aligned ? '' : ', not aligned'}`}
          </figcaption>
          <LinePage page={p} width={drawn} focus={focus} focusBox={focusBox} />
        </figure>
      ))}
    </div>
  );
}
