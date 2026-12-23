# FileSure Company Search — Product & Technical Specification

| Property | Value |
|---|---|
| Version | 1.0 |
| Status | Approved for implementation |
| Project | FileSure Company Search |
| Dataset | 600 fictional Indian companies |
| Application type | Responsive, client-side web application |
| Deployment | Public static hosting |
| Estimated implementation time | Approximately 3 hours |

---

## 1. Product Objective

Build a fast, accessible and professional company search experience that helps Indian chartered accountants, lawyers and business owners identify the correct company, even when they enter incomplete, abbreviated, historical or misspelled information.

The application must help users distinguish between companies with identical or similar registered names.

### Primary user goals

- Find a company using its registered name.
- Locate a company using its former name.
- Look up a company using its company identification number (CIN).
- Find relevant companies despite reasonable spelling mistakes.
- Distinguish between companies sharing identical or similar names.
- Narrow results using state and status filters.
- Understand why a particular company appeared in the results.
- Recover easily from unsuccessful searches.

### Core product principles

1. Preserve the identity of every distinct company.
2. Prioritise accurate and explainable search results.
3. Make uncertainty visible when suggesting approximate matches.
4. Keep important identifying information immediately accessible.
5. Maintain a simple, predictable and responsive interface.
6. Keep the implementation understandable and easy to modify.

---

## 2. Assignment Requirements

### Mandatory functional requirements

- Search across all 600 supplied companies.
- Support registered-name searches.
- Support former-name searches.
- Support company-number searches.
- Handle reasonable spelling mistakes.
- Display sufficient information to distinguish similar companies.
- Filter results by state and status.
- Provide helpful feedback when nothing matches.

### Mandatory design requirements

- Professional appearance suitable for FileSure's intended audience.
- Clear visual hierarchy, typography, spacing and colour.
- Intuitive first-time experience.
- Responsive desktop and mobile layouts.
- Appropriate handling of empty, incorrect and excessively long input.

### Mandatory submission requirements

- Publicly accessible deployment without authentication.
- Public GitHub repository containing the complete source code.
- Complete, unedited AI conversations used during the assignment.
- Walkthrough video of ten minutes or less, including screen, face and voice.
- Demonstration of application functionality.
- Explanation of one meaningful design decision.
- Code walkthrough.
- Demonstration of at least one genuine AI mistake and how it was identified and corrected.

### Additional product decisions

The following behaviours refine the assignment requirements:

- Deterministic search ranking.
- Explicit former-name match explanations.
- Safe approximate CIN suggestions.
- Legal abbreviation normalisation.
- Pagination.
- Filter-conflict detection.
- Indian currency formatting.
- Dataset-backed automated regression tests.

---

## 3. Verified Dataset Findings

The supplied CSV has been independently inspected before implementation.

### 3.1 Dataset overview

| Property | Verified value |
|---|---:|
| Total company records | 600 |
| Columns | 7 |
| Unique company numbers | 600 |
| Distinct registered names | 424 |
| States | 10 |
| Statuses | 4 |
| Companies with former names | 90 |
| Companies without former names | 510 |
| Distinct former names | 86 |
| Completely duplicate records | 0 |
| Missing values outside old_name | 0 |
| Longest registered name | 45 characters |
| Longest former name | 37 characters |
| Earliest incorporation date | 1985-01-05 |
| Latest incorporation date | 2024-12-17 |
| Minimum paid-up capital | ₹2,00,000 |
| Maximum paid-up capital | ₹4,99,00,000 |

### 3.2 Source data schema

| Field | Data type | Required | Description |
|---|---|---|---|
| company_number | String | Yes | Unique company identifier |
| name | String | Yes | Current registered name |
| old_name | String or null | No | Former registered name |
| state | String | Yes | Registered state |
| incorporated | ISO date string | Yes | Incorporation date |
| status | String | Yes | Company status |
| paid_up_capital_inr | Number | Yes | Paid-up capital in INR |

The original CSV remains the source of truth.

Blank former names may be represented internally as null. Original display values must otherwise be preserved.

### 3.3 Duplicate company analysis

| Grouping | Repeated groups | Records involved | Occurrences beyond first |
|---|---:|---:|---:|
| Registered name | 132 | 308 | 176 |
| Name + state | 28 | 57 | 29 |
| Name + status | 64 | 139 | 75 |
| Name + state + status | 8 | 16 | 8 |
| Name + state + status + incorporation date | 0 | 0 | 0 |
| Company number | 0 | 0 | 0 |

More than half of all companies share an exact registered name with another company.

All eight groups sharing identical names, states and statuses have distinct incorporation dates and company numbers.

The company number must be used as the unique record identity throughout the application.

### 3.4 Former-name analysis

| Property | Exact comparison | After expanding Pvt Ltd |
|---|---:|---:|
| Distinct former names | 86 | 84 |
| Distinct names overlapping current names | 29 | 49 |
| Current company records involved | 46 | 71 |
| Former-name records involved | 30 | 53 |

Four distinct former names appear in more than one company record.

A company can match a query through both its current and former names. Such a company must appear exactly once.

### 3.5 Registered-name patterns

| Naming pattern | Records |
|---|---:|
| Brand + Sector + Private Limited | 331 |
| Brand + Sector + India Private Limited | 159 |
| Brand + Sector + Limited | 58 |
| Brand + Sector + India Limited | 32 |
| Brand + Sector + (India) Private Limited | 16 |
| Brand + Sector + (India) Limited | 4 |

Additional observations:

- 506 registered names end with Private Limited.
- 94 registered names end with standalone Limited.
- 211 registered names contain India.
- 20 registered names contain (India).
- 35 former names contain Pvt Ltd.
- The dataset contains 25 distinct brand words and 12 business-sector words.

### 3.6 State distribution

| State | CIN state code | Records |
|---|---|---:|
| Delhi | DL | 70 |
| Uttar Pradesh | UP | 70 |
| Gujarat | GJ | 67 |
| Rajasthan | RJ | 65 |
| Karnataka | KA | 62 |
| Maharashtra | MH | 60 |
| West Bengal | WB | 57 |
| Tamil Nadu | TN | 52 |
| Kerala | KL | 52 |
| Telangana | TG | 45 |
| **Total** | | **600** |

