import { useEffect, useMemo, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Footer, Header } from './components/Frame.tsx';
import { relaySourceUrl } from './lib/batches.ts';
import dataRaw from './content/page-xml.json';

/**
 * The line boxes of the PAGE XML test (#260), drawn over Montpellier's page.
 *
 * The page is not an image of ours: pdf.js renders it from the folder's PDF, fetched by
 * ranges through the relay (Montpellier sends no CORS header), so nothing of the
 * facsimile is stored or served by the site. The boxes and baselines come from
 * `npm run page-xml-site`; the aligned text of each line is a separate chunk, imported
 * only when the transcriptions are switched on (RENDER_TRANSCRIPTS, #31).
 */

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

type Box = 'ok' | 'two-lines' | 'split' | 'part';
interface Line {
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
interface Page {
  id: string;
  cote: string;
  pdfPage: number;
  page: number;
  width: number;
  height: number;
  aligned: boolean;
  lines: Line[];
}
const DATA = dataRaw as unknown as { built: string; pages: Page[] };
const SHOW_TEXT = import.meta.env.VITE_RENDER_TRANSCRIPTS !== 'false';

const COLOUR: Record<Box | 'none', string> = {
  ok: '#128557',
  'two-lines': '#c9900c',
  split: '#38539d',
  part: '#7a7a7a',
  none: '#b8322a',
};
const LEGEND: [Box | 'none', string][] = [
  ['ok', 'one line, one box'],
  ['two-lines', 'two lines in one box'],
  ['split', 'one line cut into two boxes'],
  ['part', 'part of a line'],
  ['none', 'not aligned yet'],
];
const colourOf = (l: Line) => COLOUR[l.box ?? 'none'];

function usePdfPage(cote: string, pdfPage: number, canvas: React.RefObject<HTMLCanvasElement | null>, width: number) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    let cancelled = false;
    setState('loading');
    const task = pdfjs.getDocument({ url: relaySourceUrl(cote), disableAutoFetch: true, disableStream: true });
    (async () => {
      try {
        const doc = await task.promise;
        const page = await doc.getPage(pdfPage);
        const base = page.getViewport({ scale: 1 });
        const ratio = window.devicePixelRatio || 1;
        const viewport = page.getViewport({ scale: (width / base.width) * ratio });
        const c = canvas.current;
        if (!c || cancelled) return;
        c.width = viewport.width;
        c.height = viewport.height;
        await page.render({ canvas: c, viewport }).promise;
        if (!cancelled) setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    })();
    return () => {
      cancelled = true;
      void task.destroy();
    };
  }, [cote, pdfPage, canvas, width]);
  return state;
}

function fromHash(): string {
  const h = decodeURIComponent(location.hash.slice(1));
  return DATA.pages.some((p) => p.id === h) ? h : (DATA.pages[0]?.id ?? '');
}

export function PageXmlPage() {
  const [id, setId] = useState(fromHash);
  const [hover, setHover] = useState<number | null>(null);
  const [texts, setTexts] = useState<Record<string, Record<string, string>> | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const page = DATA.pages.find((p) => p.id === id) ?? DATA.pages[0];
  const WIDTH = 720;
  const state = usePdfPage(page.cote, page.pdfPage, canvas, WIDTH);

  useEffect(() => {
    const on = () => setId(fromHash());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    if (SHOW_TEXT) void import('./content/page-xml-text.json').then((m) => setTexts(m.default as Record<string, Record<string, string>>));
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of page.lines) c[l.box ?? 'none'] = (c[l.box ?? 'none'] ?? 0) + 1;
    return c;
  }, [page]);
  const text = texts?.[page.id];

  return (
    <>
      <Header path="/page-xml/" />
      <main className="mx-auto max-w-6xl px-5 py-12">
        <header className="max-w-[44em]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Lines</p>
          <h1 className="titre mt-2 text-[30px] leading-tight text-ink-900">Line boxes on the page</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
            A test of line-level ground truth in PAGE XML (
            <a className="underline" href="https://github.com/Commutator-IO/grothendieck-project/issues/260">#260</a>): the lines found
            by projection profiles, with ImageMagick only, drawn over Montpellier&rsquo;s page. Each box is coloured by
            how it fared once the transcription was aligned to it. The page itself is drawn live from Montpellier&rsquo;s PDF.
            Machine work, checked by no reader; the report is in{' '}
            <a className="underline" href="https://github.com/Commutator-IO/grothendieck-project/blob/main/docs/review/page-xml-test-2026-12-05.md">
              docs/review
            </a>
            .
          </p>
        </header>

        <nav className="mt-8 flex flex-wrap gap-2" aria-label="Pages">
          {DATA.pages.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className={`rounded border px-3 py-1 text-[13px] ${p.id === page.id ? 'border-ink-800 bg-ink-800 text-white' : 'border-ink-200 text-ink-700 hover:border-ink-400'}`}
            >
              {p.cote}, p. {p.page}
              {p.aligned ? '' : ' · boxes only'}
            </a>
          ))}
        </nav>

        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-ink-600">
          {LEGEND.filter(([k]) => counts[k]).map(([k, label]) => (
            <li key={k} className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-sm border-2" style={{ borderColor: COLOUR[k] }} />
              {label} ({counts[k]})
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-6 lg:grid-cols-[720px_1fr]">
          <div className="relative w-full max-w-[720px] self-start border border-ink-200 bg-white" style={{ aspectRatio: `${page.width} / ${page.height}` }}>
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
                  onMouseEnter={() => setHover(l.n)}
                  onMouseLeave={() => setHover(null)}
                  opacity={hover === null || hover === l.n ? 1 : 0.35}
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

          <ol className="space-y-1 text-[13px]">
            {page.lines.map((l) => (
              <li
                key={l.n}
                onMouseEnter={() => setHover(l.n)}
                onMouseLeave={() => setHover(null)}
                className={`flex gap-2 rounded px-2 py-1 ${hover === l.n ? 'bg-ink-50' : ''}`}
              >
                <span className="w-6 shrink-0 text-right font-mono" style={{ color: colourOf(l) }}>
                  {l.n}
                </span>
                <span className="min-w-0">
                  <span className="text-ink-500">
                    {l.kind ?? 'unaligned'}
                    {l.merge ? ' · joined to the line above' : ''}
                    {l.partial ? ' · struck words left out' : ''}
                  </span>
                  {text?.[l.n] && <span className="block text-ink-800">{text[l.n]}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
    </>
  );
}
