/**
 * The Google OAuth **Web** client ID (the one that ends in `.apps.googleusercontent.com`), created in Google
 * Cloud Console > APIs & Services > Credentials. It is public (it ships in every app that uses Google sign-in)
 * and is what lets a server verify the ID token the phone gets back. Leave it empty until the OAuth clients
 * exist: sign-in then stays switched off and the sign-in screen lets people continue. Setup steps and the
 * signing-key fingerprints to register: `docs/google-sign-in-setup.md`.
 */
export const GOOGLE_WEB_CLIENT_ID: string = '253514496824-bqp2ni00djgdjbjcahrtm44h38peeqki.apps.googleusercontent.com';
