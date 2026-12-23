import { animateWhileVisible, bayer, brush, offscreen, reducedMotion, rng } from './pixels';

// screen pixels per drawn pixel
const Z = 4;
const DIM = { e: '#1a2a44', p: '#26364f', q: '#30435f', g: '#1b3444', h: '#24454f' },
  LIT = { e: '#5b4348', p: '#8a6a5c', q: '#c19a7e', g: '#2f5a50', h: '#5b8f70' };
/** Draws the path beside a timeline and lights it up as the reader scrolls. Returns a cleanup function. */
export function mountTrail(root: HTMLElement, cv: HTMLCanvasElement) {
  const lis = [...root.querySelectorAll('li')],
    o = cv.getContext('2d')!;
  let W = 0,
    H = 0,
    dim: HTMLCanvasElement,
    lit: HTMLCanvasElement,
    N: { x: number; y: number; s: number }[] = [],
    X: (y: number) => number,
    at = 0;
  const layout = () => {
    const phone = innerWidth <= 760;
    W = phone ? 15 : 44;
    H = Math.ceil(root.clientHeight / Z);
    cv.width = W;
    cv.height = H;
    cv.style.width = W * Z + 'px';
    cv.style.height = H * Z + 'px';
    const A = phone ? 1.5 : 9,
      cx = phone ? 6 : W / 2;
    N = lis.map((li, i) => {
      const s = phone ? 1 : li.classList.contains('right') ? 1 : -1,
        y = phone ? li.offsetTop + 20 + 16 : li.offsetTop + li.offsetHeight / 2;
      return { y: Math.round(y / Z), s, x: cx + (phone ? (i % 2 ? -1 : 1) : s) * A };
    });
    X = (y: number) => {
      const P = [{ y: -10, x: cx }, ...N, { y: H + 12, x: cx }];
      let i = 0;
      while (i < P.length - 2 && y > P[i + 1].y) i++;
      const u = Math.min(1, Math.max(0, (y - P[i].y) / (P[i + 1].y - P[i].y)));
      return P[i].x + (P[i + 1].x - P[i].x) * (0.5 - Math.cos(u * Math.PI) / 2) + Math.sin(y * 0.23) * 0.7;
    };
    const paint = (C: typeof DIM) => {
      const g = offscreen(W, H),
        { R } = brush(g),
        q = rng(12),
        w = phone ? 2.4 : 3.8;
      for (let y = 0; y < H; y++) {
        const x = X(y),
          fade = Math.min(1, y / 8, (H - y) / 14),
          ww = w + Math.sin(y * 0.37) * 0.6;
        for (let i = Math.floor(x - ww - 1); i <= x + ww + 1; i++) {
          const d = Math.abs(i + 0.5 - x) / ww;
          const r = q();
          if (fade < bayer(i, y)) continue;
          if (d < 1) R(i, y, 1, 1, d > 0.8 && r > 0.35 ? C.e : r > 0.97 ? C.q : C.p);
          else if (r > 0.55) R(i, y, 1, 1, C.g);
        }
        const side = q() > 0.5 ? 1 : -1,
          r = q(),
          r2 = q();
        if (!phone && r > 0.62 && fade > 0.8) {
          const bx = x + side * (w + 2 + r2 * 4);
          R(bx, y, 1, 2, C.g);
          R(bx + 1, y - 1, 1, 3, C.h);
          R(bx + 2, y, 1, 2, C.g);
        }
        if (!phone && y % 23 === 11 && fade === 1 && !N.some(n => Math.abs(n.y - y) < 12)) {
          const s = ((y / 23) | 0) % 2 ? 1 : -1,
            bx = Math.round(x + s * 13);
          for (let i = 0; i < 10; i++) {
            const ww = Math.round((i % 5) * 0.55 + i * 0.18);
            R(bx - ww, y - 10 + i, ww * 2 + 1, 1, C.g);
            if (ww) R(bx - ww, y - 10 + i, ww, 1, C.h);
          }
          R(bx, y, 1, 2, C.e);
        }
      }
      // flat stones
      for (let y = 6, i = 0; y < H - 14; y += 6, i++) {
        const x = X(y) + (i % 2 ? 0.6 : -1.4),
          l = phone ? 2 : 3 + (i % 2);
        R(x - 1, y, l, 2, C.q);
        R(x - 1, y + 2, l, 1, C.e);
      }
      return g.canvas;
    };
    dim = paint(DIM);
    lit = paint(LIT);
  };
  const draw = (t: number) => {
    const { R } = brush(o),
      y1 = Math.round(at);
    o.clearRect(0, 0, W, H);
    o.drawImage(dim, 0, 0);
    if (y1 > 0) {
      o.save();
      o.beginPath();
      for (let x = 0; x < W; x++) o.rect(x, 0, 1, Math.max(0, y1 - ((x * 7) % 5)));
      o.clip();
      o.drawImage(lit, 0, 0);
      o.restore();
    }
    for (const n of N) {
      const a = y1 >= n.y - 3,
        px = Math.round(n.x + n.s * (W < 20 ? 4 : 6)),
        py = n.y;
      if (a) {
        const f = 1 + Math.sin(t * 3 + n.y) * 0.05,
          r = W < 20 ? 6 : 11;
        o.fillStyle = '#ffc873';
        for (let y = -r; y <= r; y++)
          for (let x = -r; x <= r; x++) {
            const d = Math.hypot(x, y) / r / f;
            if (d < 1 && (1 - d) * 0.8 > bayer(px + x + 32, py + y - 8 + 64)) {
              o.globalAlpha = 0.24;
              o.fillRect(px + x, py - 8 + y, 1, 1);
            }
          }
        o.globalAlpha = 1;
      }
      R(px, py - 5, 1, 11, '#4b3a44');
      R(px - 1, py + 5, 3, 1, '#33283a');
      R(px - 1, py - 11, 3, 1, '#6b5460');
      R(px - 2, py - 10, 5, 1, '#4b3a44');
      R(px - 2, py - 9, 5, 4, a ? '#ffc873' : '#2b3a55');
      R(px - 1, py - 9, 3, 3, a ? '#fff0bd' : '#3a4c6a');
      R(px - 2, py - 5, 5, 1, '#4b3a44');
    }
    // the firefly that leads the way
    if (!reducedMotion.matches && y1 > 4 && y1 < H - 6) {
      const fx = Math.round(X(y1) + Math.sin(t * 1.7) * 3),
        fy = Math.round(y1 + Math.sin(t * 2.6) * 2);
      o.fillStyle = '#ffd76a';
      o.globalAlpha = 0.16;
      o.fillRect(fx - 2, fy - 1, 5, 3);
      o.fillRect(fx - 1, fy - 2, 3, 5);
      o.globalAlpha = 0.45;
      o.fillRect(fx - 1, fy, 3, 1);
      o.fillRect(fx, fy - 1, 1, 3);
      o.globalAlpha = 1;
      R(fx, fy, 1, 1, '#fffbe0');
    }
  };
  const goal = () =>
    reducedMotion.matches || scrollY + innerHeight >= document.documentElement.scrollHeight - 4
      ? H
      : Math.min(H, Math.max(0, (innerHeight * 0.7 - cv.getBoundingClientRect().top) / Z));
  layout();
  at = goal();
  draw(0);
  const resize = new ResizeObserver(() => {
    layout();
    at = goal();
    draw(0);
  });
  resize.observe(root);
  let last = 0;
  const stop = animateWhileVisible(root, n => {
    if (n - last <= (reducedMotion.matches ? 400 : 60)) return;
    last = n;
    at += (goal() - at) * 0.16;
    draw(reducedMotion.matches ? 0 : n / 1000);
  });
  return () => {
    resize.disconnect();
    stop();
  };
}
