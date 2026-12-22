import { alphabeticCompanies, type Company } from '../data/companies';
import { normaliseExact, normaliseName } from './normalise';
import { editDistance, wordDistance } from './editDistance';

export const searchLimit = 150;

export enum MatchCategory {
  ExactCin = 1,
  ExactCurrent = 2,
  NormalisedCurrent = 3,
  ExactFormer = 4,
  NormalisedFormer = 5,
  CurrentPrefix = 6,
  FormerPrefix = 7,
  CurrentWords = 8,
  FormerWords = 9,
  ApproximateCurrent = 10,
  ApproximateFormer = 11,
  PartialCin,
  IncompleteCin,
  SuggestedCin,
}

interface NameMatch {
  category: MatchCategory;
  source: 'current' | 'former';
  matchedName: string;
  edits: number;
  completeWords: number;
  unmatchedWords: number;
}

interface CinMatch {
  source: 'cin';
  category: MatchCategory.ExactCin | MatchCategory.PartialCin | MatchCategory.IncompleteCin | MatchCategory.SuggestedCin;
}

export interface SearchResult {
  company: Company;
  match: NameMatch | CinMatch | null;
}

function matchName(name: string, exactQuery: string, query: string, source: NameMatch['source'], allowTypos: boolean): NameMatch | null {
  const normalisedName = normaliseName(name);
  if (query.length === 1 && !normalisedName.startsWith(query)) return null;
  const nameWords = normalisedName.split(' ');
  const queryWords = query.split(' ');
  const matchedWords = new Set<number>();
  let completeWords = 0;
  let edits = 0;

  for (const term of queryWords) {
    const exactIndex = nameWords.indexOf(term);
    let index = exactIndex >= 0 ? exactIndex : nameWords.findIndex(word => word.includes(term));
    if (index < 0 && allowTypos) {
      const distances = nameWords.map(word => wordDistance(term, word));
      const best = Math.min(...distances);
      if (!Number.isFinite(best)) return null;
      edits += best;
      index = distances.indexOf(best);
    }
    if (index < 0) return null;
    matchedWords.add(index);
    if (exactIndex >= 0) completeWords++;
  }

  const current = source === 'current';
  let category: MatchCategory;
  if (edits) {
    category = current ? MatchCategory.ApproximateCurrent : MatchCategory.ApproximateFormer;
  } else if (normaliseExact(name) === exactQuery) {
    category = current ? MatchCategory.ExactCurrent : MatchCategory.ExactFormer;
  } else if (normalisedName === query) {
    category = current ? MatchCategory.NormalisedCurrent : MatchCategory.NormalisedFormer;
  } else if (normalisedName.startsWith(query)) {
    category = current ? MatchCategory.CurrentPrefix : MatchCategory.FormerPrefix;
  } else {
    category = current ? MatchCategory.CurrentWords : MatchCategory.FormerWords;
  }

  return { category, source, matchedName: name, edits, completeWords, unmatchedWords: nameWords.length - matchedWords.size };
}

function compareMatches(a: NameMatch, b: NameMatch): number {
  return a.category - b.category || a.edits - b.edits || b.completeWords - a.completeWords || a.unmatchedWords - b.unmatchedWords;
}

function searchNames(exactQuery: string, query: string, allowTypos: boolean) {
  const results = new Map<string, { company: Company; match: NameMatch }>();
  for (const company of alphabeticCompanies) {
    const current = matchName(company.name, exactQuery, query, 'current', allowTypos);
    const former = company.old_name ? matchName(company.old_name, exactQuery, query, 'former', allowTypos) : null;
    const match = former && (!current || compareMatches(former, current) < 0) ? former : current;
    if (match) results.set(company.company_number, { company, match });
  }

  // Stable sorting preserves the existing alphabetical company tie-breakers.
  return [...results.values()].sort((a, b) => compareMatches(a.match, b.match));
}

function searchCin(cin: string): SearchResult[] {
  const exact = alphabeticCompanies.find(company => company.company_number === cin);
  if (exact) return [{ company: exact, match: { source: 'cin', category: MatchCategory.ExactCin } }];

  const results: SearchResult[] = [];
  for (const company of alphabeticCompanies) {
    const number = company.company_number;
    let category: CinMatch['category'];
    if (cin.length >= 20 && cin.length <= 22) {
      if (editDistance(cin, number, 1) !== 1) continue;
      category = number.startsWith(cin) ? MatchCategory.IncompleteCin : MatchCategory.SuggestedCin;
    } else {
      const registration = number.slice(-6);
      const fragment = cin.length === 1 ? registration.startsWith(cin) : registration.includes(cin);
      if (!number.startsWith(cin) && !fragment) continue;
      category = MatchCategory.PartialCin;
    }
    results.push({ company, match: { source: 'cin', category } });
  }
  return results;
}

export function searchCompanies(input: string): SearchResult[] {
  if (input.length > searchLimit) return [];
  const exactQuery = normaliseExact(input);
  if (!exactQuery) return alphabeticCompanies.map(company => ({ company, match: null }));
  const cin = input.replace(/\s/g, '').toUpperCase();
  // Supplied CINs contain 15 digits. One edit can remove or replace one of them.
  const nearCin = cin.length >= 20 && cin.length <= 22 && cin.replace(/\D/g, '').length >= 14;
  const prefix = /^[A-Z]\d/.test(cin) && alphabeticCompanies.some(company => company.company_number.startsWith(cin));
  if (/^\d+$/.test(cin) || nearCin || prefix) return searchCin(cin);

  const query = normaliseName(input);
  if (!query) return [];
  const direct = searchNames(exactQuery, query, false);
  if (direct.length || query.length < 4) return direct;
  return searchNames(exactQuery, query, true);
}
