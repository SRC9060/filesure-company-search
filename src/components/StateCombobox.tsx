import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';

interface StateOption {
  value: string;
  label: string;
}

export interface StateComboboxProps {
  id?: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  allLabel?: string;
}

/**
 * Isolated, dependency-free searchable combobox following the same
 * { value, onChange } contract as a native <select>.
 *
 * Editing behaviour:
 * - Closed: displays committed `value` (or `allLabel` when none is selected).
 * - Opening with a selected state seeds `draft` with that state so Backspace,
 *   Delete, caret editing, and Ctrl+A + Delete work naturally without clearing
 *   the selection on open or resurrecting old text via a placeholder.
 * - Deleting the entire input clears the committed State filter immediately
 *   (`onChange('')`) and displays a neutral search placeholder + full list.
 * - Cancelling a non-empty uncommitted edit via Escape, Tab, or outside click
 *   restores the committed selection; an already-cleared filter stays cleared.
 */
export default function StateCombobox({
  id,
  label,
  options,
  value,
  onChange,
  allLabel = 'All states',
}: StateComboboxProps) {
  const generatedId = useId();
  const inputId = id ?? `state-combobox-${generatedId}`;
  const listboxId = `${inputId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const skipNextFocusOpenRef = useRef(false);

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [hasEdited, setHasEdited] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const trimmedQuery = draft.trim().toLowerCase();
  const isActivelySearching = hasEdited && trimmedQuery.length > 0;

  const filteredOptions = useMemo<StateOption[]>(() => {
    if (isActivelySearching) {
      return options
        .filter(opt => opt.toLowerCase().includes(trimmedQuery))
        .map(opt => ({ value: opt, label: opt }));
    }
    return [{ value: '', label: allLabel }, ...options.map(opt => ({ value: opt, label: opt }))];
  }, [allLabel, isActivelySearching, options, trimmedQuery]);

  // Keep activeIndex strictly valid whenever filteredOptions changes.
  useEffect(() => {
    if (!open) return;
    if (filteredOptions.length === 0) {
      setActiveIndex(-1);
      return;
    }
    if (isActivelySearching) {
      setActiveIndex(0);
    } else {
      const selectedIdx = filteredOptions.findIndex(opt => opt.value === value);
      setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    }
  }, [filteredOptions, isActivelySearching, open, value]);

  // Keep keyboard-highlighted option scrolled into view inside the listbox.
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView?.({ block: 'nearest' });
  }, [activeIndex, open]);

  // Close and discard uncommitted non-empty edits on outside click without stealing focus.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
        setDraft('');
        setHasEdited(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  function openList() {
    setOpen(true);
    setDraft(value);
    setHasEdited(false);
    const idx = options.indexOf(value);
    setActiveIndex(idx >= 0 ? idx + 1 : 0);
  }

  function closeAndRevert() {
    setOpen(false);
    setDraft('');
    setHasEdited(false);
    setActiveIndex(-1);
  }

  function commitOption(option: StateOption) {
    setOpen(false);
    setDraft('');
    setHasEdited(false);
    setActiveIndex(-1);
    if (option.value !== value) onChange(option.value);
  }

  function handleInputChange(next: string) {
    if (!open) setOpen(true);
    setHasEdited(true);
    setDraft(next);
    // Explicitly deleting the entire input clears the committed State filter immediately.
    if (next === '' && value !== '') {
      onChange('');
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        openList();
        return;
      }
      if (filteredOptions.length === 0) return;
      setActiveIndex(prev => (prev < 0 ? 0 : (prev + 1) % filteredOptions.length));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openList();
        return;
      }
      if (filteredOptions.length === 0) return;
      setActiveIndex(prev => (prev <= 0 ? filteredOptions.length - 1 : prev - 1));
      return;
    }

    if (event.key === 'Enter') {
      if (!open) return;
      event.preventDefault();
      const target = activeIndex >= 0 ? filteredOptions[activeIndex] : undefined;
      if (target) commitOption(target);
      return;
    }

    if (event.key === 'Escape') {
      if (open || hasEdited) {
        event.preventDefault();
        closeAndRevert();
      }
      return;
    }

    if (event.key === 'Tab') {
      // Discard uncommitted non-empty edits without blocking normal Tab navigation.
      if (open || hasEdited) closeAndRevert();
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    // Wait for focus transition inside the same combobox (e.g., clear button).
    const nextFocused = event.relatedTarget as Node | null;
    if (nextFocused && containerRef.current?.contains(nextFocused)) return;
    if (open || hasEdited) closeAndRevert();
  }

  function handleClear() {
    closeAndRevert();
    if (value) onChange('');
    skipNextFocusOpenRef.current = true;
    inputRef.current?.focus();
  }

  const committedLabel = value || allLabel;
  const activeOption = open && activeIndex >= 0 ? filteredOptions[activeIndex] : undefined;
  const activeOptionId = activeOption ? `${inputId}-opt-${activeIndex}` : undefined;
  const hasSelection = Boolean(value);

  return (
    <div
      ref={containerRef}
      className={hasSelection ? 'filter-field combobox-field combobox-selected' : 'filter-field combobox-field'}
      data-open={open ? 'true' : 'false'}
    >
      <label htmlFor={inputId} className="filter-label">
        {label}
      </label>
      <div className="combobox-control">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          value={open ? draft : committedLabel}
          placeholder={open && !draft ? 'Search state' : undefined}
          onChange={e => handleInputChange(e.target.value)}
          onFocus={() => {
            if (skipNextFocusOpenRef.current) {
              skipNextFocusOpenRef.current = false;
              return;
            }
            if (!open) openList();
          }}
          onClick={() => {
            if (!open) openList();
          }}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={hasSelection ? 'combobox-input selected' : 'combobox-input'}
        />
        {hasSelection ? (
          <button
            type="button"
            className="combobox-clear"
            aria-label={`Clear ${label.toLowerCase()} filter`}
            title={`Clear ${label.toLowerCase()} filter`}
            onMouseDown={e => e.preventDefault()}
            onClick={handleClear}
          >
            <X size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="button"
          className="combobox-toggle"
          tabIndex={-1}
          aria-hidden="true"
          onMouseDown={e => e.preventDefault()}
          onClick={() => {
            if (open) closeAndRevert();
            else {
              inputRef.current?.focus();
              openList();
            }
          }}
        >
          <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>

        {open && (
          <ul id={listboxId} role="listbox" aria-label={label} className="combobox-listbox">
            {filteredOptions.length === 0 ? (
              <li role="status" className="combobox-empty">
                No states found
              </li>
            ) : (
              filteredOptions.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={opt.value || '__all__'}
                    ref={el => {
                      optionRefs.current[idx] = el;
                    }}
                    id={`${inputId}-opt-${idx}`}
                    role="option"
                    aria-selected={isSelected}
                    className={[
                      'combobox-option',
                      isActive ? 'is-active' : '',
                      isSelected ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseDown={e => {
                      e.preventDefault();
                      commitOption(opt);
                    }}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check size={14} strokeWidth={2.25} aria-hidden="true" />}
                  </li>
                );
              })
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
