// Writes recapitulatif.tex: the summary table that opens the appendix, one row
// per section, in the order article.tex \inputs them, under the name of each
// part. The statement is the section's short title; the verdicts are those of
// its cards in src/content/proofs.ts; the file is the one its \verifie names.
//
//   node docs/lean/recapitulatif.mjs
//
// Rerun it whenever a section is added, retitled or changes verdict, then
// recompile.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const here = import.meta.dirname;
const article = readFileSync(resolve(here, 'article.tex'), 'utf8');
const proofs = readFileSync(resolve(here, '../../src/content/proofs.ts'), 'utf8');

const VERDICT = {
  holds: 'confirmé tel que lu',
  'holds, more generally': 'plus général',
  'partly proved': 'partiel',
  'false on the page': 'faux sur la page (contre-exemple)',
  'conjecture of the page refuted': 'conjecture de la page réfutée',
  'the reading dropped a hypothesis': 'correction de la lecture (hypothèse omise)',
  'holds; the gloss was false': 'correction de la lecture (glose fausse)',
  'already in mathlib': 'déjà dans mathlib',
};

// The sections on items of the Fonds Grothendieck–Illusie (IHÉS) are named after the item, and
// their cards in proofs.ts carry the IHÉS identifier as folder.
const IHES = {
  'ihes-sga6-1-5': 'FG_IL_5_SGA6_1_5',
  'ihes-sga6-2-3': 'FG_IL_5_SGA6_2_3',
  'ihes-sga6-2-5': 'FG_IL_5_SGA6_2_5',
  'ihes-sga4-1-4': 'FG_IL_5_SGA4_1_4',
  'ihes-2ill5': '2ILL5',
};
// A section that is not on a folder of the fonds: the label of its row, and the prefix its
// title loses. Its verdict is that of the card of its Lean file (see byLean below).
const HORS_FONDS = {
  'effective-venken': ['Buffalo 1973', 'La question de Buffalo : '],
};

