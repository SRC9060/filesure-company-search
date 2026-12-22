import { describe, expect, it } from 'vitest';
import { companies } from '../data/companies';
import { wordDistance } from './editDistance';
import { MatchCategory, searchCompanies } from './searchCompanies';

describe('Name corrections', () => {
  it.each([
    ['T23', 'Manthan Logistcs', 'Manthan Logistics'],
    ['T24', 'Manthan Logisitcs', 'Manthan Logistics'],
    ['T25', 'Arohan Foods', 'Aarohan Foods'],
    ['T26', 'Vasundhara', 'Vasundhra'],
    ['T27', 'Indrayni Healthcare', 'Indrayani Healthcare'],
    ['Missing letter', 'Manthn Logistics', 'Manthan Logistics'],
    ['Substitution', 'Manthun Logistics', 'Manthan Logistics'],
    ['Two edits', 'Manthan Logistxxs', 'Manthan Logistics'],
  ])('%s finds %s', (_, query, target) => {
    const results = searchCompanies(query);
    const expected = companies.filter(company => company.name.startsWith(target));
    expect(expected.length).toBeGreaterThan(0);
    expect(results.map(result => result.company)).toEqual(expect.arrayContaining(expected));
    expect(results[0].company.name.startsWith(target)).toBe(true);
  });

  it('T28 explains a corrected former name', () => {
    expect(searchCompanies('Everline Fods Pvt Ltd')[0]).toMatchObject({
      company: { company_number: 'U91543WB1991PTC100411' },
      match: { category: MatchCategory.ApproximateFormer, matchedName: 'Everline Foods Pvt Ltd' },
    });
  });

  it('T29 only matches M at the start of a current or former name', () => {
    const results = searchCompanies('M');
    expect(results).toHaveLength(33);
    for (const { match } of results) {
      expect(match?.source !== 'cin' && match?.matchedName.startsWith('M')).toBe(true);
      expect([MatchCategory.CurrentPrefix, MatchCategory.FormerPrefix]).toContain(match?.category);
    }
  });

  it('T30 rejects unrelated queries', () => {
    expect(searchCompanies('xyzabc123')).toEqual([]);
    expect(searchCompanies('zzzzzzzz')).toEqual([]);
  });

  it('limits corrections by word length and avoids legal suffixes', () => {
    expect(wordDistance('agr', 'agro')).toBe(Infinity);
    expect(wordDistance('fods', 'foods')).toBe(1);
    expect(wordDistance('manthxx', 'manthan')).toBe(Infinity);
    expect(wordDistance('logistxxs', 'logistics')).toBe(2);
    expect(wordDistance('logisitcs', 'logistics')).toBe(1);
    expect(wordDistance('limted', 'limited')).toBe(Infinity);
  });
});

describe('CIN lookup', () => {
  const cin = 'U63241UP2023PTC100000';
  it.each([
    ['T31', cin, MatchCategory.ExactCin],
    ['T32', cin.toLowerCase(), MatchCategory.ExactCin],
    ['T33', 'U63241 UP 2023 PTC 100000', MatchCategory.ExactCin],
    ['T34', 'U63241UP2023', MatchCategory.PartialCin],
    ['Spaced prefix', 'U63241 UP 2023', MatchCategory.PartialCin],
    ['T35', '100000', MatchCategory.PartialCin],
    ['T36', 'U63241UP2023PTC100001', MatchCategory.SuggestedCin],
    ['T37', 'U63241UP2023PTC10000', MatchCategory.IncompleteCin],
    ['T38', 'U63241UP2023PTC1O0000', MatchCategory.SuggestedCin],
    ['Insertion', 'U63241UP2023PPTC100000', MatchCategory.SuggestedCin],
    ['Deletion', 'U63241UP2023PC100000', MatchCategory.SuggestedCin],
    ['Transposition', 'U63241UP2023TPC100000', MatchCategory.SuggestedCin],
  ])('%s classifies %s', (_, input, category) => {
    expect(searchCompanies(input)).toMatchObject([{
      company: { company_number: cin, name: 'Chandika Textiles Private Limited' },
      match: { source: 'cin', category },
    }]);
  });

  it('preserves multiple registration fragment matches', () => {
    expect(searchCompanies('0')).toEqual([]);
    expect(searchCompanies('1000').map(result => result.company.company_number)).toEqual(
      expect.arrayContaining([cin, 'U56357KL2023PTC110001'])
    );
  });

  it('rejects two errors and never corrects short fragments', () => {
    expect(searchCompanies('U63241UP2023PTC100011')).toEqual([]);
    expect(searchCompanies('U63241UP2024')).toEqual([]);
  });

  it('T51 treats blank input as browsing', () => {
    expect(searchCompanies('  \t ')).toEqual(searchCompanies(''));
  });
});
