frontend-design impeccable ponytail unslop 
# Slice 7 — Final UX Refinements and Optional Sorting

## Context

The FileSure Company Search application is already complete, deployed on Vercel, and verified in production.

The previous release audit reported:
- 98 passing automated tests.
- Successful TypeScript checking and production build.
- Google PageSpeed Insights performance, accessibility and best practices scores of 100 on both desktop and mobile.
- A deliberately non-indexable fictional company dataset.
- An approved responsive editorial and Swiss-inspired visual design.

This is a tightly scoped enhancement pass, not a redesign.

Before implementation:
- Check the Git working tree and synchronize with the latest remote `main` safely, because the README and social metadata were updated remotely after the initial deployment. Do not overwrite local changes.
- Read `Spec.md`, `Design.md`, `README.md`, `src/App.tsx`, `src/Results.tsx`, `src/index.css`, the existing search implementation, relevant UI components and automated tests.
- Inspect the existing architecture before deciding where changes belong.
- Use appropriate available frontend design, accessibility, React and testing skills.

## 1. Refine paid-up capital typography

Replace the monospace typography used for monetary values in the paid-up capital column and mobile/tablet cards with the existing self-hosted Inter font.

Requirements:
- Eliminate the dotted/slashed zero appearance associated with the current monetary typography.
- Use tabular numerals to maintain consistent numeric alignment.
- Retain Indian currency formatting, including the rupee symbol and Indian digit grouping.
- Preserve right alignment on desktop.
- Retain JetBrains Mono for CIN identifiers.
- Do not unnecessarily modify the typography of dates or other fields.
- Verify large capital amounts at 320px and 375px widths.

Do not introduce additional fonts or external CDN dependencies.

## 2. Improve CIN information popover interactions

Enhance the existing CIN information popover so desktop users can access it by hovering over the `(i)` information button.

Requirements:
- Enable hover activation only on devices that support fine-pointer hovering.
- Use a short opening delay of approximately 150–200ms to prevent accidental activation.
- Allow the pointer to move from the trigger into the popover without dismissing it.
- Use a short closing delay to prevent flickering.
- Preserve desktop click activation so users can intentionally keep the popover open.
- Preserve mobile and touchscreen tap activation.
- Maintain accessible keyboard operation, including Enter, Space and Escape.
- Keyboard focus should make the information discoverable without requiring a mouse.
- Escape dismissal must not immediately reopen the popover while the pointer remains stationary.
- Preserve outside-click dismissal and appropriate focus restoration.
- Retain viewport-aware positioning and scrollbar-safe width clamping.
- Prevent layout shifts, clipping, unexpected scrolling and interference with other dropdowns.
- Preserve all existing CIN explanatory content and fictional-data qualifications.
- Clean up hover timers when the component unmounts.
- Respect reduced-motion preferences.

Do not replace the accessible popover with a native browser tooltip or introduce another UI library.

## 3. Simplify company status presentation

Remove the small colored square indicators accompanying company statuses throughout the application.

Apply consistently to:
- Desktop table results.
- Tablet and mobile result cards.
- The selected Status filter control.
- Every option in the open Status dropdown.

Preserve:
- Active — existing green.
- Amalgamated — existing blue.
- Strike Off — existing burgundy/rose.
- Under Liquidation — existing amber/brown.
- Neutral styling for All statuses.
- Existing colored selected-control backgrounds and borders, where applicable.
- Selected-option checkmarks inside the dropdown.
- Accessible contrast, full status labels and keyboard interactions.

Remove unnecessary marker spacing after removing the indicators.

Do not remove unrelated warning icons, information icons, selection checkmarks or focus indicators.

## 4. Widen the desktop layout

The current centered desktop layout leaves more unused space on the sides than necessary.

Increase the existing maximum content width moderately.

Recommended target:
- Approximately 1280–1320px of maximum content width, subject to visual verification.
- Consistent horizontal alignment between the brand header, search workspace, results, pagination and footer.
- Comfortable responsive page gutters.

