#!/usr/bin/env node
/**
 * Refreshes the Buffalo checks of the local review tab (dev server only).
 *
 *   npm run buffalo-review
 *
 * Reads the local transcripts (transcripts-buffalo/*.en.md, git-ignored) and writes their
 * checks into public/transcripts-bourbaki/review.json, the ignored file the review tab reads,
 * keeping every non-Buffalo document as it is. Two kinds of check:
 *
 *   - each doubtful hearing `[?]` still in a transcript, played from the paragraph's timestamp,
 *     with what Whisper heard when the second pass recorded it;
 *   - each blackboard item marked `u` (a probable oral slip of the lecturer, from the Lean
 *     checks of docs/buffalo-corrections.md), played from its spoken time, to confirm by ear
 *     that the slip is his and not the transcript's;
 *   - each blackboard item marked `uncertain` (shown with a « ? » on the board), to confirm.
 *
 * A check keeps its id when the same question comes back, so answers already given in the
 * browser (saved under those ids) stay attached; a new question gets a new id.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const SRC = resolve(root, 'transcripts-buffalo');
const FILE = resolve(root, 'public/transcripts-bourbaki/review.json');
if (!existsSync(SRC)) {
  console.log('No transcripts-buffalo/ here — nothing to review.');
  process.exit(0);
}

const old = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { docs: [] };
const oldDocs = new Map(old.docs.map((d) => [d.id, d]));
// Optional local map of the tape files: { <video id>: [{ src, start, end }] }, start and end in
// seconds of the video. transcripts-buffalo/ is git-ignored, so the map stays on this machine.
const TAPES_FILE = resolve(SRC, 'tapes.json');
const TAPES = existsSync(TAPES_FILE) ? JSON.parse(readFileSync(TAPES_FILE, 'utf8')) : {};
// Optional local map of precise times of the doubtful hearings: { <side>: { <last six words>: second } }.
const MT_FILE = resolve(SRC, 'mark-times.json');
const MARK_TIMES = existsSync(MT_FILE) ? JSON.parse(readFileSync(MT_FILE, 'utf8')) : {};
const hms = (s) => s.split(':').map(Number).reduce((a, b) => a * 60 + b, 0);
const plain = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').trim();

const docs = [];
let doubts = 0;
let paras = 0;
const TRIAGE = existsSync(resolve(SRC, 'triage.json')) ? JSON.parse(readFileSync(resolve(SRC, 'triage.json'), 'utf8')) : {};
let minors = 0;
const MATH = /\$|[=→⊂∈≃≅×⊗∐∏]|\b(sheaf|sheaves|presheaf|presheaves|topos|topoi|functor|morphism|scheme|categor\w*|colimit|isomorph\w*|cohomolog\w*|homotop\w*|fibre|fiber|kernel|cokernel|epimorph\w*|monomorph\w*|adjoint|affine|subset|variety|torsor|stack|representab\w*|equivalence|theorem|lemma|proposition|counterexample|axiom|abelian|commutative|polynomial|tensor|quotient|topolog\w*|stalk|germ|injective|surjective|bijective|noetherian|integer|monoid|ordinal|cardinal|ideal|module|algebra|group|ring|limit|equation|formula|dimension)s?\b/i;
let slips = 0;
let boards = 0;
let kept = 0;
for (const f of readdirSync(SRC).filter((x) => /^[\w-]{11}-\d+\.en\.md$/.test(x)).sort()) {
  const stem = f.replace(/\.en\.md$/, '');
  const video = stem.slice(0, 11);
  const side = stem.slice(12).padStart(5, '0');
  const id = `buffalo-${video}-${side}`;
  const md = readFileSync(resolve(SRC, f), 'utf8');
  const head = /^# (.+)$/m.exec(md)?.[1] ?? stem;
  const whisper = /Second pass on the doubtful hearings: Whisper/.test(md);
  const body = md.slice(md.indexOf('-->') + 3);
  const prev = oldDocs.get(id);
  const byQ = new Map((prev?.checks ?? []).map((c) => [c.q, c.id]));
  let next = Math.max(0, ...(prev?.checks ?? []).map((c) => Number(c.id.split('-').pop()) || 0)) + 1;
  const used = new Set();
  // Old doubts by minute and rank within it, for questions whose context wording changed.
  const byT = new Map();
  for (const c of prev?.checks ?? []) {
    if (!c.q.startsWith('Doubtful')) continue;
    if (!byT.has(c.t)) byT.set(c.t, []);
    byT.get(c.t).push(c.id);
  }
  const rankAt = new Map();
  const checkId = (q, t) => {
    let k = byQ.get(q);
    if ((!k || used.has(k)) && t !== undefined) {
      const r = rankAt.get(t) ?? 0;
      rankAt.set(t, r + 1);
      k = byT.get(t)?.[r];
    }
    if (k && !used.has(k)) {
      used.add(k);
      kept++;
      return k;
    }
    const n = `b${video}-${side}-${next++}`;
    used.add(n);
    return n;
  };
  const checks = [];

  // Doubtful hearings, one check per paragraph (one minute of listening answers all its marks).
  // A paragraph is minor when none of its marks sits near mathematics: no formula and no
  // mathematical word within a few words of the gap. Minor checks are hidden unless asked for.
  const stamps = [...body.matchAll(/\*\*\[(\d+:\d\d:\d\d)\]\*\*/g)].map((m) => [m.index, hms(m[1])]);
  const byPara = new Map();
  for (const m of body.matchAll(/\[\?\]( *<!-- *whisper: *([\s\S]*?) *-->)?( *<!-- *whisper-v3: *([\s\S]*?) *-->)?/g)) {
    const at = stamps.filter(([i]) => i < m.index).pop()?.[1] ?? 0;
    if (!byPara.has(at)) byPara.set(at, []);
    byPara.get(at).push(m);
  }
  // One check per doubtful hearing, so that each takes half a minute: the second where it starts
  // (from the Whisper word timestamps in transcripts-buffalo/mark-times.json when a model anchors on
  // the context, else interpolated between the paragraph stamps), the sentence around it, and the
  // two machine hearings offered as answers. A paragraph is minor when none of its marks sits near
  // mathematics; its marks are hidden unless asked for.
  const words = (x) => x.replace(/<!--[\s\S]*?-->/g, ' ').replace(/\*\*/g, ' ').split(/\s+/).filter(Boolean);
  const keyOf = (ws) =>
    ws
      .map((w) => w.toLowerCase().replace(/[^\p{L}\p{N}_]/gu, ''))
      .filter(Boolean)
      .slice(-6)
      .join(' ');
  const heardOf = (x) => {
    const v = x && plain(x);
    return v && !v.startsWith('…') && v !== 'nothing heard' && v.split(' ').length <= 10 ? v : '';
  };
  const seen = new Set();
  const uniq = (id) => {
    let u = id;
    for (let n = 2; seen.has(u); n++) u = `${id}-${n}`;
    seen.add(u);
    return u;
  };
  for (const [at, marks] of byPara) {
    const near = marks.map((m) => plain(body.slice(Math.max(0, m.index - 60), m.index + 30 + m[0].length)));
    const pid = `b${video}-${side}-t${at}`;
    const minor = pid in TRIAGE ? TRIAGE[pid] === 'minor' : !near.some((w) => MATH.test(w));
    const next = stamps.find(([i]) => i > marks[0].index);
    const p0 = stamps.filter(([i]) => i < marks[0].index).pop()?.[0] ?? 0;
    marks.forEach((m) => {
      const left = words(body.slice(Math.max(0, m.index - 400), m.index));
      const exactT = MARK_TIMES[stem]?.[keyOf(left.slice(-12))];
      const frac = next ? (m.index - p0) / Math.max(1, next[0] - p0) : 0;
      const est = at + frac * Math.max(1, (next?.[1] ?? at + 60) - at);
      const t = Math.round((exactT ?? est) * 10) / 10;
      const before = left.slice(-22).join(' ');
      const after = words(body.slice(m.index + m[0].length, m.index + m[0].length + 400)).slice(0, 16).join(' ');
      const heard = [];
      for (const [who, h] of [
        ['Whisper large-v3', heardOf(m[4])],
        ['Whisper turbo', heardOf(m[2])],
      ])
        if (h && !heard.some((x) => x.text.toLowerCase() === h.toLowerCase())) heard.push({ who, text: h });
      const mmss = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
      checks.push({
        // keyed by the words before the mark, so that an answer stays with its place when other
        // marks of the paragraph are resolved and drop out
        id: uniq(`${pid}-${createHash('sha1').update(keyOf(left.slice(-12))).digest('hex').slice(0, 6)}`),
        t: Math.floor(t),
        at: t,
        exact: exactT !== undefined,
        page: 0,
        batch: 0,
        q: `Doubtful hearing at ${mmss}: « … ${before.split(' ').slice(-8).join(' ')} [?] ${after.split(' ').slice(0, 6).join(' ')} … ». What does he say?`,
        ctx: { before, after },
        heard,
        ...(minor ? { minor: true } : {}),
      });
      doubts++;
      if (minor) minors++;
    });
    paras++;
  }

  // Probable oral slips on the boards of this side.
  const board = resolve(SRC, `${video}-${String(Number(side)).padStart(4, "0")}.json`);
  const boardAlt = resolve(SRC, `${stem}.json`);
  const bf = existsSync(boardAlt) ? boardAlt : existsSync(board) ? board : null;
  if (bf) {
    for (const it of JSON.parse(readFileSync(bf, 'utf8')).items ?? []) {
      if (!it.u && !it.uncertain) continue;
      const q = it.u
        ? `Probable oral slip (blackboard item, corrected after the Lean checks): « ${plain(it.text)} ». Does he say it as the board has it, and is the slip his rather than the transcript's?`
        : `Uncertain blackboard item: « ${plain(it.text)} ». Is this what he says and writes here?`;
      checks.push({ id: checkId(q), t: it.t, page: 0, batch: 0, q });
      if (it.u) slips++;
      else boards++;
    }
  }
  checks.sort((a, b) => a.t - b.t);
  if (!checks.length) continue;
  docs.push({
    id,
    title: `${head}${whisper ? ' · checked with Whisper' : ''}`,
    video,
    pdf: '',
    item: `https://www.youtube.com/watch?v=${video}`,
    ...(TAPES[video] ? { audio: TAPES[video] } : {}),
    checks,
  });
}

// Optional local list of questions pinned at the top of the tab, asked by the edition's articles:
// { docs: [{ id, title, video, checks: [{ id, t, q }] }] }, t in seconds of the video.
const PIN_FILE = resolve(SRC, 'pinned.json');
const pinned = (existsSync(PIN_FILE) ? JSON.parse(readFileSync(PIN_FILE, 'utf8')).docs : []).map((d) => ({
  pdf: '',
  item: `https://www.youtube.com/watch?v=${d.video}`,
  ...(TAPES[d.video] ? { audio: TAPES[d.video] } : {}),
  ...d,
  id: `buffalo-pinned-${d.id}`,
  checks: d.checks.map((c) => ({ page: 0, batch: 0, ...c })),
}));
const others = old.docs.filter((d) => !d.id.startsWith('buffalo-'));
writeFileSync(
  FILE,
  JSON.stringify({ built: new Date().toISOString().slice(0, 10), docs: [...pinned, ...others, ...docs] }),
);
console.log(
  `${docs.length} Buffalo sides: ${doubts} doubtful hearings in ${paras} paragraphs (${minors} minor), ${slips} probable oral slips, ${boards} uncertain board items; ${kept} checks kept their id`,
);
