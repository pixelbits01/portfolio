export type ArticleTag = "Angular" | "React" | "SSR" | "Architecture" | "UI Craft";

export type ArticleBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; filename: string; language: string; code: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  formattedDate: string;
  readingTime: string;
  tag: ArticleTag;
  featured: boolean;
  externalUrl?: string;
  externalLabel?: string;
  image: string;
  imageAlt: string;
  blocks: ArticleBlock[];
}

export const articleTags: ArticleTag[] = [
  "Angular",
  "React",
  "SSR",
  "Architecture",
  "UI Craft",
];

export const posts: Post[] = [
  {
    slug: "react-and-angular-more-alike-than-you-think",
    title: "I Work in Both React and Angular. They're More Alike Than You Think",
    excerpt:
      "Side-by-side comparison of modern state, effects, and error boundaries across React and Angular — and why the underlying mental models have converged.",
    date: "2026-06-03",
    formattedDate: "Jun 3, 2026",
    readingTime: "5 min read",
    tag: "React",
    featured: true,
    externalUrl:
      "https://medium.com/@syampradeep.ca/i-work-in-both-react-and-angular-theyre-more-alike-than-you-think-537217193745",
    externalLabel: "Read original on Medium",
    image: "/images/blog-featured-ssr.jpg",
    imageAlt:
      "Rhythmic sunlit concrete and frosted glass louvers representing parallel architecture across React and Angular",
    blocks: [
      {
        type: "paragraph",
        text: "If you have ever switched between React and Angular on a project, it can feel like learning two incompatible worlds. Yet once you strip away template syntax and decorator conventions, modern React and modern Angular solve the exact same UI problems with remarkably similar mental models.",
      },
      {
        type: "heading",
        id: "state-vs-signals",
        text: "1. React useState vs Angular Signals: Same Job, Different Syntax",
      },
      {
        type: "paragraph",
        text: "Both frameworks have converged on an explicit, intuitive contract: hold a reactive value, update it through a setter, and let the UI stay in sync automatically. For developers moving between teams, the 'update value → UI updates' mental model now transfers directly.",
      },
      {
        type: "code",
        filename: "counter-comparison.ts",
        language: "ts",
        code: `// React
const [count, setCount] = useState(0);
const increment = () => setCount((c) => c + 1);

// Angular Signals
const count = signal(0);
const increment = () => count.update((c) => c + 1);`,
      },
      {
        type: "heading",
        id: "effects-comparison",
        text: "2. React useEffect vs Angular effect(): Reacting to Change",
      },
      {
        type: "paragraph",
        text: "State is only half the story. Syncing with external systems — persisting a theme preference to localStorage, talking to browser APIs, or bridging third-party libraries — follows the same core rule in both frameworks: watch reactive dependencies and re-run when they change.",
      },
      {
        type: "callout",
        title: "One subtle ergonomic difference",
        text: "React asks you to declare dependencies explicitly in useEffect's dependency array — forget a value like theme and the effect goes stale. Angular's effect() tracks any Signal read inside its callback automatically, removing the manual array while expressing the same developer intent.",
      },
      {
        type: "code",
        filename: "theme-sync.ts",
        language: "ts",
        code: `// React — explicit dependency array
useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);

// Angular — automatic Signal tracking
effect(() => {
  localStorage.setItem('theme', this.theme());
});`,
      },
      {
        type: "heading",
        id: "error-boundaries",
        text: "3. React Error Boundaries vs Angular @boundary",
      },
      {
        type: "paragraph",
        text: "Even resilient UIs hit unexpected runtime failures. Rather than crashing an entire screen, both ecosystems encourage isolating failure to a subtree, rendering a clear fallback UI, and keeping the rest of the application interactive.",
      },
      {
        type: "list",
        items: [
          "Reactive State: useState in React ↔ signal() in Angular",
          "Side Effects: useEffect in React ↔ effect() in Angular",
          "Error Isolation: <ErrorBoundary> in React ↔ @boundary (developer preview) in Angular",
        ],
      },
      {
        type: "paragraph",
        text: "This page is a curated companion summary of the full article originally published on Medium (@syampradeep.ca). Use the link below to read the complete piece with additional commentary.",
      },
    ],
  },
  {
    slug: "stop-thinking-in-trees-angular-signals-graph",
    title: "Stop Thinking in Trees: Why Angular Signals Require Graph Thinking",
    excerpt:
      "Moving past syntax into the engine room: the Diamond Problem, Zone.js O(n) dirty checking, hybrid push/pull algorithms, and versioned memoization.",
    date: "2025-12-17",
    formattedDate: "Dec 17, 2025",
    readingTime: "7 min read",
    tag: "Angular",
    featured: true,
    externalUrl:
      "https://medium.com/@syampradeep.ca/stop-thinking-in-trees-why-angular-signals-require-graph-thinking-3098fea33b8b",
    externalLabel: "Read original on Medium",
    image: "/images/blog-typography-tokens.jpg",
    imageAlt:
      "Precision brushed metal blocks and cotton grid sheets representing dependency graphs and versioned memoization",
    blocks: [
      {
        type: "paragraph",
        text: "Angular Signals are often introduced simply as a cleaner alternative to RxJS BehaviorSubjects. In reality, they represent a fundamental shift in how change detection works — moving from top-down tree guessing to an explicit dependency graph.",
      },
      {
        type: "heading",
        id: "cost-of-uncertainty",
        text: "The Old World: The Cost of Uncertainty with Zone.js",
      },
      {
        type: "paragraph",
        text: "Traditionally, Zone.js acted like a broad alarm system: monkey-patching clicks, timeouts, and HTTP calls to tell Angular that something happened and it should inspect the component tree. Even heavily optimized, checking top-down scales with the size of the tree — O(n) — rather than what actually changed.",
      },
      {
        type: "heading",
        id: "hybrid-push-pull",
        text: "The Hybrid Push / Pull Algorithm",
      },
      {
        type: "paragraph",
        text: "To avoid redundant recalculations and solve the classic Diamond Problem (where two derived paths depend on the same root value), Angular Signals split reactivity into two disciplined phases:",
      },
      {
        type: "list",
        items: [
          "Phase 1 — Push (Notification): Updating a writable signal walks downstream dependents and marks flags as dirty without immediately executing expensive computed callbacks.",
          "Phase 2 — Pull (Lazy Evaluation): When a template or effect reads a computed signal, Angular checks dependency versions before re-running logic.",
        ],
      },
      {
        type: "code",
        filename: "diamond-graph.ts",
        language: "ts",
        code: `const price = signal(10);
const qty = signal(2);

// Derived nodes in the dependency graph
const subtotal = computed(() => price() * qty());
const tax = computed(() => subtotal() * 0.13);
const total = computed(() => subtotal() + tax());

// Push marks dirty; Pull computes once with consistent versions
price.set(20);
console.log(total());`,
      },
      {
        type: "callout",
        title: "Why monotonic version counters matter",
        text: "Every signal node tracks a version number. When a computed node is pulled, it compares each parent's current version against what it saw on its last execution. If nothing actually changed, the cached result is returned immediately at near-zero cost.",
      },
      {
        type: "heading",
        id: "performance-implications",
        text: "Three Concrete Performance Wins",
      },
      {
        type: "list",
        items: [
          "Glitch-free rendering: Values are pulled consistently so users never observe half-updated intermediate state.",
          "Extreme CPU efficiency: Lazy evaluation plus versioned memoization eliminates wasted work across deep chains.",
          "The path to zoneless Angular: Because data dependencies announce changes explicitly, runtime Zone.js overhead can fade away.",
        ],
      },
      {
        type: "paragraph",
        text: "Originally published on Medium (@syampradeep.ca). Follow the link below to read the full deep dive.",
      },
    ],
  },
  {
    slug: "streaming-ssr-without-the-hydration-tax",
    title: "Streaming SSR Without the Hydration Tax",
    excerpt:
      "Practical patterns for splitting Server Components, Suspense boundaries, and thin client islands inside Next.js 16 App Router.",
    date: "2026-10-12",
    formattedDate: "Oct 12, 2026",
    readingTime: "6 min read",
    tag: "SSR",
    featured: false,
    image: "/images/project-spatial-atlas.jpg",
    imageAlt:
      "Layered paper contours illuminated by daylight symbolizing progressive SSR streaming layers",
    blocks: [
      {
        type: "paragraph",
        text: "Server-side rendering shines when the browser receives meaningful, styled HTML immediately while keeping client-side JavaScript small. The easiest trap in modern App Router projects is marking a whole page 'use client' just because one search input or interactive widget lives inside it.",
      },
      {
        type: "heading",
        id: "component-level-boundaries",
        text: "Static and Dynamic as a Spectrum",
      },
      {
        type: "paragraph",
        text: "In Next.js 16 with Cache Components enabled, rendering boundaries move down from the route level to individual components. You can prerender your typography, navigation chrome, and article prose while streaming URL-driven filter results inside a focused <Suspense> boundary.",
      },
      {
        type: "code",
        filename: "writing/page.tsx",
        language: "tsx",
        code: `import { Suspense } from 'react';

export default function WritingPage({ searchParams }: {
  searchParams: Promise<{ q?: string; tag?: string }>;
}) {
  return (
    <main>
      <Header />
      <Suspense fallback={<ArticleListSkeleton />}>
        <FilteredArticles searchParams={searchParams} />
      </Suspense>
    </main>
  );
}`,
      },
      {
        type: "callout",
        title: "Keep client islands surgical",
        text: "Theme toggles, copy-to-clipboard buttons, command palettes, and interactive demos genuinely need browser state. Editorial copy, metadata, filtering links, and layout shells belong on the server.",
      },
    ],
  },
  {
    slug: "designing-accessible-motion-and-micro-interactions",
    title: "Designing Calm, Accessible Micro-Interactions",
    excerpt:
      "How CSS grid-rows transitions, measured sliding indicators, and prefers-reduced-motion create tactile UI polish without heavy JS bundles.",
    date: "2026-08-24",
    formattedDate: "Aug 24, 2026",
    readingTime: "4 min read",
    tag: "UI Craft",
    featured: false,
    image: "/images/blog-motion-craft.jpg",
    imageAlt:
      "Suspended brass pendulum weight with subtle motion blur over a warm cream plinth",
    blocks: [
      {
        type: "paragraph",
        text: "Good interface motion rarely calls attention to itself. Like a well-balanced pendulum, it communicates where a state change originated, confirms that an interaction registered, and gets out of the way.",
      },
      {
        type: "heading",
        id: "css-grid-accordions",
        text: "Smooth Disclosure Heights with Pure CSS Grid",
      },
      {
        type: "paragraph",
        text: "Animating height: auto used to require measuring scrollHeight in JavaScript on every toggle. Today, transitioning grid-template-rows between 0fr and 1fr gives buttery, interruptible height animation in six lines of CSS.",
      },
      {
        type: "code",
        filename: "accordion.css",
        language: "css",
        code: `.accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.accordion-panel[data-open="true"] {
  grid-template-rows: 1fr;
}`,
      },
      {
        type: "heading",
        id: "respect-reduced-motion",
        text: "Respecting Reduced Motion Preferences",
      },
      {
        type: "paragraph",
        text: "Always pair expressive transitions with a @media (prefers-reduced-motion: reduce) guard so users sensitive to motion still experience instant, unambiguous state changes with zero jarring travel.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getFilteredPosts(query?: string, tag?: string): Post[] {
  const normalizedQuery = (query ?? "").trim().toLowerCase();
  const normalizedTag = (tag ?? "").trim();

  return posts.filter((post) => {
    const matchesTag =
      !normalizedTag || normalizedTag === "All" || post.tag === normalizedTag;
    const matchesQuery =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.tag.toLowerCase().includes(normalizedQuery);
    return matchesTag && matchesQuery;
  });
}
