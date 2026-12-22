import { useState } from 'react';
import { searchCompanies } from './search/searchCompanies';

const capitalFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

export default function App() {
  const [query, setQuery] = useState('');
  const results = searchCompanies(query);
  const visibleCompanies = results.slice(0, 20);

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
          onChange={event => setQuery(event.target.value)}
          placeholder="Search by company name or former name"
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <p className="mb-4 mt-6 text-sm font-medium text-slate-700">
          Showing {visibleCompanies.length} of {results.length} companies
        </p>
        <ul aria-label="Companies" className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {visibleCompanies.map(({ company, match }) => (
            <li key={company.company_number} className="grid gap-3 p-4 sm:grid-cols-[2fr_1fr_1fr] sm:gap-6 sm:p-5">
              <div className="min-w-0">
                <h2 className="font-semibold">{company.name}</h2>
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
      </main>
    </>
  );
}
