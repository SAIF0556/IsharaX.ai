import { generateKeyPair, createLocalJWKSet, exportJWK, SignJWT, type CryptoKey } from 'jose';
import { describe, expect, it } from 'vitest';
import { createGoogleVerifier } from '../src/auth/google.ts';
import { hashPin, verifyPin } from '../src/auth/pin.ts';

const AUD = 'web-client.apps.googleusercontent.com';

async function setup() {
  const pair = await generateKeyPair('RS256');
  const jwk = { ...(await exportJWK(pair.publicKey)), kid: 'k1', alg: 'RS256', use: 'sig' };
  const verifier = createGoogleVerifier({ audiences: [AUD], keys: createLocalJWKSet({ keys: [jwk] }) });
  const sign = (claims: Record<string, unknown> = {}, o: { iss?: string; aud?: string; exp?: string; key?: CryptoKey } = {}) =>
    new SignJWT({ email: 'a@example.com', email_verified: true, ...claims })
      .setProtectedHeader({ alg: 'RS256', kid: 'k1' })
      .setSubject('google-sub-1')
      .setIssuer(o.iss ?? 'https://accounts.google.com')
      .setAudience(o.aud ?? AUD)
      .setIssuedAt()
      .setExpirationTime(o.exp ?? '5m')
      .sign(o.key ?? pair.privateKey);
  return { verifier, sign };
}

describe('Google ID token verifier', () => {
  it('accepts a genuine token and returns the stable account id', async () => {
    const { verifier, sign } = await setup();
    expect(await verifier.verify(await sign())).toEqual({ sub: 'google-sub-1', email: 'a@example.com', emailVerified: true });
    expect((await verifier.verify(await sign({}, { iss: 'accounts.google.com' }))).sub).toBe('google-sub-1');
  });

  it('reports an unverified email so the caller can refuse it', async () => {
    const { verifier, sign } = await setup();
    expect((await verifier.verify(await sign({ email_verified: false }))).emailVerified).toBe(false);
  });

  it('rejects the wrong audience, issuer, signature, expiry and missing email', async () => {
    const { verifier, sign } = await setup();
    const attacker = await generateKeyPair('RS256');
    for (const token of [
      await sign({}, { aud: 'someone-elses-app' }),
      await sign({}, { iss: 'https://evil.example.com' }),
      await sign({}, { key: attacker.privateKey }),
      await sign({}, { exp: '-1m' }),
      await sign({ email: undefined }),
      'not-a-jwt',
    ]) {
      await expect(verifier.verify(token)).rejects.toMatchObject({ status: 401, code: 'invalid_google_token' });
    }
  });
});

describe('PIN hashing', () => {
  it('verifies the right PIN and rejects the wrong one, with a fresh salt each time', async () => {
    const a = await hashPin('123456');
    const b = await hashPin('123456');
    expect(a).not.toBe(b);
    expect(await verifyPin('123456', a)).toBe(true);
    expect(await verifyPin('123457', a)).toBe(false);
    expect(await verifyPin('123456', 'garbage')).toBe(false);
  });
});
