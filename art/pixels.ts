// Shared helpers for drawing pixel art on small canvases that CSS scales up.

export type Context = CanvasRenderingContext2D;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);

/** Ordered dither threshold (0 to 1) for a pixel. */
export const bayer = (x: number, y: number) => BAYER[(y & 3) * 4 + (x & 3)];

/** Seeded random numbers, so every visit draws the same picture. */
export const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const offscreen = (width: number, height: number): Context => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d', { willReadFrequently: true })!;
};

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/** Runs `tick` on every animation frame while `target` is on screen. Returns a stop function. */
export const animateWhileVisible = (target: Element, tick: (now: number) => void) => {
  let visible = false;
  let frame = 0;
  const loop = (now: number) => {
    tick(now);
    frame = requestAnimationFrame(loop);
  };
  const observer = new IntersectionObserver(entries => {
    const next = entries[entries.length - 1].isIntersecting;
    if (next === visible) return;
    visible = next;
    if (visible) frame = requestAnimationFrame(loop);
    else cancelAnimationFrame(frame);
  });
  observer.observe(target);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
};

export const brush = (o: Context) => {
  const { width: w, height: h } = o.canvas;
  const R = (x: number, y: number, width: number, height: number, fill: string) => {
    o.fillStyle = fill;
    o.fillRect(Math.round(x), Math.round(y), width, height);
  };
  return {
    /** Filled rectangle. */
    R,
    /** Filled polygon with hard pixel edges. */
    poly: (fill: string, ...p: number[][]) => {
      o.fillStyle = fill;
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          let inside = false;
          for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
            const [a, b] = p[i],
              [d, e] = p[j];
            if (b > y + 0.5 !== e > y + 0.5 && x + 0.5 < ((d - a) * (y + 0.5 - b)) / (e - b) + a) inside = !inside;
          }
          if (inside) o.fillRect(x, y, 1, 1);
        }
    },
    line: (x0: number, y0: number, x1: number, y1: number, fill: string, size = 1) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) R(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, size, size, fill);
    },
    /** Bands of colour joined by dithering, from the top down to `height`. */
    sky: (colors: string[], height = h) => {
      const n = colors.length - 1;
      for (let y = 0; y < height; y++)
        for (let x = 0; x < w; x++) {
          const v = (y / height) * n,
            band = v | 0;
          R(x, y, 1, 1, colors[v - band > 0.3 + 0.4 * bayer(x, y) ? band + 1 : band]);
        }
    },
    disc: (cx: number, cy: number, r: number, fill: string) => {
      for (let y = -r; y <= r; y++)
        for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) R(cx + x, cy + y, 1, 1, fill);
    },
    /** A building standing on `base`, with randomly lit windows. */
    tower: (x: number, base: number, width: number, height: number, body: string, edge: string, light: string, seed: number) => {
      const q = rng(seed);
      R(x, base - height, width, height, body);
      R(x, base - height, 1, height, edge);
      for (let y = 2; y < height - 1; y += 2)
        for (let i = 2; i < width - 1; i += 2) if (q() > 0.45) R(x + i, base - height + y, 1, 1, light);
    },
  };
};

export type Brush = ReturnType<typeof brush>;
