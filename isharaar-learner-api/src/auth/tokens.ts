import { createHash, randomBytes } from 'node:crypto';
import { jwtVerify, SignJWT } from 'jose';
import { HttpError } from '../errors.ts';
import type { Role } from '../rbac.ts';

const ISSUER = 'isharaar-learner-api';
export const ACCESS_TTL_SECONDS = 15 * 60;
export const ROLE_TTL_SECONDS = 15 * 60;
export const REFRESH_TTL_SECONDS = 30 * 24 * 60 * 60;

const key = (secret: string) => new TextEncoder().encode(secret);

/** Proves "this device is signed in as this account". Opens nothing sensitive by itself. */
export async function signAccessToken(secret: string, userId: string): Promise<string> {
  return new SignJWT({ use: 'access' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(`${ACCESS_TTL_SECONDS}s`)
    .sign(key(secret));
}

/** Proves "this person passed the PIN gate for this role, recently". Sent as `X-Role-Token`. */
export async function signRoleToken(secret: string, userId: string, role: Role): Promise<{ token: string; expiresAt: Date }> {
  const token = await new SignJWT({ use: 'role', role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(`${ROLE_TTL_SECONDS}s`)
    .sign(key(secret));
  return { token, expiresAt: new Date(Date.now() + ROLE_TTL_SECONDS * 1000) };
}

async function verify(secret: string, token: string, use: 'access' | 'role') {
  try {
    const { payload } = await jwtVerify(token, key(secret), { issuer: ISSUER, algorithms: ['HS256'] });
    if (payload['use'] !== use || typeof payload.sub !== 'string') {
      throw new Error('wrong token use');
    }
    return payload;
  } catch {
    throw new HttpError(401, use === 'access' ? 'invalid_token' : 'invalid_role_token', 'Token is missing, expired or invalid');
  }
}

export async function verifyAccessToken(secret: string, token: string): Promise<{ userId: string }> {
  const payload = await verify(secret, token, 'access');
  return { userId: payload.sub as string };
}

export async function verifyRoleToken(secret: string, token: string): Promise<{ userId: string; role: Role }> {
  const payload = await verify(secret, token, 'role');
  const role = payload['role'];
  if (role !== 'parent' && role !== 'teacher' && role !== 'admin') {
    throw new HttpError(401, 'invalid_role_token');
  }
  return { userId: payload.sub as string, role };
}

export function newRefreshToken(): { token: string; hash: string } {
  const token = randomBytes(32).toString('base64url');
  return { token, hash: hashRefreshToken(token) };
}

export function hashRefreshToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
