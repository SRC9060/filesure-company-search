# FileSure Company Search — Antigravity conversation

23 December 2026 · 11:51 AM–8:53 PM IST

**Readable companion to the original export.** All 8 recorded user requests and all 35 recorded AI text responses are reproduced in chronological order, with their original wording. Headings, timestamps, and separators were added for navigation. The technical trace (tool calls, tool outputs, system metadata, and other non-chat records) is not duplicated in this view.

**[Open the complete, unedited Antigravity export (629 steps)](antigravity-chat-2-transcript_full.jsonl)**

The original export is the authoritative record. References to local files or screenshots inside messages remain as recorded; they may not open on another computer.

## Contents

- [1. Skill installation](#1-skill-installation)

- [2. Visual design exploration](#2-visual-design-exploration)

- [3. Slice 5 - approved visual redesign](#3-slice-5---approved-visual-redesign)

- [4. UI and UX refinement](#4-ui-and-ux-refinement)

- [5. State combobox bug fix](#5-state-combobox-bug-fix)

- [6. Slice 6 - engineering audit](#6-slice-6---engineering-audit)

- [7. Pre-deployment readiness audit](#7-pre-deployment-readiness-audit)

- [8. Slice 7 - final refinements and sorting](#8-slice-7---final-refinements-and-sorting)

---

## 1. Skill installation

*Original export steps 0–12*

### You · 11:51:44 AM IST · Step 0

> npx skills add anthropics/skills --skill frontend-design -g -a antigravity

### Antigravity · 11:53:11 AM IST · Step 10

> I'm running `npx skills add anthropics/skills --skill frontend-design -g -a antigravity` in the background and will report back once it finishes.

### Antigravity · 11:53:22 AM IST · Step 12

> The `frontend-design` skill from `anthropics/skills` has been installed globally for Antigravity:
>
> - **Installed to:** [SKILL.md](file:///C:/Users/user/.agents/skills/frontend-design/SKILL.md)
> - **Method:** copied (non-interactive)
> - **Security checks:** Gen: Safe · Socket: 0 alerts · Snyk: Low Risk

---

## 2. Visual design exploration

*Original export steps 13–173*

### You · 12:05:41 PM IST · Step 13

> @[Design.md] @[d:\filesure-company-search\Spec.md] /frontend-design /impeccable /unslop  # FileSure Company Search — Visual Design Exploration
>
> ## Context
>
> This is an existing, functional take-home assignment for FileSure, intended for Indian chartered accountants, lawyers and business owners.
>
> The application uses React, TypeScript, Vite, Tailwind CSS, Lucide React and a supplied dataset of 600 fictional companies.
>
> Five implementation slices have been developed. The search engine, ranking, typo tolerance, CIN matching, filters and pagination already work.
>
> The current interface is usable, but its visual appearance remains too ordinary and generic. Previous visual refinements improved usability without substantially changing the overall composition.
>
> Before implementing a final redesign, I want to explore three genuinely distinct design concepts and visually compare them.
>
> This is a design exploration task only.
>
> ## 1. Read and understand the existing project
>
> Before designing or writing code, read:
>
> - Spec.md, in full
> - DESIGN.md, in full
> - Existing frontend implementation
> - Existing search implementation and match metadata
> - Relevant tests
> - Styling and font configuration
> - Available before-and-after screenshots
>
> Understand the actual data, existing functionality and previous design decisions.
>
> Spec.md remains authoritative for functional requirements.
>
> DESIGN.md remains authoritative for established usability, accessibility, disambiguation and search-safety requirements.
>
> However, for these isolated design previews, you are explicitly allowed to experiment with DESIGN.md's existing aesthetic decisions, including colour palette, typography, spacing, surface treatments, component composition and page layout.
>
> Do not edit either specification during this task.
>
> ## 2. Installed design skills
>
> I have installed:
>
> - frontend-design
> - Impeccable
>
> UI/UX Pro Max is NOT installed and is not required.
>
> Verify that the two installed skills are accessible and read their instructions.
>
> Use frontend-design to establish distinctive, domain-appropriate visual directions, typography and compositions.
>
> Use Impeccable to critically evaluate the rendered previews, identify generic AI-generated patterns, refine visual hierarchy and check accessibility.
>
> Do not merely claim that a skill was used. Actually apply its guidance.
>
> Do not install additional skills automatically.
>
> ## 3. Goal
>
> Explore a substantial, production-quality visual redesign of FileSure Company Search.
>
> The design should feel appropriate for a professional Indian company-registry and legal-research product.
>
> Prioritise:
>
> - Trust and authority
> - Distinctive visual identity
> - Excellent information hierarchy
> - Precise alignment
> - Professional typography
> - Efficient scanning
> - Comfortable repeated daily use
> - Strong desktop and mobile experiences
>
> Avoid default-looking Tailwind components, generic dashboard compositions, excessive pastel pills and repetitive card layouts.
>
> Inter itself is not a problem. Generic typography and weak hierarchy are.
>
> The three concepts must differ meaningfully in composition, typography, surface hierarchy, search presentation, filtering layout and results treatment.
>
> Do not produce three variations of the same design with different colours.
>
> ## 4. Component pattern references
>
> Inspect relevant examples from:
>
> - Origin UI:
>   https://originui.com/
>
>   Reference search inputs, keyboard shortcut indicators
>   and precise filter controls.
>
> - ReUI:
>   https://reui.io/components/data-grid
>
>   Reference data-table alignment, result containers,
>   density and pagination.
>
> - Coss UI:
>   https://coss.com/ui
>
>   Reference input groups, control composition,
>   framed surfaces and empty states.
>
> - Shadcn Studio:
>   https://shadcnstudio.com/
>
>   Reference modular layouts and component hierarchy.
>
> - Magic UI:
>   https://magicui.design/
>
>   Reference restrained micro-interactions only,
>   where genuinely beneficial.
>
> Adapt appropriate patterns into an original FileSure
> interface using the existing frontend stack.
>
> Do not reproduce an entire external interface.
>
> Do not install entire component libraries, heavy UI
> frameworks, animation libraries or new runtime
> dependencies.
>
> If a reference is unavailable, continue using sound
> design principles and report the limitation.
>
> ## 5. Explore three visually distinct concepts
>
> ### Concept 1 — Editorial Registry Minimalism
>
> Design a sophisticated interface inspired by archival
> records, financial documents and legal research.
>
> Explore:
>
> - Warm off-white or paper-inspired canvas
> - Crisp white data surfaces
> - Deep charcoal or registry-navy typography
> - Subtle warm-grey borders
> - One restrained authoritative accent
> - Strong editorial typography and hierarchy
> - Calm, deliberate spacing
> - Quiet bordered status indicators
> - A carefully structured results ledger
> - Refined company identities and CIN presentation
>
> Typography may explore existing Inter and JetBrains
> Mono, or suitable locally available alternatives
> such as IBM Plex Sans or Plus Jakarta Sans.
>
> Keep alternative fonts isolated to the preview.
> Do not add production font dependencies or rely
> on external font requests.
>
> Use monospace for CINs and tabular numerals for
> dates and financial figures where appropriate.
>
> Avoid making the design resemble an old-fashioned
> document archive or sacrificing readability.
>
> ### Concept 2 — Swiss Utilitarian Precision
>
> Design a highly efficient legal and financial search
> workspace inspired by Swiss grid discipline.
>
> Explore:
>
> - Crisp neutral surfaces
> - Precise typographic alignment
> - Monochrome ink with one strong interaction accent
> - Clearly defined layout grid
> - Compact but comfortable result density
> - Unified command-style search and filter workspace
> - Strong keyboard-first ergonomics
> - Deliberate table column proportions
> - Minimal, structured status indicators
> - Excellent alignment of dates and capital amounts
>
> Use typography, composition and proportion to create
> visual character.
>
> Do not interpret Swiss minimalism as permission to
> produce another generic white table.
>
> ### Concept 3 — Structured Bento Workspace
>
> Combine restrained premium minimalism, modern fintech
> design and a light Bento-inspired modular composition.
>
> Explore:
>
> - Distinct search workspace
> - Modular filter region
> - Well-defined results workspace
> - Contextual uncertainty and disambiguation notices
> - Stronger contrast between primary and secondary
>   surfaces
> - Controlled visual depth
> - Crisp, softly contoured containers
> - Thoughtful tablet and mobile record layouts
> - Strong visual emphasis on differentiating company
>   information
>
> You may explore a deep navy search surface, white
> results and a dedicated desktop filter area if
> appropriate.
>
> Do not force a sidebar where it compromises table
> readability. At narrower widths, adapt filters into
> a compact horizontal or stacked arrangement.
>
> Do not turn the entire results list into a decorative
> Bento dashboard.
>
> The desktop table must remain practical for comparing
> companies.
>
> ## 6. Functional constraints across all concepts
>
> These are mandatory.
>
> Preserve:
>
> - All 600 fictional company records
> - All 600 unique CINs
> - Existing deterministic search ranking
> - Current-name and former-name matching
> - Legal abbreviation normalisation
> - Existing typo tolerance
> - Exact, partial, incomplete and suggested CIN handling
> - Existing state and status filter semantics
> - Existing 150-character search processing limit
> - 20 results per page
> - Accurate result counts
> - Existing pagination and page-reset behaviour
>
> Do not modify the search engine, ranking algorithm,
> normalisation, edit-distance logic or underlying data.
>
> Use the existing search implementation and match
> metadata as the source of truth.
>
> Do not build a second search engine for the previews
> or hardcode scenario-specific results.
>
> ### Search and filtering
>
> - Empty or whitespace-only input browses the existing
>   company records, subject to active filters.
> - Search changes preserve active filters.
> - Filter changes preserve the search query.
> - State and status filters combine using AND.
> - Clear search preserves active filters.
> - Clear filters preserves the search query.
> - Query and filter changes reset pagination.
> - Single-character searches retain existing behaviour.
>
> ### Same-name company disambiguation
>
> Preserve the existing rules in DESIGN.md Section 6.
>
> Only use results whose winning match category is
> ExactCurrent or NormalisedCurrent.
>
> Group qualifying results by the original registered
> name, counting distinct CINs across the complete
> filtered result set before pagination.
>
> Display contextual guidance when at least two
> qualifying records share that exact registered name.
>
> Exclude former-name matches from these counts.
>
> Do not treat different original registered names as
> identical merely because normalisation produces the
> same string.
>
> Preserve all distinct company records and their
> original ranking.
>
> Suppress the contextual cue for broad, fuzzy,
> former-only and CIN searches, and when filtering
> leaves fewer than two eligible records.
>
> Visually emphasise distinguishing CINs and incorporation
> dates without implying that either company is preferred.
>
> Do not add comparison modals or merge company records.
>
> ### Former-name clarity
>
> Always display the current registered name as the
> primary company identity.
>
> Clearly distinguish:
>
> - Matched former name
> - Formerly
>
> Preserve the original former-name spelling and avoid
> styling non-interactive explanations as links.
>
> Use restrained literal highlighting where appropriate.
> Do not highlight misleading fuzzy matches or decorate
> entire exact-name matches unnecessarily.
>
> ### CIN uncertainty
>
> Clearly distinguish:
>
> - Exact CIN match
> - Partial CIN matches
> - Incomplete CIN
> - Suggested CIN
>
> For suggested or incomplete identifiers, show uncertainty
> before the candidate results.
>
> Never automatically replace the user's input.
>
> Never present an approximate candidate as an exact match.
>
> Keep all qualifying candidates accessible.
>
> Use an appropriate warning notice across the available
> results area.
>
> ### Recovery states
>
> Preserve useful, visually distinct treatments for:
>
> - No matching companies
> - Filter conflicts
> - Punctuation-only input
> - Over-150-character input
> - Approximate company-name matches
> - Incomplete CINs
> - Suggested CINs
>
> When an exact CIN exists outside active filters,
> communicate that accurately.
>
> Do not confirm an exact match for an approximate
> candidate.
>
> Preserve excessively long input so it remains editable.
> Do not silently truncate it.
>
> ## 7. Data fidelity and usability
>
> Retain all required company information:
>
> - Complete registered name
> - Full 21-character CIN
> - Relevant former name
> - State
> - Incorporation date
> - Status
> - Paid-up capital
>
> Preserve the exact status labels:
>
> - Active
> - Amalgamated
> - Strike Off
> - Under Liquidation
>
> Always include readable status text. Colour must not
> be the only distinction.
>
> Maintain:
>
> - Indian rupee grouping, e.g. ₹4,29,00,000
> - Unambiguous dates, e.g. 23 Oct 1997
> - Existing FileSure brand mark
> - Visible Fictional dataset disclosure
> - Accessible Copy CIN action
> - Exact clipboard contents
> - Copy success feedback only after successful copying
> - Graceful clipboard failure behaviour
> - Existing / keyboard shortcut outside editable controls
> - Accessible previous and next pagination controls
>
> Do not invent company information, verification badges,
> live MCA integration or additional product features.
>
> ## 8. Accessibility and responsive design
>
> Support viewport widths from 320px to 1440px.
>
> Ensure:
>
> - No horizontal page overflow
> - Full company names with natural wrapping
> - Complete CIN visibility
> - Readable long status labels
> - Accessible search and filter labels
> - Semantic desktop table headers
> - A readable mobile card structure
> - No duplicate interactive copies of results
> - Comfortable 44 × 44px mobile touch targets
> - At least 4.5:1 contrast for normal text
> - At least 3:1 contrast for essential control boundaries
>   and focus indicators
> - Clearly visible keyboard focus
> - Logical reading and tab order
> - Accessible icon-only buttons
> - Stable focus during live search
> - Appropriate live announcements
> - Browser zoom support
> - Reduced-motion preferences
>
> Use only subtle, functional micro-interactions.
>
> No marketing hero sections, decorative illustrations,
> WebGL effects, entrance animations, animated backgrounds,
> invented company logos or excessive visual effects.
>
> Keep search, accessible filters and initial results
> visible above the fold at desktop sizes.
>
> Do not sacrifice usability merely to achieve a more
> dramatic first impression.
>
> ## 9. Strict preview isolation
>
> This is extremely important.
>
> Before making changes:
>
> - Inspect git status.
> - Establish the current test and build baseline.
> - Record existing uncommitted changes.
>
> Create an isolated preview harness, preferably in a
> separate design-preview/ directory with its own preview
> entry point and concept selector.
>
> Reuse the existing dataset and search implementation
> through read-only imports.
>
> Keep preview-specific presentation code, styles and
> experimental assets isolated.
>
> Use a shared preview controller where practical so
> that all three concepts display equivalent search
> results and state.
>
> The concept selector belongs only to the preview
> experience. It must not appear in the production app.
>
> Do not modify the existing production entry point,
> production components, global production styles,
> search modules, data files, package.json, lockfile,
> deployment configuration, tests, Spec.md or DESIGN.md.
>
> Do not add a production route or rewrite the
> existing application to host the previews.
>
> Preserve all existing uncommitted work.
>
> Do not reset, revert, discard or replace unrelated
> changes.
>
> Do not commit, push or deploy anything.
>
> If some existing UI state logic is tightly coupled
> to App.tsx, use minimal equivalent wiring inside the
> isolated preview. Do not refactor production code
> just to support the exploration.
>
> ## 10. Visual verification and screenshots
>
> Create a usable local preview where I can switch
> between all three concepts and inspect them myself.
>
> Capture actual browser-rendered screenshots after
> fonts have loaded.
>
> Use a fresh query/filter state for each scenario.
>
> For EACH of the three concepts, capture the following
> four scenarios at BOTH viewport sizes:
>
> Desktop: 1440 × 900
> Mobile: 375 × 812
>
> Scenario A — Default browse
>
> - Empty query
> - All states
> - All statuses
>
> Scenario B — Same-name companies
>
> - Query: Manthan Logistics Private Limited
> - State: Telangana
> - Status: Active
>
> Both distinct matching records must remain visible
> or accessible, with the correct CINs and dates:
>
> U16488TG1997PTC100685
> 23 Oct 1997
>
> U98736TG2000PTC157129
> 5 Dec 2000
>
> Scenario C — Incorrect CIN
>
> - Query: U63241UP2023PTC100001
> - All filters cleared
>
> Preserve the incorrect input and show the existing
> suggested CIN with clear uncertainty.
>
> Scenario D — Former-name ranking
>
> - Query: Aarohan Foods Pvt Ltd
> - All filters cleared
>
> Preserve the existing four-result ordering:
> two normalised current-name matches followed by
> two former-name matches.
>
> This produces 24 screenshots in total.
>
> Save them under:
>
> design-review/concepts/concept-1/
> design-review/concepts/concept-2/
> design-review/concepts/concept-3/
>
> Use consistent descriptive filenames so corresponding
> screenshots can be compared easily.
>
> Do not overwrite the earlier before/after screenshots.
>
> Additionally inspect each concept at:
>
> - 1024 × 768
> - 768 × 1024
> - 430 × 932
> - 320 × 640
>
> Check the long-name record:
>
> Orchidale Electricals (India) Private Limited
>
> Also inspect:
>
> - No-match query: xyzabc123
> - Exact CIN excluded by Karnataka + Active filters
> - Under Liquidation at 320px
> - A 500-character pasted query
> - Keyboard navigation
> - Pagination
> - Reduced motion
> - Browser console
> - Horizontal overflow
>
> Additional screenshots for these checks are optional
> unless they reveal a problem.
>
> Use existing browser automation or Playwright if
> available. Do not install Playwright as a permanent
> production dependency solely for screenshots.
>
> Actually inspect the rendered results.
>
> Use Impeccable to critique and refine each concept
> before presenting it. Fix obvious visual problems
> in the isolated previews.
>
> ## 11. Regression verification
>
> After creating the previews, run:
>
> npm test
>
> npm run build
>
> Run linting if already configured.
>
> Compare Git status and the relevant diff against the
> initial state.
>
> Confirm that the existing production implementation,
> dependencies, data, search engine and tests remain
> unchanged.
>
> Do not delete, modify or weaken existing tests.
>
> Do not claim successful visual or functional
> verification without evidence.
>
> ## 12. Final output
>
> Present:
>
> 1. The local preview URL and instructions for
>    switching between concepts.
>
> 2. All three design concepts and their screenshots.
>
> 3. The actual skills and component references used.
>
> 4. The colour palette, typography, layout decisions
>    and visual identity of each concept.
>
> 5. Practical advantages and disadvantages for Indian
>    CAs, lawyers and business owners.
>
> 6. A comparative assessment covering:
>    - Visual distinctiveness
>    - Professional credibility
>    - First-time usability
>    - Information density
>    - Same-name disambiguation
>    - Mobile experience
>    - Accessibility
>    - Maintainability
>
> 7. Actual test and production build results.
>
> 8. Files created and modified, Git status and
>    confirmation of production isolation.
>
> 9. Any limitations or unverified checks.
>
> Recommend the strongest concept based on the
> rendered evidence, while leaving the final decision
> to me.
>
> ## Approval gate
>
> Stop after completing the three isolated design
> previews and presenting their results.
>
> Do not apply any concept to the production application.
>
> Do not update Spec.md or DESIGN.md.
>
> Do not commit, push, deploy or proceed to Slice 6.
>
> I will inspect the designs, choose the final visual
> direction and decide whether to combine elements
> from multiple concepts before implementation.

### Antigravity · 12:11:10 PM IST · Step 96

> Building and typechecking the isolated preview harness under `design-preview/` before starting the local preview server and capturing screenshots.

### Antigravity · 12:11:39 PM IST · Step 105

> Fixed the relative import depth for the shared primitives and concept components and re-running the isolated preview typecheck and build.

### Antigravity · 12:11:50 PM IST · Step 109

> TypeScript checking passed for `design-preview/` and Vite is finishing the bundle.
>
> Regarding the Impeccable hook note on `Inter` in [preview.css](file:///d:/filesure-company-search/design-preview/src/preview.css): keeping `Inter Variable` is intentional here because the brief explicitly permits existing installed `Inter` and `JetBrains Mono` with no new font dependencies or external font requests. Concept 1 pairs it with local `Georgia`/`Cambria` serif headings and company names; Concepts 2 and 3 pair `Inter Variable` (with optical sizing) with `JetBrains Mono`.

### Antigravity · 12:15:39 PM IST · Step 168

> All 24 screenshots were captured and visually inspected across desktop (`1440×900`) and mobile (`375×812`), and seven visual polish refinements were applied based on the critique. I'm running the final regression checks (`npm test`, `npm run build`, preview typecheck/build, and `git status` isolation check) now.

### Antigravity · 12:17:28 PM IST · Step 173

> Three isolated, visually distinct FileSure Company Search concepts have been built, screenshot-tested across 24 desktop and mobile captures, critiqued, and refined inside `design-preview/`. No production files, specs, tests, dependencies, or earlier `before/`/`after/` screenshots were modified.
>
> ---
>
> ### 1. Local preview URL & switching instructions
>
> - **Live preview URL:** `http://127.0.0.1:5179/` (running in the background)
> - **Switching concepts:** Use the compact dark `PREVIEW` bar at the top (`1 · Editorial Registry`, `2 · Swiss Precision`, `3 · Structured Bento`). Current query, state, status, and page stay synchronized in the URL (`?concept=1|2|3&q=...&state=...&status=...`) so you can compare the exact same search state across all three concepts.
> - **Scenario dropdown:** Use `Scenario → Jump to…` in the preview bar to jump directly to Default browse, Manthan same-name pair, Incorrect CIN, Aarohan former-name ranking, Orchidale long name, No match (`xyzabc123`), Exact CIN filter conflict, or Incomplete CIN.
> - **Unobstructed view:** Append `&previewBar=0` (e.g. `http://127.0.0.1:5179/?concept=2&previewBar=0`) to hide the preview bar for pure viewport checks.
>
> ---
>
> ### 2. Three concepts & 24 captured screenshots
>
> All 24 screenshots (`1440×900` desktop and `375×812` mobile, captured after `document.fonts.ready` with `?previewBar=0`):
>
> | Scenario | Concept 1 — Editorial Registry | Concept 2 — Swiss Precision | Concept 3 — Structured Bento |
> | --- | --- | --- | --- |
> | A · Default browse (Desktop) | [default-browse-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/default-browse-desktop.png) | [default-browse-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/default-browse-desktop.png) | [default-browse-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/default-browse-desktop.png) |
> | A · Default browse (Mobile) | [default-browse-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/default-browse-mobile.png) | [default-browse-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/default-browse-mobile.png) | [default-browse-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/default-browse-mobile.png) |
> | B · Manthan TG + Active (Desktop) | [same-name-manthan-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/same-name-manthan-desktop.png) | [same-name-manthan-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/same-name-manthan-desktop.png) | [same-name-manthan-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/same-name-manthan-desktop.png) |
> | B · Manthan TG + Active (Mobile) | [same-name-manthan-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/same-name-manthan-mobile.png) | [same-name-manthan-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/same-name-manthan-mobile.png) | [same-name-manthan-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/same-name-manthan-mobile.png) |
> | C · Incorrect CIN (Desktop) | [incorrect-cin-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/incorrect-cin-desktop.png) | [incorrect-cin-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/incorrect-cin-desktop.png) | [incorrect-cin-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/incorrect-cin-desktop.png) |
> | C · Incorrect CIN (Mobile) | [incorrect-cin-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/incorrect-cin-mobile.png) | [incorrect-cin-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/incorrect-cin-mobile.png) | [incorrect-cin-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/incorrect-cin-mobile.png) |
> | D · Aarohan Foods Pvt Ltd (Desktop) | [former-name-aarohan-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/former-name-aarohan-desktop.png) | [former-name-aarohan-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/former-name-aarohan-desktop.png) | [former-name-aarohan-desktop.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/former-name-aarohan-desktop.png) |
> | D · Aarohan Foods Pvt Ltd (Mobile) | [former-name-aarohan-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-1/former-name-aarohan-mobile.png) | [former-name-aarohan-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-2/former-name-aarohan-mobile.png) | [former-name-aarohan-mobile.png](file:///d:/filesure-company-search/design-review/concepts/concept-3/former-name-aarohan-mobile.png) |
>
> ---
>
> ### 3. Skills & component pattern references applied
>
> - **`frontend-design`** ([SKILL.md](file:///C:/Users/user/.agents/skills/frontend-design/SKILL.md)): Two-pass token/wireframe planning; intentionally avoided the AI cream+terracotta tell in Concept 1 (used cool mineral stone `#F6F5F1` + deep legal claret `#6E1F2A`); eliminated tracked ALL-CAPS eyebrows and middle-dot metadata strings; gave each concept a distinct typographic and structural identity.
> - **`impeccable`** ([SKILL.md](file:///C:/Users/user/.gemini/config/skills/impeccable/SKILL.md), [craft-floor.md](file:///C:/Users/user/.gemini/config/skills/impeccable/reference/craft-floor.md)): Operate-mode restraint; real-render critique pass caught and fixed 7 concrete issues (contradictory `"1 match"` / `"1 record"` header counters during `Suggested CIN` states across all 3 concepts, Concept 2 orphan `Clear filters` wrap on mobile, Concept 2 empty vertical slab on short result sets, Concept 3 gapped cell tint on shared mobile cards, Concept 3 `1024×768` row density, and Concept 3 mobile Manthan card spacing).
> - **`unslop`** ([SKILL.md](file:///C:/Users/user/.gemini/config/skills/unslop/SKILL.md)): 4px spacing discipline, quiet chrome, single accent per concept, sentence case labels, tabular numerals, consistent Lucide stroke, zero decorative gradients/blobs/glows/looping motion.
> - **Note on Impeccable hook (`overused-font: Inter`)**: Kept installed `@fontsource-variable/inter` (with optical sizing `opsz.css`) intentionally because the brief explicitly permits existing `Inter` and `JetBrains Mono` with zero new font dependencies or external requests.
> - **Pattern references adapted (zero external libraries installed):**
>   - **Origin UI**: Embedded `/` shortcut keycap + inline clear button inside unified search fields.
>   - **ReUI**: Dense column alignment, numeric right alignment, hairline-separated rows, anchored pagination rail.
>   - **Coss UI**: Framed flush control/input group joining search + inline filters directly above the ledger (`Concept 1`), high-contrast framed container (`Concept 3`), and clean empty/recovery panels.
>   - **Shadcn Studio**: Modular toolbar + side filter rail with live filtered status breakdown (`Concept 3`).
>   - **Magic UI (restrained)**: Subtle 140ms CSS focus/border color transitions only (no continuous beams or looping effects; `prefers-reduced-motion` honored).
>
> ---
>
> ### 4. Colour palette, typography, layout & visual identity
>
> | Property | Concept 1 — Editorial Registry | Concept 2 — Swiss Precision | Concept 3 — Structured Bento |
> | --- | --- | --- | --- |
> | Palette | Stone paper `#F6F5F1`, white `#FFFFFF`, ink `#161D26`, graphite `#4A525D`, rule `#D8D5CD`, **claret `#6E1F2A`** | Neutral `#F4F4F5`/`#FAFAFA`, white `#FFFFFF`, ink `#111315`, grid `#D4D4D8`, **signal cobalt `#0F3DF0`** | Slate `#EDF0F5`, white `#FFFFFF`, **command navy `#0B1F3A`**, ink `#0F1D2E`, border `#D5DCE6`, **cerulean `#0E6BA8`** |
> | Typography | Local `Georgia`/`Cambria` serif (masthead, company names, empty headings) + `Inter Variable` + `JetBrains Mono` (CINs, counts) | `Inter Variable` (400/500/600, `opsz`) + `JetBrains Mono` (CINs, dates, capital, counts, page index) | `Inter Variable` (`opsz`) + `JetBrains Mono` (CINs, counts, breakdown tallies) |
> | Layout & Filters | Masthead + framed search bar with inline hairline filter strip flush above a 2px-ink-ruled ledger | Zero-gap unified command strip (Title \| Search \| State \| Status) fused directly to an exposed vertical-rule data grid | Elevated deep-navy search module above a `236px` left filter rail (collapsing horizontally `<1080px`) + white results module |
> | Status treatment | Bordered rectangular editorial stamps (`2px` radius, hairline border, full text) | `7×7px` solid square marker + crisp ink text (zero pills/badges) | Soft tinted chips (`6px` radius) with dot + full text |
> | Default rows above fold (`1440×900`) | **7 complete rows** (`firstRowTop: 282px`) | **10 complete rows** (`firstRowTop: 185px`) | **8 complete rows** (`firstRowTop: 284px`) |
> | `1024×768` visible rows | **6 complete rows** | **8 complete rows** | **5 complete rows** |
>
> ---
>
> ### 5. Practical advantages & disadvantages for Indian CAs, lawyers & business owners
>
> - **Concept 1 — Editorial Registry Minimalism**
>   - *Pros:* Highest legal/regulatory gravitas; serif entity names give instant identity distinction from monospace CINs; calm reading comfort for long research sessions; clean bordered status stamps avoid pastel clutter.
>   - *Cons:* Slightly taller rows (7 vs 10 above fold); `Georgia` serif names wrap slightly earlier on very narrow phones (`320px`) than `Inter`.
> - **Concept 2 — Swiss Utilitarian Precision**
>   - *Pros:* Fastest high-volume scanning (**10 complete rows** above the fold at `1440×900`, **8** at `1024×768`, **3** on mobile); zero-gap command bar makes keyboard-first lookup feel effortless; both Manthan cards fit easily at `375×812` with generous whitespace; crisp monospace dates & amounts line up mathematically.
>   - *Cons:* Visually starker/more technical — may feel slightly austere to non-power-user business owners; subtle vertical gridlines increase visual structure compared to Concept 1.
> - **Concept 3 — Structured Bento Workspace**
>   - *Pros:* Strongest visual separation between search, filtering, and results; the **live filtered status breakdown** (`Active`, `Amalgamated`, `Strike Off`, `Under Liquidation` computed directly from `results`) immediately summarizes composition (e.g. showing Aarohan Foods' `2 Active / 2 Under Liquidation` at a glance); immediately reads like a modern Indian fintech product.
>   - *Cons:* Deep-navy header + sidebar module adds slight chrome weight on mobile (though both Manthan cards fit completely on `375×812` after our refinement); sidebar collapses below `1080px`, hiding the live breakdown on laptops (`1024px`).
>
> ---
>
> ### 6. Comparative assessment
>
> | Criterion | Concept 1 — Editorial | Concept 2 — Swiss | Concept 3 — Bento |
> | --- | --- | --- | --- |
> | Visual distinctiveness | **Very high** — legal gazette authority | **Very high** — architectural command grid | **High** — deep-navy fintech workspace |
> | Professional credibility | **Strongest** | **Strong** | **Strong** |
> | First-time usability | High | High | **Strongest** (clear zone separation) |
> | Information density | Balanced (7 rows) | **Strongest** (10 rows) | Balanced–high (8 rows) |
> | Same-name disambiguation | Very clear | **Strongest** (tabular mono dates + crisp CIN tint) | Very clear (seamless tinted card + guidance) |
> | Mobile experience (`375px` / `320px`) | Strong | **Strongest** (3 browse rows; tightest headers) | Good (2 browse rows; both Manthan cards fit) |
> | Accessibility | Strong (high contrast, semantic table) | Strong (sharp focus, crisp contrast) | Strong (high contrast navy/white; clean collapse) |
> | Maintainability | **Strongest** (single flat layout) | **Strongest** (simple grid, tiny CSS) | Moderate (sidebar collapse + tally bars) |
>
> ---
>
> ### 7. Verification & regression results
>
> - **Preview TypeScript + Vite build** (`design-preview/`): **Passed** (`index-W-ZBI5by.css` 45.45 kB, `index-DwsDF8pH.js` 390.60 kB).
> - **Production `npm test`**: **Passed — 3 test files, 90/90 tests passed** (identical to baseline).
> - **Production `npm run build`**: **Passed** (`index-CZhAsRED.css` 14.26 kB, `index-B9ZpX-wt.js` 366.68 kB — byte-identical to baseline).
> - **Playwright automated checks (all 3 concepts):**
>   - **Console errors / page errors:** `0`
>   - **Horizontal overflow:** `false` across all 24 scenario captures plus `1024×768`, `768×1024`, `430×932`, `320×640`, `Orchidale` (`320px`), `Under Liquidation` (`320px`), and 500-char query
>   - **500-char input preserved:** `len: 500`, warning displayed, zero overflow
>   - **Exact CIN filter conflict (`Karnataka + Active`):** exact wording and `Clear filters` verified
>   - **No-match (`xyzabc123`):** heading and `Clear search` verified
>   - **`/` keyboard shortcut + Pagination `Next`:** verified across all 3 concepts
>   - **`prefers-reduced-motion: reduce`:** media query matched and styles gated behind `no-preference`
>   - **Verified scenario CINs & ordering:**
>     - Manthan TG+Active: `U16488TG1997PTC100685`, `U98736TG2000PTC157129`
>     - Incorrect CIN: `U63241UP2023PTC100000` (with input `U63241UP2023PTC100001` preserved and header counters updated to `1 suggestion`)
>     - Aarohan Foods Pvt Ltd: `U26090DL2003PTC124112`, `U30439MH2002PTC168500`, `U96869UP1985PTC178638`, `U86370TN2015PTC152471`
>
> ---
>
> ### 8. Files created & production isolation confirmation
>
> - **Created (isolated only):**
>   - `design-preview/` (`vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/preview.css`, `src/PreviewShell.tsx`, `src/useCompanySearch.ts`, `src/components/SharedPrimitives.tsx`, `src/concepts/EditorialConcept.tsx`, `editorial.css`, `SwissConcept.tsx`, `swiss.css`, `BentoConcept.tsx`, `bento.css`, plus `dist/`)
>   - `design-review/concepts/concept-1/` (8 PNGs)
>   - `design-review/concepts/concept-2/` (8 PNGs)
>   - `design-review/concepts/concept-3/` (8 PNGs)
> - **Git status & diff check:** Exact same pre-existing uncommitted changes as baseline (`index.html`, `package-lock.json`, `package.json`, `src/App.test.tsx`, `src/App.tsx`, `src/index.css` — `506 insertions(+), 91 deletions(-)`), plus pre-existing untracked `Design.md`, `src/Results.tsx`, and `design-review/before/` & `after/`. Zero production files, search modules, data, tests, specs, or dependencies were modified.
>
> ---
>
> ### 9. Limitations & unverified checks
>
> - `200%` browser zoom, screen-reader announcements (NVDA/VoiceOver), live OS clipboard permissions failure UI, and manual touch-device caret scrolling inside 500-char inputs were not interactively tested in this automated pass.
> - Component reference sites (`originui.com`, `reui.io`, `coss.com/ui`, `shadcnstudio.com`, `magicui.design`) were researched via web search summaries rather than full interactive browser traversal.
> - `Georgia` serif in Concept 1 relies on local OS availability (present on Windows/macOS); Linux headless environments without `Georgia` would fall back to `Cambria` or `Times New Roman`.
>
> ---
>
> ### Recommendation
>
> **Concept 2 (Swiss Utilitarian Precision)** is the strongest overall foundation for FileSure's repeated daily professional use — it delivers the highest above-the-fold density (**10 rows** desktop, **3 rows** mobile), razor-sharp alignment of CINs/dates/INR capital, immediate same-name disambiguation, and the cleanest mobile experience, while feeling unmistakably purpose-built rather than templated. If you want a slightly warmer, more prestigious legal-register presence — or want to borrow **Concept 3's live filtered status breakdown** or **Concept 1's serif masthead** — I can combine those elements once you approve a direction.
>
> No changes have been applied to the production app, `Spec.md`, or `Design.md`. Please inspect the live preview and screenshots and let me know which direction (or hybrid) you'd like to take forward!

---

## 3. Slice 5 - approved visual redesign

*Original export steps 174–272*

### You · 3:36:11 PM IST · Step 174

> Read the existing `SPEC.md`, `DESIGN.md`, the current production frontend, and the isolated Concept 1 and Concept 2 preview code before making any edits.
>
> ## Goal
> Implement the approved **Slice 5 visual redesign** of FileSure Company Search in the production app by combining:
> - **Layout, container geometry, and spacing** from the original `DESIGN.md`
> - **Palette, warm archival surface contrast, and brand character** from **Concept 1 (Editorial Registry)**
> - **Data scannability, sans-serif entity names, monospace discipline, status indicators, and tight mobile input padding** from **Concept 2 (Swiss Utilitarian Grid)**
> - **Three new UX additions**: a dependency-free **searchable State combobox**, a **status-matched Status dropdown**, and a keyboard/touch-friendly **CIN `(i)` explainer popover**
> - **Subtle pure-CSS hover and micro-transitions**
>
> Do **not** pull anything from Concept 3. Reject the dark rounded navy header, left filter sidebar, "In current results" status progress bars, triple result counters, and "600 matches" browse-mode wording.
>
> ---
>
> ## 1. Hard Preservation Rules (Do Not Change)
> - Do **not** modify `companies.csv`, generated data, search/normalisation/ranking/typo logic, CIN matching thresholds, filtering logic, pagination (`20` rows per page), or the `150`-character query policy.
> - Do **not** modify `SPEC.md`. Do **not** overwrite `DESIGN.md` yet—report any proposed spec/doc updates after screenshots are reviewed.
> - Do **not** install new runtime dependencies, UI frameworks, combobox libraries, icon packs, or animation libraries (`SPEC.md` §4.5).
> - Preserve all existing behavioural acceptance criteria (`T01–T68`), including same-name disambiguation, former-name ranking and cues, sparing literal highlighting, exact/partial/suggested/incomplete CIN handling, exact-CIN filter conflict detection, empty/punctuation/>150-char recovery panels, `/` keyboard shortcut, 21-character Copy CIN action with honest failure handling, Indian rupee grouping (`₹4,29,00,000`), and the `Fictional dataset` disclosure.
> - Keep the isolated preview files untouched or cleanly separate until final approval.
>
> ---
>
> ## 2. Visual System (Concept 1 Palette + Concept 2 Typography)
> - **Surfaces & warmth (Concept 1):** Reuse Concept 1's warm ivory canvas, soft parchment-tinted full-width search band (no heavy box-inside-box outer border), crisp white results surface, and subtle warm hairline rules. **No CSS grain/paper-noise overlays**, gradients, glassmorphism, drop shadows on every row, or invented company logos.
> - **Brand accent (Concept 1):** Use Concept 1's deep burgundy/oxblood for the FileSure logo mark, focused search edge/icon, and quiet action links (`Clear filters`, `Clear search`).
>   - **Collision guardrail:** Burgundy sits near rose `Strike Off`. Keep selected `State` combobox styling **neutral-tinted** (warm stone fill + ink/charcoal border) so it never competes with `Strike Off` rose or brand accents.
> - **Typography:**
>   - Use **Concept 1's serif** strictly for the **FileSure wordmark** and **`Company search` heading** (keep it subtle and authoritative).
>   - Use **Concept 2's clean sans-serif** for **company names in the table and cards**, labels, controls, and supporting copy for faster scanning and cleaner mobile wrapping.
>   - Use **`JetBrains Mono`** for 21-character **CINs** (single selectable string) and **tabular numerals** for incorporation dates and paid-up capital.
> - **Status indicators (Concept 2):**
>   - Use **square coloured dot + medium-weight coloured text** (`■ Active`, `■ Strike Off`, `■ Amalgamated`, `■ Under Liquidation`) preserving the exact original status labels and `≥4.5:1` contrast against white. No puffy rounded pill boxes. (Thin subtle hairline tag border is acceptable on mobile cards only if it genuinely improves separation.)
>   - Use the restrained semantic hues from `DESIGN.md` as anchors (`Active` `#065F46`, `Strike Off` `#9F1239`, `Amalgamated` `#1E40AF`, `Under Liquidation` `#854D0E`), verifying contrast ratios after rendering.
>
> ---
>
> ## 3. Layout, Container Geometry & Responsive Rules (Original `DESIGN.md` + Concept 2 Mobile Edge Safety)
> - **Header:** White bar, ~`56px` desktop and `48–52px` phone. Left: FileSure mark + wordmark aligned with the search edge. Right: `Fictional dataset` (hide the decorative database icon first when tight).
> - **Search band:** Full-width warm-tinted band, max inner width `1184px`, aligned with header and results. Gutters: `32px` laptop, `24px` tablet, `16px` phone, `12px` at `320px`. Place `Company search` **above** the controls (~`20–24px` top, `12–16px` to controls, `16–20px` bottom on desktop; tighter on mobile). No hero, intro paragraph, or sticky mobile toolbar.
> - **Desktop controls (`≥960px`):** ~2/3 search input (`52px` tall, crisp white) + two equal filter controls (`State` combobox and `Status` select) with `12px` gaps. Keep the `/` shortcut keycap on desktop and hide it where space is tight. Single native placeholder: `Search by company name, former name or CIN` (desktop) and `Name, former name or CIN` (small screens), never a second overlay layer over the caret, plus a persistent accessible name/description covering all three search modes.
> - **Summary row:** **Exactly one** result count line (e.g., `Showing 1–20 of 600 companies`, `Showing 1–2 of 2 companies`, `Showing 1 company`, or `1 suggestion` on suggested CIN) + `Clear filters` when active. Remove duplicate counts (`600 records`, `004 / 600`, `600 matches`). Keep the first desktop data row near `y ≤ 300` at `1440×900` with `≥7` complete rows visible.
> - **Desktop table (`≥960px`):** Semantic table with scoped headers, white surface, subtle perimeter, thin horizontal rules, starting near `41% / 14% / 14% / 16% / 15%`. Right-align Paid-up capital. Keep `Copy` visible at rest.
> - **Tablet (`640–959px`):** Compact card — name/CIN/history top left, status top right, divider, then 3-column strip (State, Incorporated, right-aligned Paid-up capital).
> - **Phone (`<640px`):**
>   - Full-width search input + two filters below (`8px` gap; stack at `320px` when needed for `Under Liquidation`, `44–48px` touch height).
>   - Apply **Concept 2's slimmer outer horizontal padding** on mobile so `Manthan Logistics Private Limited` fits without premature clipping, plus extra right inner padding inside the search input so text never collides with the `×` clear button.
>   - Use **Concept 1-inspired distinct framed white cards** with warm thin borders and tighter vertical padding so both `Manthan Logistics Private Limited` cards (including incorporation dates and ₹ capital) fit cleanly at `375×812`.
>   - Zero horizontal page overflow even at `320px`. Long names (`Orchidale Electricals (India) Private Limited`) wrap naturally.
>
> ---
>
> ## 4. Three New UX Additions (Build Cleanly & Reversibly)
>
> ### A. Searchable State Combobox (`StateCombobox.tsx`) — Experimental, Zero Dependencies
> Build as an isolated, self-contained React component with clean props matching the existing `State` filter contract so swapping back to a native `<select>` takes minutes if mobile testing feels worse.
> - Options: `All states` + the 10 dataset states sorted alphabetically (derived dynamically from the dataset, never hardcoded).
> - Visual match: same height (`52px` desktop / `44–48px` mobile), `8px` radius, typography, and baseline alignment as the Status dropdown. Quiet border when `All states`; restrained neutral warm-stone fill + charcoal/ink border when a specific state is selected.
> - Full keyboard & ARIA combobox contract:
>   - Proper `<label>`, `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `aria-autocomplete="list"`.
>   - Popup list uses `role="listbox"` / `role="option"` / `aria-selected`.
>   - Typing filters states case-insensitively; show a clear `No matching state` message if zero options match.
>   - `ArrowDown` / `ArrowUp` navigate options, `Enter` commits the highlighted option and closes, `Escape` closes and **reverts uncommitted typed text** to the previously selected state, `Tab` closes and reverts safely.
>   - Outside click closes and reverts uncommitted text.
>   - Global `/` search shortcut must **never** fire while focus is inside the combobox input.
>   - Include an obvious `All states` reset option (and optional clear affordance inside the control when a state is selected, respecting `≥44×44px` touch area on mobile without clipping text).
> - Responsive safety: `max-height` scrollable popup contained strictly within viewport bounds on `320px` and `375px` (zero horizontal overflow), `≥44px` touch height per option on mobile, and clean behavior with virtual keyboards.
>
> ### B. Status-Matched Status Dropdown
> - Style the **closed** native `<select>` dynamically to match whichever status is selected:
>   - `All statuses`: neutral white surface + quiet hairline border.
>   - `Active`, `Strike Off`, `Amalgamated`, `Under Liquidation`: soft semantic tint, matching thin border, high-contrast semantic text (`≥4.5:1`), and matching `■` square indicator dot aligned cleanly without overlapping native caret or clipping text (especially `Under Liquidation` at `320px`).
> - Leave the browser's OS popup `<option>` menu standard/native.
> - **Guardrails:**
>   - Always show a distinct keyboard focus ring (`2px` outline, `2px` offset) that never blends into the selected fill/border. Test `Strike Off` selected + focused explicitly.
>   - Test `Under Liquidation` (amber) selected alongside the `No exact CIN found` amber warning banner—keep the warning banner clearly distinct with a **thicker left amber accent bar, warning triangle icon, and full-width placement above candidates**.
>
> ### C. CIN `(i)` Explainer Popover (`CinInfoPopover.tsx`)
> - **Single trigger only** — never repeat on every row:
>   - Desktop (`≥960px`): small `(i)` icon button beside `CIN` in the table header (`Company name & CIN (i)`).
>   - Mobile/tablet (`<960px`, no table header): quiet matching `(i) CIN format` trigger in the summary row, reusing the **exact same component**.
> - Accessible `<button>` toggled by click/tap/`Enter`/`Space` (never hover-only), dismissible via `Escape` (returning focus to the trigger) and outside click. Position cleanly outside any `overflow: hidden` / `overflow: auto` container so it never clips at `320px`, `375px`, or desktop edges.
> - Concise content:
>   - Show `U63241UP2023PTC100000` visually segmented into `U` (Listing prefix) · `63241` (Industry code) · `UP` (State code) · `2023` (Incorporation year) · `PTC` (Company type) · `100000` (Registration no.).
>   - Include one honest note (`SPEC.md` §3.8): *"This format reflects this fictional dataset; real MCA CINs include additional prefixes and entity types."*
>
> ---
>
> ## 5. Subtle Pure-CSS Micro-Transitions (Zero Libraries)
> Keep every transition restrained (`120–160ms ease` / `ease-out`) and wrap/override safely under `@media (prefers-reduced-motion: reduce)`:
> - Result row hover + `focus-within` soft warm background tint (gate hover behind `@media (hover: hover)` so touch doesn't stick).
> - Search bar, State combobox, and Status `<select>` border/focus-ring transitions + subtle hover edge contrast.
> - Status `<select>` background/border/text colour transition when switching statuses.
> - Copy-CIN button icon swap (`copy` → `check` + soft tint + `CIN copied` feedback) with zero layout shift.
> - Subtle fade + `4px` vertical settle (`140ms ease-out`) when opening the CIN `(i)` popover or State combobox listbox.
> - Hover transitions on pagination, `Clear search`, and `Clear filters`.
> - **No** staggered row entrances, bounce/spring animations, height-sliding lists, or artificial loading delays.
>
> ---
>
> ## 6. Three Shared Preview Bugs to Fix
> 1. **Single result count only** — remove duplicate counters everywhere (`600 records`, `004 / 600`, `600 matches`).
> 2. **Amber CIN warning punctuation** — separate the clauses cleanly: `No exact CIN found — 1 suggested CIN. Verify the number before using it.` (pluralise properly for `>1`, and preserve incomplete-CIN wording for `20`-character prefixes like `U63241UP2023PTC10000`).
> 3. **Standardize month abbreviations** — format `5 Sept 2015` as **`5 Sep 2015`** so every month uses 3 letters (`Jan`–`Dec`). Check existing unit tests first; if any test asserts `"5 Sept 2015"`, update only that display-format assertion while keeping timezone-safety assertions intact.
>
> Also preserve Concept 1's **calm parchment-tinted bold CIN + bold incorporation date** treatment on qualifying same-name rows (`DESIGN.md` §6), with plain labelled `Matched former name — …` / `Formerly …` lines that never look like clickable blue links.
>
> ---
>
> ## 7. Required Verification & Approval Gate
> Run the existing checks (`npm test`, `npm run build`, and lint if configured) and add focused tests for `StateCombobox` (filtering, keyboard navigation, `Enter`, `Escape`/revert, `/` suppression, empty state), `CinInfoPopover` (open/close/`Escape` focus return), and status-tint switching.
>
> Capture and present actual rendered screenshots (`1×` after fonts load) covering:
> 1. All **14 baseline states** from `DESIGN.md` §§2 & 9 (`1440×900`, `1024×768`, `768×1024`, `430×932`, `375×812`, `320×640` browse; desktop + `375px` `Manthan Logistics Private Limited` + `Telangana` + `Active`; desktop + `375px` `U63241UP2023PTC100001`; `320px` `Orchidale Electricals (India) Private Limited`; desktop `Aarohan Foods Pvt Ltd`; desktop `xyzabc123`; desktop `U63241UP2023PTC100000` + `Karnataka` + `Active` conflict).
> 2. **New feature & collision checks:**
>    - `StateCombobox` open & typing a partial state (desktop + `375px`), plus `No matching state` and `320px` open state.
>    - `Status` dropdown with `Strike Off` selected **and** keyboard-focused (confirm focus ring ≠ border/fill).
>    - `Status` dropdown with `Under Liquidation` selected at `320px` (no clipping/overflow) **and** during `U63241UP2023PTC100001` suggested-CIN search (confirm warning banner stays unmistakably distinct).
>    - `CIN (i)` popover open on desktop table header **and** `320px` mobile summary row (zero clipping).
>    - Incomplete CIN `U63241UP2023PTC10000` and `500` pasted characters at `320px`.
>    - `200%` zoom, contrast check (`≥4.5:1` text, `≥3:1` control borders/focus), keyboard tab order, Copy CIN success state, and reduced-motion check.
>
> Report actual edits, test/build/lint output, screenshot paths, any observed issues (especially honest verdict on how the **searchable State combobox** feels on `320px`/`375px` vs. falling back to native `<select>`), and any unverified items. **Stop for review before updating `DESIGN.md` or committing.**
>
> ## Final implementation clarifications
>
> The following clarifications take precedence over conflicting
> visual or implementation instructions earlier in this prompt.
>
> ### 1. Specification and design precedence
>
> The actual repository filename is Spec.md.
>
> Spec.md remains authoritative for functional behaviour.
>
> Preserve the established accessibility, responsive usability,
> data fidelity, search-safety and disambiguation requirements
> from DESIGN.md.
>
> The approved Concept 1 + Concept 2 hybrid now supersedes
> the previous aesthetic decisions in DESIGN.md, including
> the pale-blue palette, status pills and original typography.
>
> Do not update either document until I review the screenshots.
>
> ### 2. Installed design skills
>
> Use the already-installed frontend-design and Impeccable
> skills in Antigravity.
>
> Use frontend-design to implement the approved hybrid with
> a coherent visual identity.
>
> Use Impeccable to inspect and critique the actual rendered
> desktop and mobile interface, then correct genuine problems.
>
> Do not generate another three design concepts.
> Do not install additional skills or runtime dependencies.
>
> ### 3. Visual composition
>
> Retain the approved warm editorial registry appearance,
> burgundy brand accent, sans-serif company names, monospaced
> CINs and square semantic status indicators.
>
> Use the actual styles, tokens and font assets from the
> approved Concept 1 and Concept 2 previews where appropriate.
>
> Keep serif typography restricted to the FileSure wordmark
> and Company search heading.
>
> Use tabular numerals for dates and financial amounts.
> Preserve right alignment of paid-up capital.
>
> Retain permanent visible State and Status labels, even
> when specific values are selected.
>
> Keep a single meaningful result-count announcement.
>
> For suggested CINs, the warning may communicate the number
> of candidates directly. Do not repeat the same count in an
> adjacent summary.
>
> Avoid excessive vertical grid lines, spreadsheet-like
> borders, duplicate headings and redundant branding text.
>
> Use decorative square status markers with aria-hidden.
> Preserve the exact accessible status label.
>
> ### 4. State combobox safeguards
>
> The searchable State combobox is an experimental UX addition.
>
> Keep it isolated behind the same selected-value and
> change-handler contract as the existing native select.
>
> Only committing a valid option may update the actual
> State filter or reset the results page.
>
> Typing into the combobox only filters its list of options.
> It must not affect the company search or existing filters.
>
> Pressing Enter without an available active option must not
> change the selection.
>
> Keep aria-activedescendant valid while navigating.
> Reset the active option safely when the option list changes.
>
> Escape, Tab and outside interaction must discard uncommitted
> typed text without interfering with normal focus navigation.
>
> Ensure that the global / shortcut does not fire inside any
> editable search or combobox control.
>
> Preserve the native select as a practical fallback.
>
> If the custom combobox cannot meet keyboard, touch,
> accessibility and viewport requirements reliably, retain
> the native State select and report the reason.
>
> Do not introduce fragile positioning or complicated
> abstractions merely to preserve the experimental component.
>
> ### 5. Corrected status/warning collision scenario
>
> The suggested CIN U63241UP2023PTC100000 belongs to a
> Strike Off company.
>
> Therefore, testing the incorrect query
> U63241UP2023PTC100001 with Under Liquidation selected
> would correctly exclude the suggested candidate.
>
> For the amber filter and warning collision test, use:
>
> Query: U87474KA2021PLC101910
> State: Karnataka, or All states
> Status: Under Liquidation
>
> Expected candidate, subject to verification using the
> existing search engine:
>
> Manthan Steels India Limited
> U87474KA2021PLC101918
> Karnataka
> Under Liquidation
> 24 Dec 2021
> ₹3,37,00,000
>
> This is an actual dataset record and the query differs
> from its CIN by one character.
>
> Verify this fixture before using it. Never modify the
> search engine to make a visual test pass.
>
> ### 6. CIN explainer improvements
>
> Keep only one CIN information trigger visible at a time.
>
> Implement the explainer as a small, accessible non-modal
> popover with a real button trigger, expanded state and
> appropriate accessible relationship.
>
> Ensure it opens using mouse, touch, Enter and Space.
>
> Escape should close the popover and restore focus to
> the trigger. Outside interaction should close it without
> unnecessarily stealing focus.
>
> Close or reposition it safely if results disappear or
> the responsive layout changes.
>
> Let the segmented CIN information wrap naturally at
> 320px. Never make the popover horizontally scrollable
> or allow it to overflow the viewport.
>
> Use the fictional-data example already specified.
>
> Use this disclaimer:
>
> "Example from the fictional dataset. This structure should
> not be treated as a complete validation rule for real-world
> company identifiers."
>
> ### 7. Additional responsive safeguards
>
> Do not force the entire long search query to fit visibly
> inside a single-line mobile input.
>
> Preserve native caret movement, horizontal input scrolling
> and editing, with sufficient space for the clear button.
>
> The full company name must remain visible in the results.
>
> Ensure there are no duplicate native and custom clear icons.
>
> Keep tablet and phone result histories readable, and
> prioritise full CINs and dates over cosmetic density.
>
> Use a consistent Sep abbreviation without changing the
> underlying calendar-date interpretation.
>
> ### 8. Verification and scope protection
>
> Before edits, record the existing Git status and actual
> test baseline.
>
> Preserve all existing uncommitted changes and preview files.
> Do not reset or discard unrelated work.
>
> The existing functional requirements and regression tests
> remain mandatory. Add focused tests for presentation
> behaviour and the new controls.
>
> If display wording or date abbreviations intentionally
> change, update only the affected presentation assertions.
>
> Capture all screenshots from the original prompt, using
> the corrected amber collision scenario above.
>
> Inspect the rendered results instead of relying solely
> on automated test success.
>
> Report virtual-keyboard or real-device behaviour as
> unverified if it cannot actually be tested.
>
> Run npm test, npm run build and lint if configured.
>
> Check that no search, ranking, data or normalisation code
> has been changed.
>
> Stop after completing the hybrid implementation and
> presenting the verification evidence.
>
> Do not commit, push, deploy, delete the previews, update
> the specification documents or proceed to Slice 6.
>
> Also a few quick things:
> Change the tab icon color in index.html from the old blue (#1d4ed8) to the burgundy color (#6E1F2A) so it matches.
> For the serif heading, just use built-in fonts like Georgia or Cambria instead of adding any new font packages, and keep Inter and JetBrains Mono as they are.
> The docs are named Spec.md and Design.md in this repo. Leave both untouched for now until I check the screenshots.

### Antigravity · 3:39:24 PM IST · Step 201

> Implemented the Concept 1 + Concept 2 hybrid in production (`src/App.tsx`, `src/Results.tsx`, `src/index.css`, `index.html`, plus the new isolated `StateCombobox.tsx` and `CinInfoPopover.tsx`) and added focused tests in `src/App.test.tsx`. Running `npm test` and `npm run build` now.

### Antigravity · 3:40:20 PM IST · Step 208

> Fixed the `sr-only` label inside the clear-search button and tightened the segmented CIN code assertion in `App.test.tsx`. Re-running `npm test` and `npm run build` now.

### Antigravity · 3:45:27 PM IST · Step 267

> All six polish fixes were applied and re-verified in rendered screenshots (both full `Manthan` cards now fit cleanly on `375×812`, `Under Liquidation` summary aligns cleanly at `320px`, and the amber warning + `Under Liquidation` collision reads distinctly). Running final `npm test`, `npm run build`, and `git status` verification now.

### Antigravity · 3:46:52 PM IST · Step 272

> The approved **Slice 5 Concept 1 + Concept 2 hybrid** redesign has been implemented in the production frontend, verified with `94/94` passing tests, a clean production build, and visually inspected across 27 rendered screenshots under [design-review/hybrid/](file:///d:/filesure-company-search/design-review/hybrid/).
>
> - **Live production app (for review):** `http://127.0.0.1:5180/`
> - **Specs & previews:** `Spec.md`, `Design.md`, `design-preview/`, `companies.csv`, `src/data/`, `src/search/`, `package.json`, and `package-lock.json` were **not modified** during this pass (existing uncommitted baseline changes to `package.json` and `package-lock.json` from before this task remain intact).
>
> ---
>
> ### 1. Changes implemented
>
> - **[index.html](file:///d:/filesure-company-search/index.html):** Updated tab favicon SVG fill from `#1d4ed8` to burgundy `#6E1F2A`.
> - **[StateCombobox.tsx](file:///d:/filesure-company-search/src/components/StateCombobox.tsx)** *(new, isolated, zero deps)*: Searchable State combobox sharing the `{ value, onChange }` contract for easy fallback to native `<select>`. Includes permanent visible `State` label, `role="combobox"` / `aria-expanded` / `aria-controls` / `aria-autocomplete="list"` / `aria-activedescendant`, `ArrowDown`/`ArrowUp`/`Enter`/`Escape`/`Tab`/outside-click handling, safe revert of uncommitted typed text, `/` suppression, `No matching state` message, clear `×` button when selected, and neutral warm-stone selected fill (`#E9E5DC` + `#3F434A` border) so it never collides with `Strike Off` rose or brand burgundy.
> - **[CinInfoPopover.tsx](file:///d:/filesure-company-search/src/components/CinInfoPopover.tsx)** *(new, isolated, zero deps)*: Single accessible non-modal popover trigger (`(i)` in the desktop table header `≥960px`, `(i) CIN format` in the summary row `<960px` — never duplicated in the DOM). Opens via click/tap/`Enter`/`Space`, dismisses on `Escape` (restoring focus) and outside click (without stealing focus), closes automatically when results disappear or cross the `960px` breakpoint, uses viewport-clamped `position: fixed`, wraps `U63241UP2023PTC100000` naturally at `320px`, and carries the exact requested fictional-dataset disclaimer.
> - **[App.tsx](file:///d:/filesure-company-search/src/App.tsx):** Wired `StateCombobox`, status-matched `<select id="status-filter">` (with permanent visible `Status` label and decorative `aria-hidden` square dot), single `CinInfoPopover` trigger, single result-count line (no duplicate counters), amber suggested-CIN banner with clean em-dash punctuation (`No exact CIN found — 1 suggested CIN. Verify the number before using it.`), full-width same-name guidance bar below row 1, and `/` suppression inside `[role="combobox"]`.
> - **[Results.tsx](file:///d:/filesure-company-search/src/Results.tsx):** Clean sans-serif company names, `JetBrains Mono` CINs with calm parchment-tinted bold CIN + bold incorporation date on qualifying shared-name rows, square semantic status markers (`■ Active`, `■ Strike Off`, `■ Amalgamated`, `■ Under Liquidation`), plain labelled `Matched former name — …` / `Formerly …` lines, and fixed 3-letter UTC month formatting (`5 Sep 2015`, never `5 Sept 2015`).
> - **[index.css](file:///d:/filesure-company-search/src/index.css):** Concept 1 warm archival surfaces (`#F6F5F1` canvas, `#EFECE5` search band, `#FFFFFF` results, `#6E1F2A` burgundy brand accent) + `Georgia`/`Cambria` serif restricted strictly to the `FileSure` wordmark and `Company search` heading + Concept 2 sans-serif entity names, monospace CINs/dates/capital, square status markers, slimmer mobile horizontal padding, `4px` left amber bar on `.warning`, high-contrast `#161D26` focus rings (unmistakable on `Strike Off` and `Under Liquidation`), `@media (hover: hover)` hover gating, restrained `140ms ease-out` pure-CSS transitions, and full `@media (prefers-reduced-motion: reduce)` disablement.
> - **[App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx):** Updated `selectFilter` / `T59` test helpers for `StateCombobox`, kept all 90 existing assertions passing, and added 4 focused tests covering `5 Sep 2015` formatting, `StateCombobox` filtering/keyboard/revert behavior, `CinInfoPopover` toggle/`Escape`/disappear behavior, and status-matched dropdown + corrected `U87474KA2021PLC101910` / `Under Liquidation` collision scenario.
>
> *(Note: Impeccable hook flagged `Inter` and `.warning`'s `border-left: 4px solid #b45309`. Both were explicitly required by your brief and intentionally retained.)*
>
> ---
>
> ### 2. Visual critique & fixes applied during verification
>
> Inspecting the first rendered captures caught **6 layout details**, all fixed and re-verified before finishing:
>
> 1. **Squished same-name guidance on mobile** (`duplicate-companies-mobile.png`): `.guidance` originally sat inside `.summary-live` next to `CIN format` and `Clear filters`. Moved `.guidance` to span full width on Row 2 — now **both complete `Manthan Logistics Private Limited` cards (`23 Oct 1997` and `5 Dec 2000`, plus ₹ capital) fit cleanly inside `375×812`**.
> 2. **Wrapped `Showing 1–20 of 85 companies` at `320px`** (`status-under-liq-320.png`): Gave `.summary-live` `flex-basis: 100%` at `≤360px` so the count sits on one clean line above `CIN format` and `Clear filters`.
> 3. **Desktop guidance strip alignment** (`duplicate-companies-desktop.png`): Now spans full table width with `Clear filters` aligned to the right edge.
> 4. **`Clear filters` alignment under amber banner** (`amber-collision-desktop.png`): Right-aligned cleanly to match the table perimeter.
> 5. **Combobox listbox gap** (`state-combobox-desktop.png`): Increased listbox offset from `+4px` to `+6px` so the `2px` ink focus ring never touches the popup border.
> 6. **Recovery stack at `320px`** (`query-500-320.png`): Stacked cleanly with `flex-direction: column` on small screens.
>
> ---
>
> ### 3. Rendered screenshots (`design-review/hybrid/`)
>
> **14 baseline states:**
> - [desktop.png](file:///d:/filesure-company-search/design-review/hybrid/desktop.png) (`1440×900`, `firstRowTop: 300px`, **7 full rows**)
> - [laptop.png](file:///d:/filesure-company-search/design-review/hybrid/laptop.png) (`1024×768`, **6 full rows**)
> - [tablet.png](file:///d:/filesure-company-search/design-review/hybrid/tablet.png) (`768×1024`, **4 full rows**)
> - [mobile-large.png](file:///d:/filesure-company-search/design-review/hybrid/mobile-large.png) (`430×932`, **3 full rows**)
> - [mobile-standard.png](file:///d:/filesure-company-search/design-review/hybrid/mobile-standard.png) (`375×812`, **3 full rows**)
> - [mobile-narrow.png](file:///d:/filesure-company-search/design-review/hybrid/mobile-narrow.png) (`320×640`)
> - [duplicate-companies-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/duplicate-companies-desktop.png) · [duplicate-companies-mobile.png](file:///d:/filesure-company-search/design-review/hybrid/duplicate-companies-mobile.png)
> - [cin-correction-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/cin-correction-desktop.png) · [cin-correction-mobile.png](file:///d:/filesure-company-search/design-review/hybrid/cin-correction-mobile.png)
> - [long-company-name-mobile.png](file:///d:/filesure-company-search/design-review/hybrid/long-company-name-mobile.png) (`320×640`)
> - [former-name-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/former-name-desktop.png)
> - [no-results-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/no-results-desktop.png)
> - [filter-conflict-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/filter-conflict-desktop.png)
>
> **New UX, collision & edge-case checks:**
> - [state-combobox-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/state-combobox-desktop.png) · [state-combobox-mobile.png](file:///d:/filesure-company-search/design-review/hybrid/state-combobox-mobile.png) · [state-combobox-empty-mobile.png](file:///d:/filesure-company-search/design-review/hybrid/state-combobox-empty-mobile.png) · [state-combobox-320.png](file:///d:/filesure-company-search/design-review/hybrid/state-combobox-320.png)
> - [status-strike-off-focus.png](file:///d:/filesure-company-search/design-review/hybrid/status-strike-off-focus.png) · [status-under-liq-320.png](file:///d:/filesure-company-search/design-review/hybrid/status-under-liq-320.png)
> - [amber-collision-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/amber-collision-desktop.png) · [amber-collision-mobile.png](file:///d:/filesure-company-search/design-review/hybrid/amber-collision-mobile.png) (`U87474KA2021PLC101910` → `Manthan Steels India Limited` / `U87474KA2021PLC101918`)
> - [cin-popover-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/cin-popover-desktop.png) · [cin-popover-320.png](file:///d:/filesure-company-search/design-review/hybrid/cin-popover-320.png) (`left: 12`, `right: 308`, `vw: 320`, `clipped: false`)
> - [incomplete-cin-desktop.png](file:///d:/filesure-company-search/design-review/hybrid/incomplete-cin-desktop.png) · [query-500-320.png](file:///d:/filesure-company-search/design-review/hybrid/query-500-320.png) · [zoom-200-check.png](file:///d:/filesure-company-search/design-review/hybrid/zoom-200-check.png)
>
> ---
>
> ### 4. Test, build, contrast & scope verification
>
> - **`npm test`:** **3 test files passed, 94/94 tests passed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 33, `App.test.tsx`: 44).
> - **`npm run build`:** **Passed** (`tsc --noEmit && vite build`, `index-C-uYPVL9.css` 25.15 kB, `index-Ziej458E.js` 375.29 kB).
> - **Lint:** No lint script is configured in `package.json`.
> - **Console / page errors:** `0` across all 27 automated browser checks.
> - **Horizontal overflow:** `false` across all viewports (`1440×900`, `1024×768`, `768×1024`, `720×450` zoom check, `430×932`, `375×812`, `320×640`), `Orchidale`, `Under Liquidation`, `StateCombobox` open, `CinInfoPopover` open, and 500-char query (`len: 500` preserved).
> - **Computed WCAG contrast ratios:**
>   - Company name on white: **`16.96:1`** · CIN on white: **`12.07:1`**
>   - Status text on white: `Active` **`7.68:1`** · `Strike Off` **`8.02:1`** · `Amalgamated` **`8.72:1`** · `Under Liquidation` **`6.85:1`**
>   - Status dropdown text on own soft tint: `Active` **`9.89:1`** · `Strike Off` **`9.93:1`** · `Amalgamated` **`9.23:1`** · `Under Liquidation` **`7.71:1`**
> - **Date formatting & Copy CIN:** `5 Sep 2015` verified (`hasSep: true`, `hasSept: false`); single `cin-info-trigger` verified; live Chromium clipboard Copy CIN verified (`note: "CIN copied"`, `hasSuccess: true`); `prefers-reduced-motion: reduce` verified (`transitionDuration: "0s"`).
> - **Git status:** Only `index.html`, `src/App.tsx`, `src/Results.tsx`, `src/index.css`, `src/App.test.tsx`, new `src/components/`, and new `design-review/hybrid/` were added/modified beyond the pre-existing uncommitted baseline.
>
> ---
>
> ### 5. Honest verdict on `StateCombobox` (desktop vs. mobile)
>
> - **Desktop & keyboard:** Strong upgrade — typing `"ka"` narrows cleanly to `Karnataka`, keyboard navigation/`Enter`/`Escape`/`Tab` revert behavior works deterministically, and zero extra dependencies were added.
> - **Mobile (`320px` / `375px`):** The popup fits cleanly within viewport bounds with `44px` option rows and zero overflow, **but** tapping a text input on a real phone opens the OS virtual keyboard, which covers part of the scrollable 11-option listbox and adds extra friction compared to a native OS wheel/sheet `<select>` — especially when there are only **10 states**. Recommend testing once on a real phone: if the virtual keyboard feels cramped, swapping back to native `<select>` inside `App.tsx` is a one-block change because `StateCombobox` uses the exact same `{ value, onChange }` contract.
>
> ---
>
> ### 6. Proposed `Design.md` updates (pending your approval)
>
> When approved, update `Design.md` to document:
> 1. Concept 1 warm archival surface/burgundy palette (`#F6F5F1`, `#EFECE5`, `#6E1F2A`), replacing the earlier pale-blue palette.
> 2. Typography split: `Georgia`/`Cambria` restricted to wordmark + `Company search` heading; `Inter Variable` for company names; `JetBrains Mono` for CINs, dates, and capital.
> 3. Square semantic status markers (`■`) + status-matched closed `<select>` styling + high-contrast `#161D26` focus ring.
> 4. `StateCombobox` decision (keep vs. revert after real-phone check), `CinInfoPopover` specification, `5 Sep 2015` 3-letter month format, and the `U87474KA2021PLC101910` / `Under Liquidation` amber collision test case.
>
> ### 7. Unverified items
>
> - Real-device mobile virtual keyboard behavior (iOS Safari / Android Chrome) with `StateCombobox` open.
> - Live assistive-technology screen-reader readout (NVDA / VoiceOver).
> - Physical touch-device horizontal caret scrolling inside a 500-character search input.
> - Native OS clipboard-denied permission prompt (tested via mocked rejection in `App.test.tsx`).
>
> Stopping here for your review before updating `Design.md`, removing `design-preview/`, or committing anything.

---

## 4. UI and UX refinement

*Original export steps 273–342*

### You · 4:55:50 PM IST · Step 273

> @[Design.md] @[Spec.md] /impeccable /frontend-design /unslop # FileSure — Final UI/UX Refinement & Production Polish
>
> ## 1. Context and objective
>
> Read the following before modifying anything:
>
> - Existing `Spec.md` and `DESIGN.md`.
> - Current frontend implementation and existing tests.
> - Installed `frontend-design` and `Impeccable` skill instructions.
>
> Use `frontend-design` for interaction quality and visual consistency, and `Impeccable` to critique and validate the final implementation.
>
> The current hybrid design combining Editorial Registry Minimalism and Swiss Utilitarian Precision is visually approved. This task is a targeted refinement, **not another redesign**.
>
> The objective is to make FileSure feel like a mature, trustworthy legal and financial SaaS product designed for Indian chartered accountants, lawyers and business owners.
>
> Preserve the current warm ivory canvas, burgundy brand identity, editorial serif heading and wordmark, clean data tables, semantic status colours, responsive cards and subtle hover transitions.
>
> Do not reinterpret the visual identity.
>
> ## 2. Fix the State combobox interaction
>
> The current State combobox requires the user to manually delete "All states" or the previously selected state before typing a new state name. Fix this friction.
>
> Maintain separate state values for:
>
> - The committed State filter.
> - The temporary state-search input.
>
> Required behaviour:
>
> - When no state is selected, display "All states" without treating it as editable search text.
> - Clicking the control opens the complete list of available states.
> - The user can immediately type `ka` to find Karnataka without manually removing existing text.
> - When Karnataka is selected, reopening the combobox and typing `del` immediately finds Delhi.
> - Temporary typing only searches dropdown options; it must not change the company results until a state is committed.
> - Escape, Tab or clicking outside without selecting restores the committed value.
> - The clear icon resets only the State filter.
> - Empty option searches display a helpful "No states found" message.
> - Preserve keyboard navigation, active-option visibility, Enter selection, focus management and accessible combobox/listbox semantics.
>
> Retain "All states" as the first neutral reset option when browsing the complete dropdown. Hide it while the user is actively searching for a specific state.
>
> Do not hardcode state options independently of the dataset.
>
> ## 3. Improve Status dropdown consistency
>
> The closed Status control currently uses semantic colours, but the opened dropdown does not.
>
> Apply the existing status colour tokens consistently across:
>
> - Table rows.
> - Mobile cards.
> - Selected Status control.
> - Opened Status dropdown options.
>
> Use the existing semantic mapping:
>
> - Active — green.
> - Amalgamated — blue.
> - Strike Off — red.
> - Under Liquidation — amber/brown.
> - All statuses — neutral.
>
> Prefer a small square semantic indicator with readable status text, consistent with the existing table treatment.
>
> Keep the dropdown surface predominantly white or warm neutral. Avoid excessively tinted rows, pastel pills or decorative backgrounds.
>
> Retain "All statuses" as the first neutral reset option so users can independently remove the Status filter without losing their query or chosen State.
>
> Style the selected option with a clear selection indicator where supported.
>
> First determine whether the existing native select can achieve the required appearance reliably. If native browser/OS limitations prevent consistent semantic option styling, implement a lightweight, accessible single-select dropdown using existing project patterns and dependencies.
>
> Do not install another UI library.
>
> Status has only four actual options, so do not add an unnecessary search input.
>
> Any custom implementation must support keyboard navigation, Escape, Enter, focus management, screen reader semantics, outside-click dismissal and mobile touch interactions. Never sacrifice accessibility merely to achieve coloured dropdown options.
>
> ## 4. Refine results counts and mobile toolbar
>
> The mobile results toolbar currently appears slightly cramped because result counts wrap beside "CIN format" and "Clear filters".
>
> Simplify the presentation:
>
> - One result: "1 company".
> - Small, single-page result sets: "2 companies", "4 companies", etc.
> - Paginated desktop results: "Showing 1–20 of 600 companies".
> - Paginated mobile results: "1–20 of 600 companies".
>
> Ensure counts are calculated from actual results, including filtering and pagination.
>
> Preserve the distinction between confirmed results and suggested CIN candidates. Never describe uncertain candidates as exact matches.
>
> Make "CIN format" a quiet secondary action with its existing information icon. Reduce unnecessary visual weight while retaining a clear, accessible click/touch target.
>
> Keep "Clear filters" discoverable whenever filters are active.
>
> At narrow widths, use a deliberate wrapping layout or consistent secondary action row rather than squeezing everything into one line.
>
> ## 5. Improve the CIN information popover
>
> Preserve the existing CIN education feature, but refine its visual hierarchy and responsive layout.
>
> Use a meaningful heading such as "What does a CIN mean?"
>
> Show the complete example identifier:
>
> `U63241UP2023PTC100000`
>
> Then present its six existing components:
>
> - U — Listing prefix.
> - 63241 — Industry code.
> - UP — State code.
> - 2023 — Incorporation year.
> - PTC — Company type.
> - 100000 — Registration number.
>
> Use a balanced three-column grid at appropriate desktop widths and a two-column grid at narrow mobile widths.
>
> Avoid the current awkward 3+2+1 arrangement at 320px.
>
> Make the popover fit within the viewport with adequate horizontal gutters. Handle limited vertical space through positioning or internal scrolling when necessary.
>
> Preserve the existing fictional-dataset disclaimer. Do not present the example as an authoritative validation rule for real-world CINs.
>
> Ensure keyboard accessibility, Escape dismissal, appropriate focus restoration and touch usability.
>
> ## 6. Add meaningful CIN difference highlighting
>
> Improve the visual explainability of suggested CIN results without changing the search algorithm.
>
> Example:
>
> - Entered CIN: `U63241UP2023PTC100001`
> - Suggested CIN: `U63241UP2023PTC100000`
>
> Visually highlight the differing final character in the suggested identifier using a restrained, high-contrast amber treatment.
>
> Requirements:
>
> - Only highlight differences when the comparison can be determined reliably, such as a single-character substitution or unambiguous adjacent transposition in equal-length identifiers.
> - Do not use naive positional highlighting for insertions or deletions.
> - When the difference is ambiguous, show the ordinary suggested CIN without extra highlighting.
> - Provide a truthful, accessible explanation of the difference.
> - Apply the treatment only to appropriate suggested CIN results.
> - Never highlight ordinary browse records or exact CIN matches as incorrect.
> - Preserve the full 21-character identifier and existing copy functionality.
> - Copy must return the original candidate CIN exactly, without formatting characters.
> - Never automatically replace the user's query.
> - Keep the existing "No exact CIN found" warning before the suggested results.
>
> The visual distinction must reinforce uncertainty rather than imply that FileSure has verified or corrected an actual company identifier.
>
> Preserve the distinction between amber CIN warnings and the Under Liquidation company status through clear labels, icons and hierarchy.
>
> ## 7. Final typography and table polish
>
> Maintain the existing font families, with clearer separation of their roles:
>
> - Serif: FileSure wordmark and main page heading.
> - Inter: company names, labels, controls, descriptions and incorporation dates.
> - JetBrains Mono: CIN identifiers and paid-up capital values.
>
> Use tabular numerals for dates and financial values where appropriate.
>
> Remove unnecessary monospace styling from ordinary field labels.
>
> Maintain:
>
> - Natural wrapping for long registered and former company names.
> - Full, unclipped CINs.
> - Right-aligned financial values.
> - Consistent field spacing.
> - Readable typography across desktop and mobile.
> - Existing date and Indian currency formatting.
>
> On tablet cards, replace disconnected decorative separator segments with a clean continuous divider if this improves visual consistency.
>
> Preserve the horizontal table-ledger aesthetic without introducing heavy borders or spreadsheet-like visual clutter.
>
> ## 8. Sticky desktop table headers
>
> Make the desktop results table header sticky while users scroll through the current page of results, provided it can be implemented without compromising accessibility or existing interactions.
>
> Requirements:
>
> - Preserve column alignment.
> - Use an opaque background consistent with the existing table header.
> - Prevent underlying row text from bleeding through.
> - Keep the CIN information popover above the relevant table layers.
> - Do not introduce unnecessary nested scrolling containers.
> - Do not obscure keyboard-focused elements.
> - Do not make the mobile search toolbar sticky.
> - Preserve the correct card layout at tablet and mobile breakpoints.
>
> If a reliable implementation requires disproportionate complexity or produces interaction regressions, retain the existing non-sticky header and report why.
>
> ## 9. Micro-interactions and consistency audit
>
> Use Impeccable to perform a final targeted audit.
>
> Check and refine, only where necessary:
>
> - Consistency of focus rings, border radii and control heights.
> - Dropdown opening and closing behaviour.
> - Hover, pressed, selected and disabled states.
> - Copy CIN success and failure feedback.
> - Clear filter and clear search affordances.
> - Visual hierarchy of warnings and informational notices.
> - Consistency between desktop and mobile components.
> - Status colour contrast.
> - Mobile touch targets.
> - Reduced-motion preferences.
>
> Preserve the existing subtle hover smoothness. Do not introduce entrance animations, bouncing effects, layout-shifting interactions or excessive shadows.
>
> Do not make non-interactive company rows appear clickable.
>
> Avoid duplicate notifications or unnecessary explanatory text.
>
> ## 10. Strict scope and regression protection
>
> Do not modify:
>
> - Search algorithm.
> - Normalisation, fuzzy matching or ranking logic.
> - CIN candidate-generation logic.
> - Dataset or generated company records.
> - Filter semantics.
> - Pagination behaviour.
> - Existing project architecture.
> - `Spec.md` or `DESIGN.md`.
> - Existing test expectations merely to make regressions pass.
>
> Preserve all existing functionality, including:
>
> - 600 fictional company records.
> - Current-name and former-name search.
> - Same-name company disambiguation.
> - Exact, partial, incomplete and suggested CIN handling.
> - Current-name ranking priority.
> - State and Status filter intersection.
> - Independent filter resetting.
> - Twenty results per page where applicable.
> - Existing result-limit and query-length rules.
> - `/` keyboard shortcut without interfering with editable controls.
> - Indian currency grouping.
> - The "Fictional dataset" disclosure.
> - No-results, filter-conflict and overlong-query recovery states.
>
> Do not add sorting, export, analytics, accounts, saved searches, dynamic filter counts, backend services or unrelated features.
>
> Do not install new runtime dependencies unless explicitly approved.
>
> Inspect the existing Git status before editing. Preserve unrelated user changes.
>
> If any instruction conflicts with a functional requirement in `Spec.md`, report the conflict rather than silently changing the underlying product behaviour.
>
> The approved hybrid visual direction supersedes obsolete aesthetic instructions in the existing DESIGN document for this refinement only. Do not rewrite the document yet.
>
> ## 11. Verification and acceptance criteria
>
> Run the complete existing test suite and production build.
>
> The previously reported baseline is 94 passing tests. Verify the actual current baseline and retain all existing passing behaviour.
>
> Add targeted regression tests where needed for:
>
> - Immediately typing into the State combobox.
> - Searching for a new state when another state is already selected.
> - Cancelled state selection preserving the committed filter.
> - Independent State and Status resetting.
> - Keyboard dropdown interactions.
> - Accurate result-count formatting.
> - Correct and ambiguous CIN difference handling.
> - Copying the original CIN without visual formatting.
>
> Test the interface at:
>
> - 320px.
> - 375px.
> - 430px.
> - 768px.
> - 1024px.
> - 1440px.
> - 200% browser zoom.
>
> Ensure no unintentional horizontal overflow, clipped identifiers, inaccessible dropdowns or overlapping controls.
>
> Maintain visible keyboard focus, adequate text contrast and at least 44×44px mobile touch targets for interactive controls.
>
> Capture targeted screenshots of:
>
> 1. Default desktop browse state.
> 2. Desktop Status dropdown opened with semantic colours.
> 3. State combobox immediately accepting a search.
> 4. Default 375px mobile state.
> 5. Under Liquidation Status dropdown at a narrow mobile width.
> 6. Same-name company disambiguation on mobile.
> 7. CIN information popover at 320px.
> 8. Suggested CIN with reliable character-difference highlighting.
> 9. Desktop sticky table header while scrolling, if implemented.
>
> Also verify the existing former-name, filter-conflict, incomplete CIN, long company name and overlong-query states without requiring another exhaustive screenshot collection.
>
> Report what was actually tested. Do not claim real-device, screen reader or browser compatibility testing unless performed.
>
> ## 12. Final deliverables and approval gate
>
> Provide:
>
> - A concise summary of implemented refinements.
> - Any design decisions or deviations and their reasons.
> - Files modified.
> - Test and build results.
> - Screenshot paths.
> - Actual skills used.
> - Remaining limitations, if any.
>
> Make the scoped frontend refinements, then stop and wait for my review.
>
> Do not update `Spec.md` or `DESIGN.md`, commit, push, deploy or begin the next development slice until I approve the final result.
>
> The objective is the final polish of the existing FileSure interface, not another round of design experimentation.

### Antigravity · 5:00:01 PM IST · Step 297

> Implemented the targeted polish pass across `StateCombobox.tsx`, new `StatusDropdown.tsx`, `CinInfoPopover.tsx`, `Results.tsx`, `App.tsx`, `index.css`, and `App.test.tsx`. Running `npm test` and `npm run build` now.

### Antigravity · 5:02:03 PM IST · Step 306

> Fixed the `StateCombobox` focus-reopen issue on clear and updated the two test assertions (`act()` flush for `StatusDropdown` keyboard navigation and `.hint` separation on exact CIN count). Re-running `npm test` and `npm run build` now.

### Antigravity · 5:07:32 PM IST · Step 337

> Re-captured the settled popup screenshots (`02`, `03`, `05`, `07`) and tightened mobile `CinInfoPopover` spacing so the entire 2×3 grid and disclaimer fit at `320×640` with zero inner scrollbar. Running final `npm test`, `npm run build`, and `git status` verification now.

### Antigravity · 5:08:53 PM IST · Step 342

> The targeted **final UI/UX refinement & production polish** pass is complete, verified with **96/96 passing tests**, a clean production build, and visually inspected screenshots under [design-review/final/](file:///d:/filesure-company-search/design-review/final/).
>
> - **Live app URL:** `http://127.0.0.1:5180/`
> - **Baseline → final:** `94/94` passing tests → **`96/96` passing tests** (zero regressions).
>
> ---
>
> ### 1. Summary of implemented refinements
>
> 1. **Zero-friction `StateCombobox`** ([StateCombobox.tsx](file:///d:/filesure-company-search/src/components/StateCombobox.tsx)):
>    - Separated committed `value` from temporary `searchTerm`: when opened, the input clears with `placeholder={value || 'All states'}` so users can immediately type `ka` → `Karnataka`, or reopen with `Karnataka` selected and type `del` → `Delhi` without deleting existing text.
>    - Hides `"All states"` while actively searching; shows it first as the neutral reset option when browsing the full list.
>    - Empty search shows `"No states found"` with `Enter` safely doing nothing.
>    - Preserves `Escape`, `Tab`, and outside-click reversion, keyboard `ArrowDown`/`ArrowUp` + `scrollIntoView`, `aria-activedescendant` safety, `/` suppression, and `44px` mobile touch rows.
>    - Added a `skipNextFocusOpenRef` guard so clicking the clear `×` button resets only the State filter and returns focus **without** popping the listbox back open unexpectedly.
>
> 2. **Consistent semantic `StatusDropdown`** ([StatusDropdown.tsx](file:///d:/filesure-company-search/src/components/StatusDropdown.tsx)):
>    - Because native OS `<select>` menus cannot reliably display square semantic markers across platforms, replaced the native `<select>` with a lightweight, dependency-free, accessible single-select listbox (zero search input, only 4 actual statuses).
>    - Closed trigger retains semantic tint/border/text; opened menu stays cleanly white with neutral `All statuses` reset row (hairline divider beneath) + `7×7px` square semantic indicators (`Active`, `Amalgamated`, `Strike Off`, `Under Liquidation`) and a `Check` mark on the selected option.
>    - Full keyboard navigation (`ArrowDown`/`ArrowUp`/`Home`/`End`/`Enter`/`Space`/`Escape`/`Tab`), outside-click dismissal without stealing focus, `44px` mobile option height, and distinct `#161D26` `2px` focus ring.
>
> 3. **Result counts & mobile toolbar** ([App.tsx](file:///d:/filesure-company-search/src/App.tsx)):
>    - Single result: `1 company` · single-page sets: `2 companies`, `4 companies` · paginated desktop/tablet: `Showing 1–20 of 600 companies` · paginated mobile (`<640px`): `1–20 of 600 companies`.
>    - Made `CIN format` a quiet borderless secondary icon+label button (`44px` mobile hit area) and grouped `CIN format` + `Clear filters` cleanly inside `.summary-actions` with a deliberate two-row wrap below `380px`.
>
> 4. **Refined `CinInfoPopover`** ([CinInfoPopover.tsx](file:///d:/filesure-company-search/src/components/CinInfoPopover.tsx)):
>    - Heading updated to **`What does a CIN mean?`**, full example **`U63241UP2023PTC100000`** shown above the six components in a balanced **3-column grid** (`≥400px`) and **2-column grid** (`<400px`, eliminating the awkward `3+2+1` layout at `320px`).
>    - Added safe `max-height` viewport clamping and tightened mobile spacing so the entire popover and fictional-dataset disclaimer fit cleanly at `320×640` with **zero clipping and zero inner scrollbar** (`scrollH: 300, clientH: 300, left: 12, right: 308`).
>
> 5. **Reliable CIN difference highlighting** ([Results.tsx](file:///d:/filesure-company-search/src/Results.tsx)):
>    - Added pure `describeCinDiff(rawQuery, candidate)`: highlights **only** equal-length 21-char single-character substitutions or unambiguous adjacent transpositions on `MatchCategory.SuggestedCin` in high-contrast amber (`#5C2A04` on `#FDE68A`).
>    - Shows a truthful explanation (e.g. `Differs from entered input at position 21 (1 vs 0) — verify before using.`).
>    - Returns `null` (no highlight) for insertions, deletions, incomplete 20-char CINs, multi-diffs, exact CINs, and browse rows. Live clipboard copy verified to return exact raw **`U63241UP2023PTC100000`**.
>
> 6. **Typography roles, continuous tablet divider & sticky desktop header** ([index.css](file:///d:/filesure-company-search/src/index.css)):
>    - Serif (`Georgia`/`Cambria`): FileSure wordmark and `Company search` heading only.
>    - `Inter Variable`: company names, labels, controls, descriptions, keycap `/`, page meta, and **incorporation dates** (`tabular-nums`).
>    - `JetBrains Mono`: **CINs** and **paid-up capital** only (plus the CIN popover example).
>    - Tablet cards (`640–959px`): replaced disconnected 3-segment dividers with **one continuous horizontal rule** edge-to-edge.
>    - Sticky desktop table header (`≥960px`): removed `overflow: hidden` from `.table-surface`, set `position: sticky; top: 0; z-index: 10` with opaque `#FAF9F6` fill + `inset 0 -1px 0` bottom rule and `html { scroll-padding-top: 48px }`. Mobile search toolbar stays **non-sticky**.
>
> ---
>
> ### 2. Design decisions & small assertion update
>
> - **Custom `StatusDropdown` instead of native `<select>`:** Chosen explicitly because OS-rendered `<option>` popups ignore custom square colored markers on Windows/macOS/iOS. Built with zero added dependencies and full ARIA/keyboard support.
> - **Updated assertion in [App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx):** Updated `'Showing 1 company'` → `'1 company'` solely to match the explicitly requested single-result wording in §4, and updated UI-driver helpers (`selectFilter` / `T59`) to interact with `StatusDropdown`. All underlying behavioural assertions remain unchanged.
> - **Pre-existing uncommitted changes preserved:** `package.json`, `package-lock.json`, `Design.md`, `design-preview/`, and earlier `design-review/` folders were left untouched.
>
> ---
>
> ### 3. Files modified / created in this pass
>
> - Modified: [src/components/StateCombobox.tsx](file:///d:/filesure-company-search/src/components/StateCombobox.tsx), [src/components/CinInfoPopover.tsx](file:///d:/filesure-company-search/src/components/CinInfoPopover.tsx), [src/Results.tsx](file:///d:/filesure-company-search/src/Results.tsx), [src/App.tsx](file:///d:/filesure-company-search/src/App.tsx), [src/index.css](file:///d:/filesure-company-search/src/index.css), [src/App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx)
> - Created: [src/components/StatusDropdown.tsx](file:///d:/filesure-company-search/src/components/StatusDropdown.tsx)
> - Screenshots: `design-review/final/` (10 PNGs)
> - Untouched: `Spec.md`, `Design.md`, `companies.csv`, `src/data/`, `src/search/`, `design-preview/`, `package.json`, `package-lock.json`
>
> ---
>
> ### 4. Test, build & browser verification results
>
> - **`npm test`:** **3 test files passed, 96/96 tests passed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 33, `App.test.tsx`: 46).
> - **`npm run build`:** **Passed** (`tsc --noEmit && vite build`, `index-COXJZgoC.css` 27.19 kB, `index-uU9qNVma.js` 379.30 kB).
> - **Playwright checks:**
>   - Console / page errors: **`0`**
>   - Horizontal overflow: **`false`** at `320×640`, `375×812`, `430×932`, `768×1024`, `1024×768`, `1440×900`, and `720×450` (200% zoom equivalent).
>   - Verified live: `StateCombobox` typing `ka` → `["Karnataka"]`, reopening → typing `del` → `["Delhi"]`; `Manthan` mobile fits **2 full cards**; sticky header pinned at **`top: 0`** when scrolled; raw clipboard copy returned **`U63241UP2023PTC100000`**; `Aarohan Foods Pvt Ltd` count **`4 companies`**; exact-CIN filter conflict (`Karnataka + Active`); incomplete CIN (`U63241UP2023PTC10000`) shows **no diff highlight**; `Orchidale` (`320px`) wraps with zero overflow; `500`-char query preserved (`len === 500`, zero overflow).
>
> ---
>
> ### 5. Screenshots (`design-review/final/`)
>
> 1. [01-desktop-default.png](file:///d:/filesure-company-search/design-review/final/01-desktop-default.png) — Default desktop browse
> 2. [02-desktop-status-open.png](file:///d:/filesure-company-search/design-review/final/02-desktop-status-open.png) — Desktop Status dropdown open with square semantic indicators
> 3. [03-state-combobox-immediate.png](file:///d:/filesure-company-search/design-review/final/03-state-combobox-immediate.png) — State combobox immediately accepting `ka`
> 4. [04-mobile-375-default.png](file:///d:/filesure-company-search/design-review/final/04-mobile-375-default.png) — Default `375×812` mobile (`1–20 of 600 companies` + quiet `CIN format`)
> 5. [05-mobile-status-under-liq.png](file:///d:/filesure-company-search/design-review/final/05-mobile-status-under-liq.png) — `Under Liquidation` Status dropdown at `320×640`
> 6. [06-mobile-same-name-manthan.png](file:///d:/filesure-company-search/design-review/final/06-mobile-same-name-manthan.png) — Same-name disambiguation on `375×812` mobile
> 7. [07-cin-popover-320.png](file:///d:/filesure-company-search/design-review/final/07-cin-popover-320.png) — `What does a CIN mean?` popover at `320×640` (balanced 2×3 grid, zero inner scroll)
> 8. [08-suggested-cin-diff.png](file:///d:/filesure-company-search/design-review/final/08-suggested-cin-diff.png) — Suggested CIN with amber diff highlight on position 21
> 9. [09-desktop-sticky-header.png](file:///d:/filesure-company-search/design-review/final/09-desktop-sticky-header.png) — Desktop sticky table header while scrolled
> 10. [10-tablet-768-divider.png](file:///d:/filesure-company-search/design-review/final/10-tablet-768-divider.png) — Continuous tablet card divider at `768×1024`
>
> ---
>
> ### 6. Skills used
>
> - **`frontend-design`:** Kept visual hierarchy, typography role separation, and calm archival restraint cohesive without reinterpreting the identity.
> - **`impeccable`:** Audited rendered states; caught the mid-animation capture timing and mobile `CinInfoPopover` vertical padding, tightening both so `320×640` fits without an inner scrollbar.
> - **`unslop`:** Enforced quiet chrome, neutral white dropdown surfaces, square markers over pastel pills, and zero unnecessary motion or decorative wrappers.
>
> ---
>
> ### 7. Remaining limitations
>
> - Real-device iOS Safari / Android Chrome virtual keyboard behavior, live NVDA/VoiceOver screen-reader testing, and cross-browser testing (Firefox/Safari) were **not** performed in this automated Chromium pass.
> - No lint script is configured in `package.json`.
>
> Stopping here for your review before updating `Spec.md` / `Design.md`, committing, or proceeding to Slice 6.

---

## 5. State combobox bug fix

*Original export steps 343–375*

### You · 5:23:46 PM IST · Step 343

> /unslop /impeccable /frontend-design 
> # FileSure — Final Micro-Polish and State Combobox Bug Fix
>
> Read the existing `Spec.md`, `Design.md`, frontend implementation, tests and installed frontend-design and Impeccable skills.
>
> The existing hybrid visual design is approved. Do not redesign the application.
>
> ## 1. Fix the confirmed StateCombobox deletion bug
>
> Manual browser testing exposed a bug where deleting the selected state or clearing the temporary search text causes the previously selected state to reappear.
>
> Investigate the interaction between committed `value`, temporary `searchTerm`, placeholder rendering and focus/blur handlers.
>
> Requirements:
>
> - Opening the dropdown must not clear an existing selection.
> - Typing must immediately allow searching for another state.
> - Backspace, Delete, selection replacement and partial text editing must work naturally without restoring the previously selected text during editing.
> - Deliberately deleting the entire State input must clear the committed State filter.
> - An empty draft must not resurrect the previously selected state through placeholder rendering, blur handlers or effects.
> - An empty active search displays a suitable state-search placeholder and the complete available options.
> - After dismissal of an explicitly cleared selection, display "All states".
> - Cancelled non-empty edits may restore the committed selection, but an explicitly cleared filter must not be resurrected.
> - Never automatically select an option merely because only one suggestion exists.
> - Preserve the company query, Status filter, keyboard accessibility and existing pagination reset rules.
> - Add regression tests for the exact deletion bug.
>
> ## 2. Unify the visual surfaces
>
> Replace the visually disconnected pure-white brand header with the existing warm page canvas colour or a closely related warm neutral.
>
> Suggested surface hierarchy:
>
> - Brand header: #F6F5F1
> - Search workspace: #EFECE5
> - Page canvas: #F6F5F1
> - Results surfaces: #FFFFFF
> - Table header: approximately #F5F3EF
> - Burgundy accent: preserve #6E1F2A
>
> Reuse existing design tokens and avoid introducing redundant colours.
>
> Preserve the FileSure wordmark, icon and fictional-dataset disclosure.
>
> ## 3. Improve search workspace hierarchy
>
> Give the primary company search field slightly greater visual prominence than secondary filters through restrained border, spacing and focus treatment.
>
> Refine heading weight, alignment, vertical rhythm and control spacing.
>
> Maintain strong accessible focus indicators and semantic selected-state treatments.
>
> Do not add new controls or unnecessary copy.
>
> ## 4. Refine desktop table density
>
> Reduce unnecessary desktop row padding to achieve approximately 64–68px typical rows where the content permits.
>
> Do not enforce a fixed row height.
>
> Preserve readable text, full CINs, accessible copy controls, long-name wrapping and former-name explanations.
>
> Slightly strengthen the table-header surface distinction and ensure the sticky header remains aligned and opaque.
>
> Audit border consistency and remove accidental or inconsistent divider treatments.
>
> ## 5. Refine mobile toolbar
>
> Allow the concise result count and CIN format control to share one row wherever both fit naturally.
>
> Use a responsive wrapping layout rather than unnecessarily forcing two rows below 380px.
>
> When Clear filters is present or space is insufficient, wrap gracefully.
>
> Reduce unnecessary gaps before the first company card while preserving 44px touch targets.
>
> Verify that the CIN popover fits within the actual available viewport, including scrollbar space.
>
> ## 6. Final visual consistency audit
>
> Use Impeccable and frontend-design to evaluate:
>
> - Visual hierarchy.
> - Surface cohesion.
> - Typography hierarchy.
> - Spacing rhythm.
> - Border consistency.
> - Interaction consistency.
> - Mobile information density.
> - Accessibility.
>
> Make only necessary micro-adjustments.
>
> Preserve the existing colour identity, layout architecture, semantic statuses, CIN difference highlighting, same-name guidance and subtle hover transitions.
>
> No gradients, excessive shadows, new animations, decorative elements, dependencies or additional features.
>
> ## 7. Regression protection and verification
>
> Do not modify search logic, ranking, datasets, filter semantics or CIN candidate generation.
>
> Preserve existing passing tests and add targeted deletion regression tests.
>
> Run the full test suite and production build.
>
> Manually verify the State interaction using real keyboard events in a browser:
>
> 1. Select Delhi.
> 2. Reopen the State input.
> 3. Edit individual characters.
> 4. Delete the complete text using Backspace.
> 5. Confirm the committed State filter is cleared.
> 6. Confirm Delhi does not reappear after blur.
> 7. Type K and select Karnataka.
> 8. Repeat using Ctrl+A and Delete.
> 9. Confirm other filters and company query remain unchanged.
>
> Verify desktop, 375px mobile and 320px narrow-mobile layouts, dropdown accessibility and absence of horizontal overflow.
>
> Capture only the updated desktop, mobile and State deletion states.
>
> Report files changed, actual tests performed, build results and remaining limitations.
>
> Do not change Spec.md or Design.md, commit, push or deploy before approval.
>
> This is the final micro-polish pass. Prioritise correctness and restraint over further visual experimentation.

### Antigravity · 5:26:19 PM IST · Step 361

> Fixed the `StateCombobox` deletion bug (seeding `draft` with the committed state on open instead of clearing to a resurrecting placeholder, clearing `value` immediately when deleted to `""`, and keeping a neutral `"Search state"` placeholder), added deletion regression tests, and applied the surface cohesion, desktop row density, and mobile toolbar micro-polish. Running `npm test` and `npm run build` now.

### Antigravity · 5:29:15 PM IST · Step 375

> The final micro-polish and **`StateCombobox` deletion bug fix** are complete, verified with **97/97 passing tests**, a clean production build, real keyboard-event browser verification, and 4 updated screenshots under [design-review/micro-polish/](file:///d:/filesure-company-search/design-review/micro-polish/).
>
> - **Live app URL:** `http://127.0.0.1:5181/`
> - **Baseline → final:** `96/96` passing tests → **`97/97` passing tests** (zero regressions).
>
> ---
>
> ### 1. Root cause & fix — `StateCombobox` deletion bug
>
> **Root cause:** Previously, opening `StateCombobox` wiped `searchTerm` to `""` while rendering `placeholder={committedLabel}` (`"Delhi"`). Users could not edit or backspace `"Delhi"` naturally, deleting to `""` never called `onChange('')`, and blurring/closing restored the committed `"Delhi"` value.
>
> **Fix in [StateCombobox.tsx](file:///d:/filesure-company-search/src/components/StateCombobox.tsx):**
> - Opening with a selected state seeds `draft` with `value` (keeping the selection intact and editable) while still displaying all 11 options (`All states` + 10 states) until the user edits.
> - Natural `Backspace`, `Delete`, caret editing, substring replacement, and `Ctrl+A` + `Delete` work without restoring old text.
> - Deleting the input down to `""` **immediately calls `onChange('')`**, switches the placeholder to neutral **`"Search state"`** (never the old state), clears `.combobox-selected`, and shows all 11 options.
> - Non-empty uncommitted edits still revert cleanly on `Escape`, `Tab`, `blur`, or outside click; an already-cleared filter stays cleared (`"All states"`).
> - Typing `K` or `ka` filters options **without** auto-selecting even when only one suggestion matches.
> - Unrelated company query and `Status` filter remain untouched.
>
> ---
>
> ### 2. Surface cohesion, hierarchy, density & mobile polish
>
> - **Unified surfaces ([index.css](file:///d:/filesure-company-search/src/index.css)):**
>   - Brand header: `#F6F5F1` (unified with page canvas)
>   - Search workspace: `#EFECE5`
>   - Results surfaces: `#FFFFFF`
>   - Sticky table header: `#F5F3EF` with crisp opaque `#3D4550` text and `inset 0 -1px 0` rule
>   - Burgundy accent: preserved `#6E1F2A`
> - **Search prominence & typography:** Slightly stronger search field edge (`#4F4A42`) + subtle `1px` elevation, `h1` weight refined to `500` (`-0.022em` tracking), vertical rhythm tightened (`16px 0 18px`).
> - **Desktop table density:** Row padding trimmed to `8px 16px` (header `9px 16px`) with zero fixed row height — typical rows measure **`66–67px`**, fitting **8 complete rows** above the fold at `1440×900`.
> - **Mobile toolbar (`375px` & `320px`):** Removed the forced two-row rule below `380px`; **`1–20 of 600 companies`** and quiet **`CIN format`** now share **one clean row even at `320px`**, wrapping gracefully when `Clear filters` appears. `44px` touch targets preserved.
> - **Popover scrollbar safety ([CinInfoPopover.tsx](file:///d:/filesure-company-search/src/components/CinInfoPopover.tsx)):** Clamped width against `document.documentElement.clientWidth` (excludes scrollbar). Verified at `320×640`: `left: 12`, `right: 293`, `clientWidth: 305`, `fitsInsideClient: true`.
>
> ---
>
> ### 3. Files changed in this pass
>
> - [src/components/StateCombobox.tsx](file:///d:/filesure-company-search/src/components/StateCombobox.tsx)
> - [src/components/CinInfoPopover.tsx](file:///d:/filesure-company-search/src/components/CinInfoPopover.tsx)
> - [src/index.css](file:///d:/filesure-company-search/src/index.css)
> - [src/App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx) *(updated opening expectation + added deletion & no-auto-select regression test)*
> - Screenshots: `design-review/micro-polish/` (4 PNGs)
> - **Untouched:** `Spec.md`, `Design.md`, `companies.csv`, `src/data/`, `src/search/`, `src/App.tsx`, `src/Results.tsx`, `src/components/StatusDropdown.tsx`, `design-preview/`, `package.json`, `package-lock.json`.
>
> ---
>
> ### 4. Actual tests performed & build results
>
> - **`npm test`:** **3 test files passed, 97/97 tests passed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 33, `App.test.tsx`: 47).
> - **`npm run build`:** **Passed** (`tsc --noEmit && vite build`, `index-DOASzkuO.css` 27.53 kB, `index-Ceb53NJs.js` 379.59 kB).
> - **9-step real keyboard-event verification in Chromium (`127.0.0.1:5181`):**
>   1. Selected `Delhi` with query `"India"` + `Active` (`15 companies`).
>   2. Reopened input → kept `"Delhi"` editable + all `11` options.
>   3. Pressed `End` + `Backspace` → `"Delh"` (selection remained committed).
>   4. Pressed `Backspace` ×4 → `""`, placeholder **`"Search state"`**, cleared `.combobox-selected`, results restored to `Showing 1–20 of 124 companies`.
>   5. Confirmed committed State filter cleared immediately.
>   6. Clicked `h1` (blur) → displayed **`"All states"`**; `Delhi` did **not** reappear.
>   7. Typed `K` → options `["Karnataka", "Kerala"]`, **not** auto-selected; selected `Karnataka`.
>   8. Reopened, pressed `Control+a` + `Delete` → `""`, restored `Showing 1–20 of 124 companies`, blurred → **`"All states"`**.
>   9. Confirmed query stayed `"India"` and status stayed `"Active"`.
> - **Console check:** Zero app errors (`1` stale WebSocket reconnect message to the stopped previous port `5180` was logged by the reused browser tab).
> - **Viewport checks:** `1440×900`, `375×812`, `320×640` all have `overflow: false`.
>
> ---
>
> ### 5. Screenshots (`design-review/micro-polish/`)
>
> - [desktop-default.png](file:///d:/filesure-company-search/design-review/micro-polish/desktop-default.png) — Unified `#F6F5F1` / `#EFECE5` / `#F5F3EF` surfaces, `66–67px` rows (**8 full rows** above fold)
> - [state-deleted-open.png](file:///d:/filesure-company-search/design-review/micro-polish/state-deleted-open.png) — Deleted `Delhi` → neutral `"Search state"` placeholder, full 11-option list, `"India"` + `"Active"` untouched
> - [mobile-375.png](file:///d:/filesure-company-search/design-review/micro-polish/mobile-375.png) — `1–20 of 600 companies` + `CIN format` on one row, 3 full cards visible
> - [mobile-320.png](file:///d:/filesure-company-search/design-review/micro-polish/mobile-320.png) — `1–20 of 600 companies` + `CIN format` on one row at `320px`, zero overflow
>
> ---
>
> ### 6. Remaining limitations
>
> - Real-device iOS Safari / Android Chrome virtual keyboard testing, live screen-reader testing (NVDA/VoiceOver), and Firefox/Safari cross-browser checks were **not** performed in this automated Chromium pass.
> - No lint script is configured in `package.json`.
>
> Stopping here for your review. `Spec.md` and `Design.md` remain unchanged, and nothing has been committed, pushed, or deployed.

---

## 6. Slice 6 - engineering audit

*Original export steps 376–435*

### You · 5:56:19 PM IST · Step 376

> /impeccable /frontend-design /ponytail 
> FileSure — Slice 6: Final Engineering Audit, Quality Assurance and Production Readiness
> 1. Context and objective
> Read the complete existing Spec.md, final Design.md, original assignment instructions, frontend implementation, search implementation, dataset preparation scripts, package configuration and existing tests.
> Slices 1–5 are completed.
> The final Slice 5 visual design is approved and frozen. The previously reported baseline is 97 passing tests and a successful TypeScript/Vite production build.
> Your responsibility is to complete Slice 6 according to the functional specification and prepare FileSure for professional evaluation and public deployment.
> Act as a critical senior software engineer. Independently investigate defects, incorrect assumptions, missing tests and unnecessary complexity rather than merely confirming previous AI-generated implementation reports.
> Do not redesign the application.
> 2. Establish the baseline
> Before making changes:
> - Inspect Git status, recent commits and existing uncommitted changes.
> - Identify the actual repository structure and available package scripts.
> - Run the current complete test suite.
> - Run TypeScript checks and the production build.
> - Confirm the actual baseline test count.
> - Review existing acceptance criteria T01–T68 in Spec.md.
> - Identify any discrepancies between documentation and implementation.
> Preserve unrelated user changes. Do not overwrite, discard or silently revert existing work.
> 3. Comprehensive dataset and functional regression audit
> Verify all 600 supplied fictional company records.
> Confirm:
> - 600 unique CINs.
> - Original registered names and former names preserved.
> - Original CSV retained.
> - Generated dataset is reproducible.
> - No distinct records lost through deduplication.
> - Valid field formatting.
> - All records reachable through pagination.
> - Accurate state and status options derived from the dataset.
> - Correct Indian currency grouping.
> - Date formatting does not introduce timezone-related day changes.
> Audit all supported search behaviours:
> - Exact CIN matching.
> - Case and whitespace normalisation.
> - Partial CIN searches.
> - Incomplete CIN handling.
> - Conservative approximate CIN suggestions.
> - Exact current company names.
> - Normalised current company names.
> - Exact and normalised former names.
> - Prefix matching.
> - Multi-word matching.
> - Legal abbreviation handling.
> - Punctuation and parentheses.
> - Missing characters, substitutions and adjacent transpositions.
> - Fuzzy former-name searches.
> - Distinct companies sharing an identical registered name.
> - Deterministic ranking.
> - CIN-based result deduplication.
> Check the approved ranking hierarchy against Spec.md.
> Normalised exact current-name matches must outrank exact former-name matches. Exact former-name matches must outrank partial current-name matches.
> Do not change ranking rules merely because another ranking seems subjectively preferable.
> Add focused regression tests for genuinely discovered defects and untested important behaviours. Do not add redundant tests simply to increase the test count.
> 4. Adversarial and edge-case testing
> Test realistic and misleading inputs, including:
> - Empty input and whitespace.
> - Punctuation-only queries.
> - One-character and very short queries.
> - Repeated spaces.
> - Mixed letter case.
> - Pasted CINs containing whitespace.
> - Company names with parentheses.
> - Legal suffix variations.
> - Digits embedded in misspelled company names.
> - Unknown names and random alphanumeric strings.
> - Ambiguous near-complete CINs.
> - Inputs exceeding 150 characters, including pasted 500-character strings.
> - Unicode punctuation and unexpected characters where relevant.
> Specifically validate that:
> - A one-character query such as M does not incorrectly match every occurrence of a legal suffix.
> - Digits inside misspelled company names do not automatically force inappropriate CIN-only handling.
> - Unknown queries do not produce unrelated fuzzy results.
> - Suggested CINs are never represented as confirmed exact matches.
> - The original query is never silently truncated or corrected.
> - Different companies sharing identical names remain distinct.
> Use actual dataset-backed positive and negative fixtures.
> Verify every applicable acceptance criterion in Spec.md, distinguishing automated verification from manual verification and untested cases.
> 5. Filters, pagination and interaction audit
> Verify:
> - State and Status filters independently.
> - State and Status intersection using AND.
> - Filtering without a company query.
> - Clearing one filter without clearing the other.
> - Clear filters preserving the query.
> - Clear search preserving filters.
> - Correct filtered counts.
> - First-page reset after committed query/filter changes.
> - Pagination boundaries and disabled controls.
> - No empty invalid page after results change.
> - Exact CIN filter-conflict recovery.
> Pay particular attention to the recently fixed StateCombobox.
> Manually verify with real browser keyboard events:
> 1. Select Delhi.
> 2. Reopen the input.
> 3. Immediately replace Delhi with a Karnataka search.
> 4. Edit individual characters using caret movement and Backspace.
> 5. Delete the entire value.
> 6. Confirm the filter clears immediately.
> 7. Confirm Delhi does not reappear after dismissal.
> 8. Repeat using select-all and Delete.
> 9. Confirm temporary partial typing does not commit a filter.
> 10. Confirm other filters and the company query remain intact.
> Verify keyboard navigation and dismissal for the custom Status dropdown. Ensure option selection and focus restoration work correctly.
> Preserve all approved interactions unless an actual defect is demonstrated.
> 6. Search explainability and identity safety
> Verify the following approved examples using real dataset records:
> - Manthan Logistics Private Limited + Telangana + Active.
> - Aarohan Foods Pvt Ltd.
> - U63241UP2023PTC100000.
> - U63241UP2023PTC100001.
> - U63241UP2023PTC10000.
> - Orchidale Electricals (India) Private Limited.
> - xyzabc123.
> Verify:
> - Same-name group counts use the complete filtered result set before pagination.
> - Group eligibility uses exact original registered-name strings and approved current-name match categories.
> - Full CINs and incorporation dates visibly distinguish otherwise similar companies.
> - Former-name explanations are attached to the correct records.
> - Approximate CIN warning precedes suggested candidates.
> - CIN difference highlighting is reliable and restricted to appropriate suggested candidates.
> - Ambiguous or incomplete CIN differences are not misleadingly highlighted.
> - Copying a CIN returns the exact original identifier.
> - Clipboard failure does not produce a false success confirmation.
> Never auto-correct, auto-select or silently replace a queried company number.
> 7. Code quality and maintainability
> Inspect the actual implementation for:
> - Unnecessary complexity.
> - Duplicate business logic.
> - Unsafe TypeScript assertions.
> - Incorrect effect dependencies.
> - Stale React state or closure problems.
> - Event-listener and timer cleanup.
> - React list-key correctness.
> - Unnecessary repeated computations.
> - Improper mutation of dataset or result arrays.
> - Fragile state synchronisation.
> - Unreachable or obsolete code.
> - Accidental debugging output.
> - Unnecessary dependencies and unused imports.
> Prioritise correctness and readability. The developer must be able to understand and modify the application during a live interview.
> Run linting if the repository already provides it.
> If no lint script is configured, inspect the current tooling. Where practical, establish a minimal appropriate lint check using existing tooling or a justified development-only configuration. Do not add a large linting ecosystem or runtime dependencies.
> Report any necessary dependency changes explicitly.
> Do not perform broad architectural rewrites or speculative refactoring. Fix verified defects and meaningful maintainability problems only.
> 8. Performance verification
> Measure actual performance using the production build, not merely the Vite development server.
> Inspect:
> - Production JavaScript and CSS bundle sizes, including compressed sizes where available.
> - Font and asset loading.
> - Initial rendering.
> - Search responsiveness during ordinary typing.
> - Broad-query performance.
> - Fuzzy and CIN-suggestion performance.
> - Filter changes.
> - Pagination rendering.
> - Long-input early rejection.
> - Potential unnecessary repeated search-index or normalisation work.
> Use browser performance tools, reproducible timing measurements and Lighthouse if available.
> Record the tested environment and methodology. Distinguish actual measurements from estimates.
> Do not invent Lighthouse scores, Core Web Vitals or search latency results.
> Optimise only demonstrated bottlenecks. Avoid introducing workers, virtualisation, additional search libraries, caching infrastructure or backend services without compelling evidence.
> The application has only 600 records, so simplicity remains a major engineering advantage.
> 9. Accessibility and browser compatibility
> Audit the existing design against the final Design.md and applicable accessibility requirements.
> Check:
> - Keyboard-only navigation.
> - Visible keyboard focus.
> - Logical tab order.
> - Accessible input labels.
> - State combobox and Status listbox semantics.
> - Selected and active-option announcements.
> - Search result announcements.
> - Semantic desktop table.
> - Mobile card reading order.
> - Accessible icon-only controls.
> - Colour contrast.
> - Status text in addition to colour.
> - CIN copy feedback.
> - Popover dismissal and focus restoration.
> - Reduced-motion behaviour.
> - Actual touch-target dimensions.
> - Sticky table header focus visibility.
> - The slash keyboard shortcut without interference in editable controls.
> Verify layouts at:
> - 320 × 640.
> - 375 × 812.
> - 430 × 932.
> - 768 × 1024.
> - 1024 × 768.
> - 1440 × 900.
> - Actual browser zoom at 200%, where tooling supports it.
> Test Chromium, Firefox and WebKit/Safari where available.
> Use automated accessibility tools where practical, but do not treat automated results as complete accessibility certification.
> Real-device testing and actual screen-reader testing must be reported as unverified if unavailable.
> Fix genuine accessibility defects without reopening the visual design exploration.
> 10. Optional custom 404 page
> Add a lightweight, visually consistent not-found experience if it can be integrated cleanly with the chosen static deployment architecture.
> Use the final approved brand design:
> - Existing FileSure icon and wordmark.
> - Warm neutral background.
> - Burgundy accent.
> - Existing typography.
> - Clear heading: Page not found.
> - A short explanation.
> - Accessible Back to company search link.
> - Fictional dataset disclosure where appropriate.
> - Responsive layout and keyboard accessibility.
> Requirements:
> - Do not confuse an unknown website path with a valid company search returning no matches.
> - Preserve the existing homepage and normal search behaviour.
> - Do not install React Router or another dependency solely for this feature.
> - Prefer a lightweight static-host-compatible solution.
> - Verify genuine HTTP 404 behaviour where the hosting platform supports it.
> - Ensure valid application and asset URLs continue working.
> - Test direct navigation to a nonexistent URL and recovery to the homepage.
> If the hosting configuration makes a genuine 404 unnecessarily complicated, document the limitation and omit this optional feature rather than risking the existing application.
> Do not introduce fake client-side 404 handling that silently returns a successful homepage response while claiming otherwise.
> 11. Security, dependencies and production hygiene
> Review:
> - Runtime and development dependencies.
> - Production dependency audit results, if available.
> - Accidentally committed secrets or credentials.
> - Hardcoded private URLs or local paths.
> - External network requests.
> - Unsafe HTML rendering.
> - Console errors and warnings.
> - Production asset paths.
> - Font licensing or attribution requirements where applicable.
> - Git ignore configuration.
> - Reproducible installation and build process.
> Do not run destructive or forceful dependency-upgrade commands merely to clear an audit warning.
> Investigate actual vulnerability relevance and report any unresolved findings.
> Ensure experimental design previews, unnecessary screenshots, temporary files, caches and development-only utilities do not enter the production application bundle.
> Preserve legitimate design documentation and AI interaction evidence required for assignment submission.
> 12. Final README
> Create or refine a professional README suitable for a take-home engineering assignment.
> Include:
> - Project overview and objective.
> - Fictional-dataset disclosure.
> - Live application URL when actually available.
> - Main search capabilities.
> - Technology stack.
> - Local setup instructions.
> - Actual package scripts.
> - Testing and production build instructions.
> - Concise project structure.
> - Dataset preparation and validation.
> - Search algorithm and ranking explanation.
> - Why a custom deterministic search implementation was chosen for 600 records.
> - Duplicate-company identity handling.
> - Former-name ranking rationale.
> - Exact versus suggested CIN handling.
> - Fuzzy matching approach and limitations.
> - Filtering and pagination.
> - Responsive design decisions.
> - Accessibility features.
> - Measured performance results, when available.
> - Trade-offs and known limitations.
> - Deployment instructions.
> Use technical details verified against the actual implementation.
> Do not invent features, implementation guarantees, benchmark results, external integrations or completed tests.
> Keep the README concise and useful rather than duplicating the complete Spec.md and Design.md.
> 13. Assignment submission evidence
> Re-read the original FileSure assignment requirements.
> Prepare a submission checklist covering:
> - Public application URL.
> - Public GitHub repository.
> - Complete source code.
> - Required documentation.
> - Complete, unedited AI conversations and share links.
> - Relevant editor-agent conversation exports.
> - Walkthrough video requirements.
> - Genuine AI mistake and correction evidence.
> - Any other explicitly requested submission artifacts.
> Preserve genuine examples from the development history, including the one-character search issue, mixed-digit company-name routing issue and State combobox deletion bug where supported by actual evidence.
> Do not fabricate conversations, mistakes, logs or test history.
> Do not automatically publish private conversations or credentials. Prepare the required exports and identify any sensitive information requiring user review before public submission.
> Prepare a concise walkthrough outline for a video no longer than ten minutes, covering the working product, search implementation, meaningful design decisions, test evidence and a genuine AI mistake that was identified and corrected.
> The developer will record the video personally.
> 14. Deployment readiness
> Inspect existing deployment configuration and recommend the simplest compatible static hosting approach, preferably Vercel if appropriate.
> Confirm that:
> - Reproducible installation succeeds.
> - Production build succeeds.
> - Correct output directory is generated.
> - No backend or environment variables are unnecessarily required.
> - The application works without authentication.
> - Assets and fonts load correctly.
> - Direct URL navigation behaves correctly.
> - The optional 404 page works if implemented.
> - Production console contains no unexplained errors.
> Prepare the necessary deployment configuration only if actually required.
> Do not add unnecessary serverless functions or infrastructure.
> If account authentication, repository visibility changes or permission to publish is required, explain the exact step and pause for user approval.
> After deployment, verify the actual public URL independently, including representative company queries and mobile layout. Report the real public URL only after successful verification.
> 15. Final deliverables and approval gate
> Implement justified corrections identified during the audit, add appropriate regression tests and complete the documentation.
> Return a structured final report containing:
> 1. Baseline findings.
> 2. Actual defects discovered.
> 3. Root causes and corrections.
> 4. Files changed.
> 5. Test count before and after.
> 6. Acceptance-criteria verification matrix.
> 7. Type checking, lint and build results.
> 8. Performance measurements and methodology.
> 9. Accessibility and browser verification.
> 10. Dependency/security findings.
> 11. Custom 404 implementation or justified omission.
> 12. README completion.
> 13. Deployment readiness and remaining steps.
> 14. Submission checklist.
> 15. Remaining limitations.
> 16. Recommended Git commit message.
> If no defect is found in an area, say so and provide the verification evidence. Do not create artificial changes merely to demonstrate effort.
> Preserve the approved visual design, original dataset and core product scope.
> Do not mark unperformed checks as passed.
> Before committing, pushing or publicly deploying, stop and provide the final report for independent review and developer approval.
> The goal is a reliable, maintainable, explainable and submission-ready FileSure application, not additional feature expansion.

### Antigravity · 6:00:11 PM IST · Step 413

> Added `role="status" aria-live="polite"` to the same-name disambiguation guidance notice, created static `public/404.html`, and added focused adversarial edge-case tests (`unicode`, `NBSP`, `emoji`, digits in names, `150`/`151`-char boundaries, and live-region attributes). Running `npm test`, `npm run build`, and inspecting `dist/` now.

### Antigravity · 6:01:17 PM IST · Step 418

> Caught and fixed a genuine flaky timeout in `T07` (30-page jsdom browse previously hit `4979ms` against the `5000ms` default and timed out at `5742ms` under load — added an explicit `15000ms` timeout without changing any assertion). Re-running `npm test`, `npm run build`, and inspecting `dist/`.

### Antigravity · 6:04:31 PM IST · Step 435

> # FileSure Company Search — Slice 6 Final Engineering Audit
>
> Minimal, surgical changes only (`3 files changed, +25/-2`, plus `public/404.html` and `README.md`). Approved Slice 5 visual design, dataset, search/ranking logic, `Spec.md`, `Design.md`, and dependencies were kept untouched.
>
> ---
>
> ### 1. Baseline findings
> - **Git state at start:** Clean working tree on `main` at `8eef0bf feat: complete slice 5 responsive UI and accessibility refinements` (all Slices 1–5 already committed).
> - **Package scripts:** `data:prepare`, `predev`/`dev`, `prebuild`/`build` (`tsc --noEmit && vite build`), `preview`, `pretest`/`test` (`vitest run`). No lint script configured.
> - **Baseline tests:** **3 test files, 97/97 tests passed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 33, `App.test.tsx`: 47).
> - **Docs vs. code discrepancy:** `README.md` and `public/404.html` did not exist yet. No functional/ranking mismatches against `Spec.md` or `Design.md` v2.0.
>
> ### 2. Actual defects discovered
> 1. **Accessibility defect — silent same-name guidance:** In [App.tsx](file:///d:/filesure-company-search/src/App.tsx), `<p className="guidance">` sat outside `<div role="status">`, so screen readers announced the count (`"2 companies"`) without announcing `"2 companies share this registered name. Check the CIN and incorporation date."`.
> 2. **Flaky test timeout in `T07`:** The 30-page jsdom browse test ran at `~4979 ms` against Vitest's `5000 ms` default and timed out at `5742 ms` under load.
> 3. **Adversarial coverage gaps:** Missing explicit unit assertions for Unicode punctuation (`“Aarohan”`, `Aarohan—Foods`), NBSP (`\u00A0`), non-ASCII/emoji (`🚀`, `नमस्ते`), digits-in-unknown strings (`1234567890`, `A1 Foods`), mixed-digit typo (`M4nthan`), and exact `150`/`151`-character boundaries.
>
> *No defects found in `searchCompanies.ts`, `normalise.ts`, `editDistance.ts`, `companies.ts`, `prepare-data.mjs`, `StateCombobox.tsx`, `StatusDropdown.tsx`, or `CinInfoPopover.tsx`.*
>
> ### 3. Root causes and corrections
> - **[App.tsx](file:///d:/filesure-company-search/src/App.tsx#L322):** Added `role="status" aria-live="polite"` to `<p className="guidance">` (zero visual impact).
> - **[App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx#L185):** Added explicit `15000 ms` timeout on `T07` (assertions untouched) and asserted `guidance` live-region attributes.
> - **[slice3.test.ts](file:///d:/filesure-company-search/src/search/slice3.test.ts#L105):** Added one concise adversarial edge-case test covering Unicode punctuation, NBSP, emoji, Hindi script, digits in names, and the `150`/`151`-character boundary.
> - **[public/404.html](file:///d:/filesure-company-search/public/404.html):** Added a static, zero-dependency, brand-matched HTTP 404 page (`#F6F5F1`, `#6E1F2A`, Georgia/system sans, `Fictional dataset`, `Back to company search`).
> - **[README.md](file:///d:/filesure-company-search/README.md):** Added concise, verified project documentation.
>
> ### 4. Files changed
> - Modified: [src/App.tsx](file:///d:/filesure-company-search/src/App.tsx), [src/App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx), [src/search/slice3.test.ts](file:///d:/filesure-company-search/src/search/slice3.test.ts)
> - Created: [public/404.html](file:///d:/filesure-company-search/public/404.html), [README.md](file:///d:/filesure-company-search/README.md)
> - Diff stat (tracked): `3 files changed, 25 insertions(+), 2 deletions(-)`
>
> ### 5. Test count before and after
> - **Before:** 3 test files, **97 passed**
> - **After:** 3 test files, **98 passed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 34, `App.test.tsx`: 47)
>
> ### 6. Acceptance-criteria verification matrix (`Spec.md` T01–T68)
> - **Automated (verified in `vitest run`):**
>   - Data & browse (`T01–T07`): **Passed** (600 records, 600 unique CINs, 424 unique names, 90 former names, deterministic alphabetical browse, all 600 reachable across 30 pages). Also independently confirmed `companies.json` byte-for-byte SHA-256 reproducibility (`b2088d9130340748`) and 600 unique `name+state+status+date` combinations.
>   - Name search & ranking (`T08–T22`, `T57`): **Passed** (current-before-former `Aarohan Foods Pvt Ltd`, exact-former-before-partial `Indrayani Healthcare`, punctuation/parentheses, `Nilgirica` deduplication, `Chemicals` 70, `India` 211, no cross-field match `Electricals Foods`).
>   - Typo tolerance & CIN (`T23–T38`, `T51–T54`): **Passed** (`Manthan Logistcs`/`Logisitcs`, `Arohan`, `Vasundhara`, `Indrayni`, `Everline Fods`, `M` 33 prefix-only, `xyzabc123` `[]`, exact/case/spaced/partial/incomplete/suggested CIN, insertion/deletion/transposition, plus new Unicode/NBSP/emoji/digit/150-char tests).
>   - Filters, conflicts, edge & identity (`T39–T50`, `T55–T56`, `T58–T62`): **Passed** (`Active` 339, `Telangana` 45, `Karnataka` 62, `Strike Off` 85, `Manthan` TG+Active 2, exact CIN conflict recovery, pagination reset, `Orchidale` highlighting, `/` suppression, clipboard copy & error, `StateCombobox` deletion, `StatusDropdown` keyboard/reset, `CinInfoPopover`, reliable CIN diff mark).
> - **Verified in headless Chromium (`vite preview` on `127.0.0.1:4173`):**
>   - Responsive (`T63–T68`): **Passed** (`overflow: false` at `320×640`, `375×812`, `430×932`, `768×1024`, `1024×768`, `1440×900`, and `720×450` zoom approximation).
>   - Keyboard `StateCombobox` 10-step audit: **Passed** (`Delhi` → `Delh` → `Ctrl+A`+`Delete` clears immediately to `124 companies` → blur `"All states"` → `ka` → `["Karnataka"]` → `Enter` commits; `"India"` + `"Active"` untouched).
>   - `CinInfoPopover` `Escape` focus return: **Passed**.
>   - Mobile touch targets (`375×812`): Search `332×46`, State `162×44`, Status `162×44`, `CIN format` `96×44`, `Previous` `99×44`, `Next` `73×44` (all `≥44px` tall).
> - **Unverified:** Real-device iOS/Android virtual keyboard, true browser 200% zoom (vs. `720×450` viewport), Firefox/Safari engines, live NVDA/VoiceOver screen-reader readout.
>
> ### 7. Type checking, lint and build results
> - **`tsc --noEmit` (strict mode):** **Passed** (0 errors).
> - **Lint:** Not configured in `package.json`; skipped adding ESLint to avoid unnecessary dev-dependency bloat (per project minimalism).
> - **`npm run build`:** **Passed** (`15.71 s`). `dist/` contains only `index.html`, `404.html`, and `assets/` (zero preview/review/temp artifacts).
>
> ### 8. Performance measurements and methodology
> Measured locally against the production build via `npm run preview` (`http://127.0.0.1:4173/`) in headless Chromium at `1440×900` (local loopback, not throttled CPU/network):
> - **Bundles:** JS `379.63 kB` raw / **`97.89 kB` gzip** · CSS `27.53 kB` raw / **`6.40 kB` gzip**
> - **Load & Paint:** `DOMContentLoaded` `378.0 ms` · `load` `378.2 ms` · First Paint `268 ms` · FCP `684 ms`
> - **Fonts:** `Inter Variable (100 900)`, `JetBrains Mono (400, 500)` loaded locally; **`0` external requests**.
> - **Interactive (`input` → 2× `requestAnimationFrame`):** empty `11.0 ms` · `"Manthan Logistics"` `30.7 ms` · `"India"` (broadest) `64.1 ms` · `"Manthan Logistcs"` (fuzzy) `42.0 ms` · `"U63241UP2023PTC100001"` `25.8 ms` · `"xyzabc123"` `24.1 ms` · 500-char query `29.0 ms`.
> - **Conclusion:** Well under perceptible latency for 600 records; no workers, caching, or virtualisation needed.
>
> ### 9. Accessibility and browser verification
> - Zero console errors, zero failed requests, zero external requests in Chromium production preview.
> - Confirmed `guidance` `role="status" aria-live="polite"`, semantic `<table>` (`scope="col"`), sticky opaque header, `StatusDropdown` neutral white listbox with square indicators + full text, `StateCombobox` ARIA contract, `CinInfoPopover` Escape focus return, and `≥44px` mobile touch targets.
> - Cross-browser (Firefox/Safari) and assistive-technology (NVDA/VoiceOver) checks remain unverified.
>
> ### 10. Dependency and security findings
> - **`npm audit --omit=dev`:** **0 vulnerabilities** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0` across `9` production dependencies).
> - Static scan across `src/`, `index.html`, and `scripts/`: **0** occurrences of `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function`, `@ts-ignore`, `as any`, secrets, or external URLs. Only `scripts/prepare-data.mjs` uses `console.log` for its build summary.
>
> ### 11. Custom 404 implementation
> - Added [public/404.html](file:///d:/filesure-company-search/public/404.html) (4,061 bytes, zero dependencies, copied to `dist/404.html`).
> - Verified in Chromium at `http://127.0.0.1:4173/404.html`: heading `"Page not found"`, `"Fictional dataset"` disclosure, zero overflow, and clicking `"Back to company search"` navigates cleanly back to `/` (`#company-search` loaded).
> - Note: Vite preview returns `200` on unknown paths unless explicitly requesting `/404.html`; static hosts such as **Vercel**, **Netlify**, and **GitHub Pages** automatically serve `dist/404.html` with a genuine HTTP `404` status.
>
> ### 12. README completion
> - Created [README.md](file:///d:/filesure-company-search/README.md) with overview, fictional-dataset disclosure, capabilities, tech stack, setup/scripts, structure, engineering decisions (deterministic search, CIN identity, validation, UI restraint), verified performance table, accessibility notes, limitations, and Vercel deployment instructions. Live URL left as *Pending public deployment*.
>
> ### 13. Deployment readiness and remaining steps
> - **Recommended host:** **Vercel** (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`, zero env vars, zero auth).
> - **Remaining manual steps:** Push to public GitHub repo → connect to Vercel → verify live public URL on desktop & mobile (and confirm real HTTP `404` on `/nonexistent-path`).
>
> ### 14. Submission checklist & 10-minute walkthrough outline
> - [ ] Public deployed app URL (pending Vercel deploy)
> - [ ] Public GitHub repo with complete source + `README.md` + `Spec.md` + `Design.md`
> - [ ] Complete unedited AI conversations / share links (review locally for any sensitive info before sharing)
> - [ ] Walkthrough video (`≤10 min`, screen + face + voice):
>   1. Product demo (browse, `Manthan Logistics Private Limited` TG+Active, `Aarohan Foods Pvt Ltd` ranking, `U63241UP2023PTC100001` diff highlight, `U63241UP2023PTC10000`, filter conflict, recovery, `StateCombobox` delete)
>   2. Meaningful design decision (Editorial + Swiss hybrid, square status markers, equal-weight same-name disambiguation)
>   3. Code walkthrough (`prepare-data.mjs`, `searchCompanies.ts`, `StateCombobox.tsx`)
>   4. Genuine AI mistake & correction (`StateCombobox` deletion bug where placeholder resurrected `"Delhi"`—plus earlier one-char `M` and mixed-digit name routing fixes from git history `9bdfb4e`)
>   5. Verification summary (`98/98` tests, strict build, `0` prod vulnerabilities, local perf numbers)
>
> ### 15. Remaining limitations
> - Unverified on real iOS/Android virtual keyboards, Firefox/Safari engines, true 200% browser zoom, and live screen readers.
> - No ESLint script (strict `tsc --noEmit` covers type safety).
> - Deployment and live-URL verification await your push/Vercel login.
>
> ### 16. Recommended Git commit message
> ```
> chore: complete slice 6 audit, live region fix, 404 page, and README
> ```
>
> *Skipped / not checked:* Real-device mobile keyboard, Firefox/Safari, NVDA/VoiceOver, true 200% browser zoom, and adding an ESLint ecosystem. *Risk to know:* Verify `dist/404.html` returns HTTP `404` on the chosen static host after deploying.
>
> Stopping here for your review before committing, pushing, or deploying.

---

## 7. Pre-deployment readiness audit

*Original export steps 436–505*

### You · 6:15:26 PM IST · Step 436

> # FileSure — Final Pre-Deployment Production Readiness Audit
>
> Read Spec.md, Design.md, README.md, package.json, index.html, the existing source code and Slice 6 implementation before making changes.
>
> Slices 1–6 are complete. The reported baseline is 98 passing tests, a successful production build and zero production dependency vulnerabilities.
>
> The approved visual design and search functionality are frozen.
>
> Our objective is to verify that FileSure is genuinely ready for public production deployment on Vercel, not merely working on a development server.
>
> ## 1. Technical SEO and document metadata
>
> Inspect the existing HTML document and production output.
>
> Verify or implement, where missing:
>
> - Meaningful document title: FileSure — Company Search.
> - Accurate meta description explaining registered-name, former-name and CIN searches using the fictional dataset.
> - Correct HTML document language.
> - UTF-8 character encoding.
> - Responsive viewport configuration.
> - Valid FileSure favicon and browser-tab identity.
> - Appropriate browser theme colour consistent with the approved visual design.
> - A logical heading hierarchy with one primary page heading.
> - Accessible and semantic HTML.
>
> Do not add obsolete meta keywords, hidden SEO content, keyword stuffing or misleading claims.
>
> The application is a personal assignment demonstration using fictional company records. Prefer an intentional noindex indexing policy for this public demo, while allowing normal public access through its URL.
>
> Do not block crawlers in a way that prevents them from reading the noindex directive.
>
> Document that an intentional noindex directive may reduce Lighthouse's SEO score.
>
> Do not create unnecessary company-specific pages, artificial sitemap entries or misleading Organization, LocalBusiness or company structured data.
>
> If canonical URLs, sitemap.xml or absolute metadata URLs are appropriate, use the actual public deployment URL only after it is known. Never invent a domain or imply ownership of filesure.in.
>
> ## 2. Social sharing metadata
>
> Verify or implement appropriate:
>
> - Open Graph title.
> - Open Graph description.
> - Open Graph website type.
> - Social preview image, if genuinely useful.
> - Twitter/X card metadata.
>
> The preview must use the approved visual identity and clearly represent the fictional-dataset demonstration.
>
> Use real project artwork or a representative application capture. Do not create unnecessary graphical assets or introduce external image dependencies.
>
> Absolute public asset URLs must be finalised after deployment.
>
> ## 3. Lighthouse production audit
>
> Run the actual production build and serve it using the existing Vite preview command.
>
> Audit the production preview with Google Lighthouse or an equivalent available Lighthouse workflow.
>
> Measure both desktop and mobile performance where tooling permits.
>
> Report actual scores for:
>
> - Performance.
> - Accessibility.
> - Best practices.
> - SEO.
>
> Inspect reported metrics and issues, including:
>
> - Largest Contentful Paint.
> - First Contentful Paint.
> - Cumulative Layout Shift.
> - Total Blocking Time.
> - Speed Index.
> - Main-thread work.
> - JavaScript and CSS delivery.
> - Font loading.
> - Resource and caching recommendations.
>
> Use repeated runs where practical and report the testing environment.
>
> Target high scores, preferably 95+ where appropriate, but do not compromise application correctness, readability, accessibility or the intentional indexing policy merely to increase scores.
>
> Do not fabricate scores or confuse laboratory metrics with real-user field data.
>
> Fix demonstrated problems only.
>
> ## 4. Additional automated accessibility audit
>
> Use axe-core, axe DevTools or an equivalent established accessibility auditing tool, if available.
>
> Audit more than the default homepage.
>
> Check:
>
> - Default browse state.
> - State dropdown opened.
> - Status dropdown opened.
> - Same-name companies.
> - Former-name results.
> - Suggested CIN warning.
> - No-results recovery.
> - CIN-format popover.
> - Long-name mobile layout.
> - Custom 404 page.
>
> Investigate genuine violations involving:
>
> - Accessible names.
> - ARIA attributes.
> - Keyboard navigation.
> - Focus handling.
> - Colour contrast.
> - Semantic HTML.
> - Live regions.
> - Heading hierarchy.
> - Touch interactions.
>
> Perform actual keyboard verification alongside automated checks.
>
> Do not claim complete WCAG compliance simply because an automated scan passes.
>
> ## 5. Production security and privacy readiness
>
> Inspect existing public assets, production HTML, JavaScript and deployment configuration.
>
> Verify:
>
> - No secrets, credentials, local machine paths or private configuration in the production bundle.
> - No unsafe HTML injection.
> - No unnecessary external network requests.
> - No tracking scripts or analytics added without approval.
> - No sensitive data in the generated dataset.
> - No development-only assets or debug utilities in dist.
> - No unnecessary production dependencies.
>
> Review suitable HTTP security headers for the chosen static hosting platform.
>
> Consider:
>
> - X-Content-Type-Options.
> - Referrer-Policy.
> - Appropriate framing restrictions.
> - Permissions-Policy.
> - Content-Security-Policy where appropriate and verified.
>
> Do not introduce a restrictive CSP that breaks existing scripts, fonts, assets, styles or functionality.
>
> Prepare minimal Vercel configuration only if needed.
>
> Verify the actual HTTP headers after deployment; do not claim that locally declared configuration guarantees production headers.
>
> ## 6. Browser and responsive compatibility
>
> Use available browser tooling to test Chromium, Firefox and WebKit where practical.
>
> Verify:
>
> - Search and filtering.
> - Custom dropdown keyboard and mouse interactions.
> - State deletion bug remains fixed.
> - Clipboard success and failure handling.
> - Sticky desktop table headers.
> - CIN popover positioning.
> - Font rendering.
> - Browser refresh behaviour.
> - Default and narrow mobile layouts.
> - Actual browser zoom at 200%, where supported.
> - No unexpected console errors or failed resource requests.
>
> Document unavailable browsers, real-device testing and screen-reader testing as unverified.
>
> ## 7. Custom 404 and deployment configuration
>
> Verify that the approved static 404.html remains in the production output.
>
> Ensure:
>
> - The page is responsive and accessible.
> - Its title and metadata are appropriate for an error page.
> - Returning to company search works correctly.
> - Normal application paths and assets remain unaffected.
> - No unnecessary SPA catch-all rewrite prevents Vercel from serving a genuine HTTP 404.
>
> After deployment, independently verify that an unknown URL returns status 404, not a misleading 200 response.
>
> ## 8. Final release hygiene
>
> Inspect the existing GitHub Actions workflow and package scripts.
>
> Verify:
>
> - Reproducible installation from the lockfile.
> - Successful dataset preparation.
> - All existing regression tests pass.
> - Strict TypeScript checking succeeds.
> - Production build succeeds.
> - No unintended dependency or lockfile changes.
> - No unresolved TODOs or debugging code affecting production.
> - Correct dist output.
> - README setup instructions match actual scripts.
>
> Avoid adding permanent dependencies solely for a one-time audit. Prefer available browser tools or temporary audit utilities.
>
> Do not change the approved visual design, search ranking, dataset, pagination or core functionality unless a genuine production-blocking defect is demonstrated.
>
> ## 9. Final report
>
> Return:
>
> 1. Actual Lighthouse desktop and mobile scores.
> 2. SEO and metadata findings.
> 3. Accessibility audit findings and fixes.
> 4. Browser compatibility results.
> 5. Performance findings.
> 6. Security and privacy findings.
> 7. Production configuration changes.
> 8. Final automated test and build results.
> 9. Remaining known limitations.
> 10. Exact checks requiring the public deployment URL.
> 11. Files modified.
> 12. A release verdict: Ready to deploy, Ready with documented limitations, or Not ready.
>
> Distinguish measured evidence from assumptions.
>
> If a check cannot be performed, explicitly state that it was not performed.
>
> Do not invent bugs or modify working functionality unnecessarily.
>
> Stop and provide the report before committing changes or deploying publicly.

### Antigravity · 6:17:42 PM IST · Step 458

> Updated [index.html](file:///d:/filesure-company-search/index.html) (title `FileSure — Company Search`, description, `noindex, nofollow`, theme-color, Open Graph/Twitter card), [public/404.html](file:///d:/filesure-company-search/public/404.html), copied the real app capture to `public/og-preview.png`, and added [vercel.json](file:///d:/filesure-company-search/vercel.json) with non-breaking security headers and immutable `/assets/*` caching (no SPA catch-all rewrite so `404.html` stays genuine). Running `npm test`, `npm run build`, and locating Chromium for Lighthouse now.

### Antigravity · 6:17:55 PM IST · Step 460

> Found local Chromium at `C:\Users\user\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.exe`; waiting for the test and build run to finish before launching Lighthouse and `axe-core`.

### Antigravity · 6:21:25 PM IST · Step 476

> `axe-core@4.10.2` passed across all 10 audited states with **0 violations** (and `0` console errors, `og-preview.png` status `200`). Waiting for the Lighthouse desktop/mobile runs and the `dist/` bundle hygiene scan to finish.

### Antigravity · 6:23:30 PM IST · Step 490

> Added [public/robots.txt](file:///d:/filesure-company-search/public/robots.txt) (`User-agent: * / Allow: /`) after Lighthouse flagged 37 invalid `robots.txt` errors (caused by Vite preview returning `index.html` for `/robots.txt`), so crawlers can cleanly read the intentional `noindex, nofollow` meta tag. Rebuilding `dist/` now before the repeated Lighthouse pass.

### Antigravity · 6:24:24 PM IST · Step 494

> Running the second Lighthouse desktop and mobile audit pass to confirm `robots.txt` passes and compare repeated Performance/TBT numbers.

### Antigravity · 6:25:50 PM IST · Step 503

> # FileSure — Final Pre-Deployment Production Readiness Report
>
> **Release verdict:** **Ready with documented limitations** *(zero production-blocking defects; cross-browser Firefox/Safari, real-device mobile keyboards, live screen-reader checks, and post-deploy header/404/OG URL verification remain pending)*.
>
> No approved visual design, search ranking, dataset, or core functionality files were changed.
>
> ---
>
> ### 1. Actual Lighthouse scores (local production preview)
>
> Tested with **Google Lighthouse `12.8.2`** via `npx lighthouse` against `vite preview` (`http://127.0.0.1:4173/`) using headless Chromium `1255` on Windows 10/11 (local loopback, Node `v20.18.0`, synthetic lab data—not field data). Two consecutive runs were captured to separate cold host CPU jitter from warm baseline:
>
> | Metric | Desktop R1 (cold) | **Desktop R2** | Mobile R1 (cold) | **Mobile R2** |
> | --- | ---: | ---: | ---: | ---: |
> | **Performance** | `71` | **`100`** | `88` | **`96`** |
> | **Accessibility** | `100` | **`100`** | `100` | **`100`** |
> | **Best Practices** | `100` | **`100`** | `100` | **`100`** |
> | **SEO** | `54` | **`63`** | `54` | **`63`** |
> | FCP | `0.5 s` | `0.6 s` | `2.2 s` | `2.0 s` |
> | LCP | `0.5 s` | `0.6 s` | `2.3 s` | `2.1 s` |
> | CLS | `0.001` | `0.001` | `0` | `0` |
> | TBT | `860 ms` *(cold `684 ms` unattributable task)* | **`30 ms`** | `350 ms` | **`140 ms`** |
> | Speed Index | `1.3 s` | `0.8 s` | `2.2 s` | `2.0 s` |
> | `robots-txt` | `0` (`37 errors`) | **`1` (PASS)** | `0` (`37 errors`) | **`1` (PASS)** |
> | `is-crawlable` | `0` *(intentional `noindex`)* | `0` *(intentional `noindex`)* | `0` *(intentional `noindex`)* | `0` *(intentional `noindex`)* |
>
> - **Why SEO is `63`:** Expected. The intentional `<meta name="robots" content="noindex, nofollow" />` directive on this fictional-dataset demo fails Lighthouse's `is-crawlable` audit by design. Fixing `robots.txt` raised SEO from `54` → `63`.
> - **Why R1 Desktop TBT spiked (`860 ms`):** `mainthread-work-breakdown` showed an unattributable `684 ms` task (`other`) during cold headless startup; R2 dropped to `30 ms` Desktop (`100` Performance) and `140 ms` Mobile (`96` Performance) with zero code changes.
>
> ### 2. SEO and metadata findings
> - Updated [index.html](file:///d:/filesure-company-search/index.html):
>   - Title: **`FileSure — Company Search`**
>   - `lang="en"`, `UTF-8`, responsive viewport, burgundy favicon SVG, `theme-color="#F6F5F1"`
>   - Accurate `<meta name="description">` covering registered-name, former-name, CIN searches, and the fictional dataset
>   - Intentional `<meta name="robots" content="noindex, nofollow" />`
>   - Open Graph (`og:type="website"`, `og:title`, `og:description`, `og:image="/og-preview.png"`) & Twitter/X (`summary_large_image`) tags
>   - Single `<h1>` (`Company search`) verified live
> - Added [public/robots.txt](file:///d:/filesure-company-search/public/robots.txt) (`User-agent: *` / `Allow: /`) so crawlers can reach and read the `noindex` directive cleanly without returning `index.html`.
> - Added [public/og-preview.png](file:///d:/filesure-company-search/public/og-preview.png) (`137,846 bytes`, real app capture copied from `design-review/micro-polish/desktop-default.png`; verified HTTP `200`).
> - Updated [public/404.html](file:///d:/filesure-company-search/public/404.html) with `noindex, nofollow`, `theme-color="#F6F5F1"`, and meta description.
> - No obsolete meta keywords, fake structured data, sitemap, or invented canonical domain added.
>
> ### 3. Accessibility audit findings and fixes
> - Ran **`axe-core@4.10.2`** (loaded temporarily from scratch dir—zero `package.json` changes) with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and `best-practice` across **all 10 states**:
>   1. Default browse desktop — **`0` violations**
>   2. State dropdown opened — **`0` violations**
>   3. Status dropdown opened — **`0` violations**
>   4. Same-name companies (`Manthan Logistics Private Limited` TG+Active) — **`0` violations**
>   5. Former-name results (`Aarohan Foods Pvt Ltd`) — **`0` violations**
>   6. Suggested CIN warning (`U63241UP2023PTC100001`) — **`0` violations**
>   7. No-results recovery (`xyzabc123`) — **`0` violations**
>   8. CIN-format popover open — **`0` violations**
>   9. Long-name mobile layout (`320×640`, `Orchidale`) — **`0` violations**
>   10. Custom 404 page (`404.html`) — **`0` violations**
> - Lighthouse Accessibility: **`100 / 100`** on both desktop and mobile.
> - *Reminder:* Zero automated violations does not certify full WCAG compliance; real screen-reader verification remains pending.
>
> ### 4. Browser compatibility results
> - **Chromium (`1255`):** Verified production preview (`0` console errors, `0` page errors, `0` failed requests, `0` external requests), metadata tags, `og-preview.png` (`200`), `404.html` (`200` on explicit path), and `axe-core` across all 10 states. Earlier Slice 6 checks on the same unchanged app code verified `StateCombobox` deletion/keyboard, `StatusDropdown`, `CinInfoPopover` Escape return, Copy CIN raw string, sticky header, `320px`–`1440px` layouts, and `720×450` zoom viewport.
> - **Firefox / WebKit (Safari):** **Not performed** (not installed in `ms-playwright`; only Chromium is installed locally).
> - **Real mobile devices / virtual keyboards / NVDA / VoiceOver:** **Not performed**.
>
> ### 5. Performance findings
> - JS bundle: `379.63 kB` raw / **`97.89 kB` gzip** (`unused-javascript` estimate ~`35 KiB` — standard React/Lucide runtime overhead; no code-splitting needed for a single-page tool).
> - CSS bundle: `27.53 kB` raw / **`6.40 kB` gzip**.
> - Fonts: self-hosted `Inter Variable` + `JetBrains Mono` (`woff2` only for modern browsers), `0` external requests.
> - `bf-cache` flagged on mobile R1 only (dev/preview headers or listener check; verify on live Vercel).
> - No optimization changes applied—R2 scores (`100` desktop / `96` mobile) confirm no real bottleneck exists.
>
> ### 6. Security and privacy findings
> - **`dist/` scan:** `0` secrets, API keys, local machine paths (`D:\`, `C:\`, `Users\`), `localhost`/`127.0.0.1` URLs, or tracking/analytics scripts.
> - **Production dependency audit** (from Slice 6, lockfile unchanged): **`0` vulnerabilities** across `9` production dependencies.
> - **Static security headers configured in [vercel.json](file:///d:/filesure-company-search/vercel.json):**
>   - `X-Content-Type-Options: nosniff`
>   - `Referrer-Policy: strict-origin-when-cross-origin`
>   - `X-Frame-Options: DENY`
>   - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
>   - `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'`
>   - Immutable caching (`public, max-age=31536000, immutable`) on `/assets/*`
>   - **No SPA catch-all rewrite**, preserving Vercel's genuine HTTP `404` response for `dist/404.html`.
> - *Note:* `style-src 'self' 'unsafe-inline'` is required for `public/404.html`'s inline `<style>` and `CinInfoPopover`'s dynamic positioning styles.
>
> ### 7. Production configuration changes
> - Added [vercel.json](file:///d:/filesure-company-search/vercel.json) (headers only; no rewrites, no functions, no env vars).
> - Added [public/robots.txt](file:///d:/filesure-company-search/public/robots.txt) and [public/og-preview.png](file:///d:/filesure-company-search/public/og-preview.png).
> - Updated [index.html](file:///d:/filesure-company-search/index.html) and [public/404.html](file:///d:/filesure-company-search/public/404.html).
>
> ### 8. Final automated test and build results
> - **`npm test`:** **3 test files passed, 98/98 tests passed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 34, `App.test.tsx`: 47).
> - **`npm run build` (`tsc --noEmit && vite build`):** **Passed** (`18.64 s`).
> - **`dist/` contents (clean):** `index.html` (`1,765 B`), `404.html` (`4,310 B`), `og-preview.png` (`137,846 B`), `robots.txt` (`23 B`), and `assets/` (JS, CSS, woff/woff2 fonts). Zero preview/review/scratch files entered `dist/`.
> - **GitHub Actions:** No CI workflow exists (`.github/` contains only gitignored VS Code extension hooks).
> - **Dependencies / lockfile:** Zero changes to `package.json` or `package-lock.json`.
>
> ### 9. Remaining known limitations
> - Firefox, Safari/WebKit, real-device iOS/Android virtual keyboards, true browser 200% zoom, and live screen-reader (NVDA/VoiceOver) checks remain unverified.
> - `og:image` / `twitter:image` currently use relative `/og-preview.png`; some scrapers prefer an absolute URL once the production Vercel domain is assigned.
> - Intentional `noindex, nofollow` keeps Lighthouse SEO at `63`.
> - No ESLint script is configured (type checking runs via strict `tsc --noEmit`).
>
> ### 10. Exact checks requiring the public deployment URL
> 1. Confirm live URL loads over HTTPS with `0` console/CSP errors (verifying `Content-Security-Policy` allows all fonts, inline popover styles, and scripts).
> 2. Inspect actual HTTP response headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Content-Security-Policy`, `Cache-Control` on `/assets/*`).
> 3. Confirm `/nonexistent-path` returns **real HTTP `404`** serving `404.html`, and `"Back to company search"` returns to `/`.
> 4. Confirm `/robots.txt` returns `200` `text/plain` (`Allow: /`) and `<meta name="robots" content="noindex, nofollow">`.
> 5. Update `og:image` / `twitter:image` (and optional `canonical`) to the absolute public Vercel URL if desired for social-card previews, and add the live URL to `README.md`.
> 6. Smoke-test `Manthan Logistics Private Limited` (TG+Active), `Aarohan Foods Pvt Ltd`, `U63241UP2023PTC100001`, and `StateCombobox` deletion on desktop and a real phone.
>
> ### 11. Files modified / created
> - Modified: [index.html](file:///d:/filesure-company-search/index.html), [public/404.html](file:///d:/filesure-company-search/public/404.html) (`2 files changed, 28 insertions(+), 2 deletions(-)`)
> - Created: [public/og-preview.png](file:///d:/filesure-company-search/public/og-preview.png), [public/robots.txt](file:///d:/filesure-company-search/public/robots.txt), [vercel.json](file:///d:/filesure-company-search/vercel.json)
> - Temporary audit artifacts (`axe.min.js`, `lh-*.json`) kept strictly in the conversation scratch directory outside the repo.
>
> ### 12. Release verdict
> **Ready with documented limitations.** All automated tests (`98/98`), strict TypeScript build, `axe-core` multi-state audit (`0` violations across 10 states), bundle hygiene scan (`0` findings), and Lighthouse R2 audits (`100` / `100` / `100` desktop; `96` / `100` / `100` mobile; intentional `63` SEO) passed. Stopping here before committing or deploying—please review and approve.

### Antigravity · 7:07:23 PM IST · Step 505

> The temporary local `vite preview` server (`127.0.0.1:4173`) was stopped by the server restart. The Final Pre-Deployment Production Readiness Audit is already complete, with no code changes remaining in progress—let me know if you'd like to restart the preview, or approve the changes to commit and deploy to Vercel.

---

## 8. Slice 7 - final refinements and sorting

*Original export steps 506–628*

### You · 8:38:35 PM IST · Step 506

> /frontend-design /impeccable /ponytail /unslop 
> # Slice 7 — Final UX Refinements and Optional Sorting
>
> ## Context
>
> The FileSure Company Search application is already complete, deployed on Vercel, and verified in production.
>
> The previous release audit reported:
> - 98 passing automated tests.
> - Successful TypeScript checking and production build.
> - Google PageSpeed Insights performance, accessibility and best practices scores of 100 on both desktop and mobile.
> - A deliberately non-indexable fictional company dataset.
> - An approved responsive editorial and Swiss-inspired visual design.
>
> This is a tightly scoped enhancement pass, not a redesign.
>
> Before implementation:
> - Check the Git working tree and synchronize with the latest remote `main` safely, because the README and social metadata were updated remotely after the initial deployment. Do not overwrite local changes.
> - Read `Spec.md`, `Design.md`, `README.md`, `src/App.tsx`, `src/Results.tsx`, `src/index.css`, the existing search implementation, relevant UI components and automated tests.
> - Inspect the existing architecture before deciding where changes belong.
> - Use appropriate available frontend design, accessibility, React and testing skills.
>
> ## 1. Refine paid-up capital typography
>
> Replace the monospace typography used for monetary values in the paid-up capital column and mobile/tablet cards with the existing self-hosted Inter font.
>
> Requirements:
> - Eliminate the dotted/slashed zero appearance associated with the current monetary typography.
> - Use tabular numerals to maintain consistent numeric alignment.
> - Retain Indian currency formatting, including the rupee symbol and Indian digit grouping.
> - Preserve right alignment on desktop.
> - Retain JetBrains Mono for CIN identifiers.
> - Do not unnecessarily modify the typography of dates or other fields.
> - Verify large capital amounts at 320px and 375px widths.
>
> Do not introduce additional fonts or external CDN dependencies.
>
> ## 2. Improve CIN information popover interactions
>
> Enhance the existing CIN information popover so desktop users can access it by hovering over the `(i)` information button.
>
> Requirements:
> - Enable hover activation only on devices that support fine-pointer hovering.
> - Use a short opening delay of approximately 150–200ms to prevent accidental activation.
> - Allow the pointer to move from the trigger into the popover without dismissing it.
> - Use a short closing delay to prevent flickering.
> - Preserve desktop click activation so users can intentionally keep the popover open.
> - Preserve mobile and touchscreen tap activation.
> - Maintain accessible keyboard operation, including Enter, Space and Escape.
> - Keyboard focus should make the information discoverable without requiring a mouse.
> - Escape dismissal must not immediately reopen the popover while the pointer remains stationary.
> - Preserve outside-click dismissal and appropriate focus restoration.
> - Retain viewport-aware positioning and scrollbar-safe width clamping.
> - Prevent layout shifts, clipping, unexpected scrolling and interference with other dropdowns.
> - Preserve all existing CIN explanatory content and fictional-data qualifications.
> - Clean up hover timers when the component unmounts.
> - Respect reduced-motion preferences.
>
> Do not replace the accessible popover with a native browser tooltip or introduce another UI library.
>
> ## 3. Simplify company status presentation
>
> Remove the small colored square indicators accompanying company statuses throughout the application.
>
> Apply consistently to:
> - Desktop table results.
> - Tablet and mobile result cards.
> - The selected Status filter control.
> - Every option in the open Status dropdown.
>
> Preserve:
> - Active — existing green.
> - Amalgamated — existing blue.
> - Strike Off — existing burgundy/rose.
> - Under Liquidation — existing amber/brown.
> - Neutral styling for All statuses.
> - Existing colored selected-control backgrounds and borders, where applicable.
> - Selected-option checkmarks inside the dropdown.
> - Accessible contrast, full status labels and keyboard interactions.
>
> Remove unnecessary marker spacing after removing the indicators.
>
> Do not remove unrelated warning icons, information icons, selection checkmarks or focus indicators.
>
> ## 4. Widen the desktop layout
>
> The current centered desktop layout leaves more unused space on the sides than necessary.
>
> Increase the existing maximum content width moderately.
>
> Recommended target:
> - Approximately 1280–1320px of maximum content width, subject to visual verification.
> - Consistent horizontal alignment between the brand header, search workspace, results, pagination and footer.
> - Comfortable responsive page gutters.
>
> Preserve:
> - Existing responsive breakpoints unless a demonstrated issue requires adjustment.
> - Current table column hierarchy and alignment.
> - Sticky table column headers.
> - Readable company names and identifiers.
> - Existing mobile and tablet card layouts.
> - Zero horizontal overflow at supported viewport sizes.
>
> Do not stretch the interface edge-to-edge on ultrawide displays.
>
> Verify at 1024px, 1280px, 1440px and 1920px desktop widths, together with mobile and tablet sizes.
>
> ## 5. Introduce a minimal professional footer
>
> Remove the existing Fictional dataset indicator from the top brand header.
>
> Create a restrained footer consistent with the approved warm-neutral and burgundy design system.
>
> The footer should include:
> - FileSure branding or a simple brand wordmark.
> - Company Search as the application identifier, if visually useful.
> - A concise disclosure that the application uses 600 fictional company records and is not connected to an official company registry.
>
> Requirements:
> - Use an understated background and thin top border consistent with existing surfaces.
> - Position the footer at the bottom of short pages, including no-results states, without making it fixed or sticky.
> - Place it naturally after pagination on long pages.
> - Ensure correct wrapping and spacing at 320px.
> - Avoid unnecessary decorative content.
>
> Do not invent social media accounts, contact information, privacy policies, terms of service or corporate copyright claims.
>
> Because assessment users may never scroll to the footer, preserve a subtle fictional-data disclosure within the results area. Prefer integrating it into existing result-count information rather than adding a prominent new banner.
>
> Preserve the existing `noindex, nofollow` configuration.
>
> ## 6. Add optional single-field sorting
>
> Introduce a compact, accessible Sort control near the results count and existing Clear filters action.
>
> The design should use the existing dropdown language, colors, interaction patterns and typography.
>
> Provide five options:
>
> 1. Default order
> 2. Capital: high to low
> 3. Capital: low to high
> 4. Newest incorporated
> 5. Oldest incorporated
>
> The default option must preserve the current application behavior:
> - Alphabetically ordered initial browsing.
> - Existing deterministic relevance-based ranking when searching.
>
> ### Sorting behavior
>
> Apply explicit sorting only after matching and filtering have completed, but before pagination.
>
> The logical sequence must be:
>
> ```text
> Dataset
> → Existing search and ranking
> → Existing filters
> → Existing applicable result limit
> → Optional sorting
> → Pagination
> → Render
> ```
>
> Respect the existing search engine result-limit and candidate-safety contracts. Inspect their implementation and do not silently change which records qualify as results.
>
> Requirements:
> - Sort capital using the underlying numeric capital value, never the formatted currency string.
> - Sort incorporation dates using the validated underlying ISO date value.
> - Use stable and deterministic tie-breaking, preserving the original ranked order for equal values.
> - Do not mutate source data or search results in place.
> - Support only one sorting mode at a time.
> - Reset pagination to page 1 when the sorting mode changes.
> - Preserve the selected sorting mode when the company query or filters change.
> - Preserve the query and filters when sorting changes.
> - Keep Clear filters limited to its existing responsibilities; do not unexpectedly reset sorting.
> - Selecting Default order must fully restore the original relevance or browse order.
> - Explicit sorting may reorder ordinary matched companies, but must not change their match categories, inclusion or exclusion.
> - Preserve duplicate-name counts and explanations across the complete applicable result set.
> - Preserve former-name indications.
>
> ### CIN safety
>
> Do not allow sorting to interfere with identifier safety.
>
> - Exact CIN matches must remain authoritative.
> - Suggested CIN matches must never appear as exact matches.
> - Preserve incomplete CIN and suggested CIN notices and character-difference highlighting.
> - Preserve exact-CIN filter conflict behavior.
> - Keep the Sort control disabled or appropriately hidden for single-record results and special CIN suggestion states where sorting provides no meaningful benefit.
> - Preserve the selected sorting preference when temporarily entering such a state.
>
> ### Responsive interaction
>
> - Integrate the Sort control into the results toolbar on desktop.
> - Provide a compact mobile presentation that does not overcrowd the results count, CIN format button or Clear filters.
> - Allow the toolbar to wrap naturally when necessary.
> - Ensure long sorting labels fit at 320px.
> - Maintain accessible names, keyboard navigation, visible focus states, Escape dismissal and meaningful selected-state feedback.
> - Maintain 44px mobile touch targets.
>
> Do not introduce multi-column sorting, an advanced sorting modal, export functionality or additional filters.
>
> ## 7. Regression protection and automated testing
>
> Preserve every existing functional and accessibility contract.
>
> Add or update appropriate automated tests for:
>
> - Default relevance ranking remaining unchanged.
> - Default alphabetical browsing remaining unchanged.
> - All four explicit sorting directions.
> - Numeric capital sorting rather than lexicographic sorting.
> - Chronological date sorting.
> - Equal-value deterministic tie-breaking.
> - Sorting across results before pagination.
> - Page reset when sorting changes.
> - Combined query, State, Status and sorting behavior.
> - Resetting sorting to Default order.
> - Preservation of exact, incomplete and suggested CIN behavior.
> - Preservation of duplicate-name and former-name explanations.
> - State combobox deletion regression.
> - Desktop CIN popover hover activation.
> - Transitioning the pointer from the CIN trigger into the popover.
> - Popover dismissal via Escape, outside click and pointer exit.
> - Mobile tap activation.
> - Status marker removal without losing accessible status text.
> - Footer rendering in ordinary, short-result and no-result states.
>
> Do not delete legitimate tests or weaken existing assertions merely to make the suite pass. Update assertions only when the intentionally changed interface requires it.
>
> ## 8. Production and visual verification
>
> Run:
> - `npm test`
> - `npm run build`
> - Production preview
> - Browser-based interaction tests
> - Accessibility checks
> - Lighthouse audits for desktop and mobile, if available
>
> Check:
> - No horizontal overflow at 320px, 375px, 430px, 768px, 1024px, 1280px, 1440px and 1920px.
> - No clipped controls, popovers, long company names or capital values.
> - No new app-origin console errors.
> - No unexpected layout shifts.
> - No external font requests.
> - No unnecessary dependencies or substantial bundle-size increases.
> - No regression in existing search performance or accessibility.
> - Existing 404 behavior, security configuration and social metadata remain intact.
>
> Treat the previous live PageSpeed scores as a reference, not a guarantee that individual future measurements will be identical.
>
> Do not manipulate audits simply to obtain perfect scores.
>
> ## 9. Documentation
>
> Update `Design.md` to reflect the final approved:
> - Paid-up capital typography.
> - Text-only status presentation.
> - Desktop maximum content width.
> - CIN hover/click/tap interactions.
> - Footer.
> - Sorting-control presentation and responsive behavior.
>
> Update `Spec.md` to document the newly authorized optional sorting feature, sorting precedence, tie-breaking and CIN safety rules. Remove any contradictory statement that categorically excludes sorting, without expanding unrelated project scope.
>
> Update `README.md` to reflect the new feature and verified results. Preserve previously recorded production audit results as historical measurements rather than overwriting them with unverified claims.
>
> ## 10. Visual review deliverables
>
> Generate screenshots inside `design-review/final-refinement/`:
>
> 1. `desktop-1440.png`
> 2. `desktop-1920.png`
> 3. `desktop-sort-open.png`
> 4. `capital-descending.png`
> 5. `date-newest.png`
> 6. `cin-hover-desktop.png`
> 7. `status-dropdown.png`
> 8. `mobile-375.png`
> 9. `mobile-320-sort.png`
> 10. `footer-desktop.png`
> 11. `footer-mobile.png`
> 12. `no-results-footer.png`
>
> Inspect the screenshots and correct any visible regressions before reporting completion.
>
> ## Non-negotiable constraints
>
> - No redesign.
> - Preserve the existing FileSure visual identity and color palette.
> - Preserve the existing search algorithms and dataset.
> - Do not introduce new dependencies unless absolutely necessary and justified.
> - Do not add fake features, decorative dashboard elements or unnecessary animations.
> - Do not modify unrelated Vercel settings.
> - Do not commit, push or redeploy until I have reviewed the implementation.
>
> ## Final report
>
> Report:
> 1. Files changed and why.
> 2. Implementation decisions and any deviations from this prompt.
> 3. Sorting precedence and behavior.
> 4. Accessibility and keyboard verification.
> 5. Actual automated test count and build results.
> 6. Performance measurements and any regressions.
> 7. Screenshot paths.
> 8. Remaining limitations or unresolved issues.
>
> Stop after implementation and verification for my review.

### Antigravity · 8:42:46 PM IST · Step 558

> I'm running `npm ci` to sync `node_modules` with the `@vercel/analytics` dependency added by the latest remote commit before rerunning the tests and production build.

### Antigravity · 8:44:06 PM IST · Step 562

> Dependencies are synced via `npm ci`. Running `npm test` and `npm run build` now.

### Antigravity · 8:45:41 PM IST · Step 568

> Updated the `CinInfoPopover` test to dispatch `pointerover`/`pointerout` (how React 19 synthesizes `onPointerEnter`/`onPointerLeave` in jsdom). Running `npm test` and `npm run build` now.

### Antigravity · 8:46:39 PM IST · Step 574

> Fixed a real `relatedTarget` type guard (`instanceof Node`) in `CinInfoPopover.tsx` caught by the new hover test (prevents `TypeError` when `relatedTarget` is `window` or a non-`Node`). Re-running `npm test` and `npm run build` now.

### Antigravity · 8:48:27 PM IST · Step 579

> All 104 tests pass and the production build succeeded. Running Playwright verification against the production preview (`127.0.0.1:4173`) to check overflow across 8 viewports, hover/tap/keyboard interactions, `axe-core` accessibility, and capture all 12 screenshots.

### Antigravity · 8:49:05 PM IST · Step 585

> Running the Playwright verification script with an inline Vite preview server to capture all 12 screenshots and audit overflow, fonts, hover/tap interactions, and accessibility.

### Antigravity · 8:50:55 PM IST · Step 610

> Found and fixed a subtle hover-suppression bug in `CinInfoPopover.tsx`: pressing `Escape` while the pointer was inside the popover left `suppressHoverRef` stuck `true` because unmounting the popover prevented `pointerleave` from firing. Replaced the check with `pointerOnTriggerRef`, updated the unit test to cover both trigger- and popover-hover `Escape` cases, and re-running `npm test`, `npm run build`, and Playwright verification now.

### Antigravity · 8:53:35 PM IST · Step 628

> Slice 7 refinements and optional single-field sorting are implemented and locally verified. **Nothing has been committed, pushed, or redeployed.**
>
> ### 1. Files changed and why
> - [src/index.css](file:///d:/filesure-company-search/src/index.css) — Switched `.cell-capital` to `var(--font-sans)` (`Inter Variable`) with `tabular-nums` (eliminating dotted/slashed zeros); widened `.wrap` from `1184px` to `1280px`; removed `.status-sq`, `.status-control-sq`, `.status-option-sq`, `.dataset`, and leftover marker gaps; added `#root` flex-column layout for the non-sticky footer (`.site-footer`), `.summary-count-row`/`.summary-dataset`, and `.sort-control`/`.sort-trigger`/`.sort-listbox` responsive styles with `44px` mobile touch targets and reduced-motion support.
> - [src/Results.tsx](file:///d:/filesure-company-search/src/Results.tsx) — Removed the colored square marker from `.status-indicator` while preserving exact status labels and semantic colors.
> - [src/components/StatusDropdown.tsx](file:///d:/filesure-company-search/src/components/StatusDropdown.tsx) — Removed `.status-control-sq` and `.status-option-sq` while preserving closed-trigger tints/borders, open-menu semantic text colors, checkmarks, and full keyboard/ARIA behavior.
> - [src/components/CinInfoPopover.tsx](file:///d:/filesure-company-search/src/components/CinInfoPopover.tsx) — Added fine-pointer desktop hover activation (`170ms` open delay, `150ms` close delay, pointer transfer into popover without dismissal), `:focus-visible` discoverability, click-to-pin promotion (clicking a hover- or focus-opened popover keeps it open instead of closing), timer cleanup on unmount, `Escape` dismissal using `pointerOnTriggerRef` so stationary trigger hover does not reopen while popover hover does not lock future hovers, and `instanceof Node` guards on `relatedTarget`.
> - [src/components/SortDropdown.tsx](file:///d:/filesure-company-search/src/components/SortDropdown.tsx) *(new)* — Dependency-free accessible single-select listbox (`Default order`, `Capital: high to low`, `Capital: low to high`, `Newest incorporated`, `Oldest incorporated`) plus pure non-mutating `sortResults()` helper with viewport-aware alignment on narrow screens (`320px`).
> - [src/App.tsx](file:///d:/filesure-company-search/src/App.tsx) — Removed header `.dataset` badge; added quiet inline `· Fictional dataset` disclosure inside `.summary-count-row`; added minimal non-sticky `<footer>` (`FileSure · Company Search` + `Uses 600 fictional company records. Not connected to any official company registry.`); wired `sortMode` post-filter and pre-pagination (`<Analytics />` preserved untouched).
> - [src/App.test.tsx](file:///d:/filesure-company-search/src/App.test.tsx) — Added 6 focused test cases covering numeric capital & ISO date sorting, deterministic tie-breaking, pre-pagination sorting & page-1 reset, `Clear filters`/CIN-suggestion/single-record preservation, `SortDropdown` keyboard/`Escape`/`/` suppression, markerless status accessibility, header removal + footer rendering, and `CinInfoPopover` hover/transfer/`Escape`/pin/tap.
> - [Design.md](file:///d:/filesure-company-search/Design.md), [Spec.md](file:///d:/filesure-company-search/Spec.md), [README.md](file:///d:/filesure-company-search/README.md) — Updated to v2.1 / v1.1 for Slice 7 changes and new `104`-test baseline while preserving historical pre-Slice-7 local and live PageSpeed audit results verbatim.
>
> **Untouched:** `companies.csv`, `src/search/*`, `src/data/companies.ts`, `src/components/StateCombobox.tsx`, `package.json`, `package-lock.json`, `vercel.json`, `public/*`. *(Synced `node_modules` via `npm ci` first to pick up `@vercel/analytics` from remote PR #1.)*
>
> ### 2. Notable implementation decisions & bugs caught during verification
> - **Sort control visibility:** Hidden when `filteredResults.length <= 1` or during `SuggestedCin`/`IncompleteCin` states (keeping exact-CIN and amber uncertainty layouts uncluttered), while retaining `sortMode` state so returning to multi-result queries restores the user's chosen order.
> - **Bug caught by unit test:** `CinInfoPopover` initially called `contains(event.relatedTarget as Node)` without checking `instanceof Node`, which throws a `TypeError` if `relatedTarget` is `window` (e.g. pointer leaving the viewport). Fixed across all three handlers.
> - **Bug caught by real-browser verification:** Pressing `Escape` while hovering inside the popover left `suppressHoverRef` stuck `true` because unmounting skipped `onPointerLeave`. Replaced with `pointerOnTriggerRef` so suppression applies only while the pointer is actually on the trigger.
> - **Minor deviation:** Did not alter `Spec.md` §21's Non-Goals list because sorting was never listed there — only added optional single-field sorting under §11.5 and §22.
>
> ### 3. Sorting precedence and behavior
> ```text
> Dataset → Existing search & ranking → State/Status filters → sharedIdentities() → Optional sortResults() → Pagination (20/page) → Render
> ```
> - Capital sorts numerically via `paid_up_capital_inr`; dates sort chronologically via ISO `incorporated` strings (`localeCompare`).
> - Equal values preserve exact original ranked order via original-index tie-breaker (`cmp || a.index - b.index`).
> - Changing sort resets pagination to page 1; `Clear filters` and query/filter changes preserve `sortMode`.
> - Duplicate-name counts, former-name cues, exact/partial/incomplete/suggested CIN safety, and diff highlighting remain unchanged.
>
> ### 4. Accessibility & browser verification (Playwright + headless Chromium)
> - **Zero horizontal overflow:** `320×640`, `375×812`, `430×932`, `768×1024`, `1024×768`, `1280×800`, `1440×900`, `1920×1080`, and `320×640` with Sort open (listbox sits cleanly at `x: 12..228`).
> - **Fonts & markers:** `.cell-capital` computes to `"Inter Variable"` with `tabular-nums`; CINs remain `"JetBrains Mono"`; `0` external font requests; `0` `.status-sq`/`.status-control-sq`/`.status-option-sq` elements.
> - **Layout:** `.wrap` is `1280px` at both `1440px` and `1920px`; `8` complete rows visible above the fold at `1440×900` (`firstRowTop: 301`, `firstRowHeight: 66`); no-results footer bottom aligns at `900px`.
> - **Interactions:**
>   - CIN popover: `openImmediately: false`, `openAfterDelay: true`, `staysOpenInPopover: true`, `closedAfterEscape: true`, `reopensAfterLeave: true`, `closesAfterLeave: true`, `mobileTapOpensPopover: true`.
>   - `StateCombobox` deletion regression: `Delhi` (`70` companies) → `Ctrl+A` + `Delete` + blur → `All states` (`600` companies).
>   - `SortDropdown` keyboard (`ArrowDown`, `End`, `Enter`, `Escape`) & `/` shortcut suppression verified.
> - **`axe-core`:** `0` violations on default browse and Sort-open states.
> - **Console/network:** `0` app-origin console errors, `0` page errors, `0` non-analytics HTTP 4xx/5xx responses (ignored local `/_vercel/insights` 404 from `vite preview`).
> - **Static assets in `dist/`:** `404.html`, `robots.txt`, and `og-preview.png` all present.
>
> ### 5. Tests & production build
> - `npm test`: **3 test files, 104 passed, 0 failed** (`searchCompanies.test.ts`: 17, `slice3.test.ts`: 34, `App.test.tsx`: 53).
> - `npm run build` (`tsc --noEmit && vite build`): **passed** (`dist/assets/index-DjQZeL3p.js` `388.32 kB` raw / `100.30 kB` gzip; `dist/assets/index-Di-v0ZTt.css` `29.29 kB` raw / `6.68 kB` gzip).
>
> ### 6. Screenshots reviewed (`design-review/final-refinement/`, gitignored)
> All 12 captures generated and visually inspected — no clipping, overlap, or regressions found:
> - [desktop-1440.png](file:///d:/filesure-company-search/design-review/final-refinement/desktop-1440.png), [desktop-1920.png](file:///d:/filesure-company-search/design-review/final-refinement/desktop-1920.png), [desktop-sort-open.png](file:///d:/filesure-company-search/design-review/final-refinement/desktop-sort-open.png), [capital-descending.png](file:///d:/filesure-company-search/design-review/final-refinement/capital-descending.png), [date-newest.png](file:///d:/filesure-company-search/design-review/final-refinement/date-newest.png), [cin-hover-desktop.png](file:///d:/filesure-company-search/design-review/final-refinement/cin-hover-desktop.png)
> - [status-dropdown.png](file:///d:/filesure-company-search/design-review/final-refinement/status-dropdown.png), [mobile-375.png](file:///d:/filesure-company-search/design-review/final-refinement/mobile-375.png), [mobile-320-sort.png](file:///d:/filesure-company-search/design-review/final-refinement/mobile-320-sort.png), [footer-desktop.png](file:///d:/filesure-company-search/design-review/final-refinement/footer-desktop.png), [footer-mobile.png](file:///d:/filesure-company-search/design-review/final-refinement/footer-mobile.png), [no-results-footer.png](file:///d:/filesure-company-search/design-review/final-refinement/no-results-footer.png)
>
> ### 7. What was not run / remaining caveats
> - **Not run in this pass:** local Lighthouse re-run (previous local & live PageSpeed scores remain clearly labeled historical in `README.md`), Firefox/WebKit checks (only Chromium installed), real mobile device testing, and live NVDA/VoiceOver screen-reader testing.
> - **Note:** `design-review/final-refinement/` is gitignored per commit `64aaf30`, so screenshots remain local only. Let me know once you've reviewed and are ready to commit, push, and redeploy.
