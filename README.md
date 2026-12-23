# FileSure Company Search

A fast, client-side Indian company search application built for chartered accountants, lawyers, and business owners to identify the right legal entity—even with abbreviated, historical, incomplete, or mistyped input.

> **Fictional dataset:** All 600 company records in `companies.csv` are fictional. This application does not connect to MCA or any live government registry, and its CIN examples should not be treated as complete real-world validation rules.

**Live URL:** [https://filesure-company-search-blue.vercel.app/](https://filesure-company-search-blue.vercel.app/)

---

## Capabilities

- **Instant browse & pagination:** Alphabetically sorted browse across all 600 fictional companies, 20 records per page.
- **Deterministic name ranking:** Exact current → normalised current → exact former → normalised former → prefix → multi-word → typo-tolerant fallback.
- **Legal abbreviation & punctuation handling:** Expands `Pvt`/`Pvt.`/`Ltd`/`Ltd.` on word boundaries and normalises parentheses while preserving original display names.
- **Typo tolerance:** Bounded word-level Damerau-Levenshtein distance (`0` edits for 1–3 chars, `1` for 4–7 chars, `2` for 8+ chars) with adjacent transpositions; avoids generic legal suffixes.
- **Safe CIN matching:** Exact, partial/registration-number, incomplete (20-char prefix), and 1-edit approximate suggestions clearly separated from exact matches, with reliable substitution/transposition character-diff highlighting.
- **Same-name disambiguation:** Counts distinct CINs sharing exact original registered names (`ExactCurrent` / `NormalisedCurrent`) across the complete filtered result set before pagination and highlights CINs and incorporation dates equally.
- **Former-name explanations:** Always displays the current registered name first, explaining `Matched former name — …` or quieter `Formerly …`.
- **Filters & recovery:** Searchable `State` combobox (natural edit/backspace/Ctrl+A+Delete behaviour), semantic `Status` listbox, AND intersection, independent resets, exact-CIN filter conflict detection, punctuation-only guidance, and a preserved 150-character query limit.
- **Accessibility & utilities:** `/` shortcut outside editable controls, `CIN` format `(i)` popover, exact 21-character Copy CIN with honest clipboard failure handling, Indian rupee grouping (`₹4,29,00,000`), UTC `3-letter` dates (`5 Sep 2015`), sticky opaque desktop table header, and a static `public/404.html`.

---

## Tech stack

- **React 19** & **TypeScript** (strict mode)
- **Vite 6** & **Tailwind CSS 3**
- **Lucide React** icons
- **Fontsource** self-hosted `@fontsource-variable/inter` and `@fontsource/jetbrains-mono` (zero external CDN requests)
- **Vitest** & `jsdom` for automated tests
- **`csv-parse`** (dev-only) for build-time CSV validation

---

## Local setup & scripts

```bash
npm install
npm run dev      # Validates companies.csv -> src/data/companies.json, starts Vite dev server
npm test         # Runs data preparation + Vitest suite (98 tests)
npm run build    # Runs data preparation, tsc --noEmit, and Vite production build into dist/
npm run preview  # Serves the built dist/ bundle locally
```

`npm run data:prepare` runs automatically via `predev`, `prebuild`, and `pretest`.

---

## Project structure

```
companies.csv                    # Authoritative source dataset (600 fictional companies)
scripts/prepare-data.mjs         # Validates schema, uniqueness, dates, capital -> companies.json
public/404.html                  # Brand-matched static HTTP 404 page
src/
  data/
    companies.ts                 # Types + deterministic alphabetical browse sort
    companies.json               # Generated at build/test time (gitignored)
  search/
    normalise.ts                 # Exact & normalised query/name helpers
    editDistance.ts              # Bounded Damerau-Levenshtein distance
    searchCompanies.ts           # Deterministic matching, CIN handling, ranking
    searchCompanies.test.ts      # Slice 2 regression tests (17 tests)
    slice3.test.ts               # Typo, CIN, and adversarial edge-case tests (34 tests)
  components/
    StateCombobox.tsx            # Dependency-free searchable State combobox
    StatusDropdown.tsx           # Accessible semantic Status listbox
    CinInfoPopover.tsx           # Viewport-clamped CIN format explainer
  App.tsx                        # Search state, filters, pagination, live announcements
  Results.tsx                    # Semantic desktop table / responsive cards, Copy CIN, diff mark
  index.css                      # Approved Editorial + Swiss hybrid design system
  App.test.tsx                   # Data integrity & UI/interaction tests (47 tests)
Spec.md                          # Functional & technical specification
Design.md                        # Approved v2.0 design baseline
```

---

## Key engineering decisions

- **Custom deterministic search over a library (e.g. Fuse.js):** With only 600 structured records, an explicit matcher keeps business rules transparent and interview-readable—particularly ranking normalised current names (`Aarohan Foods Pvt Ltd`) above exact former names, keeping exact former names above partial current names, and isolating CIN safety.
- **CIN as unique identity:** Over half of the dataset shares a registered name (132 repeated groups, 308 records). All deduplication and React keys use the 21-character `company_number`.
- **Single-responsibility data validation:** `scripts/prepare-data.mjs` validates exact column order, 600-record count, unique CINs, non-empty required fields, safe-integer capital, and valid ISO calendar dates. Verified byte-for-byte reproducible (`sha256: b2088d9130340748...`).
- **Exact vs. suggested CIN:** Near-complete identifiers (20–22 chars with ≥14 digits) permit at most one edit and surface in an amber uncertainty banner. Equal-length substitutions and unambiguous adjacent transpositions highlight only the differing character(s); insertions, deletions, and incomplete prefixes show no misleading diff highlight.
- **UI library restraint:** `StateCombobox`, `StatusDropdown`, and `CinInfoPopover` are small, zero-dependency components matching existing ARIA and keyboard contracts.

---

## Measured performance (local production build)

Measured against `npm run preview` (`http://127.0.0.1:4173/`) in headless Chromium at `1440×900`:

| Metric | Measured value |
| --- | --- |
| JS bundle (`dist/assets/index-*.js`) | `379.63 kB` raw / `97.89 kB` gzip |
| CSS bundle (`dist/assets/index-*.css`) | `27.53 kB` raw / `6.40 kB` gzip |
| Self-hosted fonts (`Inter` + `JetBrains Mono` woff2) | `48.37 kB` + `64.86 kB` (zero external requests) |
| `DOMContentLoaded` / `load` | `378.0 ms` / `378.2 ms` |
| First Paint / First Contentful Paint | `268 ms` / `684 ms` |
| Empty browse (`input` → 2× `rAF`) | `11.0 ms` |
| `"Manthan Logistics"` | `30.7 ms` |
| `"India"` (broadest query, 211+ hits) | `64.1 ms` |
| `"Manthan Logistcs"` (fuzzy) | `42.0 ms` |
| `"U63241UP2023PTC100001"` (suggested CIN) | `25.8 ms` |
| `"xyzabc123"` (no match) | `24.1 ms` |
| 500-char query (early rejection) | `29.0 ms` |

*Note: Local loopback measurements reflect this machine and headless Chromium, not real mobile CPUs or network conditions.*

---

## Accessibility & responsive design

- Semantic `<table>` (`scope="col"`) with sticky opaque header on desktop (`≥960px`); single-DOM stacked cards on tablet (`640–959px`) and phone (`<640px`).
- Verified zero horizontal overflow at `320×640`, `375×812`, `430×932`, `768×1024`, `1024×768`, `1440×900`, and `720×450` (200% zoom viewport approximation).
- Mobile touch targets verified `≥44px` tall on `375×812`.
- Status always combines full exact text + square colour indicator (`Active`, `Amalgamated`, `Strike Off`, `Under Liquidation`); colour is never the sole indicator.
- High-contrast `#161D26` focus rings distinct from burgundy/rose/amber states; `prefers-reduced-motion` honoured; polite live regions for counts and same-name guidance.

---

## Release-readiness audit

Local production-preview audits (headless Chromium, Lighthouse 12.8.2, two runs; synthetic lab data, not live field measurements):

| Category | Desktop R1 / R2 | Mobile R1 / R2 |
| --- | --- | --- |
| Performance | 71 / 100 | 88 / 96 |
| Accessibility | 100 / 100 | 100 / 100 |
| Best practices | 100 / 100 | 100 / 100 |
| SEO | 54 / 63 | 54 / 63 |

The lower SEO score is intentional: the fictional demonstration is publicly accessible but uses `noindex, nofollow`. The second run also verified a valid `robots.txt`. Timing varied between runs; these scores are not guarantees of production performance.

The local release audit reported 98 passing tests, a successful production build, zero production dependency vulnerabilities at the time of the audit and zero axe-core violations across ten interface states. Automated accessibility audits are not a WCAG conformance certification.

### Live production audit — 23 December 2026

Google PageSpeed Insights (Lighthouse 13.9.0) measured the deployed public URL on desktop and emulated mobile (Slow 4G). Single-run synthetic laboratory results:

| Category / metric | Desktop | Mobile |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 63 | 63 |
| First Contentful Paint | 0.2 s | 0.9 s |
| Largest Contentful Paint | 0.2 s | 0.9 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0.001 |

SEO indexing is deliberately disabled because this is a fictional dataset demonstration. PageSpeed Insights reported no real-user field data; results may vary. [Run the production audit again](https://pagespeed.web.dev/).

Live Chromium smoke tests confirmed the 600-company browse, combined State/Status filtering, duplicate-name guidance, former-name explanations, suggested versus exact CIN matching, no-results recovery and clearing the State selection with keyboard deletion. The public site loaded without sign-in, and the branded unknown-path response returned HTTP 404.

## Known limitations & deployment

- No backend, authentication, sorting, export, or live MCA integration (intentional per `Spec.md` §21).
- No ESLint script is configured; static checking runs via strict `tsc --noEmit` inside `npm run build`.
- Real-device iOS Safari / Android Chrome virtual-keyboard testing, Firefox/Safari cross-browser testing, true 200% browser zoom, and live NVDA/VoiceOver screen-reader audits have not yet been performed.

**Deployment (Vercel recommended):**
1. Push the repository to a public GitHub repo.
2. Import into Vercel using framework preset **Vite** (Build command: `npm run build`, Output directory: `dist`, zero environment variables needed).
3. Keep the static 404 page and avoid a catch-all SPA rewrite. The deployed unknown-path check returned HTTP 404 from the branded page.
4. `vercel.json` configures security headers and immutable caching for fingerprinted assets. The production response confirmed CSP, HSTS, frame protection, content-type protection, referrer and permissions policies; the stylesheet response confirmed immutable caching.
5. After each deployment, verify the public URL, representative searches, mobile layout, browser console, and unknown-path behaviour.

The production domain is linked to the GitHub repository's `main` branch. No backend service or environment variables are required.
