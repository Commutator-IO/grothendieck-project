import { useEffect, useRef, useState } from 'react';

/**
 * Header and footer, shared by every page.
 *
 * Hosting is static, so each tab is a real document rather than a client-side
 * route. A URL opened on one batch still works months later, which matters when
 * transcription stretches over months.
 */

/**
 * The ways into the site.
 *
 * The site began as five notebooks — two inventory groups and three groupings
 * of our own — and the header was their row of tabs. It now reads the whole
 * fonds, and the pages that read it (the inventory, the index, the timeline,
 * the letters, the hand, the maps) are not a sixth notebook: they cut across
 * all 178 folders. Filing them beside the notebooks made them look like one
 * more grouping, so the header switches between the two first and shows each
 * one's own pages second — the choice the Hopper site made for its ledgers and
 * diaries. Every URL is what it was.
 */
type Collection = 'fonds' | 'quillen' | 'bourbaki' | 'illusie' | 'buffalo';
// The front page is the search over every collection (since 2 November 2026), so it belongs to none of them.
type Place = Collection | 'home';

const COLLECTIONS: { id: Collection; label: string; path: string }[] = [
  { id: 'fonds', label: 'Montpellier', path: '/fonds/' },
  // A second corpus, Daniel Quillen's notebooks at the Clay (#36): the other
  // side of the 1968 and 1983 exchanges, with a reading room of its own.
  { id: 'quillen', label: 'Quillen', path: '/quillen/' },
  // A third: the Bourbaki archive (AHP, Nancy), mostly typescripts — the
  // rédactions he wrote for Bourbaki, and the ones he wrote on the back of.
  { id: 'bourbaki', label: 'Bourbaki', path: '/bourbaki/' },
  // A fourth: the Fonds Grothendieck–Illusie at the IHÉS (#85), as an
  // inventory only — the scans stay on the IHÉS's server, pending its answer.
  { id: 'illusie', label: 'Illusie', path: '/illusie/' },
  // A fifth, of sound rather than paper: the 1973 Buffalo lectures, played
  // from the « Erwin Schulhoff » channel's YouTube videos, tape side by tape side.
  { id: 'buffalo', label: 'Buffalo', path: '/buffalo/' },
];
const QUILLEN_PAGES: { path: string; label: string }[] = [{ path: '/quillen/', label: 'Research notebooks' }];
const BOURBAKI_PAGES: { path: string; label: string }[] = [{ path: '/bourbaki/', label: 'Archive' }];
const ILLUSIE_PAGES: { path: string; label: string }[] = [{ path: '/illusie/', label: 'Inventory' }];
const BUFFALO_PAGES: { path: string; label: string }[] = [{ path: '/buffalo/', label: 'Lectures' }];
const pagesOf = (c: Collection) =>
  c === 'fonds' ? [...FONDS_PAGES, ...PROJECT_PAGES] : c === 'quillen' ? QUILLEN_PAGES : c === 'bourbaki' ? BOURBAKI_PAGES : c === 'illusie' ? ILLUSIE_PAGES : BUFFALO_PAGES;

// The readings of the whole fonds, and then — after a rule — the pages about
// the project rather than about the folders.
const FONDS_PAGES: { path: string; label: string }[] = [
  { path: '/fonds/', label: 'Whole fonds' },
  { path: '/index/', label: 'Index' },
  { path: '/timeline/', label: 'Timeline' },
  { path: '/letters/', label: 'Letters' },
  { path: '/findings/', label: 'Findings' },
  { path: '/notices/', label: 'Notices' },
  { path: '/hand/', label: 'The hand' },
  { path: '/page-xml/', label: 'Line boxes' },
  { path: '/diagrams/', label: 'Diagrams' },
  { path: '/formulas/', label: 'Formulas' },
  { path: '/maps/', label: 'Maps' },
];
// The row shows the first few; the rest, and the project's pages, fold into « More » (2 November 2026: twelve tabs beside the switch were too many).
const FONDS_SHOWN = 5;
const PROJECT_PAGES: { path: string; label: string }[] = [
  { path: '/built/', label: 'Built with Lean' },
  { path: '/method/', label: 'Method' },
  { path: '/contribute/', label: 'Contribute' },
];

