import { describeChapter } from './_support/chapterChecks';
import { clipLeft } from '@/lineart/gen/datahandling';
import {
  ABSENT,
  CHAPTER_4,
  CLASSES,
  EXPENSES,
  KITES,
  MOUNTAINS,
  POPULATION,
  PRESENT,
  RUNS,
  RUNS_SCALE,
  SHOES_SORTED,
  SHOE_SIZES,
  SLEEP,
  SPORTS,
  SPORTS_LIST,
  SWEETS,
  TICKETS,
  TIGERS,
  TRAFFIC,
  TRAVEL,
  WICKETS,
  expenseUnits,
  mayankSum,
  sleepChildren,
  sportCount,
  ticketScale,
  tigerMistakes,
  totalWickets,
} from '@/lineart/lessons/ch4';

describeChapter(CHAPTER_4);

const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

describe('the numbers behind the chapter 4 pictures', () => {
  it('4.1: Navya counts 31 answers and hockey is the favourite', () => {
    expect(SPORTS_LIST).toHaveLength(31);
    expect(SPORTS.map(s => [s, sportCount(s)])).toEqual([
      ['kabaddi', 6],
      ['pittu', 5],
      ['hockey', 8],
      ['badminton', 2],
      ['football', 4],
      ['cricket', 6],
    ]);
  });

  it("4.1: Mr Nilesh's sweets table (6, 9, 13, 3, 7)", () => {
    expect(SWEETS.map(s => s.n)).toEqual([6, 9, 13, 3, 7]);
    expect(sum(SWEETS.map(s => s.n))).toBe(38);
  });

  it("4.1: Ms Sandhya's shoe sizes in ascending order, as printed", () => {
    expect(SHOE_SIZES).toHaveLength(27);
    expect(SHOES_SORTED.join(', ')).toBe('3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 7');
    expect(Math.max(...SHOE_SIZES)).toBe(7);
    expect(Math.min(...SHOE_SIZES)).toBe(3);
    expect(SHOE_SIZES.filter(v => v === 5)).toHaveLength(10);
    expect(SHOE_SIZES.filter(v => v > 4)).toHaveLength(15);
  });

  it('4.2: pictographs and their keys', () => {
    expect(TRAVEL.map(t => t.n)).toEqual([4, 5, 11, 3, 7]);
    // Nandkishore: 5 × 10 = 50, 20 + 5 = 25, 4 × 10 = 40.
    expect(SLEEP.rows.map(r => sleepChildren(r.symbols))).toEqual([50, 25, 40]);
    // Lakhanpal's absentees and Zarina's key of 5 (6, 7, 4, 5, 6, 5, 6, 4 faces).
    expect(ABSENT).toEqual([3, 5, 4, 2, 0, 1, 5, 7]);
    expect(CLASSES[ABSENT.indexOf(Math.max(...ABSENT))]).toBe('VIII');
    expect(CLASSES[ABSENT.indexOf(0)]).toBe('V');
    expect(PRESENT.map(n => n / 5)).toEqual([6, 7, 4, 5, 6, 5, 6, 4]);
    expect(PRESENT.map(n => n / 10)).toEqual([3, 3.5, 2, 2.5, 3, 2.5, 3, 2]);
    // Maganbhai's kites: Rani needs 3 symbols; Poonam Ben (700) bought more than double Rani (600).
    const kite = (en: string) => KITES.rows.find(r => r.name.en === en)?.n ?? 0;
    expect(kite('Rani') / KITES.key).toBe(3);
    expect(kite('Poonam Ben')).toBeGreaterThan(2 * kite('Rani'));
    expect(kite('Jasmeet')).toBeGreaterThan(kite('Chaman'));
  });

  it('4.3: traffic, 1 unit = 100 vehicles', () => {
    const at = (h: string) => TRAFFIC.n[TRAFFIC.hours.indexOf(h as (typeof TRAFFIC.hours)[number])] ?? 0;
    expect(at('7–8')).toBe(1200);
    expect(at('8–9')).toBe(1000);
    expect(at('6–7')).toBe(150);
    expect(at('11–12')).toBe(600);
    expect(at('8–9') + at('9–10')).toBe(1800);
    expect(sum(TRAFFIC.n)).toBe(4450);
  });

  it('4.3: population in crores, 1 unit = 10 crore', () => {
    expect(POPULATION.crore).toEqual([36, 44, 54, 68, 84, 102]);
    expect(POPULATION.years).toEqual([1951, 1961, 1971, 1981, 1991, 2001]);
    expect((POPULATION.crore[5] ?? 0) - (POPULATION.crore[0] ?? 0)).toBe(66);
  });

  it("4.4: Smriti's runs with 1 unit = 10 runs", () => {
    expect(RUNS).toEqual([80, 50, 10, 100, 90, 0, 90, 50]);
    expect(Math.max(...RUNS) / RUNS_SCALE).toBe(10);
  });

  it("4.4: Imran's expenses, 1 unit = ₹200 (15, 17, 4, 2, 3, 6 units)", () => {
    expect(EXPENSES.rows.map(r => expenseUnits(r.rs))).toEqual([15, 17, 4, 2, 3, 6]);
    const rs = (en: string) => EXPENSES.rows.find(r => r.name.en === en)?.rs ?? 0;
    expect(rs('Electricity') * 2).toBe(rs('Education'));
    expect(rs('Education')).toBeLessThan(rs('Food') / 4);
  });

  it("4.4: Pooja's tickets: Vidisha 6 units and Jabalpur 5 units give 1 unit = 4 tickets", () => {
    expect(ticketScale()).toBe(4);
    expect((TICKETS.n[1] ?? 0) / ticketScale()).toBe(5);
    expect(TICKETS.n.map(n => n / ticketScale())).toEqual([6, 5, 4, 7, 4]);
  });

  it("4.4: Faiz's wicket table: 30 matches, 90 wickets, not Mayank's 28", () => {
    expect(sum(WICKETS.matches)).toBe(30);
    expect(WICKETS.matches[4]).toBe(3);
    expect(totalWickets()).toBe(90);
    expect(mayankSum()).toBe(28);
  });

  it('4.4: the tiger graph has two swapped bars', () => {
    expect(TIGERS.n).toEqual([1400, 1700, 2200, 3000, 3700]);
    expect(tigerMistakes()).toEqual([2014, 2018]);
    expect([...TIGERS.drawn].sort((a, b) => a - b)).toEqual([...TIGERS.n]);
  });

  it('4.5: mountains: Everest − Kosciuszko, and 5642 × 2 > 8848', () => {
    const m = (en: string) => MOUNTAINS.find(x => x.name.en === en)?.m ?? 0;
    expect(MOUNTAINS.map(x => x.m)).toEqual([8848, 6962, 6194, 5895, 5642, 4892, 2228]);
    expect(m('Everest') - m('Kosciuszko')).toBe(6620);
    expect(m('Elbrus') * 2).toBe(11284);
    expect(m('Everest')).toBeLessThan(m('Elbrus') * 2);
  });

  it('a half symbol is cut straight down the middle', () => {
    const half = clipLeft([[0, 0], [10, 0], [10, 10], [0, 10]], 5);
    expect(Math.max(...half.map(p => p[0]))).toBe(5);
    expect(half).toHaveLength(4);
  });

  it('teaches about 20 lessons, a third or more ending with a check', () => {
    const withCheck = CHAPTER_4.lessons.filter(l => l.steps[l.steps.length - 1]?.check);
    expect(CHAPTER_4.lessons.length).toBeGreaterThanOrEqual(12);
    expect(withCheck.length * 3).toBeGreaterThanOrEqual(CHAPTER_4.lessons.length);
  });
});
