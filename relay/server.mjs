#!/usr/bin/env node
/**
 * The facsimile relay: Montpellier's own PDFs, re-served over a valid
 * certificate and framable by the site.
 *
 * This is the same twenty lines the Vite dev middleware runs, packaged to be
 * deployed. It exists because of three facts about
 * `grothendieck.umontpellier.fr`, all measured rather than assumed:
 *
 * — `X-Frame-Options: SAMEORIGIN` — no other origin may embed its files, so a
 *   probe iframe receives no document at all.
 * — Its certificate expired on 10 December 2025, so the load fails TLS
 *   verification, and the click-through warning does not render in a frame.
 * — No CORS headers, so a cross-origin `fetch` is barred too.
 *
 * All three bind the *browser* against the remote origin, and none applies to
 * a request made server-side.
 *
 * ## Why Node
 *
 * Skipping verification of the expired certificate requires
 * `rejectUnauthorized`, which Node has and edge or serverless V8 runtimes do
 * not — there, `fetch()` throws and no configuration helps. That one line
 * below decides the hosting choice for this whole file.
 *
 * The upside is that it needs no DNS arrangement whatsoever: deploy this
 * anywhere, take the hostname the platform gives you — it already has a valid
 * certificate — and point the site at it. The relay does not have to live on
 * a domain of ours, because `frame-ancestors` decides who may frame a
 * document, not what the origin is called.
 *
 * ## What it does not do
 *
 * It stores nothing and copies nothing. Bytes pass straight through, `Range`
 * included — which is what makes a 204 MB volume usable: opening page 400
 * fetches a few hundred kilobytes, not the volume.
 *
 * It is deliberately not a general proxy: only `GET`/`HEAD`, only
 * `/source/<shelfmark>.pdf`, and `ALLOWED_ORIGINS` decides who may frame it.
 * A relay that forwarded anything to anywhere would be someone else's problem
 * within a week.
 *
 *   PORT=8787 ALLOWED_ORIGINS=https://grothendieck.commutator.io node server.mjs
 */

import { createServer } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const PORT = Number(process.env.PORT ?? 8787);
const UPSTREAM = 'https://grothendieck.umontpellier.fr/';

/**
 * The community editions, by slug — generated from `editions.json`.
 *
 * A second upstream, and a different case from Montpellier's. Montpellier
 * serves its own scans over an expired certificate and forbids framing; the
 * relay exists because a reader's browser cannot make a request the reader is
 * plainly entitled to make. These are scholarly editions on academic web
 * servers, one of which sets `X-Frame-Options` deliberately.
 *
 * So the terms are narrower. Only files named in `editions.json` — never a
 * pattern over a hostname, which would make this an open proxy for two
 * university servers. Nothing is stored. The site shows the editors' names
 * above every one of these documents and links to the original beside it, and
 * the relay names itself in its user agent so that anyone reading their logs
 * can see what the traffic is and stop it if they would rather it stopped.
 */
const EDITIONS = (() => {
  try {
    return JSON.parse(readFileSync(resolve(import.meta.dirname, 'allowed.json'), 'utf8'));
  } catch (e) {
    // A relay without the file still serves facsimiles, so it starts — but it
    // says so at the top of the log rather than answering 404 to every
    // /edition request and leaving an operator to guess. This is not a
    // hypothetical: the file was once left out of the Docker image, and the
    // silent empty table is how that reached production.
    process.stderr.write(`relay: no allowed.json (${e.code ?? e.message}) — no community editions will be served\n`);
    return {};
  }
})();

/**
 * Who may embed the relay's responses.
 *
 * This is the difference between relaying a request a reader's own browser
 * would have made, and standing up a public mirror of someone else's archive.
 * The first is reasonable; the second is not ours to do.
 */
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? 'https://grothendieck.commutator.io')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

/** Only a shelfmark, and only as `<id>.pdf` — never a path, never another host. */
const PATH = /^\/source\/([\w-]+)\.pdf$/;

/** A community document, by the slug `allowed.json` keys it under. */
const EDITION_PATH = /^\/edition\/([\w.-]+)\.pdf$/;

