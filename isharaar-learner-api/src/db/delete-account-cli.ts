import { createInterface } from 'node:readline/promises';
import pg from 'pg';
import { poolConfigFromEnv } from './connection.ts';
import { deleteAccount, findAccountsByEmail } from './deleteAccount.ts';

// Operator command for a deletion request that arrives by email: npm run delete-account -- someone@example.com
// First make sure the request came from that address. The deletion cannot be undone.
async function main(): Promise<string> {
  const email = process.argv[2];
  if (!email) {
    throw new Error('Usage: DATABASE_URL=… npm run delete-account -- <email>');
  }
  const client = new pg.Client(poolConfigFromEnv());
  await client.connect();
  try {
    const ids = await findAccountsByEmail(client, email);
    if (ids.length !== 1) {
      throw new Error(ids.length === 0 ? `No account with email ${email}.` : `More than one account has email ${email}. Nothing was deleted.`);
    }
    const prompt = createInterface({ input: process.stdin, output: process.stdout });
    const typed = await prompt.question(`This erases the account of ${email} and cannot be undone. Type the email again to go on: `);
    prompt.close();
    if (typed.trim().toLowerCase() !== email.toLowerCase()) {
      throw new Error('The emails are different. Nothing was deleted.');
    }
    await client.query('begin');
    await deleteAccount(client, ids[0]!);
    await client.query('commit');
    return `Deleted the account of ${email}.`;
  } finally {
    await client.end();
  }
}

try {
  console.log(`\n${await main()}`);
} catch (error) {
  console.error(`\n${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
