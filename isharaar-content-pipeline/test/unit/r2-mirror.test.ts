import Database from 'better-sqlite3';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseProbe } from '../../src/media/probe.ts';
import {
  buildDeferredJobs,
  loadMirrorJobs,
  looksLikeVideoHeader,
  objectKeyFor,
  prioritizeMirrorJobs,
  readDeferredLedger,
  readPlayPriorityMap,
  selectH264Args,
  writeDeferredLedger,
} from '../../src/topics/r2-mirror.ts';
import { ffprobeJson } from '../support/media-fixtures.ts';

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

  it('orders textbook videos first and smaller/shorter videos ahead of larger ones', () => {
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
        500,
        0,
      );
      db.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?)').run(
        2,
        'BigBook',
        '1textbookBig00002',
        5000,
        1,
      );
      db.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?)').run(
        3,
        'SmallBook',
        '1textbookSmall003',
        1000,
        1,
      );
      db.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?)').run(4, 'Dup', '1textbookSmall003', 1000, 1);
      db.close();

      const all = loadMirrorJobs(dbPath, 'all');
      expect(all.map((j) => j.driveId)).toEqual([
        '1textbookSmall003',
        '1textbookBig00002',
        '1generalVideo0001',
      ]);

      const booksOnly = loadMirrorJobs(dbPath, 'books');
      expect(booksOnly.map((j) => j.driveId)).toEqual(['1textbookSmall003', '1textbookBig00002']);

      const generalOnly = loadMirrorJobs(dbPath, 'general');
      expect(generalOnly.map((j) => j.driveId)).toEqual(['1generalVideo0001']);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('keeps <=5s clips at standard 480p and compresses >5s clips aggressively', () => {
    const shortProbe = parseProbe(ffprobeJson({ width: 1920, height: 1080, durationS: 4.8 }));
    const longProbe = parseProbe(ffprobeJson({ width: 1920, height: 1080, durationS: 12.5 }));
    expect(selectH264Args('in.mp4', 'out.mp4', shortProbe).join(' ')).toContain('-crf 26');
    const compact = selectH264Args('in.mp4', 'out.mp4', longProbe).join(' ');
    expect(compact).toContain('-crf 33');
    expect(compact).toContain('scale=-2:360');
  });

  it('round-trips the deferred >20s CSV ledger safely with special characters', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'r2-ledger-test-'));
    const csvPath = path.join(dir, 'deferred.csv');
    try {
      await writeDeferredLedger(csvPath, [
        {
          driveId: '1Wc_aY1UFv5sp3-LWl07T90nRuONORQtf',
          title: 'Motion, Speed "Test"',
          inBooks: true,
          durationS: 34.5,
          r2Bytes: 2_500_000,
          rawBytes: 42_000_000,
        },
      ]);
      const loaded = await readDeferredLedger(csvPath);
      expect(loaded.get('1Wc_aY1UFv5sp3-LWl07T90nRuONORQtf')).toEqual({
        driveId: '1Wc_aY1UFv5sp3-LWl07T90nRuONORQtf',
        title: 'Motion, Speed "Test"',
        inBooks: true,
        durationS: 34.5,
        r2Bytes: 2_500_000,
        rawBytes: 42_000_000,
      });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('orders deferred jobs least-size-first and keeps >40s clips on Drive when capped', () => {
    const entries = [
      {
        driveId: '1clipOver40sec0001',
        title: 'Long45',
        inBooks: true,
        durationS: 45,
        r2Bytes: 0,
        rawBytes: 5_000_000,
      },
      {
        driveId: '1clipMediumSize002',
        title: 'Med30',
        inBooks: true,
        durationS: 30,
        r2Bytes: 0,
        rawBytes: 9_000_000,
      },
      {
        driveId: '1clipLeastSize0003',
        title: 'Small25',
        inBooks: false,
        durationS: 25,
        r2Bytes: 0,
        rawBytes: 3_000_000,
      },
    ];
    expect(buildDeferredJobs(entries, { maxDurationS: 40 }).map((j) => j.driveId)).toEqual([
      '1clipLeastSize0003',
      '1clipMediumSize002',
    ]);
    expect(buildDeferredJobs(entries).map((j) => j.driveId)).toEqual([
      '1clipLeastSize0003',
      '1clipOver40sec0001',
      '1clipMediumSize002',
    ]);
  });

  it('loads CSV or admin JSON fallback play counts and prioritizes most-played clips first', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'r2-priority-test-'));
    const csvPath = path.join(dir, 'plays.csv');
    const jsonPath = path.join(dir, 'plays.json');
    try {
      writeFileSync(csvPath, 'drive_id,play_count\n1clipPopular00001,12\n1clipLowPlays0002,2\n');
      writeFileSync(
        jsonPath,
        JSON.stringify({
          items: [
            { driveId: '1clipPopular00001', playCount: 12 },
            { driveId: '1clipTieSmall0003', playCount: 12 },
            { driveId: '1clipLowPlays0002', playCount: 2 },
          ],
        }),
      );
      const fromCsv = await readPlayPriorityMap(csvPath);
      expect(fromCsv.get('1clipPopular00001')).toBe(12);
      const fromJson = await readPlayPriorityMap(jsonPath);
      const jobs = [
        { id: 1, driveId: '1clipPopular00001', title: 'PopBig', inBooks: true, rawBytes: 40_000_000 },
        { id: 2, driveId: '1clipTieSmall0003', title: 'TieSmall', inBooks: false, rawBytes: 25_000_000 },
        { id: 3, driveId: '1clipLowPlays0002', title: 'Low', inBooks: true, rawBytes: 5_000_000 },
        { id: 4, driveId: '1clipUnplayed0004', title: 'None', inBooks: true, rawBytes: 1_000_000 },
      ];
      expect(prioritizeMirrorJobs(jobs, fromJson, 5).map((j) => j.driveId)).toEqual([
        '1clipTieSmall0003',
        '1clipPopular00001',
      ]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
