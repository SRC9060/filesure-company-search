// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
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

describe('Search interface', () => {
  let page: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    page = document.createElement('div');
    document.body.append(page);
    root = createRoot(page);
    act(() => root.render(<App />));
  });

  afterEach(() => {
    act(() => root.unmount());
    page.remove();
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: false });
  });

  function enterQuery(query: string) {
    const input = page.querySelector<HTMLInputElement>('#company-search')!;
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, query);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  it.each([
    ['T52', '...!!!', 'Enter a company name or CIN'],
    ['T53', 'M'.repeat(500), '150 characters'],
    ['T54', 'xyzabc123', 'No companies found'],
  ])('%s explains invalid or unsuccessful input', (_, query, message) => {
    enterQuery(query);
    expect(page.querySelector('input')?.value).toBe(query);
    expect(page.textContent).toContain(message);
    expect(page.querySelectorAll('li')).toHaveLength(0);
  });

  it('distinguishes exact, partial, incomplete and suggested identifiers', () => {
    enterQuery('U63241UP2023PTC100000');
    expect(page.textContent).toContain('Exact CIN match');
    expect(page.textContent).toContain('Showing 1 of 1 company');
    enterQuery('100000');
    expect(page.textContent).toContain('Partial CIN matches');
    enterQuery('U63241UP2023PTC10000');
    expect(page.textContent).toContain('CIN may be incomplete');
    enterQuery('U63241UP2023PTC1O0000');
    expect(page.textContent).toContain('No exact CIN found');
    expect(page.textContent).toContain('Did you mean');
    expect(page.textContent).toContain('U63241UP2023PTC100000');
    expect(page.querySelector('input')?.value).toBe('U63241UP2023PTC1O0000');
    enterQuery('Everline Fods Pvt Ltd');
    expect(page.textContent).toContain('Approximate name matches');
    expect(page.textContent).toContain('Matched former name — Everline Foods Pvt Ltd');
  });

  function selectFilter(value: string) {
    const select = [...page.querySelectorAll('select')].find(control =>
      [...control.options].some(option => option.value === value)
    )!;
    act(() => {
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  function button(label: string) {
    return [...page.querySelectorAll('button')].find(control => control.textContent === label)!;
  }

  function visibleCins() {
    return [...page.querySelectorAll('[data-testid="company-cin"]')].map(node => node.textContent);
  }

  it('T07 reaches all 600 companies in alphabetical order across 30 pages', () => {
    const seen = [];
    expect(button('Previous').disabled).toBe(true);
    for (let number = 1; number <= 30; number++) {
      expect(page.textContent).toContain(`Page ${number} of 30`);
      seen.push(...visibleCins());
      if (number < 30) act(() => button('Next').click());
    }
    expect(seen).toEqual(alphabeticCompanies.map(company => company.company_number));
    expect(button('Next').disabled).toBe(true);
    act(() => button('Previous').click());
    expect(page.textContent).toContain('Page 29 of 30');
  });

  it.each([
    ['T39', 'Active', 339], ['T40', 'Telangana', 45],
    ['T41', 'Karnataka', 62], ['T42', 'Strike Off', 85],
  ])('%s filters browsing by %s', (_, value, count) => {
    selectFilter(value);
    expect(page.textContent).toContain(`Showing 20 of ${count} companies`);
    const expected = alphabeticCompanies.filter(company => company.state === value || company.status === value);
    expect(visibleCins()).toEqual(expected.slice(0, 20).map(company => company.company_number));
  });

  it.each([
    ['T43', 'Manthan Logistics Private Limited', 'Telangana', 'Active', 2],
    ['T44', 'Yashodeep Agro Private Limited', 'Delhi', 'Active', 2],
    ['T45', 'Yashodeep Agro Private Limited', 'Rajasthan', 'Active', 2],
    ['T46', 'Indrayani Chemicals Private Limited', 'Rajasthan', '', 3],
  ])('%s keeps every exact match in the selected filters', (_, name, state, status, count) => {
    enterQuery(name);
    selectFilter(state);
    if (status) selectFilter(status);
    const expected = alphabeticCompanies.filter(company => company.name === name && company.state === state &&
      (!status || company.status === status));
    expect(expected).toHaveLength(count);
    expect(visibleCins().slice(0, count)).toEqual(expected.map(company => company.company_number));
  });

  it('T47–T50 distinguishes a filter conflict and preserves inputs during recovery', () => {
    const cin = 'U63241UP2023PTC100000';
    enterQuery(cin);
    selectFilter('Uttar Pradesh');
    selectFilter('Strike Off');
    expect(visibleCins()).toEqual([cin]);
    selectFilter('Karnataka');
    selectFilter('Active');
    expect(page.textContent).toContain('No companies match your filters');
    expect(visibleCins()).toEqual([]);
    act(() => button('Clear filters').click());
    expect(page.querySelector('input')?.value).toBe(cin);
    expect(visibleCins()).toEqual([cin]);
    selectFilter('Karnataka');
    selectFilter('Active');
    enterQuery('xyzabc123');
    expect(page.textContent).toContain('No companies found');
    act(() => button('Clear search').click());
    const expected = alphabeticCompanies.filter(company => company.state === 'Karnataka' && company.status === 'Active');
    expect(visibleCins()).toEqual(expected.slice(0, 20).map(company => company.company_number));
  });

  it('T55–T56 resets the page on query, state, and status changes', () => {
    act(() => button('Next').click());
    enterQuery('India');
    expect(page.textContent).toContain('Page 1 of');
    act(() => button('Next').click());
    selectFilter('Active');
    expect(page.textContent).toContain('Page 1 of');
    act(() => button('Clear search').click());
    act(() => button('Next').click());
    selectFilter('Karnataka');
    expect(page.textContent).toContain('Page 1 of');
  });

  it('T60 has no misleading former-name label for a company without a former name', () => {
    enterQuery('Aarohan Foods Private Limited');
    const row = [...page.querySelectorAll('li')].find(row => row.textContent?.includes('U26090DL2003PTC124112'));
    expect(row?.textContent).toContain('Aarohan Foods Private Limited');
    expect(row?.textContent).not.toMatch(/formerly|matched former name/i);
  });

  it('T61 shows distinct CINs and incorporation dates for repeated names', () => {
    enterQuery('Manthan Logistics Private Limited');
    const rows = [...page.querySelectorAll('li')].slice(0, 5);
    expect(rows.map(row => row.querySelector('[data-testid="company-cin"]')?.textContent)).toEqual([
      'U41667KA1994PTC104110', 'U36240MH2012PTC125756', 'U10578RJ2006PTC147813',
      'U16488TG1997PTC100685', 'U98736TG2000PTC157129',
    ]);
    for (const [index, date] of ['1994-04-25', '2012-01-07', '2006-11-19', '1997-10-23', '2000-12-05'].entries()) {
      expect(rows[index].textContent).toContain(date);
    }
  });

  it('T62 shows the current identity and former-name explanation', () => {
    enterQuery('Everline Foods Pvt Ltd');
    const row = [...page.querySelectorAll('li')].find(row => row.textContent?.includes('U91543WB1991PTC100411'));
    expect(row?.querySelector('h2')?.textContent).toBe('Quillon Agro India Private Limited');
    expect(row?.textContent).toContain('Matched former name — Everline Foods Pvt Ltd');
    enterQuery('');
    expect(page.textContent).toContain('Showing 20 of 600 companies');
  });
});
