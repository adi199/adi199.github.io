import { animateWhileVisible, bayer, offscreen, reducedMotion, rng, type Context } from './pixels';

const DUSK = {
  sky: ['#172547', '#1e3259', '#2a456f', '#3f5f86', '#667d99', '#9d9099', '#cf9d8c', '#eebb90', '#f8d6a0'],
  star: '#dfe6f2',
  c1: '#7f8ba3',
  c2: '#d9a591',
  c3: '#f3cdb0',
  wisp: '#a9a3ae',
  far: '#8293ab',
  far2: '#5e7595',
  rl: '#8d8ea5',
  rd: '#5f7396',
  sl: '#f0d6c6',
  sd: '#9fb0ca',
  f1: '#38557a',
  f2: '#29456a',
  f3: '#1b3352',
  p: '#142740',
  ph: '#23455a',
  g: '#1b3444',
  gh: '#345a5c',
  fg: '#0d1728',
  fgh: '#1b3247',
  tint: [24, 46, 78],
  mist: '#8788a2',
  mix: 0.3,
};
const NIGHT: typeof DUSK = {
  ...DUSK,
  sky: ['#0d1728', '#0f1b30', '#12213a', '#162946', '#1c3352', '#243f60', '#2e4c6d'],
  c1: '#1d3350',
  c2: '#2a4566',
  c3: '#3a5878',
  wisp: '#223a59',
  far: '#243c5b',
  far2: '#1f3552',
  rl: '#34506f',
  rd: '#1b2f4b',
  sl: '#8fa6c2',
  sd: '#4b6588',
  f1: '#182c47',
  f2: '#14263e',
  f3: '#102036',
  p: '#0c1a2d',
  ph: '#17303f',
  g: '#11243a',
  gh: '#1f3d49',
  tint: [13, 26, 44],
  mist: '#2e4c6d',
  mix: 0.35,
};

