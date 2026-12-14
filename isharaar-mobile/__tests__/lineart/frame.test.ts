import { Draw } from '@/lineart/draw';
import { finalFrame, frameAt, toSvg } from '@/lineart/frame';
import type { Role } from '@/lineart/scene';

const COLORS: Record<Role, string> = { ink: '#000', grid: '#ccc', primary: '#00f', accent: '#f60', tint: '#eef', glow: '#fe8' };

function scene() {
  const d = new Draw();
  d.line([0, 0], [100, 0], { at: 1, dur: 2 });
  d.poly([[0, 10], [10, 10], [10, 20]], { fill: 'tint', at: 0, dur: 1, hideAt: 4 });
  d.text([50, 50], { en: 'area', hi: 'क्षेत्रफल' }, { at: 2, dur: 1 });
  d.dot([[0, 100], [100, 100]], { at: 0, dur: 2, r: 5 });
  d.line([0, 200], [10, 200], { at: 0, dur: 0.1, move: { at: 1, dur: 1, translate: [20, 0] } });
  return d.build();
}

describe('frameAt', () => {
  it('shows nothing before an item starts and draws lines on over their duration', () => {
    const s = scene();
    expect(frameAt(s, 0.5, 'en').items.map(i => i.kind)).toEqual(['path', 'circle', 'path']);
    const half = frameAt(s, 2, 'en').items.find(i => i.pts.length === 2 && i.pts[0]?.[1] === 0);
    expect(half?.pts[1]).toEqual([50, 0]);
  });

  it('removes an item at its hide time and fills a closed shape gradually', () => {
    const s = scene();
    const mid = frameAt(s, 0.5, 'en').items.find(i => i.fill === 'tint');
    expect(mid?.closed).toBe(false);
    expect(mid?.fillOpacity).toBeGreaterThan(0);
    expect(frameAt(s, 1.5, 'en').items.find(i => i.closed)?.fillOpacity).toBeCloseTo(0.4);
    expect(frameAt(s, 4, 'en').items.some(i => i.fill === 'tint')).toBe(false);
  });

  it('writes text in the chosen language and travels a dot along its path', () => {
    const s = scene();
    expect(frameAt(s, 3, 'en').items.find(i => i.kind === 'text')?.text).toBe('area');
    expect(frameAt(s, 3, 'hi').items.find(i => i.kind === 'text')?.text).toBe('क्षेत्रफल');
    const dot = frameAt(s, 1, 'en').items.find(i => i.kind === 'circle');
    expect(dot?.pts[0]?.[0]).toBeCloseTo(50);
  });

  it('moves an item by an eased fraction of its translation', () => {
    const s = scene();
    const moved = (t: number) => frameAt(s, t, 'en').items.find(i => i.pts[0]?.[1] === 200)?.pts[0]?.[0];
    expect(moved(0.5)).toBe(0);
    expect(moved(1.5)).toBeCloseTo(10);
    expect(moved(5)).toBeCloseTo(20);
  });

  it('is pure: the same time always gives the same frame', () => {
    const s = scene();
    expect(frameAt(s, 1.7, 'en')).toEqual(frameAt(s, 1.7, 'en'));
  });

  it('reports when everything has finished', () => {
    const s = scene();
    expect(s.duration).toBe(4);
    expect(finalFrame(s, 'en').items.some(i => i.fill === 'tint')).toBe(false);
  });
});

describe('toSvg', () => {
  it('writes a frame as SVG with the palette applied', () => {
    const d = new Draw(100, 50);
    d.poly([[0, 0], [10, 0], [10, 10]], { fill: 'tint', role: 'accent', dur: 0 });
    d.text([5, 5], 'A < B', { dur: 0 });
    expect(toSvg(finalFrame(d.build(), 'en'), COLORS)).toBe(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 50">' +
        '<polygon points="0,0 10,0 10,10" fill="#eef" fill-opacity="0.4" stroke="#f60" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<text x="5" y="5" font-size="16" text-anchor="middle" fill="#000" opacity="1">A &lt; B</text>' +
        '</svg>',
    );
  });

  it('draws dashed circles with stroke-dasharray', () => {
    const d = new Draw(100, 100);
    d.circle([50, 50], 20, { dash: true, dur: 0 });
    expect(toSvg(finalFrame(d.build(), 'en'), COLORS)).toContain('stroke-dasharray="6 4"');
  });
});
