import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface StatusDropdownProps {
  id?: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  allLabel?: string;
}

/**
 * Lightweight, dependency-free accessible single-select dropdown for the 4
 * company statuses. Native <option> menus cannot render square semantic markers
 * consistently across browsers and operating systems, so this custom listbox
 * keeps the exact same semantic indicator tokens in both closed and open states.
 */
export default function StatusDropdown({
  id,
  label,
  options,
  value,
  onChange,
  allLabel = 'All statuses',
}: StatusDropdownProps) {
  const generatedId = useId();
  const buttonId = id ?? `status-dropdown-${generatedId}`;
  const labelId = `${buttonId}-label`;
  const listboxId = `${buttonId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const allOptions = useMemo(
    () => [{ value: '', label: allLabel }, ...options.map(opt => ({ value: opt, label: opt }))],
    [allLabel, options],
  );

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

  function openMenu() {
    const selectedIdx = allOptions.findIndex(opt => opt.value === value);
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setOpen(true);
  }

  function commitOption(nextValue: string) {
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
      setActiveIndex(prev => (prev + 1) % allOptions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex(prev => (prev - 1 + allOptions.length) % allOptions.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(allOptions.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const target = allOptions[activeIndex];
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
  const selectedLabel = value || allLabel;

  return (
    <div ref={containerRef} className="filter-field status-field" data-open={open ? 'true' : 'false'}>
      <label id={labelId} htmlFor={buttonId} className="filter-label">
        {label}
      </label>
      <div className="status-control" data-status={value || 'all'}>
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
          className={value ? 'status-select status-trigger selected' : 'status-select status-trigger'}
          data-status={value || 'all'}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
        >
          <span className="status-trigger-value">
            {value && <span className="status-control-sq" aria-hidden="true" />}
            <span className="status-trigger-text">{selectedLabel}</span>
          </span>
          <ChevronDown className="select-caret" aria-hidden="true" size={15} strokeWidth={1.75} />
        </button>

        {open && (
          <ul id={listboxId} role="listbox" aria-labelledby={labelId} className="status-listbox">
            {allOptions.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isActive = idx === activeIndex;
              return (
                <li
                  key={opt.value || '__all__'}
                  id={`${buttonId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  data-status={opt.value || 'all'}
                  className={[
                    'status-option',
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
                  <span className="status-option-label">
                    {opt.value && <span className="status-option-sq" aria-hidden="true" />}
                    <span>{opt.label}</span>
                  </span>
                  {isSelected && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
