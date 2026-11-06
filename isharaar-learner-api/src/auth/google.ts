import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose';
import { HttpError } from '../errors.ts';

export interface GoogleIdentity {
  /** Google's stable, opaque account id. The email can change; this cannot. */
  sub: string;
  email: string;
  emailVerified: boolean;
}

export interface GoogleVerifier {
  verify(idToken: string): Promise<GoogleIdentity>;
}

const GOOGLE_JWKS = 'https://www.googleapis.com/oauth2/v3/certs';
const GOOGLE_ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];

export function googleRemoteKeys(): JWTVerifyGetKey {
  return createRemoteJWKSet(new URL(GOOGLE_JWKS));
}

/** Checks signature, issuer, audience (our OAuth client ids) and expiry of a Google ID token. */
export function createGoogleVerifier(options: { audiences: string[]; keys: JWTVerifyGetKey }): GoogleVerifier {
  return {
    async verify(idToken) {
      try {
        const { payload } = await jwtVerify(idToken, options.keys, {
          issuer: GOOGLE_ISSUERS,
          audience: options.audiences,
        });
        const email = payload['email'];
        if (typeof payload.sub !== 'string' || typeof email !== 'string') {
          throw new Error('token has no subject or email');
        }
        return { sub: payload.sub, email, emailVerified: payload['email_verified'] === true };
      } catch {
        throw new HttpError(401, 'invalid_google_token', 'Google sign-in could not be verified');
      }
    },
  };
}
