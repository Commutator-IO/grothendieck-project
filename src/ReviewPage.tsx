import { useCallback, useEffect, useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Footer, Header } from './components/Frame.tsx';
import { BourbakiReview } from './components/BourbakiReview.tsx';
import { FacsimilePane, type OpenBatch } from './components/FacsimilePane.tsx';
import { REVIEW_COLOUR, reviewPageOf, useLineData } from './components/LinePage.tsx';
import { BY_ID } from './content/catalogue.ts';
import QUEUE from './content/review-queue.json';
import REVIEW_ORDER from './content/review-order.json';
import { batchRange, pdfIndexOf, sourceUrl, useFacsimileProxy } from './lib/batches.ts';
import {
  answerIssues,
  answerName,
  answersMarkdown,
  isMaths,
  loadAnswers,
  saveAnswers,
  type Answer,
  type Choice,
  type ReviewItem,
  type ReviewKind,
  type Snippet,
  type Verdict,
} from './lib/review.ts';

/**
 * Whether this build may show transcription text — the same switch as the
 * reading views (#31). The deploy sets it from the repository variable
 * RENDER_TRANSCRIPTS; unset, as in development, it is on.
 *
 * The snippets sit in their own file and are imported only behind this
 * constant, which Vite replaces at build time: with the switch off the import
 * is dead code and the file is not in the bundle at all.
 */
const SHOW_READINGS = import.meta.env.VITE_RENDER_TRANSCRIPTS !== 'false';

// The most important first (priority 0 is the few checks put first, 1 decides what a finding or a statement asserts, 4 is a
// material detail). Ranks 0 and 1 stay in front; the others follow review-order.json, what changes a statement first.
const rankOf = (it: ReviewItem) => it.priority ?? 3;
const PLACE = new Map(REVIEW_ORDER.ids.map((id, i) => [id, i]));
const placeOf = (it: ReviewItem) => (rankOf(it) <= 1 ? -1 : (PLACE.get(it.id) ?? REVIEW_ORDER.ids.length));
const ITEMS = [...(QUEUE.items as ReviewItem[])].sort(
  (a, b) => placeOf(a) - placeOf(b) || rankOf(a) - rankOf(b) || Number(isMaths(a.kind)) - Number(isMaths(b.kind)),
);
const RANK_NAME: Record<number, string> = { 0: 'À voir d’abord', 1: 'Décide d’un énoncé', 2: 'Dans un énoncé cité', 3: 'Prose ou marge', 4: 'Détail matériel' };
const AUDIENCE = { readers: 'Lire la page', maths: 'Pour mathématiciens' } as const;
const EMPTY_ITEM: ReviewItem = {
  id: '',
  section: '',
  kind: 'uncertain',
  cote: '',
  batch: 1,
  page: null,
  prompt: '',
  hint: '',
  choices: [],
  entry: null,
  claim: null,
  details: null,
  context: null,
  link: '',
};
type Filter = ReviewKind | 'all' | keyof typeof AUDIENCE;
const audienceOf = (k: ReviewKind): keyof typeof AUDIENCE => (isMaths(k) ? 'maths' : 'readers');
/** Answered here, with anything but « Skip »: such items leave the list unless « Show answered » is on. */
const isAnswered = (a: Answer | undefined) => !!a && a.verdict !== 'skip';
const ORDER = new Map(ITEMS.map((i, n) => [i.id, n]));

const KIND_NAME: Record<ReviewKind, string> = {
  ill: 'Mot non lu',
  uncertain: 'Lecture douteuse',
  add: 'Ajout de sa main ?',
  supplied: 'Mot suppléé ?',
  date: 'Date sur un feuillet',
  letter: 'Lettre',
  argument: 'Argument de l’édition',
  reference: 'Référence',
  hypothesis: 'Hypothèse d’un contre-exemple',
  imprecise: 'Énoncé trop imprécis',
  unproved: 'Énoncé sans preuve ?',
  paper: 'Face imprimée d’un papier réemployé',
  quoted: 'Mots cités hors de l’édition',
  drawing: 'Dessin douteux',
  finding: 'Constat à confirmer',
  note: 'Note à vérifier',
};

/**
 * A file held back with the transcriptions (#31). Its loader is `null` in a
 * build with the switch off, so that the import is dead code and the file is
 * not in the bundle.
 */
