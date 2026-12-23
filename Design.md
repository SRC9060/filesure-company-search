# FileSure Company Search — Design Specification

**Version 2.1 · Slice 7 final refinements · 23 December 2026**

**Design status:** Slice 7 updates implemented and locally verified; awaiting final user review before commit/redeploy.  
**Companion:** [Spec.md](./Spec.md) v1.1, especially §§9–16, 18 and 24.

The functional specification governs search, ranking, filtering, identity, accessibility and acceptance criteria. This document records the approved presentation and interaction design, superseding the earlier visual starting direction in Spec.md §12.2 and the earlier pale-blue design specification. It does not redefine search behaviour, data, ranking or pagination.

## 1. Product intent

FileSure is a focused company lookup tool for Indian chartered accountants, lawyers and business owners. A user should be able to find an entity, understand why it matched, distinguish similarly named companies and confidently copy its identifier without opening a second screen.

The selected direction combines **Editorial Registry Minimalism** with **Swiss Utilitarian Precision**: warm archival surfaces, restrained burgundy identity, selective serif typography, a crisp data ledger and carefully designed interaction states.

Prioritise:

- Accurate identity and visible uncertainty over decoration.
- Search and filters above the fold; fast comparison of results.
- Current registered names first, with understandable former-name explanations.
- Full CINs and incorporation dates as differentiators.
- Equivalent functionality across desktop, tablet and phone.
- A calm, trustworthy appearance. The supplied records are fictional; do not imply a live official registry connection or verified government data.

## 2. Visual system

Use existing React, TypeScript, Tailwind CSS, Lucide React and the installed font assets. Keep shared colour, typography and spacing rules in the existing styling layer. Do not introduce another UI framework, animation library or runtime dependency for aesthetics.

### 2.1 Colour and surfaces

| Role | Approved colour or treatment |
|---|---|
| Page canvas and brand header | `#F6F5F1` — warm off-white |
| Search workspace | `#EFECE5` — slightly deeper warm neutral |
| Results surfaces and input fields | `#FFFFFF` |
| Table header | `#F5F3EF` — opaque warm neutral |
| FileSure mark, search accent and primary action | `#6E1F2A` — restrained burgundy |
| Primary text / strong neutral focus | Deep ink, e.g. `#161D26` |
| Table header text | `#3D4550` |
| Primary search boundary | `#4F4A42` |
| Secondary text, rules and boundaries | Existing contrast-safe warm-neutral tokens; stronger field boundaries than decorative dividers |
| Hover and selected State | Subtle warm-neutral tint; visibly distinguish selection from keyboard focus |
| Matched literal text | Restrained pale burgundy mark with readable ink |
| Uncertain CIN notice | Amber/brown ink and pale amber surface, warning icon, clear heading and boundary |
| Reliable suggested-CIN character difference | `#5C2A04` on `#FDE68A` |

The four status colours remain semantic and distinct from the brand accent.

| Status | Semantic text | Selected filter treatment |
|---|---|---|
| Active | `#065F46` | Restrained green tint and border |
| Amalgamated | `#1E40AF` | Restrained blue tint and border |
| Strike Off | `#9F1239` | Restrained red tint and border |
| Under Liquidation | `#854D0E` | Restrained amber/brown tint and border |

Results and dropdown options use the **full status text in semantic colour** (no coloured square indicators and no large pills). The closed Status control retains its light semantic tint and border. Keep neutral dropdown surfaces and a clear selection checkmark. Colour is never the only signal because the exact status text is always present. The neutral reset option is not a company status.

### 2.2 Typography

