export type Box = { left: number; top: number; right: number; bottom: number };

/** Every icon counts as a square of this size, so wide and tall icons get the same frame. */
const ICON = 16;

let pen: CanvasRenderingContext2D | null = null;
const fonts = new Map<string, { ascent: number; cap: number; tail: number }>();

/** Where the letters of a font sit in their line: from the top of a capital to the tail of a g. */
function metrics(el: Element) {
  const css = getComputedStyle(el);
  const font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
  let m = fonts.get(font);
  if (!m) {
    pen ??= document.createElement("canvas").getContext("2d")!;
    pen.font = font;
    const t = pen.measureText("Hg");
    m = { ascent: t.fontBoundingBoxAscent, cap: pen.measureText("H").actualBoundingBoxAscent, tail: t.actualBoundingBoxDescent };
    fonts.set(font, m);
  }
  return m;
}

/** The drawn brackets of the logo. Offsets are those of [ and ] in JetBrains Mono, in em from the start of each and from the baseline. */
export function logoBrackets(logo: Element): Box {
  const [open, close] = [logo.firstElementChild!, logo.lastElementChild!];
  const em = parseFloat(getComputedStyle(open).fontSize);
  const range = document.createRange();
  range.selectNodeContents(open);
  const line = range.getBoundingClientRect();
  const base = line.top + metrics(open).ascent;
  return { left: line.left + 0.205 * em, top: base - 0.83 * em, right: close.getBoundingClientRect().left + 0.394 * em, bottom: base + 0.109 * em };
}

/**
 * What someone sees of a link or button, which is often much smaller than the area they can click:
 * its box if it has one, otherwise its icon, or the words on the line nearest to `y`.
 */
export function visible(target: Element, y: number): Box {
  const css = getComputedStyle(target);
  if (target.hasAttribute("data-boxed") || parseFloat(css.borderTopWidth) > 0 || css.backgroundColor !== "rgba(0, 0, 0, 0)") return target.getBoundingClientRect();

  // A link around a whole entry is framed at its title.
  const root = target.querySelector("h2, h3") ?? target;
  const parts: Box[] = [];
  for (const svg of root.querySelectorAll("svg")) {
    const r = svg.getBoundingClientRect();
    if (!r.width) continue; // the other theme's icon
    const [x, m] = [(r.left + r.right) / 2, (r.top + r.bottom) / 2];
    parts.push({ left: x - ICON / 2, top: m - ICON / 2, right: x + ICON / 2, bottom: m + ICON / 2 });
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement!;
    if (el.closest(".sr-only")) continue;
    range.selectNodeContents(walker.currentNode);
    for (const r of range.getClientRects()) {
      const { ascent, cap, tail } = metrics(el);
      if (r.width) parts.push({ left: r.left, top: r.top + ascent - cap, right: r.right, bottom: r.top + ascent + tail });
    }
  }
  if (!parts.length) return target.getBoundingClientRect();

  const middle = (b: Box) => (b.top + b.bottom) / 2;
  const nearest = parts.reduce((a, b) => (Math.abs(middle(b) - y) < Math.abs(middle(a) - y) ? b : a));
  const line = parts.filter((b) => middle(b) > nearest.top && middle(b) < nearest.bottom);
  return {
    left: Math.min(...line.map((b) => b.left)),
    top: Math.min(...line.map((b) => b.top)),
    right: Math.max(...line.map((b) => b.right)),
    bottom: Math.max(...line.map((b) => b.bottom)),
  };
}
