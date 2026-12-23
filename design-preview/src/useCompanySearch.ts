import { useEffect, useMemo, useRef, useState } from 'react';
import { companies } from '../../src/data/companies';
import { MatchCategory, type SearchResult, searchCompanies, searchLimit } from '../../src/search/searchCompanies';

export const STATES = [...new Set(companies.map(c => c.state))].sort();
export const STATUSES = [...new Set(companies.map(c => c.status))].sort();
export const PAGE_SIZE = 20;
export const FULL_PLACEHOLDER = 'Search by company name, former name or CIN';
export const SHORT_PLACEHOLDER = 'Name, former name or CIN';

export type ConceptId = '1' | '2' | '3';

export type RecoveryKind =
  | 'none'
  | 'too-long'
  | 'punctuation-only'
  | 'filter-conflict-exact-cin'
  | 'filter-conflict'
  | 'no-match';

export interface SharedIdentitiesInfo {
  cins: Set<string>;
  guidance: string;
}

export function computeSharedIdentities(results: SearchResult[]): SharedIdentitiesInfo {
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
  if (shared.length > 1) {
    guidance = 'Some companies share a registered name. Check the CIN and incorporation date.';
  } else if (shared.length === 1) {
    const count = cins.size === results.length ? `${cins.size} companies` : `${cins.size} of ${results.length} results`;
    guidance = `${count} share this registered name. Check the CIN and incorporation date.`;
  }
  return { cins, guidance };
}

export function useIsSmallPhone(): boolean {
  const [small, setSmall] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(max-width: 639px)').matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(max-width: 639px)');
    if (!mq) return;
    const update = () => setSmall(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return small;
}

export interface PreviewController {
  query: string;
  state: string;
  status: string;
  page: number;
  matches: SearchResult[];
  results: SearchResult[];
  visibleRows: SearchResult[];
  pageCount: number;
  firstIndex: number;
  lastIndex: number;
  rangeLabel: string;
  shared: SharedIdentitiesInfo;
  hasSuggestions: boolean;
  hasIncomplete: boolean;
  isExactCin: boolean;
  isPartialCin: boolean;
  isApproximateName: boolean;
  noticeTitle: string;
  noticeDetail: string;
  recoveryKind: RecoveryKind;
  hasConflict: boolean;
  statusCounts: Record<string, number>;
  isSmallPhone: boolean;
  searchRef: React.RefObject<HTMLInputElement | null>;
  summaryRef: React.RefObject<HTMLDivElement | null>;
  changeQuery: (value: string) => void;
  changeState: (value: string) => void;
  changeStatus: (value: string) => void;
  clearSearch: () => void;
  clearFilters: () => void;
  goToPage: (next: number) => void;
  applyScenario: (q: string, s: string, st: string) => void;
}

function readInitialParams() {
  if (typeof window === 'undefined') return { q: '', state: '', status: '', page: 1 };
  const params = new URLSearchParams(window.location.search);
  const rawPage = Number(params.get('page') ?? '1');
  return {
    q: params.get('q') ?? '',
    state: params.get('state') ?? '',
    status: params.get('status') ?? '',
    page: Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1,
  };
}

