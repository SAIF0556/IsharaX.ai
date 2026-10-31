/**
 * A preview of picture lessons, for the people writing them (not a real test; skipped unless asked):
 *
 *   PREVIEW_CHAPTER=7 [PREVIEW_LESSON=ch7-half] [PREVIEW_LANG=hi] [PREVIEW_AT=final|mid]
 *     npx jest __tests__/lineart/preview.test.ts
 *
 * Draws the last frame of every step of the chapter's lessons (or of the lessons whose id starts with
 * PREVIEW_LESSON) into an HTML sheet and photographs it with headless Chrome. Prints the PNG path(s):
 * open them with the Read tool and look for overlapping labels, text off the page, and unclear drawings.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { calmPalette } from '@/design/tokens';
import { rolePalette } from '@/features/concepts/palette';
import { frameAt, toSvg } from '@/lineart/frame';
import { chapterByNumber } from '@/lineart/lessons';
import type { Lang } from '@/lineart/scene';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const chapterNumber = Number(process.env.PREVIEW_CHAPTER ?? 0);
const run = chapterNumber > 0 ? it : it.skip;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

run('writes a preview sheet', () => {
  const chapter = chapterByNumber(chapterNumber);
  if (!chapter) {
    throw new Error(`No chapter ${chapterNumber}`);
  }
  const lang = (process.env.PREVIEW_LANG ?? 'en') as Lang;
  const prefix = process.env.PREVIEW_LESSON ?? '';
  const at = process.env.PREVIEW_AT ?? 'final';
  const palette = rolePalette(calmPalette, false);
  const out = process.env.PREVIEW_OUT ?? join(tmpdir(), `lineart-preview-ch${chapterNumber}`);
  mkdirSync(out, { recursive: true });

  const cards: string[] = [];
  for (const lesson of chapter.lessons.filter(l => l.id.startsWith(prefix))) {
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
