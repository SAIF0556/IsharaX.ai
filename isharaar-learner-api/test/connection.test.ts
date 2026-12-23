import pg from 'pg';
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

  it('passes discrete fields when DATABASE_PASSWORD is set so raw special characters need no encoding', () => {
    const password = 'raw/pass@word?1#2:3%4';
    const config = poolConfigFromEnv({
      DATABASE_URL: 'postgresql://postgres.abcd@aws-0-ap-south-1.pooler.supabase.com:5432/postgres?sslmode=require&application_name=api',
      DATABASE_PASSWORD: password,
    });
    expect(config.connectionString).toBeUndefined();
    expect(config).toMatchObject({
      host: 'aws-0-ap-south-1.pooler.supabase.com',
      port: 5432,
      user: 'postgres.abcd',
      password,
      database: 'postgres',
      application_name: 'api',
      max: 5,
      ssl: { rejectUnauthorized: false },
    });
    expect(new pg.Client(config).password).toBe(password);
    expect(poolConfigFromEnv({ DATABASE_URL: SUPABASE, DATABASE_PASSWORD: '' }).connectionString).toBe(SUPABASE);
  });

  it('recovers discrete fields when DATABASE_URL itself contains an unencoded / and @ in the password', () => {
    const password = 'raw/pass@word';
    const config = poolConfigFromEnv({
      DATABASE_URL: `postgresql://postgres.abcd:${password}@aws-0-ap-south-1.pooler.supabase.com:5432/postgres?sslmode=require&application_name=api`,
    });
    expect(config.connectionString).toBeUndefined();
    expect(config).toMatchObject({
      host: 'aws-0-ap-south-1.pooler.supabase.com',
      port: 5432,
      user: 'postgres.abcd',
      password,
      database: 'postgres',
      application_name: 'api',
      max: 5,
      ssl: { rejectUnauthorized: false },
    });
    expect(new pg.Client(config).password).toBe(password);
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
