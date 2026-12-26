/** Smallest pixels across the picture. Blocks are 1, 2, 4 or 8 of these wide. */
const SIDE = 32;
const LARGEST = 8;
/** How long the picture takes to sharpen, in ms. */
const SHARPEN = 1500;

/**
 * Shows a picture as pixels on a canvas laid over it. `sharpen` starts from large blocks that split into smaller ones until the picture is clear.
 * The canvas is empty whenever the picture is clear.
 */
export function createMosaic(img: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  /** The picture at 32, 16, 8 and 4 pixels a side, by block size. */
  const small = new Map<number, HTMLCanvasElement>();
  /** How disturbed each smallest pixel is: 0 is clear, 1 is the largest block. */
  const rough = new Float32Array(SIDE * SIDE);
  const late = new Float32Array(SIDE * SIDE);
  let started = 0;
  let raf = 0;

  function prepare() {
    if (small.size || !img.complete || !img.naturalWidth) return small.size > 0;
    let from: CanvasImageSource = img;
    // Halving step by step averages the colours; one big jump would pick stray ones.
    for (let side = 256; side >= SIDE / LARGEST; side /= 2) {
      const c = document.createElement("canvas");
      c.width = c.height = side;
      const to = c.getContext("2d")!;
      to.imageSmoothingQuality = "high";
      to.drawImage(from, 0, 0, side, side);
      from = c;
      if (side <= SIDE) small.set(SIDE / side, c);
    }
    return true;
  }

  function block(x: number, y: number, size: number, px: number) {
    let most = 0;
    for (let j = y; j < y + size; j++) for (let i = x; i < x + size; i++) most = Math.max(most, rough[j * SIDE + i]);
    if (most <= 0) return;
    // 1, 2, 4 and 8 wide start at 0, 0.25, 0.5 and 0.75.
    if (most > Math.log2(size) / 4) {
      const [l, t] = [Math.round(x * px), Math.round(y * px)];
      ctx.drawImage(small.get(size)!, x / size, y / size, 1, 1, l, t, Math.round((x + size) * px) - l, Math.round((y + size) * px) - t);
      return;
    }
    const half = size / 2;
    for (const [i, j] of [[0, 0], [half, 0], [0, half], [half, half]]) block(x + i, y + j, half, px);
  }

  function frame(now: number) {
    const side = Math.round(canvas.clientWidth * devicePixelRatio);
    if (canvas.width !== side) canvas.width = canvas.height = side;
    const t = (now - started) / SHARPEN;
    let busy = false;
    for (let i = 0; i < rough.length; i++) {
      rough[i] = Math.max(0, 1 - Math.max(0, t - late[i]) / 0.65);
      busy ||= rough[i] > 0;
    }
    ctx.clearRect(0, 0, side, side);
    ctx.imageSmoothingEnabled = false;
    if (side) for (let y = 0; y < SIDE; y += LARGEST) for (let x = 0; x < SIDE; x += LARGEST) block(x, y, LARGEST, side / SIDE);
    raf = busy && side ? requestAnimationFrame(frame) : 0;
  }

  return {
    /** `since` is how long ago the frame around the picture began to open. */
    sharpen(since = 0) {
      if (!prepare() || since > SHARPEN) return;
      started = performance.now() - since;
      for (let i = 0; i < late.length; i++) late[i] = Math.random() * 0.12;
      // Neighbours wait together, so blocks split at different moments.
      for (let y = 0; y < SIDE; y += 4) for (let x = 0; x < SIDE; x += 4) {
        const wait = Math.random() * 0.22;
        for (let j = 0; j < 16; j++) late[(y + (j >> 2)) * SIDE + x + (j & 3)] += wait;
      }
      raf ||= requestAnimationFrame(frame);
    },
    stop: () => cancelAnimationFrame(raf),
  };
}