- Georgia/Cambria serif stack: FileSure wordmark and main page heading only. Keep an editorial, medium-weight title (approximately 30–32 px desktop and 24 px phone).
- Inter Variable: company names, dates, paid-up capital, controls, labels, descriptions, counts and status text.
- JetBrains Mono: CINs and CIN-format example values.
- Use tabular numerals (`tabular-nums`) for dates and paid-up capital amounts so digits align cleanly without dotted/slashed zeros.
- Search text approximately 16 px; company names 15–16 px semibold; supporting values 13–14 px; small labels and status text approximately 12–13 px. These are targets, not fixed constraints on content or zoom.
- Current name is primary; CIN is readable and subordinate; matched historical identity is explicit; incidental history is quieter.
- Retain normal character spacing for identifiers and data. Do not truncate, transform or stylise the supplied name/CIN text into something inaccurate.

### 2.3 Geometry and motion

Use a consistent 4/8/12/16/24/32 px spacing rhythm, modest field corners (approximately 8 px), restrained card corners and light warm hairlines. The primary search field has a slightly stronger edge and minimal elevation; secondary controls should not compete for attention.

Use short colour/opacity transitions and subtle row/card hover feedback. Avoid layout motion, page entrances, heavy shadows, glass, gradients, WebGL, decorative numbering, invented company logos and marketing sections. Respect reduced-motion preferences. Non-interactive rows must not appear clickable.

## 3. Page composition and responsive layout

### 3.1 Header and search workspace

1. Use a compact brand header aligned to the content, with the existing burgundy FileSure icon and serif wordmark at left. The **Fictional dataset** badge is removed from the header and presented instead in a minimal non-sticky footer (plus a quiet inline `· Fictional dataset` disclosure in the results-count row so users who do not scroll still see it).
2. Keep one main heading, **Company search**, above the search and filters. Header and canvas share the same warm background; the search workspace has a subtle warm band. Use a common desktop content maximum of approximately `1280 px` and consistent responsive gutters (approximately 32 px laptop, 24 px tablet, 12–16 px phone). Do not stretch edge-to-edge on ultrawide displays.
3. At desktop widths place the main search field and two equal-width, visibly labelled State and Status controls in a single aligned row. Search is the widest control; approximately 52 px height. Keep its burgundy search icon and desktop `/` shortcut keycap when space permits.
4. At tablet and phone widths use a full-width search field above the filters. Two filters can sit side by side when they fit (e.g. 375 px); stack at narrow widths (e.g. 320 px). Preserve readable selected values, including Under Liquidation. Do not depend on hover.
5. Search placeholder: **Search by company name, former name or CIN** at wider widths; **Name, former name or CIN** at narrow widths. Use a real single-line input placeholder and durable accessible name. A long query scrolls within the input normally; reserve room for the clear action.
6. No hero, introductory filler, redundant heading or sticky mobile search toolbar.

### 3.2 Results summary

Keep results metadata between the search workspace and the results.

- Desktop/tablet paginated example: **Showing 1–20 of 600 companies**.
- Narrow mobile paginated example: **1–20 of 600 companies**.
- Single-page results: **1 company**, **2 companies**, **4 companies**, etc., unless a specific CIN uncertainty state requires different wording.
- Derive counts from distinct, filtered company identities and the actual visible range. Never count a suggested CIN as an exact match.
- Show **Clear filters** whenever either filter is active. It clears only the filters and preserves the query and sorting preference. The search clear action preserves selected filters.
- Provide a compact single-field **Sort** dropdown (`Default order`, `Capital: high to low`, `Capital: low to high`, `Newest incorporated`, `Oldest incorporated`) inside the results toolbar. Use the neutral stone tint when non-default, full keyboard/ARIA/`Escape` support, and `44 px` mobile touch targets. Hide Sort for empty results, single-record results, and special CIN suggestion/incomplete states while preserving the chosen preference when leaving those states.
- Provide a quiet inline `· Fictional dataset` disclosure beside the result count so users see it above the fold without adding a banner.
- Provide the CIN-format action beside the company/CIN table header on desktop and as a quiet labelled secondary action in the card toolbar.
- At 320–375 px, allow the concise count and disclosure on row 1, with Sort, CIN format, and Clear filters wrapping naturally on row 2 without clipping or shrinking touch targets.
- Do not duplicate recovery actions within the same view.

