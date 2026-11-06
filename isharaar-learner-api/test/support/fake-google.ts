import type { GoogleVerifier } from '../../src/auth/google.ts';
import { HttpError } from '../../src/errors.ts';

/** Test ID tokens look like `sub|email|verified`. The real verifier is tested separately in google.test.ts. */
export const fakeGoogle: GoogleVerifier = {
  async verify(token) {
    const [sub, email, verified] = token.split('|');
    if (!sub || !email) {
      throw new HttpError(401, 'invalid_google_token');
    }
    return { sub, email, emailVerified: verified !== 'unverified' };
  },
};
