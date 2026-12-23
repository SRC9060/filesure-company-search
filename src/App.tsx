import { useEffect, useMemo, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { companies } from './data/companies';
import { MatchCategory, type SearchResult, searchCompanies, searchLimit } from './search/searchCompanies';
import Results from './Results';
import StateCombobox from './components/StateCombobox';
import StatusDropdown from './components/StatusDropdown';
import CinInfoPopover from './components/CinInfoPopover';
import SortDropdown, { type SortMode, sortResults } from './components/SortDropdown';
import {
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Info,
  ListFilter,
  Search,
  SearchX,
  TriangleAlert,
  X,
} from 'lucide-react';

const states = [...new Set(companies.map(company => company.state))].sort();
const statuses = [...new Set(companies.map(company => company.status))].sort();
const pageSize = 20;
const placeholder = 'Search by company name, former name or CIN';

function sharedIdentities(results: SearchResult[]) {
  const groups = new Map<string, Set<string>>();
  for (const { company, match } of results) {
    if (match?.category !== MatchCategory.ExactCurrent && match?.category !== MatchCategory.NormalisedCurrent) continue;
    const group = groups.get(company.name) ?? new Set<string>();
    group.add(company.company_number);
    groups.set(company.name, group);
  }
  const shared = [...groups.values()].filter(group => group.size > 1);
  const cins = new Set(shared.flatMap(group => [...group]));
  let guidance = '';
  if (shared.length > 1) guidance = 'Some companies share a registered name.';
  else if (shared.length === 1) {
    const count = cins.size === results.length ? `${cins.size} companies` : `${cins.size} of ${results.length} results`;
    guidance = `${count} share this registered name.`;
  }
  return { cins, guidance };
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [page, setPage] = useState(1);

  const matches = useMemo(() => searchCompanies(query), [query]);
  const filteredResults = useMemo(
    () =>
      matches.filter(
        ({ company }) => (!state || company.state === state) && (!status || company.status === status),
      ),
    [matches, state, status],
  );
  const { cins, guidance } = useMemo(() => sharedIdentities(filteredResults), [filteredResults]);
  const category = filteredResults[0]?.match?.category;
  const suggestions = category === MatchCategory.SuggestedCin || category === MatchCategory.IncompleteCin;
  const canSort = filteredResults.length > 1 && !suggestions;
  const results = useMemo(
    () => (canSort ? sortResults(filteredResults, sortMode) : filteredResults),
    [canSort, filteredResults, sortMode],
  );
  const pageCount = Math.ceil(results.length / pageSize);
  const visibleCompanies = results.slice((page - 1) * pageSize, page * pageSize);

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  const incomplete = results.some(result => result.match?.category === MatchCategory.IncompleteCin);
  const conflict = !results.length && matches.length > 0;

  let title = '';
  let detail = '';
  if (query.length > searchLimit) {
    title = `Shorten your search to ${searchLimit} characters or fewer.`;
  } else if (!matches.length && !/[\p{L}\p{N}]/u.test(query)) {
    title = 'Enter a company name or CIN.';
  } else if (conflict) {
    title = 'No companies match your filters';
    detail =
      matches[0].match?.category === MatchCategory.ExactCin
        ? 'This CIN matches a company outside the selected filters.'
        : 'Try removing the selected state or status.';
  } else if (!results.length) {
    title = 'No companies found';
    detail = 'Check the spelling, try fewer words or search by former name or CIN.';
  } else if (suggestions) {
    title = incomplete ? 'This CIN may be incomplete' : 'No exact CIN found';
    detail =
      results.length === 1
        ? '1 suggested CIN. Verify the number before using it.'
        : `${results.length} suggested CINs. Verify the numbers before using them.`;
  } else if (category === MatchCategory.PartialCin) {
    title = 'Partial CIN matches';
  } else if (category === MatchCategory.ExactCin) {
    title = 'Exact CIN match';
  } else if (category === MatchCategory.ApproximateCurrent || category === MatchCategory.ApproximateFormer) {
    title = 'Approximate name matches';
  }

  const small = useMediaQuery('(max-width: 639px)');
  const compact = useMediaQuery('(max-width: 959px)');

  const search = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const first = (page - 1) * pageSize + 1;
  const last = first + visibleCompanies.length - 1;

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.closest('input, textarea, select, [role="textbox"], [role="combobox"]'))
      ) {
        return;
      }
      event.preventDefault();
      search.current?.focus();
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);

  function clearSearch() {
    changeQuery('');
    search.current?.focus();
  }

  function clearFilters() {
    setState('');
    setStatus('');
    setPage(1);
    search.current?.focus();
  }

  function goTo(next: number) {
    setPage(next);
    summary.current?.focus({ preventScroll: true });
    summary.current?.scrollIntoView?.({ block: 'start' });
  }

  const hasFilters = Boolean(state || status);

  function renderResultCount() {
    if (results.length === 1) {
      return (
        <>
          <strong>1</strong> company
        </>
      );
    }
    if (pageCount <= 1) {
      return (
        <>
          <strong>{results.length}</strong> companies
        </>
      );
    }
    const rangeText = `${first}–${last} of ${results.length}`;
    if (small) {
      return (
        <>
          <strong>{rangeText}</strong> companies
        </>
      );
    }
    return (
      <>
        Showing <strong>{rangeText}</strong> companies
      </>
    );
  }

  return (
    <>
      <header>
        <div className="wrap header-inner">
          <div className="brand">
            <span className="brand-mark">
              <FileCheck2 size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="brand-word">FileSure</span>
          </div>
        </div>
      </header>

      <main>
        <div className="band">
          <div className="wrap">
            <h1>Company search</h1>
            <div role="search" className="toolbar">
              <div className="search-box">
                <Search className="search-icon" size={18} strokeWidth={1.85} aria-hidden="true" />
                <input
                  id="company-search"
                  ref={search}
                  type="search"
                  aria-label="Search companies"
                  aria-keyshortcuts="/"
                  value={query}
                  onChange={event => changeQuery(event.target.value)}
                  aria-describedby="search-help"
                  placeholder={small ? 'Name, former name or CIN' : placeholder}
                />
                <span id="search-help" className="sr-only">
                  {placeholder}
                </span>
                {query ? (
                  <button
                    type="button"
                    className="clear-input"
                    onClick={clearSearch}
                    title="Clear search"
                  >
                    <X size={16} strokeWidth={1.85} aria-hidden="true" />
                    <span className="sr-only">Clear search</span>
                  </button>
                ) : (
                  <kbd aria-hidden="true">/</kbd>
                )}
              </div>

              <StateCombobox
                id="state-filter"
                label="State"
                options={states}
                value={state}
                onChange={value => {
                  setState(value);
                  setPage(1);
                }}
              />

              <StatusDropdown
                id="status-filter"
                label="Status"
                options={statuses}
                value={status}
                onChange={value => {
                  setStatus(value);
                  setPage(1);
                }}
              />
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="summary" tabIndex={-1} ref={summary}>
            <div role="status" aria-atomic="true" className="summary-live">
              {!results.length ? (
                <div className="empty">
                  <span className="empty-icon">
                    {conflict ? (
                      <ListFilter size={20} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <SearchX size={20} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </span>
                  <div className="empty-body">
                    <h2>{title}</h2>
                    {detail && <p>{detail}</p>}
                  </div>
                </div>
              ) : suggestions ? (
                <div className="warning">
                  <TriangleAlert size={18} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span className="warning-sep" aria-hidden="true"> — </span>
                    <span>{detail}</span>
                  </div>
                </div>
              ) : (
                <div className="summary-count-row">
                  <p className="summary-count">
                    {renderResultCount()}
                    {title && <span className="hint">{title}</span>}
                  </p>
                  <span className="summary-dataset">
                    <span aria-hidden="true">· </span>Fictional dataset
                  </span>
                </div>
              )}
            </div>

            {(compact && results.length > 0) || canSort || !matches.length || hasFilters ? (
              <div className="summary-actions">
                {canSort && (
                  <SortDropdown
                    id="sort-results"
                    value={sortMode}
                    onChange={next => {
                      setSortMode(next);
                      setPage(1);
                    }}
                  />
                )}
                {compact && results.length > 0 && <CinInfoPopover variant="inline" hasResults={results.length > 0} />}
                {!matches.length && (
                  <button type="button" className="recover" onClick={clearSearch}>
                    Clear search
                  </button>
                )}
                {hasFilters && (
                  <button type="button" className={conflict ? 'recover' : 'clear-filters-btn'} onClick={clearFilters}>
                    Clear filters
                  </button>
                )}
              </div>
            ) : null}

            {results.length > 0 && !suggestions && guidance && (
              <p className="guidance" role="status" aria-live="polite">
                <Info size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>{guidance} Check the CIN and incorporation date.</span>
              </p>
            )}
          </div>

          {results.length > 0 && (
            <Results
              rows={visibleCompanies}
              query={query}
              shared={cins}
              showHeaderCinInfo={!compact}
            />
          )}

          {pageCount > 1 && (
            <nav aria-label="Pagination">
              <button type="button" disabled={page === 1} onClick={() => goTo(page - 1)}>
                <ChevronLeft size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="page-meta">
                Page <strong>{page}</strong> of {pageCount}
              </span>
              <button type="button" disabled={page === pageCount} onClick={() => goTo(page + 1)}>
                <span>Next</span>
                <ChevronRight size={15} strokeWidth={1.85} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <span className="footer-word">FileSure</span>
            <span className="footer-sep" aria-hidden="true">·</span>
            <span className="footer-product">Company Search</span>
          </div>
          <p className="footer-note">
            Uses 600 fictional company records. Not connected to any official company registry.
          </p>
        </div>
      </footer>
      <Analytics />
    </>
  );
}
