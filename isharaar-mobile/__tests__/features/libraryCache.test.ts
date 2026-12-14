/**
 * libraryCache against an in-memory fake of the expo-file-system File/Directory API.
 * This proves the app logic (save, list, delete, partial/corrupt files, storage failures, cleanup);
 * it does not prove the native module's behaviour, which still needs a phone.
 */
interface MockEntry {
  data: Uint8Array;
  mtime: number;
}

const mockFs = {
  files: new Map<string, MockEntry>(),
  dirs: new Set<string>(),
  clock: 1,
  /** Next download: bytes to write, or an Error to throw (after optionally leaving a partial file). */
  nextDownload: [] as Array<{ bytes?: Uint8Array; error?: Error; partial?: Uint8Array; gate?: Promise<void> }>,
  failCreate: null as Error | null,
  failDelete: new Set<string>(),
  failList: false,
};

jest.mock('expo-file-system', () => {
  const stripSlash = (u: string) => u.replace(/\/$/, '');
  class MockFile {
    uri: string;
    constructor(uri: string) {
      this.uri = uri;
    }
    get name() {
      return this.uri.slice(this.uri.lastIndexOf('/') + 1);
    }
    get exists() {
      return mockFs.files.has(this.uri);
    }
    get size() {
      return mockFs.files.get(this.uri)?.data.length ?? null;
    }
    get modificationTime() {
      return mockMtime(this.uri);
    }
    delete() {
      if (mockFs.failDelete.has(this.uri)) {
        throw new Error('delete failed');
      }
      if (!mockFs.files.delete(this.uri)) {
        throw new Error('not found');
      }
    }
    move(dest: MockFile, opts?: { overwrite?: boolean }) {
      const e = mockFs.files.get(this.uri);
      if (!e) {
        throw new Error('no source');
      }
      if (mockFs.files.has(dest.uri) && !opts?.overwrite) {
        throw new Error('exists');
      }
      mockFs.files.delete(this.uri);
      mockFs.files.set(dest.uri, e);
      this.uri = dest.uri;
    }
    open() {
      const e = mockFs.files.get(this.uri);
      if (!e) {
        throw new Error('no file');
      }
      return {
        size: e.data.length,
        readBytes: (n: number) => e.data.slice(0, n),
        close: () => undefined,
      };
    }
    static async downloadFileAsync(_url: string, dest: MockFile) {
      const next = mockFs.nextDownload.shift();
      if (!next) {
        throw new Error('no download queued');
      }
      if (next.partial) {
        mockFs.files.set(dest.uri, { data: next.partial, mtime: mockFs.clock++ });
      }
      if (next.gate) {
        await next.gate;
      }
      if (next.error) {
        throw next.error;
      }
      mockFs.files.set(dest.uri, { data: next.bytes as Uint8Array, mtime: mockFs.clock++ });
      return dest;
    }
  }
  function mockMtime(uri: string) {
    return mockFs.files.get(uri)?.mtime ?? null;
  }
  class MockDirectory {
    uri: string;
    constructor(uri: string) {
      this.uri = stripSlash(uri);
    }
    get exists() {
      return mockFs.dirs.has(this.uri);
    }
    create() {
      if (mockFs.failCreate) {
        throw mockFs.failCreate;
      }
      mockFs.dirs.add(this.uri);
    }
    list() {
      if (mockFs.failList) {
        throw new Error('list failed');
      }
      return [...mockFs.files.keys()]
        .filter(k => k.startsWith(`${this.uri}/`) && !k.slice(this.uri.length + 1).includes('/'))
        .map(k => new MockFile(k));
    }
    delete() {
      for (const k of [...mockFs.files.keys()]) {
        if (k.startsWith(`${this.uri}/`)) {
          mockFs.files.delete(k);
        }
      }
      mockFs.dirs.delete(this.uri);
    }
  }
  return {
    File: MockFile,
    Directory: MockDirectory,
    FileMode: { ReadOnly: 'r' },
    Paths: { document: { uri: 'file:///doc/' }, cache: { uri: 'file:///cache/' } },
  };
});

