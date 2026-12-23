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
import './editorial.css';

export default function EditorialConcept({ ctrl }: { ctrl: PreviewController }) {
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

  return (
    <div className="c1-root">
      <header className="c1-header">
        <div className="c1-wrap c1-header-inner">
          <div className="c1-brand">
            <span className="c1-brand-mark">
              <FileSureMark size={17} />
            </span>
            <span className="c1-brand-word">FileSure</span>
            <span className="c1-brand-divider" aria-hidden="true" />
            <span className="c1-brand-sub">Company Register</span>
          </div>
          <span className="c1-dataset">
            <Database size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Fictional dataset</span>
          </span>
        </div>
      </header>

      <main className="c1-main">
        <div className="c1-wrap">
          <div className="c1-masthead">
            <h1 className="c1-title">Company search</h1>
            <p className="c1-edition-count" aria-hidden="true">
              {hasSuggestions
                ? `${results.length} ${results.length === 1 ? 'suggestion' : 'suggestions'}`
                : `${results.length} ${results.length === 1 ? 'record' : 'records'}`}
            </p>
          </div>

          <section className="c1-control-frame" aria-label="Search and filter controls">
            <div role="search" className="c1-search-row">
              <Search className="c1-search-icon" size={18} strokeWidth={1.75} aria-hidden="true" />
              <input
                id="c1-company-search"
                ref={searchRef}
                type="search"
                aria-label="Search companies"
                aria-keyshortcuts="/"
                aria-describedby="c1-search-help"
                value={query}
                onChange={e => changeQuery(e.target.value)}
                placeholder={isSmallPhone ? SHORT_PLACEHOLDER : FULL_PLACEHOLDER}
                className="c1-search-input"
              />
              <span id="c1-search-help" className="sr-only">
                {FULL_PLACEHOLDER}
              </span>
              {query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  title="Clear search"
                  className="c1-clear-input"
                >
                  <X size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              ) : (
                <kbd className="c1-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div className="c1-filter-strip">
              <div className="c1-filters">
                <label className="c1-filter">
                  <span className="c1-filter-label">State</span>
                  <span className="c1-select-wrap">
                    <select
                      value={state}
                      onChange={e => changeState(e.target.value)}
                      className={state ? 'c1-select c1-select-active' : 'c1-select'}
                    >
                      <option value="">All states</option>
                      {STATES.map(opt => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </label>

                <label className="c1-filter">
                  <span className="c1-filter-label">Status</span>
                  <span className="c1-select-wrap">
                    <select
                      value={status}
                      onChange={e => changeStatus(e.target.value)}
                      className={status ? 'c1-select c1-select-active' : 'c1-select'}
                    >
                      <option value="">All statuses</option>
                      {STATUSES.map(opt => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </label>
              </div>

              <div className="c1-strip-meta">
                {results.length > 0 && !hasSuggestions && (
                  <span className="c1-strip-count">
                    Showing <strong>{rangeLabel}</strong>{' '}
                    {results.length === 1 ? 'company' : 'companies'}
                  </span>
                )}
                {hasFilters && results.length > 0 && (
                  <button type="button" onClick={clearFilters} className="c1-text-action">
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </section>

          <div className="c1-summary" tabIndex={-1} ref={summaryRef}>
            <div role="status" aria-atomic="true" className="c1-status-live">
              {!results.length ? (
                <div className="c1-empty">
                  <span className="c1-empty-icon">
                    {hasConflict ? (
                      <ListFilter size={20} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <SearchX size={20} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </span>
                  <div className="c1-empty-body">
                    <h2>{noticeTitle}</h2>
                    {noticeDetail && <p>{noticeDetail}</p>}
                  </div>
                  <div className="c1-empty-actions">
                    {!matches.length && (
                      <button type="button" onClick={clearSearch} className="c1-btn-primary">
                        Clear search
                      </button>
                    )}
                    {hasFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className={hasConflict ? 'c1-btn-primary' : 'c1-btn-secondary'}
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              ) : hasSuggestions ? (
                <div className="c1-warning">
                  <TriangleAlert size={17} strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <strong>{noticeTitle}</strong>
                    <span>{noticeDetail}</span>
                  </div>
                </div>
              ) : (
                <>
                  {(noticeTitle || shared.guidance) && (
                    <div className="c1-meta-notices">
                      {noticeTitle && <span className="c1-match-tag">{noticeTitle}</span>}
                      {shared.guidance && (
                        <p className="c1-guidance">
                          <Info size={15} strokeWidth={1.75} aria-hidden="true" />
                          <span>{shared.guidance}</span>
                        </p>
                      )}
                    </div>
                  )}
                  <span className="sr-only">
                    Showing {rangeLabel} {results.length === 1 ? 'company' : 'companies'}
                  </span>
                </>
              )}
            </div>
          </div>

          {results.length > 0 && (
            <div className="c1-ledger">
              <table aria-label="Companies" className="c1-table">
                <thead>
                  <tr>
                    <th scope="col">Registered entity &amp; CIN</th>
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
                        className={isShared ? 'c1-row c1-row-shared' : 'c1-row'}
                      >
                        <td className="c1-cell-entity">
                          <h2 className="c1-company-name">
                            {direct && match?.source === 'current'
                              ? highlightLiteral(company.name, query)
                              : company.name}
                          </h2>
                          {isIncomplete && (
                            <p className="c1-candidate">Suggested CIN · Incomplete input</p>
                          )}
                          {isSuggested && <p className="c1-candidate">Suggested CIN</p>}
                          <div className="c1-cin-line">
                            <code data-testid="company-cin" className="c1-cin">
                              {company.company_number}
                            </code>
                            <CopyCinButton cin={company.company_number} iconSize={13} />
                          </div>
                          <FormerNameLine
                            match={match}
                            oldName={company.old_name}
                            query={query}
                            className="c1-former"
                          />
                        </td>
                        <td className="c1-cell-state">
                          <span className="c1-mobile-label" aria-hidden="true">
                            State
                          </span>
                          <span>{company.state}</span>
                        </td>
                        <td className="c1-cell-date">
                          <span className="c1-mobile-label" aria-hidden="true">
                            Incorporated
                          </span>
                          <time dateTime={company.incorporated}>
                            {formatDate(company.incorporated)}
                          </time>
                        </td>
                        <td className="c1-cell-status">
                          <span className="c1-mobile-label" aria-hidden="true">
                            Status
                          </span>
                          <span className="c1-stamp" data-status={company.status}>
                            {company.status}
                          </span>
                        </td>
                        <td className="c1-cell-capital">
                          <span className="c1-mobile-label" aria-hidden="true">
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
                <nav aria-label="Pagination" className="c1-pagination">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => goToPage(page - 1)}
                    className="c1-page-btn"
                  >
                    <ChevronLeft size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <span className="c1-page-meta">
                    Page <strong>{page}</strong> of {pageCount}
                  </span>
                  <button
                    type="button"
                    disabled={page === pageCount}
                    onClick={() => goToPage(page + 1)}
                    className="c1-page-btn"
                  >
                    <span>Next</span>
                    <ChevronRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </nav>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
