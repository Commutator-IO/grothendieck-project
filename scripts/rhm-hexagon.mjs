#!/usr/bin/env node
/**
 * The single ZIP of the RHM article for a Hexagon deposit (#120): the TeX
 * sources of the pdfLaTeX variant, and no Lean code.
 *
 *   npm run rhm:hexagon
 *
 * Writes exports/rhm-hexagon-<date>-<commit>.zip (exports/ is git-ignored)
 * in the layout of the versions already on Hexagon, flat at its root:
 * article.tex (the file to compile, with the switches of article-hexagon.tex
 * at its head), article-bibliography.tex (the .bbl), fig-carte.tex and
 * halbib-sty.tex, so that the deposit needs neither BibTeX nor a local .sty.
 * Compile article-hexagon.tex first, keeping its .bbl beside the sources:
 *
 *   tectonic -X compile --keep-intermediates article-hexagon.tex
 *
 * Hexagon accepts TeX sources and refuses code such as Lean formalisations
 * as part of a submission (hexagonmath.org/about, read on 10 November 2026):
 * the article links the repository and the Palomar entry instead. So the
 * script refuses to build if a .lean file or a Lean listing would go in, and
 * it checks that the variant keeps no link to the project's site in its
 * « cote, lot, page » references.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const SRC = resolve(ROOT, 'docs', 'rhm');
const OUT = resolve(ROOT, 'exports');

const FILES = ['article-hexagon.tex', 'article.tex', 'article-hexagon.bbl', 'fig-carte.tex', 'halbib.sty'];

const fail = (msg) => {
  console.error(`rhm-hexagon: ${msg}`);
  process.exit(1);
};

for (const f of FILES) if (!existsSync(join(SRC, f))) fail(`missing ${f}`);

// Every file the article reads must be in the archive.
const tex = readFileSync(join(SRC, 'article.tex'), 'utf8');
for (const m of tex.matchAll(/\\(?:input|include|includegraphics)(?:\[[^\]]*\])?\{([^}]+)\}/g)) {
  const name = m[1];
  if (![name, `${name}.tex`].some((n) => FILES.includes(n))) fail(`article.tex reads « ${name} », which is not in the archive list`);
}

// No Lean code: neither a file nor a listing.
if (FILES.some((f) => f.endsWith('.lean'))) fail('a .lean file is in the list');
for (const f of FILES.filter((f) => f.endsWith('.tex'))) {
  const src = readFileSync(join(SRC, f), 'utf8');
  if (/\\begin\{(?:lstlisting|minted|verbatim|Verbatim)\}|\\lstinputlisting|\\inputminted/.test(src)) fail(`${f} carries a code listing`);
}

// The Hexagon branch must define the Montpellier links and the Lean links.
if (!/\\ifdefined\\hexagon[\s\S]*?grothendieck\.umontpellier\.fr\/#1\.pdf/.test(tex)) fail('article.tex has no Hexagon branch for \\lot');
if (/\\nolinkurl\{lean\/Grothendieck\/Folder/.test(tex)) fail('a Lean file is named without \\leanfile');

const date = new Date().toISOString().slice(0, 10);
const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
const zip = join(OUT, `rhm-hexagon-${date}-${commit}.zip`);
mkdirSync(OUT, { recursive: true });
rmSync(zip, { force: true });

const replaceAll = (src, from, to, times) => {
  if (src.split(from).length - 1 !== times) fail(`expected ${times} × « ${from} » in article.tex`);
  return src.replaceAll(from, to);
};
let main = replaceAll(tex, '\\usepackage{halbib}', '\\makeatletter\\input{halbib-sty}\\makeatother', 2);
main = replaceAll(main, '\\bibliographystyle{rhmunsrtnat}\n\\bibliography{article}', '\\input{article-bibliography}', 1);
main = `% Version pour Hexagon : classe amsart, pdfLaTeX ou XeLaTeX.\n\\def\\hexagon{}\n\\def\\ams{}\n${main}`;

const work = mkdtempSync(join(tmpdir(), 'rhm-hexagon-'));
writeFileSync(join(work, 'article.tex'), main);
copyFileSync(join(SRC, 'article-hexagon.bbl'), join(work, 'article-bibliography.tex'));
copyFileSync(join(SRC, 'fig-carte.tex'), join(work, 'fig-carte.tex'));
copyFileSync(join(SRC, 'halbib.sty'), join(work, 'halbib-sty.tex'));
const packed = ['article.tex', 'article-bibliography.tex', 'fig-carte.tex', 'halbib-sty.tex'];
execFileSync('zip', ['-q', '-X', zip, ...packed], { cwd: work });
rmSync(work, { recursive: true, force: true });

console.log(`${zip}\n  ${packed.join(', ')}`);
