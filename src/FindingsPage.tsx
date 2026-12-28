import { useEffect, useMemo, useRef, useState } from 'react';

import { useHashTarget } from './components/Anchors.tsx';
import { Footer, Header } from './components/Frame.tsx';
import { FINDINGS } from './content/findings.ts';
import { PROOFS } from './content/proofs.ts';
import leanCardsRaw from './content/lean-cards.json';
import { PLAIN } from './content/summary.ts';
import { FindingsChart } from './components/FindingsChart.tsx';
import { SeeAlso, ThreadsSection } from './components/Threads.tsx';
import { BY_ID } from './content/catalogue.ts';
import illusieRaw from './content/illusie.json';
import type { Finding, PlainItem } from './lib/types.ts';
import { notation } from './lib/notation.tsx';
import { CommentButton, commentData, useComments } from './components/Comments.tsx';
import type { CommentContext } from './lib/report.ts';

const SITE = 'https://grothendieck.commutator.io';

/** IHÉS items of the Fonds Grothendieck–Illusie, named by their own identifiers rather than a Montpellier cote. */
const ILLUSIE = new Map(
  (illusieRaw as unknown as { items: { id: string; title: string | null; date: string | null }[] }).items.map((i) => [i.id, i]),
);
const isIhes = (cote: string) => ILLUSIE.has(cote);
const shelfmark = (cote: string) => (isIhes(cote) ? `IHÉS ${cote}` : `Cote n° ${cote}`);
const coteInfo = (cote: string) => {
  const i = ILLUSIE.get(cote);
  if (i) return { title: i.title ?? '', date: i.date ?? '' };
  const c = BY_ID.get(cote);
  return c ? { title: c.title, date: c.date } : undefined;
};
const findingCtx = (n: Finding): CommentContext => ({
  kind: 'finding',
  label: `${isIhes(n.cote) ? `IHÉS ${n.cote}, views` : `n° ${n.cote}, pages`} ${n.pages}`,
  cote: n.cote,
  ref: n.id,
  details: [`**Pages** ${n.pages}`, `**Status** ${n.status}`],
  link: `${SITE}/findings/#${n.id}`,
});

/**
 * What the readings turned up that the inventory does not record.
 *
 * The page is a list of claims with a status attached, and the status is the
 * point. A page of findings without one would be a page of assertions, and
 * assertions about what other mathematicians did not do are the one thing this
 * project is in no position to make: the literature can be searched but never
 * exhausted, and almost nothing in the fonds is dated, so precedence is not
 * available to us about anyone.
 *
 * Hence two decisions that shape the layout. The status is a badge on every
 * row, never a footnote — a reader must not be able to take a candidate for a
 * result by skimming. And `matched` rows, the ones that turned out to be in
 * the books, stay on the page under their own heading rather than being
 * deleted: they are the evidence the list is pruned rather than grown, and
 * they save the next reader the search.
 *
 * Both survive the reworking below, which is about a third problem the first
 * two created. At forty-nine entries the page had become unreadable in a way
 * that had nothing to do with what it says: every row printed its four
 * apparatus fields at once, at one size, so the claim — the sentence a reader
 * came for — carried the same weight as the paragraph naming which section of
 * Johnstone to open. Three changes, in the order they matter:
 *
 *   - the rows are **grouped by shelfmark**, and a strip of chips indexes the
 *     folders and filters to one. Sixteen folders is too many to hold in the
 *     head while scrolling, and a reader who arrives from a commit message
 *     wants one of them;
 *   - `settle` — the one check that would decide a row — goes **behind a
 *     disclosure**. It is an instruction to whoever picks the row up, not a
 *     caveat, and the caveats all stay in the open: status, what the edition
 *     supplied, and what was searched are printed on every row as before,
 *     including when they are empty;
 *   - the prose is **capped at a measure**. The cards ran the width of the
 *     page, which at this size is ninety characters to the line; the site's
 *     own reading measure is 44em and the claim now respects it.
 */

const STATUS: Record<
  Finding['status'],
  { label: string; help: string; className: string }
> = {
  unsearched: {
    label: 'not looked up',
    help: 'Nobody has searched the literature for this yet, so it is still a question.',
    className: 'bg-ink-100 text-ink-600',
  },
  candidate: {
    label: 'candidate',
    help: 'Searched in the sources listed and not found there. Still provisional: the literature can never be exhausted.',
    className: 'bg-brand-100 text-brand-700',
  },
  matched: {
    /* An outline rather than a wash. Filled grey on filled grey made this
       indistinguishable from `not looked up` at a glance, which are the two
       statuses it matters most to tell apart: one is a question nobody has
       touched, the other is a question already answered. */
    label: 'in the literature',
    help: 'Looked up and found. Kept on the page so nobody searches for it twice.',
    className: 'border border-ink-300 text-ink-500',
  },
  refuted: {
    /* Killed like `matched`, but the opposite answer: not « already known »
       but « not true as written ». Printing the two alike would tell a reader
       a false statement is in the books. The site's warning ramp. */
    label: 'refuted',
    help: 'Shown false as stated, by a counterexample from the literature or one checked in the row. Kept so nobody takes it for a result.',
    className: 'bg-alerte-100 text-alerte-700',
  },
  confirmed: {
    /* The site's proofreading green, the one it already uses for a batch
       compared against the facsimile page by page. It meant the same thing
       here and was being spelled with a Tailwind default that belongs to no
       ramp on this site. */
    label: 'checked by a person',
    help: 'A human reader has verified this. No machine pass may set this status.',
    className: 'bg-relu-100 text-relu-700',
  },
};