### 3.2.1 Minimal footer

Use a restrained, non-fixed, non-sticky footer (`#EFECE5` background, thin `#D8D5CD` top border) aligned to the shared `1280 px` container:

- Left: FileSure wordmark and `Company Search`.
- Right: concise disclosure — `Uses 600 fictional company records. Not connected to any official company registry.`
- Flex-column page shell keeps the footer at the bottom of short/no-results pages and naturally after pagination on long pages. No social links, contact details, legal policies or invented copyright claims.

### 3.3 Desktop results — 960 px and above

Use a semantic table with scoped column headers in this order:

| Company name & CIN | State | Incorporated | Status | Paid-up capital |
|---|---|---|---|---:|
| **Manthan Logistics Private Limited**<br>`U16488TG1997PTC100685`<br>Formerly Harbourly Electricals Private Limited | Telangana | **23 Oct 1997** | Active | ₹4,29,00,000 |
| **Manthan Logistics Private Limited**<br>`U98736TG2000PTC157129`<br>Formerly Harbourly Trading Pvt Ltd | Telangana | **5 Dec 2000** | Active | ₹3,28,00,000 |

- The first column contains the full current name, then the complete selectable CIN with Copy, then relevant historical identity. Other columns align consistently. Allow first-column wrapping and natural height growth.
- Use a single white results surface, fine horizontal dividers, modest perimeter and a distinguishable warm table header.
- Target about 66–67 px for uncomplicated desktop rows, using compact padding (approximately 8 px vertically, 16 px horizontally). Do not enforce fixed heights or shrink type for density. Long or historical names expand as needed.
- At 1440 × 900, the initial browse view should show search and filters plus approximately eight complete simple rows without scrolling (the final capture meets this density target).
- Keep paid-up capital and its heading right-aligned. Ensure the other fields remain complete even on laptop displays.
- Keep column headings sticky at the viewport top during desktop table scrolling, constrained to the table. Use an opaque background and bottom rule. Preserve column alignment, focus visibility and popover layering. Avoid an unnecessary nested scroll container or sticky mobile controls.

### 3.4 Tablet and phone results — below 960 px

Use one accessible representation per record, with shared presentation/business metadata. Do not expose duplicated interactive copies.

- **640–959 px:** compact white cards. Put current name, CIN and history in the identity area; put status at top right if it fits. Below a continuous fine divider, align state, incorporation date and right-aligned capital in three columns.
- **Below 640 px:** full-width stacked cards. Current name gets the full first line and wraps; CIN and Copy sit below it, followed by history when relevant. A divider separates identity from a compact two-column detail grid: State / Status, then Incorporated / Paid-up capital. Right-align the right column.
- Typical phone cards use approximately 12–16 px insets and 8–12 px separation, with natural height. Do not enforce a fixed card height. Long names, status or historical details must wrap rather than disappear.
- The 375 px browse screenshot shows three complete ordinary cards. At 320 px, preserve the full CIN, copy affordance and all fields with no horizontal page overflow.
- The two Manthan companies should remain readily comparable in the same viewport where possible, including distinct incorporation dates and CIN emphasis.

## 4. Filter interactions

### 4.1 Searchable State combobox

The available states are derived from the dataset, sorted alphabetically. Retain **All states** as a neutral reset option at the top of the unsearched list.

Keep separate committed filter and editable draft values. These semantics are deliberate:

| Action | Expected behaviour |
|---|---|
| Closed control, no filter | Display All states |
| Open with no filter | Empty editable draft, neutral Search state placeholder, full option list |
| Open with an existing state | Seed the editable draft with the actual committed value, not a placeholder containing that value; show the full option list until an edit |
| Begin a replacement search | Make typing/replacing another state's name straightforward without requiring manual deletion of a placeholder |
| Partial edit (e.g. Delhi → Delh) | Draft text remains editable; filter dropdown options without changing the committed company filter |
| Explicitly delete the entire input | Immediately reset the committed State filter; display Search state while open and the full option list |
| Blur/dismiss after explicit deletion | Display All states; never resurrect the deleted state |
| Select an option through click or keyboard confirmation | Commit the chosen state, close the list and apply the existing pagination reset |
| Cancel a non-empty uncommitted edit with Escape, Tab, blur or outside click | Restore the still-committed selection; if it was explicitly cleared, do not restore the old state |
| No matching state options | Show No states found; Enter must not select a nonexistent option |
| Clear icon or All states | Reset only State, preserving the query and Status |

Do not automatically select the first or only suggestion. Hide All states during a non-empty option search. Opening alone must not reset a filter. Support Backspace, Delete, caret movement, selection replacement, Ctrl+A/Command+A, paste, arrows, Enter, escape and visible active-option scrolling. Ensure the clear button returns focus predictably without an unintended dropdown reopen.

Use accessible combobox/listbox semantics, correct expanded/selected state, stable option identities and valid active-descendant references. Keep option targets usable on mobile. All filtering still uses the existing AND semantics in Spec.md §11.

### 4.2 Status dropdown

Use the approved lightweight single-select listbox, with no search field or additional library.

- Closed, inactive value: **All statuses**.
- Closed selected value: full status label with restrained semantic tint/border (no square indicator).
- Open menu: neutral **All statuses** reset first, then Active, Amalgamated, Strike Off and Under Liquidation in semantic colour (text-only, no square indicators). Distinguish the selected option with a check or accessible equivalent.
- Clear/reset Status independently of State and the company query.
- Support Arrow keys, Home/End, Enter/Space, Escape, Tab, outside dismissal, visible focus, selection semantics and appropriate focus return.
- Preserve actual status labels exactly. Do not infer legal conclusions from the colour treatment.

## 5. Company identity and same-name disambiguation

Use CIN as identity. Preserve every distinct record, even when current registered name, state and status coincide.

Same-name guidance is a presentation rule using the existing winning match metadata and complete **filtered** result set before pagination; never rerun or change the search engine to implement it.

1. Consider only ExactCurrent and NormalisedCurrent winning matches. Group by the exact original registered-name string and count distinct CINs.
2. A group qualifies when at least two distinct CINs remain. Do not merge rows, reorder results or combine different original spellings merely because their normalised forms agree.
3. For one qualifying group, use a quiet information notice. Examples:
   - **2 companies share this registered name. Check the CIN and incorporation date.**
   - **2 of 4 results share this registered name. Check the CIN and incorporation date.**
   - If several groups qualify, a general notice such as “Some companies share a registered name. Check the CIN and incorporation date.” is appropriate.
4. On qualifying records, emphasise the complete CIN with a subtle neutral background or stronger ink; make the incorporation date semibold. Keep both names primary and equally weighted. Do not imply that one of the records is preferred.
5. Suppress this exact-name cue during browsing, partial-only, fuzzy, former-only and CIN searches and when fewer than two eligible same-name records remain. Other matching rows can coexist but must not inflate the group count.

Data-backed review fixtures:

- **Manthan Logistics Private Limited**, Telangana + Active: exactly the two records in §3.3, distinguishable by CIN, incorporation date and capital. Without filters, five original exact-name records are available; broader results do not inflate their group.
- **Aarohan Foods Pvt Ltd:** two normalised current-name records precede two former-name records. The guidance describes only the two repeated current names.
- **Aarohan Infra (India) Private Limited** and **Aarohan Infra India Private Limited:** different original strings; no false identical-name claim.
- **Manthan Logistics:** broad query; no exact-name disambiguation banner merely because results contain repeated names.

## 6. Match explanations, CIN assistance and recovery

