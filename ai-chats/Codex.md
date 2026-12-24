# FileSure

> [Spec.md](Spec.md) [companies.csv](companies.csv) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) Okay, read that spec.md and companies.csv and build only slice 1. Don't add any search or filters yet. Add the slice 1 test also, the T01 to T06. Run that test and build and show me the output.

<details><summary>4 previous messages</summary>

> I’ll use the ponytail skill to keep this to Slice 1 and its six specified tests, then run the tests and build.
>
> <details><summary>Created 13 files</summary>
>
> - Wrote `./.gitignore` (+3 -0)
> - Wrote `./index.html` (+12 -0)
> - Wrote `./package.json` (+33 -0)
> - Wrote `./postcss.config.js` (+6 -0)
> - Wrote `./scripts/prepare-data.mjs` (+40 -0)
> - Wrote `./src/App.test.tsx` (+45 -0)
> - Wrote `./src/App.tsx` (+43 -0)
> - Wrote `./src/data/companies.ts` (+20 -0)
> - Wrote `./src/index.css` (+7 -0)
> - Wrote `./src/main.tsx` (+5 -0)
> - Wrote `./tailwind.config.js` (+5 -0)
> - Wrote `./tsconfig.json` (+14 -0)
> - Wrote `./vite.config.ts` (+4 -0)
>
> </details>
>
> The foundation and six acceptance tests are in place. The data conversion runs before development, testing and production builds, and the directory displays the first 20 companies in deterministic order. I’m installing the dependencies now.
>
> All six tests passed, and TypeScript and the production build succeeded. I’ll also check that the development server starts and serves the app.
</details>

## Slice 1 — Complete ✅

Implemented the React, TypeScript, Vite and Tailwind foundation, including:

- Reproducible CSV-to-JSON conversion with data validation.
- All 600 company records preserved.
- Deterministic alphabetical ordering.
- Responsive company directory displaying the first 20 records.

## Test results

| Test | Expected result | Outcome |
|---|---|---|
| T01 | 600 records | PASS |
| T02 | 600 unique CINs | PASS |
| T03 | 424 distinct names | PASS |
| T04 | 90 populated former names | PASS |
| T05 | 600 total, 20 visible | PASS |
| T06 | Deterministic alphabetical ordering | PASS |

**Actual `npm test` output**

```text
✓ src/App.test.tsx (6 tests) 381ms

Test Files  1 passed (1)
Tests       6 passed (6)
Duration    13.83s
```

## Build output

```text
Validated and generated 600 companies (600 unique CINs).

vite v6.4.6 building for production...
✓ 30 modules transformed.

dist/index.html                  0.41 kB
dist/assets/index-CBNmykPU.css    7.29 kB
dist/assets/index-4rOtMJo_.js   349.92 kB

✓ built in 5.51s
```

Strict TypeScript checking passed. The development server also started and returned HTTP 200.

**[Open the running application](http://127.0.0.1:5173/)**

### Key files

- [Data validation](scripts/prepare-data.mjs)
- [Company definitions and ordering](src/data/companies.ts)
- [Company directory](src/App.tsx)
- [T01–T06 tests](src/App.test.tsx)

**Scope:** Search, filters and pagination remain deferred. Manual desktop and mobile visual verification is pending.

> Slice 1 has passed independent review with two minor issues. Read SPEC.md and the existing implementation before making changes.\
> \
> Address only the following:\
> \
> 1\. Missing data integrity tests\
> &#x20;  \- Verify the exact set of 10 states.\
> &#x20;  \- Verify the exact set of 4 statuses.\
> &#x20;  \- Verify the status distribution:\
> &#x20;    Active: 339\
> &#x20;    Amalgamated: 91\
> &#x20;    Strike Off: 85\
> &#x20;    Under Liquidation: 85\
> &#x20;  \- Use explicit expected values so the tests can detect accidental data changes.\
> \
> 2\. Brittle UI test selector\
> &#x20;  \- App.test.tsx currently identifies CINs using the p.font-mono selector.\
> &#x20;  \- Replace this with a stable semantic or test-specific identifier that does not depend on CSS styling.\
> &#x20;  \- Preserve the existing test's purpose and assertions.\
> \
> 3\. Repository and configuration verification\
> &#x20;  \- Confirm strict TypeScript mode is enabled.\
> &#x20;  \- Confirm companies.csv and SPEC.md are tracked.\
> &#x20;  \- Ensure package-lock.json is included in the intended commit.\
> &#x20;  \- Verify that node_modules and dist are ignored.\
> &#x20;  \- Verify that generated companies.json can be reproduced from the original CSV.\
> \
> After making the changes, run:\
> \- npm test\
> \- npm run build\
> \- git status -u\
> \
> Report:\
> \- Files modified and reasons.\
> \- Actual code diff, including changes to untracked files if applicable.\
> \- Complete test and build output.\
> \- Repository and configuration verification results.\
> \- Any remaining concerns or deviations from SPEC.md.\
> \
> Keep changes minimal. Do not weaken existing tests, introduce dependencies, refactor unrelated code, commit changes, or start Slice 2.

<details><summary>2 previous messages</summary>

> I’ll review the specification and current Slice 1 implementation, then make the two targeted fixes and verify the repository and build. I’m continuing with the ponytail skill.
>
> <details><summary>Edited 2 files</summary>
>
> - Wrote `./src/App.test.tsx` (+26 -1)
> - Wrote `./src/App.tsx` (+1 -1)
>
> </details>
</details>

## Slice 1 review corrections — PASS ✅

Both minor issues have been resolved. All nine tests pass, and the production build succeeds.

### 1. Files modified

| File | Change |
|---|---|
| [App.test.tsx](src/App.test.tsx) | Added three data integrity tests and updated the CIN selector. |
| [App.tsx](src/App.tsx) | Added a stable `data-testid="company-cin"` attribute. |

### 2. Actual code diff

Both files are currently untracked. This diff was generated against copies of their previous versions.

**`src/App.tsx`**

```diff
- <p className="mt-1 break-all font-mono text-sm text-slate-600">{company.company_number}</p>
+ <p data-testid="company-cin" className="mt-1 break-all font-mono text-sm text-slate-600">{company.company_number}</p>
```

**`src/App.test.tsx`**

```diff
+  it('preserves the exact set of 10 states', () => {
+    expect(new Set(companies.map(company => company.state))).toEqual(new Set([
+      'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Rajasthan',
+      'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
+    ]));
+  });
+
+  it('preserves the exact set of 4 statuses', () => {
+    expect(new Set(companies.map(company => company.status))).toEqual(new Set([
+      'Active', 'Amalgamated', 'Strike Off', 'Under Liquidation',
+    ]));
+  });
+
+  it('preserves the expected status distribution', () => {
+    const expected = {
+      Active: 339,
+      Amalgamated: 91,
+      'Strike Off': 85,
+      'Under Liquidation': 85,
+    };
+    for (const [status, count] of Object.entries(expected)) {
+      expect(companies.filter(company => company.status === status)).toHaveLength(count);
+    }
+  });
```

Existing T05 selector change:

```diff
-    expect(rows.map(row => row.querySelector('p.font-mono')?.textContent)).toEqual(
+    expect(rows.map(row => row.querySelector('[data-testid="company-cin"]')?.textContent)).toEqual(
       alphabeticCompanies.slice(0, 20).map(company => company.company_number)
     );
```

All existing T01–T06 assertions have been preserved.

### 3. Complete test output

`npm test`

```text
> filesure-company-search@0.1.0 pretest
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 test
> vitest run

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/App.test.tsx (9 tests) 524ms
   ✓ Slice 1 — data integrity and browsing > T05 displays 600 total companies and the first 20 records 427ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  21:53:20
   Duration  15.77s (transform 471ms, setup 0ms, collect 1.11s, tests 524ms, environment 8.73s, prepare 711ms)
```

Exit code: **0**

### 4. Complete build output

`npm run build`

```text
> filesure-company-search@0.1.0 prebuild
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 build
> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 30 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-CBNmykPU.css    7.29 kB │ gzip:  2.11 kB
dist/assets/index-BUKy4yHv.js   349.95 kB │ gzip: 86.88 kB
✓ built in 6.68s
```

Exit code: **0**

### 5. Repository and configuration verification

| Verification | Result |
|---|---|
| TypeScript `strict: true` | ✅ Confirmed |
| `companies.csv` tracked | ✅ Confirmed |
| `Spec.md` tracked | ✅ Confirmed |
| Original CSV and specification unchanged | ✅ Confirmed |
| `package-lock.json` exists and matches dependencies | ✅ Confirmed |
| `node_modules/` ignored | ✅ Confirmed |
| `dist/` ignored | ✅ Confirmed |
| Generated JSON ignored | ✅ Confirmed |
| CSV-to-JSON reproducibility | ✅ Confirmed |
| All seven source fields preserved across 600 records | ✅ Confirmed |

The generated JSON produced identical SHA-256 hashes before testing, after testing and after building.

```text
B2088D9130340748DC10AC3EDD52920F3E6DC0082D45A4118E41ACA6568FCB8A
```

### 6. Git status

Actual `git status -u` output:

```text
On branch main
Your branch is up to date with 'origin/main'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .gitignore
        index.html
        package-lock.json
        package.json
        postcss.config.js
        scripts/prepare-data.mjs
        src/App.test.tsx
        src/App.tsx
        src/data/companies.ts
        src/index.css
        src/main.tsx
        tailwind.config.js
        tsconfig.json
        vite.config.ts

nothing added to commit but untracked files present (use "git add" to track)
```

**Repository concern:** `package-lock.json` is present, valid and eligible for the intended Slice 1 commit. It remains untracked along with the other Slice 1 implementation files, pending staging.

### 7. Final assessment

**PASS — Both review issues resolved.**

No new specification deviations identified. No dependencies added, unrelated refactoring performed or commits created.

Slice 2 remains untouched. Manual visual verification was outside this correction's scope.

> [Spec.md](Spec.md) [companies.csv](companies.csv) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) Hey, slice one is committed, now implement only slice two from the spec.md. Don't add any typo tolerance, CI search, or fillers yet. Add the slice two test also and run npm test and npm run build and show me the output also.

<details><summary>4 previous messages</summary>

> I’ll use the ponytail skill for Slice 2, keeping the existing directory and adding deterministic name matching, ranking, and former-name explanations. I’ll check the exact acceptance cases before implementing.
>
> <details><summary>Created 3 files, edited 2 files</summary>
>
> - Wrote `./src/App.tsx` (+20 -6)
> - Wrote `./src/search/normalise.ts` (+11 -0)
> - Wrote `./src/search/searchCompanies.ts` (+79 -0)
> - Wrote `./src/App.test.tsx` (+58 -1)
> - Wrote `./src/search/searchCompanies.test.ts` (+126 -0)
>
> </details>
>
> The initial run passed all 29 tests, including the existing Slice 1 tests. I’m checking the ranking edge cases and final diff before concluding.
>
> <details><summary>Edited 2 files</summary>
>
> - Wrote `./src/search/normalise.ts` (+2 -2)
> - Wrote `./src/search/searchCompanies.test.ts` (+10 -2)
>
> </details>
</details>

## Slice 2 — Complete ✅

Implemented deterministic company-name search across all 600 companies.

- Case, whitespace, punctuation and legal abbreviation normalisation.
- Current and former-name matching.
- Phrase prefixes, partial words and reordered query words.
- Deterministic relevance ranking and tie-breaking.
- CIN-based deduplication.
- Visible former-name match explanations.

### Tests

| Acceptance criteria | Result |
|---|---|
| T08–T22 — Name search and ranking | ✅ Pass |
| T57 — Deterministic ordering | ✅ Pass |
| T60–T62 — Company identity and match explanations | ✅ Pass |
| Existing Slice 1 tests | ✅ Pass |

**20 new tests, 29 total.**

### `npm test` output

```text
Validated and generated 600 companies (600 unique CINs).

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/search/searchCompanies.test.ts (17 tests) 174ms
 ✓ src/App.test.tsx (12 tests) 528ms

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  22:05:57
   Duration  6.50s
```

Exit code: **0**

### `npm run build` output

```text
Validated and generated 600 companies (600 unique CINs).

> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 33 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-DPxw6AOQ.css    7.98 kB │ gzip:  2.28 kB
dist/assets/index-BvFOEPNn.js   351.64 kB │ gzip: 87.87 kB
✓ built in 3.80s
```

Exit code: **0**

### Files changed

| File | Purpose |
|---|---|
| [normalise.ts](src/search/normalise.ts) | Name normalisation |
| [searchCompanies.ts](src/search/searchCompanies.ts) | Matching, ranking and deduplication |
| [searchCompanies.test.ts](src/search/searchCompanies.test.ts) | Search regression tests |
| [App.tsx](src/App.tsx) | Search input and match explanations |
| [App.test.tsx](src/App.test.tsx) | Search interface tests |

**Scope:** Typo tolerance, CIN search, filters and pagination remain deferred. The interface displays the first 20 ranked results alongside the total match count.

No dependencies added. Changes are uncommitted. Slice 2 is ready for independent review.

> [Spec.md](Spec.md) [companies.csv](companies.csv) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) Hey, slice two is committed. Now implement only slice three from spec.md. Also fix the single character search issue, so that M only does prefix matching instead of matching limited in all the 600 companies. Also add the test for the real typo cases and all the CIN cases. Run npm test and npm run build and show me the output also.

<details><summary>5 previous messages</summary>

> I’ll use the ponytail skill to keep this to Slice 3 and the single-character fix. I’ll check the spec’s typo and CIN examples against the CSV before editing.
>
> The CSV has 33 companies whose current or former name starts with M. I’ll use that count to guard against the `Limited` bug. I’ll also test that a 20-character CIN prefix is labelled incomplete and that suggested corrections preserve the typed input.
>
> <details><summary>Created 2 files, edited 3 files</summary>
>
> - Wrote `./src/search/editDistance.ts` (+25 -0)
> - Wrote `./src/search/searchCompanies.ts` (+69 -15)
> - Wrote `./src/App.tsx` (+22 -6)
> - Wrote `./src/App.test.tsx` (+29 -1)
> - Wrote `./src/search/slice3.test.ts` (+91 -0)
>
> </details>
>
> All 60 tests passed on the first run. I found one more single-character edge case in review. A lone digit could match anywhere in the registration number, so I’ll apply the prefix rule there too and rerun both checks.
>
> <details><summary>Edited 2 files</summary>
>
> - Wrote `./src/search/searchCompanies.ts` (+3 -1)
> - Wrote `./src/search/slice3.test.ts` (+1 -0)
>
> </details>
</details>

## Slice 3 — Complete ✅

Implemented typo tolerance, CIN search and input validation according to Spec.md.

### Features implemented

- Word-level spelling correction with insertion, deletion, substitution and adjacent transposition support.
- Conservative typo fallback when direct matches are absent.
- Exact and partial CIN search.
- Clearly labelled CIN correction suggestions.
- Incomplete CIN detection.
- 150-character input limit with helpful feedback.

**Single-character search fixed.** Searching `M` now returns 33 companies whose current or former names start with M, instead of all 600 companies.

### Test results

| Acceptance criteria | Result |
|---|---|
| T23–T28 — Real typo cases | ✅ Pass |
| T29 — Single-character prefix | ✅ Pass |
| T30 — Irrelevant suggestion prevention | ✅ Pass |
| T31–T35 — Exact and partial CIN | ✅ Pass |
| T36–T38 — CIN corrections | ✅ Pass |
| T51–T54 — Input validation | ✅ Pass |
| Existing Slice 1 and 2 tests | ✅ Pass |

Additional regression tests cover CIN insertions, deletions, transpositions, multiple registration matches and correction thresholds.

**31 new tests. 60 total. All passed.**

### `npm test` output

```text
> filesure-company-search@0.1.0 pretest
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 test
> vitest run

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/search/searchCompanies.test.ts (17 tests) 224ms
 ✓ src/search/slice3.test.ts (27 tests) 251ms
 ✓ src/App.test.tsx (16 tests) 936ms

 Test Files  3 passed (3)
      Tests  60 passed (60)
   Start at  22:27:14
   Duration  7.02s (transform 518ms, setup 0ms,
   collect 1.06s, tests 1.41s, environment 3.13s,
   prepare 1.18s)
```

Exit code: **0**

### `npm run build` output

```text
> filesure-company-search@0.1.0 prebuild
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 build
> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 34 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-CRcIJuIC.css    8.09 kB │ gzip:  2.30 kB
dist/assets/index-LeqY__xf.js   354.48 kB │ gzip: 89.15 kB
✓ built in 4.23s
```

Exit code: **0** — Strict TypeScript checking passed.

### Files changed

| File | Purpose |
|---|---|
| [editDistance.ts](src/search/editDistance.ts) | Bounded spelling correction |
| [searchCompanies.ts](src/search/searchCompanies.ts) | Typo fallback, CIN matching and prefix fix |
| [slice3.test.ts](src/search/slice3.test.ts) | 27 search regression tests |
| [App.tsx](src/App.tsx) | Correction suggestions and validation feedback |
| [App.test.tsx](src/App.test.tsx) | Four additional interface tests |

### Scope and limitations

- No new dependencies or commits.
- Filters and pagination remain deferred to Slice 4.
- Manual browser verification remains pending.

**Slice 3 is ready for independent review.**

> [Spec.md](Spec.md) [companies.csv](companies.csv) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) Slice 3 is complete and committed. Independent review identified two areas requiring improvement and one minor UI wording issue.\
> \
> Read SPEC.md and the existing implementation before making changes.\
> \
> 1\. Refine CIN detection.\
> \
> The current searchCompanies.ts implementation routes every query containing a digit to CIN search using /\d/.test(cin).\
> \
> This incorrectly prevents typo-tolerant name searches such as:\
> \- Manth4n Logistics\
> \- Aar0han Foods\
> \
> Refine query classification to distinguish plausible CIN identifiers and numeric registration fragments from ordinary company-name queries containing accidental digits.\
> \
> Preserve all existing exact, partial, incomplete and approximate CIN behaviours, including insertion, deletion, substitution, transposition, lowercase and whitespace handling.\
> \
> Do not make CIN detection so restrictive that it rejects legitimate one-character CIN mistakes.\
> \
> Add regression tests for both digit-containing company-name examples and verify that the intended companies appear with approximate name-match classifications.\
> \
> 2\. Strengthen single-character search regression coverage.\
> \
> The existing implementation has corrected the previous M query issue. Preserve beginning-of-name matching for single-character queries across current and former names.\
> \
> Add tests using the independently verified dataset counts:\
> \- M: 33 distinct companies\
> \- A: 19 distinct companies\
> \- L: 27 distinct companies\
> \
> Verify that L does not match every company merely because its name contains Limited.\
> \
> 3\. Correct singular result wording.\
> \
> Display "Showing 1 of 1 company" when exactly one company matches. Preserve appropriate plural wording for multiple results.\
> \
> Keep all changes minimal and independently testable.\
> \
> Do not weaken existing tests, introduce dependencies, alter the agreed ranking hierarchy, or begin Slice 4.\
> \
> After implementation, run:\
> \- npm test\
> \- npm run build\
> \- git status -u\
> \- git diff\
> \
> Report the actual code diff, complete test and build output, and any remaining limitations.\
> \
> Do not commit the changes yet. I will submit the evidence for independent review first.

