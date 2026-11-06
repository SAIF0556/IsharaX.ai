import pg from 'pg';
import { poolConfigFromEnv } from './connection.ts';

// Operator command: npm run grant-admin -- someone@example.com
// The person must have signed in once. There is deliberately no API endpoint that does this.
const email = process.argv[2];
if (!email) {
  throw new Error('Usage: DATABASE_URL=… npm run grant-admin -- <email>');
}
const { connectionString, ssl } = poolConfigFromEnv();
const client = new pg.Client({ connectionString, ssl });
await client.connect();
try {
  const { rows } = await client.query<{ id: string }>('select id from users where lower(email) = lower($1)', [email]);
  if (rows.length !== 1) {
    throw new Error(rows.length === 0 ? `No account with email ${email}. They must sign in once first.` : `More than one account has email ${email}.`);
  }
  await client.query("insert into user_roles (user_id, role) values ($1, 'admin') on conflict do nothing", [rows[0]!.id]);
  await client.query("insert into audit_log (actor_user_id, action, target_type, target_id) values (null, 'admin.granted_by_operator', 'user', $1)", [rows[0]!.id]);
  console.log(`admin role granted to ${email}. They still need a PIN (PUT /v1/auth/pin) to unlock it.`);
} finally {
  await client.end();
}
