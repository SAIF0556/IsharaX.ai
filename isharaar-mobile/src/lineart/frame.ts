import { pathLength, pt, pointAlong, reflectPoint, rotatePoint, truncatePath } from '@/lineart/geometry';
import type { Frame, FrameItem, Item, Lang, Pt, Role, Scene } from '@/lineart/scene';

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const progress = (t: number, at: number, dur: number) => (dur <= 0 ? (t >= at ? 1 : 0) : clamp01((t - at) / dur));

function moved(item: Item, t: number, pts: Pt[]): Pt[] {
  const m = item.move;
  if (!m) {
    return pts;
  }
  const q = ease(progress(t, m.at, m.dur));
  if (q === 0) {
    return pts;
  }
  return pts.map(p => {
    let out: Pt = p;
    if (m.rotate) {
      out = rotatePoint(out, m.rotate.c, m.rotate.deg * q);
    }
    if (m.translate) {
      out = [out[0] + m.translate[0] * q, out[1] + m.translate[1] * q];
    }
    if (m.flip) {
      const mirror = reflectPoint(out, m.flip.a, m.flip.b);
      out = [out[0] + (mirror[0] - out[0]) * q, out[1] + (mirror[1] - out[1]) * q];
    }
    return out;
  });
}

/**
 * The picture at time `t` (seconds). Pure: the same scene, time and language always give the same
 * frame, so the phone, the tests and the pipeline draw identically.
 */
export function frameAt(scene: Scene, t: number, lang: Lang): Frame {
  const items: FrameItem[] = [];
  for (const item of scene.items) {
    if (t < item.at || (item.hideAt !== undefined && t >= item.hideAt)) {
      continue;
    }
    const p = progress(t, item.at, item.dur);
    const base = {
      role: item.role,
      fill: item.fill,
      fillOpacity: 0,
      opacity: 1,
      stroke: item.stroke ?? 2,
      dash: item.dash ?? false,
      noStroke: item.noStroke ?? false,
      r: item.r ?? 0,
      text: '',
      size: item.size ?? 16,
      anchor: item.anchor ?? 'middle',
    };
    if (item.kind === 'path') {
      const whole = p >= 1;
      const pts = whole ? item.pts : truncatePath(item.pts, item.closed ?? false, p);
      const drawn = item.noStroke ? item.pts : pts;
      items.push({ ...base, kind: 'path', pts: moved(item, t, drawn), closed: whole && (item.closed ?? false), fillOpacity: item.fill ? (item.fillOpacity ?? 0.4) * p : 0 });
    } else if (item.kind === 'circle') {
      items.push({ ...base, kind: 'circle', pts: moved(item, t, [pt(item.pts, 0)]), closed: false, opacity: p, fillOpacity: item.fill ? (item.fillOpacity ?? 0.4) : 0 });
    } else if (item.kind === 'text') {
      items.push({ ...base, kind: 'text', pts: moved(item, t, [pt(item.pts, 0)]), closed: false, opacity: p, text: item.text ? item.text[lang] : '' });
    } else {
      const at = pointAlong(item.pts, false, p * pathLength(item.pts, false));
      items.push({ ...base, kind: 'circle', pts: moved(item, t, [at]), closed: false, r: item.r ?? 5, fill: item.fill ?? item.role, fillOpacity: 1, noStroke: true });
    }
  }
  return { w: scene.w, h: scene.h, items };
}

/** The finished picture (what a reader who skips the animation sees). */
export const finalFrame = (scene: Scene, lang: Lang): Frame => frameAt(scene, scene.duration + 1, lang);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const f = (n: number) => String(Math.round(n * 100) / 100);

/** A frame as SVG text. Used by golden tests and any non-React renderer. */
export function toSvg(frame: Frame, colors: Record<Role, string>): string {
  const body = frame.items.map(i => {
    const stroke = i.noStroke ? 'none' : colors[i.role];
    const fill = i.fill ? colors[i.fill] : 'none';
    const [x0, y0] = pt(i.pts, 0);
    if (i.kind === 'text') {
      return `<text x="${f(x0)}" y="${f(y0)}" font-size="${i.size}" text-anchor="${i.anchor}" fill="${colors[i.role]}" opacity="${f(i.opacity)}">${esc(i.text)}</text>`;
    }
    if (i.kind === 'circle') {
      const dash = i.dash ? ' stroke-dasharray="6 4"' : '';
      return `<circle cx="${f(x0)}" cy="${f(y0)}" r="${f(i.r)}" fill="${fill}" fill-opacity="${f(i.fillOpacity)}" stroke="${stroke}" stroke-width="${i.stroke}"${dash} opacity="${f(i.opacity)}"/>`;
    }
    const points = i.pts.map(p => `${f(p[0])},${f(p[1])}`).join(' ');
    const tag = i.closed ? 'polygon' : 'polyline';
    const dash = i.dash ? ' stroke-dasharray="6 4"' : '';
    return `<${tag} points="${points}" fill="${fill}" fill-opacity="${f(i.fillOpacity)}" stroke="${stroke}" stroke-width="${i.stroke}"${dash} stroke-linejoin="round" stroke-linecap="round"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${frame.w} ${frame.h}">${body.join('')}</svg>`;
}
