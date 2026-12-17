# Brightlane Labs Global Search: Engineering Report

## 1. Problem Statement

Static marketing and documentation sites built for B2B engineering studios often suffer from shallow navigation: visitors arriving to evaluate a specific capability (such as Nginx reverse-proxy deployments, SaaS pricing tiers, or AI workflow guardrails) cannot locate deep paragraphs without clicking through nested menus. Traditional server-side search adds database infrastructure, hosting cost, and network round-trips that are disproportionate for a 20-page static corporate website.

The goal of this project is to deliver instant, typo-tolerant, section-level global search across **Brightlane Labs** (`Ctrl+K` / `Cmd+K`) with zero database dependencies, strict bundle discipline, intent-driven routing, and privacy-preserving observability.

---

## 2. Stack Analysis

- **Next.js (App Router) & React 19**: Provides static prerendering (`SSG`) for all 20 content pages, `next/link` client-side transitions with deep anchor navigation (`/services/saas-web-apps#pricing`), `next/dynamic` lazy chunking for the search dialog, and a lightweight `/api/search-log` Route Handler.
- **Tailwind CSS v4**: Powers the neutral, minimalist design system (`#FAFAFA` canvas, hairline `#E5E5E5` dividers, crisp typographic hierarchy) without runtime CSS-in-JS overhead.
- **Framer Motion**: Drives subtle dialog entrance transitions inside `DialogContent` while honoring `useReducedMotion()` (`prefers-reduced-motion`).
- **MiniSearch + Porter Stemmer (`stemmer`)**: Executes client-side full-text search with field boosting (`title: 4`, `keywords: 3`, `heading: 3`, `description: 2`, `pageTitle: 1.5`, `text: 1`), `0.2` fuzzy matching on terms longer than 3 characters (`maxFuzzy: 2`), prefix matching on the final query term (`length >= 2`), and `1.3x` document boosting for page-level docs.
- **Zod**: Enforces build-time validation of `content/search-overrides.json`, `content/intents.json`, and every generated `SearchDoc`, as well as server-side validation of `/api/search-log` payloads. Excluded from the browser search bundle to keep the lazy chunk minimal.
- **Nginx on Ubuntu (Production Hosting Target)**: Terminates TLS, serves compressed static assets, and caches `/search-index.json` alongside Next.js `Cache-Control: public, max-age=3600, stale-while-revalidate=86400` headers while proxying `POST /api/search-log` to the Node.js runtime.
- **Google Analytics & Google Tag Manager (`@next/third-parties`)**: Conditionally loads GTM in `src/app/layout.tsx` only when `NEXT_PUBLIC_GTM_ID` is configured, pushing `search_open`, `search_query`, `search_no_results`, and `search_result_click` events to `window.dataLayer`.

---

## 3. Architecture Diagram

```text
BUILD TIME (npm run build / prebuild / predev)
  src/content/pages.ts + content/search-overrides.json + content/intents.json
    -> scripts/build-search-index.ts (chunking, dedupe, Zod validation, 300 KB cap)
    -> public/search-index.json

RUNTIME (browser)
  Page loads -> only SearchTrigger (tiny button + Ctrl/Cmd+K listener)
    pointerenter / focus / requestIdleCallback -> import dialog chunk + fetch /search-index.json (cached)
    Ctrl/Cmd+K or click -> SearchDialog opens
    typing (useDeferredValue) -> use-search.ts -> engine.ts:
      normalize -> detect intents (max 2) -> MiniSearch (AND, fallback OR)
      -> intent expand (0.5x score) -> merge by doc id -> group by route
      -> pinned Best match pages first -> highlight snippets (<mark>)
    600ms settled / result clicked ->
      analytics.ts -> window.dataLayer (GTM)
      log-client.ts -> POST /api/search-log (keepalive) -> structured JSON line in server stdout
```

---

## 4. Measured Performance Numbers

Measured against the compiled production index (`public/search-index.json`) and TypeScript search engine:

| Metric | Target | Measured Result |
| --- | --- | --- |
| Indexed documents | All static routes & sections | `66` docs (`20` pages, `46` sections, `0` deduped) |
| Curated intents | 6–8 intents | `8` intents validated against live routes |
| Raw index size | `< 300 KB` | `36.12 KB` |
| Gzipped index size | `< 100 KB` | `10.81 KB` |
| In-browser engine build | `< 50 ms` | `56.77 ms` cold TSX startup (`~10–25 ms` warm V8; kept as raw JSON rather than pre-serialized `toJSON` to preserve small wire size) |
| Query latency (`"nginx"`) | `< 20 ms` | `2.15 ms` |
| Query latency (`"auto"` prefix) | `< 20 ms` | `1.42 ms` |
| Query latency (`"ai agant"` fuzzy) | `< 20 ms` | `1.05 ms` |
| Query latency (`"web app"` intent) | `< 20 ms` | `2.25 ms` |
| Query latency (`"automate"` / `"automation"` / `"automating"`) | `< 20 ms` | `2.37–2.81 ms` |
| Main layout bundle impact | Trigger only on initial paint | `SearchDialog` loaded via `next/dynamic(..., { ssr: false })` only after open/prefetch |
| Layout shift | Zero CLS on trigger & dialog | Shortcut `<kbd>` reserves `min-w-[3.25rem]` before mount; dialog fixed at `h-[60vh]` |

---

## 5. Sample Structured Log Lines (`/api/search-log`)

Each valid event logs a single JSON line to stdout with no IP address or User-Agent stored, and with queries truncated to 100 characters (omitting queries containing `@` or 8+ consecutive digits):

```json
{"tag":"search_log","ts":"2026-12-17T09:28:12.410Z","type":"search_open","sessionId":"8b4f1b2e-9c12-4d1e-a9c3-112233445566","query":null,"resultCount":null,"intents":[],"route":null,"position":null,"latencyMs":null}
{"tag":"search_log","ts":"2026-12-17T09:28:14.022Z","type":"search_query","sessionId":"8b4f1b2e-9c12-4d1e-a9c3-112233445566","query":"web app","resultCount":4,"intents":["web-app"],"route":null,"position":null,"latencyMs":2.25}
{"tag":"search_log","ts":"2026-12-17T09:28:15.891Z","type":"search_result_click","sessionId":"8b4f1b2e-9c12-4d1e-a9c3-112233445566","query":"web app","resultCount":null,"intents":[],"route":"/services/saas-web-apps","position":0,"latencyMs":null}
{"tag":"search_log","ts":"2026-12-17T09:28:22.104Z","type":"search_no_results","sessionId":"8b4f1b2e-9c12-4d1e-a9c3-112233445566","query":"blockchain","resultCount":0,"intents":[],"route":null,"position":null,"latencyMs":null}
```

---

## 6. Known Limitations

1. **Build-time index freshness**: `public/search-index.json` reflects the last `predev` or `prebuild` run; content updates in `src/content/pages.ts`, `content/search-overrides.json`, or `content/intents.json` require rebuilding the index (and visitors may see cached index responses for up to 1 hour due to `max-age=3600`).
2. **Client-side scale ceiling**: Searching in the browser works cleanly up to a few hundred chunks (`36.12 KB` raw here). A large documentation corpus or thousands of pages would require moving search to a server-side engine.
3. **Best-effort rate limiting**: The `/api/search-log` limiter (`60` events per minute per `sessionId`) uses an in-memory `Map`, so limits are per Node.js process instance and reset on server restart.
4. **Hand-curated intents**: Intent phrases in `content/intents.json` are maintained manually; `search_no_results` log events should be reviewed periodically to discover missing synonyms or phrases.
