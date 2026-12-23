import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  Info,
  ListFilter,
  Search,
  SearchX,
  SlidersHorizontal,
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
import './bento.css';

export default function BentoConcept({ ctrl }: { ctrl: PreviewController }) {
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
    statusCounts,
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
  const totalForBars = Math.max(results.length, 1);

  return (
    <div className="c3-root">
      <header className="c3-header">
        <div className="c3-wrap c3-header-inner">
          <div className="c3-brand">
            <span className="c3-brand-mark">
              <FileSureMark size={16} />
            </span>
            <span className="c3-brand-word">FileSure</span>
          </div>
          <span className="c3-dataset">
            <Database size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Fictional dataset</span>
          </span>
        </div>
      </header>

      <main className="c3-main">
        <div className="c3-wrap">
          {/* Module 1 — Elevated Deep Navy Search Workspace */}
          <section className="c3-search-module" aria-label="Company search">
            <div className="c3-search-top">
              <h1 className="c3-title">Company search</h1>
              <span className="c3-live-pill" aria-hidden="true">
                {hasSuggestions
                  ? `${results.length} ${results.length === 1 ? 'suggestion' : 'suggestions'}`
                  : `${results.length} ${results.length === 1 ? 'match' : 'matches'}`}
              </span>
            </div>

            <div role="search" className="c3-search-field">
              <Search className="c3-search-icon" size={18} strokeWidth={2} aria-hidden="true" />
              <input
                id="c3-company-search"
                ref={searchRef}
                type="search"
                aria-label="Search companies"
                aria-keyshortcuts="/"
                aria-describedby="c3-search-help"
                value={query}
                onChange={e => changeQuery(e.target.value)}
                placeholder={isSmallPhone ? SHORT_PLACEHOLDER : FULL_PLACEHOLDER}
                className="c3-search-input"
              />
              <span id="c3-search-help" className="sr-only">
                {FULL_PLACEHOLDER}
              </span>
              {query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  title="Clear search"
                  className="c3-clear-btn"
                >
                  <X size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              ) : (
                <kbd className="c3-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>
          </section>

          {/* Row 2 — Modular Bento Body: Filter Rail + Results Workspace */}
          <div className="c3-workspace">
            <aside className="c3-filter-module" aria-label="Filters and result breakdown">
              <div className="c3-module-head">
                <span className="c3-module-title">
                  <SlidersHorizontal size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Filters</span>
                </span>
                {hasFilters && results.length > 0 && (
                  <button type="button" onClick={clearFilters} className="c3-clear-link">
                    Clear filters
                  </button>
                )}
              </div>

              <div className="c3-filter-fields">
                <label className="c3-field">
                  <span className="c3-field-label">State</span>
                  <span className="c3-select-wrap">
                    <select
                      value={state}
                      onChange={e => changeState(e.target.value)}
                      className={state ? 'c3-select c3-select-active' : 'c3-select'}
                    >
                      <option value="">All states</option>
                      {STATES.map(opt => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </label>

                <label className="c3-field">
                  <span className="c3-field-label">Status</span>
                  <span className="c3-select-wrap">
                    <select
                      value={status}
                      onChange={e => changeStatus(e.target.value)}
                      className={status ? 'c3-select c3-select-active' : 'c3-select'}
                    >
                      <option value="">All statuses</option>
                      {STATUSES.map(opt => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </label>
              </div>

              {results.length > 0 && (
                <div className="c3-breakdown" aria-label="Status counts in current results">
                  <p className="c3-breakdown-title">In current results</p>
                  <ul className="c3-breakdown-list">
                    {STATUSES.map(st => {
                      const count = statusCounts[st] ?? 0;
                      const pct = Math.round((count / totalForBars) * 100);
                      return (
                        <li key={st} className="c3-breakdown-item" data-status={st}>
                          <div className="c3-breakdown-row">
                            <span className="c3-breakdown-label">
                              <span className="c3-dot" aria-hidden="true" />
                              <span>{st}</span>
                            </span>
                            <span className="c3-breakdown-count">{count}</span>
                          </div>
                          <div className="c3-bar-track" aria-hidden="true">
                            <div className="c3-bar-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </aside>

            <section className="c3-results-module" aria-label="Search results">
              <div className="c3-results-head" tabIndex={-1} ref={summaryRef}>
                <div role="status" aria-atomic="true" className="c3-live">
                  {!results.length ? (
                    <div className="c3-empty">
                      <div className="c3-empty-icon">
                        {hasConflict ? (
                          <ListFilter size={20} strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <SearchX size={20} strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </div>
                      <div className="c3-empty-body">
                        <h2>{noticeTitle}</h2>
                        {noticeDetail && <p>{noticeDetail}</p>}
                      </div>
                      <div className="c3-empty-actions">
                        {!matches.length && (
                          <button type="button" onClick={clearSearch} className="c3-btn-primary">
                            Clear search
                          </button>
                        )}
                        {hasFilters && (
                          <button
                            type="button"
                            onClick={clearFilters}
                            className={hasConflict ? 'c3-btn-primary' : 'c3-btn-secondary'}
                          >
                            Clear filters
                          </button>
                        )}
                      </div>
                    </div>
                  ) : hasSuggestions ? (
                    <div className="c3-warning">
                      <TriangleAlert size={17} strokeWidth={2} aria-hidden="true" />
                      <div>
                        <strong>{noticeTitle}</strong>
                        <span>{noticeDetail}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="c3-summary-content">
                      <div className="c3-summary-line">
                        <span className="c3-range">
                          Showing <strong>{rangeLabel}</strong>{' '}
                          {results.length === 1 ? 'company' : 'companies'}
                        </span>
                        {noticeTitle && <span className="c3-context-pill">{noticeTitle}</span>}
                      </div>
                      {shared.guidance && (
                        <p className="c3-guidance">
                          <Info size={15} strokeWidth={2} aria-hidden="true" />
                          <span>{shared.guidance}</span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {results.length > 0 && (
                <>
                  <table aria-label="Companies" className="c3-table">
                    <thead>
                      <tr>
                        <th scope="col">Company name &amp; CIN</th>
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
                            className={isShared ? 'c3-row c3-row-shared' : 'c3-row'}
                          >
                            <td className="c3-cell-entity">
                              <h2 className="c3-company-name">
                                {direct && match?.source === 'current'
                                  ? highlightLiteral(company.name, query)
                                  : company.name}
                              </h2>
                              {isIncomplete && (
                                <p className="c3-candidate">Suggested CIN · Incomplete input</p>
                              )}
                              {isSuggested && <p className="c3-candidate">Suggested CIN</p>}
                              <div className="c3-cin-row">
                                <code data-testid="company-cin" className="c3-cin">
                                  {company.company_number}
                                </code>
                                <CopyCinButton cin={company.company_number} iconSize={13} />
                              </div>
                              <FormerNameLine
                                match={match}
                                oldName={company.old_name}
                                query={query}
                                className="c3-former"
                              />
                            </td>
                            <td className="c3-cell-state">
                              <span className="c3-mobile-label" aria-hidden="true">
                                State
                              </span>
                              <span>{company.state}</span>
                            </td>
                            <td className="c3-cell-date">
                              <span className="c3-mobile-label" aria-hidden="true">
                                Incorporated
                              </span>
                              <time dateTime={company.incorporated}>
                                {formatDate(company.incorporated)}
                              </time>
                            </td>
                            <td className="c3-cell-status">
                              <span className="c3-mobile-label" aria-hidden="true">
                                Status
                              </span>
                              <span className="c3-chip" data-status={company.status}>
                                <span className="c3-dot" aria-hidden="true" />
                                <span>{company.status}</span>
                              </span>
                            </td>
                            <td className="c3-cell-capital">
                              <span className="c3-mobile-label" aria-hidden="true">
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
                    <nav aria-label="Pagination" className="c3-pagination">
                      <button
                        type="button"
                        disabled={page === 1}
                        onClick={() => goToPage(page - 1)}
                        className="c3-page-btn"
                      >
                        <ChevronLeft size={15} strokeWidth={2} aria-hidden="true" />
                        <span>Previous</span>
                      </button>
                      <span className="c3-page-meta">
                        Page <strong>{page}</strong> of {pageCount}
                      </span>
                      <button
                        type="button"
                        disabled={page === pageCount}
                        onClick={() => goToPage(page + 1)}
                        className="c3-page-btn"
                      >
                        <span>Next</span>
                        <ChevronRight size={15} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </nav>
                  )}
                </>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
