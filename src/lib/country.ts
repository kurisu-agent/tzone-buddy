const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

/** English name for an ISO 3166-1 alpha-2 code ("JP" → "Japan"); "" stays "". */
export function countryName(code: string): string {
  if (!code) return "";
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}
