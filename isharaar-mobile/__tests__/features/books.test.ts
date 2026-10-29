import type { PageWord } from '@/data/repositories/booksRepo';
import { detectBookLanguage } from '@/features/books/detectLanguage';
import { hitTestWord } from '@/features/books/hitTest';
import { importPercent } from '@/features/books/importProgress';
import { clampZoom, MAX_ZOOM, MIN_ZOOM, pinchZoom, touchDistance, zoomedPageWidth } from '@/features/books/zoom';

const w = (
  text: string,
  x: number,
  y: number,
  width = 60,
  height = 20,
): PageWord => ({ text, x, y, width, height });

describe('hitTestWord', () => {
  const words = [w('Rama', 100, 100), w('was', 170, 100), w('happy', 100, 200)];

  it('finds the word under the finger', () => {
    expect(hitTestWord(words, 120, 110, 1)?.text).toBe('Rama');
    expect(hitTestWord(words, 190, 110, 1)?.text).toBe('was');
  });

  it('forgives a slightly missed tap, scaled to the screen', () => {
    // 8 px left of "happy": inside the 10 dp slop at 1 px/dp, outside it at 0.5 px/dp (5 px).
    expect(hitTestWord(words, 92, 210, 1)?.text).toBe('happy');
    expect(hitTestWord(words, 92, 210, 0.5)).toBeNull();
  });

  it('prefers the word actually touched over a neighbour whose slop overlaps', () => {
    // "Rama" ends at x=160 and "was" starts at x=170, so the slop zones overlap in between.
    expect(hitTestWord(words, 158, 110, 1)?.text).toBe('Rama'); // inside Rama
    expect(hitTestWord(words, 172, 110, 1)?.text).toBe('was'); // inside was
    expect(hitTestWord(words, 162, 110, 1)?.text).toBe('Rama'); // 2 px from Rama, 8 from was
    expect(hitTestWord(words, 168, 110, 1)?.text).toBe('was'); // 8 px from Rama, 2 from was
  });

  it('is not fooled by a long word beside a short one', () => {
    const mixed = [w('a', 100, 100, 10), w('extraordinarily', 115, 100, 200)];
    expect(hitTestWord(mixed, 150, 110, 1)?.text).toBe('extraordinarily'); // inside the long word
    expect(hitTestWord(mixed, 105, 110, 1)?.text).toBe('a');
  });

  it('returns null on empty space and for an empty page', () => {
    expect(hitTestWord(words, 500, 500, 1)).toBeNull();
    expect(hitTestWord([], 100, 100, 1)).toBeNull();
  });
});

describe('detectBookLanguage', () => {
  const english =
    'Rama was the son of a king and he was in the forest with his brother and they said that it is good'.split(
      ' ',
    );
  const hindi =
    'जिज्ञासा विज्ञान की पाठ्यपुस्तक कक्षा वाह यह कितना आश्चर्यजनक है'.split(
      ' ',
    );

  it('recognises English prose', () => {
    expect(detectBookLanguage([english, english])).toBe('en');
  });

  it('treats Devanagari (and OCR noise from it) as not English', () => {
    expect(detectBookLanguage([hindi, hindi, hindi, hindi])).toBe('other');
    expect(
      detectBookLanguage([['xx', 'Wl', 'llll', ...hindi].concat(hindi, hindi)]),
    ).toBe('other');
  });

  it('needs enough text to decide, and pools pages so a poem page does not flip it', () => {
    expect(detectBookLanguage([['Hello', 'world']])).toBe('other');
    const poem =
      'Twinkle shimmer golden meadow sparkle whisper lantern silver river blossom'.split(
        ' ',
      );
    expect(detectBookLanguage([poem, poem, english, english])).toBe('en');
    expect(detectBookLanguage([])).toBe('other');
  });
});

describe('zoom', () => {
  it('scales with the distance between two fingers', () => {
    expect(pinchZoom(1, 100, 200)).toBe(2);
    expect(pinchZoom(2, 200, 100)).toBe(1);
    expect(touchDistance({ pageX: 0, pageY: 0 }, { pageX: 3, pageY: 4 })).toBe(5);
  });

  it('never goes below 1× or above the maximum', () => {
    expect(pinchZoom(1, 200, 50)).toBe(MIN_ZOOM);
    expect(pinchZoom(2, 100, 1000)).toBe(MAX_ZOOM);
    expect(clampZoom(Number.NaN)).toBe(MIN_ZOOM);
    expect(pinchZoom(1.5, 0, 80)).toBe(1.5);
  });

  it('settles on 5% steps and whole-pixel page widths', () => {
    expect(clampZoom(1.62)).toBe(1.6);
    expect(zoomedPageWidth(360, 1)).toBe(360);
    expect(zoomedPageWidth(360, 1.6)).toBe(576);
    expect(zoomedPageWidth(411, 2.2)).toBe(904);
  });
});

describe('importPercent', () => {
  it('reports whole percentages and never goes past 100', () => {
    expect(importPercent(0, 1000)).toBe(0);
    expect(importPercent(250, 1000)).toBe(25);
    expect(importPercent(999, 1000)).toBe(99);
    expect(importPercent(1200, 1000)).toBe(100);
  });

  it('is unknown (null) when the size is not known or the numbers are invalid', () => {
    expect(importPercent(50, 0)).toBeNull();
    expect(importPercent(-1, 100)).toBeNull();
    expect(importPercent(Number.NaN, 100)).toBeNull();
  });
});