### 3.7 Status distribution

| Status | Records |
|---|---:|
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |
| **Total** | **600** |

Preserve the original status labels exactly as supplied.

### 3.8 Company number structure

Every supplied company number is a unique 21-character uppercase identifier.

Example: `U63241UP2023PTC100000`

| Positions | Example | Observed component |
|---|---|---|
| 1 | U | Listing-status prefix |
| 2–6 | 63241 | Industry code |
| 7–8 | UP | State code |
| 9–12 | 2023 | Incorporation year |
| 13–15 | PTC | Company type |
| 16–21 | 100000 | Registration number |

All 600 records have internally consistent state codes and incorporation years.

The observed structure describes this supplied dataset and should not be treated as a complete validation standard for every real-world Indian company identifier.

---

## 4. Technical Architecture

### 4.1 Technology stack

| Technology | Responsibility |
|---|---|
| React | User interface and interaction |
| TypeScript | Type safety and explicit data contracts |
| Vite | Development server and production build |
| Tailwind CSS | Responsive styling and visual consistency |
| Vitest | Automated unit and regression testing |
| Static hosting | Public deployment |

### 4.2 Architecture decisions

- Perform all search operations in the browser.
- Use the supplied CSV as the original data source.
- Prefer reproducible build-time conversion into validated JSON.
- Avoid a backend, database and external search services.
- Keep search logic independent of React components.
- Keep application state local wherever practical.
- Avoid unnecessary abstractions and global state management.
- Use strict TypeScript settings.
- Keep runtime dependencies minimal.

### 4.3 Data ingestion

The data preparation process must:

1. Read the original CSV using a reliable CSV parser.
2. Verify the expected column names.
3. Validate required fields.
4. Verify that exactly 600 records are present.
5. Verify that all company numbers are unique.
6. Validate numeric capital values.
7. Validate incorporation dates.
8. Handle blank former names consistently.
9. Preserve distinct companies sharing identical names.
10. Produce a reproducible dataset suitable for client-side consumption.

Invalid required data must produce a clear validation failure.

Do not silently discard malformed records.

### 4.4 Separation of responsibilities

Keep the following responsibilities logically separate:

- Company data and TypeScript definitions.
- Data ingestion and validation.
- Text normalisation.
- CIN matching.
- Name matching and typo tolerance.
- Search ranking and tie-breaking.
- Filtering and pagination.
- Formatting utilities.
- React presentation components.
- Automated tests.

The implementation should remain small enough to understand and modify during a live technical interview.

### 4.5 Dependency policy

Every additional dependency must have a clear purpose.

Avoid introducing:

- Global state management libraries.
- Routing libraries for a single-page application.
- External search infrastructure.
- Large component frameworks.
- Animation libraries.
- HTTP client libraries without a demonstrated need.

---

## 5. Search Strategy

### 5.1 Selected approach

Use a custom deterministic matching and ranking algorithm with isolated, controlled typo-tolerance logic.

### 5.2 Alternatives considered

| Approach | Strengths | Trade-offs |
|---|---|---|
| Custom deterministic search | Explicit ranking, predictable behaviour, direct match explanations | Requires careful implementation and testing of typo tolerance |
| Fuse.js | Existing fuzzy search, weighted fields, configurable matching | Additional rules still required for business-specific ranking and CIN safety |
| MiniSearch | Indexed full-text search, prefix matching, field boosting | Additional indexing and relevance concepts for a small, structured dataset |

The custom approach was selected because the application requires explicit legal-entity matching rules and predictable ordering across a small dataset.

This decision remains subject to verification against real search examples.

If custom typo tolerance becomes unreliable or disproportionately complex, reconsider Fuse.js for fuzzy candidate discovery while preserving the explicit ranking rules.

### 5.3 Search processing

The search process should:

1. Validate and interpret the user input.
2. Detect whether the query resembles a company number.
3. Prepare the appropriate searchable representation.
4. Evaluate current and former names independently.
5. Identify the strongest match for each company.
6. Preserve each distinct CIN exactly once.
7. Rank matching companies deterministically.
8. Apply selected filters.
9. Calculate the resulting company count.
10. Return the requested page of results.

The application must retain enough information to distinguish a genuine no-match state from a filter conflict.

---

## 6. Search Normalisation

### 6.1 General rules

- Preserve original company names for display.
- Ignore differences in letter case.
- Trim leading and trailing whitespace.
- Collapse repeated internal whitespace.
- Handle common punctuation variations.
- Normalise parentheses while retaining their contents.
- Expand recognised legal abbreviations.
- Apply equivalent normalisation to queries and indexed company names.

Normalisation must produce separate searchable representations without modifying the original dataset.

### 6.2 Abbreviation handling

| Input variation | Canonical representation |
|---|---|
| Pvt | private |
| Pvt. | private |
| Ltd | limited |
| Ltd. | limited |
| Pvt Ltd | private limited |
| Pvt. Ltd. | private limited |
| Private Limited | private limited |
| (India) | india |

Apply abbreviation expansion to complete words.

Do not replace matching character sequences inside unrelated words.

### 6.3 Meaningful distinctions

- Preserve the distinction between Limited and Private Limited.
- Retain India in the primary normalised representation.
- Allow omitted India variations through lower-priority matching.
- Preserve original punctuation in displayed company names.
- Do not automatically remove all legal suffixes.

### 6.4 Multi-word matching

Support:

- Complete phrases.
- Phrase prefixes.
- Individual word prefixes.
- Partial word searches.
- Reordered query words.
- Queries omitting legal suffixes.

All meaningful query words must match within the same current-name field or the same former-name field.

Do not combine unrelated words from a company's current and former names to manufacture a match.

---

## 7. Search Ranking and Relevance

### 7.1 Ranking hierarchy

Use explicit ordered relevance categories.

