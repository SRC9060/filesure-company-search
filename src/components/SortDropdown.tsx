import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpDown, Check, ChevronDown } from 'lucide-react';
import type { SearchResult } from '../search/searchCompanies';

export type SortMode = 'default' | 'capital-desc' | 'capital-asc' | 'date-desc' | 'date-asc';

export const SORT_OPTIONS: ReadonlyArray<{ value: SortMode; label: string }> = [
  { value: 'default', label: 'Default order' },
  { value: 'capital-desc', label: 'Capital: high to low' },
  { value: 'capital-asc', label: 'Capital: low to high' },
  { value: 'date-desc', label: 'Newest incorporated' },
  { value: 'date-asc', label: 'Oldest incorporated' },
];

/**
 * Pure, stable, non-mutating post-filter sort helper.
 * Preserves the exact original order on ties and when mode is 'default'.
 */
export function sortResults(results: SearchResult[], mode: SortMode): SearchResult[] {
  if (mode === 'default' || results.length <= 1) return results;
  return results
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      let cmp = 0;
      if (mode === 'capital-desc') {
        cmp = b.item.company.paid_up_capital_inr - a.item.company.paid_up_capital_inr;
      } else if (mode === 'capital-asc') {
        cmp = a.item.company.paid_up_capital_inr - b.item.company.paid_up_capital_inr;
      } else if (mode === 'date-desc') {
        cmp = b.item.company.incorporated.localeCompare(a.item.company.incorporated);
      } else if (mode === 'date-asc') {
        cmp = a.item.company.incorporated.localeCompare(b.item.company.incorporated);
      }
      return cmp || a.index - b.index;
    })
    .map(entry => entry.item);
}

export interface SortDropdownProps {
  id?: string;
  value: SortMode;
  onChange: (value: SortMode) => void;
}

export default function SortDropdown({ id, value, onChange }: SortDropdownProps) {
  const generatedId = useId();
  const buttonId = id ?? `sort-dropdown-${generatedId}`;
  const labelId = `${buttonId}-label`;
  const listboxId = `${buttonId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [alignLeft, setAlignLeft] = useState(false);

  // Close on outside click without stealing focus.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // Keep popup within viewport bounds on narrow mobile screens (e.g., 320px).
  useLayoutEffect(() => {
    if (!open) return;
    function updateAlign() {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const menuWidth = 216;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      // Align right by default unless doing so would clip the left edge.
      if (rect.right - menuWidth < 12 && rect.left + menuWidth <= vw - 12) {
        setAlignLeft(true);
      } else {
        setAlignLeft(false);
      }
    }
    updateAlign();
    window.addEventListener('resize', updateAlign);
    return () => window.removeEventListener('resize', updateAlign);
  }, [open]);

  function openMenu() {
    const selectedIdx = SORT_OPTIONS.findIndex(opt => opt.value === value);
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setOpen(true);
  }

  function commitOption(nextValue: SortMode) {
    setOpen(false);
    if (nextValue !== value) onChange(nextValue);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex(prev => (prev + 1) % SORT_OPTIONS.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(prev => (prev - 1 + SORT_OPTIONS.length) % SORT_OPTIONS.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(SORT_OPTIONS.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const target = SORT_OPTIONS[activeIndex];
      if (target) commitOption(target.value);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  }

  const activeOptionId = open && activeIndex >= 0 ? `${buttonId}-opt-${activeIndex}` : undefined;
  const selectedLabel = SORT_OPTIONS.find(opt => opt.value === value)?.label ?? 'Default order';
  const isCustom = value !== 'default';

  return (
    <div ref={containerRef} className="sort-control" data-open={open ? 'true' : 'false'}>
      <span id={labelId} className="sr-only">
        Sort results
      </span>
      <button
        ref={triggerRef}
        id={buttonId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={activeOptionId}
        aria-labelledby={`${labelId} ${buttonId}`}
        className={isCustom ? 'sort-trigger is-selected' : 'sort-trigger'}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
      >
        <ArrowUpDown className="sort-icon" size={14} strokeWidth={1.85} aria-hidden="true" />
        <span className="sort-trigger-text">{selectedLabel}</span>
        <ChevronDown className="select-caret" aria-hidden="true" size={14} strokeWidth={1.85} />
      </button>

      {open && (
        <ul
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className={alignLeft ? 'sort-listbox align-left' : 'sort-listbox'}
        >
          {SORT_OPTIONS.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isActive = idx === activeIndex;
            return (
              <li
                key={opt.value}
                id={`${buttonId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                data-sort={opt.value}
                className={[
                  'sort-option',
                  opt.value === 'default' ? 'is-default' : '',
                  isActive ? 'is-active' : '',
                  isSelected ? 'is-selected' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseDown={e => {
                  e.preventDefault();
                  commitOption(opt.value);
                }}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
