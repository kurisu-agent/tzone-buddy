/**
 * Convert an ISO 3166-1 alpha-2 country code to its flag emoji via
 * regional indicator symbols. Returns "" for anything else.
 */
export function countryFlag(countryCode: string): string {
  const code = countryCode.toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return "";
  return String.fromCodePoint(
    ...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65),
  );
}

/** IANA spellings of plain UTC. */
export const UTC_ZONES: ReadonlySet<string> = new Set([
  "UTC", "Etc/UTC", "Etc/UCT", "UCT", "Etc/Universal", "Universal", "Etc/Zulu", "Zulu",
]);

/**
 * The flag shown beside a city: its country's flag, or a globe for a zone
 * with no country (UTC), so the name column stays aligned.
 */
export function cityFlag(city: { country: string; timezone: string }): string {
  return countryFlag(city.country) || (UTC_ZONES.has(city.timezone) ? "🌐" : "");
}
