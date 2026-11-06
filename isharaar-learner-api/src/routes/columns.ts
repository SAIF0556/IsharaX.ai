import type pg from 'pg';

/**
 * Insert-or-update one profile row from a column map. Column names come from constants in the route files,
 * never from request data; the values are always parameters.
 */
export async function upsertProfile(
  client: Pick<pg.PoolClient, 'query'>,
  table: 'parent_profiles' | 'teacher_profiles',
  userId: string,
  columns: Record<string, unknown>,
) {
  const names = Object.keys(columns);
  const insertCols = ['user_id', ...names].join(', ');
  const params = ['$1', ...names.map((_, i) => `$${i + 2}`)].join(', ');
  const updates = names.map(n => `${n} = excluded.${n}`).join(', ');
  const { rows } = await client.query(
    `insert into ${table} (${insertCols}) values (${params})
     on conflict (user_id) do update set ${updates}, updated_at = now() returning *`,
    [userId, ...names.map(n => columns[n] ?? null)],
  );
  return rows[0];
}