const KIND: Record<Finding['kind'], string> = {
  mathematical: 'about the literature',
  codicological: 'about the object',
};

/**
 * « Most checkable first »: an order on what the rows already record, never
 * on a judgement of importance, which nothing in the data carries and which a
 * machine pass must not be seen to make. Mathematical before codicological;
 * then by status, a person's check first and a searched candidate before an
 * unsearched one; then the rows the plain-language summary restates; then the
 * rows the page carries alone before those where the edition supplied steps,
 * since there a mistake is likelier ours; then the more sources searched.
 * Ties keep the order of `findings.ts`.
 */
const STATUS_RANK: Record<Finding['status'], number> = {
  confirmed: 0,
  candidate: 1,
  unsearched: 2,
  matched: 3,
  refuted: 4,
};
const FEATURED = new Set(PLAIN.flatMap((p) => p.rows));

function byCheckable(a: Finding, b: Finding) {
  return (
    Number(a.kind !== 'mathematical') - Number(b.kind !== 'mathematical') ||
    STATUS_RANK[a.status] - STATUS_RANK[b.status] ||
    Number(!FEATURED.has(a.id)) - Number(!FEATURED.has(b.id)) ||
    Number(a.ours !== null) - Number(b.ours !== null) ||
    b.literature.length - a.literature.length
  );
}

/** Shelfmarks in the order the entries first mention them. */
function cotesOf(list: Finding[]) {
  const seen: string[] = [];
  for (const n of list) if (!seen.includes(n.cote)) seen.push(n.cote);
  return seen;
}

function Badge({ n }: { n: Finding }) {
  const s = STATUS[n.status];
  return (
    <span
      title={s.help}
      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${s.className}`}
    >
      {s.label}
    </span>
  );
}

/**
 * One apparatus line.
 *
 * The label sits in a fixed column on wide screens and above the text on
 * narrow ones. `muted` is for the two cases that print a sentence saying
 * nothing was recorded — those must stay on the page, because an absent line
 * reads as an oversight where the point is that somebody looked and found
 * nothing to say.
 */
function Field({
  label,
  muted,
  children,
}: {
  label: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="sm:flex sm:gap-4">
      <dt className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-ink-400 sm:w-[9rem] sm:pt-px sm:text-[12.5px] sm:font-normal sm:normal-case sm:tracking-normal">
        {label}
      </dt>
      <dd className={`max-w-[44em] ${muted ? 'text-ink-400' : 'text-ink-700'}`}>{children}</dd>
    </div>
  );
}

/**
 * The shelfmark and the folder's title are on the group heading above, not
 * here. Repeating them on every card cost two lines of forty-nine cards to
 * say what the reader had just read. `scroll-mt-16` is what keeps that
 * heading on screen when someone arrives on a card by its identifier — the
 * one case where the card would otherwise be alone at the top of the window
 * with nothing naming its folder.
 */
function Row({ n, withCote }: { n: Finding; withCote?: boolean }) {
  const c = withCote ? coteInfo(n.cote) : undefined;
  return (
    <li id={n.id} className="card group scroll-mt-16 p-5" {...commentData(findingCtx(n))}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        {/* Without the group heading above, the card has to name its folder
            itself — the one case where the repetition the heading saves is
            the only place the shelfmark appears. */}
        {withCote && (
          <span className="tabular text-[12.5px] font-semibold text-ink-700" title={c?.title}>
            {shelfmark(n.cote)}
          </span>
        )}
        <span className="tabular text-[12.5px] font-semibold text-ink-700">
          {isIhes(n.cote) ? 'views' : 'pages'} {n.pages}
        </span>
        <Badge n={n} />
        <span className="text-[10px] uppercase tracking-wide text-ink-400">{KIND[n.kind]}</span>
        {/* The identifier is what a commit message or an issue cites, so it
            has to be reachable from the page it names. Hidden until hover so
            that forty-nine of them do not sit in the margin shouting. It comes
            before the comment button: invisible, it still takes its width, and
            after the button it pushed the button towards the middle of the row. */}
        <a
          href={`#${n.id}`}
          className="select-none text-[11px] text-ink-300 opacity-0 transition-opacity hover:text-brand-600 focus:opacity-100 group-hover:opacity-100"
          aria-label={`Link to ${n.id}`}
        >
          #{n.id}
        </a>
        <CommentButton scope="findings" ctx={findingCtx(n)} text={n.claim} className="ml-auto" />
      </div>

      <p className="mt-3 max-w-[42em] text-[15.5px] leading-relaxed text-ink-900">
        {notation(n.claim)}
      </p>

      <dl className="mt-3.5 space-y-2 border-t border-ink-100 pt-3.5 text-[13px] leading-relaxed">
        <Field label="What it rests on">{notation(n.basis)}</Field>

        {/* Printed even when null. A reader has to be able to tell "the page
            carries this alone" from "nobody said", and an absent row says the
            second while meaning the first. */}
        <Field label="Ours, not his" muted={!n.ours}>
          {n.ours ? notation(n.ours) : 'Nothing: the page carries the statement alone.'}
        </Field>

        {n.lean && (
          <Field label="Proved in Lean">
            {notation(n.lean.found)}{' '}
            <a href={`https://github.com/Commutator-IO/GrothendieckArchivesProofs/blob/main/${n.lean.file.replace(/^lean\//, '')}`} className="text-brand-700 hover:underline">
              {n.lean.file.replace('lean/', '')}
            </a>
            . The statement holds as written; whether it is in the literature is still the question below.
          </Field>
        )}

        <Field label="Searched" muted={n.literature.length === 0}>
          {n.literature.length ? (
            <ul className="space-y-0.5">
              {n.literature.map((l) => (
                <li key={l}>{notation(l)}</li>
              ))}
            </ul>
          ) : (
            'Nothing yet.'
          )}
        </Field>
      </dl>

      {/* Folded, and only this one. It is an instruction to whoever picks the
          row up rather than a qualification of the claim — every qualification
          is above, in the open. Unfolded it is routinely the longest text on
          the card, and forty-nine of them turned the page into a wall. */}
      <details className="mt-3 border-t border-ink-100 pt-3">
        <summary className="cursor-pointer list-none text-[12.5px] text-ink-500 transition-colors marker:content-none hover:text-brand-700">
          <span aria-hidden="true" className="mr-1.5 inline-block text-ink-400">
            ▸
          </span>
          What would settle it
        </summary>
        <p className="mt-2 max-w-[44em] text-[13px] leading-relaxed text-ink-700">
          {notation(n.settle)}
        </p>
      </details>

      <SeeAlso id={n.id} />
    </li>
  );
}

