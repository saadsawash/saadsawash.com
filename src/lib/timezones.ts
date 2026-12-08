/** Time-zone helpers for the "Your morning, my afternoon" section. Pure and DST-aware. */

export const HOME_ZONE = "Asia/Baghdad";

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

/** How many hours `zone` is behind the home zone at `date` (negative when ahead). */
export function hoursBehindHome(zone: string, date: Date, homeZone = HOME_ZONE): number {
  return (zoneOffsetMinutes(homeZone, date) - zoneOffsetMinutes(zone, date)) / 60;
}

/** Plain-English label for an hour difference, e.g. 3 → "3 hours behind", -1 → "1 hour ahead". */
export function describeDifference(hoursBehind: number): string {
  if (hoursBehind === 0) return "same time";
  const n = Math.abs(hoursBehind);
  return `${n} ${n === 1 ? "hour" : "hours"} ${hoursBehind > 0 ? "behind" : "ahead"}`;
}

/** Time in `zone` (Kirkuk by default) as 24-hour "HH:MM". */
export function formatClock(date: Date, zone = HOME_ZONE): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(
    date,
  );
}
