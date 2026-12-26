import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — ${siteConfig.role} in ${siteConfig.location} specializing in React, Angular Signals, SSR, and accessible UI systems.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
      {/* Intro */}
      <section className="grid gap-12 border-b border-border pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            About
          </p>
          <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Careful front-end craft across React &amp; Angular
          </h1>
          <div className="space-y-4 text-base leading-relaxed text-muted">
            {siteConfig.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-subtle">
          <Image
            src="/images/studio-workspace.jpg"
            alt="Minimalist sunlit front-end developer desk with laptop, wireframe notebook, and espresso cup"
            width={1000}
            height={750}
            priority
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-border py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Capabilities
        </p>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {siteConfig.capabilities.map((group) => (
            <div key={group.group} className="space-y-3">
              <h2 className="font-serif text-xl text-foreground">{group.group}</h2>
              <ul className="space-y-2 border-t border-border pt-3 text-sm text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="border-b border-border py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Engineering Principles
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {siteConfig.principles.map((principle) => (
            <div
              key={principle.index}
              className="space-y-2 border-t border-border pt-5"
            >
              <span className="font-mono text-xs text-faint">
                {principle.index}
              </span>
              <h2 className="font-serif text-xl text-foreground">
                {principle.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education */}
      <section className="border-b border-border py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Experience &amp; Education
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground">
              Timeline
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-faint">
            LinkedIn profiles require sign-in, so employer &amp; degree rows are
            marked editable in{" "}
            <code className="rounded bg-subtle px-1 py-0.5 font-mono text-[11px] text-muted">
              src/data/site.ts
            </code>
            .
          </p>
        </div>

        <ul className="mt-8 divide-y divide-border border-y border-border">
          {siteConfig.experience.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="grid gap-3 py-6 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <div className="font-mono text-xs text-faint">
                <p>{item.period}</p>
                <p className="mt-0.5">{item.location}</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-medium text-foreground">
                    {item.role}
                  </h3>
                  {item.isPlaceholder && (
                    <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-faint">
                      Editable
                    </span>
                  )}
                </div>
                <p className="text-sm text-accent">{item.organization}</p>
                <p className="text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 space-y-4">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            Education
          </h3>
          {siteConfig.education.map((edu) => (
            <div
              key={edu.degree}
              className="grid gap-2 border-t border-border pt-4 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <span className="font-mono text-xs text-faint">{edu.period}</span>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {edu.degree}
                </p>
                <p className="text-sm text-muted">{edu.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="pt-16 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Get In Touch
        </p>
        <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
          Let&apos;s build something durable
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
          Always happy to talk front-end architecture, React &amp; Angular
          migrations, SSR performance, or component systems.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <CopyEmailButton email={siteConfig.email} />
          <a
            href={siteConfig.socials.medium}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-sm font-medium text-muted hover:text-foreground"
          >
            Medium
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-sm font-medium text-muted hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
