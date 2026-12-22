import { useMemo, useState } from 'react';
import { companies } from './data/companies';
import { MatchCategory, searchCompanies, searchLimit } from './search/searchCompanies';

const capitalFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

const states = [...new Set(companies.map(company => company.state))].sort();
const statuses = [...new Set(companies.map(company => company.status))].sort();
const pageSize = 20;

export default function App() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const matches = useMemo(() => searchCompanies(query), [query]);
  const results = matches.filter(({ company }) =>
    (!state || company.state === state) && (!status || company.status === status)
  );
  const category = results[0]?.match?.category;
  const suggestions = category === MatchCategory.SuggestedCin || category === MatchCategory.IncompleteCin;
  const pageCount = Math.ceil(results.length / pageSize);
  const visibleCompanies = results.slice((page - 1) * pageSize, page * pageSize);
  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }
  let message = '';
  if (query.length > searchLimit) message = `Shorten your search to ${searchLimit} characters or fewer.`;
  else if (!matches.length && !/[\p{L}\p{N}]/u.test(query)) message = 'Enter a company name or CIN.';
  else if (!results.length && matches.length) message = 'No companies match your filters. Try clearing the selected state or status.';
  else if (!results.length) message = 'No companies found. Check the spelling, try fewer words or verify the CIN.';
  else if (suggestions) message = 'No exact CIN found. Verify the suggested company number before proceeding.';
  else if (category === MatchCategory.PartialCin) message = 'Partial CIN matches';
  else if (category === MatchCategory.ExactCin) message = 'Exact CIN match';
  else if (category === MatchCategory.ApproximateCurrent || category === MatchCategory.ApproximateFormer) {
    message = 'Approximate name matches';
  }

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xl font-semibold text-blue-800 sm:px-6">FileSure</div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">Company directory</h1>
        <p className="mt-2 text-sm text-slate-600">Fictional company dataset</p>
        <label htmlFor="company-search" className="mt-6 block text-sm font-medium">Search companies</label>
        <input
          id="company-search"
          type="search"
          value={query}
          onChange={event => changeQuery(event.target.value)}
          placeholder="Search by company name, former name or CIN"
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <div className="mt-3 flex flex-wrap items-center gap-4">
          {query && <button type="button" onClick={() => changeQuery('')}>Clear search</button>}
          <label>State <select value={state} onChange={event => { setState(event.target.value); setPage(1); }}>
            <option value="">All states</option>
            {states.map(value => <option key={value}>{value}</option>)}
          </select></label>
          <label>Status <select value={status} onChange={event => { setStatus(event.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            {statuses.map(value => <option key={value}>{value}</option>)}
          </select></label>
          {(state || status) && <button type="button" onClick={() => { setState(''); setStatus(''); setPage(1); }}>
            Clear filters
          </button>}
        </div>
        <p role="status" className="mb-4 mt-6 text-sm font-medium text-slate-700">
          {message && <span className="block">{message}</span>}
          {results.length > 0 && <>Showing {visibleCompanies.length} of {results.length} {results.length === 1 ? 'company' : 'companies'}</>}
        </p>
        <ul hidden={!results.length} aria-label="Companies" className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {visibleCompanies.map(({ company, match }) => (
            <li key={company.company_number} className="grid gap-3 p-4 sm:grid-cols-[2fr_1fr_1fr] sm:gap-6 sm:p-5">
              <div className="min-w-0">
                <h2 className="font-semibold">{company.name}</h2>
                {suggestions && <p className="text-sm font-medium text-amber-900">
                  {match?.category === MatchCategory.IncompleteCin ? 'CIN may be incomplete. Did you mean' : 'Did you mean'}
                </p>}
                <p data-testid="company-cin" className="mt-1 break-all font-mono text-sm text-slate-600">{company.company_number}</p>
                {match?.source === 'former' ? (
                  <p className="mt-1 text-sm font-medium text-blue-800">Matched former name — {match.matchedName}</p>
                ) : company.old_name && <p className="mt-1 text-sm text-slate-600">Formerly {company.old_name}</p>}
              </div>
              <dl className="space-y-2 text-sm">
                <div><dt className="text-slate-500">State</dt><dd>{company.state}</dd></div>
                <div><dt className="text-slate-500">Incorporated</dt><dd>{company.incorporated}</dd></div>
              </dl>
              <dl className="space-y-2 text-sm">
                <div><dt className="text-slate-500">Status</dt><dd>{company.status}</dd></div>
                <div><dt className="text-slate-500">Paid-up capital</dt><dd>{capitalFormat.format(company.paid_up_capital_inr)}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        {pageCount > 1 && <nav aria-label="Pagination" className="mt-4 flex items-center gap-4">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {pageCount}</span>
          <button disabled={page === pageCount} onClick={() => setPage(page + 1)}>Next</button>
        </nav>}
      </main>
    </>
  );
}
