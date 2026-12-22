import { describe, expect, it } from 'vitest';
import { MatchCategory, searchCompanies } from './searchCompanies';
import { normaliseName } from './normalise';

const manthanExact = [
  'U41667KA1994PTC104110', 'U36240MH2012PTC125756', 'U10578RJ2006PTC147813',
  'U16488TG1997PTC100685', 'U98736TG2000PTC157129',
];
const manthanCurrent = [...manthanExact, 'U10105KL2018PLC137675', 'U42931RJ2008PTC175761'];

function cins(query: string) {
  return searchCompanies(query).map(result => result.company.company_number);
}

describe('Slice 2 — deterministic name search', () => {
  it('T08 ranks five exact Manthan Logistics companies first', () => {
    const results = searchCompanies('Manthan Logistics Private Limited');
    expect(results.slice(0, 5).map(result => result.company.company_number)).toEqual(manthanExact);
    expect(results.filter(result => result.match?.category === MatchCategory.ExactCurrent)).toHaveLength(5);
  });

  it('T09 ranks four exact Yashodeep Agro companies first', () => {
    const results = searchCompanies('Yashodeep Agro Private Limited');
    expect(results.slice(0, 4).map(result => result.company.company_number)).toEqual([
      'U20269DL1985PTC126715', 'U49764DL2015PTC170829', 'U88446RJ1997PTC180419', 'U80156RJ2000PTC102055',
    ]);
    expect(results.filter(result => result.match?.category === MatchCategory.ExactCurrent)).toHaveLength(4);
  });

  it('T10 ignores case', () => {
    expect(cins('manthan logistics')).toEqual(cins('MANTHAN LOGISTICS'));
    expect(cins('manthan logistics')).toEqual(expect.arrayContaining(manthanCurrent));
  });

  it('T11 collapses repeated whitespace', () => {
    expect(searchCompanies('  Manthan   Logistics\t')).toEqual(searchCompanies('Manthan Logistics'));
  });

  it('T12 finds companies with reordered query words', () => {
    expect(cins('Logistics Manthan')).toEqual(expect.arrayContaining(manthanCurrent));
  });

  it('T13 ranks normalised current names ahead of exact former names', () => {
    const results = searchCompanies('Aarohan Foods Pvt Ltd').slice(0, 4);
    expect(results.map(result => [result.company.company_number, result.match?.category])).toEqual([
      ['U26090DL2003PTC124112', MatchCategory.NormalisedCurrent],
      ['U30439MH2002PTC168500', MatchCategory.NormalisedCurrent],
      ['U96869UP1985PTC178638', MatchCategory.ExactFormer],
      ['U86370TN2015PTC152471', MatchCategory.ExactFormer],
    ]);
  });

  it('T14 expands punctuated legal abbreviations', () => {
    expect(cins('Aarohan Foods Pvt. Ltd.').slice(0, 2)).toEqual([
      'U26090DL2003PTC124112', 'U30439MH2002PTC168500',
    ]);
    expect(normaliseName('Pvtica Ltdware')).toBe('pvtica ltdware');
    expect(normaliseName('Pvté')).toBe('pvté');
    expect(normaliseName('Private Limited')).not.toBe(normaliseName('Limited'));
  });

  it('T15 ranks the literal parenthesised name before its normalised equivalent', () => {
    const results = searchCompanies('Aarohan Infra (India) Private Limited');
    expect(results.slice(0, 2).map(result => [result.company.company_number, result.match?.category])).toEqual([
      ['U81513WB1996PTC161102', MatchCategory.ExactCurrent],
      ['U63509RJ2008PTC123427', MatchCategory.NormalisedCurrent],
    ]);
  });

  it('T16 ranks exact former names before partial matches', () => {
    const results = searchCompanies('Indrayani Healthcare Private Limited');
    expect(results.slice(0, 4).map(result => [result.company.company_number, result.match?.category])).toEqual([
      ['U85430KL1987PTC142059', MatchCategory.ExactCurrent],
      ['U76948MH1992PTC107398', MatchCategory.ExactCurrent],
      ['U24017WB2005PTC127948', MatchCategory.ExactFormer],
      ['U28050GJ2000PTC178227', MatchCategory.ExactFormer],
    ]);
    expect(results[4]).toMatchObject({
      company: { company_number: 'U23979UP2017PTC128770' },
      match: { category: MatchCategory.CurrentWords },
    });
  });

  it('T17 finds the current company and its original former name', () => {
    const result = searchCompanies('Everline Foods Pvt Ltd').find(result => result.company.company_number === 'U91543WB1991PTC100411');
    expect(result?.company.name).toBe('Quillon Agro India Private Limited');
    expect(result?.match).toMatchObject({ category: MatchCategory.ExactFormer, source: 'former', matchedName: 'Everline Foods Pvt Ltd' });
  });

  it('T18 finds 17 distinct Nilgirica companies and keeps the strongest match', () => {
    const results = searchCompanies('Nilgirica');
    expect(results).toHaveLength(17);
    expect(new Set(results.map(result => result.company.company_number)).size).toBe(17);
    const matchingBoth = results.filter(result => result.company.company_number === 'U89543RJ2020PTC122468');
    expect(matchingBoth).toHaveLength(1);
    expect(matchingBoth[0].match?.category).toBe(MatchCategory.CurrentPrefix);
  });

  it('T19 finds 70 distinct Chemicals companies', () => {
    const results = cins('Chemicals');
    expect(results).toHaveLength(70);
    expect(new Set(results).size).toBe(70);
  });

  it('T20 finds 211 direct current-name India matches', () => {
    expect(searchCompanies('India').filter(result => result.match?.source === 'current')).toHaveLength(211);
  });

  it('T21 finds all seven direct Manthan Logistics current-name matches', () => {
    const results = searchCompanies('Manthan Logistics').filter(result => result.match?.source === 'current');
    expect(results.map(result => result.company.company_number)).toEqual([
      'U10105KL2018PLC137675', ...manthanExact, 'U42931RJ2008PTC175761',
    ]);
  });

  it('T22 never combines terms from different name fields', () => {
    expect(cins('Electricals Foods')).not.toContain('U89543RJ2020PTC122468');
  });

  it('T57 produces the same ordering for identical searches', () => {
    expect(searchCompanies('India')).toEqual(searchCompanies('India'));
  });

  it('supports word prefixes and substrings and retains India as a meaningful term', () => {
    expect(cins('Manth Logist')).toEqual(expect.arrayContaining(manthanCurrent));
    expect(cins('gistics Manthan')).toEqual(expect.arrayContaining(manthanCurrent));
    expect(cins('Aarohan Infra India Private Limited').slice(0, 2)).toEqual([
      'U63509RJ2008PTC123427', 'U81513WB1996PTC161102',
    ]);
    expect(cins('Aarohan Infra Private Limited')).toEqual(expect.arrayContaining([
      'U63509RJ2008PTC123427', 'U81513WB1996PTC161102',
    ]));
  });
});