const verdicts = {};
// A card's verdict is one string or an array of them.
for (const m of proofs.matchAll(/folder: '([^']+)',[\s\S]*?verdict: (\[[^\]]*\]|'[^']+')/g)) {
  (verdicts[m[1]] ??= []).push(...[...m[2].matchAll(/'([^']+)'/g)].map((v) => v[1]));
}
// Cards written with double quotes are read only for a folder that has no single-quoted card
// (the double-quoted cards of folders that have one are not taken into account here).
const doubleQuoted = {};
for (const m of proofs.matchAll(/folder: "([^"]+)",[\s\S]*?verdict: (\[[^\]]*\]|"[^"]+")/g)) {
  (doubleQuoted[m[1]] ??= []).push(...[...m[2].matchAll(/"([^"]+)"/g)].map((v) => v[1]));
}
for (const [folder, vs] of Object.entries(doubleQuoted)) verdicts[folder] ??= vs;
// The verdicts of the cards of one Lean file, for a section whose cards share their folder
// with cards of other files (the Buffalo lectures).
const byLean = {};
for (const m of proofs.matchAll(/verdict: (\[[^\]]*\]|'[^']+'|"[^"]+"),\s*lean: ['"]lean\/Grothendieck\/([^'"]+)\.lean['"]/g)) {
  const vs = [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((v) => v[1]);
  (byLean[m[2]] ??= []).push(...vs);
  // The cards give the path under Grothendieck/ (AlgebraicGeometry/EffectiveVenken), while
  // \verifie gives the bare file name (EffectiveVenken): index by both.
  const bare = m[2].split('/').pop();
  if (bare !== m[2]) (byLean[bare] ??= []).push(...vs);
}

// The path of each Lean file under Grothendieck/, from the lean fields of the cards
// (\verifie gives only the bare name, the proofs repository files it under a topic directory).
const leanPath = {};
for (const m of proofs.matchAll(/lean: ['"]lean\/Grothendieck\/([^'"]+)\.lean['"]/g)) {
  leanPath[m[1].split('/').pop()] ??= m[1];
}

/** The argument of \cmd[...] with balanced brackets, starting at the [. */
function bracketArg(s, start) {
  let depth = 0;
  for (let k = start; k < s.length; k++) {
    if (s[k] === '[') depth++;
    else if (s[k] === ']' && --depth === 0) return s.slice(start + 1, k);
  }
  throw new Error('unbalanced');
}

const rows = [];
for (const m of article.matchAll(/\\part\{([^}]*(?:\{[^}]*\}[^}]*)*)\}|\\input\{sections\/([^}]+)\}/g)) {
  if (m[1] !== undefined) {
    rows.push(`\\multicolumn{5}{@{}l}{\\textit{${m[1]}}}\\\\[1pt]`);
    continue;
  }
  const name = m[2];
  if (name.includes('/') || name === 'reste') continue;
  const tex = readFileSync(resolve(here, 'sections', name + '.tex'), 'utf8');
  const short = bracketArg(tex, tex.indexOf('\\section[') + '\\section'.length);
  const horsFonds = HORS_FONDS[name];
  const bare = horsFonds
    ? short.slice(short.startsWith(horsFonds[1]) ? horsFonds[1].length : 0)
    : short.replace(/^(Cote [^:]+|Rédaction Bourbaki [^:]+|IHÉS [^:]+) : /, '');
  const statement = bare.charAt(0).toLocaleUpperCase('fr') + bare.slice(1);
  const cote = name.startsWith('bourbaki-')
    ? `Bourbaki ${name.slice(9)}`
    : /^ihes-sga\d-/.test(name)
      ? `IHÉS SGA\\,${name[8]} ${name.slice(10).replace('-', '/')}`
      : IHES[name]
        ? `IHÉS ${IHES[name]}`
        : horsFonds
          ? horsFonds[0]
          : name;
  const [, base = '\\leanblob', file] = tex.match(/\\verifie(?:\[([^\]]*)\])?\{([^}]+)\}/);
  const vs = [...new Set((horsFonds ? byLean[file] : verdicts[IHES[name] ?? name]) ?? [])];
  // The label is the section's own, which is not always its file name.
  const label = tex.match(/\\label\{(sec:[^}]+)\}/)?.[1] ?? `sec:${name}`;
  if (!vs.length || vs.some((v) => !VERDICT[v])) throw new Error(`verdict of ${name}: ${vs}`);
  rows.push(
    `${cote} & ${statement} & ${vs.map((v) => VERDICT[v]).join(' ; ')} & \\href{${base}/${file.includes('/') ? file : leanPath[file] ?? file}.lean}{\\texttt{\\detokenize{${file.split('/').pop()}}}} & \\ref{${label}}\\\\`,
  );
}
// Parts with no section of their own (the empty ones) leave a heading with no row.
const kept = rows.filter((r, i) => !(r.startsWith('\\multicolumn') && (i + 1 === rows.length || rows[i + 1].startsWith('\\multicolumn'))));

const out = `% Engendré par recapitulatif.mjs : ne pas modifier à la main.
\\section*{Tableau récapitulatif}\\addcontentsline{toc}{section}{Tableau récapitulatif}

Une ligne par section, dans l'ordre des parties : la cote, l'énoncé démontré en quelques mots, le verdict, le fichier Lean et la section. \\emph{Confirmé tel que lu} : l'énoncé tient sous les hypothèses que la lecture écrit ; \\emph{plus général} : il tient sous des hypothèses plus faibles ; \\emph{partiel} : une partie seulement est démontrée, ou dans un modèle, ce que la section précise ; \\emph{correction de la lecture} : la lecture omettait une hypothèse de la page ou glosait faussement un énoncé juste ; \\emph{faux sur la page} : un contre-exemple réfute une affirmation du feuillet ; \\emph{conjecture de la page réfutée} : de même pour ce que le feuillet présume sans l'affirmer ; \\emph{déjà dans mathlib} : l'énoncé y figure, et le fichier Lean ne fait que l'y rapporter. Une section qui démontre plusieurs énoncés peut porter plusieurs verdicts.

\\begin{landscape}
{\\small\\setlength{\\tabcolsep}{4pt}
\\begin{longtable}{@{}>{\\raggedright\\arraybackslash}p{1.8cm}>{\\raggedright\\arraybackslash}p{12cm}>{\\raggedright\\arraybackslash}p{3.4cm}p{3.4cm}r@{}}
\\toprule
Cote & Énoncé & Verdict & Fichier Lean & \\S\\\\
\\midrule
\\endhead
${kept.join('\n')}
\\bottomrule
\\end{longtable}}
\\end{landscape}
`;
writeFileSync(resolve(here, 'recapitulatif.tex'), out);
process.stdout.write(`recapitulatif.tex: ${kept.filter((r) => !r.startsWith('\\multicolumn')).length} rows\n`);
