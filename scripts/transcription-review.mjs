#!/usr/bin/env node
/**
 * The doubtful readings of the local transcriptions of the journal « Survivre et vivre » (#166) and of
 * Gaeta's notes (#167), added to the local review tab (dev server only):
 *
 *   node scripts/transcription-review.mjs
 *
 * Reads transcripts-survivre/<issue>/batch-NN.fr.tex and transcripts-gaeta/ag/batch-NN.en.tex, one check per
 * \ill{} and \uncertain{} (and, for the Survivre pieces not by Grothendieck, one check per page: to read whole
 * before they are deposited), and merges them as documents into public/transcripts-bourbaki/review.json (git-ignored,
 * the file BourbakiReview reads), replacing the documents of the same kind it wrote before. The scans are copied
 * into public/csg-scans/ (git-ignored) so that the tab can show the page beside the rendered transcription.
 *
 * transcripts-survivre/questions.json (local, like the transcripts) turns a check into a pointed question: where to
 * look, our reading, the other one, and the frame of the words as fractions of the page. It can add questions of
 * its own (`extra`). With that file, no batch asks for whole pages any more: their words were compared with an
 * independent machine reading, and the places worth a look are among the questions. The page images are made for the
 * open questions only, and removed once these are answered.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const FILE = resolve(ROOT, 'public/transcripts-bourbaki/review.json');
const SCANS = resolve(ROOT, 'public/csg-scans');
const ARCH = resolve(ROOT, 'archives/csg');
mkdirSync(SCANS, { recursive: true });

// Survivre issue (folder of transcripts-survivre) → scan.
const SCAN = { 1: 'U22.1', '2-3': 'U22.2_3', 4: 'U22.4', 5: 'U22.5', 6: 'U22.6', 7: 'U22.7', 8: 'U22.8', 9: 'U22.9', 10: 'U22.10', 12: 'U22.12', 14: 'U22.14', 15: 'U22.15', 16: 'U22.16' };
const TITLE = {
  1: 'n° 1, août 1970', '2-3': 'n° 2/3, sept.-oct. 1970', 4: 'n° 4, novembre 1970', 5: 'n° 5, décembre 1970', 6: 'n° 6, janvier 1971', 7: 'n° 7, février-mai 1971',
  8: 'n° 8, juin-juillet 1971', 9: 'n° 9, août-septembre 1971', 10: 'n° 10, octobre 1971-janvier 1972', 12: 'n° 12, juin 1972',
  14: 'n° 14, octobre-novembre 1972', 15: 'n° 15, janvier-février 1973', 16: 'n° 16, 2ᵉ trimestre 1973',
};

const plain = (s) =>
  s
    .replace(/\\(?:ill|uncertain|supplied|add|struck|emph|textit|underline)\{((?:[^{}]|\{[^{}]*\})*)\}/g, '$1')
    .replace(/\\(?:note|marginal|drawing|page)\{[^{}]*\}/g, ' ')
    .replace(/\\[a-zA-Z]+\*?\{?/g, ' ')
    .replace(/[{}$]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function checks(file, batch, prefix, { fr = false, pages = false } = {}) {
  const src = readFileSync(file, 'utf8');
  const body = src.slice(src.indexOf('\\begin{document}'));
  let page = 1;
  let begun = false;
  let piece = '';
  const out = [];
  let n = 0;
  const LINES = body.split('\n');
  for (let li = 0; li < LINES.length; li++) {
    const raw = LINES[li];
    const sec = /\\(?:sub)?section\*?\{(.*)\}\s*$/.exec(raw);
    if (sec) piece = plain(sec[1]).replace(/\s+/g, ' ').slice(0, 60);
    const pg = /\\page\{(\d+)\}/.exec(raw);
    if (pg) {
      page = Number(pg[1]);
      begun = true;
    }
    // A page to read whole: asked at its first line of text, when the piece's title is known.
    if (pages && begun && plain(raw) && !raw.startsWith('%') && !sec && !out.some((c) => c.id === `${prefix}-b${batch}-page-${page}`))
      out.push({
        id: `${prefix}-b${batch}-page-${page}`,
        label: `à lire en entier · ${piece}`,
        page,
        batch,
        q: `Lisez la page ${page} du journal à côté de la transcription. Le texte est-il complet et exact ? S'il manque ou change un mot, recopiez-le tel qu'imprimé.`,
      });
    const re = /\\(ill|uncertain)\{((?:[^{}]|\{[^{}]*\})*)\}/g;
    let m;
    while ((m = re.exec(raw))) {
      n++;
      // A mark whose own note records a reader's answer in the local review stays in the text
      // (the place is still illegible or doubtful) but is not asked again.
      if (/^\\note\{[^}]*local review/.test(raw.slice(m.index + m[0].length))) continue;
      const prevText = plain(LINES.slice(Math.max(0, li - 2), li).filter((l) => !l.startsWith('%')).join(' '));
      const nextText = plain(LINES.slice(li + 1, li + 3).filter((l) => !l.startsWith('%')).join(' '));
      const before = `${prevText} ${plain(raw.slice(0, m.index))}`.trim().split(/\s+/).slice(-7).join(' ');
      const after = `${plain(raw.slice(m.index + m[0].length))} ${nextText}`.trim().split(/\s+/).slice(0, 5).join(' ');
      const word = m[2] || '…';
      out.push({
        id: `${prefix}-b${batch}-${createHash('sha1').update(`${m[1]}|${word}|${before.split(' ').slice(-3).join(' ')}|${after.split(' ').slice(0, 3).join(' ')}`).digest('hex').slice(0, 7)}`,
        label: `${piece ? `${piece} · ` : ''}« ${before.split(' ').slice(-3).join(' ')} [${word}] ${after.split(' ').slice(0, 3).join(' ')} »`.replace(/\s+/g, ' '),
        page,
        batch,
        q: fr
          ? `Page ${page}, cherchez : « … ${before} [${word}] ${after} … ». ${m[1] === 'ill' ? 'Pouvez-vous lire le passage entre crochets ? Recopiez-le.' : `Lit-on bien « ${word} » ?`}`
          : `${m[1] === 'ill' ? 'Illegible in the transcription' : 'Doubtful reading'}: « … ${before} [${word}] ${after} … ». ${m[1] === 'ill' ? 'Can the page be read here? What does it say?' : `Does the page read « ${word} »?`}`,
      });
    }
  }
  return out;
}

// Checks already reviewed (their answers applied or judged final) leave the tab: one id per line in
// transcripts-survivre/reviewed.txt and transcripts-gaeta/reviewed.txt (git-ignored with the transcripts).
const reviewed = new Set(
  ['transcripts-survivre', 'transcripts-gaeta'].flatMap((d) => {
    const f = resolve(ROOT, d, 'reviewed.txt');
    return existsSync(f) ? readFileSync(f, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')) : [];
  }),
);
const docs = [];
const ASKED = resolve(ROOT, 'transcripts-survivre/questions.json');
const asked = existsSync(ASKED) ? JSON.parse(readFileSync(ASKED, 'utf8')) : { checks: {}, extra: [] };
// The page of a framed question as an image, made once from the scan.
const pageImage = (scan, page) => {
  const name = `${scan.replace(/\.pdf$/, '')}-p${page}`;
  if (!existsSync(resolve(SCANS, `${name}.jpg`)))
    execFileSync('pdftoppm', ['-r', '200', '-gray', '-jpeg', '-singlefile', '-f', String(page), '-l', String(page), resolve(SCANS, scan), resolve(SCANS, name)]);
  return `/csg-scans/${name}.jpg`;
};
const pointed = (list, issue, batch, scan) => {
  if (!existsSync(ASKED)) return list;
  const extra = asked.extra.filter((c) => c.issue === issue && c.batch === batch).map(({ issue: _, ...c }) => c);
  return [...list.filter((c) => !/-page-\d+$/.test(c.id)).map((c) => ({ ...c, ...asked.checks[c.id] })), ...extra]
    .map((c) => (c.box && !reviewed.has(c.id) ? { ...c, image: pageImage(scan, c.page) } : c))
    .sort((a, b) => a.page - b.page);
};
// Survivre
const SV = resolve(ROOT, 'transcripts-survivre');
if (existsSync(SV)) {
  for (const d of readdirSync(SV, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name === 'preamble') continue;
    if (!SCAN[d.name]) continue;
    const scan = `${SCAN[d.name]}.pdf`;
    if (existsSync(resolve(ARCH, scan))) copyFileSync(resolve(ARCH, scan), resolve(SCANS, scan));
    for (const f of readdirSync(resolve(SV, d.name)).filter((x) => /^batch-\d+\.fr\.tex$/.test(x)).sort()) {
      const batch = Number(/\d+/.exec(f)[0]);
      const head = /^% Transcription.*?pieces? (?:of|signed(?: by)?) (.*?), PDF pages?/m.exec(readFileSync(resolve(SV, d.name, f), 'utf8'))?.[1] ?? '';
      const his = /^A\. Grothendieck$/.test(head) || (batch === 1 && !/^(6|16)$/.test(d.name));
      const who = his ? 'A. Grothendieck' : head.replace('the editorial committee', 'comité de rédaction').replace(/,? and (?:of |by )?/g, ' et ');
      docs.push({ id: `survivre-${d.name}${batch > 1 ? `-lot${batch}` : ''}`, dir: d.name, fresh: !his, title: `Survivre et vivre, ${TITLE[d.name]} (${who})`, base: 'transcripts-survivre', lang: 'fr', pdf: `/csg-scans/${scan}`, item: `/csg-scans/${scan}`, notice: 'Numéro numérisé', checks: pointed(checks(resolve(SV, d.name, f), batch, `sv${d.name}`, { fr: true, pages: !his }), d.name, batch, scan) });
    }
  }
}
// Gaeta
const GA = resolve(ROOT, 'transcripts-gaeta/ag');
if (existsSync(GA)) {
  if (existsSync(resolve(ARCH, 'U26.pdf'))) copyFileSync(resolve(ARCH, 'U26.pdf'), resolve(SCANS, 'U26.pdf'));
  const all = [];
  for (const f of readdirSync(GA).filter((x) => /^batch-\d+\.en\.tex$/.test(x)).sort()) all.push(...checks(resolve(GA, f), Number(/\d+/.exec(f)[0]), 'ga'));
  // The appendix of Ch. III, §14 (printed pp. 147–162, scan pp. 151–166) writes up the topos
  // course of 4 April 1973 (src/content/buffalo-gaeta.json); its checks come first.
  const topos = (c) => c.page >= 151 && c.page <= 166;
  all.sort((x, y) => Number(topos(y)) - Number(topos(x)));
  docs.push({ id: 'gaeta-ag', title: "Gaeta, Introduction to Functorial Algebraic Geometry (notes of the 1973 Buffalo course)", base: 'transcripts-gaeta', lang: 'en', pdf: '/csg-scans/U26.pdf', item: 'https://webusers.imj-prg.fr/~leila.schneps/grothendieckcircle/FuncAlg.pdf', notice: 'Second scan', checks: all });
}

const review = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { built: '', docs: [] };
// Survivre and Gaeta first in the list.
for (const d of docs) d.checks = d.checks.filter((c) => !reviewed.has(c.id));
// Nothing stays in public/csg-scans/ but what an open question shows; the scans themselves are in archives/csg/.
const shown = new Set(docs.flatMap((d) => (d.checks.length ? [d.pdf, ...d.checks.map((c) => c.image)] : [])).map((u) => u?.split('/').pop()));
if (existsSync(SCANS))
  for (const f of readdirSync(SCANS)) if (/\.(jpg|pdf)$/.test(f) && !shown.has(f)) rmSync(resolve(SCANS, f));
review.docs = [...docs.filter((d) => d.checks.length).sort((a, b) => Number(b.fresh ?? false) - Number(a.fresh ?? false) || parseInt(a.id.replace(/\D*/, ''), 10) - parseInt(b.id.replace(/\D*/, ''), 10) || a.id.localeCompare(b.id)), ...review.docs.filter((d) => !/^(survivre|gaeta)-/.test(d.id))];
review.built = new Date().toISOString().slice(0, 10);
writeFileSync(FILE, `${JSON.stringify(review, null, 1)}\n`);
console.error(`${docs.map((d) => `${d.id}: ${d.checks.length}`).join(', ')}`);
