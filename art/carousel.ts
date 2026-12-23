import { animateWhileVisible, bayer, brush, offscreen, reducedMotion, rng } from './pixels';
import { PICTURES, PICTURE_HEIGHT as PH, PICTURE_WIDTH as PW, type PictureName } from './pictures';

// `start` is the step a picture begins on, `still` the one shown without motion, `ms` the time per step
const TIMING: Record<PictureName, { start: number; still: number; ms: number }> = {
  trader: { start: 4, still: 9, ms: 520 },
  rag: { start: 2, still: 9, ms: 520 },
  snack: { start: 2, still: 11, ms: 480 },
  davis: { start: 0, still: 2, ms: 560 },
  resume: { start: 0, still: 10, ms: 460 },
};

const GAP = 4;
const PAGE = [13, 27, 50]; // what a picture darkens towards while it slides away
const LAMP_SCALE = 4;
const LAMP_ROWS = 17;

// which pixels belong to the picture, leaving a crumbled edge
const keep = new Uint8Array(PW * PH);
{
  const q = rng(9);
  for (let y = 0; y < PH; y++)
    for (let x = 0; x < PW; x++) {
      const u = Math.abs(((x + 0.5) / PW) * 2 - 1),
        v = Math.abs(((y + 0.5) / PH) * 2 - 1);
      const edge = 1 - Math.pow(Math.pow(u, 7) + Math.pow(v, 7), 1 / 7);
      keep[y * PW + x] = edge * 10 < bayer(x, y) + q() * 0.12 ? 0 : 1;
    }
}

interface Options {
  reel: HTMLElement;
  picture: HTMLCanvasElement;
  string: HTMLElement;
  lamps: HTMLCanvasElement;
  names: PictureName[];
  onSelect: (index: number) => void;
}

