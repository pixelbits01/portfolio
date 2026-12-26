"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const options = ["React", "Angular", "Next.js SSR"] as const;
type Option = (typeof options)[number];

const descriptions: Record<Option, string> = {
  React: "Explicit state updates via useState, useEffect, and ErrorBoundary subtrees.",
  Angular: "Fine-grained dependency graphs via signal(), computed(), and effect().",
  "Next.js SSR": "Server-first HTML streaming paired with focused client islands.",
};

export function SegmentedControlDemo({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<Option>("Angular");
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [thumb, setThumb] = useState<{ left: number; width: number; ready: boolean }>({
    left: 4,
    width: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const idx = options.indexOf(selected);
    const el = btnRefs.current[idx];
    if (el) {
      setThumb({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    }
  }, [selected]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const node = containerRef.current;
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (ro && node) {
      ro.observe(node);
      btnRefs.current.forEach((btn) => {
        if (btn) ro.observe(btn);
      });
    }

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
    };
  }, [measure]);

  const onKeyDown = (event: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % options.length;
    else if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + options.length) % options.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = options.length - 1;
    else return;

    event.preventDefault();
    setSelected(options[nextIdx]);
    btnRefs.current[nextIdx]?.focus();
  };

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <div
        ref={containerRef}
        role="tablist"
        aria-label="Framework mental model switcher"
        className="relative inline-flex max-w-full flex-wrap items-center rounded-full border border-border bg-subtle p-1"
      >
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${thumb.left}px)`,
            width: thumb.width,
            opacity: thumb.ready ? 1 : 0,
          }}
          className={`pointer-events-none absolute top-1 bottom-1 left-0 rounded-full border border-border/60 bg-surface shadow-sm ${
            thumb.ready
              ? "transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "transition-none"
          }`}
        />
        {options.map((opt, idx) => {
          const active = opt === selected;
          return (
            <button
              key={opt}
              ref={(node) => {
                btnRefs.current[idx] = node;
              }}
              type="button"
              role="tab"
              tabIndex={active ? 0 : -1}
              aria-selected={active}
              onClick={() => setSelected(opt)}
              onKeyDown={(event) => onKeyDown(event, idx)}
              className={`relative z-10 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                active ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {!compact && (
        <p className="max-w-md text-center text-xs leading-relaxed text-muted">
          <span className="font-mono text-accent">{selected}:</span>{" "}
          {descriptions[selected]}
        </p>
      )}
    </div>
  );
}
