import type { Draw } from '@/lineart/draw';
import { View, centroid, cornerNames, equation, place, rectCorners, rigidFit } from '@/lineart/gen/shapes';
import { polygonArea } from '@/lineart/geometry';
import { pick } from '@/lineart/lessons/perimeter';
import { step, type Lesson } from '@/lineart/lessons/types';
import { q } from '@/lineart/lessons/units';
import { both, type Bi, type Pt } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

/** Triangle on squared paper (5 by 4) and the general triangle (base 8, height 5), as the pictures draw them. */
export const GRID = { w: 5, h: 4 };
export const BASE = 8;
export const HEIGHT = 5;
const STAYS: Bi = { en: 'stays the same', hi: 'वही रहता है' };
const GROWS: Bi = { en: 'grows', hi: 'बढ़ता है' };
const SHRINKS: Bi = { en: 'shrinks', hi: 'घटता है' };

/** Compares the area with the top corner at the start and at the end of the slide. */
function slideChange(): Bi {
  const area = (x: number) => Math.abs(polygonArea([[0, HEIGHT], [BASE, HEIGHT], [x, 0]]));
  const d = area(7) - area(1);
  return d > 1e-9 ? GROWS : d < -1e-9 ? SHRINKS : STAYS;
}

const halfRectangle: Lesson = {
  id: 'triangle-half-rectangle',
  section: 'triangle',
  title: cap('A diagonal cuts a rectangle in half', 'विकर्ण आयत को आधा बाँटता है'),
  steps: (() => {
    const W = 6;
    const H = 4;
    // Smaller than the full picture: when a triangle turns about the centre it sweeps a circle, which must stay on the page.
    const view = () => new View(W, H, { x: 80, y: 48, w: 160, h: 108 });
    const corners = () => place(view(), rectCorners(0, 0, W, H));
    return [
      step(
        'diagonal',
        cap(
          'Draw a diagonal of a rectangle. It cuts the rectangle into two triangles.',
          'आयत का एक विकर्ण खींचिए। वह आयत को दो त्रिभुजों में बाँट देता है।',
        ),
        d => {
          const [a, b, c, dd] = corners();
          d.poly([a, b, c, dd], { fill: 'tint', fillOpacity: 0.5 });
          cornerNames(d, [a, b, c, dd], 'ABCD', 13, { at: 0.3 });
          d.line(a, c, { role: 'accent', stroke: 4, at: 0.6, dur: 1 });
        },
        ['rectangle', 'diagonal', 'triangle'],
      ),
      step(
        'cover',
        cap(
          'Turn one triangle around. It covers the other exactly, so the two triangles have the same area.',
          'एक त्रिभुज को घुमाइए। वह दूसरे को पूरी तरह ढक लेता है, इसलिए दोनों त्रिभुजों का क्षेत्रफल एक समान है।',
        ),
        d => {
          const [a, b, c, dd] = corners();
          d.poly([a, b, c], { fill: 'primary', fillOpacity: 0.3, stroke: 3 });
          d.poly([a, c, dd], { fill: 'tint', fillOpacity: 0.5, stroke: 2 });
          cornerNames(d, [a, b, c, dd], 'ABCD', 13, { at: 0, dur: 0.1 });
          const move = rigidFit([a, c, dd], [a, b, c], 0.8, 1.8);
          if (!move) {
            throw new Error('the two halves of a rectangle must be congruent');
          }
          d.poly([a, c, dd], { fill: 'glow', fillOpacity: 0.85, stroke: 3, role: 'accent', at: 0.6, dur: 0.2, move });
        },
        ['rectangle', 'triangle'],
      ),
      step(
        'half',
        cap(
          'Each triangle is half of the rectangle: ½ × 24 = 12 square units. A square works the same way.',
          'हर त्रिभुज आयत का आधा है: ½ × 24 = 12 वर्ग इकाई। वर्ग के लिए भी यही सच है।',
        ),
        d => {
          const [a, b, c, dd] = corners();
          d.grid(view(), 0, 0, W, H, { at: 0 });
          d.poly([a, b, c, dd], { stroke: 3, dur: 0.3 });
          d.poly([a, b, c], { fill: 'primary', fillOpacity: 0.35, stroke: 2, at: 0.3 });
          d.text(centroid([a, b, c]), '12', { size: 22, at: 0.8 });
          d.text(centroid([a, c, dd]), '12', { size: 22, at: 0.8 });
          // Two lines: on one line this working ran off both edges of the picture.
          d.text([160, 200], { en: 'rectangle: 6 × 4 = 24', hi: 'आयत: 6 × 4 = 24' }, { at: 1.2, size: 17 });
          d.text([160, 224], { en: 'each triangle: ½ × 24 = 12', hi: 'हर त्रिभुज: ½ × 24 = 12' }, { at: 1.5, size: 17 });
        },
        ['area', 'triangle'],
        pick(cap('What is the area of one triangle?', 'एक त्रिभुज का क्षेत्रफल कितना है?'), [q((W * H) / 2, 'squnit'), q(W * H, 'squnit'), q(W + H, 'squnit')], q((W * H) / 2, 'squnit'), cap('Each triangle is half of the 6 × 4 rectangle.', 'हर त्रिभुज 6 × 4 के आयत का आधा है।')),
      ),
    ];
  })(),
};

