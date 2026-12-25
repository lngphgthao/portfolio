import { namePixels as grid } from "@/content/name-pixels";

/** The part of a grid square that is filled. The rest is the faint seam between pixels. */
export const FILL = 0.93;

/** Every pixel of the name, placed in grid squares. */
export function readPixels() {
  const read = (runs: string, mark: boolean) =>
    [...runs.matchAll(/M(\d+) (\d+)h(\d+)/g)].flatMap(([, x, y, length]) =>
      Array.from({ length: +length }, (_, i) => ({ x: +x + i, y: +y + (1 - FILL) / 2, mark })),
    );
  return [...read(grid.letters, false), ...read(grid.marks, true)];
}

/** Where the name is really painted: the browser moves an SVG to a whole screen pixel but keeps its exact size. */
export function paintedBox(name: SVGSVGElement) {
  const ratio = window.devicePixelRatio || 1;
  const { left, top, width, height } = name.getBoundingClientRect();
  return { left: Math.round(left * ratio) / ratio, top: Math.round(top * ratio) / ratio, width, height };
}
