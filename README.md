# Brightlane Labs — Next.js Global Search

Demo company website for **Brightlane Labs** built with Next.js (App Router), TypeScript, Tailwind CSS, and a client-side global search engine (`Ctrl+K` / `Cmd+K`).

Live demo: [search-capability.vercel.app](https://search-capability.vercel.app/)

## Architecture Overview

- **Single Content Source**: All 20 static routes render from `src/content/pages.ts`.
- **Build-Time Indexer**: `scripts/build-search-index.ts` reads `src/content/pages.ts`, `content/search-overrides.json`, and `content/intents.json`, chunks sections (>600 chars) at paragraph/sentence boundaries, removes duplicate boilerplate across >2 pages, validates everything with Zod, and writes `public/search-index.json` (enforcing a 300 KB raw limit).
- **Pure Search Engine (`src/lib/search/`)**: Uses `MiniSearch` + Porter `stemmer` with NFD normalization, stop-word filtering, fuzzy matching (`>3` chars), last-word prefix matching (`>=2` chars), contiguous-run intent matching, route grouping, and safe `<mark>` snippet highlighting.
- **Lazy Search UI**: `SearchTrigger` loads the `SearchDialog` chunk (`next/dynamic`, `ssr: false`) and fetches `/search-index.json` only on hover, focus, idle, or open.
- **Analytics & Server Logging**: Pushes events to `window.dataLayer` (when `NEXT_PUBLIC_GTM_ID` is set) and posts fire-and-forget JSON logs to `POST /api/search-log` with Zod validation, 2 KB body cap, privacy filtering, and in-memory per-session rate limiting.

## Setup & Scripts

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure optional environment variables (copy `.env.example` to `.env.local` if needed):
   - `NEXT_PUBLIC_GTM_ID`: Optional Google Tag Manager container ID (e.g. `GTM-XXXXXXX`). Leave empty to skip loading GTM.
   - `APP_URL`: Optional hosted application URL.

3. Available scripts:
   - `npm run dev` — Runs `predev` (`tsx scripts/build-search-index.ts`) and starts Next.js dev server on port `3000`.
   - `npm run build` — Runs `prebuild` (`tsx scripts/build-search-index.ts`) and builds the production Next.js app.
   - `npm run start` — Starts the production Next.js server on port `3000` (search logs print to stdout).
   - `npm run lint` — Runs `tsc --noEmit`.
   - `npm run clean` — Removes `.next` and generated `public/search-index.json`.

## Documentation

See [`docs/report.md`](docs/report.md) for the full technical report, measured performance benchmarks, sample log output, and limitations.
