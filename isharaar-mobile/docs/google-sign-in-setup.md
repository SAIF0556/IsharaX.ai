# Google sign-in: setup (what only you can do, and what is already in the app)

**In the app (done):** the library `@react-native-google-signin/google-signin` 17.0.0 (pinned), a provider for it
(`src/features/auth/nativeProvider.ts`), quiet restore at launch, the sign-in screen, and a "Google account" row with
Sign out in the Parent Area. All of it switches on when **one constant is filled in**:
`GOOGLE_WEB_CLIENT_ID` in `src/features/auth/config.ts` (filled in, so sign-in is on; empty would turn it off).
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
| Play Store (every track: internal, closed, open testing, production), prod flavour | `org.isharaar.app` | `0B:1F:9D:A4:88:40:35:9D:1B:83:52:13:6D:B5:AF:19:2E:14:45:A4` (current Play app signing key, classical part; client `IsharaX-prod`) |
| Play Store, same builds, previous Play app signing key | `org.isharaar.app` | `99:26:8E:D4:36:D6:36:76:85:A5:68:0F:A6:B5:7E:26:44:24:8F:ED` (first used 3 Nov 2026; client `IsharaX-prod-previous-key`) |
| A build you sign yourself with the upload key and install without Play | `org.isharaar.app` | the *upload key* SHA-1 from **Play Console > Setup > App signing** (only if you do this) |

The debug and internal test fingerprints were read from the keystores on this Mac (`android/app/debug.keystore` and
`~/.isharaar/isharaar-internal-test.keystore`). The Play app signing key belongs to Google: everything Play delivers is
re-signed with it, so testers' installs need its client even though the upload key is yours. Its fingerprints are copied
from **Play Console > Test and release > App integrity > App signing** (older menus: Setup > App signing).
Google Cloud asks for the SHA-1; SHA-256 values, if something else asks: debug
`FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C`, internal test
`29:80:40:8C:DA:58:9E:3D:B7:90:CC:27:BD:DA:C2:EF:9F:AF:D0:FE:FE:55:FB:1F:7C:FB:41:E4:BC:2F:BD:3F`, Play app signing
`DE:88:E0:9C:F2:DA:C1:F4:B7:CD:E1:12:B5:86:0E:EA:6A:57:CD:34:00:A6:0A:66:6A:BA:35:BC:39:8C:86:59`.
Keep the internal test keystore backed up: a build signed with another key needs its own Android client.

Play lists more than one app signing key. The current key is **Quantum-ready (beta)**: a classical part (above) and a
post-quantum part (SHA-1 `CF:B6:1F:53:BC:1D:A8:89:D9:60:01:29:57:0C:DA:BE:9D:8D:40:53`, not registered). The
previous key (SHA-256 `2F:3D:C9:70:AF:8B:0F:7F:23:77:1A:D8:38:14:47:17:F7:6A:02:35:E5:1E:3E:84:4A:F1:9E:7F:25:8F:55:71`)
is the one Play's Digital Asset Links snippet names, so phones may see Play builds signed with it. Build 6 sign-up failed
with only the `0B:1F` client registered; the `99:26` client was added on 30 Dec 2026. Which key a phone sees has not been
checked on a device yet: with USB debugging on, `adb shell dumpsys package org.isharaar.app | grep -A2 -i signatures`, or
pull the APK and run `apksigner verify --print-certs`. Register every SHA-1 Play lists under App signing.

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
- **Works on your dev build, not for Play testers:** the Play build is `org.isharaar.app` signed with Google's app signing
  key, so it needs its own Android client (section 2); the `.dev` clients do not cover it. An open test also lets anyone
  join, so the consent screen must be **In production**, not Testing.

## 5. Not done yet (needs a server)

The phone only knows "this Google account signed in". Nothing verifies that on a server, so it proves nothing to
anyone else yet. The server step: send the ID token (`GoogleSignin` returns it) to a backend, verify it against the Web
client ID, create the account and its role there. Until then roles remain a choice on the phone (see `onboarding.md`).
