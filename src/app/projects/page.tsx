import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getFilteredProjects, projectCategories } from "@/data/projects";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Front-end projects, Angular open-source contributions, design systems, and data visualization patterns by Syam Pradeep Reddy Alamuru.",
};

async function ProjectsList({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "All" } = await searchParams;
  const filtered = getFilteredProjects(category);
  const filters = ["All", ...projectCategories];

  return (
    <>
      <nav
        aria-label="Filter projects by category"
        className="mt-10 flex flex-wrap gap-2 border-b border-border pb-6"
      >
        {filters.map((item) => {
          const active = category === item || (!category && item === "All");
          const href =
            item === "All"
              ? "/projects"
              : `/projects?category=${encodeURIComponent(item)}`;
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

      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col"
          >
            <div className="editorial-image-wrap aspect-[16/10] w-full rounded-xl border border-border">
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1200}
                height={750}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h2 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent">
                {project.title}
              </h2>
              <span className="shrink-0 font-mono text-xs text-faint">
                {project.year}
              </span>
            </div>

            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-faint">
                <span className="text-accent">{project.category}</span>
                <span>·</span>
                <span>
                  {project.isPublicSource ? "Public Source" : "Editable Showcase"}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors group-hover:text-accent">
                Case study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-2">
      {[0, 1].map((n) => (
        <div key={n} className="animate-pulse space-y-4">
          <div className="aspect-[16/10] w-full rounded-xl bg-subtle" />
          <div className="h-6 w-2/3 rounded bg-subtle" />
          <div className="h-4 w-full rounded bg-subtle" />
        </div>
      ))}
    </div>
  );
}

export default function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Selected Work
        </p>
        <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
          Projects, open source &amp; case studies
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Real public repositories from GitHub (
          <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">
            pixelbits01
          </code>
          ) and open-source debugging contributions spanning React 19, Angular,
          PrimeNG, and Highcharts.
        </p>
      </div>

      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
