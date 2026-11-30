/**
 * A review sheet of every Picture Meaning scene the app bundles, for teachers and Deaf educators (not a real test; skipped
 * unless asked):
 *
 *   PREVIEW_SCENES=1 [PREVIEW_FRAMES=4] [PREVIEW_PER_SHEET=6] npx jest __tests__/lineart/previewScenes.test.ts
 *
 * Each row shows the printed sentence, the cues the picture uses, and frames across one loop. Writes an HTML file per sheet
 * and photographs it with headless Chrome; prints the paths. Open the PNGs with the Read tool, or the HTML in a browser.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { calmPalette } from '@/design/tokens';
import { rolePalette } from '@/features/concepts/palette';
import { PICTURE_SCENES, sceneCueIds, sceneFrameAt, scenePeriod } from '@/lineart/figure/scenes';
import { toSvg } from '@/lineart/frame';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const run = process.env.PREVIEW_SCENES ? it : it.skip;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

run('writes review sheets of every bundled scene', () => {
  const frames = Number(process.env.PREVIEW_FRAMES ?? 4);
  const perSheet = Number(process.env.PREVIEW_PER_SHEET ?? 6);
  const palette = rolePalette(calmPalette, false);
  const dir = join(tmpdir(), `picture-meaning-review-${Date.now()}`);
  mkdirSync(dir, { recursive: true });
  const sheets: string[] = [];
  for (let start = 0; start < PICTURE_SCENES.length; start += perSheet) {
    const rows = PICTURE_SCENES.slice(start, start + perSheet).map(scene => {
      const period = scenePeriod(scene);
      const cells = Array.from({ length: frames }, (_, i) => {
        const svg = toSvg(sceneFrameAt(scene, (i / frames) * period), palette as never).replace('<svg ', '<svg width="260" ');
        return `<div class="cell">${svg}</div>`;
      }).join('');
      return `<section><h2>${escape(scene.text)}</h2><p>${escape(sceneCueIds(scene).join(', '))}</p><div class="row">${cells}</div></section>`;
    });
    const html = `<!doctype html><meta charset="utf-8"><style>body{margin:12px;background:#fff;font:13px sans-serif}h2{margin:8px 0 0;font-size:15px}p{margin:2px 0 4px;color:#555}.row{display:flex;gap:4px}.cell{width:260px}</style><body>${rows.join('')}`;
    const base = join(dir, `sheet-${String(start / perSheet + 1).padStart(2, '0')}`);
    writeFileSync(`${base}.html`, html);
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${frames * 264 + 30},${rows.length * 250 + 30}`, `--screenshot=${base}.png`, `file://${base}.html`], { stdio: 'ignore' });
    sheets.push(`${base}.png`);
  }
  console.log(`Review sheets (${PICTURE_SCENES.length} scenes):\n${sheets.join('\n')}`);
});
