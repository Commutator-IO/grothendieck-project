import { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

/**
 * Checks of the local transcriptions (Bourbaki rédactions, Buffalo lectures, Quillen notebooks), for the dev server only. The questions live in
 * public/transcripts-bourbaki/review.json, which .gitignore keeps out of the repository with the
 * transcriptions themselves; the built site has neither, so this tab is not offered there. Each check
 * opens the facsimile at its page (or the recording at its second) beside the rendered transcription. Answers stay in this browser.
 */

type Mark = 'yes' | 'no' | 'unsure';
interface Ans {
  mark?: Mark;
  note?: string;
}
type Store = Record<string, Ans>;
interface Check {
  id: string;
  page: number;
  batch: number;
  /** For a recording: the second of the video to listen from. */
  t?: number;
  q: string;
  /** Where the check is, in a few words: the piece and the words around it. */
  label?: string;
  /** A Buffalo doubt judged not to bear on the mathematics (speech, an aside): hidden unless asked for. */
  minor?: boolean;
  /** For a Buffalo doubtful hearing: the precise second, whether it comes from the Whisper word
   * timestamps (else interpolated), the words around the gap, and the machine hearings. */
  at?: number;
  exact?: boolean;
  ctx?: { before: string; after: string };
  heard?: { who: string; text: string }[];
  /** For a pointed question on a journal page: where to look, the two readings, and the frame of the
   * words (left, top, right, bottom, as fractions of the page) on the image of that page. */
  where?: string;
  ours?: string;
  alternative?: string;
  box?: [number, number, number, number];
  image?: string;
}
interface Doc {
  id: string;
  title: string;
  /** A YouTube id, for the Buffalo recordings: the check is heard, not read on a facsimile. */
  video?: string;
  /** For a Buffalo side, when a local mapping gives them: the tape files covering it, each with the
   * second of the video where it starts and ends. A check inside one is played from that file. */
  audio?: { src: string; start: number; end: number }[];
  /** For a Quillen notebook: the folder of its rendered transcriptions, and their language. */
  base?: string;
  /** The folder under `base`, when the id does not name it (several batches of a journal issue). */
  dir?: string;
  lang?: string;
  /** For an IHÉS item: its page views, page N at index N-1, shown in place of the PDF. */
  images?: string[];
  pdf: string;
  item: string;
  /** The label of the link to `item`, when it is not the default one. */
  notice?: string;
  checks: Check[];
}
interface Review {
  built: string;
  docs: Doc[];
}

const KEY = 'gn-review:bourbaki-50';
const MARKS: [Mark, string][] = [
  ['yes', 'Yes'],
  ['no', 'No'],
  ['unsure', 'Unsure'],
];
// The journal's pieces are read in French.
const MARKS_FR: [Mark, string][] = [
  ['yes', 'Oui, exact'],
  ['no', 'Non, à corriger'],
  ['unsure', 'Je ne sais pas'],
];

function load(): Store {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '{}');
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}
function save(s: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private mode: the answers live as long as the tab */
  }
}