export function useCompanySearch(concept: ConceptId): PreviewController {
  const initial = useMemo(() => readInitialParams(), []);
  const [query, setQuery] = useState(initial.q);
  const [state, setState] = useState(initial.state);
  const [status, setStatus] = useState(initial.status);
  const [page, setPage] = useState(initial.page);
  const isSmallPhone = useIsSmallPhone();

  const searchRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Sync state to URL so concept switches & screenshots remain reproducible
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('concept', concept);
    if (query) params.set('q', query);
    else params.delete('q');
    if (state) params.set('state', state);
    else params.delete('state');
    if (status) params.set('status', status);
    else params.delete('status');
    if (page > 1) params.set('page', String(page));
    else params.delete('page');
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }, [concept, query, state, status, page]);

  // Global "/" shortcut outside editable controls
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest('input, textarea, select, [role="textbox"]'))
      ) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const matches = useMemo(() => searchCompanies(query), [query]);
  const results = useMemo(
    () =>
      matches.filter(
        ({ company }) => (!state || company.state === state) && (!status || company.status === status),
      ),
    [matches, state, status],
  );

  const shared = useMemo(() => computeSharedIdentities(results), [results]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {
      Active: 0,
      Amalgamated: 0,
      'Strike Off': 0,
      'Under Liquidation': 0,
    };
    for (const { company } of results) {
      counts[company.status] = (counts[company.status] ?? 0) + 1;
    }
    return counts;
  }, [results]);

  const pageCount = Math.ceil(results.length / PAGE_SIZE);
  const safePage = pageCount > 0 ? Math.min(page, pageCount) : 1;
  const visibleRows = results.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const firstIndex = results.length ? (safePage - 1) * PAGE_SIZE + 1 : 0;
  const lastIndex = results.length ? firstIndex + visibleRows.length - 1 : 0;
  const rangeLabel = results.length === 1 ? '1' : `${firstIndex}–${lastIndex} of ${results.length}`;

  const category = results[0]?.match?.category;
  const hasSuggestions =
    category === MatchCategory.SuggestedCin || category === MatchCategory.IncompleteCin;
  const hasIncomplete = results.some(r => r.match?.category === MatchCategory.IncompleteCin);
  const isExactCin = category === MatchCategory.ExactCin;
  const isPartialCin = category === MatchCategory.PartialCin;
  const isApproximateName =
    category === MatchCategory.ApproximateCurrent || category === MatchCategory.ApproximateFormer;
  const hasConflict = !results.length && matches.length > 0;

  let recoveryKind: RecoveryKind = 'none';
  let noticeTitle = '';
  let noticeDetail = '';

  if (query.length > searchLimit) {
    recoveryKind = 'too-long';
    noticeTitle = `Shorten your search to ${searchLimit} characters or fewer.`;
    noticeDetail = `Your input (${query.length} characters) is preserved so you can edit or clear it.`;
  } else if (!matches.length && !/[\p{L}\p{N}]/u.test(query)) {
    recoveryKind = 'punctuation-only';
    noticeTitle = 'Enter a company name or CIN.';
    noticeDetail = 'Punctuation alone cannot match a company record.';
  } else if (hasConflict) {
    const exactOutside = matches[0].match?.category === MatchCategory.ExactCin;
    recoveryKind = exactOutside ? 'filter-conflict-exact-cin' : 'filter-conflict';
    noticeTitle = 'No companies match your filters';
    noticeDetail = exactOutside
      ? 'This CIN matches a company outside the selected filters.'
      : 'Try removing the selected state or status.';
  } else if (!results.length) {
    recoveryKind = 'no-match';
    noticeTitle = 'No companies found';
    noticeDetail = 'Check the spelling, try fewer words or search by former name or CIN.';
  } else if (hasSuggestions) {
    noticeTitle = hasIncomplete ? 'This CIN may be incomplete' : 'No exact CIN found';
    noticeDetail =
      results.length === 1
        ? '1 suggested CIN. Verify the number before using it.'
        : `${results.length} suggested CINs. Verify the numbers before using them.`;
  } else if (isPartialCin) {
    noticeTitle = 'Partial CIN matches';
  } else if (isExactCin) {
    noticeTitle = 'Exact CIN match';
  } else if (isApproximateName) {
    noticeTitle = 'Approximate name matches';
  }

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }
  function changeState(value: string) {
    setState(value);
    setPage(1);
  }
  function changeStatus(value: string) {
    setStatus(value);
    setPage(1);
  }
  function clearSearch() {
    setQuery('');
    setPage(1);
    searchRef.current?.focus();
  }
  function clearFilters() {
    setState('');
    setStatus('');
    setPage(1);
    searchRef.current?.focus();
  }
  function goToPage(next: number) {
    setPage(next);
    summaryRef.current?.focus({ preventScroll: true });
    summaryRef.current?.scrollIntoView?.({ block: 'start' });
  }
  function applyScenario(q: string, s: string, st: string) {
    setQuery(q);
    setState(s);
    setStatus(st);
    setPage(1);
  }

  return {
    query,
    state,
    status,
    page: safePage,
    matches,
    results,
    visibleRows,
    pageCount,
    firstIndex,
    lastIndex,
    rangeLabel,
    shared,
    hasSuggestions,
    hasIncomplete,
    isExactCin,
    isPartialCin,
    isApproximateName,
    noticeTitle,
    noticeDetail,
    recoveryKind,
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
    applyScenario,
  };
}
