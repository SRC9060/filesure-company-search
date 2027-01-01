import { useEffect, useState } from 'react';
import { Check, Copy, CopyX, History } from 'lucide-react';
import { MatchCategory, type SearchResult } from './search/searchCompanies';
import { normaliseName } from './search/normalise';
import CinInfoPopover from './components/CinInfoPopover';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

const capitalFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function getCompanyType(cin: string) {
  const number = cin.trim().toUpperCase();
  if (!/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(number)) return 'Unknown';

  const code = number.slice(12, 15);
  if (code === 'PTC') return 'Private Limited';
  if (code === 'PLC') return 'Public Limited';
  return 'Unknown';
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  const day = date.getUTCDate();
  const month = MONTHS[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

export interface CinDiffResult {
  indices: number[];
  explanation: string;
}

/**
 * Pure presentation comparison for equal-length 21-char suggested CINs.
 * Highlights only unambiguous single-character substitutions or adjacent
 * transpositions; returns null for insertions, deletions, or ambiguous diffs.
 */
export function describeCinDiff(rawQuery: string, candidate: string): CinDiffResult | null {
  const entered = rawQuery.replace(/\s/g, '').toUpperCase();
  if (entered.length !== candidate.length || entered.length !== 21) return null;

  const diffs: number[] = [];
  for (let i = 0; i < candidate.length; i++) {
    if (entered[i] !== candidate[i]) diffs.push(i);
    if (diffs.length > 2) return null;
  }

  if (diffs.length === 1) {
    const idx = diffs[0];
    return {
      indices: [idx],
      explanation: `Differs from entered input at position ${idx + 1} (${entered[idx]} vs ${candidate[idx]}) — verify before using.`,
    };
  }

  if (
    diffs.length === 2 &&
    diffs[1] === diffs[0] + 1 &&
    entered[diffs[0]] === candidate[diffs[1]] &&
    entered[diffs[1]] === candidate[diffs[0]]
  ) {
    const pos = diffs[0] + 1;
    return {
      indices: diffs,
      explanation: `Positions ${pos} and ${pos + 1} are swapped compared with entered input — verify before using.`,
    };
  }

  return null;
}

function renderCinText(cin: string, diff: CinDiffResult | null) {
  if (!diff) return cin;
  const diffSet = new Set(diff.indices);
  return [...cin].map((char, index) =>
    diffSet.has(index) ? (
      <mark key={index} className="cin-diff">
        {char}
      </mark>
    ) : (
      char
    ),
  );
}

function CopyCin({ cin, diff }: { cin: string; diff: CinDiffResult | null }) {
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 2200);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(cin);
      setFeedback('CIN copied');
    } catch {
      setFeedback('Copy failed. Select the CIN to copy it manually.');
    }
  }

  const Icon = !feedback ? Copy : feedback === 'CIN copied' ? Check : CopyX;
  return (
    <div className="cin">
      <code data-testid="company-cin">{renderCinText(cin, diff)}</code>
      <button
        type="button"
        aria-label={`Copy CIN ${cin}`}
        title={feedback === 'CIN copied' ? 'CIN copied' : 'Copy CIN'}
        onClick={copy}
        className={feedback === 'CIN copied' ? 'copy-btn success' : 'copy-btn'}
      >
        <Icon aria-hidden="true" size={14} strokeWidth={1.8} />
      </button>
      <span role="status" aria-live="polite" className="copy-note">
        {feedback}
      </span>
    </div>
  );
}

function highlight(name: string, query: string) {
  const phrase = normaliseName(query).replace(/\b(private|limited)\b/g, '').trim();
  if (!phrase) return name;
  const start = name.toLowerCase().indexOf(phrase);
  if (start < 0) return name;
  const end = start + phrase.length;
  return (
    <>
      {name.slice(0, start)}
      <mark>{name.slice(start, end)}</mark>
      {name.slice(end)}
    </>
  );
}

export default function Results({
  rows,
  query,
  shared,
  showHeaderCinInfo,
}: {
  rows: SearchResult[];
  query: string;
  shared: Set<string>;
  showHeaderCinInfo: boolean;
}) {
  return (
    <div className="table-surface">
      <table aria-label="Companies">
        <thead>
          <tr>
            <th scope="col">
              <span className="th-cin-group">
                <span>Company name &amp; CIN</span>
                {showHeaderCinInfo && <CinInfoPopover variant="header" hasResults={rows.length > 0} />}
              </span>
            </th>
            <th scope="col">State</th>
            <th scope="col">Incorporated</th>
            <th scope="col">Status</th>
            <th scope="col">Company Type</th>
            <th scope="col">Paid-up capital</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ company, match }) => {
            const companyType = getCompanyType(company.company_number);
            const direct =
              match &&
              [
                MatchCategory.CurrentPrefix,
                MatchCategory.FormerPrefix,
                MatchCategory.CurrentWords,
                MatchCategory.FormerWords,
              ].includes(match.category);
            const cinDiff =
              match?.category === MatchCategory.SuggestedCin
                ? describeCinDiff(query, company.company_number)
                : null;
            return (
              <tr key={company.company_number} className={shared.has(company.company_number) ? 'shared' : ''}>
                <td className="cell-entity">
                  <h2>{direct && match.source === 'current' ? highlight(company.name, query) : company.name}</h2>
                  {match?.category === MatchCategory.IncompleteCin && (
                    <p className="candidate">Suggested CIN · Incomplete input</p>
                  )}
                  {match?.category === MatchCategory.SuggestedCin && <p className="candidate">Suggested CIN</p>}
                  <CopyCin cin={company.company_number} diff={cinDiff} />
                  {cinDiff && <p className="cin-diff-note">{cinDiff.explanation}</p>}
                  {match?.source === 'former' ? (
                    <p className="former">
                      <History size={13} strokeWidth={1.8} aria-hidden="true" />
                      <span>
                        <strong>Matched former name</strong> —{' '}
                        {direct ? highlight(match.matchedName, query) : match.matchedName}
                      </span>
                    </p>
                  ) : (
                    company.old_name && <p className="former-incidental">Formerly {company.old_name}</p>
                  )}
                </td>
                <td className="cell-state">
                  <span className="mobile-label" aria-hidden="true">
                    State
                  </span>
                  <span>{company.state}</span>
                </td>
                <td className="cell-date">
                  <span className="mobile-label" aria-hidden="true">
                    Incorporated
                  </span>
                  <time dateTime={company.incorporated}>{formatDate(company.incorporated)}</time>
                </td>
                <td className="cell-status">
                  <span className="mobile-label" aria-hidden="true">
                    Status
                  </span>
                  <span className="status-indicator" data-status={company.status}>
                    {company.status}
                  </span>
                </td>
                <td className="cell-type">
                  <span className="mobile-label" aria-hidden="true">
                    Company Type
                  </span>
                  <span className={companyType === 'Unknown' ? 'unknown-type' : undefined}>{companyType}</span>
                </td>
                <td className="cell-capital">
                  <span className="mobile-label" aria-hidden="true">
                    Paid-up capital
                  </span>
                  <span>{capitalFormat.format(company.paid_up_capital_inr)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
