/**
 * The base URL of the IsharaX.ai account server (`isharaar-learner-api`), for example
 * `https://api.isharaar.org`. Leave it empty until the server is deployed (learner plane, India only; see
 * isharaar-infra ADR-0001): the app then never contacts it and onboarding works exactly as it did, offline,
 * with nothing sent anywhere. Like `GOOGLE_WEB_CLIENT_ID`, one constant switches the feature on.
 */
export const ACCOUNT_API_BASE_URL: string = 'https://isharax-ai.onrender.com';
export const ACCOUNT_API_CONFIGURED: boolean = ACCOUNT_API_BASE_URL.length > 0;