<details><summary>3 previous messages</summary>

> I’ll use the ponytail skill to keep the patch focused on CIN detection, single-character coverage, and result wording. I’ll check the committed code and CSV first, then collect the full diff and command output for review.
>
> <details><summary>Edited 4 files</summary>
>
> - Wrote `./src/App.test.tsx` (+1 -0)
> - Wrote `./src/App.tsx` (+1 -1)
> - Wrote `./src/search/searchCompanies.ts` (+4 -1)
> - Wrote `./src/search/slice3.test.ts` (+16 -4)
>
> </details>
>
> All 66 tests passed. The two digit-containing queries found all seven Manthan Logistics and both Aarohan Foods current-name records as approximate matches. The CSV also confirmed the 33, 19, and 27 distinct-company counts for M, A, and L. I’ll run the build and capture the Git evidence now.
</details>

## Slice 3 review corrections — PASS ✅

All three requested improvements are implemented. **66 tests passed, and the production build succeeded.**

### 1. Changes and verification

| Requirement | Verified result |
|---|---|
| `Manth4n Logistics` | 7 intended current-name companies, classified as approximate |
| `Aar0han Foods` | 2 intended current-name companies, classified as approximate |
| `M` | 33 distinct companies |
| `A` | 19 distinct companies |
| `L` | 27 distinct companies |
| Existing CIN cases | All passing |
| Missing initial CIN letter | Correct suggestion |
| Mistyped first CIN digit | Correct suggestion |
| Singular result wording | `Showing 1 of 1 company` |
| Plural result wording | Existing plural tests passing |

The CIN classifier now recognises numeric registration fragments, valid dataset prefixes and near-complete identifiers. All 600 supplied CINs contain 15 digits, so allowing at least 14 digits in a 20–22-character identifier accommodates single-character mistakes.

### 2. Actual code diff

[Download the complete Git diff for independent review](C:/Users/user/AppData/Local/Temp/filesure-slice3-f36496f-review.diff)

#### [searchCompanies.ts](src/search/searchCompanies.ts)

```diff
-  if (/\d/.test(cin)) return searchCin(cin);
+  // Supplied CINs contain 15 digits. One edit can remove or replace one of them.
+  const nearCin = cin.length >= 20 && cin.length <= 22 && cin.replace(/\D/g, '').length >= 14;
+  const prefix = /^[A-Z]\d/.test(cin) && alphabeticCompanies.some(company => company.company_number.startsWith(cin));
+  if (/^\d+$/.test(cin) || nearCin || prefix) return searchCin(cin);
```

#### [slice3.test.ts](src/search/slice3.test.ts)

```diff
-  it('T29 only matches M at the start of a current or former name', () => {
-    const results = searchCompanies('M');
-    expect(results).toHaveLength(33);
+  it.each([
+    ['Manth4n Logistics', 'Manthan Logistics', 7],
+    ['Aar0han Foods', 'Aarohan Foods', 2],
+  ])('treats %s as a name typo', (query, target, count) => {
+    const hits = searchCompanies(query).filter(({ company }) => company.name.startsWith(target));
+    expect(hits).toHaveLength(count);
+    for (const { match } of hits) expect(match?.category).toBe(MatchCategory.ApproximateCurrent);
+  });
+
+  it.each([['M', 33], ['A', 19], ['L', 27]])('T29 only matches %s at the start of a current or former name', (letter, count) => {
+    const results = searchCompanies(letter);
+    expect(results).toHaveLength(count);
+    expect(new Set(results.map(({ company }) => company.company_number)).size).toBe(count);
     for (const { match } of results) {
-      expect(match?.source !== 'cin' && match?.matchedName.startsWith('M')).toBe(true);
+      expect(match?.source !== 'cin' && match?.matchedName.startsWith(letter)).toBe(true);
       expect([MatchCategory.CurrentPrefix, MatchCategory.FormerPrefix]).toContain(match?.category);
     }
   });
```

Additional CIN regression cases:

```diff
+    ['Missing initial letter', cin.slice(1), MatchCategory.SuggestedCin],
+    ['Mistyped first digit', 'UX3241UP2023PTC100000', MatchCategory.SuggestedCin],
```

#### [App.tsx](src/App.tsx)

```diff
-          {results.length > 0 && <>Showing {visibleCompanies.length} of {results.length} companies</>}
+          {results.length > 0 && <>Showing {visibleCompanies.length} of {results.length} {results.length === 1 ? 'company' : 'companies'}</>}
```

#### [App.test.tsx](src/App.test.tsx)

```diff
     enterQuery('U63241UP2023PTC100000');
     expect(page.textContent).toContain('Exact CIN match');
+    expect(page.textContent).toContain('Showing 1 of 1 company');
     enterQuery('100000');
```

### 3. Complete `npm test` output

```text
> filesure-company-search@0.1.0 pretest
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 test
> vitest run

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/search/searchCompanies.test.ts (17 tests) 229ms
 ✓ src/search/slice3.test.ts (33 tests) 344ms
 ✓ src/App.test.tsx (16 tests) 1127ms

 Test Files  3 passed (3)
      Tests  66 passed (66)
   Start at  22:44:04
   Duration  9.32s (transform 612ms, setup 0ms, collect 1.12s, tests 1.70s, environment 3.95s, prepare 1.68s)
```

**Exit code 0.** Six additional test cases and one additional UI assertion.

### 4. Complete `npm run build` output

```text
> filesure-company-search@0.1.0 prebuild
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 build
> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 34 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-CRcIJuIC.css    8.09 kB │ gzip:  2.30 kB
dist/assets/index--bcIciAE.js   354.64 kB │ gzip: 89.22 kB
✓ built in 4.61s
```

**Exit code 0.** Strict TypeScript checking passed.

### 5. Complete `git status -u` output

```text
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   src/App.test.tsx
        modified:   src/App.tsx
        modified:   src/search/searchCompanies.ts
        modified:   src/search/slice3.test.ts

no changes added to commit (use "git add" and/or "git commit -a")
```

`git diff --check` also passed. Git reported the existing Windows LF-to-CRLF conversion warnings for the four modified files.

### 6. Remaining limitations

- CIN classification uses the identifier structure verified against the supplied dataset. A future dataset with different CIN structures may require adjustment.
- UI wording was verified through automated DOM tests. Manual browser verification remains pending.

**Scope preserved:** Four existing files modified, zero new dependencies, ranking hierarchy preserved, and Slice 4 untouched.

All changes remain unstaged and uncommitted for independent review.

> [Spec.md](Spec.md) [companies.csv](companies.csv) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) Slice 3 is committed. Now implement only Slice 4 from spec.md, and don't do any final UI polish.That we will do in slice 5.For now add the Slice 4 test for filters, filter conflicts, pagination, and resets. Run npm test and npm run build and show me the output.

<details><summary>3 previous messages</summary>

> I’ll use the ponytail skill to keep Slice 4 focused on filtering, pagination, and recovery. I’ll check the spec’s acceptance cases against the committed app, then run the full tests and build.
>
> The working tree still contains the four Slice 3 review edits. I’ll preserve them and build Slice 4 on top of the current files.
>
> <details><summary>Edited 2 files</summary>
>
> - Wrote `./src/App.tsx` (+21 -4)
> - Wrote `./src/App.tsx` (+19 -0)
> - Wrote `./src/App.test.tsx` (+92 -0)
> - Wrote `./src/App.tsx` (+1 -1)
>
> </details>
</details>

Implemented Slice 4. **All 77 tests passed**, and strict TypeScript checking and the production build succeeded.

State and status filters work together on browsing and ranked search results. When filters hide an exact CIN match, the app explains the conflict. **Clear filters** restores the match and preserves the query. **Clear search** preserves both filters. Changing the query or either filter returns the user to page one.

Added 11 interface tests covering T07, T39–T50, and T55–T56. The pagination test navigated all 30 pages and compared the full sequence of 600 CINs against the expected alphabetical order.

### `npm test`

```text
Validated and generated 600 companies (600 unique CINs).

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/search/searchCompanies.test.ts (17 tests) 248ms
 ✓ src/search/slice3.test.ts (33 tests) 378ms
 ✓ src/App.test.tsx (27 tests) 4203ms
   ✓ Search interface > T07 reaches all 600 companies in alphabetical order across 30 pages  1720ms
   ✓ Search interface > T55–T56 resets the page on query, state, and status changes  369ms

 Test Files  3 passed (3)
      Tests  77 passed (77)
   Start at  23:01:44
   Duration  14.26s (transform 794ms, setup 0ms, collect 1.54s, tests 4.83s, environment 5.51s, prepare 8.14s)
```

### `npm run build`

```text
Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 build
> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 34 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-Bp5YSWMG.css    8.23 kB │ gzip:  2.35 kB
dist/assets/index-CGMu5lVy.js   356.04 kB │ gzip: 89.70 kB
✓ built in 6.33s
```

**Review scope.** Slice 4 touched [App.tsx](./src/App.tsx) and [App.test.tsx](./src/App.test.tsx). The working tree already contained four unstaged Slice 3 review edits, including edits in both files, so the current Git diff includes work from both slices. Interface verification used automated DOM tests.

