// Animated project pictures. Each one draws step `t` of its loop.

import { rng, type Brush } from './pixels';

export const PICTURE_WIDTH = 104;
export const PICTURE_HEIGHT = 66;

const desk = (k: Brush) => {
  k.R(0, 46, 104, 20, '#6b4342');
  for (let y = 47; y < 66; y += 5) k.R(0, y, 104, 1, '#55343a');
  for (const [x, y] of [
    [8, 49],
    [60, 53],
    [86, 60],
    [30, 63],
  ])
    k.R(x, y, 12, 1, '#7d5049');
};
export const PICTURES = {
  rag(k: Brush, t: number) {
    const { R } = k,
      q = rng(4),
      n = t % 14,
      cols = ['#7d4a4a', '#4c6a78', '#8a7350', '#5a5f86', '#6d7f66', '#93625a', '#3f5474'];
    R(0, 0, 104, 66, '#3a2835');
    R(3, 1, 98, 41, '#22162a');
    const hit: [number, number, string][] = [
      [0, 5, '#ffc873'],
      [1, 14, '#8fd3b0'],
      [1, 3, '#f2a08c'],
    ];
    for (let row = 0; row < 2; row++) {
      let x = 5,
        i = 0;
      const b = 20 + row * 20;
      while (x < 97) {
        const w = (3 + q() * 3) | 0,
          h = (12 + q() * 4) | 0,
          col = cols[(q() * 7) | 0],
          m = hit.findIndex(z => z[0] === row && z[1] === i),
          on = m >= 0 && n > m * 2 + 1,
          dy = on ? -2 : 0;
        if (x + w > 98) break;
        if (on) R(x - 1, b - h - 3, w + 2, h + 4, '#6b5a45');
        R(x, b - h + dy, w, h, on ? hit[m][2] : col);
        R(x, b - h + dy, 1, h, on ? '#fff4cf' : '#ffffff22');
        R(x + 1, b - h + 3 + dy, w - 2, 1, on ? '#7a5542' : '#d9c9a8');
        x += w + (q() > 0.88 ? 3 : 1);
        i++;
      }
      R(3, b, 98, 2, '#5a3a3f');
      R(3, b, 98, 1, '#7d5049');
    }
    R(0, 44, 104, 22, '#6b4342');
    R(0, 44, 104, 1, '#8a5a52');
    for (const [x, y] of [
      [8, 50],
      [80, 55],
      [84, 62],
    ])
      R(x, y, 12, 1, '#7d5049');
    R(24, 47, 56, 18, '#4b2d33');
    R(23, 46, 28, 18, '#f1e9dc');
    R(52, 46, 28, 18, '#e8dfd0');
    R(51, 46, 1, 18, '#b9ab98');
    R(26, 49, 18, 2, '#3f5f86');
    R(26, 53, 22, 1, '#a8a4a6');
    R(26, 56, 12, 1, '#a8a4a6');
    [
      [49, 18, 0],
      [53, 20, 1],
      [57, 15, 2],
      [61, 17, 0],
    ].forEach(([y, w, m], i) => {
      if (n > 7 + i) {
        R(55, y, w, 1, '#6f6a75');
        R(56 + w, y - 1, 3, 3, hit[m][2]);
      }
    });
  },
  snack(k: Brush, t: number) {
    const { R, line } = k,
      n = t % 13;
    R(0, 0, 104, 66, '#4c6a78');
    for (let y = 0; y < 66; y += 8) for (let x = ((y / 8) % 2) * 8; x < 104; x += 16) R(x, y, 8, 8, '#56758a');
    R(9, 9, 30, 50, '#2c4656');
    R(7, 7, 30, 50, '#d9d6d3');
    R(10, 10, 16, 2, '#7b7a83');
    for (let y = 15; y < 54; y += 2) R(10, y, 24 - ((y * 7) % 9), 1, '#b0adb0');
    const bite = Math.min(3, 1 + (n >> 2));
    for (const [x, y] of [
      [37, 8],
      [34, 12],
      [37, 17],
    ].slice(0, bite)) {
      for (let a = -4; a < 5; a++)
        for (let b = -4; b < 5; b++)
          if (a * a + b * b < 17)
            R(x + a, y + b, 1, 1, (Math.floor((x + a) / 8) + Math.floor((y + b) / 8)) % 2 ? '#4c6a78' : '#56758a');
    }
    const cx = 70,
      cy = 33;
    for (let y = -26; y < 27; y++)
      for (let x = -29; x < 30; x++) {
        const d = Math.hypot(x / 29, y / 26);
        if (d < 1) R(cx + x, cy + y + 1, 1, 1, d > 0.9 ? '#c9c3c4' : d > 0.72 ? '#f4efe8' : '#e6dfd8');
      }
    if (n > 1)
      for (let y = -10; y < 11; y++)
        for (let x = -10; x < 11; x++) {
          const d = Math.hypot(x, y);
          if (d < 10 && d > 3.4) {
            const a = (Math.atan2(y, x) + Math.PI) / 6.283,
              c = a < 0.45 ? '#ee8a9a' : a < 0.75 ? '#8fd3b0' : '#ffc873';
            R(cx - 12 + x, cy - 7 + y, 1, 1, d > 8.8 ? '#a56e45' : c);
            if ((x * 7 + y * 13) % 17 === 0 && d < 8.5 && d > 4) R(cx - 12 + x, cy - 7 + y, 1, 1, '#fff6e6');
          }
        }
    [
      [0, 8],
      [1, 12],
      [2, 10],
      [3, 17],
    ].forEach(([i, h]) => {
      if (n > i + 3) {
        R(cx + 3 + i * 5, cy + 4 - h, 4, h, '#6b3f36');
        R(cx + 3 + i * 5, cy + 4 - h, 4, 3, '#ffd9b0');
        R(cx + 3 + i * 5, cy + 4 - h, 1, h, '#8d5748');
      }
    });
    if (n > 8) {
      for (let y = -5; y < 6; y++)
        for (let x = -6; x < 7; x++)
          if (Math.hypot(x / 6.4, y / 5.4) < 1)
            R(cx - 8 + x, cy + 14 + y, 1, 1, Math.hypot(x / 6.4, y / 5.4) > 0.82 ? '#a9743f' : '#d9a562');
      for (const [x, y] of [
        [-3, -2],
        [2, -1],
        [-1, 2],
        [3, 2],
      ])
        R(cx - 8 + x, cy + 14 + y, 1, 1, '#5a3a2c');
    }
    if (n > 9) {
      R(cx + 4, cy + 9, 16, 8, '#3f5f86');
      line(cx + 6, cy + 15, cx + 10, cy + 12, '#ffe48a');
      line(cx + 10, cy + 12, cx + 13, cy + 14, '#ffe48a');
      line(cx + 13, cy + 14, cx + 18, cy + 10, '#ffe48a');
    }
  },
  trader(k: Brush, t: number) {
    const { R, line, sky } = k;
    R(0, 0, 104, 46, '#3a2835');
    for (let x = 0; x < 104; x += 13) R(x, 0, 1, 46, '#2e1f2c');
    R(74, 4, 24, 24, '#22162a');
    k.poly('#263f68', [76, 6], [96, 6], [96, 26], [76, 26]);
    k.poly('#4c6790', [76, 22], [83, 14], [88, 19], [92, 16], [96, 20], [96, 26], [76, 26]);
    R(90, 9, 3, 3, '#f8e8c0');
    R(86, 6, 1, 20, '#22162a');
    desk(k);
    R(12, 5, 56, 38, '#1a1c30');
    R(14, 7, 52, 33, '#15263f');
    for (let y = 12; y < 40; y += 7) R(14, y, 52, 1, '#1e3352');
    const c = [24, 21, 23, 18, 20, 15, 17, 13, 16, 11, 13, 9],
      n = Math.min(12, 5 + (t % 12));
    for (let i = 0; i < n; i++) {
      const o = i ? c[i - 1] : 26,
        y = Math.min(o, c[i]),
        u = c[i] < o,
        h = Math.max(2, Math.abs(c[i] - o)),
        f = u ? '#7fc6a4' : '#e58a7b';
      R(17 + i * 4, y + 3, 1, h + 5, f);
      R(16 + i * 4, y + 5, 3, h + 1, f);
    }
    if (t % 12 > 6) {
      line(15, 33, 64, 17, '#ffc873');
    }
    if (t % 12 > 7) {
      for (let x = 15; x < 65; x += 3) R(x, 11, 2, 1, '#f3bd94');
    }
    R(37, 43, 6, 4, '#12131f');
    R(29, 47, 22, 2, '#12131f');
    R(24, 53, 30, 4, '#2a2a40');
    for (let i = 0; i < 9; i++) R(26 + i * 3, 54, 2, 1, '#5a5f80');
    R(76, 43, 9, 9, '#d98f78');
    R(76, 43, 9, 2, '#4b2a26');
    R(85, 45, 3, 1, '#d98f78');
    R(87, 46, 1, 4, '#d98f78');
    R(85, 49, 3, 1, '#d98f78');
    R(76, 45, 1, 7, '#edb39a');
    R(79 + (t & 1), 38, 1, 3, '#8c7984');
    R(81 - (t & 1), 35, 1, 3, '#7a6875');
  },
  resume(k: Brush, t: number) {
    const { R, poly, line } = k;
    R(0, 0, 104, 66, '#6b4342');
    for (let y = 6; y < 66; y += 11) R(0, y, 104, 1, '#55343a');
    for (const [x, y] of [
      [5, 12],
      [80, 25],
      [70, 55],
      [14, 48],
    ])
      R(x, y, 14, 1, '#7d5049');
    R(20, 6, 40, 56, '#4b2d33');
    R(18, 4, 40, 56, '#f1e9dc');
    poly('#cbbfae', [50, 4], [58, 12], [50, 12]);
    poly('#6b4342', [50.6, 3], [59, 3], [59, 11.4]);
    R(22, 9, 18, 3, '#3f5f86');
    R(22, 14, 24, 1, '#a8a4a6');
    const rows = [19, 22, 25, 31, 34, 37, 43, 46, 49, 54];
    rows.forEach((y, i) => {
      const w = [32, 28, 30, 31, 24, 29, 32, 27, 30, 18][i];
      const seen = i < t % 14;
      if (seen && (i == 1 || i == 5 || i == 8)) R(21, y - 1, w + 2, 3, '#a9dcbf');
      if (seen && (i == 3 || i == 7)) R(21, y - 1, w + 2, 3, '#f5b8a0');
      R(22, y, w, 1, '#8b8790');
    });
    const g = Math.min(9, t % 14),
      gy = rows[g];
    R(66, 10, 30, 40, '#4b2d33');
    R(64, 8, 30, 40, '#22304e');
    R(66, 10, 26, 3, '#f3bd94');
    for (let i = 0; i < 5; i++) {
      const on = t % 14 > i * 2 + 1;
      R(67, 17 + i * 6, 3, 3, on ? (i == 1 || i == 3 ? '#e58a7b' : '#7fc6a4') : '#3a4c70');
      if (on) R(72, 18 + i * 6, [17, 12, 15, 18, 10][i], 1, '#aab6ca');
    }
    const X = 40,
      Y = gy - 6;
    for (let a = 0; a < 40; a++) R(X + 6 + 6.4 * Math.cos(a / 6.36), Y + 6 + 6.4 * Math.sin(a / 6.36), 1, 1, '#2a2236');
    line(X + 11, Y + 11, X + 18, Y + 18, '#2a2236', 2);
    R(X + 3, Y + 3, 2, 1, '#fff');
  },
  davis(k: Brush, t: number) {
    const { R, line, sky } = k;
    sky(['#101d33', '#162a47', '#243f60'], 60);
    for (const [x, y] of [
      [6, 8],
      [17, 20],
      [90, 6],
      [97, 22],
      [80, 12],
      [28, 6],
      [10, 34],
      [94, 38],
    ])
      R(x, y, 1, 1, '#dfe6f2');
    const tier = (y, w, h, m = 0.4) => {
      for (let i = 0; i < h; i++) {
        const q = Math.max(1, Math.round(w * (m + ((1 - m) * i) / h)));
        R(52 - q, y + i, q * 2, 1, '#17353f');
        R(52 - q, y + i, Math.max(1, q * 0.5), 1, '#235049');
      }
    };
    R(49, 54, 6, 8, '#5a3a3f');
    tier(36, 46, 19);
    tier(20, 32, 19);
    tier(1, 18, 22, 0);
    R(0, 60, 104, 6, '#0d1a2b');
    for (let x = 1; x < 104; x += 5) R(x, 59 - (x % 3), 1, 2, '#1f3d49');
    const N = [
        [52, 14],
        [34, 31],
        [70, 31],
        [20, 50],
        [41, 50],
        [63, 50],
        [84, 50],
      ],
      E = [
        [0, 1],
        [0, 2],
        [1, 3],
        [1, 4],
        [2, 5],
        [2, 6],
      ],
      paths = [
        [0, 2, 5],
        [0, 1, 3],
        [0, 2, 6],
        [0, 1, 4],
      ],
      p = paths[(t >> 2) % 4],
      s = t & 3;
    const lit = i => p.slice(0, s + 1).includes(i);
    for (const [a, b] of E) line(N[a][0], N[a][1], N[b][0], N[b][1], lit(a) && lit(b) ? '#ffc873' : '#4c7a78');
    for (let i = 3; i < 6; i++) for (let x = N[i][0] + 7; x < N[i + 1][0] - 6; x += 2) R(x, 50, 1, 1, '#f3bd94');
    N.forEach(([x, y], i) => {
      const on = lit(i);
      if (on) {
        R(x - 7, y - 4, 14, 8, '#6b5a45');
      }
      R(x - 6, y - 3, 12, 6, on ? '#ffe9ae' : '#8a6a5c');
      R(x - 5, y - 2, 10, 4, on ? '#ffc873' : '#3b2c3a');
      R(x - 2, y - 2, 1, 4, on ? '#fff4cf' : '#8a6a5c');
      R(x + 1, y - 2, 1, 4, on ? '#fff4cf' : '#8a6a5c');
    });
  },
};

export type PictureName = keyof typeof PICTURES;
