#!/usr/bin/env node
/**
 * Character check of the transcriptions (#163), after HTR-United's ChocoMufin:
 * every non-ASCII character of the prose of transcripts/<cote>/batch-*.fr.tex
 * must be listed in scripts/characters.csv, either allowed or mapped to the
 * one sign the edition uses for that purpose.
 *
 *   node scripts/check-characters.mjs            report, exit 0
 *   node scripts/check-characters.mjs --strict   exit 1 on any finding
 *
 * Mathematics is cut before the check ($…$, \[…\], \(…\), the math
 * environments): symbols belong there in TeX, so a ≠ or an α left in running
 * text is reported as unlisted. Comment lines and the \foldertitle{} line,
 * which copies the inventory's title verbatim, are skipped. In GitHub Actions
 * each finding is also printed as a warning annotation on its line.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DIR = join(ROOT, 'transcripts');
const strict = process.argv.includes('--strict');
const gha = !!process.env.GITHUB_ACTIONS;

// The table: char,codepoint,name,allow,replacement,comment (one header line).
const allowed = new Set();
const replaced = new Map();
const lines = readFileSync(join(ROOT, 'scripts', 'characters.csv'), 'utf8').trim().split('\n').slice(1);
for (const line of lines) {
  const [char, , , allow, replacement, comment] = line.split(',');
  if (allow === 'true') allowed.add(char);
  else if (replacement) replaced.set(char, { replacement, comment });
}

const MATH_ENVS = 'equation|align|gather|multline|eqnarray|array|tikzcd|cases|matrix|pmatrix|bmatrix|CD';
const cutMath = (text) =>
  text
    .replace(new RegExp(`\\\\begin\\{(${MATH_ENVS})\\*?\\}[\\s\\S]*?\\\\end\\{\\1\\*?\\}`, 'g'), (m) => m.replace(/[^\n]/g, ' '))
    .replace(/\\\[[\s\S]*?\\\]/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/\\\([\s\S]*?\\\)/g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(?<!\\)\$[^$]*(?<!\\)\$/g, (m) => m.replace(/[^\n]/g, ' '));

const hex = (ch) => `U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`;
const findings = [];
const cotes = readdirSync(DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
let files = 0;
for (const cote of cotes) {
  for (const name of readdirSync(join(DIR, cote)).filter((n) => /^batch-\d+\.fr\.tex$/.test(n)).sort()) {
    files++;
    const rel = `transcripts/${cote}/${name}`;
    const raw = readFileSync(join(DIR, cote, name), 'utf8');
    if (raw.normalize('NFC') !== raw) findings.push({ rel, line: 1, msg: 'file is not in Unicode NFC' });
    const kept = raw
      .split('\n')
      .map((l) => (/^\s*%/.test(l) || /^\s*\\foldertitle\{/.test(l) ? '' : l.replace(/(?<!\\)%.*$/, '')))
      .join('\n');
    cutMath(kept)
      .split('\n')
      .forEach((l, i) => {
        for (const ch of new Set(l)) {
          if (ch.codePointAt(0) < 128 || allowed.has(ch)) continue;
          const r = replaced.get(ch);
          const msg = r
            ? `« ${ch} » (${hex(ch)}) should be « ${r.replacement} »: ${r.comment}`
            : `« ${ch} » (${hex(ch)}) is not in scripts/characters.csv${/\p{L}/u.test(ch) ? '' : ' (mathematics outside $…$?)'}`;
          findings.push({ rel, line: i + 1, msg });
        }
      });
  }
}

for (const f of findings) {
  console.log(`${f.rel}:${f.line}: ${f.msg}`);
  if (gha) console.log(`::warning file=${f.rel},line=${f.line}::${f.msg}`);
}
console.log(`check-characters: ${files} batch files, ${findings.length} finding${findings.length === 1 ? '' : 's'}`);
if (strict && findings.length) process.exit(1);
