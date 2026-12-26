/**
 * A preview of picture lessons, for the people writing them (not a real test; skipped unless asked):
 *
 *   [PREVIEW_CLASS=3] [PREVIEW_SUBJECT=science] PREVIEW_CHAPTER=7 [PREVIEW_LESSON=ch7-half] [PREVIEW_LANG=hi] [PREVIEW_AT=final|mid]
 *     npx jest __tests__/lineart/preview.test.ts
 *
 * Draws the last frame of every step of the chapter's lessons (or of the lessons whose id starts with
 * PREVIEW_LESSON) into an HTML sheet and photographs it with headless Chrome. Prints the PNG path(s):
 * open them with the Read tool and look for overlapping labels, text off the page, and unclear drawings.
 * PREVIEW_CLASS defaults to 6 and PREVIEW_SUBJECT to maths. PREVIEW_GAMES=1 draws the chapter's quiz pictures (chapter games)
 * instead of its lessons. PREVIEW_FIGURES=1 (no chapter needed) draws the gallery of people, poses,
 * animals and things in lineart/gen/figures.ts.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { calmPalette } from '@/design/tokens';
import { rolePalette } from '@/features/concepts/palette';
import { frameAt, toSvg } from '@/lineart/frame';
import { chapterGames } from '@/chapterGames';
import { Draw } from '@/lineart/draw';
import { ANIMAL_NAMES, FRONT_POSES, SIDE_POSES, THING_NAMES, animal, front, ground, person, thing, type ThingName } from '@/lineart/gen/figures';
import { classChapter } from '@/lineart/lessons';
import { isSubject, type Subject } from '@/lineart/lessons/subjects';
import type { Lang, Scene } from '@/lineart/scene';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const klass = Number(process.env.PREVIEW_CLASS ?? 6);
const chapterNumber = Number(process.env.PREVIEW_CHAPTER ?? 0);
const subject: Subject = isSubject(process.env.PREVIEW_SUBJECT) ? process.env.PREVIEW_SUBJECT : 'maths';
const games = process.env.PREVIEW_GAMES === '1';
const figures = process.env.PREVIEW_FIGURES === '1';
const run = chapterNumber > 0 || figures ? it : it.skip;

/** Every person pose, animal and thing of the figures kit, a few per picture, labelled. */
function figureGallery(): Array<{ id: string; caption: string; scene: Scene }> {
  const out: Array<{ id: string; caption: string; scene: Scene }> = [];
  const sheet = (id: string, names: readonly string[], drawOne: (d: Draw, name: string, x: number, y: number) => void, perRow = 4, rows = 2) => {
    for (let k = 0; k * perRow * rows < names.length; k++) {
      const d = new Draw();
      names.slice(k * perRow * rows, (k + 1) * perRow * rows).forEach((name, i) => {
        const x = 40 + (i % perRow) * 80;
        const y = 105 + Math.floor(i / perRow) * 115;
        drawOne(d, name, x, y);
        d.text([x, y + 16], name, { size: 11 });
      });
      out.push({ id: `${id}-${k + 1}`, caption: names.slice(k * perRow * rows, (k + 1) * perRow * rows).join(', '), scene: d.build() });
    }
  };
  sheet('side-poses', SIDE_POSES, (d, name, x, y) => person(d, { at: [x, y], pose: name as (typeof SIDE_POSES)[number], height: 80 }));
  sheet('front-poses', FRONT_POSES, (d, name, x, y) => front(d, { at: [x, y], pose: name as (typeof FRONT_POSES)[number], height: 80 }));
  sheet('animals', ANIMAL_NAMES, (d, name, x, y) => animal(d, name as (typeof ANIMAL_NAMES)[number], { at: [x, y], scale: 0.5 }));
  sheet('things', THING_NAMES, (d, name, x, y) => thing(d, name as ThingName, { at: [x, y - 30], size: 22 }), 4, 2);
  const d = new Draw();
  ground(d);
  person(d, { at: [70, 196], pose: 'walk', look: 'girl', holding: 'book' });
  front(d, { at: [160, 196], pose: 'tree', height: 120 });
  animal(d, 'dog', { at: [255, 196], scale: 0.8, facing: 'left' });
  thing(d, 'sun', { at: [280, 40], size: 18 });
  out.push({ id: 'together', caption: 'person(girl, walk, holding book), front(tree), animal(dog, facing left), thing(sun)', scene: d.build() });
  return out;
}
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

