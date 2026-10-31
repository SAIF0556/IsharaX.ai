import { frameAt } from '@/lineart/frame';
import { factorPairs, isConnected, polygonArea, polyominoPerimeter, type Cell } from '@/lineart/geometry';
import { CHAPTER_6, SECTIONS, chapterByNumber, lessonById, lessonsIn } from '@/lineart/lessons';
import { AREA_LESSONS, HOUSE, HOUSE_HEIGHT, HOUSE_WIDTH, TANGRAM, TRACED, TRACED_COLS, TRACED_ROWS, classifyCells } from '@/lineart/lessons/area';
import { C_SHAPE, NEW_SQUARE, NINE } from '@/lineart/lessons/more';
import { SECTION_ORDER } from '@/lineart/lessons/types';
import type { Lang, Pt } from '@/lineart/scene';
import { describeChapter } from './_support/chapterChecks';

const LANGS: Lang[] = ['en', 'hi'];
const DEVANAGARI = /[ऀ-ॿ]/;

describe('chapter 6 lessons', () => {
  it('cover every section of the chapter, with unique ids', () => {
    const ids = CHAPTER_6.map(l => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    SECTION_ORDER.forEach(section => expect(lessonsIn(section).length).toBeGreaterThan(0));
    expect(Object.keys(SECTIONS).sort()).toEqual([...SECTION_ORDER].sort());
    expect(CHAPTER_6.length).toBeGreaterThanOrEqual(30);
    expect(lessonById('area-tangram')?.section).toBe('area');
    expect(lessonById('nope')).toBeUndefined();
  });

  it('keep lessons in textbook order: perimeter, more or less, area, triangle', () => {
    const order = CHAPTER_6.map(l => SECTION_ORDER.indexOf(l.section));
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  CHAPTER_6.forEach(lesson => {
    describe(lesson.id, () => {
      it('has a title and captions in both languages', () => {
        expect(lesson.steps.length).toBeGreaterThan(0);
        LANGS.forEach(lang => expect(lesson.title[lang].trim()).not.toBe(''));
        expect(DEVANAGARI.test(lesson.title.hi)).toBe(true);
        lesson.steps.forEach(s => {
          LANGS.forEach(lang => {
            expect(s.caption[lang].trim()).not.toBe('');
            expect(s.caption[lang].length).toBeLessThanOrEqual(190);
            expect(s.caption[lang]).not.toMatch(/undefined|NaN|\[object/);
          });
          expect(DEVANAGARI.test(s.caption.hi)).toBe(true);
        });
        const stepIds = lesson.steps.map(s => s.id);
        expect(new Set(stepIds).size).toBe(stepIds.length);
      });

      it('draws every step inside the picture, within a sensible size and time', () => {
        lesson.steps.forEach(s => {
          const { scene } = s;
          expect(scene.items.length).toBeGreaterThan(0);
          expect(scene.items.length).toBeLessThanOrEqual(420);
          expect(scene.duration).toBeLessThanOrEqual(14);
          const times = [0, scene.duration / 3, (2 * scene.duration) / 3, scene.duration + 1];
          times.forEach(t => {
            LANGS.forEach(lang => {
              frameAt(scene, t, lang).items.forEach(i => {
                i.pts.forEach(([x, y]) => {
                  expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
                  expect(x).toBeGreaterThanOrEqual(-2);
                  expect(x).toBeLessThanOrEqual(scene.w + 2);
                  expect(y).toBeGreaterThanOrEqual(-2);
                  expect(y).toBeLessThanOrEqual(scene.h + 2);
                });
                if (i.kind === 'text') {
                  expect(i.text.trim()).not.toBe('');
                  expect(i.size).toBeGreaterThanOrEqual(11);
                }
              });
            });
          });
        });
      });

      it('shows its finished picture in the end', () => {
        lesson.steps.forEach(s => {
          const final = frameAt(s.scene, s.scene.duration + 1, 'en');
          expect(final.items.length).toBeGreaterThan(0);
        });
      });
    });
  });
});

describe('the numbers behind the pictures', () => {
  it('nine squares: smallest perimeter 12, largest 20, two different shapes with 18', () => {
    [NINE.compact, NINE.row, NINE.tail, NINE.arms].forEach(cells => {
      expect(cells).toHaveLength(9);
      expect(isConnected(cells)).toBe(true);
    });
    expect(polyominoPerimeter(NINE.compact)).toBe(12);
    expect(polyominoPerimeter(NINE.row)).toBe(20);
    expect(polyominoPerimeter(NINE.tail)).toBe(18);
    expect(polyominoPerimeter(NINE.arms)).toBe(18);
    expect(new Set(NINE.tail.map(c => c.join())).size).toBe(9);
    expect(new Set(NINE.arms.map(c => c.join())).size).toBe(9);
  });

  it('adding a square changes the perimeter by +2, 0 or -2 depending on the sides it touches', () => {
    const base = polyominoPerimeter(C_SHAPE);
    expect(base).toBe(16);
    const after = (extra: Cell) => polyominoPerimeter([...C_SHAPE, extra]);
    expect(after(NEW_SQUARE.one) - base).toBe(2);
    expect(after(NEW_SQUARE.two) - base).toBe(0);
    expect(after(NEW_SQUARE.three) - base).toBe(-2);
    [NEW_SQUARE.one, NEW_SQUARE.two, NEW_SQUARE.three].forEach(c => expect(C_SHAPE.some(o => o[0] === c[0] && o[1] === c[1])).toBe(false));
  });

  it('the tangram pieces have the stated areas and tile the 4 by 4 square exactly', () => {
    TANGRAM.forEach(p => expect(polygonArea(p.pts as Pt[])).toBeCloseTo(p.units));
    expect(TANGRAM.reduce((s, p) => s + polygonArea(p.pts as Pt[]), 0)).toBeCloseTo(16);
    expect(TANGRAM.reduce((s, p) => s + p.units, 0)).toBe(16);
    // Every sample point of the square lies in exactly one piece.
    const inside = (p: Pt, poly: Pt[]) => {
      const sign = (a: Pt, b: Pt) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
      const s = poly.map((a, i) => sign(a, poly[(i + 1) % poly.length] as Pt));
      return s.every(v => v > 1e-9) || s.every(v => v < -1e-9);
    };
    // Sample steps are not multiples of the piece edges, so no sample sits exactly on a shared side.
    for (let x = 0.037; x < 4; x += 0.1237) {
      for (let y = 0.051; y < 4; y += 0.1119) {
        expect(TANGRAM.filter(piece => inside([x, y], piece.pts as Pt[])).length).toBe(1);
      }
    }
    const unit = (name: string) => TANGRAM.find(p => p.name === name)?.units;
    expect(unit('D')).toBe(2 * (unit('C') as number));
    expect(unit('A')).toBe(unit('B'));
    expect(unit('C')).toBe(unit('E'));
  });

  it('the house plan: rooms tile the plot and match the textbook measures', () => {
    const cells = new Map<string, number>();
    HOUSE.forEach(r => {
      for (let x = r.x; x < r.x + r.w; x++) {
        for (let y = r.y; y < r.y + r.h; y++) {
          cells.set(`${x},${y}`, (cells.get(`${x},${y}`) ?? 0) + 1);
        }
      }
    });
    expect(cells.size).toBe(HOUSE_WIDTH * HOUSE_HEIGHT);
    expect([...cells.values()].every(n => n === 1)).toBe(true);
    const area = (name: string) => {
      const r = HOUSE.find(h => h.name.en === name);
      return (r?.w ?? 0) * (r?.h ?? 0);
    };
    expect(area('Master')).toBe(180);
    expect(area('Kitchen')).toBe(180);
    expect(area('Store')).toBe(70);
    expect(HOUSE.find(h => h.name.en === 'Hall')?.w).toBe(23);
    expect(HOUSE.reduce((s, r) => s + r.w * r.h, 0)).toBe(1050);
  });

  it('estimating by squares: every counting rule appears and the estimate is close to the true area', () => {
    const cells = classifyCells(TRACED, TRACED_COLS, TRACED_ROWS);
    const count = (k: string) => cells.filter(c => c.kind === k).length;
    expect([count('full'), count('more'), count('half'), count('less')]).toEqual([25, 8, 4, 5]);
    const estimate = count('full') + count('more') + count('half') / 2;
    expect(estimate).toBe(35);
    expect(Math.abs(estimate - polygonArea(TRACED as Pt[]))).toBeLessThan(1);
    const text = AREA_LESSONS.find(l => l.id === 'area-estimate')?.steps.map(s => s.caption.en).join(' ') ?? '';
    expect(text).toContain('25 + 8 + 4 × ½ = 35');
  });

  it('same area, different perimeter: the stated perimeters are right', () => {
    expect(factorPairs(24).map(([l, w]) => 2 * (l + w))).toEqual([50, 28, 22, 20]);
    expect(factorPairs(32).map(([l, w]) => 2 * (l + w))).toEqual([66, 36, 24]);
    const text = lessonById('area-same-perimeter-differs')?.steps.map(s => s.caption.en).join(' ') ?? '';
    expect(text).toContain('50, 28, 22 and 20');
    expect(text).toContain('66');
  });

  it('worked examples from the chapter come out as printed', () => {
    expect(2 * (12 + 8)).toBe(40);
    expect(4 * 75 * 3).toBe(900);
    expect(14 / 2 - 2).toBe(5);
    expect(55 - 20 - 14).toBe(21);
    expect(2 * (150 + 120) * 40).toBe(21600);
    expect(5 * (2 * (70 + 40))).toBe(1100);
    expect(7 * (2 * (60 + 30))).toBe(1260);
    expect(20 - 9).toBe(11);
    expect(120 - 4 * 16).toBe(56);
    expect(((500 * 200) / 100) * 8).toBe(8000);
    expect((100 * 50) / 25).toBe(200);
    expect(0.5 * 3 * 5 + 0.5 * 5 * 5).toBe(0.5 * 8 * 5);
    const all = CHAPTER_6.flatMap(l => l.steps.map(s => s.caption.en)).join('\n');
    ['= 40 cm', '= 900 m', '21 cm', '₹21,600', '1260 m', '= 56 square metres', '₹8,000', '200 trees', '= 33 square units'].forEach(s => expect(all).toContain(s));
  });
});

describe('chapter 6 quick checks', () => {
  const checked = CHAPTER_6.flatMap(l => l.steps.filter(s => s.check).map(s => ({ lesson: l.id, step: s.id, check: s.check! })));
  const answerOf = (lesson: string, step: string) => {
    const c = checked.find(x => x.lesson === lesson && x.step === step)?.check;
    return c ? c.options[c.answer] : undefined;
  };

  it('appear in at least 20 of the lessons', () => {
    expect(new Set(checked.map(c => c.lesson)).size).toBeGreaterThanOrEqual(20);
  });

  it('are valid in both languages', () => {
    checked.forEach(({ check }) => {
      expect(check.options.length).toBeGreaterThanOrEqual(2);
      expect(check.options.length).toBeLessThanOrEqual(4);
      expect(Number.isInteger(check.answer)).toBe(true);
      expect(check.answer).toBeGreaterThanOrEqual(0);
      expect(check.answer).toBeLessThan(check.options.length);
      LANGS.forEach(lang => {
        expect(check.question[lang].trim()).not.toBe('');
        expect(check.question[lang].length).toBeLessThanOrEqual(120);
        check.options.forEach(o => {
          expect(o[lang].trim()).not.toBe('');
          expect(o[lang].length).toBeLessThanOrEqual(40);
        });
        expect(new Set(check.options.map(o => o[lang])).size).toBe(check.options.length);
        expect(check.why?.[lang].trim()).toBeTruthy();
        expect(check.why?.[lang].length ?? 0).toBeLessThanOrEqual(160);
      });
      expect(DEVANAGARI.test(check.question.hi)).toBe(true);
      expect(DEVANAGARI.test(check.why?.hi ?? '')).toBe(true);
    });
  });

  it('have the answers printed in the textbook', () => {
    expect(answerOf('perimeter-laps', 'three-laps')?.en).toBe('900 m');
    expect(answerOf('perimeter-missing-side', 'rect-length')?.en).toBe('5 cm');
    expect(answerOf('perimeter-missing-side', 'tri-take-away')?.en).toBe('21 cm');
    expect(answerOf('perimeter-fence', 'cost')?.en).toBe('₹21,600');
    expect(answerOf('perimeter-race', 'compare')?.en).toBe('Toshi');
    expect(answerOf('area-carpet', 'left-over')?.en).toBe('11 sq m');
    expect(answerOf('area-flower-beds', 'rest')?.en).toBe('56 sq m');
    expect(answerOf('area-find-side', 'divide')?.en).toBe('12 m');
    expect(answerOf('area-how-many-fit', 'trees')?.en).toBe('200');
    expect(answerOf('area-cost', 'cost')?.en).toBe('₹8,000');
    expect(answerOf('area-floor-plan', 'total')?.en).toBe('1,050 sq ft');
    expect(answerOf('area-estimate', 'total')?.en).toBe('35 square units');
    expect(answerOf('area-same-perimeter-differs', 'twenty-four')?.en).toBe('6 × 4');
    expect(answerOf('add-square', 'three-sides')?.en).toBe('2 shorter');
    expect(answerOf('triangle-general', 'half-of-all')?.en).toBe('20 square units');
    expect(answerOf('triangle-slide-apex', 'slide')?.en).toBe('stays the same');
  });
});

// The generic rules every chapter follows (chapter 6 ids predate the chN- prefix, so no prefix is required).
const chapter6 = chapterByNumber(6);
if (!chapter6) {
  throw new Error('chapter 6 is missing');
}
describeChapter(chapter6, { idPrefix: '' });