> [Spec.md](Spec.md) [companies.csv](companies.csv) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) [$unslop](C:/Users/user//.agents/skills/unslop/SKILL.md) ## Additional design refinements\
> \
> Please incorporate the following product-design details where they improve usability and remain consistent with SPEC.md.\
> \
> 1\. On desktop, prefer a cohesive horizontal search and filter toolbar, with the search input receiving approximately 60% of the available width. On mobile, place the search input above two side-by-side filters where space permits.\
> \
> 2\. Implement subtle search-term highlighting for reliably identifiable matching text in registered and former names. Preserve the original displayed names and punctuation. Avoid aggressive colours, misleading fuzzy-match highlighting and unsafe HTML injection.\
> \
> 3\. Refine Copy CIN with a muted Lucide copy icon, blue hover state and brief green checkmark feedback after successful copying. Keep feedback accessible and prevent layout movement.\
> \
> 4\. If straightforward, implement a "/" keyboard shortcut to focus search, with a subtle desktop keyboard hint. Do not intercept typing inside editable controls.\
> \
> 5\. Optimise the results table for professional scanning. Use restrained row hover states, softly rounded status badges, subtle horizontal separators, aligned dates and right-aligned capital with tabular numerals.\
> \
> 6\. Ensure the initial desktop viewport displays several useful company results alongside the search controls. Avoid oversized headings, excessive whitespace and decorative sections that push results below the fold.\
> \
> 7\. Give special attention to the visual distinction between companies sharing identical registered names, states and statuses. Their CIN and incorporation dates must remain immediately readable.\
> \
> Treat these as focused usability refinements. Do not introduce unnecessary dependencies or compromise the existing functionality.\
> \
> If any refinement introduces disproportionate complexity, prioritise correctness, accessibility and visual consistency.
>
> User context
>
> Attachments:
> - Implement Slice 5 — Professional UI, responsive design and accessibility. Read …: `C:/Users/user/.codex/attachments/81c2a5dc-ebad-4870-983d-dd996f5750a9/Pasted text.txt`

<details><summary>6 previous messages</summary>

> I’ll use ponytail and unslop to keep Slice 5 focused on scanning, responsive layout, and accessibility. I’ll read the attached brief and inspect the current screen before editing.
>
> At 1280×800, the current screen fits three complete records. Repeated field labels take up much of each row, and the filters are easy to miss. I’ll follow the direction in your brief.
>
> - **Product** — Compare Indian companies by legal identity.
> - **Character** — Calm, compact, precise.
> - **Visual reference** — A registry with aligned columns and quiet dividers.
> - **Emphasis** — Company names, matched text, and status.
> - **Signature** — A full monospaced CIN with a copy action beside it.
>
> <details><summary>Edited a file</summary>
>
> - Wrote `./src/index.css` (+6 -1)
>
> </details>
>
> The table, mobile cards, and toolbar are in place. The first browser check caught a missing Inter stylesheet in the installed Fontsource version. I’ve switched to the bundled Latin font file and am checking the rendered widths and interaction states.
>
> The first six screenshots showed zero horizontal overflow, but the placeholder cut off on phones and tablet cards left a wide gap between values. I’ll use the unslop pass to fix both, tighten the copy feedback, and check the requested search and recovery scenarios in Chrome.
>
> <details><summary>Edited 3 files</summary>
>
> - Wrote `./src/App.tsx` (+7 -7)
> - Wrote `./src/Results.tsx` (+1 -1)
> - Wrote `./src/index.css` (+14 -1)
>
> </details>
</details>

# Slice 5 — Complete

**81 tests passed. Production build succeeded. All six requested viewport widths were inspected in Chrome.**

The interface now uses a compact registry-style layout designed for comparing companies, identifying duplicate registered names and verifying CINs.

[Download the complete review package, including screenshots and Git diff](C:/Users/user/AppData/Local/Temp/filesure-slice5/review.zip)

## 1. Desktop and mobile previews

### Desktop — 1440px

![Desktop company search](C:/Users/user/AppData/Local/Temp/filesure-slice5/1440.png)

### Mobile — 375px

![Mobile company search](C:/Users/user/AppData/Local/Temp/filesure-slice5/375.png)

### Additional screenshots

| Scenario | Screenshot |
|---|---|
| Original Slice 4 interface | [Before](C:/Users/user/AppData/Local/Temp/filesure-slice5/before.png) |
| Duplicate company names | [Manthan Logistics](C:/Users/user/AppData/Local/Temp/filesure-slice5/case2.png) |
| Combined filters | [Telangana + Active](C:/Users/user/AppData/Local/Temp/filesure-slice5/case3.png) |
| Former-name matches | [Aarohan Foods](C:/Users/user/AppData/Local/Temp/filesure-slice5/case4.png) |
| Long registered name | [Orchidale Electricals](C:/Users/user/AppData/Local/Temp/filesure-slice5/case7.png) |
| Exact CIN | [Exact result](C:/Users/user/AppData/Local/Temp/filesure-slice5/case8.png) |
| Incorrect CIN | [Correction suggestion](C:/Users/user/AppData/Local/Temp/filesure-slice5/case9.png) |
| Typo-tolerant search | [Approximate matches](C:/Users/user/AppData/Local/Temp/filesure-slice5/case10.png) |
| Filter conflict | [Recovery state](C:/Users/user/AppData/Local/Temp/filesure-slice5/case12.png) |
| Final partial page | [Results 41–45](C:/Users/user/AppData/Local/Temp/filesure-slice5/case15.png) |

[View all search scenarios together](C:/Users/user/AppData/Local/Temp/filesure-slice5/cases.png)

## 2. Design improvements

| Area | Implementation |
|---|---|
| Typography | Locally bundled Inter and JetBrains Mono |
| Search toolbar | Approximately 60% search width with two aligned filters |
| Desktop results | Semantic five-column table with restrained hover states |
| Mobile results | Responsive cards using the same underlying records |
| Company identity | Full CIN, readable incorporation date and exact capital |
| Status | Four colour-coded, text-labelled badges |
| Highlighting | Subtle highlighting for direct registered and former-name matches |
| Copy CIN | Lucide icon, accessible label, green success feedback and failure handling |
| Keyboard | `/` shortcut, visible focus rings and predictable focus recovery |
| Pagination | Accurate visible ranges, disabled boundaries and focus recovery |
| Feedback | Distinct exact, approximate, incomplete, empty and filter-conflict states |

Dates use UTC formatting to prevent timezone-related shifts. Capital retains Indian digit grouping and exact rupee values.

## 3. Responsive verification

Actual Chrome screenshots were captured and inspected.

| Viewport | Layout | Horizontal overflow | Identity clipping |
|---|---|---|---|
| [320px](C:/Users/user/AppData/Local/Temp/filesure-slice5/320.png) | Stacked controls and cards | 0px | None detected |
| [375px](C:/Users/user/AppData/Local/Temp/filesure-slice5/375.png) | Side-by-side filters and cards | 0px | None detected |
| [430px](C:/Users/user/AppData/Local/Temp/filesure-slice5/430.png) | Side-by-side filters and cards | 0px | None detected |
| [768px](C:/Users/user/AppData/Local/Temp/filesure-slice5/768.png) | Expanded tablet cards | 0px | None detected |
| [1024px](C:/Users/user/AppData/Local/Temp/filesure-slice5/1024.png) | Desktop table | 0px | None detected |
| [1440px](C:/Users/user/AppData/Local/Temp/filesure-slice5/1440.png) | Desktop table | 0px | None detected |

All 15 requested scenarios were exercised across these six widths, covering **90 scenario and viewport combinations**.

[View the six-width comparison](C:/Users/user/AppData/Local/Temp/filesure-slice5/sizes.png)

## 4. Accessibility checks

| Check | Result |
|---|---|
| Search and filter labels | Passed |
| Semantic table headers | Passed |
| Keyboard shortcut | Passed in Chrome |
| Keyboard focus visibility | Passed in Chrome |
| Clipboard copying | Passed in Chrome |
| Clipboard failure handling | Passed automated test |
| Search clearing and focus recovery | Passed |
| Result-count announcements | Implemented |
| Complete CIN and long-name visibility | Passed viewport checks |
| Reduced motion | Static interactions without decorative animation |

## 5. Unslop polish pass

The `$unslop` skill was available and applied.

Visual inspection identified three issues that were corrected during implementation.

- The original interface displayed approximately three complete records at 1280×800. Repeated field labels were replaced with shared desktop column headers.
- The initial mobile search placeholder was clipped. Narrow screens now accommodate the full placeholder across two lines.
- Tablet cards had excessive horizontal gaps. Supporting information now uses four aligned columns where space permits.

The final design uses restrained blue accents, neutral surfaces, consistent spacing and status-specific colours.

## 6. Files and dependencies

| File | Purpose |
|---|---|
| [App.tsx](./src/App.tsx) | Search controls, feedback, keyboard handling and pagination |
| [Results.tsx](./src/Results.tsx) | New responsive results presentation, formatting, highlighting and copying |
| [index.css](./src/index.css) | Typography, responsive layouts and interaction states |
| [App.test.tsx](./src/App.test.tsx) | Updated interface assertions and additional regression coverage |
| [package.json](./package.json) | Approved dependencies |
| [package-lock.json](./package-lock.json) | Reproducible dependency versions |

Three dependencies were introduced.

| Dependency | Purpose |
|---|---|
| `@fontsource-variable/inter` | Locally hosted interface typography |
| `@fontsource/jetbrains-mono` | Locally hosted CIN typography |
| `lucide-react` | Consistent interface icons |

[Download the actual complete Git diff, including the new Results.tsx file](C:/Users/user/AppData/Local/Temp/filesure-slice5/slice5.diff)

The patch passed `git apply --reverse --check`.

## 7. Complete automated test output

`npm test`

```text
> filesure-company-search@0.1.0 pretest
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 test
> vitest run

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/search/searchCompanies.test.ts (17 tests) 357ms
 ✓ src/search/slice3.test.ts (33 tests) 468ms
 ✓ src/App.test.tsx (31 tests) 6346ms
   ✓ Search interface > T07 reaches all 600 companies in alphabetical order across 30 pages  2363ms
   ✓ Search interface > T55–T56 resets the page on query, state, and status changes  546ms

 Test Files  3 passed (3)
      Tests  81 passed (81)
   Start at  23:53:05
   Duration  15.48s (transform 689ms, setup 0ms, collect 1.62s, tests 7.17s, environment 4.39s, prepare 1.27s)
```

**Exit code 0.**

Four additional automated tests cover pagination ranges, long-name highlighting, accessibility and clipboard behaviour. Existing interface assertions were adapted to the semantic table and revised formatting.

## 8. Complete production build output

`npm run build`

```text
> filesure-company-search@0.1.0 prebuild
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 build
> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 2253 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                               0.41 kB │ gzip:  0.28 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2   21.17 kB
dist/assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff    27.50 kB
dist/assets/inter-latin-wght-normal-B-_oQOMI.woff2           48.37 kB
dist/assets/index-XoKptual.css                               12.12 kB │ gzip:  3.55 kB
dist/assets/index-DDPY5vhc.js                               363.95 kB │ gzip: 93.27 kB
✓ built in 13.00s
```

**Exit code 0.** Strict TypeScript checking passed.

## 9. Git status

`git status -u`

```text
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
        modified:   package-lock.json
        modified:   package.json
        modified:   src/App.test.tsx
        modified:   src/App.tsx
        modified:   src/index.css

Untracked files:
        src/Results.tsx

no changes added to commit
```

`git diff --stat`

```text
 package-lock.json |  40 ++++++++++++++-
 package.json      |   3 ++
 src/App.test.tsx  |  78 ++++++++++++++++++++++++----
 src/App.tsx       | 150 +++++++++++++++++++++++++++++++-----------------------
 src/index.css     | 140 +++++++++++++++++++++++++++++++++++++++++++++++++-
 5 files changed, 333 insertions(+), 78 deletions(-)
```

The standard diff statistics exclude the untracked `Results.tsx`. The downloadable patch includes it.

## 10. Remaining limitations

- Browser verification covered headless Chrome. Physical devices, Safari and Firefox remain unverified.
- Screen-reader testing, dedicated browser zoom testing and a formal WCAG audit remain pending.
- The responsive breakpoint uses 960px based on table content fit. At 320px, filters stack vertically to preserve readability.

**No known functional deviations from Slice 5 requirements.** Changes remain unstaged and uncommitted. Deployment and Slice 6 are deferred.

[Open the running application](http://127.0.0.1:5173/) · [Download independent review evidence](C:/Users/user/AppData/Local/Temp/filesure-slice5/review.zip)

> winget install ResponsivelyApp.ResponsivelyApp

<details><summary>4 previous messages</summary>

> I’ll run the Winget install and verify that Responsively App is registered afterward.
>
> <details><summary>Ran 2 commands</summary>
>
> - Ran `winget install ResponsivelyApp.ResponsivelyApp --exact --accept-package-agreements --accept-source-agreements`
> - Ran `winget search Responsively --accept-source-agreements`
>
> </details>
>
> Winget found version 2.0.1 under the package ID `Responsively.ResponsivelyApp`. The installer is downloading.
>
> <details><summary>Ran 2 commands</summary>
>
> - Ran `winget install --id Responsively.ResponsivelyApp --exact --accept-package-agreements --accept-source-agreements`
> - Ran `winget list --id Responsively.ResponsivelyApp --exact`
>
> </details>
</details>

✅ **Responsively App v2.0.1 installed and verified successfully.**

The correct Winget package ID is `Responsively.ResponsivelyApp`.

You can now launch it from the Windows Start menu.

> ```text
> Before modifying or committing Slice 5, capture the current application for an independent product design review.
>
> Do not change any application code, styling, dependencies or functionality during this task.
>
> Use the existing local application. Prefer Playwright or available browser automation tools for screenshots. If unavailable, use Responsively App or Chrome DevTools.
>
> Wait for all locally bundled fonts to load before capturing screenshots.
>
> ## A. Initial page screenshots
>
> Capture the default company search page at these viewport dimensions:
>
> 1. 1440 × 900 — desktop.png
> 2. 1024 × 768 — laptop.png
> 3. 768 × 1024 — tablet.png
> 4. 430 × 932 — mobile-large.png
> 5. 375 × 812 — mobile-standard.png
> 6. 320 × 640 — mobile-narrow.png
>
> Use viewport screenshots so I can evaluate the first impression, available information above the fold, spacing and visual hierarchy.
>
> ## B. Search scenario screenshots
>
> Capture the following scenarios using a 1440 × 900 desktop viewport:
>
> 7. Search "Manthan Logistics Private Limited" with Telangana and Active filters.
>    Filename: duplicate-companies-desktop.png
>
> 8. Search "Aarohan Foods Pvt Ltd".
>    Filename: former-name-desktop.png
>
> 9. Search "U63241UP2023PTC100001".
>    Filename: cin-correction-desktop.png
>
> 10. Search "xyzabc123".
>     Filename: no-results-desktop.png
>
> 11. Search the exact CIN "U63241UP2023PTC100000" with Karnataka and Active filters.
>     Filename: filter-conflict-desktop.png
>
> ## C. Critical mobile scenarios
>
> 12. Search "Manthan Logistics Private Limited" with Telangana and Active filters at 375 × 812.
>     Filename: duplicate-companies-mobile.png
>
> 13. Search "Orchidale Electricals (India) Private Limited" at 320 × 640.
>     Filename: long-company-name-mobile.png
>
> 14. Search "U63241UP2023PTC100001" at 375 × 812.
>     Filename: cin-correction-mobile.png
>
> ## D. Verification
>
> For each viewport, check:
>
> - Horizontal page overflow.
> - Clipped company names or CINs.
> - Search input and filter alignment.
> - Readability of dates and paid-up capital.
> - Status badge wrapping.
> - Visibility of important company information.
> - Pagination usability.
>
> Save the screenshots as individual PNG files inside:
>
> design-review/before/
>
> Reset the search query, filters and pagination between scenarios.
>
> Do not collage, crop, resize, or artificially enhance screenshots. Capture the actual rendered application.
>
> Provide the saved screenshot paths, viewport dimensions and any observed visual issues.
>
> Do not redesign the application.
> Do not fix identified issues yet.
> Do not commit or push any changes.
>
> Stop after capturing the current design for independent review.
> ```

<details><summary>5 previous messages</summary>

> I’ll capture the 14 original-size PNGs with Playwright, wait for both bundled fonts, and check the layouts and pagination. I’ll use a fresh page for each scenario.
>
> <details><summary>Ran 5 commands</summary>
>
> - Ran `git status -u --short`
> - Ran `rg -n 'font-family|font:|className="cin"|select|table|summary' src/index.css`
> - Ran `Get-ChildItem design-review/before -ErrorAction SilentlyContinue`
> - Ran `(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:5173/ -TimeoutSec 4).Content | Select-Object -First 1`
> - Ran `@'
> from playwright.sync_api import sync_playwright
> from pathlib import Path
> from PIL import Image
> out=Path('design-review/before')
> out.mkdir(parents=True,exist_ok=True)
> dup=('Manthan Logistics Private Limited','Telangana','Active')
> bad=('U63241UP2023PTC100001',)
> cases=[
> ('desktop',1440,900),('laptop',1024,768),('tablet',768,1024),('mobile-large',430,932),('mobile-standard',375,812),('mobile-narrow',320,640),
> ('duplicate-companies-desktop',1440,900,*dup),('former-name-desktop',1440,900,'Aarohan Foods Pvt Ltd'),
> ('cin-correction-desktop',1440,900,*bad),('no-results-desktop',1440,900,'xyzabc123'),
> ('filter-conflict-desktop',1440,900,'U63241UP2023PTC100000','Karnataka','Active'),
> ('duplicate-companies-mobile',375,812,*dup),('long-company-name-mobile',320,640,'Orchidale Electricals (India) Private Limited'),('cin-correction-mobile',375,812,*bad)]
> with sync_playwright() as p:
>  b=p.chromium.launch(channel='chrome',headless=True)
>  ctx=b.new_context(device_scale_factor=1)
>  for name,w,h,*args in cases:
>   page=ctx.new_page()
>   page.set_default_timeout(12000)
>   page.set_viewport_size({'width':w,'height':h})
>   page.goto('http://127.0.0.1:5173/')
>   page.wait_for_selector('code')
>   assert page.locator('nav').inner_text().find('Page 1 of 30')>=0
>   assert page.locator('input').input_value()=='' and all(not s.input_value() for s in page.locator('select').all())
>   page.evaluate("""async()=>{for(const font of ['400 14px "Inter Variable"','600 15px "Inter Variable"','400 13px "JetBrains Mono"']) if(!(await document.fonts.load(font)).length)throw Error(font);await document.fonts.ready}""")
>   if args:
>    page.locator('input').fill(args[0])
>    for el,v in zip(page.locator('select').all(),args[1:]):el.select_option(v)
>    page.locator('h1').click()
>   page.evaluate('window.scrollTo(0,0)')
>   page.evaluate('document.fonts.ready')
>   path=out/(name+'.png')
>   page.screenshot(path=path,full_page=False)
>   with Image.open(path) as im: assert im.size==(w,h) and im.format=='PNG'
>   print(name,page.evaluate("""()=>{const all=s=>Array.from(document.querySelectorAll(s)), visible=s=>all(s).filter(e=>e.getBoundingClientRect().bottom<=innerHeight).length;
>   return [document.documentElement.scrollWidth-innerWidth,all('h2,code,td,.badge').filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).length,all('.badge').filter(e=>e.offsetHeight>30).length,visible('tbody tr'),visible('code'),all('input,select').map(e=>[e.offsetTop,e.offsetWidth,e.offsetHeight]),document.querySelector('input').scrollWidth>document.querySelector('input').clientWidth,document.querySelector('.summary').innerText]}"""))
>   if not args:
>    nav=page.locator('nav')
>    nav.scroll_into_view_if_needed()
>    assert nav.bounding_box()['x']+nav.bounding_box()['width']<=w
>    assert page.get_by_role('button',name='Previous').is_disabled()
>    page.get_by_role('button',name='Next').click()
>    assert '21' in page.locator('.summary').inner_text() and page.locator('.summary').bounding_box()['y']<h
>    page.get_by_role('button',name='Previous').click()
>    assert 'Page 1 of 30' in nav.inner_text()
>   page.close()
>  b.close()
> '@ | python -u -`
>
> </details>
>
> Viewed 14 images
>
> All 14 PNGs are saved, and Previous and Next worked at all six widths. At 320px, the search field shows only part of the Orchidale query, while the result card displays the full name and CIN. I’ll finish checking the desktop scenarios and file list.
>
> <details><summary>Ran a command</summary>
>
> - Ran `git status --short -uall`
>
> </details>
</details>

## Design review capture complete

All **14 original-resolution PNG screenshots** have been captured and visually inspected using Playwright with Chrome.

[Open design-review/before/](./design-review/before/)

Both bundled fonts were loaded before capture. Each scenario started with a fresh page, empty query, default filters and page one.

## A. Initial page screenshots

| Screenshot | Viewport | Complete results above fold |
|---|---|---:|
| [desktop.png](./design-review/before/desktop.png) | 1440 × 900 | 8 |
| [laptop.png](./design-review/before/laptop.png) | 1024 × 768 | 6 |
| [tablet.png](./design-review/before/tablet.png) | 768 × 1024 | 4 |
| [mobile-large.png](./design-review/before/mobile-large.png) | 430 × 932 | 2 |
| [mobile-standard.png](./design-review/before/mobile-standard.png) | 375 × 812 | 2 |
| [mobile-narrow.png](./design-review/before/mobile-narrow.png) | 320 × 640 | 1 |

## B. Desktop search scenarios

All captured at **1440 × 900**.

| Screenshot | Verified result |
|---|---|
| [duplicate-companies-desktop.png](./design-review/before/duplicate-companies-desktop.png) | Two Telangana Active companies |
| [former-name-desktop.png](./design-review/before/former-name-desktop.png) | Two current and two former-name matches |
| [cin-correction-desktop.png](./design-review/before/cin-correction-desktop.png) | Correction warning and suggested CIN |
| [no-results-desktop.png](./design-review/before/no-results-desktop.png) | No-match message |
| [filter-conflict-desktop.png](./design-review/before/filter-conflict-desktop.png) | Filter conflict and clear action |

## C. Critical mobile scenarios

| Screenshot | Viewport |
|---|---|
| [duplicate-companies-mobile.png](./design-review/before/duplicate-companies-mobile.png) | 375 × 812 |
| [long-company-name-mobile.png](./design-review/before/long-company-name-mobile.png) | 320 × 640 |
| [cin-correction-mobile.png](./design-review/before/cin-correction-mobile.png) | 375 × 812 |

## D. Verification results

| Check | Observation |
|---|---|
| Horizontal page overflow | 0px across all 14 captures |
| Registered-name clipping | None detected in results |
| CIN clipping | None detected in results |
| Search and filter alignment | Consistent 48px control heights |
| Dates and capital | Readable across all tested widths |
| Status badges | No wrapping detected |
| Duplicate identification | Both companies distinguishable by CIN, date and capital |
| Pagination | Previous and Next successfully tested at all six widths |
| Screenshot dimensions | All 14 PNG dimensions verified |

## Observed design issues

These are recorded for independent review.

- **320px mobile:** Stacked filters consume considerable vertical space. Only one complete company card fits above the fold.
- **375px and 320px mobile:** The search placeholder wraps onto two lines.
- **Long mobile queries:** The search field has internal horizontal overflow. The Orchidale query is partially visible, although its complete registered name appears in the result card.
- **Search highlighting:** Full-name searches highlight almost every word, including legal suffixes, creating visual competition with identifying details.
- **CIN correction:** The “Did you mean” text occupies a separate line from the suggested CIN.
- **Empty states:** The desktop no-results and filter-conflict views leave substantial unused space. The no-results view relies on the search input's clear icon for recovery.
- **Mobile status indicators:** Status dots disappear at narrower widths, creating a small visual inconsistency across devices.

**Repository safety:** Only the 14 requested screenshot files were added during this task. Application code, styling, dependencies and functionality were preserved. No commits or pushes were made.

Capture is complete and ready for independent review.

> [Design.md](Design.md) [$unslop](C:/Users/user//.agents/skills/unslop/SKILL.md) [$ponytail](C:/Users/user//.agents/skills/ponytail/SKILL.md) [Spec.md](Spec.md)
>
> User context
>
> Attachments:
> - We are continuing Slice 5 of the FileSure Company Search project. The existing …: `C:/Users/user/.codex/attachments/f19784af-01b1-41cc-bde4-0c5141b65ef1/Pasted text.txt`

<details><summary>12 previous messages</summary>

> I’ll read the attached instructions and Design.md, then use unslop and ponytail to guide the Slice 5 work against the saved screenshots.
>
> <details><summary>Ran 17 commands</summary>
>
> - Ran `rg -n '^## ' Spec.md`
> - Ran `git status -sb`
> - Ran `Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/user/.codex/attachments/f19784af-01b1-41cc-bde4-0c5141b65ef1/Pasted text.txt'`
> - Ran `Get-Content -Raw -Encoding UTF8 Design.md`
> - Ran `Get-Content -Encoding UTF8 -Raw src/App.tsx`
> - Ran `Get-Content -Encoding UTF8 -Raw package.json`
> - Ran `Get-Content -Encoding UTF8 -Raw src/App.test.tsx`
> - Ran `Get-Content -Encoding UTF8 -Raw src/Results.tsx`
> - Ran `Get-Content -Encoding UTF8 -Raw src/search/normalise.ts`
> - Ran `Get-Content -Encoding UTF8 -Raw tailwind.config.js`
> - Ran `Get-Content -Encoding UTF8 -Raw src/search/searchCompanies.ts`
> - Ran `Get-Content -Encoding UTF8 -Raw src/index.css`
> - Ran `Get-Content -Encoding UTF8 -Raw Spec.md`
> - Ran `npm test`
> - Ran `Get-ChildItem design-review/before -Name`
> - Ran `rg '49900000' companies.csv | Select-Object -First 1`
> - Ran `(Invoke-WebRequest -UseBasicParsing http://127.0.0.1:5173/ -TimeoutSec 3).StatusCode`
>
> </details>
>
> The baseline passed all 81 tests. The screenshots show that full-name highlighting competes with the dates and CINs, the suggestion count reads like a confirmed match, and phone cards spend too much space around the identifier.
>
> - **Product** — FileSure helps professionals identify the correct legal entity.
> - **Character** — Precise, calm, compact.
> - **Setting** — A pale-blue search area above a white registry table.
> - **Emphasis** — Dates and CINs for repeated names, amber guidance for uncertain identifiers.
> - **Signature** — A count of companies sharing the same registered name, calculated from filtered matches before pagination.
>
> <details><summary>Ran 3 commands</summary>
>
> - Ran ``$content = @'
> import { useEffect, useMemo, useRef, useState } from 'react';
> import { companies } from './data/companies';
> import { MatchCategory, type SearchResult, searchCompanies, searchLimit } from './search/searchCompanies';
> import Results from './Results';
> import { ChevronDown, ChevronLeft, ChevronRight, Database, FileCheck2, Info, ListFilter, Search, SearchX, TriangleAlert, X } from 'lucide-react';
>
> const states = [...new Set(companies.map(company => company.state))].sort();
> const statuses = [...new Set(companies.map(company => company.status))].sort();
> const pageSize = 20;
> const placeholder = 'Search by company name, former name or CIN';
>
> function sharedIdentities(results: SearchResult[]) {
>   const groups = new Map<string, Set<string>>();
>   for (const { company, match } of results) {
>     if (match?.category !== MatchCategory.ExactCurrent && match?.category !== MatchCategory.NormalisedCurrent) continue;
>     const group = groups.get(company.name) ?? new Set<string>();
>     group.add(company.company_number);
>     groups.set(company.name, group);
>   }
>   const shared = [...groups.values()].filter(group => group.size > 1);
>   const cins = new Set(shared.flatMap(group => [...group]));
>   let guidance = '';
>   if (shared.length > 1) guidance = 'Some companies share a registered name.';
>   else if (shared.length === 1) {
>     const count = cins.size === results.length ? `${cins.size} companies` : `${cins.size} of ${results.length} results`;
>     guidance = `${count} share this registered name.`;
>   }
>   return { cins, guidance };
> }
>
> export default function App() {
>   const [query, setQuery] = useState('');
>   const [state, setState] = useState('');
>   const [status, setStatus] = useState('');
>   const [page, setPage] = useState(1);
>   const matches = useMemo(() => searchCompanies(query), [query]);
>   const results = matches.filter(({ company }) =>
>     (!state || company.state === state) && (!status || company.status === status)
>   );
>   const { cins, guidance } = sharedIdentities(results);
>   const category = results[0]?.match?.category;
>   const suggestions = category === MatchCategory.SuggestedCin || category === MatchCategory.IncompleteCin;
>   const pageCount = Math.ceil(results.length / pageSize);
>   const visibleCompanies = results.slice((page - 1) * pageSize, page * pageSize);
>   function changeQuery(value: string) {
>     setQuery(value);
>     setPage(1);
>   }
>   const incomplete = results.some(result => result.match?.category === MatchCategory.IncompleteCin);
>   const conflict = !results.length && matches.length > 0;
>   let title = '';
>   let detail = '';
>   if (query.length > searchLimit) title = `Shorten your search to ${searchLimit} characters or fewer.`;
>   else if (!matches.length && !/[\p{L}\p{N}]/u.test(query)) title = 'Enter a company name or CIN.';
>   else if (conflict) {
>     title = 'No companies match your filters';
>     detail = matches[0].match?.category === MatchCategory.ExactCin
>       ? 'This CIN matches a company outside the selected filters.'
>       : 'Try removing the selected state or status.';
>   } else if (!results.length) {
>     title = 'No companies found';
>     detail = 'Check the spelling, try fewer words or search by former name or CIN.';
>   } else if (suggestions) {
>     title = incomplete ? 'This CIN may be incomplete' : 'No exact CIN found';
>     detail = results.length === 1 ? '1 suggested CIN. Verify the number before using it.'
>       : `${results.length} suggested CINs. Verify the numbers before using them.`;
>   } else if (category === MatchCategory.PartialCin) title = 'Partial CIN matches';
>   else if (category === MatchCategory.ExactCin) title = 'Exact CIN match';
>   else if (category === MatchCategory.ApproximateCurrent || category === MatchCategory.ApproximateFormer) {
>     title = 'Approximate name matches';
>   }
>
>   const [small, setSmall] = useState(false);
>   useEffect(() => {
>     const phone = window.matchMedia?.('(max-width: 639px)');
>     if (!phone) return;
>     const update = () => setSmall(phone.matches);
>     update();
>     phone.addEventListener('change', update);
>     return () => phone.removeEventListener('change', update);
>   }, []);
>
>   const search = useRef<HTMLInputElement>(null);
>   const summary = useRef<HTMLDivElement>(null);
>   const first = (page - 1) * pageSize + 1;
>
>   useEffect(() => {
>     function shortcut(event: KeyboardEvent) {
>       if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
>       if (event.target instanceof HTMLElement && (event.target.isContentEditable ||
>         event.target.closest('input, textarea, select, [role="textbox"]'))) return;
>       event.preventDefault();
>       search.current?.focus();
>     }
>     document.addEventListener('keydown', shortcut);
>     return () => document.removeEventListener('keydown', shortcut);
>   }, []);
>
>   function clearSearch() {
>     changeQuery('');
>     search.current?.focus();
>   }
>
>   function clearFilters() {
>     setState('');
>     setStatus('');
>     setPage(1);
>     search.current?.focus();
>   }
>
>   function goTo(next: number) {
>     setPage(next);
>     summary.current?.focus({ preventScroll: true });
>     summary.current?.scrollIntoView?.({ block: 'start' });
>   }
>
>   const range = results.length === 1 ? '1' : `${first}–${first + visibleCompanies.length - 1} of ${results.length}`;
>   return (
>     <>
>       <header>
>         <div className="wrap flex items-center justify-between">
>           <div className="brand"><FileCheck2 aria-hidden="true" />FileSure</div>
>           <span className="dataset"><Database size={16} aria-hidden="true" />Fictional dataset</span>
>         </div>
>       </header>
>       <main>
>         <div className="band"><div className="wrap">
>         <h1>Company search</h1>
>         <div role="search" className="toolbar">
>           <div className="search-box">
>             <Search size={20} aria-hidden="true" />
>             <input id="company-search" ref={search} type="search" aria-label="Search companies"
>               aria-keyshortcuts="/" value={query} onChange={event => changeQuery(event.target.value)}
>               aria-describedby="search-help" placeholder={small ? 'Name, former name or CIN' : placeholder} />
>             <span id="search-help" className="sr-only">{placeholder}</span>
>             {query ? <button onClick={clearSearch} title="Clear search">
>               <X size={18} aria-hidden="true" /><span className="sr-only">Clear search</span>
>             </button> : <kbd aria-hidden="true">/</kbd>}
>           </div>
>           <Filter label="State" options={states} value={state} onChange={value => { setState(value); setPage(1); }} />
>           <Filter label="Status" options={statuses} value={status} onChange={value => { setStatus(value); setPage(1); }} />
>         </div>
>         </div></div>
>         <div className="wrap">
>         <div className="summary" tabIndex={-1} ref={summary}>
>           <div role="status" aria-atomic="true">
>             {!results.length ? <div className="empty">
>               {conflict ? <ListFilter aria-hidden="true" /> : <SearchX aria-hidden="true" />}
>               <div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>
>             </div> : suggestions ? <div className="warning">
>               <TriangleAlert size={18} aria-hidden="true" />
>               <div><strong>{title}</strong> {detail}</div>
>             </div> : <>
>               <p>Showing <strong>{range}</strong> {results.length === 1 ? 'company' : 'companies'}
>                 {title && <span className="hint">{title}</span>}
>               </p>
>               {guidance && <p className="guidance"><Info size={16} aria-hidden="true" />
>                 <span>{guidance} Check the CIN and incorporation date.</span>
>               </p>}
>             </>}
>           </div>
>           {!matches.length && <button className="recover" onClick={clearSearch}>Clear search</button>}
>           {(state || status) && <button className={conflict ? 'recover' : ''} onClick={clearFilters}>Clear filters</button>}
>         </div>
>         {results.length > 0 && <Results rows={visibleCompanies} query={query} shared={cins} />}
>         {pageCount > 1 && <nav aria-label="Pagination">
>           <button disabled={page === 1} onClick={() => goTo(page - 1)}><ChevronLeft aria-hidden="true" />Previous</button>
>           <span>Page {page} of {pageCount}</span>
>           <button disabled={page === pageCount} onClick={() => goTo(page + 1)}>Next<ChevronRight aria-hidden="true" /></button>
>         </nav>}
>         </div>
>       </main>
>     </>
>   );
> }
>
> function Filter({ label, options, value, onChange }: {
>   label: string; options: string[]; value: string; onChange: (value: string) => void;
> }) {
>   return <label className="filter">
>     <span className="sr-only">{label}</span>
>     <select className={value ? 'selected' : ''} value={value} onChange={event => onChange(event.target.value)}>
>       <option value="">{label === 'State' ? 'All states' : 'All statuses'}</option>
>       {options.map(option => <option key={option}>{option}</option>)}
>     </select>
>     <ChevronDown aria-hidden="true" size={16} />
>   </label>;
> }
> '@
> [IO.File]::WriteAllText((Join-Path (Get-Location) 'src/App.tsx'), $content + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))``
> - Ran ``$content = @'
> import { useEffect, useState } from 'react';
> import { Check, Copy, CopyX, History } from 'lucide-react';
> import { MatchCategory, type SearchResult } from './search/searchCompanies';
> import { normaliseName } from './search/normalise';
>
> const capitalFormat = new Intl.NumberFormat('en-IN', {
>   style: 'currency', currency: 'INR', maximumFractionDigits: 0,
> });
> const dateFormat = new Intl.DateTimeFormat('en-GB', {
>   day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
> });
>
> function CopyCin({ cin }: { cin: string }) {
>   const [feedback, setFeedback] = useState('');
>   useEffect(() => {
>     if (!feedback) return;
>     const timer = setTimeout(() => setFeedback(''), 2200);
>     return () => clearTimeout(timer);
>   }, [feedback]);
>
>   async function copy() {
>     try {
>       await navigator.clipboard.writeText(cin);
>       setFeedback('CIN copied');
>     } catch {
>       setFeedback('Copy failed. Select the CIN to copy it manually.');
>     }
>   }
>
>   const Icon = !feedback ? Copy : feedback === 'CIN copied' ? Check : CopyX;
>   return <div className="cin">
>     <code data-testid="company-cin">{cin}</code>
>     <button aria-label={`Copy CIN ${cin}`} title="Copy CIN" onClick={copy} className={feedback === 'CIN copied' ? 'success' : ''}>
>       <Icon aria-hidden="true" size={16} />
>     </button>
>     <span role="status" className="copy-note">{feedback}</span>
>   </div>;
> }
>
> function highlight(name: string, query: string) {
>   const phrase = normaliseName(query).replace(/\b(private|limited)\b/g, '').trim();
>   if (!phrase) return name;
>   const start = name.toLowerCase().indexOf(phrase);
>   if (start < 0) return name;
>   const end = start + phrase.length;
>   return <>{name.slice(0, start)}<mark>{name.slice(start, end)}</mark>{name.slice(end)}</>;
> }
>
> export default function Results({ rows, query, shared }: { rows: SearchResult[]; query: string; shared: Set<string> }) {
>   return <table aria-label="Companies">
>     <thead><tr>
>       <th scope="col">Company name &amp; CIN</th>
>       <th scope="col">State</th>
>       <th scope="col">Incorporated</th>
>       <th scope="col">Status</th>
>       <th scope="col">Paid-up capital</th>
>     </tr></thead>
>     <tbody>{rows.map(({ company, match }) => {
>       const direct = match && [MatchCategory.CurrentPrefix, MatchCategory.FormerPrefix,
>         MatchCategory.CurrentWords, MatchCategory.FormerWords].includes(match.category);
>       return <tr key={company.company_number} className={shared.has(company.company_number) ? 'shared' : ''}>
>         <td>
>           <h2>{direct && match.source === 'current' ? highlight(company.name, query) : company.name}</h2>
>           {match?.category === MatchCategory.IncompleteCin && <p className="candidate">Suggested CIN · Incomplete input</p>}
>           {match?.category === MatchCategory.SuggestedCin && <p className="candidate">Suggested CIN</p>}
>           <CopyCin cin={company.company_number} />
>           {match?.source === 'former' ? (
>             <p className="former"><History size={14} aria-hidden="true" /><strong>Matched former name</strong> — {direct ? highlight(match.matchedName, query) : match.matchedName}</p>
>           ) : company.old_name && <p>Formerly {company.old_name}</p>}
>         </td>
>         <td><span className="mobile-label" aria-hidden="true">State</span>{company.state}</td>
>         <td><span className="mobile-label" aria-hidden="true">Incorporated</span>
>           <time dateTime={company.incorporated}>{dateFormat.format(new Date(company.incorporated))}</time>
>         </td>
>         <td><span className="mobile-label" aria-hidden="true">Status</span>
>           <span className="badge" data-status={company.status}>{company.status}</span>
>         </td>
>         <td><span className="mobile-label" aria-hidden="true">Paid-up capital</span>
>           {capitalFormat.format(company.paid_up_capital_inr)}
>         </td>
>       </tr>;
>     })}</tbody>
>   </table>;
> }
> '@
> [IO.File]::WriteAllText((Join-Path (Get-Location) 'src/Results.tsx'), $content + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))``
> - Ran `$content = @'
> @import '@fontsource/jetbrains-mono/latin-400.css';
> @font-face {
>   font-family: 'Inter Variable';
>   src: url('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2') format('woff2');
>   font-weight: 100 900;
>   font-display: swap;
> }
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
>
> :root {
>   --blue: #1d4ed8;
>   --line: #dee5ec;
>   --muted: #526174;
>   --ink: #10243a;
>   --cin: #334a61;
>   --edge: #78899e;
>   --tint: #eff6ff;
>   --gap: 12px;
>   --inset: 16px;
>   --radius: 8px;
>   font-family: 'Inter Variable', Arial, sans-serif;
>   color: var(--ink);
>   background: #f7f9fb;
>   font-size: 100%;
> }
> body { font-size: .875rem; }
> .wrap { width: min(1184px, 100% - 64px); margin: auto; }
> header { background: white; border-bottom: 1px solid var(--line); }
> header .wrap { height: 56px; }
> .brand, .dataset, .warning, .cin, nav, button { display: flex; align-items: center; gap: 8px; }
> .brand { font-size: 1.375rem; font-weight: 650; letter-spacing: -.04em; }
> .brand svg { background: var(--blue); color: white; padding: 6px; width: 36px; height: 36px; border-radius: var(--radius); }
> .dataset { color: var(--muted); font-size: .8125rem; }
> main { padding-bottom: 32px; }
> .band { background: #eff5fc; border-bottom: 1px solid var(--line); padding: 20px 0; }
> h1 { font-weight: 600; font-size: 1.875rem; line-height: 1.2; letter-spacing: -.035em; margin-bottom: 16px; }
> .toolbar { display: grid; grid-template-columns: 4fr repeat(2, minmax(184px, 1fr)); gap: var(--gap); }
> .search-box, .filter { position: relative; min-width: 0; display: flex; align-items: center; }
> input, select, nav button {
>   width: 100%; border: 1px solid var(--edge); border-radius: var(--radius);
>   background: white; height: 52px; padding: 0 16px;
> }
> input[type=search] { appearance: none; font-size: 1rem; padding-inline: 48px; border-color: #526b89; box-shadow: 0 2px 4px #10243a0a; }
> input::-webkit-search-cancel-button { display: none; }
> input::placeholder { color: #596981; }
> select { appearance: none; padding-right: 32px; cursor: pointer; font-weight: 500; }
> select.selected { background: var(--tint); color: #153faa; border-color: var(--blue); }
> select option { color: var(--ink); background: white; }
> .search-box > svg, .filter svg, kbd { position: absolute; pointer-events: none; color: var(--muted); }
> .search-box > svg { left: 16px; color: var(--blue); }
> .filter svg, kbd { right: 16px; }
> kbd { text-align: center; width: 24px; border: 1px solid var(--line); border-radius: 4px; }
> button { justify-content: center; min-height: 44px; color: var(--blue); font-weight: 500; border-radius: 6px; }
> .search-box button { position: absolute; right: 2px; width: 44px; color: var(--muted); }
> :focus-visible, input:focus { outline: 2px solid var(--blue); outline-offset: 2px; }
> .summary { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 56px; color: var(--muted); scroll-margin: 16px; }
> .summary [role=status] { flex: 1; min-width: 0; padding-block: var(--gap); }
> .summary strong { color: var(--ink); font-weight: 600; }
> .summary button:hover { text-decoration: underline; }
> .hint { display: inline-block; margin-left: 12px; font-weight: 500; }
> .guidance, .empty { display: flex; gap: 8px; align-items: flex-start; }
> .guidance { margin-top: 6px; color: var(--cin); }
> .guidance svg, .warning svg, .empty svg { flex: none; margin-top: 2px; }
> .guidance svg, .empty svg { color: var(--blue); }
> .warning { align-items: flex-start; color: #78350f; background: #fffbeb; border: 1px solid #f3ce83; padding: var(--gap) var(--inset); border-radius: var(--radius); }
> .warning strong { color: inherit; margin-right: 8px; }
> .summary:has(.warning) [role=status] { flex-basis: 100%; }
> .summary:has(.empty) { margin-top: 20px; border: 1px solid var(--line); border-radius: 12px; background: white; padding: 24px; gap: 16px; }
> .summary:has(.empty) [role=status] { padding: 0; }
> .empty { gap: var(--gap); }
> .empty h2 { font-size: 1.125rem; margin-bottom: 4px; }
> .recover { color: white; background: var(--blue); padding-inline: 16px; border-radius: var(--radius); }
> .summary .recover:hover { background: #173fac; text-decoration: none; }
> table { width: 100%; border-collapse: separate; border-spacing: 0; font-variant-numeric: tabular-nums; }
> th, td { text-align: left; padding: 12px 16px; }
> th { background: #f4f7fa; color: #43536a; font-weight: 550; font-size: .8125rem; }
> td { background: white; border-top: 1px solid var(--line); color: var(--ink); }
> th:last-child, td:last-child { text-align: right; }
> td:last-child { font-weight: 500; }
> h2 { font-size: 1rem; font-weight: 600; color: var(--ink); line-height: 1.375; }
> td p { color: var(--muted); font-size: .8125rem; margin-top: 4px; }
> .former { color: var(--ink); }
> .former svg { display: inline; color: var(--muted); margin-right: 6px; vertical-align: -2px; }
> .former strong { font-weight: 550; }
> .candidate { color: #78350f; font-weight: 550; }
> .shared time { font-weight: 600; }
> .shared code { color: var(--ink); background: #eff5fc; box-shadow: 0 0 0 2px #eff5fc; border-radius: 2px; }
> mark { color: var(--ink); background: #dbeafe; border-radius: 2px; }
> .cin { position: relative; color: var(--cin); gap: 4px; }
> code { font: .875rem/20px 'JetBrains Mono', monospace; user-select: all; overflow-wrap: anywhere; }
> .cin button { width: 44px; height: 44px; margin-block: -8px; color: #607089; }
> .cin button:hover, .search-box button:hover, nav button:enabled:hover { color: var(--blue); background: var(--tint); }
> .cin button.success { color: #087449; background: #e4f7ed; }
> .copy-note:not(:empty) { position: absolute; left: 0; top: 100%; background: #14223a; color: white; border-radius: 6px; padding: 4px 8px; font-size: .8125rem; z-index: 1; }
> .badge { display: inline-flex; align-items: center; gap: 6px; font-size: .75rem; font-weight: 550; padding: 3px 8px; border-radius: 6px; }
> .badge:before { content: ''; background: currentColor; width: 6px; height: 6px; border-radius: 50%; flex: none; }
> [data-status="Active"] { color: #065f46; background: #ecfdf5; }
> [data-status="Strike Off"] { color: #9f1239; background: #fff1f2; }
> [data-status="Amalgamated"] { color: #1e40af; background: var(--tint); }
> [data-status="Under Liquidation"] { color: #854d0e; background: #fffbeb; }
> nav { justify-content: space-between; margin-top: 20px; color: var(--muted); }
> nav button { width: auto; height: 44px; color: #1b304d; }
> nav svg { width: 16px; }
> button:disabled { cursor: default; color: #738095; background: #eef2f7; border-color: var(--line); }
> .mobile-label { display: none; }
> button:enabled:active { background-color: #dbeafe; color: var(--ink); }
> @media (prefers-reduced-motion: no-preference) {
>   button, input, select, td { transition: color 120ms, background-color 120ms, border-color 120ms; }
> }
> @media (min-width: 960px) {
>   table { table-layout: fixed; border: 1px solid var(--line); border-radius: 12px; }
>   th:first-child { border-top-left-radius: 12px; }
>   th:nth-child(2), th:nth-child(3) { width: 14%; }
>   th:nth-child(4) { width: max(16%, 164px); }
>   th:last-child { width: 15%; border-top-right-radius: 12px; }
>   tr:last-child td:first-child { border-bottom-left-radius: 12px; }
>   tr:last-child td:last-child { border-bottom-right-radius: 12px; }
>   tbody tr:is(:hover,:focus-within) td { background: #f6f9fd; }
> }
> @media (max-width: 959px) {
>   .wrap { width: calc(100% - 48px); }
>   .toolbar { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
>   .search-box { grid-column: 1/-1; }
>   kbd { display: none; }
>   input[type=search], select { height: 48px; }
>   thead { @apply sr-only; }
>   table, tbody { display: block; }
>   tbody tr {
>     display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
>     padding: 12px 16px; border: 1px solid var(--line); background: white;
>     border-radius: 12px; margin-bottom: 12px;
>   }
>   td { min-width: 0; border: 0; padding: 0; line-height: 20px; }
>   td:first-child { grid-column: 1/-1; border-bottom: 1px solid var(--line); padding-bottom: 8px; }
>   td:nth-child(3) { grid-row: 3; }
>   td:nth-child(4) { text-align: right; }
>   .mobile-label { display: block; font-size: .8125rem; line-height: 18px; color: var(--muted); font-weight: 400; }
>   code { font-size: .8125rem; }
>   .summary { font-size: .8125rem; min-height: 48px; }
> }
> @media (min-width: 640px) and (max-width: 959px) {
>   tbody tr { grid-template-columns: repeat(3,1fr); row-gap: 0; padding: 16px; }
>   td:first-child { grid-column: 1/3; border: none; }
>   td:nth-child(4) { grid-area: 1/3; }
>   td:nth-child(4) .mobile-label { display: none; }
>   td:nth-child(3) { grid-row: auto; }
>   td:is(:nth-child(2),:nth-child(3),:last-child) { border-top: 1px solid var(--line); padding-top: 8px; }
> }
> @media (max-width: 639px) {
>   .wrap { width: calc(100% - 32px); }
>   header .wrap { height: 52px; }
>   .brand { font-size: 1.25rem; }
>   .brand svg { width: 32px; height: 32px; }
>   .band { padding: 12px 0 16px; }
>   h1 { font-size: 1.5rem; line-height: 30px; margin-bottom: 12px; }
>   h2 { font-size: .9375rem; line-height: 21px; }
>   select { padding: 0 24px 0 8px; font-size: .8125rem; height: 44px; }
>   .filter svg { right: 8px; }
>   input[type=search] { padding-inline: 40px 44px; }
>   input:placeholder-shown { padding-right: 8px; }
>   .search-box > svg { left: 12px; }
>   .summary:has(.empty) { padding: 16px; }
>   .summary:has(.empty) [role=status] { flex-basis: 100%; }
>   .summary:has(.guidance) { display: grid; grid-template-columns: 1fr auto; gap: 0; }
>   .summary:has(.guidance) [role=status] { display: contents; }
>   .summary:has(.guidance) button { grid-area: 1/2; }
>   .guidance { grid-column: 1/-1; margin: 0 0 12px; }
>   .summary:has(.guidance) p:first-child { padding-block: 12px; }
>   .warning strong { display: block; }
>   nav button { padding: 0 8px; gap: 4px; }
>   nav { font-size: .8125rem; }
> }
> @media (max-width: 360px) {
>   .wrap { width: calc(100% - 24px); }
>   .dataset svg, nav svg { display: none; }
>   .toolbar { grid-template-columns: 1fr; }
>   tbody tr { padding: 12px; grid-template-columns: 1fr 1.1fr; }
>   .badge { padding-inline: 4px; gap: 4px; }
> }
> '@
> [IO.File]::WriteAllText((Join-Path (Get-Location) 'src/index.css'), $content + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))`
>
> </details>
>
> The filtered result set now drives the same-name cue, and CIN suggestions lead with a warning. I’m checking those states against the real records and updating the presentation assertions for full-name marks, candidate labels, and copy feedback.
>
> <details><summary>Edited a file, explored 2 files, ran 16 commands</summary>
>
> - Ran ``$content = @'
> // @vitest-environment jsdom
> import { renderToStaticMarkup } from 'react-dom/server';
> import { act } from 'react';
> import { createRoot, type Root } from 'react-dom/client';
> import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
> import App from './App';
> import { alphabeticCompanies, companies } from './data/companies';
>
> describe('Slice 1 — data integrity and browsing', () => {
>   it('T01 loads exactly 600 records', () => {
>     expect(companies).toHaveLength(600);
>   });
>
>   it('T02 preserves 600 unique company numbers', () => {
>     expect(new Set(companies.map(company => company.company_number)).size).toBe(600);
>   });
>
>   it('T03 preserves 424 distinct registered names', () => {
>     expect(new Set(companies.map(company => company.name)).size).toBe(424);
>   });
>
>   it('T04 preserves 90 populated former names', () => {
>     expect(companies.filter(company => company.old_name)).toHaveLength(90);
>     expect(companies.filter(company => company.old_name === null)).toHaveLength(510);
>   });
>
>   it('preserves the exact set of 10 states', () => {
>     expect(new Set(companies.map(company => company.state))).toEqual(new Set([
>       'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Rajasthan',
>       'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
>     ]));
>   });
>
>   it('preserves the exact set of 4 statuses', () => {
>     expect(new Set(companies.map(company => company.status))).toEqual(new Set([
>       'Active', 'Amalgamated', 'Strike Off', 'Under Liquidation',
>     ]));
>   });
>
>   it('preserves the expected status distribution', () => {
>     const expected = {
>       Active: 339,
>       Amalgamated: 91,
>       'Strike Off': 85,
>       'Under Liquidation': 85,
>     };
>     for (const [status, count] of Object.entries(expected)) {
>       expect(companies.filter(company => company.status === status)).toHaveLength(count);
>     }
>   });
>
>   it('T05 displays 600 total companies and the first 20 records', () => {
>     const page = new DOMParser().parseFromString(renderToStaticMarkup(<App />), 'text/html');
>     expect(page.body.textContent).toContain('Showing 1–20 of 600 companies');
>     const rows = [...page.querySelectorAll('table[aria-label="Companies"] tbody tr')];
>     expect(rows).toHaveLength(20);
>     expect(rows.map(row => row.querySelector('[data-testid="company-cin"]')?.textContent)).toEqual(
>       alphabeticCompanies.slice(0, 20).map(company => company.company_number)
>     );
>   });
>
>   it('T06 browses alphabetically with deterministic ties', () => {
>     const expected = [...companies]
>       .sort((a, b) => a.company_number.localeCompare(b.company_number))
>       .sort((a, b) => a.incorporated.localeCompare(b.incorporated))
>       .sort((a, b) => a.state.localeCompare(b.state, 'en-IN'))
>       .sort((a, b) => a.name.localeCompare(b.name, 'en-IN'));
>     expect(alphabeticCompanies.map(company => company.company_number)).toEqual(
>       expected.map(company => company.company_number)
>     );
>   });
> });
>
> describe('Search interface', () => {
>   let page: HTMLDivElement;
>   let root: Root;
>
>   beforeEach(() => {
>     Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
>     page = document.createElement('div');
>     document.body.append(page);
>     root = createRoot(page);
>     act(() => root.render(<App />));
>   });
>
>   afterEach(() => {
>     act(() => root.unmount());
>     page.remove();
>     vi.unstubAllGlobals();
>     Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: false });
>   });
>
>   function enterQuery(query: string) {
>     const input = page.querySelector<HTMLInputElement>('#company-search')!;
>     act(() => {
>       Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, query);
>       input.dispatchEvent(new Event('input', { bubbles: true }));
>     });
>   }
>
>   it.each([
>     ['T52', '...!!!', 'Enter a company name or CIN'],
>     ['T53', 'M'.repeat(500), '150 characters'],
>     ['T54', 'xyzabc123', 'No companies found'],
>   ])('%s explains invalid or unsuccessful input', (_, query, message) => {
>     enterQuery(query);
>     expect(page.querySelector('input')?.value).toBe(query);
>     expect(page.textContent).toContain(message);
>     expect(page.querySelectorAll('tbody tr')).toHaveLength(0);
>   });
>
>   it('distinguishes exact, partial, incomplete and suggested identifiers', () => {
>     enterQuery('U63241UP2023PTC100000');
>     expect(page.textContent).toContain('Exact CIN match');
>     expect(page.textContent).toContain('Showing 1 company');
>     enterQuery('100000');
>     expect(page.textContent).toContain('Partial CIN matches');
>     enterQuery('U63241UP2023PTC10000');
>     expect(page.textContent).toContain('CIN may be incomplete');
>     enterQuery('U63241UP2023PTC1O0000');
>     expect(page.textContent).toContain('No exact CIN found');
>     expect(page.textContent).toContain('1 suggested CIN. Verify the number before using it.');
>     expect(page.querySelector('tbody')?.textContent).toContain('Suggested CIN');
>     expect(page.textContent).not.toContain('Showing 1 company');
>     expect(page.textContent).not.toContain('Exact CIN match');
>     expect(page.textContent).toContain('U63241UP2023PTC100000');
>     expect(page.querySelector('input')?.value).toBe('U63241UP2023PTC1O0000');
>     enterQuery('Everline Fods Pvt Ltd');
>     expect(page.textContent).toContain('Approximate name matches');
>     expect(page.textContent).toContain('Matched former name — Everline Foods Pvt Ltd');
>   });
>
>   function selectFilter(value: string) {
>     const select = [...page.querySelectorAll('select')].find(control =>
>       [...control.options].some(option => option.value === value)
>     )!;
>     act(() => {
>       select.value = value;
>       select.dispatchEvent(new Event('change', { bubbles: true }));
>     });
>   }
>
>   function button(label: string) {
>     return [...page.querySelectorAll('button')].find(control => control.textContent === label)!;
>   }
>
>   function visibleCins() {
>     return [...page.querySelectorAll('[data-testid="company-cin"]')].map(node => node.textContent);
>   }
>
>   it('T07 reaches all 600 companies in alphabetical order across 30 pages', () => {
>     const seen = [];
>     expect(button('Previous').disabled).toBe(true);
>     for (let number = 1; number <= 30; number++) {
>       expect(page.textContent).toContain(`Page ${number} of 30`);
>       seen.push(...visibleCins());
>       if (number < 30) act(() => button('Next').click());
>     }
>     expect(seen).toEqual(alphabeticCompanies.map(company => company.company_number));
>     expect(button('Next').disabled).toBe(true);
>     act(() => button('Previous').click());
>     expect(page.textContent).toContain('Page 29 of 30');
>   });
>
>   it.each([
>     ['T39', 'Active', 339], ['T40', 'Telangana', 45],
>     ['T41', 'Karnataka', 62], ['T42', 'Strike Off', 85],
>   ])('%s filters browsing by %s', (_, value, count) => {
>     selectFilter(value);
>     expect(page.textContent).toContain(`Showing 1–20 of ${count} companies`);
>     const expected = alphabeticCompanies.filter(company => company.state === value || company.status === value);
>     expect(visibleCins()).toEqual(expected.slice(0, 20).map(company => company.company_number));
>   });
>
>   it.each([
>     ['T43', 'Manthan Logistics Private Limited', 'Telangana', 'Active', 2],
>     ['T44', 'Yashodeep Agro Private Limited', 'Delhi', 'Active', 2],
>     ['T45', 'Yashodeep Agro Private Limited', 'Rajasthan', 'Active', 2],
>     ['T46', 'Indrayani Chemicals Private Limited', 'Rajasthan', '', 3],
>   ])('%s keeps every exact match in the selected filters', (_, name, state, status, count) => {
>     enterQuery(name);
>     selectFilter(state);
>     if (status) selectFilter(status);
>     const expected = alphabeticCompanies.filter(company => company.name === name && company.state === state &&
>       (!status || company.status === status));
>     expect(expected).toHaveLength(count);
>     expect(visibleCins().slice(0, count)).toEqual(expected.map(company => company.company_number));
>   });
>
>   it('T47–T50 distinguishes a filter conflict and preserves inputs during recovery', () => {
>     const cin = 'U63241UP2023PTC100000';
>     enterQuery(cin);
>     selectFilter('Uttar Pradesh');
>     selectFilter('Strike Off');
>     expect(visibleCins()).toEqual([cin]);
>     selectFilter('Karnataka');
>     selectFilter('Active');
>     expect(page.textContent).toContain('No companies match your filters');
>     expect(visibleCins()).toEqual([]);
>     act(() => button('Clear filters').click());
>     expect(page.querySelector('input')?.value).toBe(cin);
>     expect(visibleCins()).toEqual([cin]);
>     selectFilter('Karnataka');
>     selectFilter('Active');
>     enterQuery('xyzabc123');
>     expect(page.textContent).toContain('No companies found');
>     act(() => button('Clear search').click());
>     const expected = alphabeticCompanies.filter(company => company.state === 'Karnataka' && company.status === 'Active');
>     expect(visibleCins()).toEqual(expected.slice(0, 20).map(company => company.company_number));
>   });
>
>   it('T55–T56 resets the page on query, state, and status changes', () => {
>     act(() => button('Next').click());
>     enterQuery('India');
>     expect(page.textContent).toContain('Page 1 of');
>     act(() => button('Next').click());
>     selectFilter('Active');
>     expect(page.textContent).toContain('Page 1 of');
>     act(() => button('Clear search').click());
>     act(() => button('Next').click());
>     selectFilter('Karnataka');
>     expect(page.textContent).toContain('Page 1 of');
>   });
>
>   it('reports the range on partial and intermediate pages', () => {
>     selectFilter('Telangana');
>     act(() => button('Next').click());
>     expect(page.textContent).toContain('Showing 21–40 of 45 companies');
>     act(() => button('Next').click());
>     expect(page.textContent).toContain('Showing 41–45 of 45 companies');
>     expect(visibleCins()).toHaveLength(5);
>   });
>
>   it('T58 keeps long names and punctuation intact when highlighting', () => {
>     const name = 'Orchidale Electricals (India) Private Limited';
>     enterQuery(name);
>     expect(page.querySelector('h2')?.textContent).toBe(name);
>     expect(page.querySelector('mark')).toBeNull();
>     enterQuery('Orchidale');
>     expect(page.querySelector('mark')?.textContent).toBe('Orchidale');
>     enterQuery('Manthan Logistcs');
>     expect(page.querySelector('mark')).toBeNull();
>     enterQuery('Everline Foods Pvt Ltd');
>     expect(page.querySelector('.former mark')).toBeNull();
>     enterQuery('Everline Foods');
>     expect(page.querySelector('.former mark')?.textContent).toBe('Everline Foods');
>   });
>
>   it('T59 labels controls and respects slash in editable fields', () => {
>     const search = page.querySelector('input')!;
>     expect(search.getAttribute('aria-label')).toBe('Search companies');
>     expect([...page.querySelectorAll('select')].map(select => select.labels[0].firstElementChild?.textContent))
>       .toEqual(['State', 'Status']);
>     document.dispatchEvent(new KeyboardEvent('keydown', { key: '/' }));
>     expect(document.activeElement).toBe(search);
>     const slash = new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true });
>     search.dispatchEvent(slash);
>     expect(slash.defaultPrevented).toBe(false);
>     enterQuery('xyzabc123');
>     expect(page.querySelector('table')).toBeNull();
>     act(() => button('Clear search').click());
>     expect(document.activeElement).toBe(search);
>     expect(page.querySelectorAll('th[scope=col]')).toHaveLength(5);
>   });
>
>   it('shows the complete identity, copies the original CIN and reports clipboard errors', async () => {
>     const cin = 'U63241UP2023PTC100000';
>     const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Denied'));
>     vi.stubGlobal('navigator', { clipboard: { writeText } });
>     enterQuery(cin);
>     const row = page.querySelector('tbody tr')!;
>     for (const value of ['Chandika Textiles Private Limited', cin, 'Uttar Pradesh', '22 Jul 2023', 'Strike Off', '₹1,42,00,000']) {
>       expect(row.textContent).toContain(value);
>     }
>     const copy = row.querySelector<HTMLButtonElement>(`button[aria-label="Copy CIN ${cin}"]`)!;
>     await act(async () => copy.click());
>     expect(writeText).toHaveBeenCalledWith(cin);
>     expect(row.textContent).toContain('CIN copied');
>     await act(async () => copy.click());
>     expect(row.textContent).toContain('Copy failed');
>   });
>
>   it('emphasises only the exact Manthan identities before and after filtering', () => {
>     enterQuery('Manthan Logistics Private Limited');
>     expect(page.textContent).toContain('5 of 6 results share this registered name.');
>     expect(page.querySelectorAll('tr.shared')).toHaveLength(5);
>     selectFilter('Telangana');
>     selectFilter('Active');
>     expect(page.textContent).toContain('2 companies share this registered name. Check the CIN and incorporation date.');
>     expect(visibleCins()).toEqual(['U16488TG1997PTC100685', 'U98736TG2000PTC157129']);
>     const pair = page.querySelectorAll('tr.shared');
>     expect(pair).toHaveLength(2);
>     expect(pair[0].textContent).toContain('23 Oct 1997');
>     expect(pair[0].textContent).toContain('₹4,29,00,000');
>     expect(pair[1].textContent).toContain('5 Dec 2000');
>     expect(pair[1].textContent).toContain('₹3,28,00,000');
>     expect(page.querySelector('mark')).toBeNull();
>     selectFilter('Karnataka');
>     expect(visibleCins()).toEqual(['U41667KA1994PTC104110']);
>     expect(page.querySelector('.guidance')).toBeNull();
>   });
>
>   it('counts normalised current identities separately from history', () => {
>     enterQuery('Aarohan Foods Pvt Ltd');
>     expect(page.textContent).toContain('2 of 4 results share this registered name.');
>     expect(visibleCins()).toEqual(['U26090DL2003PTC124112', 'U30439MH2002PTC168500',
>       'U96869UP1985PTC178638', 'U86370TN2015PTC152471']);
>     expect(page.querySelectorAll('tr.shared')).toHaveLength(2);
>     expect(page.querySelectorAll('.former')).toHaveLength(2);
>     expect(page.querySelector('.shared .former')).toBeNull();
>   });
>
>   it.each(['', 'Manthan Logistics', 'Manthan Logistcs', 'Aarohan Infra (India) Private Limited',
>     'Everline Foods Pvt Ltd', 'U63241UP2023PTC100000'])('omits same-name cues for "%s"', query => {
>     enterQuery(query);
>     expect(visibleCins().length).toBeGreaterThan(0);
>     expect(page.querySelector('.guidance, tr.shared')).toBeNull();
>   });
>
>   it('offers contextual recovery without confirming a suggested CIN', () => {
>     selectFilter('Karnataka');
>     enterQuery('U63241UP2023PTC100001');
>     expect(page.textContent).toContain('Try removing the selected state or status.');
>     enterQuery('U63241UP2023PTC100000');
>     expect(page.textContent).toContain('This CIN matches a company outside the selected filters.');
>     act(() => button('Clear filters').click());
>     expect(page.textContent).toContain('Exact CIN match');
>     expect(page.querySelector('.warning')).toBeNull();
>     selectFilter('Karnataka');
>     enterQuery('xyzabc123');
>     act(() => page.querySelector<HTMLButtonElement>('.recover')!.click());
>     expect(page.querySelector('input')?.value).toBe('');
>     expect(page.querySelector('select')?.value).toBe('Karnataka');
>     expect(document.activeElement).toBe(page.querySelector('input'));
>   });
>
>   it('T60 has no misleading former-name label for a company without a former name', () => {
>     enterQuery('Aarohan Foods Private Limited');
>     const row = [...page.querySelectorAll('tbody tr')].find(row => row.textContent?.includes('U26090DL2003PTC124112'));
>     expect(row?.textContent).toContain('Aarohan Foods Private Limited');
>     expect(row?.textContent).not.toMatch(/formerly|matched former name/i);
>   });
>
>   it('T61 shows distinct CINs and incorporation dates for repeated names', () => {
>     enterQuery('Manthan Logistics Private Limited');
>     const rows = [...page.querySelectorAll('tbody tr')].slice(0, 5);
>     expect(rows.map(row => row.querySelector('[data-testid="company-cin"]')?.textContent)).toEqual([
>       'U41667KA1994PTC104110', 'U36240MH2012PTC125756', 'U10578RJ2006PTC147813',
>       'U16488TG1997PTC100685', 'U98736TG2000PTC157129',
>     ]);
>     for (const [index, date] of ['1994-04-25', '2012-01-07', '2006-11-19', '1997-10-23', '2000-12-05'].entries()) {
>       expect(rows[index].querySelector('time')?.dateTime).toBe(date);
>       expect(rows[index].textContent).toContain(['25 Apr 1994', '7 Jan 2012', '19 Nov 2006', '23 Oct 1997', '5 Dec 2000'][index]);
>     }
>   });
>
>   it('T62 shows the current identity and former-name explanation', () => {
>     enterQuery('Everline Foods Pvt Ltd');
>     const row = [...page.querySelectorAll('tbody tr')].find(row => row.textContent?.includes('U91543WB1991PTC100411'));
>     expect(row?.querySelector('h2')?.textContent).toBe('Quillon Agro India Private Limited');
>     expect(row?.textContent).toContain('Matched former name — Everline Foods Pvt Ltd');
>     enterQuery('');
>     expect(page.textContent).toContain('Showing 1–20 of 600 companies');
>   });
> });
> '@
> [IO.File]::WriteAllText((Join-Path (Get-Location) 'src/App.test.tsx'), $content + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))``
>
> - Ran `@'
> from playwright.sync_api import sync_playwright
> from pathlib import Path
> from PIL import Image
> out=Path('design-review/after')
> out.mkdir(parents=True,exist_ok=True)
> dup=('Manthan Logistics Private Limited','Telangana','Active')
> bad=('U63241UP2023PTC100001',)
> cases=[
> ('desktop',1440,900),('laptop',1024,768),('tablet',768,1024),('mobile-large',430,932),('mobile-standard',375,812),('mobile-narrow',320,640),
> ('duplicate-companies-desktop',1440,900,*dup),('former-name-desktop',1440,900,'Aarohan Foods Pvt Ltd'),
> ('cin-correction-desktop',1440,900,*bad),('no-results-desktop',1440,900,'xyzabc123'),
> ('filter-conflict-desktop',1440,900,'U63241UP2023PTC100000','Karnataka','Active'),
> ('duplicate-companies-mobile',375,812,*dup),('long-company-name-mobile',320,640,'Orchidale Electricals (India) Private Limited'),('cin-correction-mobile',375,812,*bad)]
> with sync_playwright() as p:
>  b=p.chromium.launch(channel='chrome',headless=True)
>  ctx=b.new_context(device_scale_factor=1)
>  for name,w,h,*args in cases:
>   page=ctx.new_page()
>   page.on("console",lambda m: print('ERROR',m.text) if m.type=='error' else None)
>   page.on("pageerror",lambda e:print(e))
>   page.set_default_timeout(12000)
>   page.set_viewport_size({'width':w,'height':h})
>   page.goto('http://127.0.0.1:5173/')
>   page.wait_for_selector('code')
>   assert page.locator('nav').inner_text().find('Page 1 of 30')>=0
>   assert page.locator('input').input_value()=='' and all(not s.input_value() for s in page.locator('select').all())
>   page.evaluate("""async()=>{for(const font of ['400 14px "Inter Variable"','600 15px "Inter Variable"','400 13px "JetBrains Mono"']) if(!(await document.fonts.load(font)).length)throw Error(font);await document.fonts.ready}""")
>   if args:
>    page.locator('input').fill(args[0])
>    for el,v in zip(page.locator('select').all(),args[1:]):el.select_option(v)
>    page.locator('h1').click()
>   page.evaluate('window.scrollTo(0,0)')
>   page.evaluate('document.fonts.ready')
>   path=out/(name+'.png')
>   page.screenshot(path=path,full_page=False)
>   with Image.open(path) as im: assert im.size==(w,h) and im.format=='PNG'
>   print(name,page.evaluate("""()=>{const all=s=>Array.from(document.querySelectorAll(s)), visible=s=>all(s).filter(e=>e.getBoundingClientRect().bottom<=innerHeight).length;
>   return [document.documentElement.scrollWidth-innerWidth,all('h2,code,td,.badge').filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).length,all('.badge').filter(e=>e.offsetHeight>30).length,visible('tbody tr'),visible('code'),all('input,select').map(e=>[e.offsetTop,e.offsetWidth,e.offsetHeight]),document.querySelector('input').scrollWidth>document.querySelector('input').clientWidth,document.querySelector('.summary').innerText]}"""))
>   if not args:
>    nav=page.locator('nav')
>    nav.scroll_into_view_if_needed()
>    assert nav.bounding_box()['x']+nav.bounding_box()['width']<=w
>    assert page.get_by_role('button',name='Previous').is_disabled()
>    page.get_by_role('button',name='Next').click()
>    assert '21' in page.locator('.summary').inner_text() and page.locator('.summary').bounding_box()['y']<h
>    page.get_by_role('button',name='Previous').click()
>    assert 'Page 1 of 30' in nav.inner_text()
>   page.close()
>  b.close()
> '@ | python -u -`
>
> <details><summary>Explored 2 files</summary>
>
> - Read `./index.html`
> - Read `./src/main.tsx`
>
> </details>
>
> - Ran `Get-Content src/search/searchCompanies.ts -TotalCount 43`
>
> - Ran `Get-Content package.json -TotalCount 19`
>
> - Ran `@'
> from playwright.sync_api import sync_playwright
> import tempfile,json,math
> from pathlib import Path
> with sync_playwright() as p, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
>  profile=Path(folder)/'Default'
>  profile.mkdir()
>  (profile/'Preferences').write_text(json.dumps({'partition':{'default_zoom_level':{'x':math.log(2,1.2)},'per_host_zoom_levels':{'x':{'127.0.0.1':math.log(2,1.2)}}}}))
>  ctx=p.chromium.launch_persistent_context(folder,channel='chrome',headless=True,no_viewport=True,args=['--window-size=1440,900'])
>  page=ctx.pages[0]
>  page.on('console',lambda m: print(m.location,m.text) if m.type=='error' else None)
>  page.goto('http://127.0.0.1:5173')
>  page.wait_for_selector('code')
>  page.evaluate('document.fonts.ready')
>  print(page.evaluate('[innerWidth,outerWidth,devicePixelRatio,document.documentElement.scrollWidth]'))
>  ctx.close()
> '@ | python -u -`
>
> - Ran `$content = @'
> @import '@fontsource/jetbrains-mono/latin-400.css';
> @font-face {
>   font-family: 'Inter Variable';
>   src: url('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2') format('woff2');
>   font-weight: 100 900;
>   font-display: swap;
> }
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
>
> :root {
>   --blue: #1d4ed8;
>   --line: #dee5ec;
>   --muted: #526174;
>   --ink: #10243a;
>   --cin: #334a61;
>   --edge: #718398;
>   --tint: #eff6ff;
>   --gap: 12px;
>   --inset: 16px;
>   --radius: 8px;
>   font-family: 'Inter Variable', Arial, sans-serif;
>   color: var(--ink);
>   background: #f7f9fb;
>   font-size: 100%;
> }
> body { font-size: .875rem; }
> .wrap { width: min(1184px, 100% - 64px); margin: auto; }
> header { background: white; border-bottom: 1px solid var(--line); }
> header .wrap { height: 56px; }
> .brand, .dataset, .warning, .cin, nav, button { display: flex; align-items: center; gap: 8px; }
> .brand { font-size: 1.375rem; font-weight: 650; letter-spacing: -.04em; }
> .brand svg { background: var(--blue); color: white; padding: 6px; width: 36px; height: 36px; border-radius: var(--radius); }
> .dataset { color: var(--muted); font-size: .8125rem; }
> main { padding-bottom: 32px; }
> .band { background: #eff5fc; border-bottom: 1px solid var(--line); padding: 20px 0; }
> h1 { font-weight: 600; font-size: 1.875rem; line-height: 1.2; letter-spacing: -.035em; margin-bottom: 16px; }
> .toolbar { display: grid; grid-template-columns: 4fr repeat(2, minmax(184px, 1fr)); gap: var(--gap); }
> .search-box, .filter { position: relative; min-width: 0; display: flex; align-items: center; }
> input, select, nav button {
>   width: 100%; border: 1px solid var(--edge); border-radius: var(--radius);
>   background: white; height: 52px; padding: 0 16px;
> }
> input[type=search] { appearance: none; font-size: 1rem; padding-inline: 48px; border-color: #526b89; box-shadow: 0 2px 4px #10243a0a; }
> input::-webkit-search-cancel-button { display: none; }
> input::placeholder { color: #596981; }
> select { appearance: none; padding-right: 32px; cursor: pointer; font-weight: 500; }
> select.selected { background: var(--tint); color: #153faa; border-color: var(--blue); }
> select option { color: var(--ink); background: white; }
> .search-box > svg, .filter svg, kbd { position: absolute; pointer-events: none; color: var(--muted); }
> .search-box > svg { left: 16px; color: var(--blue); }
> .filter svg, kbd { right: 16px; }
> kbd { text-align: center; width: 24px; border: 1px solid var(--line); border-radius: 4px; }
> button { justify-content: center; min-height: 44px; color: var(--blue); font-weight: 500; border-radius: 6px; }
> .search-box button { position: absolute; right: 2px; width: 44px; color: var(--muted); }
> :focus-visible, input:focus { outline: 2px solid var(--blue); outline-offset: 2px; }
> .summary { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 56px; color: var(--muted); scroll-margin: 16px; }
> .summary [role=status] { flex: 1; min-width: 0; padding-block: var(--gap); }
> .summary strong { color: var(--ink); font-weight: 600; }
> .summary button:hover { text-decoration: underline; }
> .hint { display: inline-block; margin-left: 12px; font-weight: 500; }
> .guidance, .empty { display: flex; gap: 8px; align-items: flex-start; }
> .guidance { margin-top: 6px; color: var(--cin); }
> .guidance svg, .warning svg, .empty svg { flex: none; margin-top: 2px; }
> .guidance svg, .empty svg { color: var(--blue); }
> .warning { align-items: flex-start; color: #78350f; background: #fffbeb; border: 1px solid #f3ce83; padding: var(--gap) var(--inset); border-radius: var(--radius); }
> .warning strong { color: inherit; margin-right: 8px; }
> .summary:has(.warning) [role=status] { flex-basis: 100%; }
> .summary:has(.empty) { margin-top: 20px; border: 1px solid var(--line); border-radius: 12px; background: white; padding: 24px; gap: 16px; }
> .summary:has(.empty) [role=status] { padding: 0; }
> .empty { gap: var(--gap); }
> .empty h2 { font-size: 1.125rem; margin-bottom: 4px; }
> .recover { color: white; background: var(--blue); padding-inline: 16px; border-radius: var(--radius); }
> .summary .recover:hover { background: #173fac; text-decoration: none; }
> table { width: 100%; border-collapse: separate; border-spacing: 0; font-variant-numeric: tabular-nums; }
> th, td { text-align: left; padding: 12px 16px; }
> th { background: #f4f7fa; color: #43536a; font-weight: 550; font-size: .8125rem; }
> td { background: white; border-top: 1px solid var(--line); color: var(--ink); }
> th:last-child, td:last-child { text-align: right; }
> td:last-child { font-weight: 500; }
> h2 { font-size: 1rem; font-weight: 600; color: var(--ink); line-height: 1.375; }
> td p { color: var(--muted); font-size: .8125rem; margin-top: 4px; }
> .former { color: var(--ink); }
> .former svg { display: inline; color: var(--muted); margin-right: 6px; vertical-align: -2px; }
> .former strong { font-weight: 550; }
> .candidate { color: #78350f; font-weight: 550; }
> .shared time { font-weight: 600; }
> .shared code { color: var(--ink); background: #eff5fc; box-shadow: 0 0 0 2px #eff5fc; border-radius: 2px; }
> mark { color: var(--ink); background: #dbeafe; border-radius: 2px; }
> .cin { position: relative; color: var(--cin); gap: 4px; }
> code { font: .875rem/20px 'JetBrains Mono', monospace; user-select: all; overflow-wrap: anywhere; }
> .cin button { width: 44px; height: 44px; margin-block: -8px; color: #607089; }
> .cin button:hover, .search-box button:hover, nav button:enabled:hover { color: var(--blue); background: var(--tint); }
> .cin button.success { color: #087449; background: #e4f7ed; }
> .copy-note:not(:empty) { position: absolute; left: 0; top: 100%; background: #14223a; color: white; border-radius: 6px; padding: 4px 8px; font-size: .8125rem; z-index: 1; }
> .badge { display: inline-flex; align-items: center; gap: 6px; font-size: .75rem; font-weight: 550; padding: 3px 8px; border-radius: 6px; }
> .badge:before { content: ''; background: currentColor; width: 6px; height: 6px; border-radius: 50%; flex: none; }
> [data-status="Active"] { color: #065f46; background: #ecfdf5; }
> [data-status="Strike Off"] { color: #9f1239; background: #fff1f2; }
> [data-status="Amalgamated"] { color: #1e40af; background: var(--tint); }
> [data-status="Under Liquidation"] { color: #854d0e; background: #fffbeb; }
> nav { justify-content: space-between; margin-top: 20px; color: var(--muted); }
> nav button { width: auto; height: 44px; color: #1b304d; }
> nav svg { width: 16px; }
> button:disabled { cursor: default; color: #738095; background: #eef2f7; border-color: var(--line); }
> .mobile-label { display: none; }
> button:enabled:active { background-color: #dbeafe; color: var(--ink); }
> @media (prefers-reduced-motion: no-preference) {
>   button, input, select, td { transition: color 120ms, background-color 120ms, border-color 120ms; }
> }
> @media (min-width: 960px) {
>   table { table-layout: fixed; border: 1px solid var(--line); border-radius: 12px; }
>   th:first-child { border-top-left-radius: 12px; }
>   th:nth-child(2), th:nth-child(3) { width: 14%; }
>   th:nth-child(4) { width: 16%; }
>   th:last-child { width: 15%; border-top-right-radius: 12px; }
>   tr:last-child td:first-child { border-bottom-left-radius: 12px; }
>   tr:last-child td:last-child { border-bottom-right-radius: 12px; }
>   tbody tr:is(:hover,:focus-within) td { background: #f6f9fd; }
> }
> @media (min-width: 960px) and (max-width: 1099px) {
>   th, td { padding-inline: 12px; }
>   th:nth-child(4) { width: 168px; }
> }
> @media (max-width: 959px) {
>   .wrap { width: calc(100% - 48px); }
>   .toolbar { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
>   .search-box { grid-column: 1/-1; }
>   kbd { display: none; }
>   input[type=search], select { height: 48px; }
>   thead { @apply sr-only; }
>   table, tbody { display: block; }
>   tbody tr {
>     display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
>     padding: 12px 16px; border: 1px solid var(--line); background: white;
>     border-radius: 12px; margin-bottom: 12px;
>   }
>   td { min-width: 0; border: 0; padding: 0; line-height: 20px; }
>   td:first-child { grid-column: 1/-1; border-bottom: 1px solid var(--line); padding-bottom: 8px; }
>   td:nth-child(3) { grid-row: 3; }
>   td:nth-child(4) { text-align: right; }
>   .mobile-label { display: block; font-size: .8125rem; line-height: 18px; color: var(--muted); font-weight: 400; }
>   code { font-size: .8125rem; }
>   .summary { font-size: .8125rem; min-height: 48px; }
> }
> @media (min-width: 640px) and (max-width: 959px) {
>   tbody tr { grid-template-columns: repeat(3,1fr); gap: 0; padding: 16px; }
>   td:first-child { grid-column: 1/3; border: none; padding-right: 8px; }
>   td:nth-child(4) { grid-area: 1/3; }
>   td:nth-child(4) .mobile-label { display: none; }
>   td:nth-child(3) { grid-row: auto; }
>   td:is(:nth-child(2),:nth-child(3),:last-child) { border-top: 1px solid var(--line); padding-top: 8px; }
> }
> @media (max-width: 639px) {
>   .wrap { width: calc(100% - 32px); }
>   header .wrap { height: 52px; }
>   .brand { font-size: 1.25rem; }
>   .brand svg { width: 32px; height: 32px; }
>   .band { padding: 12px 0 16px; }
>   h1 { font-size: 1.5rem; line-height: 30px; margin-bottom: 12px; }
>   h2 { font-size: .9375rem; line-height: 21px; }
>   select { padding: 0 24px 0 8px; font-size: .8125rem; height: 44px; }
>   .filter svg { right: 8px; }
>   input[type=search] { padding-inline: 40px 44px; }
>   input:placeholder-shown { padding-right: 8px; }
>   .search-box > svg { left: 12px; }
>   .summary:has(.empty) { padding: 16px; }
>   .summary:has(.empty) [role=status] { flex-basis: 100%; }
>   .summary:has(.guidance) { align-items: flex-start; position: relative; }
>   .summary:has(.guidance) button { position: absolute; right: 0; top: 0; }
>   .guidance { margin-top: 8px; }
>   .summary:has(.guidance):has(button) p:first-child { padding-right: 84px; }
>   .warning strong { display: block; }
>   nav button { padding: 0 8px; gap: 4px; }
>   nav { font-size: .8125rem; }
> }
> @media (max-width: 360px) {
>   .wrap { width: calc(100% - 24px); }
>   .dataset svg, nav svg { display: none; }
>   .toolbar { grid-template-columns: 1fr; }
>   tbody tr { padding: 12px; grid-template-columns: 1fr 1.1fr; }
>   .badge { padding-inline: 4px; gap: 4px; }
> }
> '@
> [IO.File]::WriteAllText((Join-Path (Get-Location) 'src/index.css'), $content + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))`
>
> - Wrote `./index.html` (+2 -1)
>
> - Ran ``$content = @'
> import { useEffect, useMemo, useRef, useState } from 'react';
> import { companies } from './data/companies';
> import { MatchCategory, type SearchResult, searchCompanies, searchLimit } from './search/searchCompanies';
> import Results from './Results';
> import { ChevronDown, ChevronLeft, ChevronRight, Database, FileCheck2, Info, ListFilter, Search, SearchX, TriangleAlert, X } from 'lucide-react';
>
> const states = [...new Set(companies.map(company => company.state))].sort();
> const statuses = [...new Set(companies.map(company => company.status))].sort();
> const pageSize = 20;
> const placeholder = 'Search by company name, former name or CIN';
>
> function sharedIdentities(results: SearchResult[]) {
>   const groups = new Map<string, Set<string>>();
>   for (const { company, match } of results) {
>     if (match?.category !== MatchCategory.ExactCurrent && match?.category !== MatchCategory.NormalisedCurrent) continue;
>     const group = groups.get(company.name) ?? new Set<string>();
>     group.add(company.company_number);
>     groups.set(company.name, group);
>   }
>   const shared = [...groups.values()].filter(group => group.size > 1);
>   const cins = new Set(shared.flatMap(group => [...group]));
>   let guidance = '';
>   if (shared.length > 1) guidance = 'Some companies share a registered name.';
>   else if (shared.length === 1) {
>     const count = cins.size === results.length ? `${cins.size} companies` : `${cins.size} of ${results.length} results`;
>     guidance = `${count} share this registered name.`;
>   }
>   return { cins, guidance };
> }
>
> export default function App() {
>   const [query, setQuery] = useState('');
>   const [state, setState] = useState('');
>   const [status, setStatus] = useState('');
>   const [page, setPage] = useState(1);
>   const matches = useMemo(() => searchCompanies(query), [query]);
>   const results = matches.filter(({ company }) =>
>     (!state || company.state === state) && (!status || company.status === status)
>   );
>   const { cins, guidance } = sharedIdentities(results);
>   const category = results[0]?.match?.category;
>   const suggestions = category === MatchCategory.SuggestedCin || category === MatchCategory.IncompleteCin;
>   const pageCount = Math.ceil(results.length / pageSize);
>   const visibleCompanies = results.slice((page - 1) * pageSize, page * pageSize);
>   function changeQuery(value: string) {
>     setQuery(value);
>     setPage(1);
>   }
>   const incomplete = results.some(result => result.match?.category === MatchCategory.IncompleteCin);
>   const conflict = !results.length && matches.length > 0;
>   let title = '';
>   let detail = '';
>   if (query.length > searchLimit) title = `Shorten your search to ${searchLimit} characters or fewer.`;
>   else if (!matches.length && !/[\p{L}\p{N}]/u.test(query)) title = 'Enter a company name or CIN.';
>   else if (conflict) {
>     title = 'No companies match your filters';
>     detail = matches[0].match?.category === MatchCategory.ExactCin
>       ? 'This CIN matches a company outside the selected filters.'
>       : 'Try removing the selected state or status.';
>   } else if (!results.length) {
>     title = 'No companies found';
>     detail = 'Check the spelling, try fewer words or search by former name or CIN.';
>   } else if (suggestions) {
>     title = incomplete ? 'This CIN may be incomplete' : 'No exact CIN found';
>     detail = results.length === 1 ? '1 suggested CIN. Verify the number before using it.'
>       : `${results.length} suggested CINs. Verify the numbers before using them.`;
>   } else if (category === MatchCategory.PartialCin) title = 'Partial CIN matches';
>   else if (category === MatchCategory.ExactCin) title = 'Exact CIN match';
>   else if (category === MatchCategory.ApproximateCurrent || category === MatchCategory.ApproximateFormer) {
>     title = 'Approximate name matches';
>   }
>
>   const [small, setSmall] = useState(false);
>   useEffect(() => {
>     const phone = window.matchMedia?.('(max-width: 639px)');
>     if (!phone) return;
>     const update = () => setSmall(phone.matches);
>     update();
>     phone.addEventListener('change', update);
>     return () => phone.removeEventListener('change', update);
>   }, []);
>
>   const search = useRef<HTMLInputElement>(null);
>   const summary = useRef<HTMLDivElement>(null);
>   const first = (page - 1) * pageSize + 1;
>
>   useEffect(() => {
>     function shortcut(event: KeyboardEvent) {
>       if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
>       if (event.target instanceof HTMLElement && (event.target.isContentEditable ||
>         event.target.closest('input, textarea, select, [role="textbox"]'))) return;
>       event.preventDefault();
>       search.current?.focus();
>     }
>     document.addEventListener('keydown', shortcut);
>     return () => document.removeEventListener('keydown', shortcut);
>   }, []);
>
>   function clearSearch() {
>     changeQuery('');
>     search.current?.focus();
>   }
>
>   function clearFilters() {
>     setState('');
>     setStatus('');
>     setPage(1);
>     search.current?.focus();
>   }
>
>   function goTo(next: number) {
>     setPage(next);
>     summary.current?.focus({ preventScroll: true });
>     summary.current?.scrollIntoView?.({ block: 'start' });
>   }
>
>   const range = results.length === 1 ? '1' : `${first}–${first + visibleCompanies.length - 1} of ${results.length}`;
>   return (
>     <>
>       <header>
>         <div className="wrap flex items-center justify-between">
>           <div className="brand"><FileCheck2 aria-hidden="true" />FileSure</div>
>           <span className="dataset"><Database size={16} aria-hidden="true" />Fictional dataset</span>
>         </div>
>       </header>
>       <main>
>         <div className="band">
>           <div className="wrap">
>             <h1>Company search</h1>
>             <div role="search" className="toolbar">
>               <div className="search-box">
>                 <Search size={20} aria-hidden="true" />
>                 <input id="company-search" ref={search} type="search" aria-label="Search companies"
>                   aria-keyshortcuts="/" value={query} onChange={event => changeQuery(event.target.value)}
>                   aria-describedby="search-help" placeholder={small ? 'Name, former name or CIN' : placeholder} />
>                 <span id="search-help" className="sr-only">{placeholder}</span>
>                 {query ? <button onClick={clearSearch} title="Clear search">
>                   <X size={18} aria-hidden="true" /><span className="sr-only">Clear search</span>
>                 </button> : <kbd aria-hidden="true">/</kbd>}
>               </div>
>               <Filter label="State" options={states} value={state} onChange={value => { setState(value); setPage(1); }} />
>               <Filter label="Status" options={statuses} value={status} onChange={value => { setStatus(value); setPage(1); }} />
>             </div>
>           </div>
>         </div>
>         <div className="wrap">
>           <div className="summary" tabIndex={-1} ref={summary}>
>             <div role="status" aria-atomic="true">
>               {!results.length ? <div className="empty">
>                 {conflict ? <ListFilter aria-hidden="true" /> : <SearchX aria-hidden="true" />}
>                 <div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>
>               </div> : suggestions ? <div className="warning">
>                 <TriangleAlert size={18} aria-hidden="true" />
>                 <div><strong>{title}</strong> {detail}</div>
>               </div> : <>
>                 <p>Showing <strong>{range}</strong> {results.length === 1 ? 'company' : 'companies'}
>                   {title && <span className="hint">{title}</span>}
>                 </p>
>                 {guidance && <p className="guidance"><Info size={16} aria-hidden="true" />
>                   <span>{guidance} Check the CIN and incorporation date.</span>
>                 </p>}
>               </>}
>             </div>
>             {!matches.length && <button className="recover" onClick={clearSearch}>Clear search</button>}
>             {(state || status) && <button className={conflict ? 'recover' : ''} onClick={clearFilters}>Clear filters</button>}
>           </div>
>           {results.length > 0 && <Results rows={visibleCompanies} query={query} shared={cins} />}
>           {pageCount > 1 && <nav aria-label="Pagination">
>             <button disabled={page === 1} onClick={() => goTo(page - 1)}><ChevronLeft aria-hidden="true" />Previous</button>
>             <span>Page {page} of {pageCount}</span>
>             <button disabled={page === pageCount} onClick={() => goTo(page + 1)}>Next<ChevronRight aria-hidden="true" /></button>
>           </nav>}
>         </div>
>       </main>
>     </>
>   );
> }
>
> function Filter({ label, options, value, onChange }: {
>   label: string; options: string[]; value: string; onChange: (value: string) => void;
> }) {
>   return <label className="filter">
>     <span className="sr-only">{label}</span>
>     <select className={value ? 'selected' : ''} value={value} onChange={event => onChange(event.target.value)}>
>       <option value="">{label === 'State' ? 'All states' : 'All statuses'}</option>
>       {options.map(option => <option key={option}>{option}</option>)}
>     </select>
>     <ChevronDown aria-hidden="true" size={16} />
>   </label>;
> }
> '@
> [IO.File]::WriteAllText((Join-Path (Get-Location) 'src/App.tsx'), $content + [Environment]::NewLine, [Text.UTF8Encoding]::new($false))``
>
> - Ran `@'
> from playwright.sync_api import sync_playwright
> from pathlib import Path
> from PIL import Image
> out=Path('design-review/after')
> out.mkdir(parents=True,exist_ok=True)
> dup=('Manthan Logistics Private Limited','Telangana','Active')
> bad=('U63241UP2023PTC100001',)
> cases=[
> ('desktop',1440,900),('laptop',1024,768),('tablet',768,1024),('mobile-large',430,932),('mobile-standard',375,812),('mobile-narrow',320,640),
> ('duplicate-companies-desktop',1440,900,*dup),('former-name-desktop',1440,900,'Aarohan Foods Pvt Ltd'),
> ('cin-correction-desktop',1440,900,*bad),('no-results-desktop',1440,900,'xyzabc123'),
> ('filter-conflict-desktop',1440,900,'U63241UP2023PTC100000','Karnataka','Active'),
> ('duplicate-companies-mobile',375,812,*dup),('long-company-name-mobile',320,640,'Orchidale Electricals (India) Private Limited'),('cin-correction-mobile',375,812,*bad)]
> with sync_playwright() as p:
>  b=p.chromium.launch(channel='chrome',headless=True)
>  ctx=b.new_context(device_scale_factor=1)
>  for name,w,h,*args in cases:
>   page=ctx.new_page()
>   page.on("console",lambda m: print('ERROR',m.text) if m.type=='error' else None)
>   page.on("pageerror",lambda e:print(e))
>   page.set_default_timeout(12000)
>   page.set_viewport_size({'width':w,'height':h})
>   page.goto('http://127.0.0.1:5173/')
>   page.wait_for_selector('code')
>   assert page.locator('nav').inner_text().find('Page 1 of 30')>=0
>   assert page.locator('input').input_value()=='' and all(not s.input_value() for s in page.locator('select').all())
>   page.evaluate("""async()=>{for(const font of ['400 14px "Inter Variable"','600 15px "Inter Variable"','400 13px "JetBrains Mono"']) if(!(await document.fonts.load(font)).length)throw Error(font);await document.fonts.ready}""")
>   if args:
>    page.locator('input').fill(args[0])
>    for el,v in zip(page.locator('select').all(),args[1:]):el.select_option(v)
>    page.locator('h1').click()
>   page.evaluate('window.scrollTo(0,0)')
>   page.evaluate('document.fonts.ready')
>   path=out/(name+'.png')
>   page.screenshot(path=path,full_page=False)
>   with Image.open(path) as im: assert im.size==(w,h) and im.format=='PNG'
>   print(name,page.evaluate("""()=>{const all=s=>Array.from(document.querySelectorAll(s)), visible=s=>all(s).filter(e=>e.getBoundingClientRect().bottom<=innerHeight).length;
>   return [document.documentElement.scrollWidth-innerWidth,all('h2,code,td,.badge').filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).length,all('.badge').filter(e=>e.offsetHeight>30).length,visible('tbody tr'),visible('code'),all('input,select').map(e=>[e.offsetTop,e.offsetWidth,e.offsetHeight]),document.querySelector('input').scrollWidth>document.querySelector('input').clientWidth,document.querySelector('.summary').innerText]}"""))
>   if not args:
>    nav=page.locator('nav')
>    nav.scroll_into_view_if_needed()
>    assert nav.bounding_box()['x']+nav.bounding_box()['width']<=w
>    assert page.get_by_role('button',name='Previous').is_disabled()
>    page.get_by_role('button',name='Next').click()
>    assert '21' in page.locator('.summary').inner_text() and page.locator('.summary').bounding_box()['y']<h
>    page.get_by_role('button',name='Previous').click()
>    assert 'Page 1 of 30' in nav.inner_text()
>   page.close()
>  b.close()
> '@ | python -u -`
>
> - Ran `npm test`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/mobile-large.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/desktop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/laptop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/mobile-narrow.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/mobile-standard.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/tablet.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `@'
> from playwright.sync_api import sync_playwright
> import tempfile,json,math
> from pathlib import Path
> with sync_playwright() as p, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
>  profile=Path(folder)/'Default'
>  profile.mkdir()
>  (profile/'Preferences').write_text(json.dumps({'partition':{'default_zoom_level':{'x':math.log(2,1.2)},'per_host_zoom_levels':{'x':{'127.0.0.1':math.log(2,1.2)}}}}))
>  ctx=p.chromium.launch_persistent_context(folder,channel='chrome',headless=True,no_viewport=True,args=['--window-size=1440,900'])
>  page=ctx.pages[0]
>  page.on('console',lambda m: print(m.location,m.text) if m.type=='error' else None)
>  page.goto('http://127.0.0.1:5173')
>  page.wait_for_selector('code')
>  page.evaluate('document.fonts.ready')
>  print(page.evaluate('[innerWidth,outerWidth,devicePixelRatio,document.documentElement.scrollWidth]'))
>  assert page.evaluate('devicePixelRatio==2 && innerWidth===document.documentElement.scrollWidth')
>  ctx.close()
>  b=p.chromium.launch(channel='chrome')
>  ctx=b.new_context(reduced_motion='reduce',permissions=['clipboard-read','clipboard-write'])
>  page=ctx.new_page()
>  page.on('console',lambda m: print(m.location,m.text) if m.type=='error' else None)
>  page.on('pageerror',lambda e:print('ERROR',e))
>  page.goto('http://127.0.0.1:5173')
>  page.wait_for_selector('code')
>  page.evaluate('document.fonts.ready')
>  search=page.locator('input')
>  state,status=page.locator('select').all()
>  page.keyboard.press('/')
>  assert search.evaluate('e=>e===document.activeElement')
>  for control in (state,status,page.locator('.cin button').first):
>   page.keyboard.press('Tab')
>   assert control.evaluate("e=>e===document.activeElement && getComputedStyle(e).outlineWidth==='2px' && getComputedStyle(e).transitionDuration==='0s'")
>  page.keyboard.press('Enter')
>  page.get_by_text('CIN copied').first.wait_for()
>  assert page.evaluate('navigator.clipboard.readText()')==page.locator('code').first.inner_text()
>  page.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('blocked'))}})")
>  page.keyboard.press('Enter')
>  page.get_by_text('Copy failed',exact=False).first.wait_for()
>  print('keyboard clipboard and reduced motion passed')
>  for w in [320,359,360,361,375,430,639,640,641,768,959,960,961,1024,1099,1100,1440]:
>   page.set_viewport_size({'width':w,'height':812})
>   search.fill('')
>   status.select_option('Under Liquidation')
>   for term in ['', 'Orchidale Electricals (India) Private Limited','Everline Foods Pvt Ltd','U59778KL1992PTC131373','M'*500,'U63241UP2023PTC10000','U63241UP2023PTC100001','U63241UP2023PTC100000']:
>    if term: status.select_option('')
>    search.fill(term)
>    assert search.input_value()==term
>    if len(term)==500: assert '150' in page.locator('.summary').inner_text()
>    if term.startswith('U597'):assert '4,99,00,000' in page.locator('tbody').inner_text()
>    if term.startswith('U632'):assert 'U63241UP2023PTC100000'==page.locator('code').first.inner_text()
>    assert page.evaluate("innerWidth===document.documentElement.scrollWidth && [...document.querySelectorAll('td,code,h2,.badge')].every(e=>e.scrollWidth<=e.clientWidth+1)"),(w,term)
>   print(w,'passed')
>  state.select_option('Karnataka')
>  page.get_by_role('button',name='Clear filters').click()
>  assert search.input_value()=='U63241UP2023PTC100000'
>  search.fill('xyzabc123')
>  page.locator('.recover').click()
>  assert search.input_value()=='' and search.evaluate('e=>e===document.activeElement')
>  print('recovery passed')
>  b.close()
> '@ | python -u -`
>
> </details>
>
> Viewed 3 images
>
> Context compaction
>
> Source: automatic
> Status: completed
>
> I’ve captured the 14 updated views. I’m checking the search scenarios, keyboard navigation, and zoom behavior, then I’ll package the screenshots and verification output for review.
>
> <details><summary>Explored a file, ran 14 commands</summary>
>
> <details><summary>Explored a file</summary>
>
> - Read `C:/Users/user/.codex/attachments/f19784af-01b1-41cc-bde4-0c5141b65ef1/Pasted text.txt`
>
> </details>
>
> - Ran `git diff --stat; git status -u; git diff --check`
>
> - Ran `@'
> from playwright.sync_api import sync_playwright
> import tempfile,json,math
> from pathlib import Path
> with sync_playwright() as p, tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
>  profile=Path(folder)/'Default'
>  profile.mkdir()
>  (profile/'Preferences').write_text(json.dumps({'partition':{'default_zoom_level':{'x':math.log(2,1.2)},'per_host_zoom_levels':{'x':{'127.0.0.1':math.log(2,1.2)}}}}))
>  ctx=p.chromium.launch_persistent_context(folder,channel='chrome',headless=True,no_viewport=True,args=['--window-size=1440,900'])
>  page=ctx.pages[0]
>  page.on('console',lambda m: print(m.location,m.text) if m.type=='error' else None)
>  page.goto('http://127.0.0.1:5173')
>  page.wait_for_selector('code')
>  page.evaluate('document.fonts.ready')
>  print(page.evaluate('[innerWidth,outerWidth,devicePixelRatio,document.documentElement.scrollWidth]'))
>  assert page.evaluate('devicePixelRatio==2 && innerWidth===document.documentElement.scrollWidth')
>  ctx.close()
>  b=p.chromium.launch(channel='chrome')
>  ctx=b.new_context(reduced_motion='reduce',permissions=['clipboard-read','clipboard-write'])
>  page=ctx.new_page()
>  page.on('console',lambda m: print(m.location,m.text) if m.type=='error' else None)
>  page.on('pageerror',lambda e:print('ERROR',e))
>  page.goto('http://127.0.0.1:5173')
>  page.wait_for_selector('code')
>  page.evaluate('document.fonts.ready')
>  search=page.locator('input')
>  state,status=page.locator('select').all()
>  page.keyboard.press('/')
>  assert search.evaluate('e=>e===document.activeElement')
>  for control in (state,status,page.locator('.cin button').first):
>   page.keyboard.press('Tab')
>   assert control.evaluate("e=>e===document.activeElement && getComputedStyle(e).outlineWidth==='2px' && getComputedStyle(e).transitionDuration==='0s'")
>  page.keyboard.press('Enter')
>  page.get_by_text('CIN copied').first.wait_for()
>  assert page.evaluate('navigator.clipboard.readText()')==page.locator('code').first.inner_text()
>  page.evaluate("navigator.clipboard.writeText('x'.repeat(500))")
>  search.focus()
>  page.keyboard.press('Control+v')
>  assert search.input_value()=='x'*500
>  search.fill('')
>  page.locator('.cin button').first.focus()
>  page.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('blocked'))}})")
>  page.keyboard.press('Enter')
>  page.get_by_text('Copy failed',exact=False).first.wait_for()
>  print('keyboard clipboard and reduced motion passed')
>  for w in [320,359,360,361,375,430,639,640,641,768,959,960,961,1024,1099,1100,1440]:
>   page.set_viewport_size({'width':w,'height':812})
>   search.fill('')
>   status.select_option('Under Liquidation')
>   for term in ['', 'Orchidale Electricals (India) Private Limited','Everline Foods Pvt Ltd','U59778KL1992PTC131373','M'*500,'U63241UP2023PTC10000','U63241UP2023PTC100001','U63241UP2023PTC100000']:
>    if term: status.select_option('')
>    search.fill(term)
>    assert search.input_value()==term
>    if len(term)==500: assert '150' in page.locator('.summary').inner_text()
>    if term.startswith('U597'):assert '4,99,00,000' in page.locator('tbody').inner_text()
>    if term.startswith('U632'):assert 'U63241UP2023PTC100000'==page.locator('code').first.inner_text()
>    assert page.evaluate("innerWidth===document.documentElement.scrollWidth && [...document.querySelectorAll('td,code,h2,.badge')].every(e=>e.scrollWidth<=e.clientWidth+1)"),(w,term)
>   print(w,'passed')
>  state.select_option('Karnataka')
>  page.get_by_role('button',name='Clear filters').click()
>  assert search.input_value()=='U63241UP2023PTC100000'
>  search.fill('xyzabc123')
>  page.locator('.recover').click()
>  assert search.input_value()=='' and search.evaluate('e=>e===document.activeElement')
>  print('recovery passed')
>  b.close()
> '@ | python -u -`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/no-results-desktop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/cin-correction-desktop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/former-name-desktop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/duplicate-companies-mobile.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/cin-correction-mobile.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/long-company-name-mobile.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/duplicate-companies-desktop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `python -c "from PIL import Image;import base64,io;im=Image.open('design-review/after/filter-conflict-desktop.png');im.thumbnail((740,680));buf=io.BytesIO();im.save(buf,format='PNG');print(base64.b64encode(buf.getvalue()).decode())"`
>
> - Ran `Get-Content Design.md -Tail 75; Select-String -Path src/App.test.tsx -Pattern 'Aarohan|Manthan|former|shared|duplicate'`
>
> - Ran `Get-Content src/index.css -TotalCount 45; Get-Content src/Results.tsx -TotalCount 55; git ls-files "*companies*"`
>
> - Ran `Get-Content scripts/prepare-data.mjs -Tail 20; Get-Content src/index.css | Select-String '#[a-f0-9]{6}' | Select-Object -Last 16`
>
> - Ran `@'
> import sys
> sys.stdout.reconfigure(encoding='utf-8')
> from pathlib import Path
> import tempfile,subprocess,zipfile
> d=Path(tempfile.gettempdir())/'filesure-slice5-refinement'
> d.mkdir(exist_ok=True)
> print(d)
> for name,cmd in [('build','npm.cmd run build'),('test','npm.cmd test'),('status','git status -u'),('stat','git diff --stat'),('check','git diff --check'),('tracked','git diff'),('results','git diff --no-index -- /dev/null src/Results.tsx')]:
>  r=subprocess.run(cmd.split(),stdout=subprocess.PIPE,stderr=subprocess.STDOUT if name in ['test','build','check'] else subprocess.PIPE)
>  (d/(name+'.txt')).write_bytes(r.stdout)
>  print(name,r.returncode)
>  if name in ['test','build']: print(r.stdout.decode('utf8'))
>  assert r.returncode==int(name=='results')
> (d/'source.patch').write_bytes((d/'tracked.txt').read_bytes()+(d/'results.txt').read_bytes())
> with zipfile.ZipFile(d/'review.zip','w',zipfile.ZIP_DEFLATED) as z:
>  for file in [*d.glob('*.txt'),d/'source.patch']:z.write(file,file.name)
>  for file in Path('design-review').glob('*/*.png'):z.write(file)
> print('done')
> '@ | python -u -`
>
> </details>
>
> All 90 tests passed, and the production build succeeded. Chrome showed both Manthan incorporation dates together at 375 × 812. The overflow checks also passed at all 17 widths and at 200% zoom. I’m verifying the review archive includes the untracked `Results.tsx` alongside the tracked diff.
>
> <details><summary>Ran a command</summary>
>
> - Ran `$d = Join-Path $env:TEMP 'filesure-slice5-refinement'
> git apply --reverse --check "$d/source.patch"
> Get-Content "$d/results.txt" -TotalCount 6
> python -c "import zipfile;z=zipfile.ZipFile(r'$d/review.zip'); print(z.testzip(),len(z.namelist()),len([n for n in z.namelist() if n.endswith('.png')]))"
> git diff --exit-code -- src/search src/data companies.csv Spec.md scripts`
>
> </details>
</details>