const onGrid: Lesson = {
  id: 'triangle-on-grid',
  section: 'triangle',
  title: cap('Area of a triangle on a grid', 'ग्रिड पर त्रिभुज का क्षेत्रफल'),
  steps: (() => {
    const view = () => new View(5, 4, { x: 50, y: 34, w: 220, h: 144 });
    return [
      step(
        'complete',
        cap(
          'Draw triangle BAD on squared paper, then complete the rectangle ABCD around it.',
          'वर्गांकित कागज पर त्रिभुज BAD बनाइए, फिर उसके चारों ओर आयत ABCD पूरा कीजिए।',
        ),
        d => {
          const v = view();
          d.grid(v, 0, 0, 5, 4, { at: 0 });
          const [a, b, c, dd] = place(v, rectCorners(0, 0, 5, 4));
          d.poly([b, a, dd], { fill: 'primary', fillOpacity: 0.35, stroke: 4, role: 'accent', at: 0.4, dur: 1 });
          d.poly([a, b, c, dd], { dash: true, stroke: 2, at: 1.6, dur: 1 });
          cornerNames(d, [a, b, c, dd], 'ABCD', 13, { at: 1.4 });
        },
        ['triangle', 'rectangle'],
      ),
      step(
        'half',
        cap(
          'Rectangle ABCD has area 5 × 4 = 20 square units. Triangle BAD is half of it: 10 square units.',
          'आयत ABCD का क्षेत्रफल 5 × 4 = 20 वर्ग इकाई है। त्रिभुज BAD उसका आधा है: 10 वर्ग इकाई।',
        ),
        d => {
          const v = view();
          d.grid(v, 0, 0, 5, 4, { at: 0 });
          const [a, b, c, dd] = place(v, rectCorners(0, 0, 5, 4));
          d.poly([a, b, c, dd], { stroke: 2, dur: 0.3 });
          d.poly([b, a, dd], { fill: 'primary', fillOpacity: 0.4, stroke: 4, role: 'accent', at: 0.2 });
          cornerNames(d, [a, b, c, dd], 'ABCD', 13, { at: 0.2 });
          equation(d, { en: '20 ÷ 2 = 10 square units', hi: '20 ÷ 2 = 10 वर्ग इकाई' }, 0.8);
        },
        ['triangle', 'area'],
        pick(cap('What is the area of triangle BAD?', 'त्रिभुज BAD का क्षेत्रफल कितना है?'), [q((GRID.w * GRID.h) / 2, 'squnit'), q(GRID.w * GRID.h, 'squnit'), q(GRID.w + GRID.h, 'squnit')], q((GRID.w * GRID.h) / 2, 'squnit'), cap('It is half of rectangle ABCD: 20 ÷ 2.', 'यह आयत ABCD का आधा है: 20 ÷ 2।')),
      ),
    ];
  })(),
};