/** Draws the layers that never change. WL is the row where the water starts. */
function build(W: number, H: number, WL: number, P: typeof DUSK, topFrac: number) {
  const r = rng(11),
    px = (c, x, y, w, h, f) => {
      c.fillStyle = f;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };
  // sky: hard bands joined by ordered dither
  const sky = offscreen(W, H),
    n = P.sky.length - 1;
  for (let y = 0; y < WL; y++) {
    const v = Math.pow(y / WL, topFrac) * n,
      b = Math.min(n - 1, v | 0),
      f = v - b;
    for (let x = 0; x < W; x++) {
      const k = f < 0.3 ? 0 : f > 0.7 ? 1 : (f - 0.3) / 0.4;
      px(sky, x, y, 1, 1, P.sky[k > bayer(x, y) ? b + 1 : b]);
    }
  }
  const stars = [];
  for (let i = 0; i < (W * WL) / 420; i++) {
    const x = (r() * W) | 0,
      y = (Math.pow(r(), 1.6) * WL * 0.5) | 0,
      p = r() * 9;
    if (x > W * (W < 170 ? 1 : 0.7) || y < WL * 0.09) stars.push([x, y, p]);
  }
  // clouds: two drifting layers, four shapes
  const CW = W + 160,
    far = offscreen(CW, WL),
    cl = offscreen(CW, WL);
  const puff = (x, base, w, h) => {
    const bumps = [],
      n = Math.max(3, (w / 9) | 0);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        e = Math.sin(u * Math.PI),
        R = Math.max(2.5, h * (0.28 + 0.3 * e) * (0.75 + r() * 0.5));
      bumps.push([x + u * w + (r() - 0.5) * 3, base - R * 0.35 - e * h * 0.45 * (0.5 + r() * 0.6), R]);
    }
    for (let yy = (base - h * 1.5) | 0; yy <= base; yy++)
      for (let xx = (x - 6) | 0; xx < x + w + 6; xx++) {
        let best = -1,
          v = 0;
        for (const [bx, by, R] of bumps) {
          const dd = Math.hypot(xx - bx, (yy - by) * 1.1) / R;
          if (dd < 1 && 1 - dd > best) {
            best = 1 - dd;
            v = (((yy - by) / R + 1) / 2) * 0.55 + (1 - (base - yy) / (h * 1.3)) * 0.5;
          }
        }
        if (best < 0) continue;
        px(cl, xx, yy, 1, 1, v > 0.62 + bayer(xx, yy) * 0.22 ? P.c3 : v > 0.3 + bayer(xx, yy) * 0.22 ? P.c2 : P.c1);
      }
    for (let j = 0; j < 3; j++) px(cl, x + 3 - j, base - 2 + j, (w - 5 + j * 2) | 0, 1, j ? P.c3 : P.c2);
    px(cl, x + w * 0.12, base + 1, (w * 0.6) | 0, 1, P.c2);
  };
  const streak = (c, x, y, w, rows, f) => {
    for (let j = 0; j < rows; j++) {
      const ww = w * (1 - Math.abs(j / (rows - 1 || 1) - 0.4) * 0.9) * (0.7 + r() * 0.4),
        o = (r() - 0.5) * w * 0.35;
      px(c, x + (w - ww) / 2 + o, y + j * 2, ww | 0, 1, f);
      px(c, x + (w - ww) / 2 + o + ww * 0.15, y + j * 2 + 1, (ww * 0.5) | 0, 1, f);
    }
  };
  const ws = offscreen(W, WL),
    wisp = (x, y, w) => {
      for (let k = 0; k < 4; k++) {
        const l = w * (0.55 + r() * 0.45),
          x0 = x + k * w * 0.16,
          y0 = y + k * 2.6;
        for (let i = 0; i < l; i++) {
          const u = i / l,
            h = Math.sin(u * Math.PI) * 2.4,
            yy = (y0 - Math.pow(u, 2.2) * 8) | 0;
          for (let j = 0; j < h; j++) if (h - j > 0.5 + bayer((x0 + i) | 0, yy + j) * 1.1) px(ws, x0 + i, yy + j, 1, 1, P.wisp);
        }
      }
    };
  if (W >= 170) {
    wisp(W * 0.7, WL * 0.2, W * 0.11);
    wisp(W * 0.86, WL * 0.31, W * 0.09);
  }
  const lo = W < 170 ? 0.56 : 0.5;
  for (let i = 0; i < CW / 80; i++)
    streak(far, i * 80 + r() * 30, WL * (0.64 + r() * 0.08), 30 + r() * 36, (2 + r() * 2) | 0, P.c2);
  // tall heap, long low bank, small tuft, in a mixed order
  {
    const kinds = [
      [40, 15, 0.06],
      [14, 5, 0.0],
      [66, 7, 0.1],
      [20, 7, 0.03],
      [30, 18, 0.08],
      [12, 4, 0.02],
      [52, 10, 0.05],
    ];
    let x = 10,
      i = 0;
    while (x < CW - 24) {
      const [w0, h0, d] = kinds[i++ % 7],
        w = (w0 * (0.9 + r() * 0.25)) | 0;
      if (x + w > CW - 8) break;
      puff(x, (WL * (lo + d + r() * 0.03) + (h0 > 12 ? 3 : 0)) | 0, w, h0);
      x += w + 16 + r() * 26;
    }
  }
  // land
  const L = offscreen(W, H);
  const ridge = (base, amp, step, col, seed) => {
    const q = rng(seed);
    let y = base - amp * q(),
      t = base - amp * q(),
      i = 0,
      s = step;
    for (let x = 0; x < W; x++) {
      if (i++ >= s) {
        i = 0;
        t = base - amp * q();
        s = step * (0.6 + q());
      }
      y += (t - y) * 0.12 + (q() - 0.5) * 1.1;
      px(L, x, y, 1, WL - y + 1, col);
    }
  };
  ridge(WL * 0.77, WL * 0.09, 18, P.far, 5);
  const mount = (cx, top, sl, sr, snow, seed) => {
    const q = rng(seed);
    let l = 0,
      rr = 0,
      rg = 0;
    const spur = [];
    for (let k = 0; k < 6; k++) spur.push([4 + k * 7 + q() * 5, (q() > 0.5 ? 1 : -1) * (0.35 + q() * 0.5), 6 + q() * 14]);
    for (let y = top; y <= WL; y++) {
      const d = y - top;
      l += sl * (0.35 + q() * 1.3);
      rr += sr * (0.35 + q() * 1.3);
      if (q() > 0.45) rg += q() > 0.42 ? 1 : -1;
      const x0 = Math.round(cx - l),
        x1 = Math.round(cx + rr),
        m = Math.round(cx + rg);
      for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) {
        let lit = x < m;
        for (const [s, k, len] of spur) {
          const c = cx + (k < 0 ? -1 : 1) * s * 0.9 + (d - s) * k * 1.25,
            e = Math.min(len * 0.3, (d - s) * 0.42);
          if (d > s && x > c && x < c + e) lit = k < 0 ? false : true;
        }
        const edge = snow * (0.72 + 0.5 * Math.abs(Math.sin(x * 0.55 + seed) * Math.sin(x * 0.21)) + (lit ? 0.12 : 0));
        L.fillStyle = d < edge ? (lit ? P.sl : P.sd) : lit ? P.rl : P.rd;
        L.fillRect(x, y, 1, 1);
      }
    }
  };
  const u = Math.max(W, 190),
    mh = W < 170 ? 1 : Math.min(1, (W * 0.3 + 75) / WL);
  for (const [k, t, n, sd] of [
    [-0.5, 0.7, 0.05, 5],
    [-0.17, 0.69, 0.05, 14],
    [0.47, 0.67, 0.06, 31],
    [-0.34, 0.63, 0.075, 3],
    [0.3, 0.62, 0.08, 8],
    [0.06, 0.56, 0.115, 21],
  ])
    mount(W * 0.5 + u * k, (WL * (W < 170 ? t * 0.55 + 0.38 : 1 - (1 - t) * mh)) | 0, 1.15, 1.2, WL * n * mh, sd);
  // mist where the mountains meet the forest
  for (let y = (WL * 0.76) | 0; y < WL; y++)
    for (let x = 0; x < W; x++) if (((y - WL * 0.76) / (WL * 0.24)) * 1.15 > bayer(x, y)) px(L, x, y, 1, 1, P.mist);
  const pine = (c: Context, x: number, b: number, h: number, a: string, hi?: string) => {
    const tier = Math.max(3, (h / 7) | 0);
    px(c, x, b - 2, h > 24 ? 2 : 1, 3, a);
    for (let i = 0; i < h - 1; i++) {
      const w = Math.round(((i / h) * 0.62 + ((i % tier) / tier) * 0.3 * (0.35 + i / h)) * h * 0.3);
      px(c, x - w, b - h + i, w * 2 + 1, 1, a);
      if (hi && i % tier > tier * 0.35 && w > 0) {
        px(c, x - w, b - h + i, Math.max(1, (w * 0.55) | 0), 1, hi);
      }
    }
  };
  const wood = (col, lo, hi, gap, lift, seed) => {
    const q = rng(seed);
    px(L, 0, WL - lift, W, lift + 1, col);
    for (let x = -3; x < W + 4; x += gap * (0.5 + q()))
      pine(L, x | 0, WL - lift + 2, (lo + q() * (hi - lo) * (0.7 + 0.5 * Math.sin(x * 0.05 + seed))) | 0, col);
  };
  wood(P.f1, 7, 17, 3, 7, 2);
  wood(P.f2, 7, 15, 3.4, 4, 7);
  wood(P.f3, 5, 11, 3.2, 1, 13);
  // cabin shore
  const cx = Math.round(W < 170 ? W * 0.55 : W * 0.68),
    B = WL - 4,
    q = rng(4);
  for (const [o, h] of [
    [-41, 30],
    [-33, 41],
    [30, 50],
    [39, 38],
    [48, 58],
    [59, 44],
    [70, 62],
    [82, 48],
    [95, 66],
    [109, 52],
    [122, 60],
    [-50, 22],
  ])
    pine(L, cx + o, B + 1, h, P.p, P.ph);
  for (let x = cx - 62; x < W; x++) {
    const h = Math.min(5, ((x - cx + 62) / 5) | 0) + (q() > 0.8 ? 1 : 0);
    px(L, x, WL - h, 1, h + 1, P.g);
    px(L, x, WL - h, 1, 1, q() > 0.35 ? P.gh : P.g);
  }
  const X = cx - 23,
    Y = B - 18; // body 46x18
  px(L, X, Y, 46, 18, '#5a3a3f');
  for (let y = 0; y < 18; y += 3) {
    px(L, X, Y + y + 2, 46, 1, '#432b36');
    px(L, X, Y + y, 46, 1, '#6d4746');
  }
  px(L, X, Y, 2, 18, '#382430');
  px(L, X + 44, Y, 2, 18, '#382430');
  for (let i = 0; i < 14; i++) {
    const w = (54 - i * 1.2) | 0,
      x = cx - w / 2;
    px(L, x, Y - i, w, 1, i % 4 == 3 ? '#2c3150' : '#39405f');
    if (i % 4 == 1) for (let k = (i * 3) % 5; k < w; k += 6) px(L, x + k, Y - i, 2, 1, '#4c5475');
  }
  px(L, cx - 19, Y - 14, 38, 1, '#7c7f99');
  px(L, cx - 27, Y + 1, 54, 1, '#241d30');
  px(L, cx + 9, Y - 21, 6, 12, '#6b6475');
  px(L, cx + 9, Y - 21, 2, 12, '#8d8492');
  px(L, cx + 8, Y - 22, 8, 2, '#4a4559');
  const G = '#ffc873',
    GG = '#ffe9ae',
    K = '#33202c';
  const win = (x, y, w, h) => {
    px(L, x - 1, y - 1, w + 2, h + 2, K);
    px(L, x, y, w, h, G);
    px(L, x + 1, y + 1, w - 2, h - 3, GG);
    px(L, x - 2, y + h + 1, w + 4, 1, '#8a5f52');
  };
  win(X + 5, Y + 5, 14, 9);
  win(X + 35, Y + 5, 6, 7);
  px(L, X + 38, Y + 5, 1, 7, K);
  px(L, X + 35, Y + 8, 6, 1, K);
  // someone at the desk
  px(L, X + 8, Y + 6, 3, 3, K);
  px(L, X + 7, Y + 9, 4, 5, K);
  px(L, X + 11, Y + 10, 2, 1, K);
  px(L, X + 12, Y + 12, 7, 1, K);
  px(L, X + 13, Y + 11, 3, 1, K);
  px(L, X + 16, Y + 8, 1, 4, K);
  px(L, X + 15, Y + 8, 1, 3, '#cfeaf5');
  px(L, X + 24, Y + 6, 7, 12, '#2f1f2b');
  px(L, X + 25, Y + 7, 5, 11, '#7a4a3f');
  px(L, X + 29, Y + 12, 1, 1, G);
  px(L, X + 32, Y + 6, 1, 2, GG);
  px(L, X + 22, B, 11, 1, '#8a6a5c');
  const glow = [];
  for (let y = -13; y < 15; y++)
    for (let x = -19; x < 20; x++) {
      const d = Math.hypot(x / 19, y / 13);
      if (d < 1 && (1 - d) * 0.62 > bayer(x + 20, y + 16)) glow.push([X + 12 + x, Y + 9 + y]);
    }
  L.fillStyle = 'rgba(255,190,110,.17)';
  for (const [x, y] of glow) L.fillRect(x, y, 1, 1);
  // things in front of the water
  const F = offscreen(W, H),
    dy = WL + 5,
    dx = cx - 60;
  for (let i = 0; i < 4; i++) {
    px(F, dx + 3 + i * 11, dy, 2, 7, '#2b2536');
    px(F, dx + 3 + i * 11, dy + 7, 2, 4, '#1c2a4466');
  }
  px(F, dx, dy - 1, 42, 1, '#9b7a6c');
  px(F, dx, dy, 42, 2, '#5b4348');
  for (let i = 4; i < 42; i += 5) px(F, dx + i, dy - 1, 1, 2, '#46343d');
  for (let i = 0; i < 3; i++)
    (px(F, dx + 40 + i * 2, dy - 2 - i * 2, 4, 1, '#9b7a6c'), px(F, dx + 40 + i * 2, dy - 1 - i * 2, 4, 1, '#5b4348'));
  px(F, dx, dy - 7, 1, 7, '#2b2536');
  px(F, dx - 1, dy - 9, 3, 3, G);
  px(F, dx, dy - 8, 1, 1, '#fff4cf');
  const hills = rng(9);
  let gy = H - 13;
  for (let x = 0; x < W; x++) {
    gy += (H - 11 - 4 * Math.sin(x * 0.021 + 1.2) - gy) * 0.2 + (hills() - 0.5) * 0.9;
    px(F, x, gy, 1, H - gy + 1, P.fg);
    if (hills() > 0.55) px(F, x, gy, 1, 1, P.fgh);
    if (hills() > 0.72) {
      const h = (2 + hills() * 6) | 0;
      px(F, x, gy - h, 1, h, P.fg);
      if (h > 5) px(F, x, gy - h - 2, 1, 3, '#3b3340');
    }
  }
  const ff = [],
    fq = rng(31);
  for (let i = 0; i < Math.max(12, W / 13); i++) ff.push([1, fq() * W, H - 6 - fq() * 17, fq() * 7, 0.5 + fq() * 0.6]);
  for (let i = 0; i < Math.max(8, W / 24); i++)
    ff.push([0, cx - 56 + fq() * (W - cx + 50), WL - 4 - fq() * 15, fq() * 7, 0.5 + fq() * 0.6]);
  return { W, H, WL, P, sky, stars, ws, far, cl, ff, CW, L, F, cx, X, Y, dx, dy };
}
type Scene = ReturnType<typeof build>;