A stronger category must always outrank a weaker category.

| Priority | Match category |
|---:|---|
| 1 | Exact CIN |
| 2 | Exact current registered name |
| 3 | Normalised exact current registered name |
| 4 | Exact former name |
| 5 | Normalised exact former name |
| 6 | Current-name phrase prefix |
| 7 | Former-name phrase prefix |
| 8 | All query words matching within the current name |
| 9 | All query words matching within the former name |
| 10 | Typo-tolerant current-name match |
| 11 | Typo-tolerant former-name match |

Approximate CIN matches belong to a separate suggestion state.

They must never be presented as exact identifier matches.

### 7.2 Match definitions

**Exact name match**

The query equals the complete registered or former name after case and whitespace normalisation.

**Normalised exact name match**

The complete query equals the complete company name after recognised abbreviation and punctuation normalisation.

**Phrase prefix match**

The query matches the beginning of a company name in the same word order.

**All-word match**

All meaningful query terms are present within the same name field, allowing word reordering, omitted words or appropriate partial-word matching.

**Typo-tolerant match**

The query matches a company name after a limited number of permitted spelling corrections.

### 7.3 Current-name priority

A normalised exact current-name match must outrank an exact former-name match.

Users commonly enter legal abbreviations while intending to locate a currently registered company.

An exact former-name match must still outrank a partial or approximate current-name match.

#### Example

Query: `Aarohan Foods Pvt Ltd`

Expected ordering:

| Rank | Registered company | State | Match reason |
|---:|---|---|---|
| 1 | Aarohan Foods Private Limited | Delhi | Normalised current |
| 2 | Aarohan Foods Private Limited | Maharashtra | Normalised current |
| 3 | Parvatiya Packaging India Private Limited | Uttar Pradesh | Exact former |
| 4 | Yashodeep Foods India Private Limited | Tamil Nadu | Exact former |

All four companies remain discoverable.

### 7.4 Tie-breaking

For results in the same relevance category, apply the following ordering rules where applicable:

1. Fewer spelling corrections.
2. More complete word matches before weaker partial-word matches.
3. Fewer unmatched name words.
4. Registered name alphabetically.
5. State alphabetically.
6. Incorporation date, oldest first.
7. CIN alphabetically as the final unique tie-breaker.

Identical queries with identical filters must produce consistent ordering.

Do not automatically boost Active companies above stronger textual matches.

### 7.5 Match explanations

The search result representation should retain:

- The original company record.
- The strongest match category.
- Whether the match came from the current name, former name or CIN.
- The matched former name where applicable.
- Approximate-match information where applicable.

The UI should use this information to explain results without exposing internal implementation scores.

---

## 8. Typo Tolerance

### 8.1 Supported spelling mistakes

Support reasonable:

- Missing characters.
- Additional characters.
- Character substitutions.
- Adjacent character transpositions.

Use a bounded word-level edit-distance approach that supports adjacent transpositions.

### 8.2 Initial correction limits

| Query word length | Maximum permitted edits |
|---|---:|
| 1–3 characters | 0 |
| 4–7 characters | 1 |
| 8 or more characters | 2 |

These limits are starting hypotheses.

Validate them against the dataset and adjust only when supported by observed search behaviour and regression tests.

### 8.3 Safeguards

- Prefer direct and normalised matches.
- Avoid fuzzy expansion of very short words.
- Avoid unnecessary fuzzy matching of generic legal suffixes.
- Require meaningful query terms to match within one name field.
- Prevent irrelevant suggestions from overwhelming reliable matches.
- Clearly distinguish approximate matches where appropriate.
- Avoid expensive matching for excessively long queries.
- Keep typo-tolerance logic isolated and independently testable.

Initially use typo-tolerant matching as a fallback when reliable direct matches are absent.

Verify that weak direct matches do not conceal more relevant typo-corrected results.

### 8.4 Example queries

| Query | Expected target |
|---|---|
| Manthn Logistics | Manthan Logistics |
| Manthan Logistcs | Manthan Logistics |
| Manthan Logisitcs | Manthan Logistics |
| Vasundhara | Vasundhra |
| Indrayni Healthcare | Indrayani Healthcare |
| Arohan Foods | Aarohan Foods |

These examples define expected discovery behaviour. Exact fuzzy result counts require implementation-level validation.

---

## 9. Company Number Search

### 9.1 Exact CIN matching

- Ignore letter case.
- Remove pasted whitespace.
- Compare the complete normalised identifier.
- Return the matching company immediately when an exact CIN exists.
- Do not return unrelated name matches alongside an exact CIN.

### 9.2 Partial CIN matching

Support recognisable company-number prefixes and registration-number fragments.

Examples:

- `U63241UP2023`
- `U63241 UP 2023`
- `100000`

A partial company number should be presented as a partial identifier search.

Do not assume a partial registration number is globally unique.

### 9.3 Approximate CIN matching

For near-complete CIN-like identifiers:

- Initially permit one insertion, deletion, substitution or adjacent transposition.
- Restrict approximate correction to near-complete identifiers of 20–22 characters.
- Keep approximate correction separate from exact lookup.
- Display all qualifying candidates when ambiguity exists.
- Never silently replace the user's input.
- Never automatically select an approximate company.
- Do not apply unrestricted fuzzy matching to short CIN fragments.

When a 20-character query is also a valid prefix, communicate that the identifier may be incomplete.

### 9.4 Example behaviour

| Input | Expected behaviour |
|---|---|
| U63241UP2023PTC100000 | Exact company |
| u63241up2023ptc100000 | Exact company after case normalisation |
| U63241 UP 2023 PTC 100000 | Exact company after whitespace removal |
| U63241UP2023 | Partial identifier results |
| 100000 | Registration-number lookup |
| U63241UP2023PTC100001 | Possible CIN correction |
| U63241UP2023PTC10000 | Incomplete identifier or correction suggestion |
| U63241UP2023PTC1O0000 | Possible CIN correction |

### 9.5 Approximate CIN presentation

Example:

> **No exact CIN found**
>
> Did you mean U63241UP2023PTC100000?
>
> Chandika Textiles Private Limited · Uttar Pradesh
>
> Please verify the company number before proceeding.

The user must always be able to distinguish an exact legal identifier from a suggested correction.

---

## 10. Former Names and Duplicate Companies

### 10.1 Former-name behaviour

- Search populated former-name fields independently.
- Support exact, normalised, partial and typo-tolerant former-name searches.
- Always display the current registered company name as the primary identity.
- Show the original former name when it caused the match.
- Preserve companies sharing the same former name.
- Preserve companies whose former name is another company's current name.

Example:

> **Jaldhara Trading Private Limited**
>
> U24017WB2005PTC127948
>
> Matched former name — Indrayani Healthcare Private Limited

### 10.2 Duplicate handling

- Use company_number as the unique identity.
- Never deduplicate using registered name.
- Never deduplicate using registered name, state or status combinations.
- Preserve every distinct company record.
- Return each CIN at most once per query.
- Retain the strongest applicable match reason when multiple fields match.

### 10.3 Verified ambiguity example

Search: `Manthan Logistics Private Limited`

| CIN | State | Status | Incorporated |
|---|---|---|---|
| U16488TG1997PTC100685 | Telangana | Active | 23 Oct 1997 |
| U41667KA1994PTC104110 | Karnataka | Active | 25 Apr 1994 |
| U36240MH2012PTC125756 | Maharashtra | Amalgamated | 7 Jan 2012 |
| U10578RJ2006PTC147813 | Rajasthan | Active | 19 Nov 2006 |
| U98736TG2000PTC157129 | Telangana | Active | 5 Dec 2000 |

All five companies must remain available.

Selecting Telangana and Active must preserve both matching Telangana companies.

### 10.4 Same-record multi-field matching

The following company matches `Nilgirica` through both name fields.

| Field | Value |
|---|---|
| Current name | Nilgirica Electricals Private Limited |
| Former name | Nilgirica Foods Private Limited |
| CIN | U89543RJ2020PTC122468 |

It must appear exactly once in the final search results.

---

## 11. Filtering and Pagination

### 11.1 State filter

- Provide an All states option.
- Derive the available states from the dataset.
- Display state names alphabetically.
- Support filtering without a search query.

### 11.2 Status filter

- Provide an All statuses option.
- Preserve the original status values.
- Support filtering without a search query.

### 11.3 Combined filtering

- Combine state and status using AND.
- Apply selected filters consistently to search results.
- Preserve the user's query when filters change.
- Preserve selected filters when the search query changes.
- Never silently remove active filters.
- Provide an accessible Clear filters action.

### 11.4 Filter conflicts

Distinguish between:

1. No companies matching the query.
2. Companies matching the query but excluded by active filters.

Example:

> **No companies match your filters**
>
> A company matches this CIN, but it is outside your selected filters.
>
> Clear filters

Clearing filters must preserve the search query.

Do not replace an exact result excluded by filters with unrelated fuzzy matches.

### 11.5 Pagination & optional single-field sorting

- Display 20 records per page initially.
- Default order sorts unsearched results alphabetically by registered name with deterministic tie-breaking, and searched results by deterministic relevance ranking.
- Optional single-field sorting runs **after** matching, filtering, and any applicable result limit, and **before** pagination:
  `Dataset → Search & ranking → Filters → Applicable result limit → Optional sorting → Pagination → Render`.
- Supported modes:
  - `Default order` (restores original browse or relevance order exactly)
  - `Capital: high to low` (numeric `paid_up_capital_inr` descending)
  - `Capital: low to high` (numeric `paid_up_capital_inr` ascending)
  - `Newest incorporated` (ISO `incorporated` date descending)
  - `Oldest incorporated` (ISO `incorporated` date ascending)
- Use stable, non-mutating sorting with deterministic tie-breaking that preserves original ranked order for equal values.
- Changing the sorting mode resets pagination to page 1.
- Preserve the selected sorting mode across query changes, filter changes, and `Clear filters`.
- Do not allow sorting to alter match categories, inclusion/exclusion, duplicate-name group counts, former-name explanations, or CIN safety notices.
- Hide/disable the Sort control for empty results, single-record results, and special CIN suggestion/incomplete states while preserving the selected sorting preference for subsequent queries.
- Display the total number of matching companies.
- Provide previous and next navigation.
- Communicate the current page or visible result range.
- Reset to the first page after changing the query, filters, or sorting mode.
- Avoid empty or invalid pages after result counts change.

All result counts must represent distinct company records.

---

## 12. Product and Interface Design

### 12.1 Design direction

Create a professional company registry experience suitable for repeated use by Indian CAs, lawyers and business owners.

Prioritise:

- Information clarity.
- Visual hierarchy.
- Readable typography.
- Efficient scanning.
- Consistent spacing.
- Trustworthy presentation.
- Mobile usability.
- Predictable interactions.

Avoid unnecessary decorative elements, unrelated dashboards and marketing-style sections.

### 12.2 Visual language

Recommended starting direction:

- White and light-grey surfaces.
- Dark navy or charcoal primary text.
- A restrained blue accent.
- Subtle borders and separators.
- Consistent border radii.
- Readable sans-serif typography.
- Monospaced company numbers.
- Accessible, low-saturation status badges.

Suggested starting dimensions:

| Element | Suggested treatment |
|---|---|
| Page title | 28–32px, semibold |
| Search input | 16px text, approximately 52px high |
| Registered name | 15–16px, semibold |
| Supporting information | 13–14px |
| CIN | 13–14px, monospace |
| Status badge | 12–13px |
| Desktop content width | Approximately 1120–1200px |

These values are design starting points and should be refined using actual screenshots.

### 12.3 Page hierarchy

1. Simple application header.
2. Company search title.
3. Prominent search input.
4. State and status filters.
5. Results count and relevant clear actions.
6. Company results.
7. Pagination.

Suggested search placeholder:

> Search by company name, former name or CIN