import {
  isSaved,
  removeAllSaved,
  removeStalePartials,
  removeVideo,
  saveMany,
  saveVideo,
  savedIds,
  savedTotals,
  savedUri,
  warmVideo,
  warmVideos,
} from '@/features/library/libraryCache';

const ID = 'abcdefghij1';
const ID2 = 'abcdefghij2';
const SAVED = (id: string) => `file:///doc/library/${id}.mp4`;
const WARM = (id: string) => `file:///cache/library-warm/${id}.mp4`;

/** A tiny valid MP4 header ("ftyp" at bytes 4-8) padded to `size`. */
function mp4(size = 64): Uint8Array {
  const b = new Uint8Array(Math.max(size, 8));
  b.set([0, 0, 0, 24, 0x66, 0x74, 0x79, 0x70]);
  return b;
}
const html = () => new TextEncoder().encode('<!DOCTYPE html><html>too many downloads</html>');

function put(uri: string, data: Uint8Array, mtime = mockFs.clock++) {
  mockFs.files.set(uri, { data, mtime });
}

beforeEach(() => {
  mockFs.files.clear();
  mockFs.dirs.clear();
  mockFs.nextDownload = [];
  mockFs.failCreate = null;
  mockFs.failDelete.clear();
  mockFs.failList = false;
  mockFs.clock = 1;
});

describe('saveVideo', () => {
  it('downloads, checks the header, and moves the file into place', async () => {
    mockFs.nextDownload.push({ bytes: mp4() });
    expect(await saveVideo(ID)).toBe('saved');
    expect(mockFs.files.has(SAVED(ID))).toBe(true);
    expect([...mockFs.files.keys()].some(k => k.endsWith('.part'))).toBe(false);
    expect(isSaved(ID)).toBe(true);
    expect(savedUri(ID)).toBe(SAVED(ID));
  });

  it('fails and keeps nothing when Drive sends a web page', async () => {
    mockFs.nextDownload.push({ bytes: html() });
    expect(await saveVideo(ID)).toBe('failed');
    expect(mockFs.files.size).toBe(0);
    expect(isSaved(ID)).toBe(false);
  });

  it('fails on an empty download', async () => {
    mockFs.nextDownload.push({ bytes: new Uint8Array(0) });
    expect(await saveVideo(ID)).toBe('failed');
    expect(mockFs.files.size).toBe(0);
  });

  it('drops the half-written .part file when the network dies mid-download', async () => {
    mockFs.nextDownload.push({ partial: mp4(32), error: new Error('network lost') });
    expect(await saveVideo(ID)).toBe('failed');
    expect(mockFs.files.size).toBe(0);
    expect(isSaved(ID)).toBe(false);
  });

  it('reports failure on a full disk (download throws) and leaves no files', async () => {
    mockFs.nextDownload.push({ partial: mp4(8), error: new Error('ENOSPC: no space left on device') });
    expect(await saveVideo(ID)).toBe('failed');
    expect(mockFs.files.size).toBe(0);
  });

  it('reports failure when the folder cannot be created (no space)', async () => {
    mockFs.failCreate = new Error('ENOSPC');
    expect(await saveVideo(ID)).toBe('failed');
  });

  it('still reports failed, not an exception, when cleanup of the part file also fails', async () => {
    mockFs.failDelete.add(`${SAVED(ID)}.part`);
    mockFs.nextDownload.push({ partial: mp4(8), error: new Error('ENOSPC') });
    await expect(saveVideo(ID)).resolves.toBe('failed');
  });

  it('rejects a malformed Drive id as a failure, never a thrown error', async () => {
    await expect(saveVideo('bad id!')).resolves.toBe('failed');
  });

  it('never replaces an existing good copy, so a later failure cannot destroy it', async () => {
    put(SAVED(ID), mp4(100));
    mockFs.nextDownload.push({ error: new Error('network lost') });
    expect(await saveVideo(ID)).toBe('saved');
    expect(mockFs.files.get(SAVED(ID))?.data.length).toBe(100);
    expect(mockFs.nextDownload.length).toBe(1); // no download was attempted
  });

  it('replaces a zero-byte leftover with a real download', async () => {
    mockFs.dirs.add('file:///doc/library');
    put(SAVED(ID), new Uint8Array(0));
    mockFs.nextDownload.push({ bytes: mp4(50) });
    expect(await saveVideo(ID)).toBe('saved');
    expect(mockFs.files.get(SAVED(ID))?.data.length).toBe(50);
  });
});