/** The rows of one shelfmark, under a heading that names the folder once. */
function CoteGroup({ cote, rows, total }: { cote: string; rows: Finding[]; total: number }) {
  const c = coteInfo(cote);
  return (
    <section className="mt-6 first:mt-3">
      <h3 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="tabular text-[13.5px] font-semibold text-ink-800">{shelfmark(cote)}</span>
        {c && <span className="text-[12.5px] text-ink-500">{c.title}</span>}
        {c && <span className="tabular text-[12px] text-ink-400">{c.date}</span>}
        <span className="tabular text-[12px] text-ink-400">
          · {total} {total === 1 ? 'finding' : 'findings'}
        </span>
      </h3>
      <ul className="mt-2.5 space-y-3">
        {rows.map((n) => (
          <Row key={n.id} n={n} />
        ))}
      </ul>
    </section>
  );
}

/**
 * One section of the list — open, found, refuted — showing only the rows of
 * the current page, `all` being the section's rows across every page. The
 * counts in the headings are the section's and the folder's whole totals, so
 * paging never makes a folder look as if it had fewer findings than it has.
 */
function Section({
  title,
  note,
  rows,
  all,
  flat,
}: {
  title: string;
  note?: string;
  rows: Finding[];
  all: Finding[];
  flat?: boolean;
}) {
  if (rows.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
        {title} — {all.length}
      </h2>
      {note && (
        <p className="mt-2 max-w-[44em] text-[13.5px] leading-relaxed text-ink-500">{note}</p>
      )}
      {flat ? (
        <ul className="mt-3 space-y-3">
          {[...rows].sort(byCheckable).map((n) => (
            <Row key={n.id} n={n} withCote />
          ))}
        </ul>
      ) : (
        cotesOf(rows).map((cote) => (
          <CoteGroup
            key={cote}
            cote={cote}
            rows={rows.filter((n) => n.cote === cote)}
            total={all.filter((n) => n.cote === cote).length}
          />
        ))
      )}
    </section>
  );
}

/**
 * The plain-language summary (#29): a dozen rows restated for a reader who is
 * not a specialist, above the list they come from.
 *
 * Every figure in the preamble is counted from `FINDINGS`, and every badge is
 * read from the rows an item restates, so the summary cannot drift from the
 * list. The caveats are printed on each item and not only here — a reader who
 * arrives on one item by its anchor must not be able to miss them.
 */
