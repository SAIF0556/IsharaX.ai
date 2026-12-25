import { describeChapter } from '../../_support/chapterChecks';
import {
  ANITA,
  CABLE,
  CHAPTER_5,
  CLOTH,
  HEIGHT_IN,
  RACE,
  ROAD,
  RODS,
  ROPES,
  SAJI,
  SANCHI,
  SARIS,
  SHIRT,
  STATIONS,
  STATUES,
  anitaThreadCm,
  between,
  cmMm,
  doubledToUnity,
  fmt,
  footCm,
  ftIn,
  kmM,
  marks,
  mCm,
  ropesFor,
  sign,
  statuePair,
  toCm,
} from '@/lineart/lessons/class5/maths/ch5';

describeChapter(CHAPTER_5);

describe('class 5 maths chapter 5 facts', () => {
  it('writes lengths in two units', () => {
    expect(kmM(8100)).toEqual({ en: '8 km 100 m', hi: '8 कि.मी. 100 मी.' });
    expect(mCm(4625).en).toBe('46 m 25 cm');
    expect(mCm(600).en).toBe('6 m');
    expect(cmMm(36).en).toBe('3 cm 6 mm');
    expect(kmM(552).en).toBe('552 m');
    expect(ftIn(54).en).toBe('4 ft 6 in');
    expect(fmt('{} and {}', '{} और {}', kmM(1000), 5)).toEqual({ en: '1 km and 5', hi: '1 कि.मी. और 5' });
  });

  it('saris and stoles: each cm length equals its m and cm pair (p. 57)', () => {
    SARIS.forEach(([cm, m, rest]) => expect(m * 100 + rest).toBe(cm));
  });

  it('Ritika compares rods (p. 58): <, >, <, =, =', () => {
    expect(RODS.map(([a, b]) => sign(toCm(a), toCm(b)))).toEqual(['<', '>', '<', '=', '=']);
  });

  it('tallest statues (p. 58)', () => {
    const unity = STATUES[0]?.m ?? 0;
    expect(unity - (STATUES[3]?.m ?? 0)).toBe(89);
    expect(statuePair(true).map(i => STATUES[i]?.name.en)).toEqual(['Statue of Liberty', 'The Motherland Calls']);
    expect(statuePair(false).map(i => STATUES[i]?.name.en)).toEqual(['Statue of Unity', 'Christ the Redeemer']);
    expect(STATUES[doubledToUnity]?.name.en).toBe('The Motherland Calls');
  });

  it('ropes for 1 km and the 3 km race (p. 59-60)', () => {
    expect(ROPES.map(ropesFor)).toEqual([2, 4, 5, 10]);
    expect(ropesFor(10)).toBe(100);
    expect(marks(RACE.water)).toEqual([500, 1000, 1500, 2000, 2500, 3000]);
    expect(marks(RACE.child)).toHaveLength(10);
    expect(marks(RACE.flag)).toHaveLength(60);
  });

  it('Vivek Express (p. 61)', () => {
    expect(STATIONS[STATIONS.length - 1]?.km).toBe(4187);
    expect(between('Vijayawada JN', 'Jalpaiguri Road')).toBe(1817);
    expect(between('Vijayawada JN', 'Visakhapatnam')).toBe(350);
    expect(between('Guwahati', 'Dimapur')).toBe(250);
    expect(between('Bhubaneswar', 'Jalpaiguri Road')).toBe(1024);
    expect(between('Guwahati', 'Coimbatore JN')).toBe(3119);
  });

  it('adding, subtracting, multiplying and dividing lengths (p. 64-67)', () => {
    expect(kmM(SAJI[0] + SAJI[1]).en).toBe('8 km 100 m');
    expect(mCm(CABLE.have - CABLE.used).en).toBe('46 m 25 cm');
    expect(kmM(SANCHI.far - SANCHI.fall).en).toBe('30 km 800 m');
    expect(SHIRT.cm * SHIRT.children).toBe(3600);
    expect(CLOTH.rupees / CLOTH.m).toBe(20);
    expect(kmM(ROAD.m / ROAD.days).en).toBe('2 km 100 m');
    expect(anitaThreadCm).toBe(1000);
    expect((anitaThreadCm / 100) * ANITA.perMetre).toBe(500);
  });

  it('inches and feet (p. 68)', () => {
    expect(footCm).toBe(30);
    expect(HEIGHT_IN).toBe(54);
  });
});
