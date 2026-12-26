import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LabShowcaseCard } from "@/components/lab/LabShowcaseCard";
import { componentCategories, getFilteredComponentSpecs } from "@/data/components";

export const metadata: Metadata = {
  title: "Component Lab",
  description:
    "Interactive playground of custom accessible UI components built with React 19, TypeScript, and Tailwind CSS v4.",
};

async function LabList({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "All" } = await searchParams;
  const filtered = getFilteredComponentSpecs(category);
  const filters = ["All", ...componentCategories];

  return (
    <>
      <nav
        aria-label="Filter components by category"
        className="mt-10 flex flex-wrap gap-2 border-b border-border pb-6"
      >
        {filters.map((item) => {
          const active = category === item || (!category && item === "All");
          const href =
            item === "All"
              ? "/components"
              : `/components?category=${encodeURIComponent(item)}`;
          return (
            <Link
              key={item}
              href={href}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-foreground text-background"
                  : "border border-border text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              {item}
            </Link>
          );
        })}
      </nav>

      <div className="mt-12 space-y-12">
        {filtered.map((spec) => (
          <LabShowcaseCard key={spec.id} spec={spec} />
        ))}
      </div>
    </>
  );
}

export default function ComponentsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Component Lab
        </p>
        <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
          Custom UI primitives, live
        </h1>
        <p className="text-base leading-relaxed text-muted">
          A living shelf of accessible micro-interactions and layout primitives.
          Switch any studio stage between live preview and copyable source code.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mt-12 space-y-8">
            <div className="h-56 animate-pulse rounded-xl bg-subtle" />
            <div className="h-56 animate-pulse rounded-xl bg-subtle" />
          </div>
        }
      >
        <LabList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
