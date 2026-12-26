import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all projects
      </Link>

      <header className="mt-8 space-y-5 border-b border-border pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          <span>{project.category}</span>
          <span className="text-faint">·</span>
          <span className="text-faint">{project.year}</span>
        </div>

        <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          {project.subtitle}
        </p>

        <div className="grid gap-6 pt-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              Role
            </p>
            <p className="mt-1 text-sm text-foreground">{project.role}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              Scope / Source
            </p>
            <p className="mt-1 text-sm text-foreground">{project.timeline}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              Links
            </p>
            <div className="mt-1 flex flex-wrap gap-3 text-sm">
              {project.links.live && (
                <Link
                  href={project.links.live}
                  className="link-underline text-accent"
                >
                  Live Lab
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-accent"
                >
                  GitHub Repo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.reference && (
                <a
                  href={project.links.reference}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-accent"
                >
                  Source Thread
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="mt-10 overflow-hidden rounded-xl border border-border bg-subtle">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1400}
          height={788}
          priority
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      {/* Metrics */}
      <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-border py-6">
        {project.metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
              {metric.label}
            </dt>
            <dd className="mt-1 font-serif text-xl text-foreground sm:text-2xl">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Case Study Prose */}
      <div className="mt-12 space-y-10">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">Overview</h2>
          <p className="text-base leading-relaxed text-muted">{project.overview}</p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">The Challenge</h2>
          <p className="text-base leading-relaxed text-muted">{project.challenge}</p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl text-foreground">
            Engineering Approach
          </h2>
          <ul className="space-y-3 text-base leading-relaxed text-muted">
            {project.approach.map((step) => (
              <li key={step} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">
            Implementation Excerpt
          </h2>
          <CodeBlock
            filename={project.snippet.filename}
            language={project.snippet.language}
            code={project.snippet.code}
          />
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-foreground">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-surface px-3.5 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Next project */}
      <div className="mt-16 border-t border-border pt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Next Project
        </p>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group mt-2 flex items-center justify-between gap-4"
        >
          <span className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
            {nextProject.title}
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent" />
        </Link>
      </div>
    </article>
  );
}