The interface should be understandable without a separate instructions section.

### 12.4 Desktop results

Use a structured table with clear column alignment and adequate row spacing.

Display:

| Information | Presentation |
|---|---|
| Registered name | Primary identity |
| CIN | Directly below or adjacent to registered name |
| Former name | Visible when responsible for the match |
| State | Immediately visible |
| Incorporation date | Immediately visible |
| Status | Text-labelled badge |
| Paid-up capital | Right-aligned where appropriate |

The company name, CIN, state, status and incorporation date must remain easy to compare across similar results.

### 12.5 Mobile results

Use stacked company cards or an equivalent responsive presentation.

Each result must clearly display:

- Full registered company name.
- Full CIN.
- Relevant former-name explanation.
- State.
- Status.
- Incorporation date.
- Paid-up capital.

Mobile requirements:

- Full-width search input.
- Easily accessible filters.
- Natural wrapping of long names.
- No horizontal page overflow.
- No clipped CINs.
- Comfortable touch targets.
- No hover-dependent functionality.
- Important differentiating information visible without unnecessary expansion.

Desktop and mobile layouts must provide equivalent search functionality.

### 12.6 Status presentation

| Status | Suggested treatment |
|---|---|
| Active | Dark green text on pale green |
| Strike Off | Dark red text on pale red |
| Under Liquidation | Dark amber text on pale amber |
| Amalgamated | Dark blue text on pale blue |

Always display the complete status text.

Colour must never be the only indicator of status.

### 12.7 Formatting

- Format capital using Indian digit grouping.
- Include the rupee symbol.
- Preserve numerical accuracy.
- Display incorporation dates in an unambiguous human-readable format.
- Preserve dates without timezone-related day changes.
- Preserve original registered names and CINs.

Examples:

| Source value | Display value |
|---|---|
| 14200000 | ₹1,42,00,000 |
| 42900000 | ₹4,29,00,000 |
| 600000 | ₹6,00,000 |
| 1997-10-23 | 23 Oct 1997 |

---

## 13. Empty, Error and Edge States

| Condition | Expected behaviour |
|---|---|
| Initial page load | Browse all 600 companies |
| Empty search | Browse all companies subject to active filters |
| Whitespace-only search | Behave like empty input |
| Single-character query | Direct prefix matching without fuzzy expansion |
| Broad query | Display matching count and paginated results |
| Punctuation-only query | Request a company name or CIN |
| Unknown query | Helpful no-match state |
| Conflicting filters | Explain the filter conflict |
| Incorrect near-complete CIN | Clearly labelled correction suggestions |
| Excessively long query | Explain the input limit and avoid expensive matching |
| Missing former name | Omit the former-name line |
| Data preparation or loading failure | Clear failure message and appropriate recovery action |

### 13.1 Input-length policy

Use an initial processing limit of 150 characters.

When input exceeds this limit:

- Preserve the user's input.
- Explain the maximum supported search length.
- Skip expensive matching.
- Allow easy editing and clearing.
- Avoid silently truncating a query into an apparently exact match.

### 13.2 No-match example

> **No companies found for “xyzabc123”**
>
> Check the spelling, try fewer words, or search using a former company name or CIN.
>
> Clear search

### 13.3 Filter-conflict example

> **No companies match your filters**
>
> Try removing the selected state or status.
>
> Clear filters

Empty states must offer a relevant recovery action.

---

## 14. Accessibility Requirements

- Use semantic HTML.
- Provide accessible labels for search and filter controls.
- Ensure all interactive controls are keyboard accessible.
- Provide clearly visible keyboard focus indicators.
- Maintain sufficient text and control contrast.
- Preserve meaningful reading and tab order.
- Announce changing result counts appropriately to assistive technology.
- Use semantic table headers in desktop table layouts.
- Provide accessible names for icon-only controls.
- Ensure clear actions are keyboard operable.
- Avoid relying exclusively on colour.
- Avoid focus loss when results update.
- Support browser zoom and narrow viewport widths.
- Avoid unnecessary motion.
- Respect reduced-motion preferences if animations are introduced.

Search and filter interactions should remain usable without a mouse.

---

## 15. Performance and Maintainability

### Performance

- Keep the complete supplied dataset available locally.
- Prepare reusable searchable representations once where practical.
- Avoid repeated parsing and unnecessary recomputation.
- Avoid expensive fuzzy comparisons for invalid or excessively long queries.
- Limit rendered records through pagination.
- Keep typing, clearing and filtering responsive.
- Avoid artificial loading delays.

Performance should be verified in the production build before introducing additional optimisation techniques.

### Maintainability

- Use descriptive names.
- Keep search and ranking functions independently testable.
- Keep normalisation rules centralised.
- Keep configurable matching thresholds easy to locate.
- Avoid unexplained numerical ranking weights.
- Avoid duplicating business logic across desktop and mobile components.
- Avoid unnecessary type assertions and unsafe TypeScript types.
- Document non-obvious business rules.
- Keep the code understandable enough to modify during a live interview.

---

## 16. Dataset-Backed Acceptance Tests

The following cases are based on verified records from the supplied CSV.

Expected counts for exact or direct matches refer to those specific match categories. Additional lower-ranked fuzzy matches must be evaluated separately where applicable.

These cases define acceptance criteria and do not represent completed test results.

### 16.1 Data integrity and browsing

| ID | Action | Expected result |
|---|---|---|
| T01 | Load dataset | Exactly 600 records |
| T02 | Validate identifiers | Exactly 600 unique company numbers |
| T03 | Inspect registered names | Exactly 424 distinct names |
| T04 | Inspect former names | 90 populated former-name fields |
| T05 | Open application | 600 total companies, first 20 visible |
| T06 | Browse without a query | Alphabetical ordering with deterministic ties |
| T07 | Navigate through pages | All distinct records remain reachable |

### 16.2 Name search and ranking

