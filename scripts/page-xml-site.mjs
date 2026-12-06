#!/usr/bin/env node
/**
 * The data of the line-box viewer (/page-xml/, #260) from the committed outputs of
 * scripts/page-xml.py in exports/page-xml/<cote>/ (seg/ boxes, align/ alignments).
 *
 *   npm run page-xml-site
 *
 * Writes two files:
 *   - src/content/page-xml.json: per page, the boxes, baselines, line kinds and how each box
 *     fared (ok, two lines in one, one line in two), with no text;
 *   - src/content/page-xml-text.json: the aligned text of each line, loaded by the viewer only
 *     when the transcriptions are switched on (RENDER_TRANSCRIPTS, #31).
 * exports/page-xml/review.json names the boxes that hold an open review question (the P0 and P1
 * checks of docs/review), placed by eye on the page: [{"id": "reading-10-1-509", "ref", "priority",
 * "cote", "pdfPage", "lines": [n], "confidence"}]. The viewer frames those boxes; the question
 * itself stays in docs/review and the review queue.
 * exports/page-xml/pointers.json places other pointers on the page (a Lean statement, a reference
 * to the literature): [{"kind": "lean"|"literature", "label", "href", "cote", "pdfPage",
 * "lines": [n]}]; the viewer draws one frame around the boxes of each.
 * The page images are not used: the viewer draws Montpellier's page live from its PDF.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const DIR = resolve(root, 'exports/page-xml');
const pages = [];
const texts = {};
const REVIEW = resolve(DIR, 'review.json');
const review = existsSync(REVIEW) ? JSON.parse(readFileSync(REVIEW, 'utf8')) : [];
const POINTERS = resolve(DIR, 'pointers.json');
const pointers = existsSync(POINTERS) ? JSON.parse(readFileSync(POINTERS, 'utf8')) : [];
for (const cote of existsSync(DIR) ? readdirSync(DIR).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })) : []) {
  const segDir = resolve(DIR, cote, 'seg');
  if (!existsSync(segDir)) continue;
  for (const f of readdirSync(segDir).filter((x) => x.endsWith(".json")).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
    const seg = JSON.parse(readFileSync(resolve(segDir, f), 'utf8'));
    const alignFile = resolve(DIR, cote, 'align', f);
    const align = existsSync(alignFile) ? JSON.parse(readFileSync(alignFile, 'utf8')) : null;
    const byN = new Map((align?.lines ?? []).map((l) => [l.n, l]));
    const id = `${cote}/${seg.pdfPage}`;
    const refsOf = (c, pdfPage, n) =>
      review.filter((r) => r.cote === c && r.pdfPage === pdfPage && r.lines.includes(n)).map((r) => r.id);
    // A pointer's frame: the union of its boxes.
    const frames = pointers
      .filter((q) => q.cote === cote && q.pdfPage === seg.pdfPage)
      .map((q) => {
        const ls = seg.lines.filter((l) => q.lines.includes(l.n));
        if (!ls.length) return null;
        const x = Math.min(...ls.map((l) => l.x));
        const y = Math.min(...ls.map((l) => l.y));
        const w = Math.max(...ls.map((l) => l.x + l.w)) - x;
        const h = Math.max(...ls.map((l) => l.y + l.h)) - y;
        return { kind: q.kind, label: q.label, href: q.href, x, y, w, h };
      })
      .filter(Boolean);
    // A page segmented only for context (no alignment, no review box, no pointer) is left out, except in 161-1, the test folder.
    if (cote !== '161-1' && !align && !frames.length && !seg.lines.some((l) => refsOf(cote, seg.pdfPage, l.n).length)) continue;
    pages.push({
      id,
      cote,
      pdfPage: seg.pdfPage,
      page: align?.page ?? seg.pdfPage - 1,
      width: seg.imageWidth,
      height: seg.imageHeight,
      aligned: !!align,
      ...(frames.length ? { pointers: frames } : {}),
      lines: seg.lines.map((l) => {
        const a = byN.get(l.n);
        return {
          n: l.n,
          x: l.x,
          y: l.y,
          w: l.w,
          h: l.h,
          baseline: l.baseline,
          ...(refsOf(cote, seg.pdfPage, l.n).length ? { review: refsOf(cote, seg.pdfPage, l.n) } : {}),
          ...(a ? { kind: a.kind, box: a.box ?? 'ok', ...(a.merge ? { merge: true } : {}), ...(a.partial ? { partial: true } : {}) } : {}),
        };
      }),
    });
    if (align) texts[id] = Object.fromEntries(align.lines.filter((l) => l.text).map((l) => [l.n, l.text]));
  }
}
writeFileSync(resolve(root, 'src/content/page-xml.json'), JSON.stringify({ built: new Date().toISOString().slice(0, 10), pages }, null, 1) + '\n');
writeFileSync(resolve(root, 'src/content/page-xml-text.json'), JSON.stringify(texts, null, 1) + '\n');
const marked = pages.filter((p) => p.lines.some((l) => l.review)).length;
const pointed = pages.filter((p) => p.pointers).length;
console.log(
  `page-xml-site: ${pages.length} pages, ${Object.keys(texts).length} aligned, ${marked} with review boxes, ${pointed} with pointers`,
);
