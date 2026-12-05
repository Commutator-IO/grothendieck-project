import { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { relaySourceUrl } from '../lib/batches.ts';
import dataRaw from '../content/page-xml.json';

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
}
export const LINE_DATA = dataRaw as unknown as { built: string; pages: LinePageData[] };

/** The pages of a folder that have line boxes, by archive page. */
export const linePagesOf = (cote: string) => LINE_DATA.pages.filter((p) => p.cote === cote);

export const COLOUR: Record<Box | 'none', string> = {
  ok: '#128557',
  'two-lines': '#c9900c',
  split: '#38539d',
  part: '#7a7a7a',
  none: '#b8322a',
};
export const colourOf = (l: Line) => COLOUR[l.box ?? 'none'];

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
}: {
  page: LinePageData;
  /** CSS pixels the page is drawn at. */
  width: number;
  hover?: number | null;
  onHover?: (n: number | null) => void;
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
        {page.lines.map((l) => (
          <g
            key={l.n}
            onMouseEnter={() => onHover?.(l.n)}
            onMouseLeave={() => onHover?.(null)}
            opacity={hover == null || hover === l.n ? 1 : 0.35}
          >
            <rect x={l.x} y={l.y} width={l.w} height={l.h} fill={hover === l.n ? `${colourOf(l)}22` : 'transparent'} stroke={colourOf(l)} strokeWidth={3} />
            <line x1={l.x} x2={l.x + l.w} y1={l.baseline} y2={l.baseline} stroke={colourOf(l)} strokeWidth={1.5} strokeDasharray="8 6" />
            <text x={l.x - 8} y={l.y + l.h - 4} textAnchor="end" fontSize={22} fill={colourOf(l)}>
              {l.n}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
