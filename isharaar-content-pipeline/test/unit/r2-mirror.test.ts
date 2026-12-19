import Database from 'better-sqlite3';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadMirrorJobs, looksLikeVideoHeader, objectKeyFor } from '../../src/topics/r2-mirror.ts';

describe('r2-mirror helpers', () => {
  it('validates video headers for MP4 and MPEG streams while rejecting HTML', () => {
    expect(looksLikeVideoHeader(Uint8Array.from([0, 0, 0, 0x20, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70]))).toBe(
      true,
    );
    expect(looksLikeVideoHeader(Uint8Array.from([0, 0, 1, 0xba, 0, 0, 0, 0]))).toBe(true);
    expect(looksLikeVideoHeader(new TextEncoder().encode('<!DOCTYPE html>'))).toBe(false);
  });

  it('builds safe R2 keys under prefix and rejects malformed ids', () => {
    expect(objectKeyFor('1Wc_aY1UFv5sp3-LWl07T90nRuONORQtf')).toBe(
      'videos/1Wc_aY1UFv5sp3-LWl07T90nRuONORQtf.mp4',
    );
    expect(() => objectKeyFor('../bad')).toThrow(/Invalid Drive id/);
  });

  it('orders textbook videos (in_books = 1) strictly before general library videos', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'r2-mirror-test-'));
    const dbPath = path.join(dir, 'library.db');
    try {
      const db = new Database(dbPath);
      db.exec(
        'CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT, drive_id TEXT, bytes INTEGER, in_books INTEGER)',
      );
      db.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?)').run(
        1,
        'Zebra',
        '1generalVideo0001',
        1000,
        0,
      );
      db.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?)').run(
        2,
        'Apple',
        '1textbookVideo002',
        2000,
        1,
      );
      db.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?)').run(3, 'Dup', '1textbookVideo002', 2000, 1);
      db.close();

      const all = loadMirrorJobs(dbPath, 'all');
      expect(all.map((j) => j.driveId)).toEqual(['1textbookVideo002', '1generalVideo0001']);

      const booksOnly = loadMirrorJobs(dbPath, 'books');
      expect(booksOnly.map((j) => j.driveId)).toEqual(['1textbookVideo002']);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
