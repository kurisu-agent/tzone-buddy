import { describe, expect, test } from "bun:test";
import { DateTime } from "luxon";
import { cityKey, visibleCities } from "./visible.js";

const home = { name: "London", timezone: "Europe/London", country: "GB" };
const tokyo = { name: "Tokyo", timezone: "Asia/Tokyo", country: "JP" };
const la = { name: "Los Angeles", timezone: "America/Los_Angeles", country: "US" };
const cities = [la, tokyo];
const ref = DateTime.fromISO("2026-09-08T00:00", { zone: "UTC" });
const names = (cs: { name: string }[]) => cs.map((c) => c.name);

describe("visibleCities", () => {
  test("home sorts in with the rest by offset, furthest ahead first", () => {
    expect(names(visibleCities(cities, home, new Set(), ref))).toEqual([
      "Tokyo",
      "London",
      "Los Angeles",
    ]);
  });

  test("home listed in the config is not shown twice", () => {
    expect(names(visibleCities([la, home, tokyo], home, new Set(), ref))).toEqual([
      "Tokyo",
      "London",
      "Los Angeles",
    ]);
  });

  test("a newly added zone lands in place, not at the end", () => {
    const delhi = { name: "Delhi", timezone: "Asia/Kolkata", country: "IN" };
    expect(names(visibleCities([...cities, delhi], home, new Set(), ref))).toEqual([
      "Tokyo",
      "Delhi",
      "London",
      "Los Angeles",
    ]);
  });

  test("ties keep their order: home first, then config order", () => {
    const sf = { name: "San Francisco", timezone: "America/Los_Angeles", country: "US" };
    const seattle = { name: "Seattle", timezone: "America/Los_Angeles", country: "US" };
    expect(
      names(visibleCities([seattle, tokyo, sf], la, new Set(), ref)),
    ).toEqual(["Tokyo", "Los Angeles", "Seattle", "San Francisco"]);
  });

  test("hidden keys drop out without touching the input", () => {
    const hidden = new Set([cityKey(tokyo)]);
    expect(names(visibleCities(cities, home, hidden, ref))).toEqual([
      "London",
      "Los Angeles",
    ]);
    expect(cities).toHaveLength(2);
  });

  test("the home row can be hidden too", () => {
    const hidden = new Set([cityKey(home)]);
    expect(names(visibleCities(cities, home, hidden, ref))).toEqual([
      "Tokyo",
      "Los Angeles",
    ]);
  });
});
