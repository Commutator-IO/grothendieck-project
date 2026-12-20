// Writes pistes.tex: the count of the pistes proved in Lean, for the Bilan
// (sections/reste.tex). A piste counts when a section of the article cites it
// (\piste or \pisteresolue, in the order article.tex \inputs the sections) and
// its row in src/content/findings.ts has a `lean` entry whose `scope` is `full`
// or `partial`; refuted rows are counterexamples, not proved pistes. Open means
// status `candidate` or `unsearched`; settled means `matched` or `confirmed`, except a piste
// confirmed only by the editor against its Lean proof (EDITOR_CONFIRMED), which stays open.
//
//   node docs/lean/pistes.mjs
//
// Rerun it whenever a section cites a new piste or a finding's Lean scope
// changes, then recompile. It also defines \nbpistesentieres for the Bilan.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const here = import.meta.dirname;
const read = (p) => readFileSync(resolve(here, p), 'utf8');
const article = read('article.tex');
const findings = read('../../src/content/findings.ts');

// One record per finding: id, cote, status, Lean scope.
const rows = new Map();
const starts = [...findings.matchAll(/\n\s*id: ["']([^"']+)["']/g)];
starts.forEach((m, i) => {
  const block = findings.slice(m.index, starts[i + 1]?.index ?? findings.length);
  const status = block.match(/\n\s*status: ["'](\w+)["']/)?.[1];
  if (!status) return;
  rows.set(m[1], {
    cote: block.match(/\n\s*cote: ["']([^"']+)["']/)?.[1],
    status,
    scope: block.match(/\n\s*lean:\s*\{\s*scope: '(\w+)'/)?.[1],
  });
});

// The pistes the sections cite, first citation wins.
const cited = [];
for (const [, path] of article.matchAll(/\\input\{(sections\/[^}]+)\}/g)) {
  for (const [, id] of read(`${path}.tex`).matchAll(/\\piste(?:resolue)?\{([^}]+)\}/g)) {
    if (!cited.includes(id) && rows.has(id)) cited.push(id);
  }
}

const OPEN = ['candidate', 'unsearched'];
const SETTLED = ['matched', 'confirmed'];
// Pistes whose `confirmed` is the editor's check against the Lean proof, with no match in the
// literature: they stay open here (issue #289, A8).
const EDITOR_CONFIRMED = new Set(['138-spherical-maps-census-6']);
const statusOf = (id) => (EDITOR_CONFIRMED.has(id) ? 'candidate' : rows.get(id).status);
const pick = (statuses, scope) =>
  cited.filter((id) => statuses.includes(statusOf(id)) && rows.get(id).scope === scope);

// French numerals up to 199, as the article writes them.
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
function words(n) {
  if (n >= 100) return n === 100 ? 'cent' : `cent ${words(n - 100)}`;
  if (n <= 16) return UNITS[n];
  if (n < 20) return `dix-${UNITS[n - 10]}`;
  if (n < 70) {
    const t = Math.floor(n / 10), u = n % 10;
    return u === 0 ? TENS[t] : u === 1 ? `${TENS[t]} et un` : `${TENS[t]}-${UNITS[u]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${words(n - 60)}`;
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${words(n - 80)}`;
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// « 16, 19 (deux pistes), 37 et 158 », the cotes in numerical order.
const key = (c) => c.split('-').map((x) => x.padStart(4, '0')).join('-');
// The pieces of the Fonds Grothendieck–Illusie (IHÉS) are named as their sections are.
const label = (c) => c === '2ILL5' ? 'IHÉS 2ILL5'
  : c.replace(/^FG_IL_5_SGA(\d)_(\d)_(\d)$/, 'IHÉS SGA\\,$1 $2/$3');
function cotes(ids) {
  const count = new Map();
  for (const id of ids) count.set(rows.get(id).cote, (count.get(rows.get(id).cote) ?? 0) + 1);
  const items = [...count.keys()].sort((a, b) => key(a).localeCompare(key(b)))
    .map((c) => (count.get(c) > 1 ? `${label(c)} (${words(count.get(c))} pistes)` : label(c)));
  return items.length > 1 ? `${items.slice(0, -1).join(', ')} et~${items.at(-1)}` : items[0];
}
const coteWord = (ids) => (new Set(ids.map((id) => rows.get(id).cote)).size > 1 ? 'cotes' : 'cote');

const openFull = pick(OPEN, 'full');
const openPartial = pick(OPEN, 'partial');
const settledFull = pick(SETTLED, 'full');
const settledPartial = pick(SETTLED, 'partial');
const total = openFull.length + openPartial.length + settledFull.length + settledPartial.length;

const tex = `% Engendré par pistes.mjs : ne pas modifier à la main.
\\def\\nbpistesentieres{${words(openFull.length)}}%
${cap(words(total))} pistes de l'onglet Findings citées par les sections sont démontrées en Lean, entièrement ou en partie. ${cap(words(openFull.length))} pistes ouvertes le sont entièrement, dans les ${coteWord(openFull)} ${cotes(openFull)} ; ${words(openPartial.length)} en partie, dans les ${coteWord(openPartial)} ${cotes(openPartial)}. Parmi les pistes réglées depuis, ${words(settledFull.length)} sont démontrées entièrement (${coteWord(settledFull)} ${cotes(settledFull)}) et ${words(settledPartial.length)} en partie (${coteWord(settledPartial)} ${cotes(settledPartial)}). Une piste démontrée en partie l'est dans un modèle, en coordonnées, dans un cas particulier, pour une moitié de l'énoncé ou sous une hypothèse ajoutée ; sa section dit laquelle. Démontrer une piste ne dit pas que l'énoncé manque à la littérature : sur ce point, la piste reste ouverte.
`;
writeFileSync(resolve(here, 'pistes.tex'), tex);
console.log(`pistes.tex: ${total} pistes (${openFull.length} open in full, ${openPartial.length} in part; settled ${settledFull.length} + ${settledPartial.length})`);
