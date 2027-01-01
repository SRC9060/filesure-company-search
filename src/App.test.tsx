// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { describeCinDiff, getCompanyType } from './Results';
import { sortResults } from './components/SortDropdown';
import { alphabeticCompanies, companies } from './data/companies';
import { MatchCategory } from './search/searchCompanies';

describe('Company type from CIN', () => {
  it('handles lowercase and surrounding whitespace', () => {
    expect(getCompanyType(' l26441rj1988plc100137 ')).toBe('Public Limited');
  });

  it.each(['', 'U63241UP2023XYZ100000', 'U63241UP2023PTC', 'U63241UP2023PTC10000X'])(
    'returns Unknown for an unsupported code or malformed CIN "%s"',
    cin => expect(getCompanyType(cin)).toBe('Unknown'),
  );
});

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
    expect(page.body.textContent).toContain('Showing 1–20 of 600 companies');
    const rows = [...page.querySelectorAll('table[aria-label="Companies"] tbody tr')];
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
    vi.unstubAllGlobals();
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
    expect(page.querySelectorAll('tbody tr')).toHaveLength(0);
  });

  it.each([
    ['U63241UP2023PTC100000', 'Private Limited'],
    ['U26441RJ1988PLC100137', 'Public Limited'],
  ])('shows the company type immediately after status for %s', (cin, type) => {
    enterQuery(cin);
    expect(page.querySelector('thead th:nth-child(4)')?.textContent).toBe('Status');
    expect(page.querySelector('thead th:nth-child(5)')?.textContent).toBe('Company Type');
    expect(page.querySelector('.cell-status + .cell-type span:last-child')?.textContent).toBe(type);
  });

  it('distinguishes exact, partial, incomplete and suggested identifiers', () => {
    enterQuery('U63241UP2023PTC100000');
    expect(page.textContent).toContain('Exact CIN match');
    expect(page.textContent).toContain('1 company');
    enterQuery('100000');
    expect(page.textContent).toContain('Partial CIN matches');
    enterQuery('U63241UP2023PTC10000');
    expect(page.textContent).toContain('CIN may be incomplete');
    enterQuery('U63241UP2023PTC1O0000');
    expect(page.textContent).toContain('No exact CIN found');
    expect(page.textContent).toContain('1 suggested CIN. Verify the number before using it.');
    expect(page.querySelector('tbody')?.textContent).toContain('Suggested CIN');
    expect(page.querySelector('.cell-type')?.textContent).toContain('Private Limited');
    expect(page.textContent).not.toContain('1 company');
    expect(page.textContent).not.toContain('Exact CIN match');
    expect(page.textContent).toContain('U63241UP2023PTC100000');
    expect(page.querySelector('input')?.value).toBe('U63241UP2023PTC1O0000');
    enterQuery('Everline Fods Pvt Ltd');
    expect(page.textContent).toContain('Approximate name matches');
    expect(page.textContent).toContain('Matched former name — Everline Foods Pvt Ltd');
  });

  const STATES_SET = new Set([
    'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Rajasthan',
    'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
  ]);

  function selectFilter(value: string) {
    if (STATES_SET.has(value)) {
      const combobox = page.querySelector<HTMLInputElement>('#state-filter')!;
      act(() => {
        combobox.focus();
        combobox.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      });
      const opt = [...page.querySelectorAll<HTMLLIElement>('.combobox-listbox [role="option"]')].find(
        el => el.textContent?.trim() === value,
      )!;
      act(() => {
        opt.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
      });
      return;
    }
    const statusBtn = page.querySelector<HTMLButtonElement>('#status-filter')!;
    act(() => {
      statusBtn.click();
    });
    const opt = [...page.querySelectorAll<HTMLLIElement>('.status-listbox [role="option"]')].find(
      el => el.textContent?.trim() === value,
    )!;
    act(() => {
      opt.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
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
  }, 15000);

  it.each([
    ['T39', 'Active', 339], ['T40', 'Telangana', 45],
    ['T41', 'Karnataka', 62], ['T42', 'Strike Off', 85],
  ])('%s filters browsing by %s', (_, value, count) => {
    selectFilter(value);
    expect(page.textContent).toContain(`Showing 1–20 of ${count} companies`);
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

  it('reports the range on partial and intermediate pages', () => {
    selectFilter('Telangana');
    act(() => button('Next').click());
    expect(page.textContent).toContain('Showing 21–40 of 45 companies');
    act(() => button('Next').click());
    expect(page.textContent).toContain('Showing 41–45 of 45 companies');
    expect(visibleCins()).toHaveLength(5);
  });

  it('T58 keeps long names and punctuation intact when highlighting', () => {
    const name = 'Orchidale Electricals (India) Private Limited';
    enterQuery(name);
    expect(page.querySelector('h2')?.textContent).toBe(name);
    expect(page.querySelector('mark')).toBeNull();
    enterQuery('Orchidale');
    expect(page.querySelector('mark')?.textContent).toBe('Orchidale');
    enterQuery('Manthan Logistcs');
    expect(page.querySelector('mark')).toBeNull();
    enterQuery('Everline Foods Pvt Ltd');
    expect(page.querySelector('.former mark')).toBeNull();
    enterQuery('Everline Foods');
    expect(page.querySelector('.former mark')?.textContent).toBe('Everline Foods');
  });

  it('T59 labels controls and respects slash in editable fields', () => {
    const search = page.querySelector<HTMLInputElement>('#company-search')!;
    const stateCombo = page.querySelector<HTMLInputElement>('#state-filter')!;
    const statusBtn = page.querySelector<HTMLButtonElement>('#status-filter')!;
    expect(search.getAttribute('aria-label')).toBe('Search companies');
    expect(stateCombo.labels?.[0]?.textContent?.trim()).toBe('State');
    expect(page.querySelector(`label[for="${statusBtn.id}"]`)?.textContent?.trim()).toBe('Status');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: '/' }));
    expect(document.activeElement).toBe(search);
    const slash = new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true });
    search.dispatchEvent(slash);
    expect(slash.defaultPrevented).toBe(false);
    const comboSlash = new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true });
    stateCombo.dispatchEvent(comboSlash);
    expect(comboSlash.defaultPrevented).toBe(false);
    enterQuery('xyzabc123');
    expect(page.querySelector('table')).toBeNull();
    act(() => button('Clear search').click());
    expect(document.activeElement).toBe(search);
    expect(page.querySelectorAll('th[scope=col]')).toHaveLength(6);
  });

  it('shows the complete identity, copies the original CIN and reports clipboard errors', async () => {
    const cin = 'U63241UP2023PTC100000';
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Denied'));
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    enterQuery(cin);
    const row = page.querySelector('tbody tr')!;
    for (const value of ['Chandika Textiles Private Limited', cin, 'Uttar Pradesh', '22 Jul 2023', 'Strike Off', '₹1,42,00,000']) {
      expect(row.textContent).toContain(value);
    }
    const copy = row.querySelector<HTMLButtonElement>(`button[aria-label="Copy CIN ${cin}"]`)!;
    await act(async () => copy.click());
    expect(writeText).toHaveBeenCalledWith(cin);
    expect(row.textContent).toContain('CIN copied');
    await act(async () => copy.click());
    expect(row.textContent).toContain('Copy failed');
  });

  it('emphasises only the exact Manthan identities before and after filtering', () => {
    enterQuery('Manthan Logistics Private Limited');
    expect(page.textContent).toContain('5 of 6 results share this registered name.');
    expect(page.querySelectorAll('tr.shared')).toHaveLength(5);
    selectFilter('Telangana');
    selectFilter('Active');
    expect(page.textContent).toContain('2 companies share this registered name. Check the CIN and incorporation date.');
    const guidance = page.querySelector('.guidance');
    expect(guidance?.getAttribute('role')).toBe('status');
    expect(guidance?.getAttribute('aria-live')).toBe('polite');
    expect(visibleCins()).toEqual(['U16488TG1997PTC100685', 'U98736TG2000PTC157129']);
    const pair = page.querySelectorAll('tr.shared');
    expect(pair).toHaveLength(2);
    expect(pair[0].textContent).toContain('23 Oct 1997');
    expect(pair[0].textContent).toContain('₹4,29,00,000');
    expect(pair[1].textContent).toContain('5 Dec 2000');
    expect(pair[1].textContent).toContain('₹3,28,00,000');
    expect(page.querySelector('mark')).toBeNull();
    selectFilter('Karnataka');
    expect(visibleCins()).toEqual(['U41667KA1994PTC104110']);
    expect(page.querySelector('.guidance')).toBeNull();
  });

  it('counts normalised current identities separately from history', () => {
    enterQuery('Aarohan Foods Pvt Ltd');
    expect(page.textContent).toContain('2 of 4 results share this registered name.');
    expect(visibleCins()).toEqual(['U26090DL2003PTC124112', 'U30439MH2002PTC168500',
      'U96869UP1985PTC178638', 'U86370TN2015PTC152471']);
    expect(page.querySelectorAll('tr.shared')).toHaveLength(2);
    expect(page.querySelectorAll('.former')).toHaveLength(2);
    expect(page.querySelector('.shared .former')).toBeNull();
  });

  it.each(['', 'Manthan Logistics', 'Manthan Logistcs', 'Aarohan Infra (India) Private Limited',
    'Everline Foods Pvt Ltd', 'U63241UP2023PTC100000'])('omits same-name cues for "%s"', query => {
    enterQuery(query);
    expect(visibleCins().length).toBeGreaterThan(0);
    expect(page.querySelector('.guidance, tr.shared')).toBeNull();
  });

  it('offers contextual recovery without confirming a suggested CIN', () => {
    selectFilter('Karnataka');
    enterQuery('U63241UP2023PTC100001');
    expect(page.textContent).toContain('Try removing the selected state or status.');
    enterQuery('U63241UP2023PTC100000');
    expect(page.textContent).toContain('This CIN matches a company outside the selected filters.');
    act(() => button('Clear filters').click());
    expect(page.textContent).toContain('Exact CIN match');
    expect(page.querySelector('.warning')).toBeNull();
    selectFilter('Karnataka');
    enterQuery('xyzabc123');
    act(() => page.querySelector<HTMLButtonElement>('.recover')!.click());
    expect(page.querySelector('input')?.value).toBe('');
    expect(page.querySelector<HTMLInputElement>('#state-filter')?.value).toBe('Karnataka');
    expect(document.activeElement).toBe(page.querySelector('#company-search'));
  });

  it('T60 has no misleading former-name label for a company without a former name', () => {
    enterQuery('Aarohan Foods Private Limited');
    const row = [...page.querySelectorAll('tbody tr')].find(row => row.textContent?.includes('U26090DL2003PTC124112'));
    expect(row?.textContent).toContain('Aarohan Foods Private Limited');
    expect(row?.textContent).not.toMatch(/formerly|matched former name/i);
  });

  it('T61 shows distinct CINs and incorporation dates for repeated names', () => {
    enterQuery('Manthan Logistics Private Limited');
    const rows = [...page.querySelectorAll('tbody tr')].slice(0, 5);
    expect(rows.map(row => row.querySelector('[data-testid="company-cin"]')?.textContent)).toEqual([
      'U41667KA1994PTC104110', 'U36240MH2012PTC125756', 'U10578RJ2006PTC147813',
      'U16488TG1997PTC100685', 'U98736TG2000PTC157129',
    ]);
    for (const [index, date] of ['1994-04-25', '2012-01-07', '2006-11-19', '1997-10-23', '2000-12-05'].entries()) {
      expect(rows[index].querySelector('time')?.dateTime).toBe(date);
      expect(rows[index].textContent).toContain(['25 Apr 1994', '7 Jan 2012', '19 Nov 2006', '23 Oct 1997', '5 Dec 2000'][index]);
    }
  });

  it('T62 shows the current identity and former-name explanation', () => {
    enterQuery('Everline Foods Pvt Ltd');
    const row = [...page.querySelectorAll('tbody tr')].find(row => row.textContent?.includes('U91543WB1991PTC100411'));
    expect(row?.querySelector('h2')?.textContent).toBe('Quillon Agro India Private Limited');
    expect(row?.textContent).toContain('Matched former name — Everline Foods Pvt Ltd');
    enterQuery('');
    expect(page.textContent).toContain('Showing 1–20 of 600 companies');
  });

  it('formats September dates consistently as 3-letter Sep', () => {
    enterQuery('U68150GJ2015PTC138223');
    expect(page.querySelector('time')?.dateTime).toBe('2015-09-05');
    expect(page.querySelector('time')?.textContent).toBe('5 Sep 2015');
    expect(page.textContent).not.toContain('Sept');
  });

  it('StateCombobox allows immediate typing, hides All states while searching, and restores committed value', () => {
    const combo = page.querySelector<HTMLInputElement>('#state-filter')!;
    expect(combo.value).toBe('All states');
    act(() => button('Next').click());
    expect(page.textContent).toContain('Page 2 of 30');

    // Opening with no selection shows empty search input with "Search state" placeholder.
    act(() => {
      combo.focus();
      combo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(combo.getAttribute('aria-expanded')).toBe('true');
    expect(combo.value).toBe('');
    expect(combo.placeholder).toBe('Search state');
    expect([...page.querySelectorAll('.combobox-listbox [role="option"]')][0]?.textContent?.trim()).toBe('All states');

    // Typing filters options only (All states hidden while actively searching); company page stays on 2.
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(combo, 'ka');
      combo.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(page.textContent).toContain('Page 2 of 30');
    const options = [...page.querySelectorAll<HTMLLIElement>('.combobox-listbox [role="option"]')];
    expect(options.map(el => el.textContent?.trim())).toEqual(['Karnataka']);
    expect(combo.getAttribute('aria-activedescendant')).toBe(options[0].id);

    // Unmatched text displays "No states found" and Enter does NOT alter selection.
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(combo, 'zzzz');
      combo.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(page.textContent).toContain('No states found');
    expect(combo.getAttribute('aria-activedescendant')).toBeNull();
    act(() => {
      combo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    });
    expect(page.textContent).toContain('Page 2 of 30');

    // Escape closes and restores committed label.
    act(() => {
      combo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    });
    expect(combo.getAttribute('aria-expanded')).toBe('false');
    expect(combo.value).toBe('All states');

    // Commit Karnataka via keyboard.
    act(() => {
      combo.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(combo, 'ka');
      combo.dispatchEvent(new Event('input', { bubbles: true }));
    });
    act(() => {
      combo.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    });
    expect(combo.value).toBe('Karnataka');
    expect(page.textContent).toContain('Page 1 of');
    expect(page.textContent).toContain('Showing 1–20 of 62 companies');

    // Reopening with Karnataka committed keeps "Karnataka" editable (does not wipe selection) and shows full list.
    act(() => {
      combo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(combo.value).toBe('Karnataka');
    expect([...page.querySelectorAll('.combobox-listbox [role="option"]')]).toHaveLength(11);

    // Non-empty partial edit discarded on Tab restores Karnataka without blocking Tab.
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(combo, 'del');
      combo.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect([...page.querySelectorAll('.combobox-listbox [role="option"]')].map(el => el.textContent?.trim())).toEqual(['Delhi']);
    const tabEvt = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    act(() => {
      combo.dispatchEvent(tabEvt);
    });
    expect(tabEvt.defaultPrevented).toBe(false);
    expect(combo.value).toBe('Karnataka');

    // Outside click discards non-empty uncommitted edit and restores Karnataka.
    act(() => {
      combo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(combo, 'raj');
      combo.dispatchEvent(new Event('input', { bubbles: true }));
      document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });
    expect(combo.value).toBe('Karnataka');

    // Clear icon resets ONLY State filter (keeps query and Status).
    enterQuery('India');
    selectFilter('Active');
    act(() => {
      page.querySelector<HTMLButtonElement>('.combobox-clear')!.click();
    });
    expect(combo.value).toBe('All states');
    expect(page.querySelector<HTMLInputElement>('#company-search')?.value).toBe('India');
    expect(page.querySelector('.status-control')?.getAttribute('data-status')).toBe('Active');
  });

  it('StateCombobox clears committed filter when input is deleted and never resurrects old state on blur', () => {
    const combo = page.querySelector<HTMLInputElement>('#state-filter')!;
    const setCombo = (val: string) => {
      act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(combo, val);
        combo.dispatchEvent(new Event('input', { bubbles: true }));
      });
    };

    // Preserve unrelated query + status filter across state deletion.
    enterQuery('India');
    selectFilter('Active');
    selectFilter('Delhi');
    expect(combo.value).toBe('Delhi');

    // Reopen: Delhi remains visible and editable; full list is shown.
    act(() => {
      combo.focus();
      combo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(combo.value).toBe('Delhi');

    // Partial edit does NOT clear Delhi yet.
    setCombo('Delh');
    expect(page.querySelector('.combobox-field')?.classList.contains('combobox-selected')).toBe(true);

    // Deleting entire input clears the committed State filter immediately without resurrecting Delhi as placeholder.
    setCombo('');
    expect(combo.value).toBe('');
    expect(combo.placeholder).toBe('Search state');
    expect(page.querySelector('.combobox-field')?.classList.contains('combobox-selected')).toBe(false);
    expect([...page.querySelectorAll('.combobox-listbox [role="option"]')]).toHaveLength(11);

    // Blur/outside click displays "All states" — Delhi does NOT reappear.
    act(() => {
      document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });
    expect(combo.value).toBe('All states');
    expect(page.querySelector<HTMLInputElement>('#company-search')?.value).toBe('India');
    expect(page.querySelector('.status-control')?.getAttribute('data-status')).toBe('Active');

    // Typing "ka" (single suggestion) must NOT auto-select Karnataka.
    act(() => {
      combo.focus();
      combo.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    setCombo('ka');
    expect([...page.querySelectorAll('.combobox-listbox [role="option"]')].map(el => el.textContent?.trim())).toEqual(['Karnataka']);
    expect(page.querySelector('.combobox-field')?.classList.contains('combobox-selected')).toBe(false);
  });

  it('CinInfoPopover shows one trigger, updated heading, balanced structure, Escape return, and closes when empty', () => {
    const triggers = page.querySelectorAll<HTMLButtonElement>('.cin-info-trigger');
    expect(triggers).toHaveLength(1);
    const trigger = triggers[0];
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    act(() => trigger.click());
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const pop = page.querySelector<HTMLElement>('.cin-popover')!;
    expect(pop.textContent).toContain('What does a CIN mean?');
    expect(pop.querySelector('.cin-popover-full')?.textContent).toBe('U63241UP2023PTC100000');
    const exampleCode = [...pop.querySelectorAll('.cin-seg-code')].map(el => el.textContent).join('');
    expect(exampleCode).toBe('U63241UP2023PTC100000');
    expect(pop.textContent).toContain('Example from the fictional dataset.');

    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger);

    act(() => trigger.click());
    enterQuery('xyzabc123');
    expect(page.querySelector('.cin-popover')).toBeNull();
  });

  it('StatusDropdown renders semantic options, supports keyboard navigation, and resets independently', () => {
    const statusControl = page.querySelector<HTMLElement>('.status-control')!;
    const statusBtn = page.querySelector<HTMLButtonElement>('#status-filter')!;
    expect(statusControl.getAttribute('data-status')).toBe('all');

    enterQuery('India');
    selectFilter('Karnataka');

    // Open via ArrowDown and navigate with keyboard.
    act(() => {
      statusBtn.focus();
      statusBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    });
    const opts = [...page.querySelectorAll<HTMLLIElement>('.status-listbox [role="option"]')];
    expect(opts.map(el => el.getAttribute('data-status'))).toEqual([
      'all', 'Active', 'Amalgamated', 'Strike Off', 'Under Liquidation',
    ]);
    // Move to Active and commit with Enter.
    act(() => {
      statusBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    });
    act(() => {
      statusBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    });
    expect(statusControl.getAttribute('data-status')).toBe('Active');
    expect(document.activeElement).toBe(statusBtn);

    // Reset Status independently via All statuses — preserves query and State.
    act(() => statusBtn.click());
    act(() => {
      page.querySelector<HTMLLIElement>('.status-option[data-status="all"]')!
        .dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    });
    expect(statusControl.getAttribute('data-status')).toBe('all');
    expect(page.querySelector<HTMLInputElement>('#company-search')?.value).toBe('India');
    expect(page.querySelector<HTMLInputElement>('#state-filter')?.value).toBe('Karnataka');

    // Amber collision check
    selectFilter('Under Liquidation');
    enterQuery('U87474KA2021PLC101910');
    expect(page.textContent).toContain('No exact CIN found');
    expect(page.textContent).toContain('1 suggested CIN. Verify the number before using it.');
    expect(page.textContent).toContain('Manthan Steels India Limited');
    expect(page.textContent).toContain('U87474KA2021PLC101918');
  });

  it('formats single, small, and paginated counts cleanly', () => {
    expect(page.querySelector('.summary-count')?.textContent).toBe('Showing 1–20 of 600 companies');
    enterQuery('Aarohan Foods Pvt Ltd');
    expect(page.querySelector('.summary-count')?.textContent).toBe('4 companies');
    enterQuery('Manthan Logistics Private Limited');
    selectFilter('Telangana');
    selectFilter('Active');
    expect(page.querySelector('.summary-count')?.textContent).toBe('2 companies');
    enterQuery('U63241UP2023PTC100000');
    selectFilter('Uttar Pradesh');
    selectFilter('Strike Off');
    const countEl = page.querySelector('.summary-count')!;
    expect(countEl.textContent).toContain('1 company');
    expect(countEl.querySelector('.hint')?.textContent).toBe('Exact CIN match');
  });

  it('highlights reliable CIN differences only and copies exact raw candidate CIN', async () => {
    const candidate = 'U63241UP2023PTC100000';
    // Substitution
    const sub = describeCinDiff('U63241UP2023PTC100001', candidate);
    expect(sub?.indices).toEqual([20]);
    expect(sub?.explanation).toContain('position 21');
    // Transposition
    const swap = describeCinDiff('U63241UP2023PTC100000', 'U63241UP2023PTC010000');
    expect(swap?.indices).toEqual([15, 16]);
    expect(swap?.explanation).toContain('swapped');
    // Incomplete / length mismatch / multi-diff must return null
    expect(describeCinDiff('U63241UP2023PTC10000', candidate)).toBeNull();
    expect(describeCinDiff('U63241UP2023PTC1000000', candidate)).toBeNull();
    expect(describeCinDiff('U63241UP2023PTC999999', candidate)).toBeNull();

    // UI + Clipboard integrity
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    enterQuery('U63241UP2023PTC100001');
    expect(page.querySelector('mark.cin-diff')?.textContent).toBe('0');
    expect(page.querySelector('.cin-diff-note')?.textContent).toContain('position 21');
    const copy = page.querySelector<HTMLButtonElement>(`button[aria-label="Copy CIN ${candidate}"]`)!;
    await act(async () => copy.click());
    expect(writeText).toHaveBeenCalledWith(candidate);

    // Incomplete CIN shows NO diff highlight
    enterQuery('U63241UP2023PTC10000');
    expect(page.querySelector('mark.cin-diff')).toBeNull();

    // Exact CIN shows NO diff highlight
    enterQuery(candidate);
    expect(page.querySelector('mark.cin-diff')).toBeNull();
  });

  function selectSort(label: string) {
    const sortBtn = page.querySelector<HTMLButtonElement>('#sort-results')!;
    act(() => {
      sortBtn.click();
    });
    const opt = [...page.querySelectorAll<HTMLLIElement>('.sort-listbox [role="option"]')].find(
      el => el.textContent?.trim() === label,
    )!;
    act(() => {
      opt.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    });
  }

  it('sorts numerically by capital and chronologically by date before pagination with deterministic ties', () => {
    const byCapDesc = [...companies].sort(
      (a, b) =>
        b.paid_up_capital_inr - a.paid_up_capital_inr ||
        alphabeticCompanies.indexOf(a) - alphabeticCompanies.indexOf(b),
    );
    const byCapAsc = [...companies].sort(
      (a, b) =>
        a.paid_up_capital_inr - b.paid_up_capital_inr ||
        alphabeticCompanies.indexOf(a) - alphabeticCompanies.indexOf(b),
    );
    const byDateDesc = [...companies].sort(
      (a, b) =>
        b.incorporated.localeCompare(a.incorporated) ||
        alphabeticCompanies.indexOf(a) - alphabeticCompanies.indexOf(b),
    );
    const byDateAsc = [...companies].sort(
      (a, b) =>
        a.incorporated.localeCompare(b.incorporated) ||
        alphabeticCompanies.indexOf(a) - alphabeticCompanies.indexOf(b),
    );

    // Move to page 3, then change sort — must reset to page 1 and sort full 600 before pagination.
    act(() => button('Next').click());
    act(() => button('Next').click());
    expect(page.textContent).toContain('Page 3 of 30');

    selectSort('Capital: high to low');
    expect(page.textContent).toContain('Page 1 of 30');
    expect(visibleCins()).toEqual(byCapDesc.slice(0, 20).map(c => c.company_number));

    selectSort('Capital: low to high');
    expect(visibleCins()).toEqual(byCapAsc.slice(0, 20).map(c => c.company_number));
    // Verify numeric ordering (e.g. a 6-digit rupee value precedes a 7-digit value, never lexicographic).
    const firstAscCap = byCapAsc[0].paid_up_capital_inr;
    const lastAscCap = byCapAsc[19].paid_up_capital_inr;
    expect(firstAscCap).toBeLessThanOrEqual(lastAscCap);

    selectSort('Newest incorporated');
    expect(visibleCins()).toEqual(byDateDesc.slice(0, 20).map(c => c.company_number));

    selectSort('Oldest incorporated');
    expect(visibleCins()).toEqual(byDateAsc.slice(0, 20).map(c => c.company_number));

    // Resetting to Default order restores exact alphabetical browse order.
    selectSort('Default order');
    expect(visibleCins()).toEqual(alphabeticCompanies.slice(0, 20).map(c => c.company_number));

    // Direct tie-breaking check: equal capital preserves exact original input order.
    const tiedA = { ...companies[0], paid_up_capital_inr: 5000000, company_number: 'U11111AA2020PTC000001' };
    const tiedB = { ...companies[1], paid_up_capital_inr: 5000000, company_number: 'U22222BB2020PTC000002' };
    const lower = { ...companies[2], paid_up_capital_inr: 900000, company_number: 'U33333CC2020PTC000003' };
    const higher = { ...companies[3], paid_up_capital_inr: 12000000, company_number: 'U44444DD2020PTC000004' };
    const input = [
      { company: tiedB, match: { category: MatchCategory.ExactCurrent, source: 'current' as const, matchedName: tiedB.name, edits: 0, completeWords: 1, unmatchedWords: 0 } },
      { company: lower, match: { category: MatchCategory.ExactCurrent, source: 'current' as const, matchedName: lower.name, edits: 0, completeWords: 1, unmatchedWords: 0 } },
      { company: tiedA, match: { category: MatchCategory.ExactCurrent, source: 'current' as const, matchedName: tiedA.name, edits: 0, completeWords: 1, unmatchedWords: 0 } },
      { company: higher, match: { category: MatchCategory.ExactCurrent, source: 'current' as const, matchedName: higher.name, edits: 0, completeWords: 1, unmatchedWords: 0 } },
    ];
    expect(sortResults(input, 'capital-desc').map(r => r.company.company_number)).toEqual([
      higher.company_number, tiedB.company_number, tiedA.company_number, lower.company_number,
    ]);
    expect(sortResults(input, 'capital-asc').map(r => r.company.company_number)).toEqual([
      lower.company_number, tiedB.company_number, tiedA.company_number, higher.company_number,
    ]);
  });

  it('preserves sorting across query, filters, Clear filters, and hidden single/CIN-suggestion states', () => {
    selectSort('Capital: low to high');
    enterQuery('Manthan Logistics Private Limited');
    selectFilter('Telangana');
    selectFilter('Active');
    // Telangana Active Manthan: ₹3,28,00,000 (U98736...) < ₹4,29,00,000 (U16488...)
    expect(visibleCins()).toEqual(['U98736TG2000PTC157129', 'U16488TG1997PTC100685']);
    expect(page.textContent).toContain('2 companies share this registered name.');
    expect(page.querySelectorAll('tr.shared')).toHaveLength(2);

    // Clear filters preserves sort preference and query.
    act(() => button('Clear filters').click());
    expect(page.querySelector('#sort-results')?.textContent).toContain('Capital: low to high');

    // Exact CIN (1 record) hides Sort, then returning keeps preference active.
    enterQuery('U63241UP2023PTC100000');
    expect(page.querySelector('#sort-results')).toBeNull();
    expect(page.textContent).toContain('Exact CIN match');

    // Suggested CIN hides Sort and preserves amber uncertainty warning.
    enterQuery('U63241UP2023PTC100001');
    expect(page.querySelector('#sort-results')).toBeNull();
    expect(page.textContent).toContain('No exact CIN found');
    expect(page.querySelector('mark.cin-diff')?.textContent).toBe('0');

    // Incomplete CIN hides Sort.
    enterQuery('U63241UP2023PTC10000');
    expect(page.querySelector('#sort-results')).toBeNull();
    expect(page.textContent).toContain('CIN may be incomplete');

    // Return to Aarohan Foods Pvt Ltd — sort preference still applied and former/shared cues intact.
    enterQuery('Aarohan Foods Pvt Ltd');
    expect(page.querySelector('#sort-results')?.textContent).toContain('Capital: low to high');
    expect(page.textContent).toContain('2 of 4 results share this registered name.');
    expect(page.querySelectorAll('tr.shared')).toHaveLength(2);
    expect(page.querySelectorAll('.former')).toHaveLength(2);

    // Default order restores exact relevance ranking.
    selectSort('Default order');
    expect(visibleCins()).toEqual([
      'U26090DL2003PTC124112', 'U30439MH2002PTC168500',
      'U96869UP1985PTC178638', 'U86370TN2015PTC152471',
    ]);
  });

  it('SortDropdown supports keyboard navigation, Escape dismissal, and slash suppression', () => {
    const sortBtn = page.querySelector<HTMLButtonElement>('#sort-results')!;
    const slash = new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true });
    sortBtn.dispatchEvent(slash);
    expect(slash.defaultPrevented).toBe(false);

    act(() => {
      sortBtn.focus();
      sortBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    });
    expect(sortBtn.getAttribute('aria-expanded')).toBe('true');

    act(() => {
      sortBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
    });
    act(() => {
      sortBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    });
    expect(sortBtn.textContent).toContain('Oldest incorporated');

    act(() => {
      sortBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    });
    act(() => {
      sortBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    });
    expect(sortBtn.getAttribute('aria-expanded')).toBe('false');
    expect(sortBtn.textContent).toContain('Oldest incorporated');
    expect(document.activeElement).toBe(sortBtn);
  });

  it('removes status square markers while keeping accessible status text across table and dropdown', () => {
    expect(page.querySelector('.status-sq, .status-control-sq, .status-option-sq')).toBeNull();
    const statusLabels = [...page.querySelectorAll('.status-indicator')].map(el => el.textContent?.trim());
    expect(statusLabels.length).toBe(20);
    expect(statusLabels.every(label => ['Active', 'Amalgamated', 'Strike Off', 'Under Liquidation'].includes(label ?? ''))).toBe(true);

    const statusBtn = page.querySelector<HTMLButtonElement>('#status-filter')!;
    act(() => statusBtn.click());
    expect(page.querySelector('.status-option-sq')).toBeNull();
    expect([...page.querySelectorAll('.status-listbox [role="option"]')].map(el => el.textContent?.trim())).toEqual([
      'All statuses', 'Active', 'Amalgamated', 'Strike Off', 'Under Liquidation',
    ]);
  });

  it('removes header dataset badge and renders footer and subtle results disclosure in all states', () => {
    expect(page.querySelector('header .dataset')).toBeNull();
    expect(page.querySelector('.summary-dataset')?.textContent).toContain('Fictional dataset');
    const footer = page.querySelector('footer.site-footer')!;
    expect(footer.textContent).toContain('FileSure');
    expect(footer.textContent).toContain('Company Search');
    expect(footer.textContent).toContain('600 fictional company records');
    expect(footer.textContent).toContain('Not connected to any official company registry');

    // Short result (1 exact CIN)
    enterQuery('U63241UP2023PTC100000');
    expect(page.querySelector('footer.site-footer')).not.toBeNull();

    // No results
    enterQuery('xyzabc123');
    expect(page.querySelector('footer.site-footer')).not.toBeNull();
    expect(page.textContent).toContain('No companies found');
  });

  it('CinInfoPopover supports fine-pointer hover delay, pointer transfer, Escape suppression, click pin, and tap', () => {
    vi.useFakeTimers();
    const origMatchMedia = window.matchMedia;
    let fineHover = true;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (q: string) => ({
        matches: q.includes('hover: hover') ? fineHover : false,
        media: q,
        addEventListener: () => {},
        removeEventListener: () => {},
      }),
    });

    const firePointer = (el: Element, type: string, pointerType: string, relatedTarget: EventTarget | null = null) => {
      // React maps onPointerEnter/onPointerLeave onto bubbling pointerover/pointerout listeners.
      const nativeType = type === 'pointerenter' ? 'pointerover' : type === 'pointerleave' ? 'pointerout' : type;
      const evt = new MouseEvent(nativeType, { bubbles: true, cancelable: true, relatedTarget });
      Object.defineProperty(evt, 'pointerType', { value: pointerType });
      act(() => {
        el.dispatchEvent(evt);
      });
    };

    try {
      const trigger = page.querySelector<HTMLButtonElement>('.cin-info-trigger')!;

      // Hover opens only after ~170ms delay.
      firePointer(trigger, 'pointerenter', 'mouse');
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      act(() => vi.advanceTimersByTime(180));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');

      // Moving pointer from trigger into popover keeps it open.
      const pop = page.querySelector<HTMLElement>('.cin-popover')!;
      firePointer(trigger, 'pointerleave', 'mouse', pop);
      firePointer(pop, 'pointerenter', 'mouse', trigger);
      act(() => vi.advanceTimersByTime(300));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');

      // Escape while pointer is inside popover dismisses and re-hovering trigger opens cleanly.
      act(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      });
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      firePointer(trigger, 'pointerenter', 'mouse');
      act(() => vi.advanceTimersByTime(180));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');

      // Escape while pointer is stationary on trigger suppresses reopen until leave + re-enter.
      act(() => {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      });
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      firePointer(trigger, 'pointerenter', 'mouse');
      act(() => vi.advanceTimersByTime(300));
      expect(trigger.getAttribute('aria-expanded')).toBe('false');

      // After genuinely leaving and re-entering, hover opens again.
      firePointer(trigger, 'pointerleave', 'mouse');
      firePointer(trigger, 'pointerenter', 'mouse');
      act(() => vi.advanceTimersByTime(180));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');

      // Clicking a hover-opened popover promotes it to pinned instead of closing it.
      act(() => trigger.click());
      firePointer(trigger, 'pointerleave', 'mouse');
      act(() => vi.advanceTimersByTime(300));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');

      // Leaving pinned popover or clicking again closes it.
      act(() => trigger.click());
      expect(trigger.getAttribute('aria-expanded')).toBe('false');

      // Hover exit closes after short delay.
      firePointer(trigger, 'pointerenter', 'mouse');
      act(() => vi.advanceTimersByTime(180));
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      firePointer(trigger, 'pointerleave', 'mouse');
      act(() => vi.advanceTimersByTime(200));
      expect(trigger.getAttribute('aria-expanded')).toBe('false');

      // Coarse pointer / mobile ignores hover and uses tap/click.
      fineHover = false;
      firePointer(trigger, 'pointerenter', 'touch');
      act(() => vi.advanceTimersByTime(300));
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      act(() => trigger.click());
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
    } finally {
      Object.defineProperty(window, 'matchMedia', { configurable: true, value: origMatchMedia });
      vi.useRealTimers();
    }
  });
});