| ID | Query | Expected result |
|---|---|---|
| T08 | Manthan Logistics Private Limited | Five exact current-name matches first |
| T09 | Yashodeep Agro Private Limited | Four exact current-name matches first |
| T10 | manthan logistics | Same relevant direct matches as equivalent uppercase query |
| T11 | Manthan with repeated spaces before Logistics | Equivalent whitespace-normalised results |
| T12 | Logistics Manthan | Relevant Manthan Logistics companies discoverable |
| T13 | Aarohan Foods Pvt Ltd | Two normalised current matches before two exact former matches |
| T14 | Aarohan Foods Pvt. Ltd. | Equivalent current-name companies remain discoverable |
| T15 | Aarohan Infra (India) Private Limited | West Bengal literal match first, Rajasthan equivalent discoverable |
| T16 | Indrayani Healthcare Private Limited | Two exact current matches and two exact former matches before partial matches |
| T17 | Everline Foods Pvt Ltd | Quillon Agro India Private Limited with former-name explanation |
| T18 | Nilgirica | 17 distinct direct-match companies |
| T19 | Chemicals | 70 distinct direct-match companies |
| T20 | India | 211 direct current-name matches |
| T21 | Manthan Logistics | Seven direct current-name matches |
| T22 | Electricals Foods | Do not combine current and former fields to incorrectly match CIN U89543RJ2020PTC122468 |

### 16.3 Typo tolerance

| ID | Query | Expected result |
|---|---|---|
| T23 | Manthan Logistcs | Relevant Manthan Logistics companies discoverable |
| T24 | Manthan Logisitcs | Adjacent transposition handled |
| T25 | Arohan Foods | Aarohan Foods discoverable |
| T26 | Vasundhara | Vasundhra discoverable |
| T27 | Indrayni Healthcare | Indrayani Healthcare discoverable |
| T28 | Everline Fods Pvt Ltd | Relevant former-name match discoverable |
| T29 | M | Direct prefix matching without fuzzy expansion |
| T30 | xyzabc123 | No irrelevant company suggestions |

### 16.4 CIN matching

| ID | Query | Expected result |
|---|---|---|
| T31 | U63241UP2023PTC100000 | One exact Chandika Textiles Private Limited record |
| T32 | u63241up2023ptc100000 | Same exact record |
| T33 | U63241 UP 2023 PTC 100000 | Same exact record |
| T34 | U63241UP2023 | Relevant partial identifier result |
| T35 | 100000 | Matching registration-number record discoverable |
| T36 | U63241UP2023PTC100001 | Correct CIN identified as a suggestion |
| T37 | U63241UP2023PTC10000 | Incomplete identifier handled without false exact match |
| T38 | U63241UP2023PTC1O0000 | Possible correction clearly distinguished from exact match |

### 16.5 Filters and duplicate companies

| ID | Query | Filters | Expected result |
|---|---|---|---|
| T39 | Empty | Active | 339 companies |
| T40 | Empty | Telangana | 45 companies |
| T41 | Empty | Karnataka | 62 companies |
| T42 | Empty | Strike Off | 85 companies |
| T43 | Manthan Logistics Private Limited | Telangana + Active | Two exact current-name matches |
| T44 | Yashodeep Agro Private Limited | Delhi + Active | Two exact current-name matches |
| T45 | Yashodeep Agro Private Limited | Rajasthan + Active | Two exact current-name matches |
| T46 | Indrayani Chemicals Private Limited | Rajasthan | Three exact current-name matches |
| T47 | U63241UP2023PTC100000 | Uttar Pradesh + Strike Off | One exact record |
| T48 | U63241UP2023PTC100000 | Karnataka + Active | Filter-conflict message |
| T49 | Existing query | Clear filters | Query preserved and results recalculated |
| T50 | Existing filters | Clear search | Filters preserved and results recalculated |

### 16.6 Edge cases and usability

| ID | Action | Expected result |
|---|---|---|
| T51 | Enter whitespace only | Equivalent to empty query |
| T52 | Enter punctuation only | Helpful input guidance |
| T53 | Enter 500 repeated characters | Length validation without overflow or expensive search |
| T54 | Search for a nonexistent company | Helpful no-match message |
| T55 | Change query while on a later page | Pagination resets to page one |
| T56 | Change filter while on a later page | Pagination resets to page one |
| T57 | Repeat identical query and filters | Identical result ordering |
| T58 | Search Orchidale Electricals (India) Private Limited | Complete 45-character name remains readable |
| T59 | Navigate using keyboard | All controls accessible with visible focus |
| T60 | Inspect companies without former names | No empty or misleading former-name label |
| T61 | Inspect repeated company names | Different CINs and incorporation dates remain visible |
| T62 | Inspect exact former-name matches | Current identity and historical match explanation both visible |

### 16.7 Responsive verification

| ID | Viewport width | Expected result |
|---|---:|---|
| T63 | 320px | No horizontal page overflow or clipped company identity |
| T64 | 375px | Comfortable mobile search and filtering |
| T65 | 430px | Readable cards and complete company identifiers |
| T66 | 768px | Usable tablet layout |
| T67 | 1024px | Clear laptop presentation |
| T68 | 1440px | Balanced desktop layout and readable result density |

---

## 17. Testing Strategy

### Automated testing

Prioritise automated coverage for:

- Dataset validation.
- Text normalisation.
- Abbreviation expansion.
- Current and former-name ranking.
- Duplicate preservation.
- CIN-based result deduplication.
- Word-level typo tolerance.
- Exact and approximate CIN matching.
- Combined filtering.
- Deterministic ordering.
- Pagination boundaries.
- Invalid and excessively long inputs.

Use actual dataset records for regression fixtures.

Test both expected matches and important exclusions.

Avoid writing tests that merely reproduce the implementation's internal logic.

### Manual testing

Manually inspect:

- First-time user experience.
- Visual hierarchy and readability.
- Search relevance for realistic queries.
- Desktop and mobile layouts.
- Similar-company identification.
- Former-name explanations.
- Keyboard navigation.
- Focus visibility.
- Empty and error states.
- Public deployment accessibility.

### Verification policy

