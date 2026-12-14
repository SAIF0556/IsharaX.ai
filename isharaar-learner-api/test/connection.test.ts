import { describe, expect, it, vi } from 'vitest';
import { createPool, poolConfigFromEnv } from '../src/db/connection.ts';

const SUPABASE = 'postgresql://postgres.abcd:secret@aws-0-ap-south-1.pooler.supabase.com:5432/postgres';

describe('database settings from the environment', () => {
  it('needs a connection string', () => {
    expect(() => poolConfigFromEnv({})).toThrow(/DATABASE_URL/);
  });

  it('uses no TLS for a local database and encrypted-but-unchecked TLS for a hosted one', () => {
    expect(poolConfigFromEnv({ DATABASE_URL: 'postgres://me@localhost:5432/x' }).ssl).toBeUndefined();
    expect(poolConfigFromEnv({ DATABASE_URL: 'postgres://me@127.0.0.1/x' }).ssl).toBeUndefined();
    expect(poolConfigFromEnv({ DATABASE_URL: SUPABASE }).ssl).toEqual({ rejectUnauthorized: false });
  });

  it('lets DATABASE_SSL override either default', () => {
    expect(poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_SSL: 'disable' }).ssl).toBeUndefined();
    expect(poolConfigFromEnv({ DATABASE_URL: 'postgres://me@localhost/x', DATABASE_SSL: 'require' }).ssl).toEqual({ rejectUnauthorized: false });
  });

  it('checks the certificate when asked, needing the CA, and accepts escaped newlines', () => {
    expect(() => poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_SSL: 'verify' })).toThrow(/DATABASE_CA_CERT/);
    const ssl = poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_SSL: 'verify', DATABASE_CA_CERT: '-----BEGIN CERTIFICATE-----\\nABC\\n-----END CERTIFICATE-----' }).ssl;
    expect(ssl).toEqual({ rejectUnauthorized: true, ca: '-----BEGIN CERTIFICATE-----\nABC\n-----END CERTIFICATE-----' });
  });

  it('ignores sslmode in the URL, because pg would otherwise decide the TLS rules itself', () => {
    const { connectionString } = poolConfigFromEnv({ DATABASE_URL: `${SUPABASE}?sslmode=require&application_name=api` });
    expect(connectionString).not.toContain('sslmode');
    expect(connectionString).toContain('application_name=api');
  });

  it('keeps a small pool by default, and validates the settings', () => {
    expect(poolConfigFromEnv({ DATABASE_URL: SUPABASE }).max).toBe(5);
    expect(poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_POOL_MAX: '3' }).max).toBe(3);
    expect(() => poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_POOL_MAX: '0' })).toThrow();
    expect(() => poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_SSL: 'maybe' })).toThrow(/DATABASE_SSL/);
  });

  it('attaches an error listener to the pool so idle client errors do not crash the process', () => {
    const onError = vi.fn();
    const pool = createPool(poolConfigFromEnv({ DATABASE_URL: 'postgres://me@localhost:5432/x' }), onError);
    try {
      const boom = new Error('idle disconnect');
      expect(() => pool.emit('error', boom)).not.toThrow();
      expect(onError).toHaveBeenCalledWith(boom, expect.anything());
    } finally {
      void pool.end();
    }
  });
});
