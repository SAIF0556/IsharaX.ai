import { describe, expect, it } from 'vitest';
import { COMMANDS } from '../../src/cli/commands.ts';

describe('CLI validation', () => {
  it('refuses media:ingest with only one trim flag before reading env', async () => {
    await expect(
      COMMANDS['media:ingest']!.run({ file: 'x.mov', kind: 'letter', 'trim-start-ms': '800' }, []),
    ).rejects.toThrow(/given together/);
    await expect(
      COMMANDS['media:ingest']!.run({ file: 'x.mov', kind: 'letter', 'trim-end-ms': '1800' }, []),
    ).rejects.toThrow(/given together/);
  });
});
