import pg from 'pg';
import { poolConfigFromEnv } from './connection.ts';
import { migrate } from './migrate.ts';

const client = new pg.Client(poolConfigFromEnv());
await client.connect();
try {
  const applied = await migrate(client);
  console.log(applied.length ? `applied: ${applied.join(', ')}` : 'up to date');
} finally {
  await client.end();
}
