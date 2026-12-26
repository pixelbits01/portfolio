import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AccordionDemo } from "@/components/lab/AccordionDemo";
import { HoldToConfirmDemo } from "@/components/lab/HoldToConfirmDemo";
import { SegmentedControlDemo } from "@/components/lab/SegmentedControlDemo";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const latestPosts = posts.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      {/* Hero */}
      <section className="border-b border-border pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <div className="space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {siteConfig.role} · {siteConfig.location}
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,6vw,4.35rem)] leading-[1.06] font-normal tracking-[-0.025em] text-foreground">
              {siteConfig.name}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                id="hero-cta-work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent"
              >
                Explore selected work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/writing"
                id="hero-cta-writing"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
              >
                Read essays
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Primary Stack
              </p>
              <p className="mt-1 text-sm text-foreground">
                React · Angular Signals · Next.js · TypeScript
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Published On
              </p>
              <a
                href={siteConfig.socials.medium}
                target="_blank"
                rel="noreferrer"
                className="link-underline mt-1 text-sm text-foreground hover:text-accent"
              >
                medium.com/@syampradeep.ca
                <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
              </a>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Status
              </p>
              <p className="mt-1 text-sm text-muted">{siteConfig.availability}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="border-b border-border py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              01 / Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              Projects &amp; open source
            </h2>
          </div>
          <Link
            href="/projects"
            className="link-underline text-sm font-medium text-muted hover:text-foreground"
          >
            View all {projects.length} projects
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`group flex flex-col ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <div
                className={`editorial-image-wrap w-full rounded-xl border border-border ${
                  index === 0 ? "aspect-[16/8.2]" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1280}
                  height={720}
                  priority={index === 0}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <span className="shrink-0 font-mono text-xs text-faint">
                  {project.year}
                </span>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                {project.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wide text-faint">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.stack.slice(0, 3).join(", ")}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Component Lab Preview */}
      <section className="border-b border-border py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              02 / Component Lab
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              Custom interactive primitives
            </h2>
          </div>
          <Link
            href="/components"
            className="link-underline text-sm font-medium text-muted hover:text-foreground"
          >
            Open full lab
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6">
            <div className="flex min-h-[120px] items-center justify-center py-4">
              <SegmentedControlDemo compact />
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm font-medium text-foreground">
                Measured Segmented Control
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Roving keyboard focus with DOM-measured sliding indicator.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6">
            <div className="flex min-h-[120px] items-center justify-center py-4">
              <HoldToConfirmDemo compact />
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm font-medium text-foreground">
                Hold-to-Confirm Action
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Pointer &amp; keyboard press-and-hold destructive trigger.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 md:col-span-2">
            <div className="flex justify-center py-2">
              <AccordionDemo compact />
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  CSS Grid Disclosure Group
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Smooth intrinsic height animation with zero JS scrollHeight reads.
                </p>
              </div>
              <Link
                href="/components"
                className="link-underline text-xs font-medium text-accent"
              >
                Inspect source &amp; 2 more demos
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Writing */}
      <section className="py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              03 / Writing
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              Essays &amp; engineering notes
            </h2>
          </div>
          <Link
            href="/writing"
            className="link-underline text-sm font-medium text-muted hover:text-foreground"
          >
            All {posts.length} articles
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ul className="mt-10 divide-y divide-border border-y border-border">
          {latestPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/${post.slug}`}
                className="group grid gap-3 py-7 transition-colors md:grid-cols-[140px_1fr_auto] md:items-baseline md:gap-8"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-faint md:flex-col md:items-start md:gap-1">
                  <span>{post.formattedDate}</span>
                  <span className="text-[11px] uppercase tracking-wider text-accent">
                    {post.tag}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
                <span className="flex items-center gap-1 font-mono text-xs text-faint transition-colors group-hover:text-foreground md:justify-end">
                  {post.readingTime}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
