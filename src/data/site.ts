export const siteConfig = {
  name: "Syam Pradeep Reddy Alamuru",
  shortName: "Syam Alamuru",
  monogram: "SA",
  role: "Front-End Engineer",
  tagline:
    "Building resilient, server-rendered interfaces across React and Angular — with a focus on fine-grained reactivity, accessible UI systems, and predictable performance.",
  location: "Canada",
  availability: "Open to senior front-end conversations & collaborations",
  email: "syampradeep.ca@gmail.com",
  url: "https://syamalamuru.is-a.dev",
  socials: {
    medium: "https://medium.com/@syampradeep.ca",
    github: "https://github.com/pixelbits01",
    linkedin: "https://www.linkedin.com/",
    stackoverflow:
      "https://stackoverflow.com/questions/58061169/how-to-write-e2e-test-cases-for-highcharts-angular",
  },
  nav: [
    { label: "Work", href: "/projects" },
    { label: "Components", href: "/components" },
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
  ],
  bio: [
    "I'm Syam Pradeep Reddy Alamuru, a Front-End Developer based in Canada who enjoys working at the intersection of UI architecture, modern framework internals, and craft-driven component design.",
    "Day to day, I work across both React and Angular ecosystems — turning complex stateful workflows, data visualizations, and enterprise component libraries into fast, approachable web applications.",
    "Outside of product work, I write technical deep dives on Medium exploring how reactivity models converge across frameworks (from Angular Signals' dependency graphs to React state, effects, and SSR streaming) and debug tricky UI edge cases in open-source libraries.",
  ],
  principles: [
    {
      index: "01",
      title: "Mental models over syntax",
      description:
        "Frameworks evolve quickly, but reactivity graphs, unidirectional state flow, error isolation, and browser rendering pipelines stay remarkably consistent.",
    },
    {
      index: "02",
      title: "Ship HTML first, hydrate deliberately",
      description:
        "Server-side rendering and streaming let content arrive fast and index cleanly while reserving client JavaScript for genuinely interactive controls.",
    },
    {
      index: "03",
      title: "Read the library source when stuck",
      description:
        "Understanding how overlays, focus traps, and change detection actually behave under the hood beats stacking brittle CSS workarounds.",
    },
    {
      index: "04",
      title: "Accessibility is architecture",
      description:
        "Keyboard navigation, reduced-motion respect, semantic landmarks, and clear focus states are designed in from the first draft of every component.",
    },
  ],
  capabilities: [
    {
      group: "Frameworks & SSR",
      items: ["React 19", "Next.js (App Router)", "Angular (Signals & RxJS)", "TypeScript", "HTML5 / Semantic Web"],
    },
    {
      group: "UI Systems & Styling",
      items: ["Tailwind CSS v4", "Design Tokens", "PrimeNG", "Accessible Primitives", "Responsive Layouts"],
    },
    {
      group: "Data, Viz & Quality",
      items: ["Highcharts / highcharts-angular", "State Graphs & Memoization", "Karma / Unit Testing", "E2E Testing", "Web Performance"],
    },
  ],
  /**
   * Placeholder timeline rows — LinkedIn requires authentication so exact employers,
   * dates, and education could not be imported automatically. Update these entries in
   * `src/data/site.ts` with your LinkedIn history.
   */
  experience: [
    {
      period: "Current",
      role: "Front-End Developer (update from LinkedIn)",
      organization: "Add current company name",
      location: "Canada",
      summary:
        "Building production React & Angular web applications, scalable UI component architectures, and accessible customer-facing workflows.",
      isPlaceholder: true,
    },
    {
      period: "Previous",
      role: "Senior UI / Angular Engineer (update from LinkedIn)",
      organization: "Add previous company name",
      location: "Canada / India",
      summary:
        "Worked on enterprise dashboards, PrimeNG overlay & form systems, Highcharts visualizations, and automated unit/end-to-end testing.",
      isPlaceholder: true,
    },
    {
      period: "Writing & OSS",
      role: "Technical Writer & Open-Source Contributor",
      organization: "Medium (@syampradeep.ca) & GitHub",
      location: "Remote",
      summary:
        "Publishing engineering articles on Angular Signals, React parity, and modern reactivity, plus debugging and documenting fixes in PrimeNG.",
      isPlaceholder: false,
    },
  ],
  education: [
    {
      period: "Update Year",
      degree: "Add degree & major from LinkedIn",
      institution: "Add university / college name",
      isPlaceholder: true,
    },
  ],
} as const;
