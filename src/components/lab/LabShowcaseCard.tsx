"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import { AccordionDemo } from "@/components/lab/AccordionDemo";
import { CommandPaletteDemo } from "@/components/lab/CommandPaletteDemo";
import { HoldToConfirmDemo } from "@/components/lab/HoldToConfirmDemo";
import { SegmentedControlDemo } from "@/components/lab/SegmentedControlDemo";
import { ToastStackDemo } from "@/components/lab/ToastStackDemo";
import type { ComponentSpec } from "@/data/components";

function renderDemo(id: string) {
  switch (id) {
    case "segmented-control":
      return <SegmentedControlDemo />;
    case "hold-to-confirm":
      return <HoldToConfirmDemo />;
    case "command-palette":
      return <CommandPaletteDemo />;
    case "toast-stack":
      return <ToastStackDemo />;
    case "morphing-accordion":
      return <AccordionDemo />;
    default:
      return null;
  }
}

export function LabShowcaseCard({ spec }: { spec: ComponentSpec }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");

  return (
    <article
      id={spec.id}
      className="scroll-mt-24 border-b border-border pb-12 last:border-b-0"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            {spec.category}
          </p>
          <h2 className="font-serif text-2xl tracking-tight text-foreground sm:text-3xl">
            {spec.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted">{spec.description}</p>
        </div>

        <div
          role="tablist"
          aria-label={`${spec.title} view`}
          className="inline-flex shrink-0 self-start rounded-full border border-border bg-subtle p-0.5 sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preview"}
            onClick={() => setTab("preview")}
            className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
              tab === "preview"
                ? "bg-surface text-foreground shadow-xs"
                : "text-muted hover:text-foreground"
            }`}
          >
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "code"}
            onClick={() => setTab("code")}
            className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
              tab === "code"
                ? "bg-surface text-foreground shadow-xs"
                : "text-muted hover:text-foreground"
            }`}
          >
            Code
          </button>
        </div>
      </div>

      <div className="mt-6">
        {tab === "preview" ? (
          <div className="flex min-h-[190px] items-center justify-center rounded-xl border border-border bg-surface px-6 py-10">
            {renderDemo(spec.id)}
          </div>
        ) : (
          <CodeBlock
            filename={`${spec.id}.${spec.id === "morphing-accordion" ? "css" : "tsx"}`}
            language={spec.id === "morphing-accordion" ? "css" : "tsx"}
            code={spec.code}
          />
        )}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
        {spec.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
