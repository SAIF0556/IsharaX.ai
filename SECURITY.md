# Security Policy

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security, privacy, authentication, cryptography, or child-safety vulnerabilities.

Report vulnerabilities privately through GitHub Security Advisories at:
<https://github.com/SAIF0556/IsharaX.ai/security/advisories/new>

When reporting, please include:
- A clear description of the issue and affected component (`isharaar-mobile`, `isharaar-learner-api`, `isharaar-content-pipeline`, or `isharaar-infra`).
- Steps to reproduce or proof-of-concept details.
- Potential impact (for example, offline-plane network leaks, key-storage issues, cross-plane data access, or PII exposure).

## Security Scope Notes

- **Learner database encryption:** `learner.db` on Android is encrypted with SQLCipher using a key wrapped by the Android Keystore.
- **Offline network isolation:** Non-networked mobile modules are enforced at lint time via `isharaar-mobile/.eslintrc.js` guardrails.
- **Plane isolation:** Content and learner data planes remain strictly separated across databases, credentials, and infrastructure roots (`isharaar-infra/scripts/check-plane-isolation.sh`).
- **Build-time secrets:** Never commit API keys, keystore files, database credentials, or live crash-reporting/support endpoints. Local `.env` files belong in `.local/` or package-local `.env` (gitignored).
