"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

const items = [
  {
    id: "grid-rows",
    question: "Why use grid-template-rows instead of max-height?",
    answer:
      "Hardcoding max-height distorts easing timing when content is shorter than the cap. Animating grid-template-rows between 0fr and 1fr tracks the exact intrinsic height smoothly with zero JavaScript measurement.",
  },
  {
    id: "ssr-first",
    question: "Does this play nicely with Server Components?",
    answer:
      "Yes — keep the disclosure data and prose rendered on the server, and ship only a minimal boolean open/closed client wrapper for interaction.",
  },
  {
    id: "reduced-motion",
    question: "What happens when reduced motion is enabled?",
    answer:
      "Our global CSS reduced-motion rule shortens transitions automatically so panels open and close instantaneously without jarring vertical movement.",
  },
];

export function AccordionDemo({ compact = false }: { compact?: boolean }) {
  const [openId, setOpenId] = useState<string | null>("grid-rows");
  const visible = compact ? items.slice(0, 2) : items;

  return (
    <div className="w-full max-w-lg divide-y divide-border border-y border-border">
      {visible.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              <span>{item.question}</span>
              <Plus
                className={`h-4 w-4 shrink-0 text-faint transition-transform duration-250 ${
                  isOpen ? "rotate-45 text-accent" : ""
                }`}
              />
            </button>
            <div className="accordion-panel" data-open={isOpen}>
              <div>
                <p className="pb-4 text-xs leading-relaxed text-muted">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
