/**
 * A resumable JSONL cache for the authoring agents: one line per finished unit of work, keyed, appended as
 * soon as it is done. A re-run skips what is already there, so a usage limit or a crash loses nothing.
 * Work files live under `.local/authoring/` (git-ignored: prompts and drafts quote textbook text).
 */
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export const AUTHORING_WORK = '.local/authoring';

export async function readJsonl<T extends { key: string }>(file: string): Promise<Map<string, T>> {
  const out = new Map<string, T>();
  let text: string;
  try {
    text = await readFile(file, 'utf8');
  } catch {
    return out;
  }
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try {
      const row = JSON.parse(line) as T;
      if (row && typeof row.key === 'string') out.set(row.key, row);
    } catch {
      // A half-written last line (crash mid-append) is skipped and redone.
    }
  }
  return out;
}

export async function appendJsonl(file: string, row: { key: string }): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, `${JSON.stringify(row)}\n`);
}
