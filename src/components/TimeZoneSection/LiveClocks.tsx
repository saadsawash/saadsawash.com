"use client";

import { useSyncExternalStore } from "react";

import { describeDifference, formatClock, HOME_ZONE, hoursBehindHome } from "@/lib/timezones";

import styles from "./TimeZoneSection.module.css";

const ABROAD = [
  { city: "London", zone: "Europe/London" },
  { city: "New York", zone: "America/New_York" },
] as const;

const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

export type LiveClocksProps = { now?: Date };

/**
 * Live Kirkuk clock with London and New York beside it, daylight saving included.
 * The server renders placeholders (no clock exists there), so hydration never mismatches.
 */
export function LiveClocks({ now }: LiveClocksProps) {
  const liveMinute = useSyncExternalStore(subscribe, minuteNow, () => null);
  const current = now ?? (liveMinute === null ? null : new Date(liveMinute));

  return (
    <div className={styles.panel}>
      <p className={styles.clock}>
        <time className={styles.time} dateTime={current?.toISOString()}>
          {current ? formatClock(current, HOME_ZONE) : "--:--"}
        </time>
        <span className={styles.clockLabel}>in Kirkuk now</span>
      </p>
      <ul className={styles.rows} aria-label="The same moment in London and New York">
        {ABROAD.map(({ city, zone }) => (
          <li key={zone} className={styles.row}>
            <span className={styles.city}>{city}</span>
            <time className={styles.rowTime} dateTime={current?.toISOString()}>
              {current ? formatClock(current, zone) : "--:--"}
            </time>
            <span className={styles.diff}>
              {current ? describeDifference(hoursBehindHome(zone, current)) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
