import gaetaRaw from './content/buffalo-gaeta.json';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Footer, Header } from './components/Frame.tsx';
import catalogueRaw from './content/buffalo.json';
import type { Board } from './components/Blackboard.tsx';
import { buffaloIssueUrl } from './lib/report.ts';
import { commentData, useComments } from './components/Comments.tsx';
import statsRaw from './content/buffalo-stats.json';

// The reconstructed boards are published (2026-11-01): written in the git-ignored
// transcripts-buffalo/, copied to public/buffalo-boards/ by `npm run buffalo-boards`.
const Blackboard = lazy(() => import('./components/Blackboard.tsx').then((m) => ({ default: m.Blackboard })));

/** The tape side a second falls in: boards are filed by video and side. */
const sideOf = (v: { segments: { start: number }[] }, t: number) =>
  v.segments.reduce((s, x) => (x.start <= t ? x.start : s), 0);

interface YTPlayer {
  getCurrentTime(): number;
  seekTo(t: number, allow: boolean): void;
  destroy(): void;
}
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, o: object) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  }
}
let api: Promise<void> | null = null;
const loadApi = () =>
  (api ??= new Promise<void>((ok) => {
    if (window.YT?.Player) return ok();
    window.onYouTubeIframeAPIReady = () => ok();
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
  }));

/** The YouTube player, through its API, so that the board can follow it. */
function Player({ id, t, onTime, seek }: { id: string; t: number; onTime: (s: number) => void; seek: { t: number } | null }) {
  const el = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  useEffect(() => {
    let alive = true;
    let tick = 0;
    loadApi().then(() => {
      if (!alive || !el.current || !window.YT) return;
      player.current = new window.YT.Player(el.current, {
        videoId: id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { start: t, autoplay: 1, rel: 0 },
      });
      tick = window.setInterval(() => {
        const s = player.current?.getCurrentTime?.();
        if (typeof s === 'number') onTime(Math.floor(s));
      }, 500);
    });
    return () => {
      alive = false;
      clearInterval(tick);
      player.current?.destroy();
      player.current = null;
    };
  }, [id, t, onTime]);
  useEffect(() => {
    if (seek) player.current?.seekTo(seek.t, true);
  }, [seek]);
  return <div ref={el} className="h-full w-full" />;
}


/**
 * The Buffalo lectures of 1973: Grothendieck's three courses at the State
 * University of New York at Buffalo, from April to July 1973, as Erwin
 * The « Erwin Schulhoff » channel (a pseudonym) published the tapes on YouTube (John Duskin's and William
 * Lawvere's copies). The page lists every tape side with its date, from the
 * videos' own descriptions, and plays it from YouTube at that point. No sound
 * is copied, and nothing of the lectures is transcribed here.
 *
 * `#URU5jgTvjhU@2951` opens a video at a given second, as the Conferences tab
 * of the morphology site does.
 */

interface Segment {
  start: number;
  date: string | null;
  tape: string;
  bad: boolean;
  /** Set where the date is the edition's, not the description's. */
  note?: string;
  /** The date on the tape's label, where the edition gives another. */
  label?: string;
  /** The place of the side in the lectures, where the recording has another order. */
  seq?: number;
}
interface Video {
  id: string;
  part: number;
  of: number;
  title: string;
  duration: number;
  segments: Segment[];
}
interface Course {
  id: string;
  title: string;
  videos: Video[];
}
const CAT = catalogueRaw as unknown as { built: string; courses: Course[] };

const hms = (s: number) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x, i) => (i ? String(x).padStart(2, '0') : x)).join(':');
const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const day = (d: string) => DAY.format(new Date(`${d}T00:00:00Z`));
const hours = (c: Course) => Math.round(c.videos.reduce((n, v) => n + v.duration, 0) / 3600);
const TOTAL = Math.round(CAT.courses.reduce((n, c) => n + c.videos.reduce((m, v) => m + v.duration, 0), 0) / 3600);

const SEGMENTS = (c: Course) => c.videos.flatMap((v) => v.segments);
const SIDES = CAT.courses.reduce((n, c) => n + SEGMENTS(c).length, 0);
// A session is a course on a day; most fill two to four tape sides.
const SESSIONS = CAT.courses.reduce((n, c) => n + new Set(SEGMENTS(c).flatMap((s) => (s.date ? [s.date] : []))).size, 0);

