import pg from 'pg';
import { poolConfigFromEnv } from './connection.ts';
import { migrate } from './migrate.ts';

const { connectionString, ssl } = poolConfigFromEnv();
const client = new pg.Client({ connectionString, ssl });
await client.connect();
try {
  const applied = await migrate(client);
  console.log(applied.length ? `applied: ${applied.join(', ')}` : 'up to date');
} finally {
  await client.end();
}
