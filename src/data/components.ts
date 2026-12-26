export type ComponentCategory =
  | "Interaction"
  | "Navigation"
  | "Feedback"
  | "Layout";

export interface ComponentSpec {
  id: string;
  title: string;
  category: ComponentCategory;
  description: string;
  features: string[];
  code: string;
}

export const componentCategories: ComponentCategory[] = [
  "Interaction",
  "Navigation",
  "Feedback",
  "Layout",
];

export const componentSpecs: ComponentSpec[] = [
  {
    id: "segmented-control",
    title: "Measured Segmented Control",
    category: "Navigation",
    description:
      "A roving-tabindex segmented picker with a smoothly sliding indicator measured directly from button DOM bounds — zero hardcoded tab widths.",
    features: [
      "ArrowLeft / ArrowRight / Home / End keyboard navigation",
      "Dynamic ResizeObserver-ready thumb positioning",
      "Works smoothly in both light and dark token palettes",
    ],
    code: `function SegmentedControl({ options, value, onChange }) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const [thumb, setThumb] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const idx = options.indexOf(value);
    const el = refs.current[idx];
    if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value, options]);

  return (
    <div role="tablist" className="relative inline-flex rounded-full p-1 bg-subtle">
      <span
        aria-hidden
        style={{ transform: \`translateX(\${thumb.left}px)\`, width: thumb.width }}
        className="absolute inset-y-1 left-0 rounded-full bg-surface shadow-sm transition-all duration-250"
      />
      {options.map((opt, i) => (
        <button
          key={opt}
          ref={(node) => { refs.current[i] = node; }}
          role="tab"
          aria-selected={value === opt}
          onClick={() => onChange(opt)}
          className="relative z-10 px-4 py-1.5 text-sm font-medium"
        >
          {opt}
        </button>
      ))}
    </div>
  );
}`,
  },
  {
    id: "hold-to-confirm",
    title: "Hold-to-Confirm Action",
    category: "Interaction",
    description:
      "Replaces disruptive confirmation dialogs for destructive actions with a tactile press-and-hold progress fill supporting both pointer and keyboard input.",
    features: [
      "Works with mouse, touch, Space, and Enter hold",
      "Releasing early smoothly cancels and resets state",
      "Screen-reader status update on completion",
    ],
    code: `const HOLD_DURATION_MS = 1200;

function HoldToConfirm({ label, onConfirm }) {
  const [progress, setProgress] = useState(0);
  const frameRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const startHold = () => {
    startRef.current = performance.now();
    const tick = (now: number) => {
      const pct = Math.min(1, (now - (startRef.current ?? now)) / HOLD_DURATION_MS);
      setProgress(pct);
      if (pct >= 1) { onConfirm(); return; }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  };

  const cancelHold = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    setProgress(0);
  };

  return (
    <button
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      className="relative overflow-hidden rounded-full border border-border-strong px-5 py-2.5"
    >
      <span
        style={{ transform: \`scaleX(\${progress})\` }}
        className="absolute inset-0 origin-left bg-accent/15"
      />
      <span className="relative z-10">{label}</span>
    </button>
  );
}`,
  },
  {
    id: "command-palette",
    title: "Quick-Jump Command Palette",
    category: "Navigation",
    description:
      "A keyboard-first modal launcher with live fuzzy filtering, active index highlighting, ESC dismissal, and direct Next.js App Router navigation.",
    features: [
      "Keyboard ArrowUp / ArrowDown + Enter navigation",
      "Filters routes, projects, components, and articles",
      "Also available globally with ⌘K / Ctrl+K",
    ],
    code: `useEffect(() => {
  const onKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setOpen((prev) => !prev);
    }
    if (event.key === 'Escape') setOpen(false);
  };
  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}, []);`,
  },
  {
    id: "toast-stack",
    title: "Accessible Toast Notification Stack",
    category: "Feedback",
    description:
      "Lightweight aria-live toast notifications with animated auto-dismiss progress bars, distinct semantic states, and manual close controls.",
    features: [
      "Polite aria-live region for assistive tech",
      "GPU-friendly scaleX auto-dismiss countdown",
      "Clean stacking cap so screen stays uncluttered",
    ],
    code: `type ToastTone = 'info' | 'success' | 'warning';

function pushToast(title: string, tone: ToastTone = 'info') {
  const id = crypto.randomUUID();
  setToasts((prev) => [...prev.slice(-2), { id, title, tone }]);
  window.setTimeout(() => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, 4200);
}`,
  },
  {
    id: "morphing-accordion",
    title: "CSS Grid Disclosure Group",
    category: "Layout",
    description:
      "Smoothly expanding FAQ / documentation disclosures driven purely by CSS grid-template-rows without measuring scrollHeight in JavaScript.",
    features: [
      "Zero layout thrashing or JS height calculations",
      "Rotating icon cue and crisp hairline separation",
      "Respects prefers-reduced-motion automatically",
    ],
    code: `.accordion-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.accordion-panel[data-open="true"] {
  grid-template-rows: 1fr;
}

.accordion-panel > div {
  overflow: hidden;
}`,
  },
];

export function getFilteredComponentSpecs(category?: string): ComponentSpec[] {
  if (!category || category === "All") {
    return componentSpecs;
  }
  return componentSpecs.filter((spec) => spec.category === category);
}
