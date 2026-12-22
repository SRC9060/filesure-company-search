// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';
import { alphabeticCompanies, companies } from './data/companies';

describe('Slice 1 — data integrity and browsing', () => {
  it('T01 loads exactly 600 records', () => {
    expect(companies).toHaveLength(600);
  });

  it('T02 preserves 600 unique company numbers', () => {
    expect(new Set(companies.map(company => company.company_number)).size).toBe(600);
  });

  it('T03 preserves 424 distinct registered names', () => {
    expect(new Set(companies.map(company => company.name)).size).toBe(424);
  });

  it('T04 preserves 90 populated former names', () => {
    expect(companies.filter(company => company.old_name)).toHaveLength(90);
    expect(companies.filter(company => company.old_name === null)).toHaveLength(510);
  });

  it('preserves the exact set of 10 states', () => {
    expect(new Set(companies.map(company => company.state))).toEqual(new Set([
      'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Rajasthan',
      'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
    ]));
  });

  it('preserves the exact set of 4 statuses', () => {
    expect(new Set(companies.map(company => company.status))).toEqual(new Set([
      'Active', 'Amalgamated', 'Strike Off', 'Under Liquidation',
    ]));
  });

  it('preserves the expected status distribution', () => {
    const expected = {
      Active: 339,
      Amalgamated: 91,
      'Strike Off': 85,
      'Under Liquidation': 85,
    };
    for (const [status, count] of Object.entries(expected)) {
      expect(companies.filter(company => company.status === status)).toHaveLength(count);
    }
  });

  it('T05 displays 600 total companies and the first 20 records', () => {
    const page = new DOMParser().parseFromString(renderToStaticMarkup(<App />), 'text/html');
    expect(page.body.textContent).toContain('Showing 20 of 600 companies');
    const rows = [...page.querySelectorAll('ul[aria-label="Companies"] > li')];
    expect(rows).toHaveLength(20);
    expect(rows.map(row => row.querySelector('[data-testid="company-cin"]')?.textContent)).toEqual(
      alphabeticCompanies.slice(0, 20).map(company => company.company_number)
    );
  });

  it('T06 browses alphabetically with deterministic ties', () => {
    const expected = [...companies]
      .sort((a, b) => a.company_number.localeCompare(b.company_number))
      .sort((a, b) => a.incorporated.localeCompare(b.incorporated))
      .sort((a, b) => a.state.localeCompare(b.state, 'en-IN'))
      .sort((a, b) => a.name.localeCompare(b.name, 'en-IN'));
    expect(alphabeticCompanies.map(company => company.company_number)).toEqual(
      expected.map(company => company.company_number)
    );
  });
});
