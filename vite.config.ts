import { defineConfig, loadEnv, type Plugin } from 'vite'
import { request } from 'node:https'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import allowedEditions from './relay/allowed.json' with { type: 'json' }
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Streams Montpellier's own PDFs through this origin, so the pane can show
 * the original files.
 *
 * The pane cannot point at `grothendieck.umontpellier.fr` directly, and not
 * for want of trying. Two blockers, both measured:
 *
 * — The server sends `X-Frame-Options: SAMEORIGIN`. No other origin may embed
 *   it, so a probe iframe receives no document at all. This one is decisive on
 *   its own and would outlive every other fix.
 * — Its certificate expired on 10 December 2025, so the load fails TLS
 *   verification, and the click-through warning does not render in a frame.
 *
 * A cross-origin `fetch` is no way round it either: there are no CORS headers.
 * Both restrictions, though, are enforced by the *browser* against the remote
 * origin. A request made server-side is subject to neither — so this
 * middleware fetches the file and re-serves it from localhost, where the frame
 * is same-origin and the certificate is not in question. Nothing is stored:
 * the bytes pass straight through.
 *
 * **Range requests are what make this usable rather than a curiosity.**
 * Montpellier honours them (verified: `206` with a correct `Content-Range`),
 * so forwarding the browser's `Range` header means a viewer opening page 400
 * of the 204 MB Long March fetches the few hundred kilobytes it needs, not the
 * whole volume. Swallowing the header and streaming from byte zero would make
 * every page turn a full download.
 */
function montpellierSource(): Plugin {
  const UPSTREAM = 'https://grothendieck.umontpellier.fr/'

  const serve = (req: any, res: any, next: () => void) => {
    const path = decodeURIComponent((req.url ?? '').split('?')[0])
    const m = /^\/source\/([\w-]+)\.pdf$/.exec(path)
    // The community editions, keyed by slug in `relay/allowed.json`, which is
    // generated from editions.json. Same route as the deployed relay so that
    // what works in development is what ships.
    const e = /^\/edition\/([\w.-]+)\.pdf$/.exec(path)
    if (!m && !e) return next()

    // Only a shelfmark, and only ever as `<id>.pdf`. The pattern excludes
    // slashes and dots, so no request can be steered off this host or up the
    // path — this middleware must not become an open proxy. A community
    // document is looked up rather than interpolated, for the same reason.
    const url = m
      ? `${UPSTREAM}${m[1]}.pdf`
      : (allowedEditions as Record<string, string>)[e![1]]
    if (!url) {
      res.statusCode = 404
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      return res.end(`No such edition document: ${e![1]}\n`)
    }

    /**
     * `https.request` rather than `fetch`, for two reasons that both bite.
     *
     * `fetch` ignores a `node:https` agent outright — Node's implementation is
     * undici, which wants a `dispatcher`, and silently dropping the option
     * leaves the expired certificate rejected and every request failing with a
     * bare "fetch failed". And `rejectUnauthorized` belongs here, per request,
     * rather than in `NODE_TLS_REJECT_UNAUTHORIZED`, which is a process-wide
     * switch that would disable verification for everything else the dev
     * server ever does.
     *
     * The certificate is genuinely the University of Montpellier's, issued by
     * GEANT. It is its end date that has passed, not its identity.
     */
    const upstream = request(
      url,
      {
        // Only Montpellier's certificate has expired; the edition hosts must
        // verify normally.
        rejectUnauthorized: !m,
        // Named, for the same reason the deployed relay is: a request with no
        // user agent looks like a scraper in Montpellier's logs. The reader's
        // own headers still do not travel — only the range.
        headers: {
          'User-Agent':
            'grothendieck.commutator.io facsimile relay, dev (+https://grothendieck.commutator.io/method/)',
          ...(req.headers.range ? { Range: req.headers.range } : {}),
        },
      },
      (r) => {
        res.statusCode = r.statusCode ?? 502
        res.setHeader('Content-Type', 'application/pdf')
        res.setHeader('Accept-Ranges', 'bytes')
        for (const h of ['content-length', 'content-range']) {
          if (r.headers[h]) res.setHeader(h, r.headers[h] as string)
        }
        // A folder never changes once digitised, and a viewer seeking through
        // a 200 MB scan asks for a great many ranges.
        res.setHeader('Cache-Control', 'public, max-age=86400')
        r.pipe(res)
      },
    )

    // Montpellier down, or no network: say so plainly rather than hanging.
    upstream.on('error', (e: Error) => {
      res.statusCode = 502
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end(`Could not reach ${url}\n${e.message}\n`)
    })
    upstream.end()
  }

  return {
    name: 'montpellier-source',
    configureServer: (s) => void s.middlewares.use(serve),
    // `vite preview` serves `dist/`, which has no proxy of its own — without
    // this, checking a production build would show no facsimiles at all.
    configurePreviewServer: (s) => void s.middlewares.use(serve),
  }
}

