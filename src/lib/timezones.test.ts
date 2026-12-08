import { describe, expect, it } from "vitest";

import { formatClock, formatHour, HOME_ZONE, rangeInHomeZone, toTrackSegment, zoneOffsetMinutes } from "./timezones";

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

describe("rangeInHomeZone", () => {
  it("maps a London 9–17 day to Kirkuk time in winter and summer", () => {
    expect(rangeInHomeZone("Europe/London", { start: 9, end: 17 }, WINTER)).toEqual({ start: 12, end: 20 });
    expect(rangeInHomeZone("Europe/London", { start: 9, end: 17 }, SUMMER)).toEqual({ start: 11, end: 19 });
  });

  it("lets a New York day run past midnight in Kirkuk", () => {
    expect(rangeInHomeZone("America/New_York", { start: 9, end: 17 }, WINTER)).toEqual({ start: 17, end: 25 });
  });

  it("leaves the home zone's own hours unchanged", () => {
    expect(rangeInHomeZone(HOME_ZONE, { start: 11, end: 20 }, WINTER)).toEqual({ start: 11, end: 20 });
  });
});

describe("toTrackSegment", () => {
  const window = { start: 6, end: 24 };

  it("converts hours to percentages of the visible window", () => {
    const segment = toTrackSegment({ start: 11, end: 20 }, window);
    expect(segment?.left).toBeCloseTo(27.78, 2);
    expect(segment?.width).toBeCloseTo(50, 2);
  });

  it("clips ranges that run past the end of the window", () => {
    const segment = toTrackSegment({ start: 17, end: 25 }, window);
    expect(segment?.left).toBeCloseTo(61.11, 2);
    expect(segment?.width).toBeCloseTo(38.89, 2);
  });

  it("returns null when the range is entirely outside the window", () => {
    expect(toTrackSegment({ start: 0, end: 5 }, window)).toBeNull();
  });
});

describe("formatHour", () => {
  it("formats whole and fractional hours", () => {
    expect(formatHour(9)).toBe("09:00");
    expect(formatHour(11.5)).toBe("11:30");
  });

  it("wraps hours past midnight and before zero", () => {
    expect(formatHour(25)).toBe("01:00");
    expect(formatHour(24)).toBe("00:00");
    expect(formatHour(-1)).toBe("23:00");
  });
});

describe("formatClock", () => {
  it("formats the time in Kirkuk as 24-hour HH:MM", () => {
    expect(formatClock(WINTER)).toBe("15:00");
    expect(formatClock(new Date("2026-01-15T21:05:00Z"))).toBe("00:05");
  });
});