# Slice 5 — Design refinement complete

**90 tests passed. Production build successful. All 14 requested screenshots captured and reviewed.**

No changes have been committed, pushed or deployed. Slice 6 has not started.

[Download the complete review package](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/review.zip) — includes 28 before-and-after screenshots, source diff, test output, build output and Git verification.

## 1. Design improvements

The interface now has a compact search workspace, stronger company identity hierarchy, clearer match explanations and more information-dense responsive layouts.

| DESIGN.md requirement | Result |
|---|---|
| Refined FileSure branding and fictional dataset disclosure | ✅ |
| Prominent search field and aligned filters | ✅ |
| Distinct selected and focused controls | ✅ |
| Professional desktop results table | ✅ |
| Readable CINs, dates and right-aligned capital | ✅ |
| Contextual same-name identification | ✅ |
| Restrained search highlighting | ✅ |
| Distinct matched former names | ✅ |
| Explicit CIN suggestion uncertainty | ✅ |
| Contextual empty states and recovery | ✅ |
| Responsive tablet and mobile cards | ✅ |
| Keyboard navigation and focus indicators | ✅ |
| Accessible copy feedback | ✅ |
| Reduced-motion support | ✅ |

### Desktop

![Refined desktop](design-review/after/desktop.png)

### Identically named companies

