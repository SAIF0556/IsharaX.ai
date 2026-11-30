/**
 * The phone's region as a two-letter country code (for example "IN"), read from the device locale.
 * No IP lookup and no location permission: it is only the region setting the person chose on their phone.
 * Returns null when the locale has no region, so no tag is sent.
 */
export function countryFromLocale(locale?: string): string | null {
  let tag = locale;
  if (tag === undefined) {
    try {
      tag = Intl.DateTimeFormat().resolvedOptions().locale;
    } catch {
      return null;
    }
  }
  const match = /^[a-z]{2,3}(?:[-_][A-Za-z]{4})?[-_]([A-Za-z]{2})(?:[-_@.]|$)/.exec(tag ?? '');
  return match ? match[1]!.toUpperCase() : null;
}
