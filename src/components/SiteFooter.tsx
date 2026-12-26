import { ArrowUpRight, Rss } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="font-serif text-xl tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.role} based in {siteConfig.location}. Exploring React,
              Angular Signals, SSR architectures, and tactile UI craft.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              Index
            </p>
            <ul className="space-y-2 text-sm text-muted">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/feed.xml"
                  className="link-underline inline-flex items-center gap-1.5 hover:text-foreground"
                >
                  <Rss className="h-3.5 w-3.5 text-accent" />
                  RSS Feed
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              Elsewhere
            </p>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a
                  href={siteConfig.socials.medium}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline hover:text-foreground"
                >
                  Medium
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline hover:text-foreground"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.stackoverflow}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline hover:text-foreground"
                >
                  Stack Overflow
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline hover:text-foreground"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-mono text-[11px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {siteConfig.shortName}. Built with Next.js 16 SSR &amp; Tailwind CSS v4.</span>
          <span>Server-rendered · Accessible · Warm paper theme</span>
        </div>
      </div>
    </footer>
  );
}