![Duplicate companies](design-review/after/duplicate-companies-desktop.png)

### Incorrect CIN

![CIN correction](design-review/after/cin-correction-desktop.png)

### Mobile

![Mobile duplicate companies](design-review/after/duplicate-companies-mobile.png)

## 2. Files modified

| File | Purpose |
|---|---|
| `src/App.tsx` | Search workspace, contextual guidance, filter recovery and result summaries |
| `src/Results.tsx` | Company presentation, highlighting, copy feedback and identity emphasis |
| `src/index.css` | Typography, colour tokens, responsive layouts and interaction states |
| `src/App.test.tsx` | Presentation regression coverage |
| `index.html` | Browser title and favicon using the existing brand mark |
| `design-review/after/` | 14 new viewport screenshots |

`src/Results.tsx` was already untracked before this refinement. The existing changes to `package.json` and `package-lock.json` were preserved.

**No additional dependencies were introduced during this refinement.**

## 3. Same-name company identification

The implementation uses the complete filtered result set before pagination.

1. Select exact and normalised current-name matches.
2. Group by the original registered name.
3. Count distinct CINs within each group.
4. Display guidance when at least two qualifying companies share a name.
5. Emphasise their CINs and incorporation dates while retaining the original ranking.

Former-name matches remain visible without inflating the duplicate count.