describe('savedUri / isSaved', () => {
  it('is null when nothing is on the phone', () => {
    expect(savedUri(ID)).toBeNull();
    expect(isSaved(ID)).toBe(false);
  });

  it('prefers the saved copy over a warm one', () => {
    put(SAVED(ID), mp4());
    put(WARM(ID), mp4());
    expect(savedUri(ID)).toBe(SAVED(ID));
  });

  it('falls back to a warm copy, which is playable but not "saved"', () => {
    put(WARM(ID), mp4());
    expect(savedUri(ID)).toBe(WARM(ID));
    expect(isSaved(ID)).toBe(false);
  });

  it('treats a zero-byte file as missing and deletes it', () => {
    put(SAVED(ID), new Uint8Array(0));
    expect(savedUri(ID)).toBeNull();
    expect(mockFs.files.has(SAVED(ID))).toBe(false);
  });

  it('ignores an unfinished .part file', () => {
    put(`${SAVED(ID)}.part`, mp4());
    expect(savedUri(ID)).toBeNull();
    expect(isSaved(ID)).toBe(false);
  });
});

describe('removeVideo', () => {
  it('deletes the saved and the warm copy', () => {
    put(SAVED(ID), mp4());
    put(WARM(ID), mp4());
    removeVideo(ID);
    expect(savedUri(ID)).toBeNull();
  });

  it('does nothing for a video that is not there', () => {
    expect(() => removeVideo(ID)).not.toThrow();
  });

  it('does not throw when the file cannot be deleted', () => {
    put(SAVED(ID), mp4());
    mockFs.failDelete.add(SAVED(ID));
    expect(() => removeVideo(ID)).not.toThrow();
  });

  it('leaves other videos alone', () => {
    put(SAVED(ID), mp4());
    put(SAVED(ID2), mp4());
    removeVideo(ID);
    expect(isSaved(ID2)).toBe(true);
  });
});

describe('savedTotals (listing)', () => {
  it('is zero before anything is saved', () => {
    expect(savedTotals()).toEqual({ videos: 0, bytes: 0 });
  });

  it('counts saved videos and their bytes only', async () => {
    mockFs.dirs.add('file:///doc/library');
    put(SAVED(ID), mp4(100));
    put(SAVED(ID2), mp4(50));
    put(`${SAVED('zzzzzzzzzz9')}.part`, mp4(999)); // unfinished download
    put('file:///doc/library/notes.txt', mp4(7));
    put(WARM(ID), mp4(777)); // warm copies are not the learner's saved videos
    expect(savedTotals()).toEqual({ videos: 2, bytes: 150 });
  });

  it('does not count zero-byte (corrupt) files', () => {
    mockFs.dirs.add('file:///doc/library');
    put(SAVED(ID), new Uint8Array(0));
    put(SAVED(ID2), mp4(10));
    expect(savedTotals()).toEqual({ videos: 1, bytes: 10 });
  });

  it('survives an unreadable folder', () => {
    mockFs.dirs.add('file:///doc/library');
    mockFs.failList = true;
    expect(savedTotals()).toEqual({ videos: 0, bytes: 0 });
  });
});