Preserve:
- Existing responsive breakpoints unless a demonstrated issue requires adjustment.
- Current table column hierarchy and alignment.
- Sticky table column headers.
- Readable company names and identifiers.
- Existing mobile and tablet card layouts.
- Zero horizontal overflow at supported viewport sizes.

Do not stretch the interface edge-to-edge on ultrawide displays.

Verify at 1024px, 1280px, 1440px and 1920px desktop widths, together with mobile and tablet sizes.

## 5. Introduce a minimal professional footer

Remove the existing Fictional dataset indicator from the top brand header.

Create a restrained footer consistent with the approved warm-neutral and burgundy design system.

The footer should include:
- FileSure branding or a simple brand wordmark.
- Company Search as the application identifier, if visually useful.
- A concise disclosure that the application uses 600 fictional company records and is not connected to an official company registry.

Requirements:
- Use an understated background and thin top border consistent with existing surfaces.
- Position the footer at the bottom of short pages, including no-results states, without making it fixed or sticky.
- Place it naturally after pagination on long pages.
- Ensure correct wrapping and spacing at 320px.
- Avoid unnecessary decorative content.

Do not invent social media accounts, contact information, privacy policies, terms of service or corporate copyright claims.

Because assessment users may never scroll to the footer, preserve a subtle fictional-data disclosure within the results area. Prefer integrating it into existing result-count information rather than adding a prominent new banner.

Preserve the existing `noindex, nofollow` configuration.

## 6. Add optional single-field sorting

Introduce a compact, accessible Sort control near the results count and existing Clear filters action.

The design should use the existing dropdown language, colors, interaction patterns and typography.

Provide five options:

1. Default order
2. Capital: high to low
3. Capital: low to high
4. Newest incorporated
5. Oldest incorporated

The default option must preserve the current application behavior:
- Alphabetically ordered initial browsing.
- Existing deterministic relevance-based ranking when searching.

### Sorting behavior

Apply explicit sorting only after matching and filtering have completed, but before pagination.

The logical sequence must be:

```text
Dataset
→ Existing search and ranking
→ Existing filters
→ Existing applicable result limit
→ Optional sorting
→ Pagination
→ Render
```

Respect the existing search engine result-limit and candidate-safety contracts. Inspect their implementation and do not silently change which records qualify as results.

Requirements:
- Sort capital using the underlying numeric capital value, never the formatted currency string.
- Sort incorporation dates using the validated underlying ISO date value.
- Use stable and deterministic tie-breaking, preserving the original ranked order for equal values.
- Do not mutate source data or search results in place.
- Support only one sorting mode at a time.
- Reset pagination to page 1 when the sorting mode changes.
- Preserve the selected sorting mode when the company query or filters change.
- Preserve the query and filters when sorting changes.
- Keep Clear filters limited to its existing responsibilities; do not unexpectedly reset sorting.
- Selecting Default order must fully restore the original relevance or browse order.
- Explicit sorting may reorder ordinary matched companies, but must not change their match categories, inclusion or exclusion.
- Preserve duplicate-name counts and explanations across the complete applicable result set.
- Preserve former-name indications.

### CIN safety

Do not allow sorting to interfere with identifier safety.

- Exact CIN matches must remain authoritative.
- Suggested CIN matches must never appear as exact matches.
- Preserve incomplete CIN and suggested CIN notices and character-difference highlighting.
- Preserve exact-CIN filter conflict behavior.
- Keep the Sort control disabled or appropriately hidden for single-record results and special CIN suggestion states where sorting provides no meaningful benefit.
- Preserve the selected sorting preference when temporarily entering such a state.

### Responsive interaction

- Integrate the Sort control into the results toolbar on desktop.
- Provide a compact mobile presentation that does not overcrowd the results count, CIN format button or Clear filters.
- Allow the toolbar to wrap naturally when necessary.
- Ensure long sorting labels fit at 320px.
- Maintain accessible names, keyboard navigation, visible focus states, Escape dismissal and meaningful selected-state feedback.
- Maintain 44px mobile touch targets.

Do not introduce multi-column sorting, an advanced sorting modal, export functionality or additional filters.

