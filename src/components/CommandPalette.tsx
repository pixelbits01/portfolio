"use client";

import { ArrowUpRight, BookOpen, Compass, Layers, Search, Terminal, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { componentSpecs } from "@/data/components";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

interface PaletteItem {
  id: string;
  label: string;
  subtitle: string;
  group: "Pages" | "Projects" | "Components" | "Writing";
  href: string;
}

const staticPages: PaletteItem[] = [
  { id: "page-home", label: "Home", subtitle: "Portfolio overview", group: "Pages", href: "/" },
  { id: "page-projects", label: "Selected Work", subtitle: "Case studies & open source", group: "Pages", href: "/projects" },
  { id: "page-components", label: "Component Lab", subtitle: "Interactive UI primitives", group: "Pages", href: "/components" },
  { id: "page-writing", label: "Writing", subtitle: "Essays & engineering notes", group: "Pages", href: "/writing" },
  { id: "page-about", label: "About", subtitle: "Profile, stack & contact", group: "Pages", href: "/about" },
];

export const OPEN_PALETTE_EVENT = "syam:open-command-palette";

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      label: project.title,
      subtitle: `${project.category} · ${project.year}`,
      group: "Projects",
      href: `/projects/${project.slug}`,
    }));
    const compItems: PaletteItem[] = componentSpecs.map((spec) => ({
      id: `comp-${spec.id}`,
      label: spec.title,
      subtitle: `${spec.category} component`,
      group: "Components",
      href: `/components#${spec.id}`,
    }));
    const postItems: PaletteItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      label: post.title,
      subtitle: `${post.tag} · ${post.formattedDate}`,
      group: "Writing",
      href: `/writing/${post.slug}`,
    }));
    return [...staticPages, ...projectItems, ...compItems, ...postItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_PALETTE_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_PALETTE_EVENT, onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(frame);
    }
  }, [open]);

  const selectItem = (item: PaletteItem) => {
    setOpen(false);
    router.push(item.href);
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      selectItem(filtered[activeIndex]);
    }
  };

  const iconFor = (group: PaletteItem["group"]) => {
    switch (group) {
      case "Pages":
        return <Compass className="h-3.5 w-3.5 text-faint" />;
      case "Projects":
        return <Terminal className="h-3.5 w-3.5 text-faint" />;
      case "Components":
        return <Layers className="h-3.5 w-3.5 text-faint" />;
      case "Writing":
        return <BookOpen className="h-3.5 w-3.5 text-faint" />;
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
    >
      <button
        type="button"
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-foreground/25 backdrop-blur-[2px]"
      />

      <div className="animate-modal-in relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-faint" />
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to work, components, or articles..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close search"
            className="rounded-md p-1 text-faint hover:bg-subtle hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-[52vh] overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">
              No matching pages, projects, or articles for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isActive}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectItem(item)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive ? "bg-subtle text-foreground" : "text-muted hover:bg-subtle/60"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      {iconFor(item.group)}
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-foreground">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-faint">
                          {item.subtitle}
                        </span>
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-faint">
                      {item.group}
                      {isActive && <ArrowUpRight className="h-3.5 w-3.5 text-accent" />}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-border bg-subtle/40 px-4 py-2 font-mono text-[11px] text-faint">
          <span>↑↓ navigate · ↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
