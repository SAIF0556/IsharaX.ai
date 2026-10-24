/**
 * storyboard.json → verified → <out>/<id>.mp4 + .vtt + .provenance.json
 * Usage: node src/cli.ts <storyboard.json> [outDir]
 * Exits non-zero and renders nothing if verification fails.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { releaseBlockers } from './release.ts';
import { timeline, toWebVtt } from './timeline.ts';
import { verifyStoryboard } from './verify/storyboard.ts';

const [file, outDir = 'out'] = process.argv.slice(2);
if (!file) {
  console.error('usage: node src/cli.ts <storyboard.json> [outDir]');
  process.exit(2);
}

const verified = verifyStoryboard(JSON.parse(await readFile(file, 'utf8')));
if (!verified.ok) {
  console.error(`Storyboard rejected:\n${verified.problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
const sb = verified.storyboard;
const times = timeline(sb);

await mkdir(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/render/Root.tsx') });
const inputProps = { storyboard: sb, times };
const composition = await selectComposition({ serveUrl, id: 'Explainer', inputProps });
const mp4 = path.join(outDir, `${sb.id}.mp4`);
await renderMedia({
  composition,
  serveUrl,
  inputProps,
  codec: 'h264',
  outputLocation: mp4,
  crf: 23,
  audioCodec: undefined,
  muted: true,
  x264Preset: 'medium',
  pixelFormat: 'yuv420p',
});
await writeFile(path.join(outDir, `${sb.id}.vtt`), toWebVtt(sb, times));
await writeFile(
  path.join(outDir, `${sb.id}.provenance.json`),
  JSON.stringify(
    {
      id: sb.id,
      origin: 'generated',
      numbersComputedByCode: true,
      reviewStatus: 'unreviewed',
      sources: sb.sources,
      releaseBlockers: releaseBlockers([]),
    },
    null,
    2,
  ),
);
console.log(`Rendered ${mp4} (${composition.durationInFrames} frames, unreviewed: dev builds only)`);