## 7. Regression protection and automated testing

Preserve every existing functional and accessibility contract.

Add or update appropriate automated tests for:

- Default relevance ranking remaining unchanged.
- Default alphabetical browsing remaining unchanged.
- All four explicit sorting directions.
- Numeric capital sorting rather than lexicographic sorting.
- Chronological date sorting.
- Equal-value deterministic tie-breaking.
- Sorting across results before pagination.
- Page reset when sorting changes.
- Combined query, State, Status and sorting behavior.
- Resetting sorting to Default order.
- Preservation of exact, incomplete and suggested CIN behavior.
- Preservation of duplicate-name and former-name explanations.
- State combobox deletion regression.
- Desktop CIN popover hover activation.
- Transitioning the pointer from the CIN trigger into the popover.
- Popover dismissal via Escape, outside click and pointer exit.
- Mobile tap activation.
- Status marker removal without losing accessible status text.
- Footer rendering in ordinary, short-result and no-result states.

Do not delete legitimate tests or weaken existing assertions merely to make the suite pass. Update assertions only when the intentionally changed interface requires it.

## 8. Production and visual verification

Run:
- `npm test`
- `npm run build`
- Production preview
- Browser-based interaction tests
- Accessibility checks
- Lighthouse audits for desktop and mobile, if available

Check:
- No horizontal overflow at 320px, 375px, 430px, 768px, 1024px, 1280px, 1440px and 1920px.
- No clipped controls, popovers, long company names or capital values.
- No new app-origin console errors.
- No unexpected layout shifts.
- No external font requests.
- No unnecessary dependencies or substantial bundle-size increases.
- No regression in existing search performance or accessibility.
- Existing 404 behavior, security configuration and social metadata remain intact.

Treat the previous live PageSpeed scores as a reference, not a guarantee that individual future measurements will be identical.

Do not manipulate audits simply to obtain perfect scores.

## 9. Documentation

Update `Design.md` to reflect the final approved:
- Paid-up capital typography.
- Text-only status presentation.
- Desktop maximum content width.
- CIN hover/click/tap interactions.
- Footer.
- Sorting-control presentation and responsive behavior.

Update `Spec.md` to document the newly authorized optional sorting feature, sorting precedence, tie-breaking and CIN safety rules. Remove any contradictory statement that categorically excludes sorting, without expanding unrelated project scope.

Update `README.md` to reflect the new feature and verified results. Preserve previously recorded production audit results as historical measurements rather than overwriting them with unverified claims.

## 10. Visual review deliverables

Generate screenshots inside `design-review/final-refinement/`:

1. `desktop-1440.png`
2. `desktop-1920.png`
3. `desktop-sort-open.png`
4. `capital-descending.png`
5. `date-newest.png`
6. `cin-hover-desktop.png`
7. `status-dropdown.png`
8. `mobile-375.png`
9. `mobile-320-sort.png`
10. `footer-desktop.png`
11. `footer-mobile.png`
12. `no-results-footer.png`

Inspect the screenshots and correct any visible regressions before reporting completion.

## Non-negotiable constraints

- No redesign.
- Preserve the existing FileSure visual identity and color palette.
- Preserve the existing search algorithms and dataset.
- Do not introduce new dependencies unless absolutely necessary and justified.
- Do not add fake features, decorative dashboard elements or unnecessary animations.
- Do not modify unrelated Vercel settings.
- Do not commit, push or redeploy until I have reviewed the implementation.

## Final report

Report:
1. Files changed and why.
2. Implementation decisions and any deviations from this prompt.
3. Sorting precedence and behavior.
4. Accessibility and keyboard verification.
5. Actual automated test count and build results.
6. Performance measurements and any regressions.
7. Screenshot paths.
8. Remaining limitations or unresolved issues.

Stop after implementation and verification for my review.

I'm running npm ci to sync node_modules with the @vercel/analytics dependency added by the latest remote commit before rerunning the tests and production build.

Dependencies are synced via npm ci. Running npm test and npm run build now.

