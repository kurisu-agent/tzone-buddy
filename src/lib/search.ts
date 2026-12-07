import Fuse from "fuse.js";
import { cities } from "../data/cities.js";
import type { City } from "../types/index.js";
import { countryName } from "./country.js";

// Search by city name, country name ("Japan"), ISO code or timezone.
const entries = cities.map((city) => ({ city, countryName: countryName(city.country) }));

const fuse = new Fuse(entries, {
  keys: ["city.name", "countryName", "city.country", "city.timezone"],
  threshold: 0.4,
  includeScore: true,
});

export function searchCities(query: string): City[] {
  if (!query.trim()) return cities.slice(0, 10);
  return fuse.search(query, { limit: 10 }).map((r) => r.item.city);
}
