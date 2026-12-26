import { ArrowUpRight, Search } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { articleTags, getFilteredPosts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical essays on React, Angular Signals, dependency graphs, SSR streaming, and calm UI craft by Syam Pradeep Reddy Alamuru.",
};

async function WritingResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tag?: string }>;
}) {
  const { q = "", tag = "All" } = await searchParams;
  const filtered = getFilteredPosts(q, tag);
  const filters = ["All", ...articleTags];
  const showFeaturedLead = !q.trim() && tag === "All" && filtered.length > 0;
  const lead = showFeaturedLead ? filtered[0] : null;
  const list = showFeaturedLead ? filtered.slice(1) : filtered;

  return (
    <>
      <div className="mt-10 flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-center md:justify-between">
        <nav
          aria-label="Filter articles by topic"
          className="flex flex-wrap gap-2"
        >
          {filters.map((item) => {
            const active = tag === item;
            const params = new URLSearchParams();
            if (item !== "All") params.set("tag", item);
            if (q.trim()) params.set("q", q.trim());
            const queryString = params.toString();
            const href = queryString ? `/writing?${queryString}` : "/writing";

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

        <form
          action="/writing"
          method="get"
          role="search"
          className="relative w-full md:max-w-xs"
        >
          {tag !== "All" && <input type="hidden" name="tag" value={tag} />}
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-faint"
          />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search essays (server-filtered)…"
            aria-label="Search essays"
            className="w-full rounded-full border border-border bg-surface py-1.5 pr-4 pl-9 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent focus:outline-none"
          />
        </form>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl text-foreground">No matching essays</p>
          <p className="mt-2 text-sm text-muted">
            No articles matched your current filter. Try clearing the search query.
          </p>
          <Link
            href="/writing"
            className="mt-5 inline-flex rounded-full border border-border-strong px-4 py-2 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
          >
            Reset filters
          </Link>
        </div>
      ) : (
        <>
          {lead && (
            <Link
              href={`/writing/${lead.slug}`}
              className="group mt-10 grid gap-8 border-b border-border pb-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
            >
              <div className="editorial-image-wrap aspect-[16/10] w-full rounded-xl border border-border">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  width={1200}
                  height={750}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-accent">Featured · {lead.tag}</span>
                  <span className="text-faint">{lead.formattedDate}</span>
                </div>
                <h2 className="font-serif text-3xl leading-[1.12] tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {lead.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  {lead.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                  Read essay ({lead.readingTime})
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          )}

          {list.length > 0 && (
            <ul className="divide-y divide-border border-b border-border">
              {list.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/writing/${post.slug}`}
                    className="group grid gap-3 py-8 md:grid-cols-[140px_1fr_auto] md:items-baseline md:gap-8"
                  >
                    <div className="flex items-center gap-3 font-mono text-xs text-faint md:flex-col md:items-start md:gap-1">
                      <span>{post.formattedDate}</span>
                      <span className="text-[11px] uppercase tracking-wider text-accent">
                        {post.tag}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent">
                        {post.title}
                      </h2>
                      <p className="max-w-2xl text-sm leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                      {post.externalUrl && (
                        <p className="font-mono text-[11px] text-faint">
                          Originally published on Medium
                        </p>
                      )}
                    </div>
                    <span className="flex items-center gap-1 font-mono text-xs text-faint transition-colors group-hover:text-foreground">
                      {post.readingTime}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}

export default function WritingPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tag?: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Writing
        </p>
        <h1 className="font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
          Essays, notes &amp; deep dives
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Notes on React &amp; Angular internals, reactivity graphs, SSR streaming,
          and building calm interfaces — including companion editions of essays
          published on Medium.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mt-12 space-y-6">
            <div className="h-44 animate-pulse rounded-xl bg-subtle" />
            <div className="h-24 animate-pulse rounded-xl bg-subtle" />
          </div>
        }
      >
        <WritingResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