### Verified dataset examples

| Search | Observed behaviour |
|---|---|
| Manthan Logistics Private Limited | 5 of 6 results share the registered name |
| Manthan + Telangana + Active | 2 qualifying companies |
| Aarohan Foods Pvt Ltd | 2 of 4 results share the registered name |
| Aarohan Infra (India) Private Limited | Different original spellings remain distinct |
| Manthan Logistics | No duplicate guidance |
| Single qualifying result | No duplicate guidance |
| Former-name-only search | No duplicate guidance |

The filtered Manthan pair retains both identities in the original order.

| CIN | Incorporated | Paid-up capital |
|---|---|---:|
| `U16488TG1997PTC100685` | 23 Oct 1997 | ₹4,29,00,000 |
| `U98736TG2000PTC157129` | 5 Dec 2000 | ₹3,28,00,000 |

Both incorporation dates are visible together at **375 × 812**.

## 4. Visual defects identified and corrected

- Replaced the awkward mobile placeholder overlay with a native placeholder.
- Reduced unnecessary vertical spacing around CINs.
- Reduced typical mobile card height from approximately 226 px to 182 px.
- Corrected desktop column proportions after inspecting the first render.
- Corrected the interrupted divider in tablet cards.
- Improved narrow-screen summary alignment.
- Reserved space for the search clear button.
- Removed fragmented highlighting from full-name matches.
- Removed the disconnected “Did you mean” wording.
- Corrected the missing favicon request.

