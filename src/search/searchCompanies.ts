import { alphabeticCompanies, type Company } from '../data/companies';
import { normaliseExact, normaliseName } from './normalise';

export enum MatchCategory {
  ExactCurrent = 2,
  NormalisedCurrent = 3,
  ExactFormer = 4,
  NormalisedFormer = 5,
  CurrentPrefix = 6,
  FormerPrefix = 7,
  CurrentWords = 8,
  FormerWords = 9,
}

interface NameMatch {
  category: MatchCategory;
  source: 'current' | 'former';
  matchedName: string;
  completeWords: number;
  unmatchedWords: number;
}

export interface SearchResult {
  company: Company;
  match: NameMatch | null;
}

function matchName(name: string, exactQuery: string, query: string, source: NameMatch['source']): NameMatch | null {
  const normalisedName = normaliseName(name);
  const nameWords = normalisedName.split(' ');
  const queryWords = query.split(' ');
  const matchedWords = new Set<number>();
  let completeWords = 0;

  for (const term of queryWords) {
    const exactIndex = nameWords.indexOf(term);
    const index = exactIndex >= 0 ? exactIndex : nameWords.findIndex(word => word.includes(term));
    if (index < 0) return null;
    matchedWords.add(index);
    if (exactIndex >= 0) completeWords++;
  }

  const current = source === 'current';
  let category: MatchCategory;
  if (normaliseExact(name) === exactQuery) {
    category = current ? MatchCategory.ExactCurrent : MatchCategory.ExactFormer;
  } else if (normalisedName === query) {
    category = current ? MatchCategory.NormalisedCurrent : MatchCategory.NormalisedFormer;
  } else if (normalisedName.startsWith(query)) {
    category = current ? MatchCategory.CurrentPrefix : MatchCategory.FormerPrefix;
  } else {
    category = current ? MatchCategory.CurrentWords : MatchCategory.FormerWords;
  }

  return { category, source, matchedName: name, completeWords, unmatchedWords: nameWords.length - matchedWords.size };
}

function compareMatches(a: NameMatch, b: NameMatch): number {
  return a.category - b.category || b.completeWords - a.completeWords || a.unmatchedWords - b.unmatchedWords;
}

export function searchCompanies(input: string): SearchResult[] {
  const exactQuery = normaliseExact(input);
  if (!exactQuery) return alphabeticCompanies.map(company => ({ company, match: null }));

  const query = normaliseName(input);
  if (!query) return [];

  const results = new Map<string, { company: Company; match: NameMatch }>();
  for (const company of alphabeticCompanies) {
    const current = matchName(company.name, exactQuery, query, 'current');
    const former = company.old_name ? matchName(company.old_name, exactQuery, query, 'former') : null;
    const match = former && (!current || compareMatches(former, current) < 0) ? former : current;
    if (match) results.set(company.company_number, { company, match });
  }

  // Stable sorting preserves the existing alphabetical company tie-breakers.
  return [...results.values()].sort((a, b) => compareMatches(a.match, b.match));
}
