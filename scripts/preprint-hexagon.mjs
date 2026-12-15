#!/usr/bin/env node
/**
 * The ZIP of a standalone preprint for a Hexagon deposit: its single
 * article.tex, and nothing else.
 *
 *   npm run preprint:hexagon -- kostant qcoh-descent problem-three
 *
 * Writes exports/<name>-hexagon-<date>-<commit>.zip (exports/ is git-ignored).
 * The preprints of docs/<name>/ are self-contained (inline bibliography, no
 * figures read from disk), so the archive holds article.tex alone; the script
 * refuses one that reads another file. Hexagon accepts TeX sources and
 * refuses code such as Lean formalisations (hexagonmath.org/about, read on
 * 10 November 2026), so it also refuses a code listing: the articles link
 * the Lean repository instead. Last, it compiles the copy with tectonic,
 * since Hexagon checks that a deposit compiles.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'exports');

const names = process.argv.slice(2);
if (names.length === 0) {
  console.error('usage: npm run preprint:hexagon -- <docs subdirectory>…');
  process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);
const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
mkdirSync(OUT, { recursive: true });

for (const name of names) {
  const fail = (msg) => {
    console.error(`preprint-hexagon (${name}): ${msg}`);
    process.exit(1);
  };
  const src = join(ROOT, 'docs', name, 'article.tex');
  if (!existsSync(src)) fail('no article.tex');
  const tex = readFileSync(src, 'utf8');
  const reads = [...tex.matchAll(/\\(?:input|include|includegraphics|bibliography|addbibresource)(?:\[[^\]]*\])?\{([^}]+)\}/g)];
  if (reads.length) fail(`article.tex reads « ${reads[0][1]} »; the preprint must be self-contained`);
  if (/\\usepackage(?:\[[^\]]*\])?\{(?:fontspec|polyglossia|unicode-math|luacode)\}/.test(tex)) fail('article.tex needs XeLaTeX or LuaLaTeX; Hexagon compiles with pdfLaTeX');
  if (/\\begin\{(?:lstlisting|minted)\}|\\lstinputlisting|\\inputminted/.test(tex)) fail('article.tex carries a code listing');
  if (!/\\begin\{thebibliography\}/.test(tex)) fail('no inline bibliography');

  const tmp = mkdtempSync(join(tmpdir(), 'hexagon-'));
  try {
    copyFileSync(src, join(tmp, 'article.tex'));
    try {
      execFileSync('tectonic', ['-X', 'compile', '--keep-logs', 'article.tex'], { cwd: tmp, stdio: 'pipe' });
    } catch (e) {
      fail(`does not compile:\n${String(e.stderr).slice(-2000)}`);
    }
    const zip = join(OUT, `${name}-hexagon-${date}-${commit}.zip`);
    rmSync(zip, { force: true });
    execFileSync('zip', ['-q', '-X', zip, 'article.tex'], { cwd: tmp });
    console.log(zip);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}