run('writes a preview sheet', () => {
  const chapter = figures ? undefined : classChapter(klass, subject, chapterNumber);
  if (!chapter && !figures) {
    throw new Error(`No class ${klass} ${subject} chapter ${chapterNumber}`);
  }
  const lang = (process.env.PREVIEW_LANG ?? 'en') as Lang;
  const prefix = process.env.PREVIEW_LESSON ?? '';
  const at = process.env.PREVIEW_AT ?? 'final';
  const palette = rolePalette(calmPalette, false);
  const name = figures ? 'figures' : `${klass === 6 ? '' : `c${klass}-`}${subject}-ch${chapterNumber}${games ? '-games' : ''}`;
  const out = process.env.PREVIEW_OUT ?? join(tmpdir(), `lineart-preview-${name}`);
  mkdirSync(out, { recursive: true });

  const cards: string[] = [];
  const card = (id: string, scene: Scene, caption: string, extra = '') => {
    const t = at === 'mid' ? scene.duration / 2 : scene.duration + 1;
    const svg = toSvg(frameAt(scene, t, lang), palette);
    cards.push(
      `<div class="card"><div class="id">${escape(id)}</div>` +
        `<div class="pic">${svg.replace('<svg ', '<svg width="480" height="360" ')}</div>` +
        `<div class="cap">${escape(caption)}</div>${extra}</div>`,
    );
  };
  if (figures) {
    figureGallery().forEach(f => card(f.id, f.scene, f.caption));
  }
  if (games) {
    for (const game of chapterGames(klass, subject, chapterNumber)?.games ?? []) {
      if (game.kind !== 'quiz' || !game.id.startsWith(prefix)) {
        continue;
      }
      game.rounds.forEach((r, i) => {
        if (r.scene) {
          card(`${game.id} · round ${i + 1}`, r.scene, r.question[lang], `<div class="chk">→ ${escape(r.options[r.answer]?.[lang] ?? '')}</div>`);
        }
      });
    }
  }
  for (const lesson of games || !chapter ? [] : chapter.lessons.filter(l => l.id.startsWith(prefix))) {
    lesson.steps.forEach((s, i) => {
      const t = at === 'mid' ? s.scene.duration / 2 : s.scene.duration + 1;
      const svg = toSvg(frameAt(s.scene, t, lang), palette);
      cards.push(
        `<div class="card"><div class="id">${escape(lesson.id)} · step ${i + 1}/${lesson.steps.length} · ${escape(s.id)}</div>` +
          `<div class="pic">${svg.replace('<svg ', '<svg width="480" height="360" ')}</div>` +
          `<div class="cap">${escape(s.caption[lang])}</div>` +
          (s.check ? `<div class="chk">? ${escape(s.check.question[lang])} → ${escape(s.check.options[s.check.answer]?.[lang] ?? '')}</div>` : '') +
          `</div>`,
      );
    });
  }
  const PER_SHEET = 6;
  const sheets: string[] = [];
  for (let k = 0; k * PER_SHEET < cards.length; k++) {
    const slice = cards.slice(k * PER_SHEET, (k + 1) * PER_SHEET);
    const html =
      `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:Roboto,Arial,'Noto Sans Devanagari',sans-serif}` +
      `.g{display:grid;grid-template-columns:repeat(3,490px);gap:8px;padding:8px}.card{border:2px solid #E5E5E5;border-radius:12px;padding:4px;height:560px;overflow:hidden}` +
      `.id{font:12px monospace;color:#6B6B6B}.cap{font-size:15px;padding:4px 6px;color:#3C3C3C}.chk{font-size:14px;padding:2px 6px;color:#0B6AA2}.pic{background:#fff;border:1px solid #eee}</style>` +
      `<div class="g">${slice.join('')}</div>`;
    const base = join(out, `sheet-${k + 1}`);
    writeFileSync(`${base}.html`, html);
    const rows = Math.ceil(slice.length / 3);
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=1500,${rows * 576 + 24}`, `--screenshot=${base}.png`, `file://${base}.html`], { stdio: 'ignore' });
    sheets.push(`${base}.png`);
  }
  console.log(`PREVIEW SHEETS (${cards.length} steps):\n${sheets.join('\n')}`);
  expect(sheets.length).toBeGreaterThan(0);
});