The suggested CIN now appears beneath an amber warning that explicitly communicates uncertainty. The original input remains unchanged.

## 5. Automated tests

The initial baseline was **81 passing tests**. Nine additional regression cases bring the total to **90**.

Existing presentation assertions were updated where the design intentionally changed copy feedback, CIN suggestion wording and full-name highlighting. The underlying functional guarantees remain covered.

### Actual `npm test` output

```text
> filesure-company-search@0.1.0 pretest
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 test
> vitest run

 RUN  v3.2.7 D:/filesure-company-search

 ✓ src/search/searchCompanies.test.ts (17 tests) 300ms
 ✓ src/search/slice3.test.ts (33 tests) 418ms
 ✓ src/App.test.tsx (40 tests) 8717ms
   ✓ Search interface > T52 explains invalid or unsuccessful input  376ms
   ✓ Search interface > T07 reaches all 600 companies in alphabetical order across 30 pages  2391ms
   ✓ Search interface > T47–T50 distinguishes a filter conflict and preserves inputs during recovery  407ms
   ✓ Search interface > T55–T56 resets the page on query, state, and status changes  722ms

 Test Files  3 passed (3)
      Tests  90 passed (90)
   Start at  10:50:01
   Duration  16.53s (transform 715ms, setup 0ms, collect 1.85s, tests 9.44s, environment 4.11s, prepare 5.54s)
```