// The questions quote transcription excerpts: their $…$ is set with KaTeX, and the apparatus macros
// are reduced to plain text (\add{x} → x, \struck/\note dropped, \ill → […]) so the excerpt reads.
// Rewrite \name{…} macros with balanced braces: keep the argument, or drop the whole macro.
const macro = (s: string, names: string[], keep: boolean) => {
  const re = new RegExp(`\\\\(?:${names.join('|')})\\{`, 'g');
  let out = '';
  let last = 0;
  for (let m = re.exec(s); m; m = re.exec(s)) {
    let j = m.index + m[0].length;
    for (let d = 1; j < s.length && d; j++) d += s[j] === '{' ? 1 : s[j] === '}' ? -1 : 0;
    out += s.slice(last, m.index) + (keep ? s.slice(m.index + m[0].length, j - 1) : '');
    last = j;
    re.lastIndex = j;
  }
  return out + s.slice(last);
};
const plainApparatus = (s: string) => {
  let out = s.replace(/``([^`']*)''/g, '“$1”').replace(/\\ill\{\}/g, '[…]').replace(/\\rule\{[^{}]*\}\{[^{}]*\}/g, '');
  out = macro(out, ['struck', 'note'], false);
  out = macro(out, ['add', 'uncertain', 'emph', 'marginal', 'supplied'], true);
  out = out.replace(/\\\[\s*\\\]/g, ' ').replace(/\\\[([^]*?)\\\]/g, ' $$$1$$ ').replace(/\\\[|\\\]/g, ' ');
  // An excerpt cut inside a formula leaves an odd number of $: drop the broken end.
  if ((out.match(/\$/g) ?? []).length % 2) {
    const a = out.indexOf('$');
    const head = out.slice(0, a);
    out = /\\|[{}^_]/.test(head) || !head.trim() ? '… ' + out.slice(a + 1) : out.slice(0, out.lastIndexOf('$')) + ' …';
  }
  return out;
};
function Question({ text }: { text: string }) {
  const parts = plainApparatus(text).split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('$') && p.endsWith('$') && p.length > 2 ? (
          <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(p.slice(1, -1), { throwOnError: false }) }} />
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}
const one = (s?: string) => (s ?? '').trim().replace(/\s*\n\s*/g, ' ');
// Bourbaki rédactions by default; a Quillen notebook names its own folder and language.
const html = (d: Doc, c: Check) =>
  `/${d.base ?? 'transcripts-bourbaki'}/${d.dir ?? (d.base ? d.id.replace(/^(quillen|illusie|survivre|gaeta)-/, '') : d.id)}/batch-${String(c.batch).padStart(2, '0')}.${d.lang ?? 'fr'}.html${d.dir ? `#page-${c.page}` : ''}`;

function markdown(r: Review, s: Store): string {
  const out = ['Answers from the local review tab (Bourbaki, Buffalo, Quillen, Illusie); readings only, nothing quoted beyond a few words.', ''];
  for (const d of r.docs) {
    const rows = d.checks.filter((c) => s[c.id]?.mark || one(s[c.id]?.note));
    if (!rows.length) continue;
    out.push(`### ${d.title}`);
    for (const c of rows) {
      const a = s[c.id];
      const name = MARKS.find(([m]) => m === a.mark)?.[1] ?? 'No answer';
      const at = c.t !== undefined ? `${Math.floor(c.t / 60)}:${String(c.t % 60).padStart(2, '0')}` : `p. ${c.page}`;
      out.push(`- **${name}** — ${at}, ${c.id}${one(a.note) ? `: ${one(a.note)}` : ''}`);
    }
    out.push('');
  }
  return out.join('\n');
}

const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

/** One Buffalo doubtful hearing, made to be answered in half a minute: play the few seconds around
 * the gap from the tape, read the sentence, pick one of the offered hearings or type another. */
function Hearing({
  doc,
  check,
  ans,
  onAnswer,
  onNote,
  onNext,
}: {
  doc: Doc;
  check: Check;
  ans?: Ans;
  onAnswer: (a: Ans) => void;
  onNote: (note: string) => void;
  onNext: () => void;
}) {
  const at = check.at ?? check.t ?? 0;
  const tape = doc.audio?.find((a) => at >= a.start && at < a.end);
  const audio = useRef<HTMLAudioElement>(null);
  const stopAt = useRef(0);
  const lead = check.exact ? 3 : 8;
  const span = check.exact ? 8 : 20;
  const play = (from = at - lead, len = span) => {
    const a = audio.current;
    if (!a || !tape) return;
    a.currentTime = Math.max(0, from - tape.start);
    stopAt.current = from - tape.start + len;
    void a.play();
  };
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const tick = () => {
      if (stopAt.current && a.currentTime >= stopAt.current) {
        a.pause();
        stopAt.current = 0;
      }
    };
    a.addEventListener('timeupdate', tick);
    return () => a.removeEventListener('timeupdate', tick);
  }, [tape?.src]);
  const words = check.ctx?.before.split(' ') ?? [];
  const doubtful = words.length ? words[words.length - 1] : '';
  const options: [string, Ans][] = [
    [`« ${doubtful} [?] » as written`, { mark: 'yes', note: `as written: « ${doubtful} »` }],
    ...(check.heard ?? []).map((h): [string, Ans] => [`« ${h.text} » (${h.who})`, { mark: 'no', note: `heard: « ${h.text} »` }]),
    ["Can't tell", { mark: 'unsure', note: ans?.note ?? '' }],
  ];
  const chosen = (a: Ans) => ans?.mark === a.mark && (a.mark === 'unsure' || ans?.note === a.note);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      if (e.key === ' ') {
        e.preventDefault();
        play();
      } else if (/^[1-9]$/.test(e.key) && options[Number(e.key) - 1]) {
        onAnswer(options[Number(e.key) - 1][1]);
        onNext();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') onNext();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  return (
    <div>
      <p className="text-[13px] text-ink-500">
        Doubtful hearing at <span className="font-semibold text-ink-800">{clock(at)}</span>
        {check.exact ? ' (time from the Whisper words)' : ' (approximate time: listen a little wider)'} · what does he say at the
        highlighted place?
      </p>
      <p className="mt-3 max-w-[52em] rounded-md border border-ink-200 bg-white p-3 text-[16px] leading-relaxed text-ink-700">
        … {words.slice(0, -1).join(' ')} <mark className="rounded bg-amber-200 px-1 font-semibold text-ink-900">{doubtful} [?]</mark>{' '}
        {check.ctx?.after} …
      </p>
      {tape ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" className="rounded-md bg-brand-700 px-3 py-1.5 text-[13px] font-semibold text-white" onClick={() => play()}>
            ▶ Play {span} s around it (space)
          </button>
          <button
            type="button"
            className="rounded-md border border-ink-300 px-2.5 py-1.5 text-[12.5px]"
            onClick={() => play(at - lead - 10, span + 10)}
          >
            Start 10 s earlier
          </button>
          <audio ref={audio} controls preload="auto" src={tape.src} className="h-8 min-w-[16rem] flex-1" />
        </div>
      ) : (
        <p className="mt-3 text-[12.5px] text-ink-500">
          No tape file mapped for this side:{' '}
          <a
            className="text-brand-700 underline"
            href={`https://www.youtube.com/watch?v=${doc.video}&t=${Math.max(0, Math.floor(at) - lead)}s`}
            target="_blank"
            rel="noreferrer"
          >
            listen on YouTube from {clock(Math.max(0, at - lead))}
          </a>
          .
        </p>
      )}
      <div className="mt-3 grid max-w-[52em] gap-1.5">
        {options.map(([label, a], i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              onAnswer(a);
              onNext();
            }}
            className={`rounded-md border px-3 py-1.5 text-left text-[13.5px] ${
              chosen(a) ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-300 bg-white text-ink-800 hover:border-brand-500'
            }`}
          >
            <span className="mr-2 text-ink-400">{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <textarea
        className="mt-2 w-full max-w-[52em] rounded-md border border-ink-300 p-2 text-[13px]"
        rows={1}
        placeholder="Something else: type what you hear"
        value={ans?.note ?? ''}
        onChange={(e) => onNote(e.target.value)}
      />
      <p className="mt-1 text-[12px] text-ink-500">
        Keys: space plays, 1–{options.length} answers and moves on, → skips. Transcript side: transcripts-buffalo/ (local).
      </p>
    </div>
  );
}

/** The page image with the words in question framed: zoomed on them, or whole. */
function Framed({ src, box, zoomed }: { src: string; box: [number, number, number, number]; zoomed: boolean }) {
  const [ratio, setRatio] = useState(1.41);
  const [x0, y0, x1, y1] = box;
  // The view spans the frame and some context: at least two fifths of the page's width.
  const w = zoomed ? Math.min(1, Math.max(0.4, x1 - x0 + 0.2)) : 1;
  const left = Math.min(1 - w, Math.max(0, (x0 + x1) / 2 - w / 2));
  const h = zoomed ? Math.min(1, Math.max((w / ratio) * 0.4, y1 - y0 + 0.05)) : 1;
  const top = Math.min(1 - h, Math.max(0, (y0 + y1) / 2 - h / 2));
  const pct = (v: number) => `${v * 100}%`;
  return (
    <div className="relative w-full overflow-hidden rounded-md border border-ink-200 bg-white" style={{ aspectRatio: `${w} / ${h * ratio}` }}>
      <img
        src={src}
        alt="Page du journal"
        className="absolute max-w-none"
        style={{ width: pct(1 / w), left: pct(-left / w), top: pct(-top / h) }}
        onLoad={(e) => setRatio(e.currentTarget.naturalHeight / e.currentTarget.naturalWidth)}
      />
      <div
        className="absolute rounded-sm border-2 border-violet-600"
        style={{ left: pct((x0 - 0.004 - left) / w), top: pct((y0 - 0.003 - top) / h), width: pct((x1 - x0 + 0.008) / w), height: pct((y1 - y0 + 0.006) / h) }}
      />
    </div>
  );
}

/** One pointed question on a page of the journal: the words framed, two readings, one click to answer
 * and move on. « Ni l'une ni l'autre » waits for the reading to be typed. */
function Pointed({ check, ans, onAnswer, onNext }: { check: Check; ans?: Ans; onAnswer: (a: Ans) => void; onNext: () => void }) {
  const [whole, setWhole] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const other = `autre lecture : ${check.alternative}`;
  const options: [string, Ans, boolean][] = [
    ['Notre lecture est bonne', { mark: 'yes', note: '' }, true],
    ["L'autre lecture est bonne", { mark: 'no', note: other }, true],
    ["Ni l'une ni l'autre", { mark: 'no', note: ans?.note === other ? '' : (ans?.note ?? '') }, false],
    ['Je ne peux pas dire', { mark: 'unsure', note: '' }, true],
  ];
  const chosen = [ans?.mark === 'yes', ans?.mark === 'no' && ans.note === other, ans?.mark === 'no' && ans.note !== other, ans?.mark === 'unsure'];
  const pick = (i: number) => {
    onAnswer(options[i][1]);
    if (options[i][2]) onNext();
    else field.current?.focus();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (/^(TEXTAREA|INPUT)$/.test((e.target as HTMLElement)?.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key)) {
        e.preventDefault();
        pick(Number(e.key) - 1);
      } else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  return (
    <div className="max-w-[60rem]">
      <p className="text-[17px] font-semibold leading-relaxed text-ink-900">{check.q}</p>
      <p className="mt-1 text-[13px] text-ink-600">
        Page {check.page} · {check.where}
      </p>
      <div className="mt-3">{check.image && check.box && <Framed src={check.image} box={check.box} zoomed={!whole} />}</div>
      <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[14.5px]">
        <dt className="text-ink-500">Notre lecture</dt>
        <dd className="font-semibold text-ink-900">{check.ours}</dd>
        <dt className="text-ink-500">Autre lecture</dt>
        <dd className="text-ink-900">{check.alternative}</dd>
      </dl>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map(([label], i) => (
          <button
            key={label}
            type="button"
            onClick={() => pick(i)}
            className={`rounded-md border px-3 py-1.5 text-[13.5px] font-medium ${
              chosen[i] ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-300 bg-white text-ink-800 hover:border-brand-500'
            }`}
          >
            <span className={`mr-1.5 ${chosen[i] ? 'text-white/70' : 'text-ink-400'}`}>{i + 1}</span>
            {label}
          </button>
        ))}
        <button type="button" onClick={onNext} className="rounded-md px-3 py-1.5 text-[13.5px] text-ink-600 hover:text-ink-900">
          Passer →
        </button>
        <button type="button" onClick={() => setWhole(!whole)} className="rounded-md px-3 py-1.5 text-[13.5px] text-brand-700 underline">
          {whole ? 'Revenir au cadre' : 'Voir la page entière'}
        </button>
      </div>
      <textarea
        ref={field}
        className="mt-2 w-full rounded-md border border-ink-300 p-2 text-[13px]"
        rows={1}
        placeholder="Autre chose : recopiez ce que vous lisez dans le cadre"
        value={ans?.note === other ? '' : (ans?.note ?? '')}
        onChange={(e) => onAnswer({ mark: ans?.mark ?? 'no', note: e.target.value })}
      />
      <p className="mt-1 text-[12px] text-ink-500">Clavier : 1 à 4 pour répondre et passer à la suivante, → pour passer.</p>
    </div>
  );
}

export function BourbakiReview() {
  const [r, setR] = useState<Review | null>(null);
  const [err, setErr] = useState(false);
  const [s, setS] = useState<Store>(load);
  const [docId, setDocId] = useState<string>('');
  const [checkId, setCheckId] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [showMinor, setShowMinor] = useState(false);

  useEffect(() => {
    // no-store: the file is edited between sessions, and a cached copy would show answered checks again.
    fetch('/transcripts-bourbaki/review.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((j: Review) => {
        setR(j);
        // Open on the first question still to answer.
        const saved = load();
        const open = (c: Check) => !c.minor && !saved[c.id]?.mark;
        const d = j.docs.find((x) => x.checks.some(open)) ?? j.docs[0];
        setDocId(d?.id ?? '');
        setCheckId((d?.checks.find(open) ?? d?.checks[0])?.id ?? '');
      })
      .catch(() => setErr(true));
  }, []);

  if (err)
    return (
      <p className="mt-6 text-[14px] text-ink-600">
        No local review file (public/transcripts-bourbaki/review.json). The Bourbaki checks exist only on a machine that holds the
        transcriptions.
      </p>
    );
  if (!r) return <p className="mt-6 text-[14px] text-ink-500">Loading…</p>;
  const minorCount = r.docs.reduce((n, d) => n + d.checks.filter((c) => c.minor).length, 0);
  const rv: Review = showMinor
    ? r
    : { ...r, docs: r.docs.map((d) => ({ ...d, checks: d.checks.filter((c) => !c.minor) })).filter((d) => d.checks.length) };
  if (!rv.docs.length) return <p className="mt-6 text-[14px] text-ink-600">No checks left: every doubtful reading has been answered.</p>;

  const doc = rv.docs.find((d) => d.id === docId) ?? rv.docs[0];
  const check = doc.checks.find((c) => c.id === checkId) ?? doc.checks[0];
  const tape = doc.audio?.find((a) => (check.t ?? 0) >= a.start && (check.t ?? 0) < a.end);
  const tapeAt = tape ? Math.round((check.t ?? 0) - tape.start) : 0;
  const set = (id: string, patch: Partial<Ans>) => {
    const next = { ...s, [id]: { ...s[id], ...patch } };
    setS(next);
    save(next);
  };
  // The next unanswered check of the document, else the next document's first.
  const next = () => {
    const i = doc.checks.findIndex((c) => c.id === check.id);
    const inDoc = doc.checks.slice(i + 1).find((c) => !s[c.id]?.mark);
    if (inDoc) return setCheckId(inDoc.id);
    // The journal is a list of its own: its last question does not lead into the recordings; what was
    // passed over earlier comes back.
    const d = [...rv.docs.slice(rv.docs.indexOf(doc) + 1), ...rv.docs.slice(0, rv.docs.indexOf(doc) + 1)].find(
      (x) => Boolean(x.dir) === Boolean(doc.dir) && x.checks.some((c) => c.id !== check.id && !s[c.id]?.mark),
    );
    if (!d) return;
    setDocId(d.id);
    setCheckId(d.checks.find((c) => c.id !== check.id && !s[c.id]?.mark)?.id ?? d.checks[0].id);
  };
  const fr = Boolean(doc.dir);
  const journal = rv.docs.filter((d) => d.dir).flatMap((d) => d.checks);
  const journalDone = journal.filter((c) => s[c.id]?.mark).length;
  const total = rv.docs.reduce((n, d) => n + d.checks.length, 0);
  const answered = rv.docs.reduce((n, d) => n + d.checks.filter((c) => s[c.id]?.mark).length, 0);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown(rv, s));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* no clipboard permission */
    }
  };
  const btn = (on: boolean) =>
    `rounded-md border px-2.5 py-1 text-[12.5px] font-medium transition ${
      on ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-300 bg-white text-ink-800 hover:border-brand-500'
    }`;

  return (
    <div className="mt-6">
      <p className="max-w-[48em] text-[14px] leading-relaxed text-ink-700">
        {fr
          ? 'Lisez les mots du cadre violet et choisissez une lecture : la question suivante arrive aussitôt. À la fin, copiez les réponses dans la conversation. Rien ne quitte cette machine.'
          : `The doubtful readings of the local transcriptions: the journal Survivre et vivre, Bourbaki rédactions, Buffalo lectures, Quillen notebooks and IHÉS items of the Illusie fonds. Each check shows the facsimile at its page, or plays the recording from its second, beside the transcription; answer, add a word if needed, then copy the answers into the chat. This tab exists only on the dev server.`}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
        <span className="text-ink-500">
          {fr
            ? `${journalDone} réponses sur ${journal.length}${journalDone === journal.length ? ' : c’est fini, copiez les réponses' : ''}`
            : `${answered} of ${total} answered`}
        </span>
        <button type="button" className={btn(false)} onClick={copy}>
          {copied ? (fr ? 'Copié' : 'Copied') : fr ? 'Copier les réponses' : 'Copy all answers as Markdown'}
        </button>
        {minorCount > 0 && (
          <button type="button" className={btn(showMinor)} onClick={() => setShowMinor(!showMinor)}>
            {fr
              ? `${showMinor ? 'Masquer' : 'Afficher'} les relectures facultatives (${r.docs.filter((d) => d.dir).reduce((n, d) => n + d.checks.filter((c) => c.minor).length, 0)})`
              : `${showMinor ? 'Hide' : 'Show'} minor doubts (${minorCount})`}
          </button>
        )}
      </div>

      <div className="relative left-1/2 mt-4 grid w-[min(92vw,110rem)] -translate-x-1/2 gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="Rédactions" className="grid content-start gap-3">
          {rv.docs.map((d) => (
            <div key={d.id}>
              <button
                type="button"
                className={`text-left text-[13px] font-semibold ${d.id === doc.id ? 'text-brand-700' : 'text-ink-800'}`}
                onClick={() => {
                  setDocId(d.id);
                  setCheckId(d.checks[0].id);
                }}
              >
                {d.title}
              </button>
              {d.id === doc.id && (
                <ol className="mt-1 grid gap-0.5 pl-3">
                  {d.checks.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => setCheckId(c.id)}
                        className={`text-left text-[12.5px] ${c.id === check.id ? 'font-semibold text-ink-900' : 'text-ink-600'}`}
                      >
                        {s[c.id]?.mark ? '✓ ' : '· '}
                        {c.t !== undefined ? `${Math.floor(c.t / 60)}:${String(c.t % 60).padStart(2, '0')}` : `p. ${c.page}`} —{' '}
                        {c.label ?? c.id.split('-').slice(1).join('-')}
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </nav>

        <section className="order-first lg:order-none">
          {doc.video && check.ctx ? (
            <Hearing
              key={check.id}
              doc={doc}
              check={check}
              ans={s[check.id]}
              onAnswer={(a) => set(check.id, a)}
              onNote={(note) => set(check.id, { note, mark: s[check.id]?.mark ?? 'no' })}
              onNext={() => {
                const i = doc.checks.findIndex((c) => c.id === check.id);
                const nxt = doc.checks.slice(i + 1).find((c) => !s[c.id]?.mark) ?? doc.checks[i + 1];
                if (nxt) setCheckId(nxt.id);
              }}
            />
          ) : check.box && check.image ? (
            <Pointed key={check.id} check={check} ans={s[check.id]} onAnswer={(a) => set(check.id, a)} onNext={next} />
          ) : (
            <>
          <p className="text-[15px] leading-relaxed text-ink-900">
            <span className="font-semibold">
              {doc.video && check.t !== undefined
                ? `${Math.floor(check.t / 60)}:${String(check.t % 60).padStart(2, '0')}`
                : `p. ${check.page}`}
              .
            </span>{' '}
            <Question text={check.q} />
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(fr ? MARKS_FR : MARKS).map(([m, label]) => (
              <button
                key={m}
                type="button"
                className={btn(s[check.id]?.mark === m)}
                onClick={() => {
                  set(check.id, { mark: m });
                  // « No » waits for the correction to be typed.
                  if (m !== 'no') next();
                }}
              >
                {label}
              </button>
            ))}
            <button type="button" className={btn(false)} onClick={next}>
              {fr ? 'Suivant →' : 'Next →'}
            </button>
          </div>
          <textarea
            className="mt-2 w-full rounded-md border border-ink-300 p-2 text-[13px]"
            rows={2}
            placeholder={fr ? 'Ce que vous lisez sur la page' : 'What you read (a few words)'}
            value={s[check.id]?.note ?? ''}
            onChange={(e) => set(check.id, { note: e.target.value })}
          />
          {doc.video && tape ? (
            <>
              <p className="mt-1 text-[12px] text-ink-500">
                Tape from {Math.floor(tapeAt / 60)}:{String(tapeAt % 60).padStart(2, '0')} ({decodeURIComponent(tape.src.split('/').pop() ?? '')}) ·{' '}
                <a
                  className="text-brand-700 underline"
                  href={`https://www.youtube.com/watch?v=${doc.video}&t=${check.t ?? 0}s`}
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube from {Math.floor((check.t ?? 0) / 60)}:{String((check.t ?? 0) % 60).padStart(2, '0')}
                </a>{' '}
                · the transcript is in transcripts-buffalo/ (local).
              </p>
              <audio
                key={`a-${doc.id}-${check.t}`}
                controls
                preload="metadata"
                src={`${tape.src}#t=${Math.max(0, tapeAt - 5)}`}
                className="mt-3 w-full max-w-3xl"
              />
            </>
          ) : doc.video ? (
            <>
              <p className="mt-1 text-[12px] text-ink-500">
                <a
                  className="text-brand-700 underline"
                  href={`https://www.youtube.com/watch?v=${doc.video}&t=${check.t ?? 0}s`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Listen from {Math.floor((check.t ?? 0) / 60)}:{String((check.t ?? 0) % 60).padStart(2, '0')} on YouTube
                </a>{' '}
                · the transcript is in transcripts-buffalo/ (local); start a few seconds early.
              </p>
              <iframe
                key={`v-${doc.id}-${check.t}`}
                title="Recording"
                src={`https://www.youtube.com/embed/${doc.video}?start=${Math.max(0, (check.t ?? 0) - 5)}`}
                allow="encrypted-media; picture-in-picture"
                className="mt-3 aspect-video w-full max-w-3xl rounded-md border border-ink-200"
              />
            </>
          ) : (
            <>
              <p className="mt-1 text-[12px] text-ink-500">
                <a className="text-brand-700 underline" href={`${doc.pdf}#page=${check.page}`} target="_blank" rel="noreferrer">
                  Facsimile, p. {check.page}
                </a>{' '}
                ·{' '}
                <a className="text-brand-700 underline" href={doc.item} target="_blank" rel="noreferrer">
                  {doc.notice ?? (doc.images ? 'IHÉS item' : doc.base ? 'Clay notice' : 'AHP notice')}
                </a>{' '}
                ·{' '}
                <a className="text-brand-700 underline" href={html(doc, check)} target="_blank" rel="noreferrer">
                  Transcription, batch {check.batch}
                </a>
              </p>
              {!doc.images && !doc.dir && <p className="mt-1 text-[12px] text-ink-500">
                p. {check.page} is the PDF page, the number the archive pencils top right. Some viewers ignore the page in the link and open
                at p. 1, which shows the start of the rédaction: go to p. {check.page} by hand.
              </p>}
              <div className="mt-3 grid gap-3 xl:grid-cols-2">
                {doc.images?.[check.page - 1] ? (
                  <div className="h-[80vh] overflow-auto rounded-md border border-ink-200 bg-white">
                    <img key={`i-${doc.id}-${check.page}`} src={doc.images[check.page - 1]} alt={`Facsimile, view ${check.page}`} className="w-full" />
                  </div>
                ) : (
                  <iframe
                    key={`f-${doc.id}-${check.page}`}
                    title="Facsimile"
                    src={`${doc.pdf}#page=${check.page}${doc.dir ? '&navpanes=0&view=FitH' : ''}`}
                    className="h-[80vh] w-full rounded-md border border-ink-200 bg-white"
                  />
                )}
                <iframe
                  key={`t-${doc.id}-${check.batch}-${doc.dir ? check.page : ''}`}
                  title="Transcription"
                  src={html(doc, check)}
                  className="h-[80vh] w-full rounded-md border border-ink-200 bg-white"
                />
              </div>
            </>
          )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