function useHeld<T>(load: (() => Promise<{ default: unknown }>) | null): T | null {
  const [s, setS] = useState<T | null>(null);
  useEffect(() => {
    if (!load) return;
    let alive = true;
    load().then((m) => alive && setS(m.default as T));
    return () => {
      alive = false;
    };
  }, [load]);
  return s;
}
const loadSnippets = SHOW_READINGS ? () => import('./content/review-snippets.json') : null;
/** The two readings of each doubtful drawing of #128: they describe the figure and the transcription. */
const loadDrawingClaims = SHOW_READINGS ? () => import('./content/review-drawings.json') : null;
/** A place of folder 12 where another reading is possible (#66): the place, our reading, the alternative. */
const loadReadingClaims = SHOW_READINGS ? () => import('./content/review-readings.json') : null;

const idFromHash = () => {
  const h = decodeURIComponent(location.hash.slice(1));
  return ITEMS.some((i) => i.id === h) ? h : null;
};

export function ReviewPage() {
  const lineData = useLineData();
  const snippets = useHeld<Record<string, Snippet>>(loadSnippets);
  const drawingClaims = useHeld<Record<string, string>>(loadDrawingClaims);
  const readingClaims = useHeld<Record<string, { where: string; ours: string; alternative: string; q?: string }>>(loadReadingClaims);
  const relay = useFacsimileProxy();
  // Answers to checks no longer in the queue were sent and applied (review-answered.json):
  // drop them from this browser so they are neither counted nor sent again.
  const [answers, setAnswers] = useState<Record<string, Answer>>(() => {
    const stored = loadAnswers();
    const live = new Set(ITEMS.map((i) => i.id));
    const kept = Object.fromEntries(Object.entries(stored).filter(([k]) => live.has(k)));
    if (Object.keys(kept).length !== Object.keys(stored).length) saveAnswers(kept);
    return kept;
  });
  const [kind, setKind] = useState<Filter>('all');
  const [id, setId] = useState<string>(() => idFromHash() ?? ITEMS.find((i) => !loadAnswers()[i.id])?.id ?? ITEMS[0]?.id ?? '');
  const [pane, setPane] = useState(true);
  const [paneBatch, setPaneBatch] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [showAnswered, setShowAnswered] = useState(false);
  // 782 checks are too many for one reader: by default the list holds only the checks that decide what a
  // finding or a Lean proof asserts (ranks 0 and 1); the rest is shown on request.
  const [minorAsked, setShowMinor] = useState(false);
  // Once every priority check has an answer, the others are the list: there is nothing else to go to.
  const priorityDone = !ITEMS.some((i) => rankOf(i) <= 1 && !answers[i.id]);
  const showMinor = minorAsked || priorityDone;
  // The Montpellier checks of #35, and on the dev server the local transcriptions.
  // A third, the Bourbaki transcriptions (#50), on the dev server only: their questions sit in an ignored file.
  const [source, setSource] = useState<'montpellier' | 'bourbaki'>(() =>
    import.meta.env.DEV && location.hash.startsWith('#bourbaki') ? 'bourbaki' : 'montpellier',
  );

  // The items listed: answered ones (not skipped) are hidden unless asked for, so the list is what is left to do.
  const listed = useMemo(
    () =>
      ITEMS.filter((i) => (showMinor || rankOf(i) <= 1) && (showAnswered || !isAnswered(answers[i.id]))),
    [answers, showAnswered, showMinor],
  );
  const inKind = useCallback(
    (i: ReviewItem) => kind === 'all' || (kind in AUDIENCE ? audienceOf(i.kind) === kind : i.kind === kind),
    [kind],
  );
  const shown = useMemo(() => listed.filter(inKind), [listed, inKind]);
  const answeredHere = ITEMS.filter((i) => inKind(i) && isAnswered(answers[i.id])).length;
  // The queue can be empty once every check is answered: a placeholder keeps the hooks below
  // well-defined, and the question panel is not rendered.
  const item = ITEMS.find((i) => i.id === id) ?? ITEMS[0] ?? EMPTY_ITEM;
  const index = shown.findIndex((i) => i.id === item.id);
  const answer = answers[item.id];

  const go = useCallback((next: string) => {
    setId(next);
    setPaneBatch(null);
    history.replaceState(null, '', `#${next}`);
  }, []);
  useEffect(() => {
    const onHash = () => {
      const h = idFromHash();
      if (h) go(h);
    };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, [go]);

  // Previous / Next walk the list as shown; from an item no longer in it (just answered), the nearest neighbour.
  const step = (d: number) => {
    if (!shown.length) return;
    const i = shown.findIndex((x) => x.id === item.id);
    if (i >= 0) return go(shown[(i + d + shown.length) % shown.length].id);
    const at = ORDER.get(item.id) ?? 0;
    const next = d > 0 ? (shown.find((x) => ORDER.get(x.id)! > at) ?? shown[0]) : ([...shown].reverse().find((x) => ORDER.get(x.id)! < at) ?? shown[shown.length - 1]);
    go(next.id);
  };

  const record = (verdict: Verdict, extra: Partial<Answer> = {}, advance = true) => {
    // A new answer replaces the old one whole (its choice, its reading), keeping only the note.
    const next = { ...answers, [item.id]: { note: answers[item.id]?.note, ...extra, verdict, date: new Date().toISOString() } };
    setAnswers(next);
    saveAnswers(next);
    if (advance) {
      // The next item with no answer at all, in the order of the list and after this one.
      const at = ORDER.get(item.id) ?? 0;
      const left = ITEMS.filter((x) => x.id !== item.id && !next[x.id]);
      const nextIn = (list: ReviewItem[]) => list.find((x) => ORDER.get(x.id)! > at) ?? list[0];
      // In the list as filtered first, then among the lower-priority checks of the same kind, then anywhere.
      const same = nextIn(left.filter((x) => inKind(x) && (showMinor || rankOf(x) <= 1))) ?? nextIn(left.filter(inKind));
      const after = same ?? nextIn(left);
      if (!same) setKind('all');
      if (after) go(after.id);
    }
  };

  const clearOne = () => {
    const next = { ...answers };
    delete next[item.id];
    setAnswers(next);
    saveAnswers(next);
  };

  const sendable = useMemo(
    () =>
      ITEMS.filter((i) => answers[i.id] && answers[i.id].verdict !== 'skip').map(
        (i) => [i, answers[i.id]] as [ReviewItem, Answer],
      ),
    [answers],
  );
  const issues = useMemo(() => answerIssues(sendable), [sendable]);

  // A browser lets one click open one window: several parts are offered as links.
  const [parts, setParts] = useState(false);
  const send = () => {
    // Sent answers stay hidden from the list; they leave the queue for good once applied (review-answered.json).
    setShowAnswered(false);
    if (issues.length === 1) window.open(issues[0].url, '_blank', 'noopener');
    else setParts(true);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(answersMarkdown(sendable));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* no clipboard permission: the text stays selectable below */
    }
  };

  const cote = BY_ID.get(item.cote);
  const pages = cote?.pages ?? (item.page ?? 20);
  const batch = paneBatch ?? item.batch;
  const facsimile: OpenBatch = {
    cote: item.cote,
    title: cote?.title ?? `Folder ${item.cote}`,
    date: cote?.date ?? '',
    batch,
    pages,
    page: paneBatch ? batchRange(paneBatch, pages).first : (item.page ?? undefined),
    focus: item.id,
    ...(item.box ? { focusBox: item.box as [number, number, number, number] } : {}),
    wholeFolder: !paneBatch,
    relay,
  };
  const done = ITEMS.filter((i) => answers[i.id]).length;

  return (
    <>
      <div className={`transition-[padding] duration-150 ${pane && source === 'montpellier' ? 'lg:pr-[var(--pane,0px)]' : ''}`}>
        <Header path="/review/" />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-5">
          <header className="max-w-[48em]">
            <h1 className="titre text-[30px] leading-tight text-ink-900">Relecture sur le fac-similé</h1>
            <p className="mt-2 text-[13px] text-ink-500">
              {done} réponses sur {ITEMS.length} · liste établie depuis #35 le {QUEUE.built}
            </p>
          </header>

          <div role="tablist" aria-label="Questions" className="mt-5 flex gap-1 border-b border-ink-200">
            {(
              [
                ['montpellier', `Fonds de Montpellier (${listed.length})`],
                ...(import.meta.env.DEV ? ([['bourbaki', 'Local: Survivre, Bourbaki, Buffalo, Quillen, Illusie']] as const) : []),
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                role="tab"
                type="button"
                aria-selected={source === k}
                onClick={() => {
                  setSource(k);
                  history.replaceState(null, '', k === 'montpellier' ? `#${item.id}` : `#${k}`);
                }}
                className={`-mb-px border-b-2 px-3 py-2 text-[14px] ${
                  source === k ? 'border-brand-700 font-semibold text-ink-900' : 'border-transparent text-ink-500 hover:text-ink-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {import.meta.env.DEV && source === 'bourbaki' && <BourbakiReview />}
          <div hidden={source !== 'montpellier'} className="mt-6 grid gap-6 2xl:grid-cols-[14rem_minmax(0,1fr)]">
            <nav aria-label="Checks" className="order-2 2xl:order-1">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-ink-400" htmlFor="kind">
                Afficher
              </label>
              <select
                id="kind"
                value={kind}
                onChange={(e) => setKind(e.target.value as Filter)}
                className="mt-1 w-full rounded-md border border-ink-200 bg-white px-2 py-1.5 text-[13px]"
              >
                <option value="all">Toutes les questions ({listed.length})</option>
                {(Object.keys(AUDIENCE) as (keyof typeof AUDIENCE)[]).map((au) => (
                  <optgroup key={au} label={AUDIENCE[au]}>
                    <option value={au}>
                      Toutes : {AUDIENCE[au].toLowerCase()} ({listed.filter((i) => audienceOf(i.kind) === au).length})
                    </option>
                    {(Object.keys(KIND_NAME) as ReviewKind[])
                      .filter((k) => audienceOf(k) === au)
                      .map((k) => {
                        const n = listed.filter((i) => i.kind === k).length;
                        return ITEMS.some((i) => i.kind === k) ? (
                          <option key={k} value={k}>
                            {KIND_NAME[k]} ({n})
                          </option>
                        ) : null;
                      })}
                  </optgroup>
                ))}
              </select>
              <label className="mt-2 flex items-center gap-2 text-[12.5px] text-ink-600">
                <input
                  type="checkbox"
                  checked={showAnswered}
                  onChange={(e) => setShowAnswered(e.target.checked)}
                  className="h-4 w-4 accent-brand-700"
                />
                Montrer les réponses données ({answeredHere})
              </label>
              <label className="mt-2 flex items-center gap-2 text-[12.5px] text-ink-600">
                <input
                  type="checkbox"
                  checked={showMinor}
                  disabled={priorityDone}
                  onChange={(e) => setShowMinor(e.target.checked)}
                  className="h-4 w-4 accent-brand-700"
                />
                Montrer les questions moins prioritaires ({ITEMS.filter((i) => rankOf(i) > 1).length} : énoncés cités, prose, marges)
              </label>
              {!shown.length && (
                <p className="mt-2 rounded-md border border-ink-200 px-2 py-2 text-[12.5px] text-ink-500">
                  {answeredHere ? 'Toutes les questions de cette liste ont une réponse.' : 'Aucune question dans cette liste.'}
                </p>
              )}
              <ol hidden={!shown.length} className="mt-2 max-h-[40vh] overflow-y-auto 2xl:max-h-[70vh] rounded-md border border-ink-200 text-[12.5px]">
                {shown.map((i, n) => {
                  const a = answers[i.id];
                  const au = audienceOf(i.kind);
                  const head = n === 0 ? shown.some((x) => audienceOf(x.kind) !== au) : audienceOf(shown[n - 1].kind) !== au;
                  return (
                    <li key={i.id}>
                      {head && (
                        <p className="sticky top-0 border-b border-ink-200 bg-ink-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                          {AUDIENCE[au]}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => go(i.id)}
                        aria-current={i.id === item.id ? 'true' : undefined}
                        className={`flex w-full items-center gap-2 px-2 py-1.5 text-left hover:bg-ink-50 ${
                          i.id === item.id ? 'bg-ink-100 font-semibold' : ''
                        }`}
                      >
                        <span
                          aria-label={a ? answerName(i, a) : 'Sans réponse'}
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            !a
                              ? 'border border-ink-300'
                              : a.verdict === 'right'
                                ? 'bg-emerald-500'
                                : a.verdict === 'other'
                                  ? 'bg-brand-500'
                                  : a.verdict === 'illegible'
                                    ? 'bg-amber-500'
                                    : 'bg-ink-300'
                          }`}
                        />
                        <span className="truncate">
                          {i.cote}
                          {i.page ? ` p. ${i.page}` : ''} · {KIND_NAME[i.kind]}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {ITEMS.length > 0 && (
            <section className="order-1 min-w-0 2xl:order-2" aria-live="polite">
              <div className="rounded-xl border border-ink-200 bg-white p-4 sm:p-5">
                <p className="flex flex-wrap items-center gap-x-2 text-[11.5px] font-semibold uppercase tracking-wider text-ink-400">
                  {isMaths(item.kind) && (
                    <span className="rounded bg-brand-700 px-1.5 py-0.5 text-white">{AUDIENCE.maths}</span>
                  )}
                  <span className="rounded bg-ink-100 px-1.5 py-0.5 text-ink-600">{KIND_NAME[item.kind]}</span>
                  {item.priority != null && (
                    <span
                      className={`rounded px-1.5 py-0.5 ${item.priority <= 1 ? 'bg-brand-100 text-brand-800' : 'bg-ink-100 text-ink-600'}`}
                      title="Importance de la réponse pour l’édition, de 0 (la plus grande) à 4"
                    >
                      P{item.priority} · {RANK_NAME[item.priority]}
                    </span>
                  )}
                  <span>
                    Dossier {item.cote}
                    {item.page ? ` · page ${item.page}` : ` · lot ${item.batch}`}
                  </span>
                  <span className="ml-auto normal-case tracking-normal">
                    {index >= 0 ? index + 1 : '–'} / {shown.length}
                  </span>
                </p>
                <h2 className="mt-2 text-[17px] font-semibold leading-snug text-ink-900">{(SHOW_READINGS && readingClaims?.[item.id]?.q) || item.prompt}</h2>
                {cote && <p className="mt-1 text-[12.5px] text-ink-500">{cote.title}</p>}

                {item.entry && <Entry rows={item.entry} />}
                {item.box && <PageBox box={item.box} page={item.page} />}
                {item.claim && (
                  <blockquote className="mt-3 rounded-md border-l-4 border-brand-300 bg-ink-50 px-3 py-2 text-[14.5px] leading-relaxed text-ink-800">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                      {item.kind === 'reference' ? 'Les références' : item.kind === 'hypothesis' ? 'L’énoncé tel que lu' : 'Ce que nous affirmons'}
                    </span>
                    {item.claim}
                  </blockquote>
                )}
                {SHOW_READINGS && drawingClaims?.[item.id] && (
                  <blockquote className="mt-3 rounded-md border-l-4 border-brand-300 bg-ink-50 px-3 py-2 text-[14.5px] leading-relaxed text-ink-800">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-ink-400">Les deux lectures</span>
                    <InlineMath text={drawingClaims[item.id]} />
                  </blockquote>
                )}
                {SHOW_READINGS && item.drawing && <Drawing cote={item.cote} id={item.drawing} />}
                {SHOW_READINGS && snippets?.[item.id] && <Reading s={snippets[item.id]} />}
                {SHOW_READINGS && readingClaims?.[item.id] && (
                  <Entry
                    rows={[
                      [item.kind === 'argument' ? 'L’étape' : 'Où', readingClaims[item.id].where],
                      [item.kind === 'argument' ? 'Si elle est juste' : 'Notre lecture', readingClaims[item.id].ours],
                      [item.kind === 'argument' ? 'Si elle est fausse' : 'Autre lecture', readingClaims[item.id].alternative],
                    ]}
                  />
                )}
                {reviewPageOf(lineData, item.id) && (
                  <p className="mt-3 flex items-center gap-2 text-[13px] text-ink-600">
                    <span className="inline-block h-3 w-3 shrink-0 rounded-sm border-2" style={{ borderColor: REVIEW_COLOUR }} />
                    L’endroit est encadré en violet sur le fac-similé (cadre posé à l’œil, non vérifié).
                  </p>
                )}
                {!SHOW_READINGS && ['ill', 'uncertain', 'add', 'supplied', 'drawing'].includes(item.kind) && (
                  <p className="mt-3 rounded-md bg-ink-50 px-3 py-2 text-[13px] text-ink-600">
                    {item.drawing
                      ? 'Les transcriptions et les dessins refaits ne sont pas montrés sur le site en ce moment : comparer le fac-similé avec la question.'
                      : 'Les transcriptions ne sont pas montrées sur le site en ce moment : le passage n’est pas cité ici.'}
                  </p>
                )}
                <p className="mt-3 text-[13.5px] text-ink-700">
                  <span className="font-semibold text-ink-900">Où regarder : </span>
                  {item.hint}
                </p>
                <details className="mt-2 text-[12.5px] text-ink-500">
                  <summary className="cursor-pointer select-none">Détails</summary>
                  <p className="mt-1">
                    Source : {item.drawing || /\(#\d+\)/.test(item.section) ? '' : '#35, '}« {item.section} »{item.details ? ':' : '.'}
                  </p>
                  {item.details && <p className="mt-1 text-ink-600">{item.details}</p>}
                  {item.context && <p className="mt-1">{item.context}</p>}
                </details>

                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
                  {SHOW_READINGS && (
                    <a className="text-brand-700 underline" href={item.link}>
                      {isMaths(item.kind) && item.kind !== 'hypothesis' ? 'Ouvrir la lecture modernisée' : 'Ouvrir la transcription à cette page'}
                    </a>
                  )}
                  <a
                    className="text-brand-700 underline"
                    href={`${sourceUrl(item.cote)}#page=${pdfIndexOf(item.page ?? batchRange(item.batch, pages).first)}`}
                    target="_blank"
                    rel="noopener"
                  >
                    Fac-similé à Montpellier ↗
                  </a>
                  {!pane && (
                    <button type="button" className="hidden text-brand-700 underline lg:inline" onClick={() => setPane(true)}>
                      Montrer le fac-similé à côté
                    </button>
                  )}
                </p>

                <Answering key={item.id} item={item} answer={answer} onRecord={record} onClear={clearOne} />

                <div className="mt-4 flex justify-between text-[13px]">
                  <button type="button" className="rounded-md px-2 py-1 text-ink-600 hover:bg-ink-50" onClick={() => step(-1)}>
                    ← Précédente
                  </button>
                  <button type="button" className="rounded-md px-2 py-1 text-ink-600 hover:bg-ink-50" onClick={() => step(1)}>
                    Suivante →
                  </button>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50 p-4 sm:p-5">
                <h2 className="text-[15px] font-semibold text-ink-900">Envoyer mes réponses</h2>
                <p className="mt-1 text-[13px] text-ink-600">
                  {sendable.length
                    ? `${sendable.length} réponse${sendable.length === 1 ? '' : 's'} à envoyer (sans les questions passées). `
                    : 'Aucune réponse pour l’instant. '}
                  L’envoi ouvre le formulaire d’issue de GitHub, déjà rempli, avec un renvoi à #35 ; rien n’est publié avant
                  votre validation, et il faut un compte GitHub. L’issue ne contient que votre verdict, votre lecture
                  (quinze mots au plus) et votre note, sans texte de la transcription.
                  {issues.length > 1 &&
                    ` Les réponses sont trop nombreuses pour un seul lien : elles partent en ${issues.length} issues ; on peut aussi les copier en Markdown dans une seule.`}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!sendable.length}
                    onClick={send}
                    className="rounded-md bg-brand-700 px-3 py-1.5 text-[13px] font-semibold text-white disabled:opacity-40"
                  >
                    Envoyer mes réponses{issues.length > 1 ? ` (${issues.length} issues)` : ''}
                  </button>
                  <button
                    type="button"
                    disabled={!sendable.length}
                    onClick={copy}
                    className="rounded-md border border-ink-300 bg-white px-3 py-1.5 text-[13px] disabled:opacity-40"
                  >
                    {copied ? 'Copié' : 'Copier en Markdown'}
                  </button>
                  <button
                    type="button"
                    disabled={!done}
                    onClick={() => {
                      if (!confirm('Effacer toutes vos réponses dans ce navigateur ?')) return;
                      setAnswers({});
                      saveAnswers({});
                    }}
                    className="rounded-md px-3 py-1.5 text-[13px] text-ink-500 hover:bg-white disabled:opacity-40"
                  >
                    Effacer mes réponses
                  </button>
                </div>
                {parts && issues.length > 1 && (
                  <ol className="mt-3 grid gap-1 text-[13px]">
                    {issues.map((is) => (
                      <li key={is.url}>
                        <a className="text-brand-700 underline" href={is.url} target="_blank" rel="noopener">
                          {is.title} ↗
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </section>
            )}
          </div>
        </main>
        <Footer />
      </div>
      {pane && source === 'montpellier' && ITEMS.length > 0 && <FacsimilePane open={facsimile} onClose={() => setPane(false)} onBatch={setPaneBatch} />}
    </>
  );
}

/**
 * The drawing as redrawn (#128), to compare with the facsimile beside. Its SVG
 * is compiled by `npm run drawings` only when the build shows transcriptions
 * (#31), so it is shown only then, and may still be missing or stale for a
 * drawing not yet recompiled.
 */
function Drawing({ cote, id }: { cote: string; id: string }) {
  const src = `/transcripts/${cote}/drawings/${id}.svg`;
  // Which src failed to load, so moving to another drawing clears it without remounting.
  const [failed, setFailed] = useState<string | null>(null);
  // A drawing compiled after the page loaded (npm run drawings) shows up on its own:
  // while it is missing, probe it every few seconds, bypassing the browser's cache,
  // and once it loads show it under a fresh URL.
  const [fresh, setFresh] = useState<{ src: string; n: number } | null>(null);
  const missing = failed === src;
  useEffect(() => {
    if (!missing) return;
    let n = 0;
    const timer = window.setInterval(() => {
      const probe = new Image();
      const k = ++n;
      probe.onload = () => {
        window.clearInterval(timer);
        setFresh({ src, n: Date.now() + k });
        setFailed(null);
      };
      probe.src = `${src}?retry=${Date.now()}`;
    }, 5000);
    return () => window.clearInterval(timer);
  }, [missing, src]);
  const shown = fresh?.src === src ? `${src}?v=${fresh.n}` : src;
  return (
    <figure className="mt-3 rounded-md border border-ink-200 bg-white p-3">
      <figcaption className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
        The drawing {id} as redrawn
      </figcaption>
      {missing ? (
        <p className="mt-1 text-[13px] text-ink-600">
          This drawing is not yet compiled for the site: compare the two readings above with the facsimile. It will appear here by itself once compiled (npm run drawings).
        </p>
      ) : (
        <a href={shown} target="_blank" rel="noopener" className="mt-2 block">
          <img
            src={shown}
            alt={`Drawing ${id} of folder ${cote}, as redrawn`}
            onError={() => setFailed(src)}
            className="mx-auto max-h-[45vh] w-auto max-w-full"
          />
        </a>
      )}
      {!missing && (
        <p className="mt-1 text-[12px] text-ink-500">Compare it with the page in the facsimile beside; click to open it full size.</p>
      )}
    </figure>
  );
}

/** The current reading, the doubtful word marked. Formulas stay as TeX. */
function Reading({ s }: { s: Snippet }) {
  return (
    <blockquote className="mt-3 rounded-md border-l-4 border-brand-300 bg-ink-50 px-3 py-2 text-[15px] leading-relaxed text-ink-800">
      <Tex text={s.before} />
      {s.glueBefore ? '' : ' '}
      <mark className="rounded bg-amber-200 px-0.5 font-semibold text-ink-900">
        <Tex text={s.word} />
      </mark>
      {s.glueAfter ? '' : ' '}
      <Tex text={s.after} />
    </blockquote>
  );
}

/**
 * The two readings of a doubtful drawing are plain text in which labels are
 * written with TeX sub- and superscripts (L″_i, R^{∞,1}_r, Π_{t,u}). Each such
 * label is set with KaTeX; the rest stays text.
 */
const LABEL = /[\p{L}∞!∘][′″‴]*(?:[_^](?:\{[^{}]*\}|[\p{L}\p{N}′″‴]+))+/gu;
const PRIMES: Record<string, string> = { '′': "'", '″': "''", '‴': "'''" };
function InlineMath({ text }: { text: string }) {
  const parts: (string | { tex: string })[] = [];
  let last = 0;
  for (const m of text.matchAll(LABEL)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push({ tex: m[0].replace(/[′″‴]/g, (c) => PRIMES[c]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          p
        ) : (
          <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(p.tex, { throwOnError: false, strict: 'ignore' }) }} />
        ),
      )}
    </>
  );
}

function Tex({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\$[^$]*\$)/).map((p, i) =>
        p.startsWith('$') && p.endsWith('$') && p.length > 1 ? (
          <code key={i} className="font-mono text-[13px] text-ink-700">
            {p.slice(1, -1)}
          </code>
        ) : (
          p
        ),
      )}
    </>
  );
}

/** A letter's register entry, the reading to check. */
function Entry({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-3 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-md border-l-4 border-brand-300 bg-ink-50 px-3 py-2 text-[13.5px]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-ink-500">{k}</dt>
          <dd className="text-ink-800">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Answering({
  item,
  answer,
  onRecord,
  onClear,
}: {
  item: ReviewItem;
  answer: Answer | undefined;
  onRecord: (v: Verdict, extra?: Partial<Answer>, advance?: boolean) => void;
  onClear: () => void;
}) {
  // An answer saved before the choices has a verdict only: it lights the first button of that verdict.
  const isChosen = (c: Choice) =>
    !!answer && (answer.choice ? answer.choice === c.value : item.choices.find((x) => x.verdict === answer.verdict) === c);
  const [asking, setAsking] = useState<Choice | null>(() => item.choices.find((c) => c.ask && isChosen(c)) ?? null);
  const [reading, setReading] = useState(answer?.reading ?? '');
  const [note, setNote] = useState(answer?.note ?? '');
  const cantTell = !item.choices.some((c) => c.verdict === 'illegible');
  const btn = (on: boolean) =>
    `rounded-md border px-3 py-1.5 text-[13px] font-medium transition ${
      on ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-300 bg-white text-ink-800 hover:border-brand-500'
    }`;

  return (
    <div className="mt-4 border-t border-ink-100 pt-4">
      <div className="flex flex-wrap gap-2">
        {item.choices.map((c) => (
          <button
            key={c.value}
            type="button"
            className={btn(asking ? asking === c : isChosen(c))}
            onClick={() => {
              if (c.ask) setAsking(c);
              else {
                setAsking(null);
                onRecord(c.verdict, { choice: c.value, note });
              }
            }}
          >
            {c.value}
          </button>
        ))}
        {cantTell && (
          <button
            type="button"
            className={btn(!asking && answer?.verdict === 'illegible')}
            onClick={() => {
              setAsking(null);
              onRecord('illegible', { note });
            }}
          >
            Je ne peux pas dire
          </button>
        )}
        <button
          type="button"
          className={btn(!asking && answer?.verdict === 'skip')}
          onClick={() => {
            setAsking(null);
            onRecord('skip', { note });
          }}
        >
          Passer
        </button>
      </div>
      {asking && (
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            onRecord(asking.verdict, { choice: asking.value, reading: reading.trim(), note });
          }}
        >
          <label className="block text-[12.5px] text-ink-600" htmlFor="reading">
            {asking.ask} (quinze mots au plus)
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="reading"
              value={reading}
              onChange={(e) => setReading(e.target.value)}
              autoFocus
              className="min-w-0 flex-1 rounded-md border border-ink-300 px-2 py-1.5 text-[14px]"
            />
            <button type="submit" disabled={!reading.trim()} className="rounded-md bg-brand-700 px-3 py-1.5 text-[13px] font-semibold text-white disabled:opacity-40">
              Enregistrer
            </button>
          </div>
        </form>
      )}
      <label className="mt-3 block text-[12.5px] text-ink-600" htmlFor="note">
        Note (facultative) : ce qui fait pencher ou douter
      </label>
      <textarea
        id="note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={() => answer && note !== (answer.note ?? '') && onRecord(answer.verdict, { ...answer, note }, false)}
        rows={2}
        className="mt-1 w-full rounded-md border border-ink-300 px-2 py-1.5 text-[13px]"
      />
      {answer && (
        <p className="mt-1 text-[12px] text-ink-500">
          Votre réponse : {answerName(item, answer)}
          {answer.reading ? `, « ${answer.reading} »` : ''}.{' '}
          <button type="button" className="underline" onClick={onClear}>
            Effacer
          </button>
        </p>
      )}
    </div>
  );
}

/** Where the passage stands on the page: an outline of the leaf with the passage framed (no scan is copied). */
function PageBox({ box: [x0, y0, x1, y1], page }: { box: [number, number, number, number]; page: number | null }) {
  return (
    <figure className="mt-3 flex items-center gap-3 text-[12.5px] text-ink-600">
      <svg viewBox="0 0 70 100" className="h-28 w-auto shrink-0 rounded-sm border border-ink-300 bg-white" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1="6" x2="64" y1={8 + i * 5.6} y2={8 + i * 5.6} stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.2" />
        ))}
        <rect x={x0 * 70} y={y0 * 100} width={(x1 - x0) * 70} height={(y1 - y0) * 100} fill="#f59e0b" fillOpacity="0.25" stroke="#b45309" strokeWidth="1.5" rx="1" />
      </svg>
      <figcaption>
        Le passage, {page ? `page ${page}` : 'sur la page'} : la zone encadrée, de {Math.round(y0 * 100)} % à {Math.round(y1 * 100)} % de la hauteur
        {x0 > 0.4 ? ', à droite' : x1 < 0.6 ? ', à gauche' : ''}.
      </figcaption>
    </figure>
  );
}
