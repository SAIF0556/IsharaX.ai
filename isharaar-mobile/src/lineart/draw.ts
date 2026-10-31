import { dist } from '@/lineart/geometry';
import { VIEW_H, VIEW_W, type Bi, type Item, type Move, type Pt, type Role, type Scene, both } from '@/lineart/scene';

/** Maps a drawing in its own units (metres, cells) into a box of the scene, keeping the proportions. */
export class View {
  readonly s: number;
  private readonly ox: number;
  private readonly oy: number;

  constructor(
    readonly worldW: number,
    readonly worldH: number,
    readonly box: { x: number; y: number; w: number; h: number } = { x: 20, y: 28, w: VIEW_W - 40, h: VIEW_H - 56 },
  ) {
    this.s = Math.min(box.w / worldW, box.h / worldH);
    this.ox = box.x + (box.w - worldW * this.s) / 2;
    this.oy = box.y + (box.h - worldH * this.s) / 2;
  }

  p(x: number, y: number): Pt {
    return [this.ox + x * this.s, this.oy + y * this.s];
  }

  len(n: number): number {
    return n * this.s;
  }
}

export interface Opts {
  role?: Role;
  at?: number;
  dur?: number;
  stroke?: number;
  dash?: boolean;
  fill?: Role;
  fillOpacity?: number;
  noStroke?: boolean;
  hideAt?: number;
  move?: Move;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  r?: number;
}

/**
 * Builds a scene item by item. `at` defaults to the cursor (`d.at(1.5)` sets it, `d.after(0.5)`
 * moves it on), so a lesson reads top to bottom in the order things appear.
 */
export class Draw {
  readonly items: Item[] = [];
  t = 0;

  constructor(
    readonly w = VIEW_W,
    readonly h = VIEW_H,
  ) {}

  at(t: number): this {
    this.t = t;
    return this;
  }

  after(seconds: number): this {
    this.t += seconds;
    return this;
  }

  private put(kind: Item['kind'], pts: readonly Pt[], o: Opts, extra: Partial<Item> = {}): this {
    this.items.push({
      kind,
      pts: [...pts],
      role: o.role ?? 'ink',
      fill: o.fill,
      fillOpacity: o.fillOpacity,
      stroke: o.stroke,
      dash: o.dash,
      noStroke: o.noStroke,
      at: o.at ?? this.t,
      dur: o.dur ?? 0.5,
      hideAt: o.hideAt,
      move: o.move,
      ...extra,
    });
    return this;
  }

  line(a: Pt, b: Pt, o: Opts = {}): this {
    return this.put('path', [a, b], o, { closed: false });
  }

  path(pts: readonly Pt[], o: Opts = {}): this {
    return this.put('path', pts, o, { closed: false });
  }

  poly(pts: readonly Pt[], o: Opts = {}): this {
    return this.put('path', pts, o, { closed: true });
  }

  rect(a: Pt, b: Pt, o: Opts = {}): this {
    return this.poly([a, [b[0], a[1]], b, [a[0], b[1]]], o);
  }

  circle(c: Pt, r: number, o: Opts = {}): this {
    return this.put('circle', [c], o, { r });
  }

  /** A marker that travels along `path` over `dur`. */
  dot(path: readonly Pt[], o: Opts = {}): this {
    return this.put('dot', path, { dur: 1.5, ...o }, { r: o.r ?? 6 });
  }

  text(p: Pt, text: string | Bi, o: Opts = {}): this {
    return this.put('text', [p], { dur: 0.3, ...o }, {
      text: typeof text === 'string' ? both(text) : text,
      size: o.size ?? 16,
      anchor: o.anchor ?? 'middle',
    });
  }

  /** A length written beside the segment a-b, `off` units to its left (negative: right). */
  sideLabel(a: Pt, b: Pt, text: string | Bi, off: number, o: Opts = {}): this {
    const len = dist(a, b) || 1;
    const nx = (a[1] - b[1]) / len;
    const ny = (b[0] - a[0]) / len;
    const m: Pt = [(a[0] + b[0]) / 2 + nx * off, (a[1] + b[1]) / 2 + ny * off + (o.size ?? 16) * 0.35];
    return this.text(m, text, o);
  }

  /** Cell lines of a `cols` x `rows` grid whose top-left corner is world point (x0, y0). */
  grid(v: View, x0: number, y0: number, cols: number, rows: number, o: Opts = {}): this {
    const opts: Opts = { role: 'grid', stroke: 1, dur: 0.3, ...o };
    for (let c = 0; c <= cols; c++) {
      this.line(v.p(x0 + c, y0), v.p(x0 + c, y0 + rows), opts);
    }
    for (let r = 0; r <= rows; r++) {
      this.line(v.p(x0, y0 + r), v.p(x0 + cols, y0 + r), opts);
    }
    return this;
  }

  /** Unit squares filled one after another, `every` seconds apart (0: all at once). */
  cells(v: View, cells: ReadonlyArray<readonly [number, number]>, o: Opts & { every?: number } = {}): this {
    const { every = 0.08, ...rest } = o;
    const start = o.at ?? this.t;
    cells.forEach(([c, r], i) => {
      this.poly([v.p(c, r), v.p(c + 1, r), v.p(c + 1, r + 1), v.p(c, r + 1)], {
        role: 'primary',
        fill: 'primary',
        fillOpacity: 0.3,
        stroke: 1,
        dur: 0.25,
        ...rest,
        at: start + i * every,
      });
    });
    return this;
  }

  /** Seconds until the last item has finished appearing or moving. */
  get end(): number {
    return this.items.reduce(
      (m, i) => Math.max(m, i.at + i.dur, i.hideAt ?? 0, i.move ? i.move.at + i.move.dur : 0),
      0,
    );
  }

  build(): Scene {
    return { w: this.w, h: this.h, items: [...this.items], duration: this.end };
  }
}