### 6.1 Name highlights and former names

For reliable direct partial-name matches, use a restrained literal mark in the winning field. Preserve source text and avoid fragmented marks over suffixes or complete matching registered names. Skip highlighting for browse, empty input, full-name matches, fuzzy guesses and ordinary CIN results. If the literal match cannot be represented faithfully, omit decorative marks.

Always show the current registered name first. Use **Matched former name — [original former name]** when the former field caused the winning match. Use quieter **Formerly [original former name]** for incidental history. Omit absent history. Preserve approximate-name guidance where applicable. Do not make plain history text look like navigation.

### 6.2 CIN certainty and character differences

| Match state | Presentation |
|---|---|
| Exact CIN | Exact CIN match; ordinary record, no uncertainty styling |
| Partial CIN | Partial CIN matches; normal filtered count/range; do not imply uniqueness |
| Incomplete CIN | Explicit incomplete-identifier explanation; prompt verification of the suggested full number |
| Suggested CIN | Full-width amber warning before the first candidate: **No exact CIN found** — actual suggestion count and “Verify the number before using it.” Explicit **Suggested CIN** label on the candidate |
| Approximate name | Approximate name matches; preserve the original typed query, ranking and actual count |

For SuggestedCin candidates only, the presentation may highlight a reliably determined character difference:

- Compare the identifier forms consistently with existing CIN normalisation, without changing the user's visible input.
- For equal-length 21-character identifiers, highlight a single substitution or unambiguous adjacent transposition; explain the actual position(s) and entered versus suggested character(s).
- Use an amber treatment with readable contrast. Do not imply a confirmed correction.
- Suppress extra difference marking for insertion, deletion, incomplete identifiers, ambiguous comparisons and other match categories. Keep the existing candidate label and uncertainty warning.
- Copy the exact complete candidate CIN, not displayed formatting. Never change the input, candidate order or selection automatically.

Example: query `U63241UP2023PTC100001` suggests `U63241UP2023PTC100000`, Chandika Textiles Private Limited, Uttar Pradesh, Strike Off, 22 Jul 2023, ₹1,42,00,000. The last character differs (entered 1, suggested 0). The warning and candidate label are essential, not replaced by highlighting.

Also verify `U63241UP2023PTC10000` (incomplete, no naïve character-difference mark) and the amber-collision fixture: query `U87474KA2021PLC101910` with Under Liquidation suggests `U87474KA2021PLC101918`, Manthan Steels India Limited, Karnataka, 24 Dec 2021, ₹3,37,00,000. Separate warning and status meaning by text, icon and hierarchy; neither is colour-only.

### 6.3 CIN format popover

Provide optional contextual education without diverting the user from search.

Heading: **What does a CIN mean?**

Show the complete example `U63241UP2023PTC100000` followed by six labelled segments:

| Segment | Label |
|---|---|
| U | Listing prefix |
| 63241 | Industry code |
| UP | State code |
| 2023 | Incorporation year |
| PTC | Company type |
| 100000 | Registration no. |

Use a balanced three-column grid at wider popover sizes and a two-column grid below approximately 400 px. Preserve the fictional-data disclaimer:

> Example from the fictional dataset. This structure should not be treated as a complete validation rule for real-world company identifiers.

Open from a labelled information action (`Enter`, `Space`, click or tap). On fine-pointer hover-capable desktop devices (`(hover: hover) and (pointer: fine)`), allow hover activation after a short `170 ms` opening delay, let the pointer move from the trigger into the popover without dismissing it, and close after a `150 ms` leave delay. Also open on keyboard `:focus-visible` focus (suppressed when returning focus from `Escape`). Clicking a hover- or focus-opened popover promotes it to pinned rather than closing it. Pressing `Escape` dismisses cleanly, restores focus to the trigger, and suppresses immediate hover reopen only while the pointer remains stationary on the trigger. Clean up hover timers on unmount and respect `prefers-reduced-motion`. Clamp position and size against the actual client viewport (including scrollbar space); allow positioning above the anchor or internal vertical scrolling when necessary. At 320 px the panel and its complete content must remain accessible, with horizontal gutters. Layer it above the sticky header and nearby controls as needed. This is educational presentation, not an identifier validation rule or external lookup.