- A successful build does not establish search correctness.
- Passing unit tests does not establish visual usability.
- AI-generated implementation summaries do not constitute verification.
- Record actual test failures and observed issues.
- Add regression coverage for important corrected defects.
- Distinguish verified behaviour from untested assumptions.

---

## 18. Implementation Plan

Implement the application through six independently testable vertical slices.

| Slice | Scope | Target time |
|---|---|---:|
| 1 | Foundation, validated data and browsing | 25 min |
| 2 | Deterministic name search and ranking | 30 min |
| 3 | Typo tolerance and CIN search | 30 min |
| 4 | Filters, pagination and recovery states | 25 min |
| 5 | Desktop, mobile and accessibility refinement | 40 min |
| 6 | Regression testing, documentation and deployment | 30 min |
| | **Total** | **180 min** |

Time allocations are planning estimates. Submission preparation and video recording may require additional time.

### Slice 1 — Foundation and company browsing

**Objective**

Establish a working application backed by validated real data.

**Scope**

- Project setup.
- Strict TypeScript configuration.
- Tailwind CSS integration.
- Original CSV preservation.
- Reproducible data conversion.
- Company data definitions.
- Initial alphabetical company browsing.
- Basic responsive presentation.
- First 20 records visible.

**Acceptance criteria**

- T01–T06 pass.
- Required data fields are preserved.
- Duplicate company identities remain intact.
- Development server and production build succeed.
- No unexplained data-validation errors.

**Excluded**

Search algorithms, approximate matching, advanced filters and final visual refinement.

### Slice 2 — Deterministic name search

**Objective**

Support accurate searches across registered and former company names.

**Scope**

- Search normalisation.
- Legal abbreviation expansion.
- Parentheses handling.
- Current and former-name matching.
- Phrase prefixes and multi-word searches.
- Explicit ranking hierarchy.
- Deterministic tie-breaking.
- CIN-based result deduplication.
- Former-name explanations.
- Automated search regression tests.

**Acceptance criteria**

- T08–T22 pass.
- T57, T60, T61 and T62 pass where applicable.
- Normalised exact current names outrank exact former names.
- Exact former names outrank partial current names.
- No distinct company disappears due to a shared registered name.

**Excluded**

Fuzzy matching and approximate CIN suggestions.

### Slice 3 — Typo tolerance and CIN search

**Objective**

Handle imperfect user input while preserving confidence in company identity.

**Scope**

- Controlled word-level typo matching.
- Adjacent transpositions.
- Conservative fuzzy fallback.
- Complete and partial CIN matching.
- Approximate CIN suggestions.
- Input-length validation.
- Search-quality regression tests.

**Acceptance criteria**

- T23–T38 pass.
- T51–T54 pass.
- Existing deterministic search tests continue to pass.
- Approximate CIN matches are visibly distinguished from exact matches.
- Typo thresholds are evaluated against actual results.

**Excluded**

Advanced visual refinement and unrelated search features.

### Slice 4 — Filtering, pagination and recovery

**Objective**

Allow users to narrow results and recover from unsuccessful searches.

**Scope**

- State and status controls.
- Combined filtering.
- Dynamic result counts.
- Complete pagination.
- Clear-search and clear-filter behaviour.
- No-match states.
- Filter-conflict detection.
- Pagination reset behaviour.

**Acceptance criteria**

- T07 passes.
- T39–T50 pass.
- T55–T56 pass.
- Filter changes preserve the query.
- Search changes preserve active filters.
- All 600 companies are reachable through browsing.

**Excluded**

Optional convenience features and final visual polish.

### Slice 5 — Professional interface and accessibility

**Objective**

Deliver a polished, responsive company search interface suitable for professional users.

**Scope**

- Typography, spacing and visual hierarchy.
- Search-field refinement.
- Desktop results table.
- Mobile result cards.
- Status indicators.
- CIN readability.
- Indian currency and date formatting.
- Former-name presentation.
- Keyboard accessibility.
- Focus visibility.
- Empty and error-state refinement.

**Acceptance criteria**

- T58–T68 pass.
- All required information remains readable across target viewports.
- No horizontal page overflow.
- No clipped company numbers.
- Similar companies can be distinguished immediately.
- Actual desktop and mobile screenshots are reviewed.

**Excluded**

Decorative additions that do not improve usability.

### Slice 6 — Final verification and deployment

**Objective**

Verify the complete application against the original assignment.

**Scope**

- Complete regression testing.
- Production build.
- Type checking and linting.
- Manual search-quality evaluation.
- Accessibility review.
- Dependency review.
- README preparation.
- Public deployment.
- Public repository verification.
- Submission preparation.

**Acceptance criteria**

- All applicable acceptance tests verified.
- Production build succeeds.
- Automated tests pass.
- No unexplained console errors.
- Public application opens without authentication.
- Public repository contains all required source files.
- README documents setup, architecture and trade-offs.
- AI conversation history is preserved.
- Evidence of genuine AI mistakes and corrections is retained for the walkthrough.

---

## 19. Implementation and Review Workflow

### Responsibilities

**Developer**

- Own product and engineering decisions.
- Direct Codex independently for each implementation slice.
- Review generated changes before accepting them.
- Run the application and perform manual testing.
- Understand the implementation and its trade-offs.
- Maintain the final repository and submission.

**Codex**

- Implement the requested slice.
- Modify relevant project files.
- Run available tests and checks.
- Explain implementation decisions and limitations.
- Address verified defects.

**ChatGPT**

- Provide independent architecture and code review.
- Review actual implementation evidence against this specification.
- Challenge incorrect assumptions and unnecessary complexity.
- Identify missing tests and behavioural regressions.
- Explain technical concerns and relevant trade-offs.

### Review evidence

After completing each slice, provide the available evidence for independent review:

- Actual Git diff.
- Relevant new or modified files.
- Automated test output.
- Build, lint and type-check output.
- Manual testing observations.
- Desktop and mobile screenshots where relevant.
- Deviations from this specification.
- Known limitations or unresolved questions.

### Review outcomes

