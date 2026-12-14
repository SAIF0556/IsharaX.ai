import { scrubText } from '@/lib/crash/scrub';
import type { LogEntry } from '@/lib/logger';

/** Header line plus one line per entry: `ISO-time level event key=value ...`. Re-scrubbed, so it is safe even if an old entry was not. */
export function formatLog(entries: readonly LogEntry[], info: { version: string; android: string; device: string }, now: number): string {
  const lines = [
    'IsharaX.ai diagnostic log',
    `Exported: ${new Date(now).toISOString()}`,
    `App version: ${info.version}`,
    `Android: ${info.android}`,
    `Phone: ${info.device}`,
    'It holds what the app did, never who used it. Nothing is sent unless you send it.',
    `Entries: ${entries.length}`,
    '',
  ];
  for (const e of entries) {
    const fields = Object.entries(e.fields ?? {})
      .map(([k, v]) => `${scrubText(k)}=${typeof v === 'string' ? scrubText(v) : String(v)}`)
      .join(' ');
    lines.push(`${new Date(e.ts).toISOString()} ${e.level} ${scrubText(e.event)}${fields ? ` ${fields}` : ''}`);
  }
  return lines.join('\n');
}
