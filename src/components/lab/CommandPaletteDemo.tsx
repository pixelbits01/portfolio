"use client";

import { Search } from "lucide-react";
import { OPEN_PALETTE_EVENT } from "@/components/CommandPalette";

export function CommandPaletteDemo() {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
        className="group inline-flex items-center gap-3 rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm text-muted shadow-xs transition-colors hover:border-accent hover:text-foreground"
      >
        <Search className="h-4 w-4 text-faint transition-colors group-hover:text-accent" />
        <span>Launch quick navigation…</span>
        <kbd className="rounded border border-border bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-faint">
          ⌘K
        </kbd>
      </button>
      <p className="font-mono text-[11px] text-faint">
        Opens the live site-wide palette powered by Next.js router
      </p>
    </div>
  );
}