function fromHash(): { id: string; t: number } | null {
  const m = /^#([\w-]{11})(?:@(\d+))?$/.exec(location.hash);
  return m ? { id: m[1], t: Number(m[2] ?? 0) } : null;
}

const link = 'font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 hover:text-brand-700';

// The index of results of each course, in our own words: docs/buffalo-*/index.tex, read into
// src/content/buffalo-index.json by scripts/buffalo-index.mjs (the PDF is compiled from the same .tex).
type IndexItem =
  | { k: 'topic'; text: string }
  | { k: 'session'; text: string }
  | { k: 'side'; text: string }
  | { k: 'entry'; v: string; t: number; w?: number; ts: string; text: string; kind?: Kind; name?: string; lean?: LeanStatus; nth?: number };
type Kind = 'def' | 'thm' | 'prop' | 'ex' | 'cex' | 'rem' | 'q' | 'disc' | 'read';
// The kinds of entry, labelled as in a course; the colours are those of the PDF.
const KIND: Record<Kind, { label: string; color: string; italic?: boolean }> = {
  def: { label: 'Definition', color: '#2E6B3F' },
  thm: { label: 'Theorem', color: '#2F4DA8', italic: true },
  prop: { label: 'Proposition', color: '#2F4DA8', italic: true },
  ex: { label: 'Example', color: '#8A5A00' },
  cex: { label: 'Counterexample', color: '#A8322F' },
  rem: { label: 'Remark', color: '#5E5E5E' },
  q: { label: 'Question', color: '#6B3FA0' },
  disc: { label: 'Discussion', color: '#0F766E' },
  read: { label: 'Reading', color: '#6B5B3E' },
};
type CourseIndex = { pdf: string; entries: number; items: IndexItem[]; refs?: string[] };

// Where an entry stands in Lean (docs/buffalo-*/lean/PartNN.json). The index carries the status only;
// the note and the declarations, with file and line pinned to a commit of GrothendieckArchivesProofs,
// are in src/content/buffalo-lean.json, fetched the first time a reader opens one.
type LeanStatus = 'proved' | 'mathlib' | 'partial' | 'false' | 'def';
const LEAN: Record<LeanStatus, { chip: string; label: string; color: string }> = {
  proved: { chip: 'Lean ✓', label: 'Proved in Lean', color: '#128557' },
  mathlib: { chip: 'mathlib', label: 'Already in mathlib', color: '#38539d' },
  partial: { chip: 'Lean ½', label: 'Partly proved in Lean', color: '#a16207' },
  false: { chip: 'Lean ✗', label: 'Shown false in Lean', color: '#b4235a' },
  def: { chip: 'Lean def', label: 'Formalised as a definition', color: '#5E5E5E' },
};
type LeanDetail = { sha: string; files: string[]; entries: Record<string, { s: LeanStatus; n: string; d: [string, number, number][]; m: string[] }> };
let leanDetail: Promise<LeanDetail> | null = null;
const loadLean = () => (leanDetail ??= import('./content/buffalo-lean.json').then((m) => m.default as unknown as LeanDetail));
const PROOFS_REPO = 'https://github.com/Commutator-IO/GrothendieckArchivesProofs';

/** An entry's key: its video and second, and its rank among the entries of the same second. */
const entryId = (e: { v: string; t: number; nth?: number }) => `${e.v}-${e.t}${e.nth ? `#${e.nth}` : ''}`;

