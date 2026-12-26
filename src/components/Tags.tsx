import { TECH_SIDE, techPath } from "@/content/tech-pixels";

/** Tools as tags, each with its pixel picture. A tool without one shows only its name. The skill map draws the same tag on its canvas. */
export function Tags({ items }: { items: string[] }) {
  return (
    <ul aria-label="Built with" className="flex flex-wrap gap-2">
      {items.map((name) => {
        const path = techPath(name);
        return (
          <li key={name} className="flex h-[2.46em] items-center gap-[0.62em] rounded-[5px] bg-raised px-[0.77em] font-mono text-[0.853rem] font-medium whitespace-nowrap text-ink">
            {path && (
              <svg aria-hidden="true" viewBox={`0 0 ${TECH_SIDE} ${TECH_SIDE}`} shapeRendering="crispEdges" className="h-[1.27em] w-[1.27em] shrink-0 fill-accent">
                <path d={path} />
              </svg>
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
