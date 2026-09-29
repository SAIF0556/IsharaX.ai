/// <reference types="node" />
/**
 * Real SQLite for unit tests via Node's built-in `node:sqlite`, adapted to the app's SqlDb
 * interface. Repositories and migrations are therefore tested against the same SQL engine
 * family as op-sqlite (SQLCipher is SQLite plus encryption), not against mocks.
 */
import type { SqlDb, SqlExecutor, SqlParam, SqlResult, SqlRow } from '@/data/db/types';

interface NodeStatement {
  columns(): unknown[];
  all(...params: SqlParam[]): SqlRow[];
  run(...params: SqlParam[]): { changes: number | bigint };
}

interface NodeDatabase {
  exec(sql: string): void;
  prepare(sql: string): NodeStatement;
  close(): void;
}

// `npm test` sets --disable-warning=ExperimentalWarning for node:sqlite.
const DatabaseSync: new (path: string) => NodeDatabase = require('node:sqlite').DatabaseSync;

export interface TestDb extends SqlDb {
  close(): void;
  /** Row count helper for assertions. */
  count(table: string, where?: string, params?: SqlParam[]): Promise<number>;
}

function isMultiStatement(sql: string): boolean {
  return sql.trim().replace(/;\s*$/, '').includes(';');
}

export function openTestDb(): TestDb {
  const db = new DatabaseSync(':memory:');

  const run = (sql: string, params: SqlParam[] = []): SqlResult => {
    if (params.length === 0 && isMultiStatement(sql)) {
      db.exec(sql);
      return { rows: [], rowsAffected: 0 };
    }
    const statement = db.prepare(sql);
    if (statement.columns().length > 0) {
      return { rows: statement.all(...params).map(row => ({ ...row })), rowsAffected: 0 };
    }
    const info = statement.run(...params);
    return { rows: [], rowsAffected: Number(info.changes) };
  };

  const executor: SqlExecutor = { execute: async (sql, params) => run(sql, params) };
  let queue: Promise<void> = Promise.resolve();

  return {
    execute: executor.execute,
    // Serialised like op-sqlite: one transaction at a time on the single connection.
    transaction(fn) {
      const next = queue.then(async () => {
        run('BEGIN');
        try {
          await fn(executor);
          run('COMMIT');
        } catch (error) {
          run('ROLLBACK');
          throw error;
        }
      });
      queue = next.catch(() => {});
      return next;
    },
    close: () => db.close(),
    async count(table, where, params = []) {
      const { rows } = run(`SELECT count(*) AS n FROM ${table}${where ? ` WHERE ${where}` : ''}`, params);
      return Number(rows[0]?.n ?? 0);
    },
  };
}
