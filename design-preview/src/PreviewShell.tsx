import { useState } from 'react';
import { useCompanySearch, type ConceptId } from './useCompanySearch';
import EditorialConcept from './concepts/EditorialConcept';
import SwissConcept from './concepts/SwissConcept';
import BentoConcept from './concepts/BentoConcept';

const CONCEPTS: Array<{ id: ConceptId; label: string }> = [
  { id: '1', label: '1 · Editorial Registry' },
  { id: '2', label: '2 · Swiss Precision' },
  { id: '3', label: '3 · Structured Bento' },
];

const SCENARIOS = [
  { id: 'default', label: 'A · Default browse', q: '', state: '', status: '' },
  {
    id: 'manthan',
    label: 'B · Same-name (Manthan)',
    q: 'Manthan Logistics Private Limited',
    state: 'Telangana',
    status: 'Active',
  },
  { id: 'cin', label: 'C · Incorrect CIN', q: 'U63241UP2023PTC100001', state: '', status: '' },
  { id: 'former', label: 'D · Former name (Aarohan)', q: 'Aarohan Foods Pvt Ltd', state: '', status: '' },
  {
    id: 'long',
    label: 'Long name (Orchidale)',
    q: 'Orchidale Electricals (India) Private Limited',
    state: '',
    status: '',
  },
  { id: 'nomatch', label: 'No match (xyzabc123)', q: 'xyzabc123', state: '', status: '' },
  {
    id: 'conflict',
    label: 'Exact CIN filter conflict',
    q: 'U63241UP2023PTC100000',
    state: 'Karnataka',
    status: 'Active',
  },
  {
    id: 'incomplete',
    label: 'Incomplete CIN',
    q: 'U63241UP2023PTC10000',
    state: '',
    status: '',
  },
];

function getInitialConcept(): ConceptId {
  if (typeof window === 'undefined') return '1';
  const param = new URLSearchParams(window.location.search).get('concept');
  if (param === '2' || param === '3') return param;
  return '1';
}

function shouldShowPreviewBar(): boolean {
  if (typeof window === 'undefined') return true;
  return new URLSearchParams(window.location.search).get('previewBar') !== '0';
}

export default function PreviewShell() {
  const [concept, setConcept] = useState<ConceptId>(getInitialConcept);
  const showBar = shouldShowPreviewBar();
  const ctrl = useCompanySearch(concept);

  function handleScenario(id: string) {
    const found = SCENARIOS.find(s => s.id === id);
    if (found) ctrl.applyScenario(found.q, found.state, found.status);
  }

  return (
    <>
      {showBar && (
        <aside className="pv-switcher" aria-label="Design preview concept switcher">
          <div className="pv-switcher-inner">
            <div className="pv-switcher-left">
              <span className="pv-switcher-tag">PREVIEW</span>
              <div className="pv-tab-group" role="group" aria-label="Select concept">
                {CONCEPTS.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={concept === item.id}
                    onClick={() => setConcept(item.id)}
                    className="pv-tab"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <label className="pv-scenario-wrap">
              <span>Scenario</span>
              <select
                className="pv-scenario-select"
                defaultValue=""
                onChange={e => {
                  if (e.target.value) handleScenario(e.target.value);
                  e.target.value = '';
                }}
              >
                <option value="">Jump to…</option>
                {SCENARIOS.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </aside>
      )}

      {concept === '1' && <EditorialConcept ctrl={ctrl} />}
      {concept === '2' && <SwissConcept ctrl={ctrl} />}
      {concept === '3' && <BentoConcept ctrl={ctrl} />}
    </>
  );
}