function PlainSummary() {
  const maths = FINDINGS.filter((n) => n.kind === 'mathematical');
  const count = (s: Finding['status']) => maths.filter((n) => n.status === s).length;
  const surveyed = cotesOf(FINDINGS).length;

  return (
    <section id="in-plain-words" className="mt-10 scroll-mt-16">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
        In plain words — {PLAIN.length} items
      </h2>
      <div className="mt-2 max-w-[44em] space-y-2 text-[14px] leading-relaxed text-ink-600">
        <p>
          A dozen items from the list below, restated for readers outside the field. They
          were chosen because they can be stated simply and are worth checking; the order is
          not a ranking of importance. Every one is a <strong>hypothesis, not a result</strong>: a
          language model flagged a statement that might not be in the literature, and
          nobody has yet shown that it is not.
        </p>
        <p>
          Of the {maths.length} mathematical rows on this page, {count('candidate')} have
          been looked up and not found, {count('unsearched')} have not been looked up at
          all, {count('matched')} turned out to be in the books
          {count('refuted') > 0 && <>, and {count('refuted')} turned out to be false as stated</>}.
          The survey covers{' '}
          {surveyed} folders. Nobody has looked at the other transcribed folders, and this
          page says nothing about them.
        </p>
        <p>
          <a href="#full-list" className="text-brand-700 underline underline-offset-2">
            Skip to the full list, its search and its order ↓
          </a>
        </p>
      </div>
      <ol className="mt-5 space-y-2">
        {PLAIN.map((p) => (
          <PlainCard key={p.id} p={p} />
        ))}
      </ol>
    </section>
  );
}

function PlainCard({ p }: { p: PlainItem }) {
  const rows = p.rows
    .map((id) => FINDINGS.find((n) => n.id === id))
    .filter((n): n is Finding => n !== undefined);
  // One badge per status present, so two rows that agree print one badge.
  const statuses = [...new Set(rows.map((n) => n.status))];
  const c = BY_ID.get(p.cote);
  const plainCtx: CommentContext = {
    kind: 'plain',
    label: `« ${p.title} », n° ${p.cote}`,
    cote: p.cote,
    ref: `plain-${p.id}`,
    details: [`**Rows** ${p.rows.join(', ')}`],
    link: `${SITE}/findings/#plain-${p.id}`,
  };

  return (
    <li id={`plain-${p.id}`} className="card scroll-mt-16" {...commentData(plainCtx)}>
      {/* Folded to one line, so the eleven items fit on a screen and the list
          and its search are not a dozen screens down. The claim and its
          caveats open together: nothing can be read without the other. */}
      <details className="group/plain">
        <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-3 gap-y-1.5 px-5 py-3.5 marker:content-none">
          <span aria-hidden="true" className="inline-block text-ink-400 transition-transform group-open/plain:rotate-90">
            ▸
          </span>
          <span className="text-[15px] font-semibold leading-snug text-ink-900">{p.title}</span>
          <span className="tabular text-[12px] text-ink-500" title={c?.title}>
            cote {p.cote}
          </span>
          {statuses.map((s) => (
            <span
              key={s}
              title={STATUS[s].help}
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${STATUS[s].className}`}
            >
              {STATUS[s].label}
            </span>
          ))}
        </summary>
        <div className="px-5 pb-5">
          {c && <p className="text-[12px] text-ink-500">{c.title}</p>}
          <p className="mt-2 max-w-[42em] text-[15px] leading-relaxed text-ink-800">{p.what}</p>
          <dl className="mt-3.5 space-y-2 border-t border-ink-100 pt-3.5 text-[13px] leading-relaxed">
            <Field label="Ours, not his">{p.ours}</Field>
            <Field label="What would settle it">{p.settle}</Field>
            <Field label="Caveats" muted>
              First pass by a language model; not checked against the leaves by a person; in
              any dispute the transcription governs. Nothing here says who was first.
            </Field>
          </dl>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-1 text-[12.5px] text-ink-500">
            <CommentButton scope="findings" ctx={plainCtx} text={`${p.title}. ${p.what}`} className="order-last ml-auto" />
            {rows.length === 1 ? 'The row in full: ' : 'The rows in full: '}
            {rows.map((n, i) => (
              <span key={n.id}>
                {i > 0 && ', '}
                <a href={`#${n.id}`} className="text-brand-700 underline underline-offset-2">
                  {n.id}
                </a>
              </span>
            ))}
          </p>
        </div>
      </details>
    </li>
  );
}

const PAGE = 10;