[Raw test output](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/test.txt)

## 6. Production build

### Actual `npm run build` output

```text
> filesure-company-search@0.1.0 prebuild
> npm run data:prepare

> filesure-company-search@0.1.0 data:prepare
> node scripts/prepare-data.mjs

Validated and generated 600 companies (600 unique CINs).

> filesure-company-search@0.1.0 build
> tsc --noEmit && vite build

vite v6.4.6 building for production...
transforming...
✓ 2253 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                               0.72 kB │ gzip:  0.47 kB
dist/assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2   21.17 kB
dist/assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff    27.50 kB
dist/assets/inter-latin-wght-normal-B-_oQOMI.woff2           48.37 kB
dist/assets/index-CZhAsRED.css                               14.26 kB │ gzip:  4.09 kB
dist/assets/index-B9ZpX-wt.js                               366.68 kB │ gzip: 94.10 kB
✓ built in 15.24s
```

[Raw build output](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/build.txt)

TypeScript compilation passed. No lint script is configured.

## 7. Screenshot verification

All screenshots were captured using Playwright with Chrome at DPR 1 after the bundled fonts loaded. The original screenshots are preserved.

### Default browsing

| Viewport | Before | After |
|---|---|---|
| 1440 × 900 | [Desktop](design-review/before/desktop.png) | [Desktop](design-review/after/desktop.png) |
| 1024 × 768 | [Laptop](design-review/before/laptop.png) | [Laptop](design-review/after/laptop.png) |
| 768 × 1024 | [Tablet](design-review/before/tablet.png) | [Tablet](design-review/after/tablet.png) |
| 430 × 932 | [Large mobile](design-review/before/mobile-large.png) | [Large mobile](design-review/after/mobile-large.png) |
| 375 × 812 | [Standard mobile](design-review/before/mobile-standard.png) | [Standard mobile](design-review/after/mobile-standard.png) |
| 320 × 640 | [Narrow mobile](design-review/before/mobile-narrow.png) | [Narrow mobile](design-review/after/mobile-narrow.png) |

### Search scenarios

| Scenario | Viewport | Before | After |
|---|---|---|---|
| Duplicate companies | 1440 × 900 | [Before](design-review/before/duplicate-companies-desktop.png) | [After](design-review/after/duplicate-companies-desktop.png) |
| Former name | 1440 × 900 | [Before](design-review/before/former-name-desktop.png) | [After](design-review/after/former-name-desktop.png) |
| CIN correction | 1440 × 900 | [Before](design-review/before/cin-correction-desktop.png) | [After](design-review/after/cin-correction-desktop.png) |
| No results | 1440 × 900 | [Before](design-review/before/no-results-desktop.png) | [After](design-review/after/no-results-desktop.png) |
| Filter conflict | 1440 × 900 | [Before](design-review/before/filter-conflict-desktop.png) | [After](design-review/after/filter-conflict-desktop.png) |
| Duplicate companies | 375 × 812 | [Before](design-review/before/duplicate-companies-mobile.png) | [After](design-review/after/duplicate-companies-mobile.png) |
| CIN correction | 375 × 812 | [Before](design-review/before/cin-correction-mobile.png) | [After](design-review/after/cin-correction-mobile.png) |
| Long company name | 320 × 640 | [Before](design-review/before/long-company-name-mobile.png) | [After](design-review/after/long-company-name-mobile.png) |

### Additional browser checks

| Verification | Result |
|---|---|
| Horizontal overflow across all 14 screenshots | ✅ None detected |
| Clipped company names, CINs or badges | ✅ None detected |
| Widths surrounding responsive breakpoints | ✅ 17 widths passed |
| Under Liquidation at 320 px | ✅ |
| Maximum capital of ₹4,99,00,000 | ✅ |
| 500-character clipboard paste | ✅ |
| Exact, incomplete and suggested CIN | ✅ |
| Keyboard navigation and `/` shortcut | ✅ |
| Keyboard focus indicators | ✅ |
| Clipboard success | ✅ |
| Simulated clipboard rejection | ✅ |
| Search and filter recovery | ✅ |
| Previous and Next pagination | ✅ |
| 200% browser zoom | ✅ |
| Reduced-motion preferences | ✅ |
| Unexpected browser console errors | ✅ None observed |

## 8. Functional safeguards

Git verification confirmed no tracked changes to the following.

- Search engine, ranking and normalisation.
- CIN classification and typo tolerance.
- Data ingestion scripts.
- Original `companies.csv`.
- `Spec.md`.

`Design.md` remains unchanged and untracked.

The existing preparation script regenerated the derived JSON during testing and building, successfully validating all **600 companies and 600 unique CINs**.

The 20-record page size and 150-character search policy remain intact.

## 9. Git evidence

### `git diff --stat`

```text
 index.html        |   3 +-
 package-lock.json |  40 +++++++++-
 package.json      |   3 +
 src/App.test.tsx  | 141 ++++++++++++++++++++++++++++++---
 src/App.tsx       | 229 ++++++++++++++++++++++++++++++++++++------------------
 src/index.css     | 181 +++++++++++++++++++++++++++++++++++++++++-
 6 files changed, 506 insertions(+), 91 deletions(-)
```

This includes pre-existing Slice 5 changes relative to HEAD. The untracked `src/Results.tsx` contains an additional 84 lines.

- [Complete source diff, including Results.tsx](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/source.patch)
- [Tracked Git diff](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/tracked.txt)
- [Untracked Results.tsx diff](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/results.txt)
- [Complete git status -u output](C:/Users/user/AppData/Local/Temp/filesure-slice5-refinement/status.txt)

### `git status -u`

```text
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   index.html
	modified:   package-lock.json
	modified:   package.json
	modified:   src/App.test.tsx
	modified:   src/App.tsx
	modified:   src/index.css

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	Design.md
	design-review/after/cin-correction-desktop.png
	design-review/after/cin-correction-mobile.png
	design-review/after/desktop.png
	design-review/after/duplicate-companies-desktop.png
	design-review/after/duplicate-companies-mobile.png
	design-review/after/filter-conflict-desktop.png
	design-review/after/former-name-desktop.png
	design-review/after/laptop.png
	design-review/after/long-company-name-mobile.png
	design-review/after/mobile-large.png
	design-review/after/mobile-narrow.png
	design-review/after/mobile-standard.png
	design-review/after/no-results-desktop.png
	design-review/after/tablet.png
	design-review/before/cin-correction-desktop.png
	design-review/before/cin-correction-mobile.png
	design-review/before/desktop.png
	design-review/before/duplicate-companies-desktop.png
	design-review/before/duplicate-companies-mobile.png
	design-review/before/filter-conflict-desktop.png
	design-review/before/former-name-desktop.png
	design-review/before/laptop.png
	design-review/before/long-company-name-mobile.png
	design-review/before/mobile-large.png
	design-review/before/mobile-narrow.png
	design-review/before/mobile-standard.png
	design-review/before/no-results-desktop.png
	design-review/before/tablet.png
	src/Results.tsx

no changes added to commit (use "git add" and/or "git commit -a")
```

`git diff --check` passed. Git emitted its existing Windows LF-to-CRLF warnings. The combined source patch also passed reverse-application verification.

## 10. Remaining limitations and design review

No material functional conflict with `Spec.md` was identified.

A few considerations remain for independent review.

- Desktop displays approximately seven complete initial results and most of an eighth. The slightly increased row spacing improves identity separation.
- Long mobile queries scroll within the native input. The complete registered name remains visible in the result.
- Highlighting deliberately skips uncertain literal matches to avoid misleading emphasis.
- Browser verification used Chrome. Safari, Firefox, physical mobile devices and screen-reader software remain unverified.
- Clipboard failure was tested using a simulated rejection.
- The optional frontend-design and Impeccable skills were unavailable. I followed `Design.md` using the installed unslop and ponytail skills.

The strongest improvements are the same-name company distinction, explicit CIN uncertainty and mobile information density.

**Slice 5 is ready for independent review. All changes remain uncommitted.**

> npx skills add anthropics/skills --skill frontend-design -g -a codex

<details><summary>2 previous messages</summary>

> I’ll run the requested global skill installation and check that `frontend-design` is available to Codex.
>
> <details><summary>Ran 2 commands</summary>
>
> - Ran `npx skills add anthropics/skills --skill frontend-design -g -a codex`
> - Ran `npx skills add anthropics/skills --skill frontend-design -g -a codex`
>
> </details>
</details>

Installed `frontend-design` globally for Codex at `C:\Users\user\.agents\skills\frontend-design`. The installer reported success. The first attempt was blocked by sandbox access to npm, so I reran the requested command with approval.

> npx skills add anthropics/skills --skill frontend-design -g -a codex

`frontend-design` is already installed globally for Codex at `C:\Users\user\.agents\skills\frontend-design`.
