// Point 3 of the review checklist (docs/review-checklist.md, issue #276):
// every Lean name an article cites must exist. It reads the .tex files given
// on the command line, collects what looks like a Lean declaration or file in
// \texttt{…}, \lean{…}, \leanfile{…} and GitHub blob links, and looks each one
// up with `git grep -w` in
//   - GrothendieckArchivesProofs at origin/main (GAP, default ../grothendieckarchivesproofs),
//   - this repository's lean/ (HEAD),
//   - lean-pool at origin/main or main (POOL, default ../lean-pool), when present,
//   - Mathlib as GrothendieckArchivesProofs pins it (MATHLIB, default GAP/.lake/packages/mathlib), when present.
// A dotted name is looked up by its last component. It prints the names found
// nowhere; it changes nothing. Plain words (« opposite », « counts ») are looked
// up too, so a word that is no Lean name shows as missing: read the list, do
// not trust the count. Fetch the repositories first (git fetch) so that
// origin/main is current.
//
//   node scripts/check-lean-names.mjs docs/lemma9/article.tex [more.tex …]
//   GAP=/path/to/GrothendieckArchivesProofs node scripts/check-lean-names.mjs docs/*/article.tex
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const GAP = process.env.GAP ?? resolve(root, '../grothendieckarchivesproofs');
const POOL = process.env.POOL ?? resolve(root, '../lean-pool');
// Mathlib as pinned by GrothendieckArchivesProofs (its .lake checkout), for the names and files an article cites from Mathlib.
const MATHLIB = process.env.MATHLIB ?? resolve(GAP, '.lake/packages/mathlib');

function ref(repo) {
  for (const r of ['origin/main', 'main', 'HEAD']) {
    try {
      execFileSync('git', ['-C', repo, 'rev-parse', '--verify', '-q', r], { stdio: 'ignore' });
      return r;
    } catch {}
  }
  return null;
}
const repos = [
  [GAP, ref(GAP), []],
  [root, 'HEAD', ['--', 'lean/']],
  [POOL, existsSync(POOL) ? ref(POOL) : null, []],
  [MATHLIB, existsSync(MATHLIB) ? 'HEAD' : null, []],
].filter(([dir, r]) => existsSync(dir) && r);

const fileCache = new Map();
function files(repo, r) {
  const k = `${repo}@${r}`;
  if (!fileCache.has(k)) fileCache.set(k, execFileSync('git', ['-C', repo, 'ls-tree', '-r', '--name-only', r], { maxBuffer: 1 << 28 }).toString().split('\n'));
  return fileCache.get(k);
}
function hasName(name) {
  const last = name.split('.').pop();
  for (const [repo, r, path] of repos) {
    try {
      execFileSync('git', ['-C', repo, 'grep', '-q', '-w', '-F', last, r, ...(path.length ? path : ['--', '*.lean'])], { stdio: 'ignore' });
      return true;
    } catch {}
  }
  return false;
}
function hasFile(p) {
  for (const [repo, r] of repos) if (files(repo, r).some((f) => f === p || f.endsWith('/' + p))) return true;
  return false;
}

const clean = (s) =>
  s
    .replace(/\\detokenize\{([^}]*)\}/g, '$1')
    .replace(/\\(allowbreak|-|linebreak|hspace\{[^}]*\})/g, '')
    .replace(/\\_/g, '_')
    .replace(/\\\s/g, ' ')
    .trim();
const IDENT = /^[A-Za-z_][A-Za-z0-9_'.!?₀-₉ᵢ]*$/;
const SKIP = new Set(['sorry', 'propext', 'Quot.sound', 'Classical.choice', 'native_decide', 'decide', 'simp', 'omega', 'ring', 'norm_num', 'Grothendieck', 'Mathlib', 'Lean']);

let missing = 0;
for (const tex of process.argv.slice(2)) {
  const src = readFileSync(tex, 'utf8').replace(/(^|[^\\])%.*$/gm, '$1');
  const names = new Set();
  const paths = new Set();
  // \lean{File}{name} (docs/carbon) carries the declaration in a second argument.
  const args = [];
  for (const m of src.matchAll(/\\(?:texttt|lean|leanname|leanref)\{((?:[^{}]|\{[^{}]*\})*)\}(?:\{([^{}]*)\})?/g)) {
    args.push(m[1]);
    if (m[2] !== undefined && m[0].startsWith('\\lean{')) args.push(m[2]);
  }
  for (const a of args) {
    const t = clean(a);
    if (!t || t.includes('#') || t.startsWith('\\')) continue;
    if (t.endsWith('.lean')) paths.add(t.replace(/\s+/g, ''));
    else if (IDENT.test(t) && !SKIP.has(t) && !/^\d/.test(t) && !/^[0-9a-f]{7,40}$/.test(t)) names.add(t);
  }
  for (const m of src.matchAll(/\\leanfile\{([^}#]*)\}/g)) paths.add(`Grothendieck/${clean(m[1])}.lean`);
  for (const m of src.matchAll(/github\.com\/Commutator-IO\/GrothendieckArchivesProofs\/blob\/[^/]+\/([^\s}#]*\.lean)/g)) paths.add(m[1]);
  const bad = [...names].filter((n) => !hasName(n)).concat([...paths].filter((p) => !hasFile(p)).map((p) => `${p} (file)`));
  missing += bad.length;
  console.log(`${tex}: ${names.size} names, ${paths.size} files, ${bad.length} not found`);
  for (const b of bad) console.log(`  - ${b}`);
}
console.log(`\nsearched: ${repos.map(([d, r]) => `${d}@${r}`).join(', ')}`);
process.exitCode = missing ? 1 : 0;