| Verdict | Meaning |
|---|---|
| PASS | The slice meets its acceptance criteria and can proceed |
| PASS WITH MINOR ISSUES | No blocking defects remain, but specific improvements are tracked |
| NEEDS CHANGES | Correct identified defects before progressing |

The review must distinguish blocking defects from optional improvements.

Insufficient evidence must be identified explicitly.

---

## 20. Decision History

| Decision | Selected approach | Rationale |
|---|---|---|
| Application architecture | Client-side static application | Small, fixed dataset |
| Frontend | React and TypeScript | Interactive UI with explicit data types |
| Styling | Tailwind CSS | Efficient responsive development |
| Data preparation | Validated CSV-to-JSON conversion | Predictable runtime data |
| Search engine | Custom deterministic matching | Explicit business relevance and explainability |
| Company identity | CIN | All 600 identifiers are unique |
| Initial experience | Browse all companies | Immediate discovery without requiring a query |
| Pagination | 20 records per page | Manageable initial result density |
| Current vs former-name ranking | Exact and normalised current names first | Legal abbreviations commonly represent current-name intent |
| Exact former vs partial current | Exact former first | Complete historical identity provides stronger evidence |
| CIN correction | Separate suggestions | Avoid false confirmation of legal identity |
| Desktop presentation | Structured table | Efficient comparison across companies |
| Mobile presentation | Stacked cards | Readable identification on narrow screens |
| Incorporation date visibility | Immediately visible | Distinguishes all remaining duplicate-name, state and status groups |

### Ranking revision

The initial proposal placed exact former-name matches above normalised exact current-name matches.

This was revised after considering queries such as `Aarohan Foods Pvt Ltd`.

Expanding a common legal abbreviation should preserve the relevance of a current registered company.

The revised behaviour is protected by acceptance test T13.

---

## 21. Non-Goals

The following features are outside the initial assignment scope:

- Authentication and user accounts.
- Backend services.
- Database persistence.
- Real-time MCA integration.
- Live external company information.
- AI-generated company information.
- Semantic embeddings or vector databases.
- External search infrastructure.
- Company comparison workflows.
- Dedicated company detail pages.
- Search analytics dashboards.
- Saved searches and favourites.
- Administrative panels.
- Complex animations.
- Unrelated marketing content.

The supplied dataset contains fictional companies. The application must not imply that its results are verified live government records.

---

## 22. Optional Enhancements

Consider these only after mandatory requirements and acceptance criteria are satisfied.

- Copy CIN action with accessible confirmation.
- Matched-text highlighting.
- Shareable search and filter URLs.
- Keyboard shortcut to focus search.
- Single-field optional sorting over filtered results (approved and added in Slice 7; see §11.5).
- Additional search assistance based on observed usability issues.

Optional features must not reduce search correctness, accessibility or maintainability.

---

## 23. Assumptions and Remaining Validation

The following decisions are approved as initial implementation targets but require practical verification:

| Item | Initial assumption | Verification method |
|---|---|---|
| Typo tolerance | Length-dependent edit limits | Dataset-backed positive and negative tests |
| Fuzzy fallback | Use when reliable direct matches are absent | Manual relevance evaluation |
| CIN correction | One edit for near-complete identifiers | Exact and incorrect CIN tests |
| Search input limit | 150 characters | Long-input and layout tests |
| Pagination | 20 results per page | Desktop and mobile usability review |
| Client-side performance | Sufficient for 600 records | Production build interaction testing |
| Responsive layout | Desktop table and mobile cards | Screenshot and viewport review |
| Custom ranking | Predictable and relevant | Regression tests and manual search evaluation |

Any meaningful change to these decisions should be documented with the observed problem, chosen correction and verification evidence.

---

## 24. Definition of Done

### Functionality

- [ ] All 600 companies are available.
- [ ] Registered-name search works.
- [ ] Former-name search works.
- [ ] Abbreviation handling works.
- [ ] Reasonable spelling mistakes are handled.
- [ ] Exact and partial CIN searches work.
- [ ] Approximate CIN suggestions are clearly identified.
- [ ] Distinct companies sharing names remain accessible.
- [ ] Duplicate results are eliminated by CIN.
- [ ] State and status filters work independently and together.
- [ ] Pagination works correctly.
- [ ] Empty and no-match states provide useful recovery actions.

### Design and accessibility

- [ ] Desktop layout is reviewed.
- [ ] Mobile layout is reviewed.
- [ ] All required viewport widths are tested.
- [ ] Long company names remain readable.
- [ ] Full CINs remain accessible.
- [ ] Former-name matches are explained.
- [ ] Status indicators are understandable without colour.
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] No horizontal page overflow exists.

### Engineering

- [ ] Dataset validation passes.
- [ ] Automated regression tests pass.
- [ ] Type checking passes.
- [ ] Linting passes.
- [ ] Production build succeeds.
- [ ] No unexplained console errors remain.
- [ ] Runtime dependencies are justified.
- [ ] Search logic is independently testable.
- [ ] README documents local setup, testing and deployment.
- [ ] Important technical decisions and limitations are documented.

### Deployment and submission

- [ ] Application is publicly accessible without signing in.
- [ ] Production deployment is tested independently.
- [ ] GitHub repository is public.
- [ ] All required source files are committed.
- [ ] Complete, unedited AI conversations are preserved.
- [ ] ChatGPT conversation links are available.
- [ ] Codex conversation exports are available in the repository.
- [ ] Walkthrough video is ten minutes or less.
- [ ] Walkthrough includes screen, face and voice.
- [ ] Walkthrough demonstrates real search behaviour.
- [ ] Walkthrough explains a meaningful design decision.
- [ ] Walkthrough explains the relevant implementation.
- [ ] Walkthrough demonstrates a genuine AI mistake and its correction.
- [ ] All submission links are verified before submission.

---

## 25. Guiding Principle

A successful company search should help a user confidently identify the correct legal entity, even when the information they provide is incomplete, abbreviated, historical or misspelled.

Every implementation and design decision should support that objective.