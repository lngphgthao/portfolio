/** One icon set: 20px grid, 1.6 stroke, round joins. */
const paths = {
  pin: "M10 17.5s5.5-4.7 5.5-9a5.5 5.5 0 0 0-11 0c0 4.3 5.5 9 5.5 9zM10 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  projects: "M3 5.5V15a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 17 15V8a1.5 1.5 0 0 0-1.5-1.5H10L8.3 4H4.5A1.5 1.5 0 0 0 3 5.5z",
  highlights: "M10 12.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM7 11.5 6 17l4-2 4 2-1-5.5",
  journey: "M5 16.5A1.75 1.75 0 1 0 5 13a1.75 1.75 0 0 0 0 3.5zM15 7a1.75 1.75 0 1 0 0-3.5A1.75 1.75 0 0 0 15 7zM6.75 14.75H12a2.5 2.5 0 0 0 0-5H8a2.25 2.25 0 0 1 0-4.5h5.25",
  github: "M7 5 2.5 10 7 15M13 5l4.5 5-4.5 5",
  run: "M6.5 4.5v11l9-5.5z",
  contact: "M3 5h14v10H3zM3 5.5l7 5.5 7-5.5",
  down: "m5 7.5 5 5 5-5",
  download: "M10 3.5v9M6 9l4 4 4-4M4 16.5h12",
  out: "M8 4.5H4.5v11h11V12M11.5 4H16v4.5M16 4l-7 7",
  sun: "M10 13.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.3 4.3l1.1 1.1M14.6 14.6l1.1 1.1M4.3 15.7l1.1-1.1M14.6 5.4l1.1-1.1",
  moon: "M16.5 11.8A7 7 0 0 1 8.2 3.5a7 7 0 1 0 8.3 8.3z",
  search: "M9 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM13 13l4 4",
  copy: "M7 7h9v9H7zM13 7V4H4v9h3",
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
