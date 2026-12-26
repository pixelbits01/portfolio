"use client";

import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type ToastTone = "success" | "info" | "warning";

interface ToastItem {
  id: number;
  title: string;
  description: string;
  tone: ToastTone;
}

const presets: Record<ToastTone, Omit<ToastItem, "id">> = {
  success: {
    title: "Changes published",
    description: "Cache revalidated and SSR route is live.",
    tone: "success",
  },
  info: {
    title: "Draft saved locally",
    description: "Synced via effect() / useEffect storage listener.",
    tone: "info",
  },
  warning: {
    title: "Rate limit approaching",
    description: "Consider caching this query with use cache.",
    tone: "warning",
  },
};

export function ToastStackDemo() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timersRef = useRef<number[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const trigger = (tone: ToastTone) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev.slice(-2), { id, ...presets[tone] }]);
    const timer = window.setTimeout(() => dismiss(id), 4200);
    timersRef.current.push(timer);
  };

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const iconFor = (tone: ToastTone) => {
    if (tone === "success")
      return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />;
    if (tone === "warning")
      return <AlertTriangle className="h-4 w-4 shrink-0 text-accent" />;
    return <Info className="h-4 w-4 shrink-0 text-foreground" />;
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {(["success", "info", "warning"] as ToastTone[]).map((tone) => (
          <button
            key={tone}
            type="button"
            onClick={() => trigger(tone)}
            className="rounded-full border border-border-strong bg-surface px-4 py-1.5 text-xs font-medium capitalize text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Trigger {tone}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        aria-atomic="false"
        className="flex min-h-[76px] w-full max-w-sm flex-col gap-2"
      >
        {toasts.length === 0 ? (
          <p className="py-5 text-center font-mono text-[11px] text-faint">
            Click a button above to preview stacked notifications
          </p>
        ) : (
          toasts.map((toast) => (
            <div
              key={toast.id}
              className="animate-toast-enter relative overflow-hidden rounded-lg border border-border-strong bg-surface px-3.5 py-2.5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5">{iconFor(toast.tone)}</div>
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      {toast.title}
                    </p>
                    <p className="text-[11px] text-muted">{toast.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(toast.id)}
                  aria-label="Dismiss notification"
                  className="rounded p-0.5 text-faint hover:bg-subtle hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div
                aria-hidden="true"
                style={{ animationDuration: "4200ms" }}
                className="animate-shrink-bar absolute right-0 bottom-0 left-0 h-[2px] bg-accent/60"
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