// The front page is the search; the fonds and each other collection have their own landing.
export const collectionOf = (path: string): Place => {
  const h = path.endsWith('/') ? path : `${path}/`;
  if (h === '/') return 'home';
  if (h.startsWith('/quillen/')) return 'quillen';
  if (h.startsWith('/bourbaki/')) return 'bourbaki';
  if (h.startsWith('/illusie/')) return 'illusie';
  if (h.startsWith('/buffalo/')) return 'buffalo';
  return 'fonds';
};

function isCurrent(path: string, here: string): boolean {
  const h = here.endsWith('/') ? here : `${here}/`;
  return path === h;
}

// The metadata search runs over every collection at once, so it sits outside them all, and is the front page.
const SEARCH = { path: '/', label: 'Search' };

function SearchLink({ here }: { here: string }) {
  const on = isCurrent(SEARCH.path, here);
  return (
    <a
      href={SEARCH.path}
      aria-current={on ? 'page' : undefined}
      title="Search all collections"
      className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 transition ${
        on ? 'bg-ink-100 font-semibold text-ink-900' : 'hover:bg-ink-50 hover:text-brand-700'
      }`}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="7" cy="7" r="4.5" />
        <path d="M10.5 10.5 14 14" strokeLinecap="round" />
      </svg>
      {/* Icon only in the row: the fonds' tabs already fill it. */}
      <span className="sr-only">{SEARCH.label}</span>
    </a>
  );
}

/** A folded-out list for the pages the row has no room for; it reads as current when one of them is. */
function More({ groups, here }: { groups: { path: string; label: string }[][]; here: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const on = groups.some((g) => g.some((p) => isCurrent(p.path, here)));
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 transition ${
          on ? 'bg-ink-100 font-semibold text-ink-900' : 'hover:bg-ink-50 hover:text-brand-700'
        }`}
      >
        More
        <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 min-w-[11rem] rounded-xl border border-ink-200 bg-white p-1.5 shadow-lg">
          {groups.map((g, i) => (
            <div key={i} className={i ? 'mt-1 border-t border-ink-100 pt-1' : ''}>
              {g.map((p) => (
                <a
                  key={p.path}
                  href={p.path}
                  aria-current={isCurrent(p.path, here) ? 'page' : undefined}
                  className="block rounded-lg px-2.5 py-1.5 text-[13px] text-ink-700 hover:bg-ink-50 hover:text-brand-700 aria-[current=page]:bg-ink-100 aria-[current=page]:font-semibold aria-[current=page]:text-ink-900"
                >
                  {p.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Tab({ path, label, here }: { path: string; label: string; here: string }) {
  const on = isCurrent(path, here);
  return (
    <a
      href={path}
      aria-current={on ? 'page' : undefined}
      className={`whitespace-nowrap rounded-full px-2 py-1 transition ${
        on ? 'bg-ink-100 font-semibold text-ink-900' : 'hover:bg-ink-50 hover:text-brand-700'
      }`}
    >
      {label}
    </a>
  );
}

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const collection = collectionOf(path);

  // Escape closes the folded-out menu. On a tablet it opens by tap rather than
  // hover, so without this there is no way out of it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);


  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/93 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-2.5">
        <a href="/" className="flex min-w-0 items-center gap-2.5">
          <Mark />
          <span className="min-w-0 truncate text-[13px] font-semibold tracking-tight text-ink-900 lg:hidden xl:inline">
            Grothendieck Archives
          </span>
        </a>

        <div
          role="navigation"
          aria-label="Collection"
          className="hidden shrink-0 items-center rounded-full border border-ink-200 p-0.5 text-[12px] lg:flex"
        >
          {COLLECTIONS.map((c) => (
            <a
              key={c.id}
              href={c.path}
              aria-current={c.id === collection ? 'true' : undefined}
              className={`rounded-full px-2.5 py-0.5 transition ${
                c.id === collection
                  ? 'bg-ink-900 text-white'
                  : 'text-ink-500 hover:bg-ink-100 hover:text-ink-900'
              }`}
            >
              {c.label}
            </a>
          ))}
        </div>

        <nav className="ml-auto hidden items-center gap-0.5 text-[12.5px] text-ink-500 lg:flex xl:text-[13px]">
          {collection === 'home' ? (
            PROJECT_PAGES.map((p) => <Tab key={p.path} {...p} here={path} />)
          ) : collection === 'fonds' ? (
            <>
              {FONDS_PAGES.slice(0, FONDS_SHOWN).map((p) => (
                <Tab key={p.path} {...p} here={path} />
              ))}
              <More groups={[FONDS_PAGES.slice(FONDS_SHOWN), PROJECT_PAGES]} here={path} />
            </>
          ) : (
            pagesOf(collection).map((p) => <Tab key={p.path} {...p} here={path} />)
          )}
          {/* Across every collection, so in every header (#108). */}
          <span aria-hidden="true" className="mx-1 h-4 w-px bg-ink-200" />
          <SearchLink here={path} />
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="ml-auto rounded-lg border border-ink-200 px-2.5 py-1 text-[12px] font-medium text-ink-600 lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink-200 bg-white px-5 py-2 lg:hidden">
          <a
            href={SEARCH.path}
            aria-current={isCurrent(SEARCH.path, path) ? 'page' : undefined}
            className="block rounded-lg px-2 py-2 text-[14px] font-medium text-ink-700 hover:bg-ink-50 aria-[current=page]:font-semibold"
          >
            {SEARCH.label} all collections
          </a>
          {COLLECTIONS.map((c) => (
            <div key={c.id} className="py-1">
              <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                {c.label}
              </p>
              {pagesOf(c.id).map((p) => (
                <a
                  key={p.path}
                  href={p.path}
                  aria-current={isCurrent(p.path, path) ? 'page' : undefined}
                  className="block rounded-lg px-2 py-2 text-[14px] text-ink-700 hover:bg-ink-50 aria-[current=page]:font-semibold"
                >
                  {p.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}

/**
 * The mark: a sheet and its verso.
 *
 * The fonds turns on that duality — Grothendieck reused his versos, and the
 * digitisation kept them. It is the first thing one learns on opening a
 * folder, so it may as well be the first thing one sees.
 */
function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-brand-600" aria-hidden="true" fill="none">
      <rect x="3" y="2.5" width="12" height="17" rx="1.5" className="fill-brand-100 stroke-current" strokeWidth="1.3" />
      <rect x="9" y="4.5" width="12" height="17" rx="1.5" className="fill-white stroke-current" strokeWidth="1.3" />
      <path d="M11.5 9h7M11.5 12h7M11.5 15h4.5" className="stroke-current" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function Footer({ collection = 'fonds' }: { collection?: Place }) {
  const quillen = collection === 'quillen';
  const bourbaki = collection === 'bourbaki';
  const illusie = collection === 'illusie';
  const buffalo = collection === 'buffalo';
  return (
    <footer className="mt-16 border-t border-ink-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8 text-[12.5px] leading-relaxed text-ink-500">
        {collection === 'home' ? (
          <>
            <p className="max-w-[52em]">
              The documents belong to the archives that keep them: the University of Montpellier, the Archives
              Henri Poincaré, the Clay Mathematics Institute, the IHÉS and the BnF. The Buffalo lectures are on
              YouTube.
            </p>
            <p className="mt-3 max-w-[52em]">
              This site keeps their catalogue entries and sends you to each archive to read the documents.
            </p>
          </>
        ) : buffalo ? (
          <>
            <p className="max-w-[52em]">
              The recordings of Grothendieck's{' '}
              <strong className="font-semibold text-ink-700">1973 lectures at Buffalo</strong> were preserved
              by John Duskin and William Lawvere, and published by the « Erwin Schulhoff » channel on YouTube.
            </p>
            <p className="mt-3 max-w-[52em]">
              This site lists the tapes and plays them from YouTube. No sound is copied here, and the lectures
              are not transcribed, except one tape side reconstructed as a blackboard for demonstration.
            </p>
          </>
        ) : illusie ? (
          <>
            <p className="max-w-[52em]">
              The <strong className="font-semibold text-ink-700">Fonds Grothendieck–Illusie</strong> is
              held by the Institut des Hautes Études Scientifiques (IHÉS), Bures-sur-Yvette, which has
              digitised it and keeps the scans on its file server, repo-archives.ihes.fr.
            </p>
            <p className="mt-3 max-w-[52em]">
              This site lists its inventory only, read from the IHÉS's item records, and links each item
              to its directory there. No scan, image or text of the documents is copied or shown here.
            </p>
          </>
        ) : bourbaki ? (
          <>
            <p className="max-w-[52em]">
              The documents are the{' '}
              <strong className="font-semibold text-ink-700">Archives de l'Association des Collaborateurs de Nicolas Bourbaki</strong>,
              digitised and published by the Archives Henri Poincaré (CNRS, Université de Lorraine) at
              archives-bourbaki.ahp-numerique.fr.
            </p>
            <p className="mt-3 max-w-[52em]">
              This site lists their catalogue only, read from the archive's public API, and links each
              document to its page there. No part of the documents is copied.
            </p>
          </>
        ) : quillen ? (
          <>
            <p className="max-w-[52em]">
              Facsimiles come from the{' '}
              <strong className="font-semibold text-ink-700">Clay Mathematics Institute</strong>,
              which has scanned Daniel Quillen's research notebooks since 2013 and publishes them
              on claymath.org; Glenys Luke and Graeme Segal are cataloguing them. The notebooks
              are in copyright: Quillen died in 2011, and the scans are the Clay's.
            </p>
            <p className="mt-3 max-w-[52em]">
              This site neither hosts nor redistributes them. Each notebook is shown from
              claymath.org, as the Clay serves it, and no transcription of them is published.
            </p>
          </>
        ) : (
          <>
            <p className="max-w-[52em]">
              Facsimiles come from the{' '}
              <strong className="font-semibold text-ink-700">Alexandre Grothendieck fonds</strong> at
              the University of Montpellier, given by Jean Malgoire and catalogued in 2015–2016 by
              Hélène Rodriguez and Frédéric Troilo under the direction of Sophie Dikoff. Of the fonds'
              some 28,000 pages, about 18,000 may be circulated; third-party correspondence may not be
              circulated without permission.
            </p>
            <p className="mt-3 max-w-[52em]">
              This site neither hosts nor redistributes the fonds. It gives the inventory and reads
              the files you have downloaded from Montpellier yourself.
            </p>
          </>
        )}
        {/* The source on one side, whose site this is on the other. The arrow
            marks a reference one leaves for; the way back to commutator.io
            carries none, and opens in this tab, because it is a return rather
            than a citation. */}
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <a
            href={
              buffalo
                ? 'https://www.youtube.com/watch?v=URU5jgTvjhU'
                : illusie
                ? 'https://repo-archives.ihes.fr/FONDS_GROTHENDIECK_ILLUSIE/'
                : quillen
                  ? 'https://www.claymath.org/online-resources/quillen-notebooks/'
                  : 'https://grothendieck.umontpellier.fr/'
            }
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 hover:text-brand-700"
          >
            {buffalo
              ? 'youtube.com · Grothendieck at Buffalo 1973 ↗'
              : illusie
              ? 'repo-archives.ihes.fr · Fonds Grothendieck–Illusie ↗'
              : quillen
                ? 'claymath.org · Quillen notebooks ↗'
                : 'grothendieck.umontpellier.fr ↗'}
          </a>
          <span aria-hidden="true" className="text-ink-300">
            ·
          </span>
          <span>
            A{' '}
            <a
              href="https://www.commutator.io"
              className="font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 hover:text-brand-700"
            >
              Commutator
            </a>{' '}
            project
          </span>
        </p>
      </div>
    </footer>
  );
}
