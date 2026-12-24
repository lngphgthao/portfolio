/** One icon set: 20px grid, 1.6 stroke, round joins. */
const paths = {
  pin: "M10 17.5s5.5-4.7 5.5-9a5.5 5.5 0 0 0-11 0c0 4.3 5.5 9 5.5 9zM10 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  run: "M6.5 4.5v11l9-5.5z",
  pause: "M7 5v10M13 5v10",
  contact: "M3 5h14v10H3zM3 5.5l7 5.5 7-5.5",
  down: "m5 7.5 5 5 5-5",
  download: "M10 3.5v9M6 9l4 4 4-4M4 16.5h12",
  out: "M8 4.5H4.5v11h11V12M11.5 4H16v4.5M16 4l-7 7",
  sun: "M10 13.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.3 4.3l1.1 1.1M14.6 14.6l1.1 1.1M4.3 15.7l1.1-1.1M14.6 5.4l1.1-1.1",
  moon: "M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3z",
  menu: "M3.5 6h13M3.5 10h13M3.5 14h13",
  close: "M5 5l10 10M15 5 5 15",
  side: "M3 4h14v12H3zM8 4v12",
  /** From the Feather icon set (MIT), scaled to this grid. */
  github: "M8.07 15.25c-3.5 1.05 -3.5 -1.75 -4.9 -2.1m9.8 4.2v-2.71a2.36 2.36 0 0 0 -0.66 -1.83c2.2 -0.24 4.51 -1.08 4.51 -4.9A3.81 3.81 0 0 0 15.78 5.29 3.55 3.55 0 0 0 15.71 2.65S14.89 2.41 12.97 3.69a9.37 9.37 0 0 0 -4.9 0C6.16 2.41 5.34 2.65 5.34 2.65A3.55 3.55 0 0 0 5.28 5.29a3.81 3.81 0 0 0 -1.05 2.65c0 3.79 2.31 4.63 4.51 4.9A2.36 2.36 0 0 0 8.07 14.64V17.35",
  linkedin: "M3.5 3.5h13v13h-13zM6.8 9.2v4.3M6.8 6.6v.01M9.8 13.5V9.2M9.8 11.2a1.9 1.9 0 0 1 3.8 0v2.3",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
