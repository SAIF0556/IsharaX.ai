/**
 * {@link PackFs} on expo-file-system (SDK 57 File/Directory API). Paths are relative to the
 * app's private document directory, so packs are never visible to other apps.
 *
 * NOT yet exercised on a device: `rename` relies on File/Directory.move() replacing the
 * destination path (not moving INTO it). Verify on the emulator before the first real pack
 * install; the unit tests cover the installer against an in-memory phone instead.
 */
import { Directory, File, FileMode, Paths } from 'expo-file-system';
import type { PackFs } from '@/data/packs/installer';

const CHUNK_BYTES = 64 * 1024;

function uriOf(path: string): string {
  return `${Paths.document.uri}${path}`;
}

function kindOf(path: string): 'file' | 'directory' | null {
  const info = Paths.info(uriOf(path));
  if (!info.exists) {
    return null;
  }
  return info.isDirectory ? 'directory' : 'file';
}

export const expoPackFs: PackFs = {
  async exists(path) {
    return kindOf(path) !== null;
  },

  async mkdirp(path) {
    new Directory(uriOf(path)).create({ intermediates: true, idempotent: true });
  },

  async rename(from, to) {
    const kind = kindOf(from);
    if (kind === 'directory') {
      await new Directory(uriOf(from)).move(new Directory(uriOf(to)));
    } else if (kind === 'file') {
      await new File(uriOf(from)).move(new File(uriOf(to)));
    }
  },

  async copy(from, to) {
    const target = new File(uriOf(to));
    if (target.exists) {
      target.delete();
    }
    new File(uriOf(from)).copy(target);
  },

  async remove(path) {
    const kind = kindOf(path);
    if (kind === 'directory') {
      new Directory(uriOf(path)).delete();
    } else if (kind === 'file') {
      new File(uriOf(path)).delete();
    }
  },

  async *readChunks(path) {
    const handle = new File(uriOf(path)).open(FileMode.ReadOnly);
    try {
      const size = handle.size ?? 0;
      for (let read = 0; read < size; read += CHUNK_BYTES) {
        yield handle.readBytes(Math.min(CHUNK_BYTES, size - read));
      }
    } finally {
      handle.close();
    }
  },

  async freeBytes() {
    return Paths.availableDiskSpace;
  },
};
