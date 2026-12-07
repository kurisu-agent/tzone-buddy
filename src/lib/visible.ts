import type { DateTime } from "luxon";
import type { City } from "../types/index.js";

export function cityKey(city: City): string {
  return `${city.name}|${city.timezone}`;
}

/**
 * Rows the grid shows: every city, the home city included, sorted by UTC
 * offset (furthest in the future first), minus any keys hidden for this
 * session. The home row sorts in with the rest; the grid highlights it by
 * key, not by position. Ties keep their order (home first, then the config
 * order), so equal-offset rows never jump around. Hiding is never written
 * to the config.
 */
export function visibleCities(
  cities: City[],
  homeCity: City,
  hidden: ReadonlySet<string>,
  referenceTime: DateTime,
): City[] {
  const home = cityKey(homeCity);
  return [homeCity, ...cities.filter((c) => cityKey(c) !== home)]
    .filter((c) => !hidden.has(cityKey(c)))
    .sort(
      (a, b) =>
        referenceTime.setZone(b.timezone).offset -
        referenceTime.setZone(a.timezone).offset,
    );
}
