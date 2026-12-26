export type ProjectCategory =
  | "React"
  | "Angular"
  | "Open Source"
  | "Data Visualization";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  timeline: string;
  category: ProjectCategory;
  featured: boolean;
  isPublicSource: boolean;
  image: string;
  imageAlt: string;
  summary: string;
  stack: string[];
  links: {
    live?: string;
    repo?: string;
    reference?: string;
  };
  metrics: ProjectMetric[];
  overview: string;
  challenge: string;
  approach: string[];
  snippet: {
    filename: string;
    language: string;
    code: string;
  };
}

export const projectCategories: ProjectCategory[] = [
  "React",
  "Angular",
  "Open Source",
  "Data Visualization",
];

export const projects: Project[] = [
  {
    slug: "react-apps-workspace",
    title: "React 19 Starter & App Workspace",
    subtitle: "Nested React Router v7 layouts, typed API layer & modular store",
    year: "2025–2026",
    role: "Creator & Maintainer",
    timeline: "pixelbits01/react-apps",
    category: "React",
    featured: true,
    isPublicSource: true,
    image: "/images/project-design-system.jpg",
    imageAlt:
      "Minimalist matte tablet on an alabaster desk showing clean UI foundations with terracotta and charcoal swatches",
    summary:
      "A modern React 19 + TypeScript + Vite workspace showcasing React Router v7 nested routes, shared Layout chrome, typed Axios configuration, and modular state directories.",
    stack: ["React 19", "TypeScript", "Vite", "React Router v7", "ESLint"],
    links: {
      repo: "https://github.com/pixelbits01/react-apps",
    },
    metrics: [
      { label: "React", value: "v19.1" },
      { label: "Routing", value: "Router v7" },
      { label: "Bundler", value: "Vite 6" },
    ],
    overview:
      "Built as a focused playground for modern React 19 patterns, react-apps organizes routing, layout wrappers, API configuration, and state helpers into predictable, easy-to-navigate modules without heavyweight boilerplate.",
    challenge:
      "Keeping the project structure clean and strongly typed while iterating rapidly across nested routes, shared layouts, fallback 404 boundaries, and HTTP interceptor setup.",
    approach: [
      "Defined routes declaratively using createBrowserRouter with a persistent Layout shell, index redirect, and wildcard NotFound boundary.",
      "Centralized HTTP client defaults inside dedicated axiosConfig.ts and api/ modules to decouple UI views from transport concerns.",
      "Configured strict TypeScript project references (tsconfig.app.json + tsconfig.node.json) alongside React Hooks ESLint rules.",
    ],
    snippet: {
      filename: "src/router.tsx",
      language: "tsx",
      code: `import { createBrowserRouter, Navigate } from "react-router-dom";
import { Home, About, Layout, NotFound } from "./components";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: "home", element: <Home /> },
      { path: "about", element: <About /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);`,
    },
  },
  {
    slug: "primeng-overlay-scroll-fix",
    title: "PrimeNG Dynamic Dialog Overlay Fix",
    subtitle: "Root-cause debugging inside dropdown.ts and overlay.ts internals",
    year: "2024",
    role: "Open-Source Contributor",
    timeline: "primefaces/primeng#12874",
    category: "Open Source",
    featured: true,
    isPublicSource: true,
    image: "/images/project-spatial-atlas.jpg",
    imageAlt:
      "Layered warm off-white architectural contour sheets with terracotta markings symbolizing UI overlay stacking planes",
    summary:
      "Diagnosed and resolved a tricky PrimeNG 15 bug where p-dropdown and p-overlayPanel elements detached or hid when scrolling inside Dynamic Dialogs.",
    stack: ["Angular 15", "PrimeNG", "TypeScript", "RxJS", "DOM Overlay APIs"],
    links: {
      reference: "https://github.com/primefaces/primeng/issues/12874",
    },
    metrics: [
      { label: "Issue Thread", value: "#12874" },
      { label: "Angular / PrimeNG", value: "v15" },
      { label: "Fix Surface", value: "overlayOptions" },
    ],
    overview:
      "Enterprise Angular applications frequently nest select dropdowns inside scrollable Dynamic Dialogs. In PrimeNG 15, scrolling the dialog container caused open overlay panels to close unexpectedly or visually separate from their trigger.",
    challenge:
      "Standard CSS z-index and overflow overrides failed because PrimeNG manages scroll listeners and overlay attachment programmatically inside its TypeScript overlay engine.",
    approach: [
      "Reproduced the scroll-hide behavior against Angular 15.1 and PrimeNG 15.2 inside a Dynamic Dialog container.",
      "Inspected PrimeNG's internal dropdown.ts and overlay.ts source files to trace how scroll listeners and appendTo strategies interacted with modal scrolling.",
      "Documented a clean configuration solution using [overlayOptions] on p-dropdown and shared the verified workaround on GitHub issue #12874 for other developers hitting the bug.",
    ],
    snippet: {
      filename: "dialog-select.component.ts",
      language: "ts",
      code: `import { OverlayOptions } from 'primeng/api';

readonly overlayOptions: OverlayOptions = {
  autoZIndex: true,
  baseZIndex: 1100,
  listener: (event, options) => {
    // Keep overlay anchored without closing on inner dialog scroll
    if (options?.type === 'scroll' && options.valid) {
      return false;
    }
    return options?.valid ?? true;
  },
};`,
    },
  },
  {
    slug: "angular-slider-puzzle",
    title: "SliderPuzzle Game",
    subtitle: "Interactive Angular application maintained across CLI v1 to v9",
    year: "2017–2023",
    role: "Creator & Maintainer",
    timeline: "pixelbits01/SliderPuzzle",
    category: "Angular",
    featured: true,
    isPublicSource: true,
    image: "/images/project-audio-studio.jpg",
    imageAlt:
      "Minimalist sunlit aluminum monitor displaying a crisp monochrome interface with a subtle burnt sienna accent line",
    summary:
      "A classic sliding-tile puzzle built with Angular and TypeScript, including Karma unit tests, Protractor e2e specs, and multi-version Angular CLI migrations.",
    stack: ["Angular", "TypeScript", "Angular CLI", "Karma", "Protractor"],
    links: {
      repo: "https://github.com/pixelbits01/SliderPuzzle",
    },
    metrics: [
      { label: "Major Upgrades", value: "v2 → v9" },
      { label: "Test Harness", value: "Karma + E2E" },
      { label: "Repository", value: "Public" },
    ],
    overview:
      "Originally scaffolded with Angular CLI 1.0 RC1, SliderPuzzle started as a focused exercise in grid state logic, tile swap mechanics, and clean component boundaries — and later served as a real-world sandbox for upgrading Angular apps through major versions 8 and 9.",
    challenge:
      "Upgrading an early Angular 2 codebase through multiple breaking compiler, TypeScript, and configuration transitions (angular-cli.json to angular.json, RxJS changes, browserslist) while keeping gameplay intact.",
    approach: [
      "Encapsulated board generation, valid neighbor adjacency checks, and completion detection inside deterministic TypeScript logic.",
      "Migrated build tooling and config incrementally through Angular 8 and Angular 9, resolving upgrade errors along the way.",
      "Maintained separated unit test (Karma) and end-to-end test (Protractor) runners directly inside the CLI workflow.",
    ],
    snippet: {
      filename: "puzzle-state.ts",
      language: "ts",
      code: `export function canMoveTile(
  tileIndex: number,
  emptyIndex: number,
  size: number
): boolean {
  const tileRow = Math.floor(tileIndex / size);
  const tileCol = tileIndex % size;
  const emptyRow = Math.floor(emptyIndex / size);
  const emptyCol = emptyIndex % size;

  return Math.abs(tileRow - emptyRow) + Math.abs(tileCol - emptyCol) === 1;
}`,
    },
  },
  {
    slug: "angular-data-table",
    title: "Dynamic Angular Data Table",
    subtitle: "Runtime rows & columns built with Angular Material v10 & CDK DataSource",
    year: "2020",
    role: "Creator & Maintainer",
    timeline: "pixelbits01/angular-data-table",
    category: "Angular",
    featured: false,
    isPublicSource: true,
    image: "/images/blog-typography-tokens.jpg",
    imageAlt:
      "Precision brushed metal blocks and cotton grid sheets representing structured rows and columns",
    summary:
      "An Angular 10 + Material CDK dynamic table component supporting runtime addition of rows and columns through a custom RxJS BehaviorSubject DataSource.",
    stack: ["Angular 10", "Angular CDK", "Angular Material", "RxJS", "TypeScript"],
    links: {
      repo: "https://github.com/pixelbits01/angular-data-table",
    },
    metrics: [
      { label: "Framework", value: "Angular 10" },
      { label: "Data Layer", value: "CDK DataSource" },
      { label: "Mutations", value: "Dynamic Grid" },
    ],
    overview:
      "Standard data-table examples assume a fixed column schema. This experiment explores extending Angular CDK's DataSource contract so both rows and column definitions can be added dynamically at runtime.",
    challenge:
      "Keeping displayedColumns, row object keys, and horizontal scroll container positioning synchronized whenever users append a new column or row.",
    approach: [
      "Extended @angular/cdk/collections DataSource backed by an RxJS BehaviorSubject stream.",
      "Updated both displayedColumns and existing row records simultaneously when inserting new columns.",
      "Held a ViewChild reference to the scrollable table container for controlled scroll behavior on growth.",
    ],
    snippet: {
      filename: "dynamic-data-table.ts",
      language: "ts",
      code: `addColumn() {
  this.displayedColumns.push(this.columnName);
  ELEMENT_DATA.forEach((d) => {
    d[this.columnName] = '';
  });
  this.dataSource = new ExampleDataSource();
}`,
    },
  },
  {
    slug: "highcharts-angular-e2e",
    title: "Highcharts Angular E2E Suite",
    subtitle: "SVG tooltip synchronization & Page Object patterns for chart testing",
    year: "2019–2023",
    role: "Creator & Maintainer",
    timeline: "pixelbits01/highcharts-angular-e2e",
    category: "Data Visualization",
    featured: false,
    isPublicSource: true,
    image: "/images/blog-featured-ssr.jpg",
    imageAlt:
      "Rhythmic architectural glass and concrete planes symbolizing structured SVG chart layers",
    summary:
      "An Angular Material + Highcharts integration demonstrating how to structure Page Objects (chart.po.ts) and reliable Protractor E2E assertions against SVG chart tooltips.",
    stack: ["Angular", "Highcharts", "highcharts-angular", "Protractor", "TypeScript"],
    links: {
      repo: "https://github.com/pixelbits01/highcharts-angular-e2e",
      reference:
        "https://stackoverflow.com/questions/58061169/how-to-write-e2e-test-cases-for-highcharts-angular",
    },
    metrics: [
      { label: "Charting", value: "Highcharts 6" },
      { label: "E2E Pattern", value: "Page Object" },
      { label: "Render Layer", value: "SVG DOM" },
    ],
    overview:
      "Data-heavy dashboards rely on interactive charting libraries like Highcharts. This public reproduction pairs Angular Material with highcharts-angular and a dedicated E2E test harness to verify plotted series and dynamic hover tooltips.",
    challenge:
      "Chart tooltips render asynchronously inside nested SVG <text> and <tspan> nodes after hover interactions, causing flaky queries without explicit presence conditions.",
    approach: [
      "Encapsulated SVG tooltip and series selectors inside chart.po.ts so chart.e2e-spec.ts stays readable.",
      "Used explicit visibility/presence waits targeting .highcharts-tooltip-box > text > tspan instead of brittle hard-coded delays.",
      "Documented the reproducible StackBlitz/GitHub harness directly in a Stack Overflow discussion.",
    ],
    snippet: {
      filename: "e2e/chart.po.ts",
      language: "ts",
      code: `export async function readTooltipText(
  waitForVisible: (selector: string) => Promise<string>
): Promise<string> {
  // Query the rendered SVG text span inside Highcharts' active tooltip box
  return waitForVisible('.highcharts-tooltip-box > text > tspan');
}`,
    },
  },
  {
    slug: "angular-arrow-scroll",
    title: "Angular Arrow Scroller Component",
    subtitle: "Reusable directional scroll control for overflowing content strips",
    year: "2020–2023",
    role: "Creator & Maintainer",
    timeline: "pixelbits01/angular-arrow-scroll",
    category: "Angular",
    featured: false,
    isPublicSource: true,
    image: "/images/blog-motion-craft.jpg",
    imageAlt:
      "Suspended brass pendulum weight showing smooth horizontal directional motion",
    summary:
      "A lightweight, standalone-feeling Angular UI component providing crisp arrow controls to navigate overflowing horizontal lists and navigation bars.",
    stack: ["Angular", "TypeScript", "CSS", "DOM Scroll APIs"],
    links: {
      repo: "https://github.com/pixelbits01/angular-arrow-scroll",
    },
    metrics: [
      { label: "Component", value: "ArrowScroller" },
      { label: "Language", value: "TypeScript" },
      { label: "Repository", value: "Public" },
    ],
    overview:
      "Horizontal tab bars, filter strips, and card rails often overflow on compact viewports without clear visual scroll affordances. ArrowScroller packages clean left/right arrow controls into a focused Angular component.",
    challenge:
      "Keeping the scrolling API simple for consumers while wrapping arbitrary projected template content cleanly with predictable arrow behavior.",
    approach: [
      "Encapsulated markup, styles, and scroll offset logic inside app/arrow-scroller/arrow-scroller.component.ts.",
      "Kept zero extra UI framework dependencies so it drops smoothly into any Angular template.",
      "Maintained as a concise public reference repository on GitHub.",
    ],
    snippet: {
      filename: "arrow-scroller.structure",
      language: "txt",
      code: `app/
├── app.component.{ts,html,css}
├── app.module.ts
└── arrow-scroller/
    ├── arrow-scroller.component.ts
    ├── arrow-scroller.component.html
    └── arrow-scroller.component.css`,
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFilteredProjects(category?: string): Project[] {
  if (!category || category === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}
