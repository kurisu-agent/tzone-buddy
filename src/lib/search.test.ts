import { afterEach, describe, expect, test } from "bun:test";
import { DateTime } from "luxon";
import { getHomeCity } from "../data/cities.js";
import { renderLookup } from "./convert.js";
import { cityFlag } from "./flags.js";
import { searchCities } from "./search.js";
import { visibleCities } from "./visible.js";

describe("UTC as a zone", () => {
  const savedTz = process.env.TZ;
  afterEach(() => {
    process.env.TZ = savedTz;
  });

  test("search finds UTC first", () => {
    for (const q of ["utc", "UTC", "ut"]) {
      expect(searchCities(q)[0]).toEqual({ name: "UTC", timezone: "UTC", country: "" });
    }
  });

  test("UTC is in the default list, before any city", () => {
    expect(searchCities("")[0]?.name).toBe("UTC");
  });

  test("an added UTC sorts by offset like any city", () => {
    const home = { name: "Tokyo", timezone: "Asia/Tokyo", country: "JP" };
    const la = { name: "Los Angeles", timezone: "America/Los_Angeles", country: "US" };
    const utc = searchCities("utc")[0]!;
    const ref = DateTime.fromISO("2026-12-07T00:00", { zone: "UTC" });
    expect(visibleCities([la, utc], home, new Set(), ref).map((c) => c.name)).toEqual([
      "Tokyo",
      "UTC",
      "Los Angeles",
    ]);
  });

  test("UTC gets a globe so its name lines up with flagged rows", () => {
    expect(cityFlag({ country: "", timezone: "UTC" })).toBe("🌐");
    expect(cityFlag({ country: "JP", timezone: "Asia/Tokyo" })).toBe("🇯🇵");
    expect(cityFlag({ country: "", timezone: "Asia/Tokyo" })).toBe("");
  });

  test("UTC renders in the quick lookup", () => {
    const ref = DateTime.fromISO("2026-12-07T07:00", { zone: "UTC" });
    const lines = renderLookup(ref, [{ name: "UTC", timezone: "UTC", country: "" }]);
    expect(lines).toContain("🌐 UTC  Mon 7 07:00");
  });

  test("an Etc/UTC system zone is the UTC entry, so it is not doubled", () => {
    process.env.TZ = "Etc/UTC";
    expect(getHomeCity()).toEqual({ name: "UTC", timezone: "UTC", country: "" });
  });
});

describe("search by country name", () => {
  const countries = (q: string) => searchCities(q).map((c) => c.country);

  test("a country name lists its cities first", () => {
    expect(countries("Japan").slice(0, 2)).toEqual(["JP", "JP"]);
    expect(countries("Germany")).toEqual(["DE", "DE"]);
    expect(countries("United Kingdom").slice(0, 2)).toEqual(["GB", "GB"]);
  });

  test("every city of the country is listed (up to the 10-row limit)", () => {
    expect(searchCities("Australia").slice(0, 5).map((c) => c.name).sort()).toEqual(
      ["Adelaide", "Brisbane", "Melbourne", "Perth", "Sydney"],
    );
    const us = countries("United States");
    expect(us).toHaveLength(10);
    expect(us.every((c) => c === "US")).toBe(true);
  });

  test("country search is fuzzy and case-blind", () => {
    expect(countries("japn")[0]).toBe("JP");
    expect(countries("brazil")).toEqual(["BR", "BR"]);
  });

  test("city names still match first", () => {
    expect(searchCities("tokyo")[0]?.name).toBe("Tokyo");
    expect(searchCities("paris")[0]?.name).toBe("Paris");
  });
});
