# Google sign-in: setup (what only you can do, and what is already in the app)

**In the app (done):** the library `@react-native-google-signin/google-signin` 17.0.0 (pinned), a provider for it
(`src/features/auth/nativeProvider.ts`), quiet restore at launch, the sign-in screen, and a "Google account" row with
Sign out in the Parent Area. All of it switches on when **one constant is filled in**:
`GOOGLE_WEB_CLIENT_ID` in `src/features/auth/config.ts` (empty today, so sign-in is off and everyone can continue).
The app stores only the account id and email, never the ID token.

**What you need to do (about 20 minutes, in a browser):**

## 1. Google Cloud project

1. Open <https://console.cloud.google.com/> and create a project (for example `isharaar`). Use a company Google account
   you will keep: the project and its OAuth clients belong to it.
2. **APIs & Services > OAuth consent screen** (now "Google Auth Platform"): user type **External**; app name `IsharaX.ai`;
   user support email; developer contact email. Add the app logo if you have one.
3. Scopes: leave the defaults (`openid`, `email`, `profile`). These are non-sensitive scopes; Google normally does not run
   the sensitive-scope review for them (check Google's current scope policy to be sure).
4. **Publishing status:** while it is **Testing**, only the Google accounts you list under *Test users* (up to 100) can sign
   in. Add your own and your testers' addresses. Move it to **In production** before real users. Google asks for a
   privacy policy link and an authorised domain for production, so a hosted privacy page is needed then.

## 2. OAuth clients (APIs & Services > Credentials > Create credentials > OAuth client ID)

**A. Web application** (this is the one the app needs):

- Name: `IsharaX.ai web (token verification)`. No redirect URIs are needed.
- Copy its **Client ID** (`123456789-abc….apps.googleusercontent.com`) into `GOOGLE_WEB_CLIENT_ID` in
  `src/features/auth/config.ts`. It is not secret.

**B. Android clients** (one per package name + signing key; Google matches the app by these, so sign-in fails with
"developer error" if one is missing). Create each with type **Android**:

| Where the app is built | Package name | SHA-1 certificate fingerprint |
|---|---|---|
| Android Studio / `npm run android` (emulator, USB phone), dev flavour | `org.isharaar.app.dev` | `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25` (debug key) |
| The shareable test APK (`scripts/build-test-apk.sh`, dev flavour, internal test key) | `org.isharaar.app.dev` | `9E:55:86:7C:D9:43:EF:CF:D3:BB:4F:16:DA:39:17:8E:64:A8:15:E9` (internal test key) |
| Pilot flavour (when you build it) | `org.isharaar.app.pilot` | the key you sign pilot builds with |
| Play Store release | `org.isharaar.app` | **Play Console > Setup > App signing**: both the *app signing key* and the *upload key* SHA-1 (Google re-signs with its own key) |

The two fingerprints above were read from the keystores on this Mac (`android/app/debug.keystore` and
`~/.isharaar/isharaar-internal-test.keystore`). SHA-256 values, if Google asks: debug
`FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C`, internal test
`29:80:40:8C:DA:58:9E:3D:B7:90:CC:27:BD:DA:C2:EF:9F:AF:D0:FE:FE:55:FB:1F:7C:FB:41:E4:BC:2F:BD:3F`.
Keep the internal test keystore backed up: a build signed with another key needs its own Android client.

## 3. Turn it on and test

1. Put the Web client ID into `GOOGLE_WEB_CLIENT_ID`, rebuild (a native library was added, so reinstall the app:
   `npm run android`, or `scripts/build-test-apk.sh` for the APK).
2. The device needs **Google Play services** and a Google account added (Settings > Accounts). The emulator image must be a
   "Google Play" one.
3. Fresh install > language > Parent > **Continue with Google**: the account picker opens; after choosing, the app moves on.
   Parent Area > *Google account* shows who is signed in, with **Sign out**.
4. Once the ID is set, **parents and teachers must sign in** (no "Continue for now"); a student may still skip.

## 4. If it does not work

- **"Sign-in did not work"** right after choosing an account: almost always a missing or mismatched Android client (wrong
  package, wrong SHA-1, or a key that is not registered). The app logs `auth.sign_in_failed` with the error code
  (`DEVELOPER_ERROR` / code 10 means exactly this). Check the table in section 2 against the build you installed.
- **The account picker shows no accounts or closes at once:** no Google account on the device, or Play services missing.
- **Works for you, not for testers:** the consent screen is still in Testing and they are not in the test-user list.
- **Works on debug, not on the APK (or the reverse):** each signing key needs its own Android client.

## 5. Not done yet (needs a server)

The phone only knows "this Google account signed in". Nothing verifies that on a server, so it proves nothing to
anyone else yet. The server step: send the ID token (`GoogleSignin` returns it) to a backend, verify it against the Web
client ID, create the account and its role there. Until then roles remain a choice on the phone (see `onboarding.md`).
