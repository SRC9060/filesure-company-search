import records from './companies.json';

export interface Company {
  company_number: string;
  name: string;
  old_name: string | null;
  state: string;
  incorporated: string;
  status: string;
  paid_up_capital_inr: number;
}

export const companies: Company[] = records;

export const alphabeticCompanies = [...companies].sort((a, b) =>
  a.name.localeCompare(b.name, 'en-IN') ||
  a.state.localeCompare(b.state, 'en-IN') ||
  a.incorporated.localeCompare(b.incorporated) ||
  a.company_number.localeCompare(b.company_number)
);