const general: Lesson = {
  id: 'triangle-general',
  section: 'triangle',
  title: cap('Area of any triangle', 'किसी भी त्रिभुज का क्षेत्रफल'),
  steps: (() => {
    // Rectangle ABCD is 8 wide and 5 tall; E is on the top side, F is straight below it.
    // Small enough that F, the base label and the equation each get their own row below the rectangle.
    const view = () => new View(8, 5, { x: 64, y: 34, w: 192, h: 120 });
    const pts = () => {
      const v = view();
      return { a: v.p(0, 5), b: v.p(8, 5), c: v.p(8, 0), dd: v.p(0, 0), e: v.p(3, 0), f: v.p(3, 5) };
    };
    const names = (d: Draw, at: number, withF: boolean) => {
      const { a, b, c, dd, e, f } = pts();
      const tag = (p: Pt, s: string, dx: number, dy: number) => d.text([p[0] + dx, p[1] + dy], s, { at, size: 15 });
      tag(a, 'A', -12, 4);
      tag(b, 'B', 12, 4);
      tag(c, 'C', 12, -4);
      tag(dd, 'D', -12, -4);
      tag(e, 'E', 0, -10);
      if (withF) {
        tag(f, 'F', 0, 18);
      }
    };
    return [
      step(
        'triangle',
        cap(
          'Triangle ABE sits on side AB of rectangle ABCD, with E somewhere on the opposite side.',
          'त्रिभुज ABE आयत ABCD की भुजा AB पर बना है, और E सामने की भुजा पर कहीं स्थित है।',
        ),
        d => {
          const { a, b, c, dd, e } = pts();
          d.poly([a, b, c, dd], { stroke: 2, dur: 0.5 });
          d.poly([a, b, e], { fill: 'primary', fillOpacity: 0.35, stroke: 4, role: 'accent', at: 0.5, dur: 0.8 });
          names(d, 0.3, false);
        },
        ['triangle', 'rectangle'],
      ),
      step(
        'split',
        cap(
          'Draw EF straight down. It splits the rectangle into two rectangles, AFED and BFEC, and the triangle into two right triangles.',
          'E से सीधी रेखा EF खींचिए। इससे आयत दो आयतों AFED और BFEC में और त्रिभुज दो समकोण त्रिभुजों में बँट जाता है।',
        ),
        d => {
          const { a, b, c, dd, e, f } = pts();
          d.poly([a, b, c, dd], { stroke: 2, dur: 0.2 });
          d.poly([a, b, e], { fill: 'primary', fillOpacity: 0.3, stroke: 3, role: 'accent', dur: 0.2 });
          d.line(e, f, { dash: true, stroke: 3, role: 'accent', at: 0.4, dur: 1 });
          names(d, 0, true);
        },
        ['triangle', 'rectangle'],
      ),
      step(
        'halves',
        cap(
          'Triangle AEF is half of rectangle AFED, and triangle BEF is half of rectangle BFEC.',
          'त्रिभुज AEF आयत AFED का आधा है, और त्रिभुज BEF आयत BFEC का आधा है।',
        ),
        d => {
          const { a, b, c, dd, e, f } = pts();
          d.poly([a, b, c, dd], { stroke: 2, dur: 0.2 });
          d.line(e, f, { dash: true, stroke: 2, dur: 0.2 });
          d.poly([a, f, e], { fill: 'primary', fillOpacity: 0.4, stroke: 3, role: 'accent', at: 0.3, dur: 0.6 });
          d.poly([f, b, e], { fill: 'glow', fillOpacity: 0.7, stroke: 3, role: 'accent', dash: true, at: 1.2, dur: 0.6 });
          d.text(centroid([a, f, e]), '½', { at: 0.9, size: 22 });
          d.text(centroid([f, b, e]), '½', { at: 1.8, size: 22 });
          names(d, 0, true);
          equation(d, both('½ × 3 × 5 = 7.5  ·  ½ × 5 × 5 = 12.5'), 2.2, { size: 17 });
        },
        ['triangle', 'rectangle'],
      ),
      step(
        'half-of-all',
        cap(
          'Together: 7.5 + 12.5 = 20, which is half of the whole rectangle (8 × 5 = 40). Area of a triangle = ½ × base × height.',
          'दोनों मिलाकर: 7.5 + 12.5 = 20, जो पूरे आयत (8 × 5 = 40) का आधा है। त्रिभुज का क्षेत्रफल = ½ × आधार × ऊँचाई।',
        ),
        d => {
          const { a, b, c, dd, e, f } = pts();
          d.poly([a, b, c, dd], { stroke: 2, dur: 0.2 });
          d.poly([a, b, e], { fill: 'primary', fillOpacity: 0.4, stroke: 4, role: 'accent', at: 0.2, dur: 0.6 });
          d.line(e, f, { dash: true, stroke: 3, role: 'accent', at: 0.8, dur: 0.3 });
          d.text([(a[0] + b[0]) / 2, a[1] + 40], { en: 'base AB = 8', hi: 'आधार AB = 8' }, { at: 1, size: 16, role: 'primary' });
          // Low down, where the triangle is wide enough for the words between EF and EB.
          d.text([f[0] + 8, e[1] + (f[1] - e[1]) * 0.74], { en: 'height 5', hi: 'ऊँचाई 5' }, { at: 1.2, size: 15, role: 'primary', anchor: 'start' });
          names(d, 0, true);
          equation(d, { en: '½ × 8 × 5 = 20 square units', hi: '½ × 8 × 5 = 20 वर्ग इकाई' }, 1.6);
        },
        ['triangle', 'area', 'base', 'height'],
        pick(cap('What is the area of triangle ABE?', 'त्रिभुज ABE का क्षेत्रफल कितना है?'), [q((BASE * HEIGHT) / 2, 'squnit'), q(BASE * HEIGHT, 'squnit'), q(BASE + HEIGHT, 'squnit')], q((BASE * HEIGHT) / 2, 'squnit'), cap('½ × base × height = ½ × 8 × 5.', '½ × आधार × ऊँचाई = ½ × 8 × 5।')),
      ),
    ];
  })(),
};

