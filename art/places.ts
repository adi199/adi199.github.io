// Small still pictures of the places on the timelines, 80 by 48 pixels.

import { bayer, brush, rng, type Brush } from './pixels';

const PLACES = {
  sf(k: Brush) {
    const { R, poly, sky, disc, tower } = k;
    const water = 36;
    sky(['#3f5688', '#7f7ba3', '#c68f98', '#f0ab88', '#fbd7a2'], water);
    disc(33, 25, 5, '#ffe9b5');
    // headlands across the bay
    poly('#8b7391', [0, 25], [9, 20], [20, 27], [34, 31], [48, 33], [48, 37], [0, 37]);
    poly('#5f5a80', [0, 31], [8, 27], [17, 32], [26, 36], [0, 37]);
    // the city, with its pyramid and rounded tower
    const buildings = [
      [54, 4, 8],
      [58, 3, 11],
      [68, 4, 9],
      [76, 4, 7],
    ];
    buildings.forEach(([x, w, h], i) => tower(x, water, w, h, '#575581', '#8480a6', '#ffdf9c', i + 60));
    poly('#6a6791', [61, water], [64, 15], [67, water]);
    poly('#8f8bb0', [61, water], [64, 15], [64, water]);
    R(72, 20, 4, 16, '#4c4b78');
    R(73, 19, 2, 1, '#4c4b78');
    R(72, 20, 1, 16, '#8480a6');
    for (let y = 22; y < 35; y += 2) R(74, y, 1, 1, '#ffdf9c');
    // bay
    R(0, water, 80, 48 - water, '#41608b');
    R(0, water, 80, 1, '#f2c39c');
    const q = rng(14);
    for (let n = 0; n < 42; n++)
      R(q() * 78, water + 2 + q() * 9, 2 + q() * 5, 1, q() > 0.5 ? '#5c7ea6' : q() > 0.5 ? '#e5ab8d' : '#34527c');
    // the Golden Gate Bridge
    const red = '#c9543f',
      light = '#ee8a62',
      dark = '#8d3a38';
    const deck = 32,
      towers = [16, 46];
    const cable = (x: number) => {
      const [a, b] = towers;
      if (x < a) return 9 + (a - x) * 1.3;
      if (x > b) return 9 + (x - b) * 1.3;
      const u = ((x - a) / (b - a)) * 2 - 1;
      return 29 - u * u * 20;
    };
    for (let x = 0; x < 66; x++) {
      const y = cable(x);
      if (y >= deck) continue;
      if (x % 4 === 1) R(x, y, 1, deck - Math.round(y), '#b8756c');
      R(x, y, 1, 2, red);
    }
    R(0, deck, 66, 2, red);
    R(0, deck, 66, 1, light);
    R(0, deck + 2, 66, 1, dark);
    for (const x of towers) {
      R(x - 2, 8, 2, 33, red);
      R(x + 1, 8, 2, 33, red);
      R(x - 2, 8, 1, 33, light);
      for (const y of [8, 14, 20, 26]) R(x - 1, y, 3, 2, red);
      R(x - 3, 40, 7, 2, '#5d4a5c');
    }
    // fog drifting in under the deck
    for (const [x, y, w] of [
      [0, 35, 13],
      [3, 37, 17],
      [24, 35, 16],
      [28, 37, 12],
      [51, 36, 14],
    ])
      R(x, y, w, 1, '#e9d3cb');
  },
  az(k: Brush) {
    const { R, poly, sky, disc } = k;
    sky(['#3b4f80', '#7d7199', '#d0877f', '#f2ae7e', '#ffd8a2'], 33);
    disc(17, 9, 3, '#fbeed0');
    disc(18, 8, 2, '#5a6190');
    const butte = (x, w, t, c, l, d) => {
      poly(
        c,
        [x - w * 0.35, 34],
        [x + w * 0.05, t + 5],
        [x + w * 0.08, t],
        [x + w * 0.92, t],
        [x + w * 0.95, t + 5],
        [x + w * 1.35, 34],
      );
      poly(d, [x + w * 0.62, t], [x + w * 0.92, t], [x + w * 0.95, t + 5], [x + w * 1.35, 34], [x + w * 0.7, 34]);
      R(x + w * 0.08, t, Math.round(w * 0.84), 1, l);
      for (let y = t + 3; y < t + 9; y += 3) R(x + w * 0.1, y, Math.round(w * 0.6), 1, l);
    };
    butte(4, 20, 19, '#b0685c', '#d98f6d', '#8d5054');
    butte(50, 14, 15, '#b0685c', '#d98f6d', '#8d5054');
    butte(68, 16, 22, '#a0605c', '#c98468', '#824c54');
    R(0, 33, 80, 15, '#8b4e4c');
    R(0, 33, 80, 1, '#d08a66');
    for (const [x, y, w] of [
      [6, 37, 7],
      [24, 40, 9],
      [52, 38, 6],
      [66, 42, 8],
      [40, 45, 10],
      [10, 44, 6],
    ])
      R(x, y, w, 1, '#a7625a');
    const cac = (x, b, h) => {
      const g = '#2f5a52',
        l = '#5b8f70',
        d = '#234640',
        w = h > 18 ? 4 : 2;
      R(x, b - h, w, h, g);
      R(x + (w > 2 ? 1 : 0), b - h - 1, w > 2 ? 2 : 1, 1, g);
      R(x, b - h, 1, h, l);
      R(x + w - 1, b - h, 1, h, d);
      if (h > 18) {
        R(x - 6, b - h * 0.72, 3, (h * 0.28) | 0, g);
        R(x - 6, b - h * 0.72, 1, (h * 0.28) | 0, l);
        R(x - 6, b - h * 0.72 + ((h * 0.28) | 0) - 1, 6, 3, g);
        R(x + 7, b - h * 0.85, 3, (h * 0.3) | 0, g);
        R(x + 7, b - h * 0.85, 1, (h * 0.3) | 0, l);
        R(x + 4, b - h * 0.85 + ((h * 0.3) | 0) - 1, 6, 3, g);
        R(x + 1, b - h - 2, 2, 1, '#f7c2b2');
      } else {
        R(x - 2, b - h * 0.7, 1, 3, g);
        R(x - 2, b - h * 0.7 + 3, 2, 1, g);
      }
    };
    cac(37, 43, 27);
    cac(67, 40, 12);
    cac(14, 42, 10);
    cac(25, 38, 7);
    for (const x of [30, 48, 58, 74]) {
      R(x, 43, 1, 2, '#6f7f58');
      R(x + 2, 42, 1, 3, '#6f7f58');
      R(x + 4, 43, 1, 2, '#6f7f58');
    }
  },
  dubai(k: Brush) {
    const { R, sky, disc, tower, line, poly } = k,
      b = 35;
    sky(['#2c4a78', '#6b7f9f', '#bb9a9c', '#efbd92', '#fbdca8'], b);
    disc(62, 24, 6, '#ffeebf');
    [
      [3, 6, 12],
      [10, 5, 18],
      [16, 6, 10],
      [23, 4, 21],
      [28, 5, 14],
      [46, 5, 17],
      [52, 4, 22],
      [57, 6, 12],
      [70, 5, 15],
      [75, 5, 9],
    ].forEach(([x, w, h], i) => tower(x, b, w, h, i % 2 ? '#56698c' : '#647798', '#93a5bb', '#ffdf9c', i + 20));
    R(24, 12, 1, 3, '#56698c');
    R(53, 10, 1, 4, '#56698c');
    for (const [x, w, y] of [
      [39, 1, 2],
      [38, 3, 8],
      [37, 4, 13],
      [36, 6, 18],
      [35, 8, 24],
      [34, 10, 29],
    ])
      R(x, y, w, b - y, '#2f4468');
    for (const [x, y] of [
      [38, 8],
      [37, 13],
      [36, 18],
      [35, 24],
      [34, 29],
    ])
      R(x, y, 2, b - y, '#b3c2d0');
    for (let y = 10; y < b - 1; y += 2) R(40, y, 1, 1, '#ffe3a6');
    poly('#e9e4de', [61, b], [61, 20], [66, 24], [68, 30], [68, b]);
    poly('#a9b6c4', [61, b], [61, 20], [63, 22], [63, b]);
    R(0, b, 80, 13, '#3f648a');
    R(0, b, 80, 1, '#f2cf9f');
    const q = rng(8);
    for (let i = 0; i < 46; i++) {
      const y = (b + 2 + q() * 10) | 0;
      R(q() * 78, y, (2 + q() * 5) | 0, 1, q() > 0.5 ? '#5b80a2' : q() > 0.5 ? '#e8b792' : '#345679');
    }
    R(17, 41, 13, 2, '#4a2e33');
    R(18, 43, 11, 1, '#33202c');
    R(16, 40, 2, 1, '#4a2e33');
    R(23, 30, 1, 11, '#4a2e33');
    poly('#f4e6d2', [24, 31], [31, 39], [24, 39]);
    poly('#d9c3ad', [22.6, 32], [22.6, 39], [18, 39]);
  },
  roorkee(k: Brush) {
    const { R, poly, sky, line } = k;
    sky(['#3f5f86', '#7690ac', '#b7b9bd', '#f0cfae'], 27);
    const mt = (x, t, w) => {
      poly('#8496b4', [x - w, 29], [x, t], [x + w, 29]);
      poly('#6a7fa3', [x, t], [x + w, 29], [x + w * 0.15, 29]);
      const s = (29 - t) * 0.42;
      poly('#f8ebe0', [x, t], [x - w * 0.42, t + s], [x - w * 0.2, t + s * 0.8], [x - w * 0.05, t + s * 1.15], [x, t + s * 0.85]);
      poly('#b9c6d9', [x, t], [x, t + s * 0.9], [x + w * 0.2, t + s * 1.1], [x + w * 0.42, t + s]);
    };
    mt(12, 13, 17);
    mt(66, 12, 18);
    mt(38, 5, 22);
    mt(52, 17, 12);
    R(0, 27, 80, 3, '#54756a');
    for (let x = 0; x < 80; x += 3) R(x, 26 - ((x * 7) % 3), 3, 3, x % 2 ? '#4b6c63' : '#5d8070');
    R(0, 33, 80, 15, '#47708f');
    const q = rng(3);
    for (let i = 0; i < 40; i++) R(q() * 78, 35 + q() * 12, (2 + q() * 5) | 0, 1, q() > 0.4 ? '#6391ab' : '#a9c4cc');
    R(0, 29, 80, 5, '#c7866a');
    R(0, 29, 80, 1, '#efbd98');
    R(0, 33, 80, 1, '#96594f');
    for (let x = 2; x < 80; x += 5) R(x, 27, 1, 2, '#d99c7c');
    R(0, 26, 80, 1, '#e6b18e');
    for (let x = -4; x < 80; x += 15) {
      R(x, 34, 4, 9, '#b3735b');
      R(x, 34, 1, 9, '#d99c7c');
      R(x - 1, 43, 6, 1, '#8a5149');
      R(x + 4, 34, 11, 1, '#a96a56');
      R(x + 4, 35, 2, 1, '#a96a56');
      R(x + 13, 35, 2, 1, '#a96a56');
      R(x + 4, 36, 1, 1, '#a96a56');
      R(x + 14, 36, 1, 1, '#a96a56');
    }
    R(26, 21, 2, 5, '#3b4a56');
    R(26, 19, 2, 2, '#c98f69');
    R(25, 23, 4, 1, '#3b4a56');
  },
  dallas(k: Brush) {
    const { R, sky, tower, disc, line } = k,
      b = 38;
    sky(['#131f3c', '#1e3259', '#3b4f7c', '#5d6592', '#8d7f9f'], b);
    const q = rng(2);
    for (let i = 0; i < 22; i++) R(q() * 80, q() * 14, 1, 1, '#dfe6f2');
    disc(70, 8, 3, '#f8e8c0');
    [
      [2, 6, 13],
      [9, 5, 18],
      [24, 6, 16],
      [31, 6, 25],
      [38, 7, 20],
      [46, 6, 30],
      [53, 5, 19],
      [59, 7, 24],
      [67, 5, 14],
      [73, 6, 17],
    ].forEach(([x, w, h], i) => tower(x, b, w, h, i % 2 ? '#22355c' : '#2b416b', '#4a638f', '#ffd27c', i + 40));
    R(46, 8, 6, 1, '#7fe0b0');
    R(46, 8, 1, 30, '#5fc79a');
    R(51, 8, 1, 30, '#5fc79a');
    for (let i = 0; i < 5; i++) R(59 + i, 13 - i, 7 - i * 1.4, 1, '#2b416b');
    R(18, 17, 1, 21, '#c9b8b5');
    R(16, 20, 1, 18, '#8f8ba0');
    R(20, 20, 1, 18, '#8f8ba0');
    disc(18, 13, 4, '#e8a552');
    for (let y = 10; y < 18; y += 2) for (let x = 15; x < 22; x += 2) R(x, y, 1, 1, '#fff0bd');
    R(13, 17, 11, 1, '#8f8ba0');
    R(0, b, 80, 10, '#182b4c');
    R(0, b, 80, 1, '#5b6a92');
    for (let i = 0; i < 60; i++) {
      const x = (q() * 80) | 0;
      R(x, b + 2 + q() * 8, (1 + q() * 3) | 0, 1, q() > 0.6 ? '#b98d62' : '#2c4570');
    }
  },
  himachal(k: Brush) {
    const { R, poly, sky, disc } = k;
    sky(['#4a6f9c', '#86a5bd', '#cfc9bd', '#f6d9ae'], 26);
    for (const [x, y, w] of [
      [50, 5, 12],
      [54, 3, 6],
      [4, 9, 9],
    ])
      R(x, y, w, 2, '#e9ddd0');
    // snow peaks
    const peak = (x: number, top: number, w: number) => {
      const s = (30 - top) * 0.45;
      poly('#8d9dba', [x - w, 30], [x, top], [x + w, 30]);
      poly('#7084a8', [x, top], [x + w, 30], [x + w * 0.15, 30]);
      poly('#f8ebe0', [x, top], [x - w * 0.45, top + s], [x - w * 0.2, top + s * 0.8], [x, top + s * 1.1]);
      poly('#bccadd', [x, top], [x, top + s * 1.1], [x + w * 0.22, top + s * 0.8], [x + w * 0.45, top + s]);
    };
    peak(64, 12, 17);
    peak(14, 14, 16);
    peak(38, 7, 21);
    // wooded ridge, then terraced fields stepping down the slope
    poly('#5b7f82', [0, 25], [16, 21], [34, 26], [54, 20], [80, 26], [80, 48], [0, 48]);
    const steps = ['#4f8061', '#64966a', '#7fae70', '#649a68', '#8dba74', '#5a8f63'];
    const edge = (x: number, i: number) => 27 + i * 3.6 + Math.sin(x * 0.075 + i * 0.5) * 2.2 - x * 0.03;
    steps.forEach((fill, i) => {
      for (let x = 0; x < 80; x++) {
        const y = Math.round(edge(x, i));
        R(x, y, 1, 48 - y, fill);
        R(x, y, 1, 1, '#b5d18a');
        R(x, y - 1, 1, 1, '#3f6652');
      }
    });
    // slate-roofed house with a wooden balcony
    R(43, 28, 15, 9, '#eadfce');
    R(43, 28, 1, 9, '#fff3dd');
    R(43, 32, 15, 1, '#8a5a48');
    for (let x = 44; x < 58; x += 3) R(x, 30, 1, 2, '#a9705a');
    R(46, 33, 2, 4, '#5b3b40');
    R(52, 33, 3, 2, '#ffd98a');
    poly('#4d566f', [40, 28], [45, 22], [56, 22], [61, 28]);
    R(45, 22, 11, 1, '#7c87a0');
    for (let x = 42; x < 60; x += 4) R(x, 26, 2, 1, '#69738c');
    // deodar cedars, with wide flat branches
    const cedar = (x: number, base: number, h: number) => {
      R(x, base - 3, 1, 4, '#4a3438');
      for (let i = 0; i < h; i++) {
        const w = Math.round((i / h) * h * 0.3 * (i % 4 === 3 ? 1.25 : i % 4 === 0 ? 0.55 : 0.85));
        R(x - w, base - 3 - h + i, w * 2 + 1, 1, '#22483f');
        if (w > 1 && i % 4 === 3) R(x - w, base - 3 - h + i, w, 1, '#4d7f66');
      }
    };
    cedar(65, 36, 17);
    cedar(73, 41, 25);
    cedar(8, 42, 27);
    cedar(17, 39, 17);
    cedar(27, 44, 12);
    for (const [x, y] of [
      [36, 41],
      [49, 43],
      [58, 40],
    ])
      disc(x, y, 1, '#3f6e52');
  },
};

export type PlaceName = keyof typeof PLACES;

export const drawPlace = (canvas: HTMLCanvasElement, name: PlaceName) => {
  const W = (canvas.width = 80),
    H = (canvas.height = 48),
    g = canvas.getContext('2d')!;
  PLACES[name](brush(g));
  // the edges crumble into the page instead of ending in a frame
  const q = rng(9);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const u = Math.abs(((x + 0.5) / W) * 2 - 1),
        v = Math.abs(((y + 0.5) / H) * 2 - 1);
      const d = Math.pow(Math.pow(u, 4.5) + Math.pow(v, 4.5), 1 / 4.5);
      if ((1 - d) * 7 < bayer(x, y) + q() * 0.12) g.clearRect(x, y, 1, 1);
    }
};