/**
 * Keeps the local-only transcriptions out of a build made with their switch off.
 *
 * Quillen's notebooks (#36) and the Bourbaki archive (#50) are transcribed
 * into git-ignored directories and rendered into git-ignored
 * public/transcripts-quillen/ and public/transcripts-bourbaki/, which the dev
 * server serves as it serves public/transcripts/. But Vite copies the whole of
 * public/ into dist/, so a build on the machine that holds them would carry
 * them too. Unless the build is made with VITE_RENDER_QUILLEN (resp.
 * VITE_RENDER_BOURBAKI) exactly `true`, the copy is deleted from dist/ and the
 * collection's entries are dropped from dist/manifest.json. In CI the
 * directories never exist, so this only ever acts on a local build.
 */
function localTranscripts(env: Record<string, string>): Plugin {
  const collections = [
    { dir: 'transcripts-quillen', on: env.VITE_RENDER_QUILLEN === 'true', keys: ['quillen'] },
    { dir: 'transcripts-bourbaki', on: env.VITE_RENDER_BOURBAKI === 'true', keys: ['bourbaki', 'bourbakiItems'] },
  ]
  let outDir = 'dist'
  return {
    name: 'local-transcripts',
    apply: 'build',
    configResolved: (c) => void (outDir = resolve(c.root, c.build.outDir)),
    closeBundle() {
      const off = collections.filter((c) => !c.on)
      for (const c of off) rmSync(resolve(outDir, c.dir), { recursive: true, force: true })
      const path = resolve(outDir, 'manifest.json')
      if (!off.length || !existsSync(path)) return
      const manifest = JSON.parse(readFileSync(path, 'utf8'))
      for (const c of off) for (const k of c.keys) delete manifest[k]
      writeFileSync(path, JSON.stringify(manifest, null, 2))
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    montpellierSource(),
    localTranscripts({ ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env } as Record<string, string>),
  ],
  // GitHub Pages serves a project site under /<repo>/; the deploy workflow
  // would fill BASE_PATH in that case. Here the site is published on the
  // custom domain grothendieck.commutator.io, so the root is correct.
  base: process.env.BASE_PATH ?? '/',
  build: {
    rollupOptions: {
      // One HTML entry per tab. Hosting is static: /archive/ is served from its
      // own index.html, with no client-side router and no redirect trick. A URL
      // opened on one batch still works in six months, which matters when a
      // transcription stretches over months.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        fonds: resolve(import.meta.dirname, 'fonds/index.html'),
        archive: resolve(import.meta.dirname, 'archive/index.html'),
        method: resolve(import.meta.dirname, 'method/index.html'),
        built: resolve(import.meta.dirname, 'built/index.html'),
        contribute: resolve(import.meta.dirname, 'contribute/index.html'),
        findings: resolve(import.meta.dirname, 'findings/index.html'),
        maps: resolve(import.meta.dirname, 'maps/index.html'),
        hand: resolve(import.meta.dirname, 'hand/index.html'),
        pageXml: resolve(import.meta.dirname, 'page-xml/index.html'),
        fondsIndex: resolve(import.meta.dirname, 'index/index.html'),
        letters: resolve(import.meta.dirname, 'letters/index.html'),
        timeline: resolve(import.meta.dirname, 'timeline/index.html'),
        notices: resolve(import.meta.dirname, 'notices/index.html'),
        diagrams: resolve(import.meta.dirname, 'diagrams/index.html'),
        formulas: resolve(import.meta.dirname, 'formulas/index.html'),
        quillen: resolve(import.meta.dirname, 'quillen/index.html'),
        bourbaki: resolve(import.meta.dirname, 'bourbaki/index.html'),
        illusie: resolve(import.meta.dirname, 'illusie/index.html'),
        buffalo: resolve(import.meta.dirname, 'buffalo/index.html'),
        review: resolve(import.meta.dirname, 'review/index.html'),
        search: resolve(import.meta.dirname, 'search/index.html'),
      },
    },
  },
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
}))