function flies(o: Context, s: Scene, t: number, front: number) {
  for (const [f, x, y, p, v] of s.ff) {
    if (f !== front) continue;
    const b = Math.sin(t * v * 1.5 + p * 3);
    if (b < -0.25) continue;
    const X = Math.round(x + Math.sin(t * v * 0.4 + p) * 7 + Math.sin(t * v * 0.9 + p * 2) * 2),
      Y = Math.round(y + Math.sin(t * v * 0.6 + p * 1.7) * 3);
    o.fillStyle = '#ffd76a';
    if (b > 0.25) {
      o.globalAlpha = 0.32;
      o.fillRect(X - 1, Y, 3, 1);
      o.fillRect(X, Y - 1, 1, 3);
      o.globalAlpha = 0.1;
      o.fillRect(X - 2, Y - 1, 5, 3);
      o.fillRect(X - 1, Y - 2, 3, 5);
    }
    o.globalAlpha = b > 0.25 ? 1 : 0.55;
    o.fillStyle = b > 0.25 ? '#fff3b0' : '#e8c35c';
    o.fillRect(X, Y, 1, 1);
  }
  o.globalAlpha = 1;
}
function frame(o: Context, s: Scene, t: number) {
  const { W, H, WL, P } = s;
  o.globalAlpha = 1;
  o.drawImage(s.sky.canvas, 0, 0);
  for (const [x, y, p] of s.stars) {
    const a = Math.sin(t * 0.9 + p);
    if (a > -0.75) {
      o.fillStyle = P.star;
      o.globalAlpha = (1 - y / (WL * 0.62)) * (a > 0.4 ? 1 : 0.6);
      o.fillRect(x, y, 1, 1);
    }
  }
  o.globalAlpha = 1;
  o.drawImage(s.ws.canvas, Math.round(Math.sin(t * 0.05) * 5), 0);
  for (const [l, v] of [
    [s.far, 0.3],
    [s.cl, 0.6],
  ] as [Context, number][]) {
    const c = ((t * v) | 0) % s.CW;
    o.drawImage(l.canvas, c, 0);
    o.drawImage(l.canvas, c - s.CW, 0);
  }
  o.drawImage(s.L.canvas, 0, 0);
  for (let i = 0; i < 13; i++) {
    const a = (t * 0.42 + i) % 13,
      y = s.Y - 23 - a * 2.1,
      x = s.cx + 12 + Math.sin(a * 0.7 + t * 0.12) * a * 0.35 + a * 0.55,
      z = a < 3 ? 2 : a < 8 ? 3 : 2;
    o.globalAlpha = 0.5 * (1 - a / 13);
    o.fillStyle = '#d6cfd2';
    o.fillRect(Math.round(x), Math.round(y), z, a < 8 ? 2 : 1);
  }
  o.globalAlpha = 1;
  flies(o, s, t, 0);
  // lake: the scene above, flipped and rippled
  const src = o.getImageData(0, 0, W, WL),
    D = o.createImageData(W, H - WL),
    a = src.data,
    d = D.data,
    [r, g, b] = P.tint;
  for (let k = 0; k < H - WL; k++) {
    const sy = Math.max(0, WL - 1 - Math.floor(k * 1.35)),
      z = k / (H - WL),
      m = P.mix + z * 0.42;
    const off = Math.round(Math.sin(k * 0.95 - t * 1.5) * (0.5 + k * 0.045) + Math.sin(k * 0.31 + t * 0.8) * k * 0.03);
    for (let x = 0; x < W; x++) {
      let sx = x + off;
      sx = sx < 0 ? 0 : sx >= W ? W - 1 : sx;
      const i = (sy * W + sx) * 4,
        j = (k * W + x) * 4;
      d[j] = a[i] * (1 - m) + r * m;
      d[j + 1] = a[i + 1] * (1 - m) + g * m;
      d[j + 2] = a[i + 2] * (1 - m) + b * m;
      d[j + 3] = 255;
    }
  }
  o.putImageData(D, 0, WL);
  const q = rng(77);
  for (let i = 0; i < W / 5; i++) {
    const k = 2 + Math.pow(q(), 1.3) * (H - WL - 12),
      x = q() * W,
      l = 3 + q() * k * 0.28,
      p = q() * 7;
    if (Math.sin(t * 0.7 + p) > 0.15) {
      o.globalAlpha = 0.16;
      o.fillStyle = '#f3d3ba';
      o.fillRect((x + Math.sin(t * 0.3 + p) * 2) | 0, (WL + k) | 0, l | 0, 1);
    }
  }
  o.globalAlpha = 0.28;
  o.fillStyle = '#ffc873';
  for (let i = 0; i < 9; i++)
    if (Math.sin(t * 1.6 + i * 2.1) > -0.3) o.fillRect(s.dx - 1 + ((Math.sin(t + i) * 1.4) | 0), s.dy + 3 + i * 2, 3, 1);
  o.globalAlpha = 1;
  o.drawImage(s.F.canvas, 0, 0);
  // rowing boat
  const bx = s.dx - 30,
    by = s.dy + 6 + (Math.sin(t * 0.8) > 0.2 ? 1 : 0);
  for (const [x, y, w, h, f] of [
    [0, 0, 24, 1, '#a88070'],
    [1, 1, 22, 2, '#6d4746'],
    [3, 3, 18, 1, '#432b36'],
    [7, 0, 2, 1, '#38243a'],
    [15, 0, 2, 1, '#38243a'],
    [3, 4, 18, 1, '#16233c'],
    [6, 5, 12, 1, '#1b2c48'],
  ] as [number, number, number, number, string][]) {
    o.fillStyle = f;
    o.fillRect(bx + x, by + y, w, h);
  }
  flies(o, s, t, 1);
}