describe('saveMany', () => {
  it('saves in order, reports progress, and counts failures', async () => {
    mockFs.nextDownload.push({ bytes: mp4() }, { bytes: html() }, { bytes: mp4() });
    const seen: number[] = [];
    const result = await saveMany([ID, ID2, 'abcdefghij3'], p => seen.push(p.done), () => false);
    expect(result).toEqual({ done: 3, failed: 1, total: 3 });
    expect(seen).toEqual([1, 2, 3]);
    expect(isSaved(ID)).toBe(true);
    expect(isSaved(ID2)).toBe(false);
    expect(isSaved('abcdefghij3')).toBe(true);
  });

  it('skips videos already saved without downloading', async () => {
    put(SAVED(ID), mp4());
    mockFs.nextDownload.push({ bytes: mp4() });
    const result = await saveMany([ID, ID2], () => undefined, () => false);
    expect(result.failed).toBe(0);
    expect(mockFs.nextDownload.length).toBe(0); // one download used, for ID2 only
    expect(isSaved(ID2)).toBe(true);
  });

  it('still makes a permanent copy of a video that is only warm', async () => {
    put(WARM(ID), mp4());
    mockFs.nextDownload.push({ bytes: mp4() });
    await saveMany([ID], () => undefined, () => false);
    expect(isSaved(ID)).toBe(true);
  });

  it('stops when asked, keeping what is saved', async () => {
    mockFs.nextDownload.push({ bytes: mp4() }, { bytes: mp4() });
    let calls = 0;
    const result = await saveMany([ID, ID2], () => undefined, () => calls++ >= 1);
    expect(result.done).toBe(1);
    expect(isSaved(ID)).toBe(true);
    expect(isSaved(ID2)).toBe(false);
  });

  it('keeps going and counts every failure when the disk is full', async () => {
    mockFs.nextDownload.push({ error: new Error('ENOSPC') }, { error: new Error('ENOSPC') });
    const result = await saveMany([ID, ID2], () => undefined, () => false);
    expect(result).toEqual({ done: 2, failed: 2, total: 2 });
    expect(mockFs.files.size).toBe(0);
  });

  it('sweeps .part files left by an earlier interrupted run', async () => {
    mockFs.dirs.add('file:///doc/library');
    put(`${SAVED('oldpartial1')}.part`, mp4(500));
    await saveMany([], () => undefined, () => false);
    expect(mockFs.files.size).toBe(0);
  });
});

describe('warmVideo / warmVideos', () => {
  it('downloads into the cache folder', async () => {
    mockFs.nextDownload.push({ bytes: mp4() });
    await warmVideo(ID);
    expect(mockFs.files.has(WARM(ID))).toBe(true);
    expect(isSaved(ID)).toBe(false);
  });

  it('does nothing when the video is already on the phone', async () => {
    put(SAVED(ID), mp4());
    await warmVideo(ID);
    expect(mockFs.files.has(WARM(ID))).toBe(false);
  });

  it('shares one download between concurrent requests for the same id', async () => {
    mockFs.nextDownload.push({ bytes: mp4() });
    await Promise.all([warmVideo(ID), warmVideo(ID)]);
    expect(mockFs.files.has(WARM(ID))).toBe(true);
    expect(mockFs.nextDownload.length).toBe(0);
  });

  it('swallows a failed download and leaves nothing behind', async () => {
    mockFs.nextDownload.push({ partial: mp4(5), error: new Error('ENOSPC') });
    await expect(warmVideo(ID)).resolves.toBeUndefined();
    expect(mockFs.files.size).toBe(0);
  });

  it('can be retried after a failure', async () => {
    mockFs.nextDownload.push({ error: new Error('x') }, { bytes: mp4() });
    await warmVideo(ID);
    await warmVideo(ID);
    expect(mockFs.files.has(WARM(ID))).toBe(true);
  });

  it('rejects an HTML page as a warm copy', async () => {
    mockFs.nextDownload.push({ bytes: html() });
    await warmVideo(ID);
    expect(mockFs.files.size).toBe(0);
  });

  it('keeps only the newest 60 warm videos', async () => {
    for (let i = 0; i < 60; i++) {
      put(WARM(`oldvideo${String(i).padStart(3, '0')}`), mp4(), 100 + i);
    }
    mockFs.dirs.add('file:///cache/library-warm');
    mockFs.clock = 1000;
    mockFs.nextDownload.push({ bytes: mp4() });
    await warmVideo(ID);
    const warm = [...mockFs.files.keys()].filter(k => k.startsWith('file:///cache/library-warm/'));
    expect(warm.length).toBe(60);
    expect(mockFs.files.has(WARM('oldvideo000'))).toBe(false); // the oldest went
    expect(mockFs.files.has(WARM(ID))).toBe(true); // the new one stayed
  });

  it('keeps the fresh download even when trimming fails', async () => {
    for (let i = 0; i < 61; i++) {
      put(WARM(`oldvideo${String(i).padStart(3, '0')}`), mp4(), 100 + i);
    }
    mockFs.dirs.add('file:///cache/library-warm');
    mockFs.failDelete.add(WARM('oldvideo000'));
    mockFs.clock = 1000;
    mockFs.nextDownload.push({ bytes: mp4() });
    await warmVideo(ID);
    expect(mockFs.files.has(WARM(ID))).toBe(true);
  });

  it('warmVideos goes one after another and tolerates failures', async () => {
    mockFs.nextDownload.push({ error: new Error('x') }, { bytes: mp4() });
    await warmVideos([ID, ID2]);
    expect(mockFs.files.has(WARM(ID))).toBe(false);
    expect(mockFs.files.has(WARM(ID2))).toBe(true);
  });
});

