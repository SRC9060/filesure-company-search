import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';

const columns = ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr'];
const rows = parse(readFileSync(new URL('../companies.csv', import.meta.url)), { bom: true });
const [header, ...records] = rows;

if (JSON.stringify(header) !== JSON.stringify(columns)) {
  throw new Error(`Expected CSV columns: ${columns.join(', ')}`);
}
if (records.length !== 600) {
  throw new Error(`Expected 600 company records, found ${records.length}`);
}

const identifiers = new Set();
const companies = records.map((row, index) => {
  const [company_number, name, old_name, state, incorporated, status, capital] = row;
  const fail = (message) => { throw new Error(`CSV row ${index + 2}: ${message}`); };

  for (const [columnIndex, column] of columns.entries()) {
    if (column !== 'old_name' && !row[columnIndex]?.trim()) fail(`Missing ${column}`);
  }
  if (identifiers.has(company_number)) fail(`Duplicate company number ${company_number}`);
  identifiers.add(company_number);

  const paid_up_capital_inr = Number(capital);
  if (!/^\d+$/.test(capital) || !Number.isSafeInteger(paid_up_capital_inr)) fail('Invalid paid-up capital');

  const date = new Date(incorporated);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(incorporated) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== incorporated) {
    fail('Invalid incorporation date');
  }

  return { company_number, name, old_name: old_name.trim() ? old_name : null, state, incorporated, status, paid_up_capital_inr };
});

const output = new URL('../src/data/', import.meta.url);
mkdirSync(output, { recursive: true });
writeFileSync(new URL('companies.json', output), JSON.stringify(companies, null, 2) + '\n');
console.log(`Validated and generated ${companies.length} companies (${identifiers.size} unique CINs).`);
