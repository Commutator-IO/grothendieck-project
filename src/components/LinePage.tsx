import { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { relaySourceUrl } from '../lib/batches.ts';

/**
 * One page of Montpellier's PDF with the line boxes of the PAGE XML test (#260) over it.
 *
 * pdf.js renders the page from the folder's PDF, fetched by ranges through the relay
 * (Montpellier sends no CORS header), so nothing of the facsimile is stored or served by
 * the site. Shared by /page-xml/ and the facsimile pane's « Line boxes » view.
 */

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export type Box = 'ok' | 'two-lines' | 'split' | 'part';
export interface Line {
  n: number;
  x: number;
  y: number;
  w: number;
  h: number;
  baseline: number;
  kind?: string;
  box?: Box;
  merge?: boolean;
  partial?: boolean;
  /** The open review questions (P0 and P1 checks of docs/review) this box holds, by item id. */
  review?: string[];
}
export interface LinePageData {
  id: string;
  cote: string;
  pdfPage: number;
  page: number;
  width: number;
  height: number;
  aligned: boolean;
  lines: Line[];
  /** Frames around groups of boxes, pointing elsewhere (a Lean statement, the literature). */
  pointers?: Pointer[];
}
export interface Pointer {
  kind: 'lean' | 'literature';
  label: string;
  href: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
export const POINTER_COLOUR: Record<Pointer['kind'], string> = { lean: '#0b7a75', literature: '#a8551b' };
export interface LineData {
  built: string;
  pages: LinePageData[];
}

/**
 * The boxes of every page, about 800 kB: a chunk of its own, fetched the first time a view
 * needs it (the facsimile pane, the review card, /page-xml/), never with the site's entry.
 */
let loaded: LineData | null = null;
let loading: Promise<LineData> | null = null;
export const loadLineData = () =>
  (loading ??= import('../content/page-xml.json').then((m) => (loaded = m.default as unknown as LineData)));

/** The boxes, or null while their chunk is on its way. */
export function useLineData(): LineData | null {
  const [data, setData] = useState(loaded);
  useEffect(() => {
    if (!data) void loadLineData().then(setData);
  }, [data]);
  return data;
}

/** The page and boxes where a review question sits, if it has been placed. */
export const reviewPageOf = (data: LineData | null, id: string) =>
  data?.pages.find((p) => p.lines.some((l) => l.review?.includes(id)));

/** The pages of a folder that have line boxes, by archive page. */
export const linePagesOf = (data: LineData | null, cote: string) => (data ? data.pages.filter((p) => p.cote === cote) : []);

export const COLOUR: Record<Box | 'none', string> = {
  ok: '#128557',
  'two-lines': '#c9900c',
  split: '#38539d',
  part: '#7a7a7a',
  none: '#b8322a',
};
export const colourOf = (l: Line) => COLOUR[l.box ?? 'none'];
/** The frame drawn around a box that holds an open review question. */
export const REVIEW_COLOUR = '#8a2be2';

// One document per folder, shared by every page drawn from it.
const docs = new Map<string, ReturnType<typeof pdfjs.getDocument>>();
const docOf = (cote: string) => {
  let t = docs.get(cote);
  if (!t) {
    t = pdfjs.getDocument({ url: relaySourceUrl(cote), disableAutoFetch: true, disableStream: true });
    docs.set(cote, t);
  }
  return t;
};

export function LinePage({
  page,
  width,
  hover,
  onHover,
  focus,
  focusBox,
}: {
  page: LinePageData;
  /** CSS pixels the page is drawn at. */
  width: number;
  hover?: number | null;
  onHover?: (n: number | null) => void;
  /** A review question: only its place is drawn, one violet frame around its boxes; no line boxes. */
  focus?: string;
  /** The question's place as fractions of the page, drawn instead of a frame around its boxes. */
  focusBox?: [number, number, number, number];
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    let cancelled = false;
    let render: { cancel: () => void } | null = null;
    setState('loading');
    (async () => {
      try {
        const doc = await docOf(page.cote).promise;
        const p = await doc.getPage(page.pdfPage);
        const base = p.getViewport({ scale: 1 });
        const viewport = p.getViewport({ scale: (width / base.width) * (window.devicePixelRatio || 1) });
        const c = canvas.current;
        if (!c || cancelled) return;
        c.width = viewport.width;
        c.height = viewport.height;
        const task = p.render({ canvas: c, viewport });
        render = task;
        await task.promise;
        if (!cancelled) setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    })();
    return () => {
      cancelled = true;
      render?.cancel();
    };
  }, [page.cote, page.pdfPage, width]);

  return (
    <div className="relative w-full border border-ink-200 bg-white" style={{ aspectRatio: `${page.width} / ${page.height}` }}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-label={`Folder ${page.cote}, page ${page.page}, from Montpellier`} />
      {state !== 'ready' && (
        <p className="absolute inset-x-0 top-1/3 text-center text-[13px] text-ink-500">
          {state === 'loading' ? 'Fetching the page from Montpellier…' : 'Montpellier is not answering; the boxes are drawn on a blank page.'}
        </p>
      )}
      <svg viewBox={`0 0 ${page.width} ${page.height}`} className="absolute inset-0 h-full w-full">
        {focus && focusBox && (
          <rect
            x={focusBox[0] * page.width}
            y={focusBox[1] * page.height}
            width={(focusBox[2] - focusBox[0]) * page.width}
            height={(focusBox[3] - focusBox[1]) * page.height}
            rx={10}
            fill="none"
            stroke={REVIEW_COLOUR}
            strokeWidth={7}
          />
        )}
        {focus && !focusBox && <FocusFrame lines={page.lines.filter((l) => l.review?.includes(focus))} />}
        {!focus &&
          page.lines.map((l) => (
          <g
            key={l.n}
            onMouseEnter={() => onHover?.(l.n)}
            onMouseLeave={() => onHover?.(null)}
            opacity={hover == null || hover === l.n ? 1 : 0.35}
          >
            <rect x={l.x} y={l.y} width={l.w} height={l.h} fill={hover === l.n ? `${colourOf(l)}22` : 'transparent'} stroke={colourOf(l)} strokeWidth={3} />
            {l.review && (
              <rect x={l.x - 10} y={l.y - 10} width={l.w + 20} height={l.h + 20} rx={8} fill="none" stroke={REVIEW_COLOUR} strokeWidth={7}>
                <title>{`To review: ${l.review.join('; ')}`}</title>
              </rect>
            )}
            <line x1={l.x} x2={l.x + l.w} y1={l.baseline} y2={l.baseline} stroke={colourOf(l)} strokeWidth={1.5} strokeDasharray="8 6" />
            <text x={l.x - 8} y={l.y + l.h - 4} textAnchor="end" fontSize={22} fill={colourOf(l)}>
              {l.n}
            </text>
          </g>
        ))}
        {!focus &&
          page.pointers?.map((q, i) => (
            <a key={i} href={q.href} target="_blank" rel="noreferrer">
              <rect
                x={q.x - 22 - 6 * i}
                y={q.y - 16}
                width={q.w + 44 + 12 * i}
                height={q.h + 32}
                rx={12}
                fill="none"
                pointerEvents="stroke"
                stroke={POINTER_COLOUR[q.kind]}
                strokeWidth={5}
                strokeDasharray={q.kind === 'lean' ? '22 10' : '6 8'}
              >
                <title>{q.label}</title>
              </rect>
            </a>
          ))}
      </svg>
    </div>
  );
}

/** The place of a review question: one violet frame around the union of its boxes. */
function FocusFrame({ lines }: { lines: Line[] }) {
  if (!lines.length) return null;
  const x = Math.min(...lines.map((l) => l.x));
  const y = Math.min(...lines.map((l) => l.y));
  const w = Math.max(...lines.map((l) => l.x + l.w)) - x;
  const h = Math.max(...lines.map((l) => l.y + l.h)) - y;
  return <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={10} fill="none" stroke={REVIEW_COLOUR} strokeWidth={7} />;
}
