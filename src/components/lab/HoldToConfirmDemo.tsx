"use client";

import { Check, RotateCcw, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const HOLD_MS = 1150;

export function HoldToConfirmDemo({ compact = false }: { compact?: boolean }) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
  }, []);

  const cancel = useCallback(() => {
    stop();
    setProgress(0);
  }, [stop]);

  const start = useCallback(() => {
    if (confirmed) return;
    stop();
    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - (startRef.current ?? now);
      const next = Math.min(1, elapsed / HOLD_MS);
      setProgress(next);
      if (next >= 1) {
        stop();
        setConfirmed(true);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, [confirmed, stop]);

  useEffect(() => stop, [stop]);

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {confirmed ? (
        <div className="flex items-center gap-3">
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 py-2 text-sm font-medium text-accent"
          >
            <Check className="h-4 w-4" />
            Draft cleared
          </span>
          <button
            type="button"
            onClick={() => {
              setConfirmed(false);
              setProgress(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      ) : (
        <button
          type="button"
          onPointerDown={start}
          onPointerUp={cancel}
          onPointerLeave={cancel}
          onPointerCancel={cancel}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              start();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              cancel();
            }
          }}
          onBlur={cancel}
          aria-label="Press and hold for 1 second to clear draft"
          className={`relative inline-flex select-none items-center gap-2 overflow-hidden rounded-full border px-5 py-2.5 text-sm font-medium transition-transform ${
            holding
              ? "scale-[0.985] border-accent text-accent"
              : "border-border-strong bg-surface text-foreground hover:border-accent"
          }`}
        >
          <span
            aria-hidden="true"
            style={{ transform: `scaleX(${progress})` }}
            className="pointer-events-none absolute inset-0 origin-left bg-accent/15 transition-none"
          />
          <Trash2 className="relative z-10 h-4 w-4" />
          <span className="relative z-10">
            {holding ? "Keep holding…" : "Hold to clear draft"}
          </span>
        </button>
      )}

      {!compact && (
        <p className="font-mono text-[11px] text-faint">
          {confirmed
            ? "Action confirmed cleanly — zero blocking modal."
            : "Click & hold (or hold Space / Enter) for 1.1s"}
        </p>
      )}
    </div>
  );
}