Updated the CinInfoPopover test to dispatch pointerover/pointerout (how React 19 synthesizes onPointerEnter/onPointerLeave in jsdom). Running npm test and npm run build now.

Fixed a real relatedTarget type guard (instanceof Node) in CinInfoPopover.tsx caught by the new hover test (prevents TypeError when relatedTarget is window or a non-Node). Re-running npm test and npm run build now.

All 104 tests pass and the production build succeeded. Running Playwright verification against the production preview (127.0.0.1:4173) to check overflow across 8 viewports, hover/tap/keyboard interactions, axe-core accessibility, and capture all 12 screenshots.

Running the Playwright verification script with an inline Vite preview server to capture all 12 screenshots and audit overflow, fonts, hover/tap interactions, and accessibility.

Found and fixed a subtle hover-suppression bug in CinInfoPopover.tsx: pressing Escape while the pointer was inside the popover left suppressHoverRef stuck true because unmounting the popover prevented pointerleave from firing. Replaced the check with pointerOnTriggerRef, updated the unit test to cover both trigger- and popover-hover Escape cases, and re-running npm test, npm run build, and Playwright verification now.

Slice 7 refinements and optional single-field sorting are implemented and locally verified. Nothing has been committed, pushed, or redeployed.

1. Files changed and why
src/index.css — Switched .cell-capital to var(--font-sans) (Inter Variable) with tabular-nums (eliminating dotted/slashed zeros); widened .wrap from 1184px to 1280px; removed .status-sq, .status-control-sq, .status-option-sq, .dataset, and leftover marker gaps; added #root flex-column layout for the non-sticky footer (.site-footer), .summary-count-row/.summary-dataset, and .sort-control/.sort-trigger/.sort-listbox responsive styles with 44px mobile touch targets and reduced-motion support.
src/Results.tsx — Removed the colored square marker from .status-indicator while preserving exact status labels and semantic colors.
src/components/StatusDropdown.tsx — Removed .status-control-sq and .status-option-sq while preserving closed-trigger tints/borders, open-menu semantic text colors, checkmarks, and full keyboard/ARIA behavior.
src/components/CinInfoPopover.tsx — Added fine-pointer desktop hover activation (170ms open delay, 150ms close delay, pointer transfer into popover without dismissal), :focus-visible discoverability, click-to-pin promotion (clicking a hover- or focus-opened popover keeps it open instead of closing), timer cleanup on unmount, Escape dismissal using pointerOnTriggerRef so stationary trigger hover does not reopen while popover hover does not lock future hovers, and instanceof Node guards on relatedTarget.
src/components/SortDropdown.tsx (new) — Dependency-free accessible single-select listbox (Default order, Capital: high to low, Capital: low to high, Newest incorporated, Oldest incorporated) plus pure non-mutating sortResults() helper with viewport-aware alignment on narrow screens (320px).
src/App.tsx — Removed header .dataset badge; added quiet inline · Fictional dataset disclosure inside .summary-count-row; added minimal non-sticky <footer> (FileSure · Company Search + Uses 600 fictional company records. Not connected to any official company registry.); wired sortMode post-filter and pre-pagination (<Analytics /> preserved untouched).
src/App.test.tsx — Added 6 focused test cases covering numeric capital & ISO date sorting, deterministic tie-breaking, pre-pagination sorting & page-1 reset, Clear filters/CIN-suggestion/single-record preservation, SortDropdown keyboard/Escape// suppression, markerless status accessibility, header removal + footer rendering, and CinInfoPopover hover/transfer/Escape/pin/tap.
Design.md, Spec.md, README.md — Updated to v2.1 / v1.1 for Slice 7 changes and new 104-test baseline while preserving historical pre-Slice-7 local and live PageSpeed audit results verbatim.

