import { useEffect, useState, type ReactNode } from 'react';
import { Check, Copy, CopyX, FileCheck2, History } from 'lucide-react';
import { MatchCategory, type SearchResult } from '../../../src/search/searchCompanies';
import { normaliseName } from '../../../src/search/normalise';

export const capitalFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatCapital(value: number): string {
  return capitalFormat.format(value);
}

export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(isoDate));
}

export function isDirectPartialMatch(match: SearchResult['match']): boolean {
  if (!match) return false;
  return (
    match.category === MatchCategory.CurrentPrefix ||
    match.category === MatchCategory.FormerPrefix ||
    match.category === MatchCategory.CurrentWords ||
    match.category === MatchCategory.FormerWords
  );
}

export function highlightLiteral(name: string, query: string): ReactNode {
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

export function CopyCinButton({
  cin,
  className = '',
  iconSize = 14,
  showLabel = false,
}: {
  cin: string;
  className?: string;
  iconSize?: number;
  showLabel?: boolean;
}) {
  const [feedback, setFeedback] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (feedback === 'idle') return;
    const timer = setTimeout(() => setFeedback('idle'), 2200);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(cin);
      setFeedback('copied');
    } catch {
      setFeedback('error');
    }
  }

  const Icon = feedback === 'idle' ? Copy : feedback === 'copied' ? Check : CopyX;
  const statusText =
    feedback === 'copied'
      ? 'CIN copied'
      : feedback === 'error'
        ? 'Copy failed. Select the CIN to copy manually.'
        : '';

  return (
    <span className={`pv-copy-wrap ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy CIN ${cin}`}
        title={feedback === 'copied' ? 'CIN copied' : 'Copy CIN'}
        data-state={feedback}
        className="pv-copy-btn"
      >
        <Icon size={iconSize} strokeWidth={1.75} aria-hidden="true" />
        {showLabel && <span>{feedback === 'copied' ? 'Copied' : 'Copy'}</span>}
      </button>
      <span role="status" aria-live="polite" className="pv-copy-note">
        {statusText}
      </span>
    </span>
  );
}

export function FileSureMark({ size = 20 }: { size?: number }) {
  return <FileCheck2 size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function FormerNameLine({
  match,
  oldName,
  query,
  className = '',
}: {
  match: SearchResult['match'];
  oldName: string | null;
  query: string;
  className?: string;
}) {
  const direct = isDirectPartialMatch(match);
  if (match && match.source === 'former') {
    const isApprox = match.category === MatchCategory.ApproximateFormer;
    return (
      <p className={`pv-former pv-former-matched ${className}`}>
        <History size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>
          <strong>Matched former name</strong>
          {isApprox ? ' (approximate)' : ''} —{' '}
          <span className="pv-former-val">
            {direct ? highlightLiteral(match.matchedName, query) : match.matchedName}
          </span>
        </span>
      </p>
    );
  }
  if (oldName) {
    return (
      <p className={`pv-former pv-former-incidental ${className}`}>
        <span>Formerly {oldName}</span>
      </p>
    );
  }
  return null;
}
