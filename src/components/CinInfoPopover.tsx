import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Info, X } from 'lucide-react';

const CIN_EXAMPLE = 'U63241UP2023PTC100000';
const HOVER_OPEN_DELAY_MS = 170;
const HOVER_CLOSE_DELAY_MS = 150;

const CIN_SEGMENTS = [
  { code: 'U', label: 'Listing prefix' },
  { code: '63241', label: 'Industry code' },
  { code: 'UP', label: 'State code' },
  { code: '2023', label: 'Incorporation year' },
  { code: 'PTC', label: 'Company type' },
  { code: '100000', label: 'Registration number' },
] as const;

export interface CinInfoPopoverProps {
  /** Compact icon-only trigger inside the desktop table header, or quiet inline trigger on smaller screens. */
  variant: 'header' | 'inline';
  /** When results disappear or layout switches, close safely. */
  hasResults: boolean;
}

function canFineHover(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches);
}

export default function CinInfoPopover({ variant, hasResults }: CinInfoPopoverProps) {
  const popoverId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const suppressHoverRef = useRef(false);
  const pointerOnTriggerRef = useRef(false);
  const suppressFocusOpenRef = useRef(false);

  const [pinned, setPinned] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const open = pinned || hoverOpen || focusOpen;

  const [coords, setCoords] = useState<{ top: number; left: number; width: number; maxHeight: number }>({
    top: 0,
    left: 12,
    width: 340,
    maxHeight: 420,
  });

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeAll = useCallback(() => {
    clearTimers();
    setPinned(false);
    setHoverOpen(false);
    setFocusOpen(false);
  }, [clearTimers]);

  // Clean up pending hover timers on unmount.
  useEffect(() => () => clearTimers(), [clearTimers]);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const margin = 12;
    const width = Math.min(372, Math.max(220, vw - margin * 2));
    let left = rect.left;
    if (left + width > vw - margin) left = vw - margin - width;
    if (left < margin) left = margin;

    const spaceBelow = vh - rect.bottom - margin - 8;
    const spaceAbove = rect.top - margin - 8;
    const popHeight = popoverRef.current?.scrollHeight ?? 270;

    let top = rect.bottom + 8;
    let maxHeight = Math.max(180, spaceBelow);

    if (spaceBelow < popHeight && spaceAbove > spaceBelow) {
      maxHeight = Math.max(180, spaceAbove);
      const renderedH = Math.min(popHeight, maxHeight);
      top = Math.max(margin, rect.top - renderedH - 8);
    }

    setCoords({
      top: Math.round(top),
      left: Math.round(left),
      width: Math.round(width),
      maxHeight: Math.round(maxHeight),
    });
  }, []);

  // Close safely if results disappear.
  useEffect(() => {
    if (!hasResults && open) closeAll();
  }, [hasResults, open, closeAll]);

  // Close on breakpoint change between desktop table header and mobile summary row.
  useEffect(() => {
    if (!open || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 960px)');
    const onChange = () => closeAll();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [open, closeAll]);

  // Position cleanly outside overflow containers and clamp within viewport bounds.
  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    const onReposition = () => updatePosition();
    window.addEventListener('resize', onReposition);
    window.addEventListener('scroll', onReposition, true);
    return () => {
      window.removeEventListener('resize', onReposition);
      window.removeEventListener('scroll', onReposition, true);
    };
  }, [open, updatePosition]);

  // Dismiss via Escape (returning focus without reopening) or outside interaction.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        suppressHoverRef.current = pointerOnTriggerRef.current;
        suppressFocusOpenRef.current = true;
        closeAll();
        triggerRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        closeAll();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, closeAll]);

  function scheduleHoverOpen(event: React.PointerEvent) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    pointerOnTriggerRef.current = true;
    if (!canFineHover() || suppressHoverRef.current) return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (open || openTimerRef.current !== null) return;
    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      if (!suppressHoverRef.current) setHoverOpen(true);
    }, HOVER_OPEN_DELAY_MS);
  }

  function scheduleHoverClose(event: React.PointerEvent) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (!canFineHover()) return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setHoverOpen(false);
    }, HOVER_CLOSE_DELAY_MS);
  }

  function handleTriggerPointerLeave(event: React.PointerEvent) {
    if (!event.pointerType || event.pointerType === 'mouse') {
      pointerOnTriggerRef.current = false;
      // Allow hover to re-arm only once the pointer genuinely leaves and re-enters.
      const next = event.relatedTarget;
      if (!(next instanceof Node) || !popoverRef.current?.contains(next)) {
        suppressHoverRef.current = false;
      }
    }
    scheduleHoverClose(event);
  }

  function handlePopoverPointerLeave(event: React.PointerEvent) {
    if (!event.pointerType || event.pointerType === 'mouse') {
      const next = event.relatedTarget;
      if (!(next instanceof Node) || !triggerRef.current?.contains(next)) {
        suppressHoverRef.current = false;
      }
    }
    scheduleHoverClose(event);
  }

  function handleTriggerClick() {
    clearTimers();
    suppressHoverRef.current = false;
    if (pinned) {
      setPinned(false);
      setHoverOpen(false);
      setFocusOpen(false);
    } else {
      // Promote hover- or focus-opened popover to pinned instead of closing on first click.
      setPinned(true);
      setHoverOpen(false);
      setFocusOpen(false);
    }
  }

  function handleTriggerFocus(event: React.FocusEvent<HTMLButtonElement>) {
    if (suppressFocusOpenRef.current) return;
    let keyboardFocused = false;
    try {
      keyboardFocused = event.currentTarget.matches(':focus-visible');
    } catch {
      keyboardFocused = false;
    }
    if (keyboardFocused && !pinned) {
      setFocusOpen(true);
    }
  }

  function handleTriggerBlur(event: React.FocusEvent<HTMLButtonElement>) {
    suppressFocusOpenRef.current = false;
    const next = event.relatedTarget;
    if (next instanceof Node && popoverRef.current?.contains(next)) return;
    setFocusOpen(false);
  }

  return (
    <span className={variant === 'header' ? 'cin-info-wrap cin-info-header' : 'cin-info-wrap cin-info-inline'}>
      <button
        ref={triggerRef}
        type="button"
        className={variant === 'header' ? 'cin-info-trigger' : 'cin-info-trigger cin-info-trigger-inline'}
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        aria-label={variant === 'header' ? 'About CIN format' : undefined}
        title="What does a CIN mean?"
        onClick={handleTriggerClick}
        onPointerEnter={scheduleHoverOpen}
        onPointerLeave={handleTriggerPointerLeave}
        onFocus={handleTriggerFocus}
        onBlur={handleTriggerBlur}
      >
        <Info size={variant === 'header' ? 14 : 15} strokeWidth={1.85} aria-hidden="true" />
        {variant === 'inline' && <span>CIN format</span>}
      </button>

      {open && (
        <div
          ref={popoverRef}
          id={popoverId}
          role="region"
          aria-label="What does a CIN mean?"
          className="cin-popover"
          style={{
            top: `${coords.top}px`,
            left: `${coords.left}px`,
            width: `${coords.width}px`,
            maxHeight: `${coords.maxHeight}px`,
          }}
          onPointerEnter={event => {
            if (event.pointerType && event.pointerType !== 'mouse') return;
            if (closeTimerRef.current !== null) {
              window.clearTimeout(closeTimerRef.current);
              closeTimerRef.current = null;
            }
          }}
          onPointerLeave={handlePopoverPointerLeave}
        >
          <div className="cin-popover-head">
            <span className="cin-popover-title">What does a CIN mean?</span>
            <button
              type="button"
              className="cin-popover-close"
              aria-label="Close CIN format explanation"
              onClick={() => {
                suppressHoverRef.current = pointerOnTriggerRef.current;
                suppressFocusOpenRef.current = true;
                closeAll();
                triggerRef.current?.focus();
              }}
            >
              <X size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="cin-popover-full-wrap">
            <span className="cin-popover-example-label">Example identifier</span>
            <code className="cin-popover-full">{CIN_EXAMPLE}</code>
          </div>

          <dl className="cin-popover-grid">
            {CIN_SEGMENTS.map(seg => (
              <div key={seg.label} className="cin-seg">
                <dt className="cin-seg-code">{seg.code}</dt>
                <dd className="cin-seg-label">{seg.label}</dd>
              </div>
            ))}
          </dl>

          <p className="cin-popover-note">
            Example from the fictional dataset. This structure should not be treated as a complete
            validation rule for real-world company identifiers.
          </p>
        </div>
      )}
    </span>
  );
}
