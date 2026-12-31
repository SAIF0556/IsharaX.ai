/**
 * The base URL of the IsharaX.ai account server (`isharaar-learner-api`), for example
 * `https://api.isharaar.org`. Leave it empty until the server is deployed (learner plane, India only; see
 * isharaar-infra ADR-0001): the app then never contacts it and onboarding works exactly as it did, offline,
 * with nothing sent anywhere. Like `GOOGLE_WEB_CLIENT_ID`, one constant switches the feature on.
 *
 * Off for now: the published privacy policy says the account service is not switched on and the app sends nothing
 * to it. Before setting it (the deployed server is `https://isharax-ai.onrender.com`), update the privacy policy,
 * ask for agreement again in the app and update the Play Data safety form, then change
 * `__tests__/features/accountServerOff.test.ts` in the same commit.
 */
export const ACCOUNT_API_BASE_URL: string = '';
export const ACCOUNT_API_CONFIGURED: boolean = ACCOUNT_API_BASE_URL.length > 0;