/** How the relay identifies itself to Montpellier. See the request below. */
const RELAY_UA =
  'grothendieck.commutator.io facsimile relay (+https://grothendieck.commutator.io/method/)';

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');

  if (url.pathname === '/health') {
    res.writeHead(200, {
      'Content-Type': 'text/plain',
      /**
       * Readable from anywhere, and never cached.
       *
       * The site probes this before framing anything: it is the one route
       * answered by the relay alone, with no request to Montpellier behind
       * it, so it is what a reader's arrival should knock on. That only works
       * if the browser may read the answer — hence the header, which gives
       * away nothing but the word "ok" — and if the answer is fresh, since a
       * cached "ok" would report a sleeping instance as awake.
       *
       * Reading it also distinguishes the relay from its host: an instance
       * still starting up is answered for by the platform, in HTML.
       */
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
    });
    return res.end('ok\n');
  }

  const path = decodeURIComponent(url.pathname);
  const m = PATH.exec(path);
  const e = EDITION_PATH.exec(path);
  if (!m && !e) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found\n');
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain' });
    return res.end('Method not allowed\n');
  }

  // The slug is looked up, never interpolated into a URL: an unknown one is a
  // 404 here rather than a request to somewhere unintended.
  const target = m ? `${UPSTREAM}${m[1]}.pdf` : EDITIONS[e[1]];
  if (!target) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    // Distinguish "this slug is not on the list" from "there is no list",
    // which are the same 404 to a reader and quite different to whoever has
    // to fix it.
    return res.end(
      Object.keys(EDITIONS).length === 0
        ? 'No community editions are configured on this relay (allowed.json missing).\n'
        : `No such edition document: ${e[1]}\n`,
    );
  }
  // Only Montpellier's certificate is the expired one. Everything else must
  // verify normally, and an exception granted per upstream keeps it that way.
  const skipTls = Boolean(m);

  /**
   * `rejectUnauthorized: false` for this upstream and this upstream only.
   *
   * The certificate is genuinely the University of Montpellier's, issued by
   * GEANT; it is its end date that has passed, not its identity. Setting it
   * per request rather than through `NODE_TLS_REJECT_UNAUTHORIZED` keeps the
   * exception to the one connection that needs it.
   */
  const upstream = httpsRequest(
    target,
    {
      method: req.method,
      rejectUnauthorized: !skipTls,
      /**
       * Nothing identifying the *reader* travels onward — no cookies, no
       * referer, and the reader's own user agent is dropped. Only the range
       * they asked for.
       *
       * But the relay names *itself*. Without this, Montpellier's logs show
       * requests with no user agent at all, which is what a scraper looks
       * like — the worst possible impression for something whose whole
       * defence is that it stores nothing and would rather not exist. An
       * archivist reading those logs can now see what the traffic is and
       * where to complain, and the URL leads to the page explaining why a
       * relay is needed and what would let us delete it.
       */
      headers: {
        'User-Agent': RELAY_UA,
        ...(req.headers.range ? { Range: req.headers.range } : {}),
      },
    },
    (up) => {
      const headers = {
        'Content-Type': 'application/pdf',
        'Accept-Ranges': 'bytes',
        // A digitised folder does not change. Long caching is what keeps a
        // reader paging through a scan from re-fetching the same ranges.
        'Cache-Control': 'public, max-age=86400',
        // Montpellier's own X-Frame-Options is deliberately not forwarded —
        // removing it is the entire purpose — but it is replaced rather than
        // dropped, so the file is framable by this site and nobody else.
        'Content-Security-Policy': `frame-ancestors ${ALLOWED_ORIGINS.join(' ')}`,
      };
      for (const h of ['content-length', 'content-range', 'etag', 'last-modified']) {
        if (up.headers[h]) headers[h] = up.headers[h];
      }
      const origin = req.headers.origin;
      if (origin && ALLOWED_ORIGINS.includes(origin)) {
        headers['Access-Control-Allow-Origin'] = origin;
        // pdf.js on /page-xml/ reads the file by ranges, and needs to see these to do so.
        headers['Access-Control-Expose-Headers'] = 'Accept-Ranges, Content-Range, Content-Length';
        headers.Vary = 'Origin';
      }

      res.writeHead(up.statusCode ?? 502, headers);
      up.pipe(res);
    },
  );

  // Montpellier down, or no network: say so plainly rather than hanging.
  upstream.on('error', (e) => {
    res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Could not reach ${target}\n${e.message}\n`);
  });
  upstream.end();
});

server.listen(PORT, '0.0.0.0', () => {
  process.stdout.write(
    `Facsimile relay on :${PORT}\n  upstream  ${UPSTREAM}\n` +
      `  editions  ${Object.keys(EDITIONS).length} documents\n` +
      `  framable by  ${ALLOWED_ORIGINS.join(', ')}\n`,
  );
});