Untouched: companies.csv, src/search/*, src/data/companies.ts, src/components/StateCombobox.tsx, package.json, package-lock.json, vercel.json, public/*. (Synced node_modules via npm ci first to pick up @vercel/analytics from remote PR #1.)

2. Notable implementation decisions & bugs caught during verification
Sort control visibility: Hidden when filteredResults.length <= 1 or during SuggestedCin/IncompleteCin states (keeping exact-CIN and amber uncertainty layouts uncluttered), while retaining sortMode state so returning to multi-result queries restores the user's chosen order.
Bug caught by unit test: CinInfoPopover initially called contains(event.relatedTarget as Node) without checking instanceof Node, which throws a TypeError if relatedTarget is window (e.g. pointer leaving the viewport). Fixed across all three handlers.
Bug caught by real-browser verification: Pressing Escape while hovering inside the popover left suppressHoverRef stuck true because unmounting skipped onPointerLeave. Replaced with pointerOnTriggerRef so suppression applies only while the pointer is actually on the trigger.
Minor deviation: Did not alter Spec.md §21's Non-Goals list because sorting was never listed there — only added optional single-field sorting under §11.5 and §22.
3. Sorting precedence and behavior
text
Dataset → Existing search & ranking → State/Status filters → sharedIdentities() → Optional sortResults() → Pagination (20/page) → Render
Capital sorts numerically via paid_up_capital_inr; dates sort chronologically via ISO incorporated strings (localeCompare).
Equal values preserve exact original ranked order via original-index tie-breaker (cmp || a.index - b.index).
Changing sort resets pagination to page 1; Clear filters and query/filter changes preserve sortMode.
Duplicate-name counts, former-name cues, exact/partial/incomplete/suggested CIN safety, and diff highlighting remain unchanged.
4. Accessibility & browser verification (Playwright + headless Chromium)
Zero horizontal overflow: 320×640, 375×812, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, and 320×640 with Sort open (listbox sits cleanly at x: 12..228).
Fonts & markers: .cell-capital computes to "Inter Variable" with tabular-nums; CINs remain "JetBrains Mono"; 0 external font requests; 0 .status-sq/.status-control-sq/.status-option-sq elements.
Layout: .wrap is 1280px at both 1440px and 1920px; 8 complete rows visible above the fold at 1440×900 (firstRowTop: 301, firstRowHeight: 66); no-results footer bottom aligns at 900px.
Interactions:
CIN popover: openImmediately: false, openAfterDelay: true, staysOpenInPopover: true, closedAfterEscape: true, reopensAfterLeave: true, closesAfterLeave: true, mobileTapOpensPopover: true.
StateCombobox deletion regression: Delhi (70 companies) → Ctrl+A + Delete + blur → All states (600 companies).
SortDropdown keyboard (ArrowDown, End, Enter, Escape) & / shortcut suppression verified.
axe-core: 0 violations on default browse and Sort-open states.
Console/network: 0 app-origin console errors, 0 page errors, 0 non-analytics HTTP 4xx/5xx responses (ignored local /_vercel/insights 404 from vite preview).
Static assets in dist/: 404.html, robots.txt, and og-preview.png all present.
5. Tests & production build
npm test: 3 test files, 104 passed, 0 failed (searchCompanies.test.ts: 17, slice3.test.ts: 34, App.test.tsx: 53).
npm run build (tsc --noEmit && vite build): passed (dist/assets/index-DjQZeL3p.js 388.32 kB raw / 100.30 kB gzip; dist/assets/index-Di-v0ZTt.css 29.29 kB raw / 6.68 kB gzip).
6. Screenshots reviewed (design-review/final-refinement/, gitignored)

All 12 captures generated and visually inspected — no clipping, overlap, or regressions found:

desktop-1440.png, desktop-1920.png, desktop-sort-open.png, capital-descending.png, date-newest.png, cin-hover-desktop.png
status-dropdown.png, mobile-375.png, mobile-320-sort.png, footer-desktop.png, footer-mobile.png, no-results-footer.png
7. What was not run / remaining caveats
Not run in this pass: local Lighthouse re-run (previous local & live PageSpeed scores remain clearly labeled historical in README.md), Firefox/WebKit checks (only Chromium installed), real mobile device testing, and live NVDA/VoiceOver screen-reader testing.
Note: design-review/final-refinement/ is gitignored per commit 64aaf30, so screenshots remain local only. Let me know once you've reviewed and are ready to commit, push, and redeploy.