export function mountCarousel({ reel, picture, string, lamps, names, onSelect }: Options) {
  const count = names.length;
  const mod = (i: number) => ((i % count) + count) % count;
  const o = picture.getContext('2d')!,
    lampContext = lamps.getContext('2d')!;
  const pictures = names.map(name => {
    const g = offscreen(PW, PH),
      k = brush(g);
    const p = {
      step: TIMING[name].still,
      last: 0,
      data: new Uint8ClampedArray(),
      draw() {
        PICTURES[name](k, p.step);
        p.data = g.getImageData(0, 0, PW, PH).data;
      },
    };
    p.draw();
    return p;
  });

  let position = 0,
    goal = 0,
    selected = 0,
    scale = 1,
    lampWidth = 0;
  let drag: { startX: number; from: number; moved: boolean } | null = null;
  let fly: { x: number; y: number } | null = null;

  picture.width = PW;
  picture.height = PH;

  const paint = () => {
    const image = o.createImageData(PW, PH),
      d = image.data;
    for (let i = 0; i < count; i++) {
      let offset = mod(i - position);
      if (offset > count / 2) offset -= count;
      const left = Math.round(offset * (PW + GAP));
      if (left >= PW || left + PW <= 0) continue;
      const src = pictures[i].data,
        glow = 1.45 - Math.min(1, Math.abs(offset));
      for (let y = 0; y < PH; y++)
        for (let x = Math.max(0, -left); x < PW && left + x < PW; x++) {
          if (!keep[y * PW + left + x]) continue;
          const a = (y * PW + x) * 4,
            b = (y * PW + left + x) * 4,
            m = glow > bayer(x, y) ? 1 : 0.36;
          for (let c = 0; c < 3; c++) d[b + c] = src[a + c] * m + PAGE[c] * (1 - m);
          d[b + 3] = 255;
        }
    }
    o.putImageData(image, 0, 0);
  };

  const lampX = (i: number) => Math.round(((i + 0.5) * lampWidth) / count);
  const paintLamps = (t: number) => {
    const g = lampContext,
      { R } = brush(g),
      first = lampX(0),
      end = lampX(count - 1),
      gap = lampWidth / count;
    g.clearRect(0, 0, lampWidth, LAMP_ROWS);
    for (let x = first - 6; x <= end + 6; x++) {
      const u = ((((x - gap / 2) % gap) + gap) % gap) / gap;
      const y = x < first ? 2 + (first - x) / 3 : x > end ? 2 + (x - end) / 3 : 2 + Math.round(Math.sin(u * Math.PI) * 3);
      R(x, y, 1, 1, '#5a4a5a');
    }
    for (let i = 0; i < count; i++) {
      const x = lampX(i),
        on = i === selected;
      if (on) {
        const r = 8 + Math.sin(t * 3) * 0.5;
        g.globalAlpha = 0.26;
        for (let j = -8; j < 9; j++)
          for (let k = -9; k < 10; k++) {
            const q = Math.hypot(k, j) / r;
            if (q < 1 && (1 - q) * 0.85 > bayer(x + k + 32, 8 + j + 32)) R(x + k, 8 + j, 1, 1, '#ffc873');
          }
        g.globalAlpha = 1;
      }
      R(x, 3, 1, 2, '#5a4a5a');
      R(x - 1, 5, 3, 1, '#7a6470');
      R(x - 2, 6, 5, 5, on ? '#ffc873' : '#2b3a55');
      R(x - 1, 7, 3, 3, on ? '#fff0bd' : '#3a4c6a');
      R(x - 2, 11, 5, 1, '#5a4a5a');
    }
    if (fly && !reducedMotion.matches) {
      const x = Math.round(fly.x + Math.sin(t * 2.1) * 3),
        y = Math.round(fly.y + Math.sin(t * 3.3) * 2);
      g.globalAlpha = 0.4;
      R(x - 1, y, 3, 1, '#ffd76a');
      R(x, y - 1, 1, 3, '#ffd76a');
      g.globalAlpha = 1;
      R(x, y, 1, 1, '#fffbe0');
    }
  };

  const settle = () => {
    if (reducedMotion.matches) position = goal;
    const next = mod(Math.round(goal));
    if (next !== selected) {
      selected = next;
      const p = pictures[next],
        timing = TIMING[names[next]];
      p.step = reducedMotion.matches ? timing.still : timing.start;
      p.last = 0;
      p.draw();
      paintLamps(0);
      onSelect(next);
    }
    paint();
  };

  const step = (by: number) => {
    goal = Math.round(goal) + by;
    settle();
  };
  /** Goes to a project by the shorter way round. */
  const goTo = (index: number) => {
    let by = index - mod(Math.round(goal));
    if (by > count / 2) by -= count;
    if (by < -count / 2) by += count;
    step(by);
  };

  const size = () => {
    const width = document.documentElement.clientWidth,
      wide = width > 760;
    const ratio = Math.min(3, window.devicePixelRatio || 1);
    // leave room below the picture for the lanterns and the project's name
    const fit = Math.min((width - (wide ? 64 : 8)) / PW, Math.max(5, (window.innerHeight - 262) / PH));
    scale = wide ? Math.floor(fit) : Math.floor(fit * ratio) / ratio;
    picture.style.width = PW * scale + 'px';
    picture.style.height = PH * scale + 'px';
    lampWidth = Math.floor(string.clientWidth / LAMP_SCALE);
    lamps.width = lampWidth;
    lamps.height = LAMP_ROWS;
    lamps.style.width = lampWidth * LAMP_SCALE + 'px';
    lamps.style.height = LAMP_ROWS * LAMP_SCALE + 'px';
    fly = { x: lampX(selected) + 7, y: 9 };
    paint();
    paintLamps(0);
  };

  const down = (e: PointerEvent) => {
    if (e.button) return;
    drag = { startX: e.clientX, from: position, moved: false };
    reel.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;
    if (!drag.moved) return;
    position = goal = drag.from - dx / ((PW + GAP) * scale);
    paint();
  };
  const drop = () => {
    if (!drag) return;
    const { from, moved } = drag;
    drag = null;
    if (!moved) return;
    const by = position - from;
    // a short flick is enough to move on by one
    goal = Math.abs(by) > 0.12 && Math.abs(by) < 0.5 ? Math.round(from) + Math.sign(by) : Math.round(position);
    settle();
  };

  size();
  window.addEventListener('resize', size);
  reel.addEventListener('pointerdown', down);
  reel.addEventListener('pointermove', move);
  reel.addEventListener('pointerup', drop);
  reel.addEventListener('pointercancel', drop);

  let last = 0,
    lampLast = 0;
  const stop = animateWhileVisible(reel, now => {
    if (reducedMotion.matches || now - last <= 30) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    let dirty = false;
    if (!drag && position !== goal) {
      const rest = goal - position;
      position = Math.abs(rest) < 0.004 ? goal : position + rest * (1 - Math.exp(-dt * 8));
      if (position === goal) position = goal = mod(goal);
      dirty = true;
    }
    const p = pictures[selected];
    p.last ||= now;
    if (now - p.last > TIMING[names[selected]].ms) {
      p.last = now;
      p.step++;
      p.draw();
      dirty = true;
    }
    if (dirty) paint();
    if (fly && now - lampLast > 80) {
      lampLast = now;
      fly.x += (lampX(selected) + 7 - fly.x) * 0.22;
      paintLamps(now / 1000);
    }
  });

  return {
    step,
    goTo,
    destroy() {
      stop();
      window.removeEventListener('resize', size);
      reel.removeEventListener('pointerdown', down);
      reel.removeEventListener('pointermove', move);
      reel.removeEventListener('pointerup', drop);
      reel.removeEventListener('pointercancel', drop);
    },
  };
}
