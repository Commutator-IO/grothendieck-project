#!/usr/bin/env node
/**
 * The checks of the review page, worded in French (asked 24 December 2026): one
 * short question that says what to read on the page and what to verify.
 *
 * src/content/review-fr.json holds the wording of each check, by id:
 *   { q, where, ours, alternative }  two readings of a place
 *   { q, claim, hint }               a finding to confirm
 * It is a source for the scripts and no page imports it. The question about two
 * readings quotes the transcription, so it goes to review-readings.json, which is
 * held back with the transcriptions (#31); the queue keeps a question without a quotation.
 *
 * scripts/review-queue.mjs calls `inFrench` on what it builds. Run alone, this
 * script applies the wording to the queue as it stands:
 *   node scripts/review-fr.mjs
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (f) => join(ROOT, 'src/content', f);
const read = (f) => JSON.parse(readFileSync(at(f), 'utf8'));
const C = (value, verdict, ask) => ({ value, verdict, ...(ask ? { ask } : {}) });

/** The checks on one word of a sampled batch: the passage shows it highlighted. */
const WORD = {
  ill: {
    prompt: 'Peut-on lire le mot marqué […] dans la ligne citée ?',
    choices: [C('Je le lis', 'other', 'Le mot lu'), C('Illisible pour moi aussi', 'illegible')],
  },
  uncertain: {
    prompt: 'Le mot surligné est-il bien celui de la page ?',
    choices: [C('Oui, c’est ce mot', 'right'), C('La page porte autre chose', 'other', 'Ce que porte la page')],
  },
  add: {
    prompt: 'Le mot surligné est-il ajouté de sa main, au-dessus de la ligne ou en marge ?',
    choices: [C('Oui, ajouté de sa main', 'right'), C('Non, il n’est pas sur la page', 'other'), C('Autre chose', 'other', 'Ce que porte la page')],
  },
  supplied: {
    prompt: 'Le mot surligné est-il écrit sur la page, ou suppléé par la transcription ?',
    choices: [C('Suppléé : il n’est pas sur la page', 'right'), C('Sur la page, de sa main', 'other'), C('Autre chose', 'other', 'Ce que porte la page')],
  },
};
const pagesFr = (hint) => {
  const m = /\bpp?\. ([\d–, ]+(?:(?:and|et) \d+)?)/.exec(hint ?? '');
  return m ? m[1].trim().replace(/ and /, ' et ').replace(/,$/, '') : '';
};

/** Rewords `items` and `readings` in place; returns the ids that have no French wording yet. */
export function inFrench(items, readings) {
  const fr = existsSync(at('review-fr.json')) ? read('review-fr.json') : {};
  const missing = [];
  for (const it of items) {
    const w = fr[it.id];
    if (readings[it.id] && it.kind === 'uncertain') {
      if (!w) {
        missing.push(it.id);
        continue;
      }
      const pages = pagesFr(it.hint) || it.page;
      it.section = `Lectures douteuses du dossier ${it.cote}`;
      it.prompt = `Laquelle des deux lectures la page porte-t-elle à cet endroit ?`;
      it.hint = /[–,]| et /.test(String(pages)) ? `Fac-similé, pp. ${pages}, à l’endroit indiqué.` : `Fac-similé, p. ${pages}, à l’endroit indiqué.`;
      it.choices = w.choices ?? [C('Notre lecture est bonne', 'right'), C('L’autre lecture est bonne', 'other'), C('Ni l’une ni l’autre', 'other', 'Ce que porte la page')];
      it.details = it.details?.split('. ')[0] ?? null;
      it.context = 'La réponse est reportée dans la transcription, avec une ligne % Revised.';
      readings[it.id] = { where: w.where, ours: w.ours, alternative: w.alternative, q: w.q };
    } else if (it.kind === 'finding') {
      if (!w) {
        missing.push(it.id);
        continue;
      }
      it.section = 'Constats à confirmer sur le fac-similé';
      it.prompt = w.q;
      it.claim = w.claim;
      it.hint = w.hint;
      it.choices = [C('Oui, la page le montre', 'right'), C('Non, la page montre autre chose', 'other', 'Ce que porte la page'), C('En partie', 'other', 'Ce qui est juste, ce qui ne l’est pas')];
      if (it.details) it.details = `Première vérification, par une machine (en anglais). ${it.details.replace(/^Première vérification, par une machine \(en anglais\)\. /, '')}`;
      it.context = `Ligne ${it.finding ?? it.id.replace(/^finding-/, '')} de l’onglet Findings. Un « oui » permet de la passer à « confirmed ».`;
    } else if (WORD[it.kind] && !readings[it.id] && it.page) {
      Object.assign(it, WORD[it.kind]);
      it.section = 'Mots tirés au sort dans la transcription';
      it.hint = `Fac-similé, p. ${it.page} : retrouver la ligne citée ; seul le mot surligné est à vérifier.`;
      it.context = null;
    } else missing.push(it.id);
  }
  return missing;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const queue = read('review-queue.json');
  const readings = read('review-readings.json');
  const missing = inFrench(queue.items, readings);
  writeFileSync(at('review-queue.json'), `${JSON.stringify(queue, null, 1)}\n`);
  writeFileSync(at('review-readings.json'), `${JSON.stringify(readings, null, 1)}\n`);
  console.log(`${queue.items.length - missing.length} checks in French; ${missing.length} without a French wording${missing.length ? `: ${missing.slice(0, 20).join(', ')}` : ''}`);
}