const slide: Lesson = {
  id: 'triangle-slide-apex',
  section: 'triangle',
  title: cap('Different triangles, same area', 'अलग-अलग त्रिभुज, एक ही क्षेत्रफल'),
  steps: [
    step(
      'slide',
      cap(
        'Keep the base and the height the same and slide the top corner along the line. The shape changes but the area stays 20 square units.',
        'आधार और ऊँचाई वही रखकर ऊपरी कोने को रेखा पर खिसकाइए। आकृति बदलती है, पर क्षेत्रफल 20 वर्ग इकाई ही रहता है।',
      ),
      d => {
        const v = new View(8, 5, { x: 36, y: 22, w: 248, h: 160 });
        const a = v.p(0, 5);
        const b = v.p(8, 5);
        d.line(v.p(0, 0), v.p(8, 0), { dash: true, stroke: 2, dur: 0.4 });
        d.line(a, b, { stroke: 3, dur: 0.4 });
        const apexes = [1, 3, 5, 7];
        apexes.forEach((x, i) => {
          const e = v.p(x, 0);
          const at = 0.5 + i * 1.5;
          const last = i === apexes.length - 1;
          const world: Pt[] = [[0, 5], [8, 5], [x, 0]];
          const area = polygonArea(world);
          d.poly([a, b, e], { fill: i % 2 ? 'glow' : 'primary', fillOpacity: 0.45, stroke: 4, role: 'accent', dash: i % 2 === 1, at, hideAt: last ? undefined : at + 1.5, dur: 0.5 });
          d.text([160, 214], { en: `area = ½ × 8 × 5 = ${area}`, hi: `क्षेत्रफल = ½ × 8 × 5 = ${area}` }, { at: at + 0.3, hideAt: last ? undefined : at + 1.5, size: 17 });
        });
      },
      ['triangle', 'area'],
      pick(cap('As the top corner slides, the area...', 'ऊपरी कोना खिसकने पर क्षेत्रफल...'), [STAYS, GROWS, SHRINKS], slideChange(), cap('Base and height stay 8 and 5, so the area stays ½ × 8 × 5.', 'आधार 8 और ऊँचाई 5 वही रहते हैं, इसलिए क्षेत्रफल ½ × 8 × 5 ही रहता है।')),
    ),
  ],
};

