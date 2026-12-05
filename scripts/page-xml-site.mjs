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
 * The page images are not used: the viewer draws Montpellier's page live from its PDF.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const DIR = resolve(root, 'exports/page-xml');
const pages = [];
const texts = {};
for (const cote of existsSync(DIR) ? readdirSync(DIR).sort() : []) {
  const segDir = resolve(DIR, cote, 'seg');
  if (!existsSync(segDir)) continue;
  for (const f of readdirSync(segDir).filter((x) => x.endsWith('.json')).sort()) {
    const seg = JSON.parse(readFileSync(resolve(segDir, f), 'utf8'));
    const alignFile = resolve(DIR, cote, 'align', f);
    const align = existsSync(alignFile) ? JSON.parse(readFileSync(alignFile, 'utf8')) : null;
    const byN = new Map((align?.lines ?? []).map((l) => [l.n, l]));
    const id = `${cote}/${seg.pdfPage}`;
    pages.push({
      id,
      cote,
      pdfPage: seg.pdfPage,
      page: align?.page ?? seg.pdfPage - 1,
      width: seg.imageWidth,
      height: seg.imageHeight,
      aligned: !!align,
      lines: seg.lines.map((l) => {
        const a = byN.get(l.n);
        return {
          n: l.n,
          x: l.x,
          y: l.y,
          w: l.w,
          h: l.h,
          baseline: l.baseline,
          ...(a ? { kind: a.kind, box: a.box ?? 'ok', ...(a.merge ? { merge: true } : {}), ...(a.partial ? { partial: true } : {}) } : {}),
        };
      }),
    });
    if (align) texts[id] = Object.fromEntries(align.lines.filter((l) => l.text).map((l) => [l.n, l.text]));
  }
}
writeFileSync(resolve(root, 'src/content/page-xml.json'), JSON.stringify({ built: new Date().toISOString().slice(0, 10), pages }, null, 1) + '\n');
writeFileSync(resolve(root, 'src/content/page-xml-text.json'), JSON.stringify(texts, null, 1) + '\n');
console.log(`page-xml-site: ${pages.length} pages, ${Object.keys(texts).length} aligned`);