/** The note and the declarations of one entry, under its statement. */
function LeanPanel({ id }: { id: string }) {
  const [data, setData] = useState<LeanDetail | null>(null);
  useEffect(() => {
    loadLean().then(setData);
  }, []);
  const e = data?.entries[id];
  if (!data) return <p className="mt-1 text-[12px] text-ink-400">Loading…</p>;
  if (!e) return null;
  return (
    <div className="mt-1.5 rounded-md border border-ink-200 bg-ink-50 px-3 py-2 text-[12.5px] leading-snug text-ink-700">
      <p>
        <b style={{ color: LEAN[e.s].color }}>{LEAN[e.s].label}.</b> {e.n}
      </p>
      {e.d.length > 0 && (
        <ul className="mt-1.5 space-y-0.5">
          {e.d.map(([name, f, line]) => (
            <li key={name} className="[overflow-wrap:anywhere]">
              <a
                href={`${PROOFS_REPO}/blob/${data.sha}/${data.files[f]}#L${line}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11.5px] text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
              >
                {name.split('.').slice(-2).join('.')}
              </a>{' '}
              <span className="text-[11px] text-ink-400">{data.files[f]}:{line}</span>
            </li>
          ))}
        </ul>
      )}
      {e.m.length > 0 && (
        <p className="mt-1 text-[11.5px] text-ink-500">
          mathlib:{' '}
          {e.m.map((m, k) => (
            <span key={m}>
              {k > 0 && ', '}
              <a
                href={`https://leanprover-community.github.io/mathlib4_docs/find/?pattern=${encodeURIComponent(m)}#doc`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono hover:text-brand-700"
              >
                {m}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
const loadIndex = () => import('./content/buffalo-index.json').then((m) => m.default as unknown as Record<string, CourseIndex>);

// Gaeta's written notes of the algebraic geometry course: the page of the notes that an entry of the
// index follows, from src/content/buffalo-gaeta.json (printed page n is page n + offset of the scan).
const GAETA_PDF = 'https://webusers.imj-prg.fr/~leila.schneps/grothendieckcircle/FuncAlg.pdf';
const GAETA = gaetaRaw as unknown as { offset: number; rows: [string, number, number, number, number][] };
const gaetaPage = (v: string, t: number) => {
  const hit = GAETA.rows.filter((r) => r[0] === v && r[1] <= t && t <= r[2]).sort((a, b) => a[2] - a[1] - (b[2] - b[1]))[0];
  return hit ? { first: hit[3], last: hit[4] } : null;
};

const tex = (s: string) => katex.renderToString(s, { throwOnError: false });
const statement = (s: string) => s.split(/(\$[^$]*\$)/).map((p) => (p.startsWith('$') ? tex(p.slice(1, -1)) : p)).join('');

/*
 * A course index holds hundreds of entries and thousands of formulas; typesetting them all at once froze
 * the page (about 65,000 elements, several long tasks). An entry with a formula shows its plain text
 * until it comes within a screen or two of the viewport, and is typeset then, by one shared observer.
 */
const waiting = new Map<Element, () => void>();
let near: IntersectionObserver | null = null;
const whenNear = (el: Element, run: () => void) => {
  near ??= new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const f = waiting.get(e.target);
        waiting.delete(e.target);
        near?.unobserve(e.target);
        f?.();
      }),
    { rootMargin: '1500px 0px' },
  );
  waiting.set(el, run);
  near.observe(el);
};
const plain = (s: string) => s.replace(/<[^>]+>/g, '');

/** Text whose $…$ is typeset when it is about to be seen. */
function Typeset({ text, prefix = '' }: { text: string; prefix?: string }) {
  const hasMath = text.includes('$');
  const [on, setOn] = useState(!hasMath);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (on || !el) return;
    whenNear(el, () => setOn(true));
    return () => {
      waiting.delete(el);
      near?.unobserve(el);
    };
  }, [on]);
  return on ? <span dangerouslySetInnerHTML={{ __html: prefix + statement(text) }} /> : <span ref={ref}>{prefix + plain(text)}</span>;
}

/** One course's index, typeset like the transcripts' reading view; a timestamp plays the tape there. */
function CourseIndexView({ course, index, playing, onPlay }: { course: string; index: CourseIndex; playing: { id: string; t: number } | null; onPlay: (id: string, t: number) => void }) {
  // The entries whose Lean panel is open, by video and second.
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const toggle = (id: string) => setOpen((o) => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  // Select words in an entry to comment on them in a prefilled issue, as on the reading view.
  const root = useComments<HTMLDivElement>('buffalo', `Buffalo — ${course}`);
  return (
    <div ref={root} className="buffalo-index text-[14.5px] leading-relaxed text-ink-800">
      {index.items.map((i, n) =>
        i.k === 'topic' ? (
          <h3 key={n} className="titre mt-8 border-b border-ink-200 pb-1 text-[18px] text-ink-900 first:mt-0">
            <Typeset text={i.text} />
          </h3>
        ) : i.k === 'session' ? (
          <p key={n} className="mt-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-brand-600">
            <Typeset text={i.text} />
          </p>
        ) : i.k === 'side' ? (
          <p key={n} className="mt-2 text-[12px] italic text-ink-500">
            <Typeset text={i.text} />
          </p>
        ) : (
          <div
            key={n}
            className="group mt-1.5 grid grid-cols-[4.6rem_minmax(0,1fr)_3.6rem] gap-2 [contain-intrinsic-size:auto_2.4rem] [content-visibility:auto]"
            {...commentData({ kind: 'lecture', label: `Buffalo, ${course}, ${i.ts}`, ref: i.ts, link: `https://www.youtube.com/watch?v=${i.v}&t=${i.w ?? i.t}s` })}
          >
            <button
              type="button"
              onClick={() => onPlay(i.v, i.w ?? i.t)}
              aria-current={playing?.id === i.v && playing.t === (i.w ?? i.t) ? 'true' : undefined}
              title={i.w !== undefined ? `Play the tape from ${hms(i.w)}, when the chalk starts (said at ${i.ts})` : 'Play the tape from here'}
              className="tabular self-start rounded px-1 py-0.5 text-left font-mono text-[12px] text-brand-600 hover:bg-brand-50 aria-[current=true]:bg-brand-100"
            >
              {i.ts}
            </button>
            <div className="min-w-0">
            <p className={i.kind && KIND[i.kind]?.italic ? 'italic' : undefined}>
              {i.kind && KIND[i.kind] && (
                <b className="mr-1.5 not-italic" style={{ color: KIND[i.kind].color }}>
                  {KIND[i.kind].label}
                  {i.name && <span dangerouslySetInnerHTML={{ __html: ` (${statement(i.name)})` }} />}.
                </b>
              )}
              <Typeset text={i.text} />
            </p>
            {i.lean && open.has(entryId(i)) && <LeanPanel id={entryId(i)} />}
            </div>
            <div className="flex flex-col items-end self-start">
            {i.lean && (
              <button
                type="button"
                onClick={() => toggle(entryId(i))}
                aria-expanded={open.has(entryId(i))}
                title={`${LEAN[i.lean].label}: show the declarations`}
                onMouseEnter={() => void loadLean()}
                className="tabular whitespace-nowrap rounded px-1 text-[10.5px] font-semibold hover:bg-ink-100"
                style={{ color: LEAN[i.lean].color }}
              >
                {LEAN[i.lean].chip}
              </button>
            )}
            {(() => {
              const g = gaetaPage(i.v, i.t);
              return g ? (
                <a
                  href={`${GAETA_PDF}#page=${g.first + GAETA.offset}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={course === 'Algebraic geometry' ? "The page of Gaeta's written notes of this course that this passage follows (a student's notes, not Grothendieck's)" : "Gaeta's written notes of the algebraic geometry course take this passage into their appendix on sheaves, pp. 147–162 (a student's notes, not Grothendieck's)"}
                  className="tabular whitespace-nowrap text-[10.5px] text-ink-400 hover:text-brand-600"
                >
                  Gaeta p.{g.first}
                </a>
              ) : null;
            })()}
            <a
              href={buffaloIssueUrl(course, i)}
              target="_blank"
              rel="noopener noreferrer"
              title="Report a problem with this entry (opens a GitHub issue)"
              aria-label="Report a problem with this entry"
              className="self-start pt-0.5 text-center text-[13px] text-ink-300 opacity-0 transition hover:text-brand-600 focus:opacity-100 group-hover:opacity-100"
            >
              ⚑
            </a>
            </div>
          </div>
        ),
      )}
      {index.refs && index.refs.length > 0 && (
        <>
          <h3 className="titre mt-8 border-b border-ink-200 pb-1 text-[18px] text-ink-900">References</h3>
          <ol className="mt-3 space-y-1.5 text-[13px] text-ink-700">
            {index.refs.map((r, n) => (
              <li key={n} className="grid grid-cols-[2.2rem_minmax(0,1fr)] gap-1">
                <span className="tabular text-ink-500">[{n + 1}]</span>
                <span dangerouslySetInnerHTML={{ __html: r }} />
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

const STATS = statsRaw as unknown as {
  built: string;
  total: { sides: number; words: number; doubtful: number; inaudible: number; supplied: number; changedShare: number; bySource: Record<'captions' | 'whisper', { sides: number; changedShare: number }> };
  courses: { id: string; title: string; sides: number; words: number; doubtful: number; inaudible: number; supplied: number; changedShare: number }[];
  review: { checks: number; mathematical: number } | null;
  history: { date: string; tag?: string; words: number; doubtful: number; inaudible: number; per100: number; changedShare: number }[];
};
const fmt = (x: number) => x.toLocaleString('en-GB');
const share = (x: number) => `${(100 * x).toFixed(1)}%`;

/** How the transcriptions of the tapes converge: counts only, the transcripts stay local. */
function Convergence() {
  const t = STATS.total;
  const card = (value: string, label: string, help?: string) => (
    <div className="rounded-[var(--radius-card)] border border-ink-200 bg-white px-3 py-2.5">
      <div className="tabular text-[20px] font-semibold text-ink-900">{value}</div>
      <div className="text-[12.5px] text-ink-700">{label}</div>
      {help && <div className="mt-0.5 text-[11.5px] leading-snug text-ink-400">{help}</div>}
    </div>
  );
  return (
    <section id="convergence" className="mt-16 max-w-[52em]">
      <h2 className="titre text-[22px] text-ink-900">How the transcriptions converge</h2>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
        The {t.sides} tape sides are transcribed in full, from YouTube&rsquo;s automatic captions (from a Whisper
        transcription for the second topos video, which has none), then corrected from the mathematics. The
        transcripts stay unpublished; these are their counts. The first-pass column measures how much of each
        transcript differs, word for word, from the machine pass it started from.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {card(fmt(t.words), 'words transcribed', `${t.sides} tape sides`)}
        {card(share(t.changedShare), 'of words changed from the first pass', `captions ${share(t.bySource.captions.changedShare)} on ${t.bySource.captions.sides} sides, Whisper ${share(t.bySource.whisper.changedShare)} on ${t.bySource.whisper.sides}`)}
        {card(fmt(t.doubtful), 'doubtful hearings', `[?], ${(100 * t.doubtful / Math.max(1, t.words)).toFixed(2)} per hundred words`)}
        {card(fmt(t.inaudible), 'inaudible stretches', `and ${fmt(t.supplied)} words supplied in brackets`)}
        {STATS.review && card(fmt(STATS.review.mathematical), 'doubts to check by ear', `of ${fmt(STATS.review.checks)} on the review tab: those that touch a statement`)}
      </div>
      <table className="mt-5 w-full text-left text-[12.5px] text-ink-600">
        <thead className="text-[11px] uppercase tracking-[0.08em] text-ink-400">
          <tr>
            <th className="py-1 font-semibold">Course</th>
            <th className="py-1 text-right font-semibold">Sides</th>
            <th className="py-1 text-right font-semibold">Words</th>
            <th className="py-1 text-right font-semibold">Doubtful per 100 words</th>
            <th className="py-1 text-right font-semibold">Inaudible</th>
            <th className="py-1 text-right font-semibold">Changed from the first pass</th>
          </tr>
        </thead>
        <tbody>
          {STATS.courses.map((c) => (
            <tr key={c.id} className="border-t border-ink-100">
              <td className="py-1">{c.title}</td>
              <td className="tabular py-1 text-right">{c.sides}</td>
              <td className="tabular py-1 text-right">{fmt(c.words)}</td>
              <td className="tabular py-1 text-right">{(100 * c.doubtful / Math.max(1, c.words)).toFixed(2)}</td>
              <td className="tabular py-1 text-right">{fmt(c.inaudible)}</td>
              <td className="tabular py-1 text-right">{share(c.changedShare)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[12px] leading-relaxed text-ink-400">
        Release history: {STATS.history.map((h) => `${h.tag ? `${h.tag}, ` : ''}${h.date} (${h.per100.toFixed(2)} doubtful per 100 words, ${share(h.changedShare)} changed)`).join('; ')}.
        A snapshot is added each time the counts change, so the curve builds up release by release. The
        changed share counts every word of the transcript that a minimal word-level diff does not match in
        the first pass: corrections, supplied words and repunctuated passages alike. Built on {STATS.built} by{' '}
        <code>node scripts/buffalo-stats.mjs</code>.
      </p>
    </section>
  );
}

export function BuffaloPage() {
  const [playing, setPlaying] = useState(fromHash);
  useEffect(() => {
    const onHash = () => setPlaying(fromHash());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  const play = (id: string, t: number) => {
    history.replaceState(null, '', `#${id}@${t}`);
    setPlaying({ id, t });
  };
  const video = playing && CAT.courses.flatMap((c) => c.videos).find((v) => v.id === playing.id);
  const [course, setCourse] = useState(() => CAT.courses.find((c) => c.videos.some((v) => v.id === fromHash()?.id))?.id ?? CAT.courses[0].id);
  const [indexes, setIndexes] = useState<Record<string, CourseIndex> | null>(null);
  useEffect(() => {
    loadIndex().then(setIndexes);
  }, []);
  const close = () => {
    history.replaceState(null, '', location.pathname);
    setPlaying(null);
  };
  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [playing]);
  const [now, setNow] = useState(0);
  const [seek, setSeek] = useState<{ t: number } | null>(null);
  const [board, setBoard] = useState<Board | null>(null);
  const side = video && playing ? sideOf(video, Math.max(now, playing.t)) : null;
  useEffect(() => {
    const key = video && side !== null ? `${video.id}-${String(side).padStart(4, '0')}` : null;
    if (!key) return setBoard(null);
    let alive = true;
    const local = (k: string): Promise<Board | null> =>
      fetch(`/buffalo-boards/${k}.json`).then((r) =>
        r.ok && r.headers.get('content-type')?.includes('json') ? r.json() : null,
      );
    // A « Tape 2, cont. » segment of the catalogue lies inside the previous side's board.
    const prev = video ? video.segments.filter((s) => s.start < (side ?? 0)).at(-1)?.start : undefined;
    const load: Promise<Board | null> = local(key).then((b) =>
      b || prev === undefined ? b : local(`${video!.id}-${String(prev).padStart(4, '0')}`),
    );
    load.then((b) => alive && setBoard(b)).catch(() => alive && setBoard(null));
    return () => {
      alive = false;
    };
  }, [video, side]);

  return (
    <>
      <Header path="/buffalo/" />
      <main className="mx-auto max-w-6xl px-5 py-12">
        <header className="max-w-[46em]">
          <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-brand-600">Buffalo</p>
          <h1 className="titre mt-2 text-[34px] leading-[1.1] text-ink-900">The Buffalo lectures, 1973</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
            From April to July 1973, Grothendieck taught three courses at the State University of New York at
            Buffalo: topos theory, algebraic geometry and the theory of algebraic groups. The tapes were kept by
            John Duskin and William Lawvere, and published in ten videos by the YouTube channel « Erwin Schulhoff » in October 2025. Each
            tape side is listed below with its date and plays from YouTube.
          </p>
          <p className="tabular mt-3 text-[14px] text-ink-700">
            {CAT.courses.length} courses, {SESSIONS} dated sessions on {SIDES} tape sides, {CAT.courses.reduce((n, c) => n + c.videos.length, 0)}{' '}
            videos, about {TOTAL} hours.
          </p>
        </header>

        <aside className="mt-6 max-w-[46em] rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-[13px] leading-relaxed text-ink-700">
          The recordings are on the « Erwin Schulhoff » YouTube channel and are played from there; no sound is copied
          to this site, and the lectures are not transcribed here. Beside the player, a blackboard gives notes of
          what was probably written on the board: formulas, statements and steps, in our wording, reconstructed
          from the recordings (automatic captions and speech recognition), not from the board itself. The « bad tape » marks come from the videos'
          descriptions. For the content of the topos course, see Colin McLarty,{' '}
          <a href="https://www.youtube.com/watch?v=5AR55ZsHmKI" target="_blank" rel="noopener noreferrer" className={link}>
            « Grothendieck's 1973 Topos Lectures » ↗
          </a>{' '}
          (ENS, 2018). Montpellier folder 161-4, pp. 22–31, may be notes for the algebraic geometry course; that
          is not checked.
        </aside>

        <details className="mt-3 max-w-[46em] rounded-xl border border-ink-200 px-4 py-3 text-[13px] leading-relaxed text-ink-700">
          <summary className="cursor-pointer select-none font-medium text-brand-600 hover:text-brand-700">Who speaks on the tapes</summary>
          <p className="mt-2">
            The recordings do not name the voices in the room. Colin McLarty, who was not there (he gave his talk in 2018), names a few
            from what is said, and we add two inferences of our own.
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong className="font-semibold">John Duskin</strong>, who made the tapes, asks whether the universe axiom could be shown
              consistent relative to ZFC; Grothendieck answers that, about ten years earlier, logicians he had asked saw no hope. Video 4,{' '}
              <a href="#ORG14LNb5gE@18997" className={link}>
                5:16:37
              </a>
              . A little earlier in the same video, at{' '}
              <a href="#ORG14LNb5gE@15688" className={link}>
                4:21:28
              </a>
              , someone says Jack understands more than the others and asks him to go to the blackboard: probably Duskin too, our inference, not McLarty's.
            </li>
            <li>
              <strong className="font-semibold">William Lawvere</strong> is credited by McLarty with having helped save the tapes. In video 1,
              Grothendieck compares his own definition of a topos with Lawvere and Tierney's and says he does not know their theory well, at{' '}
              <a href="#URU5jgTvjhU@36055" className={link}>
                10:00:55
              </a>
              .
            </li>
            <li>
              <strong className="font-semibold">An unnamed speaker</strong> remarks in the same discussion that some infinite cardinals
              do not really exist; McLarty places it in a conversation about the Whitehead conjecture.
            </li>
          </ul>
          <p className="mt-2">
            McLarty dates the last topos session, with the news that Deligne has proved the Weil conjectures, to 13 July 1973; the videos'
            descriptions, which our catalogue follows, put the whole of video 4 under 12 July. He counts 33 hours of topos tapes, about 16
            hours of introduction and 17 with a smaller group; our catalogue has {hours(CAT.courses.find((c) => c.id === 'topos')!)} hours for the course, damaged sides included.
            The identifications above are readings of what is said, not labels on the tapes.
          </p>
        </details>

        <nav className="mt-8 flex flex-wrap gap-2" aria-label="Courses">
          {CAT.courses.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCourse(c.id)}
              aria-pressed={course === c.id}
              className="rounded-lg border border-ink-200 px-3 py-1 text-[12.5px] text-ink-700 hover:border-brand-500 hover:bg-brand-50 aria-pressed:border-brand-500 aria-pressed:bg-brand-50 aria-pressed:font-semibold"
            >
              {c.title} · {hours(c)} h
            </button>
          ))}
          <a
            href="/article/grothendieck-buffalo-open.pdf"
            target="_blank"
            rel="noopener"
            title="Open problems from the Buffalo courses (article, PDF)"
            className="rounded-lg border border-ink-200 px-3 py-1 text-[12.5px] text-ink-700 hover:border-brand-500 hover:bg-brand-50"
          >
            Problems ↗
          </a>
        </nav>

        {CAT.courses
          .filter((c) => c.id === course)
          .map((c) => (
            <section key={c.id} id={c.id} className={`mt-6 grid gap-8 ${board ? 'lg:grid-cols-[minmax(0,1fr)_520px]' : 'lg:grid-cols-[minmax(0,1fr)_360px]'}`}>
              <div className="min-w-0">
                <h2 className="titre text-[24px] text-ink-900">{c.title}</h2>
                <p className="mt-2 max-w-[46em] text-[13px] leading-relaxed text-ink-600">
                  Index of results: one line per result, definition or example, in our own words, with the moment of
                  the tape; an index, not a transcription. Entries marked Discussion point to an exchange with the audience.
                  {indexes?.[c.id] && (
                    <>
                      {' '}
                      {indexes[c.id].entries} entries ·{' '}
                      <a href={indexes[c.id].pdf} target="_blank" rel="noopener noreferrer" className={link}>
                        PDF
                      </a>{' '}
                      ·{' '}
                      <a href={buffaloIssueUrl(c.title)} target="_blank" rel="noopener noreferrer" className={link}>
                        Report a problem
                      </a>
                    </>
                  )}
                </p>

                <details className="mt-4 rounded-xl border border-ink-200 px-4 py-2">
                  <summary className="cursor-pointer text-[13px] font-semibold text-ink-800">
                    Tape sides ({SEGMENTS(c).length})
                  </summary>
                  {c.videos.map((v) => (
                    <div key={v.id} className="mt-3">
                      <p className="text-[12.5px] font-semibold text-ink-800">
                        Part {v.part} of {v.of} · {hms(v.duration)}{' '}
                        <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className={`ml-1 text-[12px] ${link}`}>
                          YouTube ↗
                        </a>
                      </p>
                      {v.segments.some((s) => s.seq) && (
                        <p className="mt-1 text-[12px] text-ink-500">
                          Listed in the order of the lectures, which is not that of the recording; the times are those of the video.
                        </p>
                      )}
                      <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                        {[...v.segments].sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0)).map((s) => (
                          <li key={s.start}>
                            <button
                              type="button"
                              onClick={() => play(v.id, s.start)}
                              title={s.note}
                              aria-current={playing?.id === v.id && playing.t === s.start ? 'true' : undefined}
                              className="flex w-full items-baseline justify-between gap-2 rounded-lg border border-ink-200 px-3 py-1.5 text-left text-[12px] text-ink-700 hover:border-brand-500 hover:bg-brand-50 aria-[current=true]:border-brand-500 aria-[current=true]:bg-brand-50"
                            >
                              <span>
                                <span className="font-medium text-ink-900">{s.date ? day(s.date) : 'Undated'}</span> · {s.tape}
                                {s.bad && <span className="text-ink-400"> · bad tape</span>}
                                {s.note && <span className="text-ink-400">{s.label ? ` · labelled ${s.label}` : ' · new session'}</span>}
                              </span>
                              <span className="tabular shrink-0 text-[11px] text-ink-400">{hms(s.start)}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </details>

                <div className="mt-6">
                  {indexes?.[c.id] ? (
                    <CourseIndexView course={c.title} index={indexes[c.id]} playing={playing} onPlay={play} />
                  ) : (
                    <p className="text-[13px] text-ink-400">Loading the index…</p>
                  )}
                </div>
              </div>

              {/* The player, as on the morphology site: sticky beside the index on a large screen, so one reads and
                  listens at once; anchored to the bottom on a phone. */}
              <aside>
                {video && playing ? (
                  <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200 bg-white lg:sticky lg:inset-x-auto lg:bottom-auto lg:top-20 lg:z-auto lg:flex lg:flex-col lg:gap-3 lg:border-0 lg:bg-transparent">
                    {/* The reconstructed blackboard, where one exists for the side being played: on top and wide, since
                        the video is a still photograph over the sound. */}
                    {board && (
                      <div className="hidden h-[64vh] lg:block">
                        <Suspense fallback={null}>
                          <Blackboard board={board} now={now} onSeek={(s) => setSeek({ t: s })} />
                        </Suspense>
                      </div>
                    )}
                    <div className={`overflow-hidden bg-ink-900 lg:rounded-xl ${board ? 'lg:ml-auto lg:w-[300px]' : ''}`}>
                      <div className="aspect-video w-full">
                        <Player id={playing.id} t={playing.t} onTime={setNow} seek={seek} />
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5">
                        <p className="min-w-0 flex-1 truncate text-[12.5px] text-ink-100">
                          {video.title}, from {hms(playing.t)}
                        </p>
                        <button
                          type="button"
                          onClick={close}
                          aria-label="Stop the video"
                          title="Stop the video (Esc)"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-[13px] text-white/75 hover:bg-white/15"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="sticky top-20 hidden rounded-xl border border-dashed border-ink-300 px-4 py-5 text-[13px] leading-relaxed text-ink-500 lg:block">
                    <p className="font-semibold text-ink-700">The player opens here</p>
                    <p className="mt-1">Click a timestamp: the tape plays from that moment beside the index.</p>
                  </div>
                )}
                {video && playing && <div aria-hidden="true" className="lg:hidden" style={{ height: 'calc(56.25vw + 2.75rem)' }} />}
              </aside>
            </section>
          ))}

        <p className="mt-10 text-[12px] text-ink-400">
          Grothendieck at Buffalo 1973, tapes preserved and transmitted by John Duskin and William Lawvere,
          published by the « Erwin Schulhoff » YouTube channel on 27 October 2025. Tape list read from the videos'
          descriptions on {CAT.built}.
        </p>
        <Convergence />
      </main>
      <Footer collection="buffalo" />
    </>
  );
}
