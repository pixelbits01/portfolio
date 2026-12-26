import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { ReadingProgress } from "@/components/ReadingProgress";
import { getPostBySlug, posts, type ArticleBlock } from "@/data/posts";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [siteConfig.name],
      images: [post.image],
    },
  };
}

function renderBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "heading":
      return (
        <h2
          key={block.id}
          id={block.id}
          className="scroll-mt-24 pt-6 font-serif text-2xl tracking-tight text-foreground sm:text-[1.75rem]"
        >
          {block.text}
        </h2>
      );
    case "paragraph":
      return (
        <p key={index} className="text-[1.03rem] leading-[1.78] text-muted">
          {block.text}
        </p>
      );
    case "callout":
      return (
        <aside
          key={index}
          className="rounded-xl border border-border bg-subtle/65 px-5 py-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            {block.title}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">
            {block.text}
          </p>
        </aside>
      );
    case "list":
      return (
        <ul key={index} className="space-y-2.5 pl-1 text-[1rem] leading-relaxed text-muted">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <div key={index} className="py-2">
          <CodeBlock
            filename={block.filename}
            language={block.language}
            code={block.code}
          />
        </div>
      );
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const currentIndex = posts.findIndex((item) => item.slug === post.slug);
  const nextPost = posts[(currentIndex + 1) % posts.length];
  const headings = post.blocks.filter(
    (block): block is Extract<ArticleBlock, { type: "heading" }> =>
      block.type === "heading"
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: siteConfig.name,
    },
    url: `${siteConfig.url}/writing/${post.slug}`,
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-5xl px-5 pt-12 pb-12 sm:px-8 sm:pt-16">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all writing
        </Link>

        <header className="mt-8 max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-accent">{post.tag}</span>
            <span className="text-faint">·</span>
            <span className="text-faint">{post.formattedDate}</span>
            <span className="text-faint">·</span>
            <span className="text-faint">{post.readingTime}</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            {post.title}
          </h1>

          <p className="text-lg leading-relaxed text-muted">{post.excerpt}</p>

          {post.externalUrl && (
            <div className="pt-1">
              <a
                href={post.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {post.externalLabel ?? "Read original"}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </header>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-subtle">
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={1400}
            height={788}
            priority
            className="aspect-[16/8.6] w-full object-cover"
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_220px] lg:items-start">
          <div className="min-w-0 max-w-2xl space-y-6">
            {post.blocks.map((block, index) => renderBlock(block, index))}
          </div>

          {headings.length > 0 && (
            <aside
              aria-label="Table of contents"
              className="hidden lg:sticky lg:top-24 lg:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                On this page
              </p>
              <ul className="mt-3 space-y-2.5 border-l border-border pl-4 text-xs leading-snug text-muted">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      className="transition-colors hover:text-accent"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            Continue Reading
          </p>
          <Link
            href={`/writing/${nextPost.slug}`}
            className="group mt-2 flex items-center justify-between gap-4"
          >
            <span className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
              {nextPost.title}
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </div>
      </article>
    </>
  );
}
