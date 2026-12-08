import { useEffect, useMemo, useState } from 'react';
import { Footer, Header } from './components/Frame.tsx';
import { COLOUR, LinePage, useLineData, POINTER_COLOUR, REVIEW_COLOUR, colourOf, type Box } from './components/LinePage.tsx';

/**
 * The line boxes of the PAGE XML test (#260), drawn over Montpellier's page (see LinePage).
 * The boxes come from `npm run page-xml-site`; the aligned text of each line is a separate
 * chunk, imported only when the transcriptions are switched on (RENDER_TRANSCRIPTS, #31).
 */

const SHOW_TEXT = import.meta.env.VITE_RENDER_TRANSCRIPTS !== 'false';

const LEGEND: [Box | 'none', string][] = [
  ['ok', 'one line, one box'],
  ['two-lines', 'two lines in one box'],
  ['split', 'one line cut into two boxes'],
  ['part', 'part of a line'],
  ['none', 'not aligned yet'],
];

const fromHash = () => decodeURIComponent(location.hash.slice(1));

export function PageXmlPage() {
  const [id, setId] = useState(fromHash);
  const [hover, setHover] = useState<number | null>(null);
  const [texts, setTexts] = useState<Record<string, Record<string, string>> | null>(null);
  const data = useLineData();

  useEffect(() => {
    const on = () => setId(fromHash());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    if (SHOW_TEXT) void import('./content/page-xml-text.json').then((m) => setTexts(m.default as Record<string, Record<string, string>>));
  }, []);

  const page = data?.pages.find((p) => p.id === id) ?? data?.pages[0];
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of page?.lines ?? []) c[l.box ?? 'none'] = (c[l.box ?? 'none'] ?? 0) + 1;
    return c;
  }, [page]);
  if (!data || !page)
    return (
      <>
        <Header path="/page-xml/" />
        <main className="mx-auto max-w-6xl px-5 py-12 text-[14px] text-ink-500">Loading the line boxes…</main>
        <Footer />
      </>
    );
  const text = texts?.[page.id];
  const reviewed = page.lines.filter((l) => l.review).length;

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
            Boxes framed in violet hold an open question of the reading review (docs/review); dashed frames point to
            a Lean statement of GrothendieckArchivesProofs (green) or to the literature (brown). Both are placed by eye
            on the page by a model (#264). Machine work, checked by no reader; the report is in{' '}
            <a className="underline" href="https://github.com/Commutator-IO/grothendieck-project/blob/main/docs/review/page-xml-test-2026-12-05.md">
              docs/review
            </a>
            .
          </p>
        </header>

        <nav className="mt-8 flex flex-wrap gap-2" aria-label="Pages">
          {data.pages.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className={`rounded border px-3 py-1 text-[13px] ${p.id === page.id ? 'border-ink-800 bg-ink-800 text-white' : 'border-ink-200 text-ink-700 hover:border-ink-400'}`}
            >
              {p.cote}, p. {p.page}
              {p.aligned ? '' : ' · boxes only'}
              {p.lines.some((l) => l.review) ? ' · to review' : ''}
              {p.pointers ? ' · pointers' : ''}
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
          {reviewed > 0 && (
            <li className="flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-sm border-2" style={{ borderColor: REVIEW_COLOUR }} />
              open review question ({reviewed})
            </li>
          )}
        </ul>

        <div className="mt-6 grid gap-6 lg:grid-cols-[720px_1fr]">
          <div className="w-full max-w-[720px] self-start">
            <LinePage page={page} width={720} hover={hover} onHover={setHover} />
          </div>

          <div>
          {page.pointers && (
            <ul className="mb-4 space-y-1 text-[13px]">
              {page.pointers.map((q, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="mt-1 inline-block h-3 w-3 shrink-0 rounded-sm border-2 border-dashed"
                    style={{ borderColor: POINTER_COLOUR[q.kind] }}
                  />
                  <a className="underline" href={q.href} target="_blank" rel="noreferrer">
                    {q.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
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
                  {l.review && (
                    <span className="block font-medium" style={{ color: REVIEW_COLOUR }}>
                      To review: {l.review.join('; ')}
                    </span>
                  )}
                  {text?.[l.n] && <span className="block text-ink-800">{text[l.n]}</span>}
                </span>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
