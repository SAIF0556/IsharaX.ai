/**
 * The narrow SQL surface repositories depend on. op-sqlite's `DB` satisfies it structurally,
 * and tests satisfy it with Node's built-in SQLite (see test/sqlite.ts), so every repository
 * and migration is tested against a real SQLite engine.
 */

export type SqlParam = string | number | null;
export type SqlRow = Record<string, unknown>;

export interface SqlResult {
  rows: SqlRow[];
  rowsAffected: number;
}

export interface SqlExecutor {
  execute(sql: string, params?: SqlParam[]): Promise<SqlResult>;
}

export interface SqlDb extends SqlExecutor {
  /** Runs `fn` inside BEGIN/COMMIT; any throw rolls the whole transaction back. */
  transaction(fn: (tx: SqlExecutor) => Promise<void>): Promise<void>;
}