describe('cleanup', () => {
  it('removeStalePartials deletes only .part files in both folders', () => {
    mockFs.dirs.add('file:///doc/library');
    mockFs.dirs.add('file:///cache/library-warm');
    put(`${SAVED(ID)}.part`, mp4());
    put(`${WARM(ID)}.part`, mp4());
    put(SAVED(ID2), mp4());
    removeStalePartials();
    expect([...mockFs.files.keys()]).toEqual([SAVED(ID2)]);
  });

  it('removeStalePartials is safe with no folders and with list errors', () => {
    expect(() => removeStalePartials()).not.toThrow();
    mockFs.dirs.add('file:///doc/library');
    mockFs.failList = true;
    expect(() => removeStalePartials()).not.toThrow();
  });

  it('removeAllSaved clears saved and warm videos', () => {
    mockFs.dirs.add('file:///doc/library');
    mockFs.dirs.add('file:///cache/library-warm');
    put(SAVED(ID), mp4());
    put(WARM(ID2), mp4());
    removeAllSaved();
    expect(mockFs.files.size).toBe(0);
    expect(savedTotals()).toEqual({ videos: 0, bytes: 0 });
  });

  it('removeAllSaved is safe when nothing exists', () => {
    expect(() => removeAllSaved()).not.toThrow();
  });

  it('savedIds lists non-empty saved videos and ignores .part, empty and warm files', () => {
    mockFs.dirs.add('file:///doc/library');
    mockFs.dirs.add('file:///cache/library-warm');
    put(SAVED(ID), mp4());
    put(SAVED('empty000001'), new Uint8Array(0));
    put(`${SAVED('partial0001')}.part`, mp4());
    put(WARM(ID2), mp4());
    expect([...savedIds()]).toEqual([ID]);
  });

  it('saveMany preserves an in-flight warm .part file until the warm download finishes', async () => {
    let release!: () => void;
    const gate = new Promise<void>(resolve => {
      release = resolve;
    });
    mockFs.nextDownload.push(
      { partial: mp4(16), bytes: mp4(), gate },
      { bytes: mp4() },
    );

    const warmingJob = warmVideo(ID);
    await saveMany([ID2], () => {}, () => false);
    expect(mockFs.files.has(`${WARM(ID)}.part`)).toBe(true);

    release();
    await warmingJob;
    expect(mockFs.files.has(WARM(ID))).toBe(true);
    expect(isSaved(ID2)).toBe(true);
  });
});
