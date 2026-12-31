import { audit, type Queryable } from '../context.ts';

export async function findAccountsByEmail(db: Queryable, email: string): Promise<string[]> {
  const { rows } = await db.query<{ id: string }>('select id from users where lower(email) = lower($1)', [email]);
  return rows.map(r => r.id);
}

/**
 * Erases an account now: its learners that nobody else looks after, then the user row, whose foreign keys take the
 * roles, sessions, devices, consents and profiles with it. The audit log is append-only, so its entry holds only the
 * account's random id. Run it inside a transaction. Returns false when there was no such account.
 */
export async function deleteAccount(db: Queryable, userId: string): Promise<boolean> {
  await db.query(
    `delete from students s
     where exists (select 1 from student_guardians g where g.student_id = s.id and g.user_id = $1)
       and not exists (select 1 from student_guardians g where g.student_id = s.id and g.user_id <> $1)`,
    [userId],
  );
  const { rowCount } = await db.query('delete from users where id = $1', [userId]);
  if (!rowCount) {
    return false;
  }
  await audit(db, { actor: null, action: 'account.deleted', targetType: 'user', targetId: userId });
  return true;
}
