import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  Info,
  ListFilter,
  Search,
  SearchX,
  TriangleAlert,
  X,
} from 'lucide-react';
import { MatchCategory } from '../../../src/search/searchCompanies';
import {
  FULL_PLACEHOLDER,
  SHORT_PLACEHOLDER,
  STATES,
  STATUSES,
  type PreviewController,
} from '../useCompanySearch';
import {
  CopyCinButton,
  FileSureMark,
  FormerNameLine,
  formatCapital,
  formatDate,
  highlightLiteral,
  isDirectPartialMatch,
} from '../components/SharedPrimitives';
import './swiss.css';

export default function SwissConcept({ ctrl }: { ctrl: PreviewController }) {
  const {
    query,
    state,
    status,
    page,
    matches,
    results,
    visibleRows,
    pageCount,
    rangeLabel,
    shared,
    hasSuggestions,
    noticeTitle,
    noticeDetail,
    hasConflict,
    isSmallPhone,
    searchRef,
    summaryRef,
    changeQuery,
    changeState,
    changeStatus,
    clearSearch,
    clearFilters,
    goToPage,
  } = ctrl;

  const hasFilters = Boolean(state || status);
  const padPage = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="c2-root">
      <div className="c2-frame">
        <header className="c2-header">
          <div className="c2-brand">
            <span className="c2-brand-mark">
              <FileSureMark size={15} />
            </span>
            <span className="c2-brand-word">FileSure</span>
          </div>
          <div className="c2-header-right">
            <span className="c2-dataset">
              <Database size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Fictional dataset</span>
            </span>
          </div>
        </header>

        <main>
          {/* Unified zero-gap Swiss command grid */}
          <section className="c2-command-grid" aria-label="Search and filter command bar">
            <div className="c2-title-cell">
              <h1 className="c2-title">Company search</h1>
              <span className="c2-total-mono" aria-hidden="true">
                {hasSuggestions
                  ? `${results.length} ${results.length === 1 ? 'suggestion' : 'suggestions'}`
                  : `${String(results.length).padStart(3, '0')} / 600`}
              </span>
            </div>

            <div role="search" className="c2-search-cell">
              <Search className="c2-search-icon" size={16} strokeWidth={2} aria-hidden="true" />
              <input
                id="c2-company-search"
                ref={searchRef}
                type="search"
                aria-label="Search companies"
                aria-keyshortcuts="/"
                aria-describedby="c2-search-help"
                value={query}
                onChange={e => changeQuery(e.target.value)}
                placeholder={isSmallPhone ? SHORT_PLACEHOLDER : FULL_PLACEHOLDER}
                className="c2-search-input"
              />
              <span id="c2-search-help" className="sr-only">
                {FULL_PLACEHOLDER}
              </span>
              {query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  title="Clear search"
                  className="c2-clear-btn"
                >
                  <X size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              ) : (
                <kbd className="c2-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <label className={state ? 'c2-filter-cell c2-filter-active' : 'c2-filter-cell'}>
              <span className="c2-filter-tag">State</span>
              <select
                value={state}
                onChange={e => changeState(e.target.value)}
                className="c2-select"
              >
                <option value="">All states</option>
                {STATES.map(opt => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="c2-caret" size={14} strokeWidth={2} aria-hidden="true" />
            </label>

            <label className={status ? 'c2-filter-cell c2-filter-active' : 'c2-filter-cell'}>
              <span className="c2-filter-tag">Status</span>
              <select
                value={status}
                onChange={e => changeStatus(e.target.value)}
                className="c2-select"
              >
                <option value="">All statuses</option>
                {STATUSES.map(opt => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="c2-caret" size={14} strokeWidth={2} aria-hidden="true" />
            </label>
          </section>

          {/* Exposed Summary Rail */}
          <div className="c2-summary-rail" tabIndex={-1} ref={summaryRef}>
            <div role="status" aria-atomic="true" className="c2-status-region">
              {!results.length ? (
                <div className="c2-empty">
                  <span className="c2-empty-icon">
                    {hasConflict ? (
                      <ListFilter size={18} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <SearchX size={18} strokeWidth={2} aria-hidden="true" />
                    )}
                  </span>
                  <div className="c2-empty-copy">
                    <h2>{noticeTitle}</h2>
                    {noticeDetail && <p>{noticeDetail}</p>}
                  </div>
                  <div className="c2-empty-actions">
                    {!matches.length && (
                      <button type="button" onClick={clearSearch} className="c2-btn-accent">
                        Clear search
                      </button>
                    )}
                    {hasFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className={hasConflict ? 'c2-btn-accent' : 'c2-btn-outline'}
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              ) : hasSuggestions ? (
                <div className="c2-warning">
                  <TriangleAlert size={16} strokeWidth={2} aria-hidden="true" />
                  <div>
                    <strong>{noticeTitle}</strong>
                    <span>{noticeDetail}</span>
                  </div>
                </div>
              ) : (
                <div className="c2-rail-row">
                  <div className="c2-rail-top">
                    <div className="c2-rail-counts">
                      <span className="c2-range-text">
                        Showing <strong>{rangeLabel}</strong>{' '}
                        {results.length === 1 ? 'company' : 'companies'}
                      </span>
                      {noticeTitle && <span className="c2-match-indicator">{noticeTitle}</span>}
                    </div>
                    {hasFilters && (
                      <button type="button" onClick={clearFilters} className="c2-rail-clear">
                        Clear filters
                      </button>
                    )}
                  </div>
                  {shared.guidance && (
                    <span className="c2-guidance">
                      <Info size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{shared.guidance}</span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {results.length > 0 && (
            <>
              <table aria-label="Companies" className="c2-table">
                <thead>
                  <tr>
                    <th scope="col">Company &amp; CIN</th>
                    <th scope="col">State</th>
                    <th scope="col">Incorporated</th>
                    <th scope="col">Status</th>
                    <th scope="col">Paid-up capital</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map(({ company, match }) => {
                    const direct = isDirectPartialMatch(match);
                    const isShared = shared.cins.has(company.company_number);
                    const isIncomplete = match?.category === MatchCategory.IncompleteCin;
                    const isSuggested = match?.category === MatchCategory.SuggestedCin;
                    return (
                      <tr
                        key={company.company_number}
                        className={isShared ? 'c2-row c2-row-shared' : 'c2-row'}
                      >
                        <td className="c2-cell-entity">
                          <div className="c2-entity-main">
                            <h2 className="c2-company-name">
                              {direct && match?.source === 'current'
                                ? highlightLiteral(company.name, query)
                                : company.name}
                            </h2>
                            {isIncomplete && (
                              <p className="c2-candidate">Suggested CIN · Incomplete input</p>
                            )}
                            {isSuggested && <p className="c2-candidate">Suggested CIN</p>}
                            <div className="c2-cin-row">
                              <code data-testid="company-cin" className="c2-cin">
                                {company.company_number}
                              </code>
                              <CopyCinButton cin={company.company_number} iconSize={13} />
                            </div>
                          </div>
                          <FormerNameLine
                            match={match}
                            oldName={company.old_name}
                            query={query}
                            className="c2-former"
                          />
                        </td>
                        <td className="c2-cell-state">
                          <span className="c2-mobile-label" aria-hidden="true">
                            State
                          </span>
                          <span>{company.state}</span>
                        </td>
                        <td className="c2-cell-date">
                          <span className="c2-mobile-label" aria-hidden="true">
                            Incorporated
                          </span>
                          <time dateTime={company.incorporated}>
                            {formatDate(company.incorporated)}
                          </time>
                        </td>
                        <td className="c2-cell-status">
                          <span className="c2-mobile-label" aria-hidden="true">
                            Status
                          </span>
                          <span className="c2-status-item" data-status={company.status}>
                            <span className="c2-status-sq" aria-hidden="true" />
                            <span>{company.status}</span>
                          </span>
                        </td>
                        <td className="c2-cell-capital">
                          <span className="c2-mobile-label" aria-hidden="true">
                            Paid-up capital
                          </span>
                          <span>{formatCapital(company.paid_up_capital_inr)}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {pageCount > 1 && (
                <nav aria-label="Pagination" className="c2-pagination">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => goToPage(page - 1)}
                    className="c2-page-btn"
                  >
                    <ChevronLeft size={15} strokeWidth={2} aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <span className="c2-page-index">
                    Page {padPage(page)} / {padPage(pageCount)}
                  </span>
                  <button
                    type="button"
                    disabled={page === pageCount}
                    onClick={() => goToPage(page + 1)}
                    className="c2-page-btn"
                  >
                    <span>Next</span>
                    <ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