### 6.4 Empty, conflict and input-limit states

Keep recovery panels aligned with the results, with a concise heading, a helpful supporting line and a relevant clear action where appropriate.

| Condition | Required presentation and recovery |
|---|---|
| Initial, empty or whitespace-only query | Browse company records subject to current filters |
| Punctuation-only query | Enter a company name or CIN; allow editing or clearing |
| Unknown query | **No companies found**; check spelling, use fewer words or search by former name or CIN. Clear search preserves filters |
| Exact CIN excluded by filters | **No companies match your filters**; explain that the CIN matches a company outside selected filters. Clear filters preserves the CIN |
| Other filter conflict | **No companies match your filters**; suggest removing State or Status filters. Never imply an unconfirmed exact match |
| Over 150 characters | Shorten your search to 150 characters or fewer. Preserve the full input for editing; do not truncate into a false exact match |
| Existing data-load failure, if applicable | Explain the failure and offer a real recovery action if available; no manufactured network dependency |

Keep the full uncertainty notice before suggested candidates. Do not show unrelated fuzzy records to mask a filter conflict. No artificial loading delays.

## 7. Formatting and accessibility

- Preserve the full original registered names and complete 21-character CINs. Names may wrap naturally; do not ellipsise legal identity. CIN must remain readable, selectable and copyable, even at 320 px and zoom.
- Format paid-up capital using accurate Indian digit grouping and the rupee symbol (e.g. ₹4,29,00,000 or ₹6,00,000); use consistent alignment. Display unambiguous incorporation dates (e.g. 23 Oct 1997, 5 Dec 2000), without timezone-related day shifts.
- Provide copy actions with meaningful accessible names tied to the identifier. Keep them visible at rest. Confirm successful copying only after the actual clipboard action succeeds; make a failure recoverable with manual selection. Avoid unnecessary layout shifts.
- Keep the `/` shortcut for focusing the main search outside editable controls and active option-entry contexts. Do not steal text entry or native keyboard navigation.
- Use semantic HTML, meaningful labels, table headers, correct card reading order, accessible listboxes and popovers. Announce meaningful result count/recovery/uncertainty changes via an appropriate polite status region, without announcing every row.
- All controls must remain keyboard reachable and usable with a visible focus indicator. Use a strong ink or burgundy ring that is distinct from selection and does not get obscured by sticky content.
- Target at least 4.5:1 normal-text contrast, 3:1 essential control/focus contrast and 44 × 44 px mobile touch targets. Use unobtrusive padding where appropriate. Confirm actual hit areas, not just icon size.
- Preserve Previous/Next pagination, page/range indication, boundary disabled states and sensible focus. Keep 20 records per page where specified. Ensure query/filter changes reset pagination according to Spec.md; draft State text alone does not.
- Keep full accessibility at 200% browser zoom and in responsive layouts, including virtual keyboard and viewport-constrained dropdowns. Respect prefers-reduced-motion.
- Do not claim conformance or assistive-technology compatibility solely from screenshots, automated tests or an implementation summary.

## 8. Final design decisions and evidence

The earlier blue-band visual prototype and the three isolated design concepts were exploratory. The approved hybrid is the production design baseline. The final micro-polish unified the brand header with the warm page canvas, refined desktop density and mobile toolbar layout, and repaired an observed State combobox deletion bug.

Evidence supplied for approval:

- Latest four captures: `design-review/micro-polish/desktop-default.png`, `state-deleted-open.png`, `mobile-375.png`, `mobile-320.png`.
- Previous targeted captures in `design-review/final/` show the coloured Status menu, CIN-format popover, same-name records, suggested-CIN character difference, sticky desktop header and tablet divider. Earlier review captures cover recovery states and additional viewport widths.
- Final report states that 97 of 97 automated tests passed (17 search, 33 typo/CIN, 47 app), and the TypeScript/Vite production build passed. These are reported local results, not a fresh independent execution for this document.
- Reported Chromium verification reproduced the stale Delhi selection defect, confirmed explicit deletion restored the broader India + Active results (124 instead of the Delhi-filtered 15), and verified backspace, Ctrl+A/Delete, blur and independent filter preservation.
- Latest screenshots show eight complete desktop rows at 1440 × 900, three complete simple mobile cards at 375 × 812, the compact 320 × 640 layout, and the cleared State control with Active remaining selected. The final human review found no blocking visual defect.
- Earlier Chromium checks reported no horizontal overflow across 320, 375, 430, 768, 1024 and 1440 px, and a 720 × 450 viewport approximation of 200% zoom. The most recent micro-polish rechecked 320, 375 and 1440 px. A viewport approximation is not the same as a full browser-zoom/accessibility test.
- A stale previous dev-server WebSocket reconnect was reported during browser reuse, not an identified production app error. Recheck production console in Slice 6.

Do not treat the design approval as sign-off on all functional tests or production accessibility. The latest working-tree source and full local test logs were not independently inspected for this design-document handoff.

## 9. Acceptance and Slice 6 handoff

Keep Spec.md T01–T68 and the earlier search, identity, filter and pagination guarantees. The following are design/interaction regression checks, not new search rules.

- [ ] Re-run the complete automated suite and production build on the exact commit to be shipped. Retain valid behavioural assertions; update UI assertions only for intentional wording/interaction changes.
- [ ] Check default browse and actual result layout at 320 × 640, 375 × 812, 430 × 932, 768 × 1024, 1024 × 768 and 1440 × 900; also test widths immediately around layout breakpoints and actual 200% browser zoom.
- [ ] Verify State opening without a prior selection, typing over an existing selection, individual-character editing, full deletion via Backspace and select-all/Delete, cancellation, keyboard selection and independent reset. Verify that the company query and Status persist.
- [ ] Verify Status keyboard navigation, complete semantic labels, reset and focus, including Under Liquidation at a narrow width.
- [ ] Verify Manthan same-name records with and without filters; Aarohan mixed current/former results; exact, partial, incomplete and suggested CIN states; reliable versus ambiguous difference highlighting; exact original clipboard output and recovery.
- [ ] Verify unknown query, filter conflict, punctuation-only query, 500-character pasted query, long Orchidale name, longest status, large amounts, pagination and all required recovery controls.
- [ ] Verify sticky table header, popover stacking/clamping, keyboard focus, live announcements, actual contrast and touch targets, and reduced-motion behaviour. Check clipboard failure as well as success.
- [ ] Recheck Firefox/Safari and real mobile virtual-keyboard behaviour as practical; perform assistive-technology checks or document what remains untested. These were not performed in the reported Chromium pass.
- [ ] Review the actual Git diff and dependency changes; preserve the original CSV, generated data, search/ranking modules and unrelated working-tree changes. Confirm no accidental preview assets or development-only files enter the production bundle.
- [ ] Keep the AI conversation evidence and genuine bug-fix history for the assignment walkthrough. Complete production performance checks, code quality/lint review, README and deployment in Slice 6. No lint script was reported at the Slice 5 handoff.

**Design freeze:** The visual direction is accepted. Further design changes should be limited to verified usability, accessibility or correctness defects, not new themes or decorative enhancements. No dashboard, authentication, backend, sorting, export, analytics, saved searches, live registry integration or extra dependency is part of this design.

The final standard is a calm, predictable interface that helps the user identify the correct fictional company, including when names are identical or a CIN is uncertain.