const SCENES = {
  dusk: { palette: DUSK, waterline: 0.7, skyCurve: 1.25 },
  night: { palette: NIGHT, waterline: 0.74, skyCurve: 1 },
};

export type SceneName = keyof typeof SCENES;

/** Fills the canvas's parent with the lake and animates it. Returns a cleanup function. */
export function mountLake(canvas: HTMLCanvasElement, name: SceneName) {
  const { palette, waterline, skyCurve } = SCENES[name],
    box = canvas.parentElement!,
    o = canvas.getContext('2d', { willReadFrequently: true })!;
  let s: Scene | undefined;
  const size = () => {
    const w = box.clientWidth,
      h = box.clientHeight,
      z = Math.max(3, Math.round(w / 330)),
      W = Math.ceil(w / z),
      H = Math.ceil(h / z);
    if (!W || !H || (s && s.W === W && s.H === H)) return;
    canvas.width = W;
    canvas.height = H;
    canvas.style.width = W * z + 'px';
    canvas.style.height = H * z + 'px';
    s = build(W, H, Math.round(H * waterline), palette, skyCurve);
    frame(o, s, 8);
  };
  size();
  const resize = new ResizeObserver(size);
  resize.observe(box);
  let last = 0;
  const stop = animateWhileVisible(canvas, n => {
    if (!s || reducedMotion.matches || n - last <= 90) return;
    last = n;
    frame(o, s, 8 + n / 1000);
  });
  return () => {
    resize.disconnect();
    stop();
  };
}