const composite: Lesson = {
  id: 'triangle-composite',
  section: 'triangle',
  title: cap('Shapes made of rectangles and triangles', 'आयतों और त्रिभुजों से बनी आकृतियाँ'),
  steps: (() => {
    const view = () => new View(6, 7, { x: 80, y: 20, w: 160, h: 170 });
    const roof = (v: View): Pt[] => [v.p(0, 3), v.p(6, 3), v.p(3, 0)];
    const body = (v: View): Pt[] => [v.p(0, 3), v.p(6, 3), v.p(6, 7), v.p(0, 7)];
    return [
      step(
        'shape',
        cap(
          'To find the area of this house shape, divide it into a rectangle and a triangle.',
          'इस घर जैसी आकृति का क्षेत्रफल ज्ञात करने के लिए उसे एक आयत और एक त्रिभुज में बाँटिए।',
        ),
        d => {
          const v = view();
          d.poly([v.p(0, 3), v.p(0, 7), v.p(6, 7), v.p(6, 3), v.p(3, 0)], { fill: 'tint', fillOpacity: 0.6, stroke: 3 });
          d.line(v.p(0, 3), v.p(6, 3), { dash: true, role: 'accent', stroke: 3, at: 0.7, dur: 0.8 });
        },
        ['area', 'triangle', 'rectangle'],
      ),
      step(
        'parts',
        cap(
          'The rectangle is 6 × 4 = 24. The triangle has base 6 and height 3: ½ × 6 × 3 = 9.',
          'आयत का क्षेत्रफल 6 × 4 = 24 है। त्रिभुज का आधार 6 और ऊँचाई 3 है: ½ × 6 × 3 = 9।',
        ),
        d => {
          const v = view();
          d.poly(body(v), { fill: 'primary', fillOpacity: 0.3, stroke: 3 });
          d.poly(roof(v), { fill: 'glow', fillOpacity: 0.7, stroke: 3, role: 'accent', at: 0.5 });
          d.text(centroid(body(v)), '6 × 4 = 24', { at: 0.4, size: 18 });
          d.text(centroid(roof(v)), '9', { at: 0.9, size: 20 });
          d.text(v.p(5, 1.6), '½ × 6 × 3', { at: 1.1, size: 15, anchor: 'start' });
        },
        ['area', 'triangle', 'rectangle'],
      ),
      step(
        'total',
        cap(
          'Add the two parts: 24 + 9 = 33 square units.',
          'दोनों भागों को जोड़िए: 24 + 9 = 33 वर्ग इकाई।',
        ),
        d => {
          const v = view();
          d.poly([v.p(0, 3), v.p(0, 7), v.p(6, 7), v.p(6, 3), v.p(3, 0)], { fill: 'tint', fillOpacity: 0.6, stroke: 3 });
          d.text(v.p(3, 4.8), both('24 + 9'), { size: 20, at: 0.3 });
          equation(d, q(33, 'squnit'), 0.8);
        },
        ['area'],
      ),
    ];
  })(),
};

export const TRIANGLE_LESSONS: Lesson[] = [halfRectangle, onGrid, general, slide, composite];
