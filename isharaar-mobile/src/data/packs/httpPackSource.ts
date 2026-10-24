/**
 * {@link PackSource} over HTTPS from the static pack host (Cloudflare R2 behind a CDN).
 * The host holds content only and never sees a learner identifier. TLS is not trusted on its
 * own: everything fetched here is verified against the signed manifest by the installer.
 *
 * Interim engine: expo-file-system downloads restart a file from zero after an interruption
 * (the installer keeps already-verified files, so progress is per file). The production
 * engine, WorkManager + OkHttp with HTTP Range and ETag (Frontend Tech Doc FE-3.2), is still
 * to be written and will implement the same interface.
 */
import { File, Paths } from 'expo-file-system';
import type { PackSource } from '@/data/packs/installer';

/** Set by the release flavour once the CDN exists; empty means "downloads not available". */
export const PACK_BASE_URL: string = '';

export class PackHostNotConfigured extends Error {
  constructor() {
    super('The pack host is not configured in this build.');
    this.name = 'PackHostNotConfigured';
  }
}

function base(): string {
  if (PACK_BASE_URL.length === 0) {
    throw new PackHostNotConfigured();
  }
  return PACK_BASE_URL.replace(/\/+$/, '');
}

export const httpPackSource: PackSource = {
  async fetchSmall(packId, name) {
    const response = await fetch(`${base()}/${packId}/${name}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} for ${name}`);
    }
    return new Uint8Array(await response.arrayBuffer());
  },

  async downloadFile(packId, version, file, destPath) {
    await File.downloadFileAsync(`${base()}/${packId}/v${version}/${file.path}`, new File(`${Paths.document.uri}${destPath}`), {
      idempotent: true,
    });
  },
};
