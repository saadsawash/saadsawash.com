/** Time-zone helpers for the "Your morning, my afternoon" section. Pure and DST-aware. */

export const HOME_ZONE = "Asia/Baghdad";

export type HourRange = { start: number; end: number };
export type TrackSegment = { left: number; width: number };

/** Offset of `zone` from UTC at `date`, in minutes (e.g. +180 for Baghdad). */
export function zoneOffsetMinutes(zone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  const wholeSeconds = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((asUtc - wholeSeconds) / 60000);
}

/**
 * Converts a working day in `zone` (local hours) into home-zone hours on `date`.
 * Results can exceed 24 when the day runs past midnight in the home zone.
 */
export function rangeInHomeZone(zone: string, local: HourRange, date: Date, homeZone = HOME_ZONE): HourRange {
  const shift = (zoneOffsetMinutes(homeZone, date) - zoneOffsetMinutes(zone, date)) / 60;
  return { start: local.start + shift, end: local.end + shift };
}

/** Positions a range on a track covering `window` hours, as percentages. Null if not visible. */
export function toTrackSegment(range: HourRange, window: HourRange): TrackSegment | null {
  const span = window.end - window.start;
  const start = Math.max(range.start, window.start);
  const end = Math.min(range.end, window.end);
  if (end <= start) return null;
  return { left: ((start - window.start) / span) * 100, width: ((end - start) / span) * 100 };
}

/** Formats a fractional hour (may be past 24) as "HH:MM", e.g. 25.5 → "01:30". */
export function formatHour(hour: number): string {
  const totalMinutes = Math.round((((hour % 24) + 24) % 24) * 60);
  const h = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Current time in the home zone as 24-hour "HH:MM". */
export function formatClock(date: Date, zone = HOME_ZONE): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(
    date,
  );
}