/** Previous · 11–20 of 143 · Next. Rendered above and below the list. */
function Pager({
  page,
  count,
  onPage,
}: {
  page: number;
  count: number;
  onPage: (p: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(count / PAGE));
  if (pages <= 1) return null;
  const from = page * PAGE + 1;
  const to = Math.min(count, (page + 1) * PAGE);
  const btn =
    'rounded-full px-3 py-1 text-[12.5px] transition-colors disabled:cursor-default disabled:opacity-40 bg-ink-100 text-ink-700 hover:enabled:bg-ink-200';
  return (
    <nav aria-label="Pages of findings" className="mt-6 flex items-center gap-3">
      <button type="button" className={btn} disabled={page === 0} onClick={() => onPage(page - 1)}>
        ← Previous
      </button>
      <span className="tabular text-[12.5px] text-ink-500">
        {from}–{to} of {count}
        <span className="text-ink-400"> · page {page + 1} of {pages}</span>
      </span>
      <button type="button" className={btn} disabled={page >= pages - 1} onClick={() => onPage(page + 1)}>
        Next →
      </button>
    </nav>
  );
}

/**
 * The statements of the readings proved in Lean. The one check on this page
 * that needs no second reader, and the narrowest: a proof says the reading's
 * statement holds, under the hypotheses written and those alone — not that
 * the reading is what the page says.
 */
// A card on an IHÉS item names it by its identifier and opens it on the Illusie tab.
// A card not tied to a folder (Venken's example, asked in Buffalo) carries its own label and link.
const proofCote = (p: (typeof PROOFS)[number]) => p.cote ?? (isIhes(p.folder) ? `IHÉS ${p.folder}` : `n° ${p.folder}`);
// A card may span several pages (« 12–13 », « 11, 14–15 »): the link opens the first one, as the
// reader takes a single page in its fragment (components/Reader.tsx).
const firstPage = (page: string) => /\d+/.exec(page)?.[0] ?? '1';
const proofHref = (p: (typeof PROOFS)[number]) =>
  p.href ?? (isIhes(p.folder) ? `/illusie/#${p.folder}/${p.batch}/p${parseInt(p.page, 10)}` : `/fonds/#${p.folder}/${p.batch}/p${firstPage(p.page)}`);
// Where each card's theorems are: file and line at the commit of GrothendieckArchivesProofs the links
// were made from (scripts/lean-lines.mjs). A theorem not found there links to the card's file on main.
const LEAN_CARDS = leanCardsRaw as unknown as { sha: string; paths: string[]; cards: Record<string, Record<string, [number, number]>> };
const PROOFS_REPO = 'https://github.com/Commutator-IO/GrothendieckArchivesProofs';
const proofFile = (p: (typeof PROOFS)[number]) => p.lean.replace(/^lean\//, '');
const theoremHref = (p: (typeof PROOFS)[number], t: string) => {
  const hit = LEAN_CARDS.cards[proofFile(p)]?.[t];
  return hit ? `${PROOFS_REPO}/blob/${LEAN_CARDS.sha}/${LEAN_CARDS.paths[hit[0]]}#L${hit[1]}` : `${PROOFS_REPO}/blob/main/${proofFile(p)}`;
};
const proofCtx = (p: (typeof PROOFS)[number]): CommentContext => ({
  kind: 'proof',
  label: `${proofCote(p)} · ${p.name}`,
  cote: p.folder,
  batch: p.batch,
  ref: p.lean,
  details: [`**Pages** ${p.page}`, `**Theorems** ${p.theorems.map((t) => `\`${t}\``).join(', ')}`, `**Verdict** ${[p.verdict].flat().join('; ')}`],
  link: `${SITE}/findings/#lean`,
});

function ProvedInLean() {
  const link = 'text-brand-700 underline decoration-brand-200 underline-offset-2';
  // Ten cards at a time, as the list below: ninety-two folders already.
  const [page, setPage] = useState(0);
  const shown = PROOFS.slice(page * PAGE, (page + 1) * PAGE);
  const turn = (p: number) => {
    setPage(p);
    document.getElementById('lean')?.scrollIntoView({ block: 'start' });
  };
  return (
    <section id="lean" className="mt-10 scroll-mt-16">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Proved in Lean</h2>
      <p className="mt-2 max-w-[44em] text-[13.5px] leading-relaxed text-ink-600">
        Where a reading states something crisp in commutative algebra, finite combinatorics or
        elementary category theory, the statement is proved in the Lean proof assistant against
        mathlib, as the reading gives it, with no hypothesis added. This checks the reading’s
        mathematics (a false statement, a hidden hypothesis, a hypothesis that is not needed),
        never its fidelity to the page. The statements with their proofs written out are in{' '}
        <a href="/article/grothendieck-lean.pdf" className={link}>
          a PDF (in French)
        </a>
        ; the Lean files in{' '}
        <a href="https://github.com/Commutator-IO/GrothendieckArchivesProofs" className={link}>
          GrothendieckArchivesProofs
        </a>
        , checked on every change.
      </p>
      <div className="mt-4 space-y-3">
        {shown.map((p) => (
          <article key={`${p.lean}#${p.page}#${p.name}`} className="card px-4 py-3" {...commentData(proofCtx(p))}>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <a href={proofHref(p)} className="text-[14px] font-semibold text-ink-900 hover:text-brand-700">
                {proofCote(p)} · {p.name}
              </a>
              <span className="text-[12.5px] text-ink-500">{coteInfo(p.folder)?.title.replace(/\s*:.*$/, '')}</span>
              <CommentButton scope="findings" ctx={proofCtx(p)} text={p.statement} className="ml-auto" />
              <span className="rounded-full bg-ink-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                {[p.verdict].flat().join(' · ')}
              </span>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-800">{notation(p.statement)}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-600">
              <span className="font-semibold text-ink-700">What the proof found. </span>
              {notation(p.found)}
            </p>
            <p className="mt-2 text-[12px] text-ink-400 [overflow-wrap:anywhere]">
              <a href={`${PROOFS_REPO}/blob/main/${proofFile(p)}`} className="hover:text-brand-700">
                {p.lean}
              </a>{' '}
              ·{' '}
              {p.theorems.map((t) => (
                <a key={t} href={theoremHref(p, t)} title="Open this theorem at its line" className="mr-1.5 inline-block max-w-full hover:text-brand-700">
                  <code className="text-[11.5px] [overflow-wrap:anywhere]">{t}</code>
                </a>
              ))}
            </p>
          </article>
        ))}
      </div>
      <Pager page={page} count={PROOFS.length} onPage={turn} />
    </section>
  );
}

// The book-length manuscripts of the fonds that nobody has edited (the edited ones —
// Longue Marche §1–37, Pursuing Stacks I, the Dérivateurs, the Esquisse — are left
// out). Counts are read from FINDINGS, so the table follows the rows as they change.
const MANUSCRIPTS = [
  { title: 'Vers une géométrie des formes', when: 'June–July 1986', cotes: ['156-1', '156-2', '156-3', '156-4', '156-5', '156-6', '156-7', '156-8', '156-9'], note: 'the manuscript of the letter to Yamashita, 9 July 1986' },
  { title: 'La Longue Marche, after § 37', when: 'from 1981', cotes: ['140-2', '140-3', '140-4'], note: 'not transcribed yet; § 1–37 edited by Malgoire (1995)' },
  { title: 'Complexe de De Rham à puissances divisées', when: '1975–1976', cotes: ['136'], note: 'notes for a 1976 lecture at the IHÉS' },
  { title: 'Teichmülleries', when: '1981–1983', cotes: ['144'], note: '' },
  { title: "Structure à l'infini des M_{g,ν}", when: 'undated', cotes: ['147'], note: '' },
  { title: "Icosaèdres, bi-icosaèdres et algèbres d'Azumaya", when: '1982–1986', cotes: ['83'], note: '' },
  { title: 'Formes quadratiques', when: 'c. 1982–1986', cotes: ['84'], note: '' },
  { title: 'Quadriques affines, extensions quadratiques', when: 'from 1977', cotes: ['77'], note: '' },
];
const MS_COLUMNS = [
  { key: 'unsearched', label: 'Unsearched', test: (n: Finding) => n.kind === 'mathematical' && n.status === 'unsearched' },
  { key: 'candidate', label: 'Candidate', test: (n: Finding) => n.kind === 'mathematical' && n.status === 'candidate' },
  { key: 'matched', label: 'Matched', test: (n: Finding) => n.kind === 'mathematical' && n.status === 'matched' },
  { key: 'refuted', label: 'Refuted', test: (n: Finding) => n.kind === 'mathematical' && n.status === 'refuted' },
  { key: 'codicological', label: 'About the leaves', test: (n: Finding) => n.kind === 'codicological' },
  { key: 'lean', label: 'Proved in Lean', test: (n: Finding) => n.lean !== undefined },
] as const;

function UnpublishedManuscripts() {
  const rows = MANUSCRIPTS.map((m) => {
    const here = FINDINGS.filter((n) => m.cotes.includes(n.cote));
    const pages = m.cotes.reduce((a, c) => a + (BY_ID.get(c)?.pages ?? 0), 0);
    return { ...m, pages, counts: MS_COLUMNS.map((c) => here.filter(c.test).length), total: here.length };
  });
  const totals = MS_COLUMNS.map((_, i) => rows.reduce((a, r) => a + r.counts[i], 0));
  return (
    <section id="unpublished-manuscripts" className="mt-10 scroll-mt-16">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">Unpublished manuscripts</h2>
      <p className="mt-2 max-w-[44em] text-[13.5px] leading-relaxed text-ink-600">
        The folders that read as books rather than working notes, and that nobody has edited. The
        rows below are counted for each, by outcome; « proved in Lean » counts rows whose statement has
        a Lean proof, whatever their outcome. Pages are the inventory's. At the BnF, the{' '}
        <em>Géométrie élémentaire schématique</em> (1992, 549 leaves), <em>Trialité</em> (1995) and
        the <em>Notions de géographie combinatoire</em> (1996) are of the same kind, but are not
        transcribed.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-[12.5px]">
          <thead>
            <tr className="text-left text-ink-500">
              <th className="py-1 pr-3 font-semibold">Manuscript</th>
              <th className="py-1 pr-3 text-right font-semibold">Pages</th>
              {MS_COLUMNS.map((c) => (
                <th key={c.key} className="py-1 pr-3 text-right font-semibold">{c.label}</th>
              ))}
              <th className="py-1 text-right font-semibold">All rows</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.title} className="border-t border-ink-100 align-top">
                <td className="py-1 pr-3 text-ink-800">
                  <span className="font-semibold"><em>{notation(r.title)}</em></span>{' '}
                  <span className="text-ink-500">({r.when}) ·{' '}
                    {r.cotes.map((c, i) => (
                      <span key={c}>{i > 0 && ', '}<a href={`/fonds/#${c}`} className="hover:text-brand-700">{c}</a></span>
                    ))}
                  </span>
                  {r.note && <div className="text-[11.5px] text-ink-400">{r.note}</div>}
                </td>
                <td className="py-1 pr-3 text-right tabular-nums">{r.pages}</td>
                {r.counts.map((k, i) => (
                  <td key={MS_COLUMNS[i].key} className="py-1 pr-3 text-right tabular-nums">{k || '·'}</td>
                ))}
                <td className="py-1 text-right tabular-nums">{r.total}</td>
              </tr>
            ))}
            <tr className="border-t border-ink-300 font-semibold">
              <td className="py-1 pr-3 text-ink-800">All</td>
              <td className="py-1 pr-3 text-right tabular-nums">{rows.reduce((a, r) => a + r.pages, 0)}</td>
              {totals.map((k, i) => (
                <td key={MS_COLUMNS[i].key} className="py-1 pr-3 text-right tabular-nums">{k}</td>
              ))}
              <td className="py-1 text-right tabular-nums">{rows.reduce((a, r) => a + r.total, 0)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function FindingsPage() {
  useHashTarget();
  const commentRoot = useComments<HTMLElement>('findings', 'Findings');

  const [query, setQuery] = useState('');
  const [only, setOnly] = useState<string | null>(null);
  const [status, setStatus] = useState<Finding['status'] | null>(null);
  const [order, setOrder] = useState<'folder' | 'checkable'>('folder');

  const cotes = useMemo(() => {
    const counts = new Map<string, number>();
    for (const n of FINDINGS) counts.set(n.cote, (counts.get(n.cote) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const needle = query.trim().toLowerCase();
  const visible = FINDINGS.filter((n) => {
    if (only && n.cote !== only) return false;
    if (status && n.status !== status) return false;
    if (!needle) return true;
    // The whole row, not just the claim: a reader who remembers « Abhyankar »
    // or « Johnstone » has a handle on the basis or on the sources searched,
    // and neither is in the sentence at the top of the card.
    return `${n.cote} ${n.id} ${n.claim} ${n.basis} ${n.ours ?? ''} ${n.literature.join(' ')} ${n.settle}`
      .toLowerCase()
      .includes(needle);
  });

  const open = visible.filter((n) => n.status !== 'matched' && n.status !== 'refuted');
  const closed = visible.filter((n) => n.status === 'matched');
  const refuted = visible.filter((n) => n.status === 'refuted');

  // The list in the order it is read — open, then found, then refuted, each
  // grouped by folder or sorted by checkability — so that a page is ten
  // consecutive rows of what the reader would otherwise scroll through.
  const inOrder = (rows: Finding[]) =>
    order === 'checkable'
      ? [...rows].sort(byCheckable)
      : cotesOf(rows).flatMap((c) => rows.filter((n) => n.cote === c));
  const ordered = [...inOrder(open), ...inOrder(closed), ...inOrder(refuted)];
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(ordered.length / PAGE));
  const current = Math.min(page, pages - 1);
  const onPage = new Set(ordered.slice(current * PAGE, (current + 1) * PAGE).map((n) => n.id));
  const here = (rows: Finding[]) => rows.filter((n) => onPage.has(n.id));

  // A new search, folder or order starts again at the first page.
  useEffect(() => setPage(0), [query, only, status, order]);

  // A link to a row — from the plain-words cards, or pasted — turns to the
  // page that holds it, clearing the filters first if they hide it.
  const orderedRef = useRef(ordered);
  orderedRef.current = ordered;
  const pending = useRef<string | null>(null);
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!FINDINGS.some((n) => n.id === id)) return;
      const i = orderedRef.current.findIndex((n) => n.id === id);
      if (i < 0) {
        pending.current = id;
        setQuery('');
        setOnly(null);
        setStatus(null);
        return;
      }
      setPage(Math.floor(i / PAGE));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  useEffect(() => {
    const id = pending.current;
    if (!id) return;
    const i = ordered.findIndex((n) => n.id === id);
    if (i < 0) return;
    pending.current = null;
    setPage(Math.floor(i / PAGE));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
  });

  const turn = (p: number) => {
    setPage(p);
    requestAnimationFrame(() => document.getElementById('full-list')?.scrollIntoView({ block: 'start' }));
  };

  return (
    <>
      <Header path="/findings/" />

      <main ref={commentRoot} className="mx-auto max-w-4xl px-5 py-12">
        <header className="max-w-[44em]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
            Findings from the readings
          </p>
          <h1 className="titre mt-2 text-[30px] leading-tight text-ink-900">
            What these folders hold that the inventory does not say
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-600">
            Reading a folder end to end turns things up: a leaf bound backwards, two
            manuscripts interleaved, a theorem proved under a hypothesis weaker than the
            one in the books. Each is listed here with what it still needs before anyone
            should believe it.
          </p>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-600">
            Nothing here claims priority. A claim that something is <em>new</em> is a
            claim about the literature, and the literature can be searched but never
            exhausted; a claim that something came <em>first</em> needs a date, and these
            folders are undated (the inventory's «&nbsp;vers 1963-1973&nbsp;» is an
            archivist's guess from a verso). So each row says what was searched, what the
            edition supplied rather than the page, and what would settle it.
          </p>
        </header>

        <FindingsChart />

        <ThreadsSection />

        <PlainSummary />

        <ProvedInLean />

        <UnpublishedManuscripts />

        <div id="full-list" className="scroll-mt-16" />

        {/* The badges are not guessable from their wording alone, and a
            tooltip is not read. Named once, here — the same decision the
            archive page makes about its two row washes, for the same reason.
            Each is also a filter: click one to see only its rows, again to
            see all. */}
        <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-ink-500">
          {(['unsearched', 'candidate', 'matched', 'refuted'] as const).map((k) => {
            const n = FINDINGS.filter((f) => f.status === k).length;
            const on = status === k;
            return (
              <li key={k}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStatus(on ? null : k)}
                  title={on ? 'Show every status' : `Show only « ${STATUS[k].label} »`}
                  className={`flex items-center gap-2 rounded-lg px-1.5 py-1 text-left transition-colors ${
                    on ? 'bg-white ring-1 ring-ink-800' : status ? 'opacity-50 hover:opacity-100' : 'hover:bg-ink-100'
                  }`}
                >
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${STATUS[k].className}`}
                  >
                    {STATUS[k].label} <span className="tabular font-normal">{n}</span>
                  </span>
                  <span className="max-w-[26em]">{STATUS[k].help}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a claim, a shelfmark, a source…"
            className="w-full max-w-md rounded-lg border border-ink-200 bg-white px-3 py-2 text-[14px] text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
          <p className="tabular text-[12.5px] text-ink-500">
            {visible.length} of {FINDINGS.length} findings
            {closed.length > 0 && (
              <span className="text-ink-400"> · {closed.length} already looked up</span>
            )}
          </p>
          <div
            role="group"
            aria-label="Order"
            className="ml-auto flex items-center gap-1 text-[12px]"
            title="Most checkable first: mathematical rows, then by status, then the rows restated in plain words, then those the page carries alone. The order uses only what each row records and does not rank importance."
          >
            <span className="mr-1 text-ink-400">Order</span>
            {(
              [
                ['folder', 'by folder'],
                ['checkable', 'most checkable first'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={order === k}
                onClick={() => setOrder(k)}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  order === k ? 'bg-ink-800 text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Both an index and a filter. Sixteen shelfmarks is more than a
            reader can hold while scrolling forty-nine cards, and the counts
            say at a glance which folders the readings actually turned
            something up in. */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOnly(null)}
            className={`rounded-full px-2.5 py-1 text-[12px] transition-colors ${
              only === null
                ? 'bg-ink-800 text-white'
                : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
            }`}
          >
            All folders
          </button>
          {cotes.map(([id, count]) => (
            <button
              key={id}
              type="button"
              onClick={() => setOnly(only === id ? null : id)}
              title={BY_ID.get(id)?.title}
              className={`tabular rounded-full px-2.5 py-1 text-[12px] transition-colors ${
                only === id
                  ? 'bg-brand-600 text-white'
                  : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
              }`}
            >
              {id} <span className={only === id ? 'text-brand-100' : 'text-ink-400'}>{count}</span>
            </button>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-10 text-[14px] text-ink-500">
            Nothing matches. <button
              type="button"
              className="text-brand-700 underline underline-offset-2"
              onClick={() => {
                setQuery('');
                setOnly(null);
                setStatus(null);
              }}
            >
              Clear the filters
            </button>
            .
          </p>
        )}

        <Pager page={current} count={ordered.length} onPage={turn} />

        <Section title="Open" rows={here(open)} all={open} flat={order === 'checkable'} />

        <Section
          title="Looked up and found"
          note="Candidates that turned out to be in the literature. They stay here on purpose: a killed candidate saves the next reader the search, and a list that only ever grows is not being checked."
          rows={here(closed)}
          all={closed}
          flat={order === 'checkable'}
        />

        <Section
          title="Shown false as stated"
          note="Candidates that a counterexample, from the literature or checked in the row, shows to be false as written. They stay for the same reason as the matched ones, and because the folder's statement is still the folder's: the refutation is of the claim, and the row says what part of it still stands."
          rows={here(refuted)}
          all={refuted}
          flat={order === 'checkable'}
        />

        <Pager page={current} count={ordered.length} onPage={turn} />

        <p className="mt-12 max-w-[44em] text-[13.5px] leading-relaxed text-ink-500">
          <a href="/maps/" className="text-brand-700 underline decoration-brand-200 underline-offset-2">
            Maps
          </a>{' '}
          has the figures: folders and what is in print, the lineage, who is named together, the
          mathematics by subject, and what the folders cite.
        </p>

        <section className="mt-12 max-w-[44em] text-[13.5px] leading-relaxed text-ink-500">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-400">
            How this list is made
          </h2>
          <p className="mt-2">
            By <code className="rounded bg-ink-100 px-1 py-0.5 text-[12px]">/find-novelty</code>,
            a skill that reads a folder's transcriptions and its modernised reading and
            proposes candidates. It does not read the facsimile, which is the
            transcription's job. Its rules are written against overclaiming: it may not
            assert priority, it
            must name the sources it searched, and it must separate what the page carries
            from what the edition supplied. It may not mark anything{' '}
            <em>checked by a person</em>; only a person may.
          </p>
          <p className="mt-2">
            No mathematician has reviewed any of these, and the mathematical ones are the
            likeliest things on this site to be wrong. The fastest way to report an error is
            an issue against the folder.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
