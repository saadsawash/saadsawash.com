import { describe, expect, it } from "vitest";

import { describeDifference, formatClock, HOME_ZONE, hoursBehindHome, zoneOffsetMinutes } from "./timezones";

const WINTER = new Date("2026-01-15T12:00:00Z");
const SUMMER = new Date("2026-07-15T12:00:00Z");

describe("zoneOffsetMinutes", () => {
  it("returns +180 for Kirkuk all year (Iraq has no daylight saving)", () => {
    expect(zoneOffsetMinutes(HOME_ZONE, WINTER)).toBe(180);
    expect(zoneOffsetMinutes(HOME_ZONE, SUMMER)).toBe(180);
  });

  it("follows daylight saving in London and New York", () => {
    expect(zoneOffsetMinutes("Europe/London", WINTER)).toBe(0);
    expect(zoneOffsetMinutes("Europe/London", SUMMER)).toBe(60);
    expect(zoneOffsetMinutes("America/New_York", WINTER)).toBe(-300);
    expect(zoneOffsetMinutes("America/New_York", SUMMER)).toBe(-240);
  });
});

describe("hoursBehindHome", () => {
  it("shrinks by an hour when London and New York are on summer time", () => {
    expect(hoursBehindHome("Europe/London", WINTER)).toBe(3);
    expect(hoursBehindHome("Europe/London", SUMMER)).toBe(2);
    expect(hoursBehindHome("America/New_York", WINTER)).toBe(8);
    expect(hoursBehindHome("America/New_York", SUMMER)).toBe(7);
  });

  it("is negative for zones ahead of Kirkuk and zero for Kirkuk itself", () => {
    expect(hoursBehindHome("Asia/Tokyo", WINTER)).toBe(-6);
    expect(hoursBehindHome(HOME_ZONE, WINTER)).toBe(0);
  });
});

describe("describeDifference", () => {
  it("says behind, ahead or same time, with singular and plural hours", () => {
    expect(describeDifference(3)).toBe("3 hours behind");
    expect(describeDifference(1)).toBe("1 hour behind");
    expect(describeDifference(-6)).toBe("6 hours ahead");
    expect(describeDifference(-5.5)).toBe("5.5 hours ahead");
    expect(describeDifference(0)).toBe("same time");
  });
});

describe("formatClock", () => {
  it("formats the time in Kirkuk as 24-hour HH:MM", () => {
    expect(formatClock(WINTER)).toBe("15:00");
    expect(formatClock(new Date("2026-01-15T21:05:00Z"))).toBe("00:05");
  });

  it("formats other zones too", () => {
    expect(formatClock(WINTER, "America/New_York")).toBe("07:00");
  });
});
