// Writes stacks.tex: the number of proofs of the appendix that rest on the Stacks library of
// AxiomMath, for the rubric « Les bibliothèques » of article.tex (\nbpreuvesstacks).
//
// What is counted: the proof cards of src/content/proofs.ts whose Lean file the appendix
// links, and whose Lean file imports the Stacks library (a module StacksCore.*,
// StacksFrontier.* or Stacks.*) directly or transitively, through the imports of the proofs
// repository's own files. A card counts once; \nbpreuves is the number of cards linked.
//
//   LEAN_PROOFS=/path/to/GrothendieckArchivesProofs node docs/lean/stacks.mjs
//
// (default: the checkout beside this repository, as for npm run lean-lines). Rerun it whenever
// a section or a card is added, or a proof changes its imports, then recompile.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const here = import.meta.dirname;
const repo = process.env.LEAN_PROOFS ?? resolve(here, '../../../GrothendieckArchivesProofs');
const article = readFileSync(resolve(here, 'article.tex'), 'utf8');
const proofs = readFileSync(resolve(here, '../../src/content/proofs.ts'), 'utf8');

// The Lean files the appendix links: \verifie, \general and \href{\leanblob…/….lean} in
// article.tex and every file it \inputs from sections/ (the parts without sections included).
// \verifie may give a bare file name; it then matches a card's file by its last component.
const cited = new Set();
for (const path of ['article.tex', ...[...article.matchAll(/\\input\{(sections\/[^}]+)\}/g)].map((m) => `${m[1]}.tex`)]) {
  const tex = readFileSync(resolve(here, path), 'utf8');
  for (const m of tex.matchAll(/\\verifie(?:\[[^\]]*\])?\{([^}]+)\}|\\general\{([^}]+)\}|\\leanblob(?:main)?\/([^}]+?)\.lean/g)) {
    const file = m[1] ?? m[2] ?? m[3];
    if (!file.includes('#')) cited.add(file.split('/').pop());
  }
}

// The cards whose Lean file the appendix links.
const cards = [];
const starts = [...proofs.matchAll(/\n\s*folder: (['"])([^'"]+)\1,/g)];
starts.forEach((m, i) => {
  const block = proofs.slice(m.index, starts[i + 1]?.index ?? proofs.length);
  const lean = block.match(/\n\s*lean: ['"]lean\/(Grothendieck\/[^'"]+\.lean)['"]/)?.[1];
  if (lean) cards.push({ folder: m[2], lean });
});
const kept = cards.filter((c) => cited.has(c.lean.split('/').pop().replace(/\.lean$/, '')));

// Does a file of the proofs repository import Stacks, directly or through its own imports?
const memo = new Map();
function usesStacks(path, seen = new Set()) {
  if (memo.has(path)) return memo.get(path);
  if (seen.has(path)) return false;
  seen.add(path);
  const file = resolve(repo, path);
  if (!existsSync(file)) throw new Error(`${path}: not in ${repo}`);
  let found = false;
  for (const [, mod] of readFileSync(file, 'utf8').matchAll(/^\s*(?:public\s+)?(?:meta\s+)?import\s+([\w.]+)/gm)) {
    if (/^(StacksCore|StacksFrontier|Stacks)(\.|$)/.test(mod)) found = true;
    else if (mod.startsWith('Grothendieck.') && usesStacks(mod.replaceAll('.', '/') + '.lean', seen)) found = true;
    if (found) break;
  }
  memo.set(path, found);
  return found;
}

const stacks = kept.filter((c) => usesStacks(c.lean));

// French numerals up to 999, as the article writes them.
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
function words(n) {
  if (n >= 100) {
    const h = Math.floor(n / 100), r = n % 100;
    const head = h === 1 ? 'cent' : `${UNITS[h]} cent${r === 0 ? 's' : ''}`;
    return r === 0 ? head : `${head} ${words(r)}`;
  }
  if (n <= 16) return UNITS[n];
  if (n < 20) return `dix-${UNITS[n - 10]}`;
  if (n < 70) {
    const t = Math.floor(n / 10), u = n % 10;
    return u === 0 ? TENS[t] : u === 1 ? `${TENS[t]} et un` : `${TENS[t]}-${UNITS[u]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${words(n - 60)}`;
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${words(n - 80)}`;
}

const files = new Set(stacks.map((c) => c.lean));
writeFileSync(
  resolve(here, 'stacks.tex'),
  `% Engendré par stacks.mjs : ne pas modifier à la main.\n\\def\\nbpreuvesstacks{${words(stacks.length)}}%\n\\def\\nbpreuves{${words(kept.length)}}%\n`,
);
console.log(`stacks.tex: ${stacks.length} of ${kept.length} proof cards linked by the appendix use Stacks (${files.size} Lean files)`);